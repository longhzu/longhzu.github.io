const task = await taskSpace(4);
await task.finish({ keep: ["p2", "p3"] });
console.log({ finished: true, kept: ["p2", "p3"] });
