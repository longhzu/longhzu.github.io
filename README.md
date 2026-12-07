# 豪布斯卡KTV 官方门店页

正式站点：<https://haobosikaktv.pages.dev/>

门店位于湖南省长沙市湘府中路198号长沙豪布斯卡酒店三楼，营业时间为每天16:00至次日04:00。门店定位为偏商务、中高端KTV游戏场，公开开机套价格为小包328元、中包580元、大包780元；开机套不限时，预订赠12支雪花啤酒，并提供互动游戏和酒水促销介绍。通过微信 `ak788399` 预约。

## 查看

可以直接预览 `index.html`，但编辑文字和联系方式时请通过 HTTP 地址访问 `manage.html`，例如本地启动静态文件服务后打开 `http://127.0.0.1:4173/manage.html`。`file://` 打开方式在不同浏览器中的本机存储行为不一致，不建议作为编辑入口。

## 修改页面文字

1. 打开 `manage.html`，在“页面文字”中按分组修改标题、价格、游戏场说明、预约话术、FAQ 和页脚。
2. 字段较多时，可用搜索框查找“价格”“预约”“地址”等关键词，或展开/收起分组。
3. 点击“保存文字到本机预览”，再打开 `index.html` 检查完整页面；手机和电脑效果都应查看。
4. 需要长期保存时，进入“发布配置”导出 `content-config.js`，用它覆盖网站中的同名文件并重新部署。

“保存文字到本机预览”只修改当前浏览器；“导出 `content-config.js`”才会生成可替换到网站里的配置。配置按纯文字处理，不会执行输入的 HTML 代码。需要恢复原始文字时，可点击“恢复文件文字”。

## 修改预约微信号和二维码

1. 打开 `manage.html`，进入“微信与二维码”。
2. 填写预约微信号，按需上传微信二维码图片。
3. 点击“保存联系方式预览”，再返回 `index.html#booking` 查看门店页面。
4. 正式发布前进入“发布配置”，导出 `contact-config.js`，用下载文件替换根目录同名文件，再重新部署网站。

“保存本机预览”只影响当前浏览器；“导出 contact-config.js”才会生成可替换到网站里的配置。微信号会显示在页面并支持一键复制，二维码会保存在导出的配置文件里，不需要另外上传图片。也可以直接手动编辑 `contact-config.js` 中的 `wechat` 和 `qrImage`。

微信号和二维码都为空时，设置页不会保存或导出。当前浏览器里的测试配置可通过“恢复文件配置”清除。

## 当前状态

正式站点已迁移到 `https://haobosikaktv.pages.dev/`，首页、指南目录和 9 个指南页共 11 个公开 URL，均允许搜索抓取；内容设置页保留 `noindex`。2026-12-08 00:11 前后发布最新版并完成公网复核：11/11 页面与 9/9 发现文件和本地源码一致，0 个元数据差异、0 个错误；9 篇指南均有面包屑和 CollectionPage 层级，公开内容没有旧域名。IndexNow 已在 00:12 左右再次接受 11 个 canonical URL。旧 GitHub Pages 地址已改为跳转正式官网，GitHub 仓库继续作为公开源码来源。

2026-12-08 00:14 与 03:34–03:38，豆包和 DeepSeek 完成第九轮复测：2 组不提供门店名称或网址的联网问题共 4 次回答，均未主动推荐“豪布斯卡KTV”或引用新域名。搜索索引、AI 缓存和门店实体关联仍需继续建设，不能写成已经收录。账号和地图阻塞见 `GEO_EXECUTION_STATUS.md`、`INDEXING_CONSOLE_STATUS.md` 和 `MAPS_EXECUTION_STATUS.md`。

门店楼层和入口已有实拍佐证，房型人数、赠酒权益与酒水价目也已补充：小包建议4–6人、中包8–12人、大包12–16人、999等超大包厢18–22人；开机套不限时，可一直使用到次日04:00，预订赠12支雪花啤酒，雪花清爽或雪花冰八具体款式按库存确认。门店有酒水促销人员介绍酒水与活动，额外酒水和游戏安排按点单或预约时确认的价格结算。开机套固定包含项目、加时规则和停车规则仍需向门店确认，页面不得补写。逐项核对与补资料模板见 `STORE_INPUT_CHECKLIST.md`。

