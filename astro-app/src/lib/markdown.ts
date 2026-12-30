import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import { visit } from 'unist-util-visit'
import hljs from 'highlight.js/lib/core'

import bash from 'highlight.js/lib/languages/bash'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import csharp from 'highlight.js/lib/languages/csharp'
import css from 'highlight.js/lib/languages/css'
import diff from 'highlight.js/lib/languages/diff'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import go from 'highlight.js/lib/languages/go'
import graphql from 'highlight.js/lib/languages/graphql'
import http from 'highlight.js/lib/languages/http'
import ini from 'highlight.js/lib/languages/ini'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import kotlin from 'highlight.js/lib/languages/kotlin'
import lisp from 'highlight.js/lib/languages/lisp'
import lua from 'highlight.js/lib/languages/lua'
import markdownLang from 'highlight.js/lib/languages/markdown'
import nginx from 'highlight.js/lib/languages/nginx'
import php from 'highlight.js/lib/languages/php'
import powershell from 'highlight.js/lib/languages/powershell'
import python from 'highlight.js/lib/languages/python'
import ruby from 'highlight.js/lib/languages/ruby'
import rust from 'highlight.js/lib/languages/rust'
import scss from 'highlight.js/lib/languages/scss'
import sql from 'highlight.js/lib/languages/sql'
import swift from 'highlight.js/lib/languages/swift'
import typescript from 'highlight.js/lib/languages/typescript'
import vim from 'highlight.js/lib/languages/vim'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'

const HLJS_LANGS: [string, any, string[]?][] = [
  ['bash', bash, ['sh', 'shell', 'zsh', 'console']],
  ['c', c],
  ['cpp', cpp, ['c++']],
  ['csharp', csharp, ['cs']],
  ['css', css],
  ['diff', diff],
  ['dockerfile', dockerfile, ['docker']],
  ['go', go, ['golang']],
  ['graphql', graphql],
  ['http', http],
  ['ini', ini, ['toml', 'env']],
  ['java', java],
  ['javascript', javascript, ['js', 'jsx', 'mjs', 'cjs']],
  ['json', json, ['json5', 'jsonc']],
  ['kotlin', kotlin],
  ['lisp', lisp],
  ['lua', lua],
  ['markdown', markdownLang, ['md']],
  ['nginx', nginx],
  ['php', php],
  ['powershell', powershell, ['ps1']],
  ['python', python, ['py']],
  ['ruby', ruby],
  ['rust', rust, ['rs']],
  ['scss', scss],
  ['sql', sql],
  ['swift', swift],
  ['typescript', typescript, ['ts', 'tsx']],
  ['vim', vim],
  ['xml', xml, ['html', 'svg']],
  ['yaml', yaml, ['yml']],
]
for (const [name, def, aliases] of HLJS_LANGS) {
  hljs.registerLanguage(name, def)
  if (aliases) hljs.registerAliases(aliases, { languageName: name })
}

export interface DocHeading {
  depth: number
  text: string
  slug: string
}

export interface RenderedDocument {
  html: string
  headings: DocHeading[]
  wordCount: number
  readingMinutes: number
  excerpt: string
}

interface MdCtx {
  currentUrl: string
  headings: DocHeading[]
  docIds: Set<string>
}

const PIPELINE_VERSION = 'v2'
const WIKI_LINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g
const COMPONENT_MAP: Record<string, string> = {
  PdfViewer: 'pdf-viewer',
  HtmlViewer: 'html-viewer',
  PdfList: 'pdf-list',
}
const LANG_LABELS: Record<string, string> = {
  ts: 'TypeScript', typescript: 'TypeScript', tsx: 'TSX',
  js: 'JavaScript', javascript: 'JavaScript', jsx: 'JSX', mjs: 'JavaScript', cjs: 'JavaScript',
  sh: 'Bash', bash: 'Bash', zsh: 'Shell', shell: 'Shell', console: 'Shell',
  py: 'Python', python: 'Python', yml: 'YAML', yaml: 'YAML',
  md: 'Markdown', markdown: 'Markdown', json: 'JSON', json5: 'JSON5', jsonc: 'JSONC',
  text: 'Text', plaintext: 'Text', txt: 'Text', html: 'HTML', css: 'CSS', scss: 'SCSS',
  sql: 'SQL', java: 'Java', go: 'Go', golang: 'Go', rs: 'Rust', rust: 'Rust',
  c: 'C', cpp: 'C++', 'c++': 'C++', csharp: 'C#', cs: 'C#', xml: 'XML', svg: 'SVG',
  toml: 'TOML', ini: 'INI', env: 'ENV', powershell: 'PowerShell', ps1: 'PowerShell',
  dockerfile: 'Dockerfile', docker: 'Dockerfile', diff: 'Diff', lisp: 'Lisp',
  nginx: 'Nginx', graphql: 'GraphQL', http: 'HTTP', vue: 'Vue', astro: 'Astro',
  kotlin: 'Kotlin', swift: 'Swift', ruby: 'Ruby', php: 'PHP',
}
const OWN_ORIGINS = ['https://docs.moneylab.ccwu.cc', 'https://vault.moneylab.ccwu.cc']
const GENERIC_ALT_RE = /^(?:image|img|pic|picture|photo|screenshot|figure|fig|插图|图片|配图|截图|示意图|图\s*\d+)[\s_\-\d]*$/i
const IMG_EXT_RE = /\.(?:png|jpe?g|webp|gif|svg|avif|bmp)$/i

