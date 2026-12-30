/**
 * 沉浸阅读工作室 HUD 控制器
 *
 * 1. Auto-hide / wake #vp-zen-hud（进入沉浸、鼠标移近顶缘 88px、上滑、轻点、目录打开、缓滚进行中唤醒；2600ms 静默隐去）
 * 2. 懒渲染章节目录浮层 #vp-zen-toc-popover（从正文 h2/h3 构建，平滑跳转与当前章节高亮）
 * 3. rAF 分数累积自动缓滚（慢 18 / 中 32 / 快 52 px/s，持久化速度，滚轮/触摸/按键/触底/切页/退出自动暂停）
 * 4. 原生浏览器全屏切换（退出沉浸模式时自动退出全屏）
 */

const SPEED_KEY = 'vp-autoscroll-speed'
const SPEEDS = [
  { label: '慢', px: 18 },
  { label: '中', px: 32 },
  { label: '快', px: 52 },
] as const

const HUD_IDLE_MS = 2600
const WAKE_TOP_PX = 88
const WAKE_SCROLL_UP_PX = 16

let hideTimer: ReturnType<typeof setTimeout> | undefined
let lastScrollY = 0
let scrollRaf = 0
let scrollLastTs = 0
let scrollAccum = 0
let isAutoScrolling = false
let speedIdx = readSpeedIdx()

function readSpeedIdx(): number {
  try {
    const raw = localStorage.getItem(SPEED_KEY)
    if (raw === null) return 1
    const v = Number(raw)
    if (Number.isInteger(v) && v >= 0 && v < SPEEDS.length) return v
  } catch {}
  return 1
}

function saveSpeedIdx(idx: number) {
  try {
    localStorage.setItem(SPEED_KEY, String(idx))
  } catch {}
}

function emitToast(msg: string) {
  document.dispatchEvent(new CustomEvent('vp:toast', { detail: msg }))
}

function getHud(): HTMLElement | null {
  return document.getElementById('vp-zen-hud')
}

function getTocPopover(): HTMLElement | null {
  return document.getElementById('vp-zen-toc-popover')
}

function getTocBtn(): HTMLButtonElement | null {
  return document.getElementById('vp-zen-toc-btn') as HTMLButtonElement | null
}

function isZen(): boolean {
  return document.documentElement.dataset.zen === 'true'
}

function isTocOpen(): boolean {
  const pop = getTocPopover()
  return !!pop && !pop.hidden
}

function clearHideTimer() {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = undefined
  }
}

function scheduleHudSleep() {
  clearHideTimer()
  if (!isZen() || isTocOpen() || isAutoScrolling) return
  hideTimer = setTimeout(() => {
    const hud = getHud()
    if (!hud || isTocOpen() || isAutoScrolling) return
    if (hud.matches(':hover') || hud.contains(document.activeElement)) {
      scheduleHudSleep()
      return
    }
    hud.classList.remove('is-awake')
  }, HUD_IDLE_MS)
}

function wakeHud(keepOpen = false) {
  const hud = getHud()
  if (!hud || !isZen()) return
  hud.classList.add('is-awake')
  if (keepOpen) clearHideTimer()
  else scheduleHudSleep()
}

/* ── 章节目录浮层 ────────────────────────────────────────── */

function closeTocPopover() {
  const pop = getTocPopover()
  const btn = getTocBtn()
  if (pop) pop.hidden = true
  if (btn) btn.setAttribute('aria-expanded', 'false')
  scheduleHudSleep()
}

