/**
 * 站内搜索与 ⌘K 命令面板（两阶段渐进检索 + 分类筛选 + 历史/收藏 + 快捷命令）
 */
import {
  MAX_SEARCH_RESULTS, tokenize, highlight, collectMetaHits, makeSnippet,
  type SearchEntry, type SearchHit,
} from '../lib/search-core.ts'
import { escapeHtml, navigateTo, readStorage, writeStorage } from './dom.ts'

export type { SearchEntry }

interface BodySegData { raw: string[]; lower: string[] }
type CmdDef = [id: string, label: string, hint: string, keywords: string, run: () => void, docOnly?: boolean]

const BODY_SEG = 500
const RECENT_DOCS_KEY = 'vp-recent-docs'
const BOOKMARKS_KEY = 'vp-bookmarks'
const RECENT_SEARCHES_KEY = 'vp-recent-searches'
const emit = (name: string, detail?: unknown) => document.dispatchEvent(new CustomEvent(name, detail === undefined ? undefined : { detail }))

const QUICK_LINKS = [
  { t: '首页', u: '/', c: '导航' },
  { t: '开始阅读 · 指南', u: '/md/guide/getting-started', c: '指南' },
  { t: '资源导航', u: '/md/resources/', c: '资源' },
  { t: '博客最新', u: '/md/blog/', c: '博客' },
  { t: 'Wiki 知识库', u: '/md/wiki/', c: '知识库' },
  { t: '深度专栏', u: '/md/columns/', c: '专栏' },
  { t: '书籍库', u: '/md/books/', c: '书籍' },
]

const QUICK_COMMANDS: CmdDef[] = [
  ['random-doc', '随机漫游：打开一篇随机文档', '漫游', 'random lucky 随机 漫游 探索 随便', () => emit('vp:cmd-random')],
  ['toggle-bookmark', '收藏 / 取消收藏当前文档', '★', 'bookmark star save 收藏 书签', () => emit('vp:cmd-bookmark'), true],
  ['theme-light', '切换到浅色配色（Light）', '主题', 'theme light 浅色 白天', () => emit('vp:cmd-theme', 'light')],
  ['theme-blue', '切换到钴蓝配色（Cobalt 经典蓝）', '主题', 'theme blue cobalt indigo 蓝色 钴蓝 经典蓝 蔚蓝 海蓝', () => emit('vp:cmd-theme', 'blue')],
  ['theme-dark', '切换到深色配色（Dark）', '主题', 'theme dark 深色 暗色 夜间', () => emit('vp:cmd-theme', 'dark')],
  ['theme-sepia', '切换到纸卷配色（Sepia）', '主题', 'theme sepia 纸卷 护眼 暖色', () => emit('vp:cmd-theme', 'sepia')],
  ['toggle-zen', '切换沉浸阅读模式（无干扰全屏阅读）', 'Z', 'zen focus immersive 禅 专注 沉浸 全屏 阅读', () => emit('vp:cmd-zen')],
  ['toggle-autoscroll', '开启 / 暂停自动缓滚阅读', '缓滚', 'scroll autoscroll auto 缓滚 自动 滚动 漫游', () => emit('vp:cmd-autoscroll'), true],
  ['cycle-font', '切换正文字号（标准 / 舒适 / 紧凑）', 'Aa', 'font size 字号 字体 放大', () => emit('vp:cmd-font-size')],
  ['toggle-font-family', '切换正文字体（无衬线 / 书卷衬线）', '字体', 'font serif sans 衬线 无衬线 书卷 字体', () => emit('vp:cmd-font-family'), true],
  ['toggle-focus-para', '切换段落聚焦模式（聚光灯阅读）', 'F', 'focus spotlight para 聚焦 段落 聚光灯', () => emit('vp:cmd-focus-para'), true],
  ['open-notes', '打开划线与笔记抽屉', 'H', 'highlight notes 划线 笔记 批注 高亮', () => emit('vp:cmd-notes')],
  ['toggle-tts', '朗读 / 暂停当前文章（听文章）', 'R', 'tts read audio speak 朗读 听文章 语音', () => emit('vp:cmd-tts'), true],
  ['toggle-sidebar', '收起 / 展开左侧目录栏', '\\', 'sidebar collapse drawer 目录 侧边栏 收起 展开', () => emit('vp:cmd-sidebar'), true],
]

