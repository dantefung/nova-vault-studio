/**
 * 内置「听文章」语音朗读播放器（Web Speech API，零外部依赖）
 */
import { el, emitToast } from './dom.ts'

const RATE_KEY = 'vp-tts-rate'
const RATES = [0.85, 1.0, 1.25, 1.5, 1.75, 2.0]
const SKIP_INSIDE =
  '.vp-code-block, .vp-table-box, .vp-table-wrap, .vp-figure, .mermaid, .markmap-container, .vp-doc-endbar, .vp-backlinks, .vp-comments, pdf-list, html-viewer, pdf-viewer'

interface SpeakBlock { el: HTMLElement; text: string }

let blocks: SpeakBlock[] = []
let idx = 0
let rate = 1.0
let playing = false
let paused = false
let utterSeq = 0

try {
  const saved = Number(localStorage.getItem(RATE_KEY) || 1)
  if (RATES.includes(saved)) rate = saved
} catch {}

const supported = () => typeof window !== 'undefined' && 'speechSynthesis' in window
const rateLabel = () => `${rate.toFixed(rate % 1 === 0 ? 1 : 2)}x`
const clearSpeakingMark = () => document.querySelectorAll('.is-tts-speaking').forEach((n) => n.classList.remove('is-tts-speaking'))

function collectBlocks(): SpeakBlock[] {
  const out: SpeakBlock[] = []
  const push = (node: HTMLElement | null) => {
    if (!node) return
    const clone = node.cloneNode(true) as HTMLElement
    clone.querySelectorAll('.vp-heading-anchor, script, style, button').forEach((n) => n.remove())
    const text = (clone.textContent || '').replace(/\s+/g, ' ').trim()
    if (text.length >= 2) out.push({ el: node, text })
  }
  push(document.querySelector<HTMLElement>('.vp-doc-title'))
  push(document.querySelector<HTMLElement>('.vp-doc-lead'))
  const content = document.querySelector<HTMLElement>('.vp-doc-content')
  if (!content) return out
  content.querySelectorAll<HTMLElement>('h2, h3, h4, p, blockquote, li').forEach((node) => {
    if (node.closest(SKIP_INSIDE)) return
    const tag = node.tagName.toLowerCase()
    if ((tag === 'blockquote' || tag === 'li') && node.querySelector('p, blockquote, li')) return
    push(node)
  })
  return out
}

function syncButtons() {
  document.querySelectorAll<HTMLElement>('[data-tts-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(playing && !paused))
    const label = btn.querySelector<HTMLElement>('[data-tts-label]')
    if (label) label.textContent = playing ? (paused ? '继续朗读' : '朗读中…') : '朗读文章'
    else btn.textContent = playing ? (paused ? '继续' : '朗读中') : '朗读'
  })
}

const mkTtsBtn = (text: string, label: string, attr: string, cls = '') =>
  el('button', { type: 'button', class: `vp-tts-btn ${cls}`.trim(), title: label, 'aria-label': label, [attr]: '', text })

function ensureBar(): HTMLElement {
  let bar = document.getElementById('vp-tts-bar')
  if (bar) return bar
  bar = el(
    'div', { id: 'vp-tts-bar', class: 'vp-tts-bar', role: 'region', 'aria-label': '文章朗读控制', hidden: true },
    mkTtsBtn('‹', '上一段', 'data-tts-prev'),
    mkTtsBtn('暂停', '暂停 / 继续', 'data-tts-playpause', 'is-primary'),
    mkTtsBtn('›', '下一段', 'data-tts-next'),
    el('button', { type: 'button', class: 'vp-tts-rate', 'data-tts-rate': '', title: '切换语速', text: rateLabel() }),
    el('span', { id: 'vp-tts-prog', class: 'vp-tts-prog', text: '0 / 0' }),
    mkTtsBtn('×', '停止朗读', 'data-tts-stop')
  )
  document.body.appendChild(bar)
  return bar
}

