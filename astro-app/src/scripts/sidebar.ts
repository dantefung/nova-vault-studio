/**
 * 旗舰级侧边栏增强：
 *   1. 大侧边栏（>120 项）按需 fetch 外置 JSON 并内存缓存（跨页 0ms）
 *   2. 目录实时筛选（安全 DOM 高亮命中词 + 无结果直通全站 ⌘K 搜索）
 *   3. 工具栏：展开/折叠全部分组、定位当前激活文档（含闪烁提示）
 *   4. 分组叶子文档数徽章（与 SidebarItems.astro 保持一致）
 *   5. SPA 滚动位置记忆（sessionStorage），连续阅读章节零跳回顶部
 *   6. 移动端吸顶文档二级栏（MobileDocBar）抽屉与大纲面板
 */

interface SidebarItem {
  text?: string
  link?: string
  items?: SidebarItem[]
  collapsed?: boolean
}

const sidebarCache = new Map<string, SidebarItem[]>()
const SCROLL_PREFIX = 'vp-sb-scroll:'

function normPath(p: string): string {
  return p.replace(/\/+$/, '') || '/'
}

function isExactLink(link: string | undefined, current: string): boolean {
  return !!link && normPath(link) === current
}

function isInBranch(link: string | undefined, current: string): boolean {
  if (!link) return false
  const l = normPath(link)
  return current === l || (l !== '/' && current.startsWith(`${l}/`))
}

function isLayerGroup(item: SidebarItem): boolean {
  return !!item.text?.includes('分层')
}

function hasActiveDescendant(item: SidebarItem, current: string): boolean {
  if (isExactLink(item.link, current)) return true
  if (isLayerGroup(item)) return false
  if (isInBranch(item.link, current)) return true
  if (Array.isArray(item.items)) {
    return item.items.some((child) => hasActiveDescendant(child, current))
  }
  return false
}

function countLeaves(item: SidebarItem): number {
  let n = 0
  for (const child of item.items || []) {
    if (Array.isArray(child.items) && child.items.length > 0) n += countLeaves(child)
    else if (child.link) n += 1
  }
  return n
}

function emitToast(message: string) {
  document.dispatchEvent(new CustomEvent('vp:toast', { detail: message }))
}

function renderHighlightedText(el: HTMLElement, raw: string, query: string) {
  if (!query) {
    el.textContent = raw
    return
  }
  const lower = raw.toLowerCase()
  const qLower = query.toLowerCase()
  const idx = lower.indexOf(qLower)
  if (idx < 0) {
    el.textContent = raw
    return
  }
  el.textContent = ''
  if (idx > 0) el.appendChild(document.createTextNode(raw.slice(0, idx)))
  const mark = document.createElement('mark')
  mark.className = 'vp-sb-hl'
  mark.textContent = raw.slice(idx, idx + query.length)
  el.appendChild(mark)
  if (idx + query.length < raw.length) {
    el.appendChild(document.createTextNode(raw.slice(idx + query.length)))
  }
}

function buildItemList(items: SidebarItem[], current: string, isRoot = false): HTMLElement {
  const container = document.createElement(isRoot ? 'div' : 'ul')
  container.className = isRoot ? 'vp-sidebar-tree' : 'vp-sidebar-list'

  for (const item of items) {
    const hasChildren = Array.isArray(item.items) && item.items.length > 0
    const wrapper = document.createElement(isRoot ? 'div' : 'li')
    if (isRoot) wrapper.className = 'vp-sidebar-group'

    if (hasChildren) {
      const details = document.createElement('details')
      details.className = 'vp-sidebar-details'
      const openInit =
        isRoot && isLayerGroup(item)
          ? items.length === 1
          : hasActiveDescendant(item, current) || item.collapsed === false
      if (openInit) {
        details.open = true
        details.dataset.initialOpen = '1'
      }

      const summary = document.createElement('summary')
      summary.className = 'vp-sidebar-summary'
      const label = document.createElement('span')
      label.className = 'vp-sb-label'
      label.textContent = item.text || ''
      const count = document.createElement('span')
      count.className = 'vp-sb-count'
      count.textContent = String(countLeaves(item))
      summary.append(label, count)
      details.appendChild(summary)

      const list = buildItemList(item.items!, current, false)
      if (item.link) {
        const overviewLi = document.createElement('li')
        const overviewA = document.createElement('a')
        overviewA.className = 'vp-sidebar-link vp-sidebar-overview'
        overviewA.href = item.link
        overviewA.textContent = `${item.text || ''}总览`
        if (isExactLink(item.link, current)) overviewA.setAttribute('aria-current', 'page')
        overviewLi.appendChild(overviewA)
        list.insertBefore(overviewLi, list.firstChild)
      }
      details.appendChild(list)
      wrapper.appendChild(details)
    } else if (item.link) {
      const a = document.createElement('a')
      a.className = 'vp-sidebar-link'
      a.href = item.link
      a.textContent = item.text || ''
      if (isExactLink(item.link, current)) {
        a.setAttribute('aria-current', 'page')
      }
      wrapper.appendChild(a)
    } else {
      const span = document.createElement('span')
      span.className = 'vp-sidebar-title'
      span.textContent = item.text || ''
      wrapper.appendChild(span)
    }

    container.appendChild(wrapper)
  }

  return container
}

