const task = await taskSpace(4);
const page = task.page("p1");

console.log({
  finalUrl: await page.url(),
  title: await page.title(),
  bodyPrefix: (await page.evaluate(() => document.body?.innerText || "")).slice(0, 1200),
});
