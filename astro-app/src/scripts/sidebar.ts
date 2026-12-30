/**
 * 侧边栏增强：大目录外置 JSON 水合、实时筛选、展开/折叠/定位、滚动记忆与移动端抽屉。
 */
import { el, emitToast, normUrl } from './dom.ts'

interface SidebarItem { text?: string; link?: string; items?: SidebarItem[]; collapsed?: boolean }

const sidebarCache = new Map<string, SidebarItem[]>()
const SCROLL_PREFIX = 'vp-sb-scroll:'

const isExact = (link: string | undefined, cur: string) => !!link && normUrl(link) === cur
const isInBranch = (link: string | undefined, cur: string) => {
  if (!link) return false
  const l = normUrl(link)
  return cur === l || (l !== '/' && cur.startsWith(`${l}/`))
}
const hasActive = (item: SidebarItem, cur: string): boolean =>
  isExact(item.link, cur) ||
  (!item.text?.includes('分层') && (isInBranch(item.link, cur) || !!item.items?.some((c) => hasActive(c, cur))))

const countLeaves = (item: SidebarItem): number =>
  (item.items || []).reduce((n, c) => n + (c.items?.length ? countLeaves(c) : c.link ? 1 : 0), 0)

function renderHighlighted(node: HTMLElement, raw: string, q: string) {
  const idx = q ? raw.toLowerCase().indexOf(q.toLowerCase()) : -1
  if (idx < 0) { node.textContent = raw; return }
  node.textContent = ''
  if (idx > 0) node.append(raw.slice(0, idx))
  node.append(el('mark', { class: 'vp-sb-hl', text: raw.slice(idx, idx + q.length) }))
  if (idx + q.length < raw.length) node.append(raw.slice(idx + q.length))
}

function buildItemList(items: SidebarItem[], current: string, isRoot = false): HTMLElement {
  return el(
    isRoot ? 'div' : 'ul',
    { class: isRoot ? 'vp-sidebar-tree' : 'vp-sidebar-list' },
    ...items.map((item) => {
      const hasChildren = !!item.items?.length
      if (hasChildren) {
        const openInit =
          isRoot && item.text?.includes('分层')
            ? items.length === 1
            : hasActive(item, current) || item.collapsed === false
        const list = buildItemList(item.items!, current, false)
        if (item.link) {
          list.insertBefore(
            el('li', null, el('a', {
              class: 'vp-sidebar-link vp-sidebar-overview', href: item.link,
              'aria-current': isExact(item.link, current) ? 'page' : undefined,
              text: `${item.text || ''}总览`,
            })),
            list.firstChild
          )
        }
        return el(
          isRoot ? 'div' : 'li',
          { class: isRoot ? 'vp-sidebar-group' : undefined },
          el(
            'details',
            { class: 'vp-sidebar-details', open: openInit, dataset: openInit ? { initialOpen: '1' } : undefined },
            el(
              'summary', { class: 'vp-sidebar-summary' },
              el('span', { class: 'vp-sb-label', text: item.text || '' }),
              el('span', { class: 'vp-sb-count', text: countLeaves(item) })
            ),
            list
          )
        )
      }
      return el(
        isRoot ? 'div' : 'li',
        { class: isRoot ? 'vp-sidebar-group' : undefined },
        item.link
          ? el('a', { class: 'vp-sidebar-link', href: item.link, 'aria-current': isExact(item.link, current) ? 'page' : undefined, text: item.text || '' })
          : el('span', { class: 'vp-sidebar-title', text: item.text || '' })
      )
    })
  )
}

const getScrollContainer = (nav: HTMLElement) =>
  nav.closest<HTMLElement>('.vp-sidebar') || nav.closest<HTMLElement>('#vp-doc-drawer-body')

function scrollActiveIntoView(container: HTMLElement | null, center = false, pulse = false) {
  const active = container?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!container || !active) return
  for (let cur = active.parentElement; cur && container.contains(cur); cur = cur.parentElement) {
    if (cur.tagName === 'DETAILS') (cur as HTMLDetailsElement).open = true
  }
  const elRect = active.getBoundingClientRect()
  const boxRect = container.getBoundingClientRect()
  if (boxRect.height <= 0) return
  const headH = container.querySelector<HTMLElement>('.vp-sidebar-head')?.offsetHeight || 72
  if (center || elRect.top < boxRect.top + headH + 8 || elRect.bottom > boxRect.bottom - 24) {
    const top = container.scrollTop + elRect.top - boxRect.top - boxRect.height / 2 + elRect.height / 2
    container.scrollTo({ top: Math.max(0, top), behavior: center ? 'smooth' : 'auto' })
  }
  if (pulse) {
    active.classList.remove('is-sb-pulse'); void active.offsetWidth; active.classList.add('is-sb-pulse')
    setTimeout(() => active.classList.remove('is-sb-pulse'), 1400)
  }
}

