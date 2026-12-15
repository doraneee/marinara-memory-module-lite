// A stand-in OpenAI-compatible model for tests (from the original module's tests/fake-llm.mjs, MIT, with more answers).
// Memory prompts get JSON built from the numbered messages; anything else gets a roleplay reply. Never calls a real provider.
// Usage: node tests/fake-llm.mjs <port>   Switches: POST /__fail { quoteAll: true, ... } (see the code).
import http from 'node:http';
import fs from 'node:fs';

const port = Number(process.argv[2] || 9911);
const replyFile = process.argv[3];
const calls = { memory: 0, rp: 0 };
let memoryDelayMs = 0;
let failKinds = {};
let busyLeft = 0;
let embedDelayMs = 0;
const memoryPrompts = [];
const lastSystems = {};
let pingFail = false;
let lastRpPrompt = '';
let speakerAnswers = null;
let lastSpeakerSystem = '';
const speakerQuotes = [];
const FACT_TOPIC_WORDS = [
  ['body', /키가|눈동자|흉터|머리카락|체질/],
  ['mind', /성격|겁이|자존심|속마음/],
  ['habit', /버릇|말투|습관/],
  ['taste', /좋아한다|싫어한다|취향/],
  ['past', /어릴|예전에|과거|년 전/],
  ['bond', /약속|사이|친구|남매/],
  ['life', /산다|일한다|가방|열쇠|묵고/],
];
const factTopicOf = (text) => (FACT_TOPIC_WORDS.find(([, re]) => re.test(text)) || [null])[0];
// 사실 › 인물 찾아 채우기 ("한 사람에 대해 '알게 된 사실'을 적어"): for each scene of [장면 기록], the first event line naming the person
// (other names too) as a fact (topic by factTopicOf, that scene's id), and the first line of [이미 아는 사실] once more (to see
// the same words dropped). POST /__fail { personFill: 'prose' } = answers in prose, { personFill: 'strange' } = an unknown
// scene and topic, a text starting with the name, an empty text, a repeated text. calls.personFill; the last prompt is
// GET /__systems' personFill · personFillUser.
function personFillReply(user) {
  if (failKinds.personFill === 'prose') return '이 사람을 정리하지 못했어요.';
  const name = (user.match(/^\[인물\] (.*)$/m) || [])[1]?.trim() || '';
  const also = ((user.match(/^\[다른 이름\] (.*)$/m) || [])[1] || '').split(', ').map((x) => x.trim()).filter(Boolean);
  const forms = [name, ...also].filter(Boolean);
  const knownBlock = user.slice(user.indexOf('[이미 아는 사실]'), user.indexOf('[다른 사람의 사실]'));
  const firstKnown = (knownBlock.match(/^- (.+)$/m) || [])[1] || '';
  const facts = [];
  for (const block of user.slice(user.indexOf('[장면 기록]')).split(/\n(?=\[S\d+\] )/)) {
    const id = (block.match(/^\[(S\d+)\] /m) || [])[1];
    const line = id ? block.split('\n').find((l) => l.startsWith('- ') && forms.some((f) => l.includes(f))) : null;
    if (!line) continue;
    const text = line.slice(2).replace(/ \(까닭: .*\)$/, '').trim().slice(0, 80);
    facts.push({ text, topic: factTopicOf(text), scene: id });
  }
  if (firstKnown) facts.push({ text: firstKnown, topic: 'mind', scene: facts[0]?.scene || 'S1' });
  if (failKinds.personFill === 'strange') {
    facts.push({ text: `${name}는 이름이 앞에 붙은 사실이다`, topic: 'weird', scene: 'S999' }, { text: '', topic: 'body', scene: 'S1' }, { text: facts[0]?.text || '같은 말', topic: 'body', scene: '12' });
  }
  return JSON.stringify({ facts });
}
const PLACE_LINE = (m) => new RegExp(`^\\[(${m}\\.\\d+)\\] 【장소】([^:：\\n]{1,40})[:：]\\s*(.+)$`, 'gm');
function propDraftReply(user) {
  if (failKinds.propDraft === 'prose') return '소품을 정리하지 못했어요.';
  const name = (user.match(/^\[소품 이름\] (.*)$/m) || [])[1]?.trim() || '';
  const people = ((user.match(/^\[인물\] (.*)$/m) || [])[1] || '').split(', ').map((x) => x.trim()).filter((x) => x && x !== '(없음)');
  const places = ((user.match(/^\[장소\] (.*)$/m) || [])[1] || '').split(', ').map((x) => x.trim()).filter((x) => x && x !== '(없음)');
  const source = user.slice(user.search(/^\[원문/m)).split('\n').slice(1).join('\n');
  if (failKinds.propDraft === 'strange') return JSON.stringify({ details: '없는 사람의 것', people: ['아무도 아닌 사람'], place: '없는 곳', keywords: ['가'] });
  const sentence = source.split(/(?<=[.!?。])\s+|\n+/).find((x) => name && x.includes(name.split(' ').at(-1))) || source.slice(0, 60);
  return JSON.stringify({
    details: sentence.trim().slice(0, 150),
    people: people.filter((p) => source.includes(p)),
    place: places.find((p) => source.includes(p)) || null,
    keywords: [name, name.split(' ').at(-1)].filter(Boolean),
  });
}
function placeGroupsReply(user) {
  if (failKinds.placeGroups === 'prose') return '같은 곳을 고르지 못했어요.';
  if (failKinds.placeGroups === 'wrong') return JSON.stringify({ groups: [{ keep: 'P999', same: ['P1'] }, { keep: 'P1', same: ['P1'] }] });
  const places = [...user.matchAll(/^P(\d+) ([^|\n]+?)(?: \||$)/gm)].map(([, n, name]) => ({ id: `P${n}`, name: name.trim() }));
  const words = Array.isArray(failKinds.placeWords) ? failKinds.placeWords : ['열람실', '다락'];
  const used = new Set();
  const groups = [];
  for (const word of words) {
    const list = places.filter((p) => p.name.includes(word) && !used.has(p.id));
    if (list.length < 2) continue;
    const keep = [...list].sort((a, b) => a.name.length - b.name.length)[0];
    for (const p of list) used.add(p.id);
    groups.push({ keep: keep.id, same: list.filter((p) => p !== keep).map((p) => p.id) });
  }
  return JSON.stringify({ groups });
}

function ledgerReply(user) {
  const lines = [...user.matchAll(/^\[(\d+\.\d+)\] (.*)$/gm)];
  const open = [];
  const close = [];
  const ids = [...user.matchAll(/^(T\d+) \[(\w+)\] (.*)$/gm)];
  for (const [, id, text] of lines) {
    if (/약속|promise/i.test(text)) {
      const md = text.match(/(\d{1,2})월\s*(\d{1,2})일(?:에|까지)/);
      const wd = text.match(/([월화수목금토일])요일(?:에|까지)/);
      const due = md ? { date: `${md[1]}-${md[2]}`, weekday: null, time: null } : wd ? { date: null, weekday: wd[1], time: null } : null;
      open.push({ kind: 'promise', title: `약속 ${id}`, who: null, toward: null, detail: text.slice(0, 60), ...(due ? { due } : {}), evidence: [id] });
    }
    if (/작가 계획/.test(text)) open.push({ kind: 'secret', plan: true, title: `계획 ${id}`, who: null, toward: null, detail: text.slice(0, 60), mystery: '아직 드러나지 않은 일', evidence: [id] });
    if (/화가|화났|서운/.test(text)) open.push({ kind: 'emotion', title: `감정 ${id}`, who: null, toward: null, detail: null, cause: '본문 근거', need: '사과', evidence: [id] });
    if (/화해|사과했/.test(text) && ids.some(([, , kind]) => kind === 'emotion')) {
      const emotion = ids.find(([, , kind]) => kind === 'emotion');
      close.push({ id: emotion[1], how: '사과', evidence: [id] });
    }
  }
  return { open: open.slice(0, 3), update: [], close };
}

const CURATE_QUOTED = /['‘"“]([^'’"”\n]{2,40})['’"”]/g;
function curatePlanReply(user) {
  const ask = user.slice(user.indexOf('## 부탁') + '## 부탁'.length).trim();
  if (ask.includes('[계획 못 씀]')) return '무엇을 읽어야 할지 모르겠어요.';
  if (ask.includes('[계획 빈 답]')) return '';
  if (ask.includes('[계획 따라 적음]')) return JSON.stringify({ layers: { open: 'find', closed: 'find', facts: 'find', arcs: 'find', chapters: 'find', scenes: 'find' }, find: ['…', '<옛 이름>'], lore: '<무엇>의 이름은 <새 이름>이다.', say: '…' });
  const none = { open: 'none', closed: 'none', facts: 'none', arcs: 'none', chapters: 'none', scenes: 'none' };
  if (/끝나지 않은 일/.test(ask) && /닫아/.test(ask)) return JSON.stringify({ layers: { ...none, open: 'all' }, find: [], lore: null, say: '끝나지 않은 일 가운데 남길 것만 두고 닫는다.' });
  const to = (ask.match(/['‘"“]([^'’"”\n]{2,40})['’"”](?:으로|로) 바꿔/) || [])[1] || null;
  const find = [...ask.matchAll(CURATE_QUOTED)].map((m) => m[1]).filter((q) => q !== to);
  const layers = Object.fromEntries(Object.keys(none).map((key) => [key, 'find']));
  if (ask.includes('[새 말도 찾음]') && to) return JSON.stringify({ layers, find: [...find, to], lore: null, say: `${find.join(', ')}을(를) ${to}(으)로 바꾼다.` });
  return JSON.stringify({ layers, find, lore: to ? `지금 쓰는 이름은 ${to}이다. 예전에 부르던 이름(${find.join(', ')})은 쓰지 않는다.` : null, say: to ? `${find.join(', ')}을(를) ${to}(으)로 바꾼다.` : `${find.join(', ')}에 대한 내용을 지운다.` });
}
function curateEditReply(user) {
  const ask = user.slice(user.indexOf('## 부탁') + '## 부탁'.length, user.indexOf('## 기억')).trim();
  const lines = [...user.matchAll(/^\[([A-Z]\d+\.\d+)\] ([^:\n]+): (.*)$/gm)].map(([, key, what, text]) => ({ key, what, text, id: key.split('.')[0] }));
  const heads = [...user.matchAll(/^### ([A-Z]\d+) (.*)$/gm)].map(([, id, head]) => ({ id, head }));
  if (ask.includes('[글이 아닌 답]')) return '고칠 곳을 적지 못했어요.';
  const out = { lines: {}, delete: [], close: [], exclude: [] };
  const cut = ask.includes('[큰 묶음은 못 읽음]') && heads.length > 2;
  const answer = () => (cut ? `{"lines":${JSON.stringify(out.lines)},"delete":["F` : JSON.stringify(out));
  if (ask.includes('[엉뚱한 답]')) {
    const title = lines.find((l) => l.what === '제목' && l.id.startsWith('S'));
    const summary = lines.find((l) => l.what === '요약' && l.id.startsWith('S'));
    const event = lines.find((l) => l.what === '사건');
    out.lines['S999.1'] = '없는 줄';
    if (title) out.lines[title.key] = null;
    if (summary) out.lines[summary.key] = 12;
    if (event) out.lines[event.key] = '가'.repeat(2000);
    out.delete = [(heads.find((h) => h.id.startsWith('S')) || {}).id || 'S1', 'F999'];
    out.exclude = [(heads.find((h) => h.id.startsWith('F')) || {}).id || 'F1', 'S999'];
    out.close = heads.filter((h) => h.id.startsWith('T') && h.head.startsWith('끝난 일')).map((h) => h.id).concat(['T999']);
    return JSON.stringify(out);
  }
  const quoted = [...ask.matchAll(CURATE_QUOTED)].map((m) => m[1]);
  if (/제외하고/.test(ask) && /닫아/.test(ask)) {
    for (const h of heads) {
      if (!h.id.startsWith('T') || !h.head.startsWith('끝나지 않은 일')) continue;
      const text = lines.filter((l) => l.id === h.id).map((l) => l.text).join(' ');
      if (!quoted.some((q) => text.includes(q))) out.close.push(h.id);
    }
    return answer();
  }
  if (/회상에서 빼/.test(ask)) {
    for (const h of heads) if (h.id.startsWith('S') && lines.some((l) => l.id === h.id && quoted.some((q) => l.text.includes(q)))) out.exclude.push(h.id);
    return answer();
  }
  const to = (ask.match(/['‘"“]([^'’"”\n]{2,40})['’"”](?:으로|로) 바꿔/) || [])[1] || null;
  const from = quoted.filter((q) => q !== to);
  for (const l of lines) {
    if (!from.some((f) => l.text.includes(f))) continue;
    if (to) out.lines[l.key] = from.reduce((text, f) => text.split(f).join(to), l.text);
    else if (/지워/.test(ask)) {
      if (l.id.startsWith('F')) { if (!out.delete.includes(l.id)) out.delete.push(l.id); }
      else if (['사건', '계기', '나중에 밝혀짐', '전환점', '세부 사항'].includes(l.what) || l.what.startsWith('줄기의 지금')) out.lines[l.key] = null;
      else out.lines[l.key] = from.reduce((text, f) => text.split(f).join(''), l.text).replace(/\s+/g, ' ').trim() || '(지움)';
    }
  }
  if (ask.includes('[번호 꾸밈]')) {
    const whatOf = new Map(lines.map((l) => [l.key, l.what]));
    out.lines = Object.fromEntries(Object.entries(out.lines).map(([key, value]) => [`[${key}] ${whatOf.get(key) || ''}`, value]));
    out.delete = out.delete.map((id) => `${id}: 사실`);
    out.close = out.close.map((id) => `[${id}]`);
  }
  if (ask.includes('[옆줄도 고침]')) {
    for (const l of lines) if (l.what === '장소' && !(l.key in out.lines)) out.lines[l.key] = `${l.text} 안쪽`;
    for (const h of heads) {
      if (!h.id.startsWith('S') || lines.some((l) => l.id === h.id && l.what === '장소')) continue;
      const title = lines.find((l) => l.id === h.id && l.what === '제목');
      if (title && !(title.key in out.lines)) out.lines[title.key] = `${title.text} (고침)`;
    }
  }
  return answer();
}

const quoteSkipped = (text) => Array.isArray(failKinds.quoteSkip) && failKinds.quoteSkip.some((x) => typeof x === 'string' && x && String(text).includes(x));
const quoteByOf = (text) => (Array.isArray(failKinds.quoteBy) ? failKinds.quoteBy.find((r) => typeof r?.match === 'string' && String(text).includes(r.match)) : null) || null;
function sceneReply(user, system = '') {
  const required = Number(user.match(/\[필수 끝 번호\] (\d+)/)[1]);
  const numbers = [...user.matchAll(/^\[(\d+)\] /gm)].map((m) => Number(m[1]));
  const firstLine = (n) => (user.match(new RegExp(`^\\[${n}\\.1\\] (.*)$`, 'm')) || [])[1] || '';
  const upTo = numbers.filter((n) => n <= required);
  const scenes = [];
  const span = failKinds.quoteAll ? 1 : 6;
  const chunks = (list, size) => Array.from({ length: Math.ceil(list.length / size) }, (_, k) => list.slice(k * size, k * size + size));
  for (let i = 0; i < upTo.length; i += span) {
    const part = upTo.slice(i, i + span);
    const n = part[0];
    const placeLines = part.flatMap((m) => [...user.matchAll(PLACE_LINE(m))]);
    scenes.push({
      end: part.at(-1),
      time: (user.match(new RegExp(`^\\[${n}\\.1\\] 【때】(.*)$`, 'm')) || [])[1]?.trim() || null,
      place: placeLines[0] ? placeLines[0][2].trim() : null,
      ...(placeLines.length && String(system).includes('"placeNotes"') ? { placeNotes: placeLines.map((x) => ({ place: x[2].trim(), description: x[3].trim().slice(0, 40), layout: null, features: [] })) } : {}),
      title: `장면 ${n}`,
      summary: `메시지 ${n}~${part.at(-1)}에서 있었던 일.`,
      ...(Array.isArray(failKinds.present) ? { present: failKinds.present } : {}),
      events: failKinds.quoteAll
        ? part.flatMap((m) => chunks([...user.matchAll(new RegExp(`^\\[(${m}\\.\\d+)\\] (.*["“].*)$`, 'gm'))].filter((x) => !quoteSkipped(x[2])).map((x) => ({ n: x[1], q: x[2].slice(0, 60), by: quoteByOf(x[2])?.by ?? null, to: quoteByOf(x[2])?.to ?? null, ...(quoteByOf(x[2])?.byEvidence ? { byEvidence: quoteByOf(x[2]).byEvidence } : {}), ...(quoteByOf(x[2])?.toEvidence ? { toEvidence: quoteByOf(x[2]).toEvidence } : {}) })), 3).map((quotes, k) => ({ text: `${m}번의 ${k + 1}번째 일`, quotes })))
        : [
            ...part.filter((_, k) => k % 3 === 0).map((m) => ({ text: `${m}번에서 일이 일어남`, quotes: [{ n: `${m}.1`, q: firstLine(m).slice(0, 12), by: '하루', to: '서아' }] })),
            ...part
              .filter((m, k) => k % 3 !== 0 && new RegExp(`^\\[${m}\\.\\d+\\] 【(사실|상태)】`, 'm').test(user))
              .map((m) => ({ text: `${m}번에서 알게 된 것이 있음`, quotes: [{ n: `${m}.1`, q: firstLine(m).slice(0, 12), by: null, to: null }] })),
          ],
      recollections: [{ who: '하루', text: '그때를 기억한다.', remembers: 'full' }, { who: '서아', text: '흐릿하다.', remembers: 'partial', why: '열' }],
      facts: [
        ...(i === 0 ? [{ about: '서아', text: `시험용 사실 ${n}`, evidence: [{ n: `${n}.1`, q: firstLine(n).slice(0, 12) }] }] : []),
        ...part.flatMap((m) =>
          [...user.matchAll(new RegExp(`^\\[(${m}\\.\\d+)\\] 【(사실|상태)】([^:：\\n]{1,40})[:：]\\s*(.+)$`, 'gm'))].map((x) => ({
            about: x[3].trim(),
            text: x[4].trim(),
            evidence: [{ n: x[1], q: x[4].trim().slice(0, 12) }],
            ...(x[2] === '상태' ? { state: true } : {}),
            ...(failKinds.factTopics && factTopicOf(x[4]) ? { topic: factTopicOf(x[4]) } : {}),
          })),
        ),
      ],
    });
  }
  return { scenes };
}

function rpReply() {
  if (replyFile && fs.existsSync(replyFile)) {
    const text = fs.readFileSync(replyFile, 'utf8');
    if (process.env.MEMORY_TEST_NATIVE_SPEAKERS === '1') {
      const prompt = JSON.parse(lastRpPrompt || '[]').map((m) => typeof m.content === 'string' ? m.content : '').join('\n');
      const match = prompt.match(/Canonical speaker names: (\[[^\n]*\])\./);
      if (prompt.includes('Native Marinara speaker-tag format') && match) {
        const names = JSON.parse(match[1]);
        return text.split(/\n\s*\n/).map((block, i) => names[i] ? `<speaker="${names[i]}">${block}</speaker>` : block).join('\n\n');
      }
    }
    return text;
  }
  return '하루가 웃었다. "약속할게, 내일 같이 달빛호수 가자."';
}

http
  .createServer((req, res) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      if (req.url.endsWith('/models')) {
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ data: [{ id: 'fake-model' }] }));
      }
      const delay = req.url.match(/^\/__delay\/(\d+)$/);
      if (delay) {
        memoryDelayMs = Number(delay[1]);
        res.writeHead(200);
        return res.end('ok');
      }
      const embedDelay = req.url.match(/^\/__embed_delay\/(\d+)$/);
      if (embedDelay) {
        embedDelayMs = Number(embedDelay[1]);
        res.writeHead(200);
        return res.end('ok');
      }
      if (req.url.endsWith('/embeddings')) {
        let input = [];
        try {
          input = JSON.parse(body || '{}').input || [];
        } catch {}
        calls.embeddings = (calls.embeddings || 0) + 1;
        const blank = input.findIndex((t) => typeof t !== 'string' || t.length < 1);
        if (blank >= 0) {
          calls.embeddingsRefused = (calls.embeddingsRefused || 0) + 1;
          res.writeHead(400, { 'content-type': 'application/json' });
          return res.end(JSON.stringify({ error: { message: JSON.stringify([{ origin: 'string', code: 'too_small', minimum: 1, inclusive: true, path: ['input', blank], message: 'Too small: expected string to have >=1 characters' }], null, 2), code: 400 } }));
        }
        calls.embeddedTexts = (calls.embeddedTexts || 0) + input.length;
        const vec = (text) => {
          const v = new Array(64).fill(0);
          const t = String(text).replace(/\s+/g, '');
          for (let i = 0; i + 2 <= t.length; i++) {
            let h = 0;
            for (const ch of t.slice(i, i + 2)) h = (h * 31 + ch.codePointAt(0)) >>> 0;
            v[h % 64] += 1;
          }
          return v;
        };
        const answer = () => {
          if (res.destroyed || res.writableEnded) return;
          res.writeHead(200, { 'content-type': 'application/json' });
          res.end(JSON.stringify({ data: input.map((t, index) => ({ index, embedding: vec(t) })), model: 'fake-embed' }));
        };
        if (embedDelayMs) return void setTimeout(answer, embedDelayMs);
        return answer();
      }
      if (req.url === '/__speakers') {
        if (req.method === 'POST') {
          try {
            const answers = JSON.parse(body || '{}').answers;
            speakerAnswers = Array.isArray(answers) && answers.length ? answers : null;
          } catch {
            speakerAnswers = null;
          }
        }
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ on: !!speakerAnswers, calls: calls.speakers || 0, lastSystem: lastSpeakerSystem, items: speakerQuotes.length, quotes: speakerQuotes }));
      }
      if (req.url === '/__lastrp') {
        res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
        return res.end(lastRpPrompt);
      }
      if (req.url === '/__prompts') {
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify(memoryPrompts));
      }
      if (req.url === '/__systems') {
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify(lastSystems));
      }
      if (req.url === '/__calls') {
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify(calls));
      }
      if (req.url === '/__fail') {
        if (req.method === 'POST') {
          try {
            failKinds = JSON.parse(body || '{}') || {};
          } catch {
            failKinds = {};
          }
          busyLeft = Math.max(0, Math.floor(Number(failKinds.busy) || 0));
        }
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify(failKinds));
      }
      if (req.url === '/__ping') {
        if (req.method === 'POST') {
          try {
            pingFail = JSON.parse(body || '{}').fail === true;
          } catch {
            pingFail = false;
          }
        }
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ fail: pingFail, calls: calls.ping || 0 }));
      }
      let input = {};
      try {
        input = JSON.parse(body || '{}');
      } catch {}
      const messages = input.messages || [];
      const system = messages.find((m) => m.role === 'system')?.content || '';
      const isMemory = typeof system === 'string' && system.startsWith('너는 장기 롤플레이의 기억 관리자야');
      const isPing = typeof system === 'string' && system.startsWith('기억 모델 연결 확인');
      if (isPing) {
        calls.ping = (calls.ping || 0) + 1;
        if (pingFail) {
          res.writeHead(500, { 'content-type': 'application/json' });
          return res.end(JSON.stringify({ error: { message: '가짜 기억 모델이 쉬는 중' } }));
        }
      }
      if (busyLeft > 0 && !isPing) {
        busyLeft--;
        calls.busy = (calls.busy || 0) + 1;
        res.writeHead(429, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ error: { code: 429, message: 'Resource exhausted. Please try again later. Please refer to https://cloud.google.com/vertex-ai/generative-ai/docs/error-code-429 for more details.', status: 'RESOURCE_EXHAUSTED' } }));
      }
      let cut = false;
      let content;
      const isTranslation = typeof system === 'string' && (system.startsWith('You translate the memory notes') || system.startsWith('너는 장기 롤플레이 기억 메모를'));
      const isToc = typeof system === 'string' && system.startsWith('You are making the table of contents for a long role-play story');
      const isProfile = typeof system === 'string' && system.startsWith("You update one person's profile for a single role-play room.");
      if (isProfile) {
        calls.profile = (calls.profile || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        lastSystems.profile = system;
        lastSystems.profileUser = user;
        lastSystems.profileModel = String(input.model || '');
        const blockOf = (tag) => new RegExp(`<${tag}\\b[^>]*>\\n([\\s\\S]*?)\\n</${tag}>`).exec(user)?.[1] || '';
        const base = blockOf('current') || blockOf('card');
        const fields = {};
        for (const m of base.matchAll(/<(description|personality|backstory|appearance|notes|scenario)>\n([\s\S]*?)\n<\/\1>/g)) fields[m[1]] = m[2];
        const convo = /<conversation from="(\d+)" to="(\d+)" messages="(\d+)"/.exec(user);
        const note = `[업데이트 ${calls.profile}] ${convo ? `메시지 ${convo[1]}~${convo[2]}번 ${convo[3]}개를 읽음` : '대화는 읽지 않음'}.`;
        const copied = failKinds.profileCopy
          ? blockOf('memory')
              .split('\n')
              .map((line) => line.replace(/^[-*\s]+/, '').trim())
              .find((line) => line.length >= 30 && !line.startsWith('[')) || ''
          : '';
        fields.description = [fields.description || '', note, copied].filter(Boolean).join('\n');
        content = failKinds.profileProse
          ? '프로필을 쓸 수 없어요.'
          : failKinds.profileSame
            ? '<profile unchanged="true"/>'
            : `<profile>\n${Object.entries(fields).map(([k, v]) => `<${k}>\n${v}\n</${k}>`).join('\n')}\n</profile>`;
      } else if (isToc) {
        calls.toc = (calls.toc || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        lastSystems.toc = system;
        lastSystems.tocUser = user;
        lastSystems.tocModel = String(input.model || '');
        const listed = user.slice(user.lastIndexOf('[Scenes'));
        const ids = [...listed.matchAll(/^(S\d+) \|/gm)].map((m) => m[1]);
        const chapters = ids.filter((_, i) => i % 3 === 0).map((id, k) => ({ start: id, title: `큰 챕터 ${calls.toc}-${k + 1}`, note: `${id}부터 이어지는 일` }));
        content = failKinds.tocProse ? '목차를 나눌 수 없어요.' : JSON.stringify({ chapters });
      } else if (isTranslation) {
        calls.translations = (calls.translations || 0) + 1;
        const tag = system.startsWith('You') ? 'EN' : 'KO';
        let lines = [];
        try {
          lines = JSON.parse(messages.find((m) => m.role === 'user')?.content || '{}').lines || [];
        } catch {}
        calls.translatedLines = (calls.translatedLines || 0) + lines.length;
        content = JSON.stringify({ lines: lines.map((l) => `${tag}: ${l}`) });
      }
      if (isMemory) memoryPrompts.push(messages.find((m) => m.role === 'user')?.content || ''), memoryPrompts.splice(0, Math.max(0, memoryPrompts.length - 40));
      if (isTranslation || isToc || isProfile) {
      } else if (isPing) {
        content = '{"ok":true}';
      } else if (failKinds.speakers && typeof system === 'string' && system.startsWith('대사의 화자와 직접 말을 건 상대를')) {
        calls.speakers = (calls.speakers || 0) + 1;
        res.writeHead(500, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ error: { message: '가짜 기억 모델이 대사 확인을 거절함' } }));
      } else if (speakerAnswers && typeof system === 'string' && system.startsWith('대사의 화자와 직접 말을 건 상대를')) {
        calls.speakers = (calls.speakers || 0) + 1;
        lastSpeakerSystem = system;
        let items = [];
        const asked = messages.find((m) => m.role === 'user')?.content || '{}';
        try {
          items = JSON.parse(asked).items || [];
        } catch {
          try {
            items = JSON.parse(asked.slice(0, asked.lastIndexOf('}') + 1)).items || [];
          } catch {}
        }
        for (const it of items) speakerQuotes.push(String(it.quote || ''));
        const hit = (x, it) => String(it.quote || '').includes(x.match);
        if (items.some((it) => speakerAnswers.some((x) => x.fail && hit(x, it)))) content = '죄송하지만 이 대목에는 답할 수 없습니다.';
        else
          content = JSON.stringify({
            items: items.map((it) => {
              const a = speakerAnswers.find((x) => !x.fail && hit(x, it));
              return { id: it.id, by: a?.by ?? null, byEvidence: a?.byEvidence ?? null, to: a?.to ?? [], toEvidence: a?.toEvidence ?? null };
            }),
          });
        if (failKinds.cutSpeakers) {
          cut = true;
          content = content.slice(0, Math.floor(content.length / 2));
        }
      } else if (isMemory && system.includes('사용자가 저장된 기억을 지우거나 고쳐 달라고 부탁했어')) {
        calls.curatePlan = (calls.curatePlan || 0) + 1;
        content = curatePlanReply(messages.find((m) => m.role === 'user')?.content || '');
      } else if (isMemory && system.includes('사용자의 부탁대로 저장된 기억을 고쳐')) {
        calls.curateEdit = (calls.curateEdit || 0) + 1;
        content = curateEditReply(messages.find((m) => m.role === 'user')?.content || '');
      } else if (typeof system === 'string' && system.startsWith('각 항목은 한 사람이 한 끼에 먹은 음식 기록이다')) {
        calls.meals = (calls.meals || 0) + 1;
        content = JSON.stringify({ items: [] });
      } else if (isMemory && system.includes('지난 장면을 목차에서 골라')) {
        calls.recall = (calls.recall || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        const first = (user.match(/^(S\d+) \|/m) || [])[1];
        content = JSON.stringify({ recall: first ? [{ scene: first, why: '테스트 회상' }, { scene: 'S999', why: '없는 장면' }] : [] });
      } else if (isMemory && system.includes('한 챕터로 묶어 요약해')) {
        calls.chapters = (calls.chapters || 0) + 1;
        if (failKinds.chapters) {
          res.writeHead(500, { 'content-type': 'application/json' });
          return res.end(JSON.stringify({ error: { message: '가짜 기억 모델이 챕터 요약을 거절함' } }));
        }
        const user = messages.find((m) => m.role === 'user')?.content || '';
        const first = (user.match(/^(S\d+) \|/m) || [])[1] || 'S1';
        const ids = [...user.matchAll(/^(S\d+) \|/gm)].map((m) => m[1]);
        content = JSON.stringify({ end: ids[7] || ids.at(-1), title: `테스트 챕터 ${calls.chapters}`, summary: '테스트로 묶은 시기다. 여러 일이 있었다.', turns: [`${first} 테스트 전환점`] });
        if (failKinds.cutChapters) {
          cut = true;
          content = content.slice(0, Math.floor(content.length / 2));
        }
      } else if (isMemory && system.includes("한 '막'으로 묶어")) {
        calls.arcs = (calls.arcs || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        const ids = [...user.matchAll(/^(C\d+) \|/gm)].map((m) => m[1]);
        content = JSON.stringify({ end: ids.at(-1), title: `테스트 큰 흐름 ${calls.arcs}`, summary: `${ids[0]}부터 ${ids.at(-1)}까지를 묶은 시기다. ${(user.match(/살아 있다|사망했다/) || ['특별한 일은 없었다'])[0]}.`, turns: [], keep: [] });
      } else if (isMemory && system.includes("'알게 된 사실' 목록을 주제별로 나눠")) {
        calls.factTopics = (calls.factTopics || 0) + 1;
        lastSystems.factTopics = system;
        if (failKinds.topics) {
          res.writeHead(500, { 'content-type': 'application/json' });
          return res.end(JSON.stringify({ error: { message: '가짜 기억 모델이 주제 나누기를 거절함' } }));
        }
        const user = messages.find((m) => m.role === 'user')?.content || '';
        const lines = [...user.matchAll(/^(F\d+) \| (.*)$/gm)];
        calls.factTopicLines = (calls.factTopicLines || 0) + lines.length;
        const topics = {};
        for (const [, id, text] of lines) if (factTopicOf(text)) topics[id] = factTopicOf(text);
        content = JSON.stringify(failKinds.wrongTopics ? { topics: { F999999: 'past', ...(lines[0] ? { [lines[0][1]]: '모르는 주제' } : {}) } } : { topics });
        if (failKinds.cutTopics) {
          cut = true;
          content = content.slice(0, Math.floor(content.length / 2));
        }
      } else if (isMemory && system.includes("'알게 된 사실' 목록을 정리해")) {
        calls.factMerges = (calls.factMerges || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        const ids = [...user.matchAll(/^- (F\d+) /gm)].map((m) => m[1]);
        content = JSON.stringify({ merged: ids.length >= 2 ? [{ text: '테스트로 합친 사실', from: ids.slice(0, 2) }] : [] });
        if (failKinds.mergeNone) content = JSON.stringify({ merged: [] });
        if (failKinds.mergeProse) content = '죄송하지만 이 목록은 지금 합칠 수 없어요.';
        else if (failKinds.mergeQuotes && ids.length >= 2) content = `{"merged":[{"text":"따옴표 시험: 그는 "괜찮아요"라고 말하며 웃었다","from":["${ids[0]}","${ids[1]}"]},]}`;
      } else if (isMemory && system.includes("'소품' 하나를 기록해")) {
        calls.propDrafts = (calls.propDrafts || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        lastSystems.propDraft = system;
        lastSystems.propDraftUser = user;
        content = propDraftReply(user);
      } else if (typeof system === 'string' && system.startsWith('사용자가 선택한 원문만')) {
        calls.selected = (calls.selected || 0) + 1;
        const asked = messages.find((m) => m.role === 'user')?.content || '[]';
        let parts = [];
        try {
          parts = JSON.parse(asked.slice(0, asked.lastIndexOf(']') + 1));
        } catch {
          parts = [];
        }
        content = JSON.stringify({ title: '고른 글 정리', summary: String(parts[0]?.text || '').slice(0, 60) || '고른 글' });
      } else if (isMemory && system.includes("한 사람에 대해 '알게 된 사실'을 적어")) {
        calls.personFill = (calls.personFill || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        lastSystems.personFill = system;
        lastSystems.personFillUser = user;
        content = personFillReply(user);
      } else if (isMemory && system.includes('장소 목록을 보고 같은 곳을')) {
        calls.placeGroups = (calls.placeGroups || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        lastSystems.placeGroups = system;
        lastSystems.placeGroupsUser = user;
        content = placeGroupsReply(user);
      } else if (isMemory && system.includes('지나간 대화를 장면으로')) {
        calls.scenes = (calls.scenes || 0) + 1;
        lastSystems.scenes = system;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        lastSystems.sceneUser = user;
        content = JSON.stringify(sceneReply(user, system));
        if (failKinds.sceneProse) content = '이 대화는 장면으로 나눌 수 없어요.';
      } else if (isMemory && system.includes('그 뒤 이야기에서 풀렸는지')) {
        calls.feelings = (calls.feelings || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        const id = (user.match(/^(T\d+) \[emotion\]/m) || [])[1];
        const line = [...user.matchAll(/^\[(\d+\.\d+)\] (.*)$/gm)].at(-1);
        content = JSON.stringify({ resolved: id && line ? [{ id, how: '테스트로 풀림', evidence: [{ n: line[1], q: line[2].slice(0, 10) }] }] : [] });
      } else if (isMemory && system.includes('오래전에 열린 항목 하나가')) {
        calls.memory++;
        calls.oldItems = (calls.oldItems || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        lastSystems.oldItemUser = user;
        const line = [...user.matchAll(/^\[(\d+\.\d+)\] (.*)$/gm)].at(-1);
        const proof = line ? [{ n: line[1], q: line[2].slice(0, 10) }] : [];
        if (failKinds.oldItem === 'prose') content = '이 항목은 지금 판단하기 어려워요.';
        else if (failKinds.oldItem === 'changed' && line) content = JSON.stringify({ verdict: 'changed', now: `테스트로 달라짐 ${calls.oldItems}`, evidence: proof });
        else if (failKinds.oldItem === 'ended' && line) content = JSON.stringify({ verdict: 'ended', how: '테스트로 끝남', evidence: proof });
        else content = JSON.stringify({ verdict: 'same' });
      } else if (isMemory && system.includes('열린 항목을 점검해')) {
        calls.tidy = (calls.tidy || 0) + 1;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        const ids = [...user.matchAll(/^(T\d+) \[(\w+)\]/gm)].filter((m) => m[2] !== 'emotion').map((m) => m[1]);
        content = JSON.stringify({ close: ids.length ? [{ id: ids[0], how: '테스트 점검', why: 'momentary' }] : [], merge: ids.length > 2 ? [{ keep: ids[1], drop: [ids[2]] }] : [] });
        if (failKinds.tidyNone) content = JSON.stringify({ close: [], merge: [], update: [] });
      } else if (isMemory) {
        calls.memory++;
        const user = messages.find((m) => m.role === 'user')?.content || '';
        if (user.includes('## 새 메시지 (번호가 붙은')) calls.ledger = (calls.ledger || 0) + 1;
        content = JSON.stringify(ledgerReply(user));
      } else {
        calls.rp++;
        lastRpPrompt = JSON.stringify(messages);
        content = rpReply();
      }
      const send = () => {
      if (input.stream) {
        res.writeHead(200, { 'content-type': 'text/event-stream' });
        const chunk = (delta, finish = null) => `data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', choices: [{ index: 0, delta, finish_reason: finish }] })}\n\n`;
        res.write(chunk({ role: 'assistant', content }));
        res.write(chunk({}, cut ? 'length' : 'stop'));
        if (failKinds.usage) {
          const u = failKinds.usage;
          res.write(`data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', choices: [], usage: { prompt_tokens: Number(u.in) || 0, completion_tokens: Number(u.out) || 0, ...(u.think != null ? { completion_tokens_details: { reasoning_tokens: Number(u.think) || 0 } } : {}) } })}\n\n`);
        }
        res.end('data: [DONE]\n\n');
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ id: 'x', object: 'chat.completion', choices: [{ index: 0, message: { role: 'assistant', content }, finish_reason: cut ? 'length' : 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } }));
      };
      if (isMemory && memoryDelayMs) setTimeout(send, memoryDelayMs);
      else send();
    });
  })
  .listen(port, '127.0.0.1', () => console.log(`fake llm on ${port}`));
