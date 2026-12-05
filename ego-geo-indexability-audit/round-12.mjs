const task = await taskSpace(4);
const page = task.page("p1");

await page.waitForTimeout(5000);
const state = await page.evaluate(() => ({
  readyState: document.readyState,
  bodyText: document.body?.innerText || "",
  resultCount: document.querySelectorAll("li.b_algo").length,
  resultUrls: [...document.querySelectorAll("li.b_algo h2 a[href]")]
    .map((anchor) => ({ href: anchor.href, text: anchor.innerText?.trim() || "" })),
  captchaSignals: [...document.querySelectorAll("iframe,form,[id*=captcha],[class*=captcha]")]
    .slice(0, 20)
    .map((node) => ({ tag: node.tagName, id: node.id, className: String(node.className).slice(0, 120) })),
}));

console.log(JSON.stringify(state, null, 2));
