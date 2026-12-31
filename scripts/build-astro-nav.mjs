/**
 * build-astro-nav.mjs
 *
 * 在 Astro 构建前生成 6 大支柱 Mega-Menu 顶部导航与 enriched 侧边栏数据（astro-app/src/generated/nav.json）。
 * 侧边栏树生成继续复用 scripts/lib/sidebar-core.mjs，避免与 VitePress 漂移。
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  generateSidebar,
  generateBookNavItems,
  generateSidebarMappingForSubdirectories,
} from './lib/sidebar-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'astro-app/src/generated')
const OUT_FILE = path.join(OUT_DIR, 'nav.json')
const SIDEBAR_PUBLIC_DIR = path.join(ROOT, 'astro-app/public/sidebar')
const LARGE_SIDEBAR_THRESHOLD = 120

const EXCLUDED_DIRS = new Set(['images', '_quarantine', 'system-design-101'])

function countMdFiles(relDir) {
  const full = path.join(ROOT, relDir)
  if (!fs.existsSync(full)) return 0
  let total = 0
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue
      total += countMdFiles(path.join(relDir, entry.name))
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      total += 1
    }
  }
  return total
}

function countResourceLinks() {
  const resJson = path.join(OUT_DIR, 'resource-nav.json')
  if (fs.existsSync(resJson)) {
    try {
      const data = JSON.parse(fs.readFileSync(resJson, 'utf8'))
      const sum = (data.categories || []).reduce(
        (acc, c) => acc + (c.groups || []).reduce((s, g) => s + (g.items || []).length, 0),
        0
      )
      if (sum > 0) return sum
    } catch {}
  }
  const src = path.join(ROOT, 'docs/md/guide/ai/ai-programming-resources.md')
  if (!fs.existsSync(src)) return 0
  const txt = fs.readFileSync(src, 'utf8')
  const matches = txt.match(/^\s*[-*]\s+.*\[.+?\]\(https?:\/\//gm)
  return matches ? matches.length : 0
}

function countPotetoPrompts() {
  const json = path.join(ROOT, 'docs/.vitepress/generated/poteto-prompts.json')
  if (!fs.existsSync(json)) return 0
  try {
    const data = JSON.parse(fs.readFileSync(json, 'utf8'))
    return (data.prompts || []).length
  } catch {
    return 0
  }
}

function extractDocTitle(relPath) {
  const full = path.join(ROOT, relPath)
  if (!fs.existsSync(full)) return ''
  try {
    const content = fs.readFileSync(full, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
    const fm = content.match(/^---\n([\s\S]*?)\n---/)
    if (fm) {
      const m = fm[1].match(/^title:\s*["']?(.+?)["']?\s*$/m)
      if (m) return m[1].trim()
    }
    const h1 = content.match(/^#\s+(.+)$/m)
    if (h1) return h1[1].trim()
  } catch {}
  return ''
}

function linkExists(url) {
  if (!url) return false
  if (url === '/md/resources/' || url === '/md/blog/' || url === '/md/poteto-prompts/') return true
  const clean = url.replace(/^\/md\//, '').replace(/\/+$/, '')
  if (!clean) return false
  const asIndex = path.join(ROOT, 'docs/md', clean, 'index.md')
  const asFile = path.join(ROOT, 'docs/md', `${clean}.md`)
  return fs.existsSync(asIndex) || fs.existsSync(asFile)
}

function countItems(items) {
  let total = 0
  for (const item of items || []) {
    total += 1
    if (Array.isArray(item.items) && item.items.length > 0) {
      total += countItems(item.items)
    }
  }
  return total
}

function countLeaves(items) {
  let total = 0
  for (const item of items || []) {
    if (Array.isArray(item.items) && item.items.length > 0) {
      total += countLeaves(item.items)
    } else if (item?.link) {
      total += 1
    }
  }
  return total
}

function countGroups(items) {
  let total = 0
  for (const item of items || []) {
    if (Array.isArray(item.items) && item.items.length > 0) {
      total += 1 + countGroups(item.items)
    }
  }
  return total
}

const SECTION_TITLE_MAP = {
  '/md/guide/': '开发指南',
  '/md/wiki/': 'Wiki 知识库',
  '/md/wiki/concepts/': '核心概念',
  '/md/wiki/patterns/': '模式与方法论',
  '/md/wiki/products/': '产品与工具',
  '/md/wiki/sources/': '原始文档',
  '/md/wiki/summaries/': '精读摘要',
  '/md/wiki/comparisons/': '对比分析',
  '/md/wiki/entities/': '实体索引',
  '/md/wiki/journal/': '知识库日记',
  '/md/wiki/read-later/': '稍后读',
  '/md/books/': '书籍库',
  '/md/columns/': '深度专栏',
  '/md/business/': '商业分析',
  '/md/tutorial/': '实战教程',
  '/md/agi/': 'AGI 课程',
  '/md/slides/': 'Slides 演示文稿',
  '/md/sitelog/features/': '站点特性',
  '/md/sitelog/architecture/': '系统架构',
  '/md/sitelog/evolution/': '演进历程',
  '/md/sitelog/reference/': '站点参考',
  '/md/sitelog/dev-log/': '开发日志',
}

function resolveSectionTitle(key) {
  if (SECTION_TITLE_MAP[key]) return SECTION_TITLE_MAP[key]
  const rel = 'docs' + key.replace(/\/$/, '')
  const fromIndex = extractDocTitle(path.join(rel, 'index.md'))
  if (fromIndex) return fromIndex
  const seg = key.replace(/\/$/, '').split('/').pop() || '章节目录'
  return seg
}

// Wiki 分层总览（每个子层顶部带一份精简入口）
const wikiLayerLinks = [
  { text: '知识库总览', link: '/md/wiki/', desc: '全量索引与分层说明' },
  { text: '核心概念', link: '/md/wiki/concepts/', desc: 'AI、架构与认知概念卡', dir: 'docs/md/wiki/concepts' },
  { text: '模式与方法论', link: '/md/wiki/patterns/', desc: '可复用的工程与工作流模式', dir: 'docs/md/wiki/patterns' },
  { text: '产品与工具', link: '/md/wiki/products/', desc: '工具档案、定位与能力评估', dir: 'docs/md/wiki/products' },
  { text: '原始文档 (Sources)', link: '/md/wiki/sources/', desc: '深度采集的原文语料库', dir: 'docs/md/wiki/sources' },
  { text: '精读摘要 (Summaries)', link: '/md/wiki/summaries/', desc: '浓缩提炼的精华笔记', dir: 'docs/md/wiki/summaries' },
  { text: '对比分析', link: '/md/wiki/comparisons/', desc: '横向选型与方案权衡', dir: 'docs/md/wiki/comparisons' },
  { text: '实体索引 (Entities)', link: '/md/wiki/entities/', desc: '人物、项目与组织实体', dir: 'docs/md/wiki/entities' },
  { text: '日记', link: '/md/wiki/journal/', desc: '日常观察与阶段复盘', dir: 'docs/md/wiki/journal' },
  { text: '稍后读', link: '/md/wiki/read-later/', desc: '待消化书签与精选线索', dir: 'docs/md/wiki/read-later' },
]

const WIKI_LAYERS = [
  { key: '/md/wiki/concepts/', dir: 'docs/md/wiki/concepts', label: '核心概念' },
  { key: '/md/wiki/patterns/', dir: 'docs/md/wiki/patterns', label: '模式与方法论' },
  { key: '/md/wiki/products/', dir: 'docs/md/wiki/products', label: '产品与工具' },
  { key: '/md/wiki/sources/', dir: 'docs/md/wiki/sources', label: '原始文档 (Sources)' },
  { key: '/md/wiki/summaries/', dir: 'docs/md/wiki/summaries', label: '精读摘要 (Summaries)' },
  { key: '/md/wiki/comparisons/', dir: 'docs/md/wiki/comparisons', label: '对比分析' },
  { key: '/md/wiki/entities/', dir: 'docs/md/wiki/entities', label: '实体索引 (Entities)' },
  { key: '/md/wiki/journal/', dir: 'docs/md/wiki/journal', label: '日记' },
  { key: '/md/wiki/read-later/', dir: 'docs/md/wiki/read-later', label: '稍后读' },
]

const existingWikiLayerLinks = wikiLayerLinks
  .filter((item) => linkExists(item.link))
  .map(({ text, link }) => ({ text, link }))

const wikiSidebars = {}
for (const layer of WIKI_LAYERS) {
  if (!fs.existsSync(path.join(ROOT, layer.dir))) continue
  const layerItems = generateSidebar(layer.dir, layer.key)
  wikiSidebars[layer.key] = [
    {
      text: 'Wiki 知识库分层',
      collapsed: true,
      items: existingWikiLayerLinks,
    },
    {
      text: layer.label,
      collapsed: false,
      items: layerItems,
    },
  ]
}

const bookTree = generateBookNavItems('docs/md/books', '/md/books/')

const sidebar = {
  '/md/guide/': generateSidebar('docs/md/guide', '/md/guide/'),
  '/md/sitelog/features/': generateSidebar('docs/md/sitelog/features', '/md/sitelog/features/'),
  '/md/sitelog/architecture/': generateSidebar('docs/md/sitelog/architecture', '/md/sitelog/architecture/'),
  '/md/sitelog/evolution/': generateSidebar('docs/md/sitelog/evolution', '/md/sitelog/evolution/'),
  '/md/sitelog/reference/': generateSidebar('docs/md/sitelog/reference', '/md/sitelog/reference/'),
  '/md/sitelog/dev-log/': generateSidebar('docs/md/sitelog/dev-log', '/md/sitelog/dev-log/'),
  '/md/tutorial/': generateSidebar('docs/md/tutorial', '/md/tutorial/'),
  '/md/agi/': generateSidebar('docs/md/agi', '/md/agi/'),
  '/md/books/': bookTree,
  '/md/wiki/': [
    { text: 'Wiki 知识库分层', items: existingWikiLayerLinks },
  ],
  ...wikiSidebars,
  '/md/business/': generateSidebar('docs/md/business', '/md/business/'),
  '/md/columns/': generateSidebar('docs/md/columns', '/md/columns/'),
  '/md/slides/': generateSidebar('docs/md/slides', '/md/slides/'),
  ...generateSidebarMappingForSubdirectories('docs/md/books', '/md/books/'),
  ...generateSidebarMappingForSubdirectories('docs/md/tutorial', '/md/tutorial/'),
  ...generateSidebarMappingForSubdirectories('docs/md/agi', '/md/agi/'),
  ...generateSidebarMappingForSubdirectories('docs/md/business', '/md/business/'),
  ...generateSidebarMappingForSubdirectories('docs/md/columns', '/md/columns/'),
  ...generateSidebarMappingForSubdirectories('docs/md/slides', '/md/slides/'),
  ...generateSidebarMappingForSubdirectories('docs/md/wiki/journal', '/md/wiki/journal/'),
  ...generateSidebarMappingForSubdirectories('docs/md/wiki/read-later', '/md/wiki/read-later/'),
}

const wikiMenuItems = wikiLayerLinks
  .filter((item) => linkExists(item.link))
  .map((item) => ({
    text: item.text.replace(/\s*\([^)]+\)$/, ''),
    link: item.link,
    desc: item.desc,
    count: item.dir ? countMdFiles(item.dir) : countMdFiles('docs/md/wiki'),
  }))

const columnDefs = [
  { text: '专栏总览', link: '/md/columns/', desc: '全部深度专栏目录与导读', dir: 'docs/md/columns' },
  { text: 'Agentic Engineer', link: '/md/columns/agentic-engineer/', desc: 'Agent 架构、技能与项目记忆', dir: 'docs/md/columns/agentic-engineer' },
  { text: 'Vibe Coding', link: '/md/columns/vibe-coding/', desc: 'AI 协作开发工作流与实战', dir: 'docs/md/columns/vibe-coding' },
  { text: 'Vibe Coding CN', link: '/md/columns/vibe-coding-cn/', desc: '中文工程实践文档库', dir: 'docs/md/columns/vibe-coding-cn' },
  { text: 'Harness Engineering', link: '/md/columns/harness-engineering/', desc: '可验证的 Agent 驱动工程', dir: 'docs/md/columns/harness-engineering' },
  { text: 'Lenny 通讯', link: '/md/columns/lenny-newsletter/', desc: '产品增长与团队管理精选', dir: 'docs/md/columns/lenny-newsletter' },
  { text: '绘图指南', link: '/md/columns/drawing/', desc: 'SVG、UML、架构图与 AI 生图', dir: 'docs/md/columns/drawing' },
  { text: 'OPC 一人公司', link: '/md/columns/opc/', desc: '超级个体运营与杠杆策略', dir: 'docs/md/columns/opc' },
  { text: '投资专栏', link: '/md/columns/investment/', desc: '宏观研究与长期配置思考', dir: 'docs/md/columns/investment' },
  { text: 'SEO 建站', link: '/md/columns/indie-hub/seo/', desc: '出海关键词、外链与上站闭环', dir: 'docs/md/columns/indie-hub/seo' },
].filter((item) => linkExists(item.link))

const bookMenuItems = [
  {
    text: '书籍库总览',
    link: '/md/books/',
    count: countMdFiles('docs/md/books'),
  },
  ...bookTree
    .filter((item) => item.link && linkExists(item.link))
    .map((item) => ({
      text: item.text,
      link: item.link,
      count: countLeaves(item.items || []),
    })),
]

const guideGroupItems = [
  {
    label: '实践与课程',
    items: [
      { text: '快速上手指南', link: '/md/guide/getting-started', desc: '从基础配置到日常工作流', count: countMdFiles('docs/md/guide') },
      { text: '实战教程', link: '/md/tutorial/', desc: '按步骤落地的系统课程', count: countMdFiles('docs/md/tutorial') },
      { text: 'AGI 课程', link: '/md/agi/', desc: '智能体与前沿模型专题', count: countMdFiles('docs/md/agi') },
      { text: 'Claude Code 资源', link: '/md/guide/ai/claude-code-resources', desc: '命令、技能与高效配置索引' },
    ].filter((item) => linkExists(item.link)),
  },
  {
    label: '站点文档',
    items: [
      { text: '高级图表与特性', link: '/md/sitelog/features/charts', desc: 'Mermaid、Markmap 与 PDF 能力', count: countMdFiles('docs/md/sitelog/features') },
      { text: '系统架构', link: '/md/sitelog/architecture/core-principles', desc: '核心设计原则与目录规范', count: countMdFiles('docs/md/sitelog/architecture') },
      { text: '演进里程碑', link: '/md/sitelog/evolution/milestones', desc: '站点关键版本与演化记录', count: countMdFiles('docs/md/sitelog/evolution') },
      { text: '站点参考', link: '/md/sitelog/reference/overview', desc: '功能矩阵与常用运维参考', count: countMdFiles('docs/md/sitelog/reference') },
    ].filter((item) => linkExists(item.link)),
  },
]

const resourceTotal = countResourceLinks()
const potetoTotal = countPotetoPrompts()
const resourceMenuItems = [
  { text: 'AI 编程资源导航', link: '/md/resources/', desc: '按分类、域名与标签实时筛选', count: resourceTotal || undefined },
  { text: '土豆姐提示词库', link: '/md/poteto-prompts/', desc: 'Lauren Tan 的全部提示词，中英双语对照', count: potetoTotal || undefined },
  { text: '商业分析总览', link: '/md/business/', desc: '商业模式、数字产品与机会判断', count: countMdFiles('docs/md/business') },
  { text: '市场分析', link: '/md/business/market-analysis/', desc: '行业调研与产品需求拆解', count: countMdFiles('docs/md/business/market-analysis') },
  { text: 'Slides 演示文稿', link: '/md/slides/', desc: '可横向翻页与全屏放映的 PPT', count: countMdFiles('docs/md/slides') },
].filter((item) => linkExists(item.link))

const nav = [
  {
    id: 'wiki',
    text: '知识库',
    link: '/md/wiki/',
    matchPrefixes: ['/md/wiki'],
    desc: '连接概念、模式与实践的长期知识图谱',
    cols: 2,
    count: countMdFiles('docs/md/wiki'),
    items: wikiMenuItems,
  },
  {
    id: 'columns',
    text: '专栏',
    link: '/md/columns/',
    matchPrefixes: ['/md/columns'],
    desc: 'AI Agent、独立开发与工程实践深度专栏',
    cols: 2,
    count: countMdFiles('docs/md/columns'),
    items: columnDefs.map(({ dir, ...rest }) => ({ ...rest, count: countMdFiles(dir) })),
  },
  {
    id: 'guide',
    text: '指南',
    link: '/md/guide/getting-started',
    matchPrefixes: ['/md/guide', '/md/tutorial', '/md/agi', '/md/sitelog'],
    desc: '系统学习路径、实战教程与站点文档',
    cols: 2,
    count:
      countMdFiles('docs/md/guide') +
      countMdFiles('docs/md/tutorial') +
      countMdFiles('docs/md/agi') +
      countMdFiles('docs/md/sitelog'),
    groups: guideGroupItems,
  },
  {
    id: 'books',
    text: '书籍',
    link: '/md/books/',
    matchPrefixes: ['/md/books'],
    desc: '适合慢读与反复查阅的专题书架',
    cols: 2,
    compact: true,
    count: countMdFiles('docs/md/books'),
    items: bookMenuItems,
  },
  {
    id: 'resources',
    text: '资源',
    link: '/md/resources/',
    matchPrefixes: ['/md/resources', '/md/business', '/md/slides', '/md/poteto-prompts'],
    desc: '精选工具目录、商业分析与演示文稿',
    cols: 1,
    count: resourceTotal + countMdFiles('docs/md/business') + countMdFiles('docs/md/slides'),
    items: resourceMenuItems,
  },
  {
    id: 'blog',
    text: '博客',
    link: '/md/blog/',
    matchPrefixes: ['/md/blog'],
  },
]

const sidebarMeta = {}
let remoteCount = 0
fs.rmSync(SIDEBAR_PUBLIC_DIR, { recursive: true, force: true })
fs.mkdirSync(SIDEBAR_PUBLIC_DIR, { recursive: true })

for (const [key, items] of Object.entries(sidebar)) {
  const count = countItems(items)
  const leafCount = countLeaves(items)
  const groupCount = countGroups(items)
  const title = resolveSectionTitle(key)
  if (count > LARGE_SIDEBAR_THRESHOLD) {
    const slug = key.replace(/^\/+|\/+$/g, '').replace(/\//g, '-')
    const remotePath = `/sidebar/${slug}.json`
    fs.writeFileSync(
      path.join(SIDEBAR_PUBLIC_DIR, `${slug}.json`),
      JSON.stringify(items),
      'utf8'
    )
    sidebarMeta[key] = { title, count, leafCount, groupCount, remote: remotePath }
    remoteCount++
  } else {
    sidebarMeta[key] = { title, count, leafCount, groupCount }
  }
}

const payload = { nav, sidebar, sidebarMeta }

fs.mkdirSync(OUT_DIR, { recursive: true })
fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), 'utf8')
fs.writeFileSync(
  path.join(ROOT, 'astro-app/public/nav-menu.json'),
  JSON.stringify(nav),
  'utf8'
)

const sidebarKeys = Object.keys(sidebar).length
console.log(
  `[build-astro-nav] nav: ${nav.length} 大支柱 (-> public/nav-menu.json), sidebar: ${sidebarKeys} 个扫描根 (${remoteCount} 个外置 JSON -> public/sidebar/) -> ${path.relative(ROOT, OUT_FILE)}`
)
