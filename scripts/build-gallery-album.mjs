import fs from 'node:fs';
import path from 'node:path';

// Build deterministic, self-indexing photo packs for a static annual album.
// Usage: node scripts/build-gallery-album.mjs 2023 /path/to/optimized-webp
// Each pack concatenates complete WebP files. The JSON manifest provides
// byte offsets so the visitor only downloads the requested photo pack.

const year = process.argv[2];
const source = process.argv[3];
if (!/^\d{4}$/.test(year ?? '') || !source) {
  throw new Error('Usage: node scripts/build-gallery-album.mjs YEAR WEBP_SOURCE_DIRECTORY');
}

const root = path.resolve(import.meta.dirname, '..');
const sourceDirectory = path.resolve(source);
const packDirectory = path.join(root, 'assets', 'gallery', 'album-packs', year);
const manifestDirectory = path.join(root, 'content', 'gallery-albums');
const maxPackBytes = 1_250_000;

if (!fs.existsSync(sourceDirectory)) throw new Error(`Missing source directory: ${sourceDirectory}`);
if (fs.existsSync(packDirectory) && fs.readdirSync(packDirectory).length) {
  throw new Error(`Output packs already exist, preserving existing files: ${packDirectory}`);
}

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const files = fs.readdirSync(sourceDirectory)
  .filter(name => /^[\w.-]+\.webp$/i.test(name) && !name.includes('..'))
  .sort(collator.compare);
const cover = `INEO_${year}.webp`;
if (files.includes(cover)) {
  files.splice(files.indexOf(cover), 1);
  files.unshift(cover);
}
if (!files.length) throw new Error(`No WebP files to index for ${year}`);

fs.mkdirSync(packDirectory, { recursive: true });
fs.mkdirSync(manifestDirectory, { recursive: true });

const packs = [];
const photos = [];
let buffers = [];
let bytesInPack = 0;

function flushPack() {
  if (!buffers.length) return;
  const filename = `${year}-${String(packs.length + 1).padStart(3, '0')}.pack`;
  fs.writeFileSync(path.join(packDirectory, filename), Buffer.concat(buffers));
  packs.push({ file: filename, bytes: bytesInPack });
  buffers = [];
  bytesInPack = 0;
}

for (const name of files) {
  const contents = fs.readFileSync(path.join(sourceDirectory, name));
  if (contents.length < 10000 || contents.length > maxPackBytes) {
    throw new Error(`Unexpected image size: ${name} (${contents.length} bytes)`);
  }
  if (buffers.length && bytesInPack + contents.length > maxPackBytes) flushPack();
  photos.push({ name, pack: packs.length, offset: bytesInPack, bytes: contents.length });
  buffers.push(contents);
  bytesInPack += contents.length;
}
flushPack();

const manifest = { schemaVersion: 2, year, packs, photos };
const destination = path.join(manifestDirectory, `${year}.json`);
fs.writeFileSync(destination, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Indexed ${photos.length} photographs into ${packs.length} on-demand packs (${packs.reduce((sum, pack) => sum + pack.bytes, 0)} bytes).`);
