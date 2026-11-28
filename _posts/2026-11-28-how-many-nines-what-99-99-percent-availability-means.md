---
title: "How many nines? What 99.9%, 99.99% and 99.999% availability mean"
date: 2026-11-28
published: false
author: Richard
category: "Web & Software"
tags: [Reliability, Cloud, SLA, System design]
description: "What each extra nine of availability means in minutes of downtime, what AWS, Google Cloud, Azure, GitHub and Cloudflare promise in their SLAs, and how to pick a target by what downtime costs you."
key_points:
  - "99.9% allows about 9 hours of downtime a year. 99.999% allows about 5 minutes."
  - "Components in series multiply: three parts at 99.9% each give about 99.7% overall, roughly 26 hours of downtime a year."
  - "Cloud SLAs pay service credits, not your lost revenue, so choose a target by what an hour of downtime costs you."
image: /assets/images/posts/covers/availability_nines_cover.jpg
image_alt: "A server rack with status lights beside a clock face with a small slice marked, under the headline 'How many nines is enough?' and the line '99.9% is 9 hours of downtime a year. 99.999% is 5 minutes'"
content_type: explainer
ai_assistance:
  - drafting
layout: post
---

At 99.9% availability a service can be down for about 9 hours a year. At 99.999% it can be down for about 5 minutes. The two numbers differ by one decimal place in the percentage and by a factor of 100 in downtime.

![A server rack with status lights beside a clock face with a small slice marked, under the headline 'How many nines is enough?' and the line '99.9% is 9 hours of downtime a year. 99.999% is 5 minutes'](/assets/images/posts/covers/availability_nines_cover.jpg)

Availability is the share of time a service works. Google's SRE book describes each added nine as [an order of magnitude improvement toward 100% availability](https://sre.google/sre-book/embracing-risk/).

## The downtime table

Allowed downtime is `(1 minus availability) times the time period`. Using a 365-day year (525,600 minutes) and a 30-day month (43,200 minutes):

| Availability | Nines | Downtime per year | Downtime per 30-day month |
|---|---|---|---|
| 99% | 2 | 3.65 days (87.6 hours) | 7.2 hours |
| 99.9% | 3 | 8.76 hours | 43.2 minutes |
| 99.99% | 4 | 52.56 minutes | 4.32 minutes |
| 99.999% | 5 | 5.26 minutes | 25.9 seconds |

