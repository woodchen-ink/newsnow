// Cloudflare 博客 + 开发者文档 Changelog (https://developers.cloudflare.com/fundamentals/new-features/available-rss-feeds/)
const changelog = "https://developers.cloudflare.com/changelog/rss"

export default defineSource({
  "cloudflare-blog": defineBlogFeedSource("https://blog.cloudflare.com/rss/"),
  "cloudflare-changelog": defineBlogFeedSource(`${changelog}/index.xml`),
  "cloudflare-devplatform": defineBlogFeedSource(`${changelog}/developer-platform.xml`),
})