function getScrollContainer(nav: HTMLElement): HTMLElement | null {
  return nav.closest<HTMLElement>('.vp-sidebar') || nav.closest<HTMLElement>('#vp-doc-drawer-body')
}

function scrollActiveIntoView(container: HTMLElement | null, center = false, pulse = false) {
  if (!container) return
  const active = container.querySelector<HTMLElement>('[aria-current="page"]')
  if (!active) return

  // 展开所有祖先 <details>
  let cur: HTMLElement | null = active.parentElement
  while (cur && container.contains(cur)) {
    if (cur.tagName === 'DETAILS') (cur as HTMLDetailsElement).open = true
    cur = cur.parentElement
  }

  const elRect = active.getBoundingClientRect()
  const boxRect = container.getBoundingClientRect()
  if (boxRect.height <= 0) return

  const headHeight = container.querySelector<HTMLElement>('.vp-sidebar-head')?.offsetHeight || 72
  if (center || elRect.top < boxRect.top + headHeight + 8 || elRect.bottom > boxRect.bottom - 24) {
    const targetTop =
      container.scrollTop + elRect.top - boxRect.top - boxRect.height / 2 + elRect.height / 2
    container.scrollTo({ top: Math.max(0, targetTop), behavior: center ? 'smooth' : 'auto' })
  }

  if (pulse) {
    active.classList.remove('is-sb-pulse')
    void active.offsetWidth
    active.classList.add('is-sb-pulse')
    setTimeout(() => active.classList.remove('is-sb-pulse'), 1400)
  }
}

function saveScrollPosition() {
  const sidebar = document.getElementById('vp-sidebar')
  const key = sidebar?.querySelector<HTMLElement>('.vp-sidebar-nav')?.dataset.sidebarKey
  if (!sidebar || !key) return
  try {
    sessionStorage.setItem(`${SCROLL_PREFIX}${key}`, String(Math.round(sidebar.scrollTop)))
  } catch {}
}

function restoreScrollPosition(sidebar: HTMLElement | null) {
  if (!sidebar) return false
  const key = sidebar.querySelector<HTMLElement>('.vp-sidebar-nav')?.dataset.sidebarKey
  if (!key) return false
  try {
    const saved = sessionStorage.getItem(`${SCROLL_PREFIX}${key}`)
    if (saved !== null) {
      sidebar.scrollTop = Number(saved) || 0
      return true
    }
  } catch {}
  return false
}

