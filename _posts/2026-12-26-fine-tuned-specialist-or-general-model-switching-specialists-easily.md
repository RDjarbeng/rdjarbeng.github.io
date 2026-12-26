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
title: "Outline: Fine-tuned specialist or general model: switching specialists easily"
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

- [ ] A paradigm for AI model use, general models do averagely on tasks, but when fine tuned for a particular task such as coding for example they do excellent. So the desire becomes building a model that's good at a particular thing. So the coder gets their tuned model, the biologist gets their tuned model, the materials engineer gets their tuned model, but can every field get their own model (perhaps that is a potential business opportunity), however that seems to be almost a step back to classical machine learning where we built models for each task instead of using one model that can generalize across a series of tasks. The disadvantage of the old classical  way is that the model will be almost useless for the other task. For example the biologist's model could be of little use to the materials engineer. 
Now what I'm asking is that can we find a better way to do this? Is there a way to have a scalable way of building models that can be excellent at a task of interest, and be able to switch to another task or field and do excellently there as well. This might seem like a general purpose model all over again where a model does averagely across a set of tasks, but I'm asking you what of its not just another general purpose model?

- [ ] The concept of a super-model that controls other models, the nice thing about this is that the supermodel remains available instead of being stuck 
Like a garage, before you will have to buy and sell different cars as the times change but you were stuck during the change, but this time you have a range of cars to choose from but the garage stays open, like a delivery service, instead of doing each delivery yourself
-->

**Angle:** The "garage of cars" idea.

## The trade-off
- General models average → fine-tuned ones excel

## The pain
- Retrain per task → stuck during change

## Possible answers
- Adapters (LoRA) → routers → mixture of experts

## The garage metaphor
- Keep the garage open → swap cars → model routing

## Open questions
- Cost → evaluation → drift

**R (only you can add):** your experience.
