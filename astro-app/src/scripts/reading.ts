/**
 * 阅读体验增强：进度条/回到顶部、大纲 ScrollSpy、代码复制/换行/折叠、收藏、续读条、灯箱、最近浏览与快捷键。
 */
import { copyText, el, hasOpenDialog, isTypingTarget, readStorage, sectionOf, writeStorage } from './dom.ts'

const RECENT_DOCS_KEY = 'vp-recent-docs'
const BOOKMARKS_KEY = 'vp-bookmarks'
const READ_PROGRESS_KEY = 'vp-read-progress'
const MAX_RECENT_DOCS = 10
const MAX_BOOKMARKS = 50
const MAX_PROGRESS = 50
const RING_CIRC = 2 * Math.PI * 16

export interface DocRecord { t: string; u: string; c: string; ts: number }
interface ProgressRecord { pct: number; y: number; ts: number; completed?: boolean }

let toastTimer: ReturnType<typeof setTimeout> | undefined
let resumeTimer: ReturnType<typeof setTimeout> | undefined
let progressSaveTimer: ReturnType<typeof setTimeout> | undefined
let rafPending = false
let spyLinks: HTMLAnchorElement[] = []
let spyTargets: HTMLElement[] = []
let lightboxItems: { kind: 'img' | 'svg'; src?: string; svg?: string; alt: string }[] = []
let lightboxIdx = 0

export function showToast(message: string) {
  const node = document.getElementById('vp-toast')
  if (!node || !message) return
  node.textContent = message
  node.classList.add('is-visible')
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => node.classList.remove('is-visible'), 2200)
}

const readBookmarks = () => {
  const list = readStorage<DocRecord[]>(BOOKMARKS_KEY, [])
  return Array.isArray(list) ? list : []
}
const readProgressMap = () => {
  const obj = readStorage<Record<string, ProgressRecord>>(READ_PROGRESS_KEY, {})
  return obj && typeof obj === 'object' ? obj : {}
}
const docTitle = () => document.querySelector<HTMLElement>('.vp-doc-title')?.textContent?.trim() || ''

function syncBookmarkButtons() {
  const saved = readBookmarks().some((it) => it.u === window.location.pathname)
  document.querySelectorAll<HTMLButtonElement>('[data-doc-bookmark]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(saved))
    btn.classList.toggle('is-bookmarked', saved)
    btn.textContent = saved ? '已收藏 ★' : '收藏'
    btn.title = saved ? '点击取消收藏' : '收藏到本地书架'
  })
}

function toggleCurrentBookmark() {
  const title = docTitle()
  const url = window.location.pathname
  if (!title || !url.startsWith('/md/')) { showToast('仅文档页支持收藏'); return }
  const list = readBookmarks()
  const idx = list.findIndex((it) => it.u === url)
  if (idx >= 0) { list.splice(idx, 1); showToast('已取消收藏') }
  else { list.unshift({ t: title, u: url, c: sectionOf(url), ts: Date.now() }); showToast('已加入本地收藏') }
  writeStorage(BOOKMARKS_KEY, list.slice(0, MAX_BOOKMARKS))
  syncBookmarkButtons()
  document.dispatchEvent(new CustomEvent('vp:bookmarks-change'))
}

function syncFinishedBadges(completedNow = false) {
  const saved = readProgressMap()[window.location.pathname]
  const done = completedNow || !!saved?.completed || (saved?.pct ?? 0) >= 94
  document.querySelectorAll<HTMLElement>('[data-doc-finished-badge]').forEach((node) => {
    node.textContent = done ? '✓ 已读完' : '阅读完成'
    node.classList.toggle('is-finished', done)
  })
}

function scheduleSaveProgress(pct: number) {
  if (!document.querySelector('.vp-doc-title')) return
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  if (scrollable < window.innerHeight * 1.2 && pct < 94) return
  if (progressSaveTimer) clearTimeout(progressSaveTimer)
  progressSaveTimer = setTimeout(() => {
    const url = window.location.pathname
    if (!url.startsWith('/md/')) return
    const map = readProgressMap()
    const completed = pct >= 94 || !!map[url]?.completed
    map[url] = { pct: Math.round(pct), y: Math.round(window.scrollY), ts: Date.now(), completed }
    if (completed) syncFinishedBadges(true)
    const entries = Object.entries(map).sort((a, b) => (b[1]?.ts || 0) - (a[1]?.ts || 0)).slice(0, MAX_PROGRESS)
    writeStorage(READ_PROGRESS_KEY, Object.fromEntries(entries))
  }, 500)
}

