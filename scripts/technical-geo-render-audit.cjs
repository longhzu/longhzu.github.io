const fs = require("fs");
const http = require("http");
const path = require("path");
const sitePages = require("./site-pages.cjs");
const { chromium } = require("C:/Users/Administrator/node_modules/playwright");

const root = sitePages.root;
const pages = sitePages.pages.map((page) => new URL(page.url).pathname);
const viewports = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 1000 },
  { width: 1024, height: 900 },
  { width: 768, height: 900 },
  { width: 375, height: 812 },
  { width: 320, height: 700 }
];
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml"
};
let activeBrowser = null;
let activeServer = null;

async function cleanup() {
  if (activeBrowser) {
    try {
      await activeBrowser.close();
    } catch {}
    activeBrowser = null;
  }
  if (activeServer?.listening) {
    await new Promise((resolve) => activeServer.close(resolve));
  }
  activeServer = null;
}

function createServer() {
  return http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let relativePath = pathname.replace(/^\/+/, "");
    if (!relativePath || pathname.endsWith("/")) relativePath = path.join(relativePath, "index.html");
    let target = path.resolve(root, relativePath);
    if (!path.extname(target) && !fs.existsSync(target) && fs.existsSync(`${target}.html`)) {
      target = `${target}.html`;
    }
    if (!target.startsWith(`${root}${path.sep}`) && target !== root) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }
    fs.readFile(target, (error, content) => {
      if (error) {
        response.writeHead(404);
        response.end("Not found");
        return;
      }
      response.writeHead(200, {
        "Cache-Control": "no-store",
        "Content-Type": mimeTypes[path.extname(target).toLowerCase()] || "application/octet-stream"
      });
      response.end(content);
    });
  });
}

