/**
 * mermaid 渲染
 *
 * 修复与升级：
 *   1. 渲染前把源码备份到 data-vp-source —— 切换主题重渲染时不再读到 SVG 内容而崩溃。
 *   2. 主题切换仅在当前页存在 .mermaid 节点时才加载 mermaid，避免无图页面白下 1MB+ 包。
 *   3. 适配 light / dark / sepia 三套配色（sepia → neutral）。
 *   4. 渲染完成后注入精简「放大」按钮，点击触发灯箱全屏预览。
 *   5. 全局单次绑定 astro:page-load，彻底修复 SPA 切页后图表不渲染。
 */

let mermaidPromise: Promise<any> | null = null
let lastTheme = ''
let bound = false

function loadMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((m) => m.default)
  }
  return mermaidPromise
}

function currentMermaidTheme(): 'dark' | 'neutral' | 'default' {
  const t = document.documentElement.dataset.theme || 'light'
  if (t === 'dark') return 'dark'
  if (t === 'sepia') return 'neutral'
  return 'default'
}

function attachZoomButton(node: HTMLElement) {
  let wrap = node.parentElement
  if (!wrap?.classList.contains('vp-mermaid-wrap')) {
    wrap = document.createElement('div')
    wrap.className = 'vp-mermaid-wrap'
    node.parentNode?.insertBefore(wrap, node)
    wrap.appendChild(node)
  }
  if (wrap.querySelector('.vp-mermaid-zoom')) return
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'vp-diagram-tool-btn vp-mermaid-zoom'
  btn.setAttribute('aria-label', '放大查看图表')
  btn.textContent = '放大'
  btn.addEventListener('click', () => {
    const svg = node.querySelector('svg')
    if (svg) {
      document.dispatchEvent(
        new CustomEvent('vp:lightbox-open', {
          detail: { svg: svg.outerHTML, caption: 'Mermaid 图表' },
        })
      )
    }
  })
  wrap.appendChild(btn)
}

async function renderMermaid(force = false) {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('.vp-doc-content .mermaid'))
  if (!nodes.length) return

  const mermaid = await loadMermaid()
  const theme = currentMermaidTheme()

  if (force || lastTheme !== theme) {
    mermaid.initialize({
      startOnLoad: false,
      theme,
      securityLevel: 'loose',
    })
    lastTheme = theme
  }

  for (const node of nodes) {
    if (!node.dataset.vpSource) {
      node.dataset.vpSource = node.textContent ?? ''
    }
    if (!force && node.dataset.vpRendered === '1') continue

    const source = node.dataset.vpSource
    if (!source.trim()) continue
    try {
      const id = `vp-mmd-${Math.random().toString(36).slice(2, 9)}`
      const { svg } = await mermaid.render(id, source)
      node.innerHTML = svg
      node.classList.remove('mermaid-error')
      node.dataset.vpRendered = '1'
      attachZoomButton(node)
    } catch (err) {
      node.textContent = source
      node.classList.add('mermaid-error')
      console.error('[mermaid] 渲染失败', err)
    }
  }
}

export function initMermaid() {
  if (typeof window === 'undefined') return
  void renderMermaid()

  if (bound) return
  bound = true

  document.addEventListener('astro:page-load', () => {
    void renderMermaid()
  })

  document.addEventListener('vp:theme-change', () => {
    // 当前页没有 Mermaid 节点时绝不加载 mermaid 依赖
    if (!document.querySelector('.vp-doc-content .mermaid')) return
    setTimeout(() => void renderMermaid(true), 40)
  })
}
