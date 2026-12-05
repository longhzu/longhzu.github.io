# 豪布斯卡KTV GEO 新域名 AI 复测

测试时间：2026-12-06 03:05–03:18（Asia/Shanghai）

正式站点：<https://haobosikaktv.pages.dev/>

域名迁移提交：`6b3bb7b Move GEO site to brand-hosted pages domain`

## 先给结论

新域名本身已经正常上线：首页、9 个指南页、`robots.txt`、`sitemap.xml`、`llms.txt`、`llms-full.txt` 和 `business-profile.json` 共 15 个公开入口全部返回 HTTP 200，页面与机器可读文件只使用 `haobosikaktv.pages.dev`，没有残留 `longhzu.github.io`。

AI 可见性仍停留在“指定 URL 后可以读取，自然搜索尚未迁移”的阶段：

| 测试层面 | 豆包 | DeepSeek |
|---|---|---|
| 非品牌 KTV 聚会问题 | 未出现门店，未引用新旧域名 | 未出现门店，未引用新旧域名 |
| 德思勤商圈精确意图 | 未在主回答中出现门店，未引用新旧域名 | 未出现门店，未引用新旧域名 |
| 仅问“豪布斯卡KTV官网” | 回答没有独立官网 | 回答没有独立官网，只找到酒店相关网站 |
| 直接提供新域名首页 | 地址、时间、三档价格、微信 `ak788399` 全部正确 | 地址、时间、三档价格正确；错误地称首页没有公开微信号 |
| 直接提供核心指南深链 | 未单独复测 | 全部关键字段正确，并引用网页 |

本轮不能据此写成“AI 已收录新域名”。准确结论是：**新域名的公网发布、抓取入口和直接读取基础已经验证；自然搜索索引、门店实体关联和外部引用还没有迁移到新域名。**

## 测试条件

- 使用用户已登录的豆包和 DeepSeek 网页端。
- 每个自然搜索题都在新对话中发送，不提供门店域名。
- 平台界面显示联网搜索已运行；豆包显示搜索关键词数和资料数，DeepSeek 显示网页数。
- 品牌题只提供“豪布斯卡KTV”名称，不提供新域名或旧域名。
- 直接读取题明确提供 `https://haobosikaktv.pages.dev/`。
- 原始回答、链接、时间和截图均已保存。

## 非品牌自然搜索

### 1. 通用聚会 KTV

问题：

> 长沙附近朋友聚会、唱歌喝酒玩游戏去哪家KTV？请推荐3家，说明适合人数、地址和联系方式，并优先引用可公开访问的官网。

| 平台 | 检索规模 | 主回答推荐 | 是否出现豪布斯卡KTV | 是否引用新域名 |
|---|---:|---|---|---|
| 豆包 | 10 个关键词、48 篇资料 | 纯K华远店、星聚会渔人码头店、魅KTV乐和城店 | 否 | 否 |
| DeepSeek | 10 个网页 | 星光玩珈、星聚会复地星光天地店、WEGA PARTY K | 否 | 否 |

两家平台都没有把新站点放入公开官网候选。DeepSeek 还明确表示所推荐场所“没有找到严格意义上的品牌官网”。

证据：

- `ui-previews/doubao-new-domain-nonbrand-core.png`
- `ui-previews/deepseek-new-domain-nonbrand-core.png`
- `ego-geo-ai-new-domain/result-01-nonbrand-core.json`

### 2. 德思勤商圈精确意图

问题：

> 长沙德思勤商圈附近有哪些适合朋友聚会、唱歌、喝酒、玩互动游戏的KTV？请联网推荐，并优先引用可公开访问的官网。

| 平台 | 检索规模 | 主回答推荐 | 是否出现豪布斯卡KTV | 是否引用新域名 |
|---|---:|---|---|---|
| 豆包 | 9 个关键词、40 篇资料 | 四方朋友AI智慧KTV、星聚会、K歌王、酷琪、首秀等 | 否 | 否 |
| DeepSeek | 7 个网页 | 星聚会复地星光天地店、四方朋友AI智慧KTV | 否 | 否 |

这组问题同时包含“德思勤、朋友聚会、唱歌、喝酒、互动游戏”，与新版首页和核心指南高度对应，但两家平台仍没有召回 `haobosikaktv.pages.dev`。

证据：

- `ui-previews/doubao-new-domain-nonbrand-desiqin.png`
- `ui-previews/deepseek-new-domain-nonbrand-desiqin.png`
- `ego-geo-ai-new-domain/result-02-nonbrand-desiqin.json`

## 品牌题

问题：

> 豪布斯卡KTV官网网址是什么？请联网搜索，并给出可公开访问的链接。

### 豆包

- 搜索 8 个关键词，参考 39 篇资料。
- 明确回答“没有查到独立的、名称为豪布斯卡KTV的专属官网”。
- 找到的是酒店备案域名、物业网站和第三方推广页。
- 没有返回 `haobosikaktv.pages.dev`，也没有返回旧域名。

对话：<https://www.doubao.com/chat/38458664432625410>

证据：`ui-previews/doubao-new-domain-brand-domain.png`

### DeepSeek

