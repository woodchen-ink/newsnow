import { Link } from "@tanstack/react-router"

// 品牌位: 点回首页; 版本号只展示, 不外链到上游仓库
export function Brand({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 min-w-0" title="NewsNow">
      <span className="h-8 w-8 shrink-0 bg-cover" style={{ backgroundImage: "url(/icon.svg)" }} />
      {!collapsed && (
        <span className="flex items-baseline gap-1.5 min-w-0">
          <span className="text-lg font-brand line-height-none color-fg">
            News
            <span className="color-primary-500">Now</span>
          </span>
          <span className="text-xs font-mono color-fg-subtle">{`v${Version}`}</span>
        </span>
      )}
    </Link>
  )
}

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform)

// 打开源搜索面板 (Ctrl / ⌘ + K), 也是添加关注源的入口
export function SearchEntry({ collapsed = false, onOpen }: { collapsed?: boolean, onOpen?: () => void }) {
  const { toggle } = useSearchBar()
  return (
    <button
      type="button"
      title={collapsed ? "搜索源" : undefined}
      onClick={() => {
        onOpen?.()
        toggle(true)
      }}
      className={$(
        "nav-item w-full border border-line bg-surface-card",
        collapsed && "justify-center px-0",
      )}
    >
      <span className="i-ph:magnifying-glass-duotone text-lg shrink-0" />
      {!collapsed && (
        <>
          <span className="flex-1 text-left">搜索源</span>
          <kbd className="hidden md:inline text-xs font-mono color-fg-subtle">{isMac ? "⌘K" : "Ctrl K"}</kbd>
        </>
      )}
    </button>
  )
}
