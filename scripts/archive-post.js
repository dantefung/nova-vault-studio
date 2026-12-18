#!/usr/bin/env node
/**
 * 采集并归档外部内容到知识库（docs/md/...），通过 GitHub REST API 直传远端分支。
 *
 * 用法：
 *   node scripts/archive-post.js <url> [选项]
 *
 * 选项：
 *   --title <标题>       frontmatter 与 H1 标题
 *   --author <作者>       覆盖自动抓取的作者
 *   --date <YYYY-MM-DD>   归档日期（默认今天）
 *   --tags <a,b,c>        标签数组
 *   --path <repo 内路径>   目标文件，如 docs/md/guide/ai/xxx.md
 *   --branch <分支>       目标分支（默认 feat/astro-rebuild）
 *   --repo <owner/name>   目标仓库（默认 dantefung/nova-vault-studio）
 *   --msg <提交信息>      commit message
 *   --dry-run             只打印 Markdown，不上传
 *
 * 示例：
 *   node scripts/archive-post.js "https://x.com/foo/status/123" \
 *     --title "标题" --tags ai,agent --path docs/md/guide/ai/foo.md
 *
 * 抓取策略：
 *   x.com/status/* → api.fxtwitter.com（含 X Article 全文还原）
 *   其他 URL       → defuddle.md，回退 r.jina.ai
 */

import { spawnSync } from 'child_process'

const DEFAULT_REPO = 'dantefung/nova-vault-studio'
const DEFAULT_BRANCH = 'feat/astro-rebuild'

function parseArgs(argv) {
  const args = { _: [] }
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i]
    if (token.startsWith('--')) {
      const key = token.slice(2)
      const next = argv[i + 1]
      if (next === undefined || next.startsWith('--')) {
        args[key] = true
      } else {
        args[key] = next
        i++
      }
    } else {
      args._.push(token)
    }
  }
  return args
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

async function fetchText(url) {
  const lastError = new Error('fetch failed')
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(30000),
      })
      if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`)
      return await res.text()
    } catch (error) {
      lastError.error = error
      await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)))
    }
  }
  throw lastError
}

// ---------- X / Twitter ----------

function parseXUrl(url) {
  const match = url.match(/x\.com\/([^/]+)\/status\/(\d+)/)
  if (!match) return null
  return { handle: match[1], id: match[2] }
}

async function fetchTweet(url) {
  const parsed = parseXUrl(url)
  if (!parsed) return null
  const raw = await fetchText(`https://api.fxtwitter.com/status/${parsed.id}`)
  const data = JSON.parse(raw)
  if (!data.tweet) throw new Error(`fxtwitter 返回空: ${raw.slice(0, 200)}`)
  return data.tweet
}

function renderArticleBlocks(article) {
  const content = article.content
  const entityMap = new Map((content.entityMap ?? []).map(entry => [String(entry.key), entry.value]))
  const mediaById = new Map((article.media_entities ?? []).map(media => [String(media.media_id), media]))

  const renderText = block => {
    const text = block.text ?? ''
    const spans = []
    for (const range of block.entityRanges ?? []) {
      const entity = entityMap.get(String(range.key))
      if (!entity) continue
      if (entity.type === 'LINK') {
        spans.push([range.offset, range.offset + range.length, `[${entity.data?.url ?? ''}]`])
      } else if (entity.type === 'MARKDOWN') {
        spans.push([range.offset, range.offset + range.length, entity.data?.markdown ?? ''])
      }
    }
    if (spans.length === 0) return text
    spans.sort((a, b) => a[0] - b[0])
    let out = ''
    let cursor = 0
    for (const [start, end, replacement] of spans) {
      out += text.slice(cursor, start) + replacement
      cursor = end
    }
    return (out + text.slice(cursor)).trim()
  }

  const renderAtomic = block => {
    const entity = entityMap.get(String(block.entityRanges[0].key))
    if (!entity) return ''
    if (entity.type === 'MEDIA') {
      return (entity.data?.mediaItems ?? [])
        .map(item => mediaById.get(String(item.mediaId)))
        .filter(Boolean)
        .map(media => {
          const info = media.media_info ?? {}
          if (info.original_img_url) return `![image](${info.original_img_url})`
          const variant = (info.variants ?? []).find(v => v.content_type === 'video/mp4')
          if (variant) return `[video](${variant.url})`
          if (info.preview_image) return `![image](${info.preview_image})`
          return ''
        })
        .filter(Boolean)
        .join('\n\n')
    }
    if (entity.type === 'MARKDOWN') return entity.data?.markdown ?? ''
    return ''
  }

  const lines = []
  for (const block of content.blocks ?? []) {
    switch (block.type) {
      case 'header-one':
        lines.push(`# ${renderText(block)}`, '')
        break
      case 'header-two':
        lines.push(`## ${renderText(block)}`, '')
        break
      case 'header-three':
        lines.push(`### ${renderText(block)}`, '')
        break
      case 'ordered-list-item':
        lines.push(`1. ${renderText(block)}`, '')
        break
      case 'unordered-list-item':
        lines.push(`- ${renderText(block)}`, '')
        break
      case 'atomic': {
        const chunk = renderAtomic(block)
        if (chunk) lines.push(chunk, '')
        break
      }
      default:
        lines.push(renderText(block), '')
    }
  }
  return lines.join('\n').replace(/\[cite: \d+\]/g, '').trim()
}

function parseTweetDate(createdAt) {
  if (!createdAt) return today()
  const parsed = new Date(createdAt)
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10)
  return today()
}

