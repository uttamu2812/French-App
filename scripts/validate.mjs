// Runs checked-in, dependency-free checks in isolated processes.
import {readdirSync, readFileSync, existsSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
function run(command, ...args) {
  console.log('\n> ' + [command, ...args].join(' '));
  const result = spawnSync(command, args, {cwd: root, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(process.env.PYTHON || 'python3', 'scripts/build_artifact.py', '--check');
const modules = readdirSync(join(root, 'modules')).filter(f => f.endsWith('.js'));
for (const file of ['app.js', 'studio.js', 'sw.js', ...modules.map(f => 'modules/' + f),
  'backend/worker.js', 'optional-pronunciation-worker/worker.js']) {
  run(process.execPath, '--check', file);
}

const sw = readFileSync(join(root,'sw.js'), 'utf8');
const cache = sw.match(/const APP_FILES\s*=\s*(\[[\s\S]*?\]);/);
assert.ok(cache, 'Missing PWA cache file list');
for (const path of JSON.parse(cache[1])) {
  assert.ok(existsSync(resolve(root,path)), 'Missing cached file: '+path);
}
const content = JSON.parse(readFileSync(join(root,'data/content.json'), 'utf8'));
const dictionary = JSON.parse(readFileSync(join(root,'data/dictionary.json'), 'utf8'));
assert.ok(content.lessons.length >= 78, 'Existing lesson inventory has unexpectedly shrunk');
assert.ok(Object.keys(dictionary).length >= 9830, 'Dictionary has unexpectedly shrunk');
console.log('Static cache paths and content inventory passed.');

for (const file of readdirSync(join(root,'tests')).filter(f => /^test-.*\.mjs$/.test(f)).sort()) {
  run(process.execPath, 'tests/'+file);
}
run(process.execPath, 'optional-pronunciation-worker/test-worker.mjs');
console.log('\nAll automated checks passed. Live browser, voice and Claude verification remain manual.');
