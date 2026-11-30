import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const version = pkg.version;
const htmlPath = path.join(root, 'public', 'index.html');
const html = await readFile(htmlPath, 'utf8');

if (!html.includes(`Prototype v${version}`)) {
  throw new Error(`public/index.html footer does not show v${version}`);
}
if (!html.includes('https://wilmoticus.itch.io/bloodline')) {
  throw new Error('itch.io link missing from the game');
}
const localSrc = [...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((url) => !url.includes('${') && !/^(https?:|data:|#|mailto:)/.test(url));
if (localSrc.length) {
  throw new Error(`itch package must be a single self-contained index.html, found: ${localSrc.join(', ')}`);
}
if (html.includes('X-Frame-Options')) {
  throw new Error('do not ship a frame-blocking header in the itch HTML');
}

const staging = await mkdtemp(path.join(tmpdir(), 'bloodline-itch-'));
await writeFile(path.join(staging, 'index.html'), html);
const dist = path.join(root, 'dist');
await mkdir(dist, { recursive: true });
const zipName = `bloodline-itch-${version}.zip`;
const zipPath = path.join(dist, zipName);
await rm(zipPath, { force: true });
await execFileAsync('zip', ['-X', '-j', zipPath, path.join(staging, 'index.html')]);
await rm(staging, { recursive: true, force: true });

const { stdout } = await execFileAsync('unzip', ['-Z1', zipPath]);
const entries = stdout.split('\n').map((line) => line.trim()).filter(Boolean);
if (entries.length !== 1 || entries[0] !== 'index.html') {
  throw new Error(`expected index.html at the zip root, found: ${entries.join(', ')}`);
}

console.log(`itch.io package v${version}: ${zipPath}`);
console.log('Upload that zip on the itch project page (Edit game → Uploads). Kind: HTML. This file will be played in the browser.');
