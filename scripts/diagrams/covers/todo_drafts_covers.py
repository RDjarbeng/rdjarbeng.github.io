"""Covers for the eight 28 Nov 2026 drafts that had no image.

Follows .agent/workflows/generate-cover-image.md: 1280x720, cream background, all text #141414
(headline, hook, watermark), one site palette per cover, flat illustration, no other text.

    python scripts/diagrams/covers/todo_drafts_covers.py
    node scripts/diagrams/svg_to_jpg.js scripts/diagrams/covers/<name>.svg assets/images/posts/covers/<name>_cover.jpg
"""
import os

PAPER, INK = "#f4f1e6", "#141414"
D, M, L = "#000", "#000", "#000"  # dark, mid, light roles; set per cover from PALETTES
OUT = os.path.dirname(os.path.abspath(__file__))


def stroke(w=3):
    return f'stroke="{INK}" stroke-width="{w}"'


def ground(y=610):
    return f'<rect x="120" y="{y}" width="1040" height="8" rx="4" fill="{INK}"/>'


def arrow(x1, y, x2):
    return (f'<line x1="{x1}" y1="{y}" x2="{x2 - 14}" y2="{y}" {stroke(5)}/>'
            f'<path d="M{x2} {y} L{x2 - 20} {y - 12} L{x2 - 20} {y + 12} Z" fill="{INK}"/>')


def art_beneficiation():
    rocks = "".join(f'<polygon points="{pts}" fill="{c}" {stroke()}/>' for pts, c in [
        ("200,610 235,540 290,525 330,570 320,610", M), ("290,610 320,520 380,500 430,550 420,610", D),
        ("240,545 270,490 320,485 340,530 300,545", L)])
    barrier = (f'<rect x="545" y="470" width="14" height="140" fill="{INK}"/><rect x="665" y="470" width="14" height="140" fill="{INK}"/>'
               f'<rect x="545" y="500" width="134" height="40" fill="{L}" {stroke(4)}/>'
               + "".join(f'<polygon points="{556 + i * 36},500 {576 + i * 36},500 {556 + i * 36 + 20},540 {556 + i * 36},540" fill="{INK}"/>'
                         for i in range(0, 3)))
    plant = (f'<rect x="780" y="480" width="200" height="130" fill="{D}" {stroke(4)}/>'
             f'<path d="M780 480 L830 430 V480 L880 430 V480 L930 430 V480 Z" fill="{M}" {stroke(4)}/>'
             f'<rect x="950" y="380" width="40" height="110" fill="{L}" {stroke(4)}/>'
             f'<rect x="810" y="530" width="50" height="80" fill="{PAPER}" {stroke(3)}/>')
    battery = (f'<rect x="1040" y="500" width="90" height="110" rx="8" fill="{L}" {stroke(4)}/>'
               f'<rect x="1068" y="480" width="34" height="22" fill="{INK}"/>'
               f'<path d="M1092 520 L1062 566 H1086 L1078 600 L1110 548 H1086 Z" fill="{INK}"/>')
    return rocks + barrier + plant + battery + arrow(330, 440, 520) + ground()


def art_nines():
    rack = f'<rect x="230" y="320" width="300" height="290" rx="10" fill="{D}" {stroke(4)}/>'
    for i in range(3):
        y = 340 + i * 90
        rack += (f'<rect x="250" y="{y}" width="260" height="72" rx="6" fill="{M}" {stroke(3)}/>'
                 f'<circle cx="285" cy="{y + 36}" r="12" fill="{L}" {stroke(3)}/>'
                 f'<rect x="325" y="{y + 28}" width="150" height="16" rx="4" fill="{PAPER}"/>')
    cx, cy, r = 880, 470, 140
    clock = (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{PAPER}" {stroke(6)}/>'
             f'<path d="M{cx} {cy} L{cx} {cy - r + 6} A{r - 6} {r - 6} 0 0 1 {cx + 38} {cy - r + 12} Z" fill="{L}" {stroke(3)}/>'
             f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy - 100}" {stroke(7)}/>'
             f'<line x1="{cx}" y1="{cy}" x2="{cx + 60}" y2="{cy + 34}" {stroke(7)}/>'
             f'<circle cx="{cx}" cy="{cy}" r="10" fill="{INK}"/>'
             + "".join(f'<line x1="{cx}" y1="{cy - r + 10}" x2="{cx}" y2="{cy - r + 26}" {stroke(4)} transform="rotate({a} {cx} {cy})"/>' for a in range(0, 360, 90)))
    return rack + clock + ground()


