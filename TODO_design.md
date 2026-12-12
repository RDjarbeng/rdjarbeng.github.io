This todo file contains design specifications and technical directions for rdjarbeng.com, possible issues and possible future implementations

# Specifications
- This website is deployed on Github pages at rdjarbeng.com and should scale globally
- Built with **Eleventy (11ty) 3.x** using LiquidJS, Dart Sass, and Node scripts (migrated from legacy Jekyll)
- Blog posts are rarely written, but often read
- Most of the website is purely static files
- Fast build times (~25-30s full build for 2,100+ pages)
- Caching must be implemented where possible

## Understanding the structure of the website

The website is divided into several sections:
- Homepage
- About page
- Technical Posts
- Personal Posts
- Gallery
    - Images
    - Videos
    - Special collections such as Artemis II
- Videos (dedicated videos page) combines data from multiple sources
    - Youtube
    - Instagram 
    - TikTok
    Each of the dedicated social media pages have their own strengths that distinguish it from the combined videos page. Youtube playlists for instance are a strength of youtube.
- Other minor pages (search, tags, categories, contact... etc)

Possible future implementation:
- the rest is a dynamic REST API- todo
- Any new users that subscribes should receive a welcome email- todo
- Email newsletter - todo
- Comments on blog posts - todo
- Any photo uploaded to the blog should have a thumbnail generated- todo

## Regressions and their guards
- [x] **Video hubs lost pagination** (fixed 2026-11-28): `/gallery/videos/` showed all 330 videos on one page, and the YouTube and TikTok hubs had the same fault. The Jekyll `custom-pagination.rb` plugin used to give these hand-written pages their `custom_pager`; it was deleted in the Eleventy move (862a3d90) and `_data/galleryPages.js` skips those URLs, so the templates fell back to "all videos" without any error. Fix: `_data/videoHubPages.js`, which each hub paginates over. Guard: `npm run check:pagination` (run on deploy) fails when a listing page under /posts/, /personal/ or /gallery/ renders more than 48 cards, or has a page-2/ without a pager.

# To-Do List for rdjarbeng.com

## High Priority - Immediate Fixes & Critical Enhancements

### Credibility & citability (audit 2026-11-13, revised 2026-11-20): the changes that move the needle
Goal: the site should look and behave like a source a professor would link to. Technical SEO is solid. What's left is the trust layer.

**Done (verified)**
- [x] "Cite this page" box + BibTeX on posts of 10+ min read, and Highwire `citation_*` meta tags (commit 149a543b).
- [x] Homepage `WebSite` JSON-LD for rich results.
- [x] Wikipedia-style hover previews for post and series links (8918b129).

**Ticked earlier but not actually live. Re-opened.**
- [x] **Real "Last updated" dates**: derived from git in `scripts/git-dates.cjs` via `_posts/_posts.11tydata.js` (b7b83334). Verified 2026-11-20: 157 built pages show "Last edited" plus a matching `dateModified`. Caveat: bulk commits (e.g. mass cover-image or front-matter changes) count as edits. Set `last_modified_at: false` or an explicit `updated:` date on a post when that's misleading.
- [x] **Pin third-party scripts.** Done 2026-11-28: applause-button@4.0.7, mermaid@10.9.8. `_includes/head.html` still loads unversioned `unpkg.com/applause-button` (lines 33–35) and `mermaid@10` (line 131). The 10.9.1 / 3.2.3 pins described earlier aren't in the committed file. Maybe they're on another branch or were never saved. (Trivial)

**Bugs that hurt credibility right now**
- [x] **GitHub issue #7 (reader report)**: nested code fence in the Eleventy 3.x post fixed with a four-backtick outer fence (2026-11-20). It was the only nested case. Still to do: reply on the issue and close it.
- [x] **Inline math** (2026-11-20): the build plugin renders single-dollar inline math correctly; the Sveltia-escaping theory was wrong (no escaped dollars around math anywhere in the history). Converted 335 inline double-dollar spans to single-dollar across 41 posts; display lines and blockquote display lines kept. Use single dollars for inline math and double dollars only on their own line from now on.

