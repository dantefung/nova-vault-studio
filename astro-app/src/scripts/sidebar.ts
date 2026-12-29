/**
 * 侧边栏增强：
 *   1. 大侧边栏（>120 项）按需 fetch 外置 JSON 并内存缓存（跨页 0ms）
 *   2. 目录实时筛选输入框（自动展开命中分组，清空恢复初始展开态）
 *   3. 自动将当前激活页滚动到侧边栏可视区（不触发整页滚动）
 *   4. 移动端吸顶文档二级栏（MobileDocBar）：打开「章节目录」抽屉与「本页大纲」面板
 *   5. 兼容 Astro View Transitions（astro:page-load + astro:before-swap）
 */

interface SidebarItem {
  text?: string
  link?: string
  items?: SidebarItem[]
  collapsed?: boolean
}

const sidebarCache = new Map<string, SidebarItem[]>()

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
      summary.textContent = item.text || ''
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

function scrollActiveIntoView(container: HTMLElement | null) {
  if (!container) return
  const active = container.querySelector<HTMLElement>('[aria-current="page"]')
  if (!active) return
  const elRect = active.getBoundingClientRect()
  const boxRect = container.getBoundingClientRect()
  if (boxRect.height <= 0) return
  if (elRect.top < boxRect.top + 32 || elRect.bottom > boxRect.bottom - 32) {
    container.scrollTop += elRect.top - boxRect.top - boxRect.height / 3
  }
}

function applyFilter(nav: HTMLElement, rawQuery: string) {
  const q = rawQuery.trim().toLowerCase()
  const countEl = nav.querySelector<HTMLElement>('.vp-sidebar-filter-count')
  const clearBtn = nav.querySelector<HTMLButtonElement>('.vp-sidebar-filter-clear')
  if (clearBtn) clearBtn.hidden = !q

  const root = nav.querySelector<HTMLElement>('.vp-sidebar-tree')
  if (!root) return

  let visibleLinks = 0
  const walkGroup = (node: HTMLElement): boolean => {
    const details = Array.from(node.children).find(
      (c) => c.tagName === 'DETAILS'
    ) as HTMLDetailsElement | undefined

    if (details) {
      const summaryText = (details.querySelector(':scope > summary')?.textContent || '').toLowerCase()
      const summaryMatch = !!q && summaryText.includes(q)
      const list = details.querySelector<HTMLElement>(':scope > ul')
      let childMatch = false
      if (list) {
        Array.from(list.children).forEach((li) => {
          const el = li as HTMLElement
          if (summaryMatch) {
            el.hidden = false
            const link = el.querySelector('a')
            if (link) visibleLinks++
            childMatch = true
          } else {
            const hit = walkGroup(el)
            el.hidden = !hit
            if (hit) childMatch = true
          }
        })
      }
      const match = !q || summaryMatch || childMatch
      if (q) {
        details.open = match && (childMatch || summaryMatch)
      } else {
        details.open = details.dataset.initialOpen === '1'
      }
      return match
    }

    const link = node.querySelector<HTMLAnchorElement>(':scope > a')
    if (link) {
      const text = (link.textContent || '').toLowerCase()
      const hit = !q || text.includes(q)
      if (hit) visibleLinks++
      return hit
    }
    return !q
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

  scrollActiveIntoView(nav.closest<HTMLElement>('.vp-sidebar'))
}

function initSidebar() {
  const desktopNav = document.querySelector<HTMLElement>('#vp-sidebar .vp-sidebar-nav')
  if (desktopNav) {
    bindFilter(desktopNav)
    void hydrateRemoteSidebar(desktopNav).then(() => {
      scrollActiveIntoView(desktopNav.closest<HTMLElement>('.vp-sidebar'))
    })
    scrollActiveIntoView(desktopNav.closest<HTMLElement>('.vp-sidebar'))
  }
}

/* ── 移动端章节抽屉与本页大纲面板 ─────────────────────────── */

function openDocDrawer() {
  const drawer = document.getElementById('vp-doc-drawer') as HTMLDialogElement | null
  const body = document.getElementById('vp-doc-drawer-body')
  const desktopNav = document.querySelector<HTMLElement>('#vp-sidebar .vp-sidebar-nav')
  if (!drawer || !body || !desktopNav) return

  // 若尚未挂载或页面已切换，同步一份到抽屉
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
  setTimeout(() => scrollActiveIntoView(body), 30)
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
    closeDocDrawer()
    closeMobileOutline()
  })

  document.addEventListener('astro:page-load', initSidebar)
}

initSidebar()
