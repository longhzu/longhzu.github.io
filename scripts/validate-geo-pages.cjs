const { chromium } = require("C:/Users/Administrator/node_modules/playwright");

const origin = "http://127.0.0.1:4173";
const guidePaths = [
  "/guides/",
  "/guides/route-and-arrival.html",
  "/guides/package-selection.html",
  "/guides/price-and-fees.html",
  "/guides/desiqin-ktv-game-room.html",
  "/guides/drink-gift-rules.html",
  "/guides/first-visit.html",
  "/guides/party-scenarios.html",
  "/guides/booking-checklist.html",
  "/guides/photos-and-capacity.html"
];

async function inspectPage(browser, viewport, path) {
  const context = await browser.newContext({ viewport });
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
  const page = await context.newPage();
  const failures = [];
  const consoleErrors = [];

  page.on("console", message => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", error => consoleErrors.push(error.message));

  const response = await page.goto(`${origin}${path}`, { waitUntil: "networkidle" });
  if (!response || !response.ok()) failures.push(`HTTP ${response?.status() ?? "no response"}`);

  const facts = await page.evaluate(() => ({
    title: document.title,
    h1Count: document.querySelectorAll("h1").length,
    textLength: document.body.innerText.trim().length,
    robots: document.querySelector('meta[name="robots"]')?.content || "",
    canonical: document.querySelector('link[rel="canonical"]')?.href || "",
    overflow: document.documentElement.scrollWidth - window.innerWidth
  }));

  if (!facts.title) failures.push("missing title");
  if (facts.h1Count !== 1) failures.push(`expected one h1, found ${facts.h1Count}`);
  if (facts.textLength < 900) failures.push(`body text too short: ${facts.textLength}`);
  if (!facts.robots.includes("index")) failures.push("guide is not indexable");
  if (!facts.canonical.startsWith("https://haobosikaktv.pages.dev/")) {
    failures.push("missing or invalid canonical URL");
  }
  if (facts.overflow > 1) failures.push(`horizontal overflow: ${facts.overflow}px`);
  if (consoleErrors.length) failures.push(`console errors: ${consoleErrors.join(" | ")}`);

  await context.close();
  return { path, viewport: `${viewport.width}x${viewport.height}`, failures, facts };
}

async function verifyInteractions(browser) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
  const page = await context.newPage();
  const failures = [];

  await page.goto(`${origin}/index.html`, { waitUntil: "networkidle" });
  await page.locator('[data-room="medium"]').click();
  if ((await page.locator("#room-name").innerText()) !== "中包开机套") {
    failures.push("homepage room selection did not update");
  }
  if (!(await page.locator("#booking-message").innerText()).includes("580元")) {
    failures.push("homepage booking message did not track medium-room price");
  }

  await page.goto(`${origin}/guides/booking-checklist.html`, { waitUntil: "networkidle" });
  await page.locator("[data-guide-copy-wechat]").click();
  await page.waitForFunction(() => document.querySelector(".guide-copy-status")?.textContent.includes("已复制"));
  if ((await page.locator(".guide-copy-status").innerText()) !== "微信号已复制。") {
    failures.push("guide WeChat copy feedback is incorrect");
  }

  await context.close();
  return failures;
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const results = [];

  for (const viewport of [{ width: 1440, height: 1000 }, { width: 375, height: 812 }]) {
    for (const path of guidePaths) {
      results.push(await inspectPage(browser, viewport, path));
    }
  }

  const interactionFailures = await verifyInteractions(browser);
  await browser.close();

  const failures = results.flatMap(result => result.failures.map(message => `${result.path} @ ${result.viewport}: ${message}`));
  failures.push(...interactionFailures.map(message => `interactions: ${message}`));

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
    return;
  }

  const pagesChecked = results.length;
  const smallestText = Math.min(...results.map(result => result.facts.textLength));
  console.log(`PASS ${pagesChecked} responsive page checks; smallest body text ${smallestText} characters; interactions verified.`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
