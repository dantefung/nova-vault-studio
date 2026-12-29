import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeStringify from 'rehype-stringify'
import { visit } from 'unist-util-visit'
import rehypeSlug from 'rehype-slug'
import hljs from 'highlight.js'
import docIndex from '../generated/doc-index.json'

/**
 * Markdown 渲染管线。
 *
 * 补齐并升级 VitePress 的全部内容能力：
 *   1. wikilink  `[[concepts/foo]]` -> `/md/wiki/concepts/foo`
 *   2. 相对 .md 链接 `](./sources/x.md)` -> 解析成绝对路径
 *   3. 相对图片 `](../images/x.png)` -> 按 md 文件位置解析成绝对路径
 *   4. 容器块 `::: info ... :::` -> <div class="vp-block info">
 *   5. mermaid 代码块 -> <div class="mermaid">（客户端渲染）
 *   6. markmap 代码块 -> <svg class="markmap-svg">（客户端渲染）
 *   7. VitePress 自定义组件 <PdfViewer> / <HtmlViewer> / <PdfList>
 *   8. `<script setup>` / `<template>` —— VitePress 的 Vue 专用块，移除
 *   9. 构建期代码语法高亮（highlight.js）+ 语言标签 + 一键复制按钮
 *  10. 基于 HAST 的精确标题大纲提取 + 可点击 `#` 章节锚点
 *  11. 宽表格横向滚动容器、图片懒加载、外链新窗口属性
 *  12. 字数统计、阅读时长估算与摘要兜底
 */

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

const WIKI_LINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g
const COMPONENT_MAP: Record<string, string> = {
  PdfViewer: 'pdf-viewer',
  HtmlViewer: 'html-viewer',
  PdfList: 'pdf-list',
}

const LANG_LABELS: Record<string, string> = {
  ts: 'TypeScript',
  typescript: 'TypeScript',
  tsx: 'TSX',
  js: 'JavaScript',
  javascript: 'JavaScript',
  jsx: 'JSX',
  mjs: 'JavaScript',
  cjs: 'JavaScript',
  sh: 'Bash',
  bash: 'Bash',
  zsh: 'Shell',
  shell: 'Shell',
  console: 'Shell',
  py: 'Python',
  python: 'Python',
  yml: 'YAML',
  yaml: 'YAML',
  md: 'Markdown',
  markdown: 'Markdown',
  json: 'JSON',
  json5: 'JSON5',
  jsonc: 'JSONC',
  text: 'Text',
  plaintext: 'Text',
  txt: 'Text',
  html: 'HTML',
  css: 'CSS',
  scss: 'SCSS',
  sql: 'SQL',
  java: 'Java',
  go: 'Go',
  golang: 'Go',
  rs: 'Rust',
  rust: 'Rust',
  c: 'C',
  cpp: 'C++',
  'c++': 'C++',
  csharp: 'C#',
  cs: 'C#',
  xml: 'XML',
  svg: 'SVG',
  toml: 'TOML',
  ini: 'INI',
  env: 'ENV',
  powershell: 'PowerShell',
  ps1: 'PowerShell',
  dockerfile: 'Dockerfile',
  docker: 'Dockerfile',
  diff: 'Diff',
  lisp: 'Lisp',
  nginx: 'Nginx',
  graphql: 'GraphQL',
  http: 'HTTP',
  vue: 'Vue',
  astro: 'Astro',
  kotlin: 'Kotlin',
  swift: 'Swift',
  ruby: 'Ruby',
  php: 'PHP',
}

const OWN_ORIGINS = [
  'https://docs.moneylab.ccwu.cc',
  'https://vault.moneylab.ccwu.cc',
]

/** 全站文档 id 集合（由 scripts/build-astro-doc-index.mjs 生成） */
const DOC_IDS = new Set((docIndex as { ids: string[] }).ids)