function updateBar() {
  const bar = ensureBar()
  bar.hidden = !playing
  const playBtn = bar.querySelector<HTMLButtonElement>('[data-tts-playpause]')
  const rateBtn = bar.querySelector<HTMLButtonElement>('[data-tts-rate]')
  const prog = bar.querySelector<HTMLElement>('#vp-tts-prog')
  if (playBtn) playBtn.textContent = paused ? '继续' : '暂停'
  if (rateBtn) rateBtn.textContent = rateLabel()
  if (prog) prog.textContent = blocks.length ? `${idx + 1} / ${blocks.length}` : '0 / 0'
  syncButtons()
}

function pickVoice(lang: string): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices() || []
    return voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase())
      || voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()))
      || null
  } catch { return null }
}

function speakCurrent() {
  if (!supported()) return
  const token = ++utterSeq
  clearSpeakingMark()
  if (!playing || idx < 0 || idx >= blocks.length) { stopTTS(); return }
  const block = blocks[idx]
  block.el.classList.add('is-tts-speaking')
  const r = block.el.getBoundingClientRect()
  if (r.top < 110 || r.bottom > window.innerHeight - 130) block.el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  updateBar()
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(block.text)
    utter.lang = /[\u4e00-\u9fff]/.test(block.text) ? 'zh-CN' : 'en-US'
    utter.rate = rate
    const voice = pickVoice(utter.lang)
    if (voice) utter.voice = voice
    utter.onend = () => {
      if (token !== utterSeq || !playing || paused) return
      if (idx + 1 < blocks.length) { idx++; speakCurrent() }
      else { stopTTS(); emitToast('已朗读完毕') }
    }
    utter.onerror = () => { if (token !== utterSeq) return }
    window.speechSynthesis.speak(utter)
  } catch {}
}

export function togglePauseResume() {
  if (!playing) {
    if (!supported()) { emitToast('当前浏览器不支持语音朗读'); return }
    blocks = collectBlocks()
    if (!blocks.length) { emitToast('未找到可朗读的正文段落'); return }
    idx = Math.max(0, blocks.findIndex((b) => b.el.getBoundingClientRect().bottom > 90))
    playing = true; paused = false; speakCurrent()
    return
  }
  paused = !paused
  try {
    if (paused) window.speechSynthesis.pause()
    else { window.speechSynthesis.resume(); if (!window.speechSynthesis.speaking) speakCurrent() }
  } catch {}
  updateBar()
}

export function stopTTS() {
  utterSeq++; playing = false; paused = false; clearSpeakingMark()
  try { if (supported()) window.speechSynthesis.cancel() } catch {}
  const bar = document.getElementById('vp-tts-bar')
  if (bar) bar.hidden = true
  syncButtons()
}

const hideIfUnsupported = () => {
  if (!supported()) document.querySelectorAll<HTMLElement>('[data-tts-toggle]').forEach((n) => (n.hidden = true))
}

const w = window as any
if (!w.__vpTtsBound) {
  w.__vpTtsBound = true
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null
    if (!t) return
    if (t.closest('[data-tts-toggle]')) { e.preventDefault(); togglePauseResume(); return }
    if (t.closest('[data-tts-playpause]')) { togglePauseResume(); return }
    if (t.closest('[data-tts-prev]') && playing) { idx = Math.max(0, idx - 1); paused = false; speakCurrent(); return }
    if (t.closest('[data-tts-next]') && playing) { idx = Math.min(blocks.length - 1, idx + 1); paused = false; speakCurrent(); return }
    if (t.closest('[data-tts-rate]')) {
      rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length]
      try { localStorage.setItem(RATE_KEY, String(rate)) } catch {}
      updateBar(); if (playing && !paused) speakCurrent(); return
    }
    if (t.closest('[data-tts-stop]')) stopTTS()
  })
  document.addEventListener('vp:cmd-tts', togglePauseResume)
  document.addEventListener('astro:before-swap', stopTTS)
  window.addEventListener('pagehide', stopTTS)
  document.addEventListener('astro:page-load', () => { hideIfUnsupported(); syncButtons() })
}

hideIfUnsupported(); syncButtons()