const SHORTCUTS: [string[], string][] = [
  [['⌘K', 'Ctrl K'], '打开全局快速搜索与命令面板'], [['/'], '聚焦搜索（资源页为本页筛选）'],
  [['\\'], '收起 / 展开左侧目录栏'], [['Shift+J', 'Alt+↓'], '跳转到下一节标题'],
  [['Shift+K', 'Alt+↑'], '跳转到上一节标题'], [['['], '跳转到上一篇文档'],
  [[']'], '跳转到下一篇文档'], [['F'], '开启 / 关闭段落聚焦模式'],
  [['H'], '打开 / 关闭划线与笔记抽屉'], [['B'], '收藏 / 取消收藏当前文档'],
  [['R'], '开始 / 暂停语音朗读'], [['Z'], '进入 / 退出沉浸阅读模式'],
  [['Esc'], '关闭弹窗 / 退出专注模式'], [['←', '→'], '灯箱预览中切换上/下一张图片'],
  [['?'], '显示键盘快捷键速查'],
]

let cache: SearchEntry[] | null = null
let loading: Promise<SearchEntry[]> | null = null
let searchSeq = 0
let activeCategory = ''
const bodySegCache = new Map<number, Promise<BodySegData>>()

export function loadIndex(): Promise<SearchEntry[]> {
  if (cache) return Promise.resolve(cache)
  return (loading ||= fetch('/search-index.json')
    .then((r) => r.json())
    .then((d: SearchEntry[]) => (cache = Array.isArray(d) ? d : []))
    .catch(() => [] as SearchEntry[]))
}

function loadBodySegment(segIdx: number): Promise<BodySegData> {
  const hit = bodySegCache.get(segIdx)
  if (hit) return hit
  const p = fetch(`/search-body.${String(segIdx).padStart(3, '0')}.json`)
    .then((r) => r.json())
    .then((s: string) => {
      const raw = typeof s === 'string' ? s.split('\n') : []
      return { raw, lower: raw.map((l) => l.toLowerCase()) }
    })
    .catch(() => ({ raw: [], lower: [] }))
  bodySegCache.set(segIdx, p)
  return p
}

async function collectBodyHits(items: SearchEntry[], q: string, cat: string, exclude: Set<string>, seq: number): Promise<SearchHit[]> {
  const ql = q.toLowerCase()
  const wordTerms = ql.split(/\s+/).filter((x) => x.length >= 2)
  const tokens = [...new Set(tokenize(ql))]
  if (!tokens.length) return []
  const segCount = Math.ceil(items.length / BODY_SEG)
  const hits: SearchHit[] = []
  for (let b = 0; b < segCount; b += 3) {
    if (seq !== searchSeq) return hits
    const indices = Array.from({ length: Math.min(3, segCount - b) }, (_, k) => b + k)
    const segs = await Promise.all(indices.map(loadBodySegment))
    if (seq !== searchSeq) return hits
    for (let k = 0; k < indices.length; k++) {
      const seg = segs[k]
      const start = indices[k] * BODY_SEG
      for (let i = 0; i < seg.lower.length; i++) {
        const entry = items[start + i]
        if (!entry || (cat && entry.c !== cat) || exclude.has(entry.u)) continue
        const lower = seg.lower[i]
        if (lower && tokens.every((t) => lower.includes(t))) {
          hits.push({ ...entry, snippet: makeSnippet(seg.raw[i] || '', lower, wordTerms.length ? wordTerms : tokens) })
          if (hits.length >= MAX_SEARCH_RESULTS) return hits
        }
      }
    }
  }
  return hits
}

const readRecentSearches = () => readStorage<string[]>(RECENT_SEARCHES_KEY, []).filter((x) => typeof x === 'string').slice(0, 5)
const recordRecentSearch = (q: string) => {
  const clean = q.trim()
  if (clean.length >= 2 && !clean.startsWith('>'))
    writeStorage(RECENT_SEARCHES_KEY, [clean, ...readRecentSearches().filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 5))
}
const renderLinkGroup = (title: string, items: { t: string; u: string; c: string }[]) =>
  items.length
    ? `<div class="vp-palette-group"><p class="vp-palette-group-title">${title}</p>${items.map((d) =>
        `<a class="vp-palette-item" href="${escapeHtml(d.u)}"><span class="vp-palette-item-title">${escapeHtml(d.t)}</span><span class="vp-palette-item-cat">${escapeHtml(d.c)}</span></a>`
      ).join('')}</div>`
    : ''
const renderCmdBtn = ([id, label, hint]: CmdDef, cls = '') =>
  `<button type="button" class="vp-palette-item vp-palette-cmd${cls}" data-cmd-id="${id}"><span class="vp-palette-item-title">${escapeHtml(label)}</span><span class="vp-palette-item-cat">${escapeHtml(hint)}</span></button>`

