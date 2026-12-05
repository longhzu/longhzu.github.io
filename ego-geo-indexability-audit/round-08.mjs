const task = await taskSpace(4);
const page = task.page("p7");
const url = "https://www.bing.com/search?q=site%3Alonghzu.github.io&setlang=zh-hans&cc=cn";

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30_000 });
await page.waitForTimeout(1500);

console.log({
  requestedUrl: url,
  finalUrl: await page.url(),
  title: await page.title(),
  snapshot: await page.snapshot({ scope: "full_page" }),
});
