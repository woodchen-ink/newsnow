import { defineConfig, presetIcons, presetWind3, transformerDirectives, transformerVariantGroup } from "unocss"
import { hex2rgba } from "@unocss/rule-utils"
import { sources } from "./shared/sources"

export default defineConfig({
  mergeSelectors: false,
  transformers: [transformerDirectives(), transformerVariantGroup()],
  presets: [
    presetWind3(),
    presetIcons({
      scale: 1.2,
    }),
  ],
  rules: [
    [/^sprinkle-(.+)$/, ([_, d], { theme }) => {
      // @ts-expect-error >_<
      const hex: any = theme.colors?.[d]?.[400]
      if (hex) {
        return {
          "background-image": `radial-gradient(ellipse 80% 80% at 50% -30%,
         rgba(${hex2rgba(hex)?.join(", ")}, 0.3), rgba(255, 255, 255, 0));`,
        }
      }
    }],
    [
      "font-brand",
      {
        "font-family": `"Baloo 2", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Liberation Mono", "Courier New", monospace; `,
      },
    ],
  ],
  shortcuts: {
    // 颜色全部走 src/styles/globals.css 里的设计令牌, 明暗两套由 html.dark 切换
    "color-base": "color-fg",
    "bg-base": "bg-surface",
    "btn": "color-fg-subtle hover:color-fg cursor-pointer transition-colors",
    // 侧栏 / 抽屉导航条目: hover 用半透明 accent, 当前项用品牌浅底, 两态可区分
    "nav-item": "flex items-center gap-2.5 h-9 px-2.5 rounded-lg text-sm color-fg-muted hover:(bg-surface-accent color-fg) cursor-pointer transition-colors",
    "nav-item-active": "bg-brand-soft! color-brand-strong! font-medium",
  },
  safelist: [
    ...["orange", ...new Set(Object.values(sources).map(k => k.color))].map(k =>
      `bg-${k} color-${k} border-${k} sprinkle-${k} shadow-${k}
       bg-${k}-500 color-${k}-500
       dark:bg-${k} dark:color-${k}`.trim().split(/\s+/)).flat(),
  ],
  extendTheme: (theme) => {
    // @ts-expect-error >_<
    theme.colors.primary = theme.colors.red
    // 设计令牌映射: bg-surface-card / border-line / color-fg-muted / bg-brand-soft ...
    // @ts-expect-error >_<
    theme.colors.surface = {
      DEFAULT: "var(--background)",
      subtle: "var(--background-subtle)",
      card: "var(--card)",
      popover: "var(--popover)",
      muted: "var(--muted)",
      secondary: "var(--secondary)",
      accent: "var(--accent)",
    }
    // @ts-expect-error >_<
    theme.colors.line = "var(--border)"
    // @ts-expect-error >_<
    theme.colors.fg = {
      DEFAULT: "var(--foreground)",
      muted: "var(--foreground-muted)",
      subtle: "var(--foreground-subtle)",
    }
    // @ts-expect-error >_<
    theme.colors.brand = {
      DEFAULT: "var(--brand)",
      strong: "var(--brand-strong)",
      soft: "var(--brand-soft)",
    }
    // @ts-expect-error >_<
    theme.boxShadow = { ...theme.boxShadow, card: "var(--shadow-card)", popover: "var(--shadow-popover)" }
    return theme
  },
})
