import navData from '../generated/nav.json'
import docIndex from '../generated/doc-index.json'
import backlinksData from '../generated/backlinks.json'

const DOC_IDS = new Set((docIndex as { ids: string[] }).ids)
const SIDEBAR_MAP = ((navData as any).sidebar ?? {}) as Record<string, any[]>
const SIDEBAR_META = ((navData as any).sidebarMeta ?? {}) as Record<string, any>
const SIDEBAR_KEYS_BY_LEN = Object.keys(SIDEBAR_MAP).sort((a, b) => b.length - a.length)
const BACKLINKS = backlinksData as Record<string, { title: string; url: string; section: string }[]>

const FLAT_LINKS_CACHE = new Map<string, { text: string; link: string; norm: string }[]>()

const SEG_LABELS: Record<string, string> = {
  guide: '指南', wiki: '知识库', sources: '原始文档', concepts: '核心概念',
  patterns: '模式与方法论', products: '产品与工具', summaries: '精读摘要',
  comparisons: '对比分析', entities: '实体索引', journal: '日记', 'read-later': '稍后读',
  columns: '专栏', books: '书籍', business: '商业', tutorial: '教程', agi: 'AGI 教程',
  slides: '幻灯片', sitelog: '站点日志', prompts: '提示词',
  'agentic-engineer': 'Agentic Engineer', 'vibe-coding': 'Vibe Coding',
  'vibe-coding-cn': 'Vibe Coding CN', 'harness-engineering': 'Harness Engineering',
  'indie-hub': 'Indie Hub', seo: 'SEO 建站', opc: 'OPC 一人公司',
  investment: '投资', drawing: '绘图指南', 'lenny-newsletter': 'Lenny 通讯',
  'java-best-practices': 'Java 最佳实践', ai: 'AI', 'claude-code': 'Claude Code',
  cs: 'CS 基础', dev: '开发工具', os: '操作系统', terminal: '终端工具',
  research: '研究方法', career: '职业发展', openclaw: 'OpenClaw', vm: '虚拟机',
}

export function pickSidebar(path: string) {
  const best = SIDEBAR_KEYS_BY_LEN.find((k) => path.startsWith(k))
  if (!best) return { key: '', items: [], title: '', count: 0, leafCount: 0, groupCount: 0 }
  const meta = SIDEBAR_META[best] ?? {}
  return {
    key: best,
    items: SIDEBAR_MAP[best] ?? [],
    title: meta.title ?? '',
    count: meta.count ?? 0,
    leafCount: meta.leafCount ?? 0,
    groupCount: meta.groupCount ?? 0,
    remote: meta.remote as string | undefined,
  }
}

export function buildBreadcrumbs(docUrl: string): { label: string; href?: string }[] {
  const parts = docUrl.replace(/^\/md\//, '').replace(/\/+$/, '').split('/').filter(Boolean)
  if (!parts.length) return []
  const parentParts = parts.slice(0, -1)
  const crumbs: { label: string; href?: string }[] = [{ label: '首页', href: '/' }]
  if (!parentParts.length) {
    crumbs.push({ label: SEG_LABELS[parts[0]] ?? parts[0] })
    return crumbs
  }
  for (let i = 0; i < Math.min(parentParts.length, 3); i++) {
    const relId = parentParts.slice(0, i + 1).join('/')
    const href = DOC_IDS.has(`${relId}/index`) ? `/md/${relId}/` : DOC_IDS.has(relId) ? `/md/${relId}` : undefined
    crumbs.push({ label: SEG_LABELS[parentParts[i]] ?? parentParts[i], href })
  }
  return crumbs
}

function getFlatLinks(sidebarKey: string, items: any[]) {
  let flat = FLAT_LINKS_CACHE.get(sidebarKey)
  if (flat) return flat
  flat = []
  const walk = (arr: any[]) => {
    for (const item of arr || []) {
      if (item?.link && item?.text) {
        const link = String(item.link)
        flat!.push({ text: String(item.text), link, norm: link.replace(/\/$/, '') })
      }
      if (Array.isArray(item?.items) && item.items.length) walk(item.items)
    }
  }
  walk(items)
  FLAT_LINKS_CACHE.set(sidebarKey, flat)
  return flat
}

export function getPrevNext(sidebarKey: string, items: any[], url: string) {
  if (!sidebarKey) return { prev: null, next: null }
  const flat = getFlatLinks(sidebarKey, items)
  const norm = url.replace(/\/$/, '')
  const idx = flat.findIndex((x) => x.norm === norm)
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null,
  }
}

export function getBacklinks(url: string) {
  return BACKLINKS[url] ?? []
}
