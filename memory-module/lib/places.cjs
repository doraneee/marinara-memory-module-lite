'use strict';
// 장소 기억 (places): one file per room, <chat>.places.json.
//
// While the feature is on, the scene call may also answer `placeNotes` for a scene: stable details of the scene's
// place that the text shows (furniture, view, layout, smell), short. The cleaned answer is kept on the scene
// (scene.placeNotes), so the places can always be worked out again from the saved scenes (no extra model call).
//
//   places  [{ id, name, aliases[], description, layout, features[], firstSeen: { scene }, lastSeen: { scene },
//              scenes[], sources: { description, layout, features, aliases }, user: { description?, layout?, features? },
//              custom?, updatedAt }]
//   hidden  normalized names the user removed (notes under those names are ignored until the user adds them again)
//
// Two names are one place only through the name itself or the alias list the user keeps ("집무실" = "하준의 집무실");
// nothing is merged by guessing. Pure logic; the service loads and saves the file and checks the switch.

const crypto = require('node:crypto');

const PLACES_VERSION = 1;
const FEATURE_CAP = 12;
const MAX_PLACES = 80;
const MAX_ALIASES = 80;
const NAME_MAX = 40;
const DESC_MAX = 80;
const LAYOUT_MAX = 80;
const FEATURE_MAX = 40;
const PER_SCENE_FEATURES = 6;
/** The most the injected "[장소]" line may take. */
const INJECT_CHARS = 160;

