/**
 * 沉浸阅读工作室 HUD 控制器（按需懒加载 + 共享 parseSpeedIdx 回归守卫）
 */
import { IMMERSIVE_SPEEDS, parseSpeedIdx } from '../lib/immersive-core.ts'
import { emitToast, escapeHtml, isTypingTarget } from './dom.ts'

const SPEED_KEY = 'vp-autoscroll-speed'
const HUD_IDLE_MS = 2600
const WAKE_TOP_PX = 88
const WAKE_SCROLL_UP_PX = 16

let hideTimer: ReturnType<typeof setTimeout> | undefined
let lastScrollY = 0
let scrollRaf = 0
let scrollLastTs = 0
let scrollAccum = 0
let isAutoScrolling = false
let speedIdx = (() => {
  try { return parseSpeedIdx(localStorage.getItem(SPEED_KEY)) } catch { return 1 }
})()

const getHud = () => document.getElementById('vp-zen-hud')
const getTocPopover = () => document.getElementById('vp-zen-toc-popover')
const getTocBtn = () => document.getElementById('vp-zen-toc-btn') as HTMLButtonElement | null
const isZen = () => document.documentElement.dataset.zen === 'true'
const isTocOpen = () => { const p = getTocPopover(); return !!p && !p.hidden }

function clearHideTimer() {
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = undefined }
}

