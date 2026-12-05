const task = await taskSpace(4);
const page = task.page("p1");
const url = "https://cn.bing.com/search?q=site%3Alonghzu.github.io";

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30_000 });
await page.waitForTimeout(2000);

console.log({
  requestedUrl: url,
  finalUrl: await page.url(),
  title: await page.title(),
  snapshot: await page.snapshot({ scope: "full_page" }),
});
