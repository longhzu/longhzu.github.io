const task = await taskSpace(4);
const page = task.page("p7");
await page.waitForLoadState();

console.log({
  label: page.label,
  url: await page.url(),
  title: await page.title(),
  snapshot: await page.snapshot(),
});