**Still to do, in order**
1. [x] **Author identity** (2026-11-20): 400px headshot `assets/images/richard/richard-djarbeng-headshot.jpg` in the author card, at the top of /about/ and as the Person schema image. About subtitle now leads with "Software and Machine Learning Engineer", matching the schema. Still open: add ORCID and Google Scholar to `site.social.links` once the profiles exist.
2. [x] **Editorial policy page** (2026-11-20): `/editorial-policy/`, linked from the footer and the author card (with a "Report an error" link). Review the Independence section: it says no paid posts and no affiliate links. Confirm that's true.
3. [x] **AI-assistance note** (2026-11-20): `ai_assistance:` front matter (drafting, editing, images, research, code), shown under the byline and editable in Sveltia. Set on 4 posts that disclosed AI use. Still open: decide whether AI cover images on most posts need the `images` tag, and trim the old ad hoc paragraphs if the note makes them redundant.
4. [ ] **Sources**: decision 2026-11-20: inline links stay the default. Add a short Sources list only on research-heavy posts (analysis, paper-review, project), e.g. the Kigali draft. No footnote plugin needed.
5. [x] **Content-type labels** (2026-11-20): `content_type:` front matter (analysis, guide, explainer, paper-review, review, project, news, opinion), shown as an outlined badge above the title, editable in Sveltia, and emitted as JSON-LD `genre`. Tagged on 18 posts so far (the air quality cluster plus the Eleventy guide). Still open: tag the rest, and add a filter on /posts/.
6. [x] **Topic hub** (2026-11-20, retired 2026-11-24): `/air-quality/` now redirects to `/categories/climate-environment/`, whose intro carries the hub's paragraph. One less hand-kept page.
7. [ ] **Datasets/code with DOIs** (Zenodo) for the Kigali dashboard and sensor data, plus a "Data & code" box on the related posts. (High long-term, Medium)
8. [ ] Consider showing the cite box on all reference-type posts (once content_type exists), not only 10+ min reads.

- [ ] Add a section for AI tools and AI projects. (High Importance, Medium Complexity: Requires new collection/layout)


## Low Priority - Existing Feature Polish & Minor Bugs

### Styling & Layout
- [ ] Optimize CSS: Currently loads CSS for personal and video pages when not needed. (Medium Importance, Medium Complexity: Refactor CSS loading)
- [ ] Implement responsive images (via `@11ty/eleventy-img`) to properly size images on mobile devices. (Medium Importance, Medium Complexity: Eleventy image plugin integration)
- [ ] Fix: Videos page inline player is not obvious that video can play the video without navigating, perhaps set to play on hover or something. (Medium Importance, Trivial Complexity: CSS/JavaScript hover effect)
- [ ] Add a view related posts link for videos too so I can track media across the site. (Medium Importance, Medium Complexity: Eleventy layout/logic)
- [ ] Add skeleton loader for images. (Medium Importance, Medium Complexity: HTML/CSS/JS implementation)

### Content & Data Structure
- [ ] Get images to load separately, get parts of the homepage to load separately so the main content loads quickly even on slow connections (ideally 1s initial load time,FCP). (High Importance, Significant Complexity: Advanced lazy loading/critical path optimization)
- [ ] Tags and categories need to be added to personal posts, gallery images and videos. (Medium Importance, Medium Complexity: Content front matter updates/Eleventy data cascade)
- [ ] Add pages: youtube videos (add a random picker for youtube videos, allow users to customize it to their preferred category, eg: Nigerian movies, long form content). (High Importance, Significant Complexity: New Eleventy layouts, YouTube API integration)

## Future Enhancements & Strategic Roadmap

