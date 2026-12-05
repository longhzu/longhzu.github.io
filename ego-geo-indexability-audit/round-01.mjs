const SPACE_ID = 4;
const entry = (await listTaskSpaces()).find((space) => space.id === SPACE_ID);
const task = await taskSpace(SPACE_ID);
const tabs = await task.tabs();

console.log({
  taskSpaceId: task.spaceId,
  taskName: task.name,
  ownership: task.ownership,
  tabs: tabs.map((tab) => ({
    label: tab.label,
    title: tab.title,
    url: tab.url,
    active: tab.active,
    openedBy: tab.openedBy,
  })),
  entry,
});