def art_power_laws():
    heights = [300, 120, 70, 48, 34, 26, 20, 15, 12, 9, 7]
    out = []
    for i, h in enumerate(heights):
        out.append(f'<rect x="{200 + i * 82}" y="{610 - h}" width="64" height="{h}" fill="{L if i == 0 else (M if i < 3 else D)}" {stroke(3)}/>')
    return "".join(out) + ground()


def art_system_design():
    person = (f'<circle cx="190" cy="430" r="28" fill="{M}" {stroke(4)}/>'
              f'<path d="M140 520 Q190 440 240 520 Z" fill="{M}" {stroke(4)}/>')
    boxes, arrows = "", f'<line x1="240" y1="472" x2="300" y2="472" {stroke(5)}/>'
    for i in range(6):
        x = 300 + i * 115
        boxes += f'<rect x="{x}" y="430" width="84" height="84" rx="8" fill="{[L, M][i % 2]}" {stroke(4)}/>'
        arrows += f'<line x1="{x + 84}" y1="472" x2="{x + 115}" y2="472" {stroke(5)}/>'
    marks = "".join(f'<circle cx="{342 + i * 115}" cy="472" r="{8 + (i % 3) * 5}" fill="{INK}"/>' for i in range(6))
    db = (f'<rect x="1040" y="410" width="110" height="130" fill="{D}" {stroke(4)}/>'
          f'<ellipse cx="1095" cy="540" rx="55" ry="18" fill="{D}" {stroke(4)}/>'
          f'<ellipse cx="1095" cy="410" rx="55" ry="18" fill="{L}" {stroke(4)}/>'
          f'<path d="M1040 460 Q1095 485 1150 460 M1040 500 Q1095 525 1150 500" fill="none" stroke="{PAPER}" stroke-width="4"/>')
    return person + arrows + boxes + marks + db + ground()


def art_comesa():
    circles = "".join(f'<circle cx="{x}" cy="{y}" r="112" fill="{c}" fill-opacity="0.3" stroke="{c}" stroke-width="7"/>'
                      for x, y, c in [(555, 440, D), (725, 440, M), (640, 548, L)])
    crate = (f'<rect x="608" y="460" width="64" height="52" fill="{PAPER}" {stroke(4)}/>'
             f'<line x1="608" y1="486" x2="672" y2="486" {stroke(3)}/><line x1="640" y1="460" x2="640" y2="512" {stroke(3)}/>')
    return circles + crate


def art_galamsey():
    trees = "".join(f'<path d="M{x} 420 L{x + 32} 540 L{x - 32} 540 Z" fill="{D if i % 2 else M}" {stroke()}/>'
                    f'<rect x="{x - 4}" y="540" width="8" height="30" fill="{INK}"/>'
                    for i, x in enumerate(range(190, 560, 70)))
    land = f'<rect x="120" y="450" width="1040" height="160" fill="{M}" {stroke(3)}/>'
    pits = "".join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="34" fill="{L}" {stroke(4)}/>'
                   f'<ellipse cx="{x}" cy="{y + 6}" rx="{rx - 26}" ry="18" fill="{D}"/>'
                   for x, y, rx in [(700, 470, 90), (880, 485, 100), (1040, 460, 70)])
    path = "M120 600 C320 560 420 650 640 600 S940 560 1160 604"
    river = (f'<path d="{path}" fill="none" stroke="{INK}" stroke-width="58" stroke-linecap="round"/>'
             f'<path d="{path}" fill="none" stroke="{L}" stroke-width="46" stroke-linecap="round"/>')
    return land + trees + pits + river


