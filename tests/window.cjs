'use strict';
// What a reply is sent word for word, and what the memory has to hold by then: messages hidden by Marinara's chat summary,
// the message limit, old messages dropped in steps, and texts from DM chats (Marinara 2.5.4).
//   node --test tests/window.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { startFakeModel, loadModule } = require('./lib/fake-marinara.cjs');

const message = (n, extra) => ({ id: `m${n}`, role: n % 2 ? 'user' : 'assistant', characterId: n % 2 ? null : 'k1', content: n % 2 ? `${n}번째 말. "등불은 어디 있어?"` : `${n}번째 답. "창가에 있어."`, ...(extra ? { extra } : {}) });
const text = (n) => ({ id: `t${n}`, role: 'system', characterId: null, content: `[Text message] ${n}번째 문자`, extra: { storyText: true } });
const room = (count, metadata = {}, extra = {}) => ({ name: '방', persona: '아델', characterIds: ['k1'], metadata, messages: Array.from({ length: count }, (_, i) => message(i + 1)), ...extra });
const hidden = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => `m${from + i}`);

const chats = {};
const summaryTable = {};
let model;
let M;

test.before(async () => {
  model = await startFakeModel();
  await fetch(`${model.base}/__fail`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ quoteAll: true }) });
  M = loadModule(path.join(__dirname, '..', 'memory-module'), { chats, characters: { k1: '휴고' }, llm: model.url, summaryTable, gameStates: { async getCommittedForMessages() { return new Map(); } } });
});
test.after(() => {
  model?.stop();
  M?.X.flushVectors?.();
});

/** The first message (its number) a reply gets, as the module counts it before that reply. */
async function firstSent(id, body) {
  let view = await M.service.chatMessages(id);
  const at = view.findIndex((m) => m.id === body?.regenerateMessageId);
  if (at >= 0) view = view.slice(0, at);
  return view[view.length - Math.min(view.length, (await M.X.liteReplyWindow(id, view, body)).sent)].number;
}
const next = { userMessage: '다음 말' };

test('messages hidden by the chat summary are still read: kept in the room (to 2.5.3) or apart (2.5.4)', async () => {
  const hide = (r) => { for (const m of r.messages.slice(4, 20)) m.extra = { hiddenFromAI: true }; return r; };
  const entry = { id: 'e1', hiddenMessageIds: hidden(5, 20) };
  chats.kept = hide(room(40, { summaryEntries: [entry] }));
  summaryTable.kept = [entry]; // what 2.5.4 hands out also has the entries still left in the room
  chats.apart = hide(room(40));
  summaryTable.apart = [entry];
  chats.byHand = hide(room(40));
  for (const id of ['kept', 'apart']) {
    assert.equal((await M.service.chatMessages(id)).length, 40, id);
    assert.equal((await M.X.liteAlignRows(id)).filter((r) => r.hidden).length, 0, id);
  }
  // Hidden by hand: not part of the story any more
  assert.equal((await M.service.chatMessages('byHand')).length, 24);
});

test('without steps the limit is counted as before', async () => {
  chats.plain = room(60);
  assert.equal(await M.X.chatWindow('plain'), 30);
  chats.plain.metadata = { contextMessageLimit: 20 };
  assert.equal(await M.X.chatWindow('plain'), 20);
  assert.equal(await firstSent('plain', next), 42); // 19 old ones and the new one
  assert.equal(await firstSent('plain', { regenerateMessageId: 'm60' }), 40);
});

