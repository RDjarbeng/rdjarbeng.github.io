---
date: 2026-11-30T20:14:00+02:00
published: false
author: Richard
category: Science & Technology
tags: []
series: ''
series_part: null
key_points: []
title: About Chrome's 4 GB folder a small Google AI model that Chrome
image: ''
image_alt: ''
layout: post
content_type: ''
ai_assistance: []
card_items: []
---

**Chrome (+6 GB):** includes a 4 GB built-in AI model (`OptGuideOnDeviceModel`

**About Chrome's 4 GB folder:** `OptGuideOnDeviceModel` is **Gemini Nano**, a small Google AI model that Chrome downloads and runs on your own PC instead of in the cloud.

- **What uses it:** features like "Help me write" in text boxes, scam-warning checks, summaries, and websites that call Chrome's built-in AI.
- **Why deleting the folder doesn't help:** if the setting stays on, Chrome sees the model is missing and downloads it again.
- **Low disk space:** Chrome is supposed to delete the model by itself when free space gets low. I can't confirm the exact threshold, and at 13.6 GB free it was still there.
- **To turn it off:** look for an "on-device AI" option under chrome://settings/system. Its name varies between Chrome versions. If it's not there, go to `chrome://flags`, search **"optimization-guide-on-device"**, set it to **Disabled**, and restart Chrome. You can then delete the folder.

Turn it off only if you don't use those features. Otherwise, 4 GB is what they cost.
