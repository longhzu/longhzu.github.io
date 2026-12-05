#!/usr/bin/env node

const baseUrl = "https://haobosikaktv.pages.dev";
const timeoutMs = 30_000;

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

async function main() {
  const errors = [];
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
    if (body.includes("longhzu.github.io")) {
      addError(errors, pageUrl, "Contains old competing domain");
    }

    pages.push({
      url: pageUrl,
      status: response.status,
      canonical,
      robots,
      h1Count,
      guideBreadcrumb: isGuide
        ? body.includes('"@type": "BreadcrumbList"')
        : null,
    });
  }

  const resources = {};
  for (const resource of [
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/business-profile.json",
    "/4f954d6777eb40fca38760556db9a5af.txt",
  ]) {
    const { response, body } = await get(resource);
    resources[resource] = {
      status: response.status,
      bytes: Buffer.byteLength(body),
      oldDomainReferences: countMatches(body, /longhzu\.github\.io/g),
    };
    if (response.status !== 200) {
      addError(errors, resource, `Expected 200, received ${response.status}`);
    }
    if (resources[resource].oldDomainReferences !== 0) {
      addError(errors, resource, "Contains old competing domain");
    }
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
    errors,
    pages,
    resources,
  };
  console.log(JSON.stringify(result, null, 2));
  if (errors.length) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
