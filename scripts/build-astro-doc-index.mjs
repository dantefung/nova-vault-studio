/**
 * build-astro-doc-index.mjs
 *
 * 生成 astro-app/src/generated/doc-index.json：全站文档路径清单。
 *
 * 用途：wikilink 解析。
 * 站内有 4000+ 处 `[[concepts/xxx]]` 形式的 wikilink，其中一部分指向
 * 不存在的文件（历史上遗留）。构建时如果不做存在性判断，这些链接会变成死链。
 *
 * 判定规则：
 *   - 目标存在 -> 渲染成站内链接
 *   - 目标不存在 -> 保留为纯文本（与 VitePress 时期行为一致，
 *     VitePress 不支持 wikilink，原样显示 [[xxx]]）
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs/md')
const OUT_DIR = path.join(ROOT, 'astro-app/src/generated')
const OUT_FILE = path.join(OUT_DIR, 'doc-index.json')
const BACKLINKS_FILE = path.join(OUT_DIR, 'backlinks.json')
const MAX_BACKLINKS_PER_TARGET = 24

const WIKI_LINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g
const MD_LINK_RE = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g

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
  resources: '资源中心',
  prompts: '提示词',
  personal: '个人',
}

/** 全部文档的 id（相对 docs/md，不含扩展名） */
const ids = new Set()
/** 二次遍历提取标题与反向链接的轻量元信息 */
const docs = []

function extractTitle(fm, body, id) {
  const m = fm.match(/^title:\s*(.*)$/m)
  if (m) {
    const val = m[1].trim().replace(/^["']|["']$/g, '')
    if (val) return val
  }
  const h1 = body.match(/^#\s+(.+)$/m)
  if (h1) return h1[1].trim()
  return id.split('/').pop() || id
}

function idToUrl(id) {
  return `/md/${id}`.replace(/\/index$/, '/')
}

function stripCode(body) {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
}

function resolveRelativePath(baseUrl, relHref) {
  const isIndex = baseUrl.endsWith('/')
  const baseDir = isIndex
    ? baseUrl.replace(/\/+$/, '')
    : baseUrl.replace(/\/+$/, '').split('/').slice(0, -1).join('/')
  const segs = `${baseDir}/${relHref}`.split('/')
  const out = []
  for (const s of segs) {
    if (s === '' || s === '.') continue
    if (s === '..') {
      out.pop()
      continue
    }
    out.push(s)
  }
  return out.join('/')
}

function resolveWikilink(target, currentUrl) {
  const clean = target.trim().replace(/#.*$/, '').replace(/\.md$/, '')
  if (!clean || /^@/.test(clean)) return null

  const candidates = []
  if (clean.startsWith('./') || clean.startsWith('../')) {
    const currentDir = currentUrl.replace(/^\/md\//, '').replace(/\/+$/, '')
    const baseDir = currentUrl.endsWith('/')
      ? currentDir
      : currentDir.split('/').slice(0, -1).join('/')
    const segs = `${baseDir}/${clean}`.split('/')
    const out = []
    for (const s of segs) {
      if (s === '' || s === '.') continue
      if (s === '..') {
        out.pop()
        continue
      }
      out.push(s)
    }
    candidates.push(out.join('/'))
  } else {
    candidates.push(`wiki/${clean}`)
  }

  for (const id of candidates) {
    const normalized = id.replace(/\/index$/, '')
    if (ids.has(id)) return idToUrl(id)
    if (ids.has(normalized)) return idToUrl(normalized)
    if (ids.has(`${normalized}/index`)) return idToUrl(`${normalized}/index`)
  }
  return null
}

function resolveInternalUrl(href, currentUrl) {
  if (!href) return null
  let clean = href.trim().replace(/[?#].*$/, '')
  if (!clean || /^[a-z]+:/i.test(clean)) return null
  try {
    clean = decodeURIComponent(clean)
  } catch {
    /* keep raw */
  }

  let targetId = null
  if (clean.startsWith('/md/')) {
    targetId = clean.replace(/^\/md\//, '').replace(/\/+$/, '').replace(/\.md$/, '')
  } else if (clean.endsWith('.md') && !clean.startsWith('/')) {
    const resolved = resolveRelativePath(currentUrl, clean)
    targetId = resolved.replace(/^md\//, '').replace(/\/+$/, '').replace(/\.md$/, '')
  } else {
    return null
  }

  if (!targetId) return null
  if (ids.has(targetId)) return idToUrl(targetId)
  if (ids.has(`${targetId}/index`)) return idToUrl(`${targetId}/index`)
  return null
}

function walk(dir, rel = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const full = path.join(dir, entry.name)
    const relPath = rel ? path.join(rel, entry.name) : entry.name
    if (entry.isDirectory()) {
      walk(full, relPath)
    } else if (entry.name.endsWith('.md')) {
      const id = relPath.split(path.sep).join('/').replace(/\.md$/, '')
      ids.add(id)
      const raw = fs.readFileSync(full, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
      const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?/)
      const fm = fmMatch ? fmMatch[1] : ''
      const body = fmMatch ? raw.slice(fmMatch[0].length) : raw
      const section = id.split('/')[0] ?? ''
      docs.push({
        id,
        url: idToUrl(id),
        title: extractTitle(fm, body, id),
        section: SECTION_LABELS[section] ?? section,
        body,
      })
    }
  }
}

walk(SRC)

// 提取反向链接（仅保留真实存在的目标，去重、排除自链）
const backlinksMap = new Map()
for (const doc of docs) {
  const cleanBody = stripCode(doc.body)
  const targets = new Set()

  WIKI_LINK_RE.lastIndex = 0
  let m
  while ((m = WIKI_LINK_RE.exec(cleanBody)) !== null) {
    const targetUrl = resolveWikilink(m[1], doc.url)
    if (targetUrl && targetUrl !== doc.url) targets.add(targetUrl)
  }

  MD_LINK_RE.lastIndex = 0
  while ((m = MD_LINK_RE.exec(cleanBody)) !== null) {
    const targetUrl = resolveInternalUrl(m[1], doc.url)
    if (targetUrl && targetUrl !== doc.url) targets.add(targetUrl)
  }

  for (const targetUrl of targets) {
    let list = backlinksMap.get(targetUrl)
    if (!list) {
      list = new Map()
      backlinksMap.set(targetUrl, list)
    }
    if (!list.has(doc.url)) {
      list.set(doc.url, { title: doc.title, url: doc.url, section: doc.section })
    }
  }
}

const backlinks = {}
for (const [targetUrl, sourceMap] of backlinksMap.entries()) {
  const sorted = Array.from(sourceMap.values()).sort((a, b) =>
    a.title.localeCompare(b.title, 'zh-Hans-CN')
  )
  backlinks[targetUrl] = sorted.slice(0, MAX_BACKLINKS_PER_TARGET)
}

const payload = { ids: Array.from(ids).sort() }
fs.mkdirSync(OUT_DIR, { recursive: true })
fs.writeFileSync(OUT_FILE, JSON.stringify(payload), 'utf8')
fs.writeFileSync(BACKLINKS_FILE, JSON.stringify(backlinks), 'utf8')

console.log(
  `[build-astro-doc-index] ${payload.ids.length} 篇文档 -> ${path.relative(ROOT, OUT_FILE)}; ` +
    `${Object.keys(backlinks).length} 篇拥有反向链接 -> ${path.relative(ROOT, BACKLINKS_FILE)}`
)
