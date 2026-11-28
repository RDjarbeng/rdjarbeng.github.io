---
title: "The handful of tricks behind system design"
date: 2026-11-28
published: false
author: Richard
category: "Web & Software"
tags: [System design, Architecture, Caching, Distributed systems]
description: "Follow one growing photo-sharing app through six old ideas: caching, indirection, batching, redundancy, lazy evaluation and divide and conquer, each with a real example."
key_points:
  - "Many large systems lean on a small set of old ideas, which Lampson listed as slogans in 1983."
  - "Each trick fixes the problem the last one left behind, and each costs something."
  - "Every idea here has a public, well-documented example, from Facebook's memcache to Spark's lazy transformations."
image: /assets/images/posts/covers/system_design_tricks_cover.jpg
image_alt: "A user icon connected through a chain of six boxes to a database, under the headline 'Six old tricks behind big systems' and the line 'Caching, indirection, batching, redundancy and two more'"
content_type: explainer
ai_assistance:
  - drafting
layout: post
---

Architecture diagrams can look like a pile of unrelated parts. Many large systems lean on a small set of ideas, and Butler Lampson listed them as slogans in his 1983 paper [Hints for Computer System Design](https://www.cs.princeton.edu/courses/archive/fall15/cos518/papers/hints-design.pdf). The summary figure there includes "Cache answers", "Batch processing" and "Divide and conquer".

![A user icon connected through a chain of six boxes to a database, under the headline 'Six old tricks behind big systems' and the line 'Caching, indirection, batching, redundancy and two more'](/assets/images/posts/covers/system_design_tricks_cover.jpg)

To see how they fit, follow one imaginary app as it grows. It is a photo-sharing site, and the story is a made-up illustration. The examples in each section are real.

```
users --> [ ? ] --> [ ? ] --> [ ? ] --> [ ? ] --> [ ? ] --> [ ? ] --> data
```

Six boxes, six problems. Here is what goes in each.

## 1. Caching

An everyday case: you keep a pen in your pocket instead of walking to the drawer each time you need one.

At launch the app has one database. As users grow, the same popular photo pages are read over and over, and the database spends its time answering identical questions. The fix is a copy of the answer close to the reader. The price is that the copy can be out of date.

Facebook describes this in its [memcache paper](https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala). The abstract says the system handles billions of requests per second and holds trillions of items. Much of the paper is about keeping the cache consistent with the database, which is where the cost of this trick lives.

## 2. Indirection

An everyday case: you save a friend's name in your phone instead of memorizing their number, so they can change numbers without you noticing.

The cache works, and now the photo files must move to bigger storage. If every page links to a fixed server address, every link breaks. The fix is a name between the client and the thing: clients use the name, and you change what it points to.

DNS does this. A CNAME record [identifies its owner name as an alias and specifies the corresponding canonical name](https://www.rfc-editor.org/rfc/rfc1034). Change one record and every client that uses the alias follows. The price is an extra lookup.

## 3. Batching

An everyday case: you make one trip to the shop with a list instead of one trip per item.

The app now records every view and like as an event, and writing each one separately is slow. The fix is to group events and send them together, so the fixed cost of each trip is shared.

The Apache Kafka producer does this per partition. As of Kafka 4.2, the [`batch.size` setting](https://kafka.apache.org/42/configuration/producer-configs/) defaults to 16,384 bytes, and `linger.ms` controls how long the producer waits for a batch to fill. A full batch goes out at once, and a partial one waits. Each event may wait a little longer, in return for far fewer requests.

## 4. Redundancy

An everyday case: you keep a photocopy of your passport somewhere other than your bag.

A disk fails, and a user's photos are gone. The fix is to keep more than one copy, in places that fail separately. The price is the extra storage.

Amazon S3 Standard stores objects [redundantly on multiple devices across a minimum of three Availability Zones](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html) and is designed for 99.999999999% durability. That is a loss rate of 0.000000001% of objects a year. Multiplying it out (my own arithmetic) gives a comparison: store 10 million objects and you can expect to lose one about every 10,000 years. The same copies also raise availability, which is the mechanism behind the higher tiers in [How many nines?](/how-many-nines-what-99-99-percent-availability-means/).

## 5. Lazy evaluation

An everyday case: a restaurant cooks your dish when you order it, not hours earlier in case someone does.

The app resizes every photo into ten sizes on upload, and most sizes are never viewed. The same waste appears in the analytics pipeline that crunches the daily logs. The fix is to wait until a result is needed, so work nobody asks for is never done.

In Apache Spark, [all transformations are lazy](https://spark.apache.org/docs/latest/rdd-programming-guide.html). They remember what to do to the base dataset, and the transformations are computed only when an action requires a result. Spark can then plan the whole chain at once. The price is that errors and slow steps appear when the action runs, not where you wrote the step.

## 6. Divide and conquer

An everyday case: a pile of mail gets sorted faster when ten friends each take a share, and one person then merges the stacks.

The daily log job now takes longer than a day on one machine. The fix is to split the input into pieces, process them at the same time, then combine the results.

Google's [MapReduce](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/) paper describes a run-time system that takes care of partitioning the input data and scheduling execution across a set of machines. The programmer writes a map function and a reduce function. The abstract reports computations over many terabytes of data on thousands of machines. The price is moving and merging the intermediate results.

## The table

| Trick | What you give up | Real example |
|---|---|---|
| Caching | Freshness | Facebook's memcache layer |
| Indirection | One extra lookup | DNS aliases (CNAME) |
| Batching | Latency for each item | Kafka producer batches |
| Redundancy | Storage and cost | Amazon S3 across three zones |
| Lazy evaluation | Predictable timing | Spark transformations |
| Divide and conquer | Coordination effort | MapReduce |

## Labelling the diagram

Here is the opening diagram with its boxes filled in:

```
users --> [ cache ] --> [ name/alias ] --> [ batched writes ] --> [ replicas ] --> [ lazy jobs ] --> [ split + merge ] --> data
          1 caching     2 indirection     3 batching             4 redundancy     5 lazy evaluation  6 divide and conquer
```

When a design feels complicated, ask which of the six it uses and what it gives up. The order is a story, not a rule. Real systems add these in whatever order their problems arrive.

## Sources

- [Lampson, Hints for Computer System Design (1983)](https://www.cs.princeton.edu/courses/archive/fall15/cos518/papers/hints-design.pdf)
- [Nishtala et al., Scaling Memcache at Facebook (NSDI 2013)](https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala)
- [RFC 1034, Domain names: concepts and facilities](https://www.rfc-editor.org/rfc/rfc1034)
- [Apache Kafka, Producer configs](https://kafka.apache.org/42/configuration/producer-configs/)
- [Amazon S3 User Guide, Data protection](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html)
- [Apache Spark, RDD programming guide](https://spark.apache.org/docs/latest/rdd-programming-guide.html)
- [Dean and Ghemawat, MapReduce: Simplified Data Processing on Large Clusters](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/)
