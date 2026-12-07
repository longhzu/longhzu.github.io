# 豪布斯卡KTV 技术 SEO 与 GEO 审计

审计时间：2026-12-08（Asia/Shanghai）

正式站点：<https://haobosikaktv.pages.dev/>

## 最终结果

| 检查层 | 结果 |
| --- | --- |
| 内容字段 | 234 个页面引用、257 个配置字段，缺失 0 |
| SEO 静态审计 | 11 个公开页面，0 错误，0 警告 |
| 技术 GEO 静态审计 | 11 个页面、11 个 sitemap URL，0 错误，0 警告 |
| 渲染审计 | 11 个页面 × 6 个视口 = 66/66 通过 |
| 生成器幂等性 | 15 个页面与发现文件重复生成后 15/15 哈希不变 |
| 公网源码一致性 | 11/11 页面匹配 |
| 发现文件 | 9/9 与源码一致 |
| 公网错误 | 0 |
| 元数据差异 | 0 |

渲染审计检查了 1920、1440、1024、768、375、320 像素宽度，没有水平溢出、控制台错误、资源加载失败、缺图替代文本或 JSON-LD 解析错误。最小正文页面为 1509 个字符。

## 搜索基础设施

| 文件/资源 | 线上状态 |
| --- | --- |
| `robots.txt` | 200，允许主要搜索引擎、Bytespider、DeepSeekBot，并列出两个 sitemap |
| `sitemap.xml` | 200，11 个 canonical URL |
| `image-sitemap.xml` | 200，6 张公开门店图片 |
| `feed.xml` | 200，9 篇指南 |
| `llms.txt` | 200，提供实体事实、直接答案、页面目录与引用规则 |
| `llms-full.txt` | 200，完整公开页面语料 |
| `business-profile.json` | 200，统一名称、地址、坐标、营业时间、价格与微信 |
| `site.webmanifest` | 200 |
| IndexNow 密钥文件 | 200 |

## 抓取与重定向

- 公开页使用 HTTPS、自 canonical 和干净 URL。
- `/guides/party-scenarios.html` 类旧地址单次 HTTP 308 跳转到 `/guides/party-scenarios`。
- `/manage.html` 308 到 `/manage`，最终响应带 `X-Robots-Tag: noindex, nofollow`。
- 未知地址返回 HTTP 404，并带 `noindex,nofollow`。
- 网站 HTML 中的门店事实不依赖客户端 JavaScript，搜索与 AI 抓取器可以直接读取。

## IndexNow

2026-12-08 00:12 前后对包含最新门店事实的生产版重新提交 11 个 canonical URL。`api.indexnow.org` 返回 HTTP 200，原始结果在：

`C:/Users/Administrator/Documents/ChatGPT/geo/.ego/business-facts-20261208/result-indexnow.json`

IndexNow HTTP 200 只表示通知被接口接收，不等于搜索引擎已经抓取、收录或排名。

## 复现命令

```powershell
node scripts/check-content-keys.cjs
node scripts/seo-audit.cjs
node scripts/technical-geo-audit.cjs
node scripts/technical-geo-render-audit.cjs
node scripts/verify-live-geo.cjs
```
