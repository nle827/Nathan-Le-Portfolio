/*
 * Image pipeline
 * --------------
 * Drop original photos into their project folder in /images (images/shinsei/,
 * images/cafe/, ...) using the names in images/README.txt (any of .jpg .jpeg
 * .png .tif .tiff .webp .avif). This script writes web-ready WebP files to the
 * matching folder in /images/web:
 *
 *   images/web/<project>/<name>.webp     desktop version
 *   images/web/<project>/<name>-m.webp   mobile version (loaded at 760px and below)
 *
 * Heroes get a portrait mobile crop, because the hero fills a tall phone
 * screen. To control that crop yourself, add <name>-mobile.jpg next to the
 * original and it will be used for the mobile version instead.
 *
 *   npm run images          convert anything new or changed
 *   npm run images:watch    keep running and convert files as they land
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// The design site lives in public/design
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/design');
const SRC = path.join(ROOT, 'images');
const OUT = path.join(SRC, 'web');
const EXTS = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff', '.webp', '.avif', '.heic']);

// Output sizes in pixels. Desktop widths cover a 1440px layout on 2x screens
// without shipping more than the page can show.
const SIZES = {
  hero:    { desktop: 2400, mobile: { width: 1200, height: 1800 } }, // 2:3 portrait crop
  default: { desktop: 2000, mobile: { width: 1200 } }
};
const WEBP = { quality: 84, effort: 6, smartSubsample: true };

const kind = (name) => (name.endsWith('-hero') ? 'hero' : 'default');

// Photos in /images itself and in each project folder (not /images/web or _folders).
// file and mobileFile are relative to /images; name keeps the folder (shinsei/shinsei01).
function sources() {
  const dirs = ['', ...fs.readdirSync(SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== 'web' && !d.name.startsWith('_')).map((d) => d.name)];
  return dirs.flatMap((dir) => {
    const all = fs.readdirSync(path.join(SRC, dir)).filter((f) => EXTS.has(path.extname(f).toLowerCase()));
    const byName = new Map(all.map((f) => [path.parse(f).name, path.posix.join(dir, f)]));
    return [...byName.keys()]
      .filter((name) => !name.endsWith('-mobile'))
      .map((name) => ({ name: path.posix.join(dir, name), file: byName.get(name), mobileFile: byName.get(name + '-mobile') }));
  });
}

// Skip work when the output is already newer than its source.
function fresh(out, ...srcs) {
  if (!fs.existsSync(out)) return false;
  const t = fs.statSync(out).mtimeMs;
  return srcs.filter(Boolean).every((s) => fs.statSync(path.join(SRC, s)).mtimeMs < t);
}

async function convert({ name, file, mobileFile }) {
  const size = SIZES[kind(name)];
  const desk = path.join(OUT, name + '.webp');
  const mob = path.join(OUT, name + '-m.webp');
  fs.mkdirSync(path.dirname(desk), { recursive: true });
  if (fresh(desk, file) && fresh(mob, file, mobileFile)) return;

  // .rotate() applies the camera's EXIF orientation; output is converted to sRGB.
  const input = () => sharp(path.join(SRC, file)).rotate();

  await input().resize({ width: size.desktop, withoutEnlargement: true }).webp(WEBP).toFile(desk);

  if (mobileFile) {
    await sharp(path.join(SRC, mobileFile)).rotate()
      .resize({ width: size.mobile.width, withoutEnlargement: true }).webp(WEBP).toFile(mob);
  } else {
    // "attention" keeps the most detailed part of the frame when cropping.
    await input()
      .resize({ ...size.mobile, fit: 'cover', position: sharp.strategy.attention, withoutEnlargement: true })
      .webp(WEBP).toFile(mob);
  }

  const kb = (f) => Math.round(fs.statSync(f).size / 1024) + ' KB';
  const meta = await sharp(path.join(SRC, file)).metadata();
  const note = meta.width < size.desktop ? `  (original is only ${meta.width}px wide; ${size.desktop}px+ recommended)` : '';
  console.log(`✓ ${name}  desktop ${kb(desk)} · mobile ${kb(mob)}${mobileFile ? ' (from -mobile file)' : ''}${note}`);
}

async function run() {
  fs.mkdirSync(OUT, { recursive: true });
  for (const s of sources()) {
    try { await convert(s); }
    catch (err) {
      const heic = /\.heic$/i.test(s.file) ? ' HEIC is not supported here; export it as JPG first.' : '';
      console.error(`✗ ${s.file}: ${err.message}.${heic}`);
    }
  }
}

await run();

if (process.argv.includes('--watch')) {
  console.log('Watching images/ for new files…');
  let timer;
  fs.watch(SRC, { recursive: true }, (_, f) => {
    if (!f || !EXTS.has(path.extname(f).toLowerCase())) return;
    clearTimeout(timer);
    timer = setTimeout(run, 400); // wait for the file copy to finish
  });
}
