/**
 * 顶部 6 大支柱 Mega-Menu 控制器（外置 /nav-menu.json 按需水合 + 内存缓存）
 *
 * - 将 28KB 菜单 HTML 从 5,133 张静态页中剥离到单个 ~6KB /nav-menu.json，削减 ~123MB 产物体积。
 * - 空闲预热缓存（requestIdleCallback / 800ms），首次悬停零等待。
 * - Hover-intent 防误触（75ms 打开 / 180ms 关闭），相邻分组直切无延迟。
 * - 自动视口边缘避让 + 完整键盘导航（chevron / ArrowDown / ArrowUp / Escape）。
 */

export interface NavMenuItem {
  text: string
  link: string
  desc?: string
  count?: number
}

export interface NavMenuSubgroup {
  label: string
  items: NavMenuItem[]
}

export interface NavPillar {
  id: string
  text: string
  link: string
  matchPrefixes?: string[]
  desc?: string
  cols?: number
  compact?: boolean
  count?: number
  items?: NavMenuItem[]
  groups?: NavMenuSubgroup[]
}

let navMenuPromise: Promise<NavPillar[]> | null = null
let openTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined
let activeGroup: HTMLElement | null = null

function normPath(p: string): string {
  return p.replace(/\/+$/, '') || '/'
}

function fmt(n?: number): string {
  return typeof n === 'number' && n > 0 ? n.toLocaleString('zh-CN') : ''
}

export function loadNavMenu(): Promise<NavPillar[]> {
  if (!navMenuPromise) {
    navMenuPromise = fetch('/nav-menu.json')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => (Array.isArray(data) ? (data as NavPillar[]) : []))
      .catch(() => [] as NavPillar[])
  }
  return navMenuPromise
}

function buildMenuItem(item: NavMenuItem, current: string): HTMLAnchorElement {
  const a = document.createElement('a')
  a.href = item.link
  a.setAttribute('role', 'menuitem')
  a.className = 'vp-mega-item'
  if (normPath(item.link) === current) a.classList.add('is-active')

  const row = document.createElement('span')
  row.className = 'vp-mega-item-row'

  const title = document.createElement('span')
  title.className = 'vp-mega-item-title'
  title.textContent = item.text
  row.appendChild(title)

  const countStr = fmt(item.count)
  if (countStr) {
    const count = document.createElement('span')
    count.className = 'vp-mega-count'
    count.textContent = countStr
    row.appendChild(count)
  }

  a.appendChild(row)

  if (item.desc) {
    const desc = document.createElement('span')
    desc.className = 'vp-mega-item-desc'
    desc.textContent = item.desc
    a.appendChild(desc)
  }

  return a
}

function renderMegaPanel(panel: HTMLElement, group: NavPillar) {
  const current = normPath(window.location.pathname)
  panel.textContent = ''

  const head = document.createElement('div')
  head.className = 'vp-mega-head'

  const copy = document.createElement('div')
  copy.className = 'vp-mega-head-copy'

  const title = document.createElement('span')
  title.className = 'vp-mega-title'
  title.appendChild(document.createTextNode(group.text))
  const totalStr = fmt(group.count)
  if (totalStr) {
    const total = document.createElement('span')
    total.className = 'vp-mega-total'
    total.textContent = totalStr
    title.appendChild(total)
  }
  copy.appendChild(title)

  if (group.desc) {
    const desc = document.createElement('span')
    desc.className = 'vp-mega-desc'
    desc.textContent = group.desc
    copy.appendChild(desc)
  }

  const allLink = document.createElement('a')
  allLink.href = group.link
  allLink.className = 'vp-mega-all'
  allLink.setAttribute('role', 'menuitem')
  allLink.textContent = '查看全部 →'

  head.append(copy, allLink)
  panel.appendChild(head)

  if (Array.isArray(group.groups) && group.groups.length > 0) {
    const groupsWrap = document.createElement('div')
    groupsWrap.className = 'vp-mega-groups'
    for (const sg of group.groups) {
      const box = document.createElement('div')
      box.className = 'vp-mega-group'

      const label = document.createElement('p')
      label.className = 'vp-mega-group-label'
      label.textContent = sg.label

      const list = document.createElement('div')
      list.className = 'vp-mega-group-list'
      for (const item of sg.items || []) {
        list.appendChild(buildMenuItem(item, current))
      }

      box.append(label, list)
      groupsWrap.appendChild(box)
    }
    panel.appendChild(groupsWrap)
  } else {
    const grid = document.createElement('div')
    grid.className = `vp-mega-grid ${(group.cols || 1) === 2 ? 'cols-2' : 'cols-1'}`
    for (const item of group.items || []) {
      grid.appendChild(buildMenuItem(item, current))
    }
    panel.appendChild(grid)
  }

  panel.dataset.megaHydrated = '1'
}

async function ensurePanelHydrated(group: HTMLElement): Promise<void> {
  const panel = group.querySelector<HTMLElement>('.vp-mega-panel')
  if (!panel) return
  if (panel.dataset.megaHydrated === '1') {
    syncActiveLinksInPanel(panel)
    return
  }
  const id = panel.dataset.megaId || group.dataset.navId || ''
  if (!id) return
  const menu = await loadNavMenu()
  const def = menu.find((g) => g.id === id)
  if (!def) return
  renderMegaPanel(panel, def)
}

function syncActiveLinksInPanel(panel: HTMLElement) {
  const current = normPath(window.location.pathname)
  panel.querySelectorAll<HTMLAnchorElement>('.vp-mega-item').forEach((a) => {
    const href = a.getAttribute('href') || ''
    a.classList.toggle('is-active', !!href && normPath(href) === current)
  })
}

