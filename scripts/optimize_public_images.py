from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"

JPEG_SETTINGS = {
    "optimize": True,
    "progressive": True,
    "quality": 72,
}


def resize_jpeg(path: Path, max_edge: int = 1200) -> None:
    image = Image.open(path)
    image = ImageOps.exif_transpose(image).convert("RGB")
    image.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
    image.save(path, "JPEG", **JPEG_SETTINGS)


def shrink_social_preview(path: Path) -> None:
    image = Image.open(path).convert("RGB")
    image = image.resize((1200, 630), Image.Resampling.LANCZOS)
    image.quantize(colors=192, method=Image.Quantize.MEDIANCUT).save(
        path,
        "PNG",
        optimize=True,
    )


def main() -> None:
    for path in sorted(ASSETS.glob("*.jpg")):
        resize_jpeg(path)
    shrink_social_preview(ASSETS / "social-preview.png")

    for path in sorted(ASSETS.iterdir()):
        if path.is_file():
            print(f"{path.name}: {path.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