### Core Features (Significant Complexity)
- [ ] Implement a dynamic REST API.
- [ ] Any new users that subscribes should receive a welcome email.
- [ ] Email newsletter.
- [ ] Comments on blog posts.
- [ ] Any photo uploaded to the blog should have a thumbnail generated.

### Gallery & Media Redesign
- [ ] Carousel: Try carousel design from apple site, book flipping carousel, story mode, carousel for categories with 3D animations. (High Importance, Significant Complexity: Complex front-end development)
- [ ] The gallery page doesn't have a way to browse all gallery items that is user friendly, in markdown using crawl4ai it shows a very long page for /gallery which shouldn't be. (High Importance, Significant Complexity: Re-thinking gallery navigation/pagination)

### Search & Discovery
- [x] Search needs to include gallery items, tags, categories. (Completed via Algolia in `scripts/algolia-sync.js`)

### Overall Strategic Goals
- [ ] **Strategic Goal: Doubling Daily Active Users (2x DAU)**
    - [ ] Programmatic SEO for AI Trends: Create "Solution Recipes" (e.g., "How to deploy YOLO World on a Raspberry Pi").
    - [ ] "Project-to-Post" Pipeline: Automate generation of "Build Log" for project updates.
    - [ ] Newsletter Integration: Implement a "Digital Garden" style newsletter for AI research updates.
    - [ ] GitHub Cross-Pollination: Ensure every README has a "Learn how this was built" link to a deep-dive post.
- [ ] **Strategic Goal: Increasing Time Spent by 35%**
    - [ ] Live Interactive Demos: Embed "Lite" versions of your projects directly in the posts.
    - [ ] Technical Deep-Dives (The 2,000+ Word Rule): Transition from 500-word overviews to 2,000+ word authoritative guides with annotated code blocks and architectural diagrams.
    - [ ] Position the site so agents consider it as a source of information such as when users are asked what is the latest AI news this site shows up

## Notes to Self & Research Ideas

### General Observations & Thoughts
- The gallery section just looks uninteresting on mobile view, I think it's the layout, I'm not sure how to fix it, I'll have to look into it. Memes need to be scrollable. (Observation/problem statement, with implied solution components)
- Test todo: create the most awesome site (Overall aspiration, not a specific technical todo, moved from a previous section)

### Design References & Inspirations
- Copy this carousel/hero section for the gallery: https://inkscape.org/ (Reference for gallery design)

### SEO & Content Strategy Insights
- **Sitemap HTML Page Context**: This section provides the detailed explanation and benefits behind creating an HTML sitemap, which is crucial context.
    - "you can easily create a layout that simply loops through every single post and gallery entry you've ever published, grouping them by year or category on one single page. It achieves the exact same SEO and UX benefits as an HTML sitemap, but feels much more native to a personal blog."
    - "**The "Flattening" SEO Benefit** Search engines pass "link equity" from your homepage to your other pages. If an old blog post is buried under five pages of pagination (e.g., Homepage -> Blog -> Page 2 -> Page 3 -> Page 4 -> Post), it gets less SEO value. An HTML sitemap links to every page directly, meaning every single post on your site is only two clicks away from the homepage."
- **Search Solution Considerations**: "I've seen other websites use powered by Algolia or Google; need to see the tradeoff vs building search myself." (Research idea for search implementation) currently testing the algolia search, seems to do well, especially when the user mistypes, searching and off by one character will also bring up results for that search
- **CSS optimization insight from Victor @vponamariov**: "You know what kills your site performance? Rendering 3000px of content when the user can only see 900px. And there is an easy fix for that. It's a magical CSS property `content-visibility: auto`." (Research note/idea for CSS optimization)


## Telegram todos
- [ ] Check YouTube API to see if from a channel name you can see the growth in subscribers over time and plot this on a graph 📈
- [ ] Memes don't show most recent first, layout needs improvement

