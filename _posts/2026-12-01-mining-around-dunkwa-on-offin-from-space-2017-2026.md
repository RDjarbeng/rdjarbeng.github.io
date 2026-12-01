---
title: "Ten years of free satellite images show mining around Dunkwa-on-Offin taking off after 2023"
date: 2026-12-01T12:00:00+01:00
published: false
author: Richard
category: "Space & Satellites"
tags: [Ghana, Galamsey, Mining, Sentinel, Earth Observation, Satellites, Water]
description: "Free Sentinel-2 images of a 13 km square around Dunkwa-on-Offin show bare ground roughly flat from 2017 to 2023, then more than double that level by 2026. How I measured it, why clouds make it hard, and how far to trust a first pass."
key_points:
  - "Outside the town, bare ground in a 13 by 13 km area around Dunkwa-on-Offin averaged about 430 hectares from 2017 to 2023, then rose every year to about 960 hectares in 2026."
  - "Open water and ponds in the same area went from 136 to 321 hectares, which fits mining pits filling with water."
  - "The area gets only about 14 clear Sentinel-2 images a year, and none from June to September."
  - "The numbers come from a simple threshold method that has not yet been checked against ground truth."
image: /assets/images/posts/covers/offin_mining_from_space_cover.jpg
image_alt: "Flat illustration of a muddy river winding through dark forest with sand-coloured mining pits and ponds on both banks, seen from above inside a satellite image frame, with the headline 'Mining on the Offin, seen from space' and '2017 to 2026'"
series: "Free Satellite and Climate Data"
series_part: 7
content_type: analysis
ai_assistance:
  - drafting
  - code
layout: post
---

Free satellite images of the land around Dunkwa-on-Offin, a gold-mining town on the Offin River in Ghana's Central Region, show bare ground holding roughly steady from 2017 to 2023 and then rising every year to more than double that level by 2026. Over the same decade, the area of open water and ponds more than doubled too, which is what new mining pits look like from above. I got these numbers from Sentinel-2 images with a simple method I have not yet checked against the ground, so treat them as a first measurement.

![Flat illustration of a muddy river winding through dark forest with sand-coloured mining pits and ponds on both banks, seen from above inside a satellite image frame, with the headline 'Mining on the Offin, seen from space' and '2017 to 2026'](/assets/images/posts/covers/offin_mining_from_space_cover.jpg "Mining on the Offin, seen from space")

Most of the new mining around Dunkwa looks like galamsey, illegal small-scale gold mining: of the 46 recent clearings that Galamsey Tracker lists in this area, 44 are on land with no licence to mine. If you are new to galamsey, [What is galamsey?](/what-is-galamsey-illegal-gold-mining-in-ghana/) explains what it is and what it does to rivers.

## Bare ground more than doubled after 2023

From 2024 bare ground grew every dry season, to about 964 hectares in 2026. I measured a square of about 13 by 13 km (roughly 17,000 hectares) centred on Dunkwa-on-Offin. A hectare is a square 100 m on each side, about one and a half football pitches. For each year I made one picture from the dry season, November of the year before to March, so "2026" means November 2025 to March 2026. Then I counted how many hectares look like bare ground and how many look like water. I left the town itself out, because roofs and roads look like bare ground to this method.

![Line chart of hectares per year from 2017 to 2026. Bare ground and pits outside town: 464, 460, 392, 356, 452, 494, 395, 562, 788 and 964 hectares. Open water and ponds: 136, 142, 89, 157, 166, 177, 198, 241, 220 and 321 hectares.](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/yearly-areas.png "Bare ground and water around Dunkwa-on-Offin, dry season each year")

From 2017 to 2023, bare ground moved between about 350 and 500 hectares with no clear direction, averaging about 430. The wobble may come from haze and fixed thresholds (see the section on trust). From 2024 it climbs every year, to 964 hectares in 2026. That is about 530 hectares, more than 5 square kilometres, above the 2017 to 2023 average.

