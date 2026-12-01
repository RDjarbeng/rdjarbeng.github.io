"""Cross-checks for the yearly backfill (needs composites saved with EO_SAVE_RASTERS=1).

1. Overlay Galamsey Tracker patches (points + area, from its open places.csv) on our
   2025 -> 2026 bare-ground change. The Tracker publishes points, not outlines, so each
   patch becomes a circle of the same area plus a 20 m margin. Approximate by design.
2. Chips of the largest new-bare areas that fall outside every Tracker circle.
3. Chips of random bare pixels (outside town) for chosen years, for a by-eye
   false-positive check.

Run: python eo-weekly/mvp/crosscheck.py <composites_dir> <tracker_places.csv> <out_dir>
"""
import sys
from pathlib import Path
import numpy as np, pandas as pd
from pyproj import Transformer
from scipy import ndimage
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt

COMP, PLACES, OUT = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
OUT.mkdir(parents=True, exist_ok=True)
AOI = (-1.84, 5.90, -1.72, 6.02)
PX = 20.0
rng = np.random.default_rng(20261201)

def load(y):
    z = np.load(COMP / f"composite_{y}.npz")
    return {k: z[k] for k in z.files}

def rgb(c, r0, r1, c0, c1):
    im = np.dstack([c["red"], c["green"], c["blue"]])[r0:r1, c0:c1]
    im = np.nan_to_num(im)
    return np.clip(im / 0.18, 0, 1)   # fixed stretch so years are comparable

c25, c26 = load(2025), load(2026)
t = c26["transform"]   # a, b, c, d, e, f
town = c26["town"].astype(bool)
H, W = c26["cls"].shape
bare25, bare26 = c25["cls"] == 2, c26["cls"] == 2
valid = (c25["cls"] > 0) & (c26["cls"] > 0)
new_bare = bare26 & ~bare25 & ~town & valid

# ---- 1. Tracker overlay ----
p = pd.read_csv(PLACES, parse_dates=["first_seen"])
p = p[p.lon.between(AOI[0], AOI[2]) & p.lat.between(AOI[1], AOI[3])].copy()
to_utm = Transformer.from_crs("EPSG:4326", str(c26["crs"]), always_xy=True)
x, y = to_utm.transform(p.lon.values, p.lat.values)
p["col"] = (x - t[2]) / t[0]
p["row"] = (y - t[5]) / t[4]
p["r_px"] = (np.sqrt(p.ha * 1e4 / np.pi) + 20) / PX
rr, cc = np.mgrid[0:H, 0:W]
in_any = np.zeros((H, W), bool)
rows = []
for _, q in p.iterrows():
    disk = (rr - q.row) ** 2 + (cc - q.col) ** 2 <= q.r_px ** 2
    in_any |= disk
    n = disk.sum()
    rows.append({"id": q.id, "ha": q.ha, "first_seen": q.first_seen.date(), "licence": q.licence,
                 "bare26_share": round(float((bare26 & disk).sum() / n), 3),
                 "new_bare_share": round(float((new_bare & disk).sum() / n), 3)})
r = pd.DataFrame(rows)
in_window = r.first_seen <= pd.Timestamp("2026-03-31").date()
ha = PX * PX / 1e4
summary = {
    "tracker_patches_in_aoi": len(r),
    "patches_first_seen_by_31_Mar_2026": int(in_window.sum()),
    "caught_bare26_ge_25pct (window)": int((r[in_window].bare26_share >= 0.25).sum()),
    "caught_any_bare26 (window)": int((r[in_window].bare26_share > 0).sum()),
    "caught_new_bare_ge_10pct (window)": int((r[in_window].new_bare_share >= 0.10).sum()),
    "new_bare_ha_total": round(float(new_bare.sum() * ha), 1),
    "new_bare_ha_inside_tracker_circles": round(float((new_bare & in_any).sum() * ha), 1),
    "new_bare_ha_outside": round(float((new_bare & ~in_any).sum() * ha), 1),
}
summary["new_bare_share_outside"] = round(summary["new_bare_ha_outside"] / max(summary["new_bare_ha_total"], 1e-9), 3)
# net change is gross gain minus losses; report both so the yearly chart can be reconciled
summary["bare_lost_ha"] = round(float((bare25 & ~bare26 & ~town & valid).sum() * ha), 1)
r.to_csv(OUT / "tracker_overlay_patches.csv", index=False)
pd.Series(summary).to_csv(OUT / "tracker_overlay_summary.csv", header=["value"])
print(pd.Series(summary).to_string())

