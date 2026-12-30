/**
 * 划词高亮、批注弹窗与划线笔记抽屉（localStorage['vp-highlights']，最多 500 条）
 * 使用精确文本偏移 + 24 字前后缀上下文锚定；全程安全 DOM 构建。
 */
import { copyText, emitToast, el, navigateTo, normUrl, readStorage, writeStorage } from './dom.ts'
import { locateHighlightOffset, shouldHideSelectionBarOnScroll } from '../lib/highlight-core.ts'

const HIGHLIGHTS_KEY = 'vp-highlights'
const MAX_HIGHLIGHTS = 500
const CONTEXT_LEN = 24
const SKIP_SELECTOR =
  '.vp-code-block, .vp-table-toolbar, .vp-heading-anchor, .mermaid, .markmap-container, .vp-doc-endbar, script, style, button, input, textarea, select, svg'

export type HighlightColor = 'amber' | 'mint' | 'sky'
export interface HighlightRecord {
  id: string; url: string; title: string; text: string; prefix: string; suffix: string
  color: HighlightColor; note: string; heading: string; ts: number
}
interface PendingSelection {
  start: number; end: number; text: string; prefix: string; suffix: string; heading: string; rect: DOMRect
}

const COLOR_LABELS: Record<HighlightColor, string> = { amber: '暖黄', mint: '薄荷', sky: '浅蓝' }
const COLORS: HighlightColor[] = ['amber', 'mint', 'sky']

let pendingSelection: PendingSelection | null = null
let activePopoverId: string | null = null
let activeDrawerTab: 'page' | 'all' = 'page'
let selTimer: ReturnType<typeof setTimeout> | undefined
let shownScrollY = 0

const readHighlights = (): HighlightRecord[] => {
  const list = readStorage<HighlightRecord[]>(HIGHLIGHTS_KEY, [])
  return Array.isArray(list) ? list : []
}
const pageHighlights = (url = window.location.pathname) => {
  const target = normUrl(url)
  return readHighlights().filter((h) => normUrl(h.url) === target)
}
const syncCounts = () => {
  const n = pageHighlights().length
  document.querySelectorAll<HTMLElement>('[data-notes-count]').forEach((node) => {
    node.textContent = n > 0 ? ` (${n})` : ''
  })
}
const saveHighlights = (list: HighlightRecord[]) => {
  writeStorage(HIGHLIGHTS_KEY, list.slice(0, MAX_HIGHLIGHTS))
  syncCounts()
}
const makeQuote = (text: string, title: string, url: string) => {
  const abs = url.startsWith('http') ? url : `${window.location.origin}${url}`
  return `${text.split('\n').map((l) => `> ${l}`).join('\n')}\n> — [${title}](${abs})`
}
const docTitle = () => document.querySelector('.vp-doc-title')?.textContent?.trim() || document.title
const isSkippedNode = (node: Node) =>
  !!(node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement)?.closest(SKIP_SELECTOR)

function collectTextNodes(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (!n.nodeValue || isSkippedNode(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  })
  const nodes: Text[] = []
  const starts: number[] = []
  let full = ''
  for (let cur = walker.nextNode(); cur; cur = walker.nextNode()) {
    const t = cur as Text
    nodes.push(t)
    starts.push(full.length)
    full += t.nodeValue || ''
  }
  return { nodes, starts, full }
}

function findNearestHeading(root: HTMLElement, range: Range): string {
  let best = ''
  for (const h of root.querySelectorAll<HTMLElement>('h2, h3')) {
    const pos = h.compareDocumentPosition(range.startContainer)
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING || pos & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      const clone = h.cloneNode(true) as HTMLElement
      clone.querySelectorAll('.vp-heading-anchor').forEach((a) => a.remove())
      best = (clone.textContent || '').trim()
    } else break
  }
  return best
}

function rangeToOffset(root: HTMLElement, range: Range) {
  const { nodes, starts, full } = collectTextNodes(root)
  if (!nodes.length) return null
  let start = -1
  let end = -1
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]
    const len = node.nodeValue?.length || 0
    if (start < 0 && range.startContainer === node) start = starts[i] + range.startOffset
    if (range.endContainer === node) end = starts[i] + range.endOffset
    if (start < 0 && range.comparePoint(node, 0) >= 0) start = starts[i]
    if (start >= 0 && end < 0 && range.comparePoint(node, len) > 0) { end = starts[i]; break }
  }
  if (start < 0) return null
  if (end < 0) end = full.length
  return end > start ? { start, end, full } : null
}

