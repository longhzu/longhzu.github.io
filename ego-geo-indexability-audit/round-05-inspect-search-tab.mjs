const task = await taskSpace(4);
const page = task.page("p7");

console.log({
  label: page.label,
  url: await page.url(),
  title: await page.title(),
  text: await page.evaluate(() =>
    (document.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 6000),
  ),
  links: await page.evaluate(() =>
    [...document.querySelectorAll("a[href]")]
      .map((anchor) => ({
        text: (anchor.innerText || anchor.textContent || "").replace(/\s+/g, " ").trim().slice(0, 300),
        href: anchor.href,
      }))
      .slice(0, 100),
  ),
});
