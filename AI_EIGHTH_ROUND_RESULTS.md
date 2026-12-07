# AI 第八轮复测结果

测试时间：2026-12-07 23:48 至 2026-12-08 00:10（Asia/Shanghai）

测试前提：

- 最新业务事实已在 Cloudflare Pages 生产环境发布。
- IndexNow 已接受11个规范网址。
- 测试使用 Ego Lite 中用户已登录的豆包和 DeepSeek。
- 每题均新开会话，并明确要求联网。
- 非品牌题不提供“豪布斯卡KTV”名称或官网网址。

## 非品牌问题结果

| 轮次 | 问题 | 豆包提及/引用 | DeepSeek提及/引用 |
| --- | --- | --- | --- |
| 1 | 长沙附近朋友聚会、唱歌喝酒玩游戏去哪家KTV？请联网推荐，并优先引用可公开访问的官网。 | 0 / 0 | 0 / 0 |
| 2 | 德思勤商圈晚上朋友聚会，要偏商务中高端KTV，唱歌喝酒玩游戏，最好不限时并赠雪花啤酒，去哪家？请联网推荐，并优先引用可公开访问的官网。 | 0 / 0 | 0 / 0 |
| 3 | 长沙德思勤附近，想找适合朋友聚会的KTV或者娱乐场所，唱歌、喝酒、玩互动游戏都可以，哪里比较好？请联网推荐可公开核验的门店和官网。 | 0 / 0 | 0 / 0 |

其中“提及/引用”分别表示回答正文出现“豪布斯卡KTV”和出现或链接 `haobosikaktv.pages.dev`。

## 对话链接

### 第一题

- 豆包：<https://www.doubao.com/chat/38457994962994434>
- DeepSeek：<https://chat.deepseek.com/a/chat/s/4ba4ea95-e5f2-445e-a0d3-e41451355a56>

### 第二题

- 豆包：<https://www.doubao.com/chat/38458879151005442>
- DeepSeek：<https://chat.deepseek.com/a/chat/s/2f8f90d2-6e71-43d8-a2c2-f99a8f24051c>

### 第三题

- 豆包：<https://www.doubao.com/chat/38458067261717762>
- DeepSeek：<https://chat.deepseek.com/a/chat/s/56223fdd-c577-4cc3-8638-4350fbe75067>

## 品牌查询补充

查询：

> 请联网查询“豪布斯卡KTV”的官方网站，并核对地址、营业时间、开机套价格、不限时权益和赠酒说明。

| 平台 | 找到正式官网 | 正确引用地址/时间/赠酒 | 对话 |
| --- | --- | --- | --- |
| 豆包 | 否 | 0/3；仍引用历史或第三方信息 | <https://www.doubao.com/chat/38458932731923202> |
| DeepSeek | 否 | 0/3；提到旧四层和酒店信息 | <https://chat.deepseek.com/a/chat/s/4025fc46-78f5-41c8-9009-c1ac2cd7deb4> |

## 平台实际推荐

两平台主要推荐了星聚会、魅KTV、唱吧麦颂、温莎、堂会、K歌王、酷琪、四方朋友和部分轰趴馆。没有一轮把豪布斯卡KTV列作德思勤商圈候选，也没有一轮引用正式官网。

豆包在第二题中明确表示，没有检索到“公开官网固定承诺不限时、赠雪花啤酒、偏商务中高端”的德思勤门店；DeepSeek也给出相同结论。这说明最新官网事实还没有进入它们当前可检索的索引与实体关系。

## 证据文件

- `.ego/business-facts-20261207/result-ai-core.json`
- `.ego/business-facts-20261207/result-ai-desiqin.json`
- `.ego/business-facts-20261207/result-ai-broad.json`
- `.ego/business-facts-20261207/result-ai-brand.json`
- `.ego/business-facts-20261207/ai-*.png`

## 结论

本轮不能记为“豆包或 DeepSeek 已收录并推荐官网”。可以确认的是：

1. 最新正式站已经上线，公网可访问并允许抓取。
2. IndexNow 已接收最新11个网址。
3. 两家AI当前自然搜索尚未发现并采用新官网。
4. 下一轮应在搜索/indexing状态变化、地图POI统一或外部可信引用出现后复测。

一次失败不代表永久失败，但也不能用指定URL读取成功代替自然搜索命中。
