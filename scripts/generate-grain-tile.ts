import sharp from "sharp";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { GRAIN_TILE, grainCell } from "../app/components/misc/shaders/grain/grain.shader";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = resolve(__dirname, "../public/images");

async function writeTile(scale: number) {
  const size = GRAIN_TILE.size * scale;
  const pixels = Buffer.alloc(size * size * 2);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const { lighten, alpha } = grainCell(x, y);
      const i = (y * size + x) * 2;
      pixels[i] = lighten ? 255 : 0;
      pixels[i + 1] = Math.round(alpha * 255);
    }
  }
  const file = resolve(OUTPUT, `grain-tile@${scale}x.webp`);
  const { size: bytes } = await sharp(pixels, { raw: { width: size, height: size, channels: 2 } })
    .webp({ lossless: true, effort: 6 })
    .toFile(file);
  console.log(`${file} · ${size}×${size} · ${(bytes / 1024).toFixed(1)} KB`);
}

await writeTile(1);
await writeTile(2);
