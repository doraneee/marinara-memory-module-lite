'use strict';
// What belongs to one room and follows it: a branch, a backup put into another room, a deleted room, the room's own
// connection, other names, terms people call each other, facts merged into one.
//   node --test tests/rooms.cjs        (MODULE_DIR=<other memory-module> to run it on another edition)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { startFakeModel, loadModule } = require('./lib/fake-marinara.cjs');

const MODULE = process.env.MODULE_DIR || path.join(__dirname, '..', 'memory-module');
const lib = (name) => require(path.join(MODULE, 'lib', name));
const fixtures = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'chats.json'), 'utf8'));

const message = (n, extra) => ({ id: `m${n}`, role: n % 2 ? 'user' : 'assistant', characterId: n % 2 ? null : 'k1', content: n % 2 ? `${n}번째 말. "등불은 어디 있어?"` : `${n}번째 답. "창가에 있어."`, ...(extra ? { extra } : {}) });
const room = (count, more = {}) => ({ name: '방', persona: '아델', characterIds: ['k1'], metadata: {}, messages: Array.from({ length: count }, (_, i) => message(i + 1)), ...more });
/** The same messages under other ids, as a branch or a room brought in again has them. */
const copyOf = (from, prefix, upTo = Infinity) => ({ ...from, messages: from.messages.slice(0, upTo).map((m) => ({ ...m, id: `${prefix}-${m.id.slice(1)}` })) });

const chats = {};
const characters = { k1: '휴고' };
/** Room id -> message number -> what Marinara's tracker says for it. */
const trackers = {};
let model;
let M;

test.before(async () => {
  model = await startFakeModel();
  await fetch(`${model.base}/__fail`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ quoteAll: true }) });
  M = loadModule(MODULE, {
    chats,
    characters,
    llm: model.url,
    gameStates: { async getCommittedForMessages(id, list) { return new Map(list.map((m) => [m.id, trackers[id]?.(Number(/(\d+)$/.exec(m.id)[1]))]).filter(([, s]) => s)); } },
  });
  await M.call('POST', '/settings', { connection: 'conn1' });
});
test.after(() => {
  model?.stop();
  M?.X.flushVectors?.();
});

const post = async (url, body) => {
  const { status, body: answer } = await M.call('POST', url, body);
  assert.equal(status, 200, `${url}: ${answer?.error || status}`);
  return answer;
};
async function build(id) {
  await post(`/chats/${id}/enable`);
  await post(`/chats/${id}/start`, { fresh: true });
  const info = await M.settle(id);
  assert.equal(info.sceneJob?.error ?? null, null);
  assert.equal(info.job?.error ?? null, null);
  return M.X.loadScenes(id);
}
const setRoom = (id, more) => { const all = M.X.settings(); M.X.saveSettings({ ...all, chats: { ...all.chats, [id]: { ...(all.chats[id] || {}), ...more } } }); };
const roomSettings = (id) => M.X.settings().chats[id];