function applyFilter(nav: HTMLElement, rawQuery: string) {
  const q = rawQuery.trim()
  const qLower = q.toLowerCase()
  const countEl = nav.querySelector<HTMLElement>('.vp-sidebar-filter-count')
  const clearBtn = nav.querySelector<HTMLButtonElement>('.vp-sidebar-filter-clear')
  const emptyEl = nav.querySelector<HTMLElement>('.vp-sidebar-empty')
  const globalBtn = nav.querySelector<HTMLButtonElement>('[data-sidebar-global-search]')
  if (clearBtn) clearBtn.hidden = !q

  const root = nav.querySelector<HTMLElement>('.vp-sidebar-tree')
  if (!root) return

  let visibleLinks = 0
  const walkGroup = (node: HTMLElement): boolean => {
    const details = Array.from(node.children).find(
      (c) => c.tagName === 'DETAILS'
    ) as HTMLDetailsElement | undefined

    if (details) {
      const labelEl = details.querySelector<HTMLElement>(':scope > summary > .vp-sb-label')
      const summaryRaw =
        labelEl?.dataset.rawText ??
        labelEl?.textContent ??
        details.querySelector(':scope > summary')?.textContent ??
        ''
      if (labelEl && !labelEl.dataset.rawText) labelEl.dataset.rawText = summaryRaw
      const summaryMatch = !!qLower && summaryRaw.toLowerCase().includes(qLower)
      if (labelEl) renderHighlightedText(labelEl, summaryRaw, q)

      const list = details.querySelector<HTMLElement>(':scope > ul')
      let childMatch = false
      if (list) {
        Array.from(list.children).forEach((li) => {
          const el = li as HTMLElement
          if (summaryMatch) {
            el.hidden = false
            const link = el.querySelector<HTMLAnchorElement>(':scope > a')
            if (link) {
              if (!link.dataset.rawText) link.dataset.rawText = link.textContent || ''
              renderHighlightedText(link, link.dataset.rawText, q)
              visibleLinks++
            }
            childMatch = true
          } else {
            const hit = walkGroup(el)
            el.hidden = !hit
            if (hit) childMatch = true
          }
        })
      }
      const match = !qLower || summaryMatch || childMatch
      if (qLower) {
        details.open = match && (childMatch || summaryMatch)
      } else {
        details.open = details.dataset.initialOpen === '1'
      }
      return match
    }

    const link = node.querySelector<HTMLAnchorElement>(':scope > a')
    if (link) {
      if (!link.dataset.rawText) link.dataset.rawText = link.textContent || ''
      const raw = link.dataset.rawText
      const hit = !qLower || raw.toLowerCase().includes(qLower)
      renderHighlightedText(link, raw, q)
      if (hit) visibleLinks++
      return hit
    }
    return !qLower
  }

  Array.from(root.children).forEach((group) => {
    const el = group as HTMLElement
    const hit = walkGroup(el)
    el.hidden = !hit
  })

  if (countEl) {
    countEl.textContent = q ? `${visibleLinks}` : ''
    countEl.hidden = !q
  }
  if (emptyEl) {
    const isEmpty = !!q && visibleLinks === 0
    emptyEl.hidden = !isEmpty
    if (globalBtn && isEmpty) {
      const snippet = q.length > 18 ? `${q.slice(0, 18)}…` : q
      globalBtn.textContent = `全站搜索「${snippet}」 →`
      globalBtn.dataset.query = q
    }
  }
}

function bindFilter(nav: HTMLElement) {
  if (nav.dataset.filterBound === '1') return
  nav.dataset.filterBound = '1'
  const input = nav.querySelector<HTMLInputElement>('.vp-sidebar-filter-input')
  const clearBtn = nav.querySelector<HTMLButtonElement>('.vp-sidebar-filter-clear')
  if (!input) return

  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => applyFilter(nav, input.value), 80)
  })
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value) {
      e.stopPropagation()
      input.value = ''
      applyFilter(nav, '')
    }
  })
  clearBtn?.addEventListener('click', () => {
    input.value = ''
    applyFilter(nav, '')
    input.focus()
  })
}

async function hydrateRemoteSidebar(nav: HTMLElement) {
  const src = nav.dataset.sidebarSrc
  if (!src || nav.dataset.sidebarHydrated === '1') return
  nav.dataset.sidebarHydrated = '1'

  const mount = nav.querySelector<HTMLElement>('.vp-sidebar-remote-mount')
  if (!mount) return

  let items = sidebarCache.get(src)
  if (!items) {
    try {
      const res = await fetch(src)
      if (!res.ok) return
      items = (await res.json()) as SidebarItem[]
      sidebarCache.set(src, items)
    } catch {
      return
    }
  }

  const current = normPath(window.location.pathname)
  const tree = buildItemList(items, current, true)
  mount.innerHTML = ''
  mount.appendChild(tree)
  nav.classList.remove('is-hydrating')

  const input = nav.querySelector<HTMLInputElement>('.vp-sidebar-filter-input')
  if (input?.value.trim()) applyFilter(nav, input.value)

  const container = getScrollContainer(nav)
  if (!restoreScrollPosition(container)) {
    scrollActiveIntoView(container, false, false)
  } else {
    scrollActiveIntoView(container, false, false)
  }
}

function initSidebar() {
  const desktopNav = document.querySelector<HTMLElement>('#vp-sidebar .vp-sidebar-nav')
  if (desktopNav) {
    bindFilter(desktopNav)
    const container = getScrollContainer(desktopNav)
    restoreScrollPosition(container)
    void hydrateRemoteSidebar(desktopNav)
    scrollActiveIntoView(container, false, false)
  }
}

