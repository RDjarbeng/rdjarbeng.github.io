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
title: "Outline: Replicating InstructGPT at small scale (and an RLHF explainer)"
image: ''
image_alt: ''
layout: post
content_type: project
ai_assistance:
  - drafting
card_items: []
---

<!--
Original to-do (from TODO_content.md, copied word for word):

- [ ] RLHF for fine-tuning, needs a clarifier post

- [ ] Papers: Training language models to follow instructions with human feedback

- [ ] Paper: Training language models to follow instructions with human feedback - can we replicate this with a 2B parameter model or less?
-->

**Angle:** One post explaining RLHF, and a plan for a 2B-parameter replication. Existing draft `the-purpose-of-fine-tuning` can host the explainer.

## Pretrained models don't follow instructions
- Predicting the next word ≠ doing what was asked → examples of the gap

## The three stages of InstructGPT
- Supervised fine-tuning → reward model from human rankings → reinforcement learning against the reward

## What a small replication would need
- A base model ≤2B → instruction data → preference data → compute estimate → evaluation

## What counts as success
- Win rate against the base model → human or model judges → failure cases

## Alternatives that skip the RL step
- DPO and similar → why they are popular

**Sources to find:** the InstructGPT paper; DPO paper; the fine-tuning draft.
**R (only you can add):** whether you want to run the experiment.
