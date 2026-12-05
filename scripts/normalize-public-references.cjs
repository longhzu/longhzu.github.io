const fs = require("fs");
const path = require("path");
const sitePages = require("./site-pages.cjs");

const files = [
  "business-profile.json",
  "llms.txt",
  "SEO_KEYWORD_PAGE_MAP.md",
  "GEO_SUBMISSION_STATUS.json",
];

let changedFiles = 0;
for (const relativePath of files) {
  const absolutePath = path.join(sitePages.root, relativePath);
  if (!fs.existsSync(absolutePath)) continue;
  let value = fs.readFileSync(absolutePath, "utf8");
  const original = value;
  for (const fileName of sitePages.guideFiles) {
    if (fileName.toLowerCase() === "index.html") continue;
    const stem = fileName.slice(0, -".html".length);
    value = value.replaceAll(
      `${sitePages.baseUrl}guides/${fileName}`,
      `${sitePages.baseUrl}guides/${stem}`,
    );
  }
  value = value.replaceAll(
    `${sitePages.baseUrl}index.html`,
    sitePages.baseUrl,
  );
  value = value.replaceAll(
    `${sitePages.baseUrl}guides/index.html`,
    `${sitePages.baseUrl}guides/`,
  );
  if (value !== original) {
    fs.writeFileSync(absolutePath, value, "utf8");
    changedFiles += 1;
  }
}

console.log(`Normalized ${changedFiles} public reference files.`);
