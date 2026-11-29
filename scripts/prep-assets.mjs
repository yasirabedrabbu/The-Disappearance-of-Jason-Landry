// Usage: node scripts/prep-assets.mjs <folder-with-unzipped-assets>
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Usage: node scripts/prep-assets.mjs <assets-folder>");

const walk = (d) => fs.readdirSync(d, {withFileTypes: true}).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(src);
for (const d of ["public/audio", "public/srt", "public/img", "public/sfx"]) fs.mkdirSync(d, {recursive: true});

let a = 0, r = 0, i = 0;
for (const f of files) {
  const base = path.basename(f);
  let m;
  if ((m = base.match(/^Audio\s*(\d+)\.mp3$/i))) { fs.copyFileSync(f, `public/audio/a${m[1]}.mp3`); a++; }
  else if ((m = base.match(/^Audio\s*(\d+)\.srt$/i))) { fs.copyFileSync(f, `public/srt/a${m[1]}.srt`); r++; }
  else if ((m = base.match(/_([0-9a-f]{8})\.jpe?g$/i))) { fs.copyFileSync(f, `public/img/${m[1]}.jpg`); i++; }
}
console.log(`audio ${a}/5 · srt ${r}/5 · images ${i}/51`);