function wrapOffsetRange(root: HTMLElement, start: number, end: number, rec: HighlightRecord) {
  const { nodes, starts } = collectTextNodes(root)
  const slices: { node: Text; from: number; to: number }[] = []
  for (let i = 0; i < nodes.length; i++) {
    const nStart = starts[i]
    const nLen = nodes[i].nodeValue?.length || 0
    if (nStart + nLen <= start || nStart >= end) continue
    const from = Math.max(0, start - nStart)
    const to = Math.min(nLen, end - nStart)
    if (to > from) slices.push({ node: nodes[i], from, to })
  }
  for (let i = slices.length - 1; i >= 0; i--) {
    let targetNode = slices[i].node
    const { from, to } = slices[i]
    const parent = targetNode.parentNode
    if (!parent) continue
    if (to < (targetNode.nodeValue?.length || 0)) targetNode.splitText(to)
    if (from > 0) targetNode = targetNode.splitText(from)
    if (!targetNode.nodeValue) continue
    const mark = el('mark', {
      class: 'vp-user-hl',
      tabIndex: 0,
      dataset: { hlId: rec.id, hlColor: rec.color, ...(rec.note ? { hasNote: '1' } : {}) },
    })
    parent.insertBefore(mark, targetNode)
    mark.appendChild(targetNode)
  }
}

function unwrapHighlight(id: string) {
  document.querySelectorAll<HTMLElement>(`mark.vp-user-hl[data-hl-id="${id}"]`).forEach((mark) => {
    const parent = mark.parentNode
    if (!parent) return
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark)
    parent.removeChild(mark)
    parent.normalize()
  })
}

function restorePageHighlights() {
  const root = document.querySelector<HTMLElement>('.vp-doc-content')
  if (!root) { syncCounts(); return }
  const existing = new Set(Array.from(root.querySelectorAll<HTMLElement>('mark.vp-user-hl'), (m) => m.dataset.hlId || ''))
  for (const rec of pageHighlights()) {
    if (existing.has(rec.id)) continue
    const loc = locateHighlightOffset(collectTextNodes(root).full, rec.text, rec.prefix, rec.suffix)
    if (loc) wrapOffsetRange(root, loc.start, loc.end, rec)
  }
  syncCounts()
}

function positionFloatingEl(node: HTMLElement, rect: DOMRect, gap = 10) {
  const margin = 12
  node.style.visibility = 'hidden'
  node.hidden = false
  node.style.left = '0px'
  node.style.top = '0px'
  const er = node.getBoundingClientRect()
  const w = er.width || 240
  const h = er.height || 40
  let top = rect.top - gap - h
  if (top < 72) top = rect.bottom + gap
  top = Math.max(margin, Math.min(top, window.innerHeight - h - margin))
  const left = Math.max(margin, Math.min(rect.left + rect.width / 2 - w / 2, window.innerWidth - w - margin))
  node.style.left = `${Math.round(left)}px`
  node.style.top = `${Math.round(top)}px`
  node.style.visibility = ''
}

function ensureSelectionBar(): HTMLElement {
  let bar = document.getElementById('vp-selection-bar')
  if (bar) return bar
  bar = el(
    'div',
    {
      id: 'vp-selection-bar',
      class: 'vp-selection-bar',
      role: 'toolbar',
      'aria-label': '划词操作',
      hidden: true,
      on: { mousedown: (e: Event) => { if ((e.target as Element | null)?.closest('button')) e.preventDefault() } },
    },
    ...COLORS.map((key) =>
      el('button', {
        type: 'button',
        class: `vp-sel-dot is-${key}`,
        title: `${COLOR_LABELS[key]}高亮`,
        'aria-label': `${COLOR_LABELS[key]}高亮`,
        dataset: { hlAdd: key },
      })
    ),
    el('span', { class: 'vp-sel-sep' }),
    el('button', { type: 'button', class: 'vp-sel-btn', 'data-hl-add-note': '', text: '批注' }),
    el('button', { type: 'button', class: 'vp-sel-btn', 'data-hl-copy-quote': '', text: '引用' }),
    el('button', { type: 'button', class: 'vp-sel-btn', 'data-hl-search': '', text: '搜索' })
  )
  document.body.appendChild(bar)
  return bar
}

