import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const file = new URL('./index.html', import.meta.url);
const html = fs.readFileSync(file, 'utf8');
const match = html.match(/<script type="module">([\s\S]*?)<\/script>/);
if (!match) throw new Error('Módulo JavaScript não encontrado no index.html');
for (const token of ['three.module.js', 'HOGWARTS RPG', 'data-zone="castle"', 'data-zone="grounds"', 'data-zone="village"']) {
  if (!html.includes(token)) throw new Error('Elemento obrigatório ausente: ' + token);
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hogwarts-web-'));
const script = path.join(dir, 'game.mjs');
fs.writeFileSync(script, match[1]);
const result = spawnSync(process.execPath, ['--check', script], { encoding: 'utf8' });
fs.rmSync(dir, { recursive: true, force: true });
if (result.status !== 0) {
  process.stderr.write(result.stderr || result.stdout);
  process.exit(result.status || 1);
}
console.log('HTML e módulo JavaScript: sintaxe válida; três zonas e Three.js presentes.');