The table is my own calculation. It agrees with the SRE book, which says that at 99.99% a system [can be down for up to 52.56 minutes in a year](https://sre.google/sre-book/embracing-risk/). Google's reliability guide lists the same [43.2 minutes a month for 99.9%](https://docs.cloud.google.com/architecture/infra-reliability-guide/building-blocks). Wikipedia's [high availability](https://en.wikipedia.org/wiki/High_availability) article has a rounded version.

At 99.999% a single slow deploy or a DNS mistake can use the whole year's allowance. At 99.99% the monthly allowance is about four minutes.

## What providers promise (as of November 2026)

Check the linked page before relying on any figure, because SLA terms change and differ by service, region and plan.

| Provider and service | Published commitment | Source |
|---|---|---|
| AWS EC2 | 99.99% region-level (two or more Availability Zones), 99.5% for a single instance | [AWS Compute SLA](https://aws.amazon.com/compute/sla/) |
| Google Compute Engine | 99.99% for instances in multiple zones, 99.9% for a single instance of most families | [Compute Engine SLA](https://cloud.google.com/compute/sla) |
| Azure virtual machines | 99.99% with two or more VMs in two or more Availability Zones, 99.95% for two or more VMs in an availability set | [Azure announcement](https://azure.microsoft.com/en-us/blog/azure-availability-zones-now-available-for-the-most-comprehensive-resiliency-strategy/), [Azure VM availability options](https://learn.microsoft.com/en-us/azure/virtual-machines/availability) |
| GitHub | 99.9% | [GitHub Online Services SLA](https://github.com/customer-terms/github-online-services-sla) |
| Cloudflare (Business plan) | 100%, with credits when it is missed | [Cloudflare Business SLA](https://www.cloudflare.com/business-sla/) |

The AWS and Google terms define a Monthly Uptime Percentage, so a bad month cannot be averaged away against a good one. GitHub's credit claims are filed per calendar quarter. I did not confirm the measurement period for the Azure and Cloudflare terms, so read them before you plan around them.

The 99.99% promises from AWS, Google and Azure depend on you running in more than one zone. A single instance gets a lower number: 99.5% at AWS and 99.9% at Google. The extra nine is something you build with redundancy.

Cloudflare's page says the service [will serve customer content 100% of the time without qualification](https://www.cloudflare.com/business-sla/). The remedy for a miss is a credit based on the length of the outage and the share of customers affected, capped at one month of fees in any 12-month period. The 100% is a pricing commitment, and the credit is the only consequence.

## What a miss pays

SLAs pay in credits, not in damages. AWS gives a 10% credit if regional uptime falls below 99.99% but stays at or above 99.0%, 30% below 99.0%, and 100% below 95.0%, as listed on its [Compute SLA page](https://aws.amazon.com/compute/sla/). GitHub gives 5% for uptime from 99.5% to below 99.9%, 10% from 99.0% to below 99.5%, and 25% below 99.0%, and says credits are the sole remedy, per its [SLA](https://github.com/customer-terms/github-online-services-sla).

A credit of 10% of a monthly bill will not cover an outage that costs you a day of sales.

## Why the last nine is expensive

Parts in series multiply. If a request needs a load balancer, an application server and a database, and each is 99.9% available, the chain is available only when all three are:

`0.999 x 0.999 x 0.999 = 0.997`

That is 99.7%, or about 26 hours of downtime a year, nearly three times what any single part allows. (The numbers are my own calculation, and they assume the parts fail independently.) Adding a dependency lowers the total, so a 99.99% service cannot sit on top of a 99.9% dependency with no fallback.

Redundancy works the opposite way. If two independent copies each have 99.9% availability and either one can serve the request, the pair fails only when both are down: `1 minus (0.001 x 0.001) = 99.9999%`. Real failures are rarely fully independent. A shared deploy, a shared network or a shared bug breaks both copies at once, and that is why each extra nine takes more engineering than the one before.

The SRE book puts the cost bluntly: [an incremental improvement in reliability may cost 100x more than the previous increment](https://sre.google/sre-book/embracing-risk/). It also notes that the user experience can be dominated by [less reliable components like the cellular network or the device](https://sre.google/sre-book/embracing-risk/), which no server investment fixes.

## Pick by what downtime costs you

The SRE book gives a test. For a hypothetical service with $1M in revenue, moving from 99.9% to 99.99% recovers 0.09% of the year's availability, and 0.09% of $1M is $900. The book's rule is that if the cost of improving availability by one nine is less than that value, [it is worth the investment](https://sre.google/sre-book/embracing-risk/).

Two cases show how the rule plays out:

- **A small internal tool** that people can wait an hour for. Each nine saves little, so a single zone and 99.9% is a reasonable target.
- **A checkout page** that earns money every minute. Nine hours of downtime a year is a visible loss, so paying for multiple zones and automatic failover can be worth it. Beyond 99.99%, compare the next nine's cost against the dollars it recovers before committing.

Pick the number your users can notice and your business can price, then stop.

## Sources

- [Google SRE book, Embracing Risk](https://sre.google/sre-book/embracing-risk/)
- [Google Cloud, Building blocks of reliability](https://docs.cloud.google.com/architecture/infra-reliability-guide/building-blocks)
- [Wikipedia, High availability](https://en.wikipedia.org/wiki/High_availability)
- [AWS Compute Service Level Agreement](https://aws.amazon.com/compute/sla/)
- [Google Compute Engine SLA](https://cloud.google.com/compute/sla)
- [Azure Availability Zones announcement](https://azure.microsoft.com/en-us/blog/azure-availability-zones-now-available-for-the-most-comprehensive-resiliency-strategy/)
- [Microsoft Learn, Availability options for Azure Virtual Machines](https://learn.microsoft.com/en-us/azure/virtual-machines/availability)
- [GitHub Online Services SLA](https://github.com/customer-terms/github-online-services-sla)
- [Cloudflare Business SLA](https://www.cloudflare.com/business-sla/)
