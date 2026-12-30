/**
 * 自定义元素：<pdf-viewer> / <html-viewer> / <pdf-list>
 */
import { el } from './dom.ts'

const RAW_BASE = 'https://raw.githubusercontent.com/dantefung/nova-vault-studio/main/'
const repoRawUrl = (repoPath: string) =>
  import.meta.env.PROD
    ? RAW_BASE + repoPath.split('/').map(encodeURIComponent).join('/')
    : '/' + repoPath.replace(/^docs\//, '').split('/').map(encodeURIComponent).join('/')

function pdfSrc(node: HTMLElement): string {
  const repoPath = node.getAttribute('data-repo-path')
  if (repoPath) return repoRawUrl(repoPath)
  const src = node.getAttribute('data-src') || ''
  if (src.startsWith('./') || src.startsWith('../')) {
    const url = new URL(src, new URL(window.location.pathname, window.location.origin))
    return url.pathname + url.search
  }
  return src
}

interface PdfDoc {
  numPages: number
  getPage(n: number): Promise<{
    getViewport(o: { scale: number }): { width: number; height: number }
    render(o: { canvas: HTMLCanvasElement; viewport: unknown }): { promise: Promise<void>; cancel(): void }
  }>
}

let pdfjsPromise: Promise<typeof import('pdfjs-dist/legacy/build/pdf.mjs')> | null = null
const loadPdfjs = () =>
  (pdfjsPromise ||= import('pdfjs-dist/legacy/build/pdf.mjs').then((m) => {
    m.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'
    return m
  }))

const mkBtn = (text: string, label: string, cls = '', onClick?: () => void) =>
  el('button', { type: 'button', class: `pdf-viewer-btn ${cls}`.trim(), title: label, 'aria-label': label, text, on: onClick ? { click: onClick } : undefined })

async function mountPdfViewer(container: HTMLElement, src: string, title: string): Promise<{ destroy: () => void }> {
  container.textContent = ''
  container.tabIndex = 0
  let doc: PdfDoc | null = null
  let page = 1
  let scale = 1.0
  let destroyed = false
  let renderTask: { cancel(): void } | null = null

  const pageInput = el('input', {
    type: 'number', min: '1', value: '1', class: 'pdf-viewer-page-input', 'aria-label': '跳转到页码',
    on: {
      keydown: (e: KeyboardEvent) => { if (e.key === 'Enter') { go(Number(pageInput.value)); pageInput.blur() } },
      change: () => go(Number(pageInput.value)),
    },
  })
  const pageTotal = el('span', { class: 'pdf-viewer-indicator', text: '/ —' })
  const zoomLabel = el('span', { class: 'pdf-viewer-zoom-label', text: '100%' })
  const canvas = el('canvas', { class: 'pdf-canvas' })
  const wrap = el('div', { class: 'pdf-canvas-wrap' }, canvas)
  const status = el('p', { class: 'pdf-viewer-status', text: `正在加载 ${title || 'PDF'}…` })

  const computeFitScale = async () => {
    if (!doc) return 1
    const baseVp = (await doc.getPage(page)).getViewport({ scale: 1 })
    const avail = Math.max(260, (wrap.clientWidth || container.clientWidth || 720) - 28)
    return Math.min(1.8, Math.max(0.5, Number((avail / Math.max(1, baseVp.width)).toFixed(2))))
  }
  const render = async () => {
    if (!doc || destroyed) return
    renderTask?.cancel()
    const pdfPage = await doc.getPage(page)
    const vp = pdfPage.getViewport({ scale })
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.floor(vp.width * dpr)
    canvas.height = Math.floor(vp.height * dpr)
    canvas.style.width = `${Math.floor(vp.width)}px`
    canvas.style.height = `${Math.floor(vp.height)}px`
    renderTask = pdfPage.render({ canvas, viewport: vp })
    try { await renderTask.promise; status.textContent = ''; wrap.scrollTop = 0 } catch {}
    pageInput.value = String(page); pageInput.max = String(doc.numPages)
    pageTotal.textContent = `/ ${doc.numPages}`
    prev.disabled = page <= 1; next.disabled = page >= doc.numPages
    zoomLabel.textContent = `${Math.round(scale * 100)}%`
  }
  const go = (n: number) => {
    if (!doc || Number.isNaN(n)) return
    page = Math.min(Math.max(1, Math.floor(n)), doc.numPages)
    void render()
  }

  const prev = mkBtn('‹', '上一页', 'pdf-viewer-prev', () => go(page - 1))
  const next = mkBtn('›', '下一页', 'pdf-viewer-next', () => go(page + 1))
  const bar = el(
    'div', { class: 'pdf-viewer-bar' },
    prev, el('span', { class: 'pdf-viewer-page-box' }, pageInput, pageTotal), next,
    mkBtn('−', '缩小', 'pdf-viewer-zoom', () => { scale = Math.max(0.5, Number((scale - 0.2).toFixed(2))); void render() }),
    zoomLabel,
    mkBtn('+', '放大', 'pdf-viewer-zoom', () => { scale = Math.min(3, Number((scale + 0.2).toFixed(2))); void render() }),
    mkBtn('适宽', '适应容器宽度', 'pdf-viewer-fit', async () => { scale = await computeFitScale(); void render() }),
    mkBtn('全屏', '全屏阅读', 'pdf-viewer-fs', () => {
      if (document.fullscreenElement === container) document.exitFullscreen?.().catch(() => {})
      else container.requestFullscreen?.().catch(() => {})
    }),
    el('a', { href: src, target: '_blank', rel: 'noreferrer', class: 'pdf-viewer-open', text: '新标签页打开 ↗' })
  )
  container.append(bar, wrap, status)
  container.addEventListener('keydown', (e) => {
    if ((e.target as HTMLElement)?.tagName === 'INPUT') return
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(page - 1) }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(page + 1) }
  })

  try {
    const pdfjs = await loadPdfjs()
    doc = (await pdfjs.getDocument({ url: src, withCredentials: false }).promise) as unknown as PdfDoc
    if (destroyed) return { destroy: () => {} }
    scale = await computeFitScale()
    await render()
  } catch (err) {
    if (!destroyed) {
      status.textContent = ''
      status.append(el('strong', { text: 'PDF 加载失败：' }), String(err).slice(0, 160))
      status.classList.add('is-error')
    }
  }
  return { destroy: () => { destroyed = true; renderTask?.cancel() } }
}

