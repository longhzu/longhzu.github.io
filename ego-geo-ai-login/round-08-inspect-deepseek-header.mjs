const task = await taskSpace(4);
const page = task.page("p2");
const buttons = await page.evaluate(() =>
  [...document.querySelectorAll("button, [role='button']")]
    .slice(0, 12)
    .map((button, index) => ({
      index,
      html: button.outerHTML.slice(0, 1200),
      rect: button.getBoundingClientRect().toJSON(),
    })),
);
console.log(buttons);
