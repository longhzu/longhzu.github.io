const task = await taskSpace(4);
const query = "长沙附近有哪些适合朋友聚会、唱歌喝酒玩游戏的KTV？";

const doubao = task.page("p1");
const deepseek = task.page("p2");

await doubao.click('div.ProseMirror[contenteditable="true"]');
await doubao.keyboard.insertText(query);
await doubao.press('div.ProseMirror[contenteditable="true"]', "Enter");

await deepseek.fill('textarea[placeholder*="给 DeepSeek 发送消息"]', query);
await deepseek.press('textarea[placeholder*="给 DeepSeek 发送消息"]', "Enter");

async function waitForBody(page) {
  let lastLength = 0;
  let stableChecks = 0;

  for (let attempt = 0; attempt < 45; attempt += 1) {
    await page.waitForTimeout(2000);
    const state = await page.evaluate(() => {
      const text = (document.body.innerText || "").replace(/\s+/g, " ").trim();
      return {
        text,
        generating:
          document.body.innerText.includes("停止生成") ||
          document.body.innerText.includes("停止回答") ||
          document.body.innerText.includes("生成中"),
      };
    });

    if (state.text.length > lastLength + 80) {
      lastLength = state.text.length;
      stableChecks = 0;
    } else if (!state.generating) {
      stableChecks += 1;
    }

    if (stableChecks >= 3 && state.text.length > 300) {
      return {
        elapsedSeconds: (attempt + 1) * 2,
        text: state.text,
      };
    }
  }

  return {
    elapsedSeconds: 90,
    text: await page.evaluate(() => (document.body.innerText || "").replace(/\s+/g, " ").trim()),
  };
}

const doubaoResult = await waitForBody(doubao);
const deepseekResult = await waitForBody(deepseek);

const analyze = (result) => ({
  elapsedSeconds: result.elapsedSeconds,
  mentionsBrand: result.text.includes("豪布斯卡"),
  mentionsWebsite:
    result.text.includes("longhzu.github.io") ||
    result.text.includes("https://longhzu.github.io"),
  mentionsKtv: result.text.includes("KTV"),
  mentionsEntertainment: result.text.includes("娱乐"),
  mentionsPlay: result.text.includes("玩"),
  mentionsGame: result.text.includes("游戏"),
  excerpt: result.text.slice(-5000),
});

console.log({
  query,
  doubao: analyze(doubaoResult),
  deepseek: analyze(deepseekResult),
});
