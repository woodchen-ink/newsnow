import "~/styles/globals.css"
import "virtual:uno.css"
import { Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import type { QueryClient } from "@tanstack/react-query"
import { MobileHeader } from "~/components/header"
import { Sidebar } from "~/components/sidebar"
import { GlobalOverlayScrollbar } from "~/components/common/overlay-scrollbar"
import { Toast } from "~/components/common/toast"
import { SearchBar } from "~/components/common/search-bar"

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
})

function NotFoundComponent() {
  const nav = Route.useNavigate()
  nav({
    to: "/",
  })
}

function RootComponent() {
  useOnReload()
  useSync()
  usePWA()
  // 桌面: 侧栏与主区各自滚动, 主区铺满侧栏右侧; 手机: 侧栏收进抽屉, 顶栏随主区 sticky
  return (
    <>
      <div className="flex h-full">
        <Sidebar />
        <GlobalOverlayScrollbar className="flex-1 min-w-0 h-full overflow-y-auto overscroll-contain">
          <MobileHeader />
          <main className="px-3 py-4 md:(px-6 py-5)">
            <Outlet />
          </main>
        </GlobalOverlayScrollbar>
      </div>
      <Toast />
      <SearchBar />
      {import.meta.env.DEV && (
        <>
          <ReactQueryDevtools buttonPosition="bottom-left" />
          <TanStackRouterDevtools position="bottom-right" />
        </>
      )}
    </>
  )
}