def art_otp():
    phone = (f'<rect x="500" y="290" width="240" height="350" rx="26" fill="{PAPER}" {stroke(6)}/>'
             f'<rect x="520" y="316" width="200" height="298" rx="10" fill="{D}"/>')
    ring = (f'<circle cx="620" cy="400" r="52" fill="none" stroke="{M}" stroke-width="16"/>'
            f'<circle cx="620" cy="400" r="52" fill="none" stroke="{L}" stroke-width="16" stroke-dasharray="245 82" transform="rotate(-90 620 400)"/>')
    slots = "".join(f'<rect x="{531 + i * 32}" y="500" width="27" height="48" rx="5" fill="{PAPER}"/>'
                    f'<circle cx="{544.5 + i * 32}" cy="524" r="6" fill="{D}"/>' for i in range(6))
    lock = (f'<path d="M875 470 V430 a50 50 0 0 1 100 0 V470" fill="none" {stroke(14)}/>'
            f'<rect x="845" y="466" width="160" height="130" rx="14" fill="{L}" {stroke(5)}/>'
            f'<circle cx="925" cy="520" r="14" fill="{INK}"/><rect x="919" y="526" width="12" height="38" fill="{INK}"/>')
    clock = (f'<circle cx="340" cy="470" r="80" fill="{M}" {stroke(5)}/><circle cx="340" cy="470" r="62" fill="{PAPER}" {stroke(3)}/>'
             f'<line x1="340" y1="470" x2="340" y2="422" {stroke(6)}/><line x1="340" y1="470" x2="372" y2="488" {stroke(6)}/>'
             f'<rect x="322" y="372" width="36" height="14" fill="{INK}"/>')
    return clock + f'<g transform="translate(0 -30)">' + phone + ring + slots + '</g>' + lock + ground()


def grid(x, y, n, cell, colors, gap=3):
    out = ""
    for r in range(n):
        for c in range(n):
            out += f'<rect x="{x + c * cell}" y="{y + r * cell}" width="{cell - gap}" height="{cell - gap}" fill="{colors[(r * 3 + c * 2) % len(colors)]}" {stroke(2)}/>'
    return out


def art_yuv():
    rgb = grid(180, 380, 4, 57, [D, M, L, M, L, D, L, D])
    luma = grid(600, 380, 4, 57, [D, PAPER, D, D, PAPER, PAPER, D, PAPER])
    chroma = "".join(f'<rect x="{900 + c * 114}" y="{380 + r * 114}" width="111" height="111" fill="{[M, L, L, M][r * 2 + c]}" {stroke(2)}/>'
                     for r in range(2) for c in range(2))
    plus = f'<path d="M848 480 h40 M868 460 v40" {stroke(7)}/>'
    return rgb + arrow(430, 490, 560) + luma + plus + chroma + ground()


