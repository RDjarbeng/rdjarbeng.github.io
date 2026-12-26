---
date: 2026-12-24T09:10:00+00:00
published: false
author: Richard
category: Money & Fintech
tags:
  - payments
  - fednow
  - banking
series: ''
series_part: null
key_points:
  - 'Rapid payments are instant bank transfers that settle within seconds, every day of the year.'
  - The United States has two such networks, RTP (run by The Clearing House) and FedNow (run by the Federal Reserve).
  - Both are final and irrevocable once sent, and both allow up to $10 million per payment, though banks can set lower limits.
  - International transfers still go through SWIFT and can take days.
title: What are rapid payments? FedNow and RTP explained
image: ''
image_alt: ''
layout: post
content_type: explainer
ai_assistance:
  - drafting
  - research
card_items: []
---

If you have set up a US bank account with a fintech app, you may have seen wording like "if the sending bank supports rapid payments, the payment will arrive in a few seconds, otherwise it can take up to two business days." Rapid payments, also called instant or real-time payments, are a different set of rails from the ones banks have used for decades.

## What makes them different

Older US transfers move in batches during banking days, so a payment sent on Friday evening may not land until Monday. Rapid payment networks run **24/7/365**, with no cutoff times or banking-day restrictions, according to [Stripe's comparison of the two US networks](https://stripe.com/resources/more/fednow-vs-rtp).

The flow is short:

1. The sending bank submits a payment message.
2. The receiving bank confirms it can accept the funds.
3. The money settles between the banks' accounts within seconds.

Once settled, the payment is final and cannot be reversed, which is the main difference from a card payment or a cheque. That is good for a merchant who wants certainty and a risk for a customer who sends money to the wrong person or a scammer.

## The two US networks

| | RTP | FedNow |
| --- | --- | --- |
| Operator | The Clearing House, a company owned by major banks | The Federal Reserve |
| Network limit | $10 million (raised from $1 million in February 2025) | $10 million (raised from $1 million in November 2025) |
| Joining | Join the consortium directly or via a correspondent bank | Any bank or credit union with a Federal Reserve account |
| Volume, Q2 2026 | 142 million transactions | nearly 5 million |

Individual banks can set lower limits than the network maximum, so the limit you see in your own app is usually far below $10 million.

## Why it matters for transfers from abroad

Rapid payments only cover **local** transfers. That is why those same account instructions usually tell senders abroad to use the SWIFT details instead, and warn that international transfers can take up to two business days.

## Takeaway

Rapid payments mean domestic money that moves like a text message, on any day and at any hour. Whether your bank is connected to RTP, FedNow or neither decides whether you get seconds or days, so it is worth checking before you rely on it.

## Sources

- [FedNow vs. RTP: Comparing the US instant payment networks, Stripe](https://stripe.com/resources/more/fednow-vs-rtp): operators, limits, availability, settlement and volumes.
- [What is FedNow?, Plaid](https://plaid.com/resources/payments/what-is-fednow)
- [Real time payments, U.S. Bank](https://www.usbank.com/corporate-and-commercial-banking/treasury-payment-solutions/treasury-management/faster-payments/real-time-payments.html)