- the card layout at the main gallery, and after clicking view all are different (need to decide whether to keep the date), check the gallery card
- Even though I have a post on EV's searching electric vehicles bring up "no result found", can we fix this?
- [ ] All items on the media gallery are not searchable. The search on the nav bar only applies to the posts and personal posts- doesn't include the media gallery. the gallery search only searches the homepage items displayed instead of the entire gallery (videos +images) -partly fixed with algolia
- [ ] Check access logs for user-agents see who's crawling, check for markdown content negotiation

- [ ] Figure out how to structure pages so that even of it's jist a picture it's informative for the user, find out how X,Facebook, Instagram does this. Does adding details such as who posted this make a difference?
- [ ] Add a label to the posts and personal posts, detailing that eg: this post is part of a collection of technical posts on rdjarbeng.com (link to posts page), same for personal posts. Could do same for gallery groupings- need a nice way to implement this though
- [ ] Post images thumbnails cut off on most of the postcards showing only a part of the image need to find a way to size the postcards and post images correctly to show majority of the image so that the text is not cut off especially on the home page- might consider changing from the 2 column layout after moving to 11ty
- [ ] Remove horizontal scroll bars on the gallery collection on the homepage replace with arrows -depends on mobile or desktop


- [ ] Some of the pages on bing webmaster upon inspection show: "Blocked URL cannot appear on Bing

The inspected URL is known to Bing but has some issues which are preventing us from serving it to our users. We recommend you to follow Bing Webmaster Guidelines."
- Youtube page was supposed to be styled differently but now looks more like the videos page
- [ ] YouTube videos aren't showing most recently added first
- [ ] Artemis II gallery is a lot, show only two collections on the main gallery page and the rest when the reader clicks to view all
- [ ] The search on the videos page doesn't display results in the grid similar to the homepage but instead does it vertically- this is broken, search is disabled for now
- [ ] Video collections need a nicer transition, too much whitespace currently between collections
- [ ] Video page collections don't play without redirecting, would be nice to have them play
- [ ] Need to integrate the site with other sites and services so it's useful to people and agents
- [ ] Gallery section on homepage needs more text, can make excerpt or something else, need a smart solution so that no explanation is needed
- [BUG] Thumbnails for TikTok video on the videos page shows a black background behind it instead of filling the page- a bit complicated because of different video sizes and difficulty knowing beforehand from the embed if the space is enough-better to have more space than for the video to be cutoff
- [ ] Instagram videos on the video page don't play at all on mobile, redirects to Instagram
- [ ] Reduce the number of Artemis II Items shown on the gallery page - there are repititions


- The gallery light box shows a preview of the text for images, but shows the full text for the videos instead of just the preview -DISABLED THE PREVIEW
- [ ] Add an explanation to the reader for the gallery so they know how to navigate, first describe the top-level sections such as images, then the subcategories such as Cover images-partial implementation 

-Need to show the visual hierarchy for the Gallery page, images first then the categories for the gallery image such as AI, then videos-partially implemented with toc

Also need to move the Artemis II collection under the images and show about 2 subcollections for Artemis II
- [ ] Click to play should not display on Instagram amd Twitter thumbnails on YouTube, also text should be out of the way of thumbnails
- [ ] The sveltia cms docs has transformations for webp images for width and height, let's see if it can help solve the issue of cover images not being the same size


https://sveltiacms.app/en/docs/media/internal#asset-collections
Eg from docs:
width: 2048 # default: original size height: 2048 # default: original size svg:
- [ ] Add the list of links in navigation and pages on the site to the footer so it's easier to navigate
- The video collections start with Behind the scenes in alphabetical order, need to find a better way
- Video collections should animate on scroll
-Need to show the subcategories visually for the navigation on the gallery homepage
- [ ] Add a navigation for the Artemis II page in '/gallery/Artemis-ii/
- [ ] Need to format quotes for famous people posts like this image. Need it to work for light and dark mode 

