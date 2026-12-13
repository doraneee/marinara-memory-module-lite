'use strict';
// Installing this module over the original: memory the original built is read as it is, and work goes on.
//   ORIGINAL_MODULE_DIR=<original memory-module> node --test tests/upgrade.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { startFakeModel, loadModule } = require('./lib/fake-marinara.cjs');

const ORIGINAL = process.env.ORIGINAL_MODULE_DIR || '';
const chats = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'chats.json'), 'utf8'));
let model;
let M;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mm-upgrade-'));
let before = {};

test.before(async () => {
  model = await startFakeModel();
  await fetch(`${model.base}/__fail`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ quoteAll: true }) });
});
test.after(() => model?.stop());

test('the original module builds memory first', { skip: !ORIGINAL && 'ORIGINAL_MODULE_DIR not set' }, () => {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'original-builds.cjs')], { env: { ...process.env, MM_DATA_DIR: dataDir, FAKE_LLM: model.url }, encoding: 'utf8', timeout: 60000 });
  if (r.status !== 0) console.log(r.stdout, r.stderr);
  assert.equal(r.status, 0);
  for (const id of ['room1', 'room2']) before[id] = JSON.parse(fs.readFileSync(path.join(dataDir, 'memory-module', 'chats', `${id}.scenes.json`), 'utf8'));
});

test('this module reads it and goes on', { skip: !ORIGINAL && 'ORIGINAL_MODULE_DIR not set' }, async () => {
  M = loadModule(path.join(__dirname, '..', 'memory-module'), { dataDir, chats, characters: { k1: '휴고' }, llm: model.url });
  for (const id of ['room1', 'room2']) {
    const { body } = await M.call('GET', `/chats/${id}`);
    assert.ok(!body.error, body.error);
    assert.equal(body.enabled, true);
    assert.equal(body.scenes.count, before[id].scenes.length, `${id}: every scene`);
    assert.deepEqual(body.health?.broken ?? [], []);
    const cmp = (await M.call('GET', `/chats/${id}/lite/compare`)).body;
    assert.ok(cmp.report, 'compared with the chat');
    assert.equal(cmp.canAccept, true, `${id}: memory matches the chat`);
    await M.call('POST', `/chats/${id}/start`, { fresh: false });
    const info = await M.settle(id);
    assert.equal(info.job?.error ?? null, null);
    assert.equal(info.sceneJob?.error ?? null, null);
  }
  // A backup the original module made goes in as it is
  const backup = JSON.parse(fs.readFileSync(path.join(dataDir, 'original-backup.json'), 'utf8'));
  const preview = await M.call('POST', '/chats/room1/restore/preview', { backup: structuredClone(backup) });
  assert.ok(!preview.body?.error, preview.body?.error);
  const applied = await M.call('POST', '/chats/room1/restore/apply', { backup: structuredClone(backup) });
  assert.ok(!applied.body?.error, applied.body?.error);
  assert.equal((await M.call('GET', '/chats/room1')).body.scenes.count, before.room1.scenes.length);
  // The fingerprints of what was read are kept as the original wrote them (going back reads them the same)
  const now = JSON.parse(fs.readFileSync(path.join(dataDir, 'memory-module', 'chats', 'room1.scenes.json'), 'utf8'));
  assert.deepEqual(now.covered, before.room1.covered);
  assert.equal(now.version, before.room1.version);
});