const tidy = (s) => String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
const clip = (s, max) => {
  const t = tidy(s);
  if (!t || /^(null|none|없음|미상|해당 없음)$/i.test(t)) return '';
  return t.slice(0, max);
};
/** What two spellings of one place name share: case, spaces and punctuation aside. */
const keyOf = (s) => tidy(s).toLowerCase().replace(/[\s.,!?'"“”‘’·~\-_()[\]]/g, '');
const idOf = (key) => `pl_${crypto.createHash('sha1').update(key).digest('hex').slice(0, 8)}`;

/* ---------- the prompt part (added only while the feature is on) ---------- */

const PROMPT = `장소 기록 (이 방에서 켠 기능):
각 장면 객체에 "placeNotes"도 적어. 이 장면의 장소에서 원문에 보인, 쉽게 바뀌지 않는 모습(가구·전망·배치·냄새·분위기)만 짧게 적어. 원문에 없는 것은 지어내지 마. 새로 보인 것이 없으면 [].
형식: "placeNotes":[{"place":"장소 이름","description":"한 구절(40자 이내)","layout":"배치 한 구절 또는 null","features":["짧은 구절"]}]`;

/* ---------- one scene's answer ---------- */

function cleanFeatures(v, max) {
  const out = [];
  for (const raw of Array.isArray(v) ? v : typeof v === 'string' ? [v] : []) {
    const t = clip(raw, FEATURE_MAX);
    if (t && !out.some((x) => keyOf(x) === keyOf(t))) out.push(t);
    if (out.length >= max) break;
  }
  return out;
}

/** One place note from the model, cleaned: `{ place, description?, layout?, features? }`, or null when nothing is left. */
function cleanNote(raw, fallbackPlace) {
  if (!raw || typeof raw !== 'object') return null;
  const place = clip(raw.place, NAME_MAX) || clip(fallbackPlace, NAME_MAX);
  if (!place) return null;
  const out = { place };
  const description = clip(raw.description, DESC_MAX);
  const layout = clip(raw.layout, LAYOUT_MAX);
  const features = cleanFeatures(raw.features, PER_SCENE_FEATURES);
  if (description) out.description = description;
  if (layout) out.layout = layout;
  if (features.length) out.features = features;
  return Object.keys(out).length > 1 ? out : null;
}

/* ---------- the places ---------- */

function emptyPlaces() {
  return { version: PLACES_VERSION, places: [], hidden: [], updatedAt: null };
}
const isPlaces = (v) => !!v && typeof v === 'object' && v.version === PLACES_VERSION && Array.isArray(v.places);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);

/** Map(normalized name or alias -> place), the first place wins. */
function indexOf(places) {
  const map = new Map();
  for (const p of places) for (const n of [p.name, ...(p.aliases || [])]) {
    const k = keyOf(n);
    if (k && !map.has(k)) map.set(k, p);
  }
  return map;
}

/**
 * The places as the saved scenes say, in scene order (a later description or layout wins, features are collected
 * without repeats and the newest kept), then the user's own edits laid over them. `previous` supplies the aliases,
 * edits, hand-made places and time stamps. Returns the new file; the caller compares and saves.
 */
function fold(store, previous) {
  const old = isPlaces(previous) ? previous : emptyPlaces();
  const hidden = new Set((old.hidden || []).map(keyOf));
  const places = [];
  const fresh = (name, id, extra = {}) => ({ id, name, aliases: [], auto: { description: '', layout: '', features: [] }, scenes: [], ...extra });
  // Places that must stay: made by hand, or carrying something the user wrote.
  for (const p of old.places) {
    if (!p?.name) continue;
    if (!(p.custom || p.user && Object.keys(p.user).length || (p.aliases || []).length)) continue;
    places.push(fresh(p.name, p.id || idOf(keyOf(p.name)), { aliases: [...(p.aliases || [])], user: p.user || {}, custom: !!p.custom }));
  }
  let index = indexOf(places);
  const find = (name) => index.get(keyOf(name)) || null;
  const scenes = store?.scenes || [];
  for (const scene of scenes) {
    for (const note of Array.isArray(scene.placeNotes) ? scene.placeNotes : []) {
      const key = keyOf(note?.place);
      if (!key || hidden.has(key)) continue;
      let p = find(note.place);
      if (!p) {
        p = fresh(clip(note.place, NAME_MAX), idOf(key));
        places.push(p);
        index = indexOf(places);
      }
      if (note.description) p.auto.description = note.description;
      if (note.layout) p.auto.layout = note.layout;
      for (const f of note.features || []) {
        p.auto.features = p.auto.features.filter((x) => keyOf(x) !== keyOf(f));
        p.auto.features.push(f);
      }
      p.auto.features = p.auto.features.slice(-FEATURE_CAP);
    }
  }
  // Which scenes took place there (by the scene's own place, or by a note that named it).
  const order = new Map(scenes.map((s, i) => [s.id, i]));
  for (const scene of scenes) {
    const named = new Set((Array.isArray(scene.placeNotes) ? scene.placeNotes : []).map((n) => find(n.place)).filter(Boolean));
    const own = scene.place ? find(scene.place) : null;
    if (own) named.add(own);
    for (const p of named) if (!p.scenes.includes(scene.id)) p.scenes.push(scene.id);
  }
  const before = new Map(old.places.map((p) => [p.id, p]));
  const now = new Date().toISOString();
  const out = [];
  for (const p of places) {
    const user = p.user || {};
    const sources = {};
    const card = {
      id: p.id,
      name: p.name,
      aliases: p.aliases,
      description: has(user, 'description') ? user.description : p.auto.description,
      layout: has(user, 'layout') ? user.layout : p.auto.layout,
      features: has(user, 'features') ? user.features : p.auto.features,
    };
    for (const f of ['description', 'layout', 'features']) if (has(user, f)) sources[f] = 'user';
    if (p.aliases.length) sources.aliases = 'user';
    p.scenes.sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0));
    card.firstSeen = p.scenes.length ? { scene: p.scenes[0] } : null;
    card.lastSeen = p.scenes.length ? { scene: p.scenes.at(-1) } : null;
    card.scenes = p.scenes;
    card.sources = sources;
    if (Object.keys(user).length) card.user = user;
    if (p.custom) card.custom = true;
    const had = before.get(p.id);
    card.updatedAt = had && same({ ...had, updatedAt: null }, { ...card, updatedAt: null }) ? had.updatedAt : now;
    out.push(card);
  }
  out.sort((a, b) => (order.get(b.lastSeen?.scene) ?? -1) - (order.get(a.lastSeen?.scene) ?? -1) || a.name.localeCompare(b.name));
  const next = { version: PLACES_VERSION, places: out.slice(0, MAX_PLACES), hidden: [...hidden], updatedAt: old.updatedAt };
  if (!same(next.places, old.places) || !same(next.hidden, old.hidden || [])) next.updatedAt = now;
  return next;
}

/* ---------- the user's edits (laid over the scenes by fold) ---------- */

