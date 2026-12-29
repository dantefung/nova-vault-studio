/**
 * 自定义元素客户端实现
 *
 *   <pdf-viewer data-src="...">   —— PDF 预览（自动适配宽度 / 页码跳转 / 键盘翻页 / 全屏）
 *   <html-viewer data-src="...">  —— HTML 演示稿 iframe（标题栏 / 全屏演示）
 *   <pdf-list data-dir="...">     —— 书籍 PDF 目录（支持即时书名筛选）
 */

/* ── PDF 预览 ─────────────────────────────────────────────── */

function pdfSrc(el: HTMLElement): string {
  const src = el.getAttribute('data-src') || ''
  const repoPath = el.getAttribute('data-repo-path')

  if (repoPath && import.meta.env.PROD) {
    const encoded = repoPath
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/')
    return `https://raw.githubusercontent.com/dantefung/nova-vault-studio/main/${encoded}`
  }

  if (repoPath) {
    return '/' + repoPath.replace(/^docs\//, '').split('/').map(encodeURIComponent).join('/')
  }

  if (!src) return ''

  if (src.startsWith('./') || src.startsWith('../')) {
    const base = window.location.pathname
    const url = new URL(src, new URL(base, window.location.origin))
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

const workerUrl = '/pdf.worker.min.mjs'

let pdfjsPromise: Promise<typeof import('pdfjs-dist/legacy/build/pdf.mjs')> | null = null

function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist/legacy/build/pdf.mjs').then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = workerUrl
      return pdfjs
    })
  }
  return pdfjsPromise
}

async function mountPdfViewer(
  container: HTMLElement,
  src: string,
  title: string
): Promise<{ destroy: () => void }> {
  container.textContent = ''
  container.tabIndex = 0

  const bar = document.createElement('div')
  bar.className = 'pdf-viewer-bar'

  const mkBtn = (label: string, ariaLabel: string, cls = '') => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = `pdf-viewer-btn ${cls}`.trim()
    b.textContent = label
    b.title = ariaLabel
    b.setAttribute('aria-label', ariaLabel)
    bar.appendChild(b)
    return b
  }

  const prev = mkBtn('‹', '上一页', 'pdf-viewer-prev')

  const pageBox = document.createElement('span')
  pageBox.className = 'pdf-viewer-page-box'
  const pageInput = document.createElement('input')
  pageInput.type = 'number'
  pageInput.min = '1'
  pageInput.value = '1'
  pageInput.className = 'pdf-viewer-page-input'
  pageInput.setAttribute('aria-label', '跳转到页码')
  const pageTotal = document.createElement('span')
  pageTotal.className = 'pdf-viewer-indicator'
  pageTotal.textContent = '/ —'
  pageBox.append(pageInput, pageTotal)
  bar.appendChild(pageBox)

  const next = mkBtn('›', '下一页', 'pdf-viewer-next')
  const zoomOut = mkBtn('−', '缩小', 'pdf-viewer-zoom')
  const zoomLabel = document.createElement('span')
  zoomLabel.className = 'pdf-viewer-zoom-label'
  zoomLabel.textContent = '100%'
  bar.appendChild(zoomLabel)
  const zoomIn = mkBtn('+', '放大', 'pdf-viewer-zoom')
  const fitBtn = mkBtn('适宽', '适应容器宽度', 'pdf-viewer-fit')
  const fsBtn = mkBtn('全屏', '全屏阅读', 'pdf-viewer-fs')

  const open = document.createElement('a')
  open.href = src
  open.target = '_blank'
  open.rel = 'noreferrer'
  open.className = 'pdf-viewer-open'
  open.textContent = '新标签页打开 ↗'
  bar.appendChild(open)

  const wrap = document.createElement('div')
  wrap.className = 'pdf-canvas-wrap'
  const canvas = document.createElement('canvas')
  canvas.className = 'pdf-canvas'
  wrap.appendChild(canvas)

  const status = document.createElement('p')
  status.className = 'pdf-viewer-status'
  status.textContent = `正在加载 ${title || 'PDF'}…`

  container.append(bar, wrap, status)

  let doc: PdfDoc | null = null
  let page = 1
  let scale = 1.0
  let destroyed = false
  let renderTask: { cancel(): void } | null = null

  const computeFitScale = async (): Promise<number> => {
    if (!doc) return 1
    const first = await doc.getPage(page)
    const baseVp = first.getViewport({ scale: 1 })
    const avail = Math.max(260, (wrap.clientWidth || container.clientWidth || 720) - 28)
    const fit = avail / Math.max(1, baseVp.width)
    return Math.min(1.8, Math.max(0.5, Number(fit.toFixed(2))))
  }

  const render = async () => {
    if (!doc || destroyed) return
    renderTask?.cancel()
    const pdfPage = await doc.getPage(page)
    const viewport = pdfPage.getViewport({ scale })
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.floor(viewport.width * dpr)
    canvas.height = Math.floor(viewport.height * dpr)
    canvas.style.width = `${Math.floor(viewport.width)}px`
    canvas.style.height = `${Math.floor(viewport.height)}px`
    renderTask = pdfPage.render({ canvas, viewport })
    try {
      await renderTask.promise
      status.textContent = ''
      wrap.scrollTop = 0
    } catch {
      /* 翻页取消或卸载时忽略 */
    }
    pageInput.value = String(page)
    pageTotal.textContent = `/ ${doc.numPages}`
    pageInput.max = String(doc.numPages)
    prev.disabled = page <= 1
    next.disabled = page >= doc.numPages
    zoomLabel.textContent = `${Math.round(scale * 100)}%`
  }

  const go = (n: number) => {
    if (!doc || Number.isNaN(n)) return
    page = Math.min(Math.max(1, Math.floor(n)), doc.numPages)
    void render()
  }

  try {
    const pdfjs = await loadPdfjs()
    const task = pdfjs.getDocument({ url: src, withCredentials: false })
    doc = (await task.promise) as unknown as PdfDoc
    if (destroyed) return { destroy: () => {} }
    scale = await computeFitScale()
    await render()
  } catch (err) {
    if (!destroyed) {
      status.innerHTML = `<strong>PDF 加载失败：</strong>${String(err).slice(0, 160)}`
      status.classList.add('is-error')
    }
  }

  prev.addEventListener('click', () => go(page - 1))
  next.addEventListener('click', () => go(page + 1))
  pageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      go(Number(pageInput.value))
      pageInput.blur()
    }
  })
  pageInput.addEventListener('change', () => go(Number(pageInput.value)))
  zoomOut.addEventListener('click', () => {
    scale = Math.max(0.5, Number((scale - 0.2).toFixed(2)))
    void render()
  })
  zoomIn.addEventListener('click', () => {
    scale = Math.min(3, Number((scale + 0.2).toFixed(2)))
    void render()
  })
  fitBtn.addEventListener('click', async () => {
    scale = await computeFitScale()
    void render()
  })
  fsBtn.addEventListener('click', () => {
    if (document.fullscreenElement === container) {
      document.exitFullscreen?.().catch(() => {})
    } else {
      container.requestFullscreen?.().catch(() => {})
    }
  })
  container.addEventListener('keydown', (e) => {
    if ((e.target as HTMLElement)?.tagName === 'INPUT') return
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(page - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(page + 1)
    }
  })

  return {
    destroy: () => {
      destroyed = true
      renderTask?.cancel()
    },
  }
}

