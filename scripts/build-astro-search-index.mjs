/**
 * build-astro-search-index.mjs
 *
 * 生成站内搜索索引（两个文件，客户端按需加载）：
 *   - astro-app/public/search-index.json  元数据：标题 / 链接 / 摘要 / 分类
 *   - astro-app/public/search-body.json   正文纯文本，与元数据数组一一对应
 *
 * 与 VitePress 时期的 minisearch 全量索引相比：
 *   - 构建期不渲染页面（VitePress 要渲染 3999 篇才能建索引，
 *     这正是 Vercel 构建内存压力大、需要 partial 降级的原因）
 *   - 正文走 substring 匹配，命中语义与用户直觉一致：
 *     搜「混响营销」就能命中正文里写「混响营销」的文章，
 *     不需要用户先猜对分词边界
 *   - 元数据先到，先出标题/摘要/分类命中；正文文件在后台继续加载
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs/md')
const OUT_DIR = path.join(ROOT, 'astro-app/public')
const OUT_FILE = path.join(OUT_DIR, 'search-index.json')

/** 分类名（与侧边栏一致） */
const SECTION_LABELS = {
  guide: '指南',
  wiki: '知识库',
  columns: '专栏',
  books: '书籍',
  business: '商业',
  tutorial: '教程',
  agi: 'AGI',
  slides: '幻灯片',
  sitelog: '站点日志',
  blog: '博客',
}

/** 从正文里取一段可读的摘要 */
function extractExcerpt(body) {
  const lines = body.split('\n')
  const out = []
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) {
      if (out.length) break
      continue
    }
    if (line.startsWith('#')) continue
    if (line.startsWith('```')) continue
    if (line.startsWith('---')) continue
    if (line.startsWith('|')) continue
    if (line.startsWith('>')) continue
    if (line.startsWith('![')) continue
    if (line.startsWith('<')) continue
    if (/^:::\s*\w*/.test(line)) continue
    // 去掉 markdown 行内标记
    const text = line
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/[*_`~]/g, '')
      .trim()
    if (!text) continue
    out.push(text)
    if (out.join(' ').length > 140) break
  }
  return out.join(' ').slice(0, 140)
}

function extractDate(fm) {
  const raw = frontmatterValue(fm, 'date')
  if (!raw) return ''
  const iso = raw.match(/^(\d{4}-\d{2}-\d{2})/)
  if (iso) return iso[1]
  const zh = raw.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日/)
  if (zh) {
    return `${zh[1]}-${zh[2].padStart(2, '0')}-${zh[3].padStart(2, '0')}`
  }
  return ''
}

/**
 * 正文纯文本：用于全文检索。
 * 去掉代码块、图片、链接地址、HTML 标签与 markdown 标记，
 * 只留下可读文字——客户端按 substring 直接匹配，不需要分词。
 */
function extractPlainText(body) {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\s*[>|+*-]\s*/gm, '')
    .replace(/[*_~`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function frontmatterValue(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))
  if (!m) return ''
  return m[1].trim().replace(/^["']|["']$/g, '')
}

const entries = []

function walk(dir, rel = '') {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (item.name.startsWith('.')) continue
    const full = path.join(dir, item.name)
    const relPath = rel ? path.join(rel, item.name) : item.name
    if (item.isDirectory()) {
      walk(full, relPath)
      continue
    }
    if (!item.name.endsWith('.md')) continue

    const raw = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n')
    const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n/)
    const fm = fmMatch ? fmMatch[1] : ''
    const body = fmMatch ? raw.slice(fmMatch[0].length) : raw

    const id = relPath.split(path.sep).join('/').replace(/\.md$/, '')
    const section = id.split('/')[0] ?? ''

    // 目录页（index.md）不入索引，避免搜到一堆空壳
    if (/(^|\/)index$/.test(id)) continue

    const title =
      frontmatterValue(fm, 'title') ||
      body.match(/^#\s+(.+)$/m)?.[1]?.trim() ||
      id.split('/').pop() ||
      id

    const url = `/md/${id.replace(/\/index$/, '')}`

    entries.push({
      t: title,
      u: url,
      d: frontmatterValue(fm, 'description') || extractExcerpt(body),
      c: SECTION_LABELS[section] ?? '',
      dt: extractDate(fm),
      x: extractPlainText(body),
    })
  }
}

walk(SRC)

fs.mkdirSync(OUT_DIR, { recursive: true })

// 元数据文件：标题 / 链接 / 摘要 / 分类 / 日期（无 body）
const meta = entries.map((e) => ({
  t: e.t,
  u: e.u,
  d: e.d,
  c: e.c,
  dt: e.dt,
}))
fs.writeFileSync(path.join(OUT_DIR, 'search-index.json'), JSON.stringify(meta), 'utf8')

// 正文文件：按 500 条拆分成小文件，前端按 index 范围加载
// 每个文档压成一行（去内部换行），客户端 split('\n') 即得文档列表
// 注意：从 entries 取 x（meta 不保留正文），meta 与 entries 索引一致
const BODY_SEG_SIZE = 500
const bodySegments = []
for (let i = 0; i < entries.length; i += BODY_SEG_SIZE) {
  const chunk = entries.slice(i, i + BODY_SEG_SIZE)
  const bodies = chunk.map((e) => (e.x || '').replace(/\n/g, ' ')).join('\n')
  bodySegments.push(bodies)
  fs.writeFileSync(
    path.join(OUT_DIR, `search-body.${String(i / BODY_SEG_SIZE).padStart(3, '0')}.json`),
    JSON.stringify(bodies),
    'utf8'
  )
}

console.log(
  `[build-astro-search-index] ${entries.length} 条索引 -> ` +
    `${path.relative(ROOT, path.join(OUT_DIR, 'search-index.json'))} ` +
    `+ ${bodySegments.length} body segments`
)
