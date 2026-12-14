---
date: 2026-10-01T17:00:00+02:00
published: true
author: Richard
tags:
  - Technology
  - APIs
  - Python
  - NASA
  - Web Development
key_points:
  - "NASA's Astronomy Picture of the Day (APOD) has migrated from its legacy HTML layout at 'apod.nasa.gov' to a WordPress-based content management platform at 'science.nasa.gov/apod/'."
  - "The new architecture includes a headless WordPress backend, a direct REST API endpoint, and an old api.nasa.gov endpoint that returned errors when tested on 14 December 2026."
  - "Developers must update their code to handle the new JSON response format, which includes a list of post objects, updated URL semantics, and HTML-embedded explanations, as well as address the image path redirect issue."
  - "The migration affects the APOD gallery collection, requiring updates to the GitHub Actions workflow and the use of the new WordPress endpoint for fetching daily imagery."
title: NASA APOD Has Moved. What Changed and What Developers Need to Fix
image: /assets/images/posts/covers/nasa-apod-api-migration-wordpress.jpg
image_alt: NASA APOD API migration illustration showing telescope data moving into a WordPress cloud architecture
layout: post
card_items:
  - name: NASA Science APOD Portal
    alt: NASA Science APOD
    badge_1: Official Site
    badge_2: Primary Source
    description: NASA's revamped Astronomy Picture of the Day home, built on a unified science.nasa.gov infrastructure.
    url: https://science.nasa.gov/apod/
    link_text: Visit NASA APOD
  - name: NASA Open APIs
    alt: NASA Open APIs Portal
    badge_1: Developer Docs
    badge_2: API Reference
    description: Central hub for NASA open data catalogs and API keys.
    url: https://api.nasa.gov/
    link_text: NASA API Documentation
  - name: New APOD REST Endpoint
    alt: NASA APOD REST API
    badge_1: REST API
    badge_2: WordPress WP-JSON
    description: Direct JSON endpoint serving structured metadata, explanation text, and media assets.
    url: https://science.nasa.gov/wp-json/wp/v2/apod-basic
    link_text: View Endpoint
category: "Web & Software"
---

NASA's Astronomy Picture of the Day (APOD) is one of the oldest living institutions on the World Wide Web. For over three decades, millions of space enthusiasts, students, researchers, and hobbyist coders have visited the service daily to view imagery captured by deep space observatories, planetary rovers, and amateur astrophotographers.

![NASA APOD API migration illustration showing telescope data moving into a WordPress cloud architecture](/assets/images/posts/covers/nasa-apod-api-migration-wordpress.jpg)

In 2026 NASA has moved the platform from its classic, raw HTML layout at `apod.nasa.gov` to an integrated content management platform at `science.nasa.gov/apod/`. 

The developer API changed with it. If you maintain a script, bot, smart display or photo frame that pulls from APOD, this post covers what changed and how to fix it. I updated it on 14 December 2026 after testing both endpoints again.

## About NASA APOD

Astronomy Picture of the Day was created in June 1995 by professional astronomers Robert Nemiroff (Michigan Technological University) and Jerry Bonnell (NASA Goddard Space Flight Center). The concept was straightforward: publish a single photograph or video of astronomical interest each day, accompanied by a brief explanation written by a professional astronomer, complete with hyperlinks to deeper scientific literature and image credits.

When APOD launched in 1995, the web was tiny. APOD ran on basic static HTML files served directly through an HTTP server at Michigan Tech and later mirrored through NASA servers. There was no client-side JavaScript, no complex responsive stylesheet, and no dynamic CMS. A typical page consisted of a `<center>` tag, an image tag, bold headings, and a single paragraph of text followed by author credits.

Because of that simplicity, APOD remained lightweight, indestructible, and universally readable on any device capable of rendering basic HTML, from ancient text browsers like Lynx to modern smartphones. Over 30 years, it cataloged thousands of celestial events, from the Shoemaker-Levy 9 comet impacts on Jupiter to high-resolution JWST deep fields.

## How the old API worked

In the early days of programming with APOD, there was no official API. Developers who wanted to show the daily photo on their own websites or desktop widgets wrote simple screen scrapers with tools like `curl`, `BeautifulSoup`, or regular expressions. The predictable HTML markup made it easy to locate the image URL and the text between the bold explanation tags.

Around 2015, NASA centralized its developer tools under the `api.nasa.gov` initiative. APOD received an official REST API endpoint:

```http
GET https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY
```

This endpoint was convenient. You signed up for a free developer key (or used the rate-limited `DEMO_KEY`), sent a GET request, and received a clean JSON payload:

