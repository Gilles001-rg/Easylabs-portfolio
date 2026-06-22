// Optimise les assets sources (captures) et génère les images de marque.
// Usage : node scripts/optimize-assets.mjs
import sharp from 'sharp'
import { mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const FOREST = '#12201a' // --encre
const COPPER = '#c8743c' // --cuivre
const BONE = '#ece7da' // --papier

const originalsDir = join(root, 'assets', 'originals')
const workDir = join(root, 'public', 'work')
mkdirSync(originalsDir, { recursive: true })
mkdirSync(workDir, { recursive: true })

// Sources sur le Bureau (rangées au passage dans assets/originals/)
const DESKTOP = 'C:/Users/Admin/Desktop'
const sources = {
  derby: `${DESKTOP}/Derby1.png`,
  vertmarches: `${DESKTOP}/VERTMARCHES.png`,
  cae: `${DESKTOP}/CAE 1.png`,
  logo: `${DESKTOP}/Design Sans Titre - 1 - Modifié.png`, // logo détouré (transparent)
}

// 1. Archiver les originaux dans le projet
for (const [name, src] of Object.entries(sources)) {
  if (existsSync(src)) copyFileSync(src, join(originalsDir, `${name}.png`))
}

// 2. Captures produits → webp (max 1600px de large, qualité 82)
//    On rogne les ~10% du bas pour supprimer le filigrane « Activer Windows ».
const BOTTOM_CROP = 0.1
for (const key of ['derby', 'vertmarches', 'cae']) {
  const src = sharp(sources[key])
  const { width, height } = await src.metadata()
  const keepH = Math.round(height * (1 - BOTTOM_CROP))
  await sharp(sources[key])
    .extract({ left: 0, top: 0, width, height: keepH })
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(join(workDir, `${key}.webp`))
  const meta = await sharp(join(workDir, `${key}.webp`)).metadata()
  console.log(`work/${key}.webp  ${meta.width}x${meta.height}`)
}

// 2b. Logo détouré → version web (rognage des marges, transparence préservée)
{
  const meta = await sharp(sources.logo).metadata()
  console.log(`logo source ${meta.width}x${meta.height} alpha=${meta.hasAlpha}`)
  await sharp(sources.logo)
    .trim()
    .resize({ height: 160, withoutEnlargement: false })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(join(root, 'public', 'easylabs-logo.webp'))
  const out = await sharp(join(root, 'public', 'easylabs-logo.webp')).metadata()
  console.log(`easylabs-logo.webp ${out.width}x${out.height} alpha=${out.hasAlpha}`)
}

// 3. Image de partage social (Open Graph) 1200x630, fond forêt + mark + wordmark.
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${FOREST}"/>
  <g transform="translate(120,235) scale(3.3)">
    <rect x="29.33" y="29.33" width="10.67" height="10.67" fill="${COPPER}"/>
    <g fill="none" stroke="${COPPER}" stroke-width="1.4">
      <rect x="8" y="8" width="32" height="32"/>
      <line x1="18.67" y1="8" x2="18.67" y2="40"/>
      <line x1="29.33" y1="8" x2="29.33" y2="40"/>
      <line x1="8" y1="18.67" x2="40" y2="18.67"/>
      <line x1="8" y1="29.33" x2="40" y2="29.33"/>
    </g>
    <g fill="none" stroke="${BONE}" stroke-width="1.4">
      <polyline points="4,11 4,4 11,4"/><polyline points="37,4 44,4 44,11"/>
      <polyline points="44,37 44,44 37,44"/><polyline points="11,44 4,44 4,37"/>
    </g>
  </g>
  <text x="320" y="300" font-family="Arial, sans-serif" font-size="86" font-weight="700" letter-spacing="2">
    <tspan fill="${BONE}">EASY</tspan><tspan fill="${COPPER}"> LABS</tspan>
  </text>
  <text x="322" y="360" font-family="Arial, sans-serif" font-size="30" fill="#93a89a" letter-spacing="6">
    PRODUCT STUDIO</text>
  <text x="322" y="430" font-family="Arial, sans-serif" font-size="34" fill="${BONE}">
    Complete platforms, shipped ready to <tspan fill="${COPPER}">get paid.</tspan></text>
</svg>`
await sharp(Buffer.from(og)).png().toFile(join(root, 'public', 'og.png'))
console.log('og.png 1200x630')

console.log('\n✓ Assets optimisés (originaux archivés dans assets/originals/).')