function loadDefaultDocIds(): { ids: Set<string>; hash: string } {
  const candidates = [
    new URL('../generated/doc-index.json', import.meta.url),
    path.join(process.cwd(), 'src/generated/doc-index.json'),
  ]
  for (const p of candidates) {
    try {
      const raw = fs.readFileSync(p, 'utf8')
      const parsed = JSON.parse(raw) as { ids?: string[] }
      const ids = new Set(Array.isArray(parsed.ids) ? parsed.ids : [])
      const hash = crypto.createHash('md5').update(raw).digest('hex').slice(0, 12)
      return { ids, hash }
    } catch {}
  }
  return { ids: new Set(), hash: 'empty' }
}

const DEFAULT_DOC_INDEX = loadDefaultDocIds()

const escapeAttr = (s: string) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const formatLangLabel = (lang: string) => (lang ? (LANG_LABELS[lang.toLowerCase()] ?? lang) : 'Code')

function nodeText(node: any): string {
  if (!node) return ''
  if (node.type === 'text') return node.value || ''
  if (!Array.isArray(node.children)) return ''
  return node.children
    .filter((c: any) => !(Array.isArray(c?.properties?.className) && c.properties.className.includes('vp-heading-anchor')))
    .map(nodeText)
    .join('')
}

export function resolveRelative(baseUrl: string, url: string): string {
  const trimmed = baseUrl.replace(/\/+$/, '')
  const baseDir = baseUrl.endsWith('/') ? trimmed : trimmed.split('/').slice(0, -1).join('/')
  const out: string[] = []
  for (const seg of `${baseDir}/${url}`.split('/')) {
    if (!seg || seg === '.') continue
    if (seg === '..') out.pop()
    else out.push(seg)
  }
  return out.join('/')
}

