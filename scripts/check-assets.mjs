import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Fails the build when source references a /products/ asset that is not on disk.
 * A missing file is otherwise invisible until someone loads the page and sees a
 * broken image, which is exactly the class of bug this catches cheaply.
 */
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  )

const refs = new Set()
for (const file of walk('src')) {
  for (const m of readFileSync(file, 'utf8').matchAll(/\/products\/[A-Za-z0-9._-]+/g)) {
    refs.add(m[0])
  }
}

const missing = [...refs].filter((r) => !existsSync(join('public', r))).sort()
if (missing.length) {
  console.error(`Missing ${missing.length} product asset(s):\n  ${missing.join('\n  ')}`)
  process.exit(1)
}
console.log(`✓ all ${refs.size} product assets present`)