class PdfViewer extends HTMLElement {
  private handle: { destroy: () => void } | null = null
  connectedCallback() {
    if (this.dataset.vpReady) return
    this.dataset.vpReady = '1'
    this.classList.add('pdf-viewer-root')
    void mountPdfViewer(this, pdfSrc(this), this.getAttribute('data-title') || 'PDF 预览').then((h) => (this.handle = h))
  }
  disconnectedCallback() { this.handle?.destroy(); this.handle = null }
}

class HtmlViewer extends HTMLElement {
  connectedCallback() {
    if (this.dataset.vpReady) return
    this.dataset.vpReady = '1'
    const src = this.getAttribute('data-src') || ''
    const title = this.getAttribute('data-title') || '演示文稿'
    const frame = el('iframe', { src, title, loading: 'lazy', allowfullscreen: '', allow: 'clipboard-write; fullscreen' })
    this.append(
      el(
        'div', { class: 'pdf-viewer-bar html-viewer-bar' },
        el('span', { class: 'html-viewer-title', text: title }),
        mkBtn('全屏演示', '全屏演示', '', () => frame.requestFullscreen?.().catch(() => {})),
        el('a', { href: src, target: '_blank', rel: 'noreferrer', class: 'pdf-viewer-open', text: '新标签页打开 ↗' })
      ),
      frame
    )
  }
}

interface PdfEntry { name: string; category: string; repoPath: string }

