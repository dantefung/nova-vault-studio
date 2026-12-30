/**
 * Pure highlight anchoring & selection-bar scroll guard helpers (DOM-free for Node tests).
 */

export const SCROLL_HIDE_THRESHOLD = 4

export function shouldHideSelectionBarOnScroll(shownY: number, currentY: number): boolean {
  return Math.abs(currentY - shownY) > SCROLL_HIDE_THRESHOLD
}

export function locateHighlightOffset(
  full: string,
  text: string,
  prefix = '',
  suffix = ''
): { start: number; end: number } | null {
  if (!text) return null
  if (prefix || suffix) {
    if (prefix && suffix) {
      const exactIdx = full.indexOf(`${prefix}${text}${suffix}`)
      if (exactIdx >= 0) {
        const start = exactIdx + prefix.length
        return { start, end: start + text.length }
      }
    }
    if (prefix) {
      const pIdx = full.indexOf(`${prefix}${text}`)
      if (pIdx >= 0) {
        const start = pIdx + prefix.length
        return { start, end: start + text.length }
      }
    }
    if (suffix) {
      const sIdx = full.indexOf(`${text}${suffix}`)
      if (sIdx >= 0) return { start: sIdx, end: sIdx + text.length }
    }
  }
  const first = full.indexOf(text)
  return first >= 0 ? { start: first, end: first + text.length } : null
}
