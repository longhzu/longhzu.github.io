from pathlib import Path
import base64
import zipfile


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_ZIP = ROOT / "site.zip"
OUTPUT_B64 = ROOT / "site.bundle.b64"

PUBLIC_FILES = [
    "index.html",
    "manage.html",
    "styles.css",
    "app.js",
    "manage.js",
    "content-config.js",
    "contact-config.js",
    "guides.css",
    "guide-shared.js",
    "favicon.svg",
    "site.webmanifest",
    "robots.txt",
    "sitemap.xml",
    "image-sitemap.xml",
    "feed.xml",
    "llms.txt",
    "llms-full.txt",
    "business-profile.json",
    "404.html",
    "_headers",
    "_redirects",
    "4f954d6777eb40fca38760556db9a5af.txt",
    ".nojekyll",
]
PUBLIC_FILES.extend(
    str(path.relative_to(ROOT)).replace("\\", "/")
    for path in sorted((ROOT / "guides").glob("*.html"))
)
PUBLIC_FILES.extend(
    f"assets/{name}"
    for name in [
        "entrance.jpg",
        "room-blue-grand.jpg",
        "room-blue-main.jpg",
        "room-gold-a.jpg",
        "room-gold-b.jpg",
        "social-preview.png",
        "store-front.jpg",
    ]
)

with zipfile.ZipFile(OUTPUT_ZIP, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    for relative_path in PUBLIC_FILES:
        source = ROOT / relative_path
        if not source.is_file():
            raise FileNotFoundError(source)
        archive.write(source, relative_path)

OUTPUT_B64.write_text(base64.b64encode(OUTPUT_ZIP.read_bytes()).decode("ascii"), encoding="ascii")
print(f"Wrote {OUTPUT_B64} ({OUTPUT_B64.stat().st_size:,} bytes)")