Water rose from 136 to 321 hectares over the decade. Mining pits fill with rainwater and groundwater, so new ponds next to bare ground are a typical sign of galamsey. Galamsey Tracker, a site that maps mining clearance in Ghana, uses the same sign and notes on its [method page](https://galamseytracker.org/method/) that farms, roads and building sites rarely leave ponds behind.

The maps show where the change happened. Orange is bare ground and blue is water:

![Four panels. Top: true-colour dry-season images of the area for 2017 and 2026, with the brown Offin River crossing from the north-west to the east and more cleared land along it and its tributaries in 2026. Bottom: the same years classified, with water in blue and bare ground or pits in orange, showing more orange and blue along the river and in the north and south-west in 2026.](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/before-after-2017-2026.jpg "Dry season 2017 and 2026 around Dunkwa-on-Offin. Contains modified Copernicus Sentinel data")

In 2017 the damage sits mostly along the main river. By 2026 it has spread up the side streams in the north and south-west, where the 2017 picture shows forest.

### Why after 2023?

The images show when the ground changed, not why. The flat years line up with enforcement: Operation Vanguard, a joint [military and police task force](https://www.graphic.com.gh/news/general-news/operation-vanguard-launched-to-wipe-out-galamsey.html) against galamsey, started in 2017. Three later changes reported in the news fit the rise, though they came one to three years before it and I cannot test which one mattered here:

- Operation Vanguard was [suspended in May 2021](https://www.myjoyonline.com/activities-of-operation-vanguard-suspended-by-government/).
- Legislative Instrument 2462, passed in November 2022, [allowed mining concessions in protected forests](https://www.aljazeera.com/features/2025/1/22/as-gold-prices-surge-ghana-faces-looming-crisis-over-illegal-mining). It was [revoked in December 2025](https://www.citinewsroom.com/2025/12/govt-revokes-l-i-2462-bans-mining-in-forest-reserves/).
- Gold reached an all-time high in late 2024, [Al Jazeera reported in January 2025](https://www.aljazeera.com/features/2025/1/22/as-gold-prices-surge-ghana-faces-looming-crisis-over-illegal-mining). Small-scale miners told it they earn about $70 to $100 a day, against a 2026 national minimum wage of [GH¢21.77 a day](https://allafrica.com/stories/202511110159.html), roughly US$2.

Whatever the cause, people downstream pay for it. Turbidity, the cloudiness of water, is measured in NTU, and the WHO guideline for drinking water is 5 NTU, as [summarised by the FAO](https://www.fao.org/4/y4263e/y4263e0g.htm). Ghana Water, which treats river water for towns in the gold belt, has [described turbidity above 10,000 NTU](https://myjoyonline.com/were-compelled-to-use-polymer-to-treat-water-due-to-galamsey-gwcl/) in rivers it draws from. In January 2025 a treatment plant on the River Bonsa, another river in the gold belt, [shut down](https://www.aljazeera.com/features/2025/1/22/as-gold-prices-surge-ghana-faces-looming-crisis-over-illegal-mining) for the second time in five months.

## Clouds leave about 14 usable images a year

The European Space Agency's Sentinel-2 satellites photograph this area every few days. Most of those pictures show clouds. I measured how often a 2 km patch of the river was at least 60% clear, using each image's own cloud map, for 2023 to 2025:

![Bar chart of clear Sentinel-2 images per month over a 2 km test area, averaged over 2023 to 2025: January 3.3, February 1.7, March 1.3, April 1.0, May 1.0, June to September 0, October 0.7, November 1.7, December 3.3. About 14 a year.](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/clear-images-per-month.png "Clear Sentinel-2 images per month over the Offin, 2023 to 2025")

That is about 14 usable images a year, and none at all from June to September. Researchers on this region have hit the same wall. Forkuor, Ullmann and Griesbeck wrote in 2020 that ["excessive cloud cover in the area has limited the use of optical remote sensing data"](https://doi.org/10.3390/rs12060911) for mapping galamsey, which is why they used radar.

![Abstract of Forkuor, Ullmann and Griesbeck, 'Mapping and Monitoring Small-Scale Mining Activities in Ghana using Sentinel-1 Time Series (2015-2019)', Remote Sensing 2020, describing cloud cover limiting optical data and a decreasing trend in new illegal mining areas from 2016 to 2019](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/src-forkuor-2020-abstract.jpg "Abstract of Forkuor et al. (2020) on mdpi.com, captured 1 Dec 2026")

So instead of relying on one image per year, I stacked the eight least cloudy images from each dry season. For every pixel I took the middle value of the cloud-free observations, which statisticians call the median. A median composite like this fills the gaps that clouds leave in any single image.

## The method fits in a short script

Everything here is free and needs no account. Microsoft's [Planetary Computer](https://planetarycomputer.microsoft.com/) hosts the whole Sentinel-2 archive in a format that lets you read only the corner of an image you need. Finding the images for one dry season takes a few lines of Python. The cloud filter here is on the whole 110 km image tile, which is a looser test than the 60% clear patch above:

```python
import pystac_client, planetary_computer

catalog = pystac_client.Client.open(
    "https://planetarycomputer.microsoft.com/api/stac/v1",
    modifier=planetary_computer.sign_inplace,
)
aoi = (-1.84, 5.90, -1.72, 6.02)  # lon/lat box around Dunkwa-on-Offin
items = catalog.search(
    collections=["sentinel-2-l2a"], bbox=aoi,
    datetime="2025-11-01/2026-03-31",
    query={"eo:cloud_cover": {"lt": 60}},  # whole-tile cloud cover
).items()
```

Each image comes with a scene classification layer, a per-pixel label that marks cloud, cloud shadow and missing data. Once the bands are read into arrays of reflectance (the share of sunlight the ground sends back), the rest is a few lines of NumPy:

```python
import numpy as np

# stack[band] has shape (images, rows, cols); cloudy pixels are already NaN
m = {band: np.nanmedian(stack[band], axis=0) for band in stack}

ndvi  = (m["nir"] - m["red"]) / (m["nir"] + m["red"])
mndwi = (m["green"] - m["swir1"]) / (m["green"] + m["swir1"])
bsi   = (m["swir1"] + m["red"] - m["nir"]) / (m["swir1"] + m["red"] + m["nir"])

water = mndwi > 0
bare  = ~water & (ndvi < 0.25) & (bsi > 0)
```

A pixel counts as water when it reflects more green light than shortwave infrared light, which water absorbs strongly; this is the modified normalised difference water index, MNDWI, from [Xu (2006)](https://doi.org/10.1080/01431160600589179). It counts as bare ground when it is not water, has little green vegetation (the vegetation index NDVI below 0.25), and reflects more red and shortwave infrared than near-infrared, as bare soil does. Everything else, forest, farms and grass, falls into a third class.

I worked at 20 m pixels, because Sentinel-2's shortwave infrared band comes at that resolution. To leave out the town, I used the built-up class from ESA's [WorldCover 2021](https://esa-worldcover.org/en) land cover map, which covers about 6% of the area. Without that step the bare count roughly doubles every year, because the method reads roofs and roads as bare ground. The whole run, ten dry seasons, took about 70 minutes on a laptop.

## How far to trust it

This is a first pass. Six things could be wrong with it:

- **No ground truth yet.** I have not compared the map with hand-drawn outlines of real pits, so I cannot give an accuracy figure. A pixel counted as bare could be a new farm, a road or a building site the town mask missed.
- **Fixed thresholds.** The cut-off values are standard starting points, not tuned for this river. Muddy water can sit close to the line between water and bare ground.
- **Haze and leftover cloud.** The 2017 picture still has hazy patches that the cloud map missed. I have not measured how much that moves a year's count, so I would not read anything into single-year dips such as 2023.
- **20 m pixels.** A pit smaller than a few pixels is missed or blurred into its neighbours.
- **A town mask from 2021.** Anything Dunkwa built after 2021 counts as bare ground. The new orange areas on the 2026 map sit mostly along streams away from the town, but I have not measured how much of the rise is town growth.
- **Dry-season farm clearing.** November to March is when farmers clear and burn land, so a dry-season picture shows the most bare farmland. That happens every year, so it raises every year's count but should not by itself produce a rise that starts in 2024.

The rise after 2023 is far larger than the year-to-year wobble before it, and it shows in the true-colour pictures too, so I think it is real. Two outside sources point the same way, though neither can confirm the size:

- [Galamsey Tracker](https://galamseytracker.org/), which its [About page](https://galamseytracker.org/about) says is run by an independent citizen, maps land cleared for mining every week and publishes its [data](https://galamseytracker.org/data). It keeps only the last 12 months. In the months that overlap my 2026 picture, 29 November 2025 to 31 March 2026, it lists 46 newly cleared patches inside my square, about 95 hectares, 44 of them on land with no licence to mine (downloaded 1 Dec 2026). It counts only fresh clearing of a hectare or more, while I count all bare ground, so the two numbers measure different things. Both show active clearing in the 2026 dry season.
- For the early years, [Forkuor and colleagues](https://doi.org/10.3390/rs12060911) found the area of new illegal mining along rivers in south-western Ghana, including the Offin, falling each year from 2016 to 2019. They wrote that this suggests efforts to stop illegal mining were working at the time. That fits the flat stretch in my chart.

What would confirm it: a few hundred hand-drawn pits and ponds to measure accuracy against, a check against published mining maps for the years they overlap, and reports from people on the ground in Dunkwa.

## Existing maps track clearing, not the river

For this month's clearing near a town, Galamsey Tracker (above) is the place to look; it also checks each patch against the Minerals Commission's licence register. Researchers have mapped galamsey once a year from radar ([Forkuor et al. 2020](https://doi.org/10.3390/rs12060911)) and with a neural network trained on Sentinel-2 images ([Gallwey et al. 2020, University of Exeter](https://ore.exeter.ac.uk/repository/handle/10871/122294)).

What I did not find is a consistent record of one stretch of river going back to 2017, or any measure of the river itself. The Tracker's own [method page](https://galamseytracker.org/method/) says it tried measuring how muddy rivers look from space and dropped it:

![Galamsey Tracker method page, section 'What we tried that did not work', with the River colour item highlighted: the change from one picture to the next was bigger than the change from one year to the next, so it cannot show a trend](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/src-galamsey-tracker-river-colour.jpg "galamseytracker.org/method, captured 1 Dec 2026. Highlight added.")

That is the next question for this series. Water samples taken in May 2021 at three points on the Pra, which the Offin flows into, showed turbidity of [2,010 to 2,745 NTU](https://pmc.ncbi.nlm.nih.gov/articles/PMC9793277/), over 400 times the WHO guideline. My plan is to read river colour only from the middle of the channel, use every clear image in a season rather than one, and check the result against field measurements like those. If that still cannot beat the picture-to-picture noise the Tracker found, radar and field samples are the fallback.

## What this adds up to

Around Dunkwa-on-Offin, free satellite images show about 530 hectares more bare ground in the 2026 dry season than the 2017 to 2023 average, and more than twice the open water of 2017, with the new damage climbing up side streams that were forest in 2017. I trust the direction more than the exact size until the map is checked against hand-drawn outlines. For this month's clearing, use [Galamsey Tracker](https://galamseytracker.org/). I will publish the code and the yearly numbers once that check is done.

*Part 7 of the series on free satellite and climate data. [Part 1](/earth-observations-promise-and-barriers-a-down-to-earth-view/) listed what stops satellite data being used, starting with clouds.*
