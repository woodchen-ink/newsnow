import type { NewsItem } from "@shared/types"
import type { SourceGetter } from "#/types"

// Atom 条目有多个 <link> 时会被解析成数组, 优先取 rel="alternate" (或无 rel) 的那个
function pickLink(link: unknown): string | undefined {
  if (typeof link === "string") return link
  if (Array.isArray(link)) {
    const alt = link.find(l => !l?.rel || l.rel === "alternate") ?? link[0]
    return pickLink(alt)
  }
  if (link && typeof link === "object" && "href" in link) return String(link.href)
}

// XML 解析器只处理标准实体, WordPress 等 feed 标题里的 &#8217; / &amp;#8217; 之类需要再解一次
const namedEntities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " " }
function decodeEntities(text: string): string {
  let prev: string
  do {
    prev = text
    text = text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
      if (e[0] === "#") {
        const code = e[1] === "x" || e[1] === "X" ? Number.parseInt(e.slice(2), 16) : Number(e.slice(1))
        return code >= 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : m
      }
      return namedEntities[e.toLowerCase()] ?? m
    })
  } while (text !== prev)
  return text
}

function toTimestamp(date?: string): number | undefined {
  if (!date) return
  const t = new Date(date).valueOf()
  return Number.isNaN(t) ? undefined : t
}

interface BlogFeedOption {
  // 默认 30, 与 /api/s 的截断一致
  limit?: number
  // 过滤条目, 如混合 feed 里剔除 changelog、GitHub Releases 里剔除预发布版本
  filter?: (item: { title: string, url: string }) => boolean
  // 改写标题, 如 GitHub Releases 只有版本号, 补上产品名
  formatTitle?: (title: string) => string
}

// 科技公司博客 / Changelog 的 RSS / Atom 源: 部分 feed 是全量归档 (OpenAI 上千条), 按时间倒序只取最新 limit 条
export function defineBlogFeedSource(url: string, option: BlogFeedOption = {}): SourceGetter {
  const { limit = 30, filter, formatTitle } = option
  return async () => {
    const data = await rss2json(url)
    if (!data?.items.length) throw new Error(`Cannot fetch feed: ${url}`)
    const news: NewsItem[] = []
    for (const item of data.items) {
      const link = pickLink(item.link)
      const title = typeof item.title === "string" ? decodeEntities(item.title).trim() : ""
      if (!link || !title) continue
      if (filter && !filter({ title, url: link })) continue
      news.push({
        id: link,
        title: formatTitle ? formatTitle(title) : title,
        url: link,
        pubDate: toTimestamp(item.created),
      })
    }
    return news
      .sort((a, b) => (Number(b.pubDate) || 0) - (Number(a.pubDate) || 0))
      .slice(0, limit)
  }
}
