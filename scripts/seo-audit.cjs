const fs = require("fs");
const path = require("path");
const sitePages = require("./site-pages.cjs");

const root = sitePages.root;
const baseUrl = sitePages.baseUrl;
const publicPages = sitePages.pages.map((page) => [
  page.relativePath,
  page.url,
]);
const intentChecks = {
  "index.html": [
    "长沙德思勤",
    "KTV 游戏场",
    "朋友聚会",
    "唱歌",
    "喝酒",
    "互动游戏",
    "湘府中路198号",
    "三楼",
    "ak788399"
  ],
  "guides/index.html": [
    "长沙附近朋友聚会",
    "KTV",
    "娱乐",
    "晚上去哪玩",
    "德思勤",
    "微信"
  ],
  "guides/party-scenarios.html": [
    "长沙附近朋友聚会",
    "KTV、娱乐、晚上去哪玩",
    "唱歌喝酒玩游戏",
    "德思勤商圈",
    "豪布斯卡KTV"
  ],
  "guides/desiqin-ktv-game-room.html": [
    "KTV游戏场",
    "长沙德思勤",
    "唱歌",
    "喝酒",
    "互动游戏",
    "朋友聚会"
  ],
  "guides/route-and-arrival.html": [
    "湘府中路198号",
    "长沙豪布斯卡酒店三楼",
    "德思勤商圈",
    "高德地图",
    "百度地图"
  ],
  "guides/package-selection.html": [
    "小包",
    "中包",
    "大包",
    "建议人数",
    "328",
    "580",
    "780"
  ],
  "guides/price-and-fees.html": [
    "开机套",
    "价格",
    "328",
    "580",
    "780",
    "酒水",
    "时长"
  ],
  "guides/drink-gift-rules.html": [
    "雪花清爽",
    "雪花冰八",
    "赠送",
    "600元",
    "24支"
  ],
  "guides/first-visit.html": [
    "第一次",
    "游戏场",
    "预约",
    "到店",
    "酒店三楼"
  ],
  "guides/booking-checklist.html": [
    "微信",
    "日期",
    "人数",
    "房型",
    "空房",
    "费用"
  ],
  "guides/photos-and-capacity.html": [
    "真实照片",
    "酒店三楼",
    "4–6人",
    "8–12人",
    "12–16人",
    "18–22人"
  ]
};

const errors = [];
const warnings = [];

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function firstMatch(html, expression) {
  const match = html.match(expression);
  return match ? match[1].trim() : "";
}

function allMatches(html, expression) {
  return [...html.matchAll(expression)].map(match => match[1]);
}

function stripHtml(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function walkSchema(value, callback) {
  if (Array.isArray(value)) {
    value.forEach(item => walkSchema(item, callback));
    return;
  }
  if (!value || typeof value !== "object") return;
  callback(value);
  Object.values(value).forEach(item => walkSchema(item, callback));
}

function resolveLocalLink(sourcePath, href) {
  const cleanHref = href.split("#")[0].split("?")[0];
  if (!cleanHref || /^(?:https?:|mailto:|tel:|javascript:)/i.test(cleanHref)) {
    return null;
  }
  const sourceDirectory = path.dirname(path.join(root, sourcePath));
  let target = cleanHref.startsWith("/")
    ? path.join(root, cleanHref.slice(1))
    : path.resolve(sourceDirectory, cleanHref);
  if (cleanHref.endsWith("/")) target = path.join(target, "index.html");
  else if (!path.extname(target) && fs.existsSync(`${target}.html`)) {
    target = `${target}.html`;
  }
  return target;
}

function localFragmentExists(sourcePath, href) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return true;
  const fragment = decodeURIComponent(href.slice(hashIndex + 1));
  if (!fragment) return true;
  const pathPart = href.slice(0, hashIndex);
  const target = pathPart
    ? resolveLocalLink(sourcePath, href)
    : path.join(root, sourcePath);
  if (!target || !fs.existsSync(target)) return true;
  const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const targetHtml = fs.readFileSync(target, "utf8");
  return new RegExp(`(?:\\bid|\\bname)=["']${escaped}["']`, "i").test(targetHtml);
}

const titles = [];
const pageData = [];

