import { Account } from "./account"
import { Brand, SearchEntry } from "./brand"
import { ColumnNav } from "./nav"

// 侧栏折叠只由用户操作, 持久化到 localStorage
// 不放进 src/atoms 导出: 自动导入按正则扫 export const, 参数里的逗号会被误拆成导出名
const sidebarCollapsedAtom = atomWithStorage("sidebar-collapsed", false)

// 桌面端侧栏: 品牌 + 搜索 / 栏目导航 / 账户与署名; 宽窄两档, 只由用户切换
export function Sidebar() {
  const [collapsed, setCollapsed] = useAtom(sidebarCollapsedAtom)

  return (
    <aside
      className={$(
        "hidden md:flex flex-col shrink-0 h-full",
        "bg-surface-subtle border-r border-line",
        "transition-[width] duration-200",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div className={$("flex items-center h-14 shrink-0", collapsed ? "justify-center" : "px-4")}>
        <Brand collapsed={collapsed} />
      </div>
      <div className={$("flex-1 min-h-0 overflow-y-auto flex flex-col gap-4 pb-4", collapsed ? "px-2" : "px-3")}>
        <SearchEntry collapsed={collapsed} />
        <ColumnNav collapsed={collapsed} />
      </div>
      <div className={$("shrink-0 border-t border-line py-3 flex flex-col gap-0.5", collapsed ? "px-2" : "px-3")}>
        <Account collapsed={collapsed} />
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "展开侧栏" : "收起侧栏"}
          className={$("nav-item w-full", collapsed && "justify-center px-0")}
        >
          <span className={$(collapsed ? "i-ph:sidebar-simple-duotone" : "i-ph:sidebar-simple-fill", "text-lg shrink-0")} />
          {!collapsed && <span>收起侧栏</span>}
        </button>
        {!collapsed && <Credit className="px-2.5 pt-2" />}
      </div>
    </aside>
  )
}

// MIT 协议要求保留原作者署名
export function Credit({ className }: { className?: string }) {
  return (
    <p className={$("text-xs color-fg-subtle", className)}>
      基于
      {" "}
      <a href={`${Homepage}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className="hover:color-fg-muted underline-offset-2 hover:underline">
        NewsNow
      </a>
      {" · "}
      <a href={Author.url} target="_blank" rel="noopener noreferrer" className="hover:color-fg-muted underline-offset-2 hover:underline">
        {Author.name}
      </a>
    </p>
  )
}
