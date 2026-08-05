/**
 * Bundles the app into one self-contained HTML file with every asset inlined as a
 * data URI, for sharing a clickable preview where there is no server to host it.
 *
 *   npm run build:preview   ->  dist-preview/zesttee-preview.html
 *
 * Uses hash routing (VITE_HASH_ROUTER=1) because a single file has no server-side
 * fallback to index.html.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, extname, basename } from 'node:path'

const DIST = 'dist-preview'
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }

const assets = readdirSync(join(DIST, 'assets'))
const jsFile = assets.find((f) => f.endsWith('.js'))
const cssFile = assets.find((f) => f.endsWith('.css'))

let js = readFileSync(join(DIST, 'assets', jsFile), 'utf-8')
const css = readFileSync(join(DIST, 'assets', cssFile), 'utf-8')

for (const file of readdirSync(join(DIST, 'products'))) {
  const mime = MIME[extname(file).toLowerCase()]
  if (!mime) continue
  const data = readFileSync(join(DIST, 'products', file)).toString('base64')
  js = js.split(`/products/${basename(file)}`).join(`data:${mime};base64,${data}`)
}

const unresolved = js.match(/\/products\/[A-Za-z0-9._-]+/g)
if (unresolved) throw new Error(`Unresolved asset paths: ${[...new Set(unresolved)].join(', ')}`)

// The brand commits to a white ground, so the preview pins its own light scheme
// rather than following the viewer's dark theme.
const html = `<title>Zesttee — interactive preview</title>
<style>
:root{color-scheme:light}
html,body{margin:0;padding:0;background:#fff;color:#0A0A0A}
${css}
</style>
<div id="root"></div>
<script type="module">
${js}
</script>
`

const out = join(DIST, 'zesttee-preview.html')
writeFileSync(out, html)
console.log(`${out} — ${(Buffer.byteLength(html) / 1e6).toFixed(2)} MB`)
