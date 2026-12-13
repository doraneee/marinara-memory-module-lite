// The meaning-search index file: a compact, chunked format (the same {"v":2,...} file), its download and upload,
// and shorter vectors (1024 dims) that the original module reads as well.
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
  BACKUP_VECTOR_BYTES: () => BACKUP_VECTOR_BYTES,
  VECTOR_DIMS: () => VECTOR_DIMS,
  loadVectorFile: () => loadVectorFile,
  packVector: () => packVector,
  readVectors: () => readVectors,
  saveVectorFile: () => saveVectorFile,
  scanVectorFile: () => scanVectorFile,
  vectorBytes: () => vectorBytes,
  vectorFileInfo: () => vectorFileInfo,
  vectorFromBase64: () => vectorFromBase64,
  vectorToBase64: () => vectorToBase64,
  vectorsForBackup: () => vectorsForBackup
});
module.exports = __toCommonJS(stdin_exports);
var import_node_fs = require("node:fs");
var import_node_path = require("node:path");
var import_node_string_decoder = require("node:string_decoder");
const VECTOR_DIMS = 1024;
const BACKUP_VECTOR_BYTES = 8 * 1024 * 1024;
function packVector(vector) {
  const n = Math.min(vector.length, VECTOR_DIMS);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = vector[i];
  return out;
}
function vectorFromBase64(text) {
  const buf = Buffer.from(text, "base64");
  const n = Math.min(Math.floor(buf.byteLength / 4), VECTOR_DIMS);
  const bytes = new Uint8Array(n * 4);
  bytes.set(buf.subarray(0, n * 4));
  return new Float32Array(bytes.buffer);
}
function vectorToBase64(vector) {
  return Buffer.from(vector.buffer, vector.byteOffset, vector.byteLength).toString("base64");
}
function vectorBytes(index) {
  let bytes = 0;
  const items = index?.items;
  if (!items) return 0;
  for (const key in items) {
    const v = items[key]?.v;
    if (v instanceof Float32Array) bytes += v.byteLength;
    else if (typeof v === "string") bytes += Math.floor(v.length * 0.75);
  }
  return bytes;
}
const UNSAFE_KEYS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
const HEAD_LIMIT = 64 * 1024;
const ITEM_LIMIT = 4 * 1024 * 1024;
function walkVectorFile(file, onItem, chunkBytes = 1 << 20) {
  const fd = (0, import_node_fs.openSync)(file, "r");
  try {
    const chunk = Buffer.allocUnsafe(Math.max(16, chunkBytes));
    const decoder = new import_node_string_decoder.StringDecoder("utf8");
    let text = "";
    let pos = 0;
    let ended = false;
    const more = () => {
      if (ended) return false;
      const n = (0, import_node_fs.readSync)(fd, chunk, 0, chunk.length, null);
      const tail = n ? decoder.write(chunk.subarray(0, n)) : decoder.end();
      if (!n) ended = true;
      text = text.slice(pos) + tail;
      pos = 0;
      return n > 0 || tail.length > 0;
    };
    const skipSpace = () => {
      for (; ; ) {
        while (pos < text.length && (text.charCodeAt(pos) <= 32 || text[pos] === ",")) pos++;
        if (pos < text.length || !more()) return;
      }
    };
    const stringEnd = (from) => {
      for (let i = from + 1; i < text.length; i++) {
        const c = text.charCodeAt(i);
        if (c === 92) i++;
        else if (c === 34) return i + 1;
      }
      return -1;
    };
    const objectEnd = (from) => {
      const quick = text.indexOf("}", from);
      if (quick === -1) return -1;
      const raw = text.slice(from, quick + 1);
      if (raw.indexOf("{", 1) === -1 && !raw.includes("\\")) {
        let quotes = 0;
        for (let i = raw.indexOf('"'); i !== -1; i = raw.indexOf('"', i + 1)) quotes++;
        if (quotes % 2 === 0) return quick + 1;
      }
      let depth = 0;
      for (let i = from; i < text.length; i++) {
        const c = text.charCodeAt(i);
        if (c === 34) {
          const end = stringEnd(i);
          if (end === -1) return -1;
          i = end - 1;
        } else if (c === 123) depth++;
        else if (c === 125 && --depth === 0) return i + 1;
      }
      return -1;
    };
    let at = -1;
    while ((at = text.indexOf('"items"')) === -1) {
      if (text.length > HEAD_LIMIT || !more()) throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC5D0 items \uAC00 \uC5C6\uC5B4\uC694.");
    }
    const headText = text.slice(0, at);
    pos = at + '"items"'.length;
    skipSpace();
    if (text[pos] !== ":") throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC758 \uBAA8\uC591\uC774 \uB2EC\uB77C\uC694 (items \uB4A4).");
    pos++;
    skipSpace();
    if (text[pos] !== "{") throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC758 \uBAA8\uC591\uC774 \uB2EC\uB77C\uC694 (items \uAC00 \uBB36\uC74C\uC774 \uC544\uB2D8).");
    pos++;
    let head;
    try {
      head = JSON.parse(`${headText}"items":0}`);
    } catch {
      throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC758 \uBA38\uB9AC\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.");
    }
    for (; ; ) {
      skipSpace();
      if (pos >= text.length) throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC774 \uC911\uAC04\uC5D0 \uB04A\uACBC\uC5B4\uC694.");
      if (text[pos] === "}") {
        pos++;
        break;
      }
      if (text[pos] !== '"') throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC758 \uBAA8\uC591\uC774 \uB2EC\uB77C\uC694 (\uC870\uAC01 \uC774\uB984).");
      let keyEnd;
      while ((keyEnd = stringEnd(pos)) === -1) {
        if (text.length - pos > ITEM_LIMIT || !more()) throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC774 \uC911\uAC04\uC5D0 \uB04A\uACBC\uC5B4\uC694 (\uC870\uAC01 \uC774\uB984).");
      }
      const key = JSON.parse(text.slice(pos, keyEnd));
      pos = keyEnd;
      skipSpace();
      if (text[pos] !== ":") throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC758 \uBAA8\uC591\uC774 \uB2EC\uB77C\uC694 (\uC870\uAC01 \uC774\uB984 \uB4A4).");
      pos++;
      skipSpace();
      if (text[pos] !== "{") throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC758 \uBAA8\uC591\uC774 \uB2EC\uB77C\uC694 (\uC870\uAC01\uC774 \uBB36\uC74C\uC774 \uC544\uB2D8).");
      let end;
      while ((end = objectEnd(pos)) === -1) {
        if (text.length - pos > ITEM_LIMIT || !more()) throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC774 \uC911\uAC04\uC5D0 \uB04A\uACBC\uC5B4\uC694 (\uC870\uAC01).");
      }
      onItem(key, text.slice(pos, end));
      pos = end;
    }
    while (!ended && text.length - pos <= HEAD_LIMIT) more();
    const rest = text.slice(pos).trim();
    if (rest && rest !== "}") {
      try {
        Object.assign(head, JSON.parse(`{"items":0${rest}`));
      } catch {
        throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC758 \uB05D\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.");
      }
    }
    return { v: head.v, model: head.model };
  } finally {
    (0, import_node_fs.closeSync)(fd);
  }
}
function loadVectorFile(file, chunkBytes) {
  let bytes = 0;
  try {
    bytes = (0, import_node_fs.statSync)(file).size;
  } catch {
    return null;
  }
  const items = /* @__PURE__ */ Object.create(null);
  let pieces = 0;
  let shrunk = false;
  const full = Math.ceil(VECTOR_DIMS * 4 / 3) * 4;
  const head = walkVectorFile(
    file,
    (key, raw) => {
      let item;
      try {
        item = JSON.parse(raw);
      } catch {
        return;
      }
      if (UNSAFE_KEYS.has(key) || typeof item.h !== "string" || typeof item.v !== "string" || !item.v) return;
      if (item.v.length > full) shrunk = true;
      const v = vectorFromBase64(item.v);
      if (!v.length) return;
      if (!(key in items)) pieces++;
      items[key] = { h: item.h, v };
    },
    chunkBytes
  );
  if (typeof head.model !== "string" || typeof head.v !== "number") throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC5D0 \uBAA8\uB378\uC774\uB098 \uD310 \uBC88\uD638\uAC00 \uC5C6\uC5B4\uC694.");
  return { index: { v: head.v, model: head.model, items: Object.assign({}, items) }, pieces, shrunk, bytes };
}
function vectorFileInfo(file, chunkBytes) {
  let bytes = 0;
  try {
    bytes = (0, import_node_fs.statSync)(file).size;
  } catch {
    return null;
  }
  let pieces = 0;
  let dims = 0;
  try {
    const head = walkVectorFile(
      file,
      (_key, raw) => {
        pieces++;
        if (!dims) {
          try {
            const v = JSON.parse(raw).v;
            if (typeof v === "string") dims = Math.floor(Buffer.byteLength(v, "base64") / 4);
          } catch {
          }
        }
      },
      chunkBytes
    );
    if (typeof head.model !== "string" || typeof head.v !== "number") return null;
    return { v: head.v, model: head.model, pieces, dims, bytes };
  } catch {
    return null;
  }
}
function scanVectorFile(file, visit, chunkBytes) {
  let pieces = 0;
  const head = walkVectorFile(
    file,
    (key, raw) => {
      let item;
      try {
        item = JSON.parse(raw);
      } catch {
        return;
      }
      if (UNSAFE_KEYS.has(key) || typeof item.h !== "string" || typeof item.v !== "string" || !item.v) return;
      pieces++;
      const text = item.v;
      visit(key, item.h, () => vectorFromBase64(text));
    },
    chunkBytes
  );
  if (typeof head.model !== "string" || typeof head.v !== "number") throw new Error("\uC0C9\uC778 \uD30C\uC77C\uC5D0 \uBAA8\uB378\uC774\uB098 \uD310 \uBC88\uD638\uAC00 \uC5C6\uC5B4\uC694.");
  return { v: head.v, model: head.model, pieces };
}
function saveVectorFile(file, index) {
  (0, import_node_fs.mkdirSync)((0, import_node_path.dirname)(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  const fd = (0, import_node_fs.openSync)(tmp, "w");
  let bytes = 0;
  try {
    let out = `{"v":${JSON.stringify(index.v)},"model":${JSON.stringify(index.model)},"items":{`;
    let first = true;
    for (const key in index.items) {
      const item = index.items[key];
      if (!item) continue;
      const v = item.v instanceof Float32Array ? vectorToBase64(item.v) : typeof item.v === "string" ? item.v : "";
      if (!v) continue;
      out += `${first ? "" : ","}${JSON.stringify(key)}:{"h":${JSON.stringify(String(item.h))},"v":"${v}"}`;
      first = false;
      if (out.length >= 1 << 20) {
        bytes += (0, import_node_fs.writeSync)(fd, out);
        out = "";
      }
    }
    out += "}}";
    bytes += (0, import_node_fs.writeSync)(fd, out);
  } catch (error) {
    (0, import_node_fs.closeSync)(fd);
    (0, import_node_fs.rmSync)(tmp, { force: true });
    throw error;
  }
  (0, import_node_fs.closeSync)(fd);
  (0, import_node_fs.renameSync)(tmp, file);
  return bytes;
}
function readVectors(file) {
  try {
    return loadVectorFile(file);
  } catch (error) {
    let size = 0;
    try {
      size = (0, import_node_fs.statSync)(file).size;
    } catch {
      return null;
    }
    if (size > BACKUP_VECTOR_BYTES) throw error;
    const raw = JSON.parse((0, import_node_fs.readFileSync)(file, "utf8"));
    if (typeof raw?.v !== "number" || typeof raw.model !== "string" || !raw.items || typeof raw.items !== "object") throw error;
    const items = {};
    let pieces = 0;
    let shrunk = false;
    const full = Math.ceil(VECTOR_DIMS * 4 / 3) * 4;
    for (const [key, item] of Object.entries(raw.items)) {
      if (UNSAFE_KEYS.has(key) || typeof item?.h !== "string" || typeof item.v !== "string" || !item.v) continue;
      if (item.v.length > full) shrunk = true;
      items[key] = { h: item.h, v: vectorFromBase64(item.v) };
      pieces++;
    }
    return { index: { v: raw.v, model: raw.model, items }, pieces, shrunk, bytes: size };
  }
}
function vectorsForBackup(file, maxBytes = BACKUP_VECTOR_BYTES) {
  const info = vectorFileInfo(file);
  if (!info) return null;
  const each = Math.ceil(Math.min(info.dims || VECTOR_DIMS, VECTOR_DIMS) * 4 / 3) * 4 + 64;
  const estimate = info.pieces * each;
  if (estimate > maxBytes) return { tooBig: { pieces: info.pieces, bytes: estimate } };
  const loaded = readVectors(file);
  if (!loaded) return null;
  const items = {};
  for (const key in loaded.index.items) {
    const item = loaded.index.items[key];
    items[key] = { h: item.h, v: vectorToBase64(item.v) };
  }
  return { index: { v: loaded.index.v, model: loaded.index.model, items } };
}
0 && (module.exports = {
  BACKUP_VECTOR_BYTES,
  VECTOR_DIMS,
  loadVectorFile,
  packVector,
  readVectors,
  saveVectorFile,
  scanVectorFile,
  vectorBytes,
  vectorFileInfo,
  vectorFromBase64,
  vectorToBase64,
  vectorsForBackup
});
