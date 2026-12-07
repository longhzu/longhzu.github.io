# 新域名索引与站长平台状态

更新时间：2026-12-08（Asia/Shanghai）

## 已验证

- 新域名：<https://haobosikaktv.pages.dev/>
- 首页、`sitemap.xml`、`robots.txt`、`llms.txt` 和 `business-profile.json` 均返回 HTTP 200。
- 上述公开响应不再引用旧域名 `longhzu.github.io`。
- `sitemap.xml` 中的 11 个 canonical URL 已于 2026-12-07 23:46 前后的最新生产发布后提交 IndexNow，接口返回 HTTP 200。
- 最终公网核验中 11/11 页面、9/9 发现文件与源码一致，元数据差异与错误均为 0。
- 本次同时复检了首页、`robots.txt`、`sitemap.xml`、`business-profile.json`、`llms.txt`、核心意图页和 IndexNow 密钥文件，全部返回 HTTP 200；站点地图没有旧域名 URL。
- Bing 已通过 IndexNow 收到本次更新通知。这不等于已确认收录。

## 公开索引复查

04:45 使用 `site:haobosikaktv.pages.dev 豪布斯卡KTV` 复查公开搜索：

| 搜索系统 | 结果 |
| --- | --- |
| Google | 明确显示没有相符内容 |
| 百度 | 明确显示“未找到相关结果” |
| 360 | 明确显示“未找到相关搜索结果” |
| Bing | 未显示该域名结果 |
| 搜狗 | 返回验证码，无法在本轮判断 |

因此当前准确结论仍是“IndexNow 已接收提交，搜索索引尚未确认”。

## 平台状态

| 平台 | 当前状态 | 下一步 |
| --- | --- | --- |
| Google Search Console | 未登录 | 登录后添加 URL 前缀资源 `https://haobosikaktv.pages.dev/`，完成验证，提交 `sitemap.xml` 并请求抓取首页与核心意图页 |
| Bing Webmaster Tools | 未登录 | 登录后添加站点并提交 `sitemap.xml`；IndexNow 已提交 11 个 URL |
| 百度搜索资源平台 | 已登录，账号资料未补全 | 补全真实姓名、职务、手机、邮箱、QQ、微信、所在地及验证码后，点击“添加网站”，再完成站点验证和 sitemap/普通收录提交 |
| 头条搜索站长平台 | 未登录 | 登录后添加站点、验证所有权并提交 sitemap |
| 360 站长平台 | 未登录 | 登录后添加站点、验证所有权并提交首页和核心意图页 |

百度账号资料弹窗包含个人身份、手机号、邮箱、QQ、微信和短信/邮件验证码。该步骤必须由账号所有者完成，不能由代理猜测或代填。

## 当前边界

- IndexNow 已接受 URL 提交，只能证明通知送达，不能证明 Google、Bing、百度或头条已经收录。
- 搜索平台和站长平台通常需要账号所有者登录、短信验证码、邮件验证码或站点所有权验证。
- 当前也无法确认搜索引擎最终索引状态；应在平台后台显示“已发现/已处理/已收录”后更新状态，并在 T+24、T+48、T+72 小时复测自然搜索引用。

## 证据

- 百度账号资料弹窗截图：`.ego/geo-index-console-new-domain-20261206/baidu-account-required.png`
- 平台审计脚本：`.ego/geo-index-console-new-domain-20261206/round-01.mjs`
- IndexNow 提交脚本：`.ego/round-indexnow-submit-new-domain-20261206.mjs`
- 最新 IndexNow 提交结果：`.ego/business-facts-20261207/result-indexnow.json`
- 最新豆包与 DeepSeek 自然搜索复测：`.ego/business-facts-20261207/result-ai-*.json`、`AI_EIGHTH_ROUND_RESULTS.md`
- 自动提交与公开搜索复查脚本：`.ego/search-index-execution-20261206/round-03-indexnow.mjs`、`.ego/search-index-execution-20261206/round-04-search-status.mjs`
- 04:44 百度账号资料阻断截图：`.ego/search-index-execution-20261206/baidu-account-required.png`
