# 两个 UI/UX Skill 整理

整理日期：2026-12-05  
资料来源：两个 GitHub 项目的 README、仓库页面和项目配置文件。

## 先看结论

| 项目 | 一句话定位 | 适合当前 KTV 网站吗 |
| --- | --- | --- |
| Apple Design Skill | 按 Apple Human Interface Guidelines 审查和改进移动端、桌面端界面的设计 Skill | 部分适合。适合做兼容性、无障碍和交互审查；不应当把所有网页都做成 Apple 风格 |
| UI UX Pro Max Skill | 用本地设计数据库为网站、App 和桌面端生成设计系统，并提供 UI/UX 审查和代码生成指导 | 适合。优先用于当前门店网站的主题、版式、组件和响应式审查 |

两个项目都只能改善网站的设计、可读性和交互质量，**不能直接让豆包、DeepSeek 或搜索引擎收录网站**。GEO 收录仍取决于公网部署、允许抓取、搜索收录和公开事实来源。

## 一、Apple Design Skill

- 仓库：[dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill)
- 作者：dickwu
- 许可证：MIT
- GitHub 页面快照：约 6,000 Stars、459 Forks、34 Commits
- 官方定位：以 Apple HIG 为依据的跨平台 UI/UX 设计审查器

### 它能做什么

1. 对照 Apple HIG 审查移动端和桌面端界面。
2. 检查无障碍、字号缩放、对比度、控件尺寸、键盘操作、屏幕阅读器和动态效果。
3. 检查 iOS、iPadOS、macOS、iPhone Duo 双屏布局及平台交互习惯。
4. 将 Apple 的设计术语映射到 Flutter、React Native、Tauri、Electron、SwiftUI、UIKit 和 AppKit。
5. 进行 App 图标、深色模式、Liquid Glass、导航、Apple Pay、权限申请、表单和代码模式检查。
6. 每条问题按“是什么、为什么、怎么修”输出，并引用相应 HIG 文件。

### 数据与运行方式

- 内置 123 个 Apple HIG 页面和 1 个 Liquid Glass 精编指南。
- 通过 `SKILL.md`、`AGENTS.md`、`.cursorrules` 或 `GEMINI.md` 等入口接入不同 AI 工具。
- 项目声明支持 Claude Code、Codex、Cursor、Antigravity、OpenCode 和 Windsurf 等。
- 更新 HIG 参考需要 Node.js 18 或更高版本。

### 一键安装

通用安装：

```bash
npx skills add dickwu/apple-design-skill
```

仅安装给 Codex：

```bash
npx skills add dickwu/apple-design-skill -a codex
```

安装给当前用户的其他项目：

```bash
npx skills add dickwu/apple-design-skill -g
```

先查看会安装什么：

```bash
npx skills add dickwu/apple-design-skill --list
```

以后更新：

```bash
npx skills update apple-design
```

Codex 插件的另一种安装方式：

```bash
codex plugin marketplace add dickwu/apple-design-skill
codex plugin add apple-design@apple-design-skill
```

### 手动配置方式

也可把仓库作为子模块或目录放入项目，然后在项目的 `AGENTS.md` 中加入：