🔗 Markdown path: /assets/images/black-quote-go-and-be-the-best.jpg
- [ ] The TikTok cards on the video page are so long or tall that it's difficult to see the entire card. Maybe we can find a way to display it in such a way that you can see a lot of the posts but when you play it it focuses on one particular video for desktop, especially for mobile
- [ ] When iframe for the video's page is loading it just shows a blank gap this is not good for the user experience. Find a way to fix this, make this Interactive
- [ ] The skydiving shorts titled what are you afraid of is displayed as in landscape mode so it doesn't show up properly when played from the video speech and also when played from the single video page
- [ ] The YouTube page sidebar when clicked it's not very obvious that the content is being filtered based on the selection of the sidebar
- [ ] In dark mode on mobile, the cards on this page are hard to distinguish 
https://rdjarbeng.com/gallery/screenshots/ perhaps some kind of border to know when you are at the end of the screenshot
- [] Music of RRR | Richard Djarbeng
https://rdjarbeng.com/gallery/videos/music-of-rrr/

How to put something underneath this post that shows that this is a playlist under a video collection for this website- partial
- [ ] Artemis II Mission gallery needs to be organized so the subsections are organized chronologically
- add a random movie picker, implement for nigerian movies, christian movies
- [ ] Investigate no cookie for YouTube if it makes a difference

It messes with the formatting, can't see the replies, and changes the url, but it works youtube-nocookie.com/embed/-ZRwlYtA.

 Or then adda hyphen after www.yout in the url.
(yout-ube.com/watch?....)
yout-ube.com/watch
- [ ] Add the enlighten project as a section on the homepage
- [ ] TikTok videos aren't loading on the site due to overload protection

- [ ] Need to be able to navigate the website with keyboard inputs if necessary
- [ ] What would it take to add versioning to posts
- [ ] Let the homepage cards scroll horizontally on mobile liie in the gallery so it's easier to navigate the different sections
- [ ] Utilize the free space on the nav between the logo and nav items to put something interesting there. Was thinking about the category display with the icon but there could be something more interesting
- [ ] What can we do with RSS feeds currently and how can it be integrated into the site in terms of content
- [ ] Do we need this or our current embeds are fine?

https://www.jamesleighton.com/2026/09/easily-embed-youtube-videos-into-11ty/
- [ ] Add a UI where posts are linked to each other and the link to the cards. Would be good to add it to the recommended posts as a way to show where you should go next and which direction is strongest, kind of a mindmap, also good for my analytics so I can see posts that stand alone vs those that are connected across the site
- [ ] Create a kind of RSS feed or update that lists site development progress and releases somewhere on the website
- [ ] Rich results test fails for homepage but passes for posts on the site
- [ ] Add a way for links to posts referenced on my website to look very nice with their own preview and make sure it works on other posts mentioning the next one
- [ ] Add a separate section for sources for posts that links all the posts referenced with their previews
- [ ] About page needs work, the rounded corners need to go, the cards, the highlighting with color accents, and that purple theme in dark mode needs to go
- [ ] Customer service evolution, why does it take so long to speak to a person? Why does the automated system suck, nobody seems glad to call them, who's installing them and benefiting them, personally it takes more than 5 minutes to talk to an agent, usually there's some generic tune playing, who even asked for that. Include Amazon call where the numbers were seemingly good but they decided to place a call for themselves only to be on hold for so long
- [ ] Algolia shows 
Recommend Requests
0 / 10K 

Is this something I should be using or it's fine?
- [ ] Is the current way the files are organized in the repo good for agents, what about scale and conpute? I feel like this website isn't taking advantage of all the advantages we have in this modern age
- [ ] Why do inspected pages show this error on google search console: Sitemaps
Temporary processing error
- [ ] Is the animate on scroll still working for posts?
- [ ] With my knowledge of computer vision and image and video compression, I think it would be nice to have some kind of filter or image transformation, I see that this gives a 'funky' different looking image especially for cover images, it makes things interesting than just seeing a grid of posts
- [ ] For the enlighten project we can go deeper than book level, go to chapters.
Which books have interconnected chapters, maybe one book has a theory section on Fourier, and another has a place you can apply it

