const task = await taskSpace(4);

async function inspect(label) {
  const page = task.page(label);
  const state = await page.evaluate(() => {
    const compact = (value) =>
      (value || "").replace(/\s+/g, " ").trim().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
    const describe = (node) => ({
      tag: node.tagName,
      role: node.getAttribute("role"),
      text: compact(node.innerText || node.textContent).slice(0, 240),
      aria: compact(node.getAttribute("aria-label")).slice(0, 240),
      title: compact(node.getAttribute("title")).slice(0, 240),
      className:
        typeof node.className === "string"
          ? node.className.slice(0, 300)
          : compact(String(node.className)).slice(0, 300),
    });

    const candidates = [
      ...document.querySelectorAll(
        "button, a, [role='button'], [role='link'], [aria-label], [title]",
      ),
    ]
      .filter((node) => {
        const haystack = [
          node.innerText,
          node.textContent,
          node.getAttribute("aria-label"),
          node.getAttribute("title"),
        ]
          .filter(Boolean)
          .join(" ");
        return /参考|资料|来源|网页|搜索|引用|citation|source/i.test(haystack);
      })
      .slice(0, 100)
      .map(describe);

    return {
      title: document.title,
      url: location.href,
      candidates,
    };
  });

  return { label, ...state };
}

console.log(
  JSON.stringify(
    {
      doubao: await inspect("p5"),
      deepseek: await inspect("p6"),
    },
    null,
    2,
  ),
);
