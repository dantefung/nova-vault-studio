/**
 * 阅读体验增强：
 *   1. 顶部阅读进度条 + 回到顶部圆形进度按钮（单次 rAF 节流滚动监听）
 *   2. 右侧大纲 ScrollSpy（自动高亮 + 滚入大纲可视区 + 同步移动端当前章节）
 *   3. 代码块一键复制 + 章节锚点复制 + 页面链接 / Markdown 引用复制
 *   4. 标签点击直达 ⌘K 搜索
 *   5. 图片与 Mermaid SVG 灯箱（缩放 / 上下张 / 键盘 ← → Esc）
 *   6. 最近浏览记录（localStorage，供首页「继续阅读」与 ⌘K 空态展示）
 *   7. 键盘阅读快捷键（[ 上一篇 / ] 下一篇 / / 搜索 / ? 快捷键速查）
 *   8. 轻提示 Toast
 *
 * 严格兼容 Astro View Transitions：所有全局事件仅绑定一次，绝不泄漏监听。
 */

const RECENT_DOCS_KEY = 'vp-recent-docs'
const MAX_RECENT_DOCS = 10
const RING_CIRCUMFERENCE = 2 * Math.PI * 16 // r=16 -> ~100.53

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

export interface RecentDocItem {
  t: string
  u: string
  c: string
  ts: number
}

let toastTimer: ReturnType<typeof setTimeout> | undefined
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
    /* fallback below */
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
    if (el) spyTargets.push(el)
    else spyTargets.push(document.createElement('span')) // 占位保持下标一致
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

  if (spyLinks.length && spyTargets.length) {
    let activeIdx = 0
    for (let i = 0; i < spyTargets.length; i++) {
      const target = spyTargets[i]
      if (!target.isConnected) continue
      const top = target.getBoundingClientRect().top
      if (top <= 116) activeIdx = i
      else break
    }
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

  const seg = url.replace(/^\/md\//, '').split('/')[0] || ''
  const category = SECTION_LABELS[seg] ?? seg

  try {
    const raw = localStorage.getItem(RECENT_DOCS_KEY)
    const list: RecentDocItem[] = raw ? JSON.parse(raw) : []
    const filtered = Array.isArray(list) ? list.filter((item) => item && item.u !== url) : []
    filtered.unshift({ t: title, u: url, c: category, ts: Date.now() })
    localStorage.setItem(RECENT_DOCS_KEY, JSON.stringify(filtered.slice(0, MAX_RECENT_DOCS)))
  } catch {
    /* ignore storage quota */
  }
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
  })

  document.addEventListener('vp:toast', (e: any) => {
    if (typeof e.detail === 'string') showToast(e.detail)
  })

  document.addEventListener('vp:lightbox-open', (e: any) => {
    const d = e.detail
    if (d?.svg) openSvgLightbox(d.svg, d.caption || '图表预览')
  })

  document.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    // 1. 回到顶部
    if (target.closest('#vp-back-to-top')) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // 2. 代码一键复制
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

    // 3. 章节锚点复制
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

    // 4. 页面链接复制
    if (target.closest('[data-doc-copy-url]')) {
      if (await copyText(window.location.href)) showToast('已复制页面链接')
      return
    }

    // 5. Markdown 引用复制
    const mdBtn = target.closest<HTMLElement>('[data-doc-copy-md]')
    if (mdBtn) {
      const title = mdBtn.dataset.title || document.querySelector('.vp-doc-title')?.textContent?.trim() || document.title
      const md = `[${title}](${window.location.href})`
      if (await copyText(md)) showToast('已复制 Markdown 引用')
      return
    }

    // 6. 标签直达 ⌘K 搜索
    const tagBtn = target.closest<HTMLElement>('.vp-doc-tag[data-tag]')
    if (tagBtn) {
      const tag = tagBtn.dataset.tag || ''
      document.dispatchEvent(new CustomEvent('vp:palette-open', { detail: { query: tag } }))
      return
    }

    // 7. 灯箱关闭/切换/缩放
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

    // 8. 正文图片打开灯箱（跳过链接内图标和小图）
    const img = target.closest<HTMLImageElement>('.vp-doc-content img')
    if (img && !img.closest('a') && (img.naturalWidth >= 48 || img.width >= 48)) {
      openImageLightbox(img)
    }
  })

  // 全局键盘快捷键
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

    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (isTypingTarget(e.target) || hasOpenDialog()) return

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
      // 资源导航页有专属筛选框 #res-search，让它接管 `/`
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
