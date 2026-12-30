/**
 * 阅读体验增强：
 *   1. 顶部阅读进度条 + 回到顶部圆形进度按钮（单次 rAF 节流滚动监听）
 *   2. 右侧大纲 ScrollSpy（自动高亮 + 滚入大纲可视区 + 同步移动端当前章节）
 *   3. 代码块一键复制 + 代码块自动换行切换 + 章节锚点复制 + 页面/MD 引用复制
 *   4. 本地收藏（localStorage['vp-bookmarks']）
 *   5. 长文阅读进度记忆与续读条（localStorage['vp-read-progress']）
 *   6. 标签直达 ⌘K 搜索 + 随机漫游按钮转发
 *   7. 图片与 Mermaid SVG 灯箱（缩放 / 上下张 / 键盘 ← → Esc）
 *   8. 最近浏览记录（localStorage['vp-recent-docs']）
 *   9. 键盘阅读快捷键（[ 上一篇 / ] 下一篇 / / 搜索 / ? 快捷键速查）
 */

const RECENT_DOCS_KEY = 'vp-recent-docs'
const BOOKMARKS_KEY = 'vp-bookmarks'
const READ_PROGRESS_KEY = 'vp-read-progress'
const MAX_RECENT_DOCS = 10
const MAX_BOOKMARKS = 50
const MAX_PROGRESS = 50
const RING_CIRCUMFERENCE = 2 * Math.PI * 16

const SECTION_LABELS: Record<string, string> = {
  guide: '指南',
  wiki: '知识库',
  columns: '专栏',
  books: '书籍',
  business: '商业',
  tutorial: '教程',
  agi: 'AGI',
  slides: '幻灯片',
  sitelog: '站点日志',
  blog: '博客',
  resources: '资源',
}

export interface DocRecord {
  t: string
  u: string
  c: string
  ts: number
}

interface ProgressRecord {
  pct: number
  y: number
  ts: number
  completed?: boolean
}

let toastTimer: ReturnType<typeof setTimeout> | undefined
let resumeTimer: ReturnType<typeof setTimeout> | undefined
let progressSaveTimer: ReturnType<typeof setTimeout> | undefined
let rafPending = false
let spyLinks: HTMLAnchorElement[] = []
let spyTargets: HTMLElement[] = []

let lightboxItems: { kind: 'img' | 'svg'; src?: string; svg?: string; alt: string }[] = []
let lightboxIdx = 0

export function showToast(message: string) {
  const el = document.getElementById('vp-toast')
  if (!el || !message) return
  el.textContent = message
  el.classList.add('is-visible')
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    el.classList.remove('is-visible')
  }, 2200)
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fallback */
  }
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

function isTypingTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el) return false
  const tag = (el.tagName || '').toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable
}

function hasOpenDialog(): boolean {
  return !!document.querySelector('dialog[open]')
}

function sectionOf(url: string): string {
  const seg = url.replace(/^\/md\//, '').split('/')[0] || ''
  return SECTION_LABELS[seg] ?? seg
}

/* ── 本地收藏 ─────────────────────────────────────────────── */

function readBookmarks(): DocRecord[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

function saveBookmarks(list: DocRecord[]) {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list.slice(0, MAX_BOOKMARKS)))
  } catch {}
}

function syncBookmarkButtons() {
  const curUrl = window.location.pathname
  const saved = readBookmarks().some((item) => item.u === curUrl)
  document.querySelectorAll<HTMLButtonElement>('[data-doc-bookmark]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(saved))
    btn.classList.toggle('is-bookmarked', saved)
    btn.textContent = saved ? '已收藏 ★' : '收藏'
    btn.title = saved ? '点击取消收藏' : '收藏到本地书架'
  })
}

function toggleCurrentBookmark() {
  const titleEl = document.querySelector<HTMLElement>('.vp-doc-title')
  const url = window.location.pathname
  if (!titleEl || !url.startsWith('/md/')) {
    showToast('仅文档页支持收藏')
    return
  }
  const title = titleEl.textContent?.trim() || document.title
  const list = readBookmarks()
  const idx = list.findIndex((item) => item.u === url)
  if (idx >= 0) {
    list.splice(idx, 1)
    saveBookmarks(list)
    showToast('已取消收藏')
  } else {
    list.unshift({ t: title, u: url, c: sectionOf(url), ts: Date.now() })
    saveBookmarks(list)
    showToast('已加入本地收藏')
  }
  syncBookmarkButtons()
  document.dispatchEvent(new CustomEvent('vp:bookmarks-change'))
}

