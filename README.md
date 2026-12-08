# dsh-task-board · 任务看板

<p align="center">
  <img src="./assets/icon-180.png" width="84" height="84" alt="dsh-task-board icon" />
</p>

<h3 align="center">为 DeepSeek Harness 打造的本地优先可视化工作看板插件</h3>

<p align="center">
  多模块瀑布流拖拽看板 · 本周已完成自动汇总 · 一键生成周报/待办 · 城市天气 & 每日一句 · 零构建即装即用
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jellywong/dsh-task-board"><img src="https://img.shields.io/npm/v/%40jellywong%2Fdsh-task-board?color=6d7cff&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/@jellywong/dsh-task-board"><img src="https://img.shields.io/npm/dw/%40jellywong%2Fdsh-task-board?color=8b5cf6&label=weekly%20downloads" alt="npm weekly downloads" /></a>
  <a href="https://github.com/Jellydidy/dsh-task-board/actions/workflows/ci.yml"><img src="https://github.com/Jellydidy/dsh-task-board/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://jellydidy.github.io/dsh-task-board/"><img src="https://img.shields.io/badge/Live-Demo-22a355" alt="Live Demo" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="https://jellydidy.github.io/dsh-task-board/">在线体验 Live Demo</a> •
  <a href="#快速安装">快速安装</a> •
  <a href="#界面预览">界面预览</a> •
  <a href="#核心特性">核心特性</a> •
  <a href="#反馈与迭代">反馈与迭代</a> •
  <a href="#english">English</a>
</p>

---

## 为什么做这个插件？

写代码和推进项目时，我们需要的不只是扁平的 TODO 清单，而是一个**按模块归类、顺滑拖拽、周五一键出周报**的个人工作台：

- **纯本地隐私运行**：不依赖后端数据库，不注册任何会污染上下文的模型工具，任务数据始终留在你的浏览器 `localStorage` 中；
- **DeepSeek Harness 原生集成**：在**左侧导航栏**直接提供「任务看板」全宽工作区入口（带实时待办角标），同时支持在会话顶栏与右侧边栏呼出，并可一键 **⤢ 全屏展开**；
- **零构建即装即用**：纯 ESM + 单文件内嵌架构，**无需 npm install 脚本或编译步骤**，一行命令直接从 GitHub 安装。

---

## 界面预览

### 浅色主视图（瀑布流看板 + 今日天气/每日一句 + 本周已完成）

![浅色模式预览](./assets/preview-light.png)

### 深色模式

![深色模式预览](./assets/preview-dark.png)

### 一页全览引导蒙层（首次打开弹出，随时点 `?` 重开）

![一页引导蒙层预览](./assets/preview-guide.png)

---

## 快速安装

### 1. 桌面端图形界面安装（无需命令行 · 推荐）

1. 打开 DeepSeek Harness 桌面端，在左侧栏底部进入 **插件（Plugins）**（或 **设置 → 插件**）。
2. 点击 **添加插件（Add plugin）**，输入包名（推荐，支持内置更新按钮与国内镜像加速）：
   - `@jellywong/dsh-task-board`
   - 或 GitHub / 预构建包：`https://github.com/Jellydidy/dsh-task-board/releases/latest/download/dsh-task-board.tgz`、`github:Jellydidy/dsh-task-board`
3. 安装完成后点击 **立即启用（Enable now）**，如提示需要刷新/重启客户端，按提示重启或刷新即可。
4. 通过 `@jellywong/dsh-task-board` 安装的用户，后续发布新版本会在插件详情页直接出现 **更新（Update）** 按钮。

### 2. CLI 安装（适合命令行启动 `dsh web` 的用户）

```bash
dsh plugin add @jellywong/dsh-task-board
# 指定 web profile：
dsh plugin --profile web add @jellywong/dsh-task-board
# 或从 GitHub 安装：
dsh plugin add github:Jellydidy/dsh-task-board
```

### 3. 如何打开

