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
title: "Outline: How models read PDFs (and why agents forget)"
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

- [ ] Need a post on this: https://arxiv.org/html/2606.28277v1

This post can also be referenced in the how models proces pdfs posts and the context window posts oin why AI agents forget.

this paragraph is of interest:


The obvious baseline is a single inference call to a language model with the full paper given as input. While simple and not totally ineffective given today’s models, this approach is limited by the effective context window of the model to perform deep analysis of the entire paper. Verifying complex mathematical claims requires generating a large number of “thinking tokens,” which can easily exceed a single model’s context capacity.

- [ ] Paper for google's deep review tool, not sure how to frame it as a post though: https://arxiv.org/html/2606.28277v1

- [ ] Google deepmind launches deepreview:

https://research.google/blog/analyzing-technical-documents-with-deep-review/?utm_source=tw&utm_medium=social&utm_campaign=nfg
-->

**Angle:** What happens between uploading a paper and getting an answer; ties to the Deep Review paper.

## A PDF is not text
- Pages are layout instructions → text extraction can scramble columns → scanned pages need OCR

## Three ways models see a document
- Extracted text → page images → structured parsing of tables and figures → what each loses

## The single-call baseline
- Put the whole paper in one prompt → works on short papers → fails when the paper outgrows the window or the answer is buried

## What structured approaches add
- Chunk and retrieve → read section by section → check claims against sources → cost versus accuracy

## Why agents forget
- Long tasks fill the window → old details drop out → notes and memory files as the fix

**Sources to find:** arXiv 2606.28277; Google's Deep Review post; vendor PDF-input docs.