/* ── 阅读进度记忆与续读条 ─────────────────────────────────── */

function readProgressMap(): Record<string, ProgressRecord> {
  try {
    const raw = localStorage.getItem(READ_PROGRESS_KEY)
    const obj = raw ? JSON.parse(raw) : {}
    return obj && typeof obj === 'object' ? obj : {}
  } catch {
    return {}
  }
}

function syncFinishedBadges(completedNow = false) {
  const url = window.location.pathname
  const saved = readProgressMap()[url]
  const done = completedNow || !!saved?.completed || (saved?.pct ?? 0) >= 94
  document.querySelectorAll<HTMLElement>('[data-doc-finished-badge]').forEach((el) => {
    el.textContent = done ? '✓ 已读完' : '阅读完成'
    el.classList.toggle('is-finished', done)
  })
}

function scheduleSaveProgress(pct: number) {
  if (!document.querySelector('.vp-doc-title')) return
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  if (scrollable < window.innerHeight * 1.2 && pct < 94) return // 仅长文或已读完记录
  if (progressSaveTimer) clearTimeout(progressSaveTimer)
  progressSaveTimer = setTimeout(() => {
    const url = window.location.pathname
    if (!url.startsWith('/md/')) return
    const map = readProgressMap()
    const prev = map[url]
    const completed = pct >= 94 || !!prev?.completed
    map[url] = { pct: Math.round(pct), y: Math.round(window.scrollY), ts: Date.now(), completed }
    if (completed) syncFinishedBadges(true)
    const entries = Object.entries(map)
      .sort((a, b) => (b[1]?.ts || 0) - (a[1]?.ts || 0))
      .slice(0, MAX_PROGRESS)
    try {
      localStorage.setItem(READ_PROGRESS_KEY, JSON.stringify(Object.fromEntries(entries)))
    } catch {}
  }, 500)
}

function updateSpotlightByViewport() {
  if (document.documentElement.dataset.focusPara !== 'true') {
    document.querySelectorAll('.vp-doc-content > .is-spotlight-active').forEach((el) => {
      el.classList.remove('is-spotlight-active')
    })
    return
  }
  const content = document.querySelector<HTMLElement>('.vp-doc-content')
  if (!content) return
  const children = Array.from(content.children) as HTMLElement[]
  if (!children.length) return

  const anchorY = window.innerHeight * 0.42
  let best: HTMLElement | null = null
  let bestDist = Infinity
  for (const el of children) {
    const r = el.getBoundingClientRect()
    if (r.height === 0) continue
    if (r.top <= anchorY && r.bottom >= anchorY) {
      best = el
      break
    }
    const dist = Math.abs(r.top + r.height / 2 - anchorY)
    if (dist < bestDist) {
      bestDist = dist
      best = el
    }
  }
  if (!best) return
  children.forEach((el) => el.classList.toggle('is-spotlight-active', el === best))
}

function jumpToHeading(dir: 1 | -1) {
  const headings = Array.from(document.querySelectorAll<HTMLElement>('.vp-doc-content h2, .vp-doc-content h3'))
  if (!headings.length) return
  const curY = window.scrollY
  const threshold = 92
  let target: HTMLElement | undefined

  if (dir === 1) {
    target = headings.find((h) => h.getBoundingClientRect().top > threshold + 16)
  } else {
    for (let i = headings.length - 1; i >= 0; i--) {
      if (headings[i].getBoundingClientRect().top < threshold - 24) {
        target = headings[i]
        break
      }
    }
  }
  if (!target && dir === -1 && curY > 200) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  if (!target) return
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  target.classList.remove('is-heading-flash')
  void target.offsetWidth
  target.classList.add('is-heading-flash')
  setTimeout(() => target?.classList.remove('is-heading-flash'), 1200)
  if (document.documentElement.dataset.focusPara === 'true') {
    const content = document.querySelector<HTMLElement>('.vp-doc-content')
    if (content) {
      Array.from(content.children).forEach((el) => el.classList.toggle('is-spotlight-active', el === target))
    }
  }
}