function updateSpotlightByViewport() {
  if (document.documentElement.dataset.focusPara !== 'true') {
    document.querySelectorAll('.vp-doc-content > .is-spotlight-active').forEach((n) => n.classList.remove('is-spotlight-active'))
    return
  }
  const content = document.querySelector<HTMLElement>('.vp-doc-content')
  if (!content) return
  const children = Array.from(content.children) as HTMLElement[]
  const anchorY = window.innerHeight * 0.42
  let best: HTMLElement | null = null
  let bestDist = Infinity
  for (const node of children) {
    const r = node.getBoundingClientRect()
    if (!r.height) continue
    if (r.top <= anchorY && r.bottom >= anchorY) { best = node; break }
    const dist = Math.abs(r.top + r.height / 2 - anchorY)
    if (dist < bestDist) { bestDist = dist; best = node }
  }
  if (best) children.forEach((n) => n.classList.toggle('is-spotlight-active', n === best))
}

function jumpToHeading(dir: 1 | -1) {
  const headings = Array.from(document.querySelectorAll<HTMLElement>('.vp-doc-content h2, .vp-doc-content h3'))
  if (!headings.length) return
  const threshold = 92
  const target = dir === 1
    ? headings.find((h) => h.getBoundingClientRect().top > threshold + 16)
    : [...headings].reverse().find((h) => h.getBoundingClientRect().top < threshold - 24)
  if (!target) { if (dir === -1 && window.scrollY > 200) window.scrollTo({ top: 0, behavior: 'smooth' }); return }
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  target.classList.remove('is-heading-flash'); void target.offsetWidth; target.classList.add('is-heading-flash')
  setTimeout(() => target.classList.remove('is-heading-flash'), 1200)
  if (document.documentElement.dataset.focusPara === 'true') {
    const content = document.querySelector<HTMLElement>('.vp-doc-content')
    if (content) Array.from(content.children).forEach((n) => n.classList.toggle('is-spotlight-active', n === target))
  }
}

function hideResumeBar() {
  const bar = document.getElementById('vp-resume-bar')
  if (bar) bar.hidden = true
  if (resumeTimer) clearTimeout(resumeTimer)
}

function maybeShowResumeBar() {
  hideResumeBar()
  if (!document.querySelector('.vp-doc-title') || window.scrollY > 100) return
  const saved = readProgressMap()[window.location.pathname]
  if (!saved || saved.pct < 12 || saved.pct > 92 || saved.y < 300) return
  const bar = document.getElementById('vp-resume-bar')
  const label = bar?.querySelector<HTMLElement>('.vp-resume-text')
  const jumpBtn = bar?.querySelector<HTMLButtonElement>('[data-resume-jump]')
  if (!bar || !label || !jumpBtn) return
  label.textContent = `上次读到 ${saved.pct}%`
  jumpBtn.dataset.resumeY = String(saved.y)
  bar.hidden = false
  resumeTimer = setTimeout(hideResumeBar, 7000)
}

function refreshSpyTargets() {
  spyLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.vp-outline-item a'))
  spyTargets = spyLinks.map((a) => {
    const raw = (a.getAttribute('href') || '').slice(1)
    let id = raw
    try { id = decodeURIComponent(raw) } catch {}
    return (id ? document.getElementById(id) : null) || document.createElement('span')
  })
}

