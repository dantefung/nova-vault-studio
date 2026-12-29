/**
 * Readwise / Medium 风格划词高亮、批注弹窗与划线笔记抽屉
 *
 * - 数据持久化于 localStorage['vp-highlights']（最多 500 条）。
 * - 使用精确文本偏移 + 24 字前后缀上下文锚定，刷新与 SPA 切页后自动无损还原。
 * - 工具栏按钮 mousedown preventDefault()，避免点击时清掉浏览器选区。
 * - 全程使用 textContent / 安全 DOM 构建，绝不拼接未转义 HTML。
 */

const HIGHLIGHTS_KEY = 'vp-highlights'
const MAX_HIGHLIGHTS = 500
const CONTEXT_LEN = 24
const SKIP_SELECTOR =
  '.vp-code-block, .vp-table-toolbar, .vp-heading-anchor, .mermaid, .markmap-container, .vp-doc-endbar, script, style, button, input, textarea, select, svg'

export type HighlightColor = 'amber' | 'mint' | 'sky'

export interface HighlightRecord {
  id: string
  url: string
  title: string
  text: string
  prefix: string
  suffix: string
  color: HighlightColor
  note: string
  heading: string
  ts: number
}

const COLOR_LABELS: Record<HighlightColor, string> = {
  amber: '暖黄',
  mint: '薄荷',
  sky: '浅蓝',
}

interface PendingSelection {
  start: number
  end: number
  text: string
  prefix: string
  suffix: string
  heading: string
  rect: DOMRect
}

let pendingSelection: PendingSelection | null = null
let activePopoverId: string | null = null
let activeDrawerTab: 'page' | 'all' = 'page'
let selTimer: ReturnType<typeof setTimeout> | undefined

function toast(msg: string) {
  document.dispatchEvent(new CustomEvent('vp:toast', { detail: msg }))
}

function normUrl(u: string): string {
  return u.replace(/\/+$/, '') || '/'
}

function readHighlights(): HighlightRecord[] {
  try {
    const raw = localStorage.getItem(HIGHLIGHTS_KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

function saveHighlights(list: HighlightRecord[]) {
  try {
    localStorage.setItem(HIGHLIGHTS_KEY, JSON.stringify(list.slice(0, MAX_HIGHLIGHTS)))
  } catch {}
  syncCounts()
}

function pageHighlights(url = window.location.pathname): HighlightRecord[] {
  const target = normUrl(url)
  return readHighlights().filter((h) => normUrl(h.url) === target)
}

function syncCounts() {
  const n = pageHighlights().length
  document.querySelectorAll<HTMLElement>('[data-notes-count]').forEach((el) => {
    el.textContent = n > 0 ? ` (${n})` : ''
  })
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {}
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

function makeQuote(text: string, title: string, url: string): string {
  const abs = url.startsWith('http') ? url : `${window.location.origin}${url}`
  const quoted = text
    .split('\n')
    .map((line) => `> ${line}`)
    .join('\n')
  return `${quoted}\n> — [${title}](${abs})`
}

/* ── 文本节点索引与精确锚定引擎 ──────────────────────────── */

function isSkippedNode(node: Node): boolean {
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement
  return !!el?.closest(SKIP_SELECTOR)
}

function collectTextNodes(root: HTMLElement): { nodes: Text[]; starts: number[]; full: string } {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue) return NodeFilter.FILTER_REJECT
      return isSkippedNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    },
  })
  const nodes: Text[] = []
  const starts: number[] = []
  let full = ''
  let cur: Node | null
  while ((cur = walker.nextNode())) {
    const t = cur as Text
    nodes.push(t)
    starts.push(full.length)
    full += t.nodeValue || ''
  }
  return { nodes, starts, full }
}

function findNearestHeading(root: HTMLElement, range: Range): string {
  const headings = Array.from(root.querySelectorAll<HTMLElement>('h2, h3'))
  let best = ''
  for (const h of headings) {
    const pos = h.compareDocumentPosition(range.startContainer)
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING || pos & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      const clone = h.cloneNode(true) as HTMLElement
      clone.querySelectorAll('.vp-heading-anchor').forEach((a) => a.remove())
      best = (clone.textContent || '').trim()
    } else {
      break
    }
  }
  return best
}

