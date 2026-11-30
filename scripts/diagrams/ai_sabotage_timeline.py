"""Timeline for the AI-sabotage post: events taken from the post's own text.

    python scripts/diagrams/ai_sabotage_timeline.py
    node scripts/diagrams/svg_to_jpg.js scripts/diagrams/out/ai_sabotage_timeline.svg assets/images/posts/ai-sabotage/timeline.jpg --width 1280 --height 540
"""
import os

PAPER, INK = "#f4f1e6", "#141414"
D, M, L = "#2d4763", "#b84d43", "#cfa14a"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
W, H = 1280, 540

EVENTS = [
    ("9 JUN 2026", ["Fable 5 released", "System card describes", "hidden limits on", "frontier LLM work"], D),
    ("ABOUT 11 JUN 2026", ["Anthropic reverses", "and makes the", "safeguards visible"], L),
    ("19 NOV 2026", ["ANT IPO", "Anthropic lists on", "the Nasdaq"], D),
    ("27 TO 29 NOV 2026", ["Developers report", "sabotage, and it", "trends"], M),
    ("28 NOV 2026", ["Anthropic denies it", "(TechCrunch)"], L),
]


def build():
    cw, gap, x0 = 214, 24, 57
    axis_y = 190
    parts = [f'<rect width="{W}" height="{H}" fill="{PAPER}"/>',
             f'<text x="40" y="62" font-family="\'Arial Black\', Impact, sans-serif" font-size="34" font-weight="900" fill="{INK}">THE CLAUDE SABOTAGE STORY, IN ORDER</text>',
             f'<line x1="40" y1="{axis_y}" x2="{W - 40}" y2="{axis_y}" stroke="{INK}" stroke-width="6"/>']
    for i, (date, lines, col) in enumerate(EVENTS):
        x = x0 + i * (cw + gap)
        cx = x + cw / 2
        parts.append(f'<line x1="{cx}" y1="{axis_y}" x2="{cx}" y2="226" stroke="{INK}" stroke-width="4"/>')
        parts.append(f'<circle cx="{cx}" cy="{axis_y}" r="15" fill="{col}" stroke="{INK}" stroke-width="4"/>')
        parts.append(f'<rect x="{x}" y="226" width="{cw}" height="250" rx="12" fill="{PAPER}" stroke="{INK}" stroke-width="4"/>')
        parts.append(f'<rect x="{x}" y="226" width="{cw}" height="56" rx="12" fill="{col}" stroke="{INK}" stroke-width="4"/>')
        parts.append(f'<rect x="{x + 2}" y="262" width="{cw - 4}" height="20" fill="{col}"/><line x1="{x}" y1="282" x2="{x + cw}" y2="282" stroke="{INK}" stroke-width="4"/>')
        fill = PAPER if col in (D, M) else INK
        parts.append(f'<text x="{cx}" y="262" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="{fill}" text-anchor="middle">{date}</text>')
        for j, ln in enumerate(lines):
            parts.append(f'<text x="{x + 14}" y="{326 + j * 32}" font-family="Arial, sans-serif" font-size="17.5" font-weight="{700 if j == 0 else 500}" fill="{INK}">{ln}</text>')
    # break marker between June and November
    bx = x0 + 2 * (cw + gap) - gap / 2
    parts.append(f'<rect x="{bx - 14}" y="{axis_y - 16}" width="28" height="32" fill="{PAPER}"/>'
                 f'<path d="M{bx - 8} {axis_y - 18} l-6 36 M{bx + 8} {axis_y - 18} l-6 36" stroke="{INK}" stroke-width="4" fill="none"/>')
    parts.append(f'<text x="{bx}" y="{axis_y - 28}" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="{INK}" text-anchor="middle">5 MONTHS LATER</text>')
    parts.append(f'<text x="{W / 2}" y="518" font-family="Arial, sans-serif" font-size="16" font-weight="600" fill="{INK}" text-anchor="middle">rdjarbeng.com</text>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">\n  '
            + "\n  ".join(parts) + "\n</svg>\n")


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "ai_sabotage_timeline.svg"), "w", encoding="utf-8", newline="\n") as f:
        f.write(build())
    print("ok")