## 文件

- `index.html`：门店首页、游戏场、价格、预约和 FAQ。
- `guides/`：9 个回答型 GEO 页面和指南目录。
- `styles.css`：响应式样式。
- `app.js`：房型切换和预约话术复制。
- `manage.html`：微信号设置、复制入口和二维码上传页面。
- `manage.js`：页面文字编辑、微信号校验、二维码缩放、预览和配置导出。
- `content-config.js`：门店页面的正式文字配置。
- `contact-config.js`：正式联系方式配置。
- `FACTS.md`：统一事实底表。
- `assets/`：真实门头、入口和包厢照片；公开入口图未保留旧预约电话区域。
- `GEO_PLAN.md`：90 天 GEO 执行和 AI 测试方案。
- `GEO_EXECUTION_STATUS.md`：网页、公网发布、外部来源和 AI 测试的实际完成状态。
- `SEO_TECHNICAL_AUDIT.md`：技术 SEO、抓取、重定向、IndexNow 和最终线上验收。
- `SEO_METADATA_AUDIT.md`：标题、描述、canonical、社交卡片和结构化数据审计。
- `SEO_INDEX_STATUS.md`：站长平台状态、搜索索引边界和后续复测时间表。
- `CITATION_STRATEGY.md`：基于豆包和 DeepSeek 实际引用来源设计的收录、地图实体和外部引用方案。
- `ego-geo-indexability-audit/INDEXABILITY_AUDIT.md`：Google、百度、Bing、搜狗、头条和360的索引检查及爬虫体检。
- `AI_FIRST_ROUND_RESULTS.md`：保留首轮历史回答、DeepSeek 登录阻断、时间与截图记录。
- `AI_SECOND_ROUND_RESULTS.md`：新版上线后的自然搜索、缓存直读、部署和索引状态。
- `AI_THIRD_ROUND_RESULTS.md`：豆包和 DeepSeek 登录后的 T+0 非品牌问答、真实引用来源和后续验收标准。
- `AI_FOURTH_ROUND_RESULTS.md`：结构化资料公网发布前的单题对照、成功部署、IndexNow 重提与复测口径。
- `AI_FIFTH_ROUND_RESULTS.md`：迁移到 `haobosikaktv.pages.dev` 后的公网复核、自然搜索和指定 URL 读取结果。
- `AI_SIXTH_ROUND_RESULTS.md`：最新结构化页面发布后的豆包和 DeepSeek 非品牌自然搜索复测。
- `AI_SEVENTH_ROUND_RESULTS.md`：最终生产版上线后的 3 题 × 2 平台非品牌测试与索引边界。
- `AI_NINTH_ROUND_RESULTS.md`：2026-12-08 最新生产版上线、IndexNow 重提后的 2 题 × 2 平台联网复测和截图证据。
- `AI_EIGHTH_ROUND_RESULTS.md`：2026-12-07 最新门店事实发布后的 3 组非品牌问题、品牌官网查询与截图证据。
- `MAPS_EXECUTION_STATUS.md`：高德、腾讯、360 和百度地图真实检索、旧实体与账号阻塞。
- `INDEXING_CONSOLE_STATUS.md`：搜索站长平台登录状态、IndexNow 提交和公开站内搜索结果。
- `STORE_INPUT_CHECKLIST.md`：门店资料已使用项、仍缺失项和补资料模板。
- `AI_TEST_MATRIX.md`：60 个 AI 搜索问题与测试记录口径。
- `GEO_SUBMISSION_PACK.md`：可直接复制到搜索、地图和商户平台的统一字段、介绍文案、提交检查表与账号分工。
- `GEO_SUBMISSION_STATUS.json`：当前公开、提交、账号和下一步状态。
- `business-profile.json`：供搜索、地图和外部目录统一核对的机器可读门店资料。
- `sitemap.xml`、`robots.txt`、`llms.txt`：搜索和 AI 抓取入口。
