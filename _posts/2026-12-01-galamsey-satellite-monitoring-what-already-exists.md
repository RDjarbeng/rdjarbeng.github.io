---
title: "Who already maps galamsey from space? A first look at the projects and data"
date: 2026-12-01T18:00:00+01:00
published: false
author: Richard
category: "Ghana & Africa"
tags: [Ghana, Galamsey, Mining, Earth Observation, Satellites, Sentinel, Open Data]
description: "Weekly open maps of new galamsey clearing already exist; an open, documented record of what mining does to the rivers does not, as far as I could find. A survey of trackers, dashboards, research and river studies as of December 2026."
key_points:
  - "Galamsey Tracker publishes an open, weekly record of land cleared for mining in eight areas of Ghana's southern gold belt, with the licence status of each patch."
  - "GalamseyWatch Ghana runs a national dashboard built on NASA FIRMS fire and heat data, Global Forest Watch alerts and community reports; some of its views are marked as illustrative."
  - "Published research maps galamsey once a year or once per study, from optical or radar satellites."
  - "River measures exist as field samples, one-off studies and dashboards without a published method, but I found no open, documented record of the rivers over time."
image: /assets/images/posts/covers/galamsey_monitoring_what_exists_cover.jpg
image_alt: "Flat illustration of four map cards fanned out, each showing a muddy river through forest with mining pits, with a magnifying glass over the front card and the headline 'Who already maps galamsey?'"
content_type: analysis
ai_assistance:
  - drafting
  - research
layout: post
---

In my literature review for the work I intend to do, I found projects and published data similar to it. Here are my preliminary findings. In short, weekly open maps of new galamsey clearing already exist, yearly research maps cover earlier periods, and an open, documented record of what mining does to the rivers over time does not exist, as far as I could find.

![Flat illustration of four map cards fanned out, each showing a muddy river through forest with mining pits, with a magnifying glass over the front card and the headline 'Who already maps galamsey?'](/assets/images/posts/covers/galamsey_monitoring_what_exists_cover.jpg "Who already maps galamsey?")

Galamsey is illegal small-scale gold mining in Ghana; [What is galamsey?](/what-is-galamsey-illegal-gold-mining-in-ghana/) explains it. The work I have in mind is a long satellite record of mining around the Offin River near Dunkwa-on-Offin, and of the river itself. Everything below was checked on 1 December 2026.

## The short version

| Project | What it does | How often | Open data? | What it leaves out |
|---|---|---|---|---|
| Galamsey Tracker | New clearing, licence status, "likely galamsey" label | Weekly | Yes, CSV and GeoJSON | Clearing older than 12 months, mining on rivers, areas outside its eight |
| GalamseyWatch Ghana | National risk dashboard, alerts, community reports | Live satellite feeds, shown as 30-day counts | Public map; partner briefs behind a login; no download found | A method for its river figures; some views marked illustrative |
| GalamStop | Water index by river section, Pra and Ankobra | Not stated | No download found | Method and update dates |
| Global Forest Watch RADD alerts | Forest disturbance from radar | Every 6 to 12 days | Yes | Land outside primary forest; water |
| Research papers | Mining extent | Yearly or one-off | Mostly no | Recent years; rivers |
| Field and river studies | Turbidity, metals | One-off | In the papers | Records over time |


## Sites you can use today

### Galamsey Tracker

