// scripts/process-gallery-images.mjs
// Prepares gallery pictures: upright, web-sized and light, in two sizes.
//
// Usage: node scripts/process-gallery-images.mjs <inputFolder> <outputFolder> <firstNumber>
// Example: node scripts/process-gallery-images.mjs ./drive/gadia-nivas public/projects/gadia-nivas 9
//
// For every picture it writes NN.webp (large, up to 2000px, for the lightbox)
// and NN-sm.webp (small, up to 800px, for the gallery tiles)
// and prints one JSON line per picture, ready to paste into the project data.
import sharp from "sharp"
import fs from "node:fs"
import path from "node:path"

const [inputDir, outputDir, first = "1"] = process.argv.slice(2)
if (!inputDir || !outputDir) {
  throw new Error("Usage: node scripts/process-gallery-images.mjs <inputFolder> <outputFolder> <firstNumber>")
}

fs.mkdirSync(outputDir, { recursive: true })

const publicPath = path.posix.join("/", path.relative("public", outputDir).split(path.sep).join("/"))
const files = fs
  .readdirSync(inputDir)
  .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

let n = Number(first)
for (const file of files) {
  const name = String(n).padStart(2, "0")
  // .rotate() with no argument bakes the EXIF orientation into the pixels (upright picture).
  const upright = sharp(path.join(inputDir, file)).rotate()
  const large = await upright
    .clone()
    .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true })
  const small = await upright
    .clone()
    .resize({ width: 800, height: 800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer()
  fs.writeFileSync(path.join(outputDir, `${name}.webp`), large.data)
  fs.writeFileSync(path.join(outputDir, `${name}-sm.webp`), small)
  const { width, height } = large.info
  console.log(
    JSON.stringify({
      source: file,
      src: `${publicPath}/${name}.webp`,
      thumb: `${publicPath}/${name}-sm.webp`,
      width,
      height,
      shape: width > height ? "landscape" : width < height ? "portrait" : "square",
      largeKB: Math.round(large.data.length / 1024),
      thumbKB: Math.round(small.length / 1024),
    }),
  )
  n++
}
