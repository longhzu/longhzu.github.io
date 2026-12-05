const task = await claimTaskSpace(4);
const tabs = await task.tabs();

for (const tab of tabs) {
  if (!tab.label) {
    const adopted = await task.adopt(tab.page);
    tab.label = adopted.label;
  }
}

console.log({
  taskSpaceId: task.spaceId,
  ownership: task.ownership,
  tabs: (await task.tabs()).map((tab) => ({
    label: tab.label,
    title: tab.title,
    url: tab.url,
    active: tab.active,
    openedBy: tab.openedBy,
  })),
});