/* ── 移动端章节抽屉与本页大纲面板 ─────────────────────────── */

function openDocDrawer() {
  const drawer = document.getElementById('vp-doc-drawer') as HTMLDialogElement | null
  const body = document.getElementById('vp-doc-drawer-body')
  const desktopNav = document.querySelector<HTMLElement>('#vp-sidebar .vp-sidebar-nav')
  if (!drawer || !body || !desktopNav) return

  body.innerHTML = ''
  const clone = desktopNav.cloneNode(true) as HTMLElement
  delete clone.dataset.filterBound
  delete clone.dataset.sidebarHydrated
  body.appendChild(clone)
  bindFilter(clone)
  if (clone.dataset.sidebarSrc) {
    void hydrateRemoteSidebar(clone)
  }

  if (!drawer.open) drawer.showModal()
  setTimeout(() => scrollActiveIntoView(body, false, false), 40)
}

function closeDocDrawer() {
  const drawer = document.getElementById('vp-doc-drawer') as HTMLDialogElement | null
  if (drawer?.open) drawer.close()
}

function closeMobileOutline() {
  const panel = document.getElementById('vp-mobile-outline-panel')
  const btn = document.querySelector<HTMLElement>('[data-mobile-outline-toggle]')
  if (panel) panel.hidden = true
  btn?.setAttribute('aria-expanded', 'false')
}

const w = window as any
if (!w.__vpSidebarBound) {
  w.__vpSidebarBound = true

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    // 展开 / 折叠全部分组
    const expandBtn = target.closest<HTMLButtonElement>('[data-sidebar-expand-all]')
    if (expandBtn) {
      const nav = expandBtn.closest<HTMLElement>('.vp-sidebar-nav')
      if (!nav) return
      const nextExpanded = expandBtn.dataset.expanded !== '1'
      nav.querySelectorAll<HTMLDetailsElement>('.vp-sidebar-details').forEach((d) => {
        d.open = nextExpanded
      })
      expandBtn.dataset.expanded = nextExpanded ? '1' : '0'
      expandBtn.title = nextExpanded ? '折叠全部分组' : '展开全部分组'
      expandBtn.classList.toggle('is-active', nextExpanded)
      emitToast(nextExpanded ? '已展开全部目录分组' : '已折叠全部目录分组')
      return
    }

    // 定位当前文档
    const locateBtn = target.closest<HTMLButtonElement>('[data-sidebar-locate]')
    if (locateBtn) {
      const nav = locateBtn.closest<HTMLElement>('.vp-sidebar-nav')
      if (!nav) return
      const container = getScrollContainer(nav)
      scrollActiveIntoView(container, true, true)
      return
    }

    // 无结果直通全站搜索
    const globalSearchBtn = target.closest<HTMLButtonElement>('[data-sidebar-global-search]')
    if (globalSearchBtn) {
      const q = globalSearchBtn.dataset.query || ''
      closeDocDrawer()
      document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { query: q } }))
      return
    }

    if (target.closest('[data-doc-drawer-open]')) {
      e.preventDefault()
      closeMobileOutline()
      openDocDrawer()
      return
    }

    if (target.closest('[data-doc-drawer-close]')) {
      closeDocDrawer()
      return
    }

    const drawer = document.getElementById('vp-doc-drawer') as HTMLDialogElement | null
    if (drawer?.open) {
      if (target === drawer) {
        drawer.close()
        return
      }
      if (target.closest('a')) {
        drawer.close()
      }
    }

    const outlineBtn = target.closest<HTMLElement>('[data-mobile-outline-toggle]')
    if (outlineBtn) {
      const panel = document.getElementById('vp-mobile-outline-panel')
      if (!panel) return
      const nextOpen = panel.hidden
      panel.hidden = !nextOpen
      outlineBtn.setAttribute('aria-expanded', String(nextOpen))
      return
    }

    const panel = document.getElementById('vp-mobile-outline-panel')
    if (panel && !panel.hidden) {
      if (target.closest('#vp-mobile-outline-panel a') || !target.closest('.vp-mobile-doc-bar')) {
        closeMobileOutline()
      }
    }
  })

  document.addEventListener('astro:before-swap', () => {
    saveScrollPosition()
    closeDocDrawer()
    closeMobileOutline()
  })

  document.addEventListener('astro:page-load', initSidebar)
}

initSidebar()
