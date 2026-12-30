/**
 * Shared tiny DOM & storage utilities for client scripts.
 */

export const SECTION_LABELS: Record<string, string> = {
  guide: '指南', wiki: '知识库', columns: '专栏', books: '书籍',
  business: '商业', tutorial: '教程', agi: 'AGI', slides: '幻灯片',
  sitelog: '站点日志', blog: '博客', resources: '资源',
}

export const escapeHtml = (s: string): string =>
  String(s).replace(/[&<>"']/g, (c) =>
    c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;'
  )

export const normUrl = (u: string): string => u.replace(/\/+$/, '') || '/'

export const sectionOf = (url: string): string => {
  const seg = url.replace(/^\/md\//, '').split('/')[0] || ''
  return SECTION_LABELS[seg] ?? seg
}

export const emitToast = (detail: string): void => {
  document.dispatchEvent(new CustomEvent('vp:toast', { detail }))
}

export const isTypingTarget = (target: EventTarget | null): boolean => {
  const el = target as HTMLElement | null
  if (!el) return false
  const tag = (el.tagName || '').toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable
}

export const hasOpenDialog = (): boolean => !!document.querySelector('dialog[open]')

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export async function copyText(text: string): Promise<boolean> {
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

const DIRECT_PROPS = new Set([
  'hidden', 'disabled', 'open', 'type', 'href', 'target', 'rel', 'title', 'id',
  'placeholder', 'value', 'rows', 'min', 'max', 'colSpan', 'tabIndex',
  'autocomplete', 'spellcheck', 'src', 'loading',
])

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props?: Record<string, any> | null,
  ...children: (Node | string | number | null | undefined | false)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === undefined || v === null || v === false) continue
      if (k === 'class' || k === 'className') node.className = String(v)
      else if (k === 'text' || k === 'textContent') node.textContent = String(v)
      else if (k === 'dataset' && typeof v === 'object') Object.assign(node.dataset, v)
      else if (k === 'on' && typeof v === 'object') {
        for (const [ev, fn] of Object.entries(v)) {
          if (typeof fn === 'function') node.addEventListener(ev, fn as EventListener)
        }
      } else if (DIRECT_PROPS.has(k)) (node as any)[k] = v
      else node.setAttribute(k, v === true ? '' : String(v))
    }
  }
  for (const ch of children) {
    if (ch === null || ch === undefined || ch === false) continue
    node.append(ch instanceof Node ? ch : document.createTextNode(String(ch)))
  }
  return node
}

export function navigateTo(url: string): void {
  const a = document.createElement('a')
  a.href = url
  document.body.appendChild(a)
  a.click()
  a.remove()
}