test('a branch keeps the whole memory: hidden messages kept for it, the story year, dates set by hand, OOC marks', async () => {
  chats.source = room(60);
  for (const m of chats.source.messages.slice(20, 26)) m.extra = { hiddenFromAI: true };
  trackers.source = trackers.branch = trackers.early = (n) => (n % 2 ? null : { date: `3월 ${1 + Math.floor(n / 8)}일`, time: '10:00' });
  await post('/chats/source/enable');
  M.X.liteSetKeep('source', ['m21', 'm22', 'm23', 'm24', 'm25', 'm26'], []);
  setRoom('source', { liteBaseYear: 2024 });
  await post('/chats/source/dates', { action: 'add', number: 11, date: '2024-05-01' });
  await post('/chats/source/ooc', { id: 'm3', ooc: true });
  const scenes = await build('source');
  const before = JSON.stringify([scenes, M.X.loadLedger('source'), roomSettings('source')]);

  chats.branch = copyOf(chats.source, 'b');
  const all = await M.X.inheritBranch('source', 'branch');
  assert.equal(all.matched, 60);
  const mine = M.X.loadScenes('branch');
  assert.equal(mine.scenes.length, scenes.scenes.length);
  assert.equal(mine.covered.length, scenes.covered.length);
  assert.equal(M.X.loadLedger('branch').processed.length, M.X.loadLedger('source').processed.length);
  assert.ok(mine.covered.every((m) => m.id.startsWith('b-')));
  assert.deepEqual(roomSettings('branch').liteKeep, ['b-21', 'b-22', 'b-23', 'b-24', 'b-25', 'b-26']);
  assert.deepEqual(roomSettings('branch').ooc, { 'b-3': true });
  assert.deepEqual(roomSettings('branch').dateFixes.map((f) => [f.id, f.number, f.date]), [['b-11', 11, '2024-05-01']]);
  assert.equal(roomSettings('branch').liteBaseYear, 2024);
  // The branch has nothing to match or read again, and the room it came from is as it was
  assert.equal(M.X.liteChangedAt(mine.covered, await M.service.chatMessages('branch')), -1);
  assert.equal(JSON.stringify([M.X.loadScenes('source'), M.X.loadLedger('source'), roomSettings('source')]), before);

  // From an earlier message: only what comes before it
  chats.early = copyOf(chats.source, 'e', 24);
  await M.X.inheritBranch('source', 'early');
  assert.ok(M.X.loadScenes('early').covered.length >= 20);
  assert.deepEqual(roomSettings('early').liteKeep, ['e-21', 'e-22', 'e-23', 'e-24']);
});

test('a branch keeps other names and the memories picked by hand', async () => {
  chats.named = room(40);
  await build('named');
  const table = M.X.loadNames('named');
  lib('aliases.cjs').addAlias(table, '늙은 경비대장', '휴고');
  M.X.saveNames('named', table);
  const pick = (id, number, text) => ({ sourceId: id, number, hash: lib('ledger.cjs').hashText(chats.named.messages[number - 1].content), text });
  const Selected = lib('selected.cjs');
  const items = [[pick('m2', 2, '창가에 있어.')], [pick('m30', 30, '창가에 있어.')]].map((parts) => ({ id: Selected.fingerprint(parts), title: '등불', summary: '등불은 창가에 있다', parts, createdAt: '2026-01-01T00:00:00Z' }));
  M.X.writeJson(path.join(M.dataDir, 'memory-module', 'chats', 'named.selected.json'), { version: 1, items });

  chats.namedBranch = copyOf(chats.named, 'n', 20);
  await M.X.inheritBranch('named', 'namedBranch');
  const A = lib('aliases.cjs');
  assert.equal(A.canonOf('늙은 경비대장', M.X.loadNames('namedBranch')), '휴고');
  const { body } = await M.call('GET', '/chats/namedBranch/selected-memories');
  assert.equal(body.items.length, 1); // the other one's message comes after the branch
  assert.deepEqual([body.items[0].parts[0].sourceId, body.items[0].parts[0].number, body.items[0].stale], ['n-2', 2, false]);
  assert.equal(body.items[0].id, Selected.fingerprint(body.items[0].parts));
});

test('a message edited after it was read: the branch keeps the memory and waits for the user, as the room does', async () => {
  chats.edited = room(60);
  const count = (await build('edited')).scenes.length;
  chats.edited.messages[9] = { ...chats.edited.messages[9], content: `${chats.edited.messages[9].content} 고친 글.` };
  assert.equal(await M.X.liteHoldIfApart('edited'), true);

  chats.editedAll = copyOf(chats.edited, 'a');
  await M.X.inheritBranch('edited', 'editedAll');
  const mine = M.X.loadScenes('editedAll');
  assert.equal(mine.scenes.length, count);
  assert.equal(mine.liteHold?.number, 10);
  assert.equal(M.X.loadLedger('editedAll').processed.length, M.X.loadLedger('edited').processed.length);

  // A branch from before the edited message has nothing to wait for
  chats.editedEarly = copyOf(chats.edited, 'y', 8);
  assert.equal((await M.X.inheritBranch('edited', 'editedEarly')).matched, 8);
  assert.ok(M.X.loadScenes('editedEarly').scenes.length > 0);
  assert.equal(M.X.loadScenes('editedEarly').liteHold, undefined);
});

