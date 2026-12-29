/**
 * 内置「听文章」语音朗读播放器（Web Speech API）
 *
 * - 零外部依赖；不支持 speechSynthesis 的环境自动隐藏入口。
 * - 自动跳过代码块、大表格、图表与重复嵌套父容器，按中英文自动切换音色。
 * - 当前朗读段落高亮并平滑居中滚动；SPA 切页与离开页面自动停止。
 */

const RATE_KEY = 'vp-tts-rate'
const RATES = [0.85, 1.0, 1.25, 1.5, 1.75, 2.0]

interface SpeakBlock {
  el: HTMLElement
  text: string
}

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

function supported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function toast(msg: string) {
  document.dispatchEvent(new CustomEvent('vp:toast', { detail: msg }))
}

function cleanBlockText(el: HTMLElement): string {
  const clone = el.cloneNode(true) as HTMLElement
  clone.querySelectorAll('.vp-heading-anchor, script, style, button').forEach((n) => n.remove())
  return (clone.textContent || '').replace(/\s+/g, ' ').trim()
}

function collectBlocks(): SpeakBlock[] {
  const out: SpeakBlock[] = []
  const push = (el: HTMLElement | null) => {
    if (!el) return
    const text = cleanBlockText(el)
    if (text.length >= 2) out.push({ el, text })
  }

  push(document.querySelector<HTMLElement>('.vp-doc-title'))
  push(document.querySelector<HTMLElement>('.vp-doc-lead'))

  const content = document.querySelector<HTMLElement>('.vp-doc-content')
  if (!content) return out

  const skipInside =
    '.vp-code-block, .vp-table-box, .vp-table-wrap, .vp-figure, .mermaid, .markmap-container, .vp-doc-endbar, .vp-backlinks, .vp-comments, pdf-list, html-viewer, pdf-viewer'

  content.querySelectorAll<HTMLElement>('h2, h3, h4, p, blockquote, li').forEach((el) => {
    if (el.closest(skipInside)) return
    const tag = el.tagName.toLowerCase()
    if ((tag === 'blockquote' || tag === 'li') && el.querySelector('p, blockquote, li')) {
      return
    }
    if (tag === 'p' && el.closest('li')) {
      // 保留 li 内的段落（li 本身已被跳过）
    }
    push(el)
  })

  return out
}

function clearSpeakingMark() {
  document.querySelectorAll('.is-tts-speaking').forEach((el) => el.classList.remove('is-tts-speaking'))
}

function syncButtons() {
  document.querySelectorAll<HTMLElement>('[data-tts-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(playing && !paused))
    const label = btn.querySelector<HTMLElement>('[data-tts-label]')
    if (label) {
      label.textContent = playing ? (paused ? '继续朗读' : '朗读中…') : '朗读文章'
    } else {
      btn.textContent = playing ? (paused ? '继续' : '朗读中') : '朗读'
    }
  })
}

function ensureBar(): HTMLElement {
  let bar = document.getElementById('vp-tts-bar')
  if (bar) return bar

  bar = document.createElement('div')
  bar.id = 'vp-tts-bar'
  bar.className = 'vp-tts-bar'
  bar.setAttribute('role', 'region')
  bar.setAttribute('aria-label', '文章朗读控制')
  bar.hidden = true

  const mkBtn = (label: string, title: string, attr: string) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'vp-tts-btn'
    b.textContent = label
    b.title = title
    b.setAttribute('aria-label', title)
    b.setAttribute(attr, '')
    return b
  }

  const prevBtn = mkBtn('‹', '上一段', 'data-tts-prev')
  const playBtn = mkBtn('暂停', '暂停 / 继续', 'data-tts-playpause')
  playBtn.classList.add('is-primary')
  const nextBtn = mkBtn('›', '下一段', 'data-tts-next')

  const rateBtn = document.createElement('button')
  rateBtn.type = 'button'
  rateBtn.className = 'vp-tts-rate'
  rateBtn.dataset.ttsRate = ''
  rateBtn.title = '切换语速'
  rateBtn.textContent = `${rate.toFixed(rate % 1 === 0 ? 1 : 2)}x`

  const prog = document.createElement('span')
  prog.className = 'vp-tts-prog'
  prog.id = 'vp-tts-prog'
  prog.textContent = '0 / 0'

  const closeBtn = mkBtn('×', '停止朗读', 'data-tts-stop')

  bar.append(prevBtn, playBtn, nextBtn, rateBtn, prog, closeBtn)
  document.body.appendChild(bar)
  return bar
}