class PdfList extends HTMLElement {
  connectedCallback() {
    if (this.dataset.vpReady) return
    this.dataset.vpReady = '1'
    const dir = this.getAttribute('data-dir') || ''
    this.classList.add('pdf-list-root')
    fetch('/pdf-manifest.json')
      .then((r) => r.json())
      .then((all: PdfEntry[]) => {
        const groups = new Map<string, PdfEntry[]>()
        for (const it of all) groups.set(it.category, [...(groups.get(it.category) ?? []), it])
        const cats = dir ? [dir] : Array.from(groups.keys()).sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'))
        const total = cats.reduce((s, c) => s + (groups.get(c) ?? []).length, 0)
        const list = el('ul', { class: 'pdf-list-tree' })
        const noMatch = el('p', { class: 'pdf-list-no-match', hidden: true, text: '没有匹配的书籍' })
        const viewer = el('div', { class: 'pdf-list-viewer' })
        let current: { destroy: () => void } | null = null
        const items: { li: HTMLLIElement; cat: string }[] = []
        const catHeads: { li: HTMLLIElement; cat: string }[] = []
        let firstBtn: HTMLButtonElement | null = null
        let firstName = ''

        for (const cat of cats) {
          const entries = (groups.get(cat) ?? []).sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'))
          if (!entries.length) continue
          if (cats.length > 1) {
            const head = el('li', { class: 'pdf-list-cat-head', dataset: { catGroup: cat } }, el('span', { text: cat }), el('span', { text: entries.length }))
            list.appendChild(head); catHeads.push({ li: head, cat })
          }
          for (const entry of entries) {
            const btn = el('button', {
              type: 'button', text: entry.name,
              on: {
                click: () => {
                  list.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'))
                  btn.classList.add('is-active')
                  current?.destroy(); current = null
                  const holder = el('div', { class: 'pdf-list-holder' })
                  viewer.textContent = ''
                  viewer.append(el('h3', { text: entry.name }), holder)
                  void mountPdfViewer(holder, repoRawUrl(entry.repoPath), entry.name).then((c) => (current = c))
                },
              },
            })
            if (!firstBtn) { firstBtn = btn; firstName = entry.name }
            const li = el('li', null, btn)
            list.appendChild(li); items.push({ li, cat })
          }
        }

        const filterInput = el('input', {
          type: 'search', class: 'pdf-list-filter', placeholder: '筛选书籍…', 'aria-label': '筛选书籍',
          on: {
            input: () => {
              const q = filterInput.value.trim().toLowerCase()
              const counts = new Map<string, number>()
              let shown = 0
              for (const { li, cat } of items) {
                const match = !q || (li.textContent || '').toLowerCase().includes(q)
                li.hidden = !match
                if (match) { shown++; counts.set(cat, (counts.get(cat) ?? 0) + 1) }
              }
              catHeads.forEach(({ li, cat }) => (li.hidden = (counts.get(cat) ?? 0) === 0))
              noMatch.hidden = shown > 0
            },
          },
        })

        viewer.appendChild(el(
          'div', { class: 'pdf-list-empty-card' },
          el('p', { class: 'pdf-list-empty-title', text: `共收录 ${total} 本 PDF 书籍` }),
          el('p', { class: 'pdf-list-empty-desc', text: '从左侧目录选择任意书籍即可直接预览，支持缩放、跳页、键盘翻页与全屏阅读。' }),
          firstBtn ? el('button', { type: 'button', class: 'pdf-list-quick-btn', text: `预览第一本：${firstName} →`, on: { click: () => firstBtn!.click() } }) : null
        ))
        this.append(
          el('div', { class: 'pdf-list-sidebar' }, el('h3', { text: dir ? `${dir.replace(/[-_]/g, ' ')} 目录 (${total})` : `PDF 书籍 (${total})` }), filterInput, list, noMatch),
          viewer
        )
      })
      .catch(() => { this.textContent = 'PDF 清单加载失败。' })
  }
}

if (!customElements.get('pdf-viewer')) customElements.define('pdf-viewer', PdfViewer)
if (!customElements.get('html-viewer')) customElements.define('html-viewer', HtmlViewer)
if (!customElements.get('pdf-list')) customElements.define('pdf-list', PdfList)
