/**
 * Wikipedia / Obsidian 风格内链悬停预览卡
 *
 * - 仅在支持精细指针悬停的桌面端启用（matchMedia('(hover: hover) and (pointer: fine)')）。
 * - 复用 search.ts 中已缓存的 /search-index.json，零额外重复请求。
 * - 使用安全 DOM 构建（textContent），绝不拼接未转义 HTML。
 */

import { loadIndex, type SearchEntry } from './search.ts'

let indexMapPromise: Promise<Map<string, SearchEntry>> | null = null
let showTimer: ReturnType<typeof setTimeout> | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined
let activeLink: HTMLAnchorElement | null = null
let renderToken = 0

function normalizePath(path: string): string {
  const clean = path.replace(/\/+$/, '')
  return clean || '/'
}

function getIndexMap(): Promise<Map<string, SearchEntry>> {
  if (!indexMapPromise) {
    indexMapPromise = loadIndex().then((items) => {
      const map = new Map<string, SearchEntry>()
      for (const entry of items) {
        if (!entry?.u) continue
        const norm = normalizePath(entry.u)
        map.set(norm, entry)
        if (entry.u.endsWith('/')) {
          map.set(`${norm}/`, entry)
        }
        map.set(entry.u, entry)
      }
      return map
    })
  }
  return indexMapPromise
}

function ensureCard(): HTMLElement {
  let card = document.getElementById('vp-link-preview')
  if (!card) {
    card = document.createElement('aside')
    card.id = 'vp-link-preview'
    card.className = 'vp-link-preview'
    card.setAttribute('role', 'tooltip')
    card.hidden = true
    document.body.appendChild(card)
  }
  return card
}

function clearTimers() {
  if (showTimer) {
    clearTimeout(showTimer)
    showTimer = undefined
  }
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = undefined
  }
}

function hidePreview() {
  clearTimers()
  renderToken++
  activeLink = null
  const card = document.getElementById('vp-link-preview')
  if (card) card.hidden = true
}

function scheduleHide() {
  if (hideTimer) clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    hidePreview()
  }, 140)
}

function populateCard(card: HTMLElement, entry: SearchEntry) {
  card.textContent = ''

  const meta = document.createElement('div')
  meta.className = 'vp-lp-meta'

  if (entry.c) {
    const cat = document.createElement('span')
    cat.className = 'vp-lp-cat'
    cat.textContent = entry.c
    meta.appendChild(cat)
  }

  if (entry.dt) {
    const dt = document.createElement('span')
    dt.className = 'vp-lp-date'
    dt.textContent = entry.dt
    meta.appendChild(dt)
  }

  if (meta.childNodes.length) {
    card.appendChild(meta)
  }

  const title = document.createElement('p')
  title.className = 'vp-lp-title'
  title.textContent = entry.t || ''
  card.appendChild(title)

  if (entry.d) {
    const desc = document.createElement('p')
    desc.className = 'vp-lp-desc'
    desc.textContent = entry.d
    card.appendChild(desc)
  }

  const foot = document.createElement('div')
  foot.className = 'vp-lp-foot'
  foot.textContent = '点击阅读全文 →'
  card.appendChild(foot)
}

function positionCard(card: HTMLElement, link: HTMLAnchorElement) {
  const margin = 12
  const gap = 10
  const linkRect = link.getBoundingClientRect()

  card.style.visibility = 'hidden'
  card.hidden = false
  card.style.left = '0px'
  card.style.top = '0px'

  const cardRect = card.getBoundingClientRect()
  const cardWidth = cardRect.width || 320
  const cardHeight = cardRect.height || 140

  let top = linkRect.bottom + gap
  if (top + cardHeight > window.innerHeight - margin) {
    top = linkRect.top - gap - cardHeight
  }
  top = Math.max(margin, Math.min(top, window.innerHeight - cardHeight - margin))

  const left = Math.max(
    margin,
    Math.min(linkRect.left, window.innerWidth - cardWidth - margin)
  )

  card.style.left = `${Math.round(left)}px`
  card.style.top = `${Math.round(top)}px`
  card.style.visibility = ''
}

function findEligibleLink(target: EventTarget | null): HTMLAnchorElement | null {
  const el = target as Element | null
  if (!el) return null
  const link = el.closest<HTMLAnchorElement>(
    '.vp-doc-content a[href^="/md/"], .vp-backlinks a[href^="/md/"]'
  )
  if (!link) return null
  if (link.classList.contains('vp-heading-anchor')) return null
  if (link.hasAttribute('data-no-preview')) return null

  let url: URL
  try {
    url = new URL(link.href, window.location.origin)
  } catch {
    return null
  }
  if (url.origin !== window.location.origin) return null
  if (normalizePath(url.pathname) === normalizePath(window.location.pathname)) return null
  return link
}

export function initLinkPreview() {
  if (typeof window === 'undefined') return
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const w = window as any
  if (w.__vpLinkPreviewBound) return
  w.__vpLinkPreviewBound = true

  document.addEventListener('pointerover', (e) => {
    const target = e.target as Node | null
    const card = document.getElementById('vp-link-preview')
    if (card && target && card.contains(target)) {
      if (hideTimer) {
        clearTimeout(hideTimer)
        hideTimer = undefined
      }
      return
    }

    const link = findEligibleLink(e.target)
    if (!link) return

    if (hideTimer) {
      clearTimeout(hideTimer)
      hideTimer = undefined
    }
    if (link === activeLink && card && !card.hidden) return

    if (showTimer) clearTimeout(showTimer)
    activeLink = link
    const token = ++renderToken

    showTimer = setTimeout(async () => {
      if (token !== renderToken || !link.isConnected) return
      let pathname = ''
      try {
        pathname = new URL(link.href, window.location.origin).pathname
      } catch {
        return
      }
      const norm = normalizePath(pathname)
      const map = await getIndexMap()
      if (token !== renderToken || !link.isConnected) return

      const entry = map.get(norm) ?? map.get(pathname)
      if (!entry) {
        hidePreview()
        return
      }

      const preview = ensureCard()
      populateCard(preview, entry)
      positionCard(preview, link)
    }, 280)
  })

  document.addEventListener('pointerout', (e) => {
    const target = e.target as Node | null
    const related = e.relatedTarget as Node | null
    const card = document.getElementById('vp-link-preview')

    const leftActiveLink = activeLink && target && activeLink.contains(target)
    const leftCard = card && target && card.contains(target)
    if (!leftActiveLink && !leftCard) return

    if (related && ((activeLink && activeLink.contains(related)) || (card && card.contains(related)))) {
      return
    }

    if (showTimer) {
      clearTimeout(showTimer)
      showTimer = undefined
    }
    scheduleHide()
  })

  document.addEventListener('click', (e) => {
    const target = e.target as Node | null
    const card = document.getElementById('vp-link-preview')
    if (card && target && card.contains(target)) return
    hidePreview()
  })

  window.addEventListener('scroll', hidePreview, { passive: true })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hidePreview()
  })

  document.addEventListener('astro:before-swap', hidePreview)
}

initLinkPreview()
