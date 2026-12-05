const fs = require("fs");
const path = require("path");
const sitePages = require("./site-pages.cjs");

const root = sitePages.root;
const baseUrl = sitePages.baseUrl;

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function xmlEscape(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function firstMatch(html, expression) {
  return html.match(expression)?.[1]?.trim() || "";
}

function reviewedDate(relativePath) {
  const html = read(relativePath);
  return (
    firstMatch(html, /"dateModified"\s*:\s*"([^"]+)"/i) ||
    firstMatch(html, /"datePublished"\s*:\s*"([^"]+)"/i) ||
    sitePages.lastReviewed
  );
}

const guides = sitePages.guidePages.map(({ relativePath, url }) => {
  const html = read(relativePath);
  return {
    relativePath,
    url,
    title:
      firstMatch(html, /<title>([\s\S]*?)<\/title>/i) ||
      path.basename(relativePath, ".html"),
    summary: firstMatch(
      html,
      /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i,
    ),
    modified: reviewedDate(relativePath),
  };
});

const rssItems = guides
  .sort((left, right) => right.modified.localeCompare(left.modified))
  .map(
    (guide) => `    <item>
      <title>${xmlEscape(guide.title)}</title>
      <link>${xmlEscape(guide.url)}</link>
      <guid isPermaLink="true">${xmlEscape(guide.url)}</guid>
      <description>${xmlEscape(guide.summary)}</description>
      <pubDate>${new Date(`${guide.modified}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`,
  )
  .join("\n");

const feedTimestamp = new Date(
  `${sitePages.lastReviewed}T00:00:00Z`,
).toUTCString();

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>豪布斯卡KTV官方到店指南</title>
    <link>${baseUrl}guides/</link>
    <description>长沙德思勤商圈豪布斯卡KTV的地址、价格、房型、游戏场、实拍与预约公开资料。</description>
    <language>zh-CN</language>
    <lastBuildDate>${feedTimestamp}</lastBuildDate>
    <atom:link href="${baseUrl}feed.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(root, "feed.xml"), feed, "utf8");

const images = [
  ["store-front.jpg", "长沙豪布斯卡酒店门头", "豪布斯卡KTV所在酒店与门头实拍"],
  ["entrance.jpg", "酒店三楼KTV接待入口", "长沙豪布斯卡酒店三楼KTV接待入口"],
  ["room-blue-main.jpg", "蓝色灯光KTV包厢", "豪布斯卡KTV蓝色灯光包厢实拍"],
  ["room-blue-grand.jpg", "蓝色大包厢", "豪布斯卡KTV大包厢实拍"],
  ["room-gold-a.jpg", "金色灯光KTV包厢", "豪布斯卡KTV金色灯光包厢实拍"],
  ["room-gold-b.jpg", "金色灯光大包厢", "豪布斯卡KTV大包厢实拍"],
];

const imageEntries = images
  .map(
    ([file, title, caption]) => `      <image:image>
        <image:loc>${baseUrl}assets/${file}</image:loc>
        <image:title>${xmlEscape(title)}</image:title>
        <image:caption>${xmlEscape(caption)}</image:caption>
      </image:image>`,
  )
  .join("\n");

const imageSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${sitePages.lastReviewed}</lastmod>
${imageEntries}
  </url>
</urlset>
`;

fs.writeFileSync(path.join(root, "image-sitemap.xml"), imageSitemap, "utf8");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitePages.pages
  .map(
    (page) => `  <url>
    <loc>${xmlEscape(page.url)}</loc>
    <lastmod>${reviewedDate(page.relativePath)}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap, "utf8");
console.log(
  `Generated feed.xml, image-sitemap.xml and sitemap.xml for ${sitePages.pages.length} public pages.`,
);
