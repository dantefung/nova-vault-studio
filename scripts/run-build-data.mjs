/**
 * run-build-data.mjs
 *
 * 并行编排 Astro prebuild 数据生成管线：
 *   1. clean-public.mjs + normalize-dates.mjs（串行前置）
 *   2. build-blog-index.js / build-astro-indexes.mjs / build-resource-nav.js --all（并行）
 *   3. build-astro-nav.mjs（读取最新 resource-nav.json）
 */

import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

function runNode(script, args = []) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(ROOT, 'scripts', script), ...args], {
      cwd: ROOT,
      stdio: 'inherit',
    })
    child.on('error', reject)
    child.on('exit', (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${script} exited with code ${code}`))
    })
  })
}

const t0 = performance.now()
await Promise.all([runNode('clean-public.mjs'), runNode('normalize-dates.mjs')])
await Promise.all([
  runNode('build-blog-index.js'),
  runNode('build-astro-indexes.mjs'),
  runNode('build-resource-nav.js', ['--all']),
  runNode('build-poteto-prompts.mjs'),
])
await runNode('build-astro-nav.mjs')
console.log(`[run-build-data] done in ${Math.round(performance.now() - t0)} ms`)
