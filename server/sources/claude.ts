// Claude 官方文章 (claude.com RSS) + Claude Code 版本发布 (GitHub Releases, 标题只有版本号)
export default defineSource({
  "claude-blog": defineBlogFeedSource("https://claude.com/resources/articles/rss.xml"),
  "claude-code": defineBlogFeedSource("https://github.com/anthropics/claude-code/releases.atom", {
    formatTitle: title => `Claude Code ${title}`,
  }),
})
