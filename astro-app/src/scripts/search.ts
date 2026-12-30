/**
 * 站内搜索与 ⌘K 命令面板
 *
 * 修复与升级：
 *   1. 正文大小写修复：缓存 { raw, lower }，匹配走 lower，摘取片段走 raw。
 *   2. 多词元数据匹配：查询拆词后支持跨标题/摘要/分类联合命中（如 "claude hook"）。
 *   3. 竞态防抖：searchSeq 丢弃过期异步响应，杜绝慢请求覆盖新结果。
 *   4. 两阶段渐进检索：先 <10ms 返回元数据命中，不足 8 条再并发查正文并附高亮片段。
 *   5. ⌘K 面板支持：分类筛选胶囊、最近浏览、最近搜索、快捷导航、> 快捷命令、? 快捷键速查。
 *   6. SPA 无刷新跳转（触发原生 <a> 点击交由 Astro ClientRouter 处理）。
 *   7. 消除外部点击监听器泄漏。
 */

export interface SearchEntry {
  /** title */
  t: string
  /** url */
  u: string
  /** description / excerpt */
  d: string
  /** category */
  c: string
  /** ISO date YYYY-MM-DD */
  dt?: string
}

interface SearchHit extends SearchEntry {
  snippet?: string
}

interface BodySegData {
  raw: string[]
  lower: string[]
}

interface QuickCommand {
  id: string
  label: string
  hint: string
  keywords: string
  docOnly?: boolean
  run: () => void
}

const BODY_SEG = 500
const RECENT_DOCS_KEY = 'vp-recent-docs'
const BOOKMARKS_KEY = 'vp-bookmarks'
const RECENT_SEARCHES_KEY = 'vp-recent-searches'
const MAX_RESULTS = 15

const QUICK_LINKS = [
  { t: '首页', u: '/', c: '导航' },
  { t: '开始阅读 · 指南', u: '/md/guide/getting-started', c: '指南' },
  { t: '资源导航', u: '/md/resources/', c: '资源' },
  { t: '博客最新', u: '/md/blog/', c: '博客' },
  { t: 'Wiki 知识库', u: '/md/wiki/', c: '知识库' },
  { t: '深度专栏', u: '/md/columns/', c: '专栏' },
  { t: '书籍库', u: '/md/books/', c: '书籍' },
]

const QUICK_COMMANDS: QuickCommand[] = [
  {
    id: 'random-doc',
    label: '随机漫游：打开一篇随机文档',
    hint: '漫游',
    keywords: 'random lucky 随机 漫游 探索 随便',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-random')),
  },
  {
    id: 'toggle-bookmark',
    label: '收藏 / 取消收藏当前文档',
    hint: '★',
    keywords: 'bookmark star save 收藏 书签',
    docOnly: true,
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-bookmark')),
  },
  {
    id: 'theme-light',
    label: '切换到浅色配色（Light）',
    hint: '主题',
    keywords: 'theme light 浅色 白天',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-theme', { detail: 'light' })),
  },
  {
    id: 'theme-blue',
    label: '切换到钴蓝配色（Cobalt 经典蓝）',
    hint: '主题',
    keywords: 'theme blue cobalt indigo 蓝色 钴蓝 经典蓝 蔚蓝 海蓝',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-theme', { detail: 'blue' })),
  },
  {
    id: 'theme-dark',
    label: '切换到深色配色（Dark）',
    hint: '主题',
    keywords: 'theme dark 深色 暗色 夜间',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-theme', { detail: 'dark' })),
  },
  {
    id: 'theme-sepia',
    label: '切换到纸卷配色（Sepia）',
    hint: '主题',
    keywords: 'theme sepia 纸卷 护眼 暖色',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-theme', { detail: 'sepia' })),
  },
  {
    id: 'toggle-zen',
    label: '切换沉浸阅读模式（无干扰全屏阅读）',
    hint: 'Z',
    keywords: 'zen focus immersive 禅 专注 沉浸 全屏 阅读',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-zen')),
  },
  {
    id: 'toggle-autoscroll',
    label: '开启 / 暂停自动缓滚阅读',
    hint: '缓滚',
    keywords: 'scroll autoscroll auto 缓滚 自动 滚动 漫游',
    docOnly: true,
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-autoscroll')),
  },
  {
    id: 'cycle-font',
    label: '切换正文字号（标准 / 舒适 / 紧凑）',
    hint: 'Aa',
    keywords: 'font size 字号 字体 放大',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-font-size')),
  },
  {
    id: 'toggle-font-family',
    label: '切换正文字体（无衬线 / 书卷衬线）',
    hint: '字体',
    keywords: 'font serif sans 衬线 无衬线 书卷 字体',
    docOnly: true,
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-font-family')),
  },
  {
    id: 'toggle-focus-para',
    label: '切换段落聚焦模式（聚光灯阅读）',
    hint: 'F',
    keywords: 'focus spotlight para 聚焦 段落 聚光灯',
    docOnly: true,
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-focus-para')),
  },
  {
    id: 'open-notes',
    label: '打开划线与笔记抽屉',
    hint: 'H',
    keywords: 'highlight notes 划线 笔记 批注 高亮',
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-notes')),
  },
  {
    id: 'toggle-tts',
    label: '朗读 / 暂停当前文章（听文章）',
    hint: 'R',
    keywords: 'tts read audio speak 朗读 听文章 语音',
    docOnly: true,
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-tts')),
  },
  {
    id: 'toggle-sidebar',
    label: '收起 / 展开左侧目录栏',
    hint: '\\',
    keywords: 'sidebar collapse drawer 目录 侧边栏 收起 展开',
    docOnly: true,
    run: () => document.dispatchEvent(new CustomEvent('vp:cmd-sidebar')),
  },
]

