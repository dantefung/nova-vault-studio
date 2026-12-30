/**
 * 主题、版式、禅模式、字号、栏宽与阅读设置弹层的统一控制器
 */

const THEME_KEY = 'vp-theme'
const LANDING_KEY = 'vp-landing-theme'
const ZEN_KEY = 'vp-zen'
const FONT_SIZE_KEY = 'vp-font-size'
const DOC_WIDTH_KEY = 'vp-doc-width'
const FONT_FAMILY_KEY = 'vp-font-family'
const LINE_HEIGHT_KEY = 'vp-line-height'
const FOCUS_PARA_KEY = 'vp-focus-para'
const SIDEBAR_COLLAPSED_KEY = 'vp-sidebar-collapsed'

const THEMES = ['light', 'blue', 'sepia', 'dark'] as const
const LANDING_THEMES = ['quiet', 'easton'] as const
const FONT_SIZES = ['sm', 'md', 'lg'] as const
const FONT_SIZE_CYCLE = ['md', 'lg', 'sm'] as const
const DOC_WIDTHS = ['normal', 'wide'] as const
const FONT_FAMILIES = ['sans', 'serif'] as const
const LINE_HEIGHTS = ['compact', 'normal', 'relaxed'] as const

const FONT_SIZE_LABELS: Record<string, string> = {
  sm: '紧凑',
  md: '标准',
  lg: '舒适',
}
const DOC_WIDTH_LABELS: Record<string, string> = {
  normal: '标准',
  wide: '宽栏',
}
const FONT_FAMILY_LABELS: Record<string, string> = {
  sans: '无衬线',
  serif: '书卷衬线',
}
const LINE_HEIGHT_LABELS: Record<string, string> = {
  compact: '紧凑',
  normal: '标准',
  relaxed: '舒展',
}
const THEME_COLOR_MAP: Record<string, string> = {
  light: '#fafaf8',
  blue: '#f7f9fc',
  sepia: '#f4efe6',
  dark: '#111113',
}

function emitToast(message: string) {
  document.dispatchEvent(new CustomEvent('vp:toast', { detail: message }))
}

function isTypingTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el) return false
  const tag = (el.tagName || '').toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable
}

function hasOpenDialog(): boolean {
  return !!document.querySelector('dialog[open]')
}

function updateThemeColorMeta(theme: string, doc: Document = document) {
  const mc = doc.querySelector('meta[name="theme-color"]')
  if (mc) mc.setAttribute('content', THEME_COLOR_MAP[theme] || '#fafaf8')
}

function closeAppearancePopover() {
  const pop = document.getElementById('vp-appearance-popover')
  if (!pop || pop.hidden) return
  pop.hidden = true
  document.querySelectorAll('[data-appearance-toggle]').forEach((btn) => {
    btn.setAttribute('aria-expanded', 'false')
  })
}

function toggleAppearancePopover() {
  const pop = document.getElementById('vp-appearance-popover')
  if (!pop) return
  const nextOpen = pop.hidden
  pop.hidden = !nextOpen
  document.querySelectorAll('[data-appearance-toggle]').forEach((btn) => {
    btn.setAttribute('aria-expanded', String(nextOpen))
  })
}

export function applyTheme(name: string, notify = false) {
  if (!(THEMES as readonly string[]).includes(name)) return
  const root = document.documentElement
  root.dataset.theme = name
  root.classList.toggle('dark', name === 'dark')
  updateThemeColorMeta(name)
  try {
    localStorage.setItem(THEME_KEY, name)
  } catch {}
  syncActive('data-theme-value', name)
  document.dispatchEvent(new CustomEvent('vp:theme-change', { detail: name }))
  if (notify) {
    const label = name === 'dark' ? '深色' : name === 'sepia' ? '纸卷' : name === 'blue' ? '钴蓝' : '浅色'
    emitToast(`已切换至${label}配色`)
  }
}

export function cycleTheme() {
  const current = document.documentElement.dataset.theme || 'light'
  const idx = (THEMES as readonly string[]).indexOf(current)
  const next = THEMES[(idx + 1) % THEMES.length]
  applyTheme(next, true)
}

export function applyLandingTheme(name: string, notify = false) {
  if (!(LANDING_THEMES as readonly string[]).includes(name)) return
  document.documentElement.dataset.landingTheme = name
  try {
    localStorage.setItem(LANDING_KEY, name)
  } catch {}
  syncActive('data-landing-theme-value', name)
  document.dispatchEvent(new CustomEvent('vp:landing-theme-change', { detail: name }))
  if (notify) {
    emitToast(`已切换至 ${name === 'easton' ? 'Easton 暖纸' : 'Quiet 极简'} 版式`)
  }
}

