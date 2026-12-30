import fs from 'node:fs'
import path from 'node:path'

const REPO_ROOT = new URL('../../..', import.meta.url).pathname
const INDEX_PATH = path.join(REPO_ROOT, 'docs/.vitepress/generated/blog-index.json')

export interface Article {
  id: number; path: string; title: string; date: string; category: string; categoryTitle: string
  tags: string[]; series: string | null; cover: string | null; readingTime: number; featured: boolean
  excerpt: string; author: string | null; source: string | null; url: string | null; layout: string | null
}
export interface CategoryInfo { slug: string; title: string; count: number }
export interface SeriesInfo { slug: string; title: string; count: number }
export interface BlogIndex { generatedAt: string; articles: Article[]; series: SeriesInfo[]; categories: CategoryInfo[] }

let cached: BlogIndex | null = null

export function loadBlogIndex(): BlogIndex {
  if (cached) return cached
  const candidates = [
    INDEX_PATH,
    path.join(process.cwd(), 'docs/.vitepress/generated/blog-index.json'),
    path.join(process.cwd(), '../docs/.vitepress/generated/blog-index.json'),
  ]
  const found = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).size >= 1024)
  if (!found) throw new Error(`blog-index.json not found. Tried: ${candidates.join(', ')}`)
  cached = JSON.parse(fs.readFileSync(found, 'utf8')) as BlogIndex
  return cached
}

export const latest = (n = 20) => loadBlogIndex().articles.slice(0, n)
export const articlesByCategory = (slug: string) => loadBlogIndex().articles.filter((a) => a.category === slug)
export const articlesBySeries = (slug: string) => loadBlogIndex().articles.filter((a) => a.series === slug)
export const categoryBySlug = (slug: string) => loadBlogIndex().categories.find((c) => c.slug === slug) || null
export const seriesBySlug = (slug: string) => loadBlogIndex().series.find((s) => s.slug === slug) || null
export const allCategories = () => loadBlogIndex().categories
export const allSeries = () => loadBlogIndex().series

export function archiveGroups(): Record<string, Article[]> {
  const groups: Record<string, Article[]> = {}
  for (const a of loadBlogIndex().articles) {
    const ym = (a.date || '').slice(0, 7)
    if (!ym) continue
    ;(groups[ym] ||= []).push(a)
  }
  return Object.fromEntries(Object.entries(groups).sort(([a], [b]) => b.localeCompare(a)))
}
