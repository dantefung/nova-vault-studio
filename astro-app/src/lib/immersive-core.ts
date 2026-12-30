/**
 * Pure immersive auto-scroll speed parsing shared with scripts/immersive.ts & property tests.
 * Guards against the Round 6 regression where Number(null) === 0 silently selected "慢" instead of "中".
 */
export const IMMERSIVE_SPEEDS = [
  { label: '慢', px: 18 },
  { label: '中', px: 32 },
  { label: '快', px: 52 },
] as const

export function parseSpeedIdx(raw: string | null | undefined): number {
  if (raw === null || raw === undefined || raw.trim() === '') return 1
  const v = Number(raw)
  return Number.isInteger(v) && v >= 0 && v < IMMERSIVE_SPEEDS.length ? v : 1
}