function rangeToOffset(
  root: HTMLElement,
  range: Range
): { start: number; end: number; full: string } | null {
  const { nodes, starts, full } = collectTextNodes(root)
  if (!nodes.length) return null

  let start = -1
  let end = -1

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]
    const len = node.nodeValue?.length || 0
    if (start < 0 && range.startContainer === node) {
      start = starts[i] + range.startOffset
    }
    if (range.endContainer === node) {
      end = starts[i] + range.endOffset
    }
    // 选区边界落在元素节点上时，用 Range 比较定位
    if (start < 0 && range.comparePoint(node, 0) >= 0) {
      start = starts[i]
    }
    if (start >= 0 && end < 0 && range.comparePoint(node, len) > 0) {
      end = starts[i]
      break
    }
  }

  if (start < 0) return null
  if (end < 0) end = full.length
  if (end <= start) return null
  return { start, end, full }
}

function locateRecord(full: string, rec: HighlightRecord): { start: number; end: number } | null {
  if (!rec.text) return null
  const needle = rec.text
  if (rec.prefix || rec.suffix) {
    const fullNeedle = `${rec.prefix}${needle}${rec.suffix}`
    const exactIdx = full.indexOf(fullNeedle)
    if (exactIdx >= 0) {
      const start = exactIdx + rec.prefix.length
      return { start, end: start + needle.length }
    }
    // 前缀或后缀单侧匹配
    if (rec.prefix) {
      const pIdx = full.indexOf(`${rec.prefix}${needle}`)
      if (pIdx >= 0) {
        const start = pIdx + rec.prefix.length
        return { start, end: start + needle.length }
      }
    }
    if (rec.suffix) {
      const sIdx = full.indexOf(`${needle}${rec.suffix}`)
      if (sIdx >= 0) return { start: sIdx, end: sIdx + needle.length }
    }
  }

  const first = full.indexOf(needle)
  if (first >= 0) {
    return { start: first, end: first + needle.length }
  }
  return null
}

function wrapOffsetRange(
  root: HTMLElement,
  start: number,
  end: number,
  rec: HighlightRecord
) {
  const { nodes, starts } = collectTextNodes(root)
  const slices: { node: Text; from: number; to: number }[] = []

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]
    const nStart = starts[i]
    const nLen = node.nodeValue?.length || 0
    const nEnd = nStart + nLen
    if (nEnd <= start || nStart >= end) continue
    const from = Math.max(0, start - nStart)
    const to = Math.min(nLen, end - nStart)
    if (to > from) {
      slices.push({ node, from, to })
    }
  }

  // 倒序包裹，避免 splitText 偏移前序节点
  for (let i = slices.length - 1; i >= 0; i--) {
    const { node, from, to } = slices[i]
    const parent = node.parentNode
    if (!parent) continue
    let targetNode = node
    if (to < (targetNode.nodeValue?.length || 0)) {
      targetNode.splitText(to)
    }
    if (from > 0) {
      targetNode = targetNode.splitText(from)
    }
    if (!targetNode.nodeValue) continue
    const mark = document.createElement('mark')
    mark.className = 'vp-user-hl'
    mark.dataset.hlId = rec.id
    mark.dataset.hlColor = rec.color
    if (rec.note) mark.dataset.hasNote = '1'
    mark.tabIndex = 0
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
  if (!root) {
    syncCounts()
    return
  }
  const existingMarks = new Set(
    Array.from(root.querySelectorAll<HTMLElement>('mark.vp-user-hl')).map((m) => m.dataset.hlId || '')
  )
  const items = pageHighlights()
  for (const rec of items) {
    if (existingMarks.has(rec.id)) continue
    const { full } = collectTextNodes(root)
    const loc = locateRecord(full, rec)
    if (loc) wrapOffsetRange(root, loc.start, loc.end, rec)
  }
  syncCounts()
}

/* ── 悬浮划词工具条 ──────────────────────────────────────── */