const saveScrollPosition = () => {
  const sb = document.getElementById('vp-sidebar')
  const key = sb?.querySelector<HTMLElement>('.vp-sidebar-nav')?.dataset.sidebarKey
  if (sb && key) try { sessionStorage.setItem(`${SCROLL_PREFIX}${key}`, String(Math.round(sb.scrollTop))) } catch {}
}

function restoreScrollPosition(sb: HTMLElement | null): boolean {
  const key = sb?.querySelector<HTMLElement>('.vp-sidebar-nav')?.dataset.sidebarKey
  if (!sb || !key) return false
  try {
    const saved = sessionStorage.getItem(`${SCROLL_PREFIX}${key}`)
    if (saved !== null) { sb.scrollTop = Number(saved) || 0; return true }
  } catch {}
  return false
}

function applyFilter(nav: HTMLElement, rawQuery: string) {
  const q = rawQuery.trim()
  const ql = q.toLowerCase()
  const countEl = nav.querySelector<HTMLElement>('.vp-sidebar-filter-count')
  const clearBtn = nav.querySelector<HTMLButtonElement>('.vp-sidebar-filter-clear')
  const emptyEl = nav.querySelector<HTMLElement>('.vp-sidebar-empty')
  const globalBtn = nav.querySelector<HTMLButtonElement>('[data-sidebar-global-search]')
  const root = nav.querySelector<HTMLElement>('.vp-sidebar-tree')
  if (clearBtn) clearBtn.hidden = !q
  if (!root) return

  let visible = 0
  const walk = (node: HTMLElement): boolean => {
    const details = Array.from(node.children).find((c) => c.tagName === 'DETAILS') as HTMLDetailsElement | undefined
    if (details) {
      const labelEl = details.querySelector<HTMLElement>(':scope > summary > .vp-sb-label')
      const sumRaw = labelEl?.dataset.rawText ?? labelEl?.textContent ?? details.querySelector(':scope > summary')?.textContent ?? ''
      if (labelEl) { labelEl.dataset.rawText ||= sumRaw; renderHighlighted(labelEl, sumRaw, q) }
      const sumHit = !!ql && sumRaw.toLowerCase().includes(ql)
      let childHit = false
      const list = details.querySelector<HTMLElement>(':scope > ul')
      if (list) {
        for (const li of Array.from(list.children) as HTMLElement[]) {
          if (sumHit) {
            li.hidden = false
            const link = li.querySelector<HTMLAnchorElement>(':scope > a')
            if (link) { link.dataset.rawText ||= link.textContent || ''; renderHighlighted(link, link.dataset.rawText, q); visible++ }
            childHit = true
          } else {
            const hit = walk(li)
            li.hidden = !hit
            if (hit) childHit = true
          }
        }
      }
      const hit = !ql || sumHit || childHit
      details.open = ql ? hit : details.dataset.initialOpen === '1'
      return hit
    }
    const link = node.querySelector<HTMLAnchorElement>(':scope > a')
    if (!link) return !ql
    link.dataset.rawText ||= link.textContent || ''
    const hit = !ql || link.dataset.rawText.toLowerCase().includes(ql)
    renderHighlighted(link, link.dataset.rawText, q)
    if (hit) visible++
    return hit
  }

  for (const g of Array.from(root.children) as HTMLElement[]) g.hidden = !walk(g)
  if (countEl) { countEl.textContent = q ? String(visible) : ''; countEl.hidden = !q }
  if (emptyEl) {
    const empty = !!q && visible === 0
    emptyEl.hidden = !empty
    if (globalBtn && empty) {
      globalBtn.textContent = `全站搜索「${q.length > 18 ? `${q.slice(0, 18)}…` : q}」 →`
      globalBtn.dataset.query = q
    }
  }
}

function bindFilter(nav: HTMLElement) {
  if (nav.dataset.filterBound === '1') return
  nav.dataset.filterBound = '1'
  const input = nav.querySelector<HTMLInputElement>('.vp-sidebar-filter-input')
  if (!input) return
  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => { if (timer) clearTimeout(timer); timer = setTimeout(() => applyFilter(nav, input.value), 80) })
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape' && input.value) { e.stopPropagation(); input.value = ''; applyFilter(nav, '') } })
  nav.querySelector('.vp-sidebar-filter-clear')?.addEventListener('click', () => { input.value = ''; applyFilter(nav, ''); input.focus() })
}

