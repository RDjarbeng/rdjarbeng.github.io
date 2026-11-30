"""Figure for the PM2.5 explainer: author avatar wearing a respirator, plus particle sizes to scale.

Sizes come from the post (EPA): hair about 70 um, PM10 up to 10 um, PM2.5 up to 2.5 um.
Palette: Muted Primaries (Terracotta #b84d43, Slate Ink #2d4763, Ochre Gold #cfa14a) plus black/white.

    python scripts/diagrams/pm25_mask_figure.py
"""
import os, math
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
SRC = os.path.join(ROOT, "assets", "images", "rd", "rd_avatars_looking_generic_n95_mask.jpg")
OUT = os.path.join(ROOT, "assets", "images", "posts", "pm25", "pm25-avatar-mask-particle-sizes.jpg")
PAPER, INK, INK2 = "#f4f1e6", "#141414", "#57514a"
SLATE, TERRA, OCHRE = "#2d4763", "#b84d43", "#cfa14a"
S = 3  # supersampling
W, H = 1280, 600

def font(size, bold=False):
    for p in (r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
              r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf"):
        if os.path.exists(p):
            return ImageFont.truetype(p, size * S)
    return ImageFont.load_default()

img = Image.new("RGB", (W * S, H * S), PAPER)
d = ImageDraw.Draw(img)

# ---- left: avatar already wearing an N95 (edited with Antigravity), head and shoulders crop
src = Image.open(SRC).convert("RGB")
CX0, CY0, CX1, CY1 = 600, 20, 1211, 692
crop = src.crop((CX0, CY0, CX1, CY1))
PW, PH = 520, 572            # panel size
PX, PY = 40, 14
k = PH / crop.height
crop = crop.resize((round(PW * S), round(PH * S)), Image.LANCZOS)
panel = Image.new("RGB", (PW * S, PH * S), "#ffffff")
panel.paste(crop, (0, 0))

# rounded corners
mask = Image.new("L", panel.size, 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, panel.width - 1, panel.height - 1], radius=22 * S, fill=255)
img.paste(panel, (PX * S, PY * S), mask)
d.rounded_rectangle([PX * S, PY * S, (PX + PW) * S, (PY + PH) * S], radius=22 * S, outline=INK, width=3 * S)

# ---- right: particles to scale (diameters, 3 px per micrometre)
UM = 3.0
RX = 640
d.text((RX * S, 24 * S), "Particle widths, drawn to scale", font=font(26, True), fill=INK)
rows = [("Human hair", "about 70 µm", 70, INK2, "#ffffff"),
        ("PM10", "10 µm or smaller", 10, SLATE, SLATE),
        ("PM2.5", "2.5 µm or smaller", 2.5, TERRA, TERRA)]
y = 84
for name, sub, um, col, fill in rows:
    dia = um * UM
    lx = RX + 215 - dia / 2      # circle centred in a 215 px column
    cyy = y + max(dia, 30) / 2
    d.ellipse([(lx) * S, (cyy - dia / 2) * S, (lx + dia) * S, (cyy + dia / 2) * S], fill=fill, outline=col, width=max(2, round(3 * S)) if um > 20 else 0)
    tx = RX + 360
    d.text((tx * S, (cyy - 30) * S), name, font=font(28, True), fill=INK)
    d.text((tx * S, (cyy + 6) * S), sub, font=font(22), fill=INK)
    y += max(dia, 30) + 56
    if um == 70:
        y += 8
# scale bar note
d.text((RX * S, (H - 78) * S), "Hair is about 28 times wider than the", font=font(20), fill=INK)
d.text((RX * S, (H - 52) * S), "largest PM2.5 particle (70 ÷ 2.5).", font=font(20), fill=INK)
# watermark
wf = font(18, True)
t = "rdjarbeng.com"
tw = d.textlength(t, font=wf)
d.text((W * S - 24 * S - tw, (H - 36) * S), t, font=wf, fill=INK2)

out = img.resize((W, H), Image.LANCZOS)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
q = 90
while True:
    out.save(OUT, "JPEG", quality=q, optimize=True)
    if os.path.getsize(OUT) < 290_000 or q <= 60:
        break
    q -= 5
print(OUT, os.path.getsize(OUT), "bytes, quality", q)