function ensureSelectionBar(): HTMLElement {
  let bar = document.getElementById('vp-selection-bar')
  if (bar) return bar

  bar = document.createElement('div')
  bar.id = 'vp-selection-bar'
  bar.className = 'vp-selection-bar'
  bar.setAttribute('role', 'toolbar')
  bar.setAttribute('aria-label', '划词操作')
  bar.hidden = true

  const colors: { key: HighlightColor; title: string }[] = [
    { key: 'amber', title: '暖黄高亮' },
    { key: 'mint', title: '薄荷高亮' },
    { key: 'sky', title: '浅蓝高亮' },
  ]
  for (const c of colors) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = `vp-sel-dot is-${c.key}`
    btn.dataset.hlAdd = c.key
    btn.title = c.title
    btn.setAttribute('aria-label', c.title)
    bar.appendChild(btn)
  }

  const sep = document.createElement('span')
  sep.className = 'vp-sel-sep'
  bar.appendChild(sep)

  const addBtn = (label: string, attr: string, val = '') => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'vp-sel-btn'
    b.textContent = label
    b.setAttribute(attr, val)
    bar!.appendChild(b)
    return b
  }

  addBtn('批注', 'data-hl-add-note')
  addBtn('引用', 'data-hl-copy-quote')
  addBtn('搜索', 'data-hl-search')

  // 防止点击工具栏时清掉浏览器选区
  bar.addEventListener('mousedown', (e) => {
    if ((e.target as Element | null)?.closest('button')) {
      e.preventDefault()
    }
  })

  document.body.appendChild(bar)
  return bar
}

function positionFloatingEl(el: HTMLElement, rect: DOMRect, gap = 10) {
  const margin = 12
  el.style.visibility = 'hidden'
  el.hidden = false
  el.style.left = '0px'
  el.style.top = '0px'

  const er = el.getBoundingClientRect()
  const w = er.width || 240
  const h = er.height || 40

  let top = rect.top - gap - h
  if (top < 72) {
    top = rect.bottom + gap
  }
  top = Math.max(margin, Math.min(top, window.innerHeight - h - margin))

  const center = rect.left + rect.width / 2 - w / 2
  const left = Math.max(margin, Math.min(center, window.innerWidth - w - margin))

  el.style.left = `${Math.round(left)}px`
  el.style.top = `${Math.round(top)}px`
  el.style.visibility = ''
}

function hideSelectionBar() {
  pendingSelection = null
  const bar = document.getElementById('vp-selection-bar')
  if (bar) bar.hidden = true
}

function captureCurrentSelection(): PendingSelection | null {
  const root = document.querySelector<HTMLElement>('.vp-doc-content')
  if (!root) return null
  const sel = window.getSelection()
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null
  const text = sel.toString().trim()
  if (text.length < 2 || text.length > 2000) return null

  const range = sel.getRangeAt(0)
  if (!root.contains(range.commonAncestorContainer)) return null
  if (isSkippedNode(range.startContainer) || isSkippedNode(range.endContainer)) return null
  if (document.querySelector('dialog[open]')) return null

  const offsets = rangeToOffset(root, range)
  if (!offsets) return null

  // 用 trim 后的真实位置微调 start/end
  const rawSlice = offsets.full.slice(offsets.start, offsets.end)
  const leadTrim = rawSlice.length - rawSlice.trimStart().length
  const trailTrim = rawSlice.length - rawSlice.trimEnd().length
  const start = offsets.start + leadTrim
  const end = offsets.end - trailTrim
  if (end <= start) return null

  const exactText = offsets.full.slice(start, end)
  const prefix = offsets.full.slice(Math.max(0, start - CONTEXT_LEN), start)
  const suffix = offsets.full.slice(end, Math.min(offsets.full.length, end + CONTEXT_LEN))
  const rect = range.getBoundingClientRect()
  if (rect.width === 0 && rect.height === 0) return null

  return {
    start,
    end,
    text: exactText,
    prefix,
    suffix,
    heading: findNearestHeading(root, range),
    rect,
  }
}

function handleSelectionCheck() {
  const captured = captureCurrentSelection()
  if (!captured) {
    hideSelectionBar()
    return
  }
  pendingSelection = captured
  hideInspector()
  const bar = ensureSelectionBar()
  positionFloatingEl(bar, captured.rect, 10)
}

