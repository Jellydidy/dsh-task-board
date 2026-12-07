# dsh-task-board · 任务看板

<p align="center">
  <img src="./icon.svg" width="76" height="76" alt="dsh-task-board icon" />
</p>

<h3 align="center">为 DeepSeek Harness 打造的本地优先可视化工作看板插件</h3>

<p align="center">
  多模块拖拽看板 · 本周已完成自动汇总 · 一键生成周报/待办 · 城市天气 & 每日一句 · 零构建即装即用
</p>

<p align="center">
  <a href="#快速安装">快速安装</a> •
  <a href="#核心特性">核心特性</a> •
  <a href="#快捷键与技巧">快捷键与技巧</a> •
  <a href="#english">English</a>
</p>

---

## 为什么做这个插件？

写代码和推进项目时，我们需要的不只是扁平的清单，而是一个**一目了然、按模块归类、随时能出周报**的工作台：

- 不依赖后端数据库，不向模型透传你的个人待办，**纯浏览器本地运行**；
- 内嵌在 DeepSeek Harness 右侧边栏与会话顶栏，点击即可打开，也支持一键 **⤢ 全屏展开** 浏览多列瀑布流看板；
- 零构建纯 JS 分发，**无需编译步骤**，直接通过 GitHub 安装即可使用。

## 快速安装

### 1. CLI 一键安装（推荐）

```bash
dsh plugin add github:Jellydidy/dsh-task-board
```

如果你指定了 web profile：

```bash
dsh plugin --profile web add github:Jellydidy/dsh-task-board
```

安装完成后重启 `dsh web`（或刷新客户端）即可。

### 2. 如何打开

- **方式一**：点击任意会话右上角工具栏中的 **看板图标**（带待办数量角标），自动展开右侧栏并打开「任务看板」。
- **方式二**：在右侧栏点击 `+` 新建标签页，选择 **「任务看板 / Task Board」**。
- **方式三（独立运行）**：直接用浏览器打开仓库内的 `board.html` 也可独立使用。

> 首次打开会弹出**一页式使用指南蒙层**，一眼看完所有功能；后续随时点击顶栏 `?` 可重新查看。

## 核心特性

### 1. 多模块瀑布流看板
- 支持自由新建、重命名模块，提供 **8 种柔美配色** 与 **自定义 Emoji 图标**。
- 模块内输入回车即添加任务；**粘贴多行文本**自动拆分为批量任务。
- 双击模块标题或任务文字即可就地编辑；支持 `★` 标记重点任务、隐藏已完成、模块内已完成沉底与归档。

### 2. 平滑自由拖拽
- **任务拖拽**：支持在模块内调整优先级顺序，也支持跨模块流转。
- **模块拖拽**：按住模块标题栏即可拖动调整整个看板的模块排列（带 FLIP 动画与防抖）。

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

### Install

```bash
dsh plugin add github:Jellydidy/dsh-task-board
```

### Highlights

- **Modular Masonry Kanban**: Create color-coded modules with custom emojis, paste multi-line text to batch-add tasks, double-click to edit inline, and star priority items.
- **Smooth Drag & Drop**: Drag tasks across modules or reorder modules smoothly.
- **Weekly Completion Tracker**: Checked tasks automatically aggregate into the **Completed This Week** panel with a 7-day chart, week-over-week comparison, and one-click copy for weekly reports or next-week plans.
- **Weather & Daily Quotes**: Live city weather via Open-Meteo + 36 curated quotes (Wisdom, Inspiration, Care) with random rotation.
- **Fullscreen Expand in DSH**: Click `⤢` inside the right-sidebar panel to expand into a full-screen workspace, and `Esc` to return.
- **One-Page Quick Guide**: First launch opens a concise single-page overlay summarizing every feature (re-open anytime via `?`).
- **Privacy First**: Pure client-side UI (`localStorage` + optional JSON export / File System Access sync). Zero model-tool bloat, zero server uploads.

## License

[MIT](./LICENSE)
