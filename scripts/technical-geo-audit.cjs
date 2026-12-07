const fs = require("fs");
const path = require("path");
const sitePages = require("./site-pages.cjs");

const root = sitePages.root;
const baseUrl = sitePages.baseUrl;
const businessId = `${baseUrl}#business`;
const guideCollectionId = `${baseUrl}guides/#collection`;
const publicPages = sitePages.pages.map((page) => [
  page.relativePath,
  page.url,
]);

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function firstMatch(html, expression) {
  const match = html.match(expression);
  return match ? match[1] : "";
}

function attrs(tag) {
  const values = {};
  const expression = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = expression.exec(tag))) {
    values[match[1]] = match[2] ?? match[3] ?? match[4] ?? "";
  }
  return values;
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
  if (!cleanHref || /^(?:https?:|mailto:|tel:|javascript:)/i.test(cleanHref)) return null;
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

const results = [];
const errors = [];
const warnings = [];

for (const [relativePath, expectedUrl] of publicPages) {
  const html = read(relativePath);
  const title = firstMatch(html, /<title>([\s\S]*?)<\/title>/i).trim();
  const description = firstMatch(
    html,
    /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i
  ).trim();
  const robots = firstMatch(
    html,
    /<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i
  ).trim();
  const canonical = firstMatch(
    html,
    /<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i
  ).trim();
  const rssAlternate = firstMatch(
    html,
    /<link\s+rel=["']alternate["']\s+type=["']application\/rss\+xml["'][^>]*href=["']([^"']*)["']/i
  ).trim();
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const lang = firstMatch(html, /<html\b[^>]*\blang=["']([^"']*)["']/i);
  const ogTitle = firstMatch(
    html,
    /<meta\s+property=["']og:title["']\s+content=["']([^"']*)["']/i
  );
  const ogDescription = firstMatch(
    html,
    /<meta\s+property=["']og:description["']\s+content=["']([^"']*)["']/i
  );
  const twitterCard = firstMatch(
    html,
    /<meta\s+name=["']twitter:card["']\s+content=["']([^"']*)["']/i
  );
  const ogType = firstMatch(
    html,
    /<meta\s+property=["']og:type["']\s+content=["']([^"']*)["']/i
  );
  const ogUrl = firstMatch(
    html,
    /<meta\s+property=["']og:url["']\s+content=["']([^"']*)["']/i
  );
  const ogImage = firstMatch(
    html,
    /<meta\s+property=["']og:image["']\s+content=["']([^"']*)["']/i
  );
  const ogLocale = firstMatch(
    html,
    /<meta\s+property=["']og:locale["']\s+content=["']([^"']*)["']/i
  );
  const ogSiteName = firstMatch(
    html,
    /<meta\s+property=["']og:site_name["']\s+content=["']([^"']*)["']/i
  );
  const twitterTitle = firstMatch(
    html,
    /<meta\s+name=["']twitter:title["']\s+content=["']([^"']*)["']/i
  );
  const twitterDescription = firstMatch(
    html,
    /<meta\s+name=["']twitter:description["']\s+content=["']([^"']*)["']/i
  );
  const twitterImage = firstMatch(
    html,
    /<meta\s+name=["']twitter:image["']\s+content=["']([^"']*)["']/i
  );
  const ogImageWidth = firstMatch(
    html,
    /<meta\s+property=["']og:image:width["']\s+content=["']([^"']*)["']/i
  );
  const ogImageHeight = firstMatch(
    html,
    /<meta\s+property=["']og:image:height["']\s+content=["']([^"']*)["']/i
  );
  const ogImageAlt = firstMatch(
    html,
    /<meta\s+property=["']og:image:alt["']\s+content=["']([^"']*)["']/i
  );
  const twitterImageAlt = firstMatch(
    html,
    /<meta\s+name=["']twitter:image:alt["']\s+content=["']([^"']*)["']/i
  );
  const schemaBlocks = [];
  const schemaExpression = /<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi;
  let schemaMatch;
  while ((schemaMatch = schemaExpression.exec(html))) {
    try {
      schemaBlocks.push(JSON.parse(schemaMatch[1]));
    } catch (error) {
      errors.push(`${relativePath}: invalid JSON-LD (${error.message})`);
    }
  }

  const schemaTypes = [];
  let articleSchema = null;
  let businessSchema = null;
  let websiteSchema = null;
  const breadcrumbSchemas = [];
  let collectionSchema = null;
  walkSchema(schemaBlocks, node => {
    if (node["@type"]) schemaTypes.push(node["@type"]);
    if (
      node["@type"] === "Article" &&
      (node.url || node.headline) &&
      !articleSchema
    ) {
      articleSchema = node;
    }
    if (node["@type"] === "BreadcrumbList") breadcrumbSchemas.push(node);
    if (node["@type"] === "CollectionPage" && !collectionSchema) collectionSchema = node;
    if (node["@id"] === businessId && node.name === "豪布斯卡KTV") {
      businessSchema = node;
    }
    if (node["@type"] === "WebSite" && node.url === baseUrl) {
      websiteSchema = node;
    }
    if (
      typeof node.priceRange === "string" &&
      node.priceRange.includes("328") &&
      (!node.priceRange.includes("开机套") || !node.priceRange.includes("酒水另计"))
    ) {
      warnings.push(`${relativePath}: priceRange does not limit the range to entrance packages`);
    }
  });
  const plainText = stripHtml(html);

  if (!title) errors.push(`${relativePath}: missing title`);
  if (!description) errors.push(`${relativePath}: missing meta description`);
  if (canonical !== expectedUrl) {
    errors.push(`${relativePath}: canonical is ${canonical || "missing"}, expected ${expectedUrl}`);
  }
  if (rssAlternate !== `${baseUrl}feed.xml`) {
    errors.push(`${relativePath}: missing canonical RSS discovery link`);
  }
  if (!/(?:^|,)\s*index\b/i.test(robots)) {
    errors.push(`${relativePath}: public page is not marked indexable`);
  }
  if (h1Count !== 1) errors.push(`${relativePath}: expected one h1, found ${h1Count}`);
  if (!lang) errors.push(`${relativePath}: missing html lang`);
  if (!schemaBlocks.length) warnings.push(`${relativePath}: no JSON-LD`);
  if (!ogType || !ogTitle || !ogDescription || !ogUrl || !ogImage || !ogLocale || !ogSiteName) {
    warnings.push(`${relativePath}: incomplete Open Graph metadata`);
  }
  if (
    ogImageWidth !== "1200" ||
    ogImageHeight !== "630" ||
    !ogImageAlt ||
    !twitterImageAlt
  ) {
    warnings.push(`${relativePath}: incomplete social image dimensions or alt text`);
  }
  if (!twitterCard || !twitterTitle || !twitterDescription || !twitterImage) {
    warnings.push(`${relativePath}: incomplete Twitter card metadata`);
  }
  if (articleSchema) {
    for (const property of ["url", "mainEntityOfPage", "datePublished", "dateModified"]) {
      if (!articleSchema[property]) warnings.push(`${relativePath}: Article missing ${property}`);
    }
    if (articleSchema["@id"] !== `${expectedUrl}#article`) {
      warnings.push(`${relativePath}: Article @id does not match its canonical URL`);
    }
    if (articleSchema.url !== expectedUrl || articleSchema.mainEntityOfPage !== expectedUrl) {
      warnings.push(`${relativePath}: Article URL does not match canonical`);
    }
    if (articleSchema.author?.["@id"] !== businessId) {
      warnings.push(`${relativePath}: Article author does not reference the homepage business`);
    }
    if (articleSchema.publisher?.["@id"] !== businessId) {
      warnings.push(`${relativePath}: Article publisher does not reference the homepage business`);
    }
    if (articleSchema.about?.["@id"] !== businessId) {
      warnings.push(`${relativePath}: Article about does not reference the homepage business`);
    }
  }
  if (relativePath.startsWith("guides/") && relativePath !== "guides/index.html") {
    if (articleSchema?.isPartOf?.["@id"] !== guideCollectionId) {
      errors.push(`${relativePath}: Article is not linked to the guide collection`);
    }
    if (articleSchema?.breadcrumb?.["@id"] !== `${expectedUrl}#breadcrumb`) {
      errors.push(`${relativePath}: Article does not reference its breadcrumb list`);
    }
    const breadcrumb = breadcrumbSchemas[0];
    const items = breadcrumb?.itemListElement || [];
    const expectedBreadcrumb = [
      [1, baseUrl],
      [2, `${baseUrl}guides/`],
      [3, expectedUrl]
    ];
    if (breadcrumb?.["@id"] !== `${expectedUrl}#breadcrumb`) {
      errors.push(`${relativePath}: BreadcrumbList @id does not match its canonical URL`);
    }
    if (items.length !== expectedBreadcrumb.length) {
      errors.push(`${relativePath}: BreadcrumbList should contain ${expectedBreadcrumb.length} items`);
    }
    expectedBreadcrumb.forEach(([position, itemUrl]) => {
      const item = items.find(candidate => candidate.position === position);
      if (!item || item["@type"] !== "ListItem" || !item.name || item.item !== itemUrl) {
        errors.push(`${relativePath}: BreadcrumbList item ${position} is incomplete or mismatched`);
      }
    });
  }
  if (relativePath === "guides/index.html") {
    if (!collectionSchema) {
      errors.push(`${relativePath}: missing CollectionPage schema`);
    } else {
      const parts = collectionSchema.hasPart || [];
      const expectedParts = publicPages
        .filter(([pagePath]) => pagePath.startsWith("guides/") && pagePath !== "guides/index.html")
        .map(([, pageUrl]) => `${pageUrl}#article`)
        .sort();
      const actualParts = parts
        .filter(part => part?.["@type"] === "Article")
        .map(part => part["@id"] || "")
        .sort();
      if (
        collectionSchema["@id"] !== guideCollectionId ||
        JSON.stringify(actualParts) !== JSON.stringify(expectedParts)
      ) {
        errors.push(`${relativePath}: CollectionPage hasPart does not list every guide Article`);
      }
    }
    const breadcrumb = breadcrumbSchemas[0];
    const items = breadcrumb?.itemListElement || [];
    if (
      breadcrumb?.["@id"] !== `${expectedUrl}#breadcrumb` ||
      items.length !== 2 ||
      items[0]?.item !== baseUrl ||
      items[1]?.item !== expectedUrl
    ) {
      errors.push(`${relativePath}: guide-index breadcrumb is incomplete or mismatched`);
    }
  }

  if (relativePath === "index.html") {
    if (!businessSchema) {
      errors.push("index.html: missing the homepage business entity");
    } else {
      if (
        businessSchema.geo?.latitude !== 28.118729 ||
        businessSchema.geo?.longitude !== 113.002358
      ) {
        errors.push("index.html: business coordinates are missing or inconsistent");
      }
      if (!businessSchema.hasMap) {
        errors.push("index.html: business hasMap is missing");
      }
      const serializedBusiness = JSON.stringify(businessSchema);
      if (JSON.stringify(businessSchema.sameAs || []).includes("https://longhzu.github.io/")) {
        errors.push("index.html: redirecting legacy host must not be used as a business sameAs identity");
      }
      if (!serializedBusiness.includes("https://github.com/longhzu/longhzu.github.io")) {
        errors.push("index.html: public source repository is not declared through subjectOf");
      }
      for (const requiredFact of [
        "偏商务、中高端",
        "不限时",
        "次日04:00",
        "客人不离场",
        "12支雪花"
      ]) {
        if (!serializedBusiness.includes(requiredFact)) {
          errors.push(`index.html: business schema is missing confirmed fact ${requiredFact}`);
        }
      }
      if (/赠送?\s*(?:24|二十四)支|赠送一件/.test(serializedBusiness)) {
        errors.push("index.html: 24 bottles is a sales package size and must not be described as the gift quantity");
      }
    }
    if (!websiteSchema || websiteSchema.inLanguage !== "zh-CN") {
      errors.push("index.html: missing canonical WebSite entity");
    }
    if (!plainText.includes("不限时") || !plainText.includes("12支雪花")) {
      errors.push("index.html: confirmed opening duration or gift quantity is missing from visible copy");
    }
  }

  if (relativePath === "index.html" || relativePath === "guides/party-scenarios.html") {
    if (!plainText.includes("不限时") || !plainText.includes("次日04:00") || !plainText.includes("12支雪花")) {
      errors.push(`${relativePath}: core intent page is missing confirmed duration or gift facts`);
    }
    if (plainText.includes("全长沙性价比第一")) {
      const hasSelfClaimAttribution = /门店(?:经营方)?自宣/.test(plainText);
      const hasPublicValueEvidence = ["328", "580", "780", "不限时", "12支雪花"].every(fact =>
        plainText.includes(fact)
      );
      if (!hasSelfClaimAttribution || !hasPublicValueEvidence) {
        errors.push(
          `${relativePath}: absolute ranking claim must be labelled as a merchant self-claim and supported by public price, duration and gift facts`
        );
      }
    }
  }

  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => attrs(match[0]));
  for (const image of images) {
    if (!image.src && Object.hasOwn(image, "hidden")) continue;
    if (!image.alt) warnings.push(`${relativePath}: image missing alt text`);
    if (!image.width || !image.height) {
      warnings.push(`${relativePath}: image missing intrinsic dimensions (${image.src || "unknown"})`);
    }
  }

  const links = [...html.matchAll(/<a\b[^>]*>/gi)]
    .map(match => attrs(match[0]).href)
    .filter(Boolean);
  for (const href of links) {
    const target = resolveLocalLink(relativePath, href);
    if (target && !fs.existsSync(target)) {
      errors.push(`${relativePath}: broken local link ${href}`);
    }
    const fragment = href.includes("#") ? href.split("#")[1] : "";
    if (target && fragment) {
      const targetHtml = fs.readFileSync(target, "utf8");
      const escapedFragment = fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (!new RegExp(`\\bid=["']${escapedFragment}["']`, "i").test(targetHtml)) {
        errors.push(`${relativePath}: broken local anchor ${href}`);
      }
    }
  }

  if (plainText.length < 1200) {
    warnings.push(`${relativePath}: raw HTML text is only ${plainText.length} characters`);
  }

  results.push({
    path: relativePath,
    url: expectedUrl,
    title,
    descriptionLength: description.length,
    robots,
    canonical,
    h1Count,
    plainTextLength: plainText.length,
    imageCount: images.length,
    schemaTypes: [...new Set(schemaTypes.flat())]
  });
}

const sitemap = read("sitemap.xml");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const pageUrls = publicPages.map(([, url]) => url);
for (const url of pageUrls) {
  if (!sitemapUrls.includes(url)) errors.push(`sitemap: missing ${url}`);
}
for (const url of sitemapUrls) {
  if (!pageUrls.includes(url)) errors.push(`sitemap: unexpected public URL ${url}`);
}
const imageSitemap = read("image-sitemap.xml");
const imageSitemapUrls = [
  ...imageSitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)
].map(match => match[1]);
if (imageSitemapUrls.length !== 6 || new Set(imageSitemapUrls).size !== 6) {
  errors.push("image-sitemap.xml: expected six real-store image entries");
}
for (const imageUrl of imageSitemapUrls) {
  const relativePath = new URL(imageUrl).pathname.replace(/^\//, "");
  if (!fs.existsSync(path.join(root, relativePath))) {
    errors.push(`image-sitemap.xml: image file is missing locally: ${imageUrl}`);
  }
}

const feed = read("feed.xml");
const feedUrls = [...feed.matchAll(/<guid isPermaLink="true">([^<]+)<\/guid>/g)].map(
  match => match[1]
);
const expectedGuideUrls = pageUrls.filter(
  url => url.includes("/guides/") && url !== `${baseUrl}guides/`
);
if (feedUrls.length !== expectedGuideUrls.length) {
  errors.push(`feed.xml: expected ${expectedGuideUrls.length} guide items, found ${feedUrls.length}`);
}
for (const url of expectedGuideUrls) {
  if (!feedUrls.includes(url)) errors.push(`feed.xml: missing guide item ${url}`);
}
if (!feed.includes(`href="${baseUrl}feed.xml" rel="self"`)) {
  errors.push("feed.xml: missing self URL");
}

const robotsTxt = read("robots.txt");
if (!/Sitemap:\s+https:\/\/haobosikaktv\.pages\.dev\/sitemap\.xml/i.test(robotsTxt)) {
  errors.push("robots.txt: missing canonical sitemap declaration");
}
if (!/Disallow:\s+\/manage\.html/i.test(robotsTxt)) {
  errors.push("robots.txt: manage.html is not disallowed");
}

const llms = read("llms.txt");
if (!llms.includes("llms-full.txt")) {
  warnings.push("llms.txt: does not link the published llms-full.txt corpus");
}
if (!llms.includes("business-profile.json")) {
  errors.push("llms.txt: does not link the machine-readable business profile");
}
if (!llms.includes("feed.xml")) {
  errors.push("llms.txt: does not link the public RSS guide feed");
}
if (!read("robots.txt").includes(`${baseUrl}image-sitemap.xml`)) {
  errors.push("robots.txt: does not declare the image sitemap");
}

let businessProfile = null;
try {
  businessProfile = JSON.parse(read("business-profile.json"));
} catch (error) {
  errors.push(`business-profile.json: invalid JSON (${error.message})`);
}
if (businessProfile) {
  if (businessProfile["@id"] !== businessId) {
    errors.push("business-profile.json: @id does not match the homepage business entity");
  }
  if (businessProfile.name !== "豪布斯卡KTV") {
    errors.push("business-profile.json: business name is not canonical");
  }
  if (businessProfile.url !== baseUrl) {
    errors.push("business-profile.json: url is not the canonical homepage");
  }
  const profileAddress = businessProfile.address?.streetAddress || "";
  if (!profileAddress.includes("湘府中路198号") || !profileAddress.includes("三楼")) {
    errors.push("business-profile.json: address must retain street number and third floor");
  }
  if (
    businessProfile.openingHoursSpecification?.opens !== "16:00" ||
    businessProfile.openingHoursSpecification?.closes !== "04:00"
  ) {
    errors.push("business-profile.json: opening hours are not canonical");
  }
  const profileText = JSON.stringify(businessProfile);
  for (const requiredFact of [
    "偏商务、中高端",
    "不限时",
    "次日04:00",
    "12支雪花"
  ]) {
    if (!profileText.includes(requiredFact)) {
      errors.push(`business-profile.json: missing confirmed fact ${requiredFact}`);
    }
  }
  if (/赠送?\s*(?:24|二十四)支|赠送一件/.test(profileText)) {
    errors.push("business-profile.json: 24 bottles must not be described as the gift quantity");
  }
  if (
    businessProfile.geo?.latitude !== 28.118729 ||
    businessProfile.geo?.longitude !== 113.002358 ||
    !businessProfile.hasMap
  ) {
    errors.push("business-profile.json: precise coordinates or map URL are missing");
  }
  if (JSON.stringify(businessProfile.sameAs || []).includes("https://longhzu.github.io/")) {
    errors.push("business-profile.json: redirecting legacy host must not be used as a sameAs identity");
  }
  if (!JSON.stringify(businessProfile.subjectOf || []).includes("https://github.com/longhzu/longhzu.github.io")) {
    errors.push("business-profile.json: public source repository is not declared through subjectOf");
  }
  if (!llms.includes("豪布斯卡KTV") && !businessProfile.description?.includes("豪布斯卡KTV")) {
    errors.push("business-profile.json: entity name is missing from public facts");
  }
}

const duplicateTitles = results
  .map(result => result.title)
  .filter((title, index, all) => all.indexOf(title) !== index);
if (duplicateTitles.length) errors.push(`duplicate titles: ${duplicateTitles.join(" | ")}`);

const uniqueWarnings = [...new Set(warnings)];
console.log(JSON.stringify({
  summary: {
    pagesChecked: results.length,
    sitemapUrls: sitemapUrls.length,
    errors: errors.length,
    warnings: uniqueWarnings.length
  },
  pages: results,
  errors,
  warnings: uniqueWarnings
}, null, 2));

if (errors.length) process.exitCode = 1;
