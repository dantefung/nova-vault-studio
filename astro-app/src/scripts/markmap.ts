/**
 * markmap 渲染
 *
 * 修复与升级：
 *   1. 全局单次绑定 astro:page-load，修复 SPA 切页后思维导图空白。
 *   2. 渲染后在 .markmap-container 右上角注入精简浮动工具条：适应 / 放大 / 缩小 / 全屏。
 */

let scheduled = false
let bound = false

function attachControls(container: HTMLElement, mm: any) {
  if (container.querySelector('.vp-markmap-tools')) return
  const bar = document.createElement('div')
  bar.className = 'vp-markmap-tools'

  const mkBtn = (label: string, title: string, onClick: () => void) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'vp-diagram-tool-btn'
    btn.textContent = label
    btn.title = title
    btn.setAttribute('aria-label', title)
    btn.addEventListener('click', onClick)
    bar.appendChild(btn)
  }

  mkBtn('适应', '适应画布', () => mm.fit?.())
  mkBtn('+', '放大', () => mm.rescale?.(1.25))
  mkBtn('−', '缩小', () => mm.rescale?.(0.8))
  mkBtn('全屏', '全屏查看', () => {
    if (document.fullscreenElement === container) {
      document.exitFullscreen?.().catch(() => {})
    } else {
      container.requestFullscreen?.().catch(() => {})
    }
    setTimeout(() => mm.fit?.(), 120)
  })

  container.appendChild(bar)
}

async function renderMarkmapsNow() {
  const nodes = Array.from(document.querySelectorAll<SVGElement>('svg.markmap-svg'))
  if (!nodes.length) return

  const [{ Transformer }, { Markmap }] = await Promise.all([
    import('markmap-lib'),
    import('markmap-view'),
  ])

  const transformer = new Transformer()

  for (const el of nodes) {
    if ((el as any).__markmap_inited__) continue
    const code = el.getAttribute('data-code') || ''
    const markdown = decodeURIComponent(code)
    try {
      const { root } = transformer.transform(markdown)
      const mm = Markmap.create(el as any, { fitRatio: 0.9, paddingX: 16 }, root)
      ;(el as any).__markmap_inited__ = true
      const container = el.closest<HTMLElement>('.markmap-container')
      if (container) attachControls(container, mm)
    } catch (err) {
      console.error('[markmap] 渲染失败', err)
    }
  }
}

function scheduleRender() {
  if (typeof window === 'undefined') return
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(async () => {
    try {
      await renderMarkmapsNow()
    } finally {
      scheduled = false
    }
  })
}

export function initMarkmap() {
  if (typeof window === 'undefined') return
  scheduleRender()

  if (bound) return
  bound = true
  document.addEventListener('astro:page-load', scheduleRender)
}
