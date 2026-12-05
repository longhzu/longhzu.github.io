const task = await taskSpace(4);

const pages = [
  ["豆包", task.page("p1")],
  ["DeepSeek", task.page("p2")],
];

for (const [name, page] of pages) {
  const controls = await page.evaluate(() =>
    [...document.querySelectorAll("textarea, [contenteditable='true'], button")]
      .filter((element) => {
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
      })
      .map((element) => ({
        tag: element.tagName,
        role: element.getAttribute("role"),
        aria: element.getAttribute("aria-label"),
        placeholder:
          element.getAttribute("placeholder") ||
          element.querySelector("[data-placeholder]")?.getAttribute("data-placeholder"),
        text: (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120),
        className: String(element.className || "").slice(0, 180),
        contenteditable: element.getAttribute("contenteditable"),
      })),
  );

  console.log({
    name,
    url: await page.url(),
    controls,
  });
}
