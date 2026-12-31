/**
 * 14 Property-Based & Regression Test Suites covering every bug fixed across Rounds 1–8.
 * Run: cd astro-app && npm test
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

import { forAll, gen } from './prop.mjs'
import {
  renderDocument,
  resolveWikilink,
  resolveRelative,
  needsRawHtml,
  isMeaningfulAlt,
} from '../src/lib/markdown.ts'
import { THEMES, THEME_COLOR_MAP, THEME_INIT_SCRIPT } from '../src/lib/theme.ts'
import { tokenize, highlight, scoreMeta, escapeHtmlCore } from '../src/lib/search-core.ts'
import { parseSpeedIdx, IMMERSIVE_SPEEDS } from '../src/lib/immersive-core.ts'
import { shouldHideSelectionBarOnScroll, locateHighlightOffset } from '../src/lib/highlight-core.ts'
import { normalizeDate } from '../../scripts/normalize-dates.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ASTRO_ROOT = path.resolve(__dirname, '..')
const REPO_ROOT = path.resolve(ASTRO_ROOT, '..')
const readAstro = (rel) => fs.readFileSync(path.join(ASTRO_ROOT, rel), 'utf8')

// 1. Wikilink & relative .md path resolution (zero /./, /../, .md, trailing /index 308 guard)
test('prop 01: wikilink & relative .md resolution avoids dead links and /index 308s', () => {
  const ids = new Set(['wiki/concepts/alpha', 'wiki/sources/beta', 'guide/ai/index', 'guide/ai/intro'])
  forAll(gen.pick(['concepts/alpha', 'sources/beta', './intro.md', '../ai/index.md', 'missing/nonexistent', '@ignored']), (target) => {
    const out = resolveWikilink(target, '/md/guide/ai/other', ids)
    if (target === 'missing/nonexistent' || target === '@ignored') {
      assert.equal(out, null)
      return true
    }
    assert.ok(out && out.startsWith('/md/'))
    assert.ok(!out.includes('/./') && !out.includes('/../'))
    assert.ok(!out.endsWith('.md') && !out.endsWith('/index'))
    return true
  }, { trials: 120 })

  const relDoc = renderDocument('[a](./sub/index.md) [b](../ai/intro.md#sec)', '/md/guide/dev/page', { docIds: ids, bypassCache: true })
  assert.match(relDoc.html, /href="\/md\/guide\/dev\/sub\/"/)
  assert.match(relDoc.html, /href="\/md\/guide\/ai\/intro#sec"/)
  assert.equal(resolveRelative('/md/a/b/c', '../d/e.png'), 'md/a/d/e.png')
})

// 2. renderDocument() re-entrancy & concurrency isolation (no shared mutable PARSE_CONTEXT)
test('prop 02: renderDocument is re-entrant with zero cross-doc leakage', () => {
  const ids = new Set(['wiki/concepts/foo', 'guide/dev/bar'])
  const a = renderDocument('## Alpha\n\n[[concepts/foo]] ![pic](./a.png)', '/md/guide/ai/doc-a', { docIds: ids, bypassCache: true })
  const b = renderDocument('## Beta\n\n![pic](./b.png)', '/md/columns/x/doc-b', { docIds: ids, bypassCache: true })
  const c = renderDocument('## Alpha\n\n[[concepts/foo]] ![pic](./a.png)', '/md/guide/ai/doc-a', { docIds: ids, bypassCache: true })
  assert.equal(a.html, c.html)
  assert.deepEqual(a.headings, c.headings)
  assert.match(a.html, /src="\/md\/guide\/ai\/a\.png"/)
  assert.match(b.html, /src="\/md\/columns\/x\/b\.png"/)
  assert.ok(!b.html.includes('Alpha') && !a.html.includes('Beta'))
})

// 3. FAST_PROCESSOR vs RAW_PROCESSOR byte-equivalence on HTML-free Markdown docs
test('prop 03: FAST_PROCESSOR and RAW_PROCESSOR are DOM-equivalent when needsRawHtml is false', () => {
  const normHtml = (h) => h.replace(/>\s+</g, '><').trim()
  forAll(gen.mdDoc(), (doc) => {
    if (needsRawHtml(doc)) return true
    const fast = renderDocument(doc, '/md/guide/test', { forceRawHtml: false, bypassCache: true })
    const raw = renderDocument(doc, '/md/guide/test', { forceRawHtml: true, bypassCache: true })
    assert.equal(normHtml(fast.html), normHtml(raw.html))
    assert.deepEqual(fast.headings, raw.headings)
    return true
  }, { trials: 100, seed: 424242 })
})

// 4. Heading outline extraction & unique slugs (code-fence headings excluded)
test('prop 04: headings ignore code fences and emit unique slugs matching anchor hrefs', () => {
  const md = [
    '## 重复标题',
    '```bash',
    '## 假标题不要进大纲',
    '```',
    '~~~md',
    '### 另一个假标题',
    '~~~',
    '## 重复标题',
    '### 子标题',
  ].join('\n')
  const { html, headings } = renderDocument(md, '/md/test/h', { bypassCache: true })
  assert.equal(headings.length, 3)
  assert.equal(new Set(headings.map((h) => h.slug)).size, 3)
  for (const h of headings) {
    assert.ok(html.includes(`id="${h.slug}"`))
    assert.ok(html.includes(`href="#${h.slug}"`))
    assert.ok(!h.text.includes('假标题'))
  }
})

// 5. VitePress Vue block stripping, custom elements & Markmap attributes
test('prop 05: strips <script setup>, unwraps <template>, preserves custom elements & Markmap flags', () => {
  const md = [
    '<script setup>',
    'const secret = 1;',
    '</script>',
    '',
    '<template>保留内容</template>',
    '',
    '<PdfViewer src="/a.pdf" :repo-path="docs/a.pdf" />',
    '',
    '<HtmlViewer src="/s.html"></HtmlViewer>',
    '',
    '<PdfList dir="books" />',
    '',
    '```markmap height=320 full',
    '# Root',
    '- Leaf',
    '```',
  ].join('\n')
  const { html } = renderDocument(md, '/md/books/test', { bypassCache: true })
  assert.ok(!html.includes('const secret = 1'))
  assert.ok(html.includes('保留内容'))
  assert.match(html, /<pdf-viewer[^>]*data-src="\/a\.pdf"[^>]*data-repo-path="docs\/a\.pdf"/)
  assert.match(html, /<html-viewer[^>]*data-src="\/s\.html"/)
  assert.match(html, /<pdf-list[^>]*data-dir="books"/)
  assert.match(html, /markmap-full-bleed[^>]*data-fixed-height/)
})

// 6. Editorial <figure class="vp-figure"> & media lazy-loading
test('prop 06: generic alts skip figcaption; meaningful alts become figures; all imgs lazy-load', () => {
  for (const bad of ['image', 'img_01', 'screenshot-2', '图 1', 'photo.png', 'https://a.com/x.png', 'a/b']) {
    assert.equal(isMeaningfulAlt(bad), false, bad)
  }
  assert.equal(isMeaningfulAlt('系统架构总览示意图说明'), true)
  const { html } = renderDocument('![系统架构总览示意图说明](/a.png)\n\n![image](/b.png)', '/md/test/img', { bypassCache: true })
  assert.match(html, /<figure class="vp-figure">[\s\S]*<figcaption>系统架构总览示意图说明<\/figcaption>/)
  assert.equal((html.match(/loading="lazy"/g) || []).length, 2)
  assert.equal((html.match(/decoding="async"/g) || []).length, 2)
  assert.equal((html.match(/<figure /g) || []).length, 1)
})

// 7. Code block auto-collapse (>=28 lines), line-count badge (>=10 lines) & fuzz safety
test('prop 07: code block auto-collapse threshold and fuzz safety', () => {
  const mk = (n) => '```js\n' + Array.from({ length: n }, (_, i) => `const v${i} = ${i}`).join('\n') + '\n```'
  const r9 = renderDocument(mk(9), '/md/test/c9', { bypassCache: true }).html
  const r10 = renderDocument(mk(10), '/md/test/c10', { bypassCache: true }).html
  const r27 = renderDocument(mk(27), '/md/test/c27', { bypassCache: true }).html
  const r28 = renderDocument(mk(28), '/md/test/c28', { bypassCache: true }).html
  assert.ok(!r9.includes('vp-code-lines') && r10.includes('10 行'))
  assert.ok(!r27.includes('is-collapsed') && r28.includes('is-collapsed') && r28.includes('展开全部 28 行'))

  forAll(gen.mixedText(0, 60), (s) => {
    const out = renderDocument(`\`\`\`unknown-lang\n${s}\n\`\`\``, '/md/fuzz', { bypassCache: true })
    assert.equal(typeof out.html, 'string')
    return true
  }, { trials: 60 })
})

// 8. Date normalization & strict idempotence
test('prop 08: normalizeDate handles Chinese/slash/ISO dates and is strictly idempotent', () => {
  assert.equal(normalizeDate('2023年9月5日 8:07'), '2023-09-05 08:07')
  assert.equal(normalizeDate('2025年'), '2025-01-01')
  assert.equal(normalizeDate('2026-10-29'), null)
  forAll(gen.dateLike(), (val) => {
    const once = normalizeDate(val)
    if (once !== null) {
      assert.match(once, /^\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?$/)
      assert.equal(normalizeDate(once), null, `Not idempotent for ${val} -> ${once}`)
    }
    return true
  }, { trials: 150 })
})

// 9. Search tokenization, XSS-safe highlighting, & ranking monotonicity
test('prop 09: search tokenize, XSS-safe highlight, and monotonic scoreMeta', () => {
  assert.deepEqual(tokenize('Claude知识库'), ['claude', '知识', '识库'])
  forAll(gen.mixedText(1, 30), (text) => {
    const q = text.slice(0, 4)
    const out = highlight(text, q)
    const stripped = out.replace(/<\/?mark>/g, '')
    assert.equal(stripped, escapeHtmlCore(text))
    assert.ok(!stripped.includes('<') && !stripped.includes('>'))
    return true
  }, { trials: 120 })

  const exact = scoreMeta({ t: 'Agent', u: '/a', d: '', c: '' }, 'agent', ['agent'])
  const prefix = scoreMeta({ t: 'Agent Guide', u: '/b', d: '', c: '' }, 'agent', ['agent'])
  const substr = scoreMeta({ t: 'My Agent', u: '/c', d: '', c: '' }, 'agent', ['agent'])
  const desc = scoreMeta({ t: 'Other', u: '/d', d: 'about agent', c: '' }, 'agent', ['agent'])
  const miss = scoreMeta({ t: 'Other', u: '/e', d: 'none', c: '' }, 'agent', ['agent'])
  assert.ok(exact > prefix && prefix > substr && substr > desc && desc > miss && miss === 0)
})

// 10. Immersive auto-scroll parseSpeedIdx regression guard (Round 6 Number(null) === 0 bug)
test('prop 10: parseSpeedIdx defaults to index 1 (中) for null/empty/invalid values', () => {
  assert.equal(IMMERSIVE_SPEEDS[parseSpeedIdx(null)].label, '中')
  for (const bad of [null, undefined, '', '   ', 'abc', '-1', '99', '1.5', 'NaN']) {
    assert.equal(parseSpeedIdx(bad), 1, `bad input ${JSON.stringify(bad)}`)
  }
  assert.equal(parseSpeedIdx('0'), 0)
  assert.equal(parseSpeedIdx('1'), 1)
  assert.equal(parseSpeedIdx('2'), 2)
})

// 11. 4-Theme parity & THEME_INIT_SCRIPT fault-tolerance
test('prop 11: THEME_INIT_SCRIPT survives corrupted localStorage & yields valid 4-theme state', () => {
  assert.deepEqual([...THEMES], ['light', 'blue', 'sepia', 'dark'])
  forAll(gen.mixedText(0, 12), (junk) => {
    const cls = new Set()
    const meta = { content: '' }
    const store = {
      'vp-theme': junk,
      'vp-landing-theme': junk,
      'vp-font-size': junk,
      'vp-doc-width': junk,
      'vp-font-family': junk,
      'vp-line-height': junk,
    }
    const root = {
      dataset: {},
      classList: { add: (c) => cls.add(c), remove: (c) => cls.delete(c) },
    }
    vm.runInNewContext(THEME_INIT_SCRIPT, {
      document: { documentElement: root, querySelector: () => ({ setAttribute: (_, v) => { meta.content = v } }) },
      localStorage: { getItem: (k) => (k in store ? store[k] : null) },
      window: { matchMedia: () => ({ matches: junk.length % 2 === 0 }) },
    })
    assert.ok(THEMES.includes(root.dataset.theme))
    assert.equal(cls.has('dark'), root.dataset.theme === 'dark')
    assert.equal(meta.content, THEME_COLOR_MAP[root.dataset.theme])
    assert.ok(['quiet', 'easton'].includes(root.dataset.landingTheme))
    assert.ok(['sm', 'md', 'lg'].includes(root.dataset.fontSize))
    return true
  }, { trials: 100 })
})

// 12. CSS structural & cascade invariants + 4-theme parity
test('prop 12: CSS cascade, Zen fixes, Markmap overrides, and 4-theme component parity', () => {
  const pages = readAstro('src/styles/pages.css')
  assert.ok(pages.indexOf('.vp-palette-cats {') < pages.indexOf('@media (max-width: 640px)'))

  const site = readAstro('src/styles/site.css')
  assert.match(site, /@media \(max-width: 1024px\)\s*\{[^}]*\.vp-nav-right[^}]*display:\s*none/)
  assert.ok(site.includes("html[data-theme='blue'] .vp-theme-cycle-btn .vp-icon-blue"))

  const zen = readAstro('src/styles/zen.css')
  assert.match(zen, /html\[data-zen\] \.vp-main\s*\{\s*padding:\s*88px/)
  assert.match(zen, /html\[data-zen\] \.vp-doc \.vp-doc-meta\s*\{[^}]*border-bottom:\s*none/)
  assert.ok(!zen.includes('.vp-float-corner > *:not(.vp-zen-exit-pill)'))
  assert.ok(zen.includes("html[data-zen][data-font-size='lg']"))

  const modern = readAstro('src/styles/modern.css')
  assert.ok(modern.includes(':not([data-fixed-height])') && modern.includes('--markmap-text-color'))
  assert.ok(modern.includes("html[data-theme='blue']") && modern.includes('.vp-zen-swatch.is-blue'))

  for (const rel of ['src/styles/vp-vars.css', 'src/styles/vp-code.css', 'src/styles/landing-theme.css']) {
    const css = readAstro(rel)
    assert.ok(css.includes("data-theme='blue'") && css.includes("data-theme='sepia'"), rel)
    assert.ok(css.includes("data-theme='dark'") || css.includes('.dark'), rel)
  }
  assert.ok(readAstro('src/components/NavBar.astro').includes('vp-icon-blue'))
  assert.ok(readAstro('src/components/AppearancePopover.astro').includes('钴蓝'))
  assert.ok(readAstro('src/components/MobileNavSheet.astro').includes("blue: '钴蓝'"))
  assert.ok(readAstro('src/layouts/BaseLayout.astro').includes('data-theme-value="blue"'))
  assert.ok(!site.includes('max-width: 1440px'))
  assert.ok(modern.includes('.vp-shell.has-sidebar:not(:has(.vp-outline))'))
  assert.ok(modern.includes('border-radius: 0 6px 6px 0'))
  assert.ok(readAstro('src/components/Outline.astro').includes('items.length >= 2'))
})

// 13. scripts/normalize-typo.py property suite + existing unit tests
test('prop 13: normalize-typo.py preserves code/HTML, emits zero NUL bytes, and passes existing suite', () => {
  execFileSync('python3', [path.join(REPO_ROOT, 'scripts/test-normalize-typo.py')], { stdio: 'pipe' })
  const pyCheck = `
import tempfile, importlib.util
from pathlib import Path
spec = importlib.util.spec_from_file_location("nt", ${JSON.stringify(path.join(REPO_ROOT, 'scripts/normalize-typo.py'))})
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
samples = [
    '测试"中文"引用 \`a"b"c\`\\n\\n\`\`\`python\\nx = "hello"\\n\`\`\`\\n',
    '<div class="foo">测试"引号"与 English123</div>',
    '嵌套 \`foo\` 和 "外层「内层」" 文本',
]
with tempfile.TemporaryDirectory() as td:
    for i, s in enumerate(samples):
        p = Path(td) / f"s{i}.md"
        p.write_text(s, encoding="utf-8")
        m.process(p, apply=True)
        out = p.read_text(encoding="utf-8")
        assert '\\x00' not in out, f'NUL byte leaked in {out!r}'
        if i == 0:
            assert 'x = "hello"' in out
            assert '\`a"b"c\`' in out
        if i == 1:
            assert 'class="foo"' in out
print('OK')
`
  const res = execFileSync('python3', ['-c', pyCheck], { encoding: 'utf8' }).trim()
  assert.equal(res, 'OK')
})

// 14. Build artifact & Cloudflare Pages limits invariants (runs when dist/ exists)
test('prop 14: dist/ meets Cloudflare limits, clean URLs, and bundle budgets', (t) => {
  const dist = path.join(ASTRO_ROOT, 'dist')
  if (!fs.existsSync(dist)) { t.skip('dist/ not built yet'); return }
  let count = 0
  const oversized = []
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name)
      if (e.isDirectory()) walk(p)
      else {
        count++
        const sz = fs.statSync(p).size
        if (sz > 25 * 1024 * 1024) oversized.push(`${p} (${sz})`)
      }
    }
  }
  walk(dist)
  assert.ok(count < 20000, `dist file count ${count} >= 20000`)
  assert.deepEqual(oversized, [])
  assert.ok(fs.existsSync(path.join(dist, 'index.html')))
  assert.ok(fs.existsSync(path.join(dist, 'md/wiki/index.html')))
  const navJson = fs.statSync(path.join(dist, 'nav-menu.json')).size
  assert.ok(navJson < 15 * 1024, `nav-menu.json too big: ${navJson}`)
  const astroDir = path.join(dist, '_astro')
  const cssMax = Math.max(...fs.readdirSync(astroDir).filter((f) => f.endsWith('.css')).map((f) => fs.statSync(path.join(astroDir, f)).size))
  assert.ok(cssMax < 120 * 1024, `CSS bundle too big: ${cssMax} bytes`)
})

// 15. Highlight offset anchoring & selection-bar scroll-delta guard
test('prop 15: highlight offset anchoring & selection-bar scroll-delta guard', () => {
  forAll(gen.int(0, 50000), (shownY) => {
    for (let d = -4; d <= 4; d++) {
      assert.equal(shouldHideSelectionBarOnScroll(shownY, shownY + d), false)
    }
    assert.equal(shouldHideSelectionBarOnScroll(shownY, shownY + 5), true)
    assert.equal(shouldHideSelectionBarOnScroll(shownY, shownY - 5), true)
    return true
  }, { trials: 120 })

  assert.equal(locateHighlightOffset('hello world', ''), null)
  assert.equal(locateHighlightOffset('hello world', 'missing'), null)

  forAll(gen.int(1, 5), (idx) => {
    const needle = '核心观点'
    const segments = Array.from({ length: 6 }, (_, i) => `P${i}AA ${needle} BB${i} `)
    const full = segments.join('')
    const prefix = `P${idx}AA `
    const suffix = ` BB${idx}`
    const expectedStart = segments.slice(0, idx).join('').length + prefix.length
    const loc = locateHighlightOffset(full, needle, prefix, suffix)
    assert.ok(loc !== null)
    assert.equal(loc.start, expectedStart)
    assert.ok(loc.start >= 0 && loc.start < loc.end && loc.end <= full.length)
    assert.equal(full.slice(loc.start, loc.end), needle)

    // Single-sided prefix / suffix fallback
    assert.deepEqual(locateHighlightOffset(full, needle, prefix, ''), loc)
    assert.deepEqual(locateHighlightOffset(full, needle, '', suffix), loc)
    return true
  }, { trials: 60 })
})

// 16. 土豆姐提示词库：39 条提示词中英双语齐全 + 专页产物
test('prop 16: poteto prompt library keeps every prompt bilingual and ships the dedicated page', () => {
  const dataPath = path.join(REPO_ROOT, 'docs/.vitepress/generated/poteto-prompts.json')
  assert.ok(fs.existsSync(dataPath), 'poteto-prompts.json missing — run scripts/build-poteto-prompts.mjs')
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'))

  assert.ok(data.prompts.length >= 39, `prompts=${data.prompts.length}`)
  assert.ok(data.docs.length > 0, 'no collected docs')

  const slugs = new Set()
  for (const p of data.prompts) {
    assert.ok(p.slug && !slugs.has(p.slug), `duplicate slug ${p.slug}`)
    slugs.add(p.slug)
    assert.ok(p.titleZh && p.titleEn, `title missing in ${p.slug}`)
    assert.ok(p.promptZh && p.promptEn, `bilingual prompt missing in ${p.slug}`)
    assert.ok(p.promptZh.length > 10 && p.promptEn.length > 10, `prompt too short in ${p.slug}`)
    assert.ok(p.docUrl.startsWith('/md/columns/poteto-fyi-site/prompts/'), `docUrl broken in ${p.slug}`)
    // 源文档必须真的存在，且同时含中英两段
    const src = path.join(REPO_ROOT, 'docs/md/columns/poteto-fyi-site/prompts', `${p.slug}.md`)
    assert.ok(fs.existsSync(src), `source missing: ${p.slug}`)
    const text = fs.readFileSync(src, 'utf8')
    assert.ok(text.includes('## 中文提示词（对照翻译）'), `zh section missing in ${p.slug}`)
    assert.ok(text.includes('## 原版英文提示词（逐字）') || text.includes('## 完整英文原帖'), `en section missing in ${p.slug}`)
  }

  // 中文版必须真的和英文版不同（防止把同一段文本复制成两份）
  for (const p of data.prompts) {
    assert.notEqual(p.promptZh.trim(), p.promptEn.trim(), `zh == en in ${p.slug}`)
  }

  // 采集文章清单：docUrl 必须指向真实存在的文档
  for (const d of data.docs) {
    assert.ok(d.docUrl.startsWith('/md/'), `docUrl broken in ${d.slug}`)
    const rel = d.docUrl.replace(/^\/md\//, '')
    assert.ok(fs.existsSync(path.join(REPO_ROOT, 'docs/md', `${rel}.md`)), `doc missing: ${d.docUrl}`)
  }

  // 专页产物
  const page = path.join(ASTRO_ROOT, 'dist/md/poteto-prompts/index.html')
  if (fs.existsSync(path.dirname(page))) {
    assert.ok(fs.existsSync(page), 'poteto-prompts page not built')
    const html = fs.readFileSync(page, 'utf8')
    assert.ok(html.includes('data-poteto-lang="en"'), 'language toggle missing')
    assert.ok(html.includes('中文版（对照翻译）') && html.includes('English (verbatim)'), 'bilingual blocks missing')
    assert.ok(html.includes('/md/columns/poteto-fyi-site/prompts/'), 'detail links missing')
  }
})