function escapeAttr(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function formatLangLabel(lang: string): string {
  if (!lang) return 'Code'
  const lower = lang.toLowerCase()
  return LANG_LABELS[lower] ?? lang
}

function nodeText(node: any): string {
  if (!node) return ''
  if (node.type === 'text') return node.value || ''
  if (Array.isArray(node.children)) {
    return node.children
      .filter((c: any) => {
        const cls = c?.properties?.className
        if (Array.isArray(cls) && cls.includes('vp-heading-anchor')) return false
        return true
      })
      .map(nodeText)
      .join('')
  }
  return ''
}

/**
 * wikilink 目标解析（与 scripts/build-astro-doc-index.mjs 保持一致）。
 */
function resolveWikilink(target: string, currentUrl: string): string | null {
  const clean = target.trim().replace(/#.*$/, '').replace(/\.md$/, '')
  if (!clean) return null
  if (/^@/.test(clean)) return null

  const candidates: string[] = []

  if (clean.startsWith('./') || clean.startsWith('../')) {
    const currentDir = currentUrl.replace(/^\/md\//, '').replace(/\/+$/, '')
    const baseDir = currentUrl.endsWith('/')
      ? currentDir
      : currentDir.split('/').slice(0, -1).join('/')
    const segs = `${baseDir}/${clean}`.split('/')
    const out: string[] = []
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
    if (DOC_IDS.has(id)) return `/md/${id}`.replace(/\/index$/, '/')
    if (DOC_IDS.has(normalized)) return `/md/${normalized}`.replace(/\/index$/, '/')
    if (DOC_IDS.has(`${normalized}/index`)) return `/md/${normalized}/`
  }
  return null
}

/**
 * 相对路径解析。
 */
function resolveRelative(baseUrl: string, url: string) {
  const isIndex = baseUrl.endsWith('/')
  const baseDir = isIndex
    ? baseUrl.replace(/\/+$/, '')
    : baseUrl.replace(/\/+$/, '').split('/').slice(0, -1).join('/')
  const segments = `${baseDir}/${url}`.split('/')
  const out: string[] = []
  for (const seg of segments) {
    if (seg === '' || seg === '.') continue
    if (seg === '..') {
      out.pop()
      continue
    }
    out.push(seg)
  }
  return out.join('/')
}

/** wikilink `[[concepts/foo]]` -> 站内链接节点 */
const wikilinkPlugin = (options: { currentUrl: string }) => (tree: any) => {
  const currentUrl = options.currentUrl || ''
  visit(tree, 'text', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    const value: string = node.value
    if (!value.includes('[[')) return

    const children: any[] = []
    let last = 0
    let matched = false

    WIKI_LINK_RE.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = WIKI_LINK_RE.exec(value)) !== null) {
      const href = resolveWikilink(m[1], currentUrl)
      if (!href) continue

      matched = true
      if (m.index > last) {
        children.push({ type: 'text', value: value.slice(last, m.index) })
      }
      const text = (m[2] ?? m[1]).trim()
      children.push({
        type: 'link',
        url: href,
        title: null,
        data: { hProperties: { className: ['vp-wikilink'] } },
        children: [{ type: 'text', value: text }],
      })
      last = m.index + m[0].length
    }

    if (!matched) return
    if (last < value.length) {
      children.push({ type: 'text', value: value.slice(last) })
    }
    parent.children.splice(index, 1, ...children)
    return index + children.length
  })
}

/** 相对 .md 链接 -> 绝对路径 */
const relativeLinkPlugin = (options: { currentUrl: string }) => (tree: any) => {
  const currentUrl = options.currentUrl
  if (!currentUrl) return
  visit(tree, 'link', (node: any) => {
    const url: string = node.url || ''
    if (!url || url.startsWith('/') || /^[a-z]+:/i.test(url) || url.startsWith('#')) return
    const hashIdx = url.indexOf('#')
    const pathPart = hashIdx >= 0 ? url.slice(0, hashIdx) : url
    const hashPart = hashIdx >= 0 ? url.slice(hashIdx) : ''
    if (!pathPart.endsWith('.md')) return
    node.url =
      '/' + resolveRelative(currentUrl, pathPart).replace(/\.md$/, '').replace(/\/index$/, '/') + hashPart
  })
}