const SHORTCUTS = [
  { keys: ['⌘K', 'Ctrl K'], label: '打开全局快速搜索与命令面板' },
  { keys: ['/'], label: '聚焦搜索（资源页为本页筛选）' },
  { keys: ['\\'], label: '收起 / 展开左侧目录栏' },
  { keys: ['Shift+J', 'Alt+↓'], label: '跳转到下一节标题' },
  { keys: ['Shift+K', 'Alt+↑'], label: '跳转到上一节标题' },
  { keys: ['['], label: '跳转到上一篇文档' },
  { keys: [']'], label: '跳转到下一篇文档' },
  { keys: ['F'], label: '开启 / 关闭段落聚焦模式' },
  { keys: ['H'], label: '打开 / 关闭划线与笔记抽屉' },
  { keys: ['B'], label: '收藏 / 取消收藏当前文档' },
  { keys: ['R'], label: '开始 / 暂停语音朗读' },
  { keys: ['Z'], label: '进入 / 退出沉浸阅读模式' },
  { keys: ['Esc'], label: '关闭弹窗 / 退出专注模式' },
  { keys: ['←', '→'], label: '灯箱预览中切换上/下一张图片' },
  { keys: ['?'], label: '显示键盘快捷键速查' },
]

let cache: SearchEntry[] | null = null
let loading: Promise<SearchEntry[]> | null = null
let searchSeq = 0
let activeCategory = ''

const bodySegCache = new Map<number, Promise<BodySegData>>()

export function loadIndex(): Promise<SearchEntry[]> {
  if (cache) return Promise.resolve(cache)
  if (!loading) {
    loading = fetch('/search-index.json')
      .then((r) => r.json())
      .then((data: SearchEntry[]) => {
        cache = Array.isArray(data) ? data : []
        return cache
      })
      .catch(() => [] as SearchEntry[])
  }
  return loading
}

function loadBodySegment(segIdx: number): Promise<BodySegData> {
  const cached = bodySegCache.get(segIdx)
  if (cached) return cached
  const p = fetch(`/search-body.${String(segIdx).padStart(3, '0')}.json`)
    .then((r) => r.json())
    .then((s: string) => {
      const raw = typeof s === 'string' ? s.split('\n') : []
      return { raw, lower: raw.map((line) => line.toLowerCase()) }
    })
    .catch(() => ({ raw: [], lower: [] }))
  bodySegCache.set(segIdx, p)
  return p
}

