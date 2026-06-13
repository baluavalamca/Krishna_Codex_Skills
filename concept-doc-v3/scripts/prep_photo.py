"""
prep_photo.py — Background-remove + crop a real photo for use as the author headshot.

Usage:
    python3 prep_photo.py input.jpg output.png

If `rembg` is installed, the background is removed via U2-Net.
Otherwise, the script falls back to a simple flood-fill threshold removal
that works well for photos shot against a clean white background.

The result is a transparent PNG with the head + shoulders fitting a
~360×460 box — drop into assets/portrait.png.
"""
from __future__ import annotations
import sys
from pathlib import Path

def with_rembg(in_path: Path, out_path: Path) -> bool:
    try:
        from rembg import remove
        from PIL import Image
    except ImportError:
        return False
    inp = Image.open(in_path).convert("RGBA")
    out = remove(inp)
    out = trim_transparent(out)
    out = fit_into(out, 360, 460)
    out.save(out_path, "PNG")
    return True

def with_pil_threshold(in_path: Path, out_path: Path) -> None:
    """Fallback: remove near-white background via simple threshold."""
    from PIL import Image
    img = Image.open(in_path).convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if r > 230 and g > 230 and b > 230:
                px[x, y] = (255, 255, 255, 0)
    img = trim_transparent(img)
    img = fit_into(img, 360, 460)
    img.save(out_path, "PNG")

def trim_transparent(img):
    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img

def fit_into(img, target_w, target_h):
    from PIL import Image
    w, h = img.size
    scale = min(target_w / w, target_h / h)
    nw, nh = int(w * scale), int(h * scale)
    img = img.resize((nw, nh), Image.LANCZOS)
    canvas = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    canvas.paste(img, ((target_w - nw)//2, target_h - nh), img)
    return canvas

def main():
    if len(sys.argv) != 3:
        print("usage: prep_photo.py input.jpg output.png"); sys.exit(2)
    inp = Path(sys.argv[1]); out = Path(sys.argv[2])
    if not inp.exists():
        print(f"input not found: {inp}"); sys.exit(1)
    if with_rembg(inp, out):
        print(f"OK (rembg) -> {out}  ({out.stat().st_size//1024} KB)")
    else:
        with_pil_threshold(inp, out)
        print(f"OK (white-threshold fallback) -> {out}  ({out.stat().st_size//1024} KB)")
        print("Tip: pip install rembg pillow  for high-quality background removal.")

if __name__ == "__main__":
    main()
