/**
 * copy-assets.mjs
 *
 * 将 docs/md 与 docs/public 的静态资源同步到目标目录：
 *   - 优先复用 scripts/build-astro-indexes.mjs 产出的 direct-pdfs.json，免二次扫描 5,100+ 篇文档
 *   - 同分区优先使用硬链接（fs.linkSync）零拷贝直写，跨分区/权限限制自动回退 fs.copyFileSync
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs/md')
const PUBLIC_SRC = path.join(ROOT, 'docs/public')
const ASTRO_DIR = path.join(ROOT, 'astro-app')
const DIRECT_PDFS_JSON = path.join(ASTRO_DIR, 'src/generated/direct-pdfs.json')
const LIMIT = 25 * 1024 * 1024

const args = process.argv.slice(2)
const getArg = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const hasFlag = (name) => args.includes(`--${name}`)

const TARGET = getArg('target', 'public')
const PDF_MODE = getArg('pdf', TARGET === 'dist' ? 'skip' : 'keep')
const FORCE = hasFlag('force')

if (!['public', 'dist'].includes(TARGET)) {
  console.error(`[copy-assets] --target 只能是 public 或 dist，收到：${TARGET}`)
  process.exit(1)
}
if (!['keep', 'skip'].includes(PDF_MODE)) {
  console.error(`[copy-assets] --pdf 只能是 keep 或 skip，收到：${PDF_MODE}`)
  process.exit(1)
}

const DEST = TARGET === 'dist' ? path.join(ASTRO_DIR, 'dist') : path.join(ASTRO_DIR, 'public')
const MD_DEST = path.join(DEST, 'md')
const COPY_EXT = new Set([
  '.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif', '.awebp', '.ico',
  '.pdf', '.mp4', '.webm', '.mov', '.mp3', '.wav', '.json', '.txt', '.csv',
])

function loadDirectLinkedPdfs() {
  if (fs.existsSync(DIRECT_PDFS_JSON)) {
    try {
      const list = JSON.parse(fs.readFileSync(DIRECT_PDFS_JSON, 'utf8'))
      if (Array.isArray(list)) return new Set(list)
    } catch {}
  }
  const found = new Set()
  const scan = (dir, rel = '') => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue
      const full = path.join(dir, entry.name)
      const relPath = rel ? path.join(rel, entry.name) : entry.name
      if (entry.isDirectory()) scan(full, relPath)
      else if (entry.name.endsWith('.md')) {
        const body = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n')
        const dirOf = path.dirname(relPath)
        for (const m of body.matchAll(/\]\(((?:\.{1,2}\/)?[^)\s#:]*?\.pdf)(#[^)]*)?\)/g)) {
          const out = []
          for (const s of `${dirOf}/${m[1]}`.split('/')) {
            if (!s || s === '.') continue
            if (s === '..') out.pop()
            else out.push(s)
          }
          found.add(out.join('/'))
        }
      }
    }
  }
  scan(SRC)
  return found
}

let linked = 0
let copied = 0
let skipped = 0
let pdfSkipped = 0
let bytes = 0
const oversized = []
const dirsMade = new Set()

function ensureDir(dir) {
  if (dirsMade.has(dir)) return
  fs.mkdirSync(dir, { recursive: true })
  dirsMade.add(dir)
}

function linkOrCopy(src, dest, srcStat) {
  ensureDir(path.dirname(dest))
  let destStat = null
  try {
    destStat = fs.statSync(dest)
  } catch {}
  if (!FORCE && destStat) {
    if (destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
      skipped++
      return
    }
    if (destStat.size === srcStat.size && destStat.mtimeMs >= srcStat.mtimeMs) {
      skipped++
      return
    }
  }
  if (destStat) {
    try {
      fs.unlinkSync(dest)
    } catch {}
  }
  try {
    fs.linkSync(src, dest)
    linked++
  } catch (err) {
    if (err?.code === 'EXDEV' || err?.code === 'EPERM' || err?.code === 'EMLINK' || err?.code === 'EACCES') {
      fs.copyFileSync(src, dest)
      copied++
    } else {
      throw err
    }
  }
  bytes += srcStat.size
}

const DIRECT_LINKED_PDFS = loadDirectLinkedPdfs()

function walk(dir, destRoot, rel = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const full = path.join(dir, entry.name)
    const relPath = rel ? path.join(rel, entry.name) : entry.name
    if (entry.isDirectory()) {
      walk(full, destRoot, relPath)
      continue
    }
    const ext = path.extname(entry.name).toLowerCase()
    if (!COPY_EXT.has(ext)) continue
    if (ext === '.pdf' && PDF_MODE === 'skip' && !DIRECT_LINKED_PDFS.has(relPath)) {
      pdfSkipped++
      continue
    }
    const srcStat = fs.statSync(full)
    const dest = path.join(destRoot, relPath)
    linkOrCopy(full, dest, srcStat)
    if (srcStat.size > LIMIT) oversized.push({ path: path.relative(ROOT, dest), size: srcStat.size })
  }
}

function copyPublicTree(srcDir, destDir) {
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const full = path.join(srcDir, entry.name)
    const dest = path.join(destDir, entry.name)
    if (entry.isDirectory()) copyPublicTree(full, dest)
    else {
      const srcStat = fs.statSync(full)
      linkOrCopy(full, dest, srcStat)
      if (srcStat.size > LIMIT) oversized.push({ path: path.relative(ROOT, dest), size: srcStat.size })
    }
  }
}

if (!fs.existsSync(SRC)) {
  console.error('[copy-assets] 找不到 docs/md，跳过')
  process.exit(1)
}
if (TARGET === 'dist' && !fs.existsSync(path.join(ASTRO_DIR, 'dist'))) {
  console.error('[copy-assets] dist/ 还不存在（需要在 astro build 之后执行）')
  process.exit(1)
}

ensureDir(DEST)
walk(SRC, MD_DEST)
if (fs.existsSync(PUBLIC_SRC)) copyPublicTree(PUBLIC_SRC, DEST)

const mb = (bytes / 1024 / 1024).toFixed(1)
const pdfNote = PDF_MODE === 'skip' ? `，跳过 ${pdfSkipped} 个仅经 repo-path 引用（生产走 GitHub Raw）的 PDF` : ''
console.log(
  `[copy-assets] target=${TARGET} pdf=${PDF_MODE}：硬链 ${linked} + 复制 ${copied} 个文件（${mb} MB），跳过 ${skipped} 个${pdfNote}`
)
if (DIRECT_LINKED_PDFS.size) {
  const existing = [...DIRECT_LINKED_PDFS].filter((p) => fs.existsSync(path.join(SRC, p)))
  const missing = DIRECT_LINKED_PDFS.size - existing.length
  console.log(`[copy-assets] 保留 ${existing.length} 个被正文直接链接的 PDF${missing ? `（另有 ${missing} 个目标不存在）` : ''}`)
}
if (oversized.length) {
  const list = oversized.map((f) => `  ${(f.size / 1024 / 1024).toFixed(1)} MiB  ${f.path}`).join('\n')
  if (TARGET === 'dist') {
    console.error(`[copy-assets] 以下文件超过 Cloudflare 单文件上限 25 MiB：\n${list}`)
    process.exit(1)
  }
  console.warn(`[copy-assets] 以下文件超过 25 MiB（仅 dev 本地副本）：\n${list}`)
}
