/**
 * 顶部 6 大支柱 Mega-Menu 控制器（外置 /nav-menu.json 按需水合 + 内存缓存）
 */
import { el, normUrl } from './dom.ts'

export interface NavMenuItem { text: string; link: string; desc?: string; count?: number }
export interface NavMenuSubgroup { label: string; items: NavMenuItem[] }
export interface NavPillar {
  id: string; text: string; link: string; matchPrefixes?: string[]
  desc?: string; cols?: number; compact?: boolean; count?: number
  items?: NavMenuItem[]; groups?: NavMenuSubgroup[]
}

let navMenuPromise: Promise<NavPillar[]> | null = null
let openTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined
let activeGroup: HTMLElement | null = null

const fmt = (n?: number) => (typeof n === 'number' && n > 0 ? n.toLocaleString('zh-CN') : '')

export function loadNavMenu(): Promise<NavPillar[]> {
  return (navMenuPromise ||= fetch('/nav-menu.json')
    .then((r) => (r.ok ? r.json() : []))
    .then((d) => (Array.isArray(d) ? (d as NavPillar[]) : []))
    .catch(() => [] as NavPillar[]))
}

const buildMenuItem = (item: NavMenuItem, cur: string) =>
  el(
    'a',
    { href: item.link, role: 'menuitem', class: `vp-mega-item${normUrl(item.link) === cur ? ' is-active' : ''}` },
    el(
      'span', { class: 'vp-mega-item-row' },
      el('span', { class: 'vp-mega-item-title', text: item.text }),
      fmt(item.count) ? el('span', { class: 'vp-mega-count', text: fmt(item.count) }) : null
    ),
    item.desc ? el('span', { class: 'vp-mega-item-desc', text: item.desc }) : null
  )

function renderMegaPanel(panel: HTMLElement, group: NavPillar) {
  const cur = normUrl(window.location.pathname)
  panel.textContent = ''
  panel.append(
    el(
      'div', { class: 'vp-mega-head' },
      el(
        'div', { class: 'vp-mega-head-copy' },
        el('span', { class: 'vp-mega-title' }, group.text, fmt(group.count) ? el('span', { class: 'vp-mega-total', text: fmt(group.count) }) : null),
        group.desc ? el('span', { class: 'vp-mega-desc', text: group.desc }) : null
      ),
      el('a', { href: group.link, class: 'vp-mega-all', role: 'menuitem', text: '查看全部 →' })
    ),
    group.groups?.length
      ? el('div', { class: 'vp-mega-groups' }, ...group.groups.map((sg) =>
          el('div', { class: 'vp-mega-group' },
            el('p', { class: 'vp-mega-group-label', text: sg.label }),
            el('div', { class: 'vp-mega-group-list' }, ...(sg.items || []).map((it) => buildMenuItem(it, cur)))
          )
        ))
      : el('div', { class: `vp-mega-grid ${(group.cols || 1) === 2 ? 'cols-2' : 'cols-1'}` }, ...(group.items || []).map((it) => buildMenuItem(it, cur)))
  )
  panel.dataset.megaHydrated = '1'
}

function syncActiveLinks(panel: HTMLElement) {
  const cur = normUrl(window.location.pathname)
  panel.querySelectorAll<HTMLAnchorElement>('.vp-mega-item').forEach((a) => {
    const href = a.getAttribute('href') || ''
    a.classList.toggle('is-active', !!href && normUrl(href) === cur)
  })
}

async function ensurePanelHydrated(group: HTMLElement) {
  const panel = group.querySelector<HTMLElement>('.vp-mega-panel')
  if (!panel) return
  if (panel.dataset.megaHydrated === '1') { syncActiveLinks(panel); return }
  const id = panel.dataset.megaId || group.dataset.navId || ''
  const def = id ? (await loadNavMenu()).find((g) => g.id === id) : undefined
  if (def) renderMegaPanel(panel, def)
}