test('old messages dropped in steps', async () => {
  chats.steps = room(60, { contextMessageLimit: 30, historyDropStep: 10 });
  assert.equal(await M.X.chatWindow('steps'), 20);
  // 61 messages, 31 too many: 40 leave
  assert.equal(await firstSent('steps', next), 41);
  chats.steps.messages.length = 59; // 60 messages: 30 leave
  assert.equal(await firstSent('steps', next), 31);
  assert.equal(await firstSent('steps', { regenerateMessageId: 'm58' }), 31); // 57 left, 27 too many
  chats.steps.metadata.historyDropStep = '10';
  assert.equal(await M.X.chatWindow('steps'), 20);
  for (const off of [undefined, null, 0, 1, 'x', true]) {
    chats.steps.metadata.historyDropStep = off;
    assert.equal(await M.X.chatWindow('steps'), 30, String(off));
  }
  // At most half the limit; Marinara's Advanced Memory sizes the history by itself
  Object.assign(chats.steps.metadata, { contextMessageLimit: 12, historyDropStep: 50 });
  assert.equal(await M.X.chatWindow('steps'), 6);
  chats.steps.metadata.advancedMemory = { enabled: true };
  assert.equal(await M.X.chatWindow('steps'), 12);
  // The newest user message never leaves with a step
  const roles = (list) => list.map((role) => ({ role }));
  assert.equal(M.X.liteStepCut(roles(['user', 'assistant', 'user', 'assistant', 'assistant', 'assistant']), 5, 2), 2);
  assert.equal(M.X.liteStepCut(roles(['assistant', 'user', 'assistant', 'assistant', 'assistant', 'assistant']), 5, 2), 1);
});

test('hidden messages and a new start are not counted, texts from DM chats are', async () => {
  chats.count = room(60, { contextMessageLimit: 30, historyDropStep: 10 });
  chats.count.messages[49].extra = { hiddenFromAI: true }; // 60 with the new one: 30 leave
  assert.equal(await firstSent('count', next), 31);
  chats.count.messages[24].extra = { isConversationStart: true }; // from 25 on: 36, 10 leave
  assert.equal(await firstSent('count', next), 35);
  chats.texts = room(60, { contextMessageLimit: 30 });
  for (let i = 0; i < 10; i++) chats.texts.messages.splice(60 - i * 4, 0, text(i));
  // the newest 30 rows with the new message are 29 old rows, 6 of them texts
  const first = await firstSent('texts', next);
  const view = await M.service.chatMessages('texts');
  assert.equal(view.filter((m) => m.number >= first).length, 23);
  assert.equal(await M.X.chatWindow('texts'), 23); // 6 texts in the newest 30, room for one more
  // New texts in a DM chat come in before the next message: one more leaves
  chats.dmA = { ...room(0, { dmOriginChatId: 'texts' }), mode: 'conversation' };
  chats.dmA.messages.push({ ...message(2), createdAt: '2026-02-01T00:00:00Z' });
  chats.texts.metadata.storyTextCursors = { dmA: '2026-02-01T00:00:00Z' };
  assert.equal(await firstSent('texts', next), first);
  chats.texts.metadata.storyTextCursors = { dmA: '2026-01-31T00:00:00Z' };
  assert.ok((await firstSent('texts', next)) > first);
  // The very first ones, before Marinara has noted that chat: those after the story's last reply
  chats.texts.metadata.storyTextCursors = undefined;
  assert.ok((await firstSent('texts', next)) > first);
  chats.dmA.messages[0].createdAt = '2025-12-31T00:00:00Z';
  assert.equal(await firstSent('texts', next), first);
  chats.dmA.messages[0].createdAt = '2026-02-01T00:00:00Z';
  // A linked chat counts when it is part of the story; another story's chat never does
  Object.assign(chats.dmA, { connectedChatId: 'texts', metadata: {} });
  chats.texts.connectedChatId = 'dmA';
  assert.equal(await firstSent('texts', next), first);
  chats.dmA.metadata = { linkedRoleplayInStory: true };
  assert.ok((await firstSent('texts', next)) > first);
  Object.assign(chats.dmA, { connectedChatId: null, metadata: { dmOriginChatId: 'count' } });
  chats.texts.connectedChatId = null;
  assert.equal(await firstSent('texts', next), first);
  Object.assign(chats.dmA, { metadata: { dmOriginChatId: 'texts' } });
  assert.ok((await firstSent('texts', { impersonate: true })) <= first); // written for the player: nothing comes in
});