function tokenize(text: string): string[] {
  const out: string[] = []
  const lower = text.toLowerCase()
  let i = 0
  while (i < lower.length) {
    const ch = lower[i]
    const code = lower.charCodeAt(i)
    if ((code >= 0x3400 && code <= 0x9fff) || (code >= 0x3040 && code <= 0x30ff)) {
      let j = i
      while (j < lower.length) {
        const c = lower.charCodeAt(j)
        if (!((c >= 0x3400 && c <= 0x9fff) || (c >= 0x3040 && c <= 0x30ff))) break
        j++
      }
      const run = lower.slice(i, j)
      for (let k = 0; k + 1 < run.length; k++) out.push(run.slice(k, k + 2))
      if (run.length === 1) out.push(run)
      i = j
    } else if (/[a-z0-9]/.test(ch)) {
      let j = i
      while (j < lower.length && /[a-z0-9]/.test(lower[j])) j++
      out.push(lower.slice(i, j))
      i = j
    } else {
      i++
    }
  }
  return out
}

function escapeHtml(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) => {
    switch (c) {
      case '&': return '&amp;'
      case '<': return '&lt;'
      case '>': return '&gt;'
      case '"': return '&quot;'
      default: return '&#39;'
    }
  })
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function highlight(text: string, query: string): string {
  const safe = escapeHtml(text)
  const q = query.trim()
  if (!q) return safe

  const parts = Array.from(
    new Set([q, ...q.split(/\s+/).filter((p) => p.length >= 2)])
  ).sort((a, b) => b.length - a.length)

  if (!parts.length) return safe
  const pattern = parts.map((p) => escapeRegExp(escapeHtml(p))).join('|')
  try {
    const re = new RegExp(`(${pattern})`, 'gi')
    return safe.replace(re, '<mark>$1</mark>')
  } catch {
    return safe
  }
}

function scoreMeta(entry: SearchEntry, qLower: string, terms: string[]): number {
  const t = (entry.t || '').toLowerCase()
  const d = (entry.d || '').toLowerCase()
  const c = (entry.c || '').toLowerCase()
  const u = (entry.u || '').toLowerCase()

  if (t === qLower) return 1000
  if (t.startsWith(qLower)) return 520
  if (t.includes(qLower)) return 340
  if (terms.length > 1 && terms.every((term) => t.includes(term))) return 260
  if (d.includes(qLower)) return 160
  const combined = `${t} ${d} ${c} ${u}`
  if (terms.length > 0 && terms.every((term) => combined.includes(term))) return 120
  if (c.includes(qLower)) return 60
  return 0
}

function collectMetaHits(items: SearchEntry[], q: string, category: string): SearchHit[] {
  const qLower = q.toLowerCase()
  const terms = qLower.split(/\s+/).filter(Boolean)
  const filtered = category ? items.filter((e) => e.c === category) : items
  return filtered
    .map((entry) => ({ entry, s: scoreMeta(entry, qLower, terms) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, MAX_RESULTS)
    .map((x) => x.entry)
}

function makeSnippet(rawLine: string, lowerLine: string, terms: string[]): string {
  let pos = -1
  for (const term of terms) {
    const idx = lowerLine.indexOf(term)
    if (idx >= 0 && (pos < 0 || idx < pos)) pos = idx
  }
  if (pos < 0) return rawLine.slice(0, 120)
  const start = Math.max(0, pos - 32)
  const end = Math.min(rawLine.length, pos + 92)
  const prefix = start > 0 ? '…' : ''
  const suffix = end < rawLine.length ? '…' : ''
  return `${prefix}${rawLine.slice(start, end).trim()}${suffix}`
}

async function collectBodyHits(
  items: SearchEntry[],
  q: string,
  category: string,
  excludeUrls: Set<string>
): Promise<SearchHit[]> {
  const qLower = q.toLowerCase()
  const wordTerms = qLower.split(/\s+/).filter((x) => x.length >= 2)
  const tokens = [...new Set(tokenize(qLower))]
  if (!tokens.length) return []

  const segCount = Math.ceil(items.length / BODY_SEG)
  const segs = await Promise.all(Array.from({ length: segCount }, (_, i) => loadBodySegment(i)))
  const hits: SearchHit[] = []

  for (let segIdx = 0; segIdx < segCount; segIdx++) {
    const seg = segs[segIdx]
    const start = segIdx * BODY_SEG
    for (let local = 0; local < seg.lower.length; local++) {
      const idx = start + local
      const entry = items[idx]
      if (!entry) continue
      if (category && entry.c !== category) continue
      if (excludeUrls.has(entry.u)) continue
      const lower = seg.lower[local]
      if (!lower) continue
      if (tokens.every((tok) => lower.includes(tok))) {
        hits.push({
          ...entry,
          snippet: makeSnippet(seg.raw[local] || '', lower, wordTerms.length ? wordTerms : tokens),
        })
        if (hits.length >= MAX_RESULTS) return hits
      }
    }
  }
  return hits
}

function readRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string').slice(0, 5) : []
  } catch {
    return []
  }
}

