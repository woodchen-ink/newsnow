interface KuaishouRes {
  defaultClient: {
    ROOT_QUERY: {
      "visionHotRank({\"page\":\"home\"})": {
        type: string
        id: string
        typename: string
      }
      [key: string]: any
    }
    [key: string]: any
  }
}

interface HotRankData {
  result: number
  pcursor: string
  webPageArea: string
  items: {
    type: string
    generated: boolean
    id: string
    typename: string
  }[]
}

const HOME_URL = "https://www.kuaishou.com/?isHome=1"

// 从 Cloudflare 出口访问快手很不稳定, 各条路径交替超时 / 5xx, 按顺序逐个尝试
const HOME_CANDIDATES = [
  `https://p0.czl.net/${HOME_URL}`,
  `https://i.czl.net/mirror/${HOME_URL}`,
  HOME_URL,
]

async function fetchHomeHtml() {
  for (const url of HOME_CANDIDATES) {
    const html = await myFetch<string>(url, { responseType: "text" as any, retry: 1, timeout: 8000 }).catch(() => "")
    if (html.includes("__APOLLO_STATE__")) return html
  }
  throw new Error("无法获取快手首页")
}

export default defineSource(async () => {
  const html = await fetchHomeHtml()
  // 提取window.__APOLLO_STATE__中的数据
  const matches = html.match(/window\.__APOLLO_STATE__\s*=\s*(\{.+?\});/)
  if (!matches) {
    throw new Error("无法获取快手热榜数据")
  }

  // 解析JSON数据
  const data: KuaishouRes = JSON.parse(matches[1])

  // 获取热榜数据ID
  const hotRankId = data.defaultClient.ROOT_QUERY["visionHotRank({\"page\":\"home\"})"].id

  // 获取热榜列表数据
  const hotRankData = data.defaultClient[hotRankId] as HotRankData
  // 转换数据格式
  return hotRankData.items.filter(k => data.defaultClient[k.id].tagType !== "置顶").map((item) => {
    // 从id中提取实际的热搜词
    const hotSearchWord = item.id.replace("VisionHotRankItem:", "")

    // 获取具体的热榜项数据
    const hotItem = data.defaultClient[item.id]

    return {
      id: hotSearchWord,
      title: hotItem.name,
      url: `https://www.kuaishou.com/search/video?searchKey=${encodeURIComponent(hotItem.name)}`,
      extra: {
        icon: hotItem.iconUrl,
      },
    }
  })
})
