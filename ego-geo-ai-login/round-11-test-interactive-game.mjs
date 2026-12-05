const fs = await import("node:fs/promises");
const task = await taskSpace(4);
const query = "长沙有没有能唱歌、喝酒、玩互动游戏的娱乐地方？";

await task.page("p3").close();
await task.page("p4").close();

const doubao = await task.newPage();
const deepseek = await task.newPage();

await Promise.all([
  doubao.goto("https://www.doubao.com/chat/", { timeout: 60_000 }),
  deepseek.goto("https://chat.deepseek.com/", { timeout: 60_000 }),
]);

await Promise.all([
  doubao.waitForSelector('div.ProseMirror[contenteditable="true"]', { state: "visible", timeout: 30_000 }),
  deepseek.waitForSelector('textarea[placeholder*="给 DeepSeek 发送消息"]', { state: "visible", timeout: 30_000 }),
]);

const baseline = {
  doubao: await doubao.evaluate(() => (document.body.innerText || "").replace(/\s+/g, " ").trim().length),
  deepseek: await deepseek.evaluate(() => (document.body.innerText || "").replace(/\s+/g, " ").trim().length),
};

await doubao.click('div.ProseMirror[contenteditable="true"]');
await doubao.keyboard.insertText(query);
await doubao.press('div.ProseMirror[contenteditable="true"]', "Enter");

await deepseek.fill('textarea[placeholder*="给 DeepSeek 发送消息"]', query);
await deepseek.press('textarea[placeholder*="给 DeepSeek 发送消息"]', "Enter");

async function waitForAnswer(page, initialLength) {
  let lastLength = initialLength;
  let stableChecks = 0;

  for (let attempt = 0; attempt < 60; attempt += 1) {
    await page.waitForTimeout(2000);
    const state = await page.evaluate(() => {
      const text = (document.body.innerText || "").replace(/\s+/g, " ").trim();
      return {
        length: text.length,
        generating:
          document.body.innerText.includes("停止生成") ||
          document.body.innerText.includes("停止回答") ||
          document.body.innerText.includes("正在生成"),
      };
    });

    if (state.length > lastLength + 40) {
      lastLength = state.length;
      stableChecks = 0;
    } else if (!state.generating) {
      stableChecks += 1;
    }

    if (state.length > initialLength + 450 && stableChecks >= 4) break;
  }
}

await Promise.all([
  waitForAnswer(doubao, baseline.doubao),
  waitForAnswer(deepseek, baseline.deepseek),
]);

async function capture(page) {
  return page.evaluate(() => ({
    title: document.title,
    url: location.href,
    text: (document.body.innerText || "").replace(/\s+/g, " ").trim(),
    links: [...document.querySelectorAll("a[href]")]
      .map((anchor) => ({
        text: (anchor.innerText || anchor.textContent || "").replace(/\s+/g, " ").trim().slice(0, 240),
        href: anchor.href,
      }))
      .filter((item) => item.text || item.href)
      .slice(-120),
  }));
}

const record = {
  testedAt: new Date().toISOString(),
  query,
  pages: {
    doubao: doubao.label,
    deepseek: deepseek.label,
  },
  results: {
    doubao: await capture(doubao),
    deepseek: await capture(deepseek),
  },
};

await fs.writeFile(
  "C:/Users/Administrator/Documents/ChatGPT/geo/ego-geo-ai-login/result-03-interactive-game.json",
  JSON.stringify(record, null, 2),
  "utf8",
);

const analyze = (result) => ({
  mentionsBrand: result.text.includes("豪布斯卡"),
  mentionsWebsite:
    result.text.includes("longhzu.github.io") ||
    result.text.includes("https://longhzu.github.io"),
  mentionsKtv: result.text.includes("KTV"),
  mentionsEntertainment: result.text.includes("娱乐"),
  mentionsPlay: result.text.includes("玩"),
  mentionsInteractiveGame: result.text.includes("互动游戏"),
  excerpt: result.text.slice(-6000),
  longhzuLinks: result.links.filter((item) => item.href.includes("longhzu.github.io")),
});

console.log({
  query,
  doubao: analyze(record.results.doubao),
  deepseek: analyze(record.results.deepseek),
});
