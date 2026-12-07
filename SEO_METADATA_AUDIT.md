# 豪布斯卡KTV SEO 元数据审计

审计时间：2026-12-08（Asia/Shanghai）

正式站点：<https://haobosikaktv.pages.dev/>

## 结论

最终源码与正式生产站已经一致。11 个公开页面全部通过标题、描述、canonical、robots、Open Graph、Twitter Card、Hreflang、JSON-LD、内部链接与唯一 H1 检查；9 个发现文件与源码逐字节一致。线上复核结果为 11/11 页面匹配、9/9 资源匹配、0 个元数据差异、0 个错误。

| 检查项 | 最终结果 |
| --- | --- |
| 公开页面 | 11 个，均可索引 |
| 页面标题 | 11/11 唯一 |
| Meta Description | 11/11 唯一 |
| Canonical | 11/11 为各自 HTTPS 正式 URL |
| Robots | 11/11 含 `index,follow` 和预览扩展指令 |
| H1 | 每页恰好 1 个 |
| Open Graph / Twitter | 11/11 完整 |
| JSON-LD | 11/11 有效 |
| 重复敏感标签 | canonical、description、og:image 均无重复 |
| 本地锚点 | 未发现坏锚点 |
| 旧域名 | 正式公开内容引用 0 |
| 内容设置页 | HTML 与响应头均为 `noindex,nofollow` |
| 404 | 未知地址返回 HTTP 404，并带 `noindex,nofollow` |
| 旧 HTML 地址 | 单次 HTTP 308 跳转到干净 URL |
| Sitemap | 11 个干净 canonical URL |
| RSS / 图片 sitemap | 均返回 HTTP 200 |

## 结构化数据

- 首页发布 `EntertainmentBusiness`、`NightClub`、地址、坐标、营业时间、菜单、开机套价格、网站、页面、面包屑、FAQ 和门店图片实体。
- 9 篇指南发布 `Article`、`FAQPage`、`BreadcrumbList`，并通过 `isPartOf`、`hasPart` 和统一商家 `@id` 建立实体关系。
- 结构化数据已写入明确确认的偏商务中高端定位、营业至次日04:00、开机套不限时、预订赠12支雪花、互动游戏和酒水促销介绍。
- 未虚构评分、评论、第三方排名、固定包含项目、额外收费或停车规则；“全长沙性价比第一”只作为门店自宣出现。

## 线上复核

`node scripts/verify-live-geo.cjs` 最终输出：

```text
pagesMatched: 11
resourceFilesMatched: 9
errors: 0
metadataMismatches: 0
```

## 复现命令

```powershell
node scripts/check-content-keys.cjs
node scripts/seo-audit.cjs
node scripts/technical-geo-audit.cjs
node scripts/technical-geo-render-audit.cjs
node scripts/verify-live-geo.cjs
```

搜索元数据和技术 SEO 通过，只证明页面适合抓取和收录；不证明 Google、Bing、百度或豆包、DeepSeek 已完成收录或自然推荐。
