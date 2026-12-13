---
title: Blog（个人静态博客）
category: projects
tags: [astro, starlight, cloudflare-pages, static-site, writing]
source_repo: url:https://github.com/steroal/blog
sources:
  - repo:https://github.com/steroal/blog
  - conversation:2026-11-18
created: 2026-11-18T23:20:00
updated: 2026-11-18T23:20:00
summary: >-
  Astro 5 + Starlight 的个人博客，全静态托管在 Cloudflare Pages（steroal.pages.dev），源码在 M:/Wiki/projects/blog；写文章=在 src/content/docs/ 下加 md，发布=构建后整包 wrangler 上传，push 到 GitHub 不会自动上线。
provenance:
  extracted: 0.9
  inferred: 0.1
  ambiguous: 0.0
base_confidence: 0.85
lifecycle: draft
lifecycle_changed: 2026-11-18
---

# Blog

个人博客。定位是「工作之外的技术笔记：自建服务、静态站、AI 工具」，内容与站点代码同仓。

## What It Is

- 线上地址 https://steroal.pages.dev ，站点名 Steroal，全站简体中文（`defaultLocale: root`）。
- 技术栈：Astro 5.18 + `@astrojs/starlight` 0.35，静态输出；搜索用 Starlight 内置 Pagefind（`pagefind: true`）。
- 托管：Cloudflare Pages 项目名 `steroal`，**直接上传模式**，没有接 Git 自动构建。

## This Instance

| Fact | Value |
|---|---|
| 源码路径 | `M:\Wiki\projects\blog`（vault 内的项目，被 `.okignore` 与 `userIgnoreFilters` 排除在 wiki 索引外） |
| 仓库 | `https://github.com/steroal/blog`（origin/main，6 次提交，工作区干净） |
| 最近提交 | `d315fcf` 2026-11-04 23:12 — 页头样式修复、导航左移、hero/深色主题选择器修正 |
| 构建产物 | `dist/`、`.astro/`、`node_modules/`（含 541 个 md，故必须排除） |
| 分类目录 | `tinker/`（折腾）、`essay/`（随笔）、`library/`（索引）、`promilia/`（蓝色星原：总览 + `codex/` 图鉴，图鉴下分 `crafts` 工艺品 / `food` 料理） |
| 主题文件 | `src/styles/custom.css`，`:root` 变量改一处全站生效（`--sl-color-accent: #4242fa`、`--sl-content-width: 50rem`） |

## Writing Workflow

1. 在 `src/content/docs/<分类>/` 下新建 `.md`，frontmatter 只需 `title` / `description` / `sidebar.order`。
2. 正文不要再写一级标题——页面标题由 `title` 生成。
3. 侧边栏与首页列表自动生成，不用登记。
4. 新分类需要**四处**改动：建目录 + `astro.config.mjs` 的 `sidebar` + `src/components/HomeIndex.astro` 的 `SECTIONS` + `src/components/Header.astro` 的 `nav`。后两处漏改的表现是：首页有分类、顶栏没有导航。
5. 页面级样式一律写进 `src/styles/custom.css`，不要写在 `.mdx` 的 `<style>` 里——MDX 会把 CSS 的花括号当 JSX 表达式解析，`{` 直接报 `Could not parse expression with acorn`。

## Publishing

- `发布.bat`：先 `astro build` 再 `wrangler pages deploy dist --project-name=steroal --branch=main`，约 30 秒，看到 `Deployment complete` 即生效。
- 脚本会自己找 `node`：PATH 没有就退回 `C:\Users\steroal\.workbuddy\binaries\node\current\node.exe`，再退回 `versions\22.22.2-6\node.exe`。
- 关键坑：**只 push 到 GitHub 不会更新线上**。要 push 即发布，得在 Cloudflare 新建一个 Git 集成项目再把域名指过去。
- 回滚：Cloudflare 控制台 Deployments 保留每次产物；本地 `git log` 回退任何一版。

## Known Gotchas

- `src/content.config.ts` 的 `generateId` 负责剥掉文件名 `.md` 后缀，删了它 Astro 5.18 一个页面都生成不出来。
- `src/pages/` 不存在，路由完全由 Starlight 从 `src/content/docs/` 推出。
- 页头依赖 `Header.astro` 里的 `<script>`，漏闭合标签会静默丢失整段样式（`d315fcf` 就是在修这个）。
- **Astro 的 scoped `<style>` 不作用于 JS 动态创建的元素**。`document.createElement()` 出来的节点没有 `astro-xxxx` 作用域类，样式全部失效；组件里只要有 JS 渲染内容，`<style>` 就得写 `is:global`（参考 `PromiliaShopGraph.astro`）。
- **蓝色星原的分区结构**：`promilia/index`（总览）→ `promilia/codex/index`（图鉴 hub）→ `codex/crafts`、`codex/food`。两张图共用「三层常显 + 选中连线」的交互，数据在 `src/data/promilia-{goods,chain,icons,food,foodchain,profit}.ts`。
- 依赖 `requestAnimationFrame` / CSS 动画的入场效果在后台标签页会被节流：数字滚动要加 `setTimeout` 兜底，描线动画要在设置初值后强制 reflow 再归零；**关键内容不要用 `opacity: 0 → 1` 的动画做显示**（节流时会整块停在不可见），弹层遮罩更不能用 opacity 过渡——`opacity: 0` 的遮罩照样吃点击，第一次点击后整页就点不动了。
- `data-*` 驱动的列表在 `.astro` 里由 JS 生成时，节点没有 `astro-xxxx` 作用域类，样式一律写 `is:global`；`<style>` 里的 `@keyframes` 同样只对全局生效。

## Related

- [[index]]
- [[projects/libretv/libretv]]

## Sources

- [steroal/blog](https://github.com/steroal/blog) — `url:https://github.com/steroal/blog`
- `M:\Wiki\projects\blog\README.md`（项目内说明，2026-11-04）
