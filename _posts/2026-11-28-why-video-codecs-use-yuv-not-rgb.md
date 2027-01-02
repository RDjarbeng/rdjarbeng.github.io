---
title: "Why video codecs use YUV instead of RGB"
date: 2026-11-28
published: false
author: Richard
category: "Web & Software"
tags: [Video, Codecs, Compression, Color]
description: "Video compression splits an image into brightness and color, then stores less color. Here is why that works, with the file-size arithmetic for 4:4:4, 4:2:2 and 4:2:0."
key_points:
  - "YUV (more precisely Y'CbCr) separates brightness from color, so a codec can keep full detail in brightness and store less color."
  - "At 1080p, 8-bit 4:2:0 needs 3.11 MB per raw frame, half of the 6.22 MB that 4:4:4 needs."
  - "Human vision resolves color differences at lower spatial resolution than brightness differences, which is the gap subsampling uses."
image: /assets/images/posts/covers/video_yuv_vs_rgb_cover.jpg
image_alt: "A fine color pixel grid, an arrow, then a fine brightness grid plus a coarse 2 by 2 color grid, under the headline 'Why video uses YUV, not RGB' and the line 'Keep brightness in full, store color at lower resolution'"
content_type: explainer
ai_assistance:
  - drafting
  - research
layout: post
---

A raw 1080p frame stored as red, green and blue takes 6.2 MB. The same frame in the format most video files use takes 3.1 MB, and the eye barely notices. The saving comes from storing brightness and color separately.

![A fine color pixel grid, an arrow, then a fine brightness grid plus a coarse 2 by 2 color grid, under the headline 'Why video uses YUV, not RGB' and the line 'Keep brightness in full, store color at lower resolution'](/assets/images/posts/covers/video_yuv_vs_rgb_cover.jpg)

Camera sensors record red, green and blue light, and screens display it. In between, a video file stores something else, usually called YUV.

## Why color can be stored at lower resolution