function clearNavTimers() {
  if (openTimer) {
    clearTimeout(openTimer)
    openTimer = undefined
  }
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = undefined
  }
}

function setGroupExpanded(group: HTMLElement, expanded: boolean) {
  group.classList.toggle('is-open', expanded)
  const btn = group.querySelector<HTMLButtonElement>('[data-nav-chevron]')
  if (btn) btn.setAttribute('aria-expanded', String(expanded))
}

function clampPanel(group: HTMLElement) {
  const panel = group.querySelector<HTMLElement>('.vp-mega-panel')
  if (!panel) return
  panel.style.left = ''
  const groupRect = group.getBoundingClientRect()
  const panelRect = panel.getBoundingClientRect()
  const pad = 16
  if (panelRect.right > window.innerWidth - pad) {
    const shift = Math.max(
      pad - groupRect.left,
      window.innerWidth - pad - panelRect.width - groupRect.left
    )
    panel.style.left = `${Math.round(shift)}px`
  } else if (panelRect.left < pad) {
    panel.style.left = `${Math.round(pad - groupRect.left)}px`
  }
}

async function openGroup(group: HTMLElement, focusFirst = false) {
  clearNavTimers()
  if (activeGroup && activeGroup !== group) {
    setGroupExpanded(activeGroup, false)
  }
  activeGroup = group
  await ensurePanelHydrated(group)
  if (activeGroup !== group) return
  setGroupExpanded(group, true)
  requestAnimationFrame(() => {
    if (group.classList.contains('is-open')) {
      clampPanel(group)
      if (focusFirst) {
        group.querySelector<HTMLAnchorElement>('.vp-mega-panel a')?.focus()
      }
    }
  })
}

function closeAllGroups() {
  clearNavTimers()
  document.querySelectorAll<HTMLElement>('.vp-nav-group.is-open').forEach((g) => {
    setGroupExpanded(g, false)
  })
  activeGroup = null
}

function warmCacheIdle() {
  const w = window as any
  if (typeof w.requestIdleCallback === 'function') {
    w.requestIdleCallback(() => void loadNavMenu(), { timeout: 1200 })
  } else {
    setTimeout(() => void loadNavMenu(), 800)
  }
}

function bindGroups() {
  document.querySelectorAll<HTMLElement>('.vp-nav-group').forEach((group) => {
    if (group.dataset.navGroupBound === '1') return
    group.dataset.navGroupBound = '1'

    const panel = group.querySelector<HTMLElement>('.vp-mega-panel')
    if (panel?.dataset.megaHydrated === '1') {
      syncActiveLinksInPanel(panel)
    }

    group.addEventListener('pointerenter', () => {
      if (window.matchMedia('(hover: none)').matches) return
      if (closeTimer) {
        clearTimeout(closeTimer)
        closeTimer = undefined
      }
      if (activeGroup && activeGroup !== group) {
        void openGroup(group)
        return
      }
      openTimer = setTimeout(() => void openGroup(group), 75)
    })

    group.addEventListener('pointerleave', () => {
      if (window.matchMedia('(hover: none)').matches) return
      if (openTimer) {
        clearTimeout(openTimer)
        openTimer = undefined
      }
      closeTimer = setTimeout(() => {
        if (activeGroup === group) closeAllGroups()
      }, 180)
    })
  })
}

const w = window as any
if (!w.__vpNavMenuBound) {
  w.__vpNavMenuBound = true

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    const chevron = target.closest<HTMLButtonElement>('[data-nav-chevron]')
    if (chevron) {
      e.preventDefault()
      const group = chevron.closest<HTMLElement>('.vp-nav-group')
      if (!group) return
      if (group.classList.contains('is-open')) closeAllGroups()
      else void openGroup(group)
      return
    }

    if (target.closest('.vp-mega-panel a')) {
      closeAllGroups()
      return
    }

    if (activeGroup && !activeGroup.contains(target)) {
      closeAllGroups()
    }
  })

  document.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement | null
    if (e.key === 'Escape' && activeGroup) {
      const btn = activeGroup.querySelector<HTMLButtonElement>('[data-nav-chevron]')
      closeAllGroups()
      btn?.focus()
      return
    }

    const triggerGroup = target?.closest<HTMLElement>('.vp-nav-group')
    if (!triggerGroup) return

    if (e.key === 'ArrowDown') {
      const inPanel = target?.closest('.vp-mega-panel')
      e.preventDefault()
      if (!triggerGroup.classList.contains('is-open')) {
        void openGroup(triggerGroup, true)
      } else {
        const items = Array.from(triggerGroup.querySelectorAll<HTMLAnchorElement>('.vp-mega-panel a'))
        if (!items.length) return
        if (inPanel) {
          const cur = items.indexOf(target as HTMLAnchorElement)
          items[(cur + 1) % items.length].focus()
        } else {
          items[0].focus()
        }
      }
    } else if (e.key === 'ArrowUp' && target?.closest('.vp-mega-panel')) {
      const items = Array.from(triggerGroup.querySelectorAll<HTMLAnchorElement>('.vp-mega-panel a'))
      if (!items.length) return
      e.preventDefault()
      const cur = items.indexOf(target as HTMLAnchorElement)
      items[(cur - 1 + items.length) % items.length].focus()
    }
  })

  window.addEventListener('resize', () => {
    if (activeGroup) clampPanel(activeGroup)
  })

  document.addEventListener('astro:before-swap', closeAllGroups)
  document.addEventListener('astro:page-load', bindGroups)
  warmCacheIdle()
}

bindGroups()
