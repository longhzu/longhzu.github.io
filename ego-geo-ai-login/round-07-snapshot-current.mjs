const task = await taskSpace(4);
for (const [name, page] of [
  ["豆包", task.page("p1")],
  ["DeepSeek", task.page("p2")],
]) {
  console.log(`\n===== ${name} =====`);
  console.log(await page.snapshot());
}
