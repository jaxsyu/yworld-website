# Yworld 产品落地页

[Yworld](https://github.com/jaxsyu/y-world) 桌面产品的营销站点：**Astro 7**、**TypeScript**、**Tailwind CSS v4**，静态部署。

| 路径 | 语言 |
|------|------|
| `/` | English |
| `/zh/` | 简体中文 |

## 快速开始

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出 dist/
npm run preview
```

## 环境变量

复制 `.env.example` 并按需修改：

| 变量 | 说明 |
|------|------|
| `SITE` | Canonical / Open Graph 根 URL，默认 `https://yworld.example` |
| `GITHUB_TOKEN` | 可选；CI 构建时降低 GitHub API 限流 |

构建时会拉取 [y-world Releases](https://github.com/jaxsyu/y-world/releases) 最新版写入下载按钮与更新日志；失败时使用内置兜底版本。

## 项目结构

```text
src/
├── i18n/           # Dictionary 类型 + en.ts / zh.ts
├── components/     # 落地页区块
├── layouts/        # BaseLayout（SEO、ClientRouter、JSON-LD）
├── lib/            # releases、schema
├── pages/          # / 与 /zh/
├── scripts/        # 主题内联、客户端导航脚本
└── styles/         # global.css（令牌）、app-window.css
docs/
└── ARCHITECTURE.md # 架构与设计决策（推荐阅读）
```

## 设计与行为摘要

- **主题**：默认浅色；`data-theme` + `localStorage['yw-theme']` 切换深色。
- **i18n**：中英分路由静态生成；改文案请只编辑 `src/i18n/en.ts` 与 `zh.ts`。
- **语言切换**：View Transitions + 预取另一语言页，同站内接近即时切换（详见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)）。

初始 HTML 原型仅保留在本地（`yworld-landing.html` 已加入 `.gitignore`），不参与构建。

## 部署

任意静态托管（GitHub Pages、Cloudflare Pages、OSS 等）指向 `dist/` 即可。设置生产环境 `SITE` 为真实域名后重新 `npm run build`。

## 相关仓库

- 应用源码：https://github.com/jaxsyu/y-world  
- 本站源码：https://github.com/jaxsyu/yworld-website  