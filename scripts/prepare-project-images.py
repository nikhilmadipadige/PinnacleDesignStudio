#!/usr/bin/env python3
"""Convert project source images to local WebP assets and update data/projects.ts."""
from __future__ import annotations

import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public" / "projects"
DATA = ROOT / "data" / "projects.ts"

PROJECTS = {
    "flat-301": "FLAT 301 interior",
    "gadia-nivas": "Gadia Nivas interior",
    "revive-25": "Revive-25 interior",
    "mr-uma": "Mr. Uma interior",
    "mr-pottel-great-meat-mate": "Mr. Pottel — Great Meat Mate interior",
}


def source_files(directory: Path) -> list[Path]:
    files = sorted(
        p for p in directory.iterdir()
        if p.is_file() and p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}
        and not p.name.endswith(".webp")
    )
    if not files:
        files = sorted(p for p in directory.iterdir() if p.is_file() and p.suffix.lower() == ".webp")
    return files


def save_webp(source: Path, target: Path) -> tuple[int, int]:
    with Image.open(source) as image:
        image = image.convert("RGB")
        image.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
        quality = 84
        while True:
            image.save(target, "WEBP", quality=quality, method=6)
            if target.stat().st_size <= 250_000 or quality <= 52:
                break
            quality -= 4
        return image.width, image.height


def main() -> None:
    generated: dict[str, list[tuple[str, str, int, int]]] = {}
    for slug, alt_prefix in PROJECTS.items():
        directory = PUBLIC / slug
        sources = source_files(directory)
        if len(sources) < 8:
            raise SystemExit(f"{slug}: expected at least 8 source images, found {len(sources)}")
        records: list[tuple[str, str, int, int]] = []
        for index, source in enumerate(sources, start=1):
            target = directory / f"{index:02d}.webp"
            width, height = save_webp(source, target)
            records.append((f"/projects/{slug}/{index:02d}.webp", f"{alt_prefix} — view {index}", width, height))
        generated[slug] = records

    block: list[str] = []
    for slug, records in generated.items():
        variable = {
            "flat-301": "flatImages",
            "gadia-nivas": "gadiaImages",
            "revive-25": "reviveImages",
            "mr-uma": "umaImages",
            "mr-pottel-great-meat-mate": "pottelImages",
        }[slug]
        block.append(f"const {variable}: GalleryImageRecord[] = [")
        for src, alt, width, height in records:
            block.append(f"  {{ src: '{src}', alt: '{alt}', width: {width}, height: {height} }},")
        block.append("];\n")

    data = DATA.read_text()
    start = data.index("const imageDimensions")
    end = data.index("function record", start)
    DATA.write_text(data[:start] + "\n".join(block) + "\n" + data[end:])

    for slug, records in generated.items():
        for src, _, width, height in records:
            size = (ROOT / "public" / src.lstrip("/")).stat().st_size
            if size > 250_000:
                raise SystemExit(f"{src}: {size} bytes exceeds 250KB")
            print(f"{src}: {width}x{height}, {size} bytes")


if __name__ == "__main__":
    main()