const byId = (file, id) => file.places.findIndex((p) => p.id === id);
const findAt = (file, id) => {
  const at = byId(file, id);
  if (at < 0) throw Error('해당 장소를 찾지 못했습니다.');
  return at;
};
/** Another place already goes by this name or alias. */
const taken = (file, name, except = null) => {
  const k = keyOf(name);
  return file.places.find((p) => p.id !== except && [p.name, ...(p.aliases || [])].some((n) => keyOf(n) === k));
};

function setField(file, id, field, value) {
  if (!['description', 'layout', 'features'].includes(field)) throw Error('고칠 수 없는 항목입니다.');
  const next = structuredClone(file);
  const p = next.places[findAt(next, id)];
  const v = field === 'features'
    ? cleanFeatures(Array.isArray(value) ? value : String(value ?? '').split(/[·;\n]+/), FEATURE_CAP)
    : clip(value, field === 'description' ? DESC_MAX : LAYOUT_MAX);
  p.user = { ...(p.user || {}), [field]: v };
  return next;
}
function unlockField(file, id, field) {
  const next = structuredClone(file);
  const p = next.places[findAt(next, id)];
  if (!p.user) return next;
  const user = { ...p.user };
  delete user[field];
  if (Object.keys(user).length) p.user = user; else delete p.user;
  return next;
}
/** The other names of a place (replaces the list). */
function setAliases(file, id, value) {
  const next = structuredClone(file);
  const p = next.places[findAt(next, id)];
  const list = [];
  for (const raw of Array.isArray(value) ? value : String(value ?? '').split(/[·;,\n]+/)) {
    const t = clip(raw, NAME_MAX);
    if (!t || keyOf(t) === keyOf(p.name) || list.some((x) => keyOf(x) === keyOf(t))) continue;
    const other = taken(next, t, id);
    if (other) throw Error(`‘${t}’은(는) 이미 ‘${other.name}’ 장소의 이름입니다. 합치려면 ‘합치기’를 쓰세요.`);
    list.push(t);
    if (list.length >= MAX_ALIASES) break;
  }
  p.aliases = list;
  return next;
}
function addPlace(file, name) {
  const t = clip(name, NAME_MAX);
  if (!t) throw Error('장소 이름을 적어 주세요.');
  const other = taken(file, t);
  if (other) throw Error(`‘${other.name}’ 장소가 이미 있습니다.`);
  if (file.places.length >= MAX_PLACES) throw Error(`장소는 방마다 ${MAX_PLACES}곳까지 둘 수 있습니다.`);
  const next = structuredClone(file);
  next.hidden = (next.hidden || []).filter((k) => keyOf(k) !== keyOf(t));
  next.places.push({ id: idOf(keyOf(t)), name: t, aliases: [], description: '', layout: '', features: [], scenes: [], custom: true });
  return next;
}
/** `from` becomes another name of `into`; what the user wrote in `from` is carried over where `into` has none. */
function mergePlaces(file, fromId, intoId) {
  if (fromId === intoId) throw Error('같은 장소입니다.');
  const next = structuredClone(file);
  const from = next.places[findAt(next, fromId)];
  const into = next.places[findAt(next, intoId)];
  const names = [from.name, ...(from.aliases || [])];
  into.aliases = [...new Set([...(into.aliases || []), ...names.filter((n) => keyOf(n) !== keyOf(into.name))])].slice(0, MAX_ALIASES);
  into.user = { ...(from.user || {}), ...(into.user || {}) };
  if (!Object.keys(into.user).length) delete into.user;
  next.places.splice(byId(next, fromId), 1);
  return next;
}
function liteMergeGroups(file, groups) {
  if (!Array.isArray(groups) || !groups.length) throw Error('합칠 묶음을 골라 주세요.');
  if (groups.length > MAX_PLACES) throw Error(`묶음은 한 번에 ${MAX_PLACES}개까지 합칠 수 있습니다.`);
  let next = file;
  const seen = new Set();
  let merged = 0;
  for (const g of groups) {
    const into = String(g?.into ?? '');
    const from = [...new Set((Array.isArray(g?.from) ? g.from : []).map((x) => String(x ?? '')))].filter((id) => id && id !== into);
    if (!into || !from.length) continue;
    for (const id of [into, ...from]) {
      if (seen.has(id)) throw Error('한 장소를 두 묶음에 넣을 수 없습니다.');
      seen.add(id);
    }
    for (const id of from) {
      next = mergePlaces(next, id, into);
      merged++;
    }
  }
  if (!merged) throw Error('합칠 장소를 골라 주세요.');
  return next;
}