function paintScrollUI() {
  rafPending = false
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0
  const fill = document.getElementById('vp-progress-fill')
  if (fill) fill.style.width = `${pct.toFixed(2)}%`
  const btt = document.getElementById('vp-back-to-top')
  if (btt) {
    btt.classList.toggle('is-visible', window.scrollY > 360)
    const ring = btt.querySelector<SVGCircleElement>('.vp-btt-ring-fill')
    if (ring) { ring.style.strokeDasharray = `${RING_CIRC}`; ring.style.strokeDashoffset = `${RING_CIRC * (1 - pct / 100)}` }
  }
  const op = document.getElementById('vp-outline-progress')
  if (op) {
    const mins = Number(op.closest<HTMLElement>('.vp-outline')?.dataset.readingMinutes || 0)
    op.textContent = pct >= 98 ? '已读完 ✓'
      : pct >= 2 ? (mins >= 3 ? `${Math.round(pct)}% · 余 ${Math.max(1, Math.round(mins * (1 - pct / 100)))}m` : `${Math.round(pct)}%`)
      : (mins >= 2 ? `约 ${mins} 分钟` : '')
  }
  const mp = document.getElementById('vp-mobile-outline-pct')
  if (mp) mp.textContent = pct >= 1 ? `${Math.round(pct)}%` : ''
  const zp = document.getElementById('vp-zen-progress')
  if (zp) zp.textContent = pct >= 99 ? '已读完' : `${Math.round(pct)}%`
  const zc = document.getElementById('vp-zen-chapter')
  if (zc && !spyLinks.length && docTitle()) zc.textContent = docTitle()
  if (window.scrollY > 180) hideResumeBar()
  if (window.scrollY > 80 || pct >= 94) scheduleSaveProgress(pct)
  if (pct >= 94) syncFinishedBadges(true)
  if (document.documentElement.dataset.focusPara === 'true') updateSpotlightByViewport()

  if (!spyLinks.length || !spyTargets.length) return
  let activeIdx = 0
  for (let i = 0; i < spyTargets.length; i++) {
    if (!spyTargets[i].isConnected) continue
    if (spyTargets[i].getBoundingClientRect().top <= 116) activeIdx = i
    else break
  }
  document.querySelectorAll<HTMLAnchorElement>('#vp-mobile-outline-panel a').forEach((a, i) => a.classList.toggle('is-active', i === activeIdx))
  spyLinks.forEach((a, i) => {
    const on = i === activeIdx
    if (a.classList.contains('is-active') === on) return
    a.classList.toggle('is-active', on)
    if (!on) return
    const outline = a.closest<HTMLElement>('.vp-outline')
    if (outline) {
      const ar = a.getBoundingClientRect()
      const or = outline.getBoundingClientRect()
      if (ar.top < or.top + 36 || ar.bottom > or.bottom - 36) outline.scrollTop += ar.top - or.top - or.height / 2
    }
    const ml = document.getElementById('vp-mobile-outline-current')
    if (ml) ml.textContent = a.textContent?.trim() || '本页大纲'
    if (zc) {
      const dt = docTitle()
      zc.textContent = window.scrollY < 160 && dt ? dt : a.textContent?.trim() || dt || '目录'
    }
  })
}

const scheduleScrollUI = () => { if (!rafPending) { rafPending = true; requestAnimationFrame(paintScrollUI) } }

function recordRecentDoc() {
  const title = docTitle()
  const url = window.location.pathname
  if (!title || !url.startsWith('/md/')) return
  const list = readStorage<DocRecord[]>(RECENT_DOCS_KEY, [])
  const filtered = Array.isArray(list) ? list.filter((it) => it && it.u !== url) : []
  writeStorage(RECENT_DOCS_KEY, [{ t: title, u: url, c: sectionOf(url), ts: Date.now() }, ...filtered].slice(0, MAX_RECENT_DOCS))
}

const getLightbox = () => document.getElementById('vp-lightbox') as HTMLDialogElement | null

function renderLightbox() {
  const dialog = getLightbox()
  const item = lightboxItems[lightboxIdx]
  const stage = dialog?.querySelector<HTMLElement>('.vp-lightbox-stage')
  if (!dialog || !item || !stage) return
  stage.classList.remove('is-zoomed'); stage.textContent = ''
  if (item.kind === 'img' && item.src) stage.appendChild(el('img', { src: item.src, alt: item.alt }))
  else if (item.kind === 'svg' && item.svg) {
    const holder = el('div', { class: 'vp-lightbox-svg' })
    holder.innerHTML = item.svg
    stage.appendChild(holder)
  }
  const caption = dialog.querySelector<HTMLElement>('.vp-lightbox-caption')
  const counter = dialog.querySelector<HTMLElement>('.vp-lightbox-counter')
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]')
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]')
  if (caption) caption.textContent = item.alt || ''
  if (counter) counter.textContent = lightboxItems.length > 1 ? `${lightboxIdx + 1} / ${lightboxItems.length}` : ''
  if (prevBtn) prevBtn.hidden = lightboxItems.length <= 1
  if (nextBtn) nextBtn.hidden = lightboxItems.length <= 1
}

