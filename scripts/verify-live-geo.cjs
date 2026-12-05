#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const baseUrl = "https://haobosikaktv.pages.dev";
const timeoutMs = 30_000;
const root = path.resolve(__dirname, "..");

async function get(pathname) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const url = new URL(pathname, baseUrl).href;
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "cache-control": "no-cache",
        "user-agent": "Haobosikaktv-Geo-Verifier/1.0",
      },
    });
    const body = await response.text();
    return { url, response, body };
  } finally {
    clearTimeout(timer);
  }
}

function countMatches(value, pattern) {
  return [...value.matchAll(pattern)].length;
}

function addError(errors, url, message) {
  errors.push({ url, message });
}

function parseAttributes(tag) {
  const attributes = {};
  for (const match of tag.matchAll(
    /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g,
  )) {
    attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? "";
  }
  return attributes;
}

function metaContent(html, attribute, value) {
  const expected = value.toLowerCase();
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const attributes = parseAttributes(tag);
    if ((attributes[attribute] || "").toLowerCase() === expected) {
      return attributes.content || "";
    }
  }
  return "";
}

function linkHref(html, rel) {
  const expected = rel.toLowerCase();
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const attributes = parseAttributes(tag);
    if ((attributes.rel || "").toLowerCase() === expected) {
      return attributes.href || "";
    }
  }
  return "";
}

function alternateHref(html, hreflang) {
  const expected = hreflang.toLowerCase();
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const attributes = parseAttributes(tag);
    if (
      (attributes.rel || "").toLowerCase() === "alternate" &&
      (attributes.hreflang || "").toLowerCase() === expected
    ) {
      return attributes.href || "";
    }
  }
  return "";
}

function robotsKey(value) {
  return value
    .split(",")
    .map(item => item.trim().toLowerCase())
    .filter(Boolean)
    .sort()
    .join(",");
}

function schemaTypes(html) {
  const errors = [];
  const types = [];
  const blocks = html.match(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  ) || [];
  const walk = value => {
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    if (!value || typeof value !== "object") return;
    if (value["@type"]) types.push(...[value["@type"]].flat());
    Object.values(value).forEach(walk);
  };

  for (const block of blocks) {
    const content = block.replace(/^<script\b[^>]*>/i, "").replace(/<\/script>$/i, "");
    try {
      walk(JSON.parse(content));
    } catch (error) {
      errors.push(error.message);
    }
  }
  return { blocks: blocks.length, errors, types: [...new Set(types)].sort() };
}

function metadataSnapshot(html) {
  const schema = schemaTypes(html);
  return {
    lang: html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i)?.[1] || "",
    title: html.match(/<title>([\s\S]*?)<\/title>/i)?.[1].trim() || "",
    description: metaContent(html, "name", "description"),
    canonical: linkHref(html, "canonical"),
    robots: robotsKey(metaContent(html, "name", "robots")),
    ogType: metaContent(html, "property", "og:type"),
    ogTitle: metaContent(html, "property", "og:title"),
    ogDescription: metaContent(html, "property", "og:description"),
    ogUrl: metaContent(html, "property", "og:url"),
    ogImage: metaContent(html, "property", "og:image"),
    ogImageSecureUrl: metaContent(html, "property", "og:image:secure_url"),
    ogImageWidth: metaContent(html, "property", "og:image:width"),
    ogImageHeight: metaContent(html, "property", "og:image:height"),
    ogImageAlt: metaContent(html, "property", "og:image:alt"),
    twitterCard: metaContent(html, "name", "twitter:card"),
    twitterTitle: metaContent(html, "name", "twitter:title"),
    twitterDescription: metaContent(html, "name", "twitter:description"),
    twitterImage: metaContent(html, "name", "twitter:image"),
    twitterImageAlt: metaContent(html, "name", "twitter:image:alt"),
    hreflangZh: alternateHref(html, "zh-CN"),
    hreflangDefault: alternateHref(html, "x-default"),
    articlePublished: metaContent(html, "property", "article:published_time"),
    articleModified: metaContent(html, "property", "article:modified_time"),
    schemaTypes: schema.types,
    schemaBlocks: schema.blocks,
    schemaErrors: schema.errors,
  };
}

