const task = await taskSpace(4);

for (const [name, page] of [
  ["豆包", task.page("p1")],
  ["DeepSeek", task.page("p2")],
]) {
  const items = await page.evaluate(() =>
    [...document.querySelectorAll("button, a")]
      .filter((element) => {
        const text = (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim();
        const aria = element.getAttribute("aria-label") || "";
        return /新对话|新建对话|新建聊天|New chat/.test(`${text} ${aria}`);
      })
      .map((element) => ({
        tag: element.tagName,
        text: (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim(),
        aria: element.getAttribute("aria-label"),
        title: element.getAttribute("title"),
        disabled: element.disabled,
      })),
  );
  console.log({ name, items });
}
