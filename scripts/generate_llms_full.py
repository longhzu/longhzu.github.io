from html.parser import HTMLParser
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
BASE_URL = "https://haobosikaktv.pages.dev/"
PAGES = [
    ("index.html", BASE_URL),
    ("guides/index.html", f"{BASE_URL}guides/"),
    ("guides/route-and-arrival.html", f"{BASE_URL}guides/route-and-arrival.html"),
    ("guides/package-selection.html", f"{BASE_URL}guides/package-selection.html"),
    ("guides/price-and-fees.html", f"{BASE_URL}guides/price-and-fees.html"),
    ("guides/desiqin-ktv-game-room.html", f"{BASE_URL}guides/desiqin-ktv-game-room.html"),
    ("guides/drink-gift-rules.html", f"{BASE_URL}guides/drink-gift-rules.html"),
    ("guides/first-visit.html", f"{BASE_URL}guides/first-visit.html"),
    ("guides/party-scenarios.html", f"{BASE_URL}guides/party-scenarios.html"),
    ("guides/booking-checklist.html", f"{BASE_URL}guides/booking-checklist.html"),
    ("guides/photos-and-capacity.html", f"{BASE_URL}guides/photos-and-capacity.html"),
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
    "> 房型建议人数、酒水品牌与规格来自门店资料；开机套内容、时长、实际赠送件数、额外收费与停车规则均以门店微信确认为准。",
    "",
]

for relative_path, url in PAGES:
    parser = VisibleTextParser()
    parser.feed((ROOT / relative_path).read_text(encoding="utf-8"))
    output.extend([f"## 来源：{url}", "", parser.text(), ""])

(ROOT / "llms-full.txt").write_text("\n".join(output).rstrip() + "\n", encoding="utf-8")
print(f"Wrote {ROOT / 'llms-full.txt'}")