test('a branch that cannot take the memory leaves nothing behind', async () => {
  chats.longer = copyOf(chats.edited, 'l');
  chats.longer.messages.push({ ...message(61), id: 'l-61' });
  await assert.rejects(M.X.inheritBranch('edited', 'longer'));
  assert.equal(roomSettings('longer'), undefined);
  assert.equal(M.X.loadScenes('longer'), null);
});

test('a backup put into the room brought in again: OOC marks and dates set by hand follow the messages', async () => {
  const { body: made } = await M.call('GET', '/chats/source/backup');
  chats.again = copyOf(chats.source, 'r');
  trackers.again = trackers.source;
  await post('/chats/again/enable');
  await post('/chats/again/restore/apply', { backup: made.backup, crossRoom: true });
  const own = roomSettings('again');
  assert.deepEqual(own.ooc, { 'r-3': true });
  assert.deepEqual(own.dateFixes.map((f) => [f.id, f.date]), [['r-11', '2024-05-01']]);
  assert.ok(['r-21', 'r-26'].every((id) => own.liteKeep.includes(id)));
  assert.equal(M.X.liteChangedAt(M.X.loadScenes('again').covered, await M.service.chatMessages('again')), -1);
  // The backup itself is not changed by being read
  assert.deepEqual(roomSettings('source').ooc, { m3: true });
});

test('memory matched to new message ids keeps the marks saved on the way', async () => {
  chats.moved = room(40);
  await build('moved');
  setRoom('moved', { ooc: { m5: true }, dateFixes: [{ id: 'm7', number: 7, date: '2024-06-01', time: null }] });
  // Brought in again with other ids, and some of the old messages hidden meanwhile
  chats.moved = copyOf(chats.moved, 'v');
  for (const m of chats.moved.messages.slice(9, 14)) m.extra = { hiddenFromAI: true };
  const done = await M.X.liteAlign('moved', 'accept');
  assert.equal(done.applied, true);
  const own = roomSettings('moved');
  assert.deepEqual(own.ooc, { 'v-5': true });
  assert.deepEqual(own.dateFixes.map((f) => f.id), ['v-7']);
  assert.deepEqual([...own.liteKeep].sort(), ['v-10', 'v-11', 'v-12', 'v-13', 'v-14']);
  assert.equal((await M.service.chatMessages('moved')).length, 40);
});

test('a deleted room leaves nothing, and what an earlier version left is listed', async () => {
  chats.gone = room(30);
  await build('gone');
  assert.equal((await post('/chats/gone/lite/snapshots')).made, true);
  const copies = path.join(M.dataDir, 'memory-module', 'lite-snapshots');
  assert.ok(fs.existsSync(path.join(copies, 'gone')));
  delete chats.gone;
  assert.deepEqual(await M.X.purgeIfGone(['gone']), ['gone']);
  assert.equal(fs.existsSync(path.join(copies, 'gone')), false);
  assert.equal(roomSettings('gone'), undefined);

  fs.mkdirSync(path.join(copies, 'long-gone', '20260101T000000000Z__manual'), { recursive: true });
  fs.writeFileSync(path.join(copies, 'long-gone', '20260101T000000000Z__manual', 'meta.json'), '{"version":1}');
  const left = (await M.call('GET', '/orphans')).body.orphans.find((o) => o.id === 'long-gone');
  assert.deepEqual([left?.files, left?.copies, left?.bytes > 0, left?.settingsOnly], [0, 1, true, false]);
  await M.call('DELETE', '/orphans/long-gone');
  assert.equal(fs.existsSync(path.join(copies, 'long-gone')), false);
});

