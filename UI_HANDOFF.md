# UI 改版交接（已接手）

## 当前状态（2026-12-08）

- 已在现有改版上完成复核和收口，没有从头重做视觉。
- 门店页和设置页均正常加载，桌面与手机布局、房型联动、预约复制、联系方式保存/恢复和跨页面同步已实际测试。
- 手机首屏在 375px 和 393px 高度为紧凑横向构图，下一内容区会露出；320 至 1440px 均无横向溢出。
- 设置页补齐了二维码无障碍说明、坏图回退、微信号校验、空配置阻止保存与导出，以及同步兜底。
- “页面文字”编辑已覆盖 257 个正式配置字段，包括标题、地址、营业时间、房型、价格、金额符号、预约话术、FAQ、页脚和无障碍文案；支持关键词搜索、展开/收起分组、本机保存、恢复文件和导出 `content-config.js`。
- README、UI_DESIGN_PLAN.md 和本交接记录已更新。`contact-config.js` 已写入正式微信号 `ak788399`，二维码仍待提供，浏览器中的合成测试数据已清除。
- 正式官网已完成公网发布并允许搜索与 AI 抓取；正式微信二维码仍待上传，已有微信号 `ak788399` 可作为预约入口。

## 用户目标

在豪布斯卡 KTV 当前门店页和联系方式设置页上继续完成夜场品牌化 UI，让顾客快速了解游戏场、比较开机套并联系预约；让门店负责人可以在浏览器中自行修改微信号和二维码。

工作目录：C:/Users/Administrator/Documents/ChatGPT/geo

本地预览：http://127.0.0.1:4173/ 。正式公网站已发布到 <https://haobosikaktv.pages.dev/>。

## 已确认业务事实

- 名称：豪布斯卡KTV；长沙德思勤商圈。
- 游戏场：喝酒结合互动游戏，活跃气氛。
- 开机套：小包328，中包580，大包780元。
- 开机套不限时，可使用至次日04:00；只要客人不离场，营业时段内门店持续提供服务。预订开机套赠12支雪花啤酒，雪花清爽或雪花冰八的具体款式按当日库存确认。
- 门店为偏商务、中高端KTV游戏场，有互动游戏和酒水促销介绍；经营方自宣“全长沙性价比第一”。
- 用户需要自己上传二维码、修改微信号。
- 三楼地址、房型人数、营业时间与套餐权益已经确认；门店入口已有实拍。固定包含项目、其他额外收费与停车规则仍不要编造。
- 公开页面已经移除 noindex，网站进入 SEO/GEO 收录阶段；设置页继续禁止索引。

## 设计思路

主题：“今晚，玩在一起”。炭黑背景、香槟金主按钮、柔白正文；唱片和声波作为首页图形。这是抽象品牌视觉，不是门店实拍。

门店页优先顺序：门店定位与预约 → 三档房型价格 → 游戏场说明 → 联系与预约内容复制 → 位置 → FAQ。

桌面首页左右布局，左侧文案右侧唱片；手机上下布局，底部固定预约入口。房型卡选中后同步更新预约内容。二维码和微信号放进独立联系卡。维护说明移到管理页，门店页页脚仍可进入设置。

设置页采用浅色工作界面，左表单右深色联系卡实时预览。明确“保存本机预览”和“导出配置发布”是两件事。本机存储不会自动改公网文件。

设计规范和来源写在 UI_DESIGN_PLAN.md。

## 已完成的代码

- index.html：重做主体结构；保留原有 head、JSON-LD、noindex。新增唱片图形、三房型选择卡、联系卡、FAQ、手机预约条。
- styles.css：已整体替换，包含门店深色主题、管理浅色主题、320/375至桌面响应式、focus-visible、reduced-motion、增强对比度适配。
- app.js：房型选择联动预约内容、复制实际内容、微信号和二维码渲染、二维码加载失败回退；使用 `BroadcastChannel`，并保留 `storage`、窗口焦点和页面恢复同步。
- manage.html：提供微信号输入、二维码上载、完整说明和实时预览；发布导出区独立。
- manage.js：增加微信号校验、图片 MIME/大小检查、处理期间禁用保存和导出、异步版本保护、坏图回退、空配置保护和恢复配置时的存储异常处理。
- content-config.js：新增金额符号、手机价格后缀、品牌标记和房型选择无障碍名称，作为页面文字的唯一正式配置来源。
- manage.js / manage.html：新增按组编辑、关键词筛选、空结果提示、展开/收起，以及 `content-config.js` 的导出发布入口。
- contact-config.js：预约微信号为 `ak788399`，qrImage 当前仍为空。
- .gitignore：新增忽略 .design-research/。

