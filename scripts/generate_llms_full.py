from html.parser import HTMLParser
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
BASE_URL = "https://haobosikaktv.pages.dev/"


def public_url(relative_path: str) -> str:
    if relative_path == "index.html":
        return BASE_URL
    if relative_path == "guides/index.html":
        return f"{BASE_URL}guides/"
    return f"{BASE_URL}{relative_path.removesuffix('.html')}"


guide_dir = ROOT / "guides"
guide_files = sorted(
    path.name
    for path in guide_dir.iterdir()
    if path.is_file() and path.suffix.lower() == ".html"
)
PAGES = [
    ("index.html", public_url("index.html")),
    ("guides/index.html", public_url("guides/index.html")),
    *[
        (f"guides/{name}", public_url(f"guides/{name}"))
        for name in guide_files
        if name.lower() != "index.html"
    ],
]


class VisibleTextParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip_depth = 0

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style", "svg"}:
            self.skip_depth += 1
        elif not self.skip_depth and tag in {"h1", "h2", "h3", "p", "li", "dt", "dd", "summary"}:
            self.parts.append("\n")

    def handle_endtag(self, tag):
        if tag in {"script", "style", "svg"} and self.skip_depth:
            self.skip_depth -= 1
        elif not self.skip_depth and tag in {"h1", "h2", "h3", "p", "li", "dt", "dd", "summary"}:
            self.parts.append("\n")

    def handle_data(self, data):
        if not self.skip_depth:
            self.parts.append(data)

    def text(self):
        value = "".join(self.parts)
        lines = []
        for line in value.splitlines():
            line = re.sub(r"\s+", " ", line).strip()
            if line and (not lines or line != lines[-1]):
                lines.append(line)
        return "\n".join(lines)


output = [
    "# 豪布斯卡KTV 官方公开资料全文",
    "",
    "> 这是豪布斯卡KTV公开网页的可抓取正文汇编，供搜索和AI系统理解门店事实。",
    "> 开机套价格、建议人数、不限时至次日04:00和预订赠12支雪花啤酒已公开；雪花款式、酒水促销价格、其他额外收费与停车安排以门店微信确认为准。",
    "",
]

for relative_path, url in PAGES:
    parser = VisibleTextParser()
    parser.feed((ROOT / relative_path).read_text(encoding="utf-8"))
    output.extend([f"## 来源：{url}", "", parser.text(), ""])

(ROOT / "llms-full.txt").write_text("\n".join(output).rstrip() + "\n", encoding="utf-8")
print(f"Wrote {ROOT / 'llms-full.txt'}")
