---
title: "Ten years of free satellite images: bare ground around Dunkwa-on-Offin more than doubled after 2023"
date: 2026-12-01T12:00:00+01:00
published: false
author: Richard
category: "Space & Satellites"
tags: [Ghana, Galamsey, Mining, Sentinel, Earth Observation, Satellites, Water]
description: "Free Sentinel-2 images of a 13 km square around Dunkwa-on-Offin show bare ground roughly flat from 2017 to 2023, then more than double that level by 2026. How I measured it, why clouds make it hard, and a first check of how much of it is mining."
key_points:
  - "Outside the town, bare ground in a 13 by 13 km area around Dunkwa-on-Offin averaged about 430 hectares from 2017 to 2023, then rose every year to about 960 hectares in 2026."
  - "Open water and ponds in the same area went from 136 to 321 hectares, which fits mining pits filling with water."
  - "The area gets only about 14 clear Sentinel-2 images a year, and none from June to September."
  - "In a by-eye check of 15 random bare pixels a year, about half looked like mining; the rest were mostly villages, roads and fields. That puts the mining part of the rise at very roughly 150 to 300 hectares."
image: /assets/images/posts/covers/offin_mining_from_space_cover.jpg
image_alt: "Flat illustration of a muddy river winding through dark forest with sand-coloured pits and ponds on both banks, seen from above inside a satellite image frame, with the headline 'Bare ground on the Offin, seen from space' and '2017 to 2026'"
series: "Free Satellite and Climate Data"
series_part: 7
content_type: analysis
ai_assistance:
  - drafting
  - code
layout: post
---

Free satellite images of the land around Dunkwa-on-Offin, a gold-mining town on the Offin River in Ghana's Central Region, show bare ground averaging about 430 hectares a year from 2017 to 2023, then rising every year to about 960 hectares by 2026. Open water and ponds, which is what new mining pits look like from above, more than doubled over the decade. I checked the result against Galamsey Tracker's weekly mining map and by eye. The rise in bare ground holds up, but only about half of the bare ground looks like mining, so the mining part of the rise is probably smaller: very roughly 150 to 300 hectares.

![Flat illustration of a muddy river winding through dark forest with sand-coloured pits and ponds on both banks, seen from above inside a satellite image frame, with the headline 'Bare ground on the Offin, seen from space' and '2017 to 2026'](/assets/images/posts/covers/offin_mining_from_space_cover.jpg "Bare ground on the Offin, seen from space")