/** 相对图片 -> 绝对路径 */
const imagePathPlugin = (options: { currentUrl: string }) => (tree: any) => {
  const currentUrl = options.currentUrl
  if (!currentUrl) return
  visit(tree, 'image', (node: any) => {
    const url: string = node.url || ''
    if (!url || url.startsWith('/') || /^[a-z]+:/i.test(url) || url.startsWith('#')) return
    node.url = '/' + resolveRelative(currentUrl, url)
  })
}

/** ```mermaid -> <div class="mermaid"> */
const mermaidPlugin = () => (tree: any) => {
  visit(tree, 'code', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    if (node.lang !== 'mermaid') return
    parent.children[index] = {
      type: 'paragraph',
      data: { hName: 'div', hProperties: { className: 'mermaid' } },
      children: [{ type: 'text', value: node.value }],
    }
  })
}

/** ```markmap -> markmap 占位 svg */
const markmapPlugin = () => (tree: any) => {
  let seq = 0
  visit(tree, 'code', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    if (node.lang !== 'markmap') return
    const params = (node.meta || '').trim()
    const mh = params.match(/height=(\d+)/)
    const height = mh ? Number(mh[1]) : 560
    const isFull = /(?:^|\s)(?:full|width(?:=|-|_)full)(?:\s|$)/.test(params)
    const id = `mm-${seq++}`
    const style = mh ? `height:${height}px` : `min-height:${height}px`
    const cls = `markmap-container${isFull ? ' markmap-full-bleed' : ''}`
    const fixedAttr = mh ? ' data-fixed-height' : ''
    parent.children[index] = {
      type: 'html',
      value: `<div class="${cls}"${fixedAttr} style="${style}"><svg id="${id}" class="markmap-svg" data-code="${encodeURIComponent(node.value)}"></svg></div>`,
    }
  })
}

/** VitePress 自定义组件 -> 通用自定义元素 */
const vitepressComponentPlugin = () => (tree: any) => {
  visit(tree, 'html', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    const value = node.value.trim()
    const m = value.match(/^<([A-Z][A-Za-z]*)\b([\s\S]*?)\/?>(?:<\/([A-Z][A-Za-z]*)>)?$/)
    if (!m) return
    const tag = COMPONENT_MAP[m[1]]
    if (!tag) return

    const props: string[] = []
    const attrRe = /(?::)?([\w-]+)\s*=\s*"([^"]*)"/g
    let am: RegExpExecArray | null
    while ((am = attrRe.exec(m[2] || '')) !== null) {
      const key = am[1].toLowerCase()
      props.push(`data-${key}="${am[2]}"`)
    }

    parent.children[index] = {
      type: 'html',
      value: `<${tag}${props.length ? ' ' + props.join(' ') : ''}></${tag}>`,
    }
  })
}

/** 移除 VitePress 的 Vue 专用块（<script setup> / <template>） */
const vueBlockPlugin = () => (tree: any) => {
  visit(tree, 'html', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    const value: string = node.value
    if (/^\s*<script setup\b[\s\S]*?<\/script>\s*$/i.test(value)) {
      parent.children[index] = { type: 'text', value: '' }
      return
    }
    const tpl = value.match(/^\s*<template>([\s\S]*?)<\/template>\s*$/i)
    if (tpl) {
      parent.children[index] = { type: 'text', value: tpl[1] }
    }
  })
}

/** `::: type 标题 ... :::` 容器块 */
const containerPlugin = () => (tree: any) => {
  visit(tree, 'paragraph', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    const raw =
      node.children.length === 1 && node.children[0].type === 'text' ? node.children[0].value : null
    if (raw === null) return

    const lines = raw.split('\n')
    const first = lines[0]
    const m = first.match(/^:::\s*(info|tip|warning|danger|details|raw)\s*(.*)$/)
    if (!m) return

    const type = m[1]
    const title = m[2].trim()
    const bodyLines = lines.slice(1)
    while (bodyLines.length && /^:::\s*$/.test(bodyLines[bodyLines.length - 1].trim())) bodyLines.pop()
    const bodyText = bodyLines.join('\n')

    const children: any[] = []
    if (title) {
      children.push({
        type: 'paragraph',
        data: { hName: 'p', hProperties: { className: 'vp-block-title' } },
        children: [{ type: 'text', value: title }],
      })
    }
    if (bodyText.trim()) {
      children.push(...parseInlineMarkdown(bodyText))
    }

    parent.children[index] = {
      type: 'paragraph',
      data: { hName: 'div', hProperties: { className: ['vp-block', type] } },
      children,
    }
  })
}

