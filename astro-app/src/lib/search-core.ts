/**
 * Pure testable search algorithms shared between scripts/search.ts and tests/properties.test.mjs.
 */
export interface SearchEntry {
  t: string
  u: string
  d: string
  c: string
  dt?: string
}

export interface SearchHit extends SearchEntry {
  snippet?: string
}

export const MAX_SEARCH_RESULTS = 15

export function escapeHtmlCore(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) =>
    c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;'
  )
}

export function tokenize(text: string): string[] {
  const out: string[] = []
  const lower = text.toLowerCase()
  let i = 0
  while (i < lower.length) {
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
    } else if (/[a-z0-9]/.test(lower[i])) {
      let j = i
      while (j < lower.length && /[a-z0-9]/.test(lower[j])) j++
      out.push(lower.slice(i, j))
      i = j
    } else i++
  }
  return out
}

export function highlight(text: string, query: string): string {
  const safe = escapeHtmlCore(text)
  const q = query.trim()
  if (!q) return safe
  const parts = Array.from(new Set([q, ...q.split(/\s+/).filter((p) => p.length >= 2)])).sort(
    (a, b) => b.length - a.length
  )
  if (!parts.length) return safe
  try {
    const re = new RegExp(`(${parts.map((p) => escapeHtmlCore(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
    return safe.replace(re, '<mark>$1</mark>')
  } catch {
    return safe
  }
}

export function scoreMeta(entry: SearchEntry, qLower: string, terms: string[]): number {
  const t = (entry.t || '').toLowerCase()
  const d = (entry.d || '').toLowerCase()
  const c = (entry.c || '').toLowerCase()
  const u = (entry.u || '').toLowerCase()
  if (t === qLower) return 1000
  if (t.startsWith(qLower)) return 520
  if (t.includes(qLower)) return 340
  if (terms.length > 1 && terms.every((term) => t.includes(term))) return 260
  if (d.includes(qLower)) return 160
  const combined = `${t} ${d} ${c} ${u}`
  if (terms.length > 0 && terms.every((term) => combined.includes(term))) return 120
  if (c.includes(qLower)) return 60
  return 0
}

export function collectMetaHits(items: SearchEntry[], q: string, category: string, max = MAX_SEARCH_RESULTS): SearchHit[] {
  const qLower = q.toLowerCase()
  const terms = qLower.split(/\s+/).filter(Boolean)
  const filtered = category ? items.filter((e) => e.c === category) : items
  return filtered
    .map((entry) => ({ entry, s: scoreMeta(entry, qLower, terms) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, max)
    .map((x) => x.entry)
}

export function makeSnippet(rawLine: string, lowerLine: string, terms: string[]): string {
  let pos = -1
  for (const term of terms) {
    const idx = lowerLine.indexOf(term)
    if (idx >= 0 && (pos < 0 || idx < pos)) pos = idx
  }
  if (pos < 0) return rawLine.slice(0, 120)
  const start = Math.max(0, pos - 32)
  const end = Math.min(rawLine.length, pos + 92)
  return `${start > 0 ? '…' : ''}${rawLine.slice(start, end).trim()}${end < rawLine.length ? '…' : ''}`
}
