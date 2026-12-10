"""
Extract illustrations from the reference PDF into named, trimmed WebP assets.

Usage:  python scripts/extract_assets.py scripts/source.pdf src/assets/img
"""
import sys, os
import fitz
from PIL import Image, ImageDraw, ImageFilter, ImageChops

SRC, OUT = sys.argv[1], sys.argv[2]
doc = fitz.open(SRC)

# (xref, folder/name, max_side, mode)  mode: item | bg | planet
ITEMS = [
    # Living / non-living nature (p4-5)
    (38, "nature/fox", 520, "item"), (40, "nature/fish", 520, "item"),
    (42, "nature/swallow", 520, "item"), (44, "nature/snake", 520, "item"),
    (46, "nature/butterfly", 520, "item"), (50, "nature/boy", 520, "item"),
    (52, "nature/tree", 520, "item"), (60, "nature/mushroom", 520, "item"),
    (48, "nature/storm", 520, "item"), (54, "nature/sun", 520, "item"),
    (56, "nature/mountain", 520, "item"), (58, "nature/cloud", 520, "item"),
    (64, "nature/rainbow", 520, "item"), (66, "nature/snowflake", 520, "item"),
    (68, "nature/stones", 520, "item"), (70, "nature/moon", 520, "item"),
    # Family (p5, p10)
    (72, "family/ake", 560, "item"), (74, "family/ana", 560, "item"),
    (76, "family/ini", 560, "item"), (78, "family/karyndas", 560, "item"),
    (186, "family/aje", 560, "item"), (188, "family/ata", 560, "item"),
    # Professions (p8)
    (92, "professions/teacher", 560, "item"), (94, "professions/doctor", 560, "item"),
    (96, "professions/firefighter", 560, "item"), (98, "professions/astronaut", 560, "item"),
    (100, "professions/chef", 560, "item"), (102, "professions/hairdresser", 560, "item"),
    (104, "professions/tailor", 560, "item"), (106, "professions/police", 560, "item"),
    (114, "professions/books", 420, "item"), (122, "professions/stethoscope", 420, "item"),
    (130, "professions/rocket", 420, "item"), (138, "professions/trafficlight", 420, "item"),
    (146, "professions/pot", 420, "item"), (154, "professions/sewingmachine", 420, "item"),
    (162, "professions/scissors", 420, "item"), (170, "professions/extinguisher", 420, "item"),
    # Clothing (p10)
    (190, "clothing/koilek", 620, "item"), (192, "clothing/kamzol", 620, "item"),
    (194, "clothing/shapan", 620, "item"), (196, "clothing/kimeshek", 620, "item"),
    (198, "clothing/etik", 620, "item"), (202, "clothing/borik", 620, "item"),
    # Planets (p12)
    (211, "planets/sun", 520, "planet"), (213, "planets/earth", 520, "planet"),
    (215, "planets/venus", 520, "planet"), (217, "planets/jupiter", 520, "planet"),
    (219, "planets/neptune", 520, "planet"), (221, "planets/uranus", 600, "item"),
    (223, "planets/saturn", 600, "item"), (225, "planets/mars", 520, "planet"),
    # Old tools (p15)
    (303, "tools/ertokym", 560, "item"), (305, "tools/uzengi", 560, "item"),
    (307, "tools/kamshy", 560, "item"), (309, "tools/taga", 560, "item"),
    (311, "tools/torsyk", 560, "item"), (313, "tools/urshyk", 560, "item"),
    (315, "tools/beldeu", 560, "item"), (317, "tools/kubi", 560, "item"),
    # Weather (p15-16)
    (325, "weather/ystyk", 420, "item"), (333, "weather/zhyly", 420, "item"),
    (341, "weather/zhanbyr", 420, "item"), (355, "weather/kuiyn", 420, "item"),
    (232, "weather/naizagai", 420, "item"), (240, "weather/kempirkosak", 420, "item"),
    (248, "weather/kar", 420, "item"),
    # Backgrounds / scenes
    (6, "bg/meadow_rainbow", 1920, "bg"), (23, "bg/kids", 700, "item"),
    (30, "bg/forest", 900, "bg"), (35, "bg/river", 900, "bg"),
    (180, "bg/yurt", 760, "item"), (206, "bg/space", 1920, "bg"),
    (359, "bg/meadow", 1920, "bg"), (274, "bg/ornament", 1300, "bg"),
    (254, "bg/frame", 800, "item"),
]