Or a chapter collection for people who want to learn Laplace or codecs, so it's quick to learn what you need
- [ ] Increase font size across the site so most text uses the same size as email font large by default
- [x] Bug (fixed 2026-11-28: collection now uses `match_by: playlist`; the sync tags each video with its playlist id): Something is wrong on the youtube page the playlist: Neural Networks for Machine Learning —Geoffrey Hinton includes some other videos from somewhere else
- [x] (Closed 2026-12-11: Mermaid loader removed, commit f180efc6.) The mermaid diagrams don't look interesting to look at, some colour,some bigger font, more contrast in night mode instead of grey on black would help
- [x] Remove the Mermaid loader from `_includes/head.html` (done 2026-12-11, commit f180efc6). Checked 2026-11-28: no published post renders Mermaid. Flowcharts now come from the diagram designer.
- [ ] CMS Status context: Let's see if we can add this to the cms:  preview_context: Cloudflare Pages

https://sveltiacms.app/en/docs/deployments/previews#specifying-a-status-context
- [ ] Interesting repo, I'm considering doing this for my site mascot using one of my avatars for posts: https://myoctocat.com/
- [ ] Post thumbnail here looks jagged/unclear on the home page, not sure why
https://rdjarbeng.com/what-can-you-do-testing-ai-agents-gemini-argon-and-claude/
- [ ] A lot of my emails to this website domain email end up in spam, setup the SPF, DKIM, DMARC
- [ ] Add a quick way for readers to report a post that's broken or not working without having to create an issue or send me an email directly.
- [x] (Fixed in commit 94372655; checked 2026-12-11 with a YAML parser: all 1,598 content files parse.) SveltiaCMS Error: _posts/2026-01-15-the-hidden-cost-of-bad-air-fact-checking-the-impact-on-our-children.md could not be parsed due to YAMLParseError: Nested mappings are not allowed in compact mappings at line 15, column 14:
- [ ] Pagespeed insights give a score of 78 for mobile for this site, need to do better, desktop looks better though
- [ ] ^Added 1st December 2026
- [ ] Internal Media Storage - Sveltia CMS
https://sveltiacms.app/docs/media/internal#asset-metadata

SveltiaCMS media has new features, time to implement
- [ ] Implement a see more on the cards layout so that where a paragraphs text is replaced by ellipsis the reader can finish the paragraph
- [ ] These pages show failed validation on search console: 


Last crawledhttps://rdjarbeng.com/the-fall-of-stackoverflow-why-i-haven-t-logged-in-for-months/Dec 7, 2026https://rdjarbeng.com/google-ai-pro-users-locked-out-of-antigravity/Dec 5, 2026https://rdjarbeng.com/gallery/videos/google-anti-gravity-2-0-agentic-ide-for-full-stack-development/Dec 3, 2026https://rdjarbeng.com/gallery/congrats-on-passing-10-000-pageviews-from-cloudflare/Nov 30, 2026
- [ ] Gallery items in the horizontal row need a description
- [ ] PyTorch post (`/understanding-gradients-with-loss-backward-in-pytorch/`): on phones the series box numbers (1., 2., 3.) sit on the last line of each wrapped title instead of the first. Also the long "final gradient" display equation in section "Breaking down gradient calculation" still needs a sideways swipe inside its box at 375px; split it over two lines. Checked 2026-12-11 (Quick fixes: display maths shrunk on phones, commit f769b3dd).
- [ ] Satellite Image Time Series Analysis on Earth Observation Data Cubes
https://e-sensing.github.io/sitsbook/

Book to add to the enlighten project
