const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const ts = require('typescript')
const sourcePath = path.join(process.cwd(), 'lib/canonical-links.ts')
const generated = new Module(sourcePath, module)
generated.filename = sourcePath
generated.paths = Module._nodeModulePaths(path.dirname(sourcePath))
generated._compile(ts.transpileModule(fs.readFileSync(sourcePath, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
}).outputText, sourcePath)
const { canonicalHref } = generated.exports
const targets = require('../lib/canonical-link-targets.json')
assert.equal(Object.keys(targets).length, 115)
for (const [source, target] of Object.entries(targets)) {
  assert.equal(canonicalHref(source), target)
  assert.equal(canonicalHref(`https://ai-due.com${source}`), `https://ai-due.com${target}`)
  assert.equal(canonicalHref(`${source}?utm_source=gsc&article=7#details`), `${target}?utm_source=gsc&article=7#details`)
  assert.equal(canonicalHref(target), target, `Target must already be final: ${target}`)
}
for (const untouched of ['/fr/contact', '/unknown-page', '/fr/simulation/123', '#details', 'mailto:test@example.com', 'https://example.com/fr/blog/old', '//example.com/old']) {
  assert.equal(canonicalHref(untouched), untouched)
}
for (const file of ['components/BlogCard.tsx', 'components/Navbar.tsx', 'components/Footer.tsx', 'components/BlogPreview.tsx', 'components/GeoSection.tsx', 'app/[locale]/blog/[slug]/page.tsx']) {
  assert(fs.readFileSync(file, 'utf8').includes("from '@/components/CanonicalLink'"), `Canonical link producer missing in ${file}`)
}
assert(fs.readFileSync('app/[locale]/blog/[slug]/page.tsx', 'utf8').includes('href ? canonicalHref(href) : href'), 'Markdown links must share the same migration inventory')
assert(/^\s*htmlLimitedBots: \/\.\*\/,/m.test(fs.readFileSync('next.config.js', 'utf8')), 'htmlLimitedBots must stay set so the canonical is rendered in <head>')
console.log(JSON.stringify({ test: 'canonical-links', status: 'PASS', migratedUrls: Object.keys(targets).length, parameterPreservation: true, unrelatedUrlsPreserved: true }))