[Galamsey Tracker](https://galamseytracker.org/) finds land that lost its plant cover in the last 12 months, every week, and checks each patch against the Minerals Commission's public licence register. It uses NASA's OPERA land disturbance product, which compares each new Landsat and Sentinel-2 image of a place with what it normally looks like. Patches of at least one hectare on land with no licence to mine, with open water in or next to them, get a "Likely galamsey" label, because mining pits fill with water. Its [method page](https://galamseytracker.org/method/) describes the label as "an educated guess", to be judged against the before and after pictures it shows for each patch.

It covers eight areas of the southern gold belt so far, including Dunkwa-on-Offin:

![Galamsey Tracker method page, 'What it covers' section, with the sentence 'So far it covers eight areas of the southern gold belt' highlighted, followed by the list of areas starting with Dunkwa-on-Offin and the land around it, from Obuasi to Damang](/assets/images/posts/galamsey-satellite-monitoring-what-already-exists/src-galamsey-tracker-coverage.jpg "galamseytracker.org/method, captured 1 Dec 2026. Highlight added.")

The data is open. Its [data page](https://galamseytracker.org/data) offers every patch as a spreadsheet and as map points, plus the monthly trend, all free to reuse, and the [code is on GitHub](https://github.com/Phinart98/galamsey-tracker). Its [About page](https://galamseytracker.org/about) says it is an independent project by a citizen, not connected to the government or any company.

What it leaves out, by its own account: clearing older than 12 months, patches under a hectare, mining on the rivers themselves such as dredging from boats, and anything outside its eight areas. Its trend starts in January 2024. The method page also reports two things it tested and dropped. It tested a published method, which the page does not name, for spotting mining ponds in Sentinel-1 radar images; checked against a mining map, only about 6 in 100 of the pixels it flagged were actually mining. And river colour changed more from one picture to the next than from one year to the next, so it could not show a trend:

![Galamsey Tracker method page, section 'What we tried that did not work', with the River colour item highlighted: the change from one picture to the next was bigger than the change from one year to the next, so it cannot show a trend](/assets/images/posts/galamsey-satellite-monitoring-what-already-exists/src-galamsey-tracker-river-colour.jpg "galamseytracker.org/method, captured 1 Dec 2026. Highlight added.")

### GalamseyWatch Ghana

[GalamseyWatch Ghana](https://galamseywatch.org/), a separate project from Galamsey Tracker, presents itself as a national early-warning and evidence platform for security agencies, government, donors, journalists and communities. Its [Transparency page](https://galamseywatch.org/transparency) says it combines NASA satellite thermal data (its home page names NASA FIRMS, the fire and heat detection service), Global Forest Watch deforestation alerts and community field reports, and that it is registered in Ghana as a company limited by guarantee, a non-profit structure:

![GalamseyWatch Ghana Transparency page, 'About this platform' section, with the description of the platform highlighted: a national digital monitoring platform tracking illegal gold mining across all 16 regions, integrating NASA satellite thermal data, Global Forest Watch deforestation alerts and community field reports](/assets/images/posts/galamsey-satellite-monitoring-what-already-exists/src-galamseywatch-transparency.jpg "galamseywatch.org/transparency, captured 1 Dec 2026. Highlight added. Contact address removed.")

The same page lists the Environmental Protection Authority, the Minerals Commission and the Blue Water Guards as partners, which I have not checked, and says that all data, method and code are open. I did not find a download or code link on the site. Its [satellite page](https://galamseywatch.org/satellite) lists the techniques it uses, among them radar change detection, vegetation loss and a turbidity index for river contamination, and its [home page](https://galamseywatch.org/) counts 34 rivers affected by "turbidity & sediment from mining" over the last 30 days. The site does not say how a river is counted as affected:

![GalamseyWatch Ghana satellite page showing the latest detection run, regions by alert level and a list of AI detection techniques including SAR change detection, a turbidity index, NDVI loss detection, thermal anomaly, pit boundary mapping, predictive risk scoring and community report cross-validation](/assets/images/posts/galamsey-satellite-monitoring-what-already-exists/src-galamseywatch-techniques.jpg "galamseywatch.org/satellite, captured 1 Dec 2026. Contact address removed.")

Public visitors get a national risk map with one bubble per region, sized by the 30-day count of deforestation alerts, and can sign up for email alerts when a region's activity jumps. Partner agencies get briefs behind a login. A banner on every page says that satellite detections and community reports are real, while some impact projections and agency views are still illustrative as partners join.

On 1 December 2026 the map's background tiles from the provider Carto showed "API KEY REQUIRED" watermarks, while the bubbles and the summary panel loaded normally. I let the team know the same day.

![GalamseyWatch Ghana national risk map on 1 December 2026: regional bubbles with 30-day alert counts and a national summary panel, over a dark basemap covered with 'API KEY REQUIRED' watermarks](/assets/images/posts/galamsey-satellite-monitoring-what-already-exists/galamseywatch-map-2026-12-01.jpg "GalamseyWatch national risk map, 1 Dec 2026. Contact address cropped out.")

### Other sites

- **GalamStop.** [GalamStop](https://www.galamstop.io/river-sectional-health-trends), from a team in Accra, shows a water index by section along the Pra and Ankobra rivers on a clickable map. It does not say how often it updates, and I found no download.
- **Global Forest Watch.** The [RADD radar alerts](https://www.wur.nl/en/research/products-services/radd-forest-disturbance-alert) from Wageningen University, shown on Global Forest Watch, flag forest disturbance every 6 to 12 days at 10 m, through cloud, and are free to download from Global Forest Watch and Google Earth Engine. They only cover primary humid forest, so they miss pits on land that was already cleared, and they say nothing about water.
- **CERSGIS and SERVIR West Africa.** NASA Earth Observatory [described](https://earthobservatory.nasa.gov/images/148376/detecting-gold-mining-in-ghana) how CERSGIS, an Accra geospatial centre working with NASA's SERVIR programme, mapped mining in the forest zone from Planet, Sentinel-1 and Sentinel-2 images, and built a reporting app with a public portal. I could not find the portal or confirm whether it still updates.

## Research maps

Researchers have mapped galamsey at a point in time or once a year:

| Study | Data | How often | What it found |
|---|---|---|---|
| Snapir, Simms and Waine, [International Journal of Applied Earth Observation and Geoinformation](https://dspace.lib.cranfield.ac.uk/handle/1826/11496), 2017 | Images from UK-DMC2, a small British optical satellite, 2011 to 2015 | Two dates | Galamsey in the cocoa-growing area more than tripled from 2011 to 2015 and spread along the Offin, Ankobra, Birim, Anum and Tano |
| Gallwey, Robiati, Coggan, Vogt and Eyre, [Remote Sensing of Environment](https://ore.exeter.ac.uk/repository/handle/10871/122294), 2020 | Sentinel-2, a neural network | Yearly, four years, about 6 million hectares of southern Ghana | Errors of omission and commission both under 8% at randomly checked points; a drop in mining in 2017, which the authors link to that year's crackdown |
| Forkuor, Ullmann and Griesbeck, [Remote Sensing](https://doi.org/10.3390/rs12060911), 2020 | Sentinel-1 radar | Yearly, 2015 to 2019 | New illegal mining along rivers in south-western Ghana fell from 102 km² to 60 km² to 33 km² across three year-pairs |
| [galamsey_sar_monitoring](https://github.com/annah-belle/galamsey_sar_monitoring), an MSc Forest Information Technology thesis project by GitHub user annah-belle, 2026 | 1,748 Sentinel-1 scenes, 2015 to 2025, with machine learning | Yearly (June images) | Code is open under the MIT licence. It reports an F1 score of about 0.86 for the galamsey class; F1 runs from 0 to 1 and balances missed mining against false alarms |
| Trillo, [MSc thesis, Aalborg University](https://projekter.aau.dk/projekter/files/473993126/TrilloMarcia_MSc_Thesis.pdf) | Sentinel images and digitised mining areas, a neural network | One study | Mapped galamsey along the Ofin, the same river I am looking at |

None of these is a running service, and I did not find downloadable maps for the first three. They are still the best reference points for anyone checking their own numbers for those years.

## Rivers: field samples and one-off studies, no running record

On the water side, most of what exists is field sampling or a study at a few points in time:

- A [2022 study in Heliyon](https://pmc.ncbi.nlm.nih.gov/articles/PMC9793277/) sampled the Offin, Oda and Pra in May 2021. Turbidity, the cloudiness of water, ranged from 126 to 469 NTU at five points on the Offin upstream of Dunkwa, and reached 2,010 to 2,745 NTU at three of five points on the Pra. The WHO guideline for drinking water is 5 NTU, as [summarised by the FAO](https://www.fao.org/4/y4263e/y4263e0g.htm).
- A [preprint from Liverpool John Moores University](https://researchonline.ljmu.ac.uk/id/eprint/28313/7/Satellite-based%20assessment%20of%20mining-related%20sediment%20influence%20on%20water%20quality%20in%20an%20extractive%20river%20basin.pdf) compares land use in the Ankobra basin in 1986, 2002, 2016 and 2025 with field measurements of turbidity, and finds mining-related land cover had the strongest influence on water quality.
- A [poster at ESA's Living Planet Symposium 2025](https://lps25.esa.int/lps25-presentations/poster/Earth%20Observation%20Satellite%20Imagery%20and%20Cloud%20Computing%20to%20Monitor%20Human%20Activities%20Impacts%20on%20Water%20Quality%20in%20the%20Major%20Hydrological%20Basins%20in%20Ghana.pdf) used Sentinel-2 water indices across Ghana's main basins and found higher turbidity in the Twifo Pra basin.
- KNUST's [GalamSense](https://dipperlab.knust.edu.gh/projects/174e97e6-6d58-4755-9829-09a1a8ab97d7) project (September 2025 to June 2026) built river buoys that measure mercury, lead and arsenic, alongside a satellite model. Its page lists no published outputs yet.

None of these is an open record of a river over time. The field studies and the poster are snapshots, not records over time. GalamStop and GalamseyWatch show river figures, but neither publishes how they are worked out or lets you download them, so nobody else can check or reuse them. And Galamsey Tracker, which did publish its attempt, found that river colour from space was too noisy to show a trend.

## What is still missing

The weekly job is done, and done openly, by Galamsey Tracker; I will use its data rather than rebuild it. Two gaps remain as far as I can see.

The first is an open, downloadable yearly map for one stretch of river, the Offin around Dunkwa, from 2017 to now, that can be lined up with the Tracker's weekly data, which starts in 2024. The peer-reviewed maps stop around 2019. The 2026 thesis project above comes closest: it runs yearly to 2025 with open code, but from June radar images across five regions, and I found no released maps. A record like that matters for anyone asking whether enforcement worked.

The second is the river itself. A record of how muddy a river is over the years, with its method published and its data open, would let journalists check claims about a river getting better or worse, and would give Ghana Water, which has [reported turbidity at its intakes](https://myjoyonline.com/were-compelled-to-use-polymer-to-treat-water-due-to-galamsey-gwcl/), a satellite record to compare against. It needs many clear images, careful handling of cloud and haze, and field measurements to check against. The river is where I am going next.

These are preliminary findings from one week of searching. If you run one of these projects, or know of work I missed, [get in touch](/contact/) and I will add it.

## Sources

- [Galamsey Tracker: method](https://galamseytracker.org/method/), [data](https://galamseytracker.org/data), [about](https://galamseytracker.org/about), [code](https://github.com/Phinart98/galamsey-tracker)
- [GalamseyWatch Ghana: home](https://galamseywatch.org/), [transparency](https://galamseywatch.org/transparency), [satellite](https://galamseywatch.org/satellite)
- [GalamStop: river sectional health trends](https://www.galamstop.io/river-sectional-health-trends)
- [Wageningen University: RADD forest disturbance alert](https://www.wur.nl/en/research/products-services/radd-forest-disturbance-alert)
- [NASA Earth Observatory: Detecting gold mining in Ghana](https://earthobservatory.nasa.gov/images/148376/detecting-gold-mining-in-ghana)
- [Snapir, Simms and Waine (2017)](https://dspace.lib.cranfield.ac.uk/handle/1826/11496)
- [Gallwey et al. (2020)](https://ore.exeter.ac.uk/repository/handle/10871/122294)
- [Forkuor, Ullmann and Griesbeck (2020)](https://doi.org/10.3390/rs12060911)
- [galamsey_sar_monitoring on GitHub](https://github.com/annah-belle/galamsey_sar_monitoring)
- [Trillo, MSc thesis, Aalborg University](https://projekter.aau.dk/projekter/files/473993126/TrilloMarcia_MSc_Thesis.pdf)
- [Heliyon (2022): Offin, Oda and Pra rivers](https://pmc.ncbi.nlm.nih.gov/articles/PMC9793277/)
- [LJMU preprint: mining-related sediment in the Ankobra basin](https://researchonline.ljmu.ac.uk/id/eprint/28313/7/Satellite-based%20assessment%20of%20mining-related%20sediment%20influence%20on%20water%20quality%20in%20an%20extractive%20river%20basin.pdf)
- [ESA Living Planet Symposium 2025 poster on Ghana's basins](https://lps25.esa.int/lps25-presentations/poster/Earth%20Observation%20Satellite%20Imagery%20and%20Cloud%20Computing%20to%20Monitor%20Human%20Activities%20Impacts%20on%20Water%20Quality%20in%20the%20Major%20Hydrological%20Basins%20in%20Ghana.pdf)
- [KNUST GalamSense](https://dipperlab.knust.edu.gh/projects/174e97e6-6d58-4755-9829-09a1a8ab97d7)
