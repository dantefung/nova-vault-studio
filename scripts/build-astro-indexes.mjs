/**
 * build-astro-indexes.mjs
 *
 * 单趟扫描 docs/md/，一次生成全站 4 份构建索引：
 *   1. astro-app/src/generated/doc-index.json
 *   2. astro-app/src/generated/backlinks.json
 *   3. astro-app/src/generated/direct-pdfs.json（供 copy-assets.mjs 零扫描复用）
 *   4. astro-app/public/search-index.json + search-body.000..00N.json
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs/md')
const GEN_DIR = path.join(ROOT, 'astro-app/src/generated')
const PUB_DIR = path.join(ROOT, 'astro-app/public')
const MAX_BACKLINKS_PER_TARGET = 24
const BODY_SEG_SIZE = 500

const WIKI_LINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g
const MD_LINK_RE = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
const PDF_LINK_RE = /\]\(((?:\.{1,2}\/)?[^)\s#:]*?\.pdf)(#[^)]*)?\)/g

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

function idToUrl(id) {
  return `/md/${id}`.replace(/\/index$/, '/')
}

function frontmatterValue(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : ''
}

function stripCode(body) {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
}

function resolveSegments(baseDir, rel) {
  const out = []
  for (const s of `${baseDir}/${rel}`.split('/')) {
    if (!s || s === '.') continue
    if (s === '..') out.pop()
    else out.push(s)
  }
  return out.join('/')
}

function resolveRelativePath(baseUrl, relHref) {
  const isIndex = baseUrl.endsWith('/')
  const trimmed = baseUrl.replace(/\/+$/, '')
  const baseDir = isIndex ? trimmed : trimmed.split('/').slice(0, -1).join('/')
  return resolveSegments(baseDir, relHref)
}

export function resolveWikilink(target, currentUrl, ids) {
  const clean = target.trim().replace(/#.*$/, '').replace(/\.md$/, '')
  if (!clean || /^@/.test(clean)) return null

  const candidate =
    clean.startsWith('./') || clean.startsWith('../')
      ? (() => {
          const cur = currentUrl.replace(/^\/md\//, '').replace(/\/+$/, '')
          const base = currentUrl.endsWith('/') ? cur : cur.split('/').slice(0, -1).join('/')
          return resolveSegments(base, clean)
        })()
      : `wiki/${clean}`

  const normalized = candidate.replace(/\/index$/, '')
  if (ids.has(candidate)) return idToUrl(candidate)
  if (ids.has(normalized)) return idToUrl(normalized)
  if (ids.has(`${normalized}/index`)) return idToUrl(`${normalized}/index`)
  return null
}

export function resolveInternalUrl(href, currentUrl, ids) {
  if (!href) return null
  let clean = href.trim().replace(/[?#].*$/, '')
  if (!clean || /^[a-z]+:/i.test(clean)) return null
  try {
    clean = decodeURIComponent(clean)
  } catch {}

  let targetId = null
  if (clean.startsWith('/md/')) {
    targetId = clean.replace(/^\/md\//, '').replace(/\/+$/, '').replace(/\.md$/, '')
  } else if (clean.endsWith('.md') && !clean.startsWith('/')) {
    targetId = resolveRelativePath(currentUrl, clean)
      .replace(/^md\//, '')
      .replace(/\/+$/, '')
      .replace(/\.md$/, '')
  } else {
    return null
  }
  if (!targetId) return null
  if (ids.has(targetId)) return idToUrl(targetId)
  if (ids.has(`${targetId}/index`)) return idToUrl(`${targetId}/index`)
  return null
}

export function extractExcerpt(body) {
  const out = []
  let inCode = false
  for (const raw of body.split('\n')) {
    const line = raw.trim()
    if (line.startsWith('```') || line.startsWith('~~~')) {
      inCode = !inCode
      continue
    }
    if (inCode) continue
    if (!line) {
      if (out.length) break
      continue
    }
    if (/^(#|---|\||>|!\[|<|:::\s*\w*)/.test(line)) continue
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

export function extractDate(fm) {
  const raw = frontmatterValue(fm, 'date')
  if (!raw) return ''
  const iso = raw.match(/^(\d{4}-\d{2}-\d{2})/)
  if (iso) return iso[1]
  const zh = raw.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日/)
  return zh ? `${zh[1]}-${zh[2].padStart(2, '0')}-${zh[3].padStart(2, '0')}` : ''
}

export function extractPlainText(body) {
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

export function buildAllIndexes() {
  const ids = new Set()
  const docs = []
  const searchEntries = []
  const directPdfs = new Set()

  const walk = (dir, rel = '') => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue
      const full = path.join(dir, entry.name)
      const relPath = rel ? path.join(rel, entry.name) : entry.name
      if (entry.isDirectory()) {
        walk(full, relPath)
        continue
      }
      if (!entry.name.endsWith('.md')) continue

      const normRel = relPath.split(path.sep).join('/')
      const id = normRel.replace(/\.md$/, '')
      ids.add(id)

      const raw = fs.readFileSync(full, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
      const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?/)
      const fm = fmMatch ? fmMatch[1] : ''
      const body = fmMatch ? raw.slice(fmMatch[0].length) : raw
      const section = id.split('/')[0] ?? ''
      const url = idToUrl(id)
      const title =
        frontmatterValue(fm, 'title') ||
        body.match(/^#\s+(.+)$/m)?.[1]?.trim() ||
        id.split('/').pop() ||
        id

      docs.push({ id, url, title, section: SECTION_LABELS[section] ?? section, body })

      if (body.includes('.pdf')) {
        const dirOf = path.dirname(normRel)
        PDF_LINK_RE.lastIndex = 0
        let pm
        while ((pm = PDF_LINK_RE.exec(body)) !== null) {
          directPdfs.add(resolveSegments(dirOf, pm[1]))
        }
      }

      if (!/(^|\/)index$/.test(id)) {
        searchEntries.push({
          t: title,
          u: `/md/${id.replace(/\/index$/, '')}`,
          d: frontmatterValue(fm, 'description') || extractExcerpt(body),
          c: section === 'resources' || section === 'prompts' || section === 'personal' ? '' : (SECTION_LABELS[section] ?? ''),
          dt: extractDate(fm),
          x: extractPlainText(body),
        })
      }
    }
  }

  walk(SRC)

  // 提取反向链接（单次遍历 docs，复用已读入内存的 body）
  const backlinksMap = new Map()
  for (const doc of docs) {
    const hasWiki = doc.body.includes('[[')
    const hasMdLink = doc.body.includes('](')
    if (!hasWiki && !hasMdLink) continue
    const cleanBody = stripCode(doc.body)
    const targets = new Set()

    if (hasWiki) {
      WIKI_LINK_RE.lastIndex = 0
      let m
      while ((m = WIKI_LINK_RE.exec(cleanBody)) !== null) {
        const t = resolveWikilink(m[1], doc.url, ids)
        if (t && t !== doc.url) targets.add(t)
      }
    }
    if (hasMdLink) {
      MD_LINK_RE.lastIndex = 0
      let m
      while ((m = MD_LINK_RE.exec(cleanBody)) !== null) {
        const t = resolveInternalUrl(m[1], doc.url, ids)
        if (t && t !== doc.url) targets.add(t)
      }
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
    backlinks[targetUrl] = Array.from(sourceMap.values())
      .sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'))
      .slice(0, MAX_BACKLINKS_PER_TARGET)
  }

  fs.mkdirSync(GEN_DIR, { recursive: true })
  fs.mkdirSync(PUB_DIR, { recursive: true })

  const sortedIds = Array.from(ids).sort()
  fs.writeFileSync(path.join(GEN_DIR, 'doc-index.json'), JSON.stringify({ ids: sortedIds }), 'utf8')
  fs.writeFileSync(path.join(GEN_DIR, 'backlinks.json'), JSON.stringify(backlinks), 'utf8')
  fs.writeFileSync(
    path.join(GEN_DIR, 'direct-pdfs.json'),
    JSON.stringify(Array.from(directPdfs).sort()),
    'utf8'
  )

  const meta = searchEntries.map(({ t, u, d, c, dt }) => ({ t, u, d, c, dt }))
  fs.writeFileSync(path.join(PUB_DIR, 'search-index.json'), JSON.stringify(meta), 'utf8')

  let segCount = 0
  for (let i = 0; i < searchEntries.length; i += BODY_SEG_SIZE) {
    const bodies = searchEntries
      .slice(i, i + BODY_SEG_SIZE)
      .map((e) => (e.x || '').replace(/\n/g, ' '))
      .join('\n')
    fs.writeFileSync(
      path.join(PUB_DIR, `search-body.${String(segCount).padStart(3, '0')}.json`),
      JSON.stringify(bodies),
      'utf8'
    )
    segCount++
  }

  console.log(
    `[build-astro-indexes] ${sortedIds.length} docs, ${Object.keys(backlinks).length} backlinked, ` +
      `${directPdfs.size} direct PDFs, ${meta.length} search entries (${segCount} body segs)`
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildAllIndexes()
}
