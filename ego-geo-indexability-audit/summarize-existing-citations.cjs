const fs = require("node:fs");

const directory = "ego-geo-ai-login";
const files = fs
  .readdirSync(directory)
  .filter((name) => name.startsWith("result-") && name.endsWith(".json"))
  .sort();

for (const file of files) {
  const record = JSON.parse(fs.readFileSync(`${directory}/${file}`, "utf8"));
  console.log(`\n${file}`);

  for (const platform of ["doubao", "deepseek"]) {
    const links = record.results?.[platform]?.links || [];
    const urls = [
      ...new Set(
        links
          .map((item) => item.href)
          .filter(
            (url) =>
              /^https?:/.test(url) &&
              !url.includes("chat.deepseek.com") &&
              !url.includes("doubao.com/chat/") &&
              !url.includes("doubao.com/chat/workbench") &&
              !url.includes("doubao.com/chat/cron") &&
              !url.includes("doubao.com/chat/skills") &&
              !url.includes("doubao.com/chat/drive"),
          ),
      ),
    ];

    console.log(`${platform}: ${urls.length}`);
    for (const url of urls) console.log(`  ${url}`);
  }
}
