/**
 * 交互式大表格增强器
 *
 * - 针对 >= 12 行的 Markdown 表格自动挂载筛选工具栏、实时匹配计数与列排序。
 * - >= 20 行默认限高滚动（max-height: 68vh）+ 吸顶表头 +「展开全表 / 收起视图」切换。
 * - 预缓存小写行文本，1,299 行大表筛选耗时 <5ms。
 * - 兼容 Astro View Transitions（astro:page-load 幂等扫描）。
 */

interface RowMeta {
  tr: HTMLTableRowElement
  text: string
  origIdx: number
}

const MIN_ENHANCE_ROWS = 12
const CAP_ROWS_THRESHOLD = 20

function parseNumericValue(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '').replace(/%$/, '')
  if (!cleaned || !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleaned)) return null
  const num = Number(cleaned)
  return Number.isFinite(num) ? num : null
}

function enhanceTable(wrap: HTMLElement) {
  if (wrap.dataset.vpTableReady === '1') return
  const table = wrap.querySelector<HTMLTableElement>('table')
  if (!table) return

  const thead = table.tHead
  const tbody = table.tBodies[0]
  if (!thead || !tbody) return

  const headers = Array.from(thead.querySelectorAll<HTMLTableCellElement>('tr th'))
  if (!headers.length) return

  const originalRows = Array.from(tbody.querySelectorAll<HTMLTableRowElement>(':scope > tr'))
  const total = originalRows.length
  if (total < MIN_ENHANCE_ROWS) return

  wrap.dataset.vpTableReady = '1'
  wrap.classList.add('is-enhanced')

  const parent = wrap.parentNode
  if (!parent) return

  const box = document.createElement('div')
  box.className = 'vp-table-box'
  parent.insertBefore(box, wrap)

  const toolbar = document.createElement('div')
  toolbar.className = 'vp-table-toolbar'

  const filterWrap = document.createElement('div')
  filterWrap.className = 'vp-table-filter-wrap'

  const input = document.createElement('input')
  input.type = 'search'
  input.className = 'vp-table-filter-input'
  input.placeholder = `筛选本表（共 ${total.toLocaleString('zh-CN')} 行）…`
  input.setAttribute('aria-label', '筛选表格内容')
  input.autocomplete = 'off'
  input.spellcheck = false

  const clearBtn = document.createElement('button')
  clearBtn.type = 'button'
  clearBtn.className = 'vp-table-filter-clear'
  clearBtn.setAttribute('aria-label', '清空表格筛选')
  clearBtn.textContent = '×'
  clearBtn.hidden = true

  filterWrap.append(input, clearBtn)

  const countEl = document.createElement('span')
  countEl.className = 'vp-table-count'
  countEl.setAttribute('aria-live', 'polite')
  countEl.textContent = `共 ${total.toLocaleString('zh-CN')} 行`

  toolbar.append(filterWrap, countEl)

  let expandBtn: HTMLButtonElement | null = null
  if (total >= CAP_ROWS_THRESHOLD) {
    wrap.classList.add('is-capped')
    expandBtn = document.createElement('button')
    expandBtn.type = 'button'
    expandBtn.className = 'vp-table-expand-btn'
    expandBtn.setAttribute('aria-expanded', 'false')
    expandBtn.textContent = '展开全表'
    expandBtn.addEventListener('click', () => {
      const capped = wrap.classList.toggle('is-capped')
      const expanded = !capped
      expandBtn!.setAttribute('aria-expanded', String(expanded))
      expandBtn!.textContent = expanded ? '收起视图' : '展开全表'
    })
    toolbar.appendChild(expandBtn)
  }

  box.append(toolbar, wrap)

  const rowMetas: RowMeta[] = originalRows.map((tr, origIdx) => ({
    tr,
    text: (tr.textContent || '').toLowerCase(),
    origIdx,
  }))

  const emptyRow = document.createElement('tr')
  emptyRow.className = 'vp-table-empty-row'
  emptyRow.hidden = true
  const emptyCell = document.createElement('td')
  emptyCell.colSpan = headers.length
  emptyCell.textContent = '没有匹配的表格记录'
  emptyRow.appendChild(emptyCell)
  tbody.appendChild(emptyRow)

  const applyFilter = () => {
    const raw = input.value.trim().toLowerCase()
    clearBtn.hidden = !raw
    const terms = raw ? raw.split(/\s+/).filter(Boolean) : []
    let shown = 0

    for (let i = 0; i < rowMetas.length; i++) {
      const meta = rowMetas[i]
      const match = !terms.length || terms.every((term) => meta.text.includes(term))
      meta.tr.hidden = !match
      if (match) shown++
    }

    emptyRow.hidden = shown > 0
    countEl.textContent = terms.length
      ? `匹配 ${shown.toLocaleString('zh-CN')} / ${total.toLocaleString('zh-CN')} 行`
      : `共 ${total.toLocaleString('zh-CN')} 行`
  }

  let filterTimer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => {
    if (filterTimer) clearTimeout(filterTimer)
    filterTimer = setTimeout(applyFilter, 80)
  })

  clearBtn.addEventListener('click', () => {
    input.value = ''
    applyFilter()
    input.focus()
  })

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value) {
      e.stopPropagation()
      input.value = ''
      applyFilter()
    }
  })

  // 列排序
  const sortRows = (colIdx: number, dir: 'ascending' | 'descending' | 'none') => {
    const sorted = [...rowMetas]
    if (dir === 'none') {
      sorted.sort((a, b) => a.origIdx - b.origIdx)
    } else {
      const sign = dir === 'ascending' ? 1 : -1
      sorted.sort((a, b) => {
        const aText = (a.tr.cells[colIdx]?.textContent || '').trim()
        const bText = (b.tr.cells[colIdx]?.textContent || '').trim()
        const aNum = parseNumericValue(aText)
        const bNum = parseNumericValue(bText)
        if (aNum !== null && bNum !== null) {
          return (aNum - bNum) * sign
        }
        return aText.localeCompare(bText, 'zh-Hans-CN', { numeric: true }) * sign
      })
    }

    const frag = document.createDocumentFragment()
    for (let i = 0; i < sorted.length; i++) {
      frag.appendChild(sorted[i].tr)
    }
    frag.appendChild(emptyRow)
    tbody.appendChild(frag)
  }

  headers.forEach((th, colIdx) => {
    th.tabIndex = 0
    th.setAttribute('role', 'button')
    th.setAttribute('aria-sort', 'none')
    th.classList.add('vp-table-sortable')

    const toggleSort = () => {
      const cur = th.getAttribute('aria-sort')
      const next: 'ascending' | 'descending' | 'none' =
        cur === 'ascending' ? 'descending' : cur === 'descending' ? 'none' : 'ascending'

      headers.forEach((other) => {
        if (other !== th) other.setAttribute('aria-sort', 'none')
      })
      th.setAttribute('aria-sort', next)
      sortRows(colIdx, next)
    }

    th.addEventListener('click', toggleSort)
    th.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        toggleSort()
      }
    })
  })
}

export function initTableEnhancer() {
  if (typeof document === 'undefined') return
  const wraps = document.querySelectorAll<HTMLElement>('.vp-doc-content .vp-table-wrap')
  wraps.forEach(enhanceTable)
}

const w = window as any
if (!w.__vpTableEnhancerBound) {
  w.__vpTableEnhancerBound = true
  document.addEventListener('astro:page-load', initTableEnhancer)
}

initTableEnhancer()
