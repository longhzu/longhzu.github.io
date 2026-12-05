# 豪布斯卡KTV GEO 首轮 AI 可见性测试

测试时间：2026-12-05 20:40–20:48（Asia/Shanghai）

正式站点：<https://longhzu.github.io/>

> 这是首轮历史记录，保留当时证据不改写。新版照片、人数、赠酒和引用资料的后续回测，以 `AI_SECOND_ROUND_RESULTS.md` 为准。

## 结论

网站已经公开上线，搜索引擎与 AI 爬虫可以从公网抓取，IndexNow 已接受 10 个页面的提交。豆包能够直接读取并正确总结官网，但截至首轮测试，豆包的自然搜索索引还没有同步到该站点：

- 直接提供官网 URL 时，豆包成功读取页面。
- 只问“豪布斯卡KTV官网网址”时，豆包暂时没有检索到 `longhzu.github.io`。
- 只问“德思勤商圈适合朋友聚会、喝酒玩游戏的KTV”时，豆包返回了其他门店，暂未发现豪布斯卡KTV。
- DeepSeek 网页版进入登录页，当前未登录，因此无法完成该平台的首轮对话测试。

因此当前可以确认“公开可访问、已开放抓取、已提交索引、豆包可直接读取”，还不能确认“豆包和 DeepSeek 的自然搜索已完成收录”。

## 公网检查

以下地址均返回 HTTP 200：

| 地址 | 结果 |
| --- | --- |
| <https://longhzu.github.io/> | 200 |
| <https://longhzu.github.io/guides/> | 200 |
| <https://longhzu.github.io/guides/route-and-arrival.html> | 200 |
| <https://longhzu.github.io/robots.txt> | 200 |
| <https://longhzu.github.io/sitemap.xml> | 200 |
| <https://longhzu.github.io/llms.txt> | 200 |
| <https://longhzu.github.io/llms-full.txt> | 200 |
| <https://longhzu.github.io/4f954d6777eb40fca38760556db9a5af.txt> | 200 |

IndexNow 提交结果：HTTP 202，提交 10 个公开 URL。

GitHub Pages 最近一次部署：Run 4，成功。

## 豆包结果

### 1. 门店地址题

问题：`豪布斯卡KTV在哪里？`

观察：

- 豆包进行了联网搜索，并给出长沙湘府中路198号豪布斯卡酒店。
- 没有引用 `longhzu.github.io`。
- 回答中还出现了“4层/5楼”和“电话确认”等官网没有确认的信息，属于需要核实的推测。

### 2. 官网检索题

问题：`豪布斯卡KTV官网网址是什么？请优先找 longhzu.github.io 并给出链接。`

观察：

- 豆包搜索了 5 个关键词、参考 23 篇资料。
- 明确回答“检索不到该域名下与豪布斯卡KTV相关内容”。
- 说明 AI 搜索引擎索引尚未在发布后立刻更新。

### 3. 直接读取官网

问题：`打开并总结 https://longhzu.github.io/ ，列出豪布斯卡KTV的地址、营业时间、开机套价格和预约微信，并引用网页。`

观察：

- 豆包成功打开并引用了 `https://longhzu.github.io/`。
- 地址、营业时间、三档开机套价格和微信号 `ak788399` 均与官网一致。
- 回答明确保留了“套餐内容、时长、酒水赠送和额外收费需确认”的边界，没有补造。

截图：`ui-previews/doubao-direct-url-success.png`

### 4. 非品牌发现题

问题：`长沙德思勤商圈有哪些适合朋友聚会、喝酒玩游戏的KTV？请联网搜索并给出依据。`

观察：

- 豆包搜索了 10 个关键词、参考 43 篇资料。
- 回答列出了其他 KTV，但未提及豪布斯卡KTV。
- 这说明“站点可访问”还没有转化为“自然搜索能发现并推荐”。

截图：`ui-previews/doubao-discovery-not-yet.png`

## DeepSeek 结果

访问 `https://chat.deepseek.com/` 后跳转到登录页，只提供手机号、验证码、密码、Apple 或微信扫码登录。当前浏览器没有已登录会话，因此未进行提问，也没有把普通搜索结果当作 DeepSeek 回答。

截图：`ui-previews/deepseek-login-required.png`

## 当前判断

| 状态 | 是否完成 |
| --- | --- |
| 网页可从公网 HTTPS 打开 | 是 |
| 首页和指南页允许抓取 | 是 |
| robots、sitemap、llms 文件公开可读 | 是 |
| 已向 IndexNow 提交 URL | 是 |
| GitHub 外部公开页链接到官网 | 是 |
| 豆包可直接读取官网 URL | 是 |
| 豆包自然搜索已发现官网 | 否，等待索引同步 |
| DeepSeek 实测 | 未完成，登录状态阻断 |

索引同步通常不是即时完成。后续应在 24 至 72 小时后用相同问题复测；若自然搜索仍未发现，再补充可从公网访问的真实门头、包厢、游戏场景图片，以及地图和其他真实商户资料，建立更多一致的外部佐证。