class PdfViewer extends HTMLElement {
  private handle: { destroy: () => void } | null = null

  connectedCallback() {
    if (this.dataset.vpReady) return
    this.dataset.vpReady = '1'

    const src = pdfSrc(this)
    const title = this.getAttribute('data-title') || 'PDF 预览'
    this.classList.add('pdf-viewer-root')
    void mountPdfViewer(this, src, title).then((h) => {
      this.handle = h
    })
  }

  disconnectedCallback() {
    this.handle?.destroy()
    this.handle = null
  }
}

/* ── HTML 演示稿 ─────────────────────────────────────────── */

class HtmlViewer extends HTMLElement {
  connectedCallback() {
    if (this.dataset.vpReady) return
    this.dataset.vpReady = '1'

    const src = this.getAttribute('data-src') || ''
    const title = this.getAttribute('data-title') || '演示文稿'

    const frame = document.createElement('iframe')
    frame.src = src
    frame.title = title
    frame.loading = 'lazy'
    frame.setAttribute('allowfullscreen', '')
    frame.setAttribute('allow', 'clipboard-write; fullscreen')

    const bar = document.createElement('div')
    bar.className = 'pdf-viewer-bar html-viewer-bar'

    const name = document.createElement('span')
    name.className = 'html-viewer-title'
    name.textContent = title

    const fsBtn = document.createElement('button')
    fsBtn.type = 'button'
    fsBtn.className = 'pdf-viewer-btn'
    fsBtn.textContent = '全屏演示'
    fsBtn.addEventListener('click', () => {
      frame.requestFullscreen?.().catch(() => {})
    })

    const link = document.createElement('a')
    link.href = src
    link.target = '_blank'
    link.rel = 'noreferrer'
    link.className = 'pdf-viewer-open'
    link.textContent = '新标签页打开 ↗'

    bar.append(name, fsBtn, link)
    this.append(bar, frame)
  }
}

/* ── PDF 书籍目录 ─────────────────────────────────────────── */