/** Remove a place; notes under its name are then ignored until the user adds it again. */
function deletePlace(file, id) {
  const next = structuredClone(file);
  const at = findAt(next, id);
  const p = next.places[at];
  next.hidden = [...new Set([...(next.hidden || []), keyOf(p.name), ...(p.aliases || []).map(keyOf)])];
  next.places.splice(at, 1);
  return next;
}

const LITE_PLACE_TAIL = new Set(['안', '안쪽', '내부', '위', '위쪽', '앞', '앞쪽', '옆', '옆쪽', '뒤', '뒤쪽', '아래', '아래쪽', '밑', '곁', '근처', '주변', '가장자리', '한가운데', '한복판', '구석', '쪽']);
const LITE_PLACE_OUT = new Set(['앞', '뒤', '옆', '뒤편', '뒷편', '바깥', '바깥쪽', '밖', '외곽', '너머', '건너편', '맞은편', '주변', '근처', '부근', '인근', '아래층', '위층', '옆방', '옆집']);
const LITE_PLACE_AREA = /(?:방|실|층|관|궁|탑|홀|집|뜰|성|터|역|길|숲|밭|마당|광장|복도|계단|정원|공터|마을|시장|거리|대로|골목|창고|부엌|주방|서재|테라스|발코니|저택|관저|성곽|성벽|성문|동굴|해변|호수|강가|언덕|들판|농장|항구|부두|구역|교실|사무실|카페|식당|가게|상점|병원|학교|건물|회랑|정자|헛간|우리|막사|주막|마구간|지휘소|대장간|야영지|진영|군영|영지|(?<!옷|책|찬|벽|신발)장)$/;
const LITE_PLACE_JOIN = /\s+및\s+|\s*·\s*|\s+그리고\s+|\s*,\s*|\s*\/\s*|\s*&\s*/;

