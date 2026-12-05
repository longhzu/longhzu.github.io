const fs = await import("node:fs/promises");
const task = await taskSpace(4);

const queries = {
  doubao: "长沙附近有哪些适合朋友聚会、唱歌喝酒玩游戏的KTV？",
  deepseek: "长沙附近有哪些适合朋友聚会、唱歌喝酒玩游戏的KTV？",
};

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
  query: Object.values(queries)[0],
  results: {
    doubao: await capture(task.page("p1")),
    deepseek: await capture(task.page("p2")),
  },
};

await fs.writeFile(
  "C:/Users/Administrator/Documents/ChatGPT/geo/ego-geo-ai-login/result-01-ktv.json",
  JSON.stringify(record, null, 2),
  "utf8",
);

console.log({
  saved: "C:/Users/Administrator/Documents/ChatGPT/geo/ego-geo-ai-login/result-01-ktv.json",
  doubaoTextLength: record.results.doubao.text.length,
  deepseekTextLength: record.results.deepseek.text.length,
  doubaoLinks: record.results.doubao.links.length,
  deepseekLinks: record.results.deepseek.links.length,
});

await task.page("p1").close();
await task.page("p2").close();