# name -> (headline, hook, art, palette, alt text, post file stem)
COVERS = {
    "beneficiation_export_bans": (
        "DID EXPORT BANS ADD VALUE?", "ZIMBABWE LITHIUM AND INDONESIAN NICKEL: WHAT RAW EXPORT BANS ACHIEVED",
        art_beneficiation, "risograph",
        "A pile of raw rocks held back by a striped barrier, with a processing plant and a battery beyond it, under the headline 'Did export bans add value?' and the line 'Zimbabwe lithium and Indonesian nickel: what raw export bans achieved'",
        "2026-11-28-beneficiation-zimbabwe-lithium-indonesia-nickel-export-bans"),
    "availability_nines": (
        "HOW MANY NINES IS ENOUGH?", "99.9% IS 9 HOURS OF DOWNTIME A YEAR. 99.999% IS 5 MINUTES",
        art_nines, "carbon",
        "A server rack with status lights beside a clock face with a small slice marked, under the headline 'How many nines is enough?' and the line '99.9% is 9 hours of downtime a year. 99.999% is 5 minutes'",
        "2026-11-28-how-many-nines-what-99-99-percent-availability-means"),
    "power_laws_venture_capital": (
        "A FEW DEALS MAKE ALL THE RETURNS", "HORSLEY BRIDGE DATA: 6% OF DEALS PRODUCED ABOUT 60% OF RETURNS",
        art_power_laws, "primaries",
        "A bar chart with one very tall bar followed by a steep drop to many tiny bars, under the headline 'A few deals make all the returns' and the line 'Horsley Bridge data: 6% of deals produced about 60% of returns'",
        "2026-11-28-power-laws-in-venture-capital-horsley-bridge-data"),
    "system_design_tricks": (
        "SIX OLD TRICKS BEHIND BIG SYSTEMS", "CACHING, INDIRECTION, BATCHING, REDUNDANCY AND TWO MORE",
        art_system_design, "stripe",
        "A user icon connected through a chain of six boxes to a database, under the headline 'Six old tricks behind big systems' and the line 'Caching, indirection, batching, redundancy and two more'",
        "2026-11-28-the-handful-of-tricks-behind-system-design"),
    "comesa_trade_blocs": (
        "ONE SHIPMENT, THREE TRADE BLOCS", "WHICH RULES APPLY WHEN A COUNTRY IS IN SEVERAL TRADE BLOCS?",
        art_comesa, "m3",
        "Three overlapping circles with a shipping crate in the middle where they meet, under the headline 'One shipment, three trade blocs' and the line 'Which rules apply when a country is in several trade blocs?'",
        "2026-11-28-what-is-comesa"),
    "galamsey_ghana": (
        "WHAT GALAMSEY DID TO GHANA'S RIVERS", "ILLEGAL GOLD MINING HAS DAMAGED LAND AND TURNED RIVERS MUDDY",
        art_galamsey, "botanical",
        "Forest on one side, open mining pits on the other and a muddy river in front, under the headline 'What galamsey did to Ghana's rivers' and the line 'Illegal gold mining has damaged land and turned rivers muddy'",
        "2026-11-28-what-is-galamsey-illegal-gold-mining-in-ghana"),
    "otp_expiry": (
        "WHY ONE-TIME CODES EXPIRE", "A 6-DIGIT CODE HAS ONLY A MILLION GUESSES, SO IT MUST EXPIRE",
        art_otp, "carbon",
        "A phone showing six code slots and a countdown ring, with a stopwatch and a padlock, under the headline 'Why one-time codes expire' and the line 'A 6-digit code has only a million guesses, so it must expire'",
        "2026-11-28-why-do-otps-expire"),
    "video_yuv_vs_rgb": (
        "WHY VIDEO USES YUV, NOT RGB", "KEEP BRIGHTNESS IN FULL, STORE COLOR AT LOWER RESOLUTION",
        art_yuv, "risograph",
        "A fine color pixel grid, an arrow, then a fine brightness grid plus a coarse 2 by 2 color grid, under the headline 'Why video uses YUV, not RGB' and the line 'Keep brightness in full, store color at lower resolution'",
        "2026-11-28-why-video-codecs-use-yuv-not-rgb"),
}

PALETTES = {
    "botanical": ("#1b3b2b", "#3d634e", "#cbb87b"),
    "primaries": ("#2d4763", "#b84d43", "#cfa14a"),
    "risograph": ("#38233f", "#6d597a", "#d99b26"),
    "stripe": ("#0a2540", "#635bff", "#ff705a"),
    "carbon": ("#121619", "#0f62fe", "#009d9a"),
    "m3": ("#1a73e8", "#b3261e", "#f59e0b"),
}


def cover(headline, hook, art):
    words = headline.split()
    best = min(range(1, len(words)), key=lambda i: abs(len(" ".join(words[:i])) - len(" ".join(words[i:]))))
    lines = [" ".join(words[:best]), " ".join(words[best:])]
    size = max(64, min(80, int(1180 / (0.8 * max(len(l) for l in lines)))))
    tspans = "".join(f'<tspan x="640" dy="{0 if i == 0 else size + 4}">{l}</tspan>' for i, l in enumerate(lines))
    hook_y = 92 + size + 4 + 46
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
  <!-- Generated by scripts/diagrams/covers/todo_drafts_covers.py. All text #141414. -->
  <rect width="1280" height="720" fill="{PAPER}"/>
  <g fill="{INK}" font-family="'Arial Black', 'Helvetica Neue', Impact, sans-serif" text-anchor="middle">
    <text x="640" y="92" font-size="{size}" font-weight="900">{tspans}</text>
    <text x="640" y="{hook_y}" font-size="22" font-weight="700" letter-spacing="1.5" font-family="Arial, Helvetica, sans-serif">{hook}</text>
  </g>
  {art()}
  <text x="640" y="700" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="600" fill="{INK}" text-anchor="middle">rdjarbeng.com</text>
</svg>
'''


if __name__ == "__main__":
    for name, (h, k, art, pal, _alt, _post) in COVERS.items():
        D, M, L = PALETTES[pal]
        with open(os.path.join(OUT, f"{name}.svg"), "w", encoding="utf-8", newline="\n") as f:
            f.write(cover(h, k, art).replace("GHANA'S", "GHANA&apos;S"))
        print(name)