const litePlaceWords = (s) => tidy(s).replace(/[()[\]{}"'“”‘’「」『』]/g, ' ').split(' ').map((w) => w.replace(/^[.,!?~:;]+|[.,!?~:;]+$/g, '')).filter(Boolean);
function litePlaceCore(words) {
  const out = [...words];
  while (out.length > 1 && LITE_PLACE_TAIL.has(out.at(-1))) out.pop();
  return out;
}
const litePlacePassing = (name) => LITE_PLACE_JOIN.test(tidy(name));
const litePlaceCoreOf = (name) => litePlaceCore(litePlaceWords(litePlacePassing(name) ? tidy(name).split(LITE_PLACE_JOIN)[0] : name));
const liteStarts = (long, short) => short.length < long.length && short.every((w, i) => long[i] === w);
const liteEnds = (long, short) => short.length < long.length && short.every((w, i) => long[long.length - short.length + i] === w);
const liteInOrder = (long, short) => {
  let i = 0;
  for (const w of long) if (i < short.length && w === short[i]) i++;
  return i === short.length;
};

function litePlaceLink(a, b) {
  if (!a.length || !b.length || a.length > b.length) return null;
  if (a.length === b.length) return a.every((w, i) => w === b[i]) ? 'same' : null;
  if (a.length < 2) return null;
  if (liteStarts(b, a)) {
    const extra = b.slice(a.length);
    if (LITE_PLACE_OUT.has(extra[0])) return null;
    return LITE_PLACE_AREA.test(extra.at(-1)) ? 'room' : 'spot';
  }
  if (liteEnds(b, a)) return 'more';
  if (a[0] === b[0] && a.at(-1) === b.at(-1) && liteInOrder(b, a)) return 'more';
  return null;
}

const litePlaceMember = (p, extra = {}) => ({ id: p.id, name: p.name, scenes: (p.scenes || []).length, ...extra });
const litePlaceOwned = (p) => !!(p.custom || (p.user && Object.keys(p.user).length) || (p.aliases || []).length);

function litePlaceGroupsByRule(file) {
  const places = (isPlaces(file) ? file.places : []).filter((p) => p && p.id && p.name);
  const info = places.map((p) => ({ p, passing: litePlacePassing(p.name), core: litePlaceCoreOf(p.name) }));
  const n = info.length;
  const sure = [];
  const loose = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const a = info[i].core;
      const b = info[j].core;
      if (a.length > b.length || (a.length === b.length && i > j)) continue;
      const kind = litePlaceLink(a, b);
      if (!kind) continue;
      (info[i].passing || info[j].passing || kind === 'room' ? loose : sure).push([i, j, kind]);
    }
  }
  const nearest = new Map();
  for (const [i, j, kind] of [...sure, ...loose]) if ((kind === 'spot' || kind === 'room') && !info[i].passing) nearest.set(j, Math.max(nearest.get(j) || 0, info[i].core.length));
  const keep = ([i, j, kind]) => !(kind === 'spot' || kind === 'room') || (!info[i].passing && info[i].core.length === nearest.get(j));
  let edges = sure.filter(keep);
  const linked = (x, y) => edges.some(([i, j]) => (i === x && j === y) || (i === y && j === x));
  const longer = new Map();
  for (const [i, j, kind] of edges) if (kind === 'more') longer.set(i, [...(longer.get(i) || []), j]);
  const unclear = new Set([...longer].filter(([, list]) => list.some((x, a) => list.some((y, b) => a < b && !linked(x, y)))).map(([i]) => i));
  edges = edges.filter(([i, , kind]) => !(kind === 'more' && unclear.has(i)));
  const up = info.map((_, i) => i);
  const top = (x) => {
    while (up[x] !== x) x = up[x] = up[up[x]];
    return x;
  };
  for (const [i, j] of edges) up[top(i)] = top(j);
  const groups = new Map();
  for (let i = 0; i < n; i++) groups.set(top(i), [...(groups.get(top(i)) || []), i]);
  const attach = new Map();
  const torn = new Set();
  for (const [i, j, kind] of loose.filter(keep)) {
    if (info[i].passing && info[j].passing) continue;
    const node = info[i].passing ? i : j;
    const other = node === i ? j : i;
    if (groups.get(top(node)).length > 1 || top(node) === top(other)) continue;
    const to = top(other);
    const had = attach.get(node);
    if (had && had.to !== to) torn.add(node);
    else attach.set(node, { to, why: info[node].passing ? 'pass' : kind === 'room' ? 'room' : 'same' });
  }
  for (const node of torn) attach.delete(node);
  for (const [node, { to }] of [...attach]) if (attach.has(to) && groups.get(to).length === 1) attach.delete(node);
  const extra = new Map();
  for (const [node, { to, why }] of attach) extra.set(to, [...(extra.get(to) || []), { i: node, why }]);
  const out = [];
  for (const [root, list] of groups) {
    const more = extra.get(root) || [];
    if (list.length < 2 && !more.length) continue;
    if (list.length === 1 && attach.has(list[0])) continue;
    const scenes = (i) => (info[i].p.scenes || []).length;
    const childOf = new Map(edges.filter(([i, j, kind]) => kind === 'spot' && list.includes(i) && list.includes(j)).map(([i, j]) => [j, i]));
    const weight = (i) => scenes(i) + [...childOf].filter(([, parent]) => parent === i).reduce((sum, [child]) => sum + scenes(child), 0);
    const roots = list.filter((i) => !info[i].passing && !childOf.has(i));
    const pool = roots.length ? roots : list.filter((i) => !info[i].passing).length ? list.filter((i) => !info[i].passing) : list;
    const into = [...pool].sort((a, b) => weight(b) - weight(a) || Number(litePlaceOwned(info[b].p)) - Number(litePlaceOwned(info[a].p)) || info[a].core.length - info[b].core.length || a - b)[0];
    const why = new Map([[into, null]]);
    const queue = [into];
    while (queue.length) {
      const at = queue.shift();
      for (const [i, j, kind] of edges) {
        const next = i === at ? j : j === at ? i : null;
        if (next === null || why.has(next) || !list.includes(next)) continue;
        why.set(next, kind === 'spot' && next === j ? 'spot' : 'same');
        queue.push(next);
      }
    }
    const members = [
      litePlaceMember(info[into].p, { unsure: false, why: null }),
      ...list.filter((i) => i !== into).sort((a, b) => scenes(b) - scenes(a) || a - b).map((i) => litePlaceMember(info[i].p, { unsure: false, why: why.get(i) || 'same' })),
      ...more.sort((a, b) => scenes(b.i) - scenes(a.i) || a.i - b.i).map(({ i, why: w }) => litePlaceMember(info[i].p, { unsure: true, why: w })),
    ];
    out.push({ into: info[into].p.id, by: 'rules', members });
  }
  const firm = (g) => g.members.filter((m) => !m.unsure).length;
  const total = (g) => g.members.reduce((sum, m) => sum + m.scenes, 0);
  return out.sort((a, b) => firm(b) - firm(a) || total(b) - total(a));
}

