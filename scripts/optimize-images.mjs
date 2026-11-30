// Convierte las capturas PNG/JPG de public/projects/** a WebP (máx. 1600 px de ancho) para que la web cargue rápido.
// Uso: npm run images            → crea los .webp junto a los originales
//      npm run images -- --delete → además borra los originales convertidos
import { readdir, rm, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('../public/projects/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const DELETE = process.argv.includes('--delete');

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let count = 0;
for await (const file of walk(ROOT)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const out = file.slice(0, -extname(file).length) + '.webp';
  await sharp(file).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
  const [a, b] = await Promise.all([stat(file), stat(out)]);
  console.log(`${file} → ${out}  (${Math.round(a.size / 1024)} KB → ${Math.round(b.size / 1024)} KB)`);
  if (DELETE) await rm(file);
  count++;
}
console.log(count ? `${count} imagen(es) convertida(s).` : 'No hay PNG/JPG que convertir en public/projects/.');
