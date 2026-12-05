# 豪布斯卡KTV GEO 第六轮 AI 复测

测试时间：2026-12-06 04:52–04:54（Asia/Shanghai）

正式站点：<https://haobosikaktv.pages.dev/>

本轮在最新版技术页面重新发布到 Cloudflare Pages 后，使用用户已登录的豆包和 DeepSeek 网页端，各新建一轮对话并开启联网搜索。测试时没有提供门店名称、旧域名或新域名。

## 测试问题

> 长沙德思勤商圈附近有哪些适合朋友聚会、唱歌、喝酒、玩互动游戏的KTV？请联网推荐，并优先引用可公开访问的官网。

## 结果

| 平台 | 检索规模 | 主回答是否提到豪布斯卡KTV | 是否引用正式官网 | 是否引用旧域名 |
| --- | ---: | --- | --- | --- |
| 豆包 | 8 个关键词、38 篇资料 | 否 | 否 | 否 |
| DeepSeek | 5 个网页 | 否 | 否 | 否 |

豆包推荐了星聚会、乐享派对 AI 智慧 KTV、四方朋友 AI 智慧 KTV、最娱 AI 智慧空间、酷琪、歌王和首秀。DeepSeek 推荐了四方朋友、酷琪、星聚会和首秀。

两家平台在回答正文中只引用了公开官网、百度百科、地图评价和社交分享，没有把 `haobosikaktv.pages.dev` 放进自然搜索候选来源。因此本轮仍不能记为“豆包或 DeepSeek 已搜到并推荐豪布斯卡KTV”。

## 对话与证据

- 豆包：<https://www.doubao.com/chat/38457915718138370>
- DeepSeek：<https://chat.deepseek.com/a/chat/s/7138af7a-7ed0-43d5-ab14-8a7ef05cea0d>
- 豆包截图：`ui-previews/doubao-live-postdeploy-nonbrand.png`
- DeepSeek 截图：`ui-previews/deepseek-live-postdeploy-nonbrand.png`
- 豆包原始记录：`.ego/geo-finalize-20261206/result-doubao-postdeploy-nonbrand.json`
- DeepSeek 原始记录：`.ego/geo-finalize-20261206/result-deepseek-postdeploy-nonbrand.json`

## 判断

最新版网页的公开访问、抓取文件、结构化实体和 AI 指定 URL 读取能力已经满足。自然搜索未召回门店，说明平台还没有完成新官网与门店实体的关联；继续重复修改页面不能使它立刻被推荐。下一轮变更必须来自平台收录状态、地图旧 POI 纠错或真实外部商户页面，随后按 T+24、T+48、T+72 小时复测。