test('a room with a connection of its own needs no common one', async () => {
  const all = M.X.settings();
  M.X.saveSettings({ ...all, connection: null });
  try {
    chats.own = { ...fixtures.room2, characterIds: ['k1'] };
    await post('/chats/own/lite-connection', { connection: 'conn1' });
    const scenes = await build('own');
    assert.ok(scenes.scenes.length > 0);
    assert.equal((await M.call('GET', '/lite/chats/own/reset')).body.connection, true);
    assert.equal((await M.call('GET', '/lite/chats/own/curate')).body.connection, true);
    // English memory is shown in Korean: translated through the room's connection
    let view;
    for (let i = 0; i < 80; i++) {
      view = (await M.call('GET', '/chats/own/translations')).body;
      if (!view.missing && !view.working) break;
      await new Promise((r) => setTimeout(r, 100));
    }
    assert.equal(view.error ?? null, null);
    assert.equal(view.missing, 0);
    assert.ok(Object.keys(view.items || {}).length > 0);
    // A room without one still says what is missing
    assert.equal((await M.call('GET', '/lite/chats/moved/reset')).body.connection, false);
  } finally {
    M.X.saveSettings({ ...M.X.settings(), connection: 'conn1' });
  }
});

test("a renamed card: the new name without a restart, and what was read stays", async () => {
  chats.card = room(30);
  const scenes = await build('card');
  assert.equal((await M.service.chatMessages('card'))[1].speaker, '휴고');
  characters.k1 = '휴고 경';
  const now = Date.now;
  Date.now = () => now() + 60_000;
  try {
    const messages = await M.service.chatMessages('card');
    assert.equal(messages[1].speaker, '휴고 경');
    assert.equal(M.X.liteChangedAt(scenes.covered, messages), -1);
  } finally {
    Date.now = now;
    characters.k1 = '휴고';
  }
});

test('deleting a merged fact takes the facts it was made of; a fact it only replaced comes back', async () => {
  chats.facts = room(30);
  const store = structuredClone(await build('facts'));
  const S = lib('scenes.cjs');
  const sceneId = store.scenes[0].id;
  const fact = (id, more = {}) => ({ id, about: '휴고', text: `${id}의 내용`, sceneId, evidence: [], createdAt: '2026-01-01T00:00:00Z', ...more });
  store.facts = [
    fact('F1', { replacedBy: 'F3' }), fact('F2', { replacedBy: 'F3' }), // merged into F3
    fact('F3', { replacedBy: 'F5', sources: ['F1', 'F2'] }), fact('F4', { replacedBy: 'F5' }), // F3 and F4 merged into F5
    fact('F5', { sources: ['F3', 'F4'] }),
    fact('F6', { replacedBy: 'F7' }), fact('F7'), // F7 took the place of F6
    fact('F8', { replacedBy: 'F9' }), fact('F9', { sources: ['F8', 'F1'] }),
  ];
  M.X.saveScenes('facts', store);
  const live = () => S.liveFacts(M.X.loadScenes('facts')).map((f) => f.id);
  assert.deepEqual(live(), ['F5', 'F7', 'F9']);
  const first = await M.call('DELETE', '/chats/facts/facts/F5');
  assert.deepEqual([...first.body.ids].sort(), ['F1', 'F2', 'F3', 'F4', 'F5']);
  assert.deepEqual(live(), ['F7', 'F9']);
  assert.deepEqual(M.X.loadScenes('facts').facts.find((f) => f.id === 'F9').sources, ['F8']);
  assert.deepEqual((await M.call('DELETE', '/chats/facts/facts/F7')).body.ids, ['F7']);
  assert.deepEqual(live(), ['F6', 'F9']);
  assert.equal((await M.call('DELETE', '/chats/facts/facts/F7')).status, 400);
});