- **方式一（推荐 · 左侧边栏主入口）**：在 DSH **左侧导航栏**中直接点击 **「任务看板 / Task Board」**（带实时待办数角标），主画布即刻全宽展开完整任务看板。
- **方式二（会话内快捷入口）**：点击任意会话右上角工具栏中的 **看板图标**，或在右侧栏点击 `+` 新建 **「任务看板」** 标签页；在右侧栏中点击顶栏 `⤢` 可一键展开全屏。
- **方式三（在线 / 独立运行）**：直接访问 [在线体验页](https://jellydidy.github.io/dsh-task-board/)，或用浏览器打开仓库内的 `board.html`。

---

## 核心特性

### 1. 多模块瀑布流看板
- 支持自由新建、重命名模块，提供 **8 种柔美配色** 与 **自定义 Emoji 图标**。
- 模块内输入回车即添加任务；**粘贴多行文本**自动拆分为批量任务。
- 双击模块标题或任务文字即可就地编辑；支持 `★` 标记重点任务、隐藏已完成、模块内已完成沉底与归档。

### 2. 平滑自由拖拽
- **任务拖拽**：支持在模块内调整优先级顺序，也支持跨模块流转。
- **模块拖拽**：按住模块标题栏即可拖动调整整个看板的模块排列（FLIP 动画 + 防抖）。

### 3. 本周已完成自动汇总 & 一键周报
- 任意任务勾选完成后，自动收集进右侧 **「本周已完成」** 面板，按模块分组并绘制本周每日完成柱状图，同时显示与上周的对比趋势。
- 支持翻看往周完成记录；点击已完成条目可直接在看板中高亮定位。
- **📋 复制周报**：按模块分组导出本周已完成清单，直接粘贴进周报或群消息。
- **🗒 复制待办**：按模块导出所有未完成任务（重点任务置顶），轻松规划下周事项。

### 4. 今日城市天气 & 每日一句
- 实时获取所选城市的天气、当前温度、体感温度、最高/最低温与湿度（基于 Open-Meteo 免费接口，本地缓存 30 分钟），支持中文/拼音搜索城市及浏览器定位。
- 内置 36 条精选中文短句，涵盖 **智慧**、**激励**、**关爱** 三个主题，支持点击主题标签切换、点击 `↻` 随机换句、点击句子一键复制。

### 5. 本地隐私与自动文件同步
- 所有数据默认保存在浏览器的 `localStorage` 中，不上传任何服务器。
- 支持 JSON 备份导入导出；在 Chrome / Edge 独立窗口下还支持 **自动同步到本地 JSON 文件**，每次修改自动落盘。

## 快捷键与技巧

| 操作 | 快捷方式 |
| --- | --- |
| 快速搜索任务 | `/` |
| 全局撤销（支持最近 80 步） | `⌘Z` / `Ctrl+Z` |
| 关闭引导 / 弹窗 / 退出全屏 | `Esc` |
| 批量添加任务 | 在输入框内粘贴多行文本 |
| 编辑模块名 / 任务内容 | 双击对应文字 |
| 全屏看板（DSH 右侧栏内） | 点击顶栏 `⤢` |

---

<a id="english"></a>

## English

**dsh-task-board** is a local-first, zero-build Kanban task board plugin for **DeepSeek Harness (`dsh`)**.

- **Live Demo**: <https://jellydidy.github.io/dsh-task-board/>

### Install & Open

**Desktop GUI (no CLI required):**

1. Open **Plugins** (or **Settings → Plugins**) in DeepSeek Harness.
2. Click **Add plugin** and enter `@jellywong/dsh-task-board` (recommended for in-app version checks & updates), or `https://github.com/Jellydidy/dsh-task-board/releases/latest/download/dsh-task-board.tgz`.
3. Click **Enable now** and reload/restart if prompted.

**CLI:**

```bash
dsh plugin add @jellywong/dsh-task-board
# Or from GitHub:
dsh plugin add github:Jellydidy/dsh-task-board
```

Click **Task Board** in the **left sidebar** for the full-width workspace, or click the board icon in any conversation header / `+` in the right sidebar.

### Highlights

- **Modular Masonry Kanban**: Create color-coded modules with custom emojis, paste multi-line text to batch-add tasks, double-click to edit inline, and star priority items.
- **Smooth Drag & Drop**: Drag tasks across modules or reorder modules smoothly.
- **Weekly Completion Tracker**: Checked tasks automatically aggregate into the **Completed This Week** panel with a 7-day chart, week-over-week comparison, and one-click copy for weekly reports or next-week plans.
- **Weather & Daily Quotes**: Live city weather via Open-Meteo + 36 curated quotes (Wisdom, Inspiration, Care) with random rotation.
- **Fullscreen Expand in DSH**: Click `⤢` inside the right-sidebar panel to expand into a full-screen workspace, and `Esc` to return.
- **One-Page Quick Guide**: First launch opens a concise single-page overlay summarizing every feature (re-open anytime via `?`).
- **Privacy First**: Pure client-side UI (`localStorage` + optional JSON export / File System Access sync). Zero model-tool bloat, zero server uploads.

## 反馈与迭代

欢迎任何使用建议与问题反馈（看板内的右上角 `⋯` 与底部栏也可一键直达）：

- **提 Bug / 功能建议**：[提交 Issue](https://github.com/Jellydidy/dsh-task-board/issues/new/choose)（内置结构化表单，10 秒即可提交）
- **交流玩法与投票**：[GitHub Discussions](https://github.com/Jellydidy/dsh-task-board/discussions)
- 如果觉得好用，点个 **Star ⭐** 会帮更多 DeepSeek Harness 用户看到它。

## License

[MIT](./LICENSE)