```markdown
## Design reviews

Follow `.design-rules/SKILL.md`, which names every guideline file, and load the relevant
`.design-rules/references/hig/*.md` files before giving design feedback.
```

### 使用示例

```text
对照 Apple HIG 审查这个移动端首页，检查字号缩放、触控区域、对比度和 VoiceOver。
```

```text
检查这个支付流程是否违反 Apple Pay 的界面和代码规范，并给出具体修改位置。
```

### 适用边界

- 核心起点是 Apple 平台规范，不等于通用网页设计规范。
- 如果用它设计普通企业官网，容易把网页不必要地向 App 或 macOS 风格靠拢。
- 更适合 iOS/macOS App、Flutter/React Native 跨平台 App、Tauri/Electron 桌面应用及 Apple 相关交互。
- 项目不是 Apple 官方项目，也未被 Apple 认可或背书。
- Skill 代码采用 MIT 许可证，但 `references/hig/` 中来自 Apple 的指南文字不属于该 MIT 授权。

## 二、UI UX Pro Max Skill

- 仓库：[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- 中文 README：[README.zh.md](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.zh.md)
- 作者：nextlevelbuilder
- 许可证：MIT
- GitHub 页面快照：约 158.7k Stars、16.7k Forks、346 Commits
- 截图中的“15.3万”对应同一项目的早期 Star 数
- 官方定位：为多平台、多框架的专业 UI/UX 构建提供设计智能

### 它能做什么

1. 根据产品类型和需求生成完整设计系统，包括版式、风格、配色、字体、效果和交付检查项。
2. 审查现有网页或 App，找出响应式、无障碍、交互和视觉一致性问题。
3. 按行业推荐页面结构、视觉方向和反模式。
4. 生成或迁移设计 Token，输出 CSS 或 W3C Design Tokens。
5. 为 React、Next.js、Vue、Nuxt、Svelte、Astro、Flutter、React Native、SwiftUI、WPF、JavaFX 等技术栈提供对应指导。
6. 使用本地 BM25 检索和规则引擎，大部分安装后使用不需要调用外部设计 API。

### 数据规模

- 80 种可搜索 UI 风格，51 种为当前活跃风格。
- 194 个产品类型和 194 条行业设计推理规则。
- 194 套配色、74 组字体配对、25 种图表建议。
- 141 条 UX 指南。
- 23 种技术栈。

这些数字来自项目自述，适合作为功能范围说明，不能直接代表设计质量或业务效果。

### 一键安装

推荐方式，无需全局安装：

```bash
npx ui-ux-pro-max-cli init --ai codex
```

先在项目目录运行上面的命令。Codex 版本会安装到：

```text
.agents/skills/ui-ux-pro-max/
```

搜索脚本位于：

```text
.agents/skills/ui-ux-pro-max/scripts/search.py
```

全局 CLI 安装方式：

```bash
npm install -g ui-ux-pro-max-cli
cd /path/to/your/project
uipro init --ai codex
```

安装前预览：

```bash
uipro init --dry-run
```

更新：

```bash
npm install -g ui-ux-pro-max-cli@latest
uipro update
```

卸载：

```bash
uipro uninstall
```

注意：

- npm 包名是 `ui-ux-pro-max-cli`，命令名是 `uipro`。
- 旧的 `uipro-cli` 包已经过时，不应继续安装。
- Claude Code 可通过 Marketplace 安装，但这不是 Codex 的推荐路径。
- 搜索脚本需要 Python 3.x；脚本只使用标准库，不需要联网安装依赖。

### 使用示例

```text
用 ui-ux-pro-max 审查当前 KTV 门店首页，重点检查价格区、二维码预约区、
移动端排版、文字换行、对比度和无障碍；保持现有内容结构，先输出问题再修改。
```

```text
为长沙德思勤商圈的 KTV 门店网站生成一套设计系统：
年轻朋友聚会、夜间娱乐、可信但不浮夸。输出配色、字体、布局和反模式清单。
```

直接运行设计系统搜索：

```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "KTV nightlife local venue" --design-system
```

Windows 环境若 `python3` 不可用，可将命令中的 `python3` 换成本机实际的 Python 可执行文件名。

### 基础版与高级版

- 本 GitHub 仓库是完全开源的基础版。
- 基础版包含核心 UI/UX 数据、搜索和设计系统生成能力。
- 高级版是另一项商业产品，包含品牌识别、Logo、海报、演示文稿、图标、AI 视觉资产生成和优先支持。
- 高级版的商业能力不能视为开源仓库自带功能。

## 三、两个项目怎么选

| 需求 | 优先选择 | 原因 |
| --- | --- | --- |
| 重做 KTV 门店网页 | UI UX Pro Max | 有行业、网页、响应式和设计系统规则 |
| 检查现有网页有没有“AI 味” | 两者都可 | Pro Max 的审查范围更贴近网页；Apple Skill 更严格关注平台规范 |
| 开发 Flutter/React Native App | 两者可配合 | Pro Max 给设计方向，Apple Skill 校验 Apple 平台规范 |
| 开发 iOS/macOS 原生 App | Apple Design Skill | 直接基于 Apple HIG，含 SwiftUI、UIKit、AppKit |
| 审查 375/768/1024/1440 像素响应式布局 | UI UX Pro Max | 内置网页和断点导向的检查规则 |
| 生成颜色、字体、组件和设计 Token | UI UX Pro Max | 支持完整设计系统输出 |
| 排查 Apple Pay、Liquid Glass、iPhone Duo | Apple Design Skill | 有对应专项模式和代码审计 |

## 四、推荐组合

对当前 KTV 网站：

1. 先安装 UI UX Pro Max，用它对现有页面做设计审查和移动端优化。
2. 再决定是否需要 Apple Design Skill。当前是普通响应式网站，Apple HIG 不是必须项。
3. 如果后续开发 iOS、macOS 或跨平台 App，再安装 Apple Design Skill 做平台专项审查。
4. 两个 Skill 都只改变设计和实现质量，GEO 收录仍按公网部署、抓取、搜索提交和事实一致性推进。

## 五、来源

- [Apple Design Skill README](https://github.com/dickwu/apple-design-skill)
- [UI UX Pro Max README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [UI UX Pro Max 中文说明](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.zh.md)
- [UI UX Pro Max Codex 配置](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/platforms/codex.json)
