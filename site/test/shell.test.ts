// Build-output check for the shared kit shell. Run `pnpm build` first: it reads site/out/.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const out = join(import.meta.dirname, '..', 'out', 'tools', 'calc')
const page = (path: string): string => {
  const file = join(out, path, 'index.html')
  if (!existsSync(file)) throw new Error(`Missing ${file}. Run pnpm build before pnpm test.`)
  return readFileSync(file, 'utf8')
}
const header = (html: string): string => html.match(/<header data-oriz-header[\s\S]*?<\/header>/)?.[0] ?? ''
const sidebar = (html: string): string => html.match(/<nav aria-label="Calculators" class="hidden w-56[\s\S]*?<\/nav>/)?.[0] ?? ''

describe.each(['', 'bmi', 'livestock-vaccination'])('kit shell on /tools/calc/%s', (path) => {
  const html = page(path)

  it('header has ghost nav items, no pills and no duplicate Tools labels', () => {
    const h = header(html)
    expect(h).not.toBe('')
    expect(h).not.toContain('rounded-full')
    expect(h).not.toMatch(/>\s*Tools\s*</)
    expect(h).toContain('More tools')
    expect(html).not.toMatch(/\bsticky\b/)
  })

  it('uses the full-height kit sidebar with everyday and livestock groups', () => {
    const s = sidebar(html)
    expect(s).toContain('border-r')
    expect(s).toContain('>Everyday<')
    expect(s).toContain('>Livestock<')
    expect(s).toContain('href="/tools/calc/livestock-vaccination/"')
    expect(html).not.toContain('lg:rounded-xl lg:border lg:bg-card')
  })

  it('uses the kit footer with AGPL-3.0-or-later and the Cookies link', () => {
    expect(html).toContain('AGPL-3.0-or-later')
    expect(html).toContain('href="/legal/cookies/"')
    expect(html).not.toContain('Cookie policy')
    expect(html).not.toMatch(/\bMIT\b/)
  })

  it('links use the kit LinkCard', () => {
    expect(html).toContain('group/card')
  })
})

describe('calc home page', () => {
  it('lists every calculator as a kit card with a description', () => {
    const html = page('')
    expect((html.match(/group\/card/g) ?? []).length).toBeGreaterThanOrEqual(11)
    expect((html.match(/data-oriz-card-description/g) ?? []).length).toBeGreaterThanOrEqual(11)
  })
})
