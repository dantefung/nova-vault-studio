/**
 * 交互式大表格增强器（>=12 行加筛选与排序，>=20 行默认限高滚动 + 展开全表）
 */
import { el } from './dom.ts'

const MIN_ENHANCE_ROWS = 12
const CAP_ROWS_THRESHOLD = 20

function parseNumeric(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '').replace(/%$/, '')
  if (!cleaned || !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleaned)) return null
  const num = Number(cleaned)
  return Number.isFinite(num) ? num : null
}

function enhanceTable(wrap: HTMLElement) {
  if (wrap.dataset.vpTableReady === '1') return
  const table = wrap.querySelector<HTMLTableElement>('table')
  const thead = table?.tHead
  const tbody = table?.tBodies[0]
  if (!table || !thead || !tbody) return
  const headers = Array.from(thead.querySelectorAll<HTMLTableCellElement>('tr th'))
  const originalRows = Array.from(tbody.querySelectorAll<HTMLTableRowElement>(':scope > tr'))
  const total = originalRows.length
  if (!headers.length || total < MIN_ENHANCE_ROWS || !wrap.parentNode) return

  wrap.dataset.vpTableReady = '1'
  wrap.classList.add('is-enhanced')

  const input = el('input', {
    type: 'search', class: 'vp-table-filter-input',
    placeholder: `筛选本表（共 ${total.toLocaleString('zh-CN')} 行）…`,
    'aria-label': '筛选表格内容', autocomplete: 'off', spellcheck: 'false',
  })
  input.spellcheck = false
  const clearBtn = el('button', { type: 'button', class: 'vp-table-filter-clear', 'aria-label': '清空表格筛选', text: '×', hidden: true })
  const countEl = el('span', { class: 'vp-table-count', 'aria-live': 'polite', text: `共 ${total.toLocaleString('zh-CN')} 行` })
  let expandBtn: HTMLButtonElement | null = null
  if (total >= CAP_ROWS_THRESHOLD) {
    wrap.classList.add('is-capped')
    expandBtn = el('button', {
      type: 'button', class: 'vp-table-expand-btn', 'aria-expanded': 'false', text: '展开全表',
      on: {
        click: () => {
          const expanded = !wrap.classList.toggle('is-capped')
          expandBtn!.setAttribute('aria-expanded', String(expanded))
          expandBtn!.textContent = expanded ? '收起视图' : '展开全表'
        },
      },
    })
  }
  const box = el('div', { class: 'vp-table-box' }, el('div', { class: 'vp-table-toolbar' }, el('div', { class: 'vp-table-filter-wrap' }, input, clearBtn), countEl, expandBtn))
  wrap.parentNode.insertBefore(box, wrap)
  box.appendChild(wrap)

  const rowMetas = originalRows.map((tr, origIdx) => ({ tr, text: (tr.textContent || '').toLowerCase(), origIdx }))
  const emptyRow = el('tr', { class: 'vp-table-empty-row', hidden: true }, el('td', { colSpan: headers.length, text: '没有匹配的表格记录' }))
  tbody.appendChild(emptyRow)

  const applyFilter = () => {
    const raw = input.value.trim().toLowerCase()
    clearBtn.hidden = !raw
    const terms = raw ? raw.split(/\s+/).filter(Boolean) : []
    let shown = 0
    for (const m of rowMetas) {
      const hit = !terms.length || terms.every((t) => m.text.includes(t))
      m.tr.hidden = !hit
      if (hit) shown++
    }
    emptyRow.hidden = shown > 0
    countEl.textContent = terms.length ? `匹配 ${shown.toLocaleString('zh-CN')} / ${total.toLocaleString('zh-CN')} 行` : `共 ${total.toLocaleString('zh-CN')} 行`
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => { if (timer) clearTimeout(timer); timer = setTimeout(applyFilter, 80) })
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape' && input.value) { e.stopPropagation(); input.value = ''; applyFilter() } })
  clearBtn.addEventListener('click', () => { input.value = ''; applyFilter(); input.focus() })

  headers.forEach((th, colIdx) => {
    th.tabIndex = 0; th.setAttribute('role', 'button'); th.setAttribute('aria-sort', 'none')
    th.classList.add('vp-table-sortable')
    const toggleSort = () => {
      const cur = th.getAttribute('aria-sort')
      const next: 'ascending' | 'descending' | 'none' = cur === 'ascending' ? 'descending' : cur === 'descending' ? 'none' : 'ascending'
      headers.forEach((o) => { if (o !== th) o.setAttribute('aria-sort', 'none') })
      th.setAttribute('aria-sort', next)
      const sorted = [...rowMetas]
      if (next === 'none') sorted.sort((a, b) => a.origIdx - b.origIdx)
      else {
        const sign = next === 'ascending' ? 1 : -1
        sorted.sort((a, b) => {
          const at = (a.tr.cells[colIdx]?.textContent || '').trim()
          const bt = (b.tr.cells[colIdx]?.textContent || '').trim()
          const an = parseNumeric(at)
          const bn = parseNumeric(bt)
          return an !== null && bn !== null ? (an - bn) * sign : at.localeCompare(bt, 'zh-Hans-CN', { numeric: true }) * sign
        })
      }
      const frag = document.createDocumentFragment()
      sorted.forEach((m) => frag.appendChild(m.tr))
      frag.appendChild(emptyRow)
      tbody.appendChild(frag)
    }
    th.addEventListener('click', toggleSort)
    th.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleSort() } })
  })
}

export const initTableEnhancer = () => {
  if (typeof document !== 'undefined') document.querySelectorAll<HTMLElement>('.vp-doc-content .vp-table-wrap').forEach(enhanceTable)
}

const w = window as any
if (!w.__vpTableEnhancerBound) {
  w.__vpTableEnhancerBound = true
  document.addEventListener('astro:page-load', initTableEnhancer)
}
initTableEnhancer()
