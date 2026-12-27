# Windows Editions Guide · Windows 版本选择指南

![Windows Editions Guide preview](assets/preview-light.png)

A fast, honest, bilingual (`中文` / `English`) standalone reference for choosing between **Windows 11** and **Windows 10** editions — with zero fake benchmark scores, zero external runtime dependencies, and direct links to official Microsoft pages.

**中文简介**：面向装机、办公、开发与专用设备场景的双语参考指南，涵盖 15 个主流 Windows 11 / 10 版本。不展示虚构跑分、价格或评分，仅保留官方生命周期、真实功能差异、硬件支持上限与微软官方入口。

- **Data verified / 数据核对日期**：`2026-12-26`
  - Windows 11 `26H2` (Build `26300`, GA `2026-09-29`): Home/Pro/Workstations/Pro Edu until `2028-10-10`; Enterprise/Education until `2029-10-09`; `24H2` Home/Pro ended `2026-10-13`.
  - Windows 11 `LTSC 2024`: Enterprise LTSC until `2029-10-09`; IoT Enterprise LTSC until `2034-10-10` (binary-equivalent to Enterprise, up to `6 TB` RAM on x64/ARM64; optional `2 GB` min embedded RAM).
  - Windows 10 `22H2`: mainstream support ended `2025-10-14` (consumer ESU through `2027-10-12`, commercial ESU up to `2028-10-10`).
  - Windows 10 `LTSC 2021`: mainstream ends `2027-01-12`; paid ESU (available since `2026-09-01`) up to `2030-01-08`; IoT LTSC 2021 extended support ends `2032-01-13`.
- **Live site / 在线站点（部署后）**：https://r3v01nter.github.io/windows-editions/
- **Offline single-file builds / 离线单文件**：桌面端打开 `index.html`，手机端自动切换至独立构建的 `mobile.html`（也可手动加 `?view=desktop` / `?view=mobile` 强制切换，共享同一套哈希链接与 `src/data.js` 数据源）。

## Features / 核心功能

- **Decision-first homepage / 首页速选器**：30 秒交互式速选（家庭 / 开发办公 / 专用设备），实时响应顶栏 `Win 11 / Win 10` 切换，附 3 个一键对比预设（`Home vs Pro`、`Enterprise vs LTSC`、`LTSC vs IoT`）。
- **Semantic icons & grouped catalog / 语义图标与受众分组**：8 套统一线宽角色图标＋克制身份色（顶栏保留 4 格 Windows Logo）；目录按「个人与办公 / 组织与教育 / 长期固定通道」分组展示，消除孤儿空位。
- **Grouped feature matrix & inline ESU / 分组矩阵与 ESU 标注**：5 组清晰分隔、首列固定横滑、真实「仅看差异」过滤，Windows 10 直接内联标出 `ESU` / `ESU → 2030`。
- **Shareable compare URL / 可分享对比链接**：`#/compare/w11-home,w11-pro` 支持直开与「复制链接」，`Pro` vs `Pro Education` 如实展示授权渠道与教育默认配置差异。
- **Dedicated mobile web app / 独立手机端 (`mobile.html`)**：与桌面端共享唯一数据源 `src/data.js`，自然 `window` 滚动＋极简 3 栏底部导航（`首页 / 目录 / 对比`）＋原版 Fluent 2 配色与 `7px` 按钮质感；首页直出实时跨代搜索、场景直选、常见对比与完整 6 轨 `2024–2034` 支持周期总览（含 `Win 10 IoT` 与 `ESU` 标注）；目录整卡可点且按受众分组；对比页支持 `Win 11 ↔ Win 10` 跨代选型、真原点 `log₂(GB)` 硬件比例条、自比防呆与独立首屏「单项全览」视图（状态写入 URL），并完整实现 `Esc` 关闭、焦点陷阱与焦点归位。
- **Bilingual & 3-state theme / 双语与三态主题**：`中文 / EN`、`跟随系统 / 浅色 / 深色`，同步更新浏览器 `theme-color`。

![Edition catalog grouped view](assets/preview-catalog.png)

## Build from source / 本地构建

```bash
node assemble.js
```

Generates `index.html`, `mobile.html`, and `data/editions.json` (plus a local `store-concept.html` alias excluded via `.gitignore`) from the single source of truth in `src/`:

```text
src/
  data.js               # Shared single source of truth
  index-template.html   # Desktop app
  styles.css
  app.js
  mobile-template.html  # Dedicated mobile app
  mobile.css
  mobile.js
```

Optional local preview server:

```bash
node serve.js
```

## Disclaimer / 免责声明

Independent unofficial reference tool, not affiliated with Microsoft Corporation. Verify final licensing, hardware compatibility, and lifecycle dates on [Microsoft Learn](https://learn.microsoft.com/en-us/lifecycle/).