function recordRecentSearch(q: string) {
  const clean = q.trim()
  if (clean.length < 2 || clean.startsWith('>')) return
  try {
    const list = readRecentSearches().filter((x) => x.toLowerCase() !== clean.toLowerCase())
    list.unshift(clean)
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(list.slice(0, 5)))
  } catch {}
}

function readRecentDocs(): { t: string; u: string; c: string }[] {
  try {
    const raw = localStorage.getItem(RECENT_DOCS_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr.slice(0, 4) : []
  } catch {
    return []
  }
}

function readBookmarks(): { t: string; u: string; c: string }[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr.slice(0, 6) : []
  } catch {
    return []
  }
}

async function openRandomDoc() {
  const items = await loadIndex()
  if (!items.length) return
  const cur = window.location.pathname
  const candidates = items.filter((it) => it.u && it.u !== cur)
  const pool = candidates.length ? candidates : items
  const pick = pool[Math.floor(Math.random() * pool.length)]
  if (!pick?.u) return
  const a = document.createElement('a')
  a.href = pick.u
  document.body.appendChild(a)
  a.click()
  a.remove()
}

/* ── 行内搜索框 ────────────────────────────────────────────── */

let inlineOutsideBound = false

export function initSearch(root: HTMLElement) {
  if (root.dataset.searchInit === '1') return
  root.dataset.searchInit = '1'

  const input = root.querySelector<HTMLInputElement>('.vp-search-input')
  const results = root.querySelector<HTMLElement>('.vp-search-results')
  if (!input || !results) return

  if (!inlineOutsideBound) {
    inlineOutsideBound = true
    document.addEventListener('click', (e) => {
      const target = e.target as Node | null
      document.querySelectorAll<HTMLElement>('.vp-search').forEach((box) => {
        if (!target || !box.contains(target)) {
          const r = box.querySelector<HTMLElement>('.vp-search-results')
          if (r) r.hidden = true
        }
      })
    })
  }

  const renderHits = (hits: SearchHit[], q: string, pendingBody = false) => {
    if (!hits.length && !pendingBody) {
      results.innerHTML = '<p class="vp-search-empty">没有匹配的结果</p>'
      results.hidden = false
      return
    }
    const itemsHtml = hits
      .map(
        (entry) => `
        <a class="vp-search-item" href="${entry.u}">
          <span class="vp-search-item-title">${highlight(entry.t, q)}</span>
          <span class="vp-search-item-desc">${highlight((entry.snippet || entry.d || '').slice(0, 130), q)}</span>
        </a>`
      )
      .join('')
    const statusHtml = pendingBody ? '<p class="vp-search-loading">正在检索正文全文…</p>' : ''
    results.innerHTML = itemsHtml + statusHtml
    results.hidden = false
  }

  const run = async (query: string) => {
    const q = query.trim()
    if (!q) {
      results.hidden = true
      results.innerHTML = ''
      return
    }
    const seq = ++searchSeq
    const items = await loadIndex()
    if (seq !== searchSeq) return

    const metaHits = collectMetaHits(items, q, '')
    const needBody = metaHits.length < 8 && q.length >= 2
    renderHits(metaHits, q, needBody)

    if (needBody) {
      const exclude = new Set(metaHits.map((x) => x.u))
      const bodyHits = await collectBodyHits(items, q, '', exclude)
      if (seq !== searchSeq) return
      renderHits([...metaHits, ...bodyHits].slice(0, MAX_RESULTS), q, false)
    }
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => void run(input.value), 100)
  })

  input.addEventListener('focus', () => {
    void loadIndex()
    if (input.value.trim()) void run(input.value)
  })

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      results.hidden = true
      input.blur()
    }
  })
}