export function resolveWikilink(target: string, currentUrl: string, docIds: Set<string> = DEFAULT_DOC_INDEX.ids): string | null {
  const clean = target.trim().replace(/#.*$/, '').replace(/\.md$/, '')
  if (!clean || /^@/.test(clean)) return null
  const candidate =
    clean.startsWith('./') || clean.startsWith('../')
      ? (() => {
          const cur = currentUrl.replace(/^\/md\//, '').replace(/\/+$/, '')
          const base = currentUrl.endsWith('/') ? cur : cur.split('/').slice(0, -1).join('/')
          const out: string[] = []
          for (const s of `${base}/${clean}`.split('/')) {
            if (!s || s === '.') continue
            if (s === '..') out.pop()
            else out.push(s)
          }
          return out.join('/')
        })()
      : `wiki/${clean}`
  const norm = candidate.replace(/\/index$/, '')
  if (docIds.has(candidate)) return `/md/${candidate}`.replace(/\/index$/, '/')
  if (docIds.has(norm)) return `/md/${norm}`.replace(/\/index$/, '/')
  if (docIds.has(`${norm}/index`)) return `/md/${norm}/`
  return null
}

export function isMeaningfulAlt(alt: string): boolean {
  const s = alt.trim()
  if (s.length < 4 || s.length > 160) return false
  if (IMG_EXT_RE.test(s) || GENERIC_ALT_RE.test(s)) return false
  return !/https?:\/\//i.test(s) && !s.includes('/')
}

export function needsRawHtml(body: string): boolean {
  if (!body) return false
  if (body.includes('markmap')) return true
  if (!body.includes('<')) return false
  const stripped = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '')
    .replace(/`[^`\n]*`/g, '')
  return /<[a-zA-Z!/]/.test(stripped)
}

/* ── Remark plugins (re-entrant via vfile.data) ──────────── */

const wikilinkPlugin = () => (tree: any, file: any) => {
  const { currentUrl = '', docIds = DEFAULT_DOC_INDEX.ids } = (file.data || {}) as MdCtx
  visit(tree, 'text', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined || !node.value?.includes('[[')) return
    const value: string = node.value
    const children: any[] = []
    let last = 0
    let matched = false
    WIKI_LINK_RE.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = WIKI_LINK_RE.exec(value)) !== null) {
      const href = resolveWikilink(m[1], currentUrl, docIds)
      if (!href) continue
      matched = true
      if (m.index > last) children.push({ type: 'text', value: value.slice(last, m.index) })
      children.push({
        type: 'link',
        url: href,
        title: null,
        data: { hProperties: { className: ['vp-wikilink'] } },
        children: [{ type: 'text', value: (m[2] ?? m[1]).trim() }],
      })
      last = m.index + m[0].length
    }
    if (!matched) return
    if (last < value.length) children.push({ type: 'text', value: value.slice(last) })
    parent.children.splice(index, 1, ...children)
    return index + children.length
  })
}

const relativeLinkPlugin = () => (tree: any, file: any) => {
  const currentUrl = (file.data as MdCtx)?.currentUrl || ''
  if (!currentUrl) return
  visit(tree, 'link', (node: any) => {
    const url: string = node.url || ''
    if (!url || url.startsWith('/') || /^[a-z]+:/i.test(url) || url.startsWith('#')) return
    const hashIdx = url.indexOf('#')
    const pathPart = hashIdx >= 0 ? url.slice(0, hashIdx) : url
    const hashPart = hashIdx >= 0 ? url.slice(hashIdx) : ''
    if (!pathPart.endsWith('.md')) return
    node.url = '/' + resolveRelative(currentUrl, pathPart).replace(/\.md$/, '').replace(/\/index$/, '/') + hashPart
  })
}

const imagePathPlugin = () => (tree: any, file: any) => {
  const currentUrl = (file.data as MdCtx)?.currentUrl || ''
  if (!currentUrl) return
  visit(tree, 'image', (node: any) => {
    const url: string = node.url || ''
    if (!url || url.startsWith('/') || /^[a-z]+:/i.test(url) || url.startsWith('#')) return
    node.url = '/' + resolveRelative(currentUrl, url)
  })
}

const mermaidPlugin = () => (tree: any) => {
  visit(tree, 'code', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined || node.lang !== 'mermaid') return
    parent.children[index] = {
      type: 'paragraph',
      data: { hName: 'div', hProperties: { className: 'mermaid' } },
      children: [{ type: 'text', value: node.value }],
    }
  })
}

const markmapPlugin = () => (tree: any) => {
  let seq = 0
  visit(tree, 'code', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined || node.lang !== 'markmap') return
    const params = (node.meta || '').trim()
    const mh = params.match(/height=(\d+)/)
    const height = mh ? Number(mh[1]) : 560
    const isFull = /(?:^|\s)(?:full|width(?:=|-|_)full)(?:\s|$)/.test(params)
    const style = mh ? `height:${height}px` : `min-height:${height}px`
    const cls = `markmap-container${isFull ? ' markmap-full-bleed' : ''}`
    const fixedAttr = mh ? ' data-fixed-height' : ''
    parent.children[index] = {
      type: 'html',
      value: `<div class="${cls}"${fixedAttr} style="${style}"><svg id="mm-${seq++}" class="markmap-svg" data-code="${encodeURIComponent(node.value)}"></svg></div>`,
    }
  })
}

const vitepressComponentPlugin = () => (tree: any) => {
  visit(tree, 'html', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    const m = node.value.trim().match(/^<([A-Z][A-Za-z]*)\b([\s\S]*?)\/?>(?:<\/([A-Z][A-Za-z]*)>)?$/)
    if (!m) return
    const tag = COMPONENT_MAP[m[1]]
    if (!tag) return
    const props: string[] = []
    const attrRe = /(?::)?([\w-]+)\s*=\s*"([^"]*)"/g
    let am: RegExpExecArray | null
    while ((am = attrRe.exec(m[2] || '')) !== null) {
      props.push(`data-${am[1].toLowerCase()}="${am[2]}"`)
    }
    parent.children[index] = { type: 'html', value: `<${tag}${props.length ? ' ' + props.join(' ') : ''}></${tag}>` }
  })
}

const vueBlockPlugin = () => (tree: any) => {
  visit(tree, 'html', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    const value: string = node.value
    if (/^\s*<script setup\b[\s\S]*?<\/script>\s*$/i.test(value)) {
      parent.children[index] = { type: 'text', value: '' }
      return
    }
    const tpl = value.match(/^\s*<template>([\s\S]*?)<\/template>\s*$/i)
    if (tpl) parent.children[index] = { type: 'text', value: tpl[1] }
  })
}

const containerPlugin = () => (tree: any, file: any) => {
  visit(tree, 'paragraph', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    const raw = node.children.length === 1 && node.children[0].type === 'text' ? node.children[0].value : null
    if (raw === null || !raw.startsWith(':::')) return
    const lines = raw.split('\n')
    const m = lines[0].match(/^:::\s*(info|tip|warning|danger|details|raw)\s*(.*)$/)
    if (!m) return
    const bodyLines = lines.slice(1)
    while (bodyLines.length && /^:::\s*$/.test(bodyLines[bodyLines.length - 1].trim())) bodyLines.pop()
    const bodyText = bodyLines.join('\n')
    const children: any[] = []
    if (m[2].trim()) {
      children.push({
        type: 'paragraph',
        data: { hName: 'p', hProperties: { className: 'vp-block-title' } },
        children: [{ type: 'text', value: m[2].trim() }],
      })
    }
    if (bodyText.trim()) {
      const mdast = INLINE_PROCESSOR.parse(bodyText)
      const transformed: any = INLINE_PROCESSOR.runSync(mdast, { value: bodyText, data: file.data })
      children.push(...transformed.children)
    }
    parent.children[index] = {
      type: 'paragraph',
      data: { hName: 'div', hProperties: { className: ['vp-block', m[1]] } },
      children,
    }
  })
}

/* ── Rehype plugins ──────────────────────────────────────── */

const rehypeCodeBlocks = () => (tree: any) => {
  visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined || node.tagName !== 'pre') return
    if (Array.isArray(parent?.properties?.className) && parent.properties.className.includes('vp-code-block')) return
    const codeChild = (node.children || []).find((c: any) => c?.type === 'element' && c.tagName === 'code')
    if (!codeChild) return
    const clsList: string[] = Array.isArray(codeChild.properties?.className)
      ? codeChild.properties.className.map(String)
      : typeof codeChild.properties?.className === 'string'
        ? codeChild.properties.className.split(/\s+/)
        : []
    if (clsList.includes('mermaid') || clsList.includes('markmap-svg')) return

    const langMatch = clsList.find((c) => c.startsWith('language-'))
    const rawLang = langMatch ? langMatch.slice(9).toLowerCase() : ''
    const codeText = nodeText(codeChild)

    let innerCodeNode: any = codeChild
    if (rawLang && codeText.length < 120000 && hljs.getLanguage(rawLang)) {
      try {
        const result = hljs.highlight(codeText, { language: rawLang, ignoreIllegals: true })
        innerCodeNode = { type: 'raw', value: `<code class="hljs language-${escapeAttr(rawLang)}">${result.value}</code>` }
      } catch {}
    }

    const lineCount = codeText.replace(/\n$/, '').split('\n').length
    const collapsible = lineCount >= 28
    const metaChildren: any[] = [
      { type: 'element', tagName: 'span', properties: { className: ['vp-code-lang'] }, children: [{ type: 'text', value: formatLangLabel(rawLang) }] },
    ]
    if (lineCount >= 10) {
      metaChildren.push({ type: 'element', tagName: 'span', properties: { className: ['vp-code-lines'] }, children: [{ type: 'text', value: `${lineCount} 行` }] })
    }

    const children: any[] = [
      {
        type: 'element',
        tagName: 'div',
        properties: { className: ['vp-code-header'] },
        children: [
          { type: 'element', tagName: 'div', properties: { className: ['vp-code-meta'] }, children: metaChildren },
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['vp-code-actions'] },
            children: [
              { type: 'element', tagName: 'button', properties: { type: 'button', className: ['vp-code-wrap-btn'], 'aria-pressed': 'false', 'aria-label': '切换代码自动换行' }, children: [{ type: 'text', value: '换行' }] },
              { type: 'element', tagName: 'button', properties: { type: 'button', className: ['vp-code-copy'], 'aria-label': '复制代码' }, children: [{ type: 'text', value: '复制' }] },
            ],
          },
        ],
      },
      { type: 'element', tagName: 'pre', properties: { className: ['vp-code'] }, children: [innerCodeNode] },
    ]
    if (collapsible) {
      children.push({
        type: 'element',
        tagName: 'button',
        properties: { type: 'button', className: ['vp-code-expand-btn'], 'aria-expanded': 'false', 'data-lines': String(lineCount) },
        children: [{ type: 'text', value: `展开全部 ${lineCount} 行 ▾` }],
      })
    }

    parent.children[index] = {
      type: 'element',
      tagName: 'div',
      properties: { className: collapsible ? ['vp-code-block', 'is-collapsible', 'is-collapsed'] : ['vp-code-block'], 'data-lang': rawLang || 'text' },
      children,
    }
  })
}

const rehypeHeadingsPlugin = () => (tree: any, file: any) => {
  const headings: DocHeading[] = (file.data as MdCtx)?.headings || []
  visit(tree, 'element', (node: any) => {
    const tag = node.tagName
    if (tag !== 'h2' && tag !== 'h3' && tag !== 'h4') return
    const id = typeof node.properties?.id === 'string' ? node.properties.id : ''
    const text = nodeText(node).trim()
    if (!id || !text) return
    headings.push({ depth: Number(tag[1]), text, slug: id })
    if (!Array.isArray(node.children)) node.children = []
    node.children.push({
      type: 'element',
      tagName: 'a',
      properties: { className: ['vp-heading-anchor'], href: `#${id}`, 'aria-label': `复制章节链接：${text}`, 'data-anchor-link': '' },
      children: [{ type: 'text', value: '#' }],
    })
  })
}

