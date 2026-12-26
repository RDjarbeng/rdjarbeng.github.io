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
title: "Outline: Are big models a memorised encyclopedia around a small reasoning core?"
image: ''
image_alt: ''
layout: post
content_type: analysis
ai_assistance:
  - drafting
card_items: []
---

<!--
Original to-do (from TODO_content.md, copied word for word):

- [ ] Can you test this hypothesis?

What if big AI models are mostly a giant memorized encyclopedia wrapped around a tiny "reasoning core"?
What would go inside the model anyway? what if we represent the model as a sparse matrix where only a few useful neurons/units are actually firing?

What happens if you take the encyclopedia out and isolate the reasoning core, how does that behave? Would it be advantageous over a tiny model trained specifically for that, what is expected, vs what actually happens?

Similar idea; https://github.com/ParkingSoman/Cale_Experimentation
-->

**Angle:** A hypothesis post, with a literature check or a small experiment.

## The hypothesis
- Knowledge and reasoning might be separable

## What research says
- Where knowledge sits in the network → small models that reason well

## A way to test it
- Remove or freeze knowledge → test reasoning tasks

## What a sparse view adds
- Few active units → mixture of experts

## Verdict
- What would count as support → what is still open

**Sources to find:** knowledge-storage and small-model papers; the linked experiment repository.
