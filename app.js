/* ============================================================
   SpatialX 官网脚本：中英切换 / 浅深主题 / releases.json 动态渲染
   无外部依赖。发布新版本只需编辑 releases.json。
   ============================================================ */
(function () {
  'use strict';

  var THEME_KEY = 'spatialx_theme';
  var LANG_KEY = 'spatialx_lang';

  /* ---------- 内置回退数据（与 releases.json 的 v1.0 保持一致） ----------
     以 file:// 直接打开页面时，部分浏览器会拦截 fetch('releases.json')，
     此时使用这份内置 v1.0，保证版本区仍可正常显示。 */
  var FALLBACK_DATA = {
    latest: '1.0.1',
    releases: [
      {
        version: '1.0.1',
        date: '2026-12-28',
        tag: 'stable',
        title: { zh: '桌面安装版 v1.0.1', en: 'Desktop installer v1.0.1' },
        summary: {
          zh: '新增 Windows 与 macOS 桌面安装包：下载后双击/拖入即可打开 SpatialX，不需要 Node.js、run.bat 或终端。',
          en: 'Adds Windows and macOS desktop installers: download and open SpatialX directly — no Node.js, no run.bat, no terminal.'
        },
        items: {
          zh: [
            'Windows 桌面安装包（SpatialX-Setup-1.0.1.exe）与便携版 exe，自动启动本地服务并直接打开窗口',
            'macOS 桌面安装包：SpatialX-1.0.1-mac-arm64.dmg（Apple Silicon）与 SpatialX-1.0.1-mac-x64.dmg（Intel），另附对应 .zip',
            'macOS 包未签名 / 未公证：首次打开请右键 SpatialX.app → 打开 → 打开，或到 系统设置 → 隐私与安全性 → 仍要打开',
            '关闭窗口自动退出本地服务，数据保存在用户目录（Windows %APPDATA%\\SpatialX，macOS ~/Library/Application Support/SpatialX）',
            '保留源码 ZIP、PWA 与手动 node server.js 方式作为备用'
          ],
          en: [
            'Windows desktop installer (SpatialX-Setup-1.0.1.exe) and portable exe; starts the local server and opens the window directly',
            'macOS desktop installers: SpatialX-1.0.1-mac-arm64.dmg (Apple Silicon) and SpatialX-1.0.1-mac-x64.dmg (Intel), plus matching .zip archives',
            'macOS builds are NOT signed or notarized: on first launch right-click SpatialX.app → Open → Open, or allow it in System Settings → Privacy & Security',
            'Closing the window stops the local server automatically; data is stored in userData (Windows %APPDATA%\\SpatialX, macOS ~/Library/Application Support/SpatialX)',
            'Source ZIP, PWA and manual node server.js remain available as backups'
          ]
        },
        downloads: [
          { label: { zh: 'Windows 桌面安装包（Setup .exe，推荐）', en: 'Windows desktop installer (Setup .exe, recommended)' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-Setup-1.0.1.exe' },
          { label: { zh: 'Windows 便携版（单文件 exe，免安装）', en: 'Windows portable (single .exe, no install)' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-Portable-1.0.1.exe' },
          { label: { zh: 'macOS 安装包 · Apple Silicon（arm64 .dmg，未签名）', en: 'macOS installer · Apple Silicon (arm64 .dmg, unsigned)' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-arm64.dmg' },
          { label: { zh: 'macOS 安装包 · Intel（x64 .dmg，未签名）', en: 'macOS installer · Intel (x64 .dmg, unsigned)' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-x64.dmg' },
          { label: { zh: 'macOS ZIP 备用 · Apple Silicon', en: 'macOS ZIP backup · Apple Silicon' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-arm64.zip' },
          { label: { zh: 'macOS ZIP 备用 · Intel', en: 'macOS ZIP backup · Intel' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-x64.zip' },
          { label: { zh: '备用：源码 ZIP（本站直链）', en: 'Backup: source ZIP (this site)' }, url: 'downloads/SpatialX-v1.0.1.zip' },
          { label: { zh: '备用：GitHub Release ZIP', en: 'Backup: GitHub Release ZIP' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-v1.0.1.zip' },
          { label: { zh: 'GitHub Releases 页面', en: 'GitHub Releases page' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/tag/v1.0.1' },
          { label: { zh: 'GitHub 源码仓库', en: 'GitHub repository' }, url: 'https://github.com/CHOIENGINEERING/SpatialX' }
        ]
      },
      {
        version: '1.0',
        date: '2026-12-27',
        tag: 'stable',
        title: { zh: '首个公开版本', en: 'First public release' },
        summary: {
          zh: '本地优先的工程知识画布与可视化笔记工作台，免费开源（MIT License）。',
          en: 'A local-first engineering knowledge canvas and visual note workspace. Free and open source under the MIT License.'
        },
        items: {
          zh: [
            '多 Pocket 知识库与左侧文件树，按项目归档笔记',
            '多 Flow 画布与 6 类形状节点，节点可分组、拖拽、缩放、替换类型',
            '连线与箭头：直线 / 折线 / 曲线、实心 / 空心 / 双向箭头、语义关系标签',
            '富文本、LaTeX 公式、代码块、媒体块（图片 / GIF / 视频）、表格块',
            '滑块参数与公式绑定实时联动，函数图块，流程嵌入与迷你图表交互块',
            '2D / 3D 全局知识图谱，全局搜索、反向链接、撤销重做与历史记录',
            '浅色 / 深色主题与工具栏、文件树、文档面板密度调节',
            '便捷托盘与轮盘菜单（Pie Menu）快速操作',
            '本地离线 / PWA：可安装到桌面，离线使用，不依赖云端 API'
          ],
          en: [
            'Multiple Pocket knowledge bases with a file tree for project-based notes',
            'Multiple Flow canvases with 6 shape categories; nodes support grouping, dragging, resizing and type replacement',
            'Connections and arrows: straight / orthogonal / curved routes, solid / hollow / double arrowheads, semantic relation labels',
            'Rich text, LaTeX formulas, code blocks, media blocks (image / GIF / video) and table blocks',
            'Slider parameters bound to formulas with live evaluation, function plots, Flow embeds and mini-chart interactive blocks',
            '2D / 3D global knowledge graph, global search, backlinks, undo/redo and history',
            'Light / dark themes with adjustable density for toolbar, file tree and document panel',
            'Quick tray and Pie Menu for fast actions',
            'Local offline / PWA: installable, works offline, no cloud API dependency'
          ]
        },
        downloads: [
          { label: { zh: 'Windows 版 ZIP（本站直链）', en: 'Windows build ZIP (this site)' }, url: 'downloads/SpatialX-v1.0.0.zip' },
          { label: { zh: '备用：GitHub Release ZIP', en: 'Backup: GitHub Release ZIP' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.0/SpatialX-v1.0.0.zip' },
          { label: { zh: 'GitHub Releases 页面', en: 'GitHub Releases page' }, url: 'https://github.com/CHOIENGINEERING/SpatialX/releases/tag/v1.0.0' },
          { label: { zh: 'GitHub 源码仓库', en: 'GitHub repository' }, url: 'https://github.com/CHOIENGINEERING/SpatialX' }
        ]
      }
    ]
  };

  /* ---------- 文案字典 ---------- */
  var I18N = {
    zh: {
      'meta.title': 'SpatialX — 本地优先的工程知识画布',
      'skip': '跳到主要内容',
      'ui.lang': '切换语言 / Switch language',
      'ui.theme': '切换浅色 / 深色主题',
      'ui.placeholder': '链接占位：部署前请替换为真实地址',
      'nav.features': '功能',
      'nav.releases': '版本',
      'nav.pro': 'Pro 路线',
      'nav.github': 'GitHub',
      'hero.eyebrow.local': '本地优先',
      'hero.sub': '本地优先的工程知识画布与可视化笔记工作台。把笔记、流程图、公式、代码与资料放在同一张可缩放的空间画布上，数据留在你自己的设备里。',
      'plat.supported': '已支持',
      'plat.pc': '桌面 PC',
      'plat.roadmap': '路线图',
      'hero.download': '下载 Windows 安装包 v1.0.1',
      'hero.mac': '下载 macOS 安装包（Apple Silicon .dmg）',
      'hero.zip': '备用：ZIP / 手动方式',
      'hero.releases': '备用：GitHub Releases',
      'hero.note': '下载直接安装桌面版 · 无需 Node.js · 无需 run.bat · 无需开终端 · 数据保存在本地',
      'start.kicker': '直接安装',
      'start.title': '下载安装包，双击安装即可',
      'start.desc': '主推桌面版安装包，不需要手动开终端。原 ZIP / PWA / node server.js 方式保留为备用。',
      'start.win.t': 'Windows 桌面版（推荐）',
      'start.win.d': '下载 SpatialX-Setup-1.0.1.exe（约 80 MB），双击安装后从开始菜单启动 SpatialX 窗口；数据保存在 %APPDATA%\\SpatialX。',
      'start.win.btn': '下载 Windows 安装包',
      'start.win.portable': '或下载便携版 exe（免安装）',
      'start.mac.t': 'macOS 桌面版（Apple Silicon / Intel）',
      'start.mac.d': '下载 .dmg 打开后把 SpatialX 拖进「应用程序」。未签名 / 未公证：首次打开请右键（或 Control 点按）SpatialX.app → 打开 → 打开，或到 系统设置 → 隐私与安全性 → 仍要打开。数据保存在 ~/Library/Application Support/SpatialX。',
      'start.mac.arm': '下载 Apple Silicon 版（.dmg）',
      'start.mac.x64': '下载 Intel 版（.dmg）',
      'start.mac.ziparm': 'ZIP 备用（Apple Silicon）',
      'start.mac.zipx64': 'ZIP 备用（Intel）',
      'start.zip.t': '备用：ZIP / PWA / 手动 node',
      'start.zip.d': '源码 ZIP（约 2 MB）解压后双击 run.bat 或执行 node server.js（需 Node.js 18+），浏览器打开 http://localhost:8000；浏览器里可「安装应用」为 PWA。仅作备用。',
      'start.zip.btn': '下载 ZIP（本站直链）',

      'features.kicker': '功能',
      'features.title': 'v1.0 已经具备的能力',
      'features.desc': '以下均为当前版本真实可用的功能，不带规划项。',
      'f.pockets.t': '多 Pocket 与文件树',
      'f.pockets.d': '多个本地知识库（Pocket）独立存放，左侧文件树按项目与目录归档笔记。',
      'f.flows.t': '多 Flow 画布',
      'f.flows.d': '同一 Pocket 内管理多张流程画布，按标签切换，流程与笔记节点一一关联。',
      'f.shapes.t': '6 类形状',
      'f.shapes.d': '笔记节点、流程符号、容器等 6 类形状节点，可拖拽、缩放、分组与替换类型。',
      'f.edges.t': '连线与箭头',
      'f.edges.d': '直线、折线、曲线多种走线，实心 / 空心 / 双向箭头与语义关系标签，线宽与颜色可调。',
      'f.rich.t': '富文本块',
      'f.rich.d': '标题、段落、列表、引用等富文本块，带格式工具条与格式预设。',
      'f.formula.t': '公式块',
      'f.formula.d': 'LaTeX 公式块，支持对齐、复制 LaTeX 源码，并可与参数滑块绑定实时求值。',
      'f.code.t': '代码块',
      'f.code.d': '文档内代码块，带语言标识与等宽排版，适合记录脚本与配置片段。',
      'f.media.t': '媒体块',
      'f.media.d': '支持图片、GIF 与视频嵌入，可调整图文布局、圆角、边框与预览方式。',
      'f.table.t': '表格块',
      'f.table.d': '文档内表格编辑，支持增删行列、单元格内公式与富文本。',
      'f.slider.t': '滑块参数',
      'f.slider.d': '可拖动参数滑块，绑定公式后数值变化会即时反映在公式结果里。',
      'f.fn.t': '函数图',
      'f.fn.d': '在画布中绘制函数曲线，用于对照解析解、展示参数变化趋势。',
      'f.embed.t': '交互块',
      'f.embed.d': '流程嵌入与迷你图表块，文档与节点双向关联，点击即可跳转对照。',
      'f.graph.t': '2D / 3D 图谱',
      'f.graph.d': '全局知识图谱，支持 2D 聚类与 3D 视图，快速看清节点之间的关联。',
      'f.search.t': '搜索、反向链接与历史',
      'f.search.d': '全局搜索、反向链接面板、撤销重做与历史记录，改错可以回退。',
      'f.theme.t': '主题与密度',
      'f.theme.d': '浅色 / 深色主题，工具栏、文件树、标签与文档面板的显示密度可分别调整。',
      'f.wheel.t': '便捷轮盘',
      'f.wheel.d': '悬浮托盘与轮盘菜单（Pie Menu），常用操作就近点选，减少来回找按钮。',
      'f.offline.t': '本地离线 / PWA',
      'f.offline.d': '可安装为 PWA 离线使用，知识库保存在本地，无需连接任何云端 API。',
      'releases.kicker': '版本与更新日志',
      'releases.title': '版本记录',
      'releases.desc': '本区域由 releases.json 动态渲染。发布新版本时只需编辑 releases.json，无需改动页面。',
      'releases.loading': '正在读取 releases.json…',
      'releases.empty': '暂无版本记录。',
      'releases.hint': '数据源：releases.json（可直接在浏览器本地打开；若以 file:// 打开且浏览器拦截 fetch，会自动回退到内置的 v1.0 条目）。',
      'rel.latest': '最新',
      'rel.download': '下载',
      'tag.stable': '稳定版',
      'tag.preview': '预览版',
      'tag.roadmap': '规划中',
      'pro.pill': '规划中 · Roadmap',
      'pro.desc': '以下能力均在规划中，尚未实现，也不在 v1.0 内。列出方向便于了解后续计划。',
      'pro.mermaid.t': 'Mermaid 转 Flow',
      'pro.mermaid.d': '粘贴 Mermaid 文本，转成可编辑的 Flow 节点与连线。',
      'pro.pdf.t': 'PDF 资料整理',
      'pro.pdf.d': '导入 PDF 并做摘录、批注与结构化归档。',
      'pro.layout.t': '自动排版',
      'pro.layout.d': '一键整理流程画布布局，减少手动画线对齐。',
      'pro.export.t': 'Word / PDF / PPT 导出',
      'pro.export.d': '把笔记与流程图导出为常见办公文档格式。',
      'pro.sync.t': '云同步',
      'pro.sync.d': '多设备之间的知识库同步（可选开启）。',
      'pro.ai.t': 'AI 额度 / BYOK',
      'pro.ai.d': '内置 AI 额度或自带 API Key（BYOK）的辅助整理能力。',
      'pro.arch.t': '架构图',
      'pro.arch.d': '面向系统架构的专用图元与分层模板。',
      'pro.team.t': '团队协作',
      'pro.team.d': '共享知识库、评论与多人协同编辑。',
      'pro.note1': '<strong>v1.0 免费开源（MIT License）</strong>，暂不设付费墙，现有功能全部可用。',
      'pro.note2': 'Pro / Pro Max 未来计划按月 / 年订阅提供，具体功能范围与价格尚未确定；以上 Roadmap 不代表交付承诺。',
      'footer.tag': '本地优先的工程知识画布',
      'footer.about': '关于',
      'footer.download': '下载',
      'footer.platform': '支持 Windows 桌面版 / macOS 桌面版（Apple Silicon + Intel）/ PWA 备用'
    },
    en: {
      'meta.title': 'SpatialX — Local-first engineering knowledge canvas',
      'skip': 'Skip to main content',
      'ui.lang': '切换语言 / Switch language',
      'ui.theme': 'Toggle light / dark theme',
      'ui.placeholder': 'Placeholder link: replace with the real URL before launch',
      'nav.features': 'Features',
      'nav.releases': 'Releases',
      'nav.pro': 'Pro Roadmap',
      'nav.github': 'GitHub',
      'hero.eyebrow.local': 'Local-first',
      'hero.sub': 'A local-first engineering knowledge canvas and visual note workspace. Notes, Flow diagrams, formulas, code and references live on one zoomable spatial canvas, with your data staying on your own device.',
      'plat.supported': 'Supported',
      'plat.pc': 'Desktop PC',
      'plat.roadmap': 'Roadmap',
      'hero.download': 'Download Windows installer v1.0.1',
      'hero.mac': 'Download macOS installer (Apple Silicon .dmg)',
      'hero.zip': 'Backup: ZIP / manual mode',
      'hero.releases': 'Backup: GitHub Releases',
      'hero.note': 'Install the desktop app directly · No Node.js · No run.bat · No terminal · Data stays local',
      'start.kicker': 'Direct install',
      'start.title': 'Download the installer and double-click',
      'start.desc': 'The desktop installer is the recommended way — no terminal needed. The ZIP / PWA / node server.js methods remain as backups.',
      'start.win.t': 'Windows desktop (recommended)',
      'start.win.d': 'Download SpatialX-Setup-1.0.1.exe (~80 MB), install it, then launch SpatialX from the Start Menu; data is stored in %APPDATA%\\SpatialX.',
      'start.win.btn': 'Download Windows installer',
      'start.win.portable': 'or portable .exe (no installation)',
      'start.mac.t': 'macOS desktop (Apple Silicon / Intel)',
      'start.mac.d': 'Open the .dmg and drag SpatialX into Applications. NOT signed / NOT notarized: on first launch right-click (or Control-click) SpatialX.app → Open → Open, or allow it in System Settings → Privacy & Security. Data is stored in ~/Library/Application Support/SpatialX.',
      'start.mac.arm': 'Download Apple Silicon (.dmg)',
      'start.mac.x64': 'Download Intel (.dmg)',
      'start.mac.ziparm': 'ZIP backup (Apple Silicon)',
      'start.mac.zipx64': 'ZIP backup (Intel)',
      'start.zip.t': 'Backup: ZIP / PWA / manual node',
      'start.zip.d': 'Source ZIP (~2 MB): extract, then double-click run.bat or run node server.js (Node.js 18+), open http://localhost:8000 in the browser; you can also “Install app” as a PWA. Backup only.',
      'start.zip.btn': 'Download ZIP (this site)',

      'features.kicker': 'Features',
      'features.title': 'What v1.0 already ships',
      'features.desc': 'Everything below is genuinely available in the current version — no roadmap items here.',
      'f.pockets.t': 'Multiple Pockets & file tree',
      'f.pockets.d': 'Several local knowledge bases (Pockets), with a file tree that organizes notes by project and folder.',
      'f.flows.t': 'Multiple Flow canvases',
      'f.flows.d': 'Manage several Flow canvases inside one Pocket, switch by tab, and bind each Flow to its note nodes.',
      'f.shapes.t': '6 shape categories',
      'f.shapes.d': '6 categories of shape nodes (notes, flow symbols, containers and more) that can be dragged, resized, grouped and replaced.',
      'f.edges.t': 'Connections & arrows',
      'f.edges.d': 'Straight, orthogonal and curved routes; solid, hollow and double arrowheads; semantic relation labels; adjustable width and color.',
      'f.rich.t': 'Rich text blocks',
      'f.rich.d': 'Headings, paragraphs, lists and quotes with a formatting toolbar and reusable format presets.',
      'f.formula.t': 'Formula blocks',
      'f.formula.d': 'LaTeX formula blocks with alignment, LaTeX source copy, and live evaluation when bound to parameter sliders.',
      'f.code.t': 'Code blocks',
      'f.code.d': 'Code blocks inside documents with language labels and monospace layout for scripts and config snippets.',
      'f.media.t': 'Media blocks',
      'f.media.d': 'Embed images, GIFs and videos with adjustable layout, corner radius, border and preview options.',
      'f.table.t': 'Table blocks',
      'f.table.d': 'Edit tables inside documents, add or remove rows and columns, and use formulas or rich text in cells.',
      'f.slider.t': 'Slider parameters',
      'f.slider.d': 'Draggable parameter sliders that update bound formula results immediately as values change.',
      'f.fn.t': 'Function plots',
      'f.fn.d': 'Plot function curves on the canvas to compare against analytical results and show parameter trends.',
      'f.embed.t': 'Interactive blocks',
      'f.embed.d': 'Flow embeds and mini charts, bidirectionally linked with document blocks for quick cross-reference.',
      'f.graph.t': '2D / 3D graph',
      'f.graph.d': 'Global knowledge graph with 2D clustering and a 3D view to see how nodes connect at a glance.',
      'f.search.t': 'Search, backlinks & history',
      'f.search.d': 'Global search, a backlinks panel, undo/redo and history so mistakes can be rolled back.',
      'f.theme.t': 'Themes & density',
      'f.theme.d': 'Light / dark themes with independently adjustable density for toolbar, file tree, tabs and document panel.',
      'f.wheel.t': 'Quick wheel',
      'f.wheel.d': 'A floating tray and pie menu put frequent actions within reach instead of hunting for buttons.',
      'f.offline.t': 'Local offline / PWA',
      'f.offline.d': 'Installable as a PWA for offline use; knowledge bases stay local with no cloud API required.',
      'releases.kicker': 'Releases & changelog',
      'releases.title': 'Release history',
      'releases.desc': 'This section is rendered dynamically from releases.json. To publish a new version, edit releases.json only — no page changes needed.',
      'releases.loading': 'Loading releases.json…',
      'releases.empty': 'No releases yet.',
      'releases.hint': 'Source: releases.json (works when opened locally; if the browser blocks fetch on file://, the built-in v1.0 entry is used as a fallback).',
      'rel.latest': 'Latest',
      'rel.download': 'Download',
      'tag.stable': 'Stable',
      'tag.preview': 'Preview',
      'tag.roadmap': 'Roadmap',
      'pro.pill': 'Planned · Roadmap',
      'pro.desc': 'The following capabilities are planned and not implemented; they are not part of v1.0. Listed to show intended direction.',
      'pro.mermaid.t': 'Mermaid to Flow',
      'pro.mermaid.d': 'Paste Mermaid text and convert it into editable Flow nodes and connections.',
      'pro.pdf.t': 'PDF reference organizer',
      'pro.pdf.d': 'Import PDFs for excerpts, annotations and structured archiving.',
      'pro.layout.t': 'Auto layout',
      'pro.layout.d': 'One-click layout of Flow canvases to cut down manual alignment.',
      'pro.export.t': 'Word / PDF / PPT export',
      'pro.export.d': 'Export notes and Flow diagrams to common office document formats.',
      'pro.sync.t': 'Cloud sync',
      'pro.sync.d': 'Optional sync of knowledge bases across devices.',
      'pro.ai.t': 'AI quota / BYOK',
      'pro.ai.d': 'Assisted organization via built-in AI quota or bring-your-own-key (BYOK).',
      'pro.arch.t': 'Architecture diagrams',
      'pro.arch.d': 'Dedicated shapes and layered templates for system architecture diagrams.',
      'pro.team.t': 'Team collaboration',
      'pro.team.d': 'Shared knowledge bases, comments and real-time co-editing.',
      'pro.note1': '<strong>v1.0 is free and open source (MIT License)</strong> with no paywall — all current features are available.',
      'pro.note2': 'Pro / Pro Max are planned as monthly / yearly subscriptions in the future; scope and pricing are not decided yet. This roadmap is not a delivery commitment.',
      'footer.tag': 'Local-first engineering knowledge canvas',
      'footer.about': 'About',
      'footer.download': 'Download',
      'footer.platform': 'Supports Windows desktop / macOS desktop (Apple Silicon + Intel) / PWA backup'
    }
  };

  var state = {
    lang: 'zh',
    data: null,
    usingFallback: false
  };

  function $(id) { return document.getElementById(id); }

  function t(key) {
    var lang = state.lang;
    if (I18N[lang] && Object.prototype.hasOwnProperty.call(I18N[lang], key)) return I18N[lang][key];
    if (I18N.zh && Object.prototype.hasOwnProperty.call(I18N.zh, key)) return I18N.zh[key];
    return key;
  }

  function pick(obj, lang) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    if (typeof obj === 'object') {
      if (obj[lang] != null) return obj[lang];
      if (obj.zh != null) return obj.zh;
      if (obj.en != null) return obj.en;
    }
    return '';
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2400);
  }

  /* ---------- 主题 ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var btn = $('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', t('ui.theme'));
      btn.setAttribute('title', t('ui.theme'));
    }
  }

  /* ---------- 语言 ---------- */
  function applyLang() {
    var lang = state.lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('meta.title');

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    }
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      htmlNodes[j].innerHTML = t(htmlNodes[j].getAttribute('data-i18n-html'));
    }

    var langBtn = $('lang-toggle');
    if (langBtn) {
      langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
      langBtn.setAttribute('aria-label', t('ui.lang'));
      langBtn.setAttribute('title', t('ui.lang'));
    }
    var themeBtn = $('theme-toggle');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', t('ui.theme'));
      themeBtn.setAttribute('title', t('ui.theme'));
    }

    if (state.data) renderReleases();
    updatePrimaryDownload();
  }

  /* ---------- 版本渲染 ---------- */
  function localizedList(obj, lang) {
    if (!obj) return [];
    if (Array.isArray(obj)) return obj;
    if (Array.isArray(obj[lang])) return obj[lang];
    if (Array.isArray(obj.zh)) return obj.zh;
    if (Array.isArray(obj.en)) return obj.en;
    return [];
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function tagLabel(tag) {
    var tg = String(tag || '').toLowerCase();
    if (tg === 'stable') return t('tag.stable');
    if (tg === 'preview') return t('tag.preview');
    if (tg === 'roadmap') return t('tag.roadmap');
    return tag || '';
  }

  function renderReleases() {
    var host = $('releases-list');
    if (!host || !state.data) return;
    while (host.firstChild) host.removeChild(host.firstChild);

    var list = Array.isArray(state.data.releases) ? state.data.releases.slice() : [];
    list = list.filter(function (r) { return r && r.version; });
    // 按日期倒序（最新在前）；日期相同保持 JSON 中的先后顺序
    list.sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || ''));
    });

    if (!list.length) {
      host.appendChild(el('p', 'release-loading', t('releases.empty')));
      return;
    }

    var lang = state.lang;
    list.forEach(function (rel, index) {
      var card = el('article', 'card release-card');

      var head = el('div', 'release-head');
      head.appendChild(el('h3', 'release-version', 'v' + rel.version));
      if (index === 0) head.appendChild(el('span', 'release-badge', t('rel.latest')));
      if (rel.tag) {
        var tg = String(rel.tag);
        var tagEl = el('span', 'release-tag tag-' + tg.toLowerCase(), tagLabel(tg));
        head.appendChild(tagEl);
      }
      if (rel.date) head.appendChild(el('span', 'release-date', String(rel.date)));
      card.appendChild(head);

      var title = pick(rel.title, lang);
      if (title) card.appendChild(el('p', 'release-title', title));

      var summary = pick(rel.summary, lang);
      if (summary) card.appendChild(el('p', 'release-summary', summary));

      var items = localizedList(rel.items, lang);
      if (items.length) {
        var ul = el('ul', 'release-items');
        items.forEach(function (it) { ul.appendChild(el('li', null, String(it))); });
        card.appendChild(ul);
      }

      var downloads = Array.isArray(rel.downloads) ? rel.downloads : [];
      if (downloads.length) {
        var row = el('div', 'release-downloads');
        downloads.forEach(function (d) {
          if (!d) return;
          var url = d.url ? String(d.url) : '#';
          var isPlaceholder = d.placeholder === true || url === '' || url === '#';
          var a = el('a', 'btn btn-ghost btn-sm');
          if (isPlaceholder) {
            a.setAttribute('href', '#');
            a.classList.add('placeholder-link');
            a.setAttribute('data-placeholder', 'download');
            a.setAttribute('title', t('ui.placeholder'));
          } else {
            a.setAttribute('href', url);
            a.setAttribute('target', '_blank');
            a.setAttribute('rel', 'noopener noreferrer');
          }
          a.textContent = pick(d.label, lang) || t('rel.download');
          row.appendChild(a);
        });
        card.appendChild(row);
      }

      host.appendChild(card);
    });
  }

  function latestRelease() {
    if (!state.data || !Array.isArray(state.data.releases)) return null;
    var list = state.data.releases.filter(function (r) { return r && r.version; });
    if (!list.length) return null;
    list.sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || ''));
    });
    return list[0];
  }

  function updatePrimaryDownload() {
    var btn = $('download-primary');
    var latest = latestRelease();
    if (!btn || !latest) return;

    var real = null;
    if (Array.isArray(latest.downloads)) {
      for (var i = 0; i < latest.downloads.length; i++) {
        var d = latest.downloads[i];
        if (d && d.url && d.url !== '#' && d.placeholder !== true) { real = String(d.url); break; }
      }
    }
    var firstIsExe = !!(real && /\.exe(\?|$)/i.test(real));
    btn.textContent = firstIsExe
      ? (state.lang === 'zh' ? '下载 Windows 安装包 v' : 'Download Windows installer v') + latest.version
      : (state.lang === 'zh' ? '下载 v' : 'Download v') + latest.version;
    if (real) {
      btn.setAttribute('href', real);
      if (/^https?:\/\//i.test(real)) {
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
        btn.removeAttribute('download');
      } else {
        btn.removeAttribute('target');
        btn.removeAttribute('rel');
        btn.setAttribute('download', real.split('/').pop() || 'download');
      }
      btn.classList.remove('placeholder-link');
      btn.removeAttribute('data-placeholder');
      btn.removeAttribute('title');
    } else {
      btn.setAttribute('href', '#');
      btn.classList.add('placeholder-link');
      btn.setAttribute('data-placeholder', 'download');
      btn.setAttribute('title', t('ui.placeholder'));
    }
  }

  /* ---------- 读取 releases.json ---------- */
  function loadReleases() {
    var done = function (data, fallback) {
      state.data = data && Array.isArray(data.releases) && data.releases.length ? data : FALLBACK_DATA;
      state.usingFallback = !!fallback || state.data === FALLBACK_DATA;
      renderReleases();
      updatePrimaryDownload();
    };

    if (typeof fetch !== 'function') {
      done(FALLBACK_DATA, true);
      return;
    }

    fetch('releases.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.releases)) throw new Error('invalid releases.json');
        done(data, false);
      })
      .catch(function () {
        done(FALLBACK_DATA, true);
      });
  }

  /* ---------- 事件 ---------- */
  function bindEvents() {
    var langBtn = $('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        state.lang = state.lang === 'zh' ? 'en' : 'zh';
        try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) {}
        applyLang();
      });
    }

    var themeBtn = $('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
      });
    }

    // 占位链接：href 仍为 # 时点击给出提示，不跳转
    document.addEventListener('click', function (e) {
      var target = e.target;
      var a = target && target.closest ? target.closest('a[data-placeholder]') : null;
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        showToast(t('ui.placeholder'));
      }
    });
  }

  /* ---------- 初始化 ---------- */
  function init() {
    try {
      var savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang === 'zh' || savedLang === 'en') state.lang = savedLang;
    } catch (e) {}

    // 主题已由 <head> 内联脚本写入 html[data-theme]，这里仅同步按钮文案
    var theme = currentTheme();
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}

    bindEvents();
    applyLang();     // 先应用语言（此时 state.data 为空，只翻译静态内容）
    loadReleases();  // 再拉取 releases.json（失败回退内置 v1.0），完成后渲染
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