function onPageLoad() {
  refreshSpyTargets(); paintScrollUI(); recordRecentDoc()
  syncBookmarkButtons(); syncFinishedBadges(false); updateSpotlightByViewport(); maybeShowResumeBar()
}

const w = window as any
if (!w.__vpReadingBound) {
  w.__vpReadingBound = true
  window.addEventListener('scroll', scheduleScrollUI, { passive: true })
  window.addEventListener('resize', scheduleScrollUI, { passive: true })
  document.addEventListener('astro:page-load', onPageLoad)
  document.addEventListener('astro:before-swap', () => {
    const lb = getLightbox(); if (lb?.open) lb.close()
    hideResumeBar(); if (progressSaveTimer) clearTimeout(progressSaveTimer)
  })
  document.addEventListener('vp:toast', (e: any) => { if (typeof e.detail === 'string') showToast(e.detail) })
  document.addEventListener('vp:cmd-bookmark', toggleCurrentBookmark)
  document.addEventListener('vp:focus-para-change', updateSpotlightByViewport)
  document.addEventListener('pointerover', (e) => {
    if (document.documentElement.dataset.focusPara !== 'true') return
    const block = (e.target as Element | null)?.closest<HTMLElement>('.vp-doc-content > *')
    const content = block?.parentElement
    if (block && content) Array.from(content.children).forEach((n) => n.classList.toggle('is-spotlight-active', n === block))
  }, { passive: true })
  document.addEventListener('vp:lightbox-open', (e: any) => {
    const lb = getLightbox()
    if (!lb || !e.detail?.svg) return
    lightboxItems = [{ kind: 'svg', svg: e.detail.svg, alt: e.detail.caption || '图表预览' }]
    lightboxIdx = 0; renderLightbox(); if (!lb.open) lb.showModal()
  })

  document.addEventListener('click', async (e) => {
    const t = e.target as HTMLElement | null
    if (!t) return
    if (t.closest('#vp-back-to-top, [data-scroll-top]')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return }
    const resumeJump = t.closest<HTMLButtonElement>('[data-resume-jump]')
    if (resumeJump) { const y = Number(resumeJump.dataset.resumeY || 0); hideResumeBar(); if (y > 0) window.scrollTo({ top: y, behavior: 'smooth' }); return }
    if (t.closest('[data-resume-close]')) { hideResumeBar(); return }
    if (t.closest('[data-doc-bookmark]')) { toggleCurrentBookmark(); return }
    if (t.closest('[data-random-doc]')) { e.preventDefault(); document.dispatchEvent(new CustomEvent('vp:cmd-random')); return }
    const wrapBtn = t.closest<HTMLButtonElement>('.vp-code-wrap-btn')
    if (wrapBtn) {
      const block = wrapBtn.closest('.vp-code-block')
      if (block) { const on = block.classList.toggle('is-wrapped'); wrapBtn.setAttribute('aria-pressed', String(on)); wrapBtn.textContent = on ? '不换行' : '换行' }
      return
    }
    const expandBtn = t.closest<HTMLButtonElement>('.vp-code-expand-btn')
    if (expandBtn) {
      const block = expandBtn.closest('.vp-code-block')
      if (block) {
        const col = block.classList.toggle('is-collapsed')
        expandBtn.setAttribute('aria-expanded', String(!col))
        expandBtn.textContent = col ? `展开全部 ${expandBtn.dataset.lines || ''} 行 ▾` : '收起代码 ▴'
      }
      return
    }
    const copyBtn = t.closest<HTMLButtonElement>('.vp-code-copy')
    if (copyBtn) {
      const text = copyBtn.closest('.vp-code-block')?.querySelector('pre code')?.textContent ?? ''
      if (await copyText(text)) {
        copyBtn.textContent = '已复制'; copyBtn.classList.add('is-copied'); showToast('代码已复制')
        setTimeout(() => { copyBtn.textContent = '复制'; copyBtn.classList.remove('is-copied') }, 1800)
      } else showToast('复制失败，请手动选择')
      return
    }
    const anchor = t.closest<HTMLAnchorElement>('.vp-heading-anchor')
    if (anchor) {
      e.preventDefault()
      const href = anchor.getAttribute('href') || ''
      history.replaceState(null, '', href)
      anchor.closest('h2, h3, h4')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      if (await copyText(`${window.location.origin}${window.location.pathname}${href}`)) showToast('已复制章节链接')
      return
    }
    if (t.closest('[data-doc-copy-url]')) { if (await copyText(window.location.href)) showToast('已复制页面链接'); return }
    const mdBtn = t.closest<HTMLElement>('[data-doc-copy-md]')
    if (mdBtn) { if (await copyText(`[${mdBtn.dataset.title || docTitle() || document.title}](${window.location.href})`)) showToast('已复制 Markdown 引用'); return }
    const tagBtn = t.closest<HTMLElement>('.vp-doc-tag[data-tag]')
    if (tagBtn) { document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { query: tagBtn.dataset.tag || '' } })); return }
    const lb = getLightbox()
    if (lb?.open) {
      if (t === lb || t.closest('[data-lightbox-close]')) { lb.close(); return }
      if (t.closest('[data-lightbox-prev]')) { lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length; renderLightbox(); return }
      if (t.closest('[data-lightbox-next]')) { lightboxIdx = (lightboxIdx + 1) % lightboxItems.length; renderLightbox(); return }
      if (t.closest('.vp-lightbox-stage img, .vp-lightbox-svg svg')) { lb.querySelector('.vp-lightbox-stage')?.classList.toggle('is-zoomed'); return }
    }
    const img = t.closest<HTMLImageElement>('.vp-doc-content img')
    if (img && !img.closest('a') && (img.naturalWidth >= 48 || img.width >= 48) && lb) {
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('.vp-doc-content img')).filter((i) => i.naturalWidth >= 48 || i.width >= 48)
      lightboxItems = imgs.map((i) => ({ kind: 'img', src: i.currentSrc || i.src, alt: i.alt || '' }))
      lightboxIdx = Math.max(0, imgs.indexOf(img)); renderLightbox(); if (!lb.open) lb.showModal()
    }
  })

  document.addEventListener('keydown', (e) => {
    const lb = getLightbox()
    if (lb?.open) {
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && lightboxItems.length > 1) {
        e.preventDefault()
        lightboxIdx = (lightboxIdx + (e.key === 'ArrowRight' ? 1 : -1) + lightboxItems.length) % lightboxItems.length
        renderLightbox()
      }
      return
    }
    if (e.metaKey || e.ctrlKey || isTypingTarget(e.target) || hasOpenDialog()) return
    if (e.altKey) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); jumpToHeading(e.key === 'ArrowDown' ? 1 : -1) }
      return
    }
    const k = e.key
    if (e.shiftKey && (k === 'J' || k === 'j' || k === 'K' || k === 'k')) { e.preventDefault(); jumpToHeading(k === 'J' || k === 'j' ? 1 : -1); return }
    if ((k === 'b' || k === 'B') && document.querySelector('.vp-doc-title')) { e.preventDefault(); toggleCurrentBookmark() }
    else if (k === 'h' || k === 'H') { e.preventDefault(); document.dispatchEvent(new CustomEvent('vp:cmd-notes')) }
    else if ((k === 'r' || k === 'R') && document.querySelector('.vp-doc-content')) { e.preventDefault(); document.dispatchEvent(new CustomEvent('vp:cmd-tts')) }
    else if (k === '[' || k === ']') {
      const link = document.querySelector<HTMLAnchorElement>(`.article-footer-nav-item.is-${k === '[' ? 'prev' : 'next'}`)
      if (link) { e.preventDefault(); link.click() }
    } else if (k === '/' && !document.getElementById('res-search')) {
      e.preventDefault(); document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { mode: 'search' } }))
    } else if (k === '?') {
      e.preventDefault(); document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { mode: 'shortcuts' } }))
    }
  })
}

onPageLoad()