function parseInlineMarkdown(content: string) {
  const p = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(wikilinkPlugin, { currentUrl: PARSE_CONTEXT.currentUrl })
    .use(relativeLinkPlugin, { currentUrl: PARSE_CONTEXT.currentUrl })
    .use(imagePathPlugin, { currentUrl: PARSE_CONTEXT.currentUrl })
    .use(mermaidPlugin)
    .use(markmapPlugin)
    .use(vitepressComponentPlugin)
    .use(vueBlockPlugin)
  const tree = p.parse(content)
  const hast: any = p.runSync(tree, { path: PARSE_CONTEXT.currentUrl })
  return hast.children
}

/* ── Rehype 增强插件 ─────────────────────────────────────── */

/** 构建期语法高亮 + 代码块头部与一键复制按钮 */
const rehypeCodeBlocks = () => (tree: any) => {
  visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    if (node.tagName !== 'pre') return
    const parentCls = parent?.properties?.className
    if (Array.isArray(parentCls) && parentCls.includes('vp-code-block')) return

    const codeChild = (node.children || []).find(
      (c: any) => c?.type === 'element' && c.tagName === 'code'
    )
    if (!codeChild) return

    const clsList: string[] = Array.isArray(codeChild.properties?.className)
      ? codeChild.properties.className.map(String)
      : typeof codeChild.properties?.className === 'string'
        ? codeChild.properties.className.split(/\s+/)
        : []

    if (clsList.includes('mermaid') || clsList.includes('markmap-svg')) return

    const langMatch = clsList.find((c) => c.startsWith('language-'))
    const rawLang = langMatch ? langMatch.slice('language-'.length).toLowerCase() : ''
    const codeText = nodeText(codeChild)

    let innerCodeNode: any = codeChild
    if (rawLang && codeText.length < 120000 && hljs.getLanguage(rawLang)) {
      try {
        const result = hljs.highlight(codeText, { language: rawLang, ignoreIllegals: true })
        innerCodeNode = {
          type: 'raw',
          value: `<code class="hljs language-${escapeAttr(rawLang)}">${result.value}</code>`,
        }
      } catch {
        innerCodeNode = codeChild
      }
    }

    const label = formatLangLabel(rawLang)
    const lineCount = codeText.replace(/\n$/, '').split('\n').length
    const collapsible = lineCount >= 28
    const metaChildren: any[] = [
      {
        type: 'element',
        tagName: 'span',
        properties: { className: ['vp-code-lang'] },
        children: [{ type: 'text', value: label }],
      },
    ]
    if (lineCount >= 10) {
      metaChildren.push({
        type: 'element',
        tagName: 'span',
        properties: { className: ['vp-code-lines'] },
        children: [{ type: 'text', value: `${lineCount} 行` }],
      })
    }

    const blockChildren: any[] = [
      {
        type: 'element',
        tagName: 'div',
        properties: { className: ['vp-code-header'] },
        children: [
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['vp-code-meta'] },
            children: metaChildren,
          },
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['vp-code-actions'] },
            children: [
              {
                type: 'element',
                tagName: 'button',
                properties: {
                  type: 'button',
                  className: ['vp-code-wrap-btn'],
                  'aria-pressed': 'false',
                  'aria-label': '切换代码自动换行',
                },
                children: [{ type: 'text', value: '换行' }],
              },
              {
                type: 'element',
                tagName: 'button',
                properties: {
                  type: 'button',
                  className: ['vp-code-copy'],
                  'aria-label': '复制代码',
                },
                children: [{ type: 'text', value: '复制' }],
              },
            ],
          },
        ],
      },
      {
        type: 'element',
        tagName: 'pre',
        properties: { className: ['vp-code'] },
        children: [innerCodeNode],
      },
    ]

    if (collapsible) {
      blockChildren.push({
        type: 'element',
        tagName: 'button',
        properties: {
          type: 'button',
          className: ['vp-code-expand-btn'],
          'aria-expanded': 'false',
          'data-lines': String(lineCount),
        },
        children: [{ type: 'text', value: `展开全部 ${lineCount} 行 ▾` }],
      })
    }

    const wrapper = {
      type: 'element',
      tagName: 'div',
      properties: {
        className: collapsible
          ? ['vp-code-block', 'is-collapsible', 'is-collapsed']
          : ['vp-code-block'],
        'data-lang': rawLang || 'text',
      },
      children: blockChildren,
    }

    parent.children[index] = wrapper
  })
}

