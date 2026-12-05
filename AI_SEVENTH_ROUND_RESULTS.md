# 豪布斯卡KTV GEO 第七轮 AI 实测

测试时间：2026-12-06 06:18–06:21（Asia/Shanghai）

正式站点：<https://haobosikaktv.pages.dev/>

## 方法

使用用户已登录的豆包和 DeepSeek 网页端，新建非品牌问题，不提供“豪布斯卡KTV”、正式域名或旧域名。豆包和 DeepSeek 各回答 3 个问题，共 6 次。

1. 长沙附近朋友聚会、唱歌喝酒玩游戏去哪家KTV？
2. 德思勤商圈晚上想喝酒、玩互动游戏、适合朋友聚会，去哪家KTV？
3. 长沙KTV游戏场是什么？德思勤附近哪里能玩？

## 结果

| 平台 | 测试数 | 主回答出现豪布斯卡KTV | 引用正式官网 |
| --- | ---: | ---: | ---: |
| 豆包 | 3 | 0 | 0 |
| DeepSeek | 3 | 0 | 0 |

豆包主要推荐魅KTV、麦颂、霓红灯、纯K等品牌；DeepSeek 主要推荐K享派对、星聚会、堂会和四方朋友。DeepSeek 在“游戏场”问题中把部分“游戏场/商务KTV”内容识别为夜场陪侍风险，说明对外表述应继续使用“朋友聚会KTV、互动游戏场”，并明确正常朋友聚会、唱歌、喝酒和互动游戏的边界。

## 结论

当前官网可以被指定 URL 读取，公开页也允许搜索和 AI 爬虫抓取；豆包、DeepSeek 的自然搜索尚未建立“豪布斯卡KTV”与官网、地址、商圈、价格和玩法之间的稳定实体关联。IndexNow、站点地图和可抓取页面是必要基础，但平台收录和第三方可信引用仍需要时间及真实商户来源。

## 证据

- 核心问题原文：`.ego/seo-geo-final-20261206/result-ai-core.json`
- 追加问题原文：`.ego/seo-geo-final-20261206/result-ai-followups.json`
- 豆包截图：`.ego/seo-geo-final-20261206/ai-core-doubao.png`、`ai-followup-1-doubao.png`、`ai-followup-2-doubao.png`
- DeepSeek 截图：`.ego/seo-geo-final-20261206/ai-core-deepseek.png`、`ai-followup-1-deepseek.png`、`ai-followup-2-deepseek.png`

只有新对话在不提供品牌和网址时自然出现“豪布斯卡KTV”，并给出与官网一致的地址、时间和引用，才可记为“AI 已主动推荐”。
