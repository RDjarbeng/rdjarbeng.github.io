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
title: "Outline: Scaling a model: a plain summary of 'How to Scale Your Model'"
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

- [ ] How To Scale Your Model
https://jax-ml.github.io/scaling-book/

Five years ago ML had a colorful landscape of architectures — ConvNets, LSTMs, MLPs, Transformers — but now we mostly just have the Transformer
. We strongly believe it’s worth understanding every piece of the Transformer architecture:
-->

**Angle:** Summarise the JAX scaling book for non-specialists.

## Why scale matters
- Models outgrow one chip → the cost of waiting

## The hardware picture
- Chips → memory → links

## Parallelism
- Data → model → pipeline → what each splits

## Rooflines
- Compute-bound versus memory-bound → where time goes

## What to take away
- Rules of thumb → where to read next

**Sources to find:** jax-ml.github.io/scaling-book.
