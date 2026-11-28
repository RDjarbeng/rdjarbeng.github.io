---
title: "Why do one-time passwords expire?"
date: 2026-11-28
published: false
author: Richard
category: "Web & Software"
tags: [Security, Authentication, OTP, TOTP]
description: "A 6-digit code has only a million possibilities. Expiry limits how long a code is useful and rate limits cap the guesses. The standards (RFC 4226, RFC 6238, NIST SP 800-63B Rev. 4) say how."
key_points:
  - "A 6-digit code has 1,000,000 possible values. Two layers make that safe: expiry limits how long any one code is useful, and rate limits cap the number of guesses."
  - "A fixed 6-digit code that never changed would fall to 1,000 guesses a second in about 17 minutes."
  - "NIST SP 800-63B Rev. 4 requires verifiers to limit consecutive failed attempts to no more than 100 and sets a 10-minute limit for out-of-band codes."
image: /assets/images/posts/covers/otp_expiry_cover.jpg
image_alt: "A phone showing six code slots and a countdown ring, with a stopwatch and a padlock, under the headline 'Why one-time codes expire' and the line 'A 6-digit code has only a million guesses, so it must expire'"
content_type: explainer
ai_assistance:
  - drafting
layout: post
---

Your authenticator app shows a 6-digit code and a shrinking timer. When the timer runs out, the code is gone. That looks like a convenience feature, but it exists because six digits are easy to guess.

![A phone showing six code slots and a countdown ring, with a stopwatch and a padlock, under the headline 'Why one-time codes expire' and the line 'A 6-digit code has only a million guesses, so it must expire'](/assets/images/posts/covers/otp_expiry_cover.jpg)

The setting matters. A one-time code is a second factor, so assume the attacker already has your password from a leak. The code is the only thing left in the way.

Two layers protect it:

1. **Expiry** limits how long any one code is useful.
2. **Rate limits** cap how many guesses an attacker gets.

## How a code is made

HOTP, defined in [RFC 4226](https://www.rfc-editor.org/rfc/rfc4226), computes a code from a shared secret and a counter. Each use moves the counter forward. The spec says implementations must produce at least a 6-digit code, and may use 7 or 8.

TOTP, defined in [RFC 6238](https://www.rfc-editor.org/rfc/rfc6238), replaces the counter with time. It computes `T = floor((current Unix time minus T0) / X)` and feeds `T` into HOTP. The default time step `X` is 30 seconds. The code changes every 30 seconds without the phone and the server talking to each other, as long as their clocks roughly agree.

## The guessing arithmetic

A 6-digit code has 10^6 = 1,000,000 values. A single guess succeeds with probability 1 in 1,000,000. RFC 4226 gives the attacker's success chance as `Sec = s * v / 10^Digit`, where `s` is the size of the look-ahead window the server accepts, `v` is the number of verification attempts, and `Digit` is the number of digits. The levers are to keep `s` small, keep `v` small through throttling, or add digits.

The table is my own calculation from the formula, with `s = 1`:

| Guesses allowed | Chance of success (6 digits) |
|---|---|
| 1 | 0.0001% |
| 100 | 0.01% |
| 10,000 | 1% |
| 1,000,000 | 100% (every possible code tried) |

Now compare two cases with no rate limit, assuming an attacker who can send 1,000 guesses per second:

- **A code that never expires.** All 1,000,000 values can be tried in 1,000 seconds, about 17 minutes, and the expected time to a hit is about half that. The attacker keeps what they learn, because the target does not move.
- **A TOTP code.** In one 30-second step the attacker makes 30,000 guesses, a 3% chance of hitting the current code. The code then changes, so earlier misses count for nothing. Chances still add up with each new step: after an hour (120 steps), the chance of at least one hit is about 97%.

Expiry makes the attacker restart every 30 seconds, but it does not stop guessing. The 97% figure is calculated, not measured, and it assumes no throttling and one accepted code per step. This is why the second layer matters.

## Layer two: limits on failed attempts

[RFC 4226](https://www.rfc-editor.org/rfc/rfc4226) recommends that the server throttle failed attempts, for example with growing delays, and lock out the account and notify the user after repeated failures. These controls must apply across login sessions, so an attacker cannot reset the count by starting over.

[NIST SP 800-63B Rev. 4](https://pages.nist.gov/800-63-4/sp800-63b.html) makes this a requirement. The verifier must limit consecutive failed attempts with an authenticator on a single account to no more than 100, by disabling that authenticator. At 100 attempts and 6 digits, the chance of a lucky guess is 100 / 1,000,000, or 0.01%.

## SMS codes: expiry is the only clock

A code sent by SMS is not derived from a clock. The server generates a random secret and sends it. NIST says the verifier must generate random authentication secrets of at least six decimal digits, and that the authentication is invalid unless completed within 10 minutes. With no shared time step, the 10-minute limit is the only thing that retires the code, so it is stated as a hard rule.

For time-based authenticator codes, NIST sets no fixed number of seconds. The lifetime must be defined from expected clock drift, network delay and the time to type the code.

## Where expiry does not help

Expiry does nothing against a live relay. If a user types a code into a fake login page, the attacker's server can pass it to the real site immediately, inside the 30 seconds. The code is valid, because it was used in time. This follows from how the codes work, not from any attack I measured. The defenses against it live elsewhere, such as login methods tied to the real website's address.

Expiry also loosens in practice. [RFC 6238](https://www.rfc-editor.org/rfc/rfc6238) allows a validator to accept a few steps either side of the current one to cover clock drift and delay, for example two steps back with a 30-second step, which covers roughly 89 seconds of drift. Each extra step raises `s` in the formula, and the RFC says a verifier must not accept a second use of a code it has already validated.

## What to take from it

Expiry shortens how long a stolen or exposed code is worth anything. Rate limits keep the guess count small enough that six digits is fine. Remove either layer and a 6-digit code is weak.

## Sources

- [RFC 4226, HOTP: An HMAC-Based One-Time Password Algorithm](https://www.rfc-editor.org/rfc/rfc4226)
- [RFC 6238, TOTP: Time-Based One-Time Password Algorithm](https://www.rfc-editor.org/rfc/rfc6238)
- [NIST SP 800-63B Rev. 4, Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html)
