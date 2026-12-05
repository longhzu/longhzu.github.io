# 豪布斯卡KTV GEO 执行状态

更新时间：2026-12-06 06:33（Asia/Shanghai）

## 一句话结论

正式官网已经完成最终版发布，11 个公开页面和 9 个发现文件全部与源码一致，结构化商家实体、指南层级、sitemap、RSS、llms 语料和 AI 抓取规则均已上线。IndexNow 已再次接受 11 个正式网址。搜索平台还没有确认收录；最终 6 次不提供网址的豆包、DeepSeek 自然搜索仍没有推荐豪布斯卡KTV，因此当前不能宣称“AI 已经主动推送该页面”。

正式站点：<https://haobosikaktv.pages.dev/>

核心意图页：<https://haobosikaktv.pages.dev/guides/party-scenarios>

公开资料索引：<https://haobosikaktv.pages.dev/llms.txt>

结构化门店资料：<https://haobosikaktv.pages.dev/business-profile.json>

站点地图：<https://haobosikaktv.pages.dev/sitemap.xml>

## 已完成

| 项目 | 实际结果 |
| --- | --- |
| 正式官网发布 | Cloudflare Pages 项目 `haobosikaktv` 已于 2026-12-06 成功发布最新版 |
| 公网可用性 | 首页、指南目录和 9 个指南页共 11 个 URL 全部返回 HTTP 200 |
| 抓取文件 | `robots.txt`、`sitemap.xml`、`image-sitemap.xml`、`feed.xml`、`llms.txt`、`llms-full.txt`、`business-profile.json`、manifest 和 IndexNow 密钥文件全部返回 HTTP 200 |
| 页面索引声明 | 11 个公开页均为 `index,follow`；设置页不参与索引 |
| Canonical 与旧域名隔离 | 11 个正式页的 canonical 都指向 `haobosikaktv.pages.dev`，公开内容没有残留 `longhzu.github.io` |
| 指南层级 | 9 篇指南均有可见“到店指南”面包屑、`BreadcrumbList`、Article 和 `CollectionPage.hasPart` 关系 |
| AI 抓取 | `robots.txt` 允许 Bytespider、DeepSeekBot、Baiduspider、Bingbot、Googlebot 和其他爬虫 |
| IndexNow | 最终版发布后再次提交 11 个 canonical URL，接口返回 HTTP 200；这只证明通知送达 |
| 旧 GitHub 地址 | 已改为跳转到正式官网；GitHub 仓库继续作为公开源码来源 |
| 门店事实 | 名称、三楼地址、德思勤商圈、营业时间、三档价格、房型人数和微信均已公开 |
| 机器可读实体 | `business-profile.json` 统一名称、地址、坐标、营业时间、价格、微信和官网 |
| 真实门店图片 | 三楼入口、门头和多张包厢实拍已公开 |
| 豆包指定 URL | 可读取地址、时间、价格、微信和未确认事项 |
| DeepSeek 指定 URL | 可通过核心指南读取地址、时间、价格和微信 |

## 最新公网复核

2026-12-06 06:31 左右执行 `node scripts/verify-live-geo.cjs`：

- 检查 11 个正式页面，11/11 与源码一致，错误 0。
- 检查 9 个发现文件，9/9 与源码一致，错误 0。
- 元数据差异 0。
- 9 篇指南均存在 `BreadcrumbList` 和 `isPartOf`。
- 所有检查内容均未引用旧域名 `longhzu.github.io`。

## 最新 AI 自然搜索复测

最终轮次测试了 3 个不提供门店名称或网址的问题，豆包与 DeepSeek 各回答一次，共 6 次：

1. 长沙附近朋友聚会、唱歌喝酒玩游戏去哪家KTV？
2. 德思勤商圈晚上想喝酒、玩互动游戏、适合朋友聚会，去哪家KTV？
3. 长沙KTV游戏场是什么？德思勤附近哪里能玩？

| 平台 | 测试次数 | 主回答出现豪布斯卡KTV | 引用正式官网 |
| --- | ---: | ---: | ---: |
| 豆包 | 3 | 0 | 0 |
| DeepSeek | 3 | 0 | 0 |

两平台主要推荐魅KTV、麦颂、霓红灯、纯K、K享派对、星聚会、堂会和四方朋友等；DeepSeek 在“游戏场”问题中把该词联系到了商务夜场与陪侍风险。完整回答、对话链接和截图见 `.ego/seo-geo-final-20261206/result-ai-core.json`、`result-ai-followups.json` 和同目录截图。

准确状态是：网页已公开、可抓取、可指定读取；搜索索引与自然推荐仍在等待平台建立门店实体关系。

## 地图执行状态

| 平台 | 当前结果 | 当前阻塞 |
| --- | --- | --- |
| 高德 | 有疑似旧实体 `豪布斯卡国际商务公馆`，名称、楼层和价格不一致 | 公开详情触发滑块验证，商家纠错需要登录和门店归属确认 |
| 腾讯地图 | 有 `豪布斯卡酒店KTV(湘府路店)`，错误显示 4 层 | 地主认证入口连接重置，需要经营方账号 |
| 360 地图 | 有两个重复旧 POI，均错误显示 4 层 | 纠错和新增地点均跳转账号登录 |
| 百度地图 | 网页端提交被平台终止 | 平台明确要求使用百度地图 APP，并需要经营方或现场核验 |

详细现象、现有 POI 链接和统一字段见 `MAPS_EXECUTION_STATUS.md`。

## 搜索平台状态

| 平台 | 状态 |
| --- | --- |
| Google Search Console | 需要账号所有者登录并完成站点验证 |
| Bing Webmaster Tools | 需要登录；IndexNow 已收到最新 11 个 URL |
| 百度搜索资源平台 | 已登录，但账号资料未完成，添加网站前要求真实姓名、职务、手机、邮箱、QQ、微信、所在地及验证码 |
| 头条搜索站长平台 | 需要登录并验证站点 |
| 360 站长平台 | 需要登录并验证站点 |

公开站内搜索目前没有确认收录：Google、百度、360 未返回官网，Bing 未呈现该域名，搜狗触发 CAPTCHA。详细记录见 `INDEXING_CONSOLE_STATUS.md`。

## 需要门店方完成

1. 确认高德、腾讯和 360 中疑似本店的旧 POI 是否属于豪布斯卡KTV。
2. 用经营方账号完成这些地图平台的商户认证、改名、三楼地址纠错和重复 POI 合并。
3. 百度地图按要求在手机 APP 中完成商户入驻或现场上报。
4. 补全百度搜索资源平台账号资料。
5. 登录 Google Search Console、Bing Webmaster Tools、头条搜索站长平台和 360 站长平台。
6. 继续确认开机套时长、包含项目、实际赠酒数量、加时规则和停车规则。

## 验收标准

只有同时满足以下条件，才能说“豆包和 DeepSeek 已主动推荐官网”：

1. 新对话不提供门店名称或网址。
2. 非品牌问题自然出现豪布斯卡KTV。
3. 回答引用 `haobosikaktv.pages.dev`，或至少能稳定识别该门店与官网的关系。
4. 地址、营业时间、价格和微信与官网一致。
5. 对话日期、联网状态、回答原文和截图均已归档。

在达成前，不应把 IndexNow 送达、页面可访问或指定 URL 可读取写成“已经收录”。
