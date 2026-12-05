import html as html_module
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from parse_results import page_title, text_snippets, visible_text


root = Path(__file__).resolve().parent
files = {
    "baidu_mobile": root / "baidu-mobile-site.html",
    "bing_mobile": root / "bing-mobile-site.html",
    "sogou": root / "sogou-site.html",
    "so360": root / "so360-site.html",
}

report = {}
for name, path in files.items():
    markup = path.read_text(encoding="utf-8")
    body = visible_text(markup)
    domains = list(
        dict.fromkeys(
            html_module.unescape(url)
            for url in re.findall(r"https?://[^\"'<>\\ ]+", markup)
            if "longhzu.github.io" in url
        )
    )
    report[name] = {
        "title": page_title(markup),
        "body_text": body[:7000],
        "own_domain_mentions": markup.count("longhzu.github.io"),
        "own_domain_urls": domains[:30],
        "snippets": text_snippets(markup, "longhzu.github.io", limit=5),
    }

print(json.dumps(report, ensure_ascii=False, indent=2))
