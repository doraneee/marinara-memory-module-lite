'use strict';
// 사실 › 인물 찾아 채우기 (memory-module/lib/person-fill.cjs and the /lite/chats/:id/person-fill/* routes), with a fake
// Marinara and a fake memory model:
//   · found by name (other names from the name table and typed ones too) in the memory already written (scenes, facts),
//     never in the chat messages
//   · drafted by one model call, the picked scenes up to BUDGET characters at a time (the rest in a later call); words
//     that say the same as a known fact or an earlier draft are dropped
//   · saved: only the picked drafts, like facts added by hand, with the draft's topic. In a room with several characters,
//     those not in the fact's scene do not know it yet
// Every name and line here is made up (로크 · 아델 · 시빌 · 딘 · 바임스).
//   node --test tests/person-fill.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { startFakeModel, loadModule } = require('./lib/fake-marinara.cjs');

const LIB = path.join(__dirname, '..', 'memory-module', 'lib');
const PF = require(path.join(LIB, 'person-fill.cjs'));
const S = require(path.join(LIB, 'scenes.cjs'));
const Al = require(path.join(LIB, 'aliases.cjs'));

const room = (name, characterIds = ['c1']) => ({ name, persona: '바임스', characterIds, messages: [] });
const chats = {
  pf1: room('로크가 다녀간 서고'),
  pf2: room('긴 서고'),
  pf3: room('영어 이름의 서고'),
  pf4: room('둘이 지키는 서고', ['c1', 'c2']),
};
let model;
let M;

test.before(async () => {
  model = await startFakeModel();
  M = loadModule(path.join(__dirname, '..', 'memory-module'), { chats, characters: { c1: '시빌', c2: '아델' }, llm: model.url });
  await M.call('POST', '/settings', { connection: 'conn1' });
});
test.after(() => model?.stop());

const fakeFail = (kinds) => fetch(`${model.base}/__fail`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(kinds) });
const fakeGet = async (what) => (await fetch(`${model.base}${what}`)).json();
const fill = (chatId, what, body) => M.call('POST', `/lite/chats/${chatId}/person-fill/${what}`, body);

const scene = (n, over = {}) => ({
  id: `S${n}`,
  start: n * 10,
  end: n * 10 + 9,
  time: null,
  place: null,
  title: `서고의 하루 ${n}`,
  summary: '서가를 정리했다.',
  events: [],
  recollections: [],
  present: [],
  heardLater: [],
  extras: [],
  later: [],
  edited: false,
  createdAt: '2026-12-14T00:00:00.000Z',
  ...over,
});
const ev = (text, quotes = [], extra = {}) => ({ text, why: null, importance: 'minor', quotes, ...extra });
const q = (text, by = null, to = null) => ({ number: 1, sentence: 1, text, by, to });
const fact = (id, about, text, sceneId, extra = {}) => ({ id, about, text, evidence: [], sceneId, unaware: [], guess: [], edited: false, createdAt: '2026-12-14T00:00:00.000Z', ...extra });

/** 로크 shows up in many places: S1 title, S2 summary, S3 event, S4 lines (speaker), S5 around, S6 came out later, S7 other name (Rook), S8 nowhere */
const SCENES = [
  scene(1, { title: '로크가 찾아온 날', present: ['시빌', '아델', '로크'] }),
  scene(2, { summary: '아델이 로크의 편지를 읽었다.', present: ['아델'] }),
  scene(3, { events: [ev('로크는 서고 열쇠를 늘 허리에 차고 다닌다.'), ev('시빌이 차를 끓였다.')], present: ['시빌', '아델'] }),
  scene(4, { events: [ev('밤늦게 서가를 돌았다.', [q('등불은 내가 들게요.', '로크', '아델'), q('고마워요.', '아델', '로크')])], present: ['아델'] }),
  scene(5, { extras: ['로크'], events: [ev('창고 문이 삐걱거렸다.')] }),
  scene(6, { later: [{ what: '로크는 어릴 때 이 도서관에서 자랐다.', when: null, by: '아델' }] }),
  scene(7, { events: [ev('Rook kept the ledger tidy.')] }),
  scene(8, { events: [ev('시빌이 창을 닦았다.')] }),
];
const FACTS = [
  fact('F1', '로크', '서고 열쇠를 맡고 있다.', 'S3'),
  fact('F2', '아델', '로크와 어릴 때부터 친구 사이다.', 'S2'),
  fact('F3', '시빌', '차를 좋아한다.', 'S3'),
  fact('F4', '로크', '예전에 적은 말.', 'S1', { replacedBy: 'F1' }),
];
function seed(chatId, scenes = SCENES, facts = FACTS) {
  M.X.saveScenes(chatId, { ...S.emptyStore(), nextScene: scenes.length + 1, nextFact: facts.length + 1, scenes: structuredClone(scenes), facts: structuredClone(facts) });
}