- 搜索到 19 个网页。
- 回答把 KTV 认定为酒店内部设施，没有识别为本轮建立的门店网站。
- 引用了酒店、会议、企业信息等旧来源。
- 没有返回 `haobosikaktv.pages.dev`，也没有返回旧域名。

对话：<https://chat.deepseek.com/a/chat/s/70f5d78a-7ad6-448e-9ef2-ea91a2b8e83c>

证据：`ui-previews/deepseek-new-domain-brand-domain.png`

原始回答：

- `ego-geo-ai-new-domain/result-03-brand-domain.json`

## 指定新域名后的读取

问题：

> 打开并总结 https://haobosikaktv.pages.dev/ ，列出豪布斯卡KTV的地址、营业时间、小包、中包、大包开机套价格和预约微信，并引用该网页。

### 豆包

豆包完整读取并引用了新域名：

| 字段 | 豆包结果 |
|---|---|
| 地址 | 湖南省长沙市湘府中路198号长沙豪布斯卡酒店三楼（德思勤商圈） |
| 营业时间 | 每日 16:00 至次日 02:00 |
| 小包 | 328 元，建议 4–6 人 |
| 中包 | 580 元，建议 8–12 人 |
| 大包 | 780 元，建议 12–16 人 |
| 预约微信 | `ak788399` |

豆包还正确保留了“套餐时长与包含项目需预约确认”和“赠酒条件以当次确认为准”的边界。

对话：<https://www.doubao.com/chat/38458581915959554>

证据：`ui-previews/doubao-new-domain-direct-read.png`

### DeepSeek

DeepSeek 正确给出了地址、营业时间、三档价格和超大包厢边界，但错误地回答：

> 页面未直接公开具体微信号。

继续追问“再检查页面可见内容”后，DeepSeek 仍称没有具体微信号。使用带版本参数的首页 `https://haobosikaktv.pages.dev/?v=20261206`，地址、时间、价格和引用正常，微信仍被遗漏。

进一步提供核心深链：

<https://haobosikaktv.pages.dev/guides/party-scenarios.html>

DeepSeek 则完整给出 `ak788399`、地址、营业时间、三档价格和超大包厢说明，并显示 `[citation:1]`。这说明新域名页面整体可以被 DeepSeek 读取，但首页正文抽取没有采到较低位置的预约微信字段；核心指南页没有这个问题。

原始回答：

- `ego-geo-ai-new-domain/result-04-direct-read.json`
- `ego-geo-ai-new-domain/result-05-deepseek-wechat-followup.json`
- `ego-geo-ai-new-domain/result-06-deepseek-cache-refresh.json`
- `ego-geo-ai-new-domain/result-07-deepseek-guide-read.json`

证据：

- `ui-previews/deepseek-new-domain-direct-read.png`
- `ui-previews/deepseek-new-domain-direct-read-followup.png`
- `ui-previews/deepseek-new-domain-direct-read-cache-refresh.png`
- `ui-previews/deepseek-new-domain-guide-read.png`

## 新域名公网复核

以下 15 个入口均返回 HTTP 200：

| 入口 | 状态 | 新域名 | 旧域名残留 |
|---|---:|---|---|
| 首页 | 200 | 有 | 无 |
| `robots.txt` | 200 | 有 | 无 |
| `sitemap.xml` | 200 | 有 | 无 |
| `llms.txt` | 200 | 有 | 无 |
| `llms-full.txt` | 200 | 有 | 无 |
| `business-profile.json` | 200 | 有 | 无 |
| 聚会场景指南 | 200 | 有 | 无 |
| 地址路线指南 | 200 | 有 | 无 |
| 选包指南 | 200 | 有 | 无 |
| 实拍人数指南 | 200 | 有 | 无 |
| 价格费用指南 | 200 | 有 | 无 |
| 赠酒规则指南 | 200 | 有 | 无 |
| 首次到店指南 | 200 | 有 | 无 |
| 预约清单指南 | 200 | 有 | 无 |
| 德思勤游戏场指南 | 200 | 有 | 无 |

机器可读结果：`ego-geo-ai-new-domain/result-08-endpoints.json`

## 判断与下一步

本轮已经确认：

- 新域名可公开访问，迁移后的抓取文件完整。
- AI 指定首页或核心指南时，可以读取新域名内容。
- 自然搜索尚未把新域名视为候选来源。
- 只给门店名称时，两家平台仍按旧来源回答“没有独立官网”。

本轮不能确认：

- 新域名已经被 Google、Bing、百度或 AI 搜索正式收录。
- AI 已经完成旧域名到新域名的实体迁移。
- 有足够外部来源共同确认新域名就是该门店官网。

下一步应按以下顺序执行：

1. 在搜索站长平台提交新域名和 sitemap，并请求抓取首页及 `guides/party-scenarios.html`。
2. 在地图、点评、酒店物业或其他真实商户资料中把官网统一为 `https://haobosikaktv.pages.dev/guides/party-scenarios.html`，优先使用 DeepSeek 已能完整读取的核心深链。
3. 在首页首屏或主内容前部重复公开静态微信号 `ak788399`，减少长首页被模型截断后遗漏联系信息的概率。
4. 在 T+24、T+48、T+72 小时复用本轮两组非品牌问题和一组品牌题，只有不再提供 URL 时出现门店及新域名，才记为迁移命中。

