#!/usr/bin/env python3
"""Normalize generated item sheets to the runtime 5x2 / 256px grid contract."""

from pathlib import Path
import argparse
from PIL import Image


TARGET_SIZE = (1280, 512)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("paths", nargs="+", type=Path)
    args = parser.parse_args()

    for path in args.paths:
        with Image.open(path).convert("RGBA") as image:
            if image.size == TARGET_SIZE:
                print(f"already normalized: {path}")
                continue
            image.resize(TARGET_SIZE, Image.Resampling.LANCZOS).save(path)
            print(f"normalized: {path} {image.size} -> {TARGET_SIZE}")


if __name__ == "__main__":
    main()
