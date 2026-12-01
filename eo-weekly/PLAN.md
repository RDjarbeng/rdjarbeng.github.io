# EO Weekly: an open, near-continuous record of gold-mining damage on the Offin River

> **Decision box**
> - **Cost:** about 70 hours over 12 weeks (front-loaded: 6–8 h in build weeks, 2 h over the holidays). After that, about 1 h a week to keep it running.
> - **What you get by week 12:** a versioned open dataset with a DOI, an IGARSS 2027 abstract submitted, a workshop paper submitted (if a venue opens), 6 posts, and 6 named organisations that have seen the work.
> - **Biggest risks:** (1) clouds: the area gets about **14 clear Sentinel-2 views a year and none from July to September** (measured below), so radar has to do the regular work; (2) novelty: **resolved on 1 Dec, and it failed for pits** (see the update below).
> - **Calendar built for:** the research path. Section 8 says in one line what changes for industry or a business.

**Three assets:** (1) the dataset, (2) the paper, (3) people who know your work because you sent it to them. The posts are a by-product.

> **Update 1 Dec 2026, after the week-1 lit check ([LIT.md](LIT.md)).** [Galamsey Tracker](https://galamseytracker.org) already publishes an open, weekly record of land cleared for mining, built by GitHub Actions, and it covers "Dunkwa-on-Offin and the land around it". The weekly pit series in this plan would duplicate it. What it doesn't have: a consistent history before 2024, and any river sediment measure (it tried river colour and dropped it as too noisy). **Proposed pivot, waiting on Richard:**
> 1. **History:** the 2017–2026 backfill becomes the dataset's core (yearly now, every clear scene in week 3).
> 2. **River:** a calibrated sediment index becomes the research question, tested against field turbidity (PMC9793277; the Water Resources Commission). A negative result is still a paper.
> 3. **Pits:** take them from the Tracker's open `places.csv` instead of rebuilding them, and contact its maintainer first.
>
> Sections below still describe the original plan except where marked. The Sentinel-1 pit-extent work (week 2) and the RADD comparison are on hold until the pivot is agreed.

## 1. Area, task and what the data allows

**AOI `gh-offin-dunkwa`:** the Offin River corridor around Dunkwa-on-Offin, Central Region, Ghana. Bounding box `-1.84, 5.90, -1.72, 6.02` (lon/lat, about 13 x 13 km). The test window `-1.775, 5.962, -1.755, 5.975` (about 2.2 x 1.4 km) sits on a river bend with active pits on both banks ([figures/aoi-sample-2026-10-02.png](figures/aoi-sample-2026-10-02.png); full AOI: [figures/aoi-full-2026-10-02.png](figures/aoi-full-2026-10-02.png)).

**Task:** track how mining changes the land and the river: hectares of pits and bare ground, hectares of open water and ponds, and a river turbidity proxy.

**Clear-sky budget (measured, test window, 2023–2025 average, from [figures/s2-clear-fraction-sample-window-2022-2026.csv](figures/s2-clear-fraction-sample-window-2022-2026.csv)):**

| Sentinel-2 views per year | ≥ 30% clear | ≥ 60% clear | ≥ 90% clear |
|---|---|---|---|
| Total | 23 | 14 | 7 |
| Dec–Jan (best months) | ~4.7 a month | ~3.3 a month | ~2 a month |
| Jul–Sep | 0 | 0 | 0 |

So a weekly *optical* record is impossible. The design that fits the data:
- **Sentinel-1 radar** sees through cloud every 6–12 days ([GFW on Sentinel-1](https://www.globalforestwatch.org/blog/data/radd-radar-alerts)). It carries the regular record: **water and pit extent, all year**.
- **Sentinel-2** adds a sharper pit map and the **turbidity proxy**, but only on the ~14 clear days a year. Radar cannot measure turbidity, so **there is no turbidity data from June to September**. The dataset says so rather than filling the gap.
- **The pipeline runs weekly** and appends whatever new acquisitions arrived. "Weekly" describes the run, not the observations.

**Turbidity proxy:** mean red reflectance over *interior* river pixels, eroded one pixel from the bank so mixed land/water pixels don't count. On 2 Oct 2026 it was **0.29**, from 1,935 interior pixels. That is uncalibrated. Before it goes in any pitch, check it against field readings (ask the Water Resources Commission, section 7) and against one clearly clean reference water body in the same scene (week 3).

**Why this task and not the alternatives:**
- **It changes quickly.** Pits open and rivers turn brown within weeks. Roads (the HOT hackathon) and buildings change too slowly to show anything at this cadence.
- **It is visible at 10 m on free data.** The week-1 run separates river, pits and forest without training ([figures/week01-baseline-quicklook.png](figures/week01-baseline-quicklook.png)).
- **Existing products cover the neighbours, not this.** Global Forest Watch's [RADD alerts](https://www.wur.nl/en/research/products-services/radd-forest-disturbance-alert) (Sentinel-1, 10 m) flag disturbance only inside *primary humid forest*. They miss pits on land cleared earlier, and they say nothing about water. Digital Earth Africa publishes water and cropland maps, not mining.
- **The gap is history plus the river (revised 1 Dec).** Published research maps are annual or one-off (Snapir et al. 2017; Gallwey et al. 2020; Forkuor et al. 2020, [doi:10.3390/rs12060911](https://doi.org/10.3390/rs12060911)). The weekly pit gap is already filled by Galamsey Tracker for this area. No open river sediment series was found. Full references and the comparison are in [LIT.md](LIT.md).

**Caveats:**
- The archive goes back to 2017, so anyone could rebuild the history. The moat is your labels, a fixed and versioned method, the unbroken forward record and the relationships.
- The bare-ground rule confuses towns with pits (seen when the first test window landed on Dunkwa town). Labels and the U-Net fix this. Until then, mask the town.

## 2. The weekly loop (steady state, after week 12)

| Step | Who / what | Tool | Your time |
|---|---|---|---|
| 1. Input | New Sentinel-1 RTC and Sentinel-2 L2A scenes from Planetary Computer (free, no account) | STAC in the notebooks | 0 |
| 2. Run | A scheduled **GitHub Actions** job runs the CPU baseline every Monday and commits the new rows. Kaggle GPU covers training and U-Net inference, via `kaggle kernels push` / `status` / `output` | GitHub Actions; `kaggle` CLI | 0 (GPU weeks: 10 min) |
| 3. Agent draft | Only when something changed: reads the new rows and quicklooks and writes `drafts/weekNN.md` (what changed, one chart, three candidate headlines) | `agy -p` (on your subscription). For harder weeks, `opencode run -m anthropic/claude-sonnet-5-5` | 0 |
| 4. Judge | `draft-judge` subagent; fix `must` findings | Claude Code | 5 min |
| 5. Review | Check numbers against the quicklook; keep or kill the post | you | 20–30 min |
| 6. Ship | Weekly: commit the append. **Monthly:** tag a release (Zenodo mints a version DOI). Post only when something changed. Outreach as scheduled | `gh release`; CMS; your email | 15 min |

GitHub Actions runs the baseline because Kaggle notebooks can't be scheduled. A weekly cron on a public repo is free.

## 3. Dataset: schema and versioning

**Home:** a new public GitHub repo, for example `eo-weekly-offin`, connected to Zenodo's GitHub integration (one concept DOI; each release gets a version DOI). Mirror releases to a Kaggle Dataset. Licence: CC BY 4.0, with "Contains modified Copernicus Sentinel data [year]".

**`observations.csv`**, one row per acquisition per method version. The Sentinel-2 columns are already produced by the week-1 notebook; Sentinel-1 rows arrive in week 2.

| column | meaning |
|---|---|
| `aoi_id` | `gh-offin-dunkwa` |
| `acq_date`, `run_date` | image date, processing date |
| `scene_id`, `sensor` | source scene; `sentinel-2-l2a` or `sentinel-1-rtc` |
| `bbox_wgs84`, `sample` | area processed; `true` for test windows |
| `valid_frac`, `valid_ha` | clear share of the AOI (1.0 for radar); filter optical rows on `valid_frac >= 0.6` |
| `water_ha`, `bare_ha`, `veg_other_ha` | class areas |
| `water_core_px`, `water_red_refl_mean` | interior water pixels and the turbidity proxy (Sentinel-2 only; empty below 20 pixels) |
| `method_version` | e.g. `baseline-indices-v0.1`; never silently change a method |

Alongside: a class-mask GeoTIFF and quicklook PNG per acquisition, `labels/` (versioned hand labels), `METHODS.md`, `CHANGELOG.md`.

**Versioning:** a patch (v0.1.x) is an append; a minor (v0.x) is a method change, which reruns the full history and keeps the old columns. Release monthly.

## 4. Paper venues (as of 30 Nov 2026)

| Venue | Format | Deadline | Status |
|---|---|---|---|
| **IGARSS 2027**, Reykjavik, 11–16 July 2027 | 1-page abstract or 4-page paper (listings say only the 4-page paper goes into IEEE Xplore) | **11 Jan 2027** (one listing says 10 Jan) | From third-party listings, e.g. the [GRSS event page](https://www.grss-ieee.org/event/2027-ieee-international-geoscience-and-remote-sensing-symposium/). The official call wasn't checked: confirm on the portal |
| **ML4RS workshop at ICLR 2027** | short workshop paper, non-archival | about **1 Feb 2027** | Unconfirmed. The [ICLR 2027 workshop guidelines](https://iclr.cc/Conferences/2027/WorkshopGuidelines) suggest 1 Feb. ML4RS ran at [ICLR 2026](https://ml-for-rs.github.io/iclr2026/) with a 6 Feb deadline; no 2027 call yet |
| Fallback: **EarthVision at CVPR 2027** | workshop paper | historically early March ([2024: 8 Mar](https://www.grss-ieee.org/events/earthvision-2024/)) | Not announced |
| No deadline: **Data in Brief** or **Scientific Data** | dataset paper | rolling | After a year of forward data |

The IGARSS abstract reports v0.1 (baseline, backfill, clear-sky budget). The workshop paper reports v0.2, which is rerun over the full history in week 8, *before* writing starts.

## 5. Series outline, mapped to the existing post

Part 1 is [What Satellite Data Could Do for Climate and Food Security, and What Stops It Today](../_posts/2025-05-20-earth-observations-promise-and-barriers-a-down-to-earth-view.md) (on the site at `/earth-observations-promise-and-barriers-a-down-to-earth-view/`). Each part takes one of its sections and does it, with code, on the Offin:

| Part | Section it builds on | What the post does | Week |
|---|---|---|---|
| 2 | *Raw data needs processing* + *Open platforms* | 14 clear days a year: the clear-sky chart, cloud masking, Planetary Computer in 20 lines. Week-1 notebook | 3 |
| 3 | *Mapping where people live* (radar) | Why radar carries the record from July to September, and what it can't see (turbidity) | 6 |
| 4 | *Forest loss alerts* | The pit series against RADD alerts on the same AOI: what each catches | 9 |
| 5 | *Free maps of Africa's farms and water* | The water class against Digital Earth Africa's water layer; a river that is "water" but brown | 11 |
| 6 | *Maps must reach the people who decide* | What happened when the data went to the organisations in section 7 | 12 |
| later | *Crop monitoring* | Farmland and forest replaced by pits since 2017 | after 12 |

*Night lights* and *Soil moisture* are skipped: they don't serve this question.

## 6. Twelve-week calendar (from Mon 30 Nov 2026)

| Wk | Dates | Hours | Build | Ship |
|---|---|---|---|---|
| 1 | 30 Nov – 6 Dec | 6 | **Status 1 Dec: backfill, lit check and full-AOI run done; data repo left for Richard.** **History first:** yearly dry-season backfill 2017–2026 on the full AOI ([mvp/yearly_backfill.py](mvp/yearly_backfill.py): one median composite per Nov–Mar season, town masked with ESA WorldCover built-up; MVP run on 30 Nov, about 70 min on a laptop, unvalidated). First result: bare ground outside town stayed between about 350 and 500 ha from 2017 to 2023, then rose to 562, 789 and 964 ha in 2024–2026, while water and ponds rose from 136 to 321 ha ([mvp/output/yearly_areas.png](mvp/output/yearly_areas.png), [mvp/output/before_after.png](mvp/output/before_after.png)). **Lit check** done ([LIT.md](LIT.md)): novelty fails for pits (Galamsey Tracker), and the Tracker's 98.5 ha of new patches in the AOI agree in direction with our +175 ha. **Full-AOI run** done: best scene in the last 60 days was 22 Oct 2026, only 65% clear, so the row is flagged (water 62 ha, bare 429 ha with the town unmasked; not comparable with the composites). Create the data repo: Richard | Part 2 drafted early (unpublished) |
| 2 | 7 – 13 Dec | 7 | *On hold pending the pivot:* Sentinel-1 notebook for water and pit extent. If the pivot is agreed: a river sediment notebook (interior pixels, fixed season, many scenes) and a GitHub Actions weekly cron | — |
| 3 | 14 – 20 Dec | 8 | 200–300 hand labels (pits, ponds, turbid water, town); score the yearly backfill on them, then extend it to every clear scene 2017–2026; clean-water reference for turbidity | Part 2 |
| 4 | 21 – 27 Dec | 2 | Scores on labels (F1 / IoU) | — |
| 5 | 28 Dec – 3 Jan | 2 | **Day-30 check (30 Dec)**; Zenodo link | release **v0.1** + DOI |
| 6 | 4 – 10 Jan | 7 | IGARSS abstract | **submit IGARSS by 10 Jan**; Part 3 |
| 7 | 11 – 17 Jan | 8 | U-Net on Kaggle GPU against the baseline (add YOLO-seg as one comparison row) | outreach round 1 (3 orgs) |
| 8 | 18 – 24 Jan | 7 | Method **v0.2**: full rerun over the history; RADD comparison | outreach round 2 (3 orgs) |
| 9 | 25 – 31 Jan | 8 | Workshop paper draft on v0.2; **day-60 outreach check (29 Jan)** | Part 4 |
| 10 | 1 – 7 Feb | 6 | Submit ML4RS if open; otherwise hold for EarthVision | release v0.2 |
| 11 | 8 – 14 Feb | 4 | Digital Earth Africa water comparison | Part 5 |
| 12 | 15 – 21 Feb | 4 | Write up outreach results; plan the next 12 weeks | Part 6 |

Total ≈ 69 h. Outreach starts in mid-January because government offices and newsrooms are thin over Christmas.

### Day-30 check (Wed 30 Dec 2026)

| Test | Continue | Pivot | Kill |
|---|---|---|---|
| Novelty (week-1 lit check) — **result 1 Dec: kill for weekly pits, continue for history and river** | No open sub-monthly pit + water series exists | One exists but is closed or annual: position as the open, more frequent version, and contact its authors | An open series with the same cadence covers this river: drop the task, keep the pipeline for another AOI |
| Radar carries the record | Sentinel-1 shows pit/water change in 2024 that matches the clear Sentinel-2 views | Radar can't separate pits from bare ground: go to a monthly optical composite and drop the "near-continuous" claim (still a dataset paper) | Neither radar nor monthly composites give a usable series |
| Accuracy on labels | F1 ≥ 0.7 for pits/bare and IoU ≥ 0.7 for water | Below that: bring the U-Net forward | Labels show the classes can't be told apart at 10 m |
| Pipeline | 3 of 4 weekly runs need no fixes | Simplify (CSV only, no GeoTIFFs) | — |
| Your time | ≤ 25 h spent so far | Over: cut to 4 posts | — |

**Day-60 (29 Jan):** if 0 of the 6 organisations contacted have replied, rewrite the pitch around one number and one map, and send it to the next names on the list. Don't change the pipeline over silence.

## 7. Outreach targets (organisations and roles; public pages only)

A 4-line note to each: what you measured, one chart, the DOI, one question about what would make it useful to them.

| Organisation | Role | Why they'd care |
|---|---|---|
| [Galamsey Tracker](https://galamseytracker.org) | Maintainer, via the site's public contact | **Contact first.** Already runs the weekly pit record here; our history and river work fill gaps it names itself |
| [Water Resources Commission, Ghana](https://www.wrc-gh.org/) | Pra basin officer | Regulates the Offin (Pra basin). A dated turbidity and pond record is evidence they rarely have. They are also the source of field readings to calibrate against |
| [Environmental Protection Agency, Ghana](https://www.epa.gov.gh/) | Mining or GIS unit | Enforcement needs to know where and when new pits opened |
| [Minerals Commission, Ghana](https://www.mincom.gov.gh/) | Small-scale mining or GIS staff | Can check licensed concessions against observed pits |
| [CERSGIS](https://cersgis.org/) / [SERVIR West Africa](https://servirglobal.net/) | Programme lead | A Ghana-based EO centre: the most likely collaborator or user |
| [University of Mines and Technology, Tarkwa](https://umat.edu.gh/) | Geomatic engineering faculty | Co-author and ground truth near mining sites |
| [KNUST Geomatic Engineering](https://www.knust.edu.gh/) | Remote sensing faculty | Co-author, and students who can label |
| [Earth Genome](https://www.earthgenome.org/) / [Amazon Mining Watch](https://amazonminingwatch.org/) | ML or research lead | Built a similar mining detector for the Amazon: peer review, possible West Africa extension |
| [Pulitzer Center](https://pulitzercenter.org/) | Rainforest Investigations Network editor | Journalists need dated, citable evidence of river damage |
| [Digital Earth Africa](https://www.digitalearthafrica.org/) | Use-case or community lead | Publishes case studies built on its data; Part 5 compares against its water layer |

## 8. If the 10-year goal is different

The loop, dataset and AOI stay. The calendar above is the research version.
- **Industry role:** swap the workshop paper (weeks 9–10) for a clean repo with CI, a model card and an honest U-Net vs baseline table. Write mostly to Earth Genome, EO companies and development organisations that hire geospatial ML.
- **Own business:** the feed is the product. Swap weeks 9–10 for 5 conversations with possible buyers: cocoa traders and certifiers proving deforestation-free supply under the EU rules (EUDR applies to large operators from **30 Dec 2026** and to micro and small ones from **30 Jun 2027** under Regulation (EU) 2025/2650, as of Jan 2026, per [EY](https://taxnews.ey.com/news/2026-0237-eu-deforestation-regulation-application-postponed-to-30-december-2026); an April 2026 review may have changed this), concession holders watching for encroachment, and insurers. The day-60 test becomes "≥ 1 buyer conversation".

**YOLO per model:** a distraction as a series (Ultralytics' docs and many Kaggle notebooks already cover it). It appears once, as a comparison row in week 7.

## 9. Next actions for Richard (not done by this session)

1. Look at [figures/aoi-full-2026-10-02.png](figures/aoi-full-2026-10-02.png) and confirm or move the AOI.
2. Create the public data repo and connect Zenodo to GitHub (your accounts).
3. Push the notebook to Kaggle (`kaggle kernels push`, Internet on) for the GPU weeks.
4. Add the GitHub Actions weekly workflow in the data repo (none was written here).
5. Confirm the IGARSS 2027 deadline and abstract format on the official portal.
6. Send outreach from week 7 yourself.
7. **Decide on the pivot** in the update box at the top (history + river; pits taken from Galamsey Tracker).
8. Review the part-2 post draft (`published: false`) before anything goes live.

No Google Cloud credits are needed: Planetary Computer, GitHub Actions and Kaggle are free.

*Files:* [LIT.md](LIT.md), [notebooks/week01.ipynb](notebooks/week01.ipynb) (Sentinel-2 starter; test window by default, `EO_SAMPLE=0` for the full AOI), [mvp/yearly_backfill.py](mvp/yearly_backfill.py), [requirements.txt](requirements.txt), [figures/](figures/).