export function applyZen(on: boolean, notify = false) {
  const root = document.documentElement
  if (on) root.dataset.zen = 'true'
  else delete root.dataset.zen
  try {
    if (on) localStorage.setItem(ZEN_KEY, '1')
    else localStorage.removeItem(ZEN_KEY)
  } catch {}
  syncZenButtons()
  document.dispatchEvent(new CustomEvent('vp:zen-change', { detail: on }))
  if (notify) {
    emitToast(on ? '已进入沉浸阅读 · Esc 退出' : '已退出沉浸阅读')
  }
}

export function applyFontSize(size: string, notify = false) {
  if (!(FONT_SIZES as readonly string[]).includes(size)) return
  document.documentElement.dataset.fontSize = size
  try {
    localStorage.setItem(FONT_SIZE_KEY, size)
  } catch {}
  syncActive('data-font-size-value', size)
  if (notify) {
    emitToast(`正文字号：${FONT_SIZE_LABELS[size] || size}`)
  }
}

export function cycleFontSize() {
  const current = document.documentElement.dataset.fontSize || 'md'
  const idx = (FONT_SIZE_CYCLE as readonly string[]).indexOf(current)
  const next = FONT_SIZE_CYCLE[(idx + 1) % FONT_SIZE_CYCLE.length]
  applyFontSize(next, true)
}

export function applyDocWidth(width: string, notify = false) {
  if (!(DOC_WIDTHS as readonly string[]).includes(width)) return
  document.documentElement.dataset.docWidth = width
  try {
    localStorage.setItem(DOC_WIDTH_KEY, width)
  } catch {}
  syncActive('data-doc-width-value', width)
  if (notify) {
    emitToast(`正文栏宽：${DOC_WIDTH_LABELS[width] || width}`)
  }
}

export function applyFontFamily(family: string, notify = false) {
  if (!(FONT_FAMILIES as readonly string[]).includes(family)) return
  document.documentElement.dataset.fontFamily = family
  try {
    localStorage.setItem(FONT_FAMILY_KEY, family)
  } catch {}
  syncActive('data-font-family-value', family)
  syncFontFamilyToggles()
  if (notify) {
    emitToast(`正文字体：${FONT_FAMILY_LABELS[family] || family}`)
  }
}

function syncFontFamilyToggles() {
  const isSerif = (document.documentElement.dataset.fontFamily || 'sans') === 'serif'
  document.querySelectorAll<HTMLElement>('[data-font-family-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isSerif))
    btn.classList.toggle('is-active', isSerif)
  })
}

export function applyLineHeight(lh: string, notify = false) {
  if (!(LINE_HEIGHTS as readonly string[]).includes(lh)) return
  document.documentElement.dataset.lineHeight = lh
  try {
    localStorage.setItem(LINE_HEIGHT_KEY, lh)
  } catch {}
  syncActive('data-line-height-value', lh)
  if (notify) {
    emitToast(`行间距：${LINE_HEIGHT_LABELS[lh] || lh}`)
  }
}

export function applyFocusPara(on: boolean, notify = false) {
  const root = document.documentElement
  if (on) root.dataset.focusPara = 'true'
  else delete root.dataset.focusPara
  try {
    if (on) localStorage.setItem(FOCUS_PARA_KEY, '1')
    else localStorage.removeItem(FOCUS_PARA_KEY)
  } catch {}
  syncFocusParaButtons()
  document.dispatchEvent(new CustomEvent('vp:focus-para-change', { detail: on }))
  if (notify) {
    emitToast(on ? '已开启段落聚焦 · 按 F 退出' : '已关闭段落聚焦')
  }
}

function syncFocusParaButtons() {
  const on = document.documentElement.dataset.focusPara === 'true'
  document.querySelectorAll<HTMLElement>('[data-focus-para-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(on))
    btn.classList.toggle('is-active', on)
  })
}

export function applySidebarCollapsed(collapsed: boolean, notify = false) {
  const root = document.documentElement
  if (collapsed) root.dataset.sidebarCollapsed = 'true'
  else delete root.dataset.sidebarCollapsed
  try {
    if (collapsed) localStorage.setItem(SIDEBAR_COLLAPSED_KEY, '1')
    else localStorage.removeItem(SIDEBAR_COLLAPSED_KEY)
  } catch {}
  syncSidebarToggleButtons()
  if (notify) {
    emitToast(collapsed ? '已收起目录栏 · 按 \\ 展开' : '已展开目录栏')
  }
}

