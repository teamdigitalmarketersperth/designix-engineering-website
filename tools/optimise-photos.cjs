// Resizes tools/photo-src/*.webp into public/img/photos/<name>-800.webp and -1600.webp (sharp from the user profile).
const sharp = require('C:/Users/DELL/node_modules/sharp');
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, 'photo-src'), out = path.join(__dirname, '..', 'public', 'img', 'photos');
(async () => {
  for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.webp'))) {
    const n = f.replace('.webp', '');
    const meta = await sharp(path.join(src, f)).metadata();
    for (const w of [800, 1600]) {
      await sharp(path.join(src, f)).resize({ width: Math.min(w, meta.width) }).webp({ quality: 72 }).toFile(path.join(out, `${n}-${w}.webp`));
    }
    console.log(n, meta.width + 'x' + meta.height);
  }
})();
