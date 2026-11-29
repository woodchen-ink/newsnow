// OpenAI 新闻 (RSS, 全量归档, helper 只取最新 30 条) + Codex 官方 Changelog (CLI 版本与 App 更新)
export default defineSource({
  "openai-news": defineBlogFeedSource("https://openai.com/news/rss.xml"),
  "openai-codex": defineBlogFeedSource("https://developers.openai.com/codex/changelog/rss.xml"),
})
