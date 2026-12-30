import type { CollectionEntry } from 'astro:content'

export type DocEntry = CollectionEntry<'docs'>

export const normalizePath = (p: string) => p.replace(/\/+$/, '')

export const entryToUrl = (entry: DocEntry) => `/md/${entry.id.replace(/\/index$/, '/')}`

export function firstHeading(body: string): string | null {
  const m = body.match(/^#\s+(.+)$/m)
  return m ? m[1].trim() : null
}

export function resolveTitle(entry: DocEntry, body?: string): string {
  return entry.data?.title?.trim() || (body ? firstHeading(body) : null) || entry.id.split('/').pop() || entry.id
}