async function openRandomDoc() {
  const items = await loadIndex()
  if (!items.length) return
  const pool = items.filter((it) => it.u && it.u !== window.location.pathname)
  const pick = (pool.length ? pool : items)[Math.floor(Math.random() * (pool.length || items.length))]
  if (pick?.u) navigateTo(pick.u)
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
        if (!target || !box.contains(target)) { const r = box.querySelector<HTMLElement>('.vp-search-results'); if (r) r.hidden = true }
      })
    })
  }
  const renderHits = (hits: SearchHit[], q: string, pending = false) => {
    results.innerHTML = !hits.length && !pending
      ? '<p class="vp-search-empty">没有匹配的结果</p>'
      : hits.map((e) => `<a class="vp-search-item" href="${e.u}"><span class="vp-search-item-title">${highlight(e.t, q)}</span><span class="vp-search-item-desc">${highlight((e.snippet || e.d || '').slice(0, 130), q)}</span></a>`).join('')
        + (pending ? '<p class="vp-search-loading">正在检索正文全文…</p>' : '')
    results.hidden = false
  }
  const run = async (query: string) => {
    const q = query.trim()
    if (!q) { results.hidden = true; results.innerHTML = ''; return }
    const seq = ++searchSeq
    const items = await loadIndex()
    if (seq !== searchSeq) return
    const metaHits = collectMetaHits(items, q, '')
    const needBody = metaHits.length < 8 && q.length >= 2
    renderHits(metaHits, q, needBody)
    if (needBody) {
      const bodyHits = await collectBodyHits(items, q, '', new Set(metaHits.map((x) => x.u)), seq)
      if (seq === searchSeq) renderHits([...metaHits, ...bodyHits].slice(0, MAX_SEARCH_RESULTS), q, false)
    }
  }
  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => { if (timer) clearTimeout(timer); timer = setTimeout(() => void run(input.value), 100) })
  input.addEventListener('focus', () => { void loadIndex(); if (input.value.trim()) void run(input.value) })
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { results.hidden = true; input.blur() } })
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
  if (input) { input.value = opts?.query || ''; input.focus(); input.dispatchEvent(new Event('vp:palette-refresh')) }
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
  const selectable = () => Array.from(results.querySelectorAll<HTMLElement>('.vp-palette-item'))
  const paintActive = () => {
    const els = selectable()
    if (!els.length) return
    active = Math.max(0, Math.min(active, els.length - 1))
    els.forEach((n, i) => n.classList.toggle('is-active', i === active))
    els[active]?.scrollIntoView({ block: 'nearest' })
  }
  const syncCats = () => catBar?.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((b) => {
    const on = (b.dataset.cat || '') === activeCategory
    b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on))
  })
  const renderEmptyState = () => {
    if (catBar) catBar.hidden = false
    const isDoc = !!document.querySelector('.vp-doc-title')
    const searches = readRecentSearches()
    results.innerHTML =
      renderLinkGroup('我的收藏 ★', readStorage<{ t: string; u: string; c: string }[]>(BOOKMARKS_KEY, []).slice(0, 6)) +
      renderLinkGroup('最近浏览', readStorage<{ t: string; u: string; c: string }[]>(RECENT_DOCS_KEY, []).slice(0, 4)) +
      (searches.length
        ? `<div class="vp-palette-group"><div class="vp-palette-group-head"><p class="vp-palette-group-title">最近搜索</p><button type="button" class="vp-palette-mini-btn" data-clear-searches>清空</button></div><div class="vp-palette-history">${searches.map((q) => `<button type="button" class="vp-palette-history-chip" data-fill-query="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join('')}</div></div>`
        : '') +
      renderLinkGroup('快捷导航', QUICK_LINKS) +
      `<div class="vp-palette-group"><p class="vp-palette-group-title">快捷命令（输入 &gt; 筛选）</p>${QUICK_COMMANDS.filter((c) => !c[5] || isDoc).slice(0, 5).map((c) => renderCmdBtn(c)).join('')}</div>`
    active = 0; paintActive()
  }
  const renderHits = (hits: SearchHit[], q: string, pending = false) => {
    if (catBar) catBar.hidden = false
    if (!hits.length && !pending) {
      results.innerHTML = `<p class="vp-palette-empty">未找到「${escapeHtml(q)}」相关文档${activeCategory ? '（试试切换为「全部」）' : ''}</p>`; return
    }
    results.innerHTML =
      (hits.length ? `<p class="vp-palette-result-count">找到 ${hits.length} 篇相关文档${pending ? ' · 正在检索正文…' : ''}</p>` : '') +
      hits.map((e, i) =>
        `<a class="vp-palette-item${i === 0 ? ' is-active' : ''}" href="${escapeHtml(e.u)}" data-record-query="${escapeHtml(q)}"><span class="vp-palette-item-title">${highlight(e.t, q)}</span><span class="vp-palette-item-desc">${highlight((e.snippet || e.d || '').slice(0, 140), q)}</span><span class="vp-palette-item-cat">${escapeHtml(e.dt ? `${e.c} · ${e.dt}` : e.c)}</span><span class="vp-palette-enter" aria-hidden="true">↵</span></a>`
      ).join('') +
      (!hits.length && pending ? '<p class="vp-palette-loading">正在检索正文全文…</p>' : '')
    active = 0; paintActive()
  }
  const render = async () => {
    const q = input.value.trim()
    if (clearBtn) clearBtn.hidden = !q
    if (paletteMode === 'shortcuts' && !q) {
      if (catBar) catBar.hidden = true
      results.innerHTML = `<div class="vp-palette-group"><p class="vp-palette-group-title">键盘快捷键</p><div class="vp-shortcuts-grid">${SHORTCUTS.map(([keys, label]) => `<div class="vp-shortcut-row"><span class="vp-shortcut-label">${escapeHtml(label)}</span><span class="vp-shortcut-keys">${keys.map((k) => `<kbd>${escapeHtml(k)}</kbd>`).join('')}</span></div>`).join('')}</div></div>`
      return
    }
    paletteMode = 'search'
    if (q.startsWith('>')) {
      if (catBar) catBar.hidden = true
      const f = q.slice(1).trim().toLowerCase()
      const isDoc = !!document.querySelector('.vp-doc-title')
      const list = QUICK_COMMANDS.filter((c) => (!c[5] || isDoc) && (!f || c[1].toLowerCase().includes(f) || c[3].toLowerCase().includes(f)))
      results.innerHTML = list.length
        ? `<div class="vp-palette-group"><p class="vp-palette-group-title">快捷命令</p>${list.map((c, i) => renderCmdBtn(c, i === 0 ? ' is-active' : '')).join('')}</div>`
        : '<p class="vp-palette-empty">没有匹配的命令</p>'
      active = 0; return
    }
    if (!q) { renderEmptyState(); return }
    const seq = ++searchSeq
    const items = await loadIndex()
    if (seq !== searchSeq) return
    const metaHits = collectMetaHits(items, q, activeCategory)
    const needBody = metaHits.length < 8 && q.length >= 2
    renderHits(metaHits, q, needBody)
    if (needBody) {
      const bodyHits = await collectBodyHits(items, q, activeCategory, new Set(metaHits.map((x) => x.u)), seq)
      if (seq === searchSeq) renderHits([...metaHits, ...bodyHits].slice(0, MAX_SEARCH_RESULTS), q, false)
    }
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => { if (timer) clearTimeout(timer); timer = setTimeout(() => void render(), 90) })
  input.addEventListener('vp:palette-refresh', () => { syncCats(); void render() })
  clearBtn?.addEventListener('click', () => { input.value = ''; input.focus(); void render() })
  catBar?.addEventListener('click', (e) => {
    const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-cat]')
    if (!btn) return
    activeCategory = btn.dataset.cat || ''; syncCats(); input.focus(); void render()
  })
  results.addEventListener('click', (e) => {
    const t = e.target as Element | null
    if (!t) return
    if (t.closest('[data-clear-searches]')) { try { localStorage.removeItem(RECENT_SEARCHES_KEY) } catch {} renderEmptyState(); return }
    const chip = t.closest<HTMLButtonElement>('[data-fill-query]')
    if (chip) { input.value = chip.dataset.fillQuery || ''; input.focus(); void render(); return }
    const cmdBtn = t.closest<HTMLButtonElement>('[data-cmd-id]')
    if (cmdBtn) { const cmd = QUICK_COMMANDS.find((c) => c[0] === cmdBtn.dataset.cmdId); if (cmd) { dialog.close(); cmd[4]() } return }
    const link = t.closest<HTMLAnchorElement>('a.vp-palette-item')
    if (link) { recordRecentSearch(link.dataset.recordQuery || input.value); dialog.close() }
  })
  input.addEventListener('keydown', (e) => {
    const els = selectable()
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (els.length) { active = (active + (e.key === 'ArrowDown' ? 1 : -1) + els.length) % els.length; paintActive() }
    } else if (e.key === 'Enter' && els[active]) { e.preventDefault(); els[active].click() }
  })
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close() })
  syncCats()

  if (paletteGlobalsBound) return
  paletteGlobalsBound = true
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); paletteOpen({ mode: 'search' }) }
  })
  document.addEventListener('click', (e) => {
    if ((e.target as Element | null)?.closest?.('[data-vp-palette-open]')) { e.preventDefault(); paletteOpen({ mode: 'search' }) }
  })
  document.addEventListener('vp:palette-open', (e: any) => paletteOpen(e.detail))
  document.addEventListener('vp:cmd-random', () => void openRandomDoc())
  document.addEventListener('astro:before-swap', () => {
    const d = document.getElementById('vp-palette') as HTMLDialogElement | null
    if (d?.open) d.close()
  })
}
