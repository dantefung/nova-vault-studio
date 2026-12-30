/**
 * 主题、版式、禅模式、字号、栏宽与阅读设置弹层的统一控制器
 */
import { emitToast, hasOpenDialog, isTypingTarget } from './dom.ts'

const THEMES = ['light', 'blue', 'sepia', 'dark'] as const
const LANDING_THEMES = ['quiet', 'easton'] as const
const FONT_SIZES = ['sm', 'md', 'lg'] as const
const FONT_SIZE_CYCLE = ['md', 'lg', 'sm'] as const
const DOC_WIDTHS = ['normal', 'wide'] as const
const FONT_FAMILIES = ['sans', 'serif'] as const
const LINE_HEIGHTS = ['compact', 'normal', 'relaxed'] as const

const THEME_LABELS: Record<string, string> = { light: '浅色', blue: '钴蓝', sepia: '纸卷', dark: '深色' }
const THEME_COLOR_MAP: Record<string, string> = { light: '#fafaf8', blue: '#f7f9fc', sepia: '#f4efe6', dark: '#111113' }
const FONT_SIZE_LABELS: Record<string, string> = { sm: '紧凑', md: '标准', lg: '舒适' }
const DOC_WIDTH_LABELS: Record<string, string> = { normal: '标准', wide: '宽栏' }
const FONT_FAMILY_LABELS: Record<string, string> = { sans: '无衬线', serif: '书卷衬线' }
const LINE_HEIGHT_LABELS: Record<string, string> = { compact: '紧凑', normal: '标准', relaxed: '舒展' }

const PERSIST_DATASET_KEYS = [
  'landingTheme', 'zen', 'fontSize', 'docWidth', 'fontFamily', 'lineHeight', 'focusPara', 'sidebarCollapsed',
] as const

const updateThemeColorMeta = (theme: string, doc: Document = document) =>
  doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR_MAP[theme] || '#fafaf8')

function syncActive(attr: string, value: string) {
  document.querySelectorAll(`[${attr}]`).forEach((el) => {
    const on = el.getAttribute(attr) === value
    el.classList.toggle('is-active', on)
    el.setAttribute('aria-pressed', String(on))
  })
}

function syncToggle(sel: string, on: boolean, cls = 'is-active', expanded?: boolean) {
  document.querySelectorAll<HTMLElement>(sel).forEach((btn) => {
    btn.setAttribute('aria-pressed', String(on))
    if (cls) btn.classList.toggle(cls, on)
    if (expanded !== undefined) btn.setAttribute('aria-expanded', String(expanded))
  })
}

function closeAppearancePopover() {
  const pop = document.getElementById('vp-appearance-popover')
  if (!pop || pop.hidden) return
  pop.hidden = true
  document.querySelectorAll('[data-appearance-toggle]').forEach((b) => b.setAttribute('aria-expanded', 'false'))
}

function setEnumPref(
  key: string, dataKey: string, attr: string, allowed: readonly string[], value: string,
  onAfter?: () => void, toastMsg?: string
) {
  if (!allowed.includes(value)) return
  document.documentElement.dataset[dataKey] = value
  try { localStorage.setItem(key, value) } catch {}
  syncActive(attr, value)
  onAfter?.()
  if (toastMsg) emitToast(toastMsg)
}

function setBoolPref(
  key: string, dataKey: string, on: boolean, onAfter: () => void, toastMsg?: string
) {
  const root = document.documentElement
  if (on) root.dataset[dataKey] = 'true'
  else delete root.dataset[dataKey]
  try {
    if (on) localStorage.setItem(key, '1')
    else localStorage.removeItem(key)
  } catch {}
  onAfter()
  if (toastMsg) emitToast(toastMsg)
}

const syncFontFamilyToggles = () =>
  syncToggle('[data-font-family-toggle]', (document.documentElement.dataset.fontFamily || 'sans') === 'serif')
const syncFocusParaButtons = () =>
  syncToggle('[data-focus-para-toggle]', document.documentElement.dataset.focusPara === 'true')
const syncZenButtons = () => syncToggle('#vp-zen-toggle, [data-zen-toggle]', document.documentElement.dataset.zen === 'true', '')
const syncSidebarToggleButtons = () => {
  const c = document.documentElement.dataset.sidebarCollapsed === 'true'
  syncToggle('[data-sidebar-toggle]', c, 'is-collapsed', !c)
}

export function applyTheme(name: string, notify = false) {
  setEnumPref('vp-theme', 'theme', 'data-theme-value', THEMES, name, () => {
    document.documentElement.classList.toggle('dark', name === 'dark')
    updateThemeColorMeta(name)
    document.dispatchEvent(new CustomEvent('vp:theme-change', { detail: name }))
  }, notify ? `已切换至${THEME_LABELS[name] || name}配色` : undefined)
}

