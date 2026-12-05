#!/usr/bin/env python3
"""Convert and resize a sprite to an exact RGBA PNG size."""
from __future__ import annotations

import argparse
from pathlib import Path
from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--width", type=int, required=True)
    parser.add_argument("--height", type=int, required=True)
    args = parser.parse_args()

    if args.width <= 0 or args.height <= 0:
        raise SystemExit("width and height must be positive")
    if args.output.suffix.lower() != ".png":
        raise SystemExit("output must use the .png extension")

    image = Image.open(args.input).convert("RGBA")
    image = image.resize((args.width, args.height), Image.Resampling.LANCZOS)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    image.save(args.output, "PNG", optimize=True)
    print(f"saved {args.output} ({args.width}x{args.height}, RGBA)")


if __name__ == "__main__":
    main()
