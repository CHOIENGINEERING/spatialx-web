# SpatialX 官网（静态站）

SpatialX 的独立下载官网：纯 HTML / CSS / JS，无构建步骤、无外部依赖、无外部图片资源。支持中 / EN 切换与浅色 / 深色主题，版本与更新日志由 `releases.json` 动态渲染。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构（导航、Hero、功能网格、版本区、Pro Roadmap、页脚） |
| `styles.css` | 全部样式（配色对齐 SpatialX：浅色 `#F4F5F7` / 深色 `#15171C`，不纯白不纯黑） |
| `app.js` | 中英切换、主题切换、读取并渲染 `releases.json`、占位链接提示 |
| `releases.json` | 版本数据源（以后发新版只改这个文件） |
| `README.md` | 本说明 |
| `PROGRESS.md` | 进度记录 |

## 公网地址（GitHub Pages）

- 下载页：https://choiengineering.github.io/spatialx-web/
- Windows 桌面安装包（主下载，GitHub Release 直链）：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-Setup-1.0.1.exe
- Windows 便携版 exe：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-Portable-1.0.1.exe
- macOS 安装包 · Apple Silicon（未签名，右键 → 打开）：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-arm64.dmg
- macOS 安装包 · Intel（未签名，右键 → 打开）：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-x64.dmg
- macOS ZIP 备用：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-arm64.zip · https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-1.0.1-mac-x64.zip
- 备用：本站源码 ZIP 直链：https://choiengineering.github.io/spatialx-web/downloads/SpatialX-v1.0.1.zip
- 备用：GitHub Release ZIP：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-v1.0.1.zip
- Release 页：https://github.com/CHOIENGINEERING/SpatialX/releases/tag/v1.0.1
- 仓库：https://github.com/CHOIENGINEERING/SpatialX

仓库 `CHOIENGINEERING/spatialx-web`（公开，`main` 分支根目录，已启用 GitHub Pages）。页面主下载按钮与 `releases.json` 第一条均指向 Windows 桌面安装包（GitHub Release 资产直链），下一版起可继续用大文件放 Release、小 ZIP 放本站 `downloads/` 的方式。

## 本地预览（仅开发调试，不是对外下载地址）

对外下载一律使用上面的 GitHub Pages 地址；本地预览只用于改版式时调试：

```bash
cd D:/spatialx_web
python -m http.server 8080
# 浏览器打开 http://localhost:8080/
```

直接双击 `index.html` 也能看（若浏览器在 `file://` 下拦截 `fetch`，版本区会自动回退到内置的 v1.0 条目）。

## 发布新版本（只改 releases.json）

把新版本条目插到 `releases` 数组最前面（或任意位置，页面会按 `date` 倒序排列），并同步 `latest`：

```json
{
  "version": "1.1.1",
  "date": "2027-01-15",
  "tag": "stable",
  "title": { "zh": "维护更新", "en": "Maintenance update" },
  "summary": { "zh": "小版本修复与体验改进。", "en": "Patch release with fixes and polish." },
  "items": {
    "zh": ["修复若干已知问题"],
    "en": ["Fixed several known issues"]
  },
  "downloads": [
    { "label": { "zh": "Windows 版", "en": "Windows build" }, "url": "https://example.com/SpatialX-1.1.1.zip", "placeholder": false }
  ]
}
```

字段说明：

- `version` 版本号（按钮显示为「下载 v版本号」）；`date` 用 `YYYY-MM-DD`，决定排序。
- `tag`：`stable`（稳定版）/ `preview`（预览版）/ `roadmap`（规划中），其他值原样显示。
- 所有文案字段支持 `{ "zh": "...", "en": "..." }` 双语对象，只写中文字符串也能显示。
- `downloads[].url` 还是 `#` 或带 `"placeholder": true` 时显示为虚线占位按钮，点击只弹提示；改成真实 URL 并去掉 `placeholder` 后即为真实下载链接，Hero 主按钮也会自动指向最新版本第一条真实链接。
- `releases.json` 的 `_upcoming_examples` 里预留了 1.1.1 / 1.1.2 两条示例，复制到 `releases` 数组即可用；以下划线开头的键会被忽略。

## 上线前需要替换的占位

- **Logo / 头像**（已换成真实应用图标）：直接复用 SpatialX 公开包里的 `assets/icons/`（`icon.svg`、`icon-192.png`、`icon-512.png`、`apple-touch-icon.png`），页面顶部与页脚用 `assets/icons/icon-192.png`，`<head>` 里登记 favicon / apple-touch-icon。当前无图片占位、无裂图。
- **链接**（已全部指向真实地址，最新 v1.0.1 桌面版）：
  - 仓库：https://github.com/CHOIENGINEERING/SpatialX
  - Release v1.0.1：https://github.com/CHOIENGINEERING/SpatialX/releases/tag/v1.0.1
  - Windows 安装包（主下载）：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-Setup-1.0.1.exe
  - 本站源码 ZIP 直链（备用）：`downloads/SpatialX-v1.0.1.zip`
  - 备用 ZIP：https://github.com/CHOIENGINEERING/SpatialX/releases/download/v1.0.1/SpatialX-v1.0.1.zip
  - 页脚 MIT License 指向仓库 LICENSE 文件。

## 说明

- 功能网格只列 v1.0 真实已有能力；Pro / Pro Max 区域明确标注「规划中 · Roadmap」，并声明 v1.0 免费开源、暂不设付费墙，未来再考虑月 / 年订阅。
- 平台徽章：Windows / 桌面 PC / macOS / PWA 标注「已支持」，Android / iOS 标注「路线图」；主推 Windows 桌面安装包，macOS 提供 arm64（Apple Silicon）与 x64（Intel）dmg（未签名 / 未公证，首次打开需右键 → 打开，或系统设置 → 隐私与安全性 → 仍要打开）。
- 主题默认跟随系统 `prefers-color-scheme`，手动切换后记在 `localStorage`（`spatialx_theme`）；语言记在 `spatialx_lang`。
- 许可：MIT License。