for (const [name, metadata, texting] of [
  ['one at a time', { contextMessageLimit: 30 }, false],
  ['in steps', { contextMessageLimit: 30, historyDropStep: 10 }, false],
  ['in steps, with texts every turn', { contextMessageLimit: 30, historyDropStep: 10 }, true],
  ['one at a time, with texts every turn', { contextMessageLimit: 30 }, true],
  ['small limit in steps', { contextMessageLimit: 12, historyDropStep: 10 }, false],
]) {
  test(`nothing falls between what is sent and the memory: ${name}`, async () => {
    const id = `run-${name.replace(/\W+/g, '-')}`;
    chats[id] = room(40, metadata);
    delete chats.dm;
    const { limit, step } = { limit: metadata.contextMessageLimit, step: Math.min(metadata.historyDropStep || 1, Math.floor(metadata.contextMessageLimit / 2)) };
    await M.call('POST', '/settings', { connection: 'conn1' });
    await M.call('POST', `/chats/${id}/enable`);
    await M.call('POST', `/chats/${id}/start`, { fresh: true });
    await M.settle(id);
    let n = 40;
    for (let turn = 1; turn <= 14; turn++) {
      const list = chats[id].messages;
      // An answer in the DM chat: Marinara puts it into the story before the next message
      if (texting) (chats.dm ||= { ...room(0, { dmOriginChatId: id }), mode: 'conversation' }).messages.push({ ...message(2), id: `dm${turn}`, createdAt: `2026-02-01T00:${String(turn).padStart(2, '0')}:00Z` });
      await M.X.syncBeforeReply(id, { chatId: id, userMessage: '다음 말' });
      if (texting) { list.push(text(`a${turn}`)); metadata.storyTextCursors = { dm: chats.dm.messages.at(-1).createdAt }; }
      list.push({ ...message(1), id: `u${turn}`, content: `${++n}번째 말. "이제 어디로 가?"` });
      // Marinara: whole steps from the oldest, `limit` messages at the most
      const cut = list.length > limit ? Math.ceil((list.length - limit) / step) * step : 0;
      const sent = new Set(list.slice(cut).map((m) => m.id));
      const outside = M.X.windows.get(id);
      const scenes = M.X.loadScenes(id).scenes.filter((s) => s.start < outside); // the scenes a reply may be reminded of
      const unread = list.map((m, i) => ({ ...m, number: i + 1 })).filter((m) => m.role !== 'system' && !sent.has(m.id) && !scenes.some((s) => m.number >= s.start && m.number <= s.end));
      // Only what texts pushed out for the first time is not read in time, and that goes in as it is
      if (!(texting && turn <= 2)) assert.deepEqual(unread.map((m) => m.number), [], `turn ${turn}`);
      const asIs = M.X.liteUnreadBlock(id);
      assert.deepEqual(unread.filter((m) => !asIs.items.some((x) => x.id === m.id)).map((m) => m.number), [], `turn ${turn}: nothing missing`);
      if (!unread.length) assert.equal(asIs.text, '', `turn ${turn}: nothing added`);
      list.push({ ...message(2), id: `r${turn}`, content: `${++n}번째 답. "호수 쪽으로."` });
      await M.service.processChat(id, { reason: 'reply' });
      await M.settle(id);
      if (texting) list.push(text(`b${turn}`)); // the player's own text
    }
  });
}

