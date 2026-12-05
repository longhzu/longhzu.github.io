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

const page = task.page("p7");
console.log({
  page: page.label,
  title: await page.title(),
  url: await page.url(),
  snapshot: await page.snapshot({ scope: "full_page" }),
});
