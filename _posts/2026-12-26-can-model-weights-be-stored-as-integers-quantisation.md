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
title: "Outline: Can model weights be stored as integers? (quantisation)"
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

- [ ] Since floating point numbers cost more to store I wonder if anyone has tried converting model weights to integers either during training or post-training to reduce the model sizes. Might need to check if model keeps it's speed/accuracy though. Maybe this is related to quantization
-->

**Angle:** Answer your question "has anyone tried?" (yes) and explain the trade-offs.

## Why floats are costly
- Memory and bandwidth → energy

## Integers instead
- 8-bit and 4-bit weights → how a float maps to an int → scaling factors

## After training or during it
- Post-training quantisation → quantisation-aware training

## What you lose
- Accuracy drop → outlier weights → where it hurts most

## What people use today
- Common formats and tools → rule of thumb for laptop-sized models

**Sources to find:** LLM.int8 and GPTQ/AWQ papers; llama.cpp docs.
