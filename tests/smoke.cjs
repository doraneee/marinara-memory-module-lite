'use strict';
// Smoke test of the module as Marinara would run it (fake Marinara, fake model): building memory, the said-tag
// rules in an English roleplay room, the review routes, people fill, keepsakes in a backup, snapshots, the
// meaning-search index file, and noticing a deleted message. (People fill in detail: tests/person-fill.cjs.)
//   node tests/smoke.cjs                         (this module)
//   ORIGINAL_MODULE_DIR=<original memory-module> node tests/smoke.cjs
//                                                (also checks the original module's backup check accepts our backup
//                                                 and the original module reads our data: tests/original-reads.cjs)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');
const { spawnSync } = require('node:child_process');
const { startFakeModel, loadModule } = require('./lib/fake-marinara.cjs');

const ROOT = path.join(__dirname, '..');
const ORIGINAL = process.env.ORIGINAL_MODULE_DIR || '';
const chats = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'chats.json'), 'utf8'));
let model;
let M;

test.before(async () => {
  model = await startFakeModel();
  // Dialogue lines: every quoted sentence (so the said-tag rules have lines to fill)
  await fetch(`${model.base}/__fail`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ quoteAll: true }) });
  M = loadModule(path.join(ROOT, 'memory-module'), { chats, characters: { k1: '휴고' }, llm: model.url });
});
test.after(() => {
  model?.stop();
  M?.X.flushVectors?.();
});

test('rooms are listed', async () => {
  const { body } = await M.call('GET', '/chats');
  assert.deepEqual(body.map((r) => r.id).sort(), ['room1', 'room2']);
});

test('memory is built in both rooms', async () => {
  await M.call('POST', '/settings', { connection: 'conn1' });
  for (const id of ['room1', 'room2']) {
    assert.equal((await M.call('POST', `/chats/${id}/enable`)).body.enabled, true);
    await M.call('POST', `/chats/${id}/start`, { fresh: true });
    const info = await M.settle(id);
    assert.equal(info.job?.error ?? null, null);
    assert.equal(info.sceneJob?.error ?? null, null);
    assert.ok(info.scenes.count > 0, `${id}: scenes`);
  }
});

test('said tags: off in a Korean room (nothing to read)', async () => {
  const { body } = await M.call('GET', '/lite/chats/room1/story-tags');
  assert.equal(body.room, true);
  assert.equal(body.on, false);
  assert.equal(body.found, 0);
});

test("said tags: an English roleplay room; choosing 'I' fills lines and English names are written as the card's name", async () => {
  let { body } = await M.call('GET', '/lite/chats/room2/story-tags');
  assert.equal(body.room, true);
  assert.equal(body.on, false);
  assert.ok(body.found > 0, 'said tags found');
  assert.equal(body.guess?.name, 'Adele');
  ({ body } = await M.call('POST', '/lite/chats/room2/story-tags', { pov: 'Adele' }));
  assert.equal(body.on, true);
  assert.equal(body.pov, 'Adele');
  assert.equal(M.X.settings().chats.room2.liteTagRoom, true);
  ({ body } = await M.call('POST', '/lite/chats/room2/story-tags', { names: { Hugo: '휴고' } }));
  assert.equal(body.names.Hugo, '휴고');
  const { body: view } = await M.call('GET', '/lite/chats/room2/quotes?filter=all&limit=500');
  const by = view.items.map((r) => r.by);
  assert.ok(by.includes('휴고'), "lines filled with the card's name");
  assert.ok(!by.includes('Hugo'), 'no line left under the English spelling');
  // Undo: back to not chosen, and the room is no longer marked
  ({ body } = await M.call('POST', '/lite/chats/room2/story-tags', { pov: null }));
  assert.equal(body.pov, null);
  assert.equal(M.X.settings().chats.room2.liteTagRoom, undefined);
});

test('review screens answer', async () => {
  for (const url of ['/lite/chats/room1/quotes?filter=all', '/chats/room1/lite/compare', '/lite/chats/room1/curate', '/lite/chats/room1/props', '/chats/room1/lite/snapshots', '/lite/connections']) {
    const r = await M.call('GET', url);
    assert.equal(r.status, 200, url);
    assert.ok(r.body && !r.body.error, `${url}: ${r.body?.error}`);
  }
  const { body } = await M.call('GET', '/lite/connections');
  assert.deepEqual(body.list.map((c) => c.id), ['conn1']);
});

test('meaning-search index: downloaded and uploaded again', async () => {
  const down = await M.call('GET', '/lite/chats/room1/vectors/download');
  assert.equal(down.status, 200, down.body?.error);
  const chunks = [];
  for await (const c of down.body) chunks.push(c);
  const file = Buffer.concat(chunks);
  const parsed = JSON.parse(file.toString('utf8'));
  assert.equal(parsed.v, 2);
  assert.ok(Object.keys(parsed.items).length > 0);
  const up = await M.call('POST', '/lite/chats/room1/vectors/upload', Readable.from([file]));
  assert.ok(!up.body?.error, up.body?.error);
});

