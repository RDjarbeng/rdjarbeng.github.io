# Literature and product check (week 1, 1 Dec 2026)

**Question:** does anyone already publish an open, sub-monthly record of mining pits and river damage for the Offin around Dunkwa? This is the novelty test in the day-30 table of [PLAN.md](PLAN.md).

**Verdict: the novelty test fails for pits and passes for the river.** [Galamsey Tracker](https://galamseytracker.org) already publishes an open, weekly, GitHub-Actions-built record of land cleared for mining. It names "Dunkwa-on-Offin and the land around it" as one of its eight areas. What nobody publishes is (a) a consistent history from 2017, since the Tracker's patches start in Nov 2025 and its trend in Jan 2024, and (b) a river sediment series. The Tracker tried river colour and dropped it as too noisy. **Pivot:** drop the weekly pit series, keep the history, make the river the research question, and treat the Tracker as the first contact, not a competitor.

Search depth: web searches on 30 Nov–1 Dec 2026, GitHub READMEs read via the API, the Tracker's method/data/about pages read, and the Tracker's `places.csv` downloaded. Rows marked *unverified* come from abstracts or listings only.

## 1. Open, operational products

| Product | Who | Data, cadence | Open? | Covers our AOI? | How it differs from ours |
|---|---|---|---|---|---|
| [Galamsey Tracker](https://galamseytracker.org) ([code](https://github.com/Phinart98/galamsey-tracker)) | "An independent project by an ordinary citizen", per its About page. Repo started May 2026 | NASA OPERA DIST-ALERT vegetation loss (Landsat + Sentinel-2), patches ≥ 1 ha, rebuilt every Monday; Minerals Commission licence on each patch; Sentinel-2 water index labels "Likely galamsey" | Yes: `places.csv`, `places.geojson`, `trend.json` at [/data](https://galamseytracker.org/data), free to reuse; code AGPL-3.0 | **Yes**, area 1: "Dunkwa-on-Offin and the land around it" | Same cadence and region, and adds licences. Its README says it **cannot see river mining** (dredging). Per its method page it **tested river colour and dropped it**, because picture-to-picture change outweighed year-to-year change. Patches cover only the last 12 months, the trend starts Jan 2024, and places drop off after two years |
| [GFW integrated alerts / RADD](https://www.wur.nl/en/research/products-services/radd-forest-disturbance-alert) | WUR, WRI | Sentinel-1, 10 m, 6–12 days | Yes | Partly: primary humid forest only | Misses pits on land cleared earlier and says nothing about water |
| [GalamStop](https://www.galamstop.io/river-sectional-health-trends) | Accra-based team; no organisation named | NDWI by section along the Pra and Ankobra; cadence not stated | No download found | Pra yes; Offin not stated | Uses NDWI (water presence), not sediment; no method or validation published |
| [GalamseyWatch](https://galamseywatch.org/) | Not stated | "Real-time satellite monitoring" (title only; page renders client-side) | Unknown | Unknown | Could not be read; *unverified* |
| CERSGIS / [SERVIR West Africa](https://servirglobal.net/) | CERSGIS (Accra) with NASA SERVIR | Planet NICFI monthly mosaics, Sentinel-1/2; mining maps for the forest zone, plus a reporting app ([NASA Earth Observatory](https://earthobservatory.nasa.gov/images/148376/detecting-gold-mining-in-ghana)) | Public portal mentioned; no open time series found | Likely | Status in 2026 unclear; *unverified* |

## 2. Research: mining extent

| Work | Venue, year | Data | Cadence | Open data? | Difference |
|---|---|---|---|---|---|
| Snapir, Simms and Waine, "Mapping the expansion of galamsey gold mines in the cocoa growing area of Ghana using optical remote sensing" ([Cranfield record](https://dspace.lib.cranfield.ac.uk/handle/1826/11496)) | Int. J. Applied Earth Observation and Geoinformation 58: 225–233, 2017 | UK-DMC2, 2011–2015 | Two dates | Not found | Found galamsey "more than tripled" 2011–2015 and growing along the Offin, Ankobra, Birim, Anum and Tano |
| Gallwey, Robiati, Coggan, Vogt and Eyre, "A Sentinel-2 based multispectral convolutional neural network for detecting artisanal small-scale mining in Ghana" ([Exeter record](https://ore.exeter.ac.uk/repository/handle/10871/122294)) | Remote Sensing of Environment, 2020 (DOI to confirm from the record) | Sentinel-2, CNN | Yearly, 4 years, ~6 Mha | Not found | Much better classifier than our thresholds (errors under 8% at sampled points); annual, no water |
| Forkuor, Ullmann and Griesbeck, "Mapping and Monitoring Small-Scale Mining Activities in Ghana using Sentinel-1 Time Series (2015–2019)" ([doi:10.3390/rs12060911](https://doi.org/10.3390/rs12060911)) | Remote Sensing 12(6): 911, 2020 | Sentinel-1, backscatter threshold (+1.65 dB on the minimum feature) | Annual, 2015–2019 | Not found | Names the Ofin, Oda and Pra as hotspots; reports *falling* new mining 2015–2019, which fits our flat 2017–2023 |
| Trillo, MSc thesis on galamsey along the Ofin ([PDF](https://projekter.aau.dk/projekter/files/473993126/TrilloMarcia_MSc_Thesis.pdf)) | Aalborg University, MSc (year to confirm) | Sentinel, CNN, digitised mining areas | One-off | Labels possibly in the thesis | Same river: a possible source of labels |
| [galamsey_sar_monitoring](https://github.com/annah-belle/galamsey_sar_monitoring) | MSc thesis repo, Sept 2026, MIT | 1,748 Sentinel-1 scenes 2015–2025, 1,425 labelled samples, RF/LR/SVC | Annual (June acquisitions) | Code yes; labels not stated | Five regions; galamsey F1 ≈ 0.86; annual |
| Multi-sensor study, Wassa Amenfi East, 2023–2025 | ResearchGate listing only | Sentinel-1 + Sentinel-2, ML | Not stated | Unknown | Different district; *unverified* |

## 3. Research: rivers and sediment

| Work | Venue, year | What it measured | Difference |
|---|---|---|---|
| Satellite-based assessment of mining-related sediment influence on water quality in an extractive river basin ([LJMU preprint](https://researchonline.ljmu.ac.uk/id/eprint/28313/7/Satellite-based%20assessment%20of%20mining-related%20sediment%20influence%20on%20water%20quality%20in%20an%20extractive%20river%20basin.pdf)) | Journal pre-proof, LJMU, ~2025–26 | Ankobra basin. Land use for 1986, 2002, 2016 and 2025 (Landsat/Sentinel-2) against **field** turbidity (~114 to >1,000 NTU) | Four snapshots and a different river; field turbidity, not satellite |
| Impact of artisanal small-scale mining on the Offin, Oda and Pra rivers ([PMC9793277](https://pmc.ncbi.nlm.nih.gov/articles/PMC9793277/)) | Peer-reviewed, 2022 | Field sampling; Pra turbidity 2,010–2,745 NTU | **Field data on our river**: a calibration source |
| ESA Living Planet Symposium 2025 poster on Ghana basins ([PDF](https://lps25.esa.int/lps25-presentations/poster/Earth%20Observation%20Satellite%20Imagery%20and%20Cloud%20Computing%20to%20Monitor%20Human%20Activities%20Impacts%20on%20Water%20Quality%20in%20the%20Major%20Hydrological%20Basins%20in%20Ghana.pdf)) | Poster, 2025 | Sentinel-2 NDTI/NDCI; higher turbidity in the Twifo Pra basin | Closest to our river index; cadence and openness unknown |
| [KNUST GalamSense](https://dipperlab.knust.edu.gh/projects/174e97e6-6d58-4755-9829-09a1a8ab97d7) | Project, Sept 2025–June 2026, "Completed" | IoT buoys for mercury, lead and arsenic, plus "GalamCast" on Sentinel-1/2 | No outputs listed; a possible ground-truth partner |

## 4. What this changes

1. **Drop "weekly pit extent" as our product.** The Tracker does it, openly, for this area, with licences. Duplicating it adds nothing.
2. **Keep the history.** A consistent 2017–2026 series for the Offin around Dunkwa isn't published anywhere we found. The Tracker's own trend starts in 2024. Check our 2025→2026 change against its patches (done once below), then validate against the Gallwey CNN or the Forkuor method where they overlap (2017–2019).
3. **Make the river the research question.** The Tracker's finding (river colour is noisier between pictures than between years) is the hypothesis to beat: does a calibrated sediment index, using interior pixels, a fixed season and many scenes per season, show a trend? Field turbidity from PMC9793277 and from the Water Resources Commission is the calibration. If it fails, that is still a publishable negative result, with the Tracker's note as the motivation.
4. **Radar is weaker than the plan assumed.** The Tracker's method page says it tested a published method that spots mining ponds in Sentinel-1 radar images: checked against a published mining map, "only about 6%" of the flagged pixels were mining. Treat the Sentinel-1 week-2 work as unproven until it beats that on our labels.
5. **Outreach order:** the Galamsey Tracker maintainer first (via its public contact), offering the history and the river work as a complement.

### One cross-check already run (1 Dec 2026)

The Tracker's `places.csv` (data up to 26 Nov 2026) lists **48 patches, 98.5 ha** first seen between 29 Nov 2025 and 18 Nov 2026 inside our AOI (`-1.84, 5.90, -1.72, 6.02`). 46 are on land with no licence to mine, and 36 are labelled "Likely galamsey". Our yearly backfill shows bare ground outside town rising from 789 ha (2025 dry season) to 964 ha (2026), +175 ha. The two count different things: the Tracker counts newly cleared vegetated patches ≥ 1 ha, and we count net bare ground of any size, including land cleared earlier. They agree on direction and order of magnitude, nothing more.