Human vision does not treat brightness and color equally. K. T. Mullen measured contrast sensitivity to red-green and blue-yellow gratings in a [1985 paper in the Journal of Physiology](https://pmc.ncbi.nlm.nih.gov/articles/PMC1193381). The limit of detail for color gratings was about 11 to 12 cycles per degree, and above about 0.5 cycles per degree the brightness-only gratings were more detectable than the color ones. In plain terms, fine detail is seen mostly through brightness, and color can be blurrier without anyone noticing.

Wikipedia's [chroma subsampling](https://en.wikipedia.org/wiki/Chroma_subsampling) article summarises the practical result: the visual system is much more sensitive to variations in brightness than in color, and resolves color at about a third of the resolution of brightness.

For background, the retina holds far more rods than cones. A textbook figure is about [120 million rods and 6 million cones](https://www.lancaster.ac.uk/fas/psych/glossary/cones_and_rods), and a direct count of eight retinas by [Curcio and colleagues in 1990](https://pubmed.ncbi.nlm.nih.gov/2324310/) found about 92 million rods and 4.6 million cones. Those counts describe the hardware, and Mullen's measurements describe the behaviour that matters here.

## Luma and chroma

A YUV-style format splits each pixel into one brightness value and two color-difference values. In the digital video form, written Y'CbCr, Y' is luma, a weighted sum of red, green and blue, and Cb and Cr show how far blue and red sit from that brightness. YUV is the older, looser name for the same idea.

With brightness in its own channel, a codec can store Y' at full resolution and Cb and Cr at lower resolution.

## Chroma subsampling

Subsampling keeps every luma value and stores fewer chroma values. The three common schemes are named by the samples in a block 4 pixels wide and 2 rows high:

| Scheme | Y samples | Cb samples | Cr samples | Total | Share of 4:4:4 |
|---|---|---|---|---|---|
| 4:4:4 | 8 | 8 | 8 | 24 | 100% |
| 4:2:2 | 8 | 4 | 4 | 16 | 67% |
| 4:2:0 | 8 | 2 | 2 | 12 | 50% |

The counts come from the [chroma subsampling](https://en.wikipedia.org/wiki/Chroma_subsampling) reference. [Rec. 601](https://en.wikipedia.org/wiki/Rec._601) is built on 4:2:2, and the same article notes that consumer compression often uses 4:2:0.

## The file-size arithmetic

Take one 1920 by 1080 frame at 8 bits per sample. That is 2,073,600 pixels.

- 4:4:4: 3 samples per pixel, so 6,220,800 bytes (6.2 MB).
- 4:2:2: 2 samples per pixel, so 4,147,200 bytes (4.1 MB).
- 4:2:0: 1.5 samples per pixel, so 3,110,400 bytes (3.1 MB).

At 30 frames per second, raw 4:2:0 video is 3,110,400 bytes times 30 times 8 bits, about 746 megabits per second. One minute is about 5.6 GB. These are my own calculations from the sample counts.

Compare that with what services ask for. YouTube's [recommended upload settings](https://support.google.com/youtube/answer/1722171) list 8 Mbps for 1080p at standard frame rates, using 4:2:0 chroma. So a typical 1080p30 upload is about 93 times smaller than the raw 4:2:0 stream. Subsampling gives the first factor of two. The codec's prediction and transforms give the rest, which is why the order matters: the codec starts from data that is already half the size.

Subsampling does cost something on sharp colored edges, such as red text on a blue background, which is why screen recording and some graphics work use 4:4:4.

## Where subsampling shows

The [chroma subsampling](https://en.wikipedia.org/wiki/Chroma_subsampling) reference lists the known side effects, all of them on thin, saturated detail:

- **Color bleeding at sharp edges.** A saturated color next to a contrasting one can smear slightly, and brightness can dip at the boundary.
- **Fine colored lines.** Alternating one-pixel red and black lines are a documented case where reconstructed chroma goes out of range and the brightness comes out wrong. Small colored text in a screen recording is the everyday version.
- **Interlaced footage.** Applying 4:2:0 to interlaced video can leave comb-like chroma artifacts around moving edges.
- **Sample positions.** 4:2:0 has several variants of where the chroma sample sits in the block, so a decoder that assumes the wrong one produces a small color misalignment.

The same article lists where each scheme is used. 4:2:0 appears in MPEG-2, most H.26x video including H.264 in most profiles, DVD-Video, Blu-ray, WebP and most JPEG files. 4:2:2 is common in higher-end video and in Rec. 601 material, and 4:4:4 shows up in professional capture and some codec profiles.

## Controlling it in practice with FFmpeg

With the H.264 encoder, `yuv420p` selects standard 8-bit 4:2:0 output:

```bash
ffmpeg -i input.mov -c:v libx264 -pix_fmt yuv420p output.mp4
```

You can check the pixel format of an existing file with `ffprobe`:

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=pix_fmt -of default=noprint_wrappers=1:nokey=1 output.mp4
```

Forcing the encoder to keep RGB (`libx264rgb` with `-pix_fmt rgb24`) spends bitrate on color detail the eye barely resolves. <!-- link needed: a measurement or source for "RGB output is roughly 2 to 3 times larger at matched quality"; the 4 Sep draft stated this without a source -->

## Why players insist on yuv420p

Consumer playback hardware is built around 4:2:0. Dedicated decoders in phones, televisions and graphics chips are designed for 8-bit `yuv420p` with low power draw, and many players do not decode RGB H.264 at all, which is why an `rgb24` MP4 can show a black screen or fail in a browser. <!-- link needed: a hardware-decoder or browser-support source for this paragraph (from the 4 Sep draft) -->

## The conversion weights

The weights that build luma depend on the standard. Rec. 601 (standard definition) uses `Y' = 0.299 R' + 0.587 G' + 0.114 B'`, and Rec. 709 (HD) uses `Y' = 0.2126 R' + 0.7152 G' + 0.0722 B'`, as listed in the [luma (video)](https://en.wikipedia.org/wiki/Luma_(video)) and [Rec. 709](https://en.wikipedia.org/wiki/Rec._709) references. Both apply to gamma-compressed values. The official documents are [ITU-R BT.601](https://www.itu.int/rec/R-REC-BT.601) and [ITU-R BT.709](https://www.itu.int/rec/R-REC-BT.709).

Green has the largest weight. The standard luminous efficiency function V(λ), defined by the CIE, [peaks at 555 nm](https://en.wikipedia.org/wiki/Luminous_efficiency_function), in the green part of the spectrum, which is consistent with green contributing most to perceived brightness. A decoder that uses the wrong standard's weights gets slightly wrong colors, which is why HD and SD video need different conversions.

## Sources

- [Mullen, The contrast sensitivity of human colour vision to red-green and blue-yellow chromatic gratings, J Physiol 1985](https://pmc.ncbi.nlm.nih.gov/articles/PMC1193381)
- [Wikipedia, Chroma subsampling](https://en.wikipedia.org/wiki/Chroma_subsampling)
- [Wikipedia, Luma (video)](https://en.wikipedia.org/wiki/Luma_(video))
- [Wikipedia, Rec. 709](https://en.wikipedia.org/wiki/Rec._709)
- [Wikipedia, Rec. 601](https://en.wikipedia.org/wiki/Rec._601)
- [Wikipedia, Luminous efficiency function](https://en.wikipedia.org/wiki/Luminous_efficiency_function)
- [ITU-R BT.601](https://www.itu.int/rec/R-REC-BT.601)
- [ITU-R BT.709](https://www.itu.int/rec/R-REC-BT.709)
- [YouTube Help, Recommended upload encoding settings](https://support.google.com/youtube/answer/1722171)
- [Lancaster University, Cones and rods](https://www.lancaster.ac.uk/fas/psych/glossary/cones_and_rods)
- [Curcio et al., Human photoreceptor topography, J Comp Neurol 1990](https://pubmed.ncbi.nlm.nih.gov/2324310/)
