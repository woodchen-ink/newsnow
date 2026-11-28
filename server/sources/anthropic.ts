// anthropic.com 没有官方 feed, 用社区 Olshansk/rss-feeds 定时抓取生成的 RSS (GitHub Actions 每小时更新)
const base = "https://raw.githubusercontent.com/Olshansk/rss-feeds/main/feeds"

export default defineSource({
  "anthropic-news": defineBlogFeedSource(`${base}/feed_anthropic_news.xml`),
  "anthropic-engineering": defineBlogFeedSource(`${base}/feed_anthropic_engineering.xml`),
})