/* ── ⌘K 命令面板 ──────────────────────────────────────────── */

let paletteGlobalsBound = false
let paletteMode: 'search' | 'shortcuts' = 'search'

function paletteOpen(opts?: { query?: string; mode?: 'search' | 'shortcuts' }) {
  const dialog = document.getElementById('vp-palette') as HTMLDialogElement | null
  if (!dialog) return
  paletteMode = opts?.mode || 'search'
  if (!dialog.open) dialog.showModal()

  const input = dialog.querySelector<HTMLInputElement>('.vp-palette-input')
  if (input) {
    input.value = opts?.query || ''
    input.focus()
    input.dispatchEvent(new Event('vp:palette-refresh'))
  }
}

export function initSearchPalette(dialog: HTMLDialogElement) {
  if (dialog.dataset.paletteInit === '1') return
  dialog.dataset.paletteInit = '1'

  const input = dialog.querySelector<HTMLInputElement>('.vp-palette-input')
  const clearBtn = dialog.querySelector<HTMLButtonElement>('.vp-palette-clear')
  const results = dialog.querySelector<HTMLElement>('.vp-palette-results')
  const catBar = dialog.querySelector<HTMLElement>('.vp-palette-cats')
  if (!input || !results) return

  let active = 0

  const getSelectable = () =>
    Array.from(results.querySelectorAll<HTMLElement>('.vp-palette-item'))

  const paintActive = () => {
    const els = getSelectable()
    if (!els.length) return
    active = Math.max(0, Math.min(active, els.length - 1))
    els.forEach((el, i) => el.classList.toggle('is-active', i === active))
    els[active]?.scrollIntoView({ block: 'nearest' })
  }

  const renderShortcuts = () => {
    if (catBar) catBar.hidden = true
    results.innerHTML = `
      <div class="vp-palette-group">
        <p class="vp-palette-group-title">键盘快捷键</p>
        <div class="vp-shortcuts-grid">
          ${SHORTCUTS.map(
            (s) => `
            <div class="vp-shortcut-row">
              <span class="vp-shortcut-label">${escapeHtml(s.label)}</span>
              <span class="vp-shortcut-keys">${s.keys.map((k) => `<kbd>${escapeHtml(k)}</kbd>`).join('')}</span>
            </div>`
          ).join('')}
        </div>
      </div>`
  }

  const renderCommands = (filter: string) => {
    const f = filter.toLowerCase()
    const isDocPage = !!document.querySelector('.vp-doc-title')
    const list = QUICK_COMMANDS.filter(
      (cmd) =>
        (!cmd.docOnly || isDocPage) &&
        (!f ||
          cmd.label.toLowerCase().includes(f) ||
          cmd.keywords.toLowerCase().includes(f))
    )
    if (!list.length) {
      results.innerHTML = '<p class="vp-palette-empty">没有匹配的命令</p>'
      return
    }
    results.innerHTML = `
      <div class="vp-palette-group">
        <p class="vp-palette-group-title">快捷命令</p>
        ${list
          .map(
            (cmd, i) => `
          <button type="button" class="vp-palette-item vp-palette-cmd${i === 0 ? ' is-active' : ''}" data-cmd-id="${cmd.id}">
            <span class="vp-palette-item-title">${escapeHtml(cmd.label)}</span>
            <span class="vp-palette-item-cat">${escapeHtml(cmd.hint)}</span>
          </button>`
          )
          .join('')}
      </div>`
    active = 0
  }

  const renderEmptyState = () => {
    if (catBar) catBar.hidden = false
    const bookmarks = readBookmarks()
    const recentDocs = readRecentDocs()
    const recentSearches = readRecentSearches()
    const isDocPage = !!document.querySelector('.vp-doc-title')
    const parts: string[] = []

    if (bookmarks.length) {
      parts.push(`
        <div class="vp-palette-group">
          <p class="vp-palette-group-title">我的收藏 ★</p>
          ${bookmarks
            .map(
              (d) => `
            <a class="vp-palette-item" href="${escapeHtml(d.u)}">
              <span class="vp-palette-item-title">${escapeHtml(d.t)}</span>
              <span class="vp-palette-item-cat">${escapeHtml(d.c)}</span>
            </a>`
            )
            .join('')}
        </div>`)
    }

    if (recentDocs.length) {
      parts.push(`
        <div class="vp-palette-group">
          <p class="vp-palette-group-title">最近浏览</p>
          ${recentDocs
            .map(
              (d) => `
            <a class="vp-palette-item" href="${escapeHtml(d.u)}">
              <span class="vp-palette-item-title">${escapeHtml(d.t)}</span>
              <span class="vp-palette-item-cat">${escapeHtml(d.c)}</span>
            </a>`
            )
            .join('')}
        </div>`)
    }

    if (recentSearches.length) {
      parts.push(`
        <div class="vp-palette-group">
          <div class="vp-palette-group-head">
            <p class="vp-palette-group-title">最近搜索</p>
            <button type="button" class="vp-palette-mini-btn" data-clear-searches>清空</button>
          </div>
          <div class="vp-palette-history">
            ${recentSearches
              .map(
                (q) =>
                  `<button type="button" class="vp-palette-history-chip" data-fill-query="${escapeHtml(q)}">${escapeHtml(q)}</button>`
              )
              .join('')}
          </div>
        </div>`)
    }

    parts.push(`
      <div class="vp-palette-group">
        <p class="vp-palette-group-title">快捷导航</p>
        ${QUICK_LINKS.map(
          (l) => `
          <a class="vp-palette-item" href="${l.u}">
            <span class="vp-palette-item-title">${escapeHtml(l.t)}</span>
            <span class="vp-palette-item-cat">${escapeHtml(l.c)}</span>
          </a>`
        ).join('')}
      </div>`)

    parts.push(`
      <div class="vp-palette-group">
        <p class="vp-palette-group-title">快捷命令（输入 &gt; 筛选）</p>
        ${QUICK_COMMANDS.filter((c) => !c.docOnly || isDocPage)
          .slice(0, 5)
          .map(
            (cmd) => `
          <button type="button" class="vp-palette-item vp-palette-cmd" data-cmd-id="${cmd.id}">
            <span class="vp-palette-item-title">${escapeHtml(cmd.label)}</span>
            <span class="vp-palette-item-cat">${escapeHtml(cmd.hint)}</span>
          </button>`
          )
          .join('')}
      </div>`)

    results.innerHTML = parts.join('')
    active = 0
    paintActive()
  }

  const renderHits = (hits: SearchHit[], q: string, pendingBody = false) => {
    if (catBar) catBar.hidden = false
    if (!hits.length && !pendingBody) {
      results.innerHTML = `<p class="vp-palette-empty">未找到「${escapeHtml(q)}」相关文档${activeCategory ? '（试试切换为「全部」）' : ''}</p>`
      return
    }
    const countHeader = hits.length
      ? `<p class="vp-palette-result-count">找到 ${hits.length} 篇相关文档${pendingBody ? ' · 正在检索正文…' : ''}</p>`
      : ''
    const itemsHtml = hits
      .map(
        (entry, i) => `
        <a class="vp-palette-item${i === 0 ? ' is-active' : ''}" href="${escapeHtml(entry.u)}" data-record-query="${escapeHtml(q)}">
          <span class="vp-palette-item-title">${highlight(entry.t, q)}</span>
          <span class="vp-palette-item-desc">${highlight((entry.snippet || entry.d || '').slice(0, 140), q)}</span>
          <span class="vp-palette-item-cat">${escapeHtml(entry.dt ? `${entry.c} · ${entry.dt}` : entry.c)}</span>
          <span class="vp-palette-enter" aria-hidden="true">↵</span>
        </a>`
      )
      .join('')
    const statusHtml = !hits.length && pendingBody ? '<p class="vp-palette-loading">正在检索正文全文…</p>' : ''
    results.innerHTML = countHeader + itemsHtml + statusHtml
    active = 0
    paintActive()
  }

  const render = async () => {
    const raw = input.value
    const q = raw.trim()
    if (clearBtn) clearBtn.hidden = !q

    if (paletteMode === 'shortcuts' && !q) {
      renderShortcuts()
      return
    }
    paletteMode = 'search'

    if (q.startsWith('>')) {
      if (catBar) catBar.hidden = true
      renderCommands(q.slice(1).trim())
      return
    }

    if (!q) {
      renderEmptyState()
      return
    }

    const seq = ++searchSeq
    const items = await loadIndex()
    if (seq !== searchSeq) return

    const metaHits = collectMetaHits(items, q, activeCategory)
    const needBody = metaHits.length < 8 && q.length >= 2
    renderHits(metaHits, q, needBody)

    if (needBody) {
      const exclude = new Set(metaHits.map((x) => x.u))
      const bodyHits = await collectBodyHits(items, q, activeCategory, exclude)
      if (seq !== searchSeq) return
      renderHits([...metaHits, ...bodyHits].slice(0, MAX_RESULTS), q, false)
    }
  }

  const syncCats = () => {
    catBar?.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
      const on = (btn.dataset.cat || '') === activeCategory
      btn.classList.toggle('is-active', on)
      btn.setAttribute('aria-pressed', String(on))
    })
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => void render(), 90)
  })
  input.addEventListener('vp:palette-refresh', () => {
    syncCats()
    void render()
  })

  clearBtn?.addEventListener('click', () => {
    input.value = ''
    input.focus()
    void render()
  })

  catBar?.addEventListener('click', (e) => {
    const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-cat]')
    if (!btn) return
    activeCategory = btn.dataset.cat || ''
    syncCats()
    input.focus()
    void render()
  })

  results.addEventListener('click', (e) => {
    const target = e.target as Element | null
    if (!target) return

    if (target.closest('[data-clear-searches]')) {
      try {
        localStorage.removeItem(RECENT_SEARCHES_KEY)
      } catch {}
      renderEmptyState()
      return
    }

    const chip = target.closest<HTMLButtonElement>('[data-fill-query]')
    if (chip) {
      input.value = chip.dataset.fillQuery || ''
      input.focus()
      void render()
      return
    }

    const cmdBtn = target.closest<HTMLButtonElement>('[data-cmd-id]')
    if (cmdBtn) {
      const cmd = QUICK_COMMANDS.find((c) => c.id === cmdBtn.dataset.cmdId)
      if (cmd) {
        dialog.close()
        cmd.run()
      }
      return
    }

    const link = target.closest<HTMLAnchorElement>('a.vp-palette-item')
    if (link) {
      const q = link.dataset.recordQuery || input.value
      recordRecentSearch(q)
      dialog.close()
    }
  })

  input.addEventListener('keydown', (e) => {
    const els = getSelectable()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!els.length) return
      active = (active + 1) % els.length
      paintActive()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!els.length) return
      active = (active - 1 + els.length) % els.length
      paintActive()
    } else if (e.key === 'Enter') {
      const el = els[active]
      if (!el) return
      e.preventDefault()
      el.click()
    }
  })

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })

  syncCats()

  if (paletteGlobalsBound) return
  paletteGlobalsBound = true

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      paletteOpen({ mode: 'search' })
    }
  })

  document.addEventListener('click', (e) => {
    const trigger = (e.target as Element | null)?.closest?.('[data-vp-palette-open]')
    if (trigger) {
      e.preventDefault()
      paletteOpen({ mode: 'search' })
    }
  })

  document.addEventListener('vp:palette-open', (e: any) => {
    paletteOpen(e.detail)
  })

  document.addEventListener('vp:cmd-random', () => {
    void openRandomDoc()
  })

  document.addEventListener('astro:before-swap', () => {
    const d = document.getElementById('vp-palette') as HTMLDialogElement | null
    if (d?.open) d.close()
  })
}