function hideSelectionBar() {
  pendingSelection = null
  const bar = document.getElementById('vp-selection-bar')
  if (bar) bar.hidden = true
}

function captureCurrentSelection(): PendingSelection | null {
  const root = document.querySelector<HTMLElement>('.vp-doc-content')
  const sel = window.getSelection()
  if (!root || !sel || sel.isCollapsed || sel.rangeCount === 0) return null
  const trimmed = sel.toString().trim()
  if (trimmed.length < 2 || trimmed.length > 2000) return null
  const range = sel.getRangeAt(0)
  if (!root.contains(range.commonAncestorContainer) || isSkippedNode(range.startContainer) || isSkippedNode(range.endContainer)) return null
  if (document.querySelector('dialog[open]')) return null
  const offsets = rangeToOffset(root, range)
  if (!offsets) return null
  const raw = offsets.full.slice(offsets.start, offsets.end)
  const start = offsets.start + (raw.length - raw.trimStart().length)
  const end = offsets.end - (raw.length - raw.trimEnd().length)
  const rect = range.getBoundingClientRect()
  if (end <= start || (rect.width === 0 && rect.height === 0)) return null
  return {
    start, end,
    text: offsets.full.slice(start, end),
    prefix: offsets.full.slice(Math.max(0, start - CONTEXT_LEN), start),
    suffix: offsets.full.slice(end, Math.min(offsets.full.length, end + CONTEXT_LEN)),
    heading: findNearestHeading(root, range),
    rect,
  }
}

export function handleSelectionCheck() {
  const captured = captureCurrentSelection()
  if (!captured) { hideSelectionBar(); return }
  pendingSelection = captured
  hideInspector()
  shownScrollY = window.scrollY
  positionFloatingEl(ensureSelectionBar(), captured.rect, 10)
}

