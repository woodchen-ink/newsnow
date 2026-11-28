import { ourongxing } from "@ourongxing/eslint-config"

// 显式标注为 ESLint Linter.Config[], 断开 composer 内部类型推断 (依赖升级后 TS2742 可移植性报错)
// react 配置与 @eslint-react 2.x 不兼容, 随上游移除
/** @type {import("eslint").Linter.Config[]} */
const config = ourongxing({
  type: "app",
  // 貌似不能 ./ 开头，
  ignores: ["src/routeTree.gen.ts", "imports.app.d.ts", "public/", ".vscode", "**/*.json", "vr/"],
})

export default config