/** 从 HAST 精确提取 h2-h4 标题并注入可点击 `#` 章节锚点 */
const rehypeHeadingsPlugin = (headings: DocHeading[]) => (tree: any) => {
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
      properties: {
        className: ['vp-heading-anchor'],
        href: `#${id}`,
        'aria-label': `复制章节链接：${text}`,
        'data-anchor-link': '',
      },
      children: [{ type: 'text', value: '#' }],
    })
  })
}

/** 将顶层 <table> 包装进横向滚动容器 */
const rehypeTableWrap = () => (tree: any) => {
  visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    if (node.tagName !== 'table') return
    const parentCls = parent?.properties?.className
    if (Array.isArray(parentCls) && parentCls.includes('vp-table-wrap')) return
    parent.children[index] = {
      type: 'element',
      tagName: 'div',
      properties: { className: ['vp-table-wrap'] },
      children: [node],
    }
    return index + 1
  })
}

const GENERIC_ALT_RE =
  /^(?:image|img|pic|picture|photo|screenshot|figure|fig|插图|图片|配图|截图|示意图|图\s*\d+)[\s_\-\d]*$/i
const IMG_EXT_RE = /\.(?:png|jpe?g|webp|gif|svg|avif|bmp)$/i

function isMeaningfulAlt(alt: string): boolean {
  const s = alt.trim()
  if (s.length < 4 || s.length > 160) return false
  if (IMG_EXT_RE.test(s)) return false
  if (GENERIC_ALT_RE.test(s)) return false
  if (/https?:\/\//i.test(s) || s.includes('/')) return false
  return true
}

/** 图片懒加载与异步解码 + 独立有意义 alt 图片升级为 <figure>/<figcaption> */
const rehypeEnhanceMedia = () => (tree: any) => {
  visit(tree, 'element', (node: any) => {
    if (node.tagName !== 'img') return
    if (!node.properties) node.properties = {}
    if (!node.properties.loading) node.properties.loading = 'lazy'
    if (!node.properties.decoding) node.properties.decoding = 'async'
  })

  visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
    if (!parent || index === undefined) return
    if (node.tagName !== 'p') return
    const nonEmpty = (node.children || []).filter(
      (c: any) => !(c.type === 'text' && !String(c.value || '').trim())
    )
    if (nonEmpty.length !== 1) return
    const only = nonEmpty[0]
    if (only.type !== 'element' || only.tagName !== 'img') return
    const alt = String(only.properties?.alt || '').trim()
    if (!isMeaningfulAlt(alt)) return

    parent.children[index] = {
      type: 'element',
      tagName: 'figure',
      properties: { className: ['vp-figure'] },
      children: [
        only,
        {
          type: 'element',
          tagName: 'figcaption',
          properties: {},
          children: [{ type: 'text', value: alt }],
        },
      ],
    }
  })
}

