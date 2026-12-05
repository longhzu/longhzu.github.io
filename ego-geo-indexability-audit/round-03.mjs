const task = await taskSpace(4);
const page = task.page("p6");

const sources = await page.evaluate(() => {
  const isVisible = (element) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
  };

  return [...document.querySelectorAll("a[href]")]
    .filter((anchor) => {
      const href = anchor.href || "";
      return isVisible(anchor) && /^https?:/.test(href) && !href.includes("chat.deepseek.com");
    })
    .map((anchor) => {
      const rect = anchor.getBoundingClientRect();
      let card = anchor.parentElement;
      for (let i = 0; i < 5 && card && (card.innerText || "").length < 20; i += 1) {
        card = card.parentElement;
      }
      return {
        href: anchor.href,
        text: anchor.innerText?.trim() || anchor.textContent?.trim() || "",
        cardText: card?.innerText?.trim().slice(0, 800) || "",
        rect: {
          x: Math.round(rect.x),
          y: Math.round(rect.y),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        },
      };
    });
});

console.log(JSON.stringify({ sources }, null, 2));