```json
{
  "date": "2026-04-10",
  "explanation": "A massive cluster of hot young stars...",
  "hdurl": "https://apod.nasa.gov/apod/image/2604/cluster_hubble_big.jpg",
  "media_type": "image",
  "service_version": "v1",
  "title": "Star Cluster in the Large Magellanic Cloud",
  "url": "https://apod.nasa.gov/apod/image/2604/cluster_hubble_standard.jpg"
}
```

The payload included everything a developer needed: both standard and high-resolution URLs, publication dates, and clean strings without HTML markup. Thousands of mobile apps, browser extensions, and background wallpapers were built on this foundation.

## Who uses it

APOD feeds many kinds of projects:

1. **Classrooms and Planetariums**: Science teachers and educators use the feed for morning warm-ups, science trivia, and planetarium display screens.
2. **Mobile and Desktop Wallpaper Apps**: Popular open-source utilities on macOS, Windows, Linux, Android, and iOS fetch the APOD daily image to refresh desktop backgrounds automatically.
3. **Smart Home Displays and Digital Frames**: Raspberry Pi home dashboards (MagicMirror), e-ink calendar boards, and digital picture frames rely on the lightweight payload.
4. **Community Bots**: Discord, Telegram, Mastodon, Bluesky and Reddit bots post the picture of the day into general interest channels.
5. **Personal Portfolios and Blogs**: Sites like this one curate space imagery alongside personal technical writing.

Because the old API was stable for over a decade, hundreds of libraries, tutorial projects, and unattended scripts were written with the assumption that the `api.nasa.gov/planetary/apod` contract would never change.

## What changed

NASA moved APOD to `science.nasa.gov`, its unified web platform. These are the changes that matter to developers.

