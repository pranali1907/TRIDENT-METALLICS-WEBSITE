import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifestPath = resolve(projectRoot, 'scripts/product-images.json')
const outputDirectory = resolve(projectRoot, 'public/images/products')
const catalogPath = resolve(projectRoot, 'src/data/products.json')
const canvasWidth = 1200
const canvasHeight = 900

function findProductBounds(data, width, height, channels) {
  let left = width
  let top = height
  let right = -1
  let bottom = -1

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const offset = (y * width + x) * channels
      const luminance = data[offset] * 0.2126 + data[offset + 1] * 0.7152 + data[offset + 2] * 0.0722

      if (luminance < 215) {
        left = Math.min(left, x)
        top = Math.min(top, y)
        right = Math.max(right, x)
        bottom = Math.max(bottom, y)
      }
    }
  }

  if (right < left || bottom < top) {
    throw new Error('Could not find product content against the light photo background.')
  }

  const paddingX = Math.ceil((right - left + 1) * 0.16)
  const paddingY = Math.ceil((bottom - top + 1) * 0.16)
  const cropLeft = Math.max(0, left - paddingX)
  const cropTop = Math.max(0, top - paddingY)
  const cropRight = Math.min(width, right + paddingX + 1)
  const cropBottom = Math.min(height, bottom + paddingY + 1)

  return {
    left: cropLeft,
    top: cropTop,
    width: cropRight - cropLeft,
    height: cropBottom - cropTop,
  }
}

function getCrop(product, data, info) {
  if (!product.crop) {
    return findProductBounds(data, info.width, info.height, info.channels)
  }

  const { left, top, width, height } = product.crop
  if ([left, top, width, height].some((value) => !Number.isFinite(value) || value < 0 || value > 1)
    || width === 0 || height === 0 || left + width > 1 || top + height > 1) {
    throw new Error(`Invalid normalized crop for ${product.name}.`)
  }

  const cropLeft = Math.round(left * info.width)
  const cropTop = Math.round(top * info.height)
  const cropRight = Math.round((left + width) * info.width)
  const cropBottom = Math.round((top + height) * info.height)

  return {
    left: cropLeft,
    top: cropTop,
    width: cropRight - cropLeft,
    height: cropBottom - cropTop,
  }
}

function createBackdrop() {
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${canvasHeight}" viewBox="0 0 ${canvasWidth} ${canvasHeight}">
      <defs>
        <linearGradient id="studio" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset="1" stop-color="#f4f5f5"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#studio)"/>
    </svg>
  `)
}

async function createProductImage(product) {
  const sourcePath = resolve(projectRoot, product.source)
  const sourceRelative = relative(projectRoot, sourcePath)
  if (isAbsolute(product.source) || sourceRelative.startsWith('..')) {
    throw new Error(`Product source must be inside the project: ${product.source}`)
  }

  const { data, info } = await sharp(sourcePath)
    .rotate()
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const crop = getCrop(product, data, info)
  const fitScale = Math.min(1120 / crop.width, 820 / crop.height)
  const outputWidth = Math.max(1, Math.round(crop.width * fitScale))
  const outputHeight = Math.max(1, Math.round(crop.height * fitScale))
  const sourceImage = await sharp(sourcePath)
    .rotate()
    .extract(crop)
    .resize(outputWidth, outputHeight, { fit: 'fill' })
    .webp({ quality: 95, effort: 5 })
    .toBuffer()
  const imageX = Math.round((canvasWidth - outputWidth) / 2)
  const imageY = Math.round((canvasHeight - outputHeight) / 2)
  const outputPath = resolve(outputDirectory, `${product.slug}.webp`)

  await sharp(createBackdrop())
    .composite([{ input: sourceImage, left: imageX, top: imageY }])
    .webp({ quality: 94, effort: 6 })
    .toFile(outputPath)

  return {
    name: product.name,
    image: `/images/products/${product.slug}.webp`,
    description: product.description,
    category: product.category,
  }
}

async function main() {
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
  if (!Array.isArray(manifest) || manifest.length === 0) {
    throw new Error('The product image manifest must contain at least one product.')
  }

  const slugs = new Set()
  for (const product of manifest) {
    if (!product.name || !product.source || !product.slug || !product.category || !product.description) {
      throw new Error('Each product needs a name, source, slug, category, and description.')
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug) || slugs.has(product.slug)) {
      throw new Error(`Product slugs must be unique lowercase words: ${product.slug}`)
    }
    slugs.add(product.slug)
  }

  await mkdir(outputDirectory, { recursive: true })
  const catalog = []
  for (const product of manifest) {
    catalog.push(await createProductImage(product))
    console.log(`Generated ${product.slug}.webp`)
  }

  await writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`)
  console.log(`Updated product catalog with ${catalog.length} items.`)
}

main().catch((error) => {
  console.error('Product image generation failed:', error)
  process.exitCode = 1
})