# ---- 2. Largest new-bare blobs outside the Tracker circles ----
lab, n = ndimage.label(new_bare & ~in_any)
sizes = ndimage.sum(np.ones_like(lab), lab, index=range(1, n + 1))
top = np.argsort(sizes)[::-1][:8] + 1
fig, ax = plt.subplots(len(top), 2, figsize=(6, 3 * len(top)))
blob_rows = []
for i, k in enumerate(top):
    rs, cs = np.where(lab == k)
    rc, ccc = int(rs.mean()), int(cs.mean())
    h = 30   # 30 px = 600 m each side of centre
    r0, r1, c0, c1 = max(rc - h, 0), min(rc + h, H), max(ccc - h, 0), min(ccc + h, W)
    lon, lat = Transformer.from_crs(str(c26["crs"]), "EPSG:4326", always_xy=True).transform(t[2] + ccc * t[0], t[5] + rc * t[4])
    blob_rows.append({"blob": i + 1, "ha": round(float(sizes[k - 1] * ha), 2), "lat": round(lat, 5), "lon": round(lon, 5)})
    for j, (c, yy) in enumerate([(c25, 2025), (c26, 2026)]):
        ax[i, j].imshow(rgb(c, r0, r1, c0, c1))
        m = (lab[r0:r1, c0:c1] == k)
        ax[i, j].contour(m, levels=[0.5], colors="yellow", linewidths=0.8)
        ax[i, j].set_title(f"blob {i+1} ({blob_rows[-1]['ha']} ha) {yy}", fontsize=8); ax[i, j].axis("off")
fig.savefig(OUT / "outside_tracker_blobs.png", dpi=90, bbox_inches="tight")
pd.DataFrame(blob_rows).to_csv(OUT / "outside_tracker_blobs.csv", index=False)

# ---- 3. Random bare pixels for the by-eye check ----
for yr in [int(a) for a in (sys.argv[4].split(",") if len(sys.argv) > 4 else ["2017", "2021", "2026"])]:
    c = load(yr)
    cand = np.argwhere((c["cls"] == 2) & ~c["town"].astype(bool))
    pick = cand[rng.choice(len(cand), size=min(15, len(cand)), replace=False)]
    fig, ax = plt.subplots(3, 5, figsize=(15, 9.5))
    pts = []
    for i, (rw, cl) in enumerate(pick):
        h = 15   # 600 m window
        r0, r1, c0, c1 = max(rw - h, 0), min(rw + h, H), max(cl - h, 0), min(cl + h, W)
        a = ax.flat[i]
        a.imshow(rgb(c, r0, r1, c0, c1))
        a.plot(cl - c0, rw - r0, marker="s", ms=9, mfc="none", mec="red", mew=1.5)
        a.set_title(f"{yr} #{i+1}", fontsize=9); a.axis("off")
        pts.append({"year": yr, "n": i + 1, "row": int(rw), "col": int(cl)})
    fig.suptitle(f"{yr}: 15 random 'bare' pixels outside town (red square = the 20 m pixel, window 600 m)")
    fig.savefig(OUT / f"random_bare_{yr}.png", dpi=80, bbox_inches="tight")
    pd.DataFrame(pts).to_csv(OUT / f"random_bare_{yr}.csv", index=False)
print("wrote", OUT)
