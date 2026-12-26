---
date: 2026-12-26T10:00:00+00:00
published: false
author: Richard
category: "AI"
tags:
  - outline
series: ''
series_part: null
key_points: []
title: "Outline: Why can't we just make context windows bigger?"
image: ''
image_alt: ''
layout: post
content_type: explainer
ai_assistance:
  - drafting
card_items: []
---

<!--
Original to-do (from TODO_content.md, copied word for word):

- [ ] A problem well defined, why can't we just increase context windows? 

Standard attention compares every token with every other token, even when only a few of them matter, so the cost grows quadratically with context length. That's why really long context gets so slow and expensive.
-->

**Angle:** The quadratic cost of attention, and why long documents still trip up models and agents.

## What a context window is
- Everything the model can "see" at once → prompt + history + tools + answer → measured in tokens

## Why attention gets expensive
- Every token compared with every other → cost grows with the square of length → memory for cached keys and values grows too

## Bigger windows are not the same as better recall
- Models use the middle of a long input less well → noise drowns the few relevant tokens → cost and latency rise

## Tricks that stretch the window
- Sliding or sparse attention → retrieval instead of stuffing → summarising old turns → compression

## What this means for agents and long documents
- Why agents "forget" earlier steps → why PDFs are chunked → link to the PDF-processing post

**Sources to find:** "Attention Is All You Need"; a long-context survey; arXiv 2606.28277 (saved link).
**R (only you can add):** an example where a model lost track of something in your own work.
