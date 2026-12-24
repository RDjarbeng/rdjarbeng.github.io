---
date: 2026-12-24T09:00:00+00:00
published: false
author: Richard
category: Web & Software
tags:
  - video
  - image compression
  - codecs
series: ''
series_part: null
key_points:
  - Video and JPEG store brightness (luma) separately from color (chroma).
  - Chroma is stored at lower resolution because the eye resolves color detail far more coarsely than brightness detail.
  - 4:2:0 subsampling halves the raw data compared with full-color 4:4:4, before any other compression.
  - The trade-off shows up on thin, saturated detail such as red text on a contrasting background.
title: 'Chroma subsampling: why video throws away half its color'
image: ''
image_alt: ''
layout: post
content_type: explainer
ai_assistance:
  - drafting
  - research
card_items: []
---

Most digital video and photos are stored with far less color information than brightness information, and most people never notice. The trick is called chroma subsampling, and it is one of the cheapest compression wins in video.

## Brightness and color are stored separately

Cameras and displays work in red, green and blue. Video formats usually convert that into a different set of channels: **luma** (Y), which is the brightness, and two **chroma** channels (Cb and Cr, often written U and V) that carry the color difference. The conversion loses nothing by itself. What it does is split the picture into a part the eye is very sensitive to and a part it is much less sensitive to.

The [Wikipedia article on chroma subsampling](https://en.wikipedia.org/wiki/Chroma_subsampling) puts the difference at roughly a factor of three: human vision resolves color detail at about a third of the resolution it manages for brightness. So a format can keep luma sharp at full resolution and store chroma at a lower one, with little visible loss.

## Reading the 4:2:0 notation

The numbers describe a block of pixels four wide and two high:

| Scheme | Chroma resolution | Data compared with 4:4:4 |
| --- | --- | --- |
| 4:4:4 | Full, one chroma sample per pixel | 1 (baseline) |
| 4:2:2 | Half horizontally, full vertically | two thirds |
| 4:2:0 | Half horizontally and half vertically | one half |
| 4:1:1 | A quarter horizontally, full vertically | one half |

The arithmetic is simple. Count the samples in the block (4 luma plus the chroma samples) and divide by 12. For 4:2:0 that is (4 + 1 + 1) / 12 = 1/2. With 8-bit samples, 4:4:4 costs 24 bits per pixel and 4:2:0 costs 12.

That halving happens before the codec does any of its normal compression, which is why the technique is everywhere. According to the same article, 4:2:0 is used by MPEG-2 and most H.26x video (including H.264 in most profiles), DVD-Video, Blu-ray, WebP and most JPEG files. Higher-end video often uses 4:2:2, and 4:4:4 shows up in professional capture and some codec profiles.

## Where it shows

Because the color channels are blurrier than the brightness channel, the problems appear where a picture has thin, saturated detail:

- **Color bleeding at sharp edges.** A saturated color next to a contrasting one can smear slightly, and brightness can dip at the boundary.
- **Fine colored lines.** The same article gives alternating one-pixel red and black lines as an example where reconstructed chroma goes out of range and the brightness comes out wrong. Small colored text on a screen recording is the everyday version of this.
- **Interlaced footage.** Applying 4:2:0 to interlaced video can leave comb-like chroma artifacts around moving edges.
- **Mismatched sample positions.** There are several variants of where the chroma sample sits within a 4:2:0 block, so a decoder that assumes the wrong one produces a small color misalignment.

Natural scenes such as faces, landscapes and film footage rarely have this kind of detail, which is why 4:2:0 is the default for streaming and discs. Screen recordings, graphics and anything headed for heavy color grading are where 4:2:2 or 4:4:4 earns its extra data.

## Takeaway

Chroma subsampling is a bet that your eyes will not miss what the format throws away, and for most footage the bet pays off. When a screen capture looks fuzzy around colored text, subsampling is the first thing to check.

## Sources

- [Chroma subsampling, Wikipedia](https://en.wikipedia.org/wiki/Chroma_subsampling): notation, data savings, format list and artifacts.
- [Digital video concepts, MDN](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Video_concepts): background on how video is stored.
