'use strict';
// The library screen without Marinara: a stand-in page with the fixture chats, this module on a fresh data folder,
// and the fake model. For looking at the screen while working on it.
//   node tests/preview-server.cjs [port]     then open http://localhost:<port>/?room=room1 and press the ticket button
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { startFakeModel, loadModule } = require('./lib/fake-marinara.cjs');

(async () => {
  const port = Number(process.argv[2] || 8787);
  const root = path.join(__dirname, '..');
  const chats = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'chats.json'), 'utf8'));
  const model = await startFakeModel();
  await fetch(`${model.base}/__fail`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ quoteAll: true }) });
  const M = loadModule(path.join(root, 'memory-module'), { chats, characters: { k1: '휴고' }, llm: model.url });
  await M.call('POST', '/settings', { connection: 'conn1' });
  for (const id of Object.keys(chats)) {
    await M.call('POST', `/chats/${id}/enable`);
    await M.call('POST', `/chats/${id}/start`, { fresh: true });
  }
  const page = fs.readFileSync(path.join(__dirname, 'preview.html'), 'utf8');
  http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    const send = (status, type, body) => { res.writeHead(status, { 'content-type': type }); res.end(body); };
    if (url.pathname === '/') return send(200, 'text/html; charset=utf-8', page);
    if (url.pathname === '/extension.js') return send(200, 'text/javascript; charset=utf-8', fs.readFileSync(path.join(root, 'deliverable', 'extension.js')));
    if (url.pathname === '/__chat') {
      const c = chats[url.searchParams.get('id')] || { messages: [] };
      return send(200, 'application/json; charset=utf-8', JSON.stringify(c.messages.map((m) => ({ ...m, who: m.role === 'user' ? c.persona : '휴고' }))));
    }
    if (!url.pathname.startsWith('/api/memory-module/')) return send(404, 'application/json', '{"error":"not found"}');
    let body = {};
    if (String(req.headers['content-type'] || '').startsWith('application/x-memory-vectors')) body = req;
    else if (req.method !== 'GET') {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      try { body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { body = {}; }
    }
    try {
      const out = await M.call(req.method, url.pathname.slice('/api/memory-module'.length) + url.search, body);
      if (out.body && typeof out.body.pipe === 'function') { res.writeHead(out.status, out.headers); return out.body.pipe(res); }
      res.writeHead(out.status, { 'content-type': 'application/json; charset=utf-8', ...out.headers });
      res.end(JSON.stringify(out.body ?? null));
    } catch (error) {
      // A missing route answers the way Marinara's server (Fastify) does
      const m = /^no route (\S+) (\S+)/.exec(String(error?.message));
      if (m) return send(404, 'application/json', JSON.stringify({ message: `Route ${m[1]}:/api/memory-module${m[2]} not found`, error: 'Not Found', statusCode: 404 }));
      send(500, 'application/json', JSON.stringify({ error: String(error?.message || error) }));
    }
  }).listen(port, () => console.log(`preview: http://localhost:${port}/?room=room1`));
})();
