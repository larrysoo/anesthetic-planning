#!/usr/bin/env python3
"""Generate the PWA icon set: a white anaesthesia face mask on teal.
Re-run after changing the mark: python3 build_icons.py"""
from PIL import Image, ImageDraw

TEAL = (13, 110, 124, 255)
INK  = (255, 255, 255, 255)

def mark(size, pad_ratio):
    s = size * 4                       # supersample, then downscale
    im = Image.new("RGBA", (s, s), TEAL)
    d = ImageDraw.Draw(im)
    w = max(3, int(s * 0.050))
    inner = s - 2 * int(s * pad_ratio)
    cx = s // 2
    top = (s - inner) // 2

    # connector collar at the top of the mask
    cw, ch = int(inner * 0.26), int(inner * 0.17)
    d.rounded_rectangle([cx - cw // 2, top, cx + cw // 2, top + ch],
                        radius=int(cw * 0.22), outline=INK, width=w)

    # mask body: narrow at the nose, wide at the chin
    bt = top + ch + int(inner * 0.04)
    bb = top + inner
    d.polygon([(cx - int(inner * 0.14), bt), (cx + int(inner * 0.14), bt),
               (cx + int(inner * 0.46), bb - int(inner * 0.26)),
               (cx + int(inner * 0.24), bb), (cx - int(inner * 0.24), bb),
               (cx - int(inner * 0.46), bb - int(inner * 0.26))],
              outline=INK, width=w)
    return im.resize((size, size), Image.LANCZOS)

for name, size, pad in [
    ("icons/icon-192.png",         192, 0.14),
    ("icons/icon-512.png",         512, 0.14),
    ("icons/icon-maskable.png",    512, 0.26),   # safe zone for Android masking
    ("icons/apple-touch-icon.png", 180, 0.14),
]:
    mark(size, pad).save(name)
    print("wrote", name)
