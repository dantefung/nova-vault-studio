/**
 * normalize-dates.mjs
 *
 * 仅读文件头 512 字节快速规范 frontmatter date（中文/斜杠日期 → ISO YYYY-MM-DD）。
 * 幂等：已经是合法 ISO 的文档不会触发全量读取或写入。
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const CONTENT_ROOT = path.join(ROOT, 'docs/md')
const HEAD_BYTES = 512
const headBuf = Buffer.allocUnsafe(HEAD_BYTES)
const pad = (n) => String(n).padStart(2, '0')

export function normalizeDate(value) {
  if (typeof value !== 'string') return null
  const v = value.trim().replace(/^["']|["']$/g, '').trim()
  if (!v) return null

  const isoMatch = v.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (isoMatch) {
    const d = new Date(`${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}T00:00:00Z`)
    if (!Number.isNaN(d.getTime())) return null
    return null
  }

  const cn = v.match(/^(\d{4})年(?:(\d{1,2})月)?(?:(\d{1,2})日)?(?:\s*(\d{1,2}):(\d{2}))?/)
  if (cn) {
    const year = Number(cn[1])
    const month = cn[2] ? Number(cn[2]) : 1
    const day = cn[3] ? Number(cn[3]) : 1
    const hh = cn[4] ? Number(cn[4]) : 0
    const mm = cn[5] ? Number(cn[5]) : 0
    if (month < 1 || month > 12 || day < 1 || day > 31 || hh > 23 || mm > 59) return null
    const base = `${year}-${pad(month)}-${pad(day)}`
    return cn[4] ? `${base} ${pad(hh)}:${pad(mm)}` : base
  }

  const parsed = new Date(v)
  if (Number.isNaN(parsed.getTime())) return null
  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`
}

function readHead(fullPath) {
  const fd = fs.openSync(fullPath, 'r')
  try {
    const n = fs.readSync(fd, headBuf, 0, HEAD_BYTES, 0)
    return headBuf.toString('utf8', 0, n)
  } finally {
    fs.closeSync(fd)
  }
}

export function runNormalizeDates() {
  if (!fs.existsSync(CONTENT_ROOT)) {
    console.error('[normalize-dates] 找不到 docs/md，跳过')
    process.exit(1)
  }
  let changed = 0
  let checked = 0

  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!entry.name.endsWith('.md')) continue

      const head = readHead(full).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
      if (!head.startsWith('---\n')) continue
      const closeIdx = head.indexOf('\n---', 4)
      const fmSlice = closeIdx >= 0 ? head.slice(4, closeIdx) : head.slice(4)
      checked++
      const dm = fmSlice.match(/^(date:\s*)(.*)$/m)
      if (!dm) continue
      const normalizedDate = normalizeDate(dm[2])
      if (!normalizedDate) continue

      const raw = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n')
      const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n/)
      if (!fmMatch) continue
      const nextFm = fmMatch[1].replace(/^(date:\s*)(.*)$/m, `$1"${normalizedDate}"`)
      fs.writeFileSync(full, `---\n${nextFm}\n---\n${raw.slice(fmMatch[0].length)}`, 'utf8')
      changed++
      if (changed <= 5) console.log(`  ${path.relative(ROOT, full)}: ${dm[2].trim()} -> "${normalizedDate}"`)
    }
  }

  walk(CONTENT_ROOT)
  console.log(`[normalize-dates] 检查 ${checked} 篇，改写 ${changed} 篇 date 字段`)
  return { checked, changed }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runNormalizeDates()
}
