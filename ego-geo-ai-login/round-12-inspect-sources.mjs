const SPACE_ID = 4;
const entry = (await listTaskSpaces()).find((space) => space.id === SPACE_ID);
if (!entry) {
  throw new Error(`Task space ${SPACE_ID} was not found`);
}
const task =
  entry.ownership === "user"
    ? await claimTaskSpace(SPACE_ID)
    : entry.ownership === "agentDelegatedToUser"
      ? await takeOverTaskSpace(SPACE_ID)
      : await taskSpace(SPACE_ID);

const tabs = await task.tabs();
console.log({
  taskSpaceId: task.spaceId,
  tabs: tabs.map((tab) => ({
    label: tab.label,
    title: tab.title,
    url: tab.url,
    active: tab.active,
    openedBy: tab.openedBy,
  })),
});

for (const label of ["p5", "p6"]) {
  const page = task.page(label);
  console.log(`===== ${label} snapshot =====`);
  console.log(await page.snapshot());
}
