/**
 * 内链悬停预览卡（桌面端精细指针启用，复用 search.ts 索引缓存，安全 DOM 构建）
 */
import { el, normUrl } from './dom.ts'
import { loadIndex, type SearchEntry } from './search.ts'

let indexMapPromise: Promise<Map<string, SearchEntry>> | null = null
let showTimer: ReturnType<typeof setTimeout> | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined
let activeLink: HTMLAnchorElement | null = null
let renderToken = 0

const getIndexMap = () =>
  (indexMapPromise ||= loadIndex().then((items) => {
    const map = new Map<string, SearchEntry>()
    for (const entry of items) {
      if (!entry?.u) continue
      const norm = normUrl(entry.u)
      map.set(norm, entry); map.set(entry.u, entry)
      if (entry.u.endsWith('/')) map.set(`${norm}/`, entry)
    }
    return map
  }))

function ensureCard(): HTMLElement {
  let card = document.getElementById('vp-link-preview')
  if (!card) {
    card = el('aside', { id: 'vp-link-preview', class: 'vp-link-preview', role: 'tooltip', hidden: true })
    document.body.appendChild(card)
  }
  return card
}

function hidePreview() {
  if (showTimer) { clearTimeout(showTimer); showTimer = undefined }
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = undefined }
  renderToken++; activeLink = null
  const card = document.getElementById('vp-link-preview')
  if (card) card.hidden = true
}

function populateCard(card: HTMLElement, entry: SearchEntry) {
  card.textContent = ''
  card.append(
    entry.c || entry.dt
      ? el('div', { class: 'vp-lp-meta' },
          entry.c ? el('span', { class: 'vp-lp-cat', text: entry.c }) : null,
          entry.dt ? el('span', { class: 'vp-lp-date', text: entry.dt }) : null)
      : '',
    el('p', { class: 'vp-lp-title', text: entry.t || '' }),
    entry.d ? el('p', { class: 'vp-lp-desc', text: entry.d }) : '',
    el('div', { class: 'vp-lp-foot', text: '点击阅读全文 →' })
  )
}

function positionCard(card: HTMLElement, link: HTMLAnchorElement) {
  const margin = 12
  const gap = 10
  const lr = link.getBoundingClientRect()
  card.style.visibility = 'hidden'; card.hidden = false
  card.style.left = '0px'; card.style.top = '0px'
  const cr = card.getBoundingClientRect()
  const w = cr.width || 320
  const h = cr.height || 140
  let top = lr.bottom + gap
  if (top + h > window.innerHeight - margin) top = lr.top - gap - h
  card.style.top = `${Math.round(Math.max(margin, Math.min(top, window.innerHeight - h - margin)))}px`
  card.style.left = `${Math.round(Math.max(margin, Math.min(lr.left, window.innerWidth - w - margin)))}px`
  card.style.visibility = ''
}

function findEligibleLink(target: EventTarget | null): HTMLAnchorElement | null {
  const link = (target as Element | null)?.closest<HTMLAnchorElement>('.vp-doc-content a[href^="/md/"], .vp-backlinks a[href^="/md/"]')
  if (!link || link.classList.contains('vp-heading-anchor') || link.hasAttribute('data-no-preview')) return null
  try {
    const url = new URL(link.href, window.location.origin)
    return url.origin === window.location.origin && normUrl(url.pathname) !== normUrl(window.location.pathname) ? link : null
  } catch { return null }
}

export function initLinkPreview() {
  if (typeof window === 'undefined' || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const w = window as any
  if (w.__vpLinkPreviewBound) return
  w.__vpLinkPreviewBound = true

  document.addEventListener('pointerover', (e) => {
    const card = document.getElementById('vp-link-preview')
    if (card && e.target && card.contains(e.target as Node)) { if (hideTimer) { clearTimeout(hideTimer); hideTimer = undefined } return }
    const link = findEligibleLink(e.target)
    if (!link) return
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = undefined }
    if (link === activeLink && card && !card.hidden) return
    if (showTimer) clearTimeout(showTimer)
    activeLink = link
    const token = ++renderToken
    showTimer = setTimeout(async () => {
      if (token !== renderToken || !link.isConnected) return
      let pathname = ''
      try { pathname = new URL(link.href, window.location.origin).pathname } catch { return }
      const map = await getIndexMap()
      if (token !== renderToken || !link.isConnected) return
      const entry = map.get(normUrl(pathname)) ?? map.get(pathname)
      if (!entry) { hidePreview(); return }
      const preview = ensureCard()
      populateCard(preview, entry)
      positionCard(preview, link)
    }, 280)
  })

  document.addEventListener('pointerout', (e) => {
    const target = e.target as Node | null
    const related = e.relatedTarget as Node | null
    const card = document.getElementById('vp-link-preview')
    if (!(activeLink && target && activeLink.contains(target)) && !(card && target && card.contains(target))) return
    if (related && ((activeLink && activeLink.contains(related)) || (card && card.contains(related)))) return
    if (showTimer) { clearTimeout(showTimer); showTimer = undefined }
    if (hideTimer) clearTimeout(hideTimer)
    hideTimer = setTimeout(hidePreview, 140)
  })

  document.addEventListener('click', (e) => {
    const card = document.getElementById('vp-link-preview')
    if (!card || !e.target || !card.contains(e.target as Node)) hidePreview()
  })
  window.addEventListener('scroll', hidePreview, { passive: true })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hidePreview() })
  document.addEventListener('astro:before-swap', hidePreview)
}

initLinkPreview()
