/*
 * Lantern House captures
 * ----------------------
 * Drives headless Chrome over the DevTools protocol to make the case-study
 * screenshots (images/cafe/cafe-web-*.png, images/cafe/cafe-site.png) and the frames for
 * the site walkthrough video.
 *
 *   node --experimental-websocket scripts/capture-lantern.mjs shots
 *   node --experimental-websocket scripts/capture-lantern.mjs board                (design file frames)
 *   node --experimental-websocket scripts/capture-lantern.mjs og                   (homepage link-preview card)
 *   node --experimental-websocket scripts/capture-lantern.mjs frames <outDir>
 *   node --experimental-websocket scripts/capture-lantern.mjs page <name> <width> <out.png>   (full page)
 */
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Serve public/ so the pages' /design/... paths resolve
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public');
// The pages use root-absolute paths (/lantern/...), so serve the repo over HTTP
// the way Vercel does, with clean URLs
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index';
  let file = path.join(ROOT, p);
  if (!path.extname(file)) file += '.html';
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const SITE = (p) => `http://127.0.0.1:${server.address().port}` + (p.startsWith('/') ? p : `/design/lantern/${p === 'index' ? '' : p}`);
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch() {
  const port = 9300 + Math.floor(Math.random() * 500);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'lantern-chrome-'));
  const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0; const waiting = new Map();
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
  });
  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id; waiting.set(n, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const close = () => { ws.close(); proc.kill(); };
  return { send, close };
}

async function open(cdp, page, width, height, mobile = false) {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: mobile ? 3 : 2, mobile });
  await cdp.send('Page.navigate', { url: SITE(page) });
  await sleep(2500); // fonts and the wall settle
  await instant(cdp);
}
// Programmatic scrolls jump straight there instead of animating
const instant = (cdp) => js(cdp, `document.documentElement.style.scrollBehavior = 'auto'`);
const js = (cdp, expression) => cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }).then((r) => r.result.value);
async function shoot(cdp, out, clip) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 }, captureBeyondViewport: true } : {}) });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
  console.log('wrote', path.relative(ROOT, out));
}
// Clip around an element, padded, in page coordinates. Rows are clipped to their children, not their full width
const rectOf = (cdp, sel, pad = 0) => js(cdp, `(() => {
  const el = document.querySelector(${JSON.stringify(sel)});
  const rs = el.dataset.pages ? [...el.children].map((c) => c.getBoundingClientRect()) : [el.getBoundingClientRect()];
  const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top)), r = Math.max(...rs.map((r) => r.right)), b = Math.max(...rs.map((r) => r.bottom));
  return { x: Math.max(0, l - ${pad}), y: t + scrollY - ${pad}, width: r - l + ${pad * 2}, height: b - t + ${pad * 2} };
})()`);
// Hover the pendant glow onto an element
const hover = (cdp, sel, fx = .4, fy = .4) => js(cdp, `(() => { const el = document.querySelector(${JSON.stringify(sel)}); const r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: r.left + r.width * ${fx}, clientY: r.top + r.height * ${fy} })); el.classList.add('force-lit'); })()`);

async function shots() {
  const cdp = await launch();
  const img = (n) => path.join(ROOT, 'design', 'images', 'cafe', n);
  try {
    // Case-study hero: the home screen, plus a portrait version for phones
    // Just the glowing wall: the case study sets its own title over it
    const wallOnly = `document.head.insertAdjacentHTML('beforeend', '<style>.bar,.wordmark,.facts,.hero-foot{visibility:hidden}</style>')`;
    await open(cdp, 'index', 1600, 900);
    await js(cdp, wallOnly);
    await shoot(cdp, img('cafe-hero.png'));
    await open(cdp, 'index', 400, 640, true);
    await js(cdp, wallOnly);
    await shoot(cdp, img('cafe-hero-mobile.png'));
    // Home page, first screen (2:1 for the wide slot)
    await open(cdp, 'index', 1600, 800);
    await shoot(cdp, img('cafe-site.png'));
    // The wordmark over the glass block wall (4:3)
    await open(cdp, 'index', 1200, 900);
    await shoot(cdp, img('cafe-web-glass.png'));
    // Menu No. 01: the spotlit product grid
    await js(cdp, `scrollTo(0, document.querySelector('.menu-no').getBoundingClientRect().top + scrollY - 60)`);
    await sleep(300);
    await shoot(cdp, img('cafe-web-grid.png'));
    // One lamp sets the room: the drawn scene and the dark panel
    await js(cdp, `scrollTo(0, document.querySelector('.split').getBoundingClientRect().top + scrollY - 130)`);
    await sleep(300);
    await shoot(cdp, img('cafe-web-light.png'));
    // The board: the menu as a cobalt-on-paper poster
    await open(cdp, 'menu', 1200, 900);
    await js(cdp, `scrollTo(0, 40)`);
    await sleep(300);
    await shoot(cdp, img('cafe-web-menu.png'));
  } finally { cdp.close(); }
}

