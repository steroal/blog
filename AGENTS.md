# AGENTS.md — 项目协作硬规则

本文件只放必须遵守的规则与入口；详细设计参数与交互底线见 `DESIGN.md`，`impeccable` 设计上下文见 `.impeccable.md`。

## 项目概况

- Astro 5 + Starlight 0.35 静态博客，路由由 `src/content/docs/` 自动生成，全站静态部署到 Cloudflare Pages。
- 全局样式：`src/styles/custom.css`；自定义组件：`src/components/`（Starlight 覆盖项见 `astro.config.mjs`）。
- 做 UI、改版、配色、排版、动效或无障碍相关任务前，先读 `DESIGN.md` 与 `.impeccable.md`，并使用 `impeccable` 技能约束输出质量。

## 常用命令与部署红线

- 开发预览：`npm run dev`（http://localhost:4321）。
- 生产构建与预览：`npm run build` 后运行 `npm run preview`（Pagefind 搜索必须构建后测试才真实）。
- **严禁擅自部署**：未经用户明确指令，不得运行 `发布.bat`、`wrangler pages deploy` 或执行 `git push`。
- 本项目的线上发布方式是 `发布.bat` 本地构建后 wrangler 直传；push 到 GitHub 不会更新线上。git 提交前保留清晰变更范围，不混入无关文件。

## 技术与样式边界

- 坚持原生 `.astro` + scoped `<style>` + CSS 变量 + Starlight 组件覆盖；未经用户同意，不新增 Tailwind、React/shadcn 或其他依赖。
- 颜色、圆角、阴影优先使用 `--sl-*` 与 `--ink-*` 变量，不写来源不明的零散 hex 或魔法间距；浅色与深色主题必须同步检查。
- 50rem 是正文阅读轨宽度，不得为迁就数据组件全局拉宽；图鉴、排行榜、图谱可使用自己的宽容器档位。
- 图标用内联 SVG（`currentColor`）或构建期打包的图标集，不用 emoji 充当功能图标，不运行时请求外部图标 API。
- 新增动效只动 `transform` 与 `opacity`，不用回弹/弹性曲线做普通 UI 反馈（现有历史样式不在非相关改动中顺手大改）。

## 反 AI 审美负面清单

- 禁止滥用紫粉渐变文字/光晕、霓虹发光、毛玻璃堆叠。
- 禁止把内容硬套成「大 Hero + 三张图标特性卡 + CTA」的营销页模板。
- 禁止万物皆卡片、卡片套卡片、过度胶囊化圆角，以及无意义漂浮动画。
- 装饰必须服务「清透纸感 × 晴空蓝紫 × 图鉴精密感」，不压过正文阅读与数据可读性。

## 交互与无障碍底线

- 任何功能都能用键盘完成，不得只支持 Shift + 点击；`<button>` 不得呈现为可点但点击无效。
- 使用 `tabindex="-1"` 必须配套明确的可达路径（如方向键漫游）或合理的非交互语义，不能制造键盘死角或超长 Tab 链。
- 所有可聚焦元素必须有清晰可见的 `:focus-visible`，不被吸顶页头遮挡；焦点样式不得只靠颜色极浅变化。
- 开关类按钮同步 `aria-pressed` 与当前状态；同一 toggle 按钮的可访问名称保持稳定，动作说明可放 `title`。
- 必须支持 `prefers-reduced-motion: reduce`：关闭非必要位移/漂浮/闪烁动画与平滑滚动，保留即时的状态与焦点反馈。

## 设计流程与验收门禁

- **视觉大改先比稿**：涉及整体风格或页面结构重设计时，先在 `docs/design/prototypes/<主题>/` 产出 2–3 个独立静态 HTML 原型（不要放进 `src/pages/`），用浏览器截图让用户选定后再迁入生产代码。
- **参考拆解**：新参考存 `docs/design/refs/`（局部截图 + 同名 `.md` 参数拆解），不要只丢整页链接或长截图。
- **轻量改动**：仅改已批准 token 下的非交互文案、局部间距或圆角，且不触碰对比度/断点/布局时——跑构建并看目标视口截图与链接可达性。
- **完整验收（必须执行）**：凡改全局 CSS 变量/选择器、`Header`/`Hero`、断点/容器宽、主题/动效，或筛选/Tabs/弹窗/图谱/表格的交互状态：
  1. `npm run build` 通过，并用 `npm run preview` 验收；
  2. 用 Browser Use 在 375 / 768 / 1440 三档视口 × 明暗双主题检查关键页面；
  3. 本仓库重点验收页面：`/`（首页 Hero）、`/tinker/why-static-blog/`（长文）、`/library/bookmarks/`（索引筛选）、`/promilia/codex/food/`（料理图谱 + 料理排行）、`/promilia/codex/crafts/`（商店图谱）；
  4. 实际操作键盘与交互流程（移动抽屉、搜索含中文与零结果、Tabs/Esc、图谱单选/多选/方向键漫游、横向滚动容器、刷新与前进后退）；
  4. 页面无意外横向溢出（允许内层表格/图谱容器横滚）、console 与 `pageerror` 无新增报错，并保留关键改动前后截图证据。
- 未看截图、未实操前，不得宣称「视觉效果已验证」。当前项目尚未引入 Playwright，勿在文档或脚本里假定 `test:ui` 已存在。

## 偏好沉淀

用户每次否决某个颜色、间距、密度或动效时，把模糊评价转成一条具体可执行的规则（含数值或适用范围），追加到 `DESIGN.md` 的「偏好与禁区」并定期去重。