const clearNavTimers = () => {
  if (openTimer) { clearTimeout(openTimer); openTimer = undefined }
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = undefined }
}
const setGroupExpanded = (g: HTMLElement, on: boolean) => {
  g.classList.toggle('is-open', on)
  g.querySelector('[data-nav-chevron]')?.setAttribute('aria-expanded', String(on))
}
function clampPanel(group: HTMLElement) {
  const panel = group.querySelector<HTMLElement>('.vp-mega-panel')
  if (!panel) return
  panel.style.left = ''
  const gr = group.getBoundingClientRect()
  const pr = panel.getBoundingClientRect()
  const pad = 16
  if (pr.right > window.innerWidth - pad) {
    panel.style.left = `${Math.round(Math.max(pad - gr.left, window.innerWidth - pad - pr.width - gr.left))}px`
  } else if (pr.left < pad) panel.style.left = `${Math.round(pad - gr.left)}px`
}

async function openGroup(group: HTMLElement, focusFirst = false) {
  clearNavTimers()
  if (activeGroup && activeGroup !== group) setGroupExpanded(activeGroup, false)
  activeGroup = group
  await ensurePanelHydrated(group)
  if (activeGroup !== group) return
  setGroupExpanded(group, true)
  requestAnimationFrame(() => {
    if (!group.classList.contains('is-open')) return
    clampPanel(group)
    if (focusFirst) group.querySelector<HTMLAnchorElement>('.vp-mega-panel a')?.focus()
  })
}

function closeAllGroups() {
  clearNavTimers()
  document.querySelectorAll<HTMLElement>('.vp-nav-group.is-open').forEach((g) => setGroupExpanded(g, false))
  activeGroup = null
}

function bindGroups() {
  document.querySelectorAll<HTMLElement>('.vp-nav-group').forEach((group) => {
    if (group.dataset.navGroupBound === '1') return
    group.dataset.navGroupBound = '1'
    const panel = group.querySelector<HTMLElement>('.vp-mega-panel')
    if (panel?.dataset.megaHydrated === '1') syncActiveLinks(panel)
    group.addEventListener('pointerenter', () => {
      if (matchMedia('(hover: none)').matches) return
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = undefined }
      if (activeGroup && activeGroup !== group) void openGroup(group)
      else openTimer = setTimeout(() => void openGroup(group), 75)
    })
    group.addEventListener('pointerleave', () => {
      if (matchMedia('(hover: none)').matches) return
      if (openTimer) { clearTimeout(openTimer); openTimer = undefined }
      closeTimer = setTimeout(() => { if (activeGroup === group) closeAllGroups() }, 180)
    })
  })
}

const w = window as any
if (!w.__vpNavMenuBound) {
  w.__vpNavMenuBound = true
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null
    if (!t) return
    const chevron = t.closest<HTMLButtonElement>('[data-nav-chevron]')
    if (chevron) {
      e.preventDefault()
      const group = chevron.closest<HTMLElement>('.vp-nav-group')
      if (group) group.classList.contains('is-open') ? closeAllGroups() : void openGroup(group)
      return
    }
    if (t.closest('.vp-mega-panel a') || (activeGroup && !activeGroup.contains(t))) closeAllGroups()
  })
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement | null
    if (e.key === 'Escape' && activeGroup) {
      const btn = activeGroup.querySelector<HTMLButtonElement>('[data-nav-chevron]')
      closeAllGroups(); btn?.focus(); return
    }
    const group = t?.closest<HTMLElement>('.vp-nav-group')
    if (!group || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return
    const inPanel = !!t?.closest('.vp-mega-panel')
    if (e.key === 'ArrowDown' && !group.classList.contains('is-open')) { e.preventDefault(); void openGroup(group, true); return }
    const items = Array.from(group.querySelectorAll<HTMLAnchorElement>('.vp-mega-panel a'))
    if (!items.length || (e.key === 'ArrowUp' && !inPanel)) return
    e.preventDefault()
    const cur = inPanel ? items.indexOf(t as HTMLAnchorElement) : -1
    items[(cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus()
  })
  window.addEventListener('resize', () => { if (activeGroup) clampPanel(activeGroup) })
  document.addEventListener('astro:before-swap', closeAllGroups)
  document.addEventListener('astro:page-load', bindGroups)
  if (typeof w.requestIdleCallback === 'function') w.requestIdleCallback(() => void loadNavMenu(), { timeout: 1200 })
  else setTimeout(() => void loadNavMenu(), 800)
}

bindGroups()