The mining here is mostly galamsey, illegal small-scale gold mining. [Galamsey Tracker](https://galamseytracker.org/), an independent site run by a citizen that maps mining clearance in Ghana every week, lists 46 clearings in this area first seen between late November 2025 and March 2026, and 44 of them are on land with no licence to mine. If you are new to galamsey, [What is galamsey?](/what-is-galamsey-illegal-gold-mining-in-ghana/) explains what it is and what it does to rivers.

## Bare ground more than doubled after 2023

From 2024 bare ground grew every dry season, to about 964 hectares in 2026, about 530 hectares above the 2017 to 2023 average. That is more than 5 square kilometres, or about 750 football pitches. I measured a square of about 13 by 13 km (roughly 17,000 hectares) centred on Dunkwa-on-Offin. A hectare is a square 100 m on each side, about one and a half football pitches. For each year I made one picture from the dry season, November of the year before to March, so "2026" means November 2025 to March 2026. Then I counted how many hectares look like bare ground and how many look like water. I left the town itself out, because roofs and roads look like bare ground to this method.

![Line chart of hectares per year from 2017 to 2026. Bare ground outside the town: 464, 460, 392, 356, 452, 494, 395, 562, 788 and 964 hectares. Open water and ponds: 136, 142, 89, 157, 166, 177, 198, 241, 220 and 321 hectares.](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/yearly-areas.png "Bare ground and water around Dunkwa-on-Offin, dry season each year")

From 2017 to 2023, bare ground moved between about 350 and 500 hectares with no clear direction. The wobble may come from haze, and from using the same cut-off values every year when light conditions differ.

Water rose from 136 to 321 hectares over the decade. Mining pits fill with rainwater and groundwater, so new ponds next to bare ground are a typical sign of galamsey. Galamsey Tracker uses the same sign and notes on its [method page](https://galamseytracker.org/method/) that farms, roads and building sites rarely leave ponds behind.

The maps show where the change happened. Orange is bare ground and blue is water:

![Four panels. Top: true-colour dry-season images of the area for 2017 and 2026, with the brown Offin River crossing from the north-west to the east and more cleared land along it and its tributaries in 2026. Bottom: the same years classified, with water in blue and bare ground in orange, showing more orange and blue along the river and in the north and south-west in 2026.](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/before-after-2017-2026.jpg "Dry season 2017 and 2026 around Dunkwa-on-Offin. Contains modified Copernicus Sentinel data")

In 2017 most of the bare ground sits along the main river. By 2026 it has spread up the side streams in the north and south-west, where the 2017 picture shows forest.

## About half the bare ground looks like mining

In a by-eye check of 45 random "bare" pixels, about half looked like mining. I also compared my map with Galamsey Tracker's.

### By eye: about half is mining

I picked 15 random pixels that the method calls bare, outside the town, for each of 2017, 2021 and 2026, and looked at each in the true-colour picture:

| Year | Looks like mining | Clearly not mining | Can't tell at 20 m |
|---|---|---|---|
| 2017 | 7 | 2 | 6 |
| 2021 | 6 | 3 | 6 |
| 2026 | 8 | 7 | 0 |

![Fifteen small true-colour image chips from the 2026 dry season, each 600 m across with a red square on one random pixel the method calls bare. About half show mining pits, tailings and ponds; the others show village roofs, a laterite road and a cleared field.](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/random-bare-pixels-2026.png "Fifteen random 'bare' pixels from 2026. Contains modified Copernicus Sentinel data")

In 2026 the mistakes were villages, a road and a cleared field: real bare ground, but not mining. In 2017 and 2021 haze made many pixels hard to judge. If I apply these shares to the chart, mining in 2026 comes to about 8 in 15 of 964 hectares, roughly 510. In 2017 it was between 7 in 15 and 7 in 9 of 464 hectares, depending on how the unclear pixels fall, so roughly 220 to 360. That puts the mining part of the rise at very roughly 150 to 300 hectares. The rest is probably villages, roads and fields growing outside the 2021 town mask, though some of the unclear 2017 pixels could be haze, which I have not measured. Fifteen pixels a year is a small sample, so these are rough bounds, not measurements.

### Against Galamsey Tracker: it catches about half the Tracker's patches

The Tracker publishes its [data](https://galamseytracker.org/data) openly; its [About page](https://galamseytracker.org/about) says an independent citizen runs it. In the months that overlap my 2026 picture, 29 November 2025 to 31 March 2026, it lists 46 newly cleared patches inside my square, about 95 hectares in total (downloaded 1 Dec 2026). The Tracker publishes each patch as a point with an area, so I drew a circle of the same area around each point. In 23 of the 46 circles, at least a quarter of the ground is bare on my 2026 map, so my method picks up about half of the Tracker's patches clearly. Another 17 show only a few bare pixels, and 6 show none. If the Tracker's 95 hectares in one dry season were typical of 2024 to 2026, three seasons would add up to roughly 300 hectares of fresh clearing before any old pits grew back, which sits at the top of my 150 to 300 hectare range.

Most of what my map calls new bare ground is not in the Tracker's list. Of the pixels that switched to bare between 2025 and 2026, only about 40 hectares fall inside the Tracker's circles, which cover just 95 hectares between them. Of the eight largest new bare areas outside the circles, four looked like mining spreading along the river, two were the edge of a settlement, and two were bright streaks that look like haze or leftover cloud.

Single pixels also flip both ways from one year to the next: some turn bare, others turn back as pits fill with water, old pits grow back or haze clears. That noise largely cancels out in the yearly totals. A climb in three dry seasons running, from 2024 to 2026, is harder to explain as noise, which is why I read the trend and not single-pixel changes.

## Why after 2023?

The images show when the ground changed, not why, and part of the rise is probably villages and roads rather than mining. With that caveat, the flat years line up with enforcement. Operation Vanguard, a joint [military and police task force](https://www.graphic.com.gh/news/general-news/operation-vanguard-launched-to-wipe-out-galamsey.html) against galamsey, started in 2017. [Forkuor and colleagues](https://doi.org/10.3390/rs12060911) measured new illegal mining along rivers in south-western Ghana, including the Offin, at 102, 60 and 33 km² in three successive year-pairs from 2015 to 2019, and wrote that "the observed decreasing trend in new illegal mining areas suggests that efforts at stopping illegal mining yielded positive results in the period investigated".

Three later changes reported in the news fit the rise. The first two came one to three years before it, and record gold prices came during it. I cannot test which one mattered here:

- Operation Vanguard was [suspended in May 2021](https://www.myjoyonline.com/activities-of-operation-vanguard-suspended-by-government/).
- Legislative Instrument 2462, passed in November 2022, [allowed mining concessions in protected forests](https://www.aljazeera.com/features/2025/1/22/as-gold-prices-surge-ghana-faces-looming-crisis-over-illegal-mining). It was [revoked in December 2025](https://www.citinewsroom.com/2025/12/govt-revokes-l-i-2462-bans-mining-in-forest-reserves/).
- Gold prices hit record highs, and [Al Jazeera reported in January 2025](https://www.aljazeera.com/features/2025/1/22/as-gold-prices-surge-ghana-faces-looming-crisis-over-illegal-mining) that small-scale miners said they earn about $70 to $100 a day. Ghana's national minimum wage for 2026 is [GH¢21.77 a day](https://allafrica.com/stories/202511110159.html), about US$1.90 at November 2026 rates, so the miners' figure is roughly 35 to 50 times as much.

What this does to the water is covered in [What is galamsey?](/what-is-galamsey-illegal-gold-mining-in-ghana/), including treatment plants that had to shut because the river water was too muddy to treat. All of the numbers above depend on getting clear pictures of the ground, which is the hard part here.

## Clouds leave about 14 usable images a year

Only about 14 Sentinel-2 images a year show this stretch of river clearly, and none from June to September. The European Space Agency's Sentinel-2 satellites photograph the area every few days, but most of those pictures show clouds. I measured how often a 2 km patch of the river was at least 60% clear, using each image's own cloud map, for 2023 to 2025:

![Bar chart of clear Sentinel-2 images per month over a 2 km test area, averaged over 2023 to 2025: January 3.3, February 1.7, March 1.3, April 1.0, May 1.0, June to September 0, October 0.7, November 1.7, December 3.3. About 14 a year.](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/clear-images-per-month.png "Clear Sentinel-2 images per month over the Offin, 2023 to 2025")

Researchers on this region have hit the same wall. Forkuor, Ullmann and Griesbeck wrote in 2020 that ["excessive cloud cover in the area has limited the use of optical remote sensing data"](https://doi.org/10.3390/rs12060911) for mapping galamsey, which is why they used radar.

![Abstract of Forkuor, Ullmann and Griesbeck, 'Mapping and Monitoring Small-Scale Mining Activities in Ghana using Sentinel-1 Time Series (2015-2019)', Remote Sensing 2020, describing cloud cover limiting optical data and a decreasing trend in new illegal mining areas from 2016 to 2019](/assets/images/posts/mining-around-dunkwa-on-offin-from-space-2017-2026/src-forkuor-2020-abstract.jpg "Abstract of Forkuor et al. (2020) on mdpi.com, captured 1 Dec 2026")

So instead of relying on one image per year, I stacked the eight least cloudy images from each dry season; every season from 2017 to 2026 had at least eight to choose from. For every pixel I took the middle value of the cloud-free observations, which statisticians call the median. A median composite like this fills the gaps that clouds leave in any single image.

## How the method works

Everything here is free and needs no account. Microsoft's [Planetary Computer](https://planetarycomputer.microsoft.com/) hosts the whole Sentinel-2 archive in a format that lets you read only the corner of an image you need. Finding the images for one dry season takes a few lines of Python. The cloud filter here is on the whole image tile, about 100 km across,, which is a looser test than the 60% clear patch above:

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

Each image comes with a scene classification layer, a per-pixel label that marks cloud, cloud shadow and missing data. After reading each band into an array and blanking the cloudy pixels, the rest is a few lines of NumPy:

```python
import numpy as np

# Images processed from January 2022 (processing baseline 4.0 and later) store
# reflectance with an offset of 1000; remove it before dividing by 10,000:
#   refl = (raw - 1000) / 10000 if baseline >= 4.0 else raw / 10000
# stack[band] has shape (images, rows, cols); cloudy pixels are NaN
m = {band: np.nanmedian(stack[band], axis=0) for band in stack}

ndvi  = (m["nir"] - m["red"]) / (m["nir"] + m["red"])
mndwi = (m["green"] - m["swir1"]) / (m["green"] + m["swir1"])
bsi   = (m["swir1"] + m["red"] - m["nir"]) / (m["swir1"] + m["red"] + m["nir"])  # simplified, no blue band

water = mndwi > 0
bare  = ~water & (ndvi < 0.25) & (bsi > 0)
```

Skipping the offset step would shift every index from 2022 onwards and fake a step in the trend. A pixel counts as water when it reflects more green light than shortwave infrared light, which water absorbs strongly; this is the modified normalised difference water index, MNDWI, from [Xu (2006)](https://doi.org/10.1080/01431160600589179). It counts as bare ground when it is not water, has little green vegetation (the vegetation index NDVI below 0.25), and reflects more red and shortwave infrared than near-infrared, as bare soil does. That last test is a simplified bare soil index; the usual version also uses the blue band. Everything else, forest, farms and grass, falls into a third class.

I worked at 20 m pixels, because Sentinel-2's shortwave infrared band comes at that resolution. To leave out the town, I used the built-up class from ESA's [WorldCover 2021](https://esa-worldcover.org/en) land cover map, which covers about 6% of the area. Without that step the bare count roughly doubles every year. The whole run, ten dry seasons, took about 70 minutes on a laptop.

## What else could be wrong

The biggest source of error is what the checks above found: villages, roads and fields outside the 2021 town mask count as bare ground, and they grew too. Four smaller ones remain. The cut-off values are standard starting points, not tuned for this river, and muddy water can sit close to the line between water and bare ground. The 2017 and 2021 pictures still have hazy patches that the cloud map missed, so I would not read anything into single-year dips such as 2023. A pit smaller than about 60 m across, about the width of a football pitch, is missed or blurred into its neighbours. And November to March is when farmers clear and burn land, which raises every year's count, though it should not by itself produce a rise that starts in 2024.

What would settle it: a few hundred hand-drawn outlines of pits, ponds, villages and roads to measure accuracy against, a mask for villages, and reports from people on the ground in Dunkwa.

## What this adds up to

Around Dunkwa-on-Offin, free satellite images show about 530 hectares more bare ground in the 2026 dry season than the 2017 to 2023 average, and more than twice the open water of 2017, with bare ground climbing up side streams that were forest in 2017. About half of that bare ground looks like mining in a small by-eye check, which puts the mining part of the rise at very roughly 150 to 300 hectares. My method clearly picks up about half of the clearings Galamsey Tracker lists. So I trust the direction of the trend more than its size until the map is checked against hand-drawn outlines.

For this month's clearing near Dunkwa, use [Galamsey Tracker](https://galamseytracker.org/), which also checks each patch against the Minerals Commission's licence register. For earlier years, researchers have mapped galamsey once a year from radar ([Forkuor et al. 2020](https://doi.org/10.3390/rs12060911)) and with a neural network trained on Sentinel-2 images ([Gallwey et al. 2020, University of Exeter](https://ore.exeter.ac.uk/repository/handle/10871/122294)). I will publish my code and yearly numbers, labelled as a first pass, with the next post.

*Part 7 of the series on free satellite and climate data. [Part 1](/earth-observations-promise-and-barriers-a-down-to-earth-view/) listed what stops satellite data being used, starting with clouds. The river itself is next.*