function createHighlight(color: HighlightColor, openNoteAfter = false) {
  const root = document.querySelector<HTMLElement>('.vp-doc-content')
  const captured = pendingSelection ?? captureCurrentSelection()
  if (!root || !captured) return
  const rec: HighlightRecord = {
    id: `hl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    url: window.location.pathname,
    title: docTitle(),
    text: captured.text,
    prefix: captured.prefix,
    suffix: captured.suffix,
    color,
    note: '',
    heading: captured.heading,
    ts: Date.now(),
  }
  wrapOffsetRange(root, captured.start, captured.end, rec)
  saveHighlights([rec, ...readHighlights()])
  window.getSelection()?.removeAllRanges()
  hideSelectionBar()
  if (openNoteAfter) {
    const firstMark = root.querySelector<HTMLElement>(`mark.vp-user-hl[data-hl-id="${rec.id}"]`)
    if (firstMark) openInspector(rec.id, firstMark)
  } else emitToast(`已添加${COLOR_LABELS[color]}划线`)
}

function hideInspector() {
  activePopoverId = null
  const pop = document.getElementById('vp-hl-popover')
  if (pop) pop.hidden = true
}

function ensureInspector(): HTMLElement {
  let pop = document.getElementById('vp-hl-popover')
  if (pop) return pop
  const ta = el('textarea', {
    class: 'vp-hl-note-input',
    rows: 3,
    placeholder: '记下这条划线的想法…',
    'aria-label': '批注内容',
    on: {
      keydown: (e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); saveCurrentNote(true) }
        else if (e.key === 'Escape') { e.stopPropagation(); hideInspector() }
      },
      blur: () => { if (activePopoverId) saveCurrentNote(false) },
    },
  })
  pop = el(
    'div',
    { id: 'vp-hl-popover', class: 'vp-hl-popover', role: 'dialog', 'aria-label': '编辑划线批注', hidden: true },
    el(
      'div', { class: 'vp-hl-pop-head' },
      el('div', { class: 'vp-hl-pop-dots' }, ...COLORS.map((c) =>
        el('button', {
          type: 'button', class: `vp-sel-dot is-${c}`, title: `切换为${COLOR_LABELS[c]}`,
          'aria-label': `切换为${COLOR_LABELS[c]}`, dataset: { hlRecolor: c },
        })
      )),
      el('button', { type: 'button', class: 'vp-hl-pop-close', 'data-hl-pop-close': '', 'aria-label': '关闭', text: '×' })
    ),
    ta,
    el(
      'div', { class: 'vp-hl-pop-foot' },
      el('button', { type: 'button', class: 'vp-hl-pop-btn is-danger', 'data-hl-delete': '', text: '删除' }),
      el(
        'div', { class: 'vp-hl-pop-right' },
        el('button', { type: 'button', class: 'vp-hl-pop-btn', 'data-hl-copy': '', text: '复制引用' }),
        el('button', { type: 'button', class: 'vp-hl-pop-btn is-primary', 'data-hl-save': '', text: '保存' })
      )
    )
  )
  document.body.appendChild(pop)
  return pop
}

function saveCurrentNote(notify = true) {
  if (!activePopoverId) return
  const ta = document.querySelector<HTMLTextAreaElement>('#vp-hl-popover .vp-hl-note-input')
  if (!ta) return
  const list = readHighlights()
  const item = list.find((h) => h.id === activePopoverId)
  if (!item) return
  const nextNote = ta.value.trim()
  if (item.note === nextNote && !notify) return
  item.note = nextNote
  saveHighlights(list)
  document.querySelectorAll<HTMLElement>(`mark.vp-user-hl[data-hl-id="${item.id}"]`).forEach((m) => {
    if (nextNote) m.dataset.hasNote = '1'
    else delete m.dataset.hasNote
  })
  if (notify) { emitToast('批注已保存'); hideInspector() }
}

function openInspector(id: string, anchor: HTMLElement) {
  const item = readHighlights().find((h) => h.id === id)
  if (!item) return
  activePopoverId = id
  const pop = ensureInspector()
  const ta = pop.querySelector<HTMLTextAreaElement>('.vp-hl-note-input')
  if (ta) ta.value = item.note || ''
  pop.querySelectorAll<HTMLElement>('[data-hl-recolor]').forEach((b) =>
    b.classList.toggle('is-active', b.dataset.hlRecolor === item.color)
  )
  positionFloatingEl(pop, anchor.getBoundingClientRect(), 8)
  if (ta) setTimeout(() => ta.focus(), 20)
}

function ensureNotesDrawer(): HTMLDialogElement {
  let drawer = document.getElementById('vp-notes-drawer') as HTMLDialogElement | null
  if (drawer) return drawer
  const searchInput = el('input', {
    type: 'search', class: 'vp-notes-search-input', placeholder: '搜索全站划线与批注…',
    'aria-label': '搜索全站划线与批注', on: { input: () => renderDrawer() },
  })
  drawer = el(
    'dialog',
    {
      id: 'vp-notes-drawer', class: 'vp-notes-drawer', 'aria-label': '划线与笔记',
      on: { click: (e: Event) => { if (e.target === drawer) drawer!.close() } },
    },
    el(
      'div', { class: 'vp-notes-head' },
      el('span', { class: 'vp-notes-title', text: '划线与笔记' }),
      el(
        'div', { class: 'vp-notes-head-actions' },
        el('button', { type: 'button', class: 'vp-notes-export-btn', 'data-notes-export': '', text: '复制 Markdown' }),
        el('button', { type: 'button', class: 'vp-icon-close', 'data-notes-close': '', 'aria-label': '关闭划线与笔记', text: '×' })
      )
    ),
    el(
      'div', { class: 'vp-notes-tabs', role: 'tablist' },
      el('button', { type: 'button', class: 'vp-notes-tab is-active', role: 'tab', dataset: { notesTab: 'page' } }),
      el('button', { type: 'button', class: 'vp-notes-tab', role: 'tab', dataset: { notesTab: 'all' } })
    ),
    el('div', { class: 'vp-notes-search-wrap', hidden: true }, searchInput),
    el('div', { class: 'vp-notes-body' })
  )
  document.body.appendChild(drawer)
  return drawer
}

function renderDrawer() {
  const drawer = document.getElementById('vp-notes-drawer')
  if (!drawer) return
  const all = readHighlights()
  const cur = pageHighlights()
  const tabPage = drawer.querySelector<HTMLButtonElement>('[data-notes-tab="page"]')
  const tabAll = drawer.querySelector<HTMLButtonElement>('[data-notes-tab="all"]')
  const searchWrap = drawer.querySelector<HTMLElement>('.vp-notes-search-wrap')
  const searchInput = drawer.querySelector<HTMLInputElement>('.vp-notes-search-input')
  const body = drawer.querySelector<HTMLElement>('.vp-notes-body')
  if (!tabPage || !tabAll || !body) return

  tabPage.textContent = `本文划线 (${cur.length})`
  tabAll.textContent = `全站划线库 (${all.length})`
  tabPage.classList.toggle('is-active', activeDrawerTab === 'page')
  tabAll.classList.toggle('is-active', activeDrawerTab === 'all')
  if (searchWrap) searchWrap.hidden = activeDrawerTab !== 'all'

  const q = activeDrawerTab === 'all' ? (searchInput?.value || '').trim().toLowerCase() : ''
  let list = activeDrawerTab === 'page' ? cur : all
  if (q) list = list.filter((h) => (h.text + h.note + h.title).toLowerCase().includes(q))

  body.textContent = ''
  if (!list.length) {
    body.appendChild(el('p', {
      class: 'vp-notes-empty',
      text: activeDrawerTab === 'page'
        ? '本文暂无划线。选中任意正文文字即可高亮、批注或复制引用。'
        : q ? '没有匹配的划线或批注。' : '全站划线库为空，阅读时选中文字即可开始积累笔记。',
    }))
    return
  }
  for (const h of list) {
    body.appendChild(el(
      'article', { class: `vp-note-card is-${h.color}` },
      el(
        'div', { class: 'vp-note-card-meta' },
        el('span', { class: 'vp-note-card-src', text: activeDrawerTab === 'page' ? h.heading || '正文' : h.title }),
        el('button', { type: 'button', class: 'vp-note-card-del', 'aria-label': '删除此条划线', dataset: { noteCardDel: h.id }, text: '删除' })
      ),
      el('button', { type: 'button', class: 'vp-note-card-quote', dataset: { noteCardJump: h.id, noteCardUrl: h.url }, text: h.text }),
      h.note ? el('p', { class: 'vp-note-card-note', text: h.note }) : null
    ))
  }
}

function buildMarkdownExport(): string {
  const list = activeDrawerTab === 'page' ? pageHighlights() : readHighlights()
  if (!list.length) return ''
  const groups = new Map<string, { title: string; url: string; items: HighlightRecord[] }>()
  for (const h of list) {
    const k = normUrl(h.url)
    const g = groups.get(k) ?? { title: h.title, url: h.url, items: [] }
    g.items.push(h)
    groups.set(k, g)
  }
  return Array.from(groups.values(), (g) => {
    const head = [`## [${g.title}](${window.location.origin}${g.url})`, '']
    for (const h of g.items) {
      const q = h.text.split('\n').map((l) => `> ${l}`).join('\n')
      head.push(`${h.heading ? `**${h.heading}**\n` : ''}${q}${h.note ? `\n- 批注：${h.note}` : ''}`, '')
    }
    return head.join('\n')
  }).join('\n---\n\n')
}

