const fs = require("fs");
const path = require("path");
const sitePages = require("./site-pages.cjs");

const root = path.resolve(__dirname, "..");
const baseUrl = sitePages.baseUrl;
const publicPages = sitePages.pages.map((page) => page.relativePath);

const robots = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function write(relativePath, html) {
  fs.writeFileSync(path.join(root, relativePath), html, "utf8");
}

function firstMatch(html, expression) {
  const match = html.match(expression);
  return match ? match[1].trim() : "";
}

function escapeAttribute(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function ensureBeforeHeadClose(html, tag) {
  if (html.includes(tag)) return html;
  return html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function replaceMeta(html, attributeName, attributeValue, replacement) {
  const escapedValue = attributeValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const expression = new RegExp(
    `<meta\\b[^>]*\\s${attributeName}=(["'])${escapedValue}\\1[^>]*>`,
    "i"
  );
  return html.replace(expression, replacement);
}

function normalizePublicLinks(html, relativePath) {
  for (const fileName of sitePages.guideFiles) {
    if (fileName.toLowerCase() === "index.html") continue;
    const stem = fileName.slice(0, -".html".length);
    html = html.replaceAll(
      `${baseUrl}guides/${fileName}`,
      `${baseUrl}guides/${stem}`,
    );
    html = html.replaceAll(
      `href="guides/${fileName}"`,
      `href="guides/${stem}"`,
    );
    html = html.replaceAll(
      `href="${fileName}"`,
      `href="${stem}"`,
    );
  }
  html = html.replaceAll(
    `${baseUrl}index.html`,
    baseUrl,
  );
  html = html.replaceAll(
    `${baseUrl}guides/index.html`,
    `${baseUrl}guides/`,
  );
  html = html.replace(
    /href="\.\.\/index\.html(#[^"]*)?"/g,
    'href="../$1"',
  );
  html = html.replace('href="manage.html"', 'href="manage"');
  if (relativePath.startsWith("guides/")) {
    html = html.replace(
      /href="index\.html(#[^"]*)?"/g,
      'href="./$1"',
    );
  }
  return html;
}

function parseArticleDates(html) {
  const published = firstMatch(html, /"datePublished"\s*:\s*"([^"]+)"/i);
  const modified = firstMatch(html, /"dateModified"\s*:\s*"([^"]+)"/i);
  return {
    published: published || "2026-12-05",
    modified: modified || published || "2026-12-05"
  };
}

