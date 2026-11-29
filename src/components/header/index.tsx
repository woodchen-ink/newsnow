import { AnimatePresence, motion } from "framer-motion"
import { Account } from "../sidebar/account"
import { Brand, SearchEntry } from "../sidebar/brand"
import { Credit } from "../sidebar"
import { ColumnNav } from "../sidebar/nav"
import { mobileNavOpenAtom } from "~/atoms"

// 手机端顶栏: 菜单按钮打开抽屉 (与桌面侧栏同一份导航), 桌面端不渲染
export function MobileHeader() {
  const setOpen = useSetAtom(mobileNavOpenAtom)
  const { toggle } = useSearchBar()
  return (
    <>
      <header className="md:hidden sticky top-0 z-10 flex items-center justify-between h-12 px-3 bg-surface border-b border-line">
        <button type="button" title="菜单" className="btn i-ph:list text-xl" onClick={() => setOpen(true)} />
        <Brand />
        <button type="button" title="搜索源" className="btn i-ph:magnifying-glass text-xl" onClick={() => toggle(true)} />
      </header>
      <MobileDrawer />
    </>
  )
}

function MobileDrawer() {
  const [open, setOpen] = useAtom(mobileNavOpenAtom)
  const close = useCallback(() => setOpen(false), [setOpen])

  return (
    <AnimatePresence>
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={close}
          />
          <motion.aside
            className="absolute inset-y-0 left-0 w-72 max-w-[85vw] flex flex-col bg-surface-subtle border-r border-line"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <div className="flex items-center justify-between h-12 px-4 shrink-0">
              <Brand />
              <button type="button" title="关闭" className="btn i-ph:x text-xl" onClick={close} />
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4 px-3 pb-4">
              <SearchEntry onOpen={close} />
              <ColumnNav onNavigate={close} />
            </div>
            <div className="shrink-0 border-t border-line px-3 py-3">
              <Account />
              <Credit className="px-2.5 pt-2" />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