function compareMetadata(expected, actual) {
  return Object.keys(expected)
    .filter(key => JSON.stringify(expected[key]) !== JSON.stringify(actual[key]))
    .map(key => ({
      field: key,
      expected: expected[key],
      actual: actual[key],
    }));
}

function localPathForPage(pageUrl) {
  let pathname = decodeURIComponent(new URL(pageUrl).pathname);
  if (pathname === "/") return "index.html";
  if (pathname.endsWith("/")) pathname += "index.html";
  const relativePath = pathname.replace(/^\/+/, "");
  if (!path.extname(relativePath) && fs.existsSync(path.join(root, `${relativePath}.html`))) {
    return `${relativePath}.html`;
  }
  return relativePath;
}

async function main() {
  const errors = [];
  const metadataMismatches = [];
  const sitemap = await get("/sitemap.xml");
  if (sitemap.response.status !== 200) {
    addError(errors, sitemap.url, `Expected 200, received ${sitemap.response.status}`);
  }

  const pageUrls = [...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  if (pageUrls.length !== 11) {
    addError(errors, sitemap.url, `Expected 11 sitemap URLs, received ${pageUrls.length}`);
  }

  const pages = [];
  for (const pageUrl of pageUrls) {
    const { response, body } = await get(pageUrl);
    const localPath = localPathForPage(pageUrl);
    let metadataDifferences = [];
    try {
      const localHtml = fs.readFileSync(path.join(root, localPath), "utf8");
      metadataDifferences = compareMetadata(
        metadataSnapshot(localHtml),
        metadataSnapshot(body),
      );
    } catch (error) {
      addError(errors, pageUrl, `Cannot compare local metadata: ${error.message}`);
    }
    const canonical = body.match(
      /<link\s+rel="canonical"\s+href="([^"]+)"/i,
    )?.[1];
    const robots = body.match(
      /<meta\s+name="robots"\s+content="([^"]+)"/i,
    )?.[1];
    const h1Count = countMatches(body, /<h1\b/gi);
    const isGuide = new URL(pageUrl).pathname.startsWith("/guides/") &&
      !new URL(pageUrl).pathname.endsWith("/guides/");

    if (response.status !== 200) {
      addError(errors, pageUrl, `Expected 200, received ${response.status}`);
    }
    if (canonical !== pageUrl) {
      addError(errors, pageUrl, `Canonical mismatch: ${canonical || "missing"}`);
    }
    if (!robots?.startsWith("index")) {
      addError(errors, pageUrl, `Robots does not allow indexing: ${robots || "missing"}`);
    }
    if (h1Count !== 1) {
      addError(errors, pageUrl, `Expected one H1, received ${h1Count}`);
    }
    if (isGuide && !body.includes('"@type": "BreadcrumbList"')) {
      addError(errors, pageUrl, "Missing BreadcrumbList structured data");
    }
    if (isGuide && !body.includes('"isPartOf"')) {
      addError(errors, pageUrl, "Article is missing isPartOf collection membership");
    }
    if (/https?:\/\/longhzu\.github\.io(?:\/|\b)/i.test(body)) {
      addError(errors, pageUrl, "Contains old competing domain");
    }
    if (metadataDifferences.length) {
      addError(
        errors,
        pageUrl,
        `Deployed metadata differs from local source: ${metadataDifferences
          .map(item => item.field)
          .join(", ")}`,
      );
    }

    pages.push({
      url: pageUrl,
      localPath,
      status: response.status,
      canonical,
      robots,
      h1Count,
      guideBreadcrumb: isGuide
        ? body.includes('"@type": "BreadcrumbList"')
        : null,
      metadataMatchesSource: metadataDifferences.length === 0,
    });
    for (const difference of metadataDifferences) {
      metadataMismatches.push({
        url: pageUrl,
        ...difference,
      });
    }
  }

  const resources = {};
  const localResourcePaths = {
    "/robots.txt": "robots.txt",
    "/sitemap.xml": "sitemap.xml",
    "/image-sitemap.xml": "image-sitemap.xml",
    "/feed.xml": "feed.xml",
    "/llms.txt": "llms.txt",
    "/llms-full.txt": "llms-full.txt",
    "/business-profile.json": "business-profile.json",
    "/site.webmanifest": "site.webmanifest",
    "/4f954d6777eb40fca38760556db9a5af.txt":
      "4f954d6777eb40fca38760556db9a5af.txt",
  };
  for (const resource of [
    "/robots.txt",
    "/sitemap.xml",
    "/image-sitemap.xml",
    "/feed.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/business-profile.json",
    "/site.webmanifest",
    "/4f954d6777eb40fca38760556db9a5af.txt",
  ]) {
    const { response, body } = await get(resource);
    const localPath = localResourcePaths[resource];
    const localBody = fs.readFileSync(path.join(root, localPath), "utf8");
    resources[resource] = {
      status: response.status,
      contentType: response.headers.get("content-type"),
      bytes: Buffer.byteLength(body),
      localBytes: Buffer.byteLength(localBody),
      matchesSource: body === localBody,
      oldDomainReferences: countMatches(body, /https?:\/\/longhzu\.github\.io(?:\/|\b)/gi),
    };
    if (response.status !== 200) {
      addError(errors, resource, `Expected 200, received ${response.status}`);
    } else if (!resources[resource].matchesSource) {
      addError(errors, resource, "Published resource differs from local source");
    }
    if (resources[resource].oldDomainReferences !== 0) {
      addError(errors, resource, "Contains old competing domain");
    }
  }

  if (!/application\/rss\+xml/i.test(resources["/feed.xml"].contentType || "")) {
    addError(errors, "/feed.xml", "Expected RSS content type");
  }
  if (!/text\/plain/i.test(resources["/llms.txt"].contentType || "")) {
    addError(errors, "/llms.txt", "Expected plain-text content type");
  }

  const manage = await get("/manage");
  const manageRobots = manage.response.headers.get("x-robots-tag") || "";
  if (manage.response.status !== 200 || !/noindex/i.test(manageRobots)) {
    addError(errors, "/manage", "Settings page must return 200 with X-Robots-Tag noindex");
  }

  const missing = await get("/this-page-should-not-exist");
  if (missing.response.status !== 404) {
    addError(errors, "/this-page-should-not-exist", `Expected 404, received ${missing.response.status}`);
  }

  try {
    const profile = JSON.parse((await get("/business-profile.json")).body);
    if (profile.url !== `${baseUrl}/`) {
      addError(
        errors,
        "/business-profile.json",
        `Business profile URL mismatch: ${profile.url}`,
      );
    }
  } catch (error) {
    addError(errors, "/business-profile.json", `Invalid JSON: ${error.message}`);
  }

  const result = {
    checkedAt: new Date().toISOString(),
    baseUrl,
    pagesChecked: pages.length,
    resourcesChecked: Object.keys(resources).length,
    nonIndexableChecks: {
      manageStatus: manage.response.status,
      manageRobots,
      missingStatus: missing.response.status,
    },
    errors,
    pages,
    metadataMismatches,
    resources,
    summary: {
      pagesMatched: pages.filter(page => page.metadataMatchesSource).length,
      resourceFilesMatched: Object.values(resources).filter(
        resource => resource.matchesSource && resource.status === 200,
      ).length,
      errors: errors.length,
      metadataMismatches: metadataMismatches.length,
    },
  };
  const output = process.argv.includes("--summary-only")
    ? {
        checkedAt: result.checkedAt,
        baseUrl: result.baseUrl,
        summary: result.summary,
        errors: result.errors,
      }
    : result;
  console.log(JSON.stringify(output, null, 2));
  if (errors.length) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