// Design file: each frame of /lantern/board as its own image, at 3x so small frames stay sharp
async function board() {
  const cdp = await launch();
  const img = (n) => path.join(ROOT, 'design', 'images', 'cafe', n);
  try {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 4320, height: 1400, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url: SITE('board') });
    await sleep(7000); // the embedded pages load, then size themselves
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 4320, height: 1400, deviceScaleFactor: 3, mobile: false });
    await sleep(800);
    const frames = { 'cafe-board-cover': '#f-cover', 'cafe-board-color': '#f-color', 'cafe-board-type': '#f-type', 'cafe-board-logo': '#f-logo', 'cafe-board-illos': '#f-illos', 'cafe-board-prod': '#f-prod', 'cafe-board-comps': '#f-comps', 'cafe-board-print': '#f-print', 'cafe-brand-cup': '#f-cup', 'cafe-brand-bag': '#f-bag', 'cafe-brand-poster': '#f-poster', 'cafe-board-desktop': '[data-pages="1440"]', 'cafe-board-phone': '[data-pages="390"]' };
    for (const [name, sel] of Object.entries(frames)) await shoot(cdp, img(name + '.png'), await rectOf(cdp, sel, sel.startsWith('[') ? 24 : 0));
  } finally { cdp.close(); }
}

// Walkthrough: smooth scroll down each page, one PNG per frame at 30fps
async function frames(outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const cdp = await launch();
  let f = 0;
  const frame = async () => {
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    fs.writeFileSync(path.join(outDir, String(f++).padStart(5, '0') + '.jpg'), Buffer.from(data, 'base64'));
  };
  const hold = async (n) => { for (let i = 0; i < n; i++) await frame(); };
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const scroll = async (to, n) => {
    const from = await js(cdp, 'scrollY');
    for (let i = 1; i <= n; i++) { await js(cdp, `scrollTo(0, ${from + (to - from) * ease(i / n)})`); await frame(); }
  };
  const sweepLamp = async (n) => {
    for (let i = 0; i < n; i++) {
      const t = i / n;
      await js(cdp, `document.querySelector('.hero').dispatchEvent(new PointerEvent('pointermove', { clientX: ${640 * (0.25 + 0.6 * t)}, clientY: ${360 * (0.35 + 0.25 * Math.sin(t * Math.PI))} }))`);
      await frame();
    }
  };
  try {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1.5, mobile: false });
    for (const [page, end] of [['index', null], ['menu', 1500], ['order', 1100]]) {
      await cdp.send('Page.navigate', { url: SITE(page) });
      await sleep(2200);
      await instant(cdp);
      if (page === 'index') await sweepLamp(75);
      else await hold(30);
      const max = await js(cdp, 'document.documentElement.scrollHeight - innerHeight');
      if (page === 'order') {
        await scroll(330, 45);
        for (const id of ['lantern-latte', 'croissant', 'morning-bun']) {
          await js(cdp, `document.querySelector('[data-add="${id}"]').click()`);
          await hold(14);
        }
      }
      await scroll(Math.min(end ?? max, max), 150);
      await hold(25);
    }
    await js(cdp, `localStorage.removeItem('lantern-cart')`);
  } finally { cdp.close(); }
  console.log('frames', f);
}

async function fullPage(name, width, out) {
  const cdp = await launch();
  try {
    await open(cdp, name, width, 900, width < 600);
    const h = await js(cdp, 'document.documentElement.scrollHeight');
    await shoot(cdp, out, { x: 0, y: 0, width, height: h });
  } finally { cdp.close(); }
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'shots') await shots();
else if (cmd === 'board') await board();
else if (cmd === 'og') { // link-preview card for the portfolio homepage, from scripts/og-card.html
  const cdp = await launch();
  try {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url: SITE('/scripts/og-card') });
    await sleep(2500);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
    fs.writeFileSync(path.join(ROOT, 'design', 'images', 'web', 'og-home.jpg'), Buffer.from(data, 'base64'));
    console.log('wrote images/web/og-home.jpg');
  } finally { cdp.close(); }
}
else if (cmd === 'view') { // one viewport of a page, optionally scrolled: view <name> <width> <scrollY> <out.png>
  const cdp = await launch();
  try { await open(cdp, args[0], Number(args[1]), 900); await js(cdp, `scrollTo(0, ${Number(args[2])})`); await sleep(600); await shoot(cdp, args[3]); } finally { cdp.close(); }
}
else if (cmd === 'frames') await frames(args[0]);
else if (cmd === 'page') await fullPage(args[0], Number(args[1]), args[2]);
else console.log('usage: shots | frames <dir> | page <name> <width> <out.png>');
server.close();