function syncSidebarToggleButtons() {
  const collapsed = document.documentElement.dataset.sidebarCollapsed === 'true'
  document.querySelectorAll<HTMLElement>('[data-sidebar-toggle]').forEach((btn) => {
    btn.setAttribute('aria-expanded', String(!collapsed))
    btn.setAttribute('aria-pressed', String(collapsed))
    btn.classList.toggle('is-collapsed', collapsed)
  })
}

function syncActive(attr: string, value: string) {
  document.querySelectorAll(`[${attr}]`).forEach((el) => {
    const on = el.getAttribute(attr) === value
    el.classList.toggle('is-active', on)
    el.setAttribute('aria-pressed', String(on))
  })
}

function syncZenButtons() {
  const on = document.documentElement.dataset.zen === 'true'
  document.querySelectorAll<HTMLElement>('#vp-zen-toggle, [data-zen-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(on))
  })
}

function syncCurrent() {
  const root = document.documentElement
  const currentTheme = root.dataset.theme || 'light'
  const currentLanding = root.dataset.landingTheme || 'quiet'
  const currentFontSize = root.dataset.fontSize || 'md'
  const currentDocWidth = root.dataset.docWidth || 'normal'
  const currentFontFamily = root.dataset.fontFamily || 'sans'
  const currentLineHeight = root.dataset.lineHeight || 'normal'
  root.classList.toggle('dark', currentTheme === 'dark')
  updateThemeColorMeta(currentTheme)
  syncActive('data-theme-value', currentTheme)
  syncActive('data-landing-theme-value', currentLanding)
  syncActive('data-font-size-value', currentFontSize)
  syncActive('data-doc-width-value', currentDocWidth)
  syncActive('data-font-family-value', currentFontFamily)
  syncActive('data-line-height-value', currentLineHeight)
  syncZenButtons()
  syncFontFamilyToggles()
  syncFocusParaButtons()
  syncSidebarToggleButtons()
}

