import type { FixedColumnID } from "@shared/types"
import { Link } from "@tanstack/react-router"
import { currentColumnIDAtom, focusSourcesAtom } from "~/atoms"

// 栏目导航分组: 侧栏与手机抽屉共用同一份配置
const groups: { title: string, columns: FixedColumnID[] }[] = [
  { title: "我的", columns: ["focus"] },
  { title: "浏览", columns: ["all", "hottest", "realtime", "updated"] },
  { title: "分类", columns: ["tech", "finance", "china", "world"] },
]

const columnIcons: Record<FixedColumnID, string> = {
  focus: "i-ph:star-duotone",
  all: "i-ph:squares-four-duotone",
  hottest: "i-ph:fire-duotone",
  realtime: "i-ph:lightning-duotone",
  updated: "i-ph:sparkle-duotone",
  tech: "i-ph:cpu-duotone",
  finance: "i-ph:chart-line-up-duotone",
  china: "i-ph:map-pin-duotone",
  world: "i-ph:globe-hemisphere-west-duotone",
}

export function ColumnNav({ collapsed = false, onNavigate }: { collapsed?: boolean, onNavigate?: () => void }) {
  const currentId = useAtomValue(currentColumnIDAtom)
  const focusCount = useAtomValue(focusSourcesAtom).length

  return (
    <nav className="flex flex-col gap-4">
      {groups.map(group => (
        <div key={group.title} className="flex flex-col gap-0.5">
          {!collapsed && <span className="px-2.5 pb-1 text-xs font-medium color-fg-subtle">{group.title}</span>}
          {group.columns.map((columnId) => {
            const count = columnId === "focus" ? focusCount : metadata[columnId].sources.length
            return (
              <Link
                key={columnId}
                to="/c/$column"
                params={{ column: columnId }}
                title={collapsed ? metadata[columnId].name : undefined}
                onClick={onNavigate}
                className={$("nav-item", collapsed && "justify-center px-0", currentId === columnId && "nav-item-active")}
              >
                <span className={$(columnIcons[columnId], "text-lg shrink-0")} />
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{metadata[columnId].name}</span>
                    <span className="text-xs tabular-nums color-fg-subtle">{count}</span>
                  </>
                )}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
