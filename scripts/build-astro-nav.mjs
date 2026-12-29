/**
 * build-astro-nav.mjs
 *
 * 在 Astro 构建前生成导航与侧边栏数据（astro-app/src/generated/nav.json）。
 *
 * 为什么不直接在 Astro 组件里现算：
 *   - 侧边栏是「每个目录一份」的映射（40+ 个扫描根），每次请求现算会重复扫盘
 *   - 站点有 3999 篇文档，sidebar 树 + nav 一次性生成后由 Astro 静态导入
 *
 * 侧边栏生成逻辑与 VitePress 共用 scripts/lib/sidebar-core.mjs，避免两边漂移。
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  generateSidebar,
  generateNavItems,
  generateNavItemsFromFiles,
  generateSidebarMappingForSubdirectories,
  generateBookNavItems,
} from './lib/sidebar-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'astro-app/src/generated')
const OUT_FILE = path.join(OUT_DIR, 'nav.json')
const SIDEBAR_PUBLIC_DIR = path.join(ROOT, 'astro-app/public/sidebar')
const LARGE_SIDEBAR_THRESHOLD = 120

// Wiki 分层总览（每个子层顶部带一份精简入口，避免把 1800+ 篇塞进所有 Wiki 页 HTML）
const wikiLayerLinks = [
  { text: '知识库总览', link: '/md/wiki/' },
  { text: '核心概念', link: '/md/wiki/concepts/' },
  { text: '模式与方法论', link: '/md/wiki/patterns/' },
  { text: '产品与工具', link: '/md/wiki/products/' },
  { text: '原始文档 (Sources)', link: '/md/wiki/sources/' },
  { text: '精读摘要 (Summaries)', link: '/md/wiki/summaries/' },
  { text: '对比分析', link: '/md/wiki/comparisons/' },
  { text: '实体索引 (Entities)', link: '/md/wiki/entities/' },
  { text: '日记', link: '/md/wiki/journal/' },
  { text: '稍后读', link: '/md/wiki/read-later/' },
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

// 过滤掉没有 index.md 的目录，避免在分层导航里产生死链（子目录文章本身仍生成独立侧边栏）
const existingWikiLayerLinks = wikiLayerLinks.filter((item) => {
  if (item.link === '/md/wiki/') return true
  const rel = 'docs' + item.link.replace(/\/$/, '')
  return fs.existsSync(path.join(ROOT, rel, 'index.md'))
})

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

// 与 docs/.vitepress/config.js 的 themeConfig.sidebar 保持一致（Wiki 已按层拆分）
const sidebar = {
  '/md/guide/': generateSidebar('docs/md/guide', '/md/guide/'),
  '/md/sitelog/features/': generateSidebar('docs/md/sitelog/features', '/md/sitelog/features/'),
  '/md/sitelog/architecture/': generateSidebar('docs/md/sitelog/architecture', '/md/sitelog/architecture/'),
  '/md/sitelog/evolution/': generateSidebar('docs/md/sitelog/evolution', '/md/sitelog/evolution/'),
  '/md/sitelog/reference/': generateSidebar('docs/md/sitelog/reference', '/md/sitelog/reference/'),
  '/md/sitelog/dev-log/': generateSidebar('docs/md/sitelog/dev-log', '/md/sitelog/dev-log/'),
  '/md/tutorial/': generateSidebar('docs/md/tutorial', '/md/tutorial/'),
  '/md/agi/': generateSidebar('docs/md/agi', '/md/agi/'),
  '/md/books/': generateBookNavItems('docs/md/books', '/md/books/'),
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

// 与 docs/.vitepress/config.js 的 themeConfig.nav 保持一致。
//
// 每个下拉分组都补一个 link（栏目首页），让标题本身可点击 —— VitePress 时期
// 标题只是纯文本、必须 hover 才能进子项，用户反馈「很多都点击不了」。
// 这里点标题直达栏目首页，hover 仍展开子菜单，两种入口都保留。
const nav = [
  {
    text: '资源中心',
    link: '/md/resources/',
    items: [
      { text: 'AI 编程资源', link: '/md/resources/' },
      { text: 'Claude Code 资源', link: '/md/guide/ai/claude-code-resources/' },
    ],
  },
  {
    text: '文档',
    link: '/md/guide/getting-started',
    items: [
      { text: '指南', link: '/md/guide/getting-started' },
      { text: '特性', link: '/md/sitelog/features/charts' },
      { text: '架构', link: '/md/sitelog/architecture/core-principles' },
      { text: '演进', link: '/md/sitelog/evolution/milestones' },
      { text: '参考', link: '/md/sitelog/reference/overview' },
    ],
  },
  {
    text: '书籍',
    link: '/md/books/',
    items: [
      { text: '书籍库', link: '/md/books/' },
      ...generateBookNavItems('docs/md/books', '/md/books/'),
    ],
  },
  { text: '教程', link: '/md/tutorial/', items: generateNavItems('docs/md/tutorial', '/md/tutorial/') },
  { text: 'AGI 教程', link: '/md/agi/', items: generateNavItems('docs/md/agi', '/md/agi/') },
  { text: '博客', link: '/md/blog/' },
  {
    text: '知识库',
    link: '/md/wiki/',
    items: [
      { text: '知识库总览', link: '/md/wiki/' },
      { text: '核心概念', link: '/md/wiki/concepts/' },
      { text: '模式与方法论', link: '/md/wiki/patterns/' },
      { text: '产品与工具', link: '/md/wiki/products/' },
      { text: '原始文档', link: '/md/wiki/sources/' },
      { text: '对比分析', link: '/md/wiki/comparisons/' },
      { text: '日记', link: '/md/wiki/journal/' },
      { text: '稍后读', link: '/md/wiki/read-later/' },
    ],
  },
  {
    text: '商业',
    link: '/md/business/',
    items: [
      { text: '商业分析总览', link: '/md/business/' },
      { text: '市场分析', link: '/md/business/market-analysis/' },
    ],
  },
  {
    text: '专栏',
    link: '/md/columns/',
    items: [
      { text: '专栏总览', link: '/md/columns/' },
      { text: 'Agentic Engineer 专栏', link: '/md/columns/agentic-engineer/' },
      { text: 'Vibe Coding 专栏', link: '/md/columns/vibe-coding/' },
      { text: 'Vibe Coding CN 文档库', link: '/md/columns/vibe-coding-cn/' },
      { text: 'Harness Engineering 专栏', link: '/md/columns/harness-engineering/' },
      { text: 'Lenny 通讯', link: '/md/columns/lenny-newsletter/' },
      { text: '绘图指南', link: '/md/columns/drawing/' },
      { text: 'OPC 一人公司', link: '/md/columns/opc/' },
      { text: '投资专栏', link: '/md/columns/investment/' },
      { text: 'SEO 建站', link: '/md/columns/indie-hub/seo/' },
    ],
  },
  { text: '幻灯片', link: '/md/slides/', items: [{ text: '演示文稿', link: '/md/slides/' }] },
]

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

const sidebarMeta = {}
let remoteCount = 0
fs.rmSync(SIDEBAR_PUBLIC_DIR, { recursive: true, force: true })
fs.mkdirSync(SIDEBAR_PUBLIC_DIR, { recursive: true })

for (const [key, items] of Object.entries(sidebar)) {
  const count = countItems(items)
  if (count > LARGE_SIDEBAR_THRESHOLD) {
    const slug = key.replace(/^\/+|\/+$/g, '').replace(/\//g, '-')
    const remotePath = `/sidebar/${slug}.json`
    fs.writeFileSync(
      path.join(SIDEBAR_PUBLIC_DIR, `${slug}.json`),
      JSON.stringify(items),
      'utf8'
    )
    sidebarMeta[key] = { count, remote: remotePath }
    remoteCount++
  } else {
    sidebarMeta[key] = { count }
  }
}

const payload = { nav, sidebar, sidebarMeta }

fs.mkdirSync(OUT_DIR, { recursive: true })
fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), 'utf8')

const sidebarKeys = Object.keys(sidebar).length
console.log(
  `[build-astro-nav] nav: ${nav.length} 组, sidebar: ${sidebarKeys} 个扫描根 (${remoteCount} 个外置 JSON -> public/sidebar/) -> ${path.relative(ROOT, OUT_FILE)}`
)
