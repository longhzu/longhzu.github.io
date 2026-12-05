const fs = await import("node:fs/promises");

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

const extractAnchors = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("a[href]")]
      .map((anchor) => ({
        href: anchor.href,
        label: anchor.getAttribute("aria-label"),
        text: anchor.textContent?.replace(/\s+/g, " ").trim(),
        title: anchor.getAttribute("title"),
      }))
      .filter(
        (item) =>
          item.href.startsWith("http") &&
          !item.href.includes("doubao.com/chat/") &&
          !item.href.includes("chat.deepseek.com/"),
      ),
  );

const result = {
  inspectedAt: new Date().toISOString(),
  doubao: {
    page: "p5",
    url: await task.page("p5").url(),
    anchors: await extractAnchors(task.page("p5")),
  },
  deepseek: {
    page: "p6",
    url: await task.page("p6").url(),
    anchors: await extractAnchors(task.page("p6")),
  },
};

const outputPath =
  "C:/Users/Administrator/Documents/ChatGPT/geo/ego-geo-ai-login/result-03-sources.json";
await fs.writeFile(outputPath, `${JSON.stringify(result, null, 2)}\n`, "utf8");
console.log({
  outputPath,
  doubaoAnchors: result.doubao.anchors.length,
  deepseekAnchors: result.deepseek.anchors.length,
});
