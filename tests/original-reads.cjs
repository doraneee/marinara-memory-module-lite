'use strict';
// Run by smoke.cjs: the original module, over the data this module wrote. Every room must load (no file refused or
// broken), with the same scenes and open threads, and memory work must go on.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadModule } = require('./lib/fake-marinara.cjs');

(async () => {
  const chats = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'chats.json'), 'utf8'));
  const M = loadModule(process.env.ORIGINAL_MODULE_DIR, { dataDir: process.env.MM_DATA_DIR, chats, characters: { k1: '휴고' }, llm: process.env.FAKE_LLM });
  for (const id of ['room1', 'room2']) {
    const scenes = JSON.parse(fs.readFileSync(path.join(M.dataDir, 'memory-module', 'chats', `${id}.scenes.json`), 'utf8'));
    const { body } = await M.call('GET', `/chats/${id}`);
    assert.ok(!body.error, body.error);
    assert.equal(body.enabled, true, `${id} still on`);
    assert.equal(body.scenes.count, scenes.scenes.length, `${id}: every scene is read`);
    assert.deepEqual(body.health?.broken ?? [], [], `${id}: no file refused`);
    const store = await M.call('GET', `/chats/${id}/store`).catch(() => null);
    if (store) assert.ok(!store.body?.error, store.body?.error);
    const vectorsFile = path.join(M.dataDir, 'memory-module', 'chats', `${id}.vectors.json`);
    const keysBefore = fs.existsSync(vectorsFile) ? Object.keys(JSON.parse(fs.readFileSync(vectorsFile, 'utf8')).items).sort() : null;
    await M.call('POST', `/chats/${id}/start`, { fresh: false });
    const info = await M.settle(id);
    if (keysBefore) {
      // The meaning-search index this module wrote (shorter vectors) is used as it is, not thrown away and made again
      const after = JSON.parse(fs.readFileSync(vectorsFile, 'utf8'));
      assert.equal(after.v, 2);
      assert.deepEqual(Object.keys(after.items).sort(), keysBefore, `${id}: index kept`);
    }
    assert.equal(info.job?.error ?? null, null, `${id}: ledger work goes on`);
    assert.equal(info.sceneJob?.error ?? null, null, `${id}: scene work goes on`);
  }
  console.log('original module: ok');
  process.exit(0);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