def load(xref):
    pix = fitz.Pixmap(doc, xref)
    if pix.alpha:
        pix = fitz.Pixmap(pix, 0)
    if pix.n > 3:
        pix = fitz.Pixmap(fitz.csRGB, pix)
    smask = doc.xref_get_key(xref, "SMask")
    if smask[0] == "xref":
        pix = fitz.Pixmap(pix, fitz.Pixmap(doc, int(smask[1].split()[0])))
    mode = "RGBA" if pix.alpha else "RGB"
    return Image.frombytes(mode, (pix.width, pix.height), pix.samples)

def trim(im, pad=6):
    a = im.split()[-1].point(lambda v: 255 if v > 20 else 0)
    box = a.getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))

def keep_largest_blob_mask(im):
    """Circle mask for planets: removes stray artifacts/backgrounds around a sphere."""
    w, h = im.size
    s = min(w, h)
    rgba = im.convert("RGBA")
    a = rgba.split()[-1]
    box = a.point(lambda v: 255 if v > 40 else 0).getbbox() or (0, 0, w, h)
    if im.mode == "RGB":  # opaque square (Mars on black): fit a circle to the frame
        box = (0, 0, w, h)
    l, t, r, b = box
    d = min(r - l, b - t)
    cx, cy = (l + r) / 2, (t + b) / 2
    mask = Image.new("L", (w * 2, h * 2), 0)
    ImageDraw.Draw(mask).ellipse(((cx - d / 2 + 2) * 2, (cy - d / 2 + 2) * 2, (cx + d / 2 - 2) * 2, (cy + d / 2 - 2) * 2), fill=255)
    mask = mask.resize((w, h), Image.LANCZOS)
    rgba.putalpha(ImageChops.multiply(a, mask))
    return rgba

def white_to_alpha(im, tol=24):
    """Flood-fill near-white background from the borders to transparent."""
    im = im.convert("RGBA")
    w, h = im.size
    key = Image.new("L", im.size, 0)
    rgb = im.convert("RGB")
    flood = rgb.copy()
    seed_col = (255, 0, 255)
    for x in range(0, w, 8):
        for y in (0, h - 1):
            if sum(flood.getpixel((x, y))) > 3 * (255 - tol):
                ImageDraw.floodfill(flood, (x, y), seed_col, thresh=tol)
    for y in range(0, h, 8):
        for x in (0, w - 1):
            if sum(flood.getpixel((x, y))) > 3 * (255 - tol):
                ImageDraw.floodfill(flood, (x, y), seed_col, thresh=tol)
    px, kp = flood.load(), key.load()
    for y in range(h):
        for x in range(w):
            kp[x, y] = 0 if px[x, y] == seed_col else 255
    key = key.filter(ImageFilter.GaussianBlur(0.8))
    im.putalpha(key)
    return im

def save(im, name, max_side, lossless_alpha=True):
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    path = os.path.join(OUT, name + ".webp")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=82, method=6)
    print(f"{name:32s} {im.size} {os.path.getsize(path)//1024} KB")

for xref, name, side, mode in ITEMS:
    im = load(xref)
    if mode == "bg":
        save(im.convert("RGB"), name, side)
        continue
    if mode == "planet":
        im = keep_largest_blob_mask(im)
    if im.mode == "RGB":
        im = white_to_alpha(im)
    save(trim(im), name, side)

# State symbols: page 7 is one flattened picture -> crop regions, remove white
sym = load(85).convert("RGB")
REGIONS = {  # pixel boxes in the 1096x782 image
    "kazakhstan/map": (20, 55, 430, 300),
    "kazakhstan/emblem": (430, 45, 670, 290),
    "kazakhstan/flag": (690, 60, 1030, 305),
    "kazakhstan/baiterek": (85, 280, 300, 740),
    "kazakhstan/yurt": (315, 385, 675, 640),
    "kazakhstan/golden_man": (730, 320, 980, 740),
}
for name, box in REGIONS.items():
    im = white_to_alpha(sym.crop(box), tol=18)
    save(trim(im), name, 620)
