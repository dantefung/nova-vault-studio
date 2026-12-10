/**
 * 站内搜索
 *
 * 索引由 scripts/build-astro-search-index.mjs 在构建期生成：
 *   - search-index.json      元数据（标题 / 链接 / 摘要 / 分类），~0.6MB
 *   - search-body.{n}.json   正文纯文本（每 500 条一个段），按需加载
 *
 * 匹配策略（与用户直觉一致）：
 *   1. 元数据匹配：标题 / 摘要 / 分类做子串匹配，快，先出结果
 *   2. 正文匹配：查询拆成词元（中文 bigram + 英文词），逐段 AND 匹配，
 *      命中「记忆 跨会话」这种多词短语，不需要用户猜对分词边界
 */

interface SearchEntry {
  /** title */
  t: string
  /** url */
  u: string
  /** description */
  d: string
  /** category */
  c: string
}

const BODY_SEG = 500

let cache: SearchEntry[] | null = null
let loading: Promise<SearchEntry[]> | null = null

const bodySegCache = new Map<number, Promise<string>>()

function loadIndex(): Promise<SearchEntry[]> {
  if (cache) return Promise.resolve(cache)
  if (!loading) {
    loading = fetch('/search-index.json')
      .then((r) => r.json())
      .then((data: SearchEntry[]) => {
        cache = data
        return data
      })
      .catch(() => [] as SearchEntry[])
  }
  return loading
}

/** 按需加载正文段（每 500 条一个文件） */
function loadBodySegment(segIdx: number): Promise<string> {
  const cached = bodySegCache.get(segIdx)
  if (cached) return cached
  const p = fetch(`/search-body.${String(segIdx).padStart(3, '0')}.json`)
    .then((r) => r.json())
    .then((s: string) => s)
    .catch(() => '')
  bodySegCache.set(segIdx, p)
  return p
}

/** 查询分词：中文按确定性 bigram，英文/数字按词，与构建脚本一致 */
function tokenize(text: string): string[] {
  const out: string[] = []
  const lower = text.toLowerCase()
  let i = 0
  while (i < lower.length) {
    const ch = lower[i]
    const code = lower.charCodeAt(i)
    if ((code >= 0x3400 && code <= 0x9fff) || (code >= 0x3040 && code <= 0x30ff)) {
      let j = i
      while (j < lower.length) {
        const c = lower.charCodeAt(j)
        if (!((c >= 0x3400 && c <= 0x9fff) || (c >= 0x3040 && c <= 0x30ff))) break
        j++
      }
      const run = lower.slice(i, j)
      for (let k = 0; k + 1 < run.length; k++) out.push(run.slice(k, k + 2))
      if (run.length === 1) out.push(run)
      i = j
    } else if (/[a-z0-9]/.test(ch)) {
      let j = i
      while (j < lower.length && /[a-z0-9]/.test(lower[j])) j++
      out.push(lower.slice(i, j))
      i = j
    } else {
      i++
    }
  }
  return out
}

/** 打分：标题命中权重最高，其次摘要，再次分类，正文命中最低 */
function score(entry: SearchEntry, query: string): number {
  const q = query.toLowerCase()
  const t = entry.t.toLowerCase()
  const d = entry.d.toLowerCase()

  if (t === q) return 1000
  if (t.startsWith(q)) return 500
  if (t.includes(q)) return 300
  if (d.includes(q)) return 100
  if (entry.c.toLowerCase().includes(q)) return 50
  return 0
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

function highlight(text: string, query: string): string {
  const safe = escapeHtml(text)
  if (!query) return safe
  const idx = safe.toLowerCase().indexOf(query.toLowerCase())
  if (idx < 0) return safe
  return `${safe.slice(0, idx)}<mark>${safe.slice(idx, idx + query.length)}</mark>${safe.slice(idx + query.length)}`
}

export function initSearch(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('.vp-search-input')
  const results = root.querySelector<HTMLElement>('.vp-search-results')
  if (!input || !results) return

  let items: SearchEntry[] = []
  let ready = false

  const render = async (query: string) => {
    if (!query.trim()) {
      results.hidden = true
      results.innerHTML = ''
      return
    }
    const q = query.trim()

    // 1. 元数据匹配（标题 / 摘要 / 分类）
    const metaHits = items
      .map((entry, i) => ({ entry, i, s: score(entry, q) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)

    // 2. 正文 token 匹配（元数据没命中时才做，省流量）
    let bodyHits: Array<{ entry: SearchEntry; i: number; s: number }> = []
    if (metaHits.length === 0) {
      const tokens = [...new Set(tokenize(q))]
      if (tokens.length) {
        // 并发加载全部正文段（串行时 30MB 要逐段拉，用户等不及）
        const segCount = Math.ceil(items.length / BODY_SEG)
        const segs = await Promise.all(
          Array.from({ length: segCount }, (_, i) => loadBodySegment(i))
        )
        const hits: number[] = []
        for (let segIdx = 0; segIdx < segCount; segIdx++) {
          const segText = segs[segIdx]
          if (!segText) continue
          const lines = segText.split('\n')
          const start = segIdx * BODY_SEG
          for (let local = 0; local < lines.length; local++) {
            const line = lines[local]
            if (!line) continue
            // 逐 token AND 匹配
            let allMatch = true
            for (const tok of tokens) {
              if (!line.includes(tok)) {
                allMatch = false
                break
              }
            }
            if (allMatch) hits.push(start + local)
          }
        }
        bodyHits = hits.map((i) => ({ entry: items[i], i, s: 10 }))
      }
    }

    // 合并结果（元数据优先，正文兜底）
    const hits = [...metaHits, ...bodyHits].slice(0, 12)

    if (!hits.length) {
      results.innerHTML = '<p class="vp-search-empty">没有匹配的结果</p>'
      results.hidden = false
      return
    }

    results.innerHTML = hits
      .map(
        ({ entry }) => `
        <a class="vp-search-item" href="${entry.u}">
          <span class="vp-search-item-title">${highlight(entry.t, q)}</span>
          <span class="vp-search-item-desc">${highlight(entry.d.slice(0, 120), q)}</span>
        </a>`
      )
      .join('')
    results.hidden = false
  }

  const ensureIndex = async () => {
    if (ready) return
    items = await loadIndex()
    ready = true
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(async () => {
      await ensureIndex()
      render(input.value)
    }, 120)
  })

  input.addEventListener('focus', async () => {
    await ensureIndex()
    if (input.value.trim()) render(input.value)
  })

  document.addEventListener('click', (e) => {
    if (!root.contains(e.target as Node)) {
      results.hidden = true
    }
  })

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      results.hidden = true
      input.blur()
    }
  })
}
