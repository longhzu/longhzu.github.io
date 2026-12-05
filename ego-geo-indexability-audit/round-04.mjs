const task = await taskSpace(4);
const page = task.page("p5");
await page.waitForLoadState();

console.log({
  label: page.label,
  url: await page.url(),
  title: await page.title(),
  snapshot: await page.snapshot({ scope: "full_page" }),
});