async function main() {
  const widthArgument = process.argv.find(argument => argument.startsWith("--width="));
  const requestedWidth = widthArgument ? Number(widthArgument.split("=")[1]) : 0;
  const activeViewports = requestedWidth
    ? viewports.filter(viewport => viewport.width === requestedWidth)
    : viewports;
  const server = createServer();
  activeServer = server;
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ headless: true });
  activeBrowser = browser;
  const failures = [];
  const results = [];

  for (const viewport of activeViewports) {
    const context = await browser.newContext({ viewport });
    for (const pagePath of pages) {
      const page = await context.newPage();
      const consoleErrors = [];
      const requestFailures = [];
      page.on("console", message => {
        if (message.type() === "error") consoleErrors.push(message.text());
      });
      page.on("pageerror", error => consoleErrors.push(error.message));
      page.on("requestfailed", request => requestFailures.push(request.url()));

      const response = await page.goto(`${origin}${pagePath}`, { waitUntil: "networkidle" });
      const facts = await page.evaluate(() => {
        const schemaBlocks = [...document.querySelectorAll('script[type="application/ld+json"]')];
        const schemaErrors = [];
        for (const block of schemaBlocks) {
          try {
            JSON.parse(block.textContent);
          } catch (error) {
            schemaErrors.push(error.message);
          }
        }
        return {
          title: document.title,
          canonical: document.querySelector('link[rel="canonical"]')?.href || "",
          robots: document.querySelector('meta[name="robots"]')?.content || "",
          h1Count: document.querySelectorAll("h1").length,
          textLength: document.body.innerText.trim().length,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          imageCount: document.images.length,
          imagesWithoutAlt: [...document.images].filter(image => !image.alt).length,
          schemaBlocks: schemaBlocks.length,
          schemaErrors,
          heroLayout: (() => {
            const hero = document.querySelector(".hero");
            const figure = document.querySelector(".hero-art.hero-photo-frame");
            if (!hero || !figure) return null;
            const heroStyle = getComputedStyle(hero);
            const figureStyle = getComputedStyle(figure);
            const heroRect = hero.getBoundingClientRect();
            const figureRect = figure.getBoundingClientRect();
            return {
              heroLeft: Math.round(heroRect.left),
              heroWidth: Math.round(heroRect.width),
              gridTemplateColumns: heroStyle.gridTemplateColumns,
              gridGap: heroStyle.gap,
              figureLeft: Math.round(figureRect.left),
              figureWidth: figureStyle.width,
              figureMinWidth: figureStyle.minWidth,
              figureHeight: figureStyle.height,
              figureMinHeight: figureStyle.minHeight,
              figureAspectRatio: figureStyle.aspectRatio,
              figureMarginLeft: figureStyle.marginLeft,
              figureTransform: figureStyle.transform,
              figureJustifySelf: figureStyle.justifySelf,
              figureGridColumnStart: figureStyle.gridColumnStart
            };
          })(),
          overflowingElements: [...document.querySelectorAll("body *")]
            .map(element => ({ element, rect: element.getBoundingClientRect() }))
            .filter(({ rect }) => rect.right > window.innerWidth + 1 || rect.left < -1)
            .slice(0, 8)
            .map(({ element, rect }) => ({
              tag: element.tagName.toLowerCase(),
              id: element.id || "",
              className: typeof element.className === "string" ? element.className : "",
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              width: Math.round(rect.width)
            }))
        };
      });

      if (!response || !response.ok()) failures.push(`${pagePath} @ ${viewport.width}: HTTP ${response?.status() || "none"}`);
      if (!facts.title) failures.push(`${pagePath} @ ${viewport.width}: missing title`);
      if (!facts.canonical.startsWith("https://haobosikaktv.pages.dev/")) {
        failures.push(`${pagePath} @ ${viewport.width}: invalid canonical`);
      }
      if (!facts.robots.includes("index")) failures.push(`${pagePath} @ ${viewport.width}: not indexable`);
      if (facts.h1Count !== 1) failures.push(`${pagePath} @ ${viewport.width}: ${facts.h1Count} h1 elements`);
      if (facts.overflow > 1) {
        failures.push(
          `${pagePath} @ ${viewport.width}: overflow ${facts.overflow}px; layout ${JSON.stringify(facts.heroLayout)}; ${JSON.stringify(facts.overflowingElements)}`
        );
      }
      if (facts.imagesWithoutAlt) failures.push(`${pagePath} @ ${viewport.width}: ${facts.imagesWithoutAlt} images without alt`);
      if (!facts.schemaBlocks) failures.push(`${pagePath} @ ${viewport.width}: no JSON-LD`);
      if (facts.schemaErrors.length) failures.push(`${pagePath} @ ${viewport.width}: invalid JSON-LD`);
      if (consoleErrors.length) failures.push(`${pagePath} @ ${viewport.width}: console errors: ${consoleErrors.join(" | ")}`);
      if (requestFailures.length) failures.push(`${pagePath} @ ${viewport.width}: failed requests: ${requestFailures.join(" | ")}`);

      results.push({ pagePath, viewport, facts });
      await page.close();
    }
    await context.close();
  }

  const interactionContext = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  await interactionContext.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
  const interactionPage = await interactionContext.newPage();
  await interactionPage.goto(`${origin}/`, { waitUntil: "networkidle" });
  await interactionPage.locator('[data-room="medium"]').click();
  if ((await interactionPage.locator("#room-name").innerText()) !== "中包开机套") {
    failures.push("interactions: medium room selection did not update");
  }
  if (!(await interactionPage.locator("#booking-message").innerText()).includes("580元")) {
    failures.push("interactions: booking message did not use the selected medium-room price");
  }
  await interactionPage.goto(`${origin}/guides/booking-checklist`, { waitUntil: "networkidle" });
  await interactionPage.locator("[data-guide-copy-wechat]").click();
  await interactionPage.waitForFunction(
    () => document.querySelector(".guide-copy-status")?.textContent.includes("已复制")
  );
  await interactionContext.close();

  await browser.close();
  activeBrowser = null;
  await new Promise(resolve => server.close(resolve));
  activeServer = null;

  const smallestText = Math.min(...results.map(result => result.facts.textLength));
  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
    return;
  }
  console.log(`PASS ${results.length} source-render checks across 11 pages; smallest body text ${smallestText} characters.`);
}

main().catch(error => {
  return cleanup().then(() => {
    console.error(error);
    process.exitCode = 1;
  });
});