### 1. New website
The daily picture now lives at [science.nasa.gov/apod](https://science.nasa.gov/apod/), on a WordPress backend.

### 2. The old API now passes requests through
NASA's [`apod-api` README](https://github.com/nasa/apod-api#readme), last updated on 10 September 2026, says the old API was rewired to pass calls to the new WordPress endpoint. It also says the repository will be archived on 1 December 2026, and that "you should not need to update your code or projects at this time."

### 3. The old endpoint was failing when I tested it
On 14 December 2026, every request I sent to `api.nasa.gov/planetary/apod` returned a 503 error. NASA's README does not mention a shutdown, so this may be temporary. The new endpoint answered normally, so I recommend calling it directly.

### 4. The new REST endpoint
The direct, primary endpoint for accessing APOD data is now NASA's WordPress REST API endpoint:

```http
GET https://science.nasa.gov/wp-json/wp/v2/apod-basic
```

This endpoint returns structured JSON directly from the new CMS backend.

## What you need to do (for developers)

Point your script at the new endpoint and update your response parser.

### The new JSON response
A request with no parameters returns a list of recent posts, newest first (25 when I tested it). This is the first item on 14 December 2026, shortened:

```json
[
  {
    "date": "2026-12-14",
    "post_id": 1533185,
    "title": "Wings of the Seagull Nebula",
    "permalink": "https://science.nasa.gov/image-article/apod/apod-2026-december-14-wings-of-the-seagull-nebula/",
    "media_type": "image",
    "explanation": "<strong>Explanation:</strong> This celestial seagull seems to have two sets of wings...",
    "copyright": "<a href=\"https://app.astrobin.com/u/silengrand\">Yaguang Wan</a>",
    "url": "https://science.nasa.gov/image-article/apod/apod-2026-december-14-wings-of-the-seagull-nebula/",
    "hdurl": "https://assets.science.nasa.gov/content/dam/science/cds/apod/apod/2026/december/Seagull_Wan_4718.jpg"
  }
]
```

### Key differences to account for

1. **List instead of object:** take `response[0]` for the latest picture.
2. **`url` is now a web page:** in the old API `url` was the image file. It now points to the article, and `hdurl` holds the image. A script that downloads `data["url"]` will save HTML.
3. **HTML inside text fields:** `explanation`, `copyright` and `credit` can contain tags and links. Strip them before showing them in a terminal, a native label or plain Markdown.

### The image path redirect gotcha

Old image links also broke. Historically, APOD images were hosted directly under URLs like `https://apod.nasa.gov/apod/image/YYMM/filename.jpg`.

With the migration, requests to `apod.nasa.gov/apod/image/...` no longer return image binaries. Instead, the legacy web server returns an HTTP `301 Moved Permanently` redirecting to the HTML landing page `https://science.nasa.gov/apod/`.

This creates a subtle failure mode:
- In web browsers, an `<img src="https://apod.nasa.gov/apod/image/...">` tag follows the 301 redirect and receives an HTML document instead of image data. The browser fails to decode the image, fires the `onerror` event, and displays a broken image icon or fallback placeholder.
- In automated download scripts, downloading the URL without validating `Content-Type` saves an HTML file with a `.jpg` extension to disk.

Modern direct image assets now live on NASA's dedicated CDN:
```text
https://assets.science.nasa.gov/dynamicimage/assets/science/cds/apod/...
```

If you maintain existing databases or archives referencing `apod.nasa.gov/apod/image/`, you cannot rely on transparent HTTP redirects to resolve the binary images. You must update your records to reference the new direct CDN URLs provided by the `hdurl` field in the API, or self-host your image assets.

## How the changes affected this site

This site has a [NASA APOD gallery](/gallery/nasa-apod/) that archives daily imagery. A GitHub Actions workflow runs every night at midnight UTC to query NASA, generate a structured markdown post with frontmatter metadata, and commit it to the repository.

### What Broke
On the day NASA transitioned traffic to the new WordPress infrastructure, our nightly GitHub Action failed, and several gallery cards broke. 

Four issues disrupted the sync pipeline:
1. **Broken Scraping Fallback**: Our backup scraper was targeting patterns specific to the 1995-era HTML tables on `apod.nasa.gov`. When the site redirected to `science.nasa.gov`, regex patterns looking for `<IMG SRC="...">` and `<center><b>` failed to match anything.
2. **Image Link Inversion**: In the updated API responses, the `url` key stopped pointing to direct image binaries and began returning the WordPress article permalink. The build pipeline wrote web URLs into gallery markdown files instead of media links, creating empty gallery cards.
3. **Legacy Image 301 Redirects**: Existing gallery entries that referenced `apod.nasa.gov/apod/image/...` stopped loading because those URLs now issue 301 redirects to the NASA Science homepage rather than serving the raw image file. The browser attempted to parse the redirected HTML as image data, causing gallery images to disappear and fallback placeholders to display.
4. **Raw HTML Explanations**: The explanation text imported with leading `<strong>Explanation: </strong>` strings and unbalanced paragraph tags, which cluttered the clean reading view.

### How We Fixed It
We updated our fetch script at `.github/scripts/fetch_nasa_apod.py` to point directly to the new WordPress endpoint:

```python
import json
import os
import re
import urllib.request
from html import unescape

APOD_API_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic"

def fetch_from_api():
    req = urllib.request.Request(
        APOD_API_URL,
        headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        data = json.loads(response.read().decode('utf-8'))
        if isinstance(data, list) and len(data) > 0:
            return data[0]
        return data
```

Next, we updated our payload normalization logic:

```python
# Extract and sanitize the explanation
explanation = data.get("explanation", "").strip()
explanation = re.sub(r'<strong>\s*Explanation:\s*</strong>', '', explanation, flags=re.IGNORECASE)
explanation = re.sub(r'<[^>]+>', '', explanation)
explanation = ' '.join(explanation.split())

# Use hdurl for the direct image file, falling back cleanly
raw_url = data.get("hdurl") or data.get("url", "")
```

We also added a fallback web crawler that parses the new modern layout if the JSON endpoint encounters downtime, ensuring our daily updates never stall. With these updates merged and deployed in our `v1.3.1` release, our daily automated syncs are once again running smoothly.

## Extra details and best practices

If you are planning your own migration, keep these additional operational details in mind:

### Caching and Polling Frequency
APOD only updates once every 24 hours (generally between midnight and 04:00 UTC). Do not poll the endpoint every five minutes. Set up a daily cron job or timer, cache the response in local storage or a database, and serve that cached payload to your clients. The old API also had [rate limits](https://api.nasa.gov/) per key.

### Video Entries
APOD is not always a photograph. Several times a month, NASA features a YouTube video, a Vimeo animation, or a high-framerate simulation. The `media_type` field in the response will indicate `"video"`. Always verify that `media_type == "image"` before attempting to download image bytes or set a system desktop wallpaper. For videos, extract the embed URL or direct video link instead.

### Licensing and Image Credits
NASA images created by government employees (such as Hubble, Webb, Curiosity, and Perseverance data) are in the public domain. However, a significant percentage of APOD features belong to private photographers, observatories, or university teams who grant NASA one-time publishing permissions. 

Always inspect and credit the `copyright` field when republishing or redistributing APOD content. Respecting photographer attribution keeps services like APOD sustainable for the astronomical community.

### Status on 14 December 2026
- The new site and the `apod-basic` endpoint are live.
- The old `api.nasa.gov` endpoint returned 503 errors in my tests.
- [NASA's README](https://github.com/nasa/apod-api#readme) announces the archiving of the `apod-api` repository on 1 December 2026. GitHub did not yet show it as archived.
