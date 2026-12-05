const task = await taskSpace(4);
const pages = [
  ["豆包", task.page("p1")],
  ["DeepSeek", task.page("p2")],
];

async function captureAfterStable(page) {
  const initial = await page.evaluate(() => ({
    length: (document.body.innerText || "").replace(/\s+/g, " ").trim().length,
  }));
  let lastLength = initial.length;
  let stableChecks = 0;

  for (let attempt = 0; attempt < 45; attempt += 1) {
    await page.waitForTimeout(2000);
    const state = await page.evaluate(() => {
      const text = (document.body.innerText || "").replace(/\s+/g, " ").trim();
      return {
        length: text.length,
        text,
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

    if (state.length > initial.length + 180 && stableChecks >= 4) {
      break;
    }
  }

  return page.evaluate(() => {
    const text = (document.body.innerText || "").replace(/\s+/g, " ").trim();
    const links = [...document.querySelectorAll("a[href]")]
      .map((anchor) => ({
        text: (anchor.innerText || anchor.textContent || "").replace(/\s+/g, " ").trim().slice(0, 160),
        href: anchor.href,
      }))
      .filter((item) => item.text || item.href.includes("longhzu"))
      .slice(-80);
    return { text, links };
  });
}

for (const [name, page] of pages) {
  const result = await captureAfterStable(page);
  console.log({
    name,
    mentionsBrand: result.text.includes("豪布斯卡"),
    mentionsWebsite: result.text.includes("longhzu.github.io"),
    excerpt: result.text.slice(-7000),
    longhzuLinks: result.links.filter((item) => item.href.includes("longhzu.github.io")),
  });
}
