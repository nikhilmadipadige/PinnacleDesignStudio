// scripts/measure-images.mjs
// Usage: node scripts/measure-images.mjs public/projects/gadia-nivas
// Prints the REAL, upright size and shape of every image in a folder.
import sharp from "sharp"
import fs from "node:fs"
import path from "node:path"

const dir = process.argv[2]
if (!dir) throw new Error("Give a folder, for example: node scripts/measure-images.mjs public/projects/gadia-nivas")

for (const file of fs.readdirSync(dir).sort()) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue
  const m = await sharp(path.join(dir, file)).metadata()
  // EXIF orientation 5 to 8 means the photo is stored sideways: the browser
  // shows it rotated,
  // so the upright width and height are swapped compared with the stored
  // ones.
  const sideways = (m.orientation ?? 1) >= 5
  const width = sideways ? m.height : m.width
  const height = sideways ? m.width : m.height
  const shape = width > height ? "landscape" : width < height ? "portrait" : "square"
  console.log(JSON.stringify({ file, width, height, shape, exifOrientation: m.orientation ?? 1 }))
}