async function hydrateRemoteSidebar(nav: HTMLElement) {
  const src = nav.dataset.sidebarSrc
  const mount = nav.querySelector<HTMLElement>('.vp-sidebar-remote-mount')
  if (!src || !mount || nav.dataset.sidebarHydrated === '1') return
  nav.dataset.sidebarHydrated = '1'
  let items = sidebarCache.get(src)
  if (!items) {
    try {
      const res = await fetch(src)
      if (!res.ok) return
      sidebarCache.set(src, (items = (await res.json()) as SidebarItem[]))
    } catch { return }
  }
  mount.textContent = ''
  mount.appendChild(buildItemList(items, normUrl(window.location.pathname), true))
  nav.classList.remove('is-hydrating')
  const input = nav.querySelector<HTMLInputElement>('.vp-sidebar-filter-input')
  if (input?.value.trim()) applyFilter(nav, input.value)
  const container = getScrollContainer(nav)
  restoreScrollPosition(container)
  scrollActiveIntoView(container, false, false)
}

function initSidebar() {
  const nav = document.querySelector<HTMLElement>('#vp-sidebar .vp-sidebar-nav')
  if (!nav) return
  bindFilter(nav)
  const container = getScrollContainer(nav)
  restoreScrollPosition(container)
  void hydrateRemoteSidebar(nav)
  scrollActiveIntoView(container, false, false)
}

const closeDocDrawer = () => {
  const d = document.getElementById('vp-doc-drawer') as HTMLDialogElement | null
  if (d?.open) d.close()
}
const closeMobileOutline = () => {
  const panel = document.getElementById('vp-mobile-outline-panel')
  if (panel) panel.hidden = true
  document.querySelector('[data-mobile-outline-toggle]')?.setAttribute('aria-expanded', 'false')
}

const w = window as any
if (!w.__vpSidebarBound) {
  w.__vpSidebarBound = true
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null
    if (!t) return
    const expandBtn = t.closest<HTMLButtonElement>('[data-sidebar-expand-all]')
    if (expandBtn) {
      const nav = expandBtn.closest<HTMLElement>('.vp-sidebar-nav')
      if (!nav) return
      const next = expandBtn.dataset.expanded !== '1'
      nav.querySelectorAll<HTMLDetailsElement>('.vp-sidebar-details').forEach((d) => (d.open = next))
      expandBtn.dataset.expanded = next ? '1' : '0'
      expandBtn.title = next ? '折叠全部分组' : '展开全部分组'
      expandBtn.classList.toggle('is-active', next)
      emitToast(next ? '已展开全部目录分组' : '已折叠全部目录分组')
      return
    }
    const locateBtn = t.closest<HTMLButtonElement>('[data-sidebar-locate]')
    if (locateBtn) {
      const nav = locateBtn.closest<HTMLElement>('.vp-sidebar-nav')
      if (nav) scrollActiveIntoView(getScrollContainer(nav), true, true)
      return
    }
    const globalBtn = t.closest<HTMLButtonElement>('[data-sidebar-global-search]')
    if (globalBtn) {
      closeDocDrawer()
      document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { query: globalBtn.dataset.query || '' } }))
      return
    }
    if (t.closest('[data-doc-drawer-open]')) {
      e.preventDefault(); closeMobileOutline()
      const drawer = document.getElementById('vp-doc-drawer') as HTMLDialogElement | null
      const body = document.getElementById('vp-doc-drawer-body')
      const nav = document.querySelector<HTMLElement>('#vp-sidebar .vp-sidebar-nav')
      if (!drawer || !body || !nav) return
      body.textContent = ''
      const clone = nav.cloneNode(true) as HTMLElement
      delete clone.dataset.filterBound; delete clone.dataset.sidebarHydrated
      body.appendChild(clone); bindFilter(clone)
      if (clone.dataset.sidebarSrc) void hydrateRemoteSidebar(clone)
      if (!drawer.open) drawer.showModal()
      setTimeout(() => scrollActiveIntoView(body, false, false), 40)
      return
    }
    if (t.closest('[data-doc-drawer-close]')) { closeDocDrawer(); return }
    const drawer = document.getElementById('vp-doc-drawer') as HTMLDialogElement | null
    if (drawer?.open && (t === drawer || t.closest('a'))) { drawer.close(); if (t === drawer) return }
    const outlineBtn = t.closest<HTMLElement>('[data-mobile-outline-toggle]')
    if (outlineBtn) {
      const panel = document.getElementById('vp-mobile-outline-panel')
      if (panel) { const open = panel.hidden; panel.hidden = !open; outlineBtn.setAttribute('aria-expanded', String(open)) }
      return
    }
    const panel = document.getElementById('vp-mobile-outline-panel')
    if (panel && !panel.hidden && (t.closest('#vp-mobile-outline-panel a') || !t.closest('.vp-mobile-doc-bar'))) closeMobileOutline()
  })
  document.addEventListener('astro:before-swap', () => { saveScrollPosition(); closeDocDrawer(); closeMobileOutline() })
  document.addEventListener('astro:page-load', initSidebar)
}

initSidebar()
