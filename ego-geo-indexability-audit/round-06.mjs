const task = await taskSpace(4);
const page = task.page("p5");

const excerpt = await page.evaluate(() => {
  const text = document.body.innerText || "";
  const marker = "搜索 3 个关键词，参考 17 篇资料";
  const start = text.indexOf(marker);
  return {
    markerFound: start >= 0,
    excerpt: start >= 0 ? text.slice(start, start + 12000) : text.slice(-12000),
    anchorCount: document.querySelectorAll("a[href]").length,
    externalHrefs: [...new Set([...document.querySelectorAll("a[href]")]
      .map((anchor) => anchor.href)
      .filter((href) => /^https?:/.test(href) && !href.includes("doubao.com")))],
  };
});

console.log(JSON.stringify(excerpt, null, 2));