export function cycleTheme() {
  const i = (THEMES as readonly string[]).indexOf(document.documentElement.dataset.theme || 'light')
  applyTheme(THEMES[(i + 1) % THEMES.length], true)
}

export function applyLandingTheme(name: string, notify = false) {
  setEnumPref('vp-landing-theme', 'landingTheme', 'data-landing-theme-value', LANDING_THEMES, name, () => {
    document.dispatchEvent(new CustomEvent('vp:landing-theme-change', { detail: name }))
  }, notify ? `已切换至 ${name === 'easton' ? 'Easton 暖纸' : 'Quiet 极简'} 版式` : undefined)
}

export function applyZen(on: boolean, notify = false) {
  setBoolPref('vp-zen', 'zen', on, () => {
    syncZenButtons()
    document.dispatchEvent(new CustomEvent('vp:zen-change', { detail: on }))
  }, notify ? (on ? '已进入沉浸阅读 · Esc 退出' : '已退出沉浸阅读') : undefined)
}

export const applyFontSize = (size: string, notify = false) =>
  setEnumPref('vp-font-size', 'fontSize', 'data-font-size-value', FONT_SIZES, size, undefined, notify ? `正文字号：${FONT_SIZE_LABELS[size] || size}` : undefined)

export function cycleFontSize() {
  const i = (FONT_SIZE_CYCLE as readonly string[]).indexOf(document.documentElement.dataset.fontSize || 'md')
  applyFontSize(FONT_SIZE_CYCLE[(i + 1) % FONT_SIZE_CYCLE.length], true)
}

export const applyDocWidth = (w: string, notify = false) =>
  setEnumPref('vp-doc-width', 'docWidth', 'data-doc-width-value', DOC_WIDTHS, w, undefined, notify ? `正文栏宽：${DOC_WIDTH_LABELS[w] || w}` : undefined)

export const applyFontFamily = (f: string, notify = false) =>
  setEnumPref('vp-font-family', 'fontFamily', 'data-font-family-value', FONT_FAMILIES, f, syncFontFamilyToggles, notify ? `正文字体：${FONT_FAMILY_LABELS[f] || f}` : undefined)

export const applyLineHeight = (lh: string, notify = false) =>
  setEnumPref('vp-line-height', 'lineHeight', 'data-line-height-value', LINE_HEIGHTS, lh, undefined, notify ? `行间距：${LINE_HEIGHT_LABELS[lh] || lh}` : undefined)

export function applyFocusPara(on: boolean, notify = false) {
  setBoolPref('vp-focus-para', 'focusPara', on, () => {
    syncFocusParaButtons()
    document.dispatchEvent(new CustomEvent('vp:focus-para-change', { detail: on }))
  }, notify ? (on ? '已开启段落聚焦 · 按 F 退出' : '已关闭段落聚焦') : undefined)
}

export const applySidebarCollapsed = (c: boolean, notify = false) =>
  setBoolPref('vp-sidebar-collapsed', 'sidebarCollapsed', c, syncSidebarToggleButtons, notify ? (c ? '已收起目录栏 · 按 \\ 展开' : '已展开目录栏') : undefined)

function syncCurrent() {
  const d = document.documentElement.dataset
  const theme = d.theme || 'light'
  document.documentElement.classList.toggle('dark', theme === 'dark')
  updateThemeColorMeta(theme)
  syncActive('data-theme-value', theme)
  syncActive('data-landing-theme-value', d.landingTheme || 'quiet')
  syncActive('data-font-size-value', d.fontSize || 'md')
  syncActive('data-doc-width-value', d.docWidth || 'normal')
  syncActive('data-font-family-value', d.fontFamily || 'sans')
  syncActive('data-line-height-value', d.lineHeight || 'normal')
  syncZenButtons(); syncFontFamilyToggles(); syncFocusParaButtons(); syncSidebarToggleButtons()
}