const LITE_PLACE_KNOWN = { max: 30, chars: 900 };
const LITE_PLACE_NAMING = `장소 이름 (장면의 place와 placeNotes의 place 모두):
- 방·건물·마당·길처럼 한 곳의 이름으로 적어. 그 안의 자리(침대 위, 거울 앞, 탁자 옆, 문 앞, 창가)는 이름에 넣지 말고 layout이나 features에 적어.
- 장면의 place에는 가장 오래 머문 곳 하나만 적어. 여러 곳을 지나갔으면 placeNotes에 곳마다 따로 적어. "A 및 B", "A·B"처럼 묶은 이름은 쓰지 마.
- 같은 곳은 늘 같은 이름으로 적어. [아는 장소]에 같은 곳이 있으면 그 이름을 글자 그대로 쓰고, 처음 나온 곳만 새 이름을 지어.
- 장면의 place와 같은 곳의 placeNotes는 place와 같은 이름으로 적어.`;

function litePlaceNames(file) {
  const places = (isPlaces(file) ? file.places : []).filter((p) => p && p.name);
  const cores = places.map((p) => litePlaceCoreOf(p.name));
  const passing = places.map((p) => litePlacePassing(p.name));
  return places.filter((p, i) => !passing[i] && !places.some((q, j) => j !== i && !passing[j] && litePlaceLink(cores[j], cores[i]) === 'spot')).map((p) => p.name);
}

function litePlacePrompt(names) {
  const list = [];
  let used = 0;
  for (const raw of Array.isArray(names) ? names : []) {
    const name = clip(raw, NAME_MAX);
    if (!name || list.some((x) => keyOf(x) === keyOf(name))) continue;
    if (used + name.length > LITE_PLACE_KNOWN.chars) break;
    list.push(name);
    used += name.length;
    if (list.length >= LITE_PLACE_KNOWN.max) break;
  }
  return [PROMPT, LITE_PLACE_NAMING, ...(list.length ? ['[아는 장소] (최근에 나온 곳부터)', ...list.map((x) => `- ${x}`)] : [])].join('\n');
}

const LITE_PLACE_GROUP_SYSTEM = `너는 장기 롤플레이의 기억 관리자야. 장소 목록을 보고 같은 곳을 가리키는 장소들을 한 묶음으로 모아.
한 묶음에 넣을 것:
- 같은 곳의 다른 이름: 앞에 지역·건물 이름이 더 붙거나 빠진 이름, 낱말 몇 개만 다른 이름
- 한 곳 안의 작은 자리: 방 안의 침대 위, 거울 앞, 창가, 탁자 옆, 문 앞 같은 이름
넣지 말 것:
- 붙어 있어도 다른 곳: 방과 복도, 건물과 그 앞마당이나 뒤편 정원, 옆 건물
- 큰 곳과 그 안의 다른 방이나 구역: 성과 성 안의 침실, 마을과 마을의 주막
- 여러 곳을 지나간 이름("A 및 B", "A·B")은 주로 머문 곳이 분명할 때만 그곳에 넣고, 아니면 빼
- 확실하지 않으면 묶지 마
keep은 묶음에서 남길 장소 하나야. 방·건물 단위로 가장 알아보기 쉬운 이름을 골라 (자리 이름이나 여러 곳을 지나간 이름은 고르지 마). same은 keep에 합칠 장소들이야.
한 번호는 한 묶음에만 넣어. 묶을 것이 없으면 {"groups":[]}.
JSON만 답해: {"groups":[{"keep":"P3","same":["P1","P7"]}]}`;

