#!/usr/bin/env python3
"""
Wedding Invitation Asset Optimization Pipeline (Windows/Cross-Platform)
Uses Pillow (PIL) to convert supplied couple photos into EXIF-stripped WebP/AVIF
assets matching exact design aspect ratios, and minifies decorative SVGs.

Usage (when couple photographs are staged in a source folder):
  python scripts/optimize_assets.py --optimize-photos <source_dir>
  python scripts/optimize_assets.py --optimize-svgs
"""

import argparse
import os
import re
from pathlib import Path
from PIL import Image, ImageOps

SITE_DIR = Path(__file__).resolve().parent.parent / "site"
IMAGES_DIR = SITE_DIR / "assets" / "images"
ICONS_DIR = SITE_DIR / "assets" / "icons"

PHOTO_SPECS = {
    "hero-couple": {"size": (1080, 1620), "quality": 84},
    "groom-portrait": {"size": (800, 1200), "quality": 82},
    "bride-portrait": {"size": (800, 1200), "quality": 82},
    "couple-primary": {"size": (1080, 1620), "quality": 85},
    "detail-hands": {"size": (1000, 800), "quality": 82},
    "detail-closeup": {"size": (1000, 800), "quality": 82},
    "detail-rings": {"size": (1000, 800), "quality": 82},
}


def minify_svg_content(svg_text: str) -> str:
    """Safely minify SVG whitespace and XML comments without altering geometry."""
    cleaned = re.sub(r"<!--.*?-->", "", svg_text, flags=re.DOTALL)
    cleaned = re.sub(r">\s+<", "><", cleaned)
    cleaned = re.sub(r"\s{2,}", " ", cleaned)
    return cleaned.strip() + "\n"


def optimize_svgs() -> None:
    targets = list(ICONS_DIR.glob("*.svg")) + list(IMAGES_DIR.glob("*.svg"))
    for svg_path in sorted(targets):
        before = svg_path.stat().st_size
        original = svg_path.read_text(encoding="utf-8")
        minified = minify_svg_content(original)
        svg_path.write_text(minified, encoding="utf-8")
        after = svg_path.stat().st_size
        delta = before - after
        pct = (delta / before * 100) if before else 0.0
        print(f"SVG {svg_path.relative_to(SITE_DIR)}: {before} B -> {after} B (-{delta} B, {pct:.1f}%)")


def optimize_photos(source_dir: Path, generate_avif: bool = False) -> None:
    if not source_dir.is_dir():
        raise FileNotFoundError(f"Source directory not found: {source_dir}")

    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    for stem, spec in PHOTO_SPECS.items():
        candidates = []
        for ext in (".jpg", ".jpeg", ".png", ".webp"):
            p = source_dir / f"{stem}{ext}"
            if p.is_file():
                candidates.append(p)
        if not candidates:
            print(f"SKIP {stem}: no source image found in {source_dir}")
            continue

        src_path = candidates[0]
        with Image.open(src_path) as im:
            # Apply EXIF orientation first, then strip all EXIF metadata by copying pixel data
            oriented = ImageOps.exif_transpose(im).convert("RGB")
            fitted = ImageOps.fit(
                oriented,
                spec["size"],
                method=Image.Resampling.LANCZOS,
                centering=(0.5, 0.25 if spec["size"][1] > spec["size"][0] else 0.5),
            )

            webp_out = IMAGES_DIR / f"{stem}.webp"
            fitted.save(webp_out, format="WEBP", quality=spec["quality"], method=6)
            print(f"WEBP {webp_out.relative_to(SITE_DIR)}: {src_path.stat().st_size} B -> {webp_out.stat().st_size} B ({spec['size'][0]}x{spec['size'][1]}, EXIF stripped)")

            if generate_avif:
                avif_out = IMAGES_DIR / f"{stem}.avif"
                fitted.save(avif_out, format="AVIF", quality=max(60, spec["quality"] - 14))
                print(f"AVIF {avif_out.relative_to(SITE_DIR)}: {avif_out.stat().st_size} B")


def main() -> None:
    parser = argparse.ArgumentParser(description="Optimize wedding invitation assets.")
    parser.add_argument("--optimize-svgs", action="store_true", help="Minify decorative SVG assets in site/assets/")
    parser.add_argument("--optimize-photos", type=Path, help="Directory containing replacement couple photos")
    parser.add_argument("--avif", action="store_true", help="Also emit AVIF copies alongside WebP")
    args = parser.parse_args()

    if args.optimize_svgs:
        optimize_svgs()
    if args.optimize_photos:
        optimize_photos(args.optimize_photos, generate_avif=args.avif)
    if not args.optimize_svgs and not args.optimize_photos:
        parser.print_help()


if __name__ == "__main__":
    main()