export function toggleNotesDrawer(forceTab?: 'page' | 'all') {
  const drawer = ensureNotesDrawer()
  if (drawer.open && !forceTab) { drawer.close(); return }
  activeDrawerTab = forceTab || (document.querySelector('.vp-doc-content') ? 'page' : 'all')
  renderDrawer()
  if (!drawer.open) drawer.showModal()
}

const w = window as any
if (!w.__vpHighlightsBound) {
  w.__vpHighlightsBound = true
  document.addEventListener('mouseup', () => setTimeout(handleSelectionCheck, 16))
  document.addEventListener('touchend', () => setTimeout(handleSelectionCheck, 60))
  document.addEventListener('selectionchange', () => {
    if (selTimer) clearTimeout(selTimer)
    selTimer = setTimeout(() => {
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || sel.toString().trim().length < 2) hideSelectionBar()
    }, 120)
  })
  document.addEventListener('click', async (e) => {
    const t = e.target as HTMLElement | null
    if (!t) return
    const addDot = t.closest<HTMLElement>('[data-hl-add]')
    if (addDot) { createHighlight(addDot.dataset.hlAdd as HighlightColor, false); return }
    if (t.closest('[data-hl-add-note]')) { createHighlight('amber', true); return }
    if (t.closest('[data-hl-copy-quote]')) {
      const cap = pendingSelection ?? captureCurrentSelection()
      if (cap) {
        if (await copyText(makeQuote(cap.text, docTitle(), window.location.pathname))) emitToast('已复制引用')
        window.getSelection()?.removeAllRanges()
        hideSelectionBar()
      }
      return
    }
    if (t.closest('[data-hl-search]')) {
      const cap = pendingSelection ?? captureCurrentSelection()
      if (cap) {
        window.getSelection()?.removeAllRanges()
        hideSelectionBar()
        document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { query: cap.text.slice(0, 40) } }))
      }
      return
    }
    const recolorBtn = t.closest<HTMLElement>('[data-hl-recolor]')
    if (recolorBtn && activePopoverId) {
      const color = recolorBtn.dataset.hlRecolor as HighlightColor
      const list = readHighlights()
      const item = list.find((h) => h.id === activePopoverId)
      if (item) {
        item.color = color
        saveHighlights(list)
        document.querySelectorAll<HTMLElement>(`mark.vp-user-hl[data-hl-id="${item.id}"]`).forEach((m) => (m.dataset.hlColor = color))
        document.querySelectorAll<HTMLElement>('[data-hl-recolor]').forEach((b) => b.classList.toggle('is-active', b.dataset.hlRecolor === color))
      }
      return
    }
    if (t.closest('[data-hl-save]')) { saveCurrentNote(true); return }
    if (t.closest('[data-hl-copy]') && activePopoverId) {
      const item = readHighlights().find((h) => h.id === activePopoverId)
      if (item && (await copyText(makeQuote(item.text, item.title, item.url)))) emitToast('已复制引用')
      return
    }
    if (t.closest('[data-hl-delete]') && activePopoverId) {
      const delId = activePopoverId
      saveHighlights(readHighlights().filter((h) => h.id !== delId))
      unwrapHighlight(delId); hideInspector(); emitToast('已删除划线')
      return
    }
    if (t.closest('[data-hl-pop-close]')) { hideInspector(); return }
    if (t.closest('[data-notes-drawer-open]')) { e.preventDefault(); toggleNotesDrawer(); return }
    if (t.closest('[data-notes-close]')) { (document.getElementById('vp-notes-drawer') as HTMLDialogElement | null)?.close(); return }
    const tabBtn = t.closest<HTMLElement>('[data-notes-tab]')
    if (tabBtn) { activeDrawerTab = tabBtn.dataset.notesTab === 'all' ? 'all' : 'page'; renderDrawer(); return }
    if (t.closest('[data-notes-export]')) {
      const md = buildMarkdownExport()
      if (!md) emitToast('当前没有可导出的划线')
      else if (await copyText(md)) emitToast('已复制 Markdown 笔记')
      return
    }
    const delCard = t.closest<HTMLElement>('[data-note-card-del]')
    if (delCard) {
      const id = delCard.dataset.noteCardDel || ''
      saveHighlights(readHighlights().filter((h) => h.id !== id))
      unwrapHighlight(id); renderDrawer(); emitToast('已删除划线')
      return
    }
    const jump = t.closest<HTMLElement>('[data-note-card-jump]')
    if (jump) {
      const id = jump.dataset.noteCardJump || ''
      const targetUrl = jump.dataset.noteCardUrl || ''
      ;(document.getElementById('vp-notes-drawer') as HTMLDialogElement | null)?.close()
      if (normUrl(targetUrl) === normUrl(window.location.pathname)) {
        const mark = document.querySelector<HTMLElement>(`mark.vp-user-hl[data-hl-id="${id}"]`)
        if (mark) {
          mark.scrollIntoView({ behavior: 'smooth', block: 'center' })
          mark.classList.remove('is-hl-pulse'); void mark.offsetWidth; mark.classList.add('is-hl-pulse')
          setTimeout(() => mark.classList.remove('is-hl-pulse'), 1600)
        }
      } else if (targetUrl) navigateTo(targetUrl)
      return
    }
    const hlMark = t.closest<HTMLElement>('mark.vp-user-hl')
    if (hlMark?.dataset.hlId) { hideSelectionBar(); openInspector(hlMark.dataset.hlId, hlMark); return }
    const pop = document.getElementById('vp-hl-popover')
    if (pop && !pop.hidden && !pop.contains(t)) hideInspector()
  })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hideSelectionBar(); hideInspector() } })
  document.addEventListener('vp:cmd-notes', () => toggleNotesDrawer())
  window.addEventListener('scroll', () => {
    if (pendingSelection && shouldHideSelectionBarOnScroll(shownScrollY, window.scrollY)) hideSelectionBar()
  }, { passive: true })
  document.addEventListener('astro:before-swap', () => {
    hideSelectionBar(); hideInspector()
    const d = document.getElementById('vp-notes-drawer') as HTMLDialogElement | null
    if (d?.open) d.close()
  })
  document.addEventListener('astro:page-load', restorePageHighlights)
}

restorePageHighlights()