for (const [relativePath, expectedUrl] of publicPages) {
  const html = read(relativePath);
  const title = firstMatch(html, /<title>([\s\S]*?)<\/title>/i);
  const description = firstMatch(
    html,
    /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i
  );
  const canonical = firstMatch(
    html,
    /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i
  );
  const robots = firstMatch(
    html,
    /<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i
  );
  const lang = firstMatch(html, /<html\b[^>]*\blang=["']([^"']+)["']/i);
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const duplicateSensitiveTags = [
    [
      "description",
      [...html.matchAll(/<meta\b[^>]*\bname=["']description["'][^>]*>/gi)].length,
    ],
    [
      "robots",
      [...html.matchAll(/<meta\b[^>]*\bname=["']robots["'][^>]*>/gi)].length,
    ],
    [
      "canonical",
      [...html.matchAll(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi)].length,
    ],
    [
      "og:image",
      [...html.matchAll(/<meta\b[^>]*\bproperty=["']og:image["'][^>]*>/gi)].length,
    ],
  ];
  const ogImage = firstMatch(
    html,
    /<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i
  );
  const schemaBlocks = allMatches(
    html,
    /<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi
  );
  const schema = [];
  const schemaTypes = [];
  const visibleText = stripHtml(html);

  for (const block of schemaBlocks) {
    try {
      const parsed = JSON.parse(block);
      schema.push(parsed);
      walkSchema(parsed, node => {
        if (node["@type"]) schemaTypes.push(...[node["@type"]].flat());
      });
    } catch (error) {
      errors.push(`${relativePath}: invalid JSON-LD: ${error.message}`);
    }
  }

  titles.push(title);
  if (!title || title.length < 8 || title.length > 70) {
    errors.push(`${relativePath}: title length is outside 8-70 characters`);
  }
  if (!description || description.length < 45 || description.length > 180) {
    errors.push(`${relativePath}: description length is outside 45-180 characters`);
  }
  if (canonical !== expectedUrl) {
    errors.push(`${relativePath}: canonical mismatch`);
  }
  if (!/max-image-preview:large/i.test(robots) || !/max-snippet:-1/i.test(robots)) {
    errors.push(`${relativePath}: robots preview directives are incomplete`);
  }
  if (lang !== "zh-CN") errors.push(`${relativePath}: html lang must be zh-CN`);
  if (h1Count !== 1) errors.push(`${relativePath}: expected one h1, found ${h1Count}`);
  for (const [name, count] of duplicateSensitiveTags) {
    if (count !== 1) {
      errors.push(`${relativePath}: expected one ${name} tag, found ${count}`);
    }
  }
  for (const phrase of intentChecks[relativePath] || []) {
    if (!visibleText.includes(phrase)) {
      errors.push(`${relativePath}: missing page-intent phrase "${phrase}" in visible text`);
    }
  }
  if (!schemaTypes.includes("Article") && relativePath !== "index.html" && relativePath !== "guides/index.html") {
    errors.push(`${relativePath}: Article schema is missing`);
  }

  const requiredFragments = [
    'name="author"',
    'name="geo.position"',
    'rel="author"',
    'rel="me"',
    'rel="sitemap"',
    'type="application/rss+xml"',
    'type="text/markdown"',
    'type="application/ld+json"',
    'rel="manifest"',
    'property="og:image"',
    'hreflang="zh-CN"',
    'hreflang="x-default"',
    'property="og:image:width"',
    'property="og:image:height"',
    'property="og:image:alt"',
    'property="og:image:secure_url"',
    'name="twitter:image:alt"'
  ];
  for (const fragment of requiredFragments) {
    if (!html.includes(fragment)) {
      errors.push(`${relativePath}: missing ${fragment}`);
    }
  }
  if (/<meta\b[^>]*\bname=["']keywords["']/i.test(html)) {
    errors.push(`${relativePath}: obsolete meta keywords tag should not be used`);
  }

  if (relativePath.startsWith("guides/") && relativePath !== "guides/index.html") {
    for (const property of [
      "article:published_time",
      "article:modified_time",
      "article:section",
      "article:tag"
    ]) {
      if (!html.includes(`property="${property}"`)) {
        errors.push(`${relativePath}: missing ${property}`);
      }
    }
  }

  if (ogImage) {
    const fileName = ogImage.replace(baseUrl, "");
    if (!fs.existsSync(path.join(root, fileName))) {
      errors.push(`${relativePath}: social image does not exist: ${fileName}`);
    }
  }

  const hrefs = allMatches(html, /<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi);
  for (const href of hrefs) {
    const target = resolveLocalLink(relativePath, href);
    if (target && !fs.existsSync(target)) {
      errors.push(`${relativePath}: broken local link ${href}`);
    }
    if (!localFragmentExists(relativePath, href)) {
      errors.push(`${relativePath}: missing fragment target ${href}`);
    }
  }

  pageData.push({ relativePath, expectedUrl, html, schema, schemaTypes });
}

if (new Set(titles).size !== titles.length) {
  errors.push("Public page titles are not unique.");
}

const home = pageData.find(page => page.relativePath === "index.html");
for (const requiredType of ["EntertainmentBusiness", "WebSite", "WebPage", "FAQPage", "BreadcrumbList"]) {
  if (!home.schemaTypes.includes(requiredType)) {
    errors.push(`index.html: ${requiredType} schema is missing`);
  }
}
if (home.schemaTypes.includes("AggregateRating") || home.schemaTypes.includes("Review")) {
  errors.push("index.html: contains rating or review schema without verified public rating data");
}

const guidePaths = publicPages
  .filter(([relativePath]) => relativePath.startsWith("guides/") && relativePath !== "guides/index.html")
  .map(([, expectedUrl]) => expectedUrl);
for (const guideUrl of guidePaths) {
  const relativeGuidePath = guideUrl.replace(baseUrl, "");
  if (!home.html.includes(relativeGuidePath)) {
    errors.push(`index.html: does not link guide ${relativeGuidePath}`);
  }
  const guideIndex = pageData.find(page => page.relativePath === "guides/index.html");
  const indexRelative = relativeGuidePath.replace("guides/", "");
  if (!guideIndex.html.includes(indexRelative)) {
    errors.push(`guides/index.html: does not link guide ${indexRelative}`);
  }
}

for (const publicPage of publicPages.map(([relativePath]) => relativePath)) {
  const html = read(publicPage);
  const canonical = firstMatch(
    html,
    /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i
  );
  const ogUrl = firstMatch(
    html,
    /<meta\s+property=["']og:url["']\s+content=["']([^"']+)["']/i
  );
  if (canonical.includes("longhzu.github.io") || ogUrl.includes("longhzu.github.io")) {
    errors.push(`${publicPage}: public canonical content still references the legacy domain`);
  }
}

const robotsTxt = read("robots.txt");
for (const requiredUrl of ["sitemap.xml", "image-sitemap.xml"]) {
  if (!robotsTxt.includes(`${baseUrl}${requiredUrl}`)) {
    errors.push(`robots.txt: missing ${requiredUrl}`);
  }
}

const feed = read("feed.xml");
for (const [, guideUrl] of publicPages.filter(
  ([relativePath]) => relativePath.startsWith("guides/") && relativePath !== "guides/index.html"
)) {
  if (!feed.includes(guideUrl)) errors.push(`feed.xml: missing ${guideUrl}`);
}

const imageSitemap = read("image-sitemap.xml");
const imageUrls = allMatches(imageSitemap, /<image:loc>([^<]+)<\/image:loc>/g);
if (imageUrls.length < 6) errors.push("image-sitemap.xml: fewer than six images");
for (const imageUrl of new Set(imageUrls)) {
  const relativeImage = imageUrl.replace(baseUrl, "");
  if (!fs.existsSync(path.join(root, relativeImage))) {
    errors.push(`image-sitemap.xml: missing image file ${relativeImage}`);
  }
}

const manifest = JSON.parse(read("site.webmanifest"));
if (manifest.name !== "豪布斯卡KTV" || manifest.lang !== "zh-CN") {
  errors.push("site.webmanifest: business identity or language mismatch");
}

for (const requiredFile of ["_headers", "_redirects", "llms.txt", "llms-full.txt", "business-profile.json"]) {
  if (!fs.existsSync(path.join(root, requiredFile))) {
    errors.push(`Missing required discovery/configuration file: ${requiredFile}`);
  }
}

for (const nonIndexablePage of ["manage.html", "404.html"]) {
  const html = read(nonIndexablePage);
  if (!/<meta\b[^>]*\bname=["']robots["'][^>]*\bcontent=["'][^"']*noindex/i.test(html)) {
    errors.push(`${nonIndexablePage}: missing meta robots noindex`);
  }
}

const headersConfig = read("_headers");
for (const requiredHeader of [
  "X-Content-Type-Options: nosniff",
  "X-Frame-Options: SAMEORIGIN",
  "X-Permitted-Cross-Domain-Policies: none",
  "Referrer-Policy: strict-origin-when-cross-origin",
  "X-Robots-Tag: noindex, nofollow",
  "Content-Type: application/rss+xml; charset=utf-8"
]) {
  if (!headersConfig.includes(requiredHeader)) {
    errors.push(`_headers: missing ${requiredHeader}`);
  }
}

const redirects = read("_redirects");
for (const requiredRedirect of ["/index.html / 301", "/guides/index.html /guides/ 301"]) {
  if (!redirects.includes(requiredRedirect)) {
    errors.push(`_redirects: missing ${requiredRedirect}`);
  }
}

const businessProfile = JSON.parse(read("business-profile.json"));
if (businessProfile.geo?.latitude !== 28.118729 || businessProfile.geo?.longitude !== 113.002358) {
  errors.push("business-profile.json: verified coordinates are missing");
}
if (JSON.stringify(businessProfile.sameAs || []).includes("https://longhzu.github.io/")) {
  errors.push("business-profile.json: redirecting legacy host is used as a sameAs identity");
}
if (!JSON.stringify(businessProfile.subjectOf || []).includes("https://github.com/longhzu/longhzu.github.io")) {
  errors.push("business-profile.json: public GitHub source is not declared through subjectOf");
}

console.log(
  JSON.stringify(
    {
      summary: {
        publicPages: publicPages.length,
        feedEntries: (feed.match(/<item>/g) || []).length,
        imageSitemapEntries: new Set(imageUrls).size,
        errors: errors.length,
        warnings: warnings.length
      },
      pages: pageData.map(page => ({
        path: page.relativePath,
        schemaTypes: [...new Set(page.schemaTypes)]
      })),
      errors,
      warnings
    },
    null,
    2
  )
);

if (errors.length) process.exitCode = 1;
