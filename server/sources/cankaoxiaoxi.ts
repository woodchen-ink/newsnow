interface Res {
  list: {
    data: {
      id: string
      title: string
      // 北京时间
      url: string
      publishTime: string
    }
  }[]
}

export default defineSource(async () => {
  // 单个频道失败不拖垮整个源, 全部失败才抛错走缓存
  const settled = await Promise.allSettled(["zhongguo", "guandian", "gj"].map(k => myFetch<Res>(`http://china.cankaoxiaoxi.com/json/channel/${k}/list.json`)))
  const res = settled.filter((k): k is PromiseFulfilledResult<Res> => k.status === "fulfilled").map(k => k.value)
  if (!res.length) throw new Error("Cannot fetch cankaoxiaoxi")
  return res.map(k => k.list).flat().map(k => ({
    id: k.data.id,
    title: k.data.title,
    extra: {
      date: tranformToUTC(k.data.publishTime),
    },
    url: k.data.url,
  })).sort((m, n) => m.extra.date < n.extra.date ? 1 : -1)
})