function litePlaceGroupPrompt(file) {
  const places = (isPlaces(file) ? file.places : []).filter((p) => p && p.id && p.name);
  const lines = places.map((p, i) => {
    const bits = [`P${i + 1} ${p.name}`];
    if ((p.aliases || []).length) bits.push(`다른 이름: ${p.aliases.slice(0, 8).join(', ')}`);
    if (p.description) bits.push(`모습: ${p.description}`);
    if (p.layout) bits.push(`배치: ${p.layout}`);
    bits.push(`장면 ${(p.scenes || []).length}개`);
    return bits.join(' | ');
  });
  return {
    ids: places.map((p) => p.id),
    messages: [
      { role: 'system', content: LITE_PLACE_GROUP_SYSTEM },
      { role: 'user', content: `## 장소 ${places.length}곳 (번호 이름 | 다른 이름 | 모습 | 배치 | 나온 장면 수)\n${lines.join('\n')}` },
    ],
  };
}

function litePlaceGroupRead(file, ids, parsed) {
  const places = new Map((isPlaces(file) ? file.places : []).filter((p) => p && p.id).map((p) => [p.id, p]));
  const index = indexOf([...places.values()]);
  const idOf = (raw) => {
    const t = tidy(typeof raw === 'number' ? `P${raw}` : raw);
    const m = t.match(/^\[?P(\d{1,3})\b/i);
    if (m) {
      const id = ids[Number(m[1]) - 1];
      return id && places.has(id) ? id : null;
    }
    return index.get(keyOf(t))?.id || null;
  };
  const used = new Set();
  const out = [];
  for (const g of Array.isArray(parsed?.groups) ? parsed.groups : []) {
    const keep = idOf(g?.keep);
    if (!keep || used.has(keep)) continue;
    const same = [];
    for (const raw of Array.isArray(g?.same) ? g.same : []) {
      const id = idOf(raw);
      if (!id || id === keep || used.has(id) || same.includes(id)) continue;
      same.push(id);
    }
    if (!same.length) continue;
    used.add(keep);
    for (const id of same) used.add(id);
    out.push({
      into: keep,
      by: 'ai',
      members: [litePlaceMember(places.get(keep), { unsure: false, why: null }), ...same.map((id) => litePlaceMember(places.get(id), { unsure: false, why: 'ai' }))],
    });
  }
  return out.sort((a, b) => b.members.length - a.members.length || b.members.reduce((s, m) => s + m.scenes, 0) - a.members.reduce((s, m) => s + m.scenes, 0));
}

/* ---------- uses ---------- */

/** The place a name stands for (its name or an alias), or null. */
function resolve(file, name) {
  if (!isPlaces(file)) return null;
  return indexOf(file.places).get(keyOf(name)) || null;
}

/**
 * "[장소] 집무실: 통유리 너머 항구 · 검은 가죽 소파 · …" for the place of the current scene, within `max`
 * characters. Empty string when the place is unknown or nothing is recorded for it.
 */
function injectionBlock(file, placeName, max = INJECT_CHARS) {
  const p = resolve(file, placeName);
  if (!p) return '';
  const pieces = [p.description, p.layout, ...(p.features || [])].filter(Boolean);
  let line = `[장소] ${p.name}:`;
  let used = 0;
  for (const piece of pieces) {
    const add = `${used ? ' · ' : ' '}${piece}`;
    if (line.length + add.length > max) continue;
    line += add;
    used++;
  }
  return used ? line : '';
}

/** The places in the shape the screen shows. */
function view(file) {
  return (isPlaces(file) ? file.places : []).map((p) => ({ ...p }));
}

module.exports = {
  PLACES_VERSION, FEATURE_CAP, INJECT_CHARS, PROMPT, keyOf, cleanNote, emptyPlaces, isPlaces, fold, setField, unlockField, setAliases, addPlace, mergePlaces, deletePlace, resolve, injectionBlock, view,
  litePlaces: {
    byRule: typeof litePlaceGroupsByRule === 'function' ? litePlaceGroupsByRule : undefined,
    link: typeof litePlaceLink === 'function' ? litePlaceLink : undefined,
    names: typeof litePlaceNames === 'function' ? litePlaceNames : undefined,
    prompt: typeof litePlacePrompt === 'function' ? litePlacePrompt : undefined,
    aiPrompt: typeof litePlaceGroupPrompt === 'function' ? litePlaceGroupPrompt : undefined,
    aiRead: typeof litePlaceGroupRead === 'function' ? litePlaceGroupRead : undefined,
    merge: typeof liteMergeGroups === 'function' ? liteMergeGroups : undefined,
    maxAliases: MAX_ALIASES,
  },
};