function createHighlight(color: HighlightColor, openNoteAfter = false) {
  const root = document.querySelector<HTMLElement>('.vp-doc-content')
  const captured = pendingSelection ?? captureCurrentSelection()
  if (!root || !captured) return

  const title =
    document.querySelector('.vp-doc-title')?.textContent?.trim() || document.title
  const id = `hl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
  const rec: HighlightRecord = {
    id,
    url: window.location.pathname,
    title,
    text: captured.text,
    prefix: captured.prefix,
    suffix: captured.suffix,
    color,
    note: '',
    heading: captured.heading,
    ts: Date.now(),
  }

  wrapOffsetRange(root, captured.start, captured.end, rec)

  const list = readHighlights()
  list.unshift(rec)
  saveHighlights(list)

  window.getSelection()?.removeAllRanges()
  hideSelectionBar()

  if (openNoteAfter) {
    const firstMark = root.querySelector<HTMLElement>(`mark.vp-user-hl[data-hl-id="${id}"]`)
    if (firstMark) openInspector(id, firstMark)
  } else {
    toast(`已添加${COLOR_LABELS[color]}划线`)
  }
}

/* ── 既有划线检查与批注弹窗 ──────────────────────────────── */

function hideInspector() {
  activePopoverId = null
  const pop = document.getElementById('vp-hl-popover')
  if (pop) pop.hidden = true
}

function ensureInspector(): HTMLElement {
  let pop = document.getElementById('vp-hl-popover')
  if (pop) return pop

  pop = document.createElement('div')
  pop.id = 'vp-hl-popover'
  pop.className = 'vp-hl-popover'
  pop.setAttribute('role', 'dialog')
  pop.setAttribute('aria-label', '编辑划线批注')
  pop.hidden = true

  const head = document.createElement('div')
  head.className = 'vp-hl-pop-head'

  const dots = document.createElement('div')
  dots.className = 'vp-hl-pop-dots'
  ;(['amber', 'mint', 'sky'] as HighlightColor[]).forEach((c) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = `vp-sel-dot is-${c}`
    b.dataset.hlRecolor = c
    b.title = `切换为${COLOR_LABELS[c]}`
    b.setAttribute('aria-label', `切换为${COLOR_LABELS[c]}`)
    dots.appendChild(b)
  })

  const closeBtn = document.createElement('button')
  closeBtn.type = 'button'
  closeBtn.className = 'vp-hl-pop-close'
  closeBtn.dataset.hlPopClose = ''
  closeBtn.setAttribute('aria-label', '关闭')
  closeBtn.textContent = '×'

  head.append(dots, closeBtn)

  const ta = document.createElement('textarea')
  ta.className = 'vp-hl-note-input'
  ta.rows = 3
  ta.placeholder = '记下这条划线的想法…'
  ta.setAttribute('aria-label', '批注内容')

  const foot = document.createElement('div')
  foot.className = 'vp-hl-pop-foot'

  const delBtn = document.createElement('button')
  delBtn.type = 'button'
  delBtn.className = 'vp-hl-pop-btn is-danger'
  delBtn.dataset.hlDelete = ''
  delBtn.textContent = '删除'

  const right = document.createElement('div')
  right.className = 'vp-hl-pop-right'

  const copyBtn = document.createElement('button')
  copyBtn.type = 'button'
  copyBtn.className = 'vp-hl-pop-btn'
  copyBtn.dataset.hlCopy = ''
  copyBtn.textContent = '复制引用'

  const saveBtn = document.createElement('button')
  saveBtn.type = 'button'
  saveBtn.className = 'vp-hl-pop-btn is-primary'
  saveBtn.dataset.hlSave = ''
  saveBtn.textContent = '保存'

  right.append(copyBtn, saveBtn)
  foot.append(delBtn, right)
  pop.append(head, ta, foot)

  ta.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      saveCurrentNote(true)
    } else if (e.key === 'Escape') {
      e.stopPropagation()
      hideInspector()
    }
  })
  ta.addEventListener('blur', () => {
    if (activePopoverId) saveCurrentNote(false)
  })

  document.body.appendChild(pop)
  return pop
}

function saveCurrentNote(notify = true) {
  if (!activePopoverId) return
  const pop = document.getElementById('vp-hl-popover')
  const ta = pop?.querySelector<HTMLTextAreaElement>('.vp-hl-note-input')
  if (!ta) return

  const list = readHighlights()
  const item = list.find((h) => h.id === activePopoverId)
  if (!item) return
  const nextNote = ta.value.trim()
  if (item.note === nextNote && !notify) return
  item.note = nextNote
  saveHighlights(list)

  document
    .querySelectorAll<HTMLElement>(`mark.vp-user-hl[data-hl-id="${item.id}"]`)
    .forEach((m) => {
      if (nextNote) m.dataset.hasNote = '1'
      else delete m.dataset.hasNote
    })

  if (notify) {
    toast('批注已保存')
    hideInspector()
  }
}

function openInspector(id: string, anchor: HTMLElement) {
  const item = readHighlights().find((h) => h.id === id)
  if (!item) return
  activePopoverId = id
  const pop = ensureInspector()
  const ta = pop.querySelector<HTMLTextAreaElement>('.vp-hl-note-input')
  if (ta) ta.value = item.note || ''

  pop.querySelectorAll<HTMLElement>('[data-hl-recolor]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.hlRecolor === item.color)
  })

  positionFloatingEl(pop, anchor.getBoundingClientRect(), 8)
  if (ta) setTimeout(() => ta.focus(), 20)
}

/* ── 划线与笔记侧滑抽屉 ──────────────────────────────────── */

function ensureNotesDrawer(): HTMLDialogElement {
  let drawer = document.getElementById('vp-notes-drawer') as HTMLDialogElement | null
  if (drawer) return drawer

  drawer = document.createElement('dialog')
  drawer.id = 'vp-notes-drawer'
  drawer.className = 'vp-notes-drawer'
  drawer.setAttribute('aria-label', '划线与笔记')

  const head = document.createElement('div')
  head.className = 'vp-notes-head'

  const title = document.createElement('span')
  title.className = 'vp-notes-title'
  title.textContent = '划线与笔记'

  const headActions = document.createElement('div')
  headActions.className = 'vp-notes-head-actions'

  const exportBtn = document.createElement('button')
  exportBtn.type = 'button'
  exportBtn.className = 'vp-notes-export-btn'
  exportBtn.dataset.notesExport = ''
  exportBtn.textContent = '复制 Markdown'

  const closeBtn = document.createElement('button')
  closeBtn.type = 'button'
  closeBtn.className = 'vp-icon-close'
  closeBtn.dataset.notesClose = ''
  closeBtn.setAttribute('aria-label', '关闭划线与笔记')
  closeBtn.textContent = '×'

  headActions.append(exportBtn, closeBtn)
  head.append(title, headActions)

  const tabs = document.createElement('div')
  tabs.className = 'vp-notes-tabs'
  tabs.setAttribute('role', 'tablist')

  const tabPage = document.createElement('button')
  tabPage.type = 'button'
  tabPage.className = 'vp-notes-tab is-active'
  tabPage.dataset.notesTab = 'page'
  tabPage.setAttribute('role', 'tab')

  const tabAll = document.createElement('button')
  tabAll.type = 'button'
  tabAll.className = 'vp-notes-tab'
  tabAll.dataset.notesTab = 'all'
  tabAll.setAttribute('role', 'tab')

  tabs.append(tabPage, tabAll)

  const searchWrap = document.createElement('div')
  searchWrap.className = 'vp-notes-search-wrap'
  searchWrap.hidden = true
  const searchInput = document.createElement('input')
  searchInput.type = 'search'
  searchInput.className = 'vp-notes-search-input'
  searchInput.placeholder = '搜索全站划线与批注…'
  searchInput.setAttribute('aria-label', '搜索全站划线与批注')
  searchWrap.appendChild(searchInput)

  const body = document.createElement('div')
  body.className = 'vp-notes-body'

  drawer.append(head, tabs, searchWrap, body)

  searchInput.addEventListener('input', () => renderDrawer())
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) drawer!.close()
  })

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

  let list = activeDrawerTab === 'page' ? cur : all
  const q = activeDrawerTab === 'all' ? (searchInput?.value || '').trim().toLowerCase() : ''
  if (q) {
    list = list.filter(
      (h) =>
        h.text.toLowerCase().includes(q) ||
        h.note.toLowerCase().includes(q) ||
        h.title.toLowerCase().includes(q)
    )
  }

  body.textContent = ''
  if (!list.length) {
    const empty = document.createElement('p')
    empty.className = 'vp-notes-empty'
    empty.textContent =
      activeDrawerTab === 'page'
        ? '本文暂无划线。选中任意正文文字即可高亮、批注或复制引用。'
        : q
          ? '没有匹配的划线或批注。'
          : '全站划线库为空，阅读时选中文字即可开始积累笔记。'
    body.appendChild(empty)
    return
  }

  for (const h of list) {
    const card = document.createElement('article')
    card.className = `vp-note-card is-${h.color}`

    const meta = document.createElement('div')
    meta.className = 'vp-note-card-meta'
    const label = document.createElement('span')
    label.className = 'vp-note-card-src'
    label.textContent = activeDrawerTab === 'page' ? h.heading || '正文' : h.title
    const del = document.createElement('button')
    del.type = 'button'
    del.className = 'vp-note-card-del'
    del.dataset.noteCardDel = h.id
    del.setAttribute('aria-label', '删除此条划线')
    del.textContent = '删除'
    meta.append(label, del)

    const quote = document.createElement('button')
    quote.type = 'button'
    quote.className = 'vp-note-card-quote'
    quote.dataset.noteCardJump = h.id
    quote.dataset.noteCardUrl = h.url
    quote.textContent = h.text

    card.append(meta, quote)

    if (h.note) {
      const noteEl = document.createElement('p')
      noteEl.className = 'vp-note-card-note'
      noteEl.textContent = h.note
      card.appendChild(noteEl)
    }

    body.appendChild(card)
  }
}

function buildMarkdownExport(): string {
  const list = activeDrawerTab === 'page' ? pageHighlights() : readHighlights()
  if (!list.length) return ''
  const groups = new Map<string, { title: string; url: string; items: HighlightRecord[] }>()
  for (const h of list) {
    const key = normUrl(h.url)
    const g = groups.get(key) ?? { title: h.title, url: h.url, items: [] }
    g.items.push(h)
    groups.set(key, g)
  }
  const chunks: string[] = []
  for (const g of groups.values()) {
    const abs = `${window.location.origin}${g.url}`
    const lines = [`## [${g.title}](${abs})`, '']
    for (const h of g.items) {
      const heading = h.heading ? `**${h.heading}**\n` : ''
      const quote = h.text
        .split('\n')
        .map((l) => `> ${l}`)
        .join('\n')
      const note = h.note ? `\n- 批注：${h.note}` : ''
      lines.push(`${heading}${quote}${note}`, '')
    }
    chunks.push(lines.join('\n'))
  }
  return chunks.join('\n---\n\n')
}

