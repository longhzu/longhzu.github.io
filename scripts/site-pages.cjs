const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const baseUrl = "https://haobosikaktv.pages.dev/";
const lastReviewed = "2026-12-08";

const guideFiles = fs
  .readdirSync(path.join(root, "guides"), { withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.html$/i.test(entry.name))
  .map((entry) => entry.name)
  .sort((left, right) => left.localeCompare(right));

function publicUrl(relativePath) {
  if (relativePath === "index.html") return baseUrl;
  if (relativePath === "guides/index.html") return `${baseUrl}guides/`;
  if (!relativePath.startsWith("guides/") || !relativePath.endsWith(".html")) {
    throw new Error(`Not a public guide page: ${relativePath}`);
  }
  return `${baseUrl}${relativePath.slice(0, -".html".length)}`;
}

const pages = [
  { relativePath: "index.html", url: baseUrl },
  { relativePath: "guides/index.html", url: `${baseUrl}guides/` },
  ...guideFiles
    .filter((fileName) => fileName.toLowerCase() !== "index.html")
    .map((fileName) => {
      const relativePath = `guides/${fileName}`;
      return { relativePath, url: publicUrl(relativePath) };
    }),
];

module.exports = {
  baseUrl,
  guideFiles,
  guidePages: pages.filter((page) =>
    page.relativePath.startsWith("guides/") &&
    page.relativePath !== "guides/index.html",
  ),
  lastReviewed,
  pages,
  publicUrl,
  root,
};