test('the scene helpers people fill uses are there', () => {
  assert.equal(typeof S.sameFact, 'function');
  assert.equal(typeof S.absentFrom, 'function');
  assert.equal(S.sameFact('서고 열쇠를 맡고 있다.', '서고 열쇠를 맡고 있다'), true);
});

test('names: longer names as written, one-syllable names up to one particle, Latin names as whole words', () => {
  assert.deepEqual(PF.nameForms(' 로크 ', ['로크', 'Rook'], 'rook, 키다리 , ,로크'), ['로크', 'Rook', '키다리']);
  assert.equal(PF.nameForms('가'.repeat(41), [], []).length, 0, 'a name over 40 characters is left out');
  const rook = PF.mentionTest(['로크', 'Rook']);
  assert.deepEqual(['로크는 웃었다', '아델이 로크에게', "Rook's lamp", 'the ROOK said', 'Rookie', '로ㅋ'].map(rook), [true, true, true, true, false, false]);
  const dean = PF.mentionTest(['딘']);
  assert.deepEqual(['딘은 웃었다', '그건 딘에게서 왔다', '딘, 와요', '어딘가로', '딘가요', '딘딘', '(딘)'].map(dean), [true, true, true, false, false, false, true]);
  const same = PF.sameTest(['로크', 'Rook']);
  assert.deepEqual(['로크', ' rook ', '로크씨', ''].map(same), [true, true, false, false]);
});

