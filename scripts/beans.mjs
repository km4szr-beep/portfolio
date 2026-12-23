// Rebuilds the Beans Place demo in public/beans from the code on GitHub.
// Run with: npm run beans
// Works on a temporary copy. The beansPlace repo itself is never changed.
import { execSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, unlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import sharp from 'sharp'

const REPO = 'https://github.com/km4szr-beep/beansPlace.git'
const out = join(import.meta.dirname, '../public/beans')
const work = mkdtempSync(join(tmpdir(), 'beans-'))
const run = cmd => execSync(cmd, { cwd: work, stdio: 'inherit' })

try {
  run(`git clone --depth 1 ${REPO} .`)

  // Shrink the large photos to WebP and point the code at the new files.
  const assets = join(work, 'src/assets')
  const swaps = []
  for (const name of readdirSync(assets)) {
    const file = join(assets, name)
    if (!/\.(png|jpe?g)$/i.test(name) || statSync(file).size < 200_000) continue
    const webp = name.replace(/\.\w+$/, '.webp')
    const wide = /hero|plants|barista|splash|sale|ground/i.test(name) ? 1600 : 800
    await sharp(readFileSync(file)).resize({ width: wide, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(assets, webp))
    unlinkSync(file)
    swaps.push([name, webp])
  }
  for (const name of readdirSync(join(work, 'src'), { recursive: true })) {
    if (!/\.(jsx?|css)$/.test(name)) continue
    const file = join(work, 'src', name)
    const before = readFileSync(file, 'utf8')
    const after = swaps.reduce((text, [from, to]) => text.replaceAll(`assets/${from}`, `assets/${to}`), before)
    if (after !== before) writeFileSync(file, after)
  }

  // The tab icon is a 5 MB drawing. Use a small picture of it instead.
  const logo = join(work, 'public/Beans_logo.svg')
  if (existsSync(logo)) {
    await sharp(readFileSync(logo), { unlimited: true }).resize(96, 96, { fit: 'inside' }).png().toFile(join(work, 'public/icon.png'))
    unlinkSync(logo)
    const page = join(work, 'index.html')
    writeFileSync(page, readFileSync(page, 'utf8').replace('type="image/svg+xml" href="/Beans_logo.svg"', 'type="image/png" href="/icon.png"'))
  }

  run('npm ci --ignore-scripts --no-audit --no-fund')
  run('npx vite build --base ./')
  // Only replace the old demo once the new build has succeeded.
  rmSync(out, { recursive: true, force: true })
  cpSync(join(work, 'dist'), out, { recursive: true })
  console.log('Beans Place demo updated in public/beans')
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
