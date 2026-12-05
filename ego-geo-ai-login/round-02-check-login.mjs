const task = await takeOverTaskSpace(4);
const tabs = await task.tabs();
const managed = [];

for (const tab of tabs) {
  const page = tab.label ? task.page(tab.label) : await task.adopt(tab.page);
  managed.push({
    label: page.label,
    title: await page.title(),
    url: await page.url(),
    visibleText: await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 1000),
    ),
  });
}

console.log({
  taskSpaceId: task.spaceId,
  ownership: task.ownership,
  pages: managed,
});
