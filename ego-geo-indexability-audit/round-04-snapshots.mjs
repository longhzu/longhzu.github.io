const task = await taskSpace(4);

async function capture(label) {
  const page = task.page(label);
  return {
    label,
    snapshot: await page.snapshot({ scope: "full_page" }),
  };
}

console.log(
  JSON.stringify(
    {
      doubao: await capture("p5"),
      deepseek: await capture("p6"),
    },
    null,
    2,
  ),
);
