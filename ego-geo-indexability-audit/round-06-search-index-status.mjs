const fs = await import("node:fs/promises");
const task = await taskSpace(4);
const page = task.page("p7");

const searches = [
  {
    id: "google",
    url: "https://www.google.com/search?q=site%3Alonghzu.github.io&hl=zh-CN",
  },
  {
    id: "bing-rss",
    url: "https://www.bing.com/search?q=site%3Alonghzu.github.io&format=rss&setlang=zh-Hans",
  },
  {
    id: "sogou",
    url: "https://www.sogou.com/web?query=site%3Alonghzu.github.io",
  },
  {
    id: "so360",
    url: "https://www.so.com/s?q=site%3Alonghzu.github.io",
  },
];

const results = {};

for (const search of searches) {
  try {
    await page.goto(search.url, { timeout: 60_000 });
    await page.waitForLoadState("domcontentloaded", { timeout: 30_000 }).catch(() => {});
    results[search.id] = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      text: (document.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 10_000),
      links: [...document.querySelectorAll("a[href]")]
        .map((anchor) => ({
          text: (anchor.innerText || anchor.textContent || "").replace(/\s+/g, " ").trim().slice(0, 240),
          href: anchor.href,
        }))
        .filter((item) => /longhzu|github\.io|豪布斯卡/i.test(`${item.text} ${item.href}`))
        .slice(0, 100),
    }));
  } catch (error) {
    results[search.id] = {
      error: String(error),
      url: await page.url().catch(() => null),
    };
  }
}

await fs.writeFile(
  "C:/Users/Administrator/Documents/ChatGPT/geo/ego-geo-indexability-audit/search-index-status.json",
  JSON.stringify(results, null, 2),
  "utf8",
);

console.log(JSON.stringify(results, null, 2));
