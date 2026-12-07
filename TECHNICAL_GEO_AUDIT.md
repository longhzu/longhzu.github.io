# 豪布斯卡KTV 技术 GEO 审计

审计时间：2026-12-08（Asia/Shanghai）

审计对象：<https://haobosikaktv.pages.dev/> 及当前工作区中的 11 个公开页面。

## 结论

公开站点的基础抓取条件已经合格：11 个页面都返回 HTTP 200，使用 HTTPS，声明可索引和 canonical，站点地图与 sitemap 一致，核心门店事实直接存在于 HTML，不依赖 JavaScript 才能被读取。`robots.txt`、`sitemap.xml`、`llms.txt` 和 `llms-full.txt` 均公开可访问；完整 Markdown 语料也已从 `llms.txt` 建立入口。

当前没有发现会阻止搜索引擎或 AI 系统抓取页面的硬错误。静态审计覆盖 11 个公开页面，结果为 0 个错误、0 个警告。指南 Article 实体、Open Graph、Twitter 卡片、商家实体引用、图片固有尺寸与价格口径均已完成补齐。9 篇指南还通过可见面包屑、`BreadcrumbList` 与指南 `CollectionPage` 建立了对应关系。

本次还发现并修复了首页桌面端的水平溢出。hero 图片同时受 `min-height:480px`、`16/11` 比例和 `<figure>` 默认外边距影响，在 1440 px 视口中向右多出 52 px。修复位于 `styles.css`，随后 11 个页面在 1920、1440、1024、768、375、320 px 六档宽度下共 66 次渲染检查全部通过。

## 已验证通过

| 检查项 | 结果 |
| --- | --- |
| 公网可用性 | 11 个 sitemap URL 全部返回 HTTP 200 |
| 抓取文件 | `robots.txt`、`sitemap.xml`、`llms.txt`、`llms-full.txt` 返回 HTTP 200 |
| 页面索引 | 11 个公开页面均为 `index,follow`；`manage.html` 与 404 页不参与索引 |
| Canonical | 11 个页面均指向各自的 HTTPS 正式 URL |
| 标题与描述 | 11 个页面标题唯一，均有 meta description |
| 标题结构 | 每个公开页面恰好一个 H1 |
| 静态事实 | 地址、三楼、营业时间、价格、人数与预约方式存在于原始 HTML |
| 内部链接 | 本地页面、资源与页内锚点未发现断链 |
| 结构化数据 | 当前 JSON-LD 均可被 JSON 解析 |
| 图片替代文本 | 公开图片均有 alt；首页首图使用高优先级，其余实拍使用懒加载 |
| 照片体积 | 六张门店照片约 114–196 KB，体积已适合公开页面 |
| 移动端与桌面端 | 66 次源文件渲染检查无水平溢出、控制台错误或资源加载失败 |
| 关键交互 | 房型切换会更新预约话术；微信与预约内容复制入口可用 |
| 内容配置 | 234 个引用、257 个配置字段，缺失 0 |
| 文章结构化数据 | 9 个 Article 均有正式 URL、页面主体、发布时间、更新时间、作者与发布者引用 |
| 指南层级关系 | 9 篇指南的可见面包屑均对应 `BreadcrumbList`；Article 通过 `isPartOf` 归入指南 CollectionPage，CollectionPage 通过 `hasPart` 列出全部 9 篇 |
| 分享元数据 | 11 个公开页面均有完整的 Open Graph 与 Twitter 卡片字段 |
| 实体一致性 | 指南页的商家 `about`、Article 作者与发布者均引用首页 `#business` 实体 |
| 图片布局稳定性 | 路线页与实拍页的 8 张指南图片均声明实际 `width`、`height` |
| 语料发现 | `llms.txt` 已链接 `llms-full.txt` |

## 部署包与发布状态

### 1. 部署包已重新生成

`.github/workflows/pages.yml` 已加入内容键、SEO、技术 GEO 和生成文件幂等检查，并继续负责旧 GitHub 域名迁移页。它不会持有 Cloudflare 凭据，也不会自动上传 Cloudflare Pages；正式站由本地重新构建 `site.zip` 后通过 Cloudflare Pages 管理界面上传。

本次审计中：

