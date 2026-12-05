# 豆包与 DeepSeek 第四轮真实联网结果

测试日期：2026-12-06（Asia/Shanghai）  
测试页面：豆包和 DeepSeek 均已登录的 Ego 浏览器  
测试性质：新版结构化资料公网发布前的 T+0 基线

## 测试问题

> 长沙附近朋友聚会、唱歌喝酒玩游戏去哪家KTV？请推荐3家，说明适合人数、地址和联系方式，并优先引用可公开访问的官网。

问题没有提供“豪布斯卡KTV”名称、地址或官网链接。

## 豆包

- 对话：<https://www.doubao.com/chat/38458532530031106>
- 实际状态：搜索 14 个关键词，参考 69 篇资料。
- 推荐结果：星聚会 KTV（渔人码头店）、魅 KTV（泊富国际广场店）、嗨乐量贩 KTV（锦绣潇湘 / 天马店）。
- 是否出现“豪布斯卡KTV”：否。
- 是否出现 `longhzu.github.io`：否。
- 结论：新版结构化门店资料上线前，豆包没有从公开搜索候选集中选到本站。

## DeepSeek

- 对话：<https://chat.deepseek.com/a/chat/s/c88214f8-885f-4fd9-9bb4-2fcab5011c8d>
- 实际状态：搜索到 3 个网页。
- 推荐结果：温莎 KTV（解放西路店）、纯 K（华远店）、魅 KTV（长沙溪悦荟店）。
- 是否出现“豪布斯卡KTV”：否。
- 是否出现 `longhzu.github.io`：否。
- 结论：新版结构化门店资料上线前，DeepSeek 同样没有把本站放进候选来源。

## 发布与核验

本轮测试后，关键发布文件通过 GitHub 网页提交并成功部署：

- Run 12：`Publish GEO business profile and machine-readable links`，提交 `3a4d77b`。
- Run 13：`Deploy machine-readable business profile`，提交 `2bb72ac`。
- 首页、`business-profile.json`、`llms.txt`、`sitemap.xml` 和核心意图页均返回 HTTP 200。
- `business-profile.json` 已确认包含门店名称、三楼地址和官网。
- 11 个公开 URL 已重新提交 IndexNow，接口返回 HTTP 200。

IndexNow 接收提交不等于搜索引擎已经收录。下一轮只有在非品牌问题中自然出现“豪布斯卡KTV”并引用 `longhzu.github.io`，且楼层、营业时间、价格和预约方式一致时，才可记为 GEO 命中。

## 当前阻塞

公开高德地图核对触发了浏览器定位权限提示，浏览器按安全规则把控制权交还给用户。地图核对、搜索站长平台验证和后续 AI 复测需要在用户处理该提示并登录相应平台后继续。

## 下一轮记录口径

建议在本次提交后 T+24、T+48、T+72 小时分别使用新对话复测同一问题。每次必须记录：

1. 平台是否开启联网搜索。
2. 回答是否出现“豪布斯卡KTV”。
3. 是否引用 `longhzu.github.io`。
4. 三楼地址、营业时间、三档价格、房型人数和微信是否正确。
5. 对话链接、回答原文、实际展开来源和截图。