test("'원작처럼 모두 쓰기': off by default, saved in settings, brings the original set back", async () => {
  const keys = async () => (await M.call('GET', '/chats/room1')).body.features.map((f) => f.key);
  assert.deepEqual((await M.call('GET', '/status')).body.liteFull, { on: false, by: null });
  assert.ok(!(await keys()).includes('notebook'), 'trimmed set by default');
  let r = await M.call('POST', '/settings/lite-full', { on: true });
  assert.deepEqual(r.body, { on: true, by: null });
  assert.equal(M.X.settings().liteFull, true);
  assert.ok((await keys()).includes('notebook'), 'the original set is back');
  assert.equal(M.X.featureSetting('room1', 'notebook').rpOff, undefined);
  r = await M.call('POST', '/settings/lite-full', { on: false });
  assert.deepEqual(r.body, { on: false, by: null });
  assert.equal(M.X.settings().liteFull, undefined);
  assert.ok(!(await keys()).includes('notebook'));
  const bad = await M.call('POST', '/settings/lite-full', { on: 'yes' });
  assert.ok(bad.body?.error || bad.status >= 400, 'refuses a value that is not true or false');
});

test('people fill: found in the built memory, drafted, saved; the fact rides in the backup (checked by the original below)', async () => {
  const found = (await M.call('POST', '/lite/chats/room1/person-fill/find', { name: '아델' })).body;
  assert.ok(!found.error, found.error);
  assert.ok(found.scenes.length > 0, 'scenes with 아델');
  const draft = (await M.call('POST', '/lite/chats/room1/person-fill/draft', { name: '아델', sceneIds: found.scenes.map((s) => s.id) })).body;
  assert.ok(!draft.error, draft.error);
  assert.deepEqual(draft.sent, found.scenes.map((s) => s.id));
  const saved = (await M.call('POST', '/lite/chats/room1/person-fill/save', { name: '아델', facts: [{ text: '경비대 사무실에 자주 들른다.', topic: 'life', sceneId: found.scenes[0].id }] })).body;
  assert.ok(!saved.error, saved.error);
  assert.equal(saved.added.length, 1);
  const { body } = await M.call('GET', '/chats/room1/backup');
  const fact = body.backup.files.scenes.facts.find((f) => f.id === saved.added[0]);
  assert.deepEqual([fact?.about, fact?.liteFill, fact?.liteTopic, fact?.edited], ['아델', true, 'life', true]);
});

let backup;
test('a keepsake travels inside the backup and comes back on restore', async () => {
  const saved = await M.call('POST', '/lite/chats/room1/props', { messageId: 'r1m20', item: { name: '손수건', details: '아델의 손수건', people: ['아델', '휴고'] } });
  assert.ok(saved.body.saved, 'saved');
  const { body } = await M.call('GET', '/chats/room1/backup');
  backup = body.backup;
  assert.ok(backup.files.scenes.liteProps, 'keepsakes ride inside scenes');
  assert.equal(backup.files.props, undefined, 'no file key the original does not know');
  if (ORIGINAL) {
    const B0 = require(path.join(ORIGINAL, 'lib', 'backup.cjs'));
    assert.doesNotThrow(() => B0.validate(structuredClone(backup)), "the original module's backup check accepts it");
  }
  // Gone, then restored from the backup
  const id = saved.body.saved;
  await M.call('DELETE', `/lite/chats/room1/prop/${id}`);
  assert.equal((await M.call('GET', '/lite/chats/room1/props')).body.items.length, 0);
  const preview = await M.call('POST', '/chats/room1/restore/preview', { backup: structuredClone(backup) });
  assert.ok(!preview.body?.error, preview.body?.error);
  const applied = await M.call('POST', '/chats/room1/restore/apply', { backup: structuredClone(backup) });
  assert.ok(!applied.body?.error, applied.body?.error);
  const items = (await M.call('GET', '/lite/chats/room1/props')).body.items;
  assert.deepEqual(items.map((x) => x.name), ['손수건']);
});

test('snapshots: made by hand, listed, restored', async () => {
  const made = await M.call('POST', '/chats/room1/lite/snapshots');
  assert.equal(made.body.made, true);
  const list = (await M.call('GET', '/chats/room1/lite/snapshots')).body.items;
  assert.ok(list.length >= 1);
  const back = await M.call('POST', `/chats/room1/lite/snapshots/${encodeURIComponent(list[0].name)}/restore`);
  assert.ok(!back.body?.error, back.body?.error);
});

test('a deleted message is noticed', async () => {
  const before = (await M.call('GET', '/chats/room1/lite/compare')).body;
  assert.ok(before.report, 'compared');
  const removed = chats.room1.messages.splice(2, 1);
  try {
    const after = (await M.call('GET', '/chats/room1/lite/compare')).body;
    assert.ok(after.report?.scenes?.missing > 0 || after.report?.scenes?.changed > 0 || after.canAccept !== before.canAccept, JSON.stringify(after.report?.scenes));
  } finally {
    chats.room1.messages.splice(2, 0, ...removed);
  }
});

test('the original module reads this data (going back)', { skip: !ORIGINAL && 'ORIGINAL_MODULE_DIR not set' }, () => {
  M.X.flushVectors?.();
  const r = spawnSync(process.execPath, [path.join(__dirname, 'original-reads.cjs')], {
    env: { ...process.env, ORIGINAL_MODULE_DIR: ORIGINAL, MM_DATA_DIR: M.dataDir, FAKE_LLM: model.url },
    encoding: 'utf8',
    timeout: 60000,
  });
  if (r.status !== 0) console.log(r.stdout, r.stderr);
  assert.equal(r.status, 0);
});
