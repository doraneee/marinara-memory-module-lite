// Comparing the memory with the chat as it is now (messages edited, deleted or hidden since they were read)
// and moving what was read onto the chat's current messages without reading again.
'use strict';
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  GAP_TEXT: () => GAP_TEXT,
  alignInputOf: () => alignInputOf,
  applyAlignment: () => applyAlignment,
  fingerprintOf: () => fingerprintOf,
  gapsOf: () => gapsOf,
  messageMarks: () => messageMarks,
  planAlignment: () => planAlignment,
  planFill: () => planFill,
  remapIds: () => remapIds,
  spliceGaps: () => spliceGaps,
  viewAfter: () => viewAfter,
  withGapRows: () => withGapRows
});
module.exports = __toCommonJS(stdin_exports);
var import_node_crypto = require("node:crypto");
function fingerprintOf(content) {
  return (0, import_node_crypto.createHash)("sha1").update(String(content)).digest("hex").slice(0, 16);
}
const MAX_PLACE = 8;
const MAX_GRID = 1e6;
function increasing(pairs) {
  if (pairs.length < 2) return pairs;
  const tails = [];
  const tailIndex = [];
  const prev = new Array(pairs.length).fill(-1);
  for (let i = 0; i < pairs.length; i++) {
    const value = pairs[i][1];
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = lo + hi >> 1;
      if (tails[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = value;
    tailIndex[lo] = i;
    prev[i] = lo > 0 ? tailIndex[lo - 1] : -1;
  }
  const out = [];
  for (let i = tailIndex[tails.length - 1]; i >= 0; i = prev[i]) out.push(pairs[i]);
  return out.reverse();
}
function alignList(list, cand) {
  const out = new Array(list.length).fill(null);
  const byId = /* @__PURE__ */ new Map();
  cand.forEach((row, at) => byId.set(row.id, at));
  const idPairs = [];
  list.forEach((f, i) => {
    const at = byId.get(f.id);
    if (at !== void 0) idPairs.push([i, at]);
  });
  for (const [i, at] of increasing(idPairs)) out[i] = { at, how: "id" };
  const eachGap = (fn) => {
    let i = 0;
    let cLo = 0;
    while (i < list.length) {
      const m = out[i];
      if (m) {
        cLo = m.at + 1;
        i++;
        continue;
      }
      let j = i;
      while (j < list.length && !out[j]) j++;
      const cHi = j < list.length ? out[j].at : cand.length;
      if (cLo < cHi) fn(i, j, cLo, cHi);
      i = j;
    }
  };
  const taken = () => {
    const used = /* @__PURE__ */ new Set();
    for (const m of out) if (m) used.add(m.at);
    return used;
  };
  eachGap((fLo, fHi, cLo, cHi) => {
    const fCount = /* @__PURE__ */ new Map();
    for (let i = fLo; i < fHi; i++) fCount.set(list[i].h, (fCount.get(list[i].h) ?? 0) + 1);
    const cCount = /* @__PURE__ */ new Map();
    const cAt = /* @__PURE__ */ new Map();
    for (let j = cLo; j < cHi; j++) {
      const h = cand[j].h;
      cCount.set(h, (cCount.get(h) ?? 0) + 1);
      cAt.set(h, j);
    }
    const pairs = [];
    for (let i = fLo; i < fHi; i++) {
      const h = list[i].h;
      if (fCount.get(h) === 1 && cCount.get(h) === 1) pairs.push([i, cAt.get(h)]);
    }
    for (const [i, at] of increasing(pairs)) out[i] = { at, how: "text" };
  });
  const inViewAt = (at) => !cand[at].hidden || cand[at].keep;
  eachGap((fLo, fHi, cLo, cHi) => {
    const m = fHi - fLo;
    const n = cHi - cLo;
    if (m * n > MAX_GRID) {
      let j2 = cLo;
      for (let i2 = fLo; i2 < fHi; i2++) {
        let k = j2;
        while (k < cHi && cand[k].h !== list[i2].h) k++;
        if (k >= cHi) continue;
        out[i2] = { at: k, how: "text" };
        j2 = k + 1;
      }
      return;
    }
    const tail = fHi === list.length;
    const width = n + 1;
    const cost = new Int32Array((m + 1) * width);
    const skip = (j2) => inViewAt(cLo + j2) ? 1e3 : 0;
    if (!tail) for (let j2 = n - 1; j2 >= 0; j2--) cost[m * width + j2] = cost[m * width + j2 + 1] + skip(j2);
    for (let i2 = m - 1; i2 >= 0; i2--) {
      cost[i2 * width + n] = (m - i2) * 1e3;
      const h = list[fLo + i2].h;
      for (let j2 = n - 1; j2 >= 0; j2--) {
        let v = Math.min(cost[(i2 + 1) * width + j2] + 1e3, cost[i2 * width + j2 + 1] + skip(j2));
        if (cand[cLo + j2].h === h) v = Math.min(v, cost[(i2 + 1) * width + j2 + 1] + (inViewAt(cLo + j2) ? 0 : 1));
        cost[i2 * width + j2] = v;
      }
    }
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      const here = cost[i * width + j];
      if (cand[cLo + j].h === list[fLo + i].h && here === cost[(i + 1) * width + j + 1] + (inViewAt(cLo + j) ? 0 : 1)) {
        out[fLo + i] = { at: cLo + j, how: "text" };
        i++;
        j++;
      } else if (here === cost[i * width + j + 1] + skip(j)) j++;
      else i++;
    }
  });
  {
    const used = taken();
    eachGap((fLo, fHi, cLo, cHi) => {
      const size = fHi - fLo;
      if (size > MAX_PLACE) return;
      const free = [];
      for (let j = cLo; j < cHi; j++) if (!used.has(j)) free.push(j);
      const inView = free.filter((j) => !cand[j].hidden || cand[j].keep);
      const pick = inView.length === size ? inView : free.length === size ? free : null;
      if (!pick) return;
      for (let i = fLo; i < fHi; i++) out[i] = { at: pick[i - fLo], how: "place" };
    });
  }
  return out;
}
function partOf(list, cand, keepChanged) {
  const match = alignList(list, cand);
  const inView = (row) => !row.hidden || row.keep;
  const keep = /* @__PURE__ */ new Set();
  const unkeep = /* @__PURE__ */ new Set();
  const matchedIds = /* @__PURE__ */ new Set();
  const ids = /* @__PURE__ */ new Map();
  const used = /* @__PURE__ */ new Set();
  const stamped = [];
  const rows = [];
  let found = 0;
  let byText = 0;
  let changed = 0;
  let changedAt = null;
  let hidden = 0;
  let hiddenAt = null;
  let strong = 0;
  let weak = 0;
  let lastFound = -1;
  let lastAt = -1;
  match.forEach((m, i) => {
    const f = list[i];
    if (!m) {
      stamped.push(f);
      rows.push(null);
      return;
    }
    const row = cand[m.at];
    used.add(m.at);
    matchedIds.add(row.id);
    rows.push(row);
    found++;
    lastFound = i;
    lastAt = m.at;
    if (m.how === "place") weak++;
    else strong++;
    if (row.id !== f.id) {
      byText++;
      ids.set(f.id, row.id);
    }
    if (row.h !== f.h) {
      changed++;
      changedAt ??= row.number;
    }
    if (!inView(row)) {
      hidden++;
      hiddenAt ??= row.number;
      keep.add(row.id);
    }
    const { c, ...rest } = f;
    const same = row.id === f.id && row.h === f.h;
    stamped.push({ ...rest, id: row.id, h: keepChanged ? f.h : row.h, ...(same && c ? { c } : {}) });
  });
  const missing = list.length - found;
  const missingTail = list.length - 1 - lastFound;
  const firstFound = match.findIndex((m) => Boolean(m));
  const missingHead = firstFound > 0 ? firstFound : 0;
  let missingAt = null;
  if (missing) {
    const first = match.findIndex((m) => !m);
    let near = null;
    for (let i = first - 1; i >= 0 && !near; i--) near = rows[i] ?? null;
    if (near) missingAt = near.number + 1;
    else {
      for (let i = first + 1; i < rows.length && !near; i++) near = rows[i] ?? null;
      missingAt = near ? near.number : null;
    }
  }
  let extra = 0;
  let extraAt = null;
  for (let j = 0; j < lastAt; j++) {
    if (used.has(j)) continue;
    const row = cand[j];
    if (!inView(row)) continue;
    if (row.hidden && row.keep) unkeep.add(row.id);
    else {
      extra++;
      extraAt ??= row.number;
    }
  }
  const enough = found > 0 && found * 2 >= Math.min(list.length, cand.length);
  const trusted = enough && (weak === 0 || strong >= weak && weak <= Math.max(MAX_PLACE, Math.floor(list.length * 0.05)));
  const fixable = trusted && missing === 0 && extra === 0;
  const aligned = fixable && byText === 0 && changed === 0 && hidden === 0 && unkeep.size === 0;
  const part = {
    total: list.length,
    found,
    byText,
    byPlace: weak,
    changed,
    changedAt,
    hidden,
    hiddenAt,
    missing,
    missingTail: missing ? missingTail : 0,
    missingHead: found ? missingHead : 0,
    missingAt,
    extra,
    extraAt,
    unkeep: unkeep.size,
    through: lastAt >= 0 ? cand[lastAt].number : null,
    trusted,
    aligned,
    fixable
  };
  return { part, keep, unkeep, matchedIds, ids, stamped, rows };
}
function planAlignment(rows, input, options = {}) {
  const cand = rows.filter((row) => row.readable && !row.noMemory);
  const chat = {
    messages: rows.length,
    last: rows.length ? rows[rows.length - 1].number : 0,
    readable: cand.filter((row) => !row.hidden || row.keep).length,
    hidden: cand.filter((row) => row.hidden).length,
    kept: cand.filter((row) => row.hidden && row.keep).length,
    gaps: rows.reduce((count, row) => count + (row.gap ? 1 : 0), 0)
  };
  const covered = Array.isArray(input.covered) && input.covered.length ? input.covered : null;
  const processed = Array.isArray(input.processed) && input.processed.length ? input.processed : null;
  const keepChanged = options.keepChanged === true;
  const s = covered ? partOf(covered, cand, keepChanged) : null;
  const l = processed ? partOf(processed, cand, keepChanged) : null;
  const keep = /* @__PURE__ */ new Set([...s?.keep ?? [], ...options.ledgerKeeps ? l?.keep ?? [] : []]);
  const matched = /* @__PURE__ */ new Set([...s?.matchedIds ?? [], ...l?.matchedIds ?? []]);
  const unkeep = new Set([...s?.unkeep ?? [], ...l?.unkeep ?? []].filter((id) => !matched.has(id)));
  const ids = new Map([...s?.ids ?? [], ...l?.ids ?? []]);
  const numbers = { off: 0, scene: null, was: null, now: null };
  if (s && Array.isArray(input.scenes) && input.scenes.reduce((n, x) => n + x.count, 0) === covered.length) {
    let at = 0;
    for (const scene of input.scenes) {
      const first = scene.count > 0 ? s.rows[at] : null;
      const last = scene.count > 0 ? s.rows[at + scene.count - 1] : null;
      at += scene.count;
      if (!first || !last) continue;
      if (first.number !== scene.start || last.number !== scene.end) {
        if (!numbers.off) {
          numbers.scene = scene.id;
          numbers.was = first.number !== scene.start ? scene.start : scene.end;
          numbers.now = first.number !== scene.start ? first.number : last.number;
        }
        numbers.off++;
      }
    }
  }
  let mixed = 0;
  if (covered && Array.isArray(input.sceneIds) && input.sceneIds.length === covered.length) {
    for (let i = 0; i < covered.length; i++) if (input.sceneIds[i] !== covered[i].id) mixed++;
  }
  const parts = [s?.part, l?.part].filter((p) => Boolean(p));
  const state = !parts.length ? "none" : mixed ? "broken" : parts.every((p) => p.aligned) ? "same" : parts.every((p) => p.fixable) ? "fixable" : "broken";
  const safe = parts.length > 0 && !mixed && parts.every((p) => p.trusted);
  const quiet = state === "fixable" && parts.every((p) => p.changed === 0 && p.byPlace === 0);
  return {
    report: { chat, scenes: s?.part ?? null, ledger: l?.part ?? null, numbers, mixed, state, ids: ids.size, safe, quiet },
    keepIds: [...keep],
    unkeepIds: [...unkeep],
    ids: [...ids],
    rowNumbers: ids.size ? new Map(rows.map((row) => [row.id, row.number])) : null,
    covered: s ? s.stamped : null,
    processed: l ? l.stamped : null,
    keepChanged
  };
}
function viewAfter(rows, plan) {
  const keep = new Set(plan?.keepIds ?? []);
  const unkeep = new Set(plan?.unkeepIds ?? []);
  return rows.filter((row) => row.readable && !row.noMemory && (!row.hidden || keep.has(row.id) || row.keep && !unkeep.has(row.id))).map((row) => row.gap ? { id: row.id, h: row.h, gap: true } : { id: row.id, h: row.h });
}
function alignInputOf(scenes, ledger) {
  return {
    covered: Array.isArray(scenes?.covered) ? scenes.covered : null,
    processed: Array.isArray(ledger?.processed) ? ledger.processed : null,
    scenes: Array.isArray(scenes?.scenes) ? scenes.scenes.map((x) => ({ id: String(x?.id ?? ""), start: Number(x?.start), end: Number(x?.end), count: Array.isArray(x?.messages) ? x.messages.length : 0 })) : null,
    sceneIds: Array.isArray(scenes?.scenes) ? scenes.scenes.flatMap((x) => Array.isArray(x?.messages) ? x.messages.map((m) => String(m?.id ?? "")) : []) : null
  };
}
const ID_KEYS = /* @__PURE__ */ new Set(["id", "messageId", "sourceId"]);
function remapIds(value, ids) {
  if (!ids.size) return 0;
  let changed = 0;
  const stack = [value];
  while (stack.length) {
    const v = stack.pop();
    if (!v || typeof v !== "object") continue;
    if (Array.isArray(v)) {
      for (const x of v) if (x && typeof x === "object") stack.push(x);
      continue;
    }
    const o = v;
    for (const key of Object.keys(o)) {
      const x = o[key];
      if (typeof x === "string") {
        if (ID_KEYS.has(key)) {
          const next = ids.get(x);
          if (next !== void 0 && next !== x) {
            o[key] = next;
            changed++;
          }
        }
      } else if (x && typeof x === "object") stack.push(x);
    }
  }
  return changed;
}
/** The room settings kept by message id (OOC marks, dates set by hand), copied so they can be rewritten; null when there are none. */
function messageMarks(settings) {
  const out = {};
  if (settings?.ooc && typeof settings.ooc === "object" && !Array.isArray(settings.ooc)) out.ooc = { ...settings.ooc };
  if (Array.isArray(settings?.dateFixes)) out.dateFixes = settings.dateFixes.map((f) => (f && typeof f === "object" ? { ...f } : f));
  return Object.keys(out).length ? out : null;
}
function applyAlignment(files, plan) {
  const ids = new Map(plan.ids);
  let remapped = 0;
  const { scenes, ledger } = files;
  if (scenes) {
    remapped += remapIds(scenes, ids);
    if (plan.covered && Array.isArray(scenes.covered) && plan.covered.length === scenes.covered.length) {
      scenes.covered = plan.covered.map((f) => ({ ...f }));
      const list = Array.isArray(scenes.scenes) ? scenes.scenes : [];
      const total = list.reduce((n, x) => n + (Array.isArray(x?.messages) ? x.messages.length : 0), 0);
      if (total === scenes.covered.length) {
        let at = 0;
        for (const scene of list) {
          const count = Array.isArray(scene?.messages) ? scene.messages.length : 0;
          if (count) scene.messages = scenes.covered.slice(at, at + count).map((f) => ({ ...f }));
          at += count;
        }
      }
    }
    const part = plan.report.scenes;
    if (!plan.report.mixed && (!part || part.fixable && !(plan.keepChanged && part.changed))) delete scenes.liteHold;
  }
  if (ledger) {
    remapped += remapIds(ledger, ids);
    if (plan.processed && Array.isArray(ledger.processed) && plan.processed.length === ledger.processed.length) {
      ledger.processed = plan.processed.map((f) => ({ ...f }));
    }
    const part = plan.report.ledger;
    if (!part || part.fixable && !(plan.keepChanged && part.changed)) delete ledger.needsRebuild;
  }
  if (files.selected) remapped += remapIds(files.selected, ids);
  const ooc = files.settings?.ooc;
  if (ids.size && ooc && typeof ooc === "object" && !Array.isArray(ooc)) {
    const next = {};
    for (const [key, value] of Object.entries(ooc)) {
      const to = ids.get(key);
      if (to !== void 0 && to !== key) remapped++;
      next[to ?? key] = value;
    }
    files.settings.ooc = next;
  }
  if (ids.size && Array.isArray(files.settings?.dateFixes)) {
    for (const fix of files.settings.dateFixes) {
      const to = ids.get(fix?.id);
      if (to !== void 0 && to !== fix.id) { fix.id = to; remapped++; }
      if (plan.rowNumbers?.has(fix?.id)) fix.number = plan.rowNumbers.get(fix.id);
    }
  }
  return { ids: remapped, scenes: Boolean(scenes), ledger: Boolean(ledger) };
}
const GAP_TEXT = "\u2026";
function gapsOf(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const v = item;
    const ids = Array.isArray(v.ids) ? v.ids.filter((id) => typeof id === "string" && id !== "") : [];
    if (!ids.length) continue;
    out.push({ messageId: typeof v.messageId === "string" && v.messageId ? v.messageId : null, seq: Number.isFinite(Number(v.seq)) ? Number(v.seq) : 0, ids });
  }
  return out;
}
function spliceGaps(rows, gaps, referenced, idOf, seqOf, make) {
  if (!gaps.length) return rows;
  const at = /* @__PURE__ */ new Map();
  rows.forEach((row, index) => at.set(idOf(row), index));
  const buckets = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  for (const gap of gaps) {
    const ids = gap.ids.filter((id) => !at.has(id) && !seen.has(id) && (!referenced || referenced.has(id)));
    if (!ids.length) continue;
    for (const id of ids) seen.add(id);
    let index = -1;
    if (gap.messageId !== null) {
      const found = at.get(gap.messageId);
      if (found !== void 0) index = found;
      else for (let i = 0; i < rows.length && seqOf(rows[i]) <= gap.seq; i++) index = i;
    }
    const list = buckets.get(index);
    if (list) list.push(...ids);
    else buckets.set(index, ids);
  }
  if (!buckets.size) return rows;
  const out = [];
  for (const id of buckets.get(-1) ?? []) out.push(make(id, rows[0] ?? null));
  rows.forEach((row, index) => {
    out.push(row);
    for (const id of buckets.get(index) ?? []) out.push(make(id, row));
  });
  return out;
}
const GAP_HASH = fingerprintOf(GAP_TEXT);
function withGapRows(rows, gaps, referenced = null) {
  const next = spliceGaps(
    rows,
    gaps,
    referenced,
    (row) => row.id,
    (row) => row.seq ?? row.number,
    (id, near) => ({ id, number: 0, readable: true, hidden: false, noMemory: false, keep: false, h: GAP_HASH, seq: near?.seq ?? near?.number ?? 0, gap: true })
  );
  if (next === rows) return rows;
  return next.map((row, index) => row.number === index + 1 ? row : { ...row, number: index + 1 });
}
function planFill(rows, input) {
  const real = rows.some((row) => row.gap) ? rows.filter((row) => !row.gap) : rows;
  const cand = real.filter((row) => row.readable && !row.noMemory);
  const covered = Array.isArray(input.covered) && input.covered.length ? input.covered : null;
  if (!covered) return null;
  const result = partOf(covered, cand, false);
  if (!result.part.trusted || result.part.extra > 0 || result.part.missing === 0) return null;
  if (Array.isArray(input.sceneIds) && input.sceneIds.length === covered.length && input.sceneIds.some((id, index) => id !== covered[index].id)) return null;
  const gaps = [];
  let anchor = null;
  let current = null;
  covered.forEach((f, index) => {
    const row = result.rows[index] ?? null;
    if (row) {
      anchor = row;
      current = null;
      return;
    }
    if (!current) {
      const at = anchor;
      current = { messageId: at ? at.id : null, seq: at ? at.seq ?? at.number : 0, ids: [] };
      gaps.push(current);
    }
    current.ids.push(f.id);
  });
  const count = result.part.missing;
  const head = result.part.missingHead;
  const tail = result.part.missingTail;
  const check = planAlignment(withGapRows(real, gaps), input);
  if (!check.report.safe || !check.report.scenes?.fixable) return null;
  return { gaps, count, head, middle: count - head - tail, tail };
}
0 && (module.exports = {
  GAP_TEXT,
  alignInputOf,
  applyAlignment,
  fingerprintOf,
  gapsOf,
  messageMarks,
  planAlignment,
  planFill,
  remapIds,
  spliceGaps,
  viewAfter,
  withGapRows
});