for (const relativePath of publicPages) {
  let html = read(relativePath);
  html = normalizePublicLinks(html, relativePath);
  html = html.replace(
    /^[ \t]*<meta\b[^>]*\bname=["']keywords["'][^>]*>\s*$/gim,
    ""
  );
  html = html.replace(
    /<meta\s+name=["']robots["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(/type=(["'])application\/atom\+xml\1/gi, 'type="application/rss+xml"');

  const canonical = firstMatch(
    html,
    /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i
  );
  let ogImage = firstMatch(
    html,
    /<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i
  );
  const ogTitle = firstMatch(
    html,
    /<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i
  );
  const dates = parseArticleDates(html);
  const isGuideArticle =
    relativePath.startsWith("guides/") && relativePath !== "guides/index.html";
  if (relativePath === "guides/photos-and-capacity.html") {
    ogImage = `${baseUrl}assets/social-preview.png`;
    html = replaceMeta(
      html,
      "property",
      "og:image",
      `<meta property="og:image" content="${ogImage}" />`
    );
    html = replaceMeta(
      html,
      "name",
      "twitter:image",
      `<meta name="twitter:image" content="${ogImage}" />`
    );
  }
  const imageDimensions = [1200, 630];

  const requiredTags = [
    `<meta name="author" content="豪布斯卡KTV" />`,
    `<meta name="geo.region" content="CN-HN" />`,
    `<meta name="geo.placename" content="长沙德思勤商圈" />`,
    `<meta name="geo.position" content="28.118729;113.002358" />`,
    `<meta name="ICBM" content="28.118729, 113.002358" />`,
    `<meta name="format-detection" content="telephone=no" />`,
    `<meta name="application-name" content="豪布斯卡KTV" />`,
    `<meta name="mobile-web-app-capable" content="yes" />`,
    `<meta name="apple-mobile-web-app-title" content="豪布斯卡KTV" />`,
    `<link rel="author" href="${baseUrl}" />`,
    `<link rel="me" href="https://github.com/longhzu/longhzu.github.io" />`,
    `<link rel="sitemap" type="application/xml" href="${baseUrl}sitemap.xml" />`,
    `<link rel="alternate" type="application/rss+xml" href="${baseUrl}feed.xml" title="豪布斯卡KTV到店指南" />`,
    `<link rel="alternate" type="text/markdown" href="${baseUrl}llms.txt" title="豪布斯卡KTV公开门店资料" />`,
    `<link rel="alternate" type="text/markdown" href="${baseUrl}llms-full.txt" title="豪布斯卡KTV公开资料全文" />`,
    `<link rel="alternate" type="application/ld+json" href="${baseUrl}business-profile.json" title="豪布斯卡KTV结构化门店资料" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    `<link rel="alternate" hreflang="zh-CN" href="${canonical}" />`,
    `<link rel="alternate" hreflang="x-default" href="${canonical}" />`,
    `<meta property="og:image:width" content="${imageDimensions[0]}" />`,
    `<meta property="og:image:height" content="${imageDimensions[1]}" />`,
    `<meta property="og:image:alt" content="${escapeAttribute(ogTitle)}" />`,
    `<meta property="og:image:secure_url" content="${ogImage}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttribute(ogTitle)}" />`
  ];

  if (isGuideArticle) {
    requiredTags.push(
      `<meta property="article:published_time" content="${dates.published}" />`,
      `<meta property="article:modified_time" content="${dates.modified}" />`,
      `<meta property="article:section" content="长沙KTV与德思勤娱乐指南" />`,
      `<meta property="article:tag" content="长沙KTV" />`,
      `<meta property="article:tag" content="德思勤娱乐" />`,
      `<meta property="article:tag" content="朋友聚会" />`
    );
  }

  html = replaceMeta(
    html,
    "property",
    "og:image:width",
    `<meta property="og:image:width" content="${imageDimensions[0]}" />`
  );
  html = replaceMeta(
    html,
    "property",
    "og:image:height",
    `<meta property="og:image:height" content="${imageDimensions[1]}" />`
  );
  html = replaceMeta(
    html,
    "property",
    "og:image:alt",
    `<meta property="og:image:alt" content="${escapeAttribute(ogTitle)}" />`
  );
  html = replaceMeta(
    html,
    "property",
    "og:image:secure_url",
    `<meta property="og:image:secure_url" content="${ogImage}" />`
  );
  html = replaceMeta(
    html,
    "name",
    "twitter:image:alt",
    `<meta name="twitter:image:alt" content="${escapeAttribute(ogTitle)}" />`
  );

  for (const tag of requiredTags) {
    html = ensureBeforeHeadClose(html, tag);
  }

  const tagKeys = new Set();
  html = html.replace(/<(meta|link)\b[^>]*>/gi, tag => {
    const type = tag.match(/^<(meta|link)/i)[1].toLowerCase();
    const attributes = {};
    for (const match of tag.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g)) {
      attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? "";
    }
    const key =
      type === "meta"
        ? [
            attributes.name || "",
            attributes.property || "",
            attributes["http-equiv"] || "",
            attributes.content || ""
          ].join("|")
        : [
            attributes.rel || "",
            attributes.href || "",
            attributes.type || "",
            attributes.hreflang || ""
          ].join("|");
    if (tagKeys.has(key)) return "";
    tagKeys.add(key);
    return tag;
  });

  html = html
    .replace(/^[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n");
  write(relativePath, html);
}

console.log(`SEO metadata updated for ${publicPages.length} public pages.`);