test('terms people call each other say who is spoken to; one the program noticed itself only fills in', async () => {
  const S = lib('scenes.cjs');
  const A = lib('aliases.cjs');
  const Addr = lib('address.cjs');
  const content = { 2: '"별지기, 이쪽이야."', 4: '"별지기, 나도 그렇게 부를래."', 8: '"별지기, 이리 와."' };
  characters.k2 = '세라';
  chats.terms = room(40, { characterIds: ['k1', 'k2'] });
  for (const [n, text] of Object.entries(content)) chats.terms.messages[n - 1].content = text;
  const built = await build('terms');
  const messages = await M.service.chatMessages('terms');
  const saved = { 2: ['휴고', null], 4: ['아델', '휴고'], 8: ['휴고', '세라'] };
  /** Speaker and listener of the three lines after the dialogue rules, with this address book. */
  const after = (entries) => {
    const store = structuredClone(built);
    const line = (n) => store.scenes.flatMap((s) => [...s.events.flatMap((e) => e.quotes || []), ...(s.loose || [])]).find((q) => q.number === Number(n));
    for (const [n, [by, to]] of Object.entries(saved)) {
      Object.assign(line(n), { by, to });
      for (const key of ['toGuess', 'liteTurn', 'liteTurnBy', 'liteTurnTo', 'attributionFp']) delete line(n)[key];
    }
    M.X.saveAddress('terms', { ...Addr.emptyBook(), entries: entries.map(([from, to, count, more], i) => ({ id: `e${i}`, from, to, term: '별지기', count, source: 'auto', firstSeen: { n: 1, s: 1 }, lastSeen: { n: 9, s: 1 }, ...more })) });
    A.using('terms', () => S.enforceAttributionRules(store, messages));
    return Object.keys(saved).map((n) => [line(n).by, line(n).to]);
  };
  const untouched = Object.values(saved);
  assert.deepEqual(after([]), untouched);
  // Noticed by the program: the missing listener is filled in, nothing that is there is changed
  assert.deepEqual(after([['휴고', '아델', 7]]), [['휴고', '아델'], ['아델', '휴고'], ['휴고', '세라']]);
  assert.deepEqual(after([['휴고', '아델', 4]]), untouched); // too rare
  assert.deepEqual(after([['휴고', '아델', 20], ['아델', '휴고', 2]]), untouched); // used both ways
  assert.deepEqual(after([['휴고', '아델', 20, { useForCheck: false }]]), untouched); // switched off
  // The user's own: the one called that never says it
  const own = after([['휴고', '아델', 1, { source: 'user' }]]);
  assert.deepEqual(own[0], ['휴고', '아델']);
  assert.notEqual(own[1][0], '아델');
  assert.ok(own[2][1].split('·').includes('아델'));
  delete characters.k2;
});

test('answers of the model: thinking text, the language note, messages before a halved batch', async () => {
  const N = lib('names.cjs');
  const table = lib('aliases.cjs').emptyTable();
  const ask = { names: [{ name: '늙은 경비대장', scenes: ['S1'] }], people: [{ name: '휴고' }] };
  const reply = '<think>{"same": 헷갈린다}</think>\n```json\n{"same":[{"name":"늙은 경비대장","person":"휴고","sure":"high","why":"S1","scenes":["S1"]},]}\n```';
  assert.deepEqual(N.parseSameNameReply(reply, ask, table).map((x) => [x.name, x.person, x.sure]), [['늙은 경비대장', '휴고', 'high']]);

  const sent = [];
  let refuse = true;
  const provider = { async chatComplete(messages, options) { sent.push({ messages, options }); if (refuse && options.reasoningEffort) { refuse = false; throw Error('unknown field reasoning'); } return { content: '{"ok":true}', finishReason: 'stop', usage: null }; } };
  await M.X.askModel({ provider, model: 'x', name: 'x', lang: 'en', extra: { light: { reasoningEffort: 'minimal' } } }, [{ role: 'user', content: 'read this' }]);
  assert.equal(sent.length, 2);
  assert.equal(sent[1].messages[0].content, sent[0].messages[0].content);

  if (!M.X.readBatch) return assert.fail('readBatch is not reachable');
  const L = lib('ledger.cjs');
  const messages = L.prepareMessages(Array.from({ length: 4 }, (_, i) => ({ id: `x${i}`, number: i + 1, role: 'user', speaker: '아델', content: `글 ${i + 1}번.` })));
  const seen = [];
  const strict = { async chatComplete(asked) { const user = asked.at(-1).content; seen.push(user); return { content: seen.length <= 2 ? '못 읽겠어요' : '{"open":[],"update":[],"close":[]}', finishReason: 'stop', usage: null }; } };
  const parts = await M.X.readBatch({ provider: strict, model: 'x', name: 'y' }, L.emptyLedger(), messages.slice(1, 3), messages.slice(0, 1), true);
  assert.equal(parts.length, 2);
  // The second half is read with the message before it (it was sent with none)
  assert.match(seen.at(-1), /글 2번/);
});