const rehypeTableWrap = () => (tree: any) => {
  visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined || node.tagName !== 'table') return
    if (Array.isArray(parent?.properties?.className) && parent.properties.className.includes('vp-table-wrap')) return
    parent.children[index] = { type: 'element', tagName: 'div', properties: { className: ['vp-table-wrap'] }, children: [node] }
    return index + 1
  })
}

const rehypeEnhanceMedia = () => (tree: any) => {
  visit(tree, 'element', (node: any) => {
    if (node.tagName !== 'img') return
    node.properties ||= {}
    node.properties.loading ||= 'lazy'
    node.properties.decoding ||= 'async'
  })
  visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined || node.tagName !== 'p') return
    const nonEmpty = (node.children || []).filter((c: any) => !(c.type === 'text' && !String(c.value || '').trim()))
    if (nonEmpty.length !== 1 || nonEmpty[0].type !== 'element' || nonEmpty[0].tagName !== 'img') return
    const alt = String(nonEmpty[0].properties?.alt || '').trim()
    if (!isMeaningfulAlt(alt)) return
    parent.children[index] = {
      type: 'element',
      tagName: 'figure',
      properties: { className: ['vp-figure'] },
      children: [nonEmpty[0], { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: alt }] }],
    }
  })
}

const rehypeExternalLinks = () => (tree: any) => {
  visit(tree, 'element', (node: any) => {
    if (node.tagName !== 'a') return
    const href = typeof node.properties?.href === 'string' ? node.properties.href : ''
    if (!/^https?:\/\//i.test(href) || OWN_ORIGINS.some((o) => href.startsWith(o))) return
    node.properties.target = '_blank'
    node.properties.rel = 'noopener noreferrer'
    const ex = node.properties.className
    if (Array.isArray(ex)) {
      if (!ex.includes('vp-ext-link')) ex.push('vp-ext-link')
    } else node.properties.className = typeof ex === 'string' ? [ex, 'vp-ext-link'] : ['vp-ext-link']
  })
}

/* ── Frozen shared unified processors (2× faster, zero alloc) */

const INLINE_PROCESSOR = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(wikilinkPlugin)
  .use(relativeLinkPlugin)
  .use(imagePathPlugin)
  .use(mermaidPlugin)
  .use(markmapPlugin)
  .use(vitepressComponentPlugin)
  .use(vueBlockPlugin)
  .freeze()

function makeDocProcessor(withRaw: boolean) {
  let p: any = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(wikilinkPlugin)
    .use(relativeLinkPlugin)
    .use(imagePathPlugin)
    .use(mermaidPlugin)
    .use(markmapPlugin)
    .use(vitepressComponentPlugin)
    .use(vueBlockPlugin)
    .use(containerPlugin)
    .use(remarkRehype, { allowDangerousHtml: true })
  if (withRaw) p = p.use(rehypeRaw)
  return p
    .use(rehypeCodeBlocks)
    .use(rehypeTableWrap)
    .use(rehypeEnhanceMedia)
    .use(rehypeExternalLinks)
    .use(rehypeSlug)
    .use(rehypeHeadingsPlugin)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .freeze()
}

const FAST_PROCESSOR = makeDocProcessor(false)
const RAW_PROCESSOR = makeDocProcessor(true)

/* ── Stats & Excerpt ─────────────────────────────────────── */

export function countWords(body: string): { wordCount: number; readingMinutes: number } {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
  const cjk = (plain.match(/[\u3400-\u9fff\u3040-\u30ff]/g) || []).length
  const latin = (plain.replace(/[\u3400-\u9fff\u3040-\u30ff]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length
  return { wordCount: cjk + latin, readingMinutes: Math.max(1, Math.round(cjk / 400 + latin / 200)) }
}

export function buildExcerpt(body: string): string {
  const out: string[] = []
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
    if (out.join(' ').length > 160) break
  }
  return out.join(' ').slice(0, 160)
}

/* ── Content-addressed disk cache (warm build speedup) ───── */

const CACHE_ENABLED_ROOT = fs.existsSync(path.join(process.cwd(), 'astro.config.mjs'))
  ? path.join(process.cwd(), '.cache')
  : null
const CACHE_FILE = CACHE_ENABLED_ROOT ? path.join(CACHE_ENABLED_ROOT, 'md-render-v1.json') : null

let cacheLoaded = false
let cacheDirty = false
let cacheEntries: Record<string, RenderedDocument> = {}
let cacheFlushBound = false

function loadRenderCache() {
  if (cacheLoaded) return
  cacheLoaded = true
  if (!CACHE_FILE || process.env.NO_RENDER_CACHE === '1') return
  try {
    const data = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'))
    if (data?.version === PIPELINE_VERSION && data?.docIdsHash === DEFAULT_DOC_INDEX.hash && data?.entries) {
      cacheEntries = data.entries
    }
  } catch {}
  if (!cacheFlushBound) {
    cacheFlushBound = true
    const flush = () => {
      if (!cacheDirty || !CACHE_FILE || !CACHE_ENABLED_ROOT) return
      cacheDirty = false
      try {
        fs.mkdirSync(CACHE_ENABLED_ROOT, { recursive: true })
        const tmp = `${CACHE_FILE}.${process.pid}.tmp`
        fs.writeFileSync(tmp, JSON.stringify({ version: PIPELINE_VERSION, docIdsHash: DEFAULT_DOC_INDEX.hash, entries: cacheEntries }), 'utf8')
        fs.renameSync(tmp, CACHE_FILE)
      } catch {}
    }
    process.once('beforeExit', flush)
    process.once('exit', flush)
  }
}

export interface RenderOptions {
  docIds?: Set<string>
  forceRawHtml?: boolean
  bypassCache?: boolean
}

export function renderDocument(body: string, currentUrl: string, opts: RenderOptions = {}): RenderedDocument {
  const useCache =
    CACHE_FILE !== null &&
    process.env.NO_RENDER_CACHE !== '1' &&
    !opts.bypassCache &&
    !opts.docIds &&
    opts.forceRawHtml === undefined

  let cacheKey = ''
  if (useCache) {
    loadRenderCache()
    cacheKey = crypto.createHash('md5').update(currentUrl).update('\0').update(body).digest('hex')
    const hit = cacheEntries[cacheKey]
    if (hit) return hit
  }

  const headings: DocHeading[] = []
  const ctx: MdCtx = { currentUrl, headings, docIds: opts.docIds ?? DEFAULT_DOC_INDEX.ids }
  const useRaw = opts.forceRawHtml !== undefined ? opts.forceRawHtml : needsRawHtml(body)
  const proc = useRaw ? RAW_PROCESSOR : FAST_PROCESSOR

  const file = proc.processSync({ value: body, path: currentUrl, data: ctx })
  const html = String(file)
  const { wordCount, readingMinutes } = countWords(body)
  const excerpt = buildExcerpt(body)
  const result: RenderedDocument = { html, headings, wordCount, readingMinutes, excerpt }

  if (useCache && cacheKey) {
    cacheEntries[cacheKey] = result
    cacheDirty = true
  }
  return result
}