function populateTocPopover() {
  const pop = getTocPopover()
  if (!pop) return
  const headings = Array.from(
    document.querySelectorAll<HTMLElement>('.vp-doc-content h2, .vp-doc-content h3')
  ).filter((h) => h.textContent?.trim())

  if (!headings.length) {
    pop.innerHTML = '<p class="vp-zen-toc-empty">本页暂无子章节目录</p>'
    return
  }

  let activeIdx = 0
  for (let i = 0; i < headings.length; i++) {
    if (headings[i].getBoundingClientRect().top <= 128) activeIdx = i
    else break
  }

  const head = `<div class="vp-zen-toc-head"><span>章节跳转</span><span>${headings.length} 节</span></div>`
  const items = headings
    .map((h, i) => {
      const depth = h.tagName.toLowerCase() === 'h3' ? 3 : 2
      if (!h.id) h.id = `zen-sec-${i}`
      const text = (h.textContent || '').replace(/#\s*$/, '').trim()
      return `<li class="vp-zen-toc-item is-depth-${depth}">
        <button type="button" class="vp-zen-toc-link${i === activeIdx ? ' is-active' : ''}" data-zen-jump-id="${h.id}">
          ${escapeHtml(text)}
        </button>
      </li>`
    })
    .join('')
  pop.innerHTML = `${head}<ul class="vp-zen-toc-list">${items}</ul>`
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => {
    switch (c) {
      case '&': return '&amp;'
      case '<': return '&lt;'
      case '>': return '&gt;'
      case '"': return '&quot;'
      default: return '&#39;'
    }
  })
}

function toggleTocPopover() {
  const pop = getTocPopover()
  const btn = getTocBtn()
  if (!pop || !btn) return
  const nextOpen = pop.hidden
  if (nextOpen) {
    populateTocPopover()
    pop.hidden = false
    btn.setAttribute('aria-expanded', 'true')
    wakeHud(true)
    const active = pop.querySelector<HTMLElement>('.vp-zen-toc-link.is-active')
    active?.scrollIntoView({ block: 'nearest' })
  } else {
    closeTocPopover()
  }
}

/* ── rAF 自动缓滚 ────────────────────────────────────────── */

function syncAutoScrollUI() {
  document.querySelectorAll<HTMLElement>('[data-autoscroll-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isAutoScrolling))
    btn.classList.toggle('is-active', isAutoScrolling)
  })
  const speedBtn = document.getElementById('vp-zen-scroll-speed')
  if (speedBtn) {
    speedBtn.hidden = !isAutoScrolling
    speedBtn.textContent = SPEEDS[speedIdx].label
    speedBtn.title = `当前缓滚速度：${SPEEDS[speedIdx].label}（点击切换）`
  }
}

function stopAutoScroll(notify = false) {
  if (!isAutoScrolling && !scrollRaf) return
  isAutoScrolling = false
  if (scrollRaf) {
    cancelAnimationFrame(scrollRaf)
    scrollRaf = 0
  }
  scrollAccum = 0
  scrollLastTs = 0
  syncAutoScrollUI()
  scheduleHudSleep()
  if (notify) emitToast('已暂停自动缓滚')
}

function stepAutoScroll(ts: number) {
  if (!isAutoScrolling) return
  if (!scrollLastTs) scrollLastTs = ts
  const dt = Math.min(80, Math.max(0, ts - scrollLastTs))
  scrollLastTs = ts

  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  if (window.scrollY >= maxY - 2) {
    stopAutoScroll(false)
    emitToast('已滚动至文末')
    return
  }

  scrollAccum += (SPEEDS[speedIdx].px * dt) / 1000
  if (scrollAccum >= 1) {
    const whole = Math.floor(scrollAccum)
    scrollAccum -= whole
    window.scrollBy(0, whole)
    lastScrollY = window.scrollY
  }
  scrollRaf = requestAnimationFrame(stepAutoScroll)
}

function startAutoScroll() {
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  if (maxY < 20) {
    emitToast('当前页面较短，无需缓滚')
    return
  }
  isAutoScrolling = true
  scrollAccum = 0
  scrollLastTs = 0
  lastScrollY = window.scrollY
  syncAutoScrollUI()
  if (isZen()) wakeHud(true)
  emitToast(`已开启自动缓滚 · ${SPEEDS[speedIdx].label}速（轻触屏幕或滚轮暂停）`)
  scrollRaf = requestAnimationFrame(stepAutoScroll)
}

function toggleAutoScroll() {
  if (isAutoScrolling) stopAutoScroll(true)
  else startAutoScroll()
}

function cycleSpeed() {
  speedIdx = (speedIdx + 1) % SPEEDS.length
  saveSpeedIdx(speedIdx)
  syncAutoScrollUI()
  emitToast(`缓滚速度：${SPEEDS[speedIdx].label}`)
}

/* ── 原生全屏切换 ────────────────────────────────────────── */

