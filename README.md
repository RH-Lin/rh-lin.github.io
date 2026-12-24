# Ronghao Lin — Academic Homepage

个人学术主页，基于 **Jekyll 静态站点 + YAML 数据 + 原生 HTML/CSS/JS**，部署于 GitHub Pages（`rh-lin.github.io`）。无前端框架、无运行时依赖、无构建工具链。

Copyright: Ronghao Lin.

## 快速开始

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

> 参考与致谢：[acad-homepage](https://github.com/RayeRen/acad-homepage.github.io)、[academicpages](https://github.com/academicpages/academicpages.github.io)。

## 目录结构

```
_config.yml              站点配置：标题、描述、站点 URL、kramdown
_data/                   所有可编辑内容（与页面布局解耦）
  pi.yml                 个人信息与社交链接
  news.yml               新闻
  project.yml            项目
  pub_types.yml          论文分类（types）与研究方向（topics）
  pub_*.yml              按分类拆分的论文数据
_includes/               可复用模板
  head.html              meta / OG / JSON-LD / 字体 / 样式 / 脚本
  header.html            顶栏与导航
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
sitemap.xml robots.txt
```

## 内容维护

所有日常更新只需改 `_data/` 里的 YAML，不必碰 HTML/CSS。

### 论文（`_data/pub_conference.yml`、`pub_journal.yml` 等）

| 字段 | 说明 |
| --- | --- |
| `title` | 论文标题（必填） |
| `venue.name` / `venue.full` / `venue.short` / `venue.note` | 会议/期刊名、全称、缩写、备注（如 Findings、Oral 场次） |
| `year` | 年份，自动进入年份筛选器 |
| `authors` | 作者串，可含 `<strong>` 强调本人姓名、`<sup>*</sup>` / `<sup>#</sup>` |
| `highlight` | 如 `Oral`，以玫红强调色显示 |
| `selected` | `true` 时进入 Selected Publications 视图并显示天蓝竖线标记 |
| `topics` | 研究方向 key 数组，取自 `pub_types.yml` |
| `abstract` | 可选；填写后 `details` 面板会展开摘要 |
| `bibtex` | 可选；填写后优先使用手写 BibTeX，否则按元数据自动生成 |
| `link.paper` / `link.code` / `link.project` / `link.pdf` / `link.demo` / `link.bibtex` | 快捷访问链接，按需填写 |
| `promote.name` / `promote.link` | 附加链接（如 "Presented at EMNLP 2023"） |

新增分类：在 `_data/pub_types.yml` 的 `types` 中加一项并新建对应 `pub_*.yml`；新增研究方向：在 `topics` 中加一项，再给论文填 `topics` key。页面、筛选器、跳转锚点与 BibTeX 类型会自动同步。

> 现有 `pub_preprint.yml` / `pub_survey.yml` / `pub_benchmark.yml` / `pub_other.yml` 保留为注释占位，分类本身已注册在 `pub_types.yml` 中，填入数据后即自动显示。

### 其它数据

- **个人信息**：`_data/pi.yml`。`photo_webp` 为头像优化图；`email2` / `twitter` / `cv` 目前为注释占位，填入后侧栏自动出现。
- **新闻**：`_data/news.yml`，`headline` 支持 Markdown 与 HTML。首页显示前 7 条。
- **项目**：`_data/project.yml`，`photo.optimized` 指向 WebP 优化图（`<picture>` 自动回退原图）。
- **页面正文**：`_pages/*.html`。这些文件是纯 HTML 模板（不是 Markdown），编辑时沿用既有 class 即可保持版式一致。

### 图片优化

`assets/project_imgs/*.webp` 与 `assets/pi_imgs/BlackCat.webp` 为压缩副本，原图全部保留。新增图片建议同时提供 WebP 版本并在数据文件里登记 `optimized` 字段。大图务必加 `loading="lazy"`（模板已默认加上）。

## 设计系统

- **配色**：沿用原站调色板 — 白/浅灰底、`#158CBA` 链接、`#88ccff` 天蓝品牌色、`#DE426B` 玫红强调色。暗色模式仅切换中性色阶并提亮强调色，保持色相一致。变量集中在 `css/main.scss` 的 `:root` / `:root[data-theme="dark"]`。
- **字体**：正文 Source Sans Pro（Google Fonts，`display=swap`），标题衬线系统字体栈，年份/venue/链接用等宽字体；中文回退 PingFang SC / Microsoft YaHei / Noto Serif CJK。
- **排版**：`.page-title`（衬线大标题）、`.section-title`（编号 + 细线 + 大字距小标题）、`.pub-group-title`、`.entry-list`（日期列对齐）、`.topic-block`（左侧细线，替代旧灰底圆角框）。
- **间距**：4px 基准的 `--space-*` 令牌；圆角仅 4px；不使用渐变、玻璃形态与卡片阴影。
- **断点**：≥1250px 三栏（个人资料 / 正文 / News）；900–1249px 两栏 + News 并列；<900px 单栏 + 顶部横向资料卡 + 汉堡导航；<620px 进一步收紧。
- **主题**：`js/site.js` 写入 `localStorage['rh-theme']`，`head.html` 在首屏前应用以避免闪烁；未手动设置时跟随系统。
- **动效**：平滑滚动、导航高亮、极轻的入场淡入与悬停反馈；全部受 `prefers-reduced-motion` 控制。

## 交互功能（Publications）

`Selected / All` 切换、年份/方向/类型筛选、`details` 展开（摘要 + 元数据 + BibTeX）、`bibtex` 一键复制均由 `js/site.js` 完成。论文文本由 Liquid 直接输出在静态 HTML 中，因此搜索引擎与无 JS 环境都能读到完整成果列表。

## SEO 与统计

- 每页 canonical、description、Open Graph / Twitter Card；`Person` + `WebSite` JSON-LD；`sitemap.xml` 与 `robots.txt`。
- `head.html` 仅在 `JEKYLL_ENV=production` 时加载 Google Analytics（`UA-82472331-1`）。
- 访问计数使用不蒜子（仅在 `rh-lin.github.io` 域名下加载，本地预览自动隐藏，避免显示 localhost 共享计数）；访客地图使用 ClustrMaps，以卡片形式放在首页侧栏，可见时延迟加载，无独立页面。
- Google Scholar 引用数 badge 由 `.github/workflows/google_scholar_crawler.yaml` 每天 08:00 UTC 抓取到 `google-scholar-stats` 分支。配置方式：在仓库 `Settings → Secrets → Actions` 添加 `GOOGLE_SCHOLAR_ID`（Google Scholar 主页 URL 中 `user=` 后的 ID），并把 `Settings → Actions → General → Workflow permissions` 设为 `Read and write permissions`。

## 重构记录

- 移除 Bootstrap 3 Sass / jQuery / Bootstrap JS / Font Awesome CDN / Academicons CDN 与缺失的字体文件，改为自建设计系统与内联 SVG 图标；修复已失效的 `cdn.rawgit.com` Academicons 与 favicon 路径、不存在的 `compress` 布局、Analytics `pagevisit` 拼写。
- 所有原先被注释或未显示的板块（Research Statement、Teaching、Miscellaneous、News、Pagevisit、Preprint/Survey/Benchmark/Others 分类、组织者/成员/编辑等注释条目）均予保留并可访问。
- 修正明显拼写错误（`psyhcology`、`Univeristy` / `Univerisy`、`Retrive Augmentated`），不改变任何学术信息或链接。