function updateBar() {
  const bar = ensureBar()
  bar.hidden = !playing
  const playBtn = bar.querySelector<HTMLButtonElement>('[data-tts-playpause]')
  if (playBtn) playBtn.textContent = paused ? '继续' : '暂停'
  const rateBtn = bar.querySelector<HTMLButtonElement>('[data-tts-rate]')
  if (rateBtn) rateBtn.textContent = `${rate.toFixed(rate % 1 === 0 ? 1 : 2)}x`
  const prog = bar.querySelector<HTMLElement>('#vp-tts-prog')
  if (prog) prog.textContent = blocks.length ? `${idx + 1} / ${blocks.length}` : '0 / 0'
  syncButtons()
}

function pickVoice(lang: string): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices() || []
    const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase())
    if (exact) return exact
    const prefix = lang.slice(0, 2).toLowerCase()
    return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null
  } catch {
    return null
  }
}

function speakCurrent() {
  if (!supported()) return
  const token = ++utterSeq
  clearSpeakingMark()

  if (!playing || idx < 0 || idx >= blocks.length) {
    stopTTS()
    return
  }

  const block = blocks[idx]
  block.el.classList.add('is-tts-speaking')
  const rect = block.el.getBoundingClientRect()
  if (rect.top < 110 || rect.bottom > window.innerHeight - 130) {
    block.el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  updateBar()

  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(block.text)
    const lang = /[\u4e00-\u9fff]/.test(block.text) ? 'zh-CN' : 'en-US'
    utter.lang = lang
    utter.rate = rate
    const voice = pickVoice(lang)
    if (voice) utter.voice = voice

    utter.onend = () => {
      if (token !== utterSeq || !playing || paused) return
      if (idx + 1 < blocks.length) {
        idx++
        speakCurrent()
      } else {
        stopTTS()
        toast('已朗读完毕')
      }
    }
    utter.onerror = () => {
      if (token !== utterSeq) return
      // 无可用语音引擎时保持播放条可见并提示用户
    }
    window.speechSynthesis.speak(utter)
  } catch {
    /* headless or restricted audio context */
  }
}

function startTTS() {
  if (!supported()) {
    toast('当前浏览器不支持语音朗读')
    return
  }
  blocks = collectBlocks()
  if (!blocks.length) {
    toast('未找到可朗读的正文段落')
    return
  }
  // 从当前视口附近的段落开始读
  let startIdx = 0
  for (let i = 0; i < blocks.length; i++) {
    const r = blocks[i].el.getBoundingClientRect()
    if (r.bottom > 90) {
      startIdx = i
      break
    }
  }
  idx = startIdx
  playing = true
  paused = false
  speakCurrent()
}

function togglePauseResume() {
  if (!playing) {
    startTTS()
    return
  }
  paused = !paused
  try {
    if (paused) {
      window.speechSynthesis.pause()
    } else {
      window.speechSynthesis.resume()
      if (!window.speechSynthesis.speaking) speakCurrent()
    }
  } catch {}
  updateBar()
}

export function stopTTS() {
  utterSeq++
  playing = false
  paused = false
  clearSpeakingMark()
  try {
    if (supported()) window.speechSynthesis.cancel()
  } catch {}
  const bar = document.getElementById('vp-tts-bar')
  if (bar) bar.hidden = true
  syncButtons()
}

function hideIfUnsupported() {
  if (!supported()) {
    document.querySelectorAll<HTMLElement>('[data-tts-toggle]').forEach((el) => {
      el.hidden = true
    })
  }
}

const w = window as any
if (!w.__vpTtsBound) {
  w.__vpTtsBound = true

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    if (target.closest('[data-tts-toggle]')) {
      e.preventDefault()
      togglePauseResume()
      return
    }
    if (target.closest('[data-tts-playpause]')) {
      togglePauseResume()
      return
    }
    if (target.closest('[data-tts-prev]')) {
      if (!playing) return
      idx = Math.max(0, idx - 1)
      paused = false
      speakCurrent()
      return
    }
    if (target.closest('[data-tts-next]')) {
      if (!playing) return
      idx = Math.min(blocks.length - 1, idx + 1)
      paused = false
      speakCurrent()
      return
    }
    if (target.closest('[data-tts-rate]')) {
      const nextIdx = (RATES.indexOf(rate) + 1) % RATES.length
      rate = RATES[nextIdx]
      try {
        localStorage.setItem(RATE_KEY, String(rate))
      } catch {}
      updateBar()
      if (playing && !paused) speakCurrent()
      return
    }
    if (target.closest('[data-tts-stop]')) {
      stopTTS()
    }
  })

  document.addEventListener('vp:cmd-tts', togglePauseResume)
  document.addEventListener('astro:before-swap', stopTTS)
  window.addEventListener('pagehide', stopTTS)
  document.addEventListener('astro:page-load', () => {
    hideIfUnsupported()
    syncButtons()
  })
}

hideIfUnsupported()
syncButtons()
