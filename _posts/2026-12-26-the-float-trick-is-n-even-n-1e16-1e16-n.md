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
title: "Outline: The float trick: is n even? `n + 1e16 - 1e16 == n`"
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

- [ ] Trying to understand this method: 
checking if a number is even or odd without using modulo or string last-digit checks

The method is a floating-point precision hack that checks parity (even/odd) without using the modulo operator (%) or converting the number to a string.

Here is the code again for reference:

def is_even(n):
    return n + 1e16 - 1e16 == n

How it works

Python’s float type uses IEEE 754 double-precision binary floating-point numbers. These have a 53-bit significand (52 explicit bits + 1 implicit leading bit). This means:

All integers with absolute value up to \(2^{53}\) (≈ 9.007 × 10¹⁵) can be represented exactly.
Around \(10^{16}\) (1e16), the unit in the last place (ulp) — the gap between consecutive representable numbers — becomes 2. Only even integers are exactly representable in that range.

When the expression evaluates:

1e16 is a float.
n + 1e16 converts the integer n to float and adds it. The result lives near magnitude \(10^{16}\), so the addition is rounded to the nearest representable float (Python uses round-to-nearest-even).
Subtracting 1e16 again yields a float version of the rounded value.
This is compared to the original n.

If n is even (and not too large), the low bit is zero, so the value survives the round-trip and the equality holds → returns True.
If n is odd, the least-significant bit cannot be represented. The number is rounded to a nearby even value (e.g., 1 becomes 0.0, 3 becomes 4.0). After subtracting 1e16 the result differs from the original odd integer → returns False.

Quick verification examples

1 + 1e16 - 1e16 → 0.0 ≠ 1  
2 + 1e16 - 1e16 → 2.0 == 2  
3 + 1e16 - 1e16 → 4.0 ≠ 3  

It correctly handles small negatives and many moderately large integers as well.

Limitations (why some people call it unreliable)

It depends on the specific precision and rounding mode of IEEE 754 doubles.
Very large integers lose more low-order bits (or the addition may not even affect the relevant range).
Non-integers, special values (NaN, infinity), or platforms with different float behavior can break it.
It is a clever interview-style trick, not production-grade code.

In short, the technique deliberately pushes the number into a floating-point “dead zone” where the least-significant bit (the parity bit) is lost, then checks whether the original value survived intact. It’s a neat demonstration of how floating-point representation works under the hood.

My question: Why does the ulp 2 overlap thing happen or it's an intentional rule
-->

**Angle:** A short post on why the trick works and why it isn't reliable.

## The trick
- The code → what it returns for small examples

## How doubles store numbers
- 53-bit significand → exact integers up to 2^53

## Why 1e16 matters
- Gaps between floats become 2 → odd numbers round to even

## Is it a rule or an accident?
- Follows from the format → not designed for parity

## Why you shouldn't use it
- Large numbers, NaN, different platforms → just use the remainder operator

**Sources to find:** IEEE 754 explainer; Python float docs.
