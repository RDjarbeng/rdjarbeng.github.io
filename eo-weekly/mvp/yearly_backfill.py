"""MVP: one dry-season Sentinel-2 median composite per year over the full Offin AOI,
classified with the week-01 thresholds (water / bare / veg). Outputs a yearly area
chart and a first-vs-last before/after map. Unvalidated: no labels. Built-up land (ESA WorldCover
2021, class 50) is excluded from the bare count; `bare_ha_raw` keeps the unmasked number.

Run: python eo-weekly/mvp/yearly_backfill.py   (outputs in eo-weekly/mvp/output/)
"""
import json, os, sys, time
from pathlib import Path
import numpy as np, pandas as pd
import pystac_client, planetary_computer, rasterio
from rasterio.warp import transform_bounds
from rasterio.windows import from_bounds
from rasterio.enums import Resampling

AOI = (-1.84, 5.90, -1.72, 6.02)
YEARS = [int(y) for y in os.environ["EO_YEARS"].split(",")] if "EO_YEARS" in os.environ else range(2017, 2027)
# dry season = Nov of previous year to Mar of this year
MAX_SCENES = 8
RES_M = 20                           # read at 20 m to keep it fast
BAD_SCL = [0, 1, 3, 8, 9, 10]
BANDS = {"blue": "B02", "green": "B03", "red": "B04", "nir": "B08", "swir1": "B11", "scl": "SCL"}
OUT = Path(os.environ.get("EO_OUT", Path(__file__).parent / "output"))
OUT.mkdir(parents=True, exist_ok=True)

cat = pystac_client.Client.open("https://planetarycomputer.microsoft.com/api/stac/v1",
                                modifier=planetary_computer.sign_inplace)

GRID = {}   # transform and CRS of the composite grid, set on the first read

def read(href, shape=None, tries=3):
    for i in range(tries):   # Planetary Computer reads fail now and then; retry before skipping a scene
        try:
            return _read(href, shape)
        except rasterio.errors.RasterioIOError:
            if i == tries - 1:
                raise
            time.sleep(5 * (i + 1))

def _read(href, shape=None):
    with rasterio.open(href) as src:
        b = transform_bounds("EPSG:4326", src.crs, *AOI)
        win = from_bounds(*b, transform=src.transform).round_offsets().round_lengths()
        if shape is None:
            shape = (int(win.height * src.res[1] / RES_M), int(win.width * src.res[0] / RES_M))
        if not GRID:
            t = src.window_transform(win)
            GRID.update(crs=src.crs, transform=t * t.scale(win.width / shape[1], win.height / shape[0]))
        return src.read(1, window=win, out_shape=shape, resampling=Resampling.nearest), shape

def builtup_mask(shape):
    """ESA WorldCover 2021 built-up (class 50) on the composite grid; the AOI spans two 3-degree tiles."""
    from rasterio.warp import reproject
    out = np.zeros(shape, "uint8")
    for it in cat.search(collections=["esa-worldcover"], bbox=AOI, datetime="2021-01-01/2021-12-31").items():
        dst = np.zeros(shape, "uint8")
        with rasterio.open(it.assets["map"].href) as src:
            b = transform_bounds(GRID["crs"], src.crs, *rasterio.transform.array_bounds(*shape, GRID["transform"]))
            win = from_bounds(*b, transform=src.transform).round_offsets().round_lengths()
            arr = src.read(1, window=win, boundless=True, fill_value=0)
            reproject(arr, dst, src_transform=src.window_transform(win), src_crs=src.crs,
                      dst_transform=GRID["transform"], dst_crs=GRID["crs"], resampling=Resampling.nearest)
        out = np.maximum(out, dst)
    return out == 50

