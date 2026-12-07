const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const ts = require('typescript')

const sourcePath = path.join(process.cwd(), 'app/sitemap.ts')
const source = fs.readFileSync(sourcePath, 'utf8')
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
}).outputText
const generated = new Module(sourcePath, module)
generated.filename = sourcePath
generated.paths = Module._nodeModulePaths(path.dirname(sourcePath))
generated._compile(compiled, sourcePath)
const entries = generated.exports.default()
assert(entries.length > 0, 'Sitemap must contain the existing route inventory')
const seen = new Set()
const redirects = JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects || []
const exactRedirects = new Set(redirects.filter(row => !row.has && !row.source.includes(':')).map(row => row.source))
for (const entry of entries) {
  assert(!seen.has(entry.url), `Duplicate sitemap URL: ${entry.url}`)
  seen.add(entry.url)
  const url = new URL(entry.url)
  assert.equal(url.origin, 'https://ai-due.com', 'Canonical production host must remain unchanged')
  assert(!exactRedirects.has(decodeURI(url.pathname)), `Redirect source in sitemap: ${entry.url}`)
}
for (const locale of ['en', 'fr', 'de', 'it']) {
  const contact = entries.filter(row => row.url === `https://ai-due.com/${locale}/contact`)
  assert.equal(contact.length, 1, `${locale} contact must be emitted exactly once`)
  assert.equal(contact[0].changeFrequency, 'monthly', 'Preserve the primary contact definition')
}
console.log(JSON.stringify({ test: 'sitemap-contract', status: 'PASS', entries: entries.length, unique: seen.size, contactLocales: 4 }))
