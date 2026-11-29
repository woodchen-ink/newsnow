// 侧栏底部的账户与外链: 登录 / 退出 + 反馈 + 本站仓库, 原顶栏悬停菜单的内容
const FeedbackURL = "https://www.sunai.net/t/topic/386"
// 本站 fork 仓库; package.json 的 homepage 仍是上游, 供署名链接使用
const RepoURL = "https://github.com/woodchen-ink/newsnow"

export function Account({ collapsed = false }: { collapsed?: boolean }) {
  const { loggedIn, login, logout, userInfo, enableLogin } = useLogin()

  return (
    <div className="flex flex-col gap-0.5">
      <a
        href={FeedbackURL}
        target="_blank"
        rel="noopener noreferrer"
        title={collapsed ? "反馈" : undefined}
        className={$("nav-item", collapsed && "justify-center px-0")}
      >
        <span className="i-ph:chat-circle-dots-duotone text-lg shrink-0" />
        {!collapsed && <span>反馈</span>}
      </a>
      <a
        href={RepoURL}
        target="_blank"
        rel="noopener noreferrer"
        title={collapsed ? "GitHub" : undefined}
        className={$("nav-item", collapsed && "justify-center px-0")}
      >
        <span className="i-ph:github-logo-duotone text-lg shrink-0" />
        {!collapsed && <span>GitHub</span>}
      </a>
      {enableLogin && (loggedIn
        ? (
            <button
              type="button"
              onClick={logout}
              title={collapsed ? "退出登录" : undefined}
              className={$("nav-item w-full", collapsed && "justify-center px-0")}
            >
              {userInfo.avatar
                ? <span className="h-5 w-5 rounded-full bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${userInfo.avatar})` }} />
                : <span className="i-ph:user-circle-duotone text-lg shrink-0" />}
              {!collapsed && (
                <>
                  <span className="flex-1 truncate text-left">{userInfo.name || "已登录"}</span>
                  <span className="text-xs color-fg-subtle">退出</span>
                </>
              )}
            </button>
          )
        : (
            <button
              type="button"
              onClick={login}
              title={collapsed ? "CZL Connect 登录" : "登录后关注的源可在多设备同步"}
              className={$("nav-item w-full", collapsed && "justify-center px-0")}
            >
              <span className="i-ph:sign-in-duotone text-lg shrink-0" />
              {!collapsed && <span>CZL Connect 登录</span>}
            </button>
          ))}
    </div>
  )
}