function deriveTitle(text) {
  const line = text.trim().split('\n')[0].replace(/[#*_`>]/g, '').trim()
  if (line.length <= 60) return line
  const head = line.slice(0, 60)
  const cut = Math.max(head.lastIndexOf('，'), head.lastIndexOf('、'), head.lastIndexOf(','), head.lastIndexOf(' '))
  return cut > 20 ? head.slice(0, cut) : head
}

function tweetToMarkdown(tweet, options) {
  const article = tweet.article
  const title = options.title ?? (article ? article.title : deriveTitle(tweet.text))
  const author = options.author ?? `${tweet.author.name} (@${tweet.author.screen_name})`
  const date = options.date ?? parseTweetDate(tweet.created_at)
  const summary = article ? article.preview_text : tweet.text

  const header = [
    '---',
    `title: "${title}"`,
    `author: "${author}"`,
    `date: "${date}"`,
    'source: "X (Twitter)"',
    `url: "${tweet.url}"`,
    `tags: ${JSON.stringify(options.tags ?? [])}`,
    '---',
    '',
    `# ${title}`,
    '',
    `> **作者**：${author}  `,
    `> **原文链接**：${tweet.url}  `,
  ]
  if (article) header.push(`> **文章链接**：https://x.com/i/article/${article.id}  `)
  header.push(`> **发布日期**：${date}  `, `> **摘要**：${summary}`, '', '---', '')

  const body = article
    ? `${renderArticleBlocks(article)}\n`
    : `${tweet.text.trim()}\n${(tweet.media?.all ?? [])
        .filter(item => item.type === 'photo')
        .map(item => `\n![image](${item.url})\n`)
        .join('')}`

  return { markdown: header.join('\n') + '\n' + body, title }
}

// ---------- 通用网页 ----------

async function fetchPage(url) {
  for (const proxy of ['https://defuddle.md/', 'https://r.jina.ai/']) {
    try {
      const text = await fetchText(proxy + url)
      if (text && text.trim().length > 200) {
        return { title: firstLineTitle(text), text: stripProxyHeader(text) }
      }
    } catch {
      // 继续尝试下一个代理
    }
  }
  throw new Error(`所有代理均失败: ${url}`)
}

function firstLineTitle(text) {
  const match = text.match(/title:\s*"?([^"\n]+)"?/) ?? text.match(/^Title:\s*(.+)$/m)
  return match ? match[1].trim() : ''
}

function stripProxyHeader(text) {
  if (text.startsWith('---')) {
    const parts = text.split('---', 3)
    if (parts.length === 3) return parts[2].trim()
  }
  const marker = text.indexOf('Markdown Content:')
  return marker === -1 ? text.trim() : text.slice(marker + 'Markdown Content:'.length).trim()
}

// ---------- 上传 ----------

function ghApi(repo, endpoint, method, payload) {
  const args = ['api', `repos/${repo}${endpoint}`, '-X', method]
  if (payload) args.push('--input', '-')
  const result = spawnSync('gh', args, { input: payload ? JSON.stringify(payload) : undefined, encoding: 'utf8' })
  if (result.status !== 0) throw new Error(result.stderr || 'gh api 调用失败')
  return JSON.parse(result.stdout)
}

function upload(repo, branch, targetPath, markdown, message) {
  const existing = spawnSync('gh', ['api', `repos/${repo}/contents/${targetPath}?ref=${branch}`], { encoding: 'utf8' })
  let sha
  if (existing.status === 0) {
    try {
      sha = JSON.parse(existing.stdout).sha
    } catch {
      sha = undefined
    }
  }

  const payload = {
    message,
    content: Buffer.from(markdown, 'utf8').toString('base64'),
    branch,
  }
  if (sha) payload.sha = sha

  const response = ghApi(repo, `/contents/${targetPath}`, 'PUT', payload)
  return response.commit.sha
}

// ---------- 主流程 ----------

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const url = args._[0]
  if (!url) {
    console.error('用法: node scripts/archive-post.js <url> [--title ...] [--path ...]')
    process.exit(1)
  }

  const tags = typeof args.tags === 'string' ? args.tags.split(',').map(t => t.trim()).filter(Boolean) : []
  const options = {
    title: typeof args.title === 'string' ? args.title : undefined,
    author: typeof args.author === 'string' ? args.author : undefined,
    date: typeof args.date === 'string' ? args.date : undefined,
    tags,
  }

  let markdown
  let title
  if (parseXUrl(url)) {
    const tweet = await fetchTweet(url)
    const result = tweetToMarkdown(tweet, options)
    markdown = result.markdown
    title = result.title
  } else {
    const page = await fetchPage(url)
    const pageTitle = options.title ?? page.title
    title = pageTitle
    markdown = [
      '---',
      `title: "${pageTitle}"`,
      `date: "${options.date ?? today()}"`,
      'source: "网页"',
      `url: "${url}"`,
      `tags: ${JSON.stringify(tags)}`,
      '---',
      '',
      `# ${pageTitle}`,
      '',
      `> **原文链接**：${url}  `,
      `> **归档日期**：${options.date ?? today()}  `,
      '',
      '---',
      '',
      page.text,
      '',
    ].join('\n')
  }

  if (args['dry-run']) {
    console.log(markdown)
    return
  }

  const repo = typeof args.repo === 'string' ? args.repo : DEFAULT_REPO
  const branch = typeof args.branch === 'string' ? args.branch : DEFAULT_BRANCH
  const targetPath = typeof args.path === 'string' ? args.path : `docs/md/guide/ai/${slugify(title)}.md`
  const message = typeof args.msg === 'string' ? args.msg : `docs(ai): 归档 ${title}`

  const sha = upload(repo, branch, targetPath, markdown, message)
  console.log(`已归档 ${targetPath} @ ${branch} (${sha})`)
}

main().catch(error => {
  console.error('归档失败:', error.message)
  process.exit(1)
})