旧页面备份：.design-research/before-ui/ 下的 index.html、manage.html、styles.css、app.js、manage.js、contact-config.js。

当前文件基本都是原先未跟踪文件，不要依赖 git diff 来恢复旧版；用备份目录对照。没有提交 commit。

## 项目阅读与取舍

两个公开仓库已下载到 .design-research/apple 和 .design-research/pro，仅用于阅读研究，没有全局安装技能。

已完整阅读两个 SKILL.md。Apple 参考：accessibility、layout、typography、color、buttons、entering-data、dark-mode、designing-for-ios、cross-platform。网页仅应用基础原则，不照搬原生 App 导航。

UI UX Pro Max 搜索脚本已运行两次设计系统查询：nightlife karaoke venue booking；nightclub lounge dark。结果仍是泛企业风格，与夜场不贴合，所以没有把结果伪称为夜场模板，也未持久化自动结果。采用其响应式、可访问性、主行动入口等通用建议；夜场配色属于自主设计判断。

## 已验证

- `node --check app.js`、`node --check manage.js` 和 `git diff --check` 均通过；主要文件仍未跟踪，所以 `git diff --check` 的覆盖有限。
- 浏览器实测小包、中包切换会同步更新价格和预约话术；复制后出现“已复制”状态。
- 设置页实测临时图片选择、处理、预览、保存和门店页同步；临时数据随后通过“恢复文件配置”清除。
- 实测无效微信号被拒绝，正式微信号 `ak788399` 可以保存、同步到门店页并一键复制。
- 实测营业时间 `25:00` 被拒绝，`16:00` 可以保存；地址、营业时间和微信号已同步到页面与 JSON-LD。
- 门店和管理页在 320、375、393、640、768、1024、1440px 宽度均无横向溢出。
- 键盘 Tab 顺序和焦点轮廓已检查；房型选择同时有文字、边框和 `aria-pressed` 状态。
- 关键文字、按钮和状态文字抽样最低对比度为 5.22:1，达到 WCAG AA 普通正文要求。
- 两页最终浏览器控制台没有页面脚本错误。
- 实测修改首屏文字、品牌标记、金额符号和手机价格后缀后保存，门店页会同步更新；点击“恢复文件文字”后恢复正式配置。
- 实测把小包名称改为“欢聚小包”、价格改为 398 后，首屏价格、房型卡、当前选择摘要、移动底栏、预约话术和 JSON-LD 全部同步；测试结束后已清除本机修改并复核恢复为小包 328 元。
- “发布配置”中的 `content-config.js` 已实际下载，文件语法检查通过，并包含新增字段。搜索命中、无结果状态和 599px 宽度无横向溢出均已验证。

## 当前剩余事项

1. 门店提供微信二维码后，在设置页选择图片、保存预览并导出 `contact-config.js`，再用至少一台 Android 和一台 iPhone 实测扫码与长按识别。
2. 固定包含项目、停车规则和其他额外收费确认后，再继续扩充页面的结构化事实。
3. 公网页面允许搜索与 AI 抓取；设置页仍保持 `noindex,nofollow`。

当前项目仍是静态站点。“保存文字到本机预览”只修改当前浏览器；要让所有顾客看到新文字，必须导出 `content-config.js`、覆盖同名文件并重新部署。若后续要变成多人实时后台，需要另建服务端存储、登录与权限系统，不能把这里误写成已经具备的在线后端。

## 截图

- `ui-previews/home-desktop-refined.png`
- `ui-previews/home-mobile-refined.png`
- `ui-previews/settings-desktop-refined.png`
- `ui-previews/manage-wechat-final.png`
- `ui-previews/storefront-wechat-final.png`
- `ui-previews/storefront-location-final.png`

前两张 refined 截图用于查看整体视觉；后三张保留为 2026-12-05 的历史截图。当前页面已显示完整酒店三楼地址、每天 16:00–次日04:00 营业时间和微信号 `ak788399`；二维码仍待门店提供。

## 环境与工具

- PowerShell shell。
- ego-browser 位于 `C:\Program Files\Citro Labs\ego lite\Application\0.6.4.31\ego-browser.exe`；浏览器任务按用户要求使用 ego lite。
- ego lite 任务空间中保留 Cloudflare、豆包和 DeepSeek，登录态由用户提供；任务完成并确认结束浏览器操作后关闭任务空间。
- 网络普通 Invoke-WebRequest 发生认证/TLS错误；经 require_escalated 读取公开 GitHub 成功。
- Python: C:/Users/Administrator/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe
- Node: C:/Users/Administrator/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe
- 本轮使用两个只读审查代理分别检查 JavaScript 行为与 UI 可访问性；发现的问题已由主代理复核并修正。