function syncFullscreenUI() {
  const on = !!document.fullscreenElement
  document.querySelectorAll<HTMLElement>('[data-zen-fullscreen]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(on))
    btn.classList.toggle('is-active', on)
    btn.textContent = on ? '退出全屏' : '全屏'
  })
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    } else if (document.documentElement.requestFullscreen) {
      await document.documentElement.requestFullscreen()
    }
  } catch {
    emitToast('当前环境不支持全屏切换')
  }
}

/* ── 初始化与事件绑定 ────────────────────────────────────── */

function syncInitialChapter() {
  const zenChapter = document.getElementById('vp-zen-chapter')
  if (!zenChapter) return
  const docTitle = document.querySelector<HTMLElement>('.vp-doc-title')?.textContent?.trim()
  if (docTitle) zenChapter.textContent = docTitle
}

function onPageLoad() {
  lastScrollY = window.scrollY
  closeTocPopover()
  syncInitialChapter()
  syncAutoScrollUI()
  syncFullscreenUI()
  if (isZen()) wakeHud(false)
}

const w = window as any
if (!w.__vpImmersiveBound) {
  w.__vpImmersiveBound = true

  document.addEventListener('vp:zen-change', (e: any) => {
    const on = !!e.detail
    if (on) {
      syncInitialChapter()
      wakeHud(false)
    } else {
      clearHideTimer()
      closeTocPopover()
      getHud()?.classList.remove('is-awake')
      stopAutoScroll(false)
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {})
      }
    }
  })

  document.addEventListener('vp:cmd-autoscroll', () => {
    toggleAutoScroll()
  })

  document.addEventListener(
    'mousemove',
    (e) => {
      if (!isZen()) return
      if (e.clientY <= WAKE_TOP_PX) wakeHud(false)
    },
    { passive: true }
  )

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY
      const delta = y - lastScrollY
      lastScrollY = y
      if (isZen() && delta < -WAKE_SCROLL_UP_PX) {
        wakeHud(false)
      }
    },
    { passive: true }
  )

  window.addEventListener(
    'wheel',
    () => {
      if (isAutoScrolling) stopAutoScroll(true)
    },
    { passive: true }
  )

  window.addEventListener(
    'touchmove',
    () => {
      if (isAutoScrolling) stopAutoScroll(true)
    },
    { passive: true }
  )

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    if (target.closest('#vp-zen-toc-btn')) {
      e.preventDefault()
      toggleTocPopover()
      return
    }

    const jumpBtn = target.closest<HTMLButtonElement>('[data-zen-jump-id]')
    if (jumpBtn) {
      const id = jumpBtn.dataset.zenJumpId || ''
      const heading = id ? document.getElementById(id) : null
      closeTocPopover()
      if (heading) {
        heading.scrollIntoView({ behavior: 'smooth', block: 'start' })
        heading.classList.remove('is-heading-flash')
        void heading.offsetWidth
        heading.classList.add('is-heading-flash')
        setTimeout(() => heading.classList.remove('is-heading-flash'), 1200)
      }
      return
    }

    if (target.closest('[data-autoscroll-toggle]')) {
      e.preventDefault()
      toggleAutoScroll()
      return
    }

    if (target.closest('#vp-zen-scroll-speed')) {
      e.preventDefault()
      cycleSpeed()
      return
    }

    if (target.closest('[data-zen-fullscreen]')) {
      e.preventDefault()
      void toggleFullscreen()
      return
    }

    // 点击浮层外部关闭章节目录
    const pop = getTocPopover()
    if (pop && !pop.hidden && !pop.contains(target) && !target.closest('#vp-zen-toc-btn')) {
      closeTocPopover()
    } else if (isZen() && !target.closest('#vp-zen-hud')) {
      wakeHud(false)
    }
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isTocOpen()) {
      e.preventDefault()
      closeTocPopover()
      return
    }
    if (isAutoScrolling) {
      const t = e.target as HTMLElement | null
      const tag = (t?.tagName || '').toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || t?.isContentEditable) return
      const navKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End']
      if (navKeys.includes(e.key)) {
        stopAutoScroll(true)
      }
    }
  })

  document.addEventListener('fullscreenchange', syncFullscreenUI)

  document.addEventListener('astro:before-swap', () => {
    stopAutoScroll(false)
    closeTocPopover()
    clearHideTimer()
  })

  document.addEventListener('astro:page-load', onPageLoad)
}

onPageLoad()
