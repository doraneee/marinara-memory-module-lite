'use strict';
// Run by upgrade.cjs: the original module builds memory for the fixture rooms in MM_DATA_DIR.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadModule } = require('./lib/fake-marinara.cjs');

(async () => {
  const chats = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'chats.json'), 'utf8'));
  const M = loadModule(process.env.ORIGINAL_MODULE_DIR, { dataDir: process.env.MM_DATA_DIR, chats, characters: { k1: '휴고' }, llm: process.env.FAKE_LLM });
  await M.call('POST', '/settings', { connection: 'conn1' });
  for (const id of ['room1', 'room2']) {
    await M.call('POST', `/chats/${id}/enable`);
    await M.call('POST', `/chats/${id}/start`, { fresh: true });
    const info = await M.settle(id);
    assert.equal(info.job?.error ?? null, null);
    assert.equal(info.sceneJob?.error ?? null, null);
    assert.ok(info.scenes.count > 0);
  }
  // A backup made by the original module, for upgrade.cjs to put into this module
  const { body } = await M.call('GET', '/chats/room1/backup');
  fs.writeFileSync(path.join(M.dataDir, 'original-backup.json'), JSON.stringify(body.backup ?? body));
  M.X.flushVectors?.();
  console.log('original module built memory');
  process.exit(0);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
