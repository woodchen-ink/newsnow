import type { FixedColumnID, SourceID } from "@shared/types"
import { useIsFetching } from "@tanstack/react-query"
import { useTitle } from "react-use"
import { Dnd } from "./dnd"
import { currentColumnIDAtom, currentSourcesAtom, goToTopAtom } from "~/atoms"

export function Column({ id }: { id: FixedColumnID }) {
  const [currentColumnID, setCurrentColumnID] = useAtom(currentColumnIDAtom)
  useEffect(() => {
    setCurrentColumnID(id)
  }, [id, setCurrentColumnID])

  useTitle(`NewsNow | ${metadata[id].name}`)

  return (
    <>
      <ColumnHeader id={id} />
      {id === currentColumnID && <Dnd />}
    </>
  )
}

// 标题行: 栏目名 + 源数量在左, 栏目级操作在右, 各栏目位置一致
function ColumnHeader({ id }: { id: FixedColumnID }) {
  const sources = useAtomValue(currentSourcesAtom)
  return (
    <div className="flex items-center justify-between gap-4 mb-4">
      <h1 className="flex items-baseline gap-2">
        <span className="text-xl font-semibold color-fg">{metadata[id].name}</span>
        <span className="text-sm color-fg-subtle tabular-nums">
          {sources.length}
          {" "}
          个源
        </span>
      </h1>
      <span className="flex items-center gap-3 text-xl">
        <GoTop />
        <Refresh />
      </span>
    </div>
  )
}

function GoTop() {
  const { ok, fn: goToTop } = useAtomValue(goToTopAtom)
  if (!ok) return null
  return <button type="button" title="回到顶部" className="btn i-ph:arrow-line-up" onClick={goToTop} />
}

function Refresh() {
  const currentSources = useAtomValue(currentSourcesAtom)
  const { refresh } = useRefetch()
  const refreshAll = useCallback(() => refresh(...currentSources), [refresh, currentSources])

  const isFetching = useIsFetching({
    predicate: (query) => {
      const [type, id] = query.queryKey as ["source" | "entire", SourceID]
      return (type === "source" && currentSources.includes(id)) || type === "entire"
    },
  })

  return (
    <button
      type="button"
      title="刷新本栏目全部源"
      className={$("btn i-ph:arrow-clockwise", isFetching && "animate-spin")}
      onClick={refreshAll}
    />
  )
}
