---
date: 2026-11-29T10:00:00
author: Jake
title: "Why a Page Can Exist but Be Missing from Your Pagefind Index"
description: "A two-page fixture for checking Pagefind body markers before debugging search ranking."
layout: post
category: "Web & Software"
tags:
  - Pagefind
  - static sites
  - search
ai_assistance:
  - drafting
  - editing
  - code
  - research
key_points:
  - "Once any page uses data-pagefind-body, pages without that attribute are excluded from the Pagefind index by default."
  - "In a synthetic two-page test with Pagefind 1.6.0, adding the marker to the second page changed the indexed count from one page to two."
  - "Index coverage, search ranking, metadata and deployed browser behavior are separate checks."
---

A static page can load perfectly in a browser and still be absent from the site's search index. If a site has several layouts, the cause may be an inconsistent content marker rather than a problem with the query.

This complements Richard's [Eleventy guide](/building-a-modern-blog-with-eleventy-3-x-liquid-edition/), which introduces Pagefind. The example below is a deliberately small fixture, not a claim that his site or another production deployment has this problem. I maintain [Resource Planet](https://resources.packscena.com/), a Chinese-language learning-material directory; this is the sort of template check that is useful for a catalogue. The article and fixture were prepared with AI assistance.

## The rule that crosses page boundaries

By default, Pagefind indexes the page body. You can narrow the content it considers by putting `data-pagefind-body` on a main content container. The subtle part is that the choice affects the whole site: once Pagefind finds that attribute on any page, pages without it are excluded from its index. This behavior is described in the [Pagefind indexing documentation](https://pagefind.app/docs/indexing/).

That can be intentional. A blog might want posts in search but omit a home page. It can also surprise you when a new detail-page layout doesn't include the marker used by the older article layout. A successful site build alone does not establish that both layouts are searchable.

## Reproduce it with two HTML files

Create a directory named `example` containing two folders, `included` and `omitted`, each with an `index.html` file. Give both documents a language; these complete bodies are enough for the test:

```html
<!-- example/included/index.html -->
<!doctype html>
<html lang="en"><body>
  <main data-pagefind-body>
    <h1>Indexing field notes</h1>
    <p>First example page.</p>
  </main>
</body></html>
```

```html
<!-- example/omitted/index.html -->
<!doctype html>
<html lang="en"><body>
  <main>
    <h1>Learning catalogue detail</h1>
    <p>Second example page.</p>
  </main>
</body></html>
```

With Node.js and npm available, run:

```sh
npx pagefind@1.6.0 --site example
```

In my local synthetic fixture, Pagefind 1.6.0 found two HTML files but reported **one indexed page**. Its output also said it found the body marker and was ignoring pages without it. I then changed the second file to `<main data-pagefind-body>` and ran the same command again. It again found two HTML files and reported **two indexed pages**. Both runs exited successfully.

The numbers are observations from this two-page test, not a benchmark. They establish the coverage change in the local index; they do not establish browser ranking, production deployment, or search-engine indexing. The [Pagefind CLI reference](https://pagefind.app/docs/config-options/) covers configuration for other output directories and indexing options.

## Apply the check to a real build

First, identify the generated HTML directory, not just the source templates. Inspect one rendered page for each layout you expect to appear in site search: for example a post, a catalogue detail page, and a guide. Check where the marker lands after the template is rendered. Then compare the Pagefind log with the expected scope of the index. Page count is a useful warning, not proof that every desired URL was included: an unintended page could make the count look right.

Next, query distinct words from each representative page in the browser. Check the result title and actual destination. Use a term that appears only in the page body as well as one from its title. If you don't want a repeated notice to influence search, place `data-pagefind-ignore` on that element and test it with a phrase absent elsewhere. Pagefind's documentation distinguishes the default ignore behavior from `data-pagefind-ignore="all"`, including how each handles metadata.

Finally, repeat a small sample on the deployed preview or live site. Correct output on a laptop does not prove the deployed search assets are current or reachable. Conversely, a missing search result does not by itself prove the HTML page is missing from the deployment. Check those separately before changing templates.

## Choose the intended scope

Adding the marker everywhere is not automatically the right fix. Decide which page types readers should search, then make the same policy explicit in each relevant layout. Exclude pages intentionally, and record at least one positive and one negative example so a future template change is easier to spot.

*Jake Tao operates Resource Planet. The linked site is his own project; no payment or affiliate arrangement is involved.*
