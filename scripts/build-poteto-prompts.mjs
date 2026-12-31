/**
 * build-poteto-prompts.mjs
 *
 * 生成「土豆姐提示词库」专页数据（docs/.vitepress/generated/poteto-prompts.json）。
 *
 * 数据源全部来自 docs/md（唯一真相源），页面不复制任何正文：
 *   1. prompts[] — docs/md/columns/poteto-fyi-site/prompts/*.md（39 条专栏提示词）
 *      每条含中文对照翻译（`## 中文提示词（对照翻译）`）与英文原版（`## 原版英文提示词（逐字）`，
 *      3 篇长帖取 `## 完整英文原帖`）。
 *   2. docs[] — docs/md/wiki/sources 与 docs/md/guide/ai 里采集到的土豆姐提示词相关文章。
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const PROMPT_DIR = path.join(ROOT, 'docs/md/columns/poteto-fyi-site/prompts')
const OUT_FILE = path.join(ROOT, 'docs/.vitepress/generated/poteto-prompts.json')

/** 采集文章候选目录：知识库 wiki 与指南里的 AI 专栏 */
const DOC_DIRS = ['docs/md/wiki/sources', 'docs/md/guide/ai']
/** 判定「这篇文章与土豆姐提示词相关」：标题/路径命中主题词，且正文提到 poteto / 土豆姐 / Lauren */
const TOPIC_RE = /土豆姐|poteto|lauren|许愿|妄想|wish|ambition|delusional|100x|提示词|咒语|audit/i
const MENTION_RE = /poteto|土豆姐|lauren/i

function read(relOrAbs) {
  const full = path.isAbsolute(relOrAbs) ? relOrAbs : path.join(ROOT, relOrAbs)
  if (!fs.existsSync(full)) return ''
  return fs.readFileSync(full, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n')
}

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/)
  const out = {}
  if (!m) return out
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/)
    if (!kv) continue
    out[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '')
  }
  return out
}

/** 取某个二级标题下的第一个围栏代码块 */
function codeBlockAfter(text, heading) {
  const idx = text.indexOf(heading)
  if (idx < 0) return ''
  const rest = text.slice(idx + heading.length)
  const m = rest.match(/```[a-z]*\n([\s\S]*?)```/)
  return m ? m[1].trim() : ''
}

/** 取某个二级标题下的正文（到下一个二级标题为止） */
function sectionText(text, heading) {
  const idx = text.indexOf(heading)
  if (idx < 0) return ''
  const rest = text.slice(idx + heading.length)
  const end = rest.search(/^##\s/m)
  return (end < 0 ? rest : rest.slice(0, end)).trim()
}

/** H1 之后的第一段引用块（摘要） */
function leadQuote(text) {
  const m = text.match(/^>\s*(.+)$/m)
  return m ? m[1].trim() : ''
}

/** poteto.fyi 的 slug 转成可读英文标题 */
function titleFromSlug(slug) {
  const s = slug.replace(/-/g, ' ').trim()
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function buildPrompts() {
  if (!fs.existsSync(PROMPT_DIR)) return []
  const items = []
  for (const file of fs.readdirSync(PROMPT_DIR).filter((f) => f.endsWith('.md')).sort()) {
    const slug = file.replace(/\.md$/, '')
    const text = read(path.join(PROMPT_DIR, file))
    const fm = frontmatter(text)
    const promptEn = codeBlockAfter(text, '## 原版英文提示词（逐字）') || codeBlockAfter(text, '## 完整英文原帖')
    const promptZh = codeBlockAfter(text, '## 中文提示词（对照翻译）')
    if (!promptEn || !promptZh) continue
    items.push({
      slug,
      titleZh: fm.title || slug,
      titleEn: titleFromSlug(slug),
      summaryZh: leadQuote(text),
      promptZh,
      promptEn,
      scene: sectionText(text, '## 适用场景'),
      insight: sectionText(text, '## 核心洞察'),
      url: fm.url || '',
      date: fm.date || '',
      kind: text.includes('## 原版英文提示词（逐字）') ? 'prompt' : 'post',
      docUrl: `/md/columns/poteto-fyi-site/prompts/${slug}`,
    })
  }
  return items
}

function buildDocs() {
  const out = []
  for (const dir of DOC_DIRS) {
    const full = path.join(ROOT, dir)
    if (!fs.existsSync(full)) continue
    for (const file of fs.readdirSync(full).filter((f) => f.endsWith('.md')).sort()) {
      const rel = `${dir}/${file}`
      const text = read(rel)
      if (!text) continue
      const fm = frontmatter(text)
      const title = fm.title || ''
      const slug = file.replace(/\.md$/, '')
      if (!TOPIC_RE.test(title) && !TOPIC_RE.test(slug)) continue
      if (!MENTION_RE.test(text)) continue
      out.push({
        slug,
        title,
        summary: leadQuote(text),
        date: fm.date || '',
        author: fm.author || '',
        source: fm.source || '',
        url: fm.url || '',
        docUrl: `/md/${rel.replace(/^docs\/md\//, '').replace(/\.md$/, '')}`,
      })
    }
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

const prompts = buildPrompts()
const docs = buildDocs()
const payload = {
  count: { prompts: prompts.length, docs: docs.length },
  prompts,
  docs,
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 0), 'utf8')
console.log(`[build-poteto-prompts] prompts=${prompts.length} docs=${docs.length} -> ${path.relative(ROOT, OUT_FILE)}`)