function toggleNotesDrawer(forceTab?: 'page' | 'all') {
  const drawer = ensureNotesDrawer()
  if (drawer.open && !forceTab) {
    drawer.close()
    return
  }
  activeDrawerTab = forceTab || (document.querySelector('.vp-doc-content') ? 'page' : 'all')
  renderDrawer()
  if (!drawer.open) drawer.showModal()
}

/* ── 全局事件委托 ────────────────────────────────────────── */

const w = window as any
if (!w.__vpHighlightsBound) {
  w.__vpHighlightsBound = true

  document.addEventListener('mouseup', () => {
    setTimeout(handleSelectionCheck, 16)
  })
  document.addEventListener('touchend', () => {
    setTimeout(handleSelectionCheck, 60)
  })
  document.addEventListener('selectionchange', () => {
    if (selTimer) clearTimeout(selTimer)
    selTimer = setTimeout(() => {
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || sel.toString().trim().length < 2) {
        hideSelectionBar()
      }
    }, 120)
  })

  document.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    // 划词工具条动作
    const addDot = target.closest<HTMLElement>('[data-hl-add]')
    if (addDot) {
      createHighlight(addDot.dataset.hlAdd as HighlightColor, false)
      return
    }
    if (target.closest('[data-hl-add-note]')) {
      createHighlight('amber', true)
      return
    }
    if (target.closest('[data-hl-copy-quote]')) {
      const captured = pendingSelection ?? captureCurrentSelection()
      if (captured) {
        const title =
          document.querySelector('.vp-doc-title')?.textContent?.trim() || document.title
        if (await copyText(makeQuote(captured.text, title, window.location.pathname))) {
          toast('已复制引用')
        }
        window.getSelection()?.removeAllRanges()
        hideSelectionBar()
      }
      return
    }
    if (target.closest('[data-hl-search]')) {
      const captured = pendingSelection ?? captureCurrentSelection()
      if (captured) {
        const q = captured.text.slice(0, 40)
        window.getSelection()?.removeAllRanges()
        hideSelectionBar()
        document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { query: q } }))
      }
      return
    }

    // 既有划线弹窗动作
    const recolorBtn = target.closest<HTMLElement>('[data-hl-recolor]')
    if (recolorBtn && activePopoverId) {
      const color = recolorBtn.dataset.hlRecolor as HighlightColor
      const list = readHighlights()
      const item = list.find((h) => h.id === activePopoverId)
      if (item) {
        item.color = color
        saveHighlights(list)
        document
          .querySelectorAll<HTMLElement>(`mark.vp-user-hl[data-hl-id="${item.id}"]`)
          .forEach((m) => {
            m.dataset.hlColor = color
          })
        document.querySelectorAll<HTMLElement>('[data-hl-recolor]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.hlRecolor === color)
        })
      }
      return
    }
    if (target.closest('[data-hl-save]')) {
      saveCurrentNote(true)
      return
    }
    if (target.closest('[data-hl-copy]') && activePopoverId) {
      const item = readHighlights().find((h) => h.id === activePopoverId)
      if (item && (await copyText(makeQuote(item.text, item.title, item.url)))) {
        toast('已复制引用')
      }
      return
    }
    if (target.closest('[data-hl-delete]') && activePopoverId) {
      const delId = activePopoverId
      const list = readHighlights().filter((h) => h.id !== delId)
      saveHighlights(list)
      unwrapHighlight(delId)
      hideInspector()
      toast('已删除划线')
      return
    }
    if (target.closest('[data-hl-pop-close]')) {
      hideInspector()
      return
    }

    // 打开 / 控制划线笔记抽屉
    if (target.closest('[data-notes-drawer-open]')) {
      e.preventDefault()
      toggleNotesDrawer()
      return
    }
    if (target.closest('[data-notes-close]')) {
      const d = document.getElementById('vp-notes-drawer') as HTMLDialogElement | null
      d?.close()
      return
    }
    const tabBtn = target.closest<HTMLElement>('[data-notes-tab]')
    if (tabBtn) {
      activeDrawerTab = tabBtn.dataset.notesTab === 'all' ? 'all' : 'page'
      renderDrawer()
      return
    }
    if (target.closest('[data-notes-export]')) {
      const md = buildMarkdownExport()
      if (!md) toast('当前没有可导出的划线')
      else if (await copyText(md)) toast('已复制 Markdown 笔记')
      return
    }
    const delCardBtn = target.closest<HTMLElement>('[data-note-card-del]')
    if (delCardBtn) {
      const id = delCardBtn.dataset.noteCardDel || ''
      const list = readHighlights().filter((h) => h.id !== id)
      saveHighlights(list)
      unwrapHighlight(id)
      renderDrawer()
      toast('已删除划线')
      return
    }
    const jumpBtn = target.closest<HTMLElement>('[data-note-card-jump]')
    if (jumpBtn) {
      const id = jumpBtn.dataset.noteCardJump || ''
      const targetUrl = jumpBtn.dataset.noteCardUrl || ''
      const d = document.getElementById('vp-notes-drawer') as HTMLDialogElement | null
      d?.close()
      if (normUrl(targetUrl) === normUrl(window.location.pathname)) {
        const mark = document.querySelector<HTMLElement>(`mark.vp-user-hl[data-hl-id="${id}"]`)
        if (mark) {
          mark.scrollIntoView({ behavior: 'smooth', block: 'center' })
          mark.classList.remove('is-hl-pulse')
          void mark.offsetWidth
          mark.classList.add('is-hl-pulse')
          setTimeout(() => mark.classList.remove('is-hl-pulse'), 1600)
        }
      } else if (targetUrl) {
        const a = document.createElement('a')
        a.href = targetUrl
        document.body.appendChild(a)
        a.click()
        a.remove()
      }
      return
    }

    // 点击正文已有高亮标记 -> 打开批注弹窗
    const hlMark = target.closest<HTMLElement>('mark.vp-user-hl')
    if (hlMark?.dataset.hlId) {
      hideSelectionBar()
      openInspector(hlMark.dataset.hlId, hlMark)
      return
    }

    // 点击外部关闭批注弹窗
    const pop = document.getElementById('vp-hl-popover')
    if (pop && !pop.hidden && !pop.contains(target)) {
      hideInspector()
    }
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideSelectionBar()
      hideInspector()
    }
  })

  document.addEventListener('vp:cmd-notes', () => {
    toggleNotesDrawer()
  })

  window.addEventListener(
    'scroll',
    () => {
      hideSelectionBar()
    },
    { passive: true }
  )

  document.addEventListener('astro:before-swap', () => {
    hideSelectionBar()
    hideInspector()
    const d = document.getElementById('vp-notes-drawer') as HTMLDialogElement | null
    if (d?.open) d.close()
  })

  document.addEventListener('astro:page-load', restorePageHighlights)
}

restorePageHighlights()
