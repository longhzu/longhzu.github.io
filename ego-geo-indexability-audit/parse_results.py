from __future__ import annotations

import html as html_module
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent


class VisibleTextParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self._skip_depth = 0
        self.parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in {"script", "style", "noscript", "svg"}:
            self._skip_depth += 1
        elif tag in {"p", "div", "li", "h1", "h2", "h3", "br"}:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style", "noscript", "svg"} and self._skip_depth:
            self._skip_depth -= 1
        elif tag in {"p", "div", "li", "h1", "h2", "h3"}:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if not self._skip_depth and data.strip():
            self.parts.append(data)

    def text(self) -> str:
        return re.sub(r"\n{2,}", "\n", "".join(self.parts)).strip()


def visible_text(markup: str) -> str:
    parser = VisibleTextParser()
    parser.feed(markup)
    return parser.text()


def page_title(markup: str) -> str | None:
    match = re.search(r"<title[^>]*>(.*?)</title>", markup, flags=re.I | re.S)
    return html_module.unescape(re.sub(r"<[^>]+>", "", match.group(1))).strip() if match else None


def text_snippets(text: str, needle: str, radius: int = 180, limit: int = 12) -> list[str]:
    snippets: list[str] = []
    cursor = 0
    while len(snippets) < limit:
        index = text.find(needle, cursor)
        if index < 0:
            break
        snippets.append(text[max(0, index - radius) : index + len(needle) + radius])
        cursor = index + len(needle)
    return snippets


def parse_bing() -> dict:
    html = (ROOT / "bing.html").read_text(encoding="utf-8")
    results = []
    for result in re.findall(r'<li class="b_algo".*?</li>', html, flags=re.I | re.S):
        anchor = re.search(
            r"<h2[^>]*>.*?<a[^>]*href=[\"']([^\"']+)[\"'][^>]*>(.*?)</a>",
            result,
            flags=re.I | re.S,
        )
        results.append(
            {
                "title": html_module.unescape(
                    re.sub(r"<[^>]+>", " ", anchor.group(2) if anchor else result)
                ).strip()[:500],
                "href": html_module.unescape(anchor.group(1)) if anchor else None,
            }
        )
    return {
        "title": page_title(html),
        "result_count": len(results),
        "results": results,
        "longhzu_occurrences": html.count("longhzu.github.io"),
        "body_text": visible_text(html)[:5000],
    }


def parse_baidu() -> dict:
    html = (ROOT / "baidu.html").read_text(encoding="utf-8")
    return {
        "title": page_title(html),
        "longhzu_occurrences": html.count("longhzu.github.io"),
        "body_text": visible_text(html)[:3000],
    }


def parse_toutiao() -> dict:
    html = (ROOT / "toutiao.html").read_text(encoding="utf-8")
    body_text = visible_text(html)
    return {
        "title": page_title(html),
        "longhzu_occurrences": html.count("longhzu.github.io"),
        "body_text_prefix": body_text[:5000],
        "href_snippets": text_snippets(html, "longhzu.github.io"),
        "empty_state_markers": {
            marker: marker in body_text
            for marker in ["没有找到", "暂无结果", "未找到", "相关结果", "searchResult"]
        },
    }


def parse_google() -> dict:
    files = {
        "site": ROOT / "google-basic-site.html",
        "brand": ROOT / "google-basic-brand.html",
        "consent_site": ROOT / "google-consent-site.html",
        "consent_brand": ROOT / "google-consent-brand.html",
    }
    output = {}
    for name, path in files.items():
        html = path.read_text(encoding="utf-8")
        urls = [
            html_module.unescape(match)
            for match in re.findall(r'href="(https?://[^"]+)"', html)
            if "google." not in match
        ]
        output[name] = {
            "title": page_title(html),
            "body_text": visible_text(html)[:5000],
            "external_result_urls": list(dict.fromkeys(urls))[:50],
            "longhzu_occurrences": html.count("longhzu.github.io"),
        }
    return output


def parse_site_file(name: str) -> dict:
    text = (ROOT / name).read_text(encoding="utf-8")
    return {"content": text[:6000]}


def parse_core() -> dict:
    html = (ROOT / "core.html").read_text(encoding="utf-8")
    canonical = re.search(
        r"<link[^>]+rel=[\"']canonical[\"'][^>]+href=[\"']([^\"']+)",
        html,
        flags=re.I,
    )
    robots = re.search(
        r"<meta[^>]+name=[\"']robots[\"'][^>]+content=[\"']([^\"']+)",
        html,
        flags=re.I,
    )
    return {
        "title": page_title(html),
        "canonical": canonical.group(1) if canonical else None,
        "robots": robots.group(1) if robots else None,
        "contains_store_name": "豪布斯卡KTV" in html,
        "contains_core_question": "长沙附近朋友聚会、唱歌喝酒玩游戏去哪家KTV" in html,
    }


if __name__ == "__main__":
    report = {
        "bing": parse_bing(),
        "baidu": parse_baidu(),
        "toutiao": parse_toutiao(),
        "google": parse_google(),
        "robots": parse_site_file("robots.html"),
        "sitemap": parse_site_file("sitemap.html"),
        "core": parse_core(),
    }

    print(json.dumps(report, ensure_ascii=False, indent=2))
