# Yworld 落地页架构说明

## 技术栈

| 层 | 选型 |
|----|------|
| 框架 | Astro 7（静态输出 `output: static`） |
| 语言 | TypeScript `strict` |
| 样式 | Tailwind CSS v4（`@tailwindcss/vite`）+ CSS 变量设计令牌 |
| 字体 | `@fontsource` 自托管（Inter、Slabo 27px；中文 Noto Sans/Serif SC 简体子集） |

## 路由与国际化

- 英文默认：`/`（`src/pages/index.astro`）
- 中文：`/zh/`（`src/pages/zh/index.astro`）
- Astro `i18n`：`defaultLocale: en`，`prefixDefaultLocale: false`
- 文案集中在 `src/i18n/types.ts`（`Dictionary` 接口）与 `en.ts` / `zh.ts`（`satisfies Dictionary`），页面与组件只读字典，避免中英错位且 TypeScript 可校验键完整性。
- 顶栏语言切换为普通 `<a href>`，配合 **View Transitions**（见下文）做同站客户端导航，SEO 仍保留独立 URL 与 `hreflang`。

## 主题

- **默认浅色**：`:root` 为 light token，`data-theme="dark"` 覆盖为深色。
- `<head>` 内联脚本在首屏与 `astro:after-swap` 时从 `localStorage['yw-theme']` 恢复，避免闪屏。
- 主题按钮逻辑在 `src/scripts/theme-inline.ts` 的 `clientNavScript` 中，随 `astro:page-load` 绑定。

## 构建时数据

`src/lib/releases.ts` 在页面 frontmatter 中 `await fetchLatestRelease()`：

- 请求 `GET /repos/jaxsyu/y-world/releases/latest`
- 解析 macOS ARM `.dmg`、Windows x64 `.msi`/`.exe`
- `releases/latest` 404 时（例如仅有 prerelease）改拉 `releases?per_page=1`；仍失败则兜底 `0.2.1-beta`

用于 Hero/底部 CTA 下载链接、Changelog、`SoftwareApplication` JSON-LD。

## 组件划分

| 组件 | 职责 |
|------|------|
| `Header` | 导航、GitHub、语言链接、主题 |
| `Hero` + `AppWindowDemo` | 首屏与应用窗口 Tab 轮播 |
| `FormatCards` | 三格式卡片 |
| `SafetyFlow` | 五步安全流程 + 两张说明卡 |
| `FeatureGrid` | 功能网格 |
| `CompareTable` | 对比表 |
| `Changelog` | 中英维护的版本条目（含发布日期）；下载链仍来自 Release |
| `FAQ` | 手风琴；数据同源生成 `FAQPage` schema（`src/lib/schema.ts`） |
| `FinalCTA` / `Footer` | 下载区与页脚 |

复杂 UI（应用窗口）样式在 `src/styles/app-window.css`，其余以 Tailwind + 全局令牌为主。

## 性能：语言切换

仍保持中英**各构建一页**，运行时加速靠：

1. `<ClientRouter />`（`astro:transitions`）— 同站链接客户端导航，复用已缓存的 CSS/JS/字体。
2. 对另一语言 `rel="prefetch"` + 语言按钮 `data-astro-prefetch="load"`。
3. `prefetchAll: false`，仅标记语言链接触发预取。
4. View Transition 动画约 120ms（`global.css`）。

## 结构化数据

`BaseLayout` 输出两段 `application/ld+json`：

- `SoftwareApplication`（版本、下载链自 Release）
- `FAQPage`（条目与 `dict.faq.items` 一致）

## 原型文件

初始单文件原型 `yworld-landing.html` 仅建议在本地保留对照，已列入 `.gitignore`，不纳入版本库。