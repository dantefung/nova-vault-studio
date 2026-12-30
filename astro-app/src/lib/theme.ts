/**
 * 主题、字号与阅读模式状态管理
 *
 * 维度：
 *   1. 站点配色 vp-theme：light / blue / sepia / dark
 *   2. 落地页版式 landing-theme：quiet / easton
 *   3. 正文字号 vp-font-size：sm / md / lg
 *   4. 禅模式 vp-zen：on/off
 *
 * 所有状态均通过 html 上的 data-* 属性表达，并在 <head> 内联脚本中首屏同步恢复，
 * View Transitions 切页前由 theme-client.ts 的 astro:before-swap 同步到新文档。
 */

export const THEMES = ['light', 'blue', 'sepia', 'dark'] as const
export type Theme = (typeof THEMES)[number]

export const LANDING_THEMES = ['quiet', 'easton'] as const
export type LandingTheme = (typeof LANDING_THEMES)[number]

export const FONT_SIZES = ['sm', 'md', 'lg'] as const
export type FontSize = (typeof FONT_SIZES)[number]

export const DOC_WIDTHS = ['normal', 'wide'] as const
export type DocWidth = (typeof DOC_WIDTHS)[number]

export const FONT_FAMILIES = ['sans', 'serif'] as const
export type FontFamily = (typeof FONT_FAMILIES)[number]

export const LINE_HEIGHTS = ['compact', 'normal', 'relaxed'] as const
export type LineHeight = (typeof LINE_HEIGHTS)[number]

export const THEME_STORAGE_KEY = 'vp-theme'
export const LANDING_STORAGE_KEY = 'vp-landing-theme'
export const ZEN_STORAGE_KEY = 'vp-zen'
export const FONT_SIZE_STORAGE_KEY = 'vp-font-size'
export const DOC_WIDTH_STORAGE_KEY = 'vp-doc-width'
export const FONT_FAMILY_STORAGE_KEY = 'vp-font-family'
export const LINE_HEIGHT_STORAGE_KEY = 'vp-line-height'
export const FOCUS_PARA_STORAGE_KEY = 'vp-focus-para'
export const SIDEBAR_COLLAPSED_STORAGE_KEY = 'vp-sidebar-collapsed'

export const THEME_COLOR_MAP: Record<Theme, string> = {
  light: '#fafaf8',
  blue: '#f7f9fc',
  sepia: '#f4efe6',
  dark: '#111113',
}

export const THEME_META: Record<Theme, { label: string; desc: string }> = {
  light: { label: 'Light', desc: '默认浅色' },
  blue: { label: 'Cobalt', desc: '经典钴蓝' },
  sepia: { label: 'Sepia', desc: '纸卷护眼' },
  dark: { label: 'Dark', desc: '深色模式' },
}

export const LANDING_THEME_META: Record<LandingTheme, { label: string; desc: string }> = {
  quiet: { label: 'Quiet', desc: '极简版式' },
  easton: { label: 'Easton', desc: '暖纸衬线版式' },
}

export const FONT_SIZE_META: Record<FontSize, { label: string }> = {
  sm: { label: '紧凑' },
  md: { label: '标准' },
  lg: { label: '舒适' },
}

/**
 * 首屏同步脚本（inline 执行，消除闪烁）。
 */
export const THEME_INIT_SCRIPT = `
(function(){
  try {
    var root = document.documentElement;
    var t = localStorage.getItem('${THEME_STORAGE_KEY}');
    if (!t || ['light','blue','sepia','dark'].indexOf(t) === -1) {
      t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    root.dataset.theme = t;
    if (t === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');

    var mc = document.querySelector('meta[name="theme-color"]');
    if (mc) {
      var map = { light: '#fafaf8', blue: '#f7f9fc', sepia: '#f4efe6', dark: '#111113' };
      mc.setAttribute('content', map[t] || '#fafaf8');
    }

    var l = localStorage.getItem('${LANDING_STORAGE_KEY}');
    if (!l || ['quiet','easton'].indexOf(l) === -1) l = 'quiet';
    root.dataset.landingTheme = l;

    if (localStorage.getItem('${ZEN_STORAGE_KEY}') === '1') {
      root.dataset.zen = 'true';
    }

    var fs = localStorage.getItem('${FONT_SIZE_STORAGE_KEY}');
    if (!fs || ['sm','md','lg'].indexOf(fs) === -1) fs = 'md';
    root.dataset.fontSize = fs;

    var dw = localStorage.getItem('${DOC_WIDTH_STORAGE_KEY}');
    if (!dw || ['normal','wide'].indexOf(dw) === -1) dw = 'normal';
    root.dataset.docWidth = dw;

    var ff = localStorage.getItem('${FONT_FAMILY_STORAGE_KEY}');
    if (!ff || ['sans','serif'].indexOf(ff) === -1) ff = 'sans';
    root.dataset.fontFamily = ff;

    var lh = localStorage.getItem('${LINE_HEIGHT_STORAGE_KEY}');
    if (!lh || ['compact','normal','relaxed'].indexOf(lh) === -1) lh = 'normal';
    root.dataset.lineHeight = lh;

    if (localStorage.getItem('${FOCUS_PARA_STORAGE_KEY}') === '1') {
      root.dataset.focusPara = 'true';
    }

    if (localStorage.getItem('${SIDEBAR_COLLAPSED_STORAGE_KEY}') === '1') {
      root.dataset.sidebarCollapsed = 'true';
    }
  } catch(e) {}
})();
`

/** Giscus 评论主题映射 */
export function giscusTheme(theme: string): string {
  if (theme === 'dark') return 'dark_dimmed'
  if (theme === 'sepia') return 'light'
  return 'light'
}
