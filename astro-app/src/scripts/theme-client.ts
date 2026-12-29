/**
 * 主题、版式、禅模式与字号的客户端统一控制器
 *
 * 关键修复：
 *   1. 监听 astro:before-swap，在 View Transitions 替换 DOM 前把当前
 *      data-theme / class.dark / data-landing-theme / data-zen / data-font-size
 *      与 meta[name="theme-color"] 复制到 newDocument，切页 0 闪烁不掉状态。
 *   2. 统一接管禅模式（点击 + Z 键 + Esc 退出），屏蔽 Ctrl/Cmd+Z 撤销误触。
 *   3. 支持正文字号三档循环切换（标准 → 舒适 → 紧凑）。
 */

const THEME_KEY = 'vp-theme'
const LANDING_KEY = 'vp-landing-theme'
const ZEN_KEY = 'vp-zen'
const FONT_SIZE_KEY = 'vp-font-size'

const THEMES = ['light', 'dark', 'sepia'] as const
const LANDING_THEMES = ['quiet', 'easton'] as const
const FONT_SIZES = ['md', 'lg', 'sm'] as const
const FONT_SIZE_LABELS: Record<string, string> = {
  sm: '紧凑',
  md: '标准',
  lg: '舒适',
}
const THEME_COLOR_MAP: Record<string, string> = {
  light: '#ffffff',
  dark: '#1b1b1f',
  sepia: '#f5f0e8',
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
  if (mc) mc.setAttribute('content', THEME_COLOR_MAP[theme] || '#ffffff')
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
    const label = name === 'dark' ? '深色' : name === 'sepia' ? '纸卷' : '浅色'
    emitToast(`已切换至${label}配色`)
  }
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
  if (notify) {
    emitToast(on ? '已进入专注模式 · 按 Esc 或 Z 退出' : '已退出专注模式')
  }
}

export function applyFontSize(size: string, notify = false) {
  if (!(FONT_SIZES as readonly string[]).includes(size)) return
  document.documentElement.dataset.fontSize = size
  try {
    localStorage.setItem(FONT_SIZE_KEY, size)
  } catch {}
  syncFontSizeButtons()
  if (notify) {
    emitToast(`正文字号：${FONT_SIZE_LABELS[size] || size}`)
  }
}

export function cycleFontSize() {
  const current = document.documentElement.dataset.fontSize || 'md'
  const idx = (FONT_SIZES as readonly string[]).indexOf(current)
  const next = FONT_SIZES[(idx + 1) % FONT_SIZES.length]
  applyFontSize(next, true)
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
    btn.title = on ? '退出专注模式（Esc / Z）' : '专注模式（快捷键 Z）'
  })
}

function syncFontSizeButtons() {
  const current = document.documentElement.dataset.fontSize || 'md'
  const label = FONT_SIZE_LABELS[current] || '标准'
  document.querySelectorAll<HTMLElement>('[data-font-size-toggle]').forEach((btn) => {
    btn.title = `正文字号：${label}（点击切换）`
    btn.setAttribute('aria-label', `切换正文字号，当前为${label}`)
    btn.dataset.currentSize = current
  })
}

function syncCurrent() {
  const root = document.documentElement
  const currentTheme = root.dataset.theme || 'light'
  const currentLanding = root.dataset.landingTheme || 'quiet'
  root.classList.toggle('dark', currentTheme === 'dark')
  updateThemeColorMeta(currentTheme)
  syncActive('data-theme-value', currentTheme)
  syncActive('data-landing-theme-value', currentLanding)
  syncZenButtons()
  syncFontSizeButtons()
}

// 模块级单次绑定，避免 View Transitions 换页后重复注册监听
const w = window as any
if (!w.__vpThemeBound) {
  w.__vpThemeBound = true

  document.addEventListener('click', (e) => {
    const target = e.target as Element | null
    if (!target) return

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

    const zenBtn = target.closest('#vp-zen-toggle, [data-zen-toggle]')
    if (zenBtn) {
      applyZen(document.documentElement.dataset.zen !== 'true', true)
      return
    }

    const fsBtn = target.closest('[data-font-size-toggle]')
    if (fsBtn) {
      cycleFontSize()
    }
  })

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (isTypingTarget(e.target) || hasOpenDialog()) return

    if (e.key === 'z' || e.key === 'Z') {
      applyZen(document.documentElement.dataset.zen !== 'true', true)
      return
    }

    if (e.key === 'Escape' && document.documentElement.dataset.zen === 'true') {
      applyZen(false, true)
    }
  })

  // View Transitions：在 DOM 替换前同步所有状态属性到新文档，彻底消除掉主题/掉禅模式/闪烁
  document.addEventListener('astro:before-swap', (e: any) => {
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

  document.addEventListener('astro:page-load', syncCurrent)
}

syncCurrent()
