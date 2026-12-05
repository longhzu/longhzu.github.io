const task = await taskSpace(4);
const page = task.page("p5");

const sources = await page.evaluate(() => {
  const isVisible = (element) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
  };

  const unique = new Map();
  for (const anchor of [...document.querySelectorAll("a[href]")]) {
    const href = anchor.href || "";
    if (!isVisible(anchor) || !/^https?:/.test(href) || href.includes("doubao.com")) continue;
    const text = anchor.innerText?.trim() || anchor.textContent?.trim() || "";
    const index = Number.parseInt(text, 10);
    const previous = unique.get(href);
    const item = { href, text, citationIndex: Number.isNaN(index) ? null : index };
    if (!previous || (item.citationIndex !== null && previous.citationIndex === null)) {
      unique.set(href, item);
    }
  }

  return [...unique.values()].sort((left, right) => {
    const a = left.citationIndex ?? Number.MAX_SAFE_INTEGER;
    const b = right.citationIndex ?? Number.MAX_SAFE_INTEGER;
    return a - b;
  });
});

console.log(JSON.stringify({ sources }, null, 2));
