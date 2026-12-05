const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync(path.join(root, "content-config.js"), "utf8"),
  sandbox,
  { filename: "content-config.js" }
);

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const references = [
  ...html.matchAll(/data-(?:content|aria-content|alt-content)="([^"]+)"/g)
].map(match => match[1]);
const uniqueReferences = [...new Set(references)].sort();
const missing = uniqueReferences.filter(
  key => !(key in sandbox.window.HAOBUSIKA_CONTENT)
);

console.log(
  JSON.stringify(
    {
      references: uniqueReferences.length,
      configured: Object.keys(sandbox.window.HAOBUSIKA_CONTENT).length,
      missing
    },
    null,
    2
  )
);

if (missing.length) process.exitCode = 1;
