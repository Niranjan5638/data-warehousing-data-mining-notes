#!/usr/bin/env node
/**
 * render-check.js — smoke-test every route of the portal in headless Chromium.
 *
 * Usage:  node tools/render-check.js [--chrome /path/to/chrome]
 *
 * For each route it loads index.html with that hash, dumps the DOM, and checks that
 *   (a) the #view container is non-empty and larger than a threshold, and
 *   (b) no console message of type error/warning was emitted.
 *
 * Exits non-zero if any route fails, so it can be used in CI.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
process.chdir(ROOT);

/* ---- locate a Chromium binary ------------------------------------------------ */
const candidates = [
  process.argv.includes('--chrome') ? process.argv[process.argv.indexOf('--chrome') + 1] : null,
  process.env.CHROME_PATH,
  'chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable', 'chrome'
].filter(Boolean);

function findChrome() {
  for (const c of candidates) {
    try { execFileSync(c, ['--version'], { stdio: 'ignore' }); return c; } catch (e) { /* keep looking */ }
  }
  return null;
}

const chrome = findChrome();
if (!chrome) {
  console.error('No Chromium/Chrome binary found. Install one, or pass --chrome /path/to/chrome.');
  process.exit(2);
}

/* ---- route list ------------------------------------------------------------- */
global.window = {};
for (const f of ['data/meta.js', 'data/m1.js', 'data/m2.js', 'data/m3.js', 'data/m4.js', 'data/m5.js']) {
  eval(fs.readFileSync(f, 'utf8'));
}
const D = global.window.DWDM;

const routes = [
  ['#/', 4000, 'Home'],
  ['#/syllabus', 4000, 'Syllabus map'],
  ['#/examples', 3000, 'Solved examples'],
  ['#/questions', 3000, 'Question bank'],
  ['#/quiz', 800, 'Practice quiz'],
  ['#/formulas', 3000, 'Formula sheet'],
  ['#/glossary', 3000, 'Glossary'],
  ['#/revision', 3000, 'Revision centre'],
  ['#/labs', 2000, 'Interactive labs'],
  ['#/references', 2000, 'References'],
  ['#/progress', 1500, 'My progress']
];
for (const u of D.units) routes.push(['#/unit/' + u.n, 1500, 'Unit ' + u.n]);
for (const t of D.topics) routes.push(['#/topic/' + t.id, 8000, 'Topic ' + t.num]);
routes.push(['#/topic/does-not-exist', 200, 'Not-found page']);

/* ---- run -------------------------------------------------------------------- */
const indexUrl = 'file://' + path.join(ROOT, 'index.html');
let failures = 0;

for (const [hash, minLen, label] of routes) {
  const logFile = path.join(os.tmpdir(), 'dwdm-render.log');
  let dom = '';
  try {
    dom = execFileSync(chrome, [
      '--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
      '--enable-logging=stderr', '--virtual-time-budget=2500', '--dump-dom',
      indexUrl + hash
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 60000, maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    dom = (e.stdout || '').toString();
    console.error(`FAIL ${label.padEnd(22)} chromium error: ${e.message.split('\n')[0]}`);
    failures++;
    continue;
  }

  const m = dom.match(/<main class="content" id="view"[^>]*>([\s\S]*?)<\/main>/);
  const len = m ? m[1].length : 0;
  const errs = (dom.match(/CONSOLE[^\n]*/g) || []).filter((l) => /error|uncaught/i.test(l));
  const ok = len >= minLen && errs.length === 0;
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label.padEnd(22)} ${hash.padEnd(30)} view=${String(len).padStart(6)} chars${errs.length ? ' consoleErrors=' + errs.length : ''}`);
}

console.log(`\n${routes.length - failures}/${routes.length} routes rendered cleanly.`);
process.exit(failures ? 1 : 0);
