---
date: 2026-12-02T11:45:00+02:00
published: false
author: Richard
category: Science & Technology
tags: []
series: ''
series_part: null
key_points: []
title: Sveltia CMS workflows option for reviews
image: ''
image_alt: ''
layout: post
content_type: ''
ai_assistance: []
card_items: []
---

1. RD [CL], OP _—_ Yesterday at 9:54 AMI have a boolean 'published; field that I use across some of my site. My site generator checks this to decide whether a post is published or not. When I'm creating a post I have to remember to toggle the published button to false and double check before I save. I am thinking perhaps there's a better way? Does SveltiaCMS provide an editing workflow for drafts to published work? Hoping someone has a better way even if it's not already in SveltiaCMS
2. Iain _—_ Yesterday at 10:19 AMSveltia has its own publish mode workflow:
But also if your CMS uses a draft field to decide what to publish, you can set a default value too.- name: published
  label: Published
  widget: boolean
  default: falseSveltia CMS
[Preview Workflow - Sveltia CMS](https://sveltiacms.app/docs/workflows/preview)
Preview changes in Sveltia CMS on a deploy preview before publishing them, without a review process.

Sveltia CMS
[Editorial Workflow - Sveltia CMS](https://sveltiacms.app/docs/workflows/editorial)
Implement an editorial workflow in Sveltia CMS for content review and approval.

    - [https://sveltiacms.app/docs/workflows/preview](https://sveltiacms.app/docs/workflows/preview "https://sveltiacms.app/docs/workflows/preview")
    - [https://sveltiacms.app/docs/workflows/editorial](https://sveltiacms.app/docs/workflows/editorial "https://sveltiacms.app/docs/workflows/editorial")
3. I imagine a lot of Hugo deployments end up doing both
4. Kohei _—_ Yesterday at 12:24 PMYeah, preview workflow may work. It’s a simplified version of editorial workflow with no review required
5. I could name it draft workflow
6. RD [CL], OP _—_ 11:37 AMThanks this works for me, so there is no chance of publishing a new post by forgetting to turn off a toggle. The default being false would also work, although I'm so used to the default being true I've never really asked myself why it shouldn't be the other way around. My one problem with the preview workflow is that it creates pull requests for every drafts so if I have 50 drafts they are all 50 PRs that will probably sit for weeks till the post is complete. Somehow I agree but personally don't like the PRs scaling with the number of drafts. Also because I like to see all my drafts in one place. Personal reflection: Thinking about why I don't like posts being PRs, I think it's because I don't consider PRs to be worth creating for 'trivial' things such as posts and should be reserved for 'important' features such as fixing bugs on the site. So creating PRs for posts will mix with the 'important' stuff making them hard to find. Now maybe that's another thing that requires me to think about and change my mind
7. Iain _—_ 11:38 AMIt depends a lot on your workflow. Conceptually I think I feel very much the opposite. I don't consider _commits on main_ to be worth creating for trivial things such as draft posts
8. RD [CL], OP _—_ 11:40 AMYes, commits on main are my current workflow, it's just PRs seem so serious. Especially when working alone
9. Iain _—_ 11:40 AMBut a huge part of the point of this whole architecture is that you can put it together in a way that works for you
10. RD [CL], OP _—_ 11:40 AMYes, I think I'll go for one of the options listed. Thanks again.