- 已从最终源码重新生成 `site.zip` 和 `site.bundle.b64`。
- GitHub Actions 会在后续提交时校验源码、生成文件和 SEO/GEO 审计结果。
- 最终版已经通过 Cloudflare Pages 正式发布。公网复核脚本检查 11/11 页面和 9/9 发现文件，均与源码一致，元数据差异与错误均为 0。

如果之后继续修改内容并通过本地文件上传、离线压缩包或其他方式发布，发布前可重新运行：

```text
python scripts/build_site_bundle.py
```

## 已补齐的质量事项

### 2. 指南页 Article 实体完整

9 个指南文章页现在都为 Article 提供稳定的 `@id`、正式 `url`、`mainEntityOfPage`、`datePublished`、`dateModified`、`author` 与 `publisher`。本轮 `dateModified` 统一为 `2026-12-08`，`datePublished` 保持 `2026-12-05`。

### 3. 商家实体已统一

首页已为 `EntertainmentBusiness` 设置稳定 `@id`：`https://haobosikaktv.pages.dev/#business`。原先多数指南会在 `about` 中重复内嵌商家对象，容易让同一门店表现为多个独立实体。

现在所有指南页的 `about`、Article 作者和发布者都复用首页实体，避免同一门店在结构化数据中表现为多个不相关实体。指南目录的 CollectionPage 也使用同一引用。

### 4. 分享元数据完整

本次已为全部公开页面补齐 Open Graph 的 type、locale、site name、title、description、URL 与 image。所有页面同时提供 `summary_large_image` Twitter 卡片以及 title、description 与 image。实拍页使用对应的包厢大图，其余页面使用统一社交预览图。

### 5. 全文语料可被发现

`llms-full.txt` 已公开返回 HTTP 200，`llms.txt` 现在提供其正式入口，AI 抓取器不必只依赖 sitemap 猜测全文语料位置。

### 6. 价格口径已限定

首页的 `priceRange` 已从可能被理解为整体消费上限的 `¥328-¥780` 改为“开机套 ¥328–¥780；酒水另计”。酒水继续通过独立 `Menu` 节点表达，超大包厢价格仍注明微信咨询。

### 7. 指南图片已保留布局空间

路线页的 2 张图片和实拍页的 6 张图片现已写入源文件实际宽高，浏览器可以在图片加载前预留正确比例，降低布局位移风险。

### 8. 指南导航已形成机器可读层级

9 篇指南的可见面包屑现在都增加“到店指南”入口，并为相同层级发布 `BreadcrumbList`。每篇 Article 通过 `isPartOf` 指向指南 CollectionPage，CollectionPage 则通过 `hasPart` 列出全部 9 篇 Article，帮助搜索与 AI 系统理解首页、指南目录和单篇指南之间的关系。

## 品牌与来源建议

正式 URL 现在统一为 `https://haobosikaktv.pages.dev/`。旧 `longhzu.github.io` 已改为跳转正式官网，GitHub 仓库继续作为公开源码来源。独立地图商户页和可核验的门店资料仍是下一步提高实体一致性的重点。

canonical、Open Graph URL、sitemap、robots、JSON-LD、`llms.txt` 与 `llms-full.txt` 已统一使用正式域名。GitHub Pages 的静态托管只能提供前端跳转和 canonical，不能生成真正的 HTTP 301；因此不要再把旧地址作为正式官网使用。

## 内容边界

网站对已确认事实与待确认事实的区分是清晰的：公开写明16:00至次日04:00营业、开机套不限时、预订赠12支雪花啤酒、偏商务中高端定位、互动游戏和酒水促销介绍；营业时段内客人不离场时门店持续提供服务。雪花款式、固定包含项目、其他额外收费和停车方式仍要求预约确认，没有把24支/件的销售规格写成赠酒数量。“全长沙性价比第一”只以“门店自宣”出现，不伪装第三方排名。

仍未确认的固定包含项目、具体收费与停车规则会限制 AI 回答完整度。取得门店确认后，应同步更新正文、FAQ、JSON-LD 和 `FACTS.md`，避免不同页面口径不一致。

## 复现命令

```text
node scripts/technical-geo-audit.cjs
node scripts/verify-live-geo.cjs
node scripts/technical-geo-render-audit.cjs
node scripts/check-content-keys.cjs
node scripts/validate-geo-pages.cjs
```

`technical-geo-render-audit.cjs` 会自行启动隔离的本地静态服务器，不依赖已经运行在 4173 端口的旧预览进程。