const w = window as any
if (!w.__vpThemeBound) {
  w.__vpThemeBound = true
  const toggleSidebar = () => {
    if (document.getElementById('vp-sidebar'))
      applySidebarCollapsed(document.documentElement.dataset.sidebarCollapsed !== 'true', true)
  }

  document.addEventListener('click', (e) => {
    const t = e.target as Element | null
    if (!t) return
    if (t.closest('[data-appearance-toggle]')) {
      e.preventDefault()
      const pop = document.getElementById('vp-appearance-popover')
      if (!pop) return
      const next = pop.hidden
      pop.hidden = !next
      document.querySelectorAll('[data-appearance-toggle]').forEach((b) => b.setAttribute('aria-expanded', String(next)))
      return
    }
    if (t.closest('[data-theme-cycle]')) { cycleTheme(); return }
    let m: Element | null
    if ((m = t.closest('[data-theme-value]'))) { applyTheme(m.getAttribute('data-theme-value')!); return }
    if ((m = t.closest('[data-landing-theme-value]'))) { applyLandingTheme(m.getAttribute('data-landing-theme-value')!); return }
    if ((m = t.closest('[data-font-size-value]'))) { applyFontSize(m.getAttribute('data-font-size-value')!, true); return }
    if ((m = t.closest('[data-doc-width-value]'))) { applyDocWidth(m.getAttribute('data-doc-width-value')!, true); return }
    if ((m = t.closest('[data-font-family-value]'))) { applyFontFamily(m.getAttribute('data-font-family-value')!, true); return }
    if (t.closest('[data-font-family-toggle]')) {
      applyFontFamily((document.documentElement.dataset.fontFamily || 'sans') === 'serif' ? 'sans' : 'serif', true); return
    }
    if ((m = t.closest('[data-font-size-step]'))) {
      const step = Number(m.getAttribute('data-font-size-step') || 0)
      const idx = (FONT_SIZES as readonly string[]).indexOf(document.documentElement.dataset.fontSize || 'md')
      applyFontSize(FONT_SIZES[Math.max(0, Math.min(FONT_SIZES.length - 1, (idx < 0 ? 1 : idx) + step))], true); return
    }
    if ((m = t.closest('[data-line-height-value]'))) { applyLineHeight(m.getAttribute('data-line-height-value')!, true); return }
    if (t.closest('[data-focus-para-toggle]')) {
      closeAppearancePopover(); applyFocusPara(document.documentElement.dataset.focusPara !== 'true', true); return
    }
    if (t.closest('[data-notes-drawer-open], [data-tts-toggle]')) { closeAppearancePopover(); return }
    if (t.closest('[data-sidebar-toggle]')) { e.preventDefault(); toggleSidebar(); return }
    if (t.closest('#vp-zen-toggle, [data-zen-toggle]')) {
      closeAppearancePopover(); applyZen(document.documentElement.dataset.zen !== 'true', true); return
    }
    if (t.closest('[data-doc-print]')) { closeAppearancePopover(); setTimeout(() => window.print(), 80); return }
    if (t.closest('[data-shortcuts-open]')) {
      closeAppearancePopover(); document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { mode: 'shortcuts' } })); return
    }
    if (t.closest('[data-font-size-toggle]')) { cycleFontSize(); return }
    const pop = document.getElementById('vp-appearance-popover')
    if (pop && !pop.hidden && !pop.contains(t)) closeAppearancePopover()
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const pop = document.getElementById('vp-appearance-popover')
      if (pop && !pop.hidden) { closeAppearancePopover(); return }
    }
    if ((e.metaKey || e.ctrlKey) && e.key === '\\') { e.preventDefault(); toggleSidebar(); return }
    if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target) || hasOpenDialog()) return
    if (e.key === '\\') { e.preventDefault(); toggleSidebar(); return }
    if (e.key === 'z' || e.key === 'Z') {
      closeAppearancePopover(); applyZen(document.documentElement.dataset.zen !== 'true', true); return
    }
    if ((e.key === 'f' || e.key === 'F') && document.querySelector('.vp-doc-content')) {
      closeAppearancePopover(); applyFocusPara(document.documentElement.dataset.focusPara !== 'true', true); return
    }
    if (e.key === 'Escape' && document.documentElement.dataset.zen === 'true') {
      const tocPop = document.getElementById('vp-zen-toc-popover')
      if (!tocPop || tocPop.hidden) applyZen(false, true)
    }
  })

  document.addEventListener('astro:before-swap', (e: any) => {
    closeAppearancePopover()
    const cur = document.documentElement
    const next = e.newDocument?.documentElement
    if (!next) return
    const theme = cur.dataset.theme || 'light'
    next.dataset.theme = theme
    next.classList.toggle('dark', theme === 'dark')
    for (const k of PERSIST_DATASET_KEYS) {
      if (cur.dataset[k]) next.dataset[k] = cur.dataset[k]
      else delete next.dataset[k]
    }
    updateThemeColorMeta(theme, e.newDocument)
  })

  document.addEventListener('vp:cmd-theme', (e: any) => { if (typeof e.detail === 'string') applyTheme(e.detail, true) })
  document.addEventListener('vp:cmd-zen', () => applyZen(document.documentElement.dataset.zen !== 'true', true))
  document.addEventListener('vp:cmd-font-size', cycleFontSize)
  document.addEventListener('vp:cmd-font-family', () =>
    applyFontFamily((document.documentElement.dataset.fontFamily || 'sans') === 'serif' ? 'sans' : 'serif', true)
  )
  document.addEventListener('vp:cmd-focus-para', () => applyFocusPara(document.documentElement.dataset.focusPara !== 'true', true))
  document.addEventListener('vp:cmd-sidebar', toggleSidebar)
  document.addEventListener('astro:page-load', syncCurrent)
}

syncCurrent()