function hideResumeBar() {
  const bar = document.getElementById('vp-resume-bar')
  if (bar) bar.hidden = true
  if (resumeTimer) clearTimeout(resumeTimer)
}

function maybeShowResumeBar() {
  hideResumeBar()
  if (!document.querySelector('.vp-doc-title')) return
  if (window.scrollY > 100) return
  const url = window.location.pathname
  const saved = readProgressMap()[url]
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

/* ── 进度条 + 回到顶部 + ScrollSpy ────────────────────────── */

function refreshSpyTargets() {
  spyLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.vp-outline-item a'))
  spyTargets = []
  spyLinks.forEach((a) => {
    const raw = (a.getAttribute('href') || '').slice(1)
    let id = raw
    try {
      id = decodeURIComponent(raw)
    } catch {
      /* keep raw */
    }
    const el = id ? document.getElementById(id) : null
    spyTargets.push(el || document.createElement('span'))
  })
}

function paintScrollUI() {
  rafPending = false
  const doc = document.documentElement
  const scrollable = doc.scrollHeight - window.innerHeight
  const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0

  const fill = document.getElementById('vp-progress-fill')
  if (fill) fill.style.width = `${pct.toFixed(2)}%`

  const btt = document.getElementById('vp-back-to-top')
  if (btt) {
    btt.classList.toggle('is-visible', window.scrollY > 360)
    const ring = btt.querySelector<SVGCircleElement>('.vp-btt-ring-fill')
    if (ring) {
      ring.style.strokeDasharray = `${RING_CIRCUMFERENCE}`
      ring.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - pct / 100)}`
    }
  }

  const outlineProgress = document.getElementById('vp-outline-progress')
  if (outlineProgress) {
    const outlineEl = outlineProgress.closest<HTMLElement>('.vp-outline')
    const minutes = Number(outlineEl?.dataset.readingMinutes || 0)
    if (pct >= 98) {
      outlineProgress.textContent = '已读完 ✓'
    } else if (pct >= 2) {
      outlineProgress.textContent =
        minutes >= 3
          ? `${Math.round(pct)}% · 余 ${Math.max(1, Math.round(minutes * (1 - pct / 100)))}m`
          : `${Math.round(pct)}%`
    } else {
      outlineProgress.textContent = minutes >= 2 ? `约 ${minutes} 分钟` : ''
    }
  }

  const mobilePct = document.getElementById('vp-mobile-outline-pct')
  if (mobilePct) {
    mobilePct.textContent = pct >= 1 ? `${Math.round(pct)}%` : ''
  }

  const zenPct = document.getElementById('vp-zen-progress')
  if (zenPct) {
    zenPct.textContent = pct >= 99 ? '已读完' : `${Math.round(pct)}%`
  }

  const zenChapter = document.getElementById('vp-zen-chapter')
  if (zenChapter && !spyLinks.length) {
    const docTitle = document.querySelector<HTMLElement>('.vp-doc-title')?.textContent?.trim()
    if (docTitle) zenChapter.textContent = docTitle
  }

  if (window.scrollY > 180) {
    hideResumeBar()
  }
  if (window.scrollY > 80 || pct >= 94) {
    scheduleSaveProgress(pct)
  }
  if (pct >= 94) syncFinishedBadges(true)
  if (document.documentElement.dataset.focusPara === 'true') {
    updateSpotlightByViewport()
  }

  if (spyLinks.length && spyTargets.length) {
    let activeIdx = 0
    for (let i = 0; i < spyTargets.length; i++) {
      const target = spyTargets[i]
      if (!target.isConnected) continue
      const top = target.getBoundingClientRect().top
      if (top <= 116) activeIdx = i
      else break
    }
    const mobileLinks = document.querySelectorAll<HTMLAnchorElement>('#vp-mobile-outline-panel a')
    mobileLinks.forEach((a, i) => a.classList.toggle('is-active', i === activeIdx))
    spyLinks.forEach((a, i) => {
      const on = i === activeIdx
      if (a.classList.contains('is-active') === on) return
      a.classList.toggle('is-active', on)
      if (on) {
        const outline = a.closest<HTMLElement>('.vp-outline')
        if (outline) {
          const ar = a.getBoundingClientRect()
          const or = outline.getBoundingClientRect()
          if (ar.top < or.top + 36 || ar.bottom > or.bottom - 36) {
            outline.scrollTop += ar.top - or.top - or.height / 2
          }
        }
        const mobileLabel = document.getElementById('vp-mobile-outline-current')
        if (mobileLabel) mobileLabel.textContent = a.textContent?.trim() || '本页大纲'
        if (zenChapter) {
          const docTitle = document.querySelector<HTMLElement>('.vp-doc-title')?.textContent?.trim()
          zenChapter.textContent =
            window.scrollY < 160 && docTitle ? docTitle : a.textContent?.trim() || docTitle || '目录'
        }
      }
    })
  }
}

function scheduleScrollUI() {
  if (rafPending) return
  rafPending = true
  requestAnimationFrame(paintScrollUI)
}

/* ── 最近浏览记录 ─────────────────────────────────────────── */

function recordRecentDoc() {
  const titleEl = document.querySelector<HTMLElement>('.vp-doc-title')
  if (!titleEl) return
  const title = titleEl.textContent?.trim()
  const url = window.location.pathname
  if (!title || !url.startsWith('/md/')) return

  try {
    const raw = localStorage.getItem(RECENT_DOCS_KEY)
    const list: DocRecord[] = raw ? JSON.parse(raw) : []
    const filtered = Array.isArray(list) ? list.filter((item) => item && item.u !== url) : []
    filtered.unshift({ t: title, u: url, c: sectionOf(url), ts: Date.now() })
    localStorage.setItem(RECENT_DOCS_KEY, JSON.stringify(filtered.slice(0, MAX_RECENT_DOCS)))
  } catch {}
}

/* ── 灯箱 ─────────────────────────────────────────────────── */

function getLightbox(): HTMLDialogElement | null {
  return document.getElementById('vp-lightbox') as HTMLDialogElement | null
}

function renderLightbox() {
  const dialog = getLightbox()
  if (!dialog || !lightboxItems.length) return
  const item = lightboxItems[lightboxIdx]
  const stage = dialog.querySelector<HTMLElement>('.vp-lightbox-stage')
  const caption = dialog.querySelector<HTMLElement>('.vp-lightbox-caption')
  const counter = dialog.querySelector<HTMLElement>('.vp-lightbox-counter')
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]')
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]')
  if (!stage) return

  stage.classList.remove('is-zoomed')
  stage.textContent = ''

  if (item.kind === 'img' && item.src) {
    const img = document.createElement('img')
    img.src = item.src
    img.alt = item.alt
    stage.appendChild(img)
  } else if (item.kind === 'svg' && item.svg) {
    const holder = document.createElement('div')
    holder.className = 'vp-lightbox-svg'
    holder.innerHTML = item.svg
    stage.appendChild(holder)
  }

  if (caption) caption.textContent = item.alt || ''
  if (counter) counter.textContent = lightboxItems.length > 1 ? `${lightboxIdx + 1} / ${lightboxItems.length}` : ''
  const multi = lightboxItems.length > 1
  if (prevBtn) prevBtn.hidden = !multi
  if (nextBtn) nextBtn.hidden = !multi
}

function openImageLightbox(clickedImg: HTMLImageElement) {
  const dialog = getLightbox()
  if (!dialog) return

  const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('.vp-doc-content img')).filter(
    (img) => img.naturalWidth >= 48 || img.width >= 48
  )
  lightboxItems = imgs.map((img) => ({
    kind: 'img',
    src: img.currentSrc || img.src,
    alt: img.alt || '',
  }))
  const idx = imgs.indexOf(clickedImg)
  lightboxIdx = idx >= 0 ? idx : 0
  renderLightbox()
  if (!dialog.open) dialog.showModal()
}

function openSvgLightbox(svgHtml: string, caption: string) {
  const dialog = getLightbox()
  if (!dialog) return
  lightboxItems = [{ kind: 'svg', svg: svgHtml, alt: caption }]
  lightboxIdx = 0
  renderLightbox()
  if (!dialog.open) dialog.showModal()
}

/* ── 初始化与全局事件委托 ─────────────────────────────────── */

function onPageLoad() {
  refreshSpyTargets()
  paintScrollUI()
  recordRecentDoc()
  syncBookmarkButtons()
  syncFinishedBadges(false)
  updateSpotlightByViewport()
  maybeShowResumeBar()
}

const w = window as any
if (!w.__vpReadingBound) {
  w.__vpReadingBound = true

  window.addEventListener('scroll', scheduleScrollUI, { passive: true })
  window.addEventListener('resize', scheduleScrollUI, { passive: true })
  document.addEventListener('astro:page-load', onPageLoad)
  document.addEventListener('astro:before-swap', () => {
    const lb = getLightbox()
    if (lb?.open) lb.close()
    hideResumeBar()
    if (progressSaveTimer) clearTimeout(progressSaveTimer)
  })

  document.addEventListener('vp:toast', (e: any) => {
    if (typeof e.detail === 'string') showToast(e.detail)
  })

  document.addEventListener('vp:cmd-bookmark', toggleCurrentBookmark)
  document.addEventListener('vp:focus-para-change', () => updateSpotlightByViewport())

  document.addEventListener(
    'pointerover',
    (e) => {
      if (document.documentElement.dataset.focusPara !== 'true') return
      const block = (e.target as Element | null)?.closest<HTMLElement>('.vp-doc-content > *')
      if (!block) return
      const content = block.parentElement
      if (!content) return
      Array.from(content.children).forEach((el) => {
        el.classList.toggle('is-spotlight-active', el === block)
      })
    },
    { passive: true }
  )

  document.addEventListener('vp:lightbox-open', (e: any) => {
    const d = e.detail
    if (d?.svg) openSvgLightbox(d.svg, d.caption || '图表预览')
  })

  document.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    // 1. 回到顶部
    if (target.closest('#vp-back-to-top') || target.closest('[data-scroll-top]')) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // 2. 续读条
    const resumeJump = target.closest<HTMLButtonElement>('[data-resume-jump]')
    if (resumeJump) {
      const y = Number(resumeJump.dataset.resumeY || 0)
      hideResumeBar()
      if (y > 0) window.scrollTo({ top: y, behavior: 'smooth' })
      return
    }
    if (target.closest('[data-resume-close]')) {
      hideResumeBar()
      return
    }

    // 3. 本地收藏
    if (target.closest('[data-doc-bookmark]')) {
      toggleCurrentBookmark()
      return
    }

    // 4. 随机漫游
    if (target.closest('[data-random-doc]')) {
      e.preventDefault()
      document.dispatchEvent(new CustomEvent('vp:cmd-random'))
      return
    }

    // 5. 代码块自动换行
    const wrapBtn = target.closest<HTMLButtonElement>('.vp-code-wrap-btn')
    if (wrapBtn) {
      const block = wrapBtn.closest('.vp-code-block')
      if (block) {
        const wrapped = block.classList.toggle('is-wrapped')
        wrapBtn.setAttribute('aria-pressed', String(wrapped))
        wrapBtn.textContent = wrapped ? '不换行' : '换行'
      }
      return
    }

    // 5.5 长代码块展开 / 收起
    const expandBtn = target.closest<HTMLButtonElement>('.vp-code-expand-btn')
    if (expandBtn) {
      const block = expandBtn.closest('.vp-code-block')
      if (block) {
        const collapsed = block.classList.toggle('is-collapsed')
        const lines = expandBtn.dataset.lines || ''
        expandBtn.setAttribute('aria-expanded', String(!collapsed))
        expandBtn.textContent = collapsed ? `展开全部 ${lines} 行 ▾` : '收起代码 ▴'
      }
      return
    }

    // 6. 代码一键复制
    const copyBtn = target.closest<HTMLButtonElement>('.vp-code-copy')
    if (copyBtn) {
      const block = copyBtn.closest('.vp-code-block')
      const codeEl = block?.querySelector('pre code')
      const text = codeEl?.textContent ?? ''
      if (await copyText(text)) {
        copyBtn.textContent = '已复制'
        copyBtn.classList.add('is-copied')
        showToast('代码已复制')
        setTimeout(() => {
          copyBtn.textContent = '复制'
          copyBtn.classList.remove('is-copied')
        }, 1800)
      } else {
        showToast('复制失败，请手动选择')
      }
      return
    }

    // 7. 章节锚点复制
    const anchor = target.closest<HTMLAnchorElement>('.vp-heading-anchor')
    if (anchor) {
      e.preventDefault()
      const href = anchor.getAttribute('href') || ''
      const fullUrl = `${window.location.origin}${window.location.pathname}${href}`
      history.replaceState(null, '', href)
      const heading = anchor.closest('h2, h3, h4')
      heading?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      if (await copyText(fullUrl)) showToast('已复制章节链接')
      return
    }

    // 8. 页面链接复制
    if (target.closest('[data-doc-copy-url]')) {
      if (await copyText(window.location.href)) showToast('已复制页面链接')
      return
    }

    // 9. Markdown 引用复制
    const mdBtn = target.closest<HTMLElement>('[data-doc-copy-md]')
    if (mdBtn) {
      const title =
        mdBtn.dataset.title || document.querySelector('.vp-doc-title')?.textContent?.trim() || document.title
      const md = `[${title}](${window.location.href})`
      if (await copyText(md)) showToast('已复制 Markdown 引用')
      return
    }

    // 10. 标签直达 ⌘K 搜索
    const tagBtn = target.closest<HTMLElement>('.vp-doc-tag[data-tag]')
    if (tagBtn) {
      const tag = tagBtn.dataset.tag || ''
      document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { query: tag } }))
      return
    }

    // 11. 灯箱
    const lb = getLightbox()
    if (lb?.open) {
      if (target === lb || target.closest('[data-lightbox-close]')) {
        lb.close()
        return
      }
      if (target.closest('[data-lightbox-prev]')) {
        lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length
        renderLightbox()
        return
      }
      if (target.closest('[data-lightbox-next]')) {
        lightboxIdx = (lightboxIdx + 1) % lightboxItems.length
        renderLightbox()
        return
      }
      if (target.closest('.vp-lightbox-stage img, .vp-lightbox-svg svg')) {
        lb.querySelector('.vp-lightbox-stage')?.classList.toggle('is-zoomed')
        return
      }
    }

    // 12. 正文图片打开灯箱
    const img = target.closest<HTMLImageElement>('.vp-doc-content img')
    if (img && !img.closest('a') && (img.naturalWidth >= 48 || img.width >= 48)) {
      openImageLightbox(img)
    }
  })

  document.addEventListener('keydown', (e) => {
    const lb = getLightbox()
    if (lb?.open) {
      if (e.key === 'ArrowLeft' && lightboxItems.length > 1) {
        e.preventDefault()
        lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length
        renderLightbox()
      } else if (e.key === 'ArrowRight' && lightboxItems.length > 1) {
        e.preventDefault()
        lightboxIdx = (lightboxIdx + 1) % lightboxItems.length
        renderLightbox()
      }
      return
    }

    if (e.metaKey || e.ctrlKey) return
    if (isTypingTarget(e.target) || hasOpenDialog()) return

    if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault()
      jumpToHeading(1)
      return
    }
    if (e.altKey && e.key === 'ArrowUp') {
      e.preventDefault()
      jumpToHeading(-1)
      return
    }
    if (e.altKey) return

    if (e.shiftKey && (e.key === 'J' || e.key === 'j')) {
      e.preventDefault()
      jumpToHeading(1)
      return
    }
    if (e.shiftKey && (e.key === 'K' || e.key === 'k')) {
      e.preventDefault()
      jumpToHeading(-1)
      return
    }

    if (e.key === 'b' || e.key === 'B') {
      if (document.querySelector('.vp-doc-title')) {
        e.preventDefault()
        toggleCurrentBookmark()
      }
      return
    }
    if (e.key === 'h' || e.key === 'H') {
      e.preventDefault()
      document.dispatchEvent(new CustomEvent('vp:cmd-notes'))
      return
    }
    if (e.key === 'r' || e.key === 'R') {
      if (document.querySelector('.vp-doc-content')) {
        e.preventDefault()
        document.dispatchEvent(new CustomEvent('vp:cmd-tts'))
      }
      return
    }

    if (e.key === '[') {
      const prev = document.querySelector<HTMLAnchorElement>('.article-footer-nav-item.is-prev')
      if (prev) {
        e.preventDefault()
        prev.click()
      }
    } else if (e.key === ']') {
      const next = document.querySelector<HTMLAnchorElement>('.article-footer-nav-item.is-next')
      if (next) {
        e.preventDefault()
        next.click()
      }
    } else if (e.key === '/') {
      if (document.getElementById('res-search')) return
      e.preventDefault()
      document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { mode: 'search' } }))
    } else if (e.key === '?') {
      e.preventDefault()
      document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { mode: 'shortcuts' } }))
    }
  })
}

onPageLoad()
