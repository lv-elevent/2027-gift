import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

export const MODULES = [
  'config.js',
  'core.js',
  'audio.js',
  'chars.js',
  'ui.js',
  'opening.js',
  'photo.js',
  'map.js',
  'finale.js',
  'input.js',
  'qa.js',
  'boot.js',
];

function readSrc(rel) {
  return fs.readFileSync(path.join(SRC, rel), 'utf8').replace(/\r\n/g, '\n');
}

function stripTrailingNewline(s) {
  return s.endsWith('\n') ? s.slice(0, -1) : s;
}

function buildDist() {
  const template = readSrc('template.html');
  const headScript = stripTrailingNewline(readSrc('head-fallback.js'));
  const style = stripTrailingNewline(readSrc('style.css'));
  const joinedScripts = MODULES.map((m) => stripTrailingNewline(readSrc(m))).join('\n');

  const out = template
    .replace('<!-- BUILD:HEAD_SCRIPT -->', () => `<script>\n${headScript}\n</script>`)
    .replace('<!-- BUILD:STYLE -->', () => `<style>${style}\n</style>`)
    .replace('<!-- BUILD:SCRIPTS -->', () => `<script>\n"use strict";\n${joinedScripts}\n</script>`);

  fs.mkdirSync(DIST, { recursive: true });
  const distPath = path.join(DIST, 'index.html');
  fs.writeFileSync(distPath, out, 'utf8');
  return { distPath, bytes: Buffer.byteLength(out, 'utf8'), lines: out.split('\n').length - 1 };
}

function buildDev() {
  const template = readSrc('template.html');
  const scriptTags = MODULES.map((m) => `<script src="src/${m}"></script>`).join('\n');

  const out = template
    .replace('<!-- BUILD:HEAD_SCRIPT -->', '<script src="src/head-fallback.js"></script>')
    .replace('<!-- BUILD:STYLE -->', '<link rel="stylesheet" href="src/style.css">')
    .replace('<!-- BUILD:SCRIPTS -->', scriptTags);

  const devPath = path.join(ROOT, 'dev.html');
  fs.writeFileSync(devPath, out, 'utf8');
  return { devPath, bytes: Buffer.byteLength(out, 'utf8') };
}

const distInfo = buildDist();
console.log(`Built ${path.relative(ROOT, distInfo.distPath)} (${distInfo.lines} lines, ${distInfo.bytes} bytes)`);

if (process.argv.includes('--dev') || !fs.existsSync(path.join(ROOT, 'dev.html'))) {
  const devInfo = buildDev();
  console.log(`Wrote ${path.relative(ROOT, devInfo.devPath)} (${devInfo.bytes} bytes)`);
}
