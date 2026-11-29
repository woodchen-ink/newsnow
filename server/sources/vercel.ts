// Vercel: /atom 与 /changelog/rss.xml 都是博客与 changelog 的混合 feed, 按 URL 路径拆成两个子源
const feed = "https://vercel.com/atom"

export default defineSource({
  "vercel-blog": defineBlogFeedSource(feed, {
    filter: ({ url }) => !url.includes("/changelog/"),
  }),
  "vercel-changelog": defineBlogFeedSource(feed, {
    filter: ({ url }) => url.includes("/changelog/"),
  }),
})
