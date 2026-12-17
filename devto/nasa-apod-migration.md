---
title: "NASA Moved Its Astronomy Picture of the Day. How to Fix Apps That Use It"
description: "NASA's Astronomy Picture of the Day has a new API. The url field now returns a web page, old image links redirect, and text fields contain HTML. Here is what to change."
tags: [api, python, webdev, githubactions]
date: 2026-12-17
author: Richard
category: "Web & Software"
image: /assets/images/posts/covers/nasa-apod-api-migration-wordpress.jpg
image_alt: "A telescope feeding space data into a cloud of web servers"
published: false
source_post: _posts/2026-10-01-nasa-apod-has-migrated-here-is-whats-changing-and-what-developers-must-do.md
---

Since 1995, NASA has published one space picture a day on a site called Astronomy Picture of the Day (APOD), each explained by a professional astronomer. Developers use its free API (a web address that returns the day's picture as data) to change desktop wallpapers, fill digital photo frames and post to chat channels.

![A telescope feeding space data into a cloud of web servers](/assets/images/posts/covers/nasa-apod-api-migration-wordpress.jpg)

In 2026 NASA moved APOD from `apod.nasa.gov` to `science.nasa.gov/apod/`, and apps built for the old site can now save a web page where they expect a picture, show broken images or get server errors. It happened to the gallery on my site, which a nightly job fills with the picture.

## Where you might see it

The footer of [my site](https://rdjarbeng.com) uses the latest APOD picture as its background:

![The footer of rdjarbeng.com with a photo of meteors over two bare trees behind the contact details](/assets/images/posts/nasa-apod/use-footer.jpg)
*The footer on rdjarbeng.com, captured 17 December 2026. Photo: Eder Galway, via APOD.*

My [countdown app](https://rcountdown.netlify.app/html/today.html) loads it when you haven't set a background of your own:

![A day counter app showing 351 of 365 over a faded photo of meteors and bare trees](/assets/images/posts/nasa-apod/use-countdown.jpg)
*The countdown app, captured 17 December 2026. Photo: Eder Galway, via APOD.*

People also put it on smart mirrors. [MMM-APOD](https://github.com/grenagit/MMM-APOD) is a module for MagicMirror, a screen behind a two-way mirror, and it already calls the new address:

![Project screenshots showing space pictures with their titles on a smart mirror display](/assets/images/posts/nasa-apod/use-magicmirror.jpg)
*MMM-APOD's own examples, captured from its GitHub page on 17 December 2026.*

## What the old API returned

You sent a request with a free key (or `DEMO_KEY`) to this address:

```http
GET https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY
```

It answered with one object in plain text, and `url` was the image file:

```json
{
  "date": "2026-04-10",
  "title": "Star Cluster in the Large Magellanic Cloud",
  "media_type": "image",
  "explanation": "A massive cluster of hot young stars...",
  "url": "https://apod.nasa.gov/apod/image/2604/cluster_hubble_standard.jpg",
  "hdurl": "https://apod.nasa.gov/apod/image/2604/cluster_hubble_big.jpg"
}
```

## Switch to the new address

NASA's [`apod-api` README](https://github.com/nasa/apod-api#readme) (last updated 10 September 2026) says the old address passes your call to the new one and that "you should not need to update your code or projects at this time." In my tests on 14 and 17 December, though, the old address returned a 503 server error every time. The errors may be temporary, but I would call the new address directly, which needed no key in my tests:

```http
GET https://science.nasa.gov/wp-json/wp/v2/apod-basic
```

![The NASA apod-api README note saying the old API passes calls to the new endpoint](/assets/images/posts/nasa-apod/src-apod-readme.jpg)
*NASA's apod-api README, captured 17 December 2026.*

## What is different in the new response

**You get a list.** The new address returns recent entries, newest first (25 when I tried it), so take the first one. This is part of it on 17 December 2026:

```json
[
  {
    "date": "2026-12-17",
    "title": "Geminids Between Winter Walnut Trees",
    "media_type": "image",
    "url": "https://science.nasa.gov/image-article/apod-2026-december-17-geminids-between-winter-walnut-trees/",
    "hdurl": "https://assets.science.nasa.gov/content/dam/science/cds/apod/apod/2026/december/Nogales_Geminidas.jpeg"
  }
]
```

**`url` is now a web page.** A script that downloads `url` saves the article's HTML. The picture is at `hdurl`, the full-size file, so resize it if your screen or chat service needs something smaller.

**Text fields contain HTML.** `explanation`, `copyright` and `credit` can include tags and links, so strip them before showing the text.

## A Python script that works

This saves today's picture and prints its title, credit and explanation, using only the standard library. It stops on video days, and it checks that the download is an image:

```python
import json
import re
import urllib.request
from html import unescape

URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic"

def clean(text):
    text = re.sub(r"<strong>\s*Explanation:\s*</strong>", "", text or "", flags=re.I)
    text = re.sub(r"<[^>]+>", "", text)
    return " ".join(unescape(text).split())

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "my-apod-script/1.0"})
    return urllib.request.urlopen(req, timeout=60)

with get(URL) as res:
    today = json.load(res)[0]

if today["media_type"] != "image":
    raise SystemExit("Not a picture today, skipping")

with get(today["hdurl"]) as res:
    if not res.headers.get_content_type().startswith("image/"):
        raise SystemExit("hdurl did not return an image")
    with open("apod.jpg", "wb") as f:
        f.write(res.read())

print(clean(today["title"]))
print(clean(today.get("copyright")))
print(clean(today["explanation"]))
```

## Old image links now lead to a web page

A saved link such as `https://apod.nasa.gov/apod/image/...` now answers with a `301` redirect to the APOD home page, so an `<img>` tag shows a broken image and a download script can save HTML with a `.jpg` name. To repair a stored entry, look it up by its date, written as `YYMMDD`. This returns a single object for 1 January 2024, with a working `hdurl`:

```http
GET https://science.nasa.gov/wp-json/wp/v2/apod-basic/240101
```

## What to do now

Call `apod-basic`, take the first entry, check that it is an image and download `hdurl`, then replace any stored `apod.nasa.gov` image links. APOD changes once a day, so fetch it once and reuse your copy. Many pictures belong to independent photographers, so show the `copyright` value wherever you show the image, and read [APOD's page on image rights](https://science.nasa.gov/apod/about-apod/) before republishing one.

The [full post on my blog](https://rdjarbeng.com/nasa-apod-has-migrated-here-is-whats-changing-and-what-developers-must-do/) has more on the history of APOD and how the move broke my gallery.
