---
title: "NASA APOD Moved and Broke My Nightly Sync. Here Is the Fix"
description: "NASA's Astronomy Picture of the Day has a new API. The url field now returns a web page, old image links redirect, and text fields contain HTML. Here is what to change."
tags: [api, python, webdev, githubactions]
date: 2026-12-14
author: Richard
category: "Web & Software"
image: /assets/images/posts/covers/nasa-apod-api-migration-wordpress.jpg
image_alt: "NASA APOD API migration illustration showing telescope data moving into a WordPress cloud architecture"
published: false
source_post: _posts/2026-10-01-nasa-apod-has-migrated-here-is-whats-changing-and-what-developers-must-do.md
---

If your APOD script started saving web pages, showing broken images or getting 503 errors, the move to a new platform is the likely cause. It happened to me. My site has a gallery that fills itself: a GitHub Actions job runs every night, asks NASA for the Astronomy Picture of the Day (APOD), and commits it as a new entry. When NASA moved APOD in 2026, the job broke and several older pictures stopped loading.

![NASA APOD API migration illustration showing telescope data moving into a WordPress cloud architecture](/assets/images/posts/covers/nasa-apod-api-migration-wordpress.jpg)

If you have a bot, wallpaper script or photo frame that pulls from APOD, check it against the changes below. I tested both APIs again on 14 December 2026.

## What moved

APOD now lives at [science.nasa.gov/apod](https://science.nasa.gov/apod/) on NASA's WordPress site, and the data comes from a new endpoint that needed no API key in my tests:

```http
GET https://science.nasa.gov/wp-json/wp/v2/apod-basic
```

NASA's [`apod-api` README](https://github.com/nasa/apod-api#readme) (last updated 10 September 2026) says the old `api.nasa.gov/planetary/apod` API passes your calls to this endpoint and that you should not need to update your code. It also announces archiving for 1 December. In my tests on 14 December, the old endpoint returned a 503 error every time. It may be temporary, but I would call the new one directly.

## The four things that break

**1. You get a list.** With no parameters the new endpoint returns recent posts, newest first (25 when I tried it). Take the first item for today's picture.

**2. `url` is now a web page.** In the old API, `url` was the image file. Now it points to the article, and `hdurl` holds the full-resolution image, so resize it before posting or displaying it. My job wrote article links into image fields, which left empty gallery cards.

```json
{
  "date": "2026-12-14",
  "title": "Wings of the Seagull Nebula",
  "media_type": "image",
  "url": "https://science.nasa.gov/image-article/apod/apod-2026-december-14-wings-of-the-seagull-nebula/",
  "hdurl": "https://assets.science.nasa.gov/content/dam/science/cds/apod/apod/2026/december/Seagull_Wan_4718.jpg"
}
```

**3. Old image links redirect to a web page.** A link like `https://apod.nasa.gov/apod/image/...` now answers with a `301` to the APOD home page. An `<img>` tag gets HTML and shows a broken image. A download script can save HTML with a `.jpg` name. If you stored those links, replace them with the `hdurl` from the API or host the files yourself. To look up a past day, add the date as `YYMMDD` to the path: `/apod-basic/240101` returns 1 January 2024.

**4. Text fields contain HTML.** `explanation`, `copyright` and `credit` can include tags and links, and the explanation starts with `<strong>Explanation:</strong>`.

## The fix in Python

This script gets today's picture, cleans the text and checks that the download really is an image, using only the standard library:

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

The `media_type` check matters because APOD is sometimes a video. On those days `url` is still the article and `hdurl` may only be a still frame, so decide whether to skip them.

## Before you ship it

- APOD changes once a day, so fetch it once and cache the result.
- Many pictures belong to independent photographers. Show the `copyright` value wherever you show the image.
- Keep the `Content-Type` check in the script. It stops a redirect from being saved as a `.jpg` file.

With these changes my nightly job fills the gallery again. The [full post on my blog](https://rdjarbeng.com/nasa-apod-has-migrated-here-is-whats-changing-and-what-developers-must-do/) has the history of the APOD API and more detail on the migration.
