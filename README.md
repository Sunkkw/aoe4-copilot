# AoE4 Copilot（帝国时代 4 透明悬浮助手）

一款 **100% 合规、零侵入** 的《帝国时代 4》桌面半透明置顶悬浮辅助工具（基于 Electron + React + TypeScript + Tailwind CSS）。

<p align="center">
  <img src="./docs/preview-hud.png" alt="AoE4 Copilot 悬浮窗预览" width="380" />
</p>

## 核心特性

- **100% 合规，零风险**：不读游戏内存、不改客户端文件、不截屏 OCR、不发送任何自动按键或宏操作，完全等同于透明攻略笔记 + 节拍计时器。
- **全 25 文明 · 55 套完整长流程（共 732 步）**：覆盖《北方劫掠者》（维京人、苏格兰）、《岳飞遗志》（金朝）、《东方王朝》、《十字与玫瑰》、《苏丹崛起》、《周年纪念》及全部经典本体文明；内置攻略全部整理自 [AoE4Guides](https://aoe4guides.com/) 真实完整流程（每套 8–21 步，从黑暗开局到城堡/帝王中后期），支持点击进度刻度条直跳任意步骤，并附带原网页直达链接。
- **在线导入社区攻略（纯中文 / 纯英文自由切换 + 永久本地缓存）**：
  - 内置 **AoE4Guides 社区热门** 在线浏览与链接/JSON 一键导入。
  - 导入前可选择 **纯中文翻译**（整句翻译 + AoE4 专有术语校准，杜绝中英混排）或 **纯英文原版**；已导入的攻略支持一键中英切换。
  - 严格按需触发（未点击绝不后台翻译）+ 三层本地缓存（整套攻略永久保存于 `aoe4-copilot-data.json`，逐句词条持久化于 `aoe4-translate-cache.json`，后续复用零重复翻译）。
- **AoE4 原生藏青黄铜 HUD + 自由拖拽缩放**：支持四边与右下角拖拽自由调整窗口尺寸（紧凑悬浮态与展开管理态独立记忆尺寸），支持背景透明度调节与 `90% / 100% / 115%` 缩放档位，适配主屏角落或副屏查看。
- **文明专属防断农节奏**：常规文明 20 秒、法兰西 18 秒、龙之骑士团 24 秒；维京人自动切换为 60 秒长屋人口上限与附件检查。支持视觉黄铜轻闪提醒，**提示音默认关闭**且随时可开关与调音量。
- **全项自定义快捷键**：默认内置 AoE4 官方网格键位（Grid），支持自由修改游戏内映射键位（一处修改全攻略同步更新）与悬浮窗全局控制热键。

---

## 直接下载 Windows 版（推荐）

前往本仓库的 [**Releases 页面**](https://github.com/Sunkkw/aoe4-copilot/releases) 下载最新版 Windows x64 程序：

- **`AoE4-Copilot-Portable-*-win-x64.exe`**（推荐）：绿色免安装单文件版，双击即用。
- **`AoE4-Copilot-Setup-*-win-x64.exe`**：标准安装版，带桌面快捷方式与卸载程序。

> **Windows 首次运行提示**：由于个人开源项目未购买商业代码签名证书，Windows SmartScreen 可能会弹出安全提示，点击 **更多信息 → 仍要运行** 即可。  
> **游戏画面设置**：请在《帝国时代 4》视频设置中选择 **无边框窗口（Borderless Fullscreen）**，悬浮窗即可稳定置顶显示在游戏画面之上。

---

## 默认悬浮窗全局热键（可在设置中修改）

| 热键 | 功能 |
| :--- | :--- |
| `Alt + S` | 开始 / 暂停对局计时与防断农节奏 |
| `Alt + →` | 切换下一步攻略 |
| `Alt + ←` | 返回上一步攻略 |
| `Alt + L` | 锁定 / 解锁鼠标点击穿透（锁定后框兵绝不误触） |
| `Alt + H` | 一键显示 / 隐藏悬浮窗（也可通过任务栏托盘图标恢复） |

---

## 本地开发与打包

### 环境要求
- Node.js 20+（推荐 22）

### 1. 安装依赖
```bash
npm install
```

### 2. 启动桌面悬浮窗开发模式
```bash
npm run dev
```
仅在浏览器中预览调试 UI：
```bash
npm run dev:web
```

### 3. 本地打包 Windows `.exe`
```bash
npm run typecheck
npm run pack:win
```
打包产物位于 `release/` 目录。

### 4. GitHub Actions 自动云端构建与发布
项目内置 [.github/workflows/build-windows.yml](./.github/workflows/build-windows.yml)：
- 手动运行：**Actions → Build Windows Overlay (.exe) → Run workflow**，在构建产物（Artifacts）下载 `.exe`。
- 自动发布正式版：推送 `v*` 标签（如 `git tag v1.0.0 && git push origin v1.0.0`），CI 会自动在 Windows 环境编译并创建公开 **GitHub Release**。

---

## 致谢与免责声明

- 内置流程参考并标注来源自开源社区 [AoE4Guides](https://aoe4guides.com/) 及各位社区作者的公开攻略，点击攻略内链接可直达原页面支持原作者。
- Age of Empires IV © Microsoft Corporation. AoE4 Copilot is an unofficial fan-made utility created under Microsoft's [Game Content Usage Rules](https://www.xbox.com/en-US/developers/rules) and is not endorsed by or affiliated with Microsoft, World's Edge, or Relic Entertainment.

## License & Changelog

- 更新日志：[CHANGELOG.md](./CHANGELOG.md)
- 开源协议：[MIT](./LICENSE)
