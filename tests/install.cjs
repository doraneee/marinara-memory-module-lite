'use strict';
// install.sh without a real Docker: a stand-in `docker` on the PATH answers for one Marinara container and writes down
// what it was asked to do. (compose reads one override file only: compose.override.yml, compose.override.yaml,
// docker-compose.override.yml, docker-compose.override.yaml, the first that is there.)
//   node --test tests/install.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const DOCKER = `#!/usr/bin/env node
const fs = require('node:fs');
const args = process.argv.slice(2);
const box = JSON.parse(process.env.FAKE_CONTAINER);
const label = /index \\.Config\\.Labels "([^"]+)"/;
if (args[0] === 'ps') { if (args.includes('--format')) console.log(['marinara-1', 'marinara', 'marinara', 'proj'].join('\\t')); }
else if (args[0] === 'inspect') {
  const format = args[args.indexOf('-f') + 1] || '';
  if (label.test(format)) console.log(box.labels[label.exec(format)[1]] || '');
  else if (format.includes('.Config.Env')) console.log(box.env.join('\\n'));
  else if (format.includes('.Path')) console.log('node packages/server/dist/index.js');
} else fs.appendFileSync(process.env.FAKE_LOG, args.join(' ') + '\\n');
`;

const made = [];
test.after(() => { for (const dir of made) fs.rmSync(dir, { recursive: true, force: true }); });
function setUp(files = {}, { env = [], compose = true, configs = ['docker-compose.yml'] } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mm-install-'));
  made.push(dir);
  const bin = path.join(dir, 'bin');
  const project = path.join(dir, 'marinara');
  fs.mkdirSync(bin);
  fs.mkdirSync(project);
  fs.writeFileSync(path.join(bin, 'docker'), DOCKER, { mode: 0o755 });
  // The short command mm goes to /usr/local/bin with `install`: not from a test
  fs.writeFileSync(path.join(bin, 'install'), '#!/bin/sh\nexit 1\n', { mode: 0o755 });
  for (const [name, text] of Object.entries({ 'docker-compose.yml': 'services: {}\n', ...files })) fs.writeFileSync(path.join(project, name), text);
  const labels = compose ? { 'com.docker.compose.project.working_dir': project, 'com.docker.compose.service': 'marinara', 'com.docker.compose.project.config_files': configs.map((f) => path.join(project, f)).join(',') } : {};
  const log = path.join(dir, 'log');
  const run = (...args) => {
    const child = spawnSync('sh', [path.join(ROOT, 'install.sh'), ...args], { encoding: 'utf8', cwd: project, env: { ...process.env, PATH: `${bin}:${process.env.PATH}`, HOME: dir, FAKE_CONTAINER: JSON.stringify({ labels, env }), FAKE_LOG: log, MARINARA_CONTAINER: '', MARINARA_DIR: '' } });
    return { code: child.status, out: child.stdout + child.stderr };
  };
  return { dir, project, run, has: (name) => fs.existsSync(path.join(project, name)), read: (name) => fs.readFileSync(path.join(project, name), 'utf8'), asked: () => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n') : []) };
}
const LINE = 'NODE_OPTIONS: "--require=/app/memory-module/marinara-memory-runtime.cjs"';

test('no override file yet: one is made and used', () => {
  const s = setUp();
  const { code, out } = s.run();
  assert.equal(code, 0, out);
  assert.ok(s.read('docker-compose.override.yml').includes(LINE));
  assert.ok(s.has('memory-module/lib/service.cjs'));
  assert.deepEqual(s.asked().filter((l) => l.startsWith('compose')), [`compose -f ${s.project}/docker-compose.yml -f ${s.project}/docker-compose.override.yml up -d`]);
});

for (const name of ['compose.override.yml', 'compose.override.yaml', 'docker-compose.override.yml', 'docker-compose.override.yaml'])
  test(`${name} already there: left as it is, no second one is made`, () => {
    const s = setUp({ [name]: 'services:\n  marinara:\n    ports: ["7860:7860"]\n' }, { configs: ['docker-compose.yml', name] });
    const { code, out } = s.run();
    assert.equal(code, 0, out);
    assert.ok(out.includes(path.join(s.project, name)), out);
    assert.ok(out.includes('--require=/app/memory-module/marinara-memory-runtime.cjs'));
    assert.ok(!s.read(name).includes('memory-module'));
    assert.equal(fs.readdirSync(s.project).filter((f) => f.includes('override')).length, 1);
    assert.deepEqual(s.asked().filter((l) => l.startsWith('compose')), []);
  });

test('the module is in the override file but the container runs without it: started again with it', () => {
  const s = setUp({ 'docker-compose.override.yml': `services:\n  marinara:\n    environment:\n      ${LINE}\n` });
  const { code, out } = s.run();
  assert.equal(code, 0, out);
  assert.deepEqual(s.asked().filter((l) => l.startsWith('compose')), [`compose -f ${s.project}/docker-compose.yml -f ${s.project}/docker-compose.override.yml up -d`]);
});

test('connected by a second override file, which compose does not read by itself: said', () => {
  const module = `services:\n  marinara:\n    environment:\n      ${LINE}\n`;
  const env = ['NODE_OPTIONS=--require=/app/memory-module/marinara-memory-runtime.cjs'];
  const two = setUp({ 'compose.override.yml': 'services: {}\n', 'docker-compose.override.yml': module }, { env });
  const { code, out } = two.run();
  assert.equal(code, 0, out);
  assert.match(out, /docker compose는 compose\.override\.yml 만 읽습니다/);
  assert.doesNotMatch(setUp({ 'docker-compose.override.yml': module }, { env }).run().out, /만 읽습니다/);
});

test('already connected: the files are replaced and the container restarted; rollback puts the old files back', () => {
  const s = setUp({}, { env: ['NODE_OPTIONS=--require=/app/memory-module/marinara-memory-runtime.cjs'] });
  assert.equal(s.run().code, 0);
  assert.equal(s.has('docker-compose.override.yml'), false);
  assert.deepEqual(s.asked(), ['restart marinara-1']);
  const file = path.join(s.project, 'memory-module', 'marinara-memory-runtime.cjs');
  fs.appendFileSync(file, '// mine\n');
  assert.equal(s.run().code, 0);
  assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /mine/);
  assert.equal(s.run('rollback').code, 0);
  assert.match(fs.readFileSync(file, 'utf8'), /mine/);
});

test('a container not started with compose: nothing is changed, and what to do is said', () => {
  const s = setUp({}, { compose: false });
  const { code, out } = s.run();
  assert.equal(code, 1);
  assert.ok(out.includes('/app/memory-module') && out.includes('NODE_OPTIONS'), out);
  assert.equal(s.has('memory-module'), false);
});