const w = window as any
if (!w.__vpThemeBound) {
  w.__vpThemeBound = true

  document.addEventListener('click', (e) => {
    const target = e.target as Element | null
    if (!target) return

    if (target.closest('[data-appearance-toggle]')) {
      e.preventDefault()
      toggleAppearancePopover()
      return
    }

    if (target.closest('[data-theme-cycle]')) {
      cycleTheme()
      return
    }

    const themeBtn = target.closest('[data-theme-value]')
    if (themeBtn) {
      applyTheme(themeBtn.getAttribute('data-theme-value')!)
      return
    }

    const landingBtn = target.closest('[data-landing-theme-value]')
    if (landingBtn) {
      applyLandingTheme(landingBtn.getAttribute('data-landing-theme-value')!)
      return
    }

    const fsValBtn = target.closest('[data-font-size-value]')
    if (fsValBtn) {
      applyFontSize(fsValBtn.getAttribute('data-font-size-value')!, true)
      return
    }

    const dwValBtn = target.closest('[data-doc-width-value]')
    if (dwValBtn) {
      applyDocWidth(dwValBtn.getAttribute('data-doc-width-value')!, true)
      return
    }

    const ffValBtn = target.closest('[data-font-family-value]')
    if (ffValBtn) {
      applyFontFamily(ffValBtn.getAttribute('data-font-family-value')!, true)
      return
    }

    if (target.closest('[data-font-family-toggle]')) {
      const cur = document.documentElement.dataset.fontFamily || 'sans'
      applyFontFamily(cur === 'serif' ? 'sans' : 'serif', true)
      return
    }

    const fsStepBtn = target.closest('[data-font-size-step]')
    if (fsStepBtn) {
      const step = Number(fsStepBtn.getAttribute('data-font-size-step') || 0)
      const cur = document.documentElement.dataset.fontSize || 'md'
      const idx = (FONT_SIZES as readonly string[]).indexOf(cur)
      const nextIdx = Math.max(0, Math.min(FONT_SIZES.length - 1, (idx < 0 ? 1 : idx) + step))
      applyFontSize(FONT_SIZES[nextIdx], true)
      return
    }

    const lhValBtn = target.closest('[data-line-height-value]')
    if (lhValBtn) {
      applyLineHeight(lhValBtn.getAttribute('data-line-height-value')!, true)
      return
    }

    if (target.closest('[data-focus-para-toggle]')) {
      closeAppearancePopover()
      applyFocusPara(document.documentElement.dataset.focusPara !== 'true', true)
      return
    }

    if (target.closest('[data-notes-drawer-open]')) {
      closeAppearancePopover()
      return
    }

    if (target.closest('[data-tts-toggle]')) {
      closeAppearancePopover()
      return
    }

    if (target.closest('[data-sidebar-toggle]')) {
      e.preventDefault()
      applySidebarCollapsed(document.documentElement.dataset.sidebarCollapsed !== 'true', true)
      return
    }

    const zenBtn = target.closest('#vp-zen-toggle, [data-zen-toggle]')
    if (zenBtn) {
      closeAppearancePopover()
      applyZen(document.documentElement.dataset.zen !== 'true', true)
      return
    }

    if (target.closest('[data-doc-print]')) {
      closeAppearancePopover()
      setTimeout(() => window.print(), 80)
      return
    }

    if (target.closest('[data-shortcuts-open]')) {
      closeAppearancePopover()
      document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { mode: 'shortcuts' } }))
      return
    }

    const fsBtn = target.closest('[data-font-size-toggle]')
    if (fsBtn) {
      cycleFontSize()
      return
    }

    // 点击弹层外部自动关闭
    const pop = document.getElementById('vp-appearance-popover')
    if (pop && !pop.hidden && !pop.contains(target)) {
      closeAppearancePopover()
    }
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const pop = document.getElementById('vp-appearance-popover')
      if (pop && !pop.hidden) {
        closeAppearancePopover()
        return
      }
    }

    if ((e.metaKey || e.ctrlKey) && e.key === '\\') {
      if (document.getElementById('vp-sidebar')) {
        e.preventDefault()
        applySidebarCollapsed(document.documentElement.dataset.sidebarCollapsed !== 'true', true)
      }
      return
    }

    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (isTypingTarget(e.target) || hasOpenDialog()) return

    if (e.key === '\\') {
      if (document.getElementById('vp-sidebar')) {
        e.preventDefault()
        applySidebarCollapsed(document.documentElement.dataset.sidebarCollapsed !== 'true', true)
      }
      return
    }

    if (e.key === 'z' || e.key === 'Z') {
      closeAppearancePopover()
      applyZen(document.documentElement.dataset.zen !== 'true', true)
      return
    }

    if (e.key === 'f' || e.key === 'F') {
      if (!document.querySelector('.vp-doc-content')) return
      closeAppearancePopover()
      applyFocusPara(document.documentElement.dataset.focusPara !== 'true', true)
      return
    }

    if (e.key === 'Escape' && document.documentElement.dataset.zen === 'true') {
      const tocPop = document.getElementById('vp-zen-toc-popover')
      if (tocPop && !tocPop.hidden) return
      applyZen(false, true)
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

    if (cur.dataset.landingTheme) next.dataset.landingTheme = cur.dataset.landingTheme
    if (cur.dataset.zen === 'true') next.dataset.zen = 'true'
    else delete next.dataset.zen
    if (cur.dataset.fontSize) next.dataset.fontSize = cur.dataset.fontSize
    if (cur.dataset.docWidth) next.dataset.docWidth = cur.dataset.docWidth
    if (cur.dataset.fontFamily) next.dataset.fontFamily = cur.dataset.fontFamily
    if (cur.dataset.lineHeight) next.dataset.lineHeight = cur.dataset.lineHeight
    if (cur.dataset.focusPara === 'true') next.dataset.focusPara = 'true'
    else delete next.dataset.focusPara
    if (cur.dataset.sidebarCollapsed === 'true') next.dataset.sidebarCollapsed = 'true'
    else delete next.dataset.sidebarCollapsed

    updateThemeColorMeta(theme, e.newDocument)
  })

  document.addEventListener('vp:cmd-theme', (e: any) => {
    if (typeof e.detail === 'string') applyTheme(e.detail, true)
  })
  document.addEventListener('vp:cmd-zen', () => {
    applyZen(document.documentElement.dataset.zen !== 'true', true)
  })
  document.addEventListener('vp:cmd-font-size', () => {
    cycleFontSize()
  })
  document.addEventListener('vp:cmd-font-family', () => {
    const cur = document.documentElement.dataset.fontFamily || 'sans'
    applyFontFamily(cur === 'serif' ? 'sans' : 'serif', true)
  })
  document.addEventListener('vp:cmd-focus-para', () => {
    applyFocusPara(document.documentElement.dataset.focusPara !== 'true', true)
  })
  document.addEventListener('vp:cmd-sidebar', () => {
    if (!document.getElementById('vp-sidebar')) return
    applySidebarCollapsed(document.documentElement.dataset.sidebarCollapsed !== 'true', true)
  })

  document.addEventListener('astro:page-load', syncCurrent)
}

syncCurrent()