test('a gap left in the memory: the count shown is what reading again makes new, and the gap is filled', async () => {
  const id = 'gap';
  chats[id] = room(60, { contextMessageLimit: 20 });
  // 21 to 30 were hidden when the memory was built, and are part of the story again now
  for (const m of chats[id].messages.slice(20, 30)) m.extra = { hiddenFromAI: true };
  await M.call('POST', '/settings', { connection: 'conn1' });
  await M.call('POST', `/chats/${id}/enable`);
  await M.call('POST', `/chats/${id}/start`, { fresh: true });
  await M.settle(id);
  const before = M.X.loadScenes(id).scenes;
  assert.ok(M.X.loadScenes(id).covered.every((m) => m.c), 'the tracker is written down');
  for (const m of chats[id].messages.slice(20, 30)) delete m.extra;
  const shown = (await M.call('GET', `/chats/${id}/lite/compare`)).body.reread;
  assert.equal(shown.scenes, before.filter((s) => s.end > 20).length);
  assert.ok(shown.scenes < before.length);
  const done = (await M.call('POST', `/chats/${id}/lite/scene-reread`)).body;
  assert.equal(done.dropped, shown.scenes);
  await M.settle(id);
  const read = new Set(M.X.loadScenes(id).scenes.flatMap((s) => s.messages.map((m) => m.id)));
  assert.deepEqual(hidden(1, 40).filter((m) => !read.has(m)), []);
});

/** A room whose memory is up to date for no limit (the newest 22 messages not in a scene yet). */
async function built(id, r) {
  chats[id] = r;
  await M.call('POST', '/settings', { connection: 'conn1' });
  await M.call('POST', `/chats/${id}/enable`);
  await M.call('POST', `/chats/${id}/start`, { fresh: true });
  await M.settle(id);
  assert.equal(M.X.loadScenes(id).covered.length, r.messages.length - 22);
}
const before = async (id, body = next) => { await M.X.syncBeforeReply(id, { chatId: id, ...body }); return M.service.renderLedger(id); };
const HEAD = '[최근 대화 바로 앞]';

test('a limit turned on: what no scene holds yet goes into that reply as it is, and only there', async () => {
  await built('cut', room(60));
  assert.ok(!(await before('cut')).includes(HEAD), 'no limit: nothing added');
  Object.assign(chats.cut.metadata, { contextMessageLimit: 20, historyDropStep: 10 }); // 51 to 60 are sent, 1 to 38 are in scenes
  const text = await before('cut');
  const block = M.X.liteUnreadBlock('cut');
  assert.deepEqual(block.items.map((m) => m.number), [39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]);
  const lines = block.text.split('\n');
  assert.equal(lines[0], HEAD);
  assert.equal(lines[2], '아델: 39번째 말. "등불은 어디 있어?"');
  assert.equal(lines.at(-1), '휴고: 50번째 답. "창가에 있어."');
  // The last thing before the closing instructions, once, and the memory is otherwise as it was
  assert.ok(text.includes(`${block.text}\n\n[End of memory.`));
  assert.equal(text.split(HEAD).length, 2);
  assert.ok(text.includes('[지난 장면들]'));
  // The same for a reply made again; the screen says why
  assert.ok((await before('cut', { regenerateMessageId: 'm60' })).includes(HEAD));
  await before('cut');
  const report = (await M.call('GET', '/chats/cut/recall-report')).body;
  assert.deepEqual(report.sections.find((x) => x.section === '최근 대화 바로 앞').items.length, 12);
  // The room's memory turned off: nothing of it goes in
  await M.call('POST', '/chats/cut/disable');
  assert.equal(M.service.renderLedger('cut'), '');
  assert.ok(!(await M.call('GET', '/chats/cut/recall-report')).body.sections.some((x) => x.section === '최근 대화 바로 앞'));
  await M.call('POST', '/chats/cut/enable');
  // Read by the memory after that reply: gone from the next one
  chats.cut.messages.push({ ...message(61) }, { ...message(62) });
  await M.service.processChat('cut', { reason: 'reply' });
  await M.settle('cut');
  assert.ok(!M.service.renderLedger('cut').includes(HEAD), 'gone as soon as a scene holds them');
  assert.ok(!(await before('cut')).includes(HEAD));
});