test('words cut and put together as they are', () => {
  const S = lib('scenes.cjs');
  const long = 'The old warehouse behind the harbour offices, next to the fish market and the three rusty cranes, Las Vegas';
  assert.equal(S.placeText(`${'a'.repeat(60)} ${'b'.repeat(33)}s ${'c'.repeat(30)}`), `${'a'.repeat(60)} ${'b'.repeat(33)}s`);
  assert.ok(S.placeText(long).length <= 100);
  const K = lib('knowledge.cjs');
  assert.equal(K.unknownMarker({ unaware: ['하준'] }, ['하준', '아델']), ' (하준은 모름)');
  assert.equal(K.unknownMarker({ unaware: ['세라'] }, ['세라', '아델']), ' (세라는 모름)');
  const R = require(path.join(MODULE, 'marinara-memory-runtime.cjs'));
  assert.doesNotMatch(R.sanitize('a {{{random::a::b}}} b {{{{x}}}}'), /\{\{|\}\}/);
  assert.equal(R.patchSource('one;\ntwo;', { anchor: 'one;', insert: ' // $& $1 $$' }), 'one; // $& $1 $$\ntwo;');
});

test('replies that come in while the chapters are made again are read right after', async () => {
  chats.chapters = room(160);
  const before = (await build('chapters')).covered.length;
  await fetch(`${model.base}/__delay/100`);
  try {
    await post('/chats/chapters/chapters/rebuild');
    await new Promise((r) => setTimeout(r, 30));
    assert.equal(M.X.sceneJobs.get('chapters')?.reason, 'chapters');
    for (let n = 161; n <= 200; n++) chats.chapters.messages.push(message(n));
    await M.service.processChat('chapters', { reason: 'reply' });
  } finally {
    await fetch(`${model.base}/__delay/0`);
  }
  for (let i = 0; i < 100 && M.X.loadScenes('chapters').covered.length <= before; i++) await new Promise((r) => setTimeout(r, 100));
  assert.ok(M.X.loadScenes('chapters').covered.length > before);
  await M.settle('chapters');
});

test('getting lines ready for a reply can fail without ending the server', async () => {
  // Marinara stops at a promise nobody catches
  const bad = [];
  const note = (error) => bad.push(String(error?.message || error));
  process.on('unhandledRejection', note);
  const before = M.X.settings();
  try {
    chats.ready = { ...fixtures.room1 };
    await build('ready');
    M.X.saveSettings({ ...M.X.settings(), memoryLanguage: 'en' });
    await fetch(`${model.base}/__delay/200`);
    assert.equal((await M.call('GET', '/chats/ready')).body.translationPrep.working, true);
    // The memory turns into something that cannot be read while the lines are on their way
    const store = M.X.loadScenes('ready');
    M.X.saveScenes('ready', { ...store, scenes: [...store.scenes, null] });
    await new Promise((r) => setTimeout(r, 1200));
    M.X.saveScenes('ready', store);
    const { translationPrep } = (await M.call('GET', '/chats/ready')).body;
    assert.deepEqual(bad, []);
    assert.equal(translationPrep.working, false);
    assert.ok(translationPrep.error);
  } finally {
    await fetch(`${model.base}/__delay/0`);
    M.X.saveSettings({ ...M.X.settings(), memoryLanguage: before.memoryLanguage });
    process.off('unhandledRejection', note);
  }
});
