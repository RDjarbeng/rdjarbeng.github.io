---
date: 2026-12-26T10:00:00+00:00
published: false
author: Richard
category: "Web & Software"
tags:
  - outline
series: ''
series_part: null
key_points: []
title: "Outline: Video coding for machines (MPEG VCM and FCM)"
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

- [ ] The MPEG Video Coding for Machines (VCM) Ad Hoc Group was created in July 2019 by ISO/IEC JTC1/SC29 WG2 to standardize video and feature compression designed specifically for machine vision tasks rather than human viewing.

Key Objectives and Tracks

• Track 1 (Feature Coding / FCM): Focuses on compressing and transmitting intermediate neural network feature tensors rather than pixels, also standardized under MPEG-AI Part 4.
• Track 2 (Image/Video Coding / VCM): Applies task-aware coding tools and neural-network-based optimizations (such as decoder-side chroma synthesis) directly in the pixel domain.
• Core Tasks: Object detection, multi-object tracking, instance segmentation, and action recognition.
• Primary Use Cases: Autonomous driving, smart cities, surveillance, IoT edge devices, and industrial automation.
• Performance Gains: Achieves significant bitrate savings (ranging from roughly 12% to over 60% depending on the configuration and sequence) while maintaining high task accuracy compared to standard codecs like HEVC or VVC.
Learn more about how MPEG's Feature Coding for Machines standard works for AI video analysis:
58:34
-->

**Angle:** Compressing video for AI, not people. Links to the YUV post.

## Why standard codecs aren't enough for machines
- Made for human eyes → machines need features

## Two tracks
- Feature coding → image and video coding

## Savings reported
- Verify the 12–60% range → under which settings

## Use cases
- Driving → surveillance → IoT

## Link to the YUV post
- Chroma tricks designed for eyes versus machines

**Sources to find:** MPEG documents.
