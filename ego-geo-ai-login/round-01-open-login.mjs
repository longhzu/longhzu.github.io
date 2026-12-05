const task = await taskSpace("豪布斯卡 GEO AI 登录与实测");

const doubao = task.page("p1");
await doubao.goto("https://www.doubao.com/chat/", { timeout: 60_000 });
await doubao.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => {});

const deepseek = await task.newPage();
await deepseek.goto("https://chat.deepseek.com/sign_in", { timeout: 60_000 });
await deepseek.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => {});

const summary = await Promise.all(
  [
    ["豆包", doubao],
    ["DeepSeek", deepseek],
  ].map(async ([name, page]) => ({
    name,
    label: page.label,
    url: await page.url(),
    title: await page.title(),
    visibleText: await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 500),
    ),
  })),
);

console.log({
  taskSpaceId: task.spaceId,
  pages: summary,
  ownershipBeforeHandoff: task.ownership,
});

await task.handOff();