rows, maps, shape, town = [], {}, None, None
for y in YEARS:
    items = list(cat.search(collections=["sentinel-2-l2a"], bbox=AOI,
                            datetime=f"{y-1}-11-01/{y}-03-31",
                            query={"eo:cloud_cover": {"lt": 60}}).items())
    items = sorted(items, key=lambda i: i.properties["eo:cloud_cover"])[:MAX_SCENES]
    stacks = {k: [] for k in ["blue", "green", "red", "nir", "swir1"]}
    used = 0
    for it in items:
        try:
            scl, shape = read(it.assets["SCL"].href, shape)
            valid = ~np.isin(scl, BAD_SCL)
            if valid.mean() < 0.2:
                continue
            off = -1000 if float(it.properties.get("s2:processing_baseline", "0")) >= 4.0 else 0
            for k in stacks:
                arr, _ = read(it.assets[BANDS[k]].href, shape)
                r = np.clip((arr.astype("float32") + off) / 1e4, 0, 1)
                r[~valid] = np.nan
                stacks[k].append(r)
            used += 1
        except Exception as e:  # tiles that don't cover the AOI etc.
            print("  skip", it.id, type(e).__name__, file=sys.stderr)
    if used == 0:
        print(y, "no usable scenes"); continue
    with np.errstate(all="ignore"):
        m = {k: np.nanmedian(np.stack(v), axis=0) for k, v in stacks.items()}
    ok = ~np.isnan(m["red"])
    eps = 1e-6
    ndvi = (m["nir"] - m["red"]) / (m["nir"] + m["red"] + eps)
    mndwi = (m["green"] - m["swir1"]) / (m["green"] + m["swir1"] + eps)
    bsi = (m["swir1"] + m["red"] - m["nir"]) / (m["swir1"] + m["red"] + m["nir"] + eps)
    cls = np.full(ok.shape, 3, "uint8")
    water = mndwi > 0
    cls[water] = 1
    cls[(~water) & (ndvi < 0.25) & (bsi > 0)] = 2
    cls[~ok] = 0
    if town is None:
        town = builtup_mask(cls.shape)
        print(f"built-up mask: {town.mean():.1%} of AOI", flush=True)
    px_ha = RES_M * RES_M / 1e4
    rows.append({"year": y, "scenes_used": used, "valid_frac": round(float(ok.mean()), 3),
                 "water_ha": round(float((cls == 1).sum() * px_ha), 1),
                 "bare_ha": round(float(((cls == 2) & ~town).sum() * px_ha), 1),
                 "bare_ha_raw": round(float((cls == 2).sum() * px_ha), 1)})
    maps[y] = (m, cls)
    if os.environ.get("EO_SAVE_RASTERS"):   # composites and classes for cross-checks (eo-weekly/mvp/crosscheck.py)
        t = GRID["transform"]
        np.savez_compressed(OUT / f"composite_{y}.npz", cls=cls, town=town,
                            **{k: m[k].astype("float32") for k in ["blue", "green", "red", "nir", "swir1"]},
                            transform=np.array([t.a, t.b, t.c, t.d, t.e, t.f]), crs=str(GRID["crs"]))
    print(rows[-1], flush=True)

df = pd.DataFrame(rows)
df.to_csv(OUT / "yearly_areas.csv", index=False)

import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import ListedColormap

fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(df.year, df.bare_ha, "o-", color="#c8783c", label="bare ground / pits, town excluded (ha)")
ax.plot(df.year, df.water_ha, "o-", color="#2b7bba", label="water / ponds (ha)")
ax.set_title("Offin River near Dunkwa, dry-season Sentinel-2 composites (unvalidated)")
ax.set_ylabel("hectares in 13 x 13 km AOI"); ax.legend(); ax.grid(alpha=.3)
fig.savefig(OUT / "yearly_areas.png", dpi=110, bbox_inches="tight")

y0, y1 = min(maps), max(maps)
cmap = ListedColormap(["#222222", "#2b7bba", "#c8783c", "#4a9a4a"])
fig, ax = plt.subplots(2, 2, figsize=(10, 10))
for col, y in enumerate([y0, y1]):
    m, cls = maps[y]
    rgb = np.nan_to_num(np.dstack([m["red"], m["green"], m["blue"]]))
    rgb = np.clip(rgb / np.percentile(rgb[rgb > 0], 98), 0, 1)
    ax[0, col].imshow(rgb); ax[0, col].set_title(f"{y} dry season, true colour")
    show = cls.copy(); show[town & (cls == 2)] = 3   # town drawn as other, matching the count
    ax[1, col].imshow(show, cmap=cmap, vmin=0, vmax=3, interpolation="nearest")
    ax[1, col].set_title(f"{y}: water (blue), bare/pits (orange)")
for a in ax.flat: a.axis("off")
fig.savefig(OUT / "before_after.png", dpi=90, bbox_inches="tight")
print(df.to_string(index=False))