/** 外部链接自动补充新标签与安全属性 */
const rehypeExternalLinks = () => (tree: any) => {
  visit(tree, 'element', (node: any) => {
    if (node.tagName !== 'a') return
    const href = typeof node.properties?.href === 'string' ? node.properties.href : ''
    if (!/^https?:\/\//i.test(href)) return
    if (OWN_ORIGINS.some((origin) => href.startsWith(origin))) return

    node.properties.target = '_blank'
    node.properties.rel = 'noopener noreferrer'
    const existing = node.properties.className
    if (Array.isArray(existing)) {
      if (!existing.includes('vp-ext-link')) existing.push('vp-ext-link')
    } else if (typeof existing === 'string') {
      node.properties.className = [existing, 'vp-ext-link']
    } else {
      node.properties.className = ['vp-ext-link']
    }
  })
}

/* ── 字数、阅读时长与摘要 ────────────────────────────────── */

function countWords(body: string): { wordCount: number; readingMinutes: number } {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
  const cjk = (plain.match(/[\u3400-\u9fff\u3040-\u30ff]/g) || []).length
  const latin = (plain.replace(/[\u3400-\u9fff\u3040-\u30ff]/g, ' ').match(/[A-Za-z0-9_]+/g) || [])
    .length
  const wordCount = cjk + latin
  const readingMinutes = Math.max(1, Math.round(cjk / 400 + latin / 200))
  return { wordCount, readingMinutes }
}

function buildExcerpt(body: string): string {
  const lines = body.split('\n')
  const out: string[] = []
  let inCode = false
  for (const raw of lines) {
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
    if (line.startsWith('#')) continue
    if (line.startsWith('---')) continue
    if (line.startsWith('|')) continue
    if (line.startsWith('>')) continue
    if (line.startsWith('![')) continue
    if (line.startsWith('<')) continue
    if (/^:::\s*\w*/.test(line)) continue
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

/** 解析上下文（容器块内部解析需要知道当前文件 URL） */
const PARSE_CONTEXT = { currentUrl: '' }

/**
 * 渲染完整文档，同时产出 HAST 级精确大纲、字数、阅读时长与摘要。
 */
export function renderDocument(body: string, currentUrl: string): RenderedDocument {
  PARSE_CONTEXT.currentUrl = currentUrl
  const headings: DocHeading[] = []

  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(wikilinkPlugin, { currentUrl: PARSE_CONTEXT.currentUrl })
    .use(relativeLinkPlugin, { currentUrl })
    .use(imagePathPlugin, { currentUrl })
    .use(mermaidPlugin)
    .use(markmapPlugin)
    .use(vitepressComponentPlugin)
    .use(vueBlockPlugin)
    .use(containerPlugin)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeCodeBlocks)
    .use(rehypeTableWrap)
    .use(rehypeEnhanceMedia)
    .use(rehypeExternalLinks)
    .use(rehypeSlug)
    .use(rehypeHeadingsPlugin, headings)
    .use(rehypeStringify, { allowDangerousHtml: true })

  const mdast = processor.parse(body)
  const hast: any = processor.runSync(mdast, { path: currentUrl })
  const html = processor.stringify(hast)
  const { wordCount, readingMinutes } = countWords(body)
  const excerpt = buildExcerpt(body)

  return { html, headings, wordCount, readingMinutes, excerpt }
}

/** 兼容旧签名：渲染一篇 markdown 为 HTML */
export function renderMarkdown(body: string, currentUrl: string): string {
  return renderDocument(body, currentUrl).html
}

/** 抽取标题（frontmatter 缺失时兜底） */
export function extractTitle(body: string) {
  const m = body.match(/^#\s+(.+)$/m)
  return m ? m[1].trim() : null
}

/** 抽取标题层级（用于旧调用方兜底，排除围栏代码块） */
export function extractHeadings(body: string): DocHeading[] {
  const headings: DocHeading[] = []
  let inCode = false
  for (const line of body.split('\n')) {
    const trimmed = line.trim()
    if (trimmed.startsWith('```') || trimmed.startsWith('~~~')) {
      inCode = !inCode
      continue
    }
    if (inCode) continue
    const m = line.match(/^(#{1,6})\s+(.+)$/)
    if (!m) continue
    const depth = m[1].length
    const text = m[2].trim()
    const slug = text
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
    headings.push({ depth, text, slug })
  }
  return headings
}