function scheduleHudSleep() {
  clearHideTimer()
  if (!isZen() || isTocOpen() || isAutoScrolling) return
  hideTimer = setTimeout(() => {
    const hud = getHud()
    if (!hud || isTocOpen() || isAutoScrolling) return
    if (hud.matches(':hover') || hud.contains(document.activeElement)) { scheduleHudSleep(); return }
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

function closeTocPopover() {
  getTocPopover()?.setAttribute('hidden', '')
  getTocBtn()?.setAttribute('aria-expanded', 'false')
  scheduleHudSleep()
}

function populateTocPopover() {
  const pop = getTocPopover()
  if (!pop) return
  const headings = Array.from(document.querySelectorAll<HTMLElement>('.vp-doc-content h2, .vp-doc-content h3')).filter((h) => h.textContent?.trim())
  if (!headings.length) { pop.innerHTML = '<p class="vp-zen-toc-empty">本页暂无子章节目录</p>'; return }
  let activeIdx = 0
  for (let i = 0; i < headings.length; i++) {
    if (headings[i].getBoundingClientRect().top <= 128) activeIdx = i
    else break
  }
  const items = headings.map((h, i) => {
    if (!h.id) h.id = `zen-sec-${i}`
    const depth = h.tagName.toLowerCase() === 'h3' ? 3 : 2
    const text = (h.textContent || '').replace(/#\s*$/, '').trim()
    return `<li class="vp-zen-toc-item is-depth-${depth}"><button type="button" class="vp-zen-toc-link${i === activeIdx ? ' is-active' : ''}" data-zen-jump-id="${h.id}">${escapeHtml(text)}</button></li>`
  }).join('')
  pop.innerHTML = `<div class="vp-zen-toc-head"><span>章节跳转</span><span>${headings.length} 节</span></div><ul class="vp-zen-toc-list">${items}</ul>`
}

function toggleTocPopover() {
  const pop = getTocPopover()
  const btn = getTocBtn()
  if (!pop || !btn) return
  if (pop.hidden) {
    populateTocPopover()
    pop.hidden = false
    btn.setAttribute('aria-expanded', 'true')
    wakeHud(true)
    pop.querySelector<HTMLElement>('.vp-zen-toc-link.is-active')?.scrollIntoView({ block: 'nearest' })
  } else closeTocPopover()
}

function syncAutoScrollUI() {
  document.querySelectorAll<HTMLElement>('[data-autoscroll-toggle]').forEach((b) => {
    b.setAttribute('aria-pressed', String(isAutoScrolling))
    b.classList.toggle('is-active', isAutoScrolling)
  })
  const sp = document.getElementById('vp-zen-scroll-speed')
  if (sp) {
    sp.hidden = !isAutoScrolling
    sp.textContent = IMMERSIVE_SPEEDS[speedIdx].label
    sp.title = `当前缓滚速度：${IMMERSIVE_SPEEDS[speedIdx].label}（点击切换）`
  }
}

function stopAutoScroll(notify = false) {
  if (!isAutoScrolling && !scrollRaf) return
  isAutoScrolling = false
  if (scrollRaf) { cancelAnimationFrame(scrollRaf); scrollRaf = 0 }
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
  if (window.scrollY >= maxY - 2) { stopAutoScroll(false); emitToast('已滚动至文末'); return }
  scrollAccum += (IMMERSIVE_SPEEDS[speedIdx].px * dt) / 1000
  if (scrollAccum >= 1) {
    const whole = Math.floor(scrollAccum)
    scrollAccum -= whole
    window.scrollBy(0, whole)
    lastScrollY = window.scrollY
  }
  scrollRaf = requestAnimationFrame(stepAutoScroll)
}

export function toggleAutoScroll() {
  if (isAutoScrolling) { stopAutoScroll(true); return }
  if (document.documentElement.scrollHeight - window.innerHeight < 20) { emitToast('当前页面较短，无需缓滚'); return }
  isAutoScrolling = true
  scrollAccum = 0
  scrollLastTs = 0
  lastScrollY = window.scrollY
  syncAutoScrollUI()
  if (isZen()) wakeHud(true)
  emitToast(`已开启自动缓滚 · ${IMMERSIVE_SPEEDS[speedIdx].label}速（轻触屏幕或滚轮暂停）`)
  scrollRaf = requestAnimationFrame(stepAutoScroll)
}

function cycleSpeed() {
  speedIdx = (speedIdx + 1) % IMMERSIVE_SPEEDS.length
  try { localStorage.setItem(SPEED_KEY, String(speedIdx)) } catch {}
  syncAutoScrollUI()
  emitToast(`缓滚速度：${IMMERSIVE_SPEEDS[speedIdx].label}`)
}

function syncFullscreenUI() {
  const on = !!document.fullscreenElement
  document.querySelectorAll<HTMLElement>('[data-zen-fullscreen]').forEach((b) => {
    b.setAttribute('aria-pressed', String(on))
    b.classList.toggle('is-active', on)
    b.textContent = on ? '退出全屏' : '全屏'
  })
}

function syncInitialChapter() {
  const ch = document.getElementById('vp-zen-chapter')
  const title = document.querySelector<HTMLElement>('.vp-doc-title')?.textContent?.trim()
  if (ch && title) ch.textContent = title
}

export function handleZenChange(on: boolean) {
  if (on) { syncInitialChapter(); wakeHud(false); return }
  clearHideTimer()
  closeTocPopover()
  getHud()?.classList.remove('is-awake')
  stopAutoScroll(false)
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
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
  document.addEventListener('vp:zen-change', (e: any) => handleZenChange(!!e.detail))
  document.addEventListener('vp:cmd-autoscroll', toggleAutoScroll)
  document.addEventListener('mousemove', (e) => { if (isZen() && e.clientY <= WAKE_TOP_PX) wakeHud(false) }, { passive: true })
  window.addEventListener('scroll', () => {
    const y = window.scrollY
    const d = y - lastScrollY
    lastScrollY = y
    if (isZen() && d < -WAKE_SCROLL_UP_PX) wakeHud(false)
  }, { passive: true })
  window.addEventListener('wheel', () => { if (isAutoScrolling) stopAutoScroll(true) }, { passive: true })
  window.addEventListener('touchmove', () => { if (isAutoScrolling) stopAutoScroll(true) }, { passive: true })
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return
    if (target.closest('#vp-zen-toc-btn')) { e.preventDefault(); toggleTocPopover(); return }
    const jumpBtn = target.closest<HTMLButtonElement>('[data-zen-jump-id]')
    if (jumpBtn) {
      const heading = jumpBtn.dataset.zenJumpId ? document.getElementById(jumpBtn.dataset.zenJumpId) : null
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
    if (target.closest('[data-autoscroll-toggle]')) { e.preventDefault(); toggleAutoScroll(); return }
    if (target.closest('#vp-zen-scroll-speed')) { e.preventDefault(); cycleSpeed(); return }
    if (target.closest('[data-zen-fullscreen]')) {
      e.preventDefault()
      const op = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
      op?.catch(() => emitToast('当前环境不支持全屏切换'))
      return
    }
    const pop = getTocPopover()
    if (pop && !pop.hidden && !pop.contains(target) && !target.closest('#vp-zen-toc-btn')) closeTocPopover()
    else if (isZen() && !target.closest('#vp-zen-hud')) wakeHud(false)
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isTocOpen()) { e.preventDefault(); closeTocPopover(); return }
    if (isAutoScrolling && !isTypingTarget(e.target) && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) {
      stopAutoScroll(true)
    }
  })
  document.addEventListener('fullscreenchange', syncFullscreenUI)
  document.addEventListener('astro:before-swap', () => { stopAutoScroll(false); closeTocPopover(); clearHideTimer() })
  document.addEventListener('astro:page-load', onPageLoad)
}

onPageLoad()
