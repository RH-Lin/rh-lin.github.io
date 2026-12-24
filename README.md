# Ronghao Lin — Academic Homepage

Copyright: Ronghao Lin.

个人学术主页，部署于 GitHub Pages（`rh-lin.github.io`）。站点基于 **Jekyll 静态站点 + YAML 数据 + 原生 HTML/CSS/JS**：没有前端框架、没有运行时依赖、没有前端构建工具链；Jekyll 只在本地或 GitHub Pages 构建时把模板与数据编译成静态 HTML。

站点提供首页三栏资料 / 正文 / News 布局、Light/Dark 主题、响应式断点、可筛选的 Publications（Selected / All、年份 / 方向 / 类型、摘要展开、BibTeX 一键复制），并内置 SEO（canonical、OG / Twitter Card、JSON-LD、sitemap）、无障碍支持与图片优化。个人资料、新闻、项目、论文等结构化内容放在 `_data/*.yml`；页面叙述性文字放在 `_pages/*.html`。

> 参考与致谢：[acad-homepage](https://github.com/RayeRen/acad-homepage.github.io)、[academicpages](https://github.com/academicpages/academicpages.github.io)。

## 快速开始

环境：Ruby + Jekyll 4（GitHub Pages 自带的构建环境即可，本地推荐 Ruby 3.x / Jekyll 4.x）。

```bash
jekyll serve          # http://localhost:4000
jekyll build           # 生成静态文件到 _site/
```

若习惯用 Bundler 管理 gem，可自行新建 `Gemfile` 后执行 `bundle install && bundle exec jekyll serve`。本仓库不附带 `Gemfile` / `Gemfile.lock`，避免锁定本机不存在的 Jekyll 版本。

推送到 `main` 分支后 GitHub Pages 自动构建。页面 URL 沿用 front matter 里的 `permalink`（`/`、`/publication`、`/research` …），无需额外配置。

> 更新线上仓库时请整体覆盖同步，不要只上传单个文件：`_includes/head.html` 为 CSS / JS 附加了 `?v={{ site.time | date: '%s' }}` 版本号，混用不同批次的 HTML 与 CSS 会导致线上布局错乱。若仍看到旧版式，用无痕窗口或强制刷新清缓存。
>
> `_includes/head.html` 里 `js/site.js` **只能引用一次**：重复引用会把主题按钮与 More 菜单的点击事件绑定两遍，切换互相抵消，表现为"点了没反应"。`js/site.js` 已内置防重复初始化保护，但仍建议只保留一行。自检：浏览器控制台执行 `document.querySelectorAll('script[src*="site.js"]').length`，结果应为 `1`。

## 目录结构

```
_config.yml              站点配置：标题、描述、站点 URL、kramdown
_data/                   结构化内容（与页面布局解耦）
  pi.yml                 个人信息与社交链接
  news.yml               新闻
  project.yml            项目
  pub_types.yml          论文分类（types）与研究方向（topics）
  pub_*.yml              按分类拆分的论文数据
_includes/               可复用模板
  head.html              meta / OG / JSON-LD / 字体 / 样式 / 脚本
  header.html            顶栏与导航（nav_items / more_items）
  profile.html           左侧个人资料（原 pi.html / sidebar.html 的薄封装仍保留）
  news.html visits.html  首页右栏组件
  pub-item.html          单篇论文条目
  icons.html             内联 SVG 图标 sprite
  footer.html analytics.html
_layouts/                 default / homelayout / textlayout / page / post / gridlay
_pages/*.html             各页面内容（带 front matter 的纯 HTML，不经过 Markdown 转换）
css/main.scss             设计系统（编译为 css/main.css）
js/site.js                主题、导航、筛选、BibTeX、复制、微交互
assets/                   图片与 OG 卡片
sitemap.xml robots.txt    SEO 辅助文件
favicon.ico               站点图标（黑猫，多尺寸 ICO）
assets/pi_imgs/BlackCat_favicon.png / BlackCat_apple.png   站点图标 PNG / iOS 桌面图标
```

`_layouts/default.html` 负责整页骨架，`homelayout` 用于首页三栏，`textlayout` 用于带左侧资料栏的内容页，`page` 用于 404 等单栏页。`_config.yml` 的 `include` 列表包含 `_pages`，让该目录下的文件参与构建。

## 内容维护

内容分两类：**结构化数据改 `_data/*.yml`**，**页面叙述性文字改 `_pages/*.html`**。改完保存后 `jekyll serve` 会自动重建，推送到 `main` 即自动发布。

### 论文（`_data/pub_conference.yml`、`pub_journal.yml` 等）

| 字段                                                                                     | 说明                                                       |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `title`                                                                                | 论文标题（必填）                                                 |
| `venue.name` / `venue.full` / `venue.short` / `venue.note`                             | 会议/期刊名、全称、缩写、备注（如 Findings、Oral 场次）                      |
| `year`                                                                                 | 年份，自动进入年份筛选器                                             |
| `authors`                                                                              | 作者串，可含 `<strong>` 强调本人姓名、`<sup>*</sup>` / `<sup>#</sup>` |
| `highlight`                                                                            | 如 `Oral`，以玫红强调色显示                                        |
| `selected`                                                                             | `true` 时进入 Selected Publications 视图并显示天蓝竖线标记             |
| `topics`                                                                               | 研究方向 key 数组，取自 `pub_types.yml`                           |
| `abstract`                                                                             | 可选；填写后 `details` 面板会展开摘要                                 |
| `bibtex`                                                                               | 可选；填写后优先使用手写 BibTeX，否则按元数据自动生成                           |
| `link.paper` / `link.code` / `link.project` / `link.pdf` / `link.demo` / `link.bibtex` | 快捷访问链接，按需填写                                              |
| `promote.name` / `promote.link`                                                        | 附加链接（如 "Presented at EMNLP 2023"）                        |

新增分类：在 `_data/pub_types.yml` 的 `types` 中加一项并新建对应 `pub_*.yml`；新增研究方向：在 `topics` 中加一项，再给论文填 `topics` key。页面、筛选器、跳转锚点与 BibTeX 类型会自动同步。

> 现有 `pub_preprint.yml` / `pub_survey.yml` / `pub_benchmark.yml` / `pub_other.yml` 保留为注释占位，分类本身已注册在 `pub_types.yml` 中，填入数据后即自动显示。

### 其它数据

- **个人信息**：`_data/pi.yml`。`photo_webp` 为头像优化图；`email2` / `twitter` / `cv` 目前为注释占位，填入后侧栏自动出现。
- **新闻**：`_data/news.yml`，`headline` 支持 Markdown 与 HTML。首页右栏显示前 7 条，`/news` 显示全部。
- **项目**：`_data/project.yml`，`photo.optimized` 指向 WebP 优化图（`<picture>` 自动回退原图）。
- **论文分类与方向**：`_data/pub_types.yml`，控制 Publication 页的分组标题、锚点与筛选按钮。


### 需要编辑 HTML 的页面（`_pages/*.html`）

这些文件是**带 front matter 的纯 HTML 模板**，不经过 Markdown 转换；页面上的叙述文字、小节标题、获奖 / 服务 / 教学条目都直接写在 HTML 里。除数据驱动的 Publication / Project / News 三页外，更新文字内容都需要编辑对应 `.html` 文件。编辑时沿用既有 class 与标签层级即可保持版式不变。

| 文件                        | 路由             | 内容来源        | 说明                                                                          |
| ------------------------- | -------------- | ----------- | --------------------------------------------------------------------------- |
| `_pages/home.html`        | `/`            | **需改 HTML** | 首页正文（Profile / Research 两节），`layout: homelayout`，右侧 News / 访客卡片由 include 提供 |
| `_pages/research.html`    | `/research`    | **需改 HTML** | Research Statement 与研究主题框                                                   |
| `_pages/award.html`       | `/award`       | **需改 HTML** | Achievements：荣誉、资助、竞赛、求学期间获奖                                                |
| `_pages/service.html`     | `/service`     | **需改 HTML** | Professional Service：组织任职、会议 / 期刊审稿与编委                                      |
| `_pages/teaching.html`    | `/teaching`    | **需改 HTML** | Teaching：邀请报告、课程、指导学生                                                       |
| `_pages/misc.html`        | `/misc`        | **需改 HTML** | Miscellaneous：常用链接                                                          |
| `_pages/404.html`         | `/404.html`    | **需改 HTML** | 404 提示语；h1 由 `page` 布局按 `title` 输出                                          |
| `_pages/publication.html` | `/publication` | 数据驱动        | 结构 / 筛选器模板；列表来自 `pub_*.yml`，一般无需改动                                          |
| `_pages/project.html`     | `/project`     | 数据驱动        | 项目列表来自 `project.yml`，一般无需改动                                                 |
| `_pages/news.html`        | `/news`        | 数据驱动        | 新闻列表来自 `news.yml`，一般无需改动                                                    |

五个主要正文页的现有小节（编号、标题与 `id`）如下，新增记录时放进对应小节即可：

| 页面              | 小节                                                                                                                                                                                                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `home.html`     | `01` Profile（`profile`）、`02` Research（`research`）                                                                                                                                                                                                                                                                                          |
| `research.html` | `01` Research Block（`research-block`）、`02` Other Topics（`other-topics`）                                                                                                                                                                                                                                                                    |
| `award.html`    | `01` Honor and Award（`honor`）、`02` Funding（`funding`）、`03` Challenges（`challenges`）、`04` During Education (SYSU)（`during-education`）                                                                                                                                                                                                       |
| `service.html`  | `01` Organization Member（`organization`）、`02` Conference Session Chair / Co-Chair（`session-chair`）、`03` Conference (Senior) Area Chair / Senior Program Committee Member（`area-chair`）、`04` Conference Program Committee Member / Reviewer（`reviewer`）、`05` Journal Editorial Board（`editorial`）、`06` Journal Reviewer（`journal-reviewer`） |
| `teaching.html` | `01` Invited Talk / Tutorial（`talks`）、`02` Course（`courses`）、`03` Mentoring（`mentoring`）                                                                                                                                                                                                                                                   |

#### front matter

每个页面开头是固定的 YAML 头，`layout` 与 `permalink` 决定用哪个布局和访问路径，`title` / `description` 供 `<title>`、meta description 与 OG / Twitter Card 使用：

```yaml
---
title: "Teaching | Ronghao Lin"
layout: textlayout
description: "Invited talks, courses and mentoring by Ronghao Lin."
permalink: /teaching
---
```

不要随意改 `layout` / `permalink`；`sitemap: false`（404 页使用）可把页面从 `sitemap.xml` 中排除，其余页面由 `sitemap.xml` 自动遍历 `site.html_pages` 收录。

#### 页面骨架与常用 class

正文只负责 `{{ content }}` 部分，外层 `<main>` / 资料栏 / `.content-col` 由布局输出。常用结构：

```html
<h1 class="page-title">Achievements</h1>

<section class="section" id="honor">
  <h2 class="section-title"><span class="section-index">01</span> Honor and Award</h2>
  <ul class="entry-list">
    <li><span class="entry-when">2025</span><span>NeurIPS 2025 Student Scholarship</span></li>
  </ul>
</section>
```

| class                                            | 用途                                         |
| ------------------------------------------------ | ------------------------------------------ |
| `.page-title`                                    | 页面衬线大标题                                    |
| `.section` / `.section-title` / `.section-index` | 带编号的小节标题（编号手写，用于锚点与视觉对齐）                   |
| `.section-body`                                  | 小节正文容器（首页、Research 等使用）                    |
| `.entry-list` / `.entry-when`                    | 日期列对齐的条目列表（Awards / Teaching / Service 常用） |
| `.topic-block` / `.topic-title` / `.topic-lines` | 带左侧细线的研究主题框                                |
| `.statement-lede` / `.zh` / `.text-accent`       | Research 页引导句 / 中文段落 / 玫红强调文字              |
| `hr`                                             | 小节之间的细分隔线                                  |
| `ul` / `li` 嵌套一层                                 | 普通列表（Service、Miscellaneous 等）              |

标签内可直接写内联 HTML（`<a>`、`<strong>`、`<sup>`、`<img>` 等），与论文 `authors` 字段写法一致；`&` 需写成 `&amp;` 等 HTML 实体。

#### 常见增删改

```html
<!-- 在 Award 的 Honor and Award 小节加一条记录 -->
<li><span class="entry-when">2026</span><span>NeurIPS 2026 Student Scholarship</span></li>

<!-- 在任意 .section-body 里加一段文字 -->
<p>A new paragraph with a <a href="https://example.org">link</a>.</p>

<!-- 新增一个带编号的小节（编号顺延、id 唯一） -->
<section class="section" id="new-section">
  <h2 class="section-title"><span class="section-index">05</span> New Section</h2>
  <ul><li>First item</li></ul>
</section>
```

**暂不显示但需保留的内容请包在 HTML 注释里**，不要删除：首页 Research 节的三个 `topic-block`、Awards 的 2027-2029 资助条目、Service 的组织者条目、Research 页配图占位等都是这样保留的，去掉 `<!--` / `-->` 即可恢复显示。

新增页面时：复制一个同类页面的 front matter 与骨架 → 放到 `_pages/` → 在 `_includes/header.html` 的 `nav_items`（主导航）或 `more_items`（More 下拉）里追加 `名称:路径`。导航项高亮、移动端点按区域与 sitemap 都会自动生效。

### 图片优化

`assets/project_imgs/*.webp` 与 `assets/pi_imgs/BlackCat.webp` 为压缩副本，原图全部保留。新增图片建议同时提供 WebP 版本并在数据文件里登记 `optimized` 字段。大图务必加 `loading="lazy"`（模板已默认加上）。

**站点图标**（浏览器标签、书签、iOS 桌面图标）取自 `assets/pi_imgs/BlackCat.jpg`，由 `_includes/head.html` 中的三行 `<link rel="icon">` / `<link rel="apple-touch-icon">` 引用：`assets/pi_imgs/BlackCat_favicon.png`（128×128）、根目录 `favicon.ico`（16/32/48/64 多尺寸 ICO，兼容旧浏览器与默认 `/favicon.ico` 请求）、`assets/pi_imgs/BlackCat_apple.png`（180×180）。换图片时既可以直接覆盖这三个文件，也可以把这三行的 `href` 指向新图片（图片需为方形 PNG/WebP/ICO，放在 `assets/` 下并用 `relative_url`）。社交分享图为 `assets/og-card.png`，与站点图标相互独立。图标可用 [favicon-generator](https://redketchup.io/favicon-generator) 或 Pillow 重新生成。

## 设计系统

- **配色**：白 / 浅灰底、`#158CBA` 链接、`#88ccff` 天蓝品牌色、`#DE426B` 玫红强调色。暗色模式仅切换中性色阶并提亮强调色，保持色相一致。变量集中在 `css/main.scss` 的 `:root` / `:root[data-theme="dark"]`。
- **字体**：正文 Source Sans Pro（Google Fonts，`display=swap`），标题衬线系统字体栈，年份 / venue / 链接用等宽字体；中文回退 PingFang SC / Microsoft YaHei / Noto Serif CJK。
- **排版**：`.page-title`、`.section-title`、`.pub-group-title`、`.entry-list`、`.topic-block`（左侧细线，替代灰底圆角框）。
- **间距**：4px 基准的 `--space-*` 令牌；圆角仅 4px；不使用渐变、玻璃形态与卡片阴影。
- **断点**：≥1250px 三栏（个人资料 / 正文 / News）；900–1249px 两栏 + News 并列；<900px 单栏 + 顶部横向资料卡 + 汉堡导航；<620px 进一步收紧。
- **主题**：`js/site.js` 写入 `localStorage['rh-theme']`，`head.html` 在首屏前应用以避免闪烁；未手动设置时跟随系统。
- **动效**：平滑滚动、导航高亮、极轻的入场淡入与悬停反馈；全部受 `prefers-reduced-motion` 控制。

## 交互功能（Publications）

`Selected / All` 切换、年份 / 方向 / 类型筛选、`details` 展开（摘要 + 元数据 + BibTeX）、`bibtex` 一键复制均由 `js/site.js` 完成。论文文本由 Liquid 直接输出在静态 HTML 中，因此搜索引擎与无 JS 环境都能读到完整成果列表。

## SEO 与统计

- 每页 canonical、description、Open Graph / Twitter Card；`Person` + `WebSite` JSON-LD；`sitemap.xml` 与 `robots.txt`。
- `head.html` 仅在 `JEKYLL_ENV=production` 时加载 Google Analytics（`UA-82472331-1`）。
- 访问计数使用不蒜子（仅在 `rh-lin.github.io` 域名下加载，本地预览自动隐藏，避免显示 localhost 共享计数）；访客地图使用 ClustrMaps，以卡片形式放在首页侧栏，可见时延迟加载，无独立页面。
- Google Scholar 引用数 badge 由 `.github/workflows/google_scholar_crawler.yaml` 每天 08:00 UTC 抓取到 `google-scholar-stats` 分支。配置方式：在仓库 `Settings → Secrets → Actions` 添加 `GOOGLE_SCHOLAR_ID`（Google Scholar 主页 URL 中 `user=` 后的 ID），并把 `Settings → Actions → General → Workflow permissions` 设为 `Read and write permissions`。
