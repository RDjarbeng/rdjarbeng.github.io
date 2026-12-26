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
title: "Outline: What is an NPU, and how is it different from a GPU?"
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

- [ ] What is NPU (Neural Processing Unit) and how does it differ from a GPU?
-->

**Angle:** Plain-language hardware explainer for people choosing a laptop or phone.

## Why AI chips exist at all
- Everyday AI work (photos, voice, background blur) → mostly matrix multiplication → general CPUs do it slowly and hungrily

## What a GPU does well
- Thousands of small cores → the same operation on lots of data at once → graphics first, then training models → high power draw

## What an NPU does differently
- Built only for neural-network maths → lower-precision numbers → very low power per operation → sits beside the CPU in phones and laptops

## Where an NPU falls short
- Fixed set of supported operations → small memory → not for training → software support varies by vendor

## Do you need one?
- Features that run on-device today → privacy and battery benefits → when the cloud or a GPU is still the answer

**Sources to find:** chip vendor docs (Qualcomm, Apple, Intel, AMD), one independent benchmark.
**R (only you can add):** any device you own with an NPU and what it did.