interface PdfEntry {
  name: string
  category: string
  repoPath: string
}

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
        for (const item of all) {
          const list = groups.get(item.category) ?? []
          list.push(item)
          groups.set(item.category, list)
        }

        const cats = dir
          ? [dir]
          : Array.from(groups.keys()).sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'))

        const total = cats.reduce((sum, cat) => sum + (groups.get(cat) ?? []).length, 0)

        const sidebar = document.createElement('div')
        sidebar.className = 'pdf-list-sidebar'

        const heading = document.createElement('h3')
        heading.textContent = dir ? `${dir.replace(/[-_]/g, ' ')} 目录 (${total})` : `PDF 书籍 (${total})`
        sidebar.appendChild(heading)

        const filterInput = document.createElement('input')
        filterInput.type = 'search'
        filterInput.className = 'pdf-list-filter'
        filterInput.placeholder = '筛选书籍…'
        filterInput.setAttribute('aria-label', '筛选书籍')
        sidebar.appendChild(filterInput)

        const list = document.createElement('ul')
        list.className = 'pdf-list-tree'
        sidebar.appendChild(list)

        const noMatch = document.createElement('p')
        noMatch.className = 'pdf-list-no-match'
        noMatch.hidden = true
        noMatch.textContent = '没有匹配的书籍'
        sidebar.appendChild(noMatch)

        const viewer = document.createElement('div')
        viewer.className = 'pdf-list-viewer'

        let current: { destroy: () => void } | null = null
        const items: { li: HTMLLIElement; cat: string }[] = []
        const catHeads: { li: HTMLLIElement; cat: string }[] = []
        let firstBtn: HTMLButtonElement | null = null
        let firstEntryName = ''

        for (const cat of cats) {
          const entries = (groups.get(cat) ?? []).sort((a, b) =>
            a.name.localeCompare(b.name, 'zh-Hans-CN')
          )
          if (!entries.length) continue

          if (cats.length > 1) {
            const head = document.createElement('li')
            head.className = 'pdf-list-cat-head'
            head.dataset.catGroup = cat
            const nameSpan = document.createElement('span')
            nameSpan.textContent = cat
            const countSpan = document.createElement('span')
            countSpan.textContent = String(entries.length)
            head.append(nameSpan, countSpan)
            list.appendChild(head)
            catHeads.push({ li: head, cat })
          }

          for (const entry of entries) {
            const li = document.createElement('li')
            const btn = document.createElement('button')
            btn.type = 'button'
            btn.textContent = entry.name
            btn.addEventListener('click', () => {
              list.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'))
              btn.classList.add('is-active')
              const url = import.meta.env.PROD
                ? `https://raw.githubusercontent.com/dantefung/nova-vault-studio/main/${entry.repoPath
                    .split('/')
                    .map((s) => encodeURIComponent(s))
                    .join('/')}`
                : `/${entry.repoPath.replace(/^docs\//, '')}`
              current?.destroy()
              viewer.textContent = ''
              const title = document.createElement('h3')
              title.textContent = entry.name
              const holder = document.createElement('div')
              holder.className = 'pdf-list-holder'
              viewer.append(title, holder)
              current = null
              void mountPdfViewer(holder, url, entry.name).then((c) => {
                current = c
              })
            })
            if (!firstBtn) {
              firstBtn = btn
              firstEntryName = entry.name
            }
            li.appendChild(btn)
            list.appendChild(li)
            items.push({ li, cat })
          }
        }

        const emptyCard = document.createElement('div')
        emptyCard.className = 'pdf-list-empty-card'
        const emptyTitle = document.createElement('p')
        emptyTitle.className = 'pdf-list-empty-title'
        emptyTitle.textContent = `共收录 ${total} 本 PDF 书籍`
        const emptyDesc = document.createElement('p')
        emptyDesc.className = 'pdf-list-empty-desc'
        emptyDesc.textContent = '从左侧目录选择任意书籍即可直接预览，支持缩放、跳页、键盘翻页与全屏阅读。'
        emptyCard.append(emptyTitle, emptyDesc)
        if (firstBtn) {
          const btnToClick = firstBtn
          const quickBtn = document.createElement('button')
          quickBtn.type = 'button'
          quickBtn.className = 'pdf-list-quick-btn'
          quickBtn.textContent = `预览第一本：${firstEntryName} →`
          quickBtn.addEventListener('click', () => btnToClick.click())
          emptyCard.appendChild(quickBtn)
        }
        viewer.appendChild(emptyCard)

        filterInput.addEventListener('input', () => {
          const q = filterInput.value.trim().toLowerCase()
          const catVisible = new Map<string, number>()
          let visibleTotal = 0

          items.forEach(({ li, cat }) => {
            const match = !q || (li.textContent || '').toLowerCase().includes(q)
            li.hidden = !match
            if (match) {
              visibleTotal++
              catVisible.set(cat, (catVisible.get(cat) ?? 0) + 1)
            }
          })

          catHeads.forEach(({ li, cat }) => {
            li.hidden = (catVisible.get(cat) ?? 0) === 0
          })

          noMatch.hidden = visibleTotal > 0
        })

        this.append(sidebar, viewer)
      })
      .catch(() => {
        this.textContent = 'PDF 清单加载失败。'
      })
  }
}

if (!customElements.get('pdf-viewer')) customElements.define('pdf-viewer', PdfViewer)
if (!customElements.get('html-viewer')) customElements.define('html-viewer', HtmlViewer)
if (!customElements.get('pdf-list')) customElements.define('pdf-list', PdfList)