test('the memory keeps its size: the newest that fit, and the end of a message longer than that', async () => {
  const long = (n, size) => ({ ...message(n), content: `${n}번째. ${'가나다라 마바사아. '.repeat(Math.ceil(size / 11)).slice(0, size)} 끝${n}` });
  await built('long', { ...room(0), messages: Array.from({ length: 60 }, (_, i) => (i < 38 ? message(i + 1) : long(i + 1, 3000))) });
  chats.long.metadata = { contextMessageLimit: 20, historyDropStep: 10 };
  const text = await before('long');
  const { items, text: block } = M.X.liteUnreadBlock('long');
  assert.deepEqual(items.map((m) => m.number), [45, 46, 47, 48, 49, 50]);
  assert.ok(block.length <= 20000 && text.length <= 40000, `${block.length}, ${text.length}`);
  assert.ok(text.includes('[지난 장면들]'), 'the scenes are still there');
  chats.long.messages[49] = long(50, 30000);
  await before('long');
  const one = M.X.liteUnreadBlock('long');
  assert.deepEqual(one.items.map((m) => m.number), [50]);
  assert.ok(one.text.length <= 20000 && one.text.endsWith('끝50') && one.text.includes('휴고: …'), String(one.text.length));
});

test('left out: talk outside the story, what one character is not to see, what the user hid', async () => {
  const r = room(60);
  r.messages[40].content = '(OOC: 잠깐 쉬었다 하자)';
  r.messages[41].content = '(OOC: 네, 쉬었다 해요)';
  r.messages[43].extra = { hiddenFromAICharacterIds: ['k1'] };
  await built('some', r);
  chats.some.metadata = { contextMessageLimit: 20, historyDropStep: 10 };
  await before('some');
  assert.deepEqual(M.X.liteUnreadBlock('some').items.map((m) => m.number), [39, 40, 43, 45, 46, 47, 48, 49, 50]);
  chats.some.messages[44].extra = { hiddenFromAI: true }; // 60 are counted now: 40 leave, up to 41
  await before('some');
  assert.deepEqual(M.X.liteUnreadBlock('some').items.map((m) => m.number), [39, 40]);
});

test('the memory model out of reach for many replies: still nothing missing', async () => {
  await built('down', room(60, { contextMessageLimit: 30 }));
  for (let turn = 1; turn <= 12; turn++) {
    const text = await before('down');
    const list = chats.down.messages;
    list.push({ ...message(1), id: `du${turn}`, content: `${59 + turn * 2}번째 말. "거기 누구 있어?"` });
    const read = new Set(M.X.loadScenes('down').covered.map((m) => m.id));
    for (const m of list.slice(0, -30)) assert.ok(read.has(m.id) || text.includes(m.content), `turn ${turn}: ${m.id}`);
    list.push({ ...message(2), id: `dr${turn}`, content: `${60 + turn * 2}번째 답. "여기 있어."` });
  }
});

test('an old message edited: its scene is left out of the next reply, the messages are not', async () => {
  await built('edit', room(60));
  chats.edit.metadata = { contextMessageLimit: 20 };
  chats.edit.messages[36].content = '37번째 말, 고친 것. "등불은 여기 있어."';
  const text = await before('edit');
  assert.ok(text.includes('37번째 말, 고친 것.'));
  assert.deepEqual(M.X.liteUnreadBlock('edit').items.map((m) => m.number), [37, 38, 39, 40, 41]);
});

test("an English memory: the heading in English, the messages as they are and never sent to be translated", async () => {
  await built('english', room(60));
  chats.english.metadata = { contextMessageLimit: 20, historyDropStep: 10 };
  M.X.saveSettings({ ...M.X.settings(), memoryLanguage: 'en' });
  try {
    const text = await before('english');
    assert.ok(text.includes('[Just before the recent messages]'));
    assert.ok(text.includes('아델: 39번째 말. "등불은 어디 있어?"'));
    assert.ok(!M.X.injectionLines('english', 'en').some((l) => l.includes('39번째 말')));
  } finally {
    M.X.saveSettings({ ...M.X.settings(), memoryLanguage: 'auto' });
  }
});
