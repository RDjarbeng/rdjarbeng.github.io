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
title: "Outline: When is an API call enough, and when do you build a model?"
image: ''
image_alt: ''
layout: post
content_type: opinion
ai_assistance:
  - drafting
card_items: []
---

<!--
Original to-do (from TODO_content.md, copied word for word):

- [ ] You as a developer and AI. Let's try and get a high level overview. There's some projects that might require some level of AI use. Some could just be an API call (comes with tradeoffs woth cost) , others might involve building a small machine learning model, others might use AI on a way that's agnostic to you, you probably just import a package and don't think about it. Let's look at it example scenarios with progressing levels  from no AI, to some AI, to fully AI powered app and things in between

- [ ] Sometimes there's some ML projects, for example a computer vision focused problem that my initial approach to build it would be to implement a custom model. However sometimes I just want a simple demo to show a prospective client and I find it's usually much simpler to use an existing model from one of the tech companies, Gemini (Google)  GPT (openai), Landing AI, etc

The analogy I use for this kind of scenario is a highly skilled mechanic, could probably spend days fixing and diagnosing an issue with a car part, perhaps machine a custom part that elegantly fixes the problem, but that isn't necessarily what the customer wants. "Just fix my Toyota bro" says the customer when you try to explain this entire process. At this point it's easier to source a replacement part for the damaged part, install and bill the customer and it would still be a working solution. But by all means if you are working on an F1 🏎️ car where you're trying to squeeze every possible performance boost you can gp crazy on the maintenance. But since most people don't drive an f1 car, 'Just fix my Toyota bro'
-->

**Angle:** The mechanic analogy.

## The decision
- Cost → control → time

## Option 1: call an API
- Quick → pay per use → limits

## Option 2: a pretrained model
- Hugging Face → fine-tune

## Option 3: build your own
- Data → time → maintenance

## A rule of thumb
- Start simple → measure → upgrade only if needed

**R (only you can add):** project examples.
