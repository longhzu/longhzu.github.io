# 豪布斯卡 KTV · 今晚，玩在一起

这版方案用于现有 HTML/CSS/JavaScript 门店页和联系方式设置页。目标是让顾客快速了解游戏场、比较开机套、联系预约。

## 设计方向

炭黑、香槟金、柔白构成夜场视觉。首页的唱片与声波是抽象图形，不是门店实拍；以后可替换为真实包厢照片。字号和留白承担层级，装饰集中在首页主视觉，价格与预约保持清楚。

| 用途 | 颜色 |
| --- | --- |
| 门店背景 | #151515 |
| 内容卡片 | #202020 |
| 正文 | #F5F2EB |
| 次要正文 | #B8B5AF |
| 主按钮、选中状态 | #E7C58E |
| 设置页背景 / 正文 | #F5F4F0 / #222220 |

正文 16px、辅助信息 14px，标题随屏宽变化。按钮最小高度 48px，键盘焦点可见，选中状态同时有文字与边框。没有自动播放音视频和循环动画；尊重减少动态效果偏好。字体使用本机中文系统字体，避免外部字体加载。

## 页面结构

桌面：导航 → 左文案右唱片主视觉 → 三张房型卡 → 游戏场说明 → 左预约文案右联系方式 → 位置与 FAQ → 页脚。

手机：导航 → 主文案与预约按钮 → 简化主视觉 → 纵向房型卡 → 游戏场 → 联系方式 → 预约文案 → FAQ；底部固定价格与联系入口，预留安全区域。

设置页：左侧按页面分组编辑 129 个文字字段，支持关键词搜索、展开/收起、本机保存与恢复；联系方式单独管理微信号和二维码，右侧实时展示联系卡。导出配置独立放在发布步骤，明确本机保存不会自动更新公网网站。

## 参考与取舍

- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)：读取 SKILL.md，运行设计系统检索 `nightlife karaoke venue booking`，并用 `nightclub lounge dark` 缩小范围重试。两次结果仍偏通用企业网站，未当作夜场行业专用模板。采用其可访问性、响应式、主行动入口和交互反馈规则，配色与唱片主视觉为本次独立设计判断。
- [Apple Design Skill](https://github.com/dickwu/apple-design-skill)：读取 SKILL.md 及 accessibility、layout、typography、color、buttons、entering-data、dark-mode、designing-for-ios、cross-platform。网页采用基础原则，不套用原生 iOS 导航规范。
- `layout.md › Visual hierarchy`："Order content by relative importance." 因此价格和预约提前，维护信息移到设置页。
- `buttons.md › Style`："Keep the number of prominent buttons to one or two per view." 因此主按钮统一为联系预约。
- `entering-data.md › Best practices`："Be clear about the data you need." 因此设置表单保留可见标签，区分保存预览和导出发布。

## 内容边界

仅使用已提供的门店名称、德思勤商圈、游戏场说明和 328 / 580 / 780 元价格。不添加虚构评分、销量、营业时间、容纳人数、实拍图片或酒水数量。具体时长、酒水及额外收费预约时确认。保留现有 noindex 状态，UI 改版本身不代表完成收录。

旧页面备份在 `.design-research/before-ui/`。联系方式配置仍使用根目录 `contact-config.js`。

## 验证记录

- 已在 320、375、393、640、768、1024、1440px 宽度实测，页面均没有横向溢出。375px 和 393px 的唱片主视觉高度为 150px，下一内容区会在手机首屏内露出。
- 门店页和设置页抽样文字、按钮及状态文字的最低对比度为 5.22:1，达到 WCAG AA 的普通正文要求。
- 门店页与设置页的可交互控件按 DOM 顺序进入键盘焦点，焦点轮廓可见；房型选择同时用文字、`aria-pressed` 和边框表示状态。
- 设置页保存测试微信号后，已打开的门店页立即更新；微信号支持一键复制，并同步写入 JSON-LD 的 `additionalProperty`。同步使用 `BroadcastChannel`，并保留 `storage`、窗口重新获得焦点和页面恢复事件作为兜底。
- 微信号会统一成可识别的 ID 格式并做就地校验；微信号和二维码都为空时，保存和导出都会被阻止。
- 图片类型和大小校验、处理期间按钮禁用、异步竞态保护、二维码预览失败回退均已通过代码复核；临时图片选择、预览、保存和门店页同步已在独立端口完成实测。
- 无效本地 JSON 或空的旧本机配置会回退到 `contact-config.js`。正式配置文件仍为空，测试数据未写入正式文件，当前浏览器中的合成测试号码已清除。
- 真实微信二维码尚未提供，因此真实扫码与长按识别质量仍需在上传正式图片后，用 Android 和 iPhone 各复核一次。
