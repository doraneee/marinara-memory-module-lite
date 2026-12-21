'use strict';
// A stand-in for Marinara around the memory module in tests: chats kept in memory, the module's routes called
// directly, and a fake OpenAI-compatible model (tests/fake-llm.mjs) answering the memory calls.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

/** Starts tests/fake-llm.mjs on a free port; resolves to { url, stop }. */
function startFakeModel() {
  return new Promise((resolve, reject) => {
    const port = 20000 + Math.floor(Math.random() * 20000);
    const child = spawn(process.execPath, [path.join(__dirname, '..', 'fake-llm.mjs'), String(port)], { stdio: ['ignore', 'pipe', 'inherit'] });
    let done = false;
    child.stdout.on('data', (d) => {
      if (!done && /fake llm on/.test(String(d))) {
        done = true;
        resolve({ url: `http://127.0.0.1:${port}/v1`, base: `http://127.0.0.1:${port}`, stop: () => child.kill() });
      }
    });
    child.on('exit', (code) => !done && reject(Error(`fake model exited (${code})`)));
  });
}

/** Loads a memory module (its lib/service.cjs) with a fresh data folder and an in-memory Marinara. */
function loadModule(moduleDir, { dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mm-test-')), chats = {}, characters = {}, llm, summaryTable = null, gameStates = null } = {}) {
  process.env.DATA_DIR = dataDir;
  process.env.MEMORY_MODULE_ANY_PROCESS = '1';
  // What Marinara's runtime hook would announce: the module's own version
  const runtime = fs.readFileSync(path.join(moduleDir, 'marinara-memory-runtime.cjs'), 'utf8');
  globalThis.__marinaraMemory = globalThis.__marinaraMemory || { version: /const VERSION = '([^']+)'/.exec(runtime)?.[1] || 'test', patches: {} };
  const service = require(path.join(moduleDir, 'lib', 'service.cjs'));
  const X = service._test;
  const provider = {
    async chatComplete(messages, opts = {}) {
      const r = await fetch(`${llm}/chat/completions`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: opts.model || 'fake', messages, max_tokens: opts.maxTokens }), signal: opts.signal });
      const text = await r.text();
      if (!r.ok) { const e = new Error(`fake model ${r.status}: ${text.slice(0, 200)}`); e.status = r.status; throw e; }
      const j = JSON.parse(text);
      return { content: j.choices?.[0]?.message?.content ?? '', finishReason: j.choices?.[0]?.finish_reason || 'stop', usage: null };
    },
    async embed(texts, model, signal) {
      const r = await fetch(`${llm}/embeddings`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model, input: texts }), signal });
      const j = await r.json();
      if (!r.ok) throw Error(`embed ${r.status}`);
      return j.data.map((d) => d.embedding);
    },
  };
  const conn = { id: 'conn1', name: 'fake memory model', provider: 'openai', model: 'fake-memory', baseUrl: llm, apiKey: 'k', embeddingModel: 'fake-embed' };
  X.setEngine({
    chats: {
      async getById(id) { const c = chats[id]; return c ? { id, name: c.name, mode: c.mode || 'roleplay', characterIds: JSON.stringify(c.characterIds || []), personaId: null, groupId: null, connectedChatId: c.connectedChatId || null, metadata: JSON.stringify(c.metadata || {}), createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z' } : null; },
      async list() { return Object.keys(chats).map((id) => ({ id, name: chats[id].name, mode: chats[id].mode || 'roleplay', connectedChatId: chats[id].connectedChatId || null, metadata: JSON.stringify(chats[id].metadata || {}), updatedAt: '2026-01-01T00:00:00Z' })); },
      async listByGroup() { return []; },
      async listMessages(id) { return (chats[id]?.messages || []).map((m) => ({ id: m.id, chatId: id, role: m.role, createdAt: m.createdAt || '2026-01-01T00:00:00Z', characterId: m.characterId || null, content: m.content, extra: JSON.stringify({ ...(m.role === 'user' ? { personaSnapshot: { name: chats[id].persona } } : {}), ...(m.extra || {}) }), activeSwipeIndex: 0 })); },
      // Marinara 2.5.4 keeps the chat summaries apart from the room's metadata
      ...(summaryTable ? { async getSummaryEntries(id) { return summaryTable[id] || []; } } : {}),
      async updateMessageContent() {},
    },
    characters: { async getById(id) { const c = characters[id]; return c ? { id, data: JSON.stringify({ name: c }) } : null; } },
    connections: { async list() { return [conn]; }, async getWithKey(id) { return id === conn.id ? conn : null; } },
    createLLMProvider: () => provider,
    resolveBaseUrl: (c) => c.baseUrl,
    gameStates,
  });
  const routes = [];
  const compile = (p) => { const keys = []; const src = p.split('/').map((s) => (s.startsWith(':') ? (keys.push(s.slice(1)), '([^/]+)') : s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('/'); return { re: new RegExp(`^${src}/?$`), keys }; };
  const add = (method) => (p, a, b) => routes.push({ method, ...compile(p), h: typeof a === 'function' ? a : b });
  const app = { get: add('GET'), post: add('POST'), put: add('PUT'), patch: add('PATCH'), delete: add('DELETE'), register(fn) { fn(app); }, addHook() {}, decorate() {}, addContentTypeParser() {}, inject: async () => ({ statusCode: 200, json: () => ({}) }) };
  service.attach(app);
  /** Calls a route as Marinara would; resolves to { status, body, headers }. */
  async function call(method, url, body = {}) {
    const u = new URL(url, 'http://x');
    const route = routes.find((r) => r.method === method && r.re.test(u.pathname));
    if (!route) throw Error(`no route ${method} ${u.pathname}`);
    const m = route.re.exec(u.pathname);
    const params = Object.fromEntries(route.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
    let status = 200; let sent; let didSend = false; const headers = {};
    const reply = { statusCode: 200, status(c) { status = c; reply.statusCode = c; return reply; }, code(c) { return reply.status(c); }, header(k, v) { headers[k.toLowerCase()] = v; return reply; }, type(v) { headers['content-type'] = v; return reply; }, send(p) { sent = p; didSend = true; return reply; } };
    const out = await route.h({ method, params, query: Object.fromEntries(u.searchParams), body, raw: null, headers: {}, url }, reply);
    return { status, body: didSend ? sent : out, headers };
  }
  /** Waits until the room's jobs are idle. */
  async function settle(id, ms = 20000) {
    const end = Date.now() + ms;
    for (;;) {
      const { body } = await call('GET', `/chats/${id}`);
      const busy = body?.job?.state === 'running' || body?.sceneJob?.state === 'running';
      if (!busy) return body;
      if (Date.now() > end) throw Error('jobs did not finish');
      await new Promise((r) => setTimeout(r, 150));
    }
  }
  return { service, X, call, settle, dataDir, chats };
}

module.exports = { startFakeModel, loadModule };
