#!/usr/bin/env node
// Enforces the repo's structural rules so they don't need to live in prose.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname, relative, resolve, sep } from 'node:path'

const root = resolve(dirname(new URL(import.meta.url).pathname), '..')
const errors = []
const fail = (f, m) => errors.push(`${f}: ${m}`)
const skills = readdirSync(join(root, 'skills')).filter(d => statSync(join(root, 'skills', d)).isDirectory())
const MAX_SKILL_BYTES = 16 * 1024

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.name === '.git' || e.name === 'node_modules' ? [] : e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])
}

for (const s of skills) {
  const f = join(root, 'skills', s, 'SKILL.md')
  if (!existsSync(f)) { fail(`skills/${s}`, 'missing SKILL.md'); continue }
  const text = readFileSync(f, 'utf8')
  const fm = text.match(/^---\n([\s\S]*?)\n---/)
  if (!fm) { fail(f, 'missing frontmatter'); continue }
  const name = fm[1].match(/^name:\s*(.+)$/m)?.[1].trim()
  if (name !== s) fail(f, `frontmatter name "${name}" must equal directory "${s}"`)
  const desc = fm[1].match(/^description:\s*([\s\S]*?)(?=^\w[\w-]*:|$(?![\s\S]))/m)?.[1].trim()
  if (!desc) fail(f, 'missing description')
  else if (desc.length > 450) fail(f, `description is ${desc.length} chars (max 450): long descriptions crowd other skills out of the listing`)
  if (Buffer.byteLength(text) > MAX_SKILL_BYTES) fail(f, `SKILL.md over ${MAX_SKILL_BYTES} bytes; move catalogs to references/`)
}

const mdFiles = walk(root).filter(f => /\.mdc?$/.test(f))
for (const f of mdFiles) {
  const text = readFileSync(f, 'utf8')
  for (const [, target] of text.matchAll(/Skill tool with `?"([a-z0-9-]+)"/g))
    if (!skills.includes(target) && !target.startsWith('verify-')) fail(f, `calls unknown skill "${target}"`)
  for (const [, link] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(link) || link.includes('{{')) continue
    if (!existsSync(resolve(dirname(f), link.split('#')[0]))) fail(f, `broken link ${link}`)
  }
  // Backtick paths resolve from the file, its skill's root, or a skill named on the same line.
  const owner = relative(join(root, 'skills'), f).split(sep)[0]
  if (!skills.includes(owner)) continue
  for (const line of text.split('\n')) {
    const named = skills.filter(s => line.includes(`\`${s}\``))
    const bases = [dirname(f), ...[owner, ...named].map(s => join(root, 'skills', s))]
    for (const [, path] of line.matchAll(/`((?:references|playbooks|templates)\/[^`\s*<{]+)`/g))
      if (!bases.some(b => existsSync(join(b, path)))) fail(f, `broken path ${path}`)
  }
}

const readme = readFileSync(join(root, 'README.md'), 'utf8')
for (const s of skills) if (!readme.includes(`skills/${s}/SKILL.md`)) fail('README.md', `does not list skill "${s}"`)
const grouped = JSON.parse(readFileSync(join(root, 'skills.sh.json'), 'utf8')).groupings.flatMap(g => g.skills)
const seen = new Set()
for (const s of grouped) {
  if (!skills.includes(s)) fail('skills.sh.json', `unknown skill "${s}"`)
  if (seen.has(s)) fail('skills.sh.json', `duplicate skill "${s}"`)
  seen.add(s)
}
for (const s of skills) if (!seen.has(s)) fail('skills.sh.json', `unlisted skill "${s}"`)

if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`ok: ${skills.length} skills, ${mdFiles.length} markdown files`)