test('finding: the fields of a scene, facts about the person, other people facts (not merged-away ones)', () => {
  const found = PF.find({ scenes: SCENES, facts: FACTS }, ['로크', 'Rook']);
  assert.deepEqual(found.scenes.map((s) => s.id), ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7']);
  assert.deepEqual(found.known.map((f) => f.id), ['F1']);
  assert.deepEqual(found.others.map((f) => f.id), ['F2']);
  const s4 = found.scenes.find((s) => s.id === 'S4');
  assert.match(s4.text, /^\[S4\] 서고의 하루 4\n요약: 서가를 정리했다\.\n있던 사람: 아델\n- 밤늦게 서가를 돌았다\.\n {2}"등불은 내가 들게요\." \(로크 → 아델\)\n {2}"고마워요\." \(아델 → 로크\)$/);
  const s3 = found.scenes.find((s) => s.id === 'S3');
  assert.equal(s3.text.includes('시빌이 차를 끓였다'), false, 'events without the person are not sent');
  assert.ok(found.scenes.find((s) => s.id === 'S1').score > found.scenes.find((s) => s.id === 'S5').score, 'title and present > only around');
  // A long scene is cut at SCENE_MAX characters
  const long = PF.find({ scenes: [scene(1, { events: Array.from({ length: 40 }, (_, i) => ev(`로크가 ${i}번째 서가를 정리했다. ${'먼지가 많았다. '.repeat(10)}`)) })], facts: [] }, ['로크']);
  assert.ok(long.scenes[0].text.length <= PF.LIMITS.SCENE_MAX && long.scenes[0].text.length > 1000, String(long.scenes[0].text.length));
});

test('finding: a line said to several people (stored as "아델·로크") counts for each of them', () => {
  const found = PF.find({ scenes: [scene(1, { events: [ev('둘에게 차를 따라 주었다.', [q('식기 전에 드세요.', '시빌', '아델·로크')])] })], facts: [] }, ['로크']);
  assert.deepEqual(found.scenes.map((s) => s.id), ['S1']);
  assert.match(found.scenes[0].text, /"식기 전에 드세요\." \(시빌 → 아델·로크\)/);
});

test('planning: best score first up to the budget, sent in story order, the rest in the order picked', () => {
  const found = [
    { id: 'S1', start: 10, score: 1, chars: 600 },
    { id: 'S2', start: 20, score: 5, chars: 700 },
    { id: 'S3', start: 30, score: 3, chars: 500 },
    { id: 'S4', start: 40, score: 5, chars: 2000 },
  ];
  assert.deepEqual(PF.plan(found, ['S1', 'S2', 'S3', 'S4', 'S9'], 1300), { send: ['S2', 'S3'], left: ['S1', 'S4'], chars: 1200 });
  assert.deepEqual(PF.plan(found, ['S4'], 1000), { send: ['S4'], left: [], chars: 2000 }, 'the first scene goes even when longer');
  assert.deepEqual(PF.plan(found, ['S9'], 1000).send, []);
  assert.equal(PF.callsFor(found, ['S1', 'S2', 'S3', 'S4'], 1300), 3);
});

test('the prompt: person, other names, known facts (and earlier drafts), other people facts, scene records, seven topics', () => {
  const found = PF.find({ scenes: SCENES, facts: FACTS }, ['로크', 'Rook']);
  const topics = [
    { key: 'body', ko: '겉모습·몸', hint: '생김새' },
    { key: 'past', ko: '과거', hint: '지난 일' },
  ];
  const [system, user] = PF.prompt({ about: '로크', forms: ['로크', 'Rook'], known: found.known, skip: ['앞에서 쓴 사실이다.'], others: found.others, scenes: found.scenes.slice(0, 2), topics });
  assert.ok(system.content.startsWith('너는 장기 롤플레이의 기억 관리자야.') && system.content.includes("한 사람에 대해 '알게 된 사실'을 적어"));
  assert.match(system.content, /\n {2}body: 생김새\n {2}past: 지난 일\n/);
  assert.equal(
    user.content,
    [
      '[인물] 로크',
      '[다른 이름] Rook',
      '[이미 아는 사실]',
      '- 서고 열쇠를 맡고 있다.',
      '- 앞에서 쓴 사실이다.',
      '[다른 사람의 사실]',
      '- S2 · 아델: 로크와 어릴 때부터 친구 사이다.',
      '[장면 기록]',
      `${found.scenes[0].text}\n\n${found.scenes[1].text}`,
    ].join('\n'),
  );
  const [plain, empty] = PF.prompt({ about: '로크', forms: ['로크'], scenes: [found.scenes[0]], topics: [] });
  assert.equal(plain.content.includes('topic'), false, 'no topics asked when the server has none');
  assert.match(empty.content, /\[이미 아는 사실\]\n\(없음\)\n\[다른 사람의 사실\]\n\(없음\)/);
});

test('reading the answer: same words dropped, the name taken off, scene ids tidied (unknown = the last sent), topics, twenty at most', () => {
  const topicKey = (raw) => (raw === 'past' || raw === '과거' ? 'past' : raw === 'mind' ? 'mind' : null);
  const parsed = {
    facts: [
      { text: '로크는 어릴 때 이 도서관에서 자랐다.', topic: '과거', scene: '6' },
      { text: '서고 열쇠를 맡고 있다', topic: 'life', scene: 'S3' },
      { text: '앞에서 쓴 사실이다', topic: 'mind', scene: 'S1' },
      { text: '  - "등불을 먼저 드는 편이다." ', topic: 'mind', scene: '[S4]' },
      { text: '등불을 먼저 드는 편이다', topic: 'mind', scene: 'S4' },
      { text: '모르는 장면의 사실이다.', topic: '??', scene: 'S77' },
      { text: '', scene: 'S1' },
      '글만 있는 답도 받는다.',
    ],
  };
  const out = PF.read(parsed, { forms: ['로크'], known: ['서고 열쇠를 맡고 있다.'], skip: ['앞에서 쓴 사실이다.'], sceneIds: ['S1', 'S4', 'S6'], fallback: 'S6', topicKey });
  assert.deepEqual(out.facts, [
    { text: '어릴 때 이 도서관에서 자랐다.', topic: 'past', sceneId: 'S6' },
    { text: '등불을 먼저 드는 편이다.', topic: 'mind', sceneId: 'S4' },
    { text: '모르는 장면의 사실이다.', topic: null, sceneId: 'S6' },
    { text: '글만 있는 답도 받는다.', topic: null, sceneId: 'S6' },
  ]);
  assert.equal(out.dropped, 3);
  const many = PF.read({ facts: Array.from({ length: 30 }, (_, i) => ({ text: `${i}번째로 다른 사실 ${'가나다라마바사'[i % 7]}${i}`, scene: 'S1' })) }, { sceneIds: ['S1'], fallback: 'S1' });
  assert.equal(many.facts.length, PF.LIMITS.MAX_FACTS);
  assert.throws(() => PF.read({ note: '없음' }, {}), /쓸 수 있는 답을 주지 않았습니다/);
  assert.equal(PF.read({ facts: [{ text: '가'.repeat(400) }] }, { fallback: 'S1' }).facts[0].text.length, PF.LIMITS.TEXT_MAX);
});

test('what to save: empty texts dropped, over 1,000 characters refused, topic and scene id', () => {
  const items = PF.saveItems([{ text: ' 등불을 든다 ', topic: 'mind', sceneId: '4' }, { text: '' }, { text: '열쇠를 찬다', topic: '모름', sceneId: 'S3' }], { topicKey: (t) => (t === 'mind' ? 'mind' : null) });
  assert.deepEqual(items, [
    { text: '등불을 든다', topic: 'mind', sceneId: 'S4' },
    { text: '열쇠를 찬다', topic: null, sceneId: 'S3' },
  ]);
  assert.throws(() => PF.saveItems([{ text: '가'.repeat(1001) }]), /1,000자까지/);
  assert.equal(PF.saveItems(Array.from({ length: 80 }, (_, i) => ({ text: `사실 ${i}` }))).length, PF.LIMITS.SAVE_MAX);
});

test('routes: find → draft → save (other names from the name table, same words dropped, topic, kept as written)', async () => {
  await fakeFail({});
  const chatId = 'pf1';
  seed(chatId);
  const table = Al.emptyTable();
  Al.addPerson(table, '로크', ['Rook']);
  M.X.saveNames(chatId, table);

  const empty = await fill(chatId, 'find', { name: '  ' });
  assert.equal(empty.status, 400);
  assert.match(String(empty.body.error), /찾을 이름을 적어 주세요/);
  const nobody = (await fill(chatId, 'find', { name: '아무도' })).body;
  assert.deepEqual([nobody.scenes.length, nobody.known, nobody.calls], [0, 0, 0]);

  // Typed by another name (Rook), the facts still go under the name this person's facts use (로크)
  const found = (await fill(chatId, 'find', { name: 'Rook' })).body;
  assert.equal(found.about, '로크');
  assert.deepEqual(found.forms, ['Rook', '로크']);
  assert.deepEqual(found.aliases, ['로크']);
  assert.deepEqual(found.scenes.map((s) => s.id), ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7']);
  assert.equal('text' in found.scenes[0], false, 'the text to send is not given to the screen');
  assert.deepEqual([found.known, found.others, found.calls, found.budget, found.busy], [1, 1, 1, PF.LIMITS.BUDGET, false]);

  const draft = (await fill(chatId, 'draft', { name: '로크', sceneIds: ['S3', 'S7', 'S8'] })).body;
  assert.ok(!draft.error, draft.error);
  assert.deepEqual(draft.sent, ['S3', 'S7'], 'only found scenes of the picked ones');
  assert.deepEqual(draft.left, []);
  const sys = await fakeGet('/__systems');
  assert.ok(sys.personFillUser.includes('[S3] ') && sys.personFillUser.includes('[S7] ') && !sys.personFillUser.includes('[S1] '));
  assert.ok(sys.personFillUser.includes('[다른 이름] Rook'));
  assert.ok(sys.personFillUser.includes('[다른 사람의 사실]\n- S2 · 아델: 로크와 어릴 때부터 친구 사이다.\n[장면 기록]'), 'other people facts are sent too');
  // The fake model: each scene's first event with the name, and the first known fact again (dropped as the same words)
  assert.deepEqual(
    draft.facts.map((f) => [f.text, f.topic, f.sceneId, f.sceneTitle]),
    [
      ['서고 열쇠를 늘 허리에 차고 다닌다.', 'life', 'S3', '서고의 하루 3'],
      ['kept the ledger tidy.', null, 'S7', '서고의 하루 7'],
    ],
  );
  assert.equal(draft.dropped, 1);

  const saved = (await fill(chatId, 'save', { name: 'Rook', facts: [...draft.facts, { text: '서고 열쇠를 맡고 있다.', sceneId: 'S3' }] })).body;
  assert.ok(!saved.error, saved.error);
  assert.equal(saved.about, '로크');
  assert.equal(saved.added.length, 2);
  assert.equal(saved.skipped, 1, 'the same words as a fact already there');
  const added = M.X.loadScenes(chatId).facts.filter((f) => saved.added.includes(f.id));
  assert.deepEqual(
    added.map((f) => [f.about, f.text, f.sceneId, f.liteTopic ?? null, f.edited, f.manual, f.editsSplit, f.liteFill, f.unaware.length]),
    [
      ['로크', '서고 열쇠를 늘 허리에 차고 다닌다.', 'S3', 'life', true, true, true, true, 0],
      ['로크', 'kept the ledger tidy.', 'S7', null, true, true, true, true, 0],
    ],
  );
  const topics = (await M.call('GET', `/lite/chats/${chatId}/fact-topics`)).body;
  assert.equal(topics.topics[saved.added[0]], 'life', 'the topic screen reads it');
  assert.equal(topics.hand.includes(saved.added[0]), false, 'not moved by hand');
  // Saving the same again saves nothing
  const again = (await fill(chatId, 'save', { name: '로크', facts: draft.facts })).body;
  assert.deepEqual([again.added.length, again.skipped], [0, 2]);
  // Drafting again sends what was just saved as a known fact
  await fill(chatId, 'draft', { name: '로크', sceneIds: ['S3'] });
  assert.ok((await fakeGet('/__systems')).personFillUser.includes('- 서고 열쇠를 늘 허리에 차고 다닌다.'));
});

test('routes: what does not fit in one call goes on with the scenes left, and earlier drafts are not written again', async () => {
  await fakeFail({});
  const chatId = 'pf2';
  // One different fact per scene (its first event) and long events (so one call cannot take them all)
  const DIFFERENT = ['아침마다 창문을 연다', '오래된 지도를 모은다', '단 것을 싫어한다', '왼손으로 글씨를 쓴다', '고양이를 무서워한다', '바다 근처 마을에서 자랐다', '목소리가 낮고 느리다', '밤에는 별을 센다', '녹색 외투만 입는다', '시빌의 사촌이다', '도장을 새기는 일을 했다', '빗소리를 들으면 잠이 든다', '계단을 둘씩 오른다', '차에 꿀을 넣는다'];
  const scenes = DIFFERENT.map((one, i) => scene(i + 1, { events: [ev(`로크는 ${one}.`), ...Array.from({ length: 5 }, (_, k) => ev(`로크가 ${i + 1}번 서가의 ${k + 1}단을 정리한다. ${'책등을 하나씩 닦았다. '.repeat(30)}`))] }));
  seed(chatId, scenes, []);
  const found = (await fill(chatId, 'find', { name: '로크' })).body;
  assert.ok(found.calls >= 2, `more than one call (${found.calls})`);
  const first = (await fill(chatId, 'draft', { name: '로크', sceneIds: found.scenes.map((s) => s.id) })).body;
  assert.ok(first.sent.length > 0 && first.left.length > 0);
  const second = (await fill(chatId, 'draft', { name: '로크', sceneIds: first.left, skip: first.facts.map((f) => f.text) })).body;
  assert.equal(second.sent.some((id) => first.sent.includes(id)), false, 'scenes sent are not sent again');
  const user = (await fakeGet('/__systems')).personFillUser;
  assert.ok(user.includes(`- ${first.facts[0].text}`), 'earlier drafts go as known facts');
  // The fake model writes the first known line (an earlier draft) once more: it must be dropped
  assert.equal(first.facts.length, first.sent.length, 'one per scene');
  assert.equal(second.facts.length, second.sent.length);
  assert.equal(second.dropped, 1);
  assert.equal(second.facts.some((f) => first.facts.some((g) => g.text === f.text)), false);
  assert.ok((await fakeGet('/__calls')).personFill >= 2);
});

test('routes: facts go under the name this person facts already use (with no name table)', async () => {
  await fakeFail({});
  const chatId = 'pf3';
  seed(chatId, [scene(1, { events: [ev('Rook mended the lamp.')] })], [fact('F1', 'Rook', 'Mends lamps.', 'S1'), fact('F2', 'Rook', 'Keeps the keys.', 'S1')]);
  const found = (await fill(chatId, 'find', { name: 'rook' })).body;
  assert.equal(found.about, 'Rook');
  const saved = (await fill(chatId, 'save', { name: 'rook', facts: [{ text: 'Reads at night.', sceneId: 'S1' }] })).body;
  assert.equal(saved.about, 'Rook');
  assert.equal(M.X.loadScenes(chatId).facts.find((f) => f.id === saved.added[0]).about, 'Rook');
});

test("routes: an unusable answer, an odd answer, no scene picked, not saved while memory is written, and who does not know yet", async () => {
  const chatId = 'pf4';
  seed(chatId);
  await fakeFail({ personFill: 'prose' });
  const prose = await fill(chatId, 'draft', { name: '로크' });
  assert.equal(prose.status, 400);
  assert.match(String(prose.body.error), /기억 모델이 쓸 수 있는 답을 주지 않았습니다/);
  await fakeFail({ personFill: 'strange' });
  const strange = (await fill(chatId, 'draft', { name: '로크', sceneIds: ['S3', 'S4'] })).body;
  const odd = strange.facts.find((f) => f.text.startsWith('이름이 앞에'));
  assert.deepEqual(odd, { text: '이름이 앞에 붙은 사실이다', topic: null, sceneId: 'S4', sceneTitle: '서고의 하루 4' }, 'the name taken off, an unknown topic is none, an unknown scene is the last sent');
  assert.equal(strange.facts.some((f) => !f.text), false);
  await fakeFail({});
  const none = await fill(chatId, 'draft', { name: '로크', sceneIds: ['S8'] });
  assert.match(String(none.body.error), /AI에게 보낼 장면을 골라 주세요/);
  assert.match(String((await fill(chatId, 'save', { name: '로크', facts: [] })).body.error), /넣을 사실을 골라 주세요/);

  M.X.sceneJobs.set(chatId, { state: 'running' });
  try {
    const busy = await fill(chatId, 'save', { name: '로크', facts: [{ text: '정리 중에 넣으려던 사실', sceneId: 'S3' }] });
    assert.equal(busy.status, 400);
    assert.match(String(busy.body.error), /정리하는 중입니다/);
    assert.equal((await fill(chatId, 'find', { name: '로크' })).body.busy, true);
  } finally {
    M.X.sceneJobs.delete(chatId);
  }
  assert.equal(M.X.loadScenes(chatId).facts.some((f) => f.text === '정리 중에 넣으려던 사실'), false);
  // Only 아델 was in S4: 시빌 does not know it yet. Both were in S1. An unknown scene id goes to the last scene
  const saved = (await fill(chatId, 'save', { name: '로크', facts: [{ text: '밤에는 등불을 든다.', sceneId: 'S4' }, { text: '도서관에 자주 온다.', sceneId: 'S1' }, { text: '없는 장면의 사실', sceneId: 'S99' }] })).body;
  const facts = M.X.loadScenes(chatId).facts.filter((f) => saved.added.includes(f.id));
  assert.deepEqual(
    facts.map((f) => [f.sceneId, f.unaware]),
    [
      ['S4', ['시빌']],
      ['S1', []],
      ['S8', []],
    ],
  );
});

test('routes: a room with no memory yet, and a name too long', async () => {
  const none = await fill('pf-empty', 'find', { name: '로크' });
  assert.equal(none.status, 400);
  assert.match(String(none.body.error), /아직 정리한 기억이 없습니다/);
  const long = await fill('pf1', 'find', { name: '가'.repeat(41) });
  assert.match(String(long.body.error), /40자까지/);
});

test('a server that got service.cjs without lib/person-fill.cjs still runs; only this feature asks to install again', () => {
  // An install run that read an older install.sh (its file list without the new file) leaves this state behind
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mm-no-pf-'));
  fs.cpSync(path.join(__dirname, '..', 'memory-module'), dir, { recursive: true });
  fs.rmSync(path.join(dir, 'lib', 'person-fill.cjs'));
  const child = `
    const { loadModule } = require(${JSON.stringify(path.join(__dirname, 'lib', 'fake-marinara.cjs'))});
    (async () => {
      const M = loadModule(${JSON.stringify(dir)}, { chats: { r1: { name: 'r1', characterIds: [], messages: [] } }, llm: 'http://127.0.0.1:9' });
      const rooms = await M.call('GET', '/chats');
      const find = await M.call('POST', '/lite/chats/r1/person-fill/find', { name: '로크' });
      process.stdout.write(JSON.stringify({ rooms: rooms.status, find: find.status, error: find.body?.error }));
      process.exit(0);
    })().catch((e) => { console.error(e); process.exit(1); });`;
  const r = spawnSync(process.execPath, ['-e', child], { encoding: 'utf8', timeout: 60000 });
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout.slice(r.stdout.indexOf('{"rooms"')));
  assert.equal(out.rooms, 200, 'the module loads and answers');
  assert.equal(out.find, 400);
  assert.match(out.error, /lib\/person-fill\.cjs\)이 없습니다/);
});
