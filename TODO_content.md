<!-- how to run on different port:
     npx @11ty/eleventy --serve --port 5000 -->
This todo contains direction for content on this site rdjarbeng.com, areas to improve as well as possible future directions

## Credibility priorities: posts that move the needle (audit 2026-11-13)

Goal: posts a professor or university page would happily link to. The site's strongest, most unique material is air quality, low-cost sensing and climate data in Africa, which comes from first-hand CMU-Africa work. Most of it is still sitting in drafts.
Reference-grade checklist for every post below: every number has a linked primary source (paper DOI, WHO/EPA/agency page); a Sources section at the end; a visible "Last updated" date; a methods/limitations note where data is involved; first-hand experience stated plainly; AI assistance disclosed in the standard format (see TODO_design.md).

### Tier 1: finish and publish the flagship drafts (first-hand expertise, currently `published: false`)
- [ ] `/building-the-air-quality-dashboard-for-kigali/`: sources and a Sources section added 2026-11-20. A SOURCE CHECKLIST comment in the post lists what only you can confirm (category shares, hourly table, date range, pre-2024 AQI bands, stadium photos, reviewers, dashboard link, dataset DOI).
- [ ] `/the-air-quality-paradigm-shift-...-2021-who-guidelines.../`: 3,040 words but only 4 links. Every key point (e.g. the "up to 17%" crop-yield figure, the translocation claims) needs a primary citation. Tone down "exhaustive" in the description. Reads AI-generated in places, so rewrite those parts in your own voice.
- [ ] `/paper-reading-...-east-palestine-train-derailment/`: a paper review with **no link to the paper**. Add the full citation + DOI at the top, then link the figures and data you discuss.
- [ ] `/what-is-temperature-inversion/`: in progress as of 2026-11-20 (now 3 links). Add a Kigali or Nairobi example from public data (published studies, or Open-Meteo/CAMS model data), with sources. Good evergreen explainer for students.
- [ ] `/the-hidden-cost-of-bad-air-fact-checking-the-impact-on-our-children/`: the fact-check format suits citation. Show each claim → verdict → source.

### Tier 2: upgrade published posts that already rank into reference pages
- [ ] `/ambient-air-quality-standards-in-west-africa-the-current-state-2025/`: turn it into a maintained table (country, pollutant, limit, legal instrument and link, year). Re-verify yearly and show "Last reviewed". This is the kind of page universities link to.
- [ ] `/understanding-the-air-quality-index-aqi/`: make it the canonical AQI explainer. Add breakpoint tables (US EPA vs others) with sources and an update date.
- [ ] `/what-is-particulate-matter-pm2.5-...`: link it to the AQI and WHO posts as one cluster. Cite WHO 2021 and EPA directly.
- [ ] `/top-websites-for-african-climate-data/`: a resource list. Check every link, add what each dataset covers, its licence and resolution, and a last-checked date. Repeat yearly.
- [ ] `/is-the-davis-solar-radiation-sensor-overpriced/` (1 link): Expand with published specs and prices (accuracy, response, cost) for the Davis sensor against cheaper pyranometers, with sources.
- [ ] `/why-are-flight-tickets-in-africa-so-expensive-.../`: already strong (4.7k words, 35 links). Add a data table with "as of" dates and a methods note.
- [ ] `/earth-observations-promise-and-barriers-.../`: AI-drafted (disclosed). Review it and rewrite in your own voice, or relabel it per the AI policy.

### Tier 2b: ML posts (inline math fixed 2026-11-20)
- [ ] Batch-normalization draft (2026-02-15-the-14x-breakthrough-...): inline math converted; still cite Ioffe & Szegedy (2015, arXiv:1502.03167) properly before publishing.

### Refresh queue: time-sensitive posts that now read as outdated (2026-11-20)
Pattern for each one: a dated "Update, <date>: how it ended" blockquote at the top, linked to the primary source, then reword any "is ongoing / still investigating" lines as "at the time of writing". Leave the original text otherwise intact.
- [ ] Ongoing habit: any post tagged Security, News or a dated event gets a 3-month and a 12-month check.

### Tier 3: clean up what weakens the whole site
- [ ] 29 published posts are under 300 words (e.g. `hello_World` at 42 words, `comp_vison_roboflow` at 70). For each, expand, merge into a related post with a redirect, or mark `noindex`. Thin pages lower the site's overall quality signal.
- [ ] 20 published posts have no outbound links at all (e.g. `understanding-gradients-with-loss-backward-in-pytorch`, `payment-platforms-for-developers`). Add sources, at minimum the official docs.
- [ ] 11 published posts disclose AI drafting in ad hoc paragraphs. Move them to the standard AI disclosure, and review each for factual errors before it gets linked anywhere.

## Post cover images to improve:
    /top-websites-for-african-climate-data/
    /explore-the-fascinating-world-of-satellite-orbits-with-keeptrack.space/
    /carnegie-mellon-university-africa-s-breakthrough-in-detecting-birth-asphyxia-humekafl/
    /how-google-forecasts-weather-and-air-quality-data/
    /africa-s-tech-scene-is-thriving-funding-and-mergers-lead-the-way/
    /lumalabs_genai/
    /antigravity-agentic-ide-from-google/

## Content Ideas & Drafts
- [ ] **Ananse**: Finish Ananse website post.
- [ ] **Review**: Food-Ghana vs Nigeria Jollof.
- [ ] **Tech**: Write Google DeepMind post about [Agent 57](https://deepmind.google/discover/blog/agent57-outperforming-the-human-atari-benchmark/).
- [ ] **TikTok**: Post "What you are sold online vs what you see" (guns in my head).
- [ ] **Design**: Create banners with my model templates.
Add page for apps of interest, AI apps, image creators,video generators, I love pdf, ...
- [ ] Comment from reddit I'd like to implement: "Then i switched things up and started automating all that research part, like it would handle the keyword stuff and competitor analysis automatically so i could just focus on making the actual content good, the weird part is it also optimized everything for those AI overview things that show up in google now and that's when my traffic actually started moving"

## Moved from TODO_design.md

### Fixes to existing posts
- [ ] Did an import from medium and the cards at the bottom of the posts weren't imported correctly. It shows 'related concepts and posts' but the card content was not included
- [ ] In post geographic-concentration-machine-learning-models/ some of the math equations need to be inline, for example a line showing C on one line alone,instead of being inline

### Content quality (Gemini additional comments)
- [ ] The Gemini additional comments sometimes do not make sense at all. Fix this so that the additional comments express a comprehensive idea, interesting to read, and logically sound
- [ ] Find a way to measure if the Gemini additional comments improve the post or actually subtract from it
- [ ] But since the output is unacceptable we want to go and look at retraining and fixing the underlying thing

### About page
- [ ] Add hackathons participated in Zindi and Kaggle to about sections, as well as that Kaggle notebook on SAM
- [ ] Add master CV to about page

### Gallery & media organization
- [ ] Gallery images need to be organized, there are too many images in Gallery external that don't have a proper category
- Don't know what to do with these 3D files: "C:\Users\Richard\RD\myprojects\rdjarbeng.github.io\assets\images\3d\firefly_dog_mascot"

### Distribution & formats
- [ ] Link directly dev, coder legion posts manually to main site
- [ ] Could create an option like this for guest posts on my blog:
https://blog.pragmaticengineer.com/pragmatic-engineer-guest-article/
- [ ] Do a section listing featuring, Featured YouTube channels I've posted about


# linkedIn posts
Random thoughts and discussions from LinkedIN unposted posts:


## CMMRS


# Potential posts
## Research & Questions
- [ ] Are there any studies on how the air quality changes after a plane flies past?
- [ ] What is Shopify?

What happens when you don't restart your PC for a while, windows (Pagefile.sys), Linux, macbook...
Wiztree to see the size of folders, what's the biggest folder on my PC?

Battery technologies – previous, current. Flat vs round, heating sand or molten salt. How do they pair with solar panels
Lithium Ion vs lithium polymer, about batteries for use. Flat batteries for laptops what are they using to make them so flat? For solar panels which battery technologies
Google finance, what's that ? Should I care? Profitable? 
What’s a Gigabit network?
ACMSigcomm2025,  has been going on since 1990, Lifetime achievement award to Bruce who donated his earnings to girls who code. David Clark from MIT SDN control a network with software.
Systems approach? What is that? What is a PhD in systems?
Censys a map of internet hosts and services from ACM SIGCOMM - x gok chat
Why do we iron? Because some clothes don't look good when stored, why, because some material doesn't unfold and wrinkles, why, because… please I don't know 
https://www.instagram.com/p/CrbBjQFqT0s/
GTC 2025 Top Talks
https://www.nvidia.com/en-us/on-demand/playlist/playList-79f11c8a-c249-4bc5-b27f-a8ebcf18497a/
Introduction of wolves in Yellowstone national park changed the rivers - oh how?
Review challenges and opportunities for air quality in Africa
Air quality and energy, is there a link, is solar the only link due to dust
Why doesn't Kenya and East Africa experience the harmattan? 
 
—

### Arduino IDE - who cares? - this post doesn't have a large audience
Arduino IDE freeze -locked as too heated and limited conversation to collaborators on Mar 16, 2024

### Interesting questions
How do the price of tickets change based on the time from the flight up to check-in. Is it linear, exponential, does it jump up prior to checkpoint
Does AI encourage ‘just enough’ work? Create drafts and prompts then AI does the rest of it. Is this a good thing? Do you feel you can do as good a work if the AI tools can do this?

Interesting graphics effects in movies - van helsing mirror scene, fire in star wars denethor scene, legolas eye colours changing 
Aflimba backpacks from recycled denim -  https://aflimba.com/product-category/backpacks/
How to connect cloudflare domains to github pages- https://www.youtube.com/watch?v=VRgTYJyN9pg

## UNet and image segmentation
Unet paper for image segmentation, one of the top models for images segmentation has github repo where they give updates. Last update was in 2024. Seems countless projects are running off this on the web and Iphone using Unet or some variant such as rembg in the app. Examples are background removers, portrait makers…, Find the paper here-https://arxiv.org/abs/2005.09007 I recently discover


## computer vision and hugging face
Tried out wan2-1 fast image to video model on Hugging face. Has a short duration (default 2 seconds able to get it to 3.9 seconds after changing advanced settings. Seems to require medium prompts at least. So far focuses on one object and doesn’t seem to be able to animate multiple objects at once. Running this I had to wait for a GPU on hugging face many times, because it was running on GPU-Zero. On the bright side it was able to work with this sketch of Ananse. Run out of GPU zero before I could test more. (screenshot in website folder)-https://huggingface.co/spaces/multimodalart/wan2-1-fast
Seems after the papers are submitted to CVPR the projects are abandoned and not maintained. Tried this  (https://huggingface.co/collections/SkalskiP/cvpr-2025-684984ecbb1dc930f52876b8)CVPR 2025, updated Jun 11, 2025 about a month ago, when I wrote this it was 21st July, 2025


A collection of models and demos linked to papers presented at CVPR 2025. and this - https://huggingface.co/collections/SkalskiP/zero-shot-detection-and-segmentation-65439aad2cfe8660a3a56fe9
Zero-Shot Detection and Segmentation, updated Feb 7, 2024
Demos of projects focused on zero-shot detection and segmentation.
OpenAi gym environments - about this and it’s connection with the reinforcement learning paper on world models
 with most of them showing a runtime error.  A few of them work though like this matAnyone space
https://huggingface.co/spaces/PeiqingYang/MatAnyone

# Content Series - content creators
The intention is to make posts about content creators across social media
## Topics of interest:
Country of origin, who are they, industry, current subscribers/followers, any new media mentions,
most viewed video, what are they known for, who do their content appeal to, when did they make it (cross a million subscribers)

## Creators to feature: 
Career ladder Max
Anatoly
Diary of a CEO 
Mr Beast
Kaestrings
WodeMaya
Khaby Lame
IshowSpeed
JOnathan Bynoe (Bill withers )
HMack
KaeStrings
TechWithTim
TraversyMedia
Fireship
DevEd
FreeCodeCamp
CodeNinja
Israel Obasola
Nathaniel Bassey
Dunsin Oyekan
Education: Lex Fridman, Jeremy Howard, Andrew Ng
Apnaj (check if this is safe)
Culinary: Sweet Adjeley
Comedy: Josh2funny,Trevor Noah
- Unexpected datasets: Nasa earth indicators 
CO2, methane, ice sheets, sea level, ocean warming
https://science.nasa.gov/earth/explore/earth-indicators/
- [ ] Post on Companies revolutionalizing energy, national security, transportation
- [ ] Porsche has HD videos of each of their sports cars on their website, link to favorite video on GT3RS
- [ ] Fastai original paper tweet on Twitter convert to post
- [ ] Footballers model on Hugging face and how to build
- how to use a free background remover (modify for dev.to how to build)
- Hackathon platforms- what is a Hackathon
- [ ] Jet engine and aviation industry, what if I told you...
- [ ] Compilation of 'mind your language' episodes on YouTube, pull the lever Kronk, YouTube Playlists
there are only like 5-6 tricks in systems - divide and conquer
- caching
- indirection
- batching
- redundancy
- lazy eval
and then you apply arbitrarily complicated variations of these in clever ways to build whatever you want
- [ ] About the hugging face inference API
- [ ] A way to visualize countries amd highlight them, might be an interesting project, like that country dashboard in mission impossible, final reckoning
Video codecs separate brightness (Y) from color (U, V) because the human eye resolves brightness detail far better than color detail. 

## Biological basis:
 The retina has roughly 20 times more brightness-sensing rods than color-sensing cones. 

## Chroma subsampling:
 4:2:0 stores color at one quarter the luma resolution, cutting file size with minimal visible loss.
- [ ] Tearable UI gallery to reveal your picture, make an app for users
- [ ] Check out hugging face inference api for converting trhe free background remover
- [ ] Try tabFPN from zindi
- [ ] Write about product hunt and what it does
- [ ] This post needs more content

spacex-did-it-again-precision-engineering-on-display/
- [ ] This post needs a more descriptive message:

https://rdjarbeng.com/gallery/videos/y-combinator-request-for-startups-visualizer-by-rdjarbeng/
- [ ] Jensen Huang on the Lex Fridman podcast spoke about the token/watt/second

Its time to look at companies working on these problems


Tokens/sec by groq, fastest LLM responses ever
- [ ] Improve the Nvidia build catalog post, most people don't even know what the Nvidia build catalog is
- [ ] There's a man who dedicated his time to making cheap sanitary pads for women. Motivated after he saw his wife using rags for pads
- [ ] The emperor who preferred daughters to sons, shout-out to Genghis Khan
- [ ] The Tech CEO who hand delivers hardware - a story with Mr Jensen
- [ ] Write about Project Glasswing: Securing critical software for the AI era \ Anthropic
https://www.anthropic.com/glasswing
- [ ] Publish the code and yearly numbers behind the Dunkwa-on-Offin satellite post, labelled as a first pass, with the next post in the series (the river itself). The [published post](https://rdjarbeng.com/mining-around-dunkwa-on-offin-from-space-2017-2026/) promises readers both.
- [ ] Germany USA Mexico in Argentina are the ones who are so far qualified and confirm their place in the knockout stages of the World Cup
- [ ] The unevolved ship of Theseus vs the evolved ship of Theseus
- [ ] https://ioai-official.org/republic-of-kazakhstan

International olympiad in AI what is that about?
- [ ] Project enlighten, link to books that are available on the internet
- [ ] Add this book to enlighten books project: https://pages.cs.wisc.edu/~remzi/OSTEP/#book-chaptersOperating Systems: Three Easy Pieces
- [ ] Add https://gameprogrammingpatterns.com/ Game Programming Patterns to books
- [ ] Samson's riddle, out of the eater came something to eat
- [ ] Add the to-do above on the scaling book to the enlighten project
- [ ] Does it matter the day you renew your subscription, days before, vs the day ot expires vs waiting for it to expire
- [ ] Alkebulan experimens - another name for African experiment
- [ ] What stope communities from Africa from taking charge of their own development, roads, water, electricity?
What is the current policy on fixing roads yourself
- [ ] Why do you need a passport to travel? Seems like a stupid question till you think about it.
- [ ] RwandAir boss speaks out on why flying in Africa is expensive - The New Times
https://www.newtimes.co.rw/article/38468/news/aviation/rwandair-boss-speaks-out-on-why-flying-in-africa-is-expensive
- [ ] Add book (done: Machine Learning Engineering Open Book added to Enlighten)
- [ ] Add book

https://github.com/stas00/ml-engineering
- [ ] Y-combinator founders who made it after pivoting ideas
- [ ] Creating a blog with eleventy,tutorial, handling pages, navigating, posts, 
images, categories and tags. Extra stuff, search, XML feeds, site maps, anything else for modern blogs
- [ ] Add a visualization for the YouTube page on what each YouTube channel has as their timeline of videos listing videos by year as cards so the user can scroll through them and see a timeline of the Youtubers channel and how they are doing
- [ ] Create a Github repo specifically for the enlighten project, mostly a readme of the current books listed
- [ ] If someone has a product in Accra that is desired of in Nairobi how can they deliver to their customer's door?
- [ ] Rapid animations, template I feel like shouting, extendable
- [ ] https://github.com/TrenTorch/TrenTorch

Trentorch for learning ML
- [ ] Building cost-models for businesses as an engineer

 - Auditors report for Ghana, is it available online
- [ ] OpenAi GPT-6 Astra demo represents a fundamental shift in computing

## From Chatbot to Digital Agent-moving away from text generation to direct action.

The importance of this video lies in the transition from generative AI to agentic AI. Until now, AI has largely been a conversational tool where you ask a question and receive a text or image response. GPT-6 Astra breaks out of the chat window. It interacts directly with third-party software like Blender, navigates the web to create an eBay listing, and accesses your local file system to find specific photos.

It proves that AI is moving from being a passive consultant to an active participant that can execute complex, multi-step workflows across different applications simultaneously.

## Who Cares and Why?

* Software Developers: The traditional graphical user interface is being bypassed. If an AI can write code and build a playable 3D game on the fly based on voice commands, the entire API ecosystem and how software is built changes.
* Creative Professionals: Designers, 3D artists, and marketers care because the technical friction of their tools is disappearing. You no longer need to memorize hundreds of software shortcuts if the AI can translate a spoken request directly into a 3D STL file.
* Business Operations: Drafting legal templates, managing listings, and booking logistics usually requires jumping between multiple platforms. Astra consolidates this into one continuous, delegated workflow.

## The "So What?": The Invisible Operating System

The ultimate takeaway is that the operating system itself is becoming invisible. We are entering an era where human intent is the only input required to operate a computer.

When AI can seamlessly connect your local files to a complex 3D engine and handle your calendar scheduling in the background, the premium is no longer on knowing *how* to use specific software. The real value is now on knowing exactly *what* you want to create. This drastically reduces the time between having a concept and holding a finished product, leveling the playing field for anyone with an idea.
- [ ] Cybersecurity Datasets for Deep Learning
One of the most widely used datasets for intrusion detection is the Knowledge Discovery and Dissemination (KDD) 1999 dataset [57]. This dataset was created for the KDD Cup challenge in 1999 and is composed of more than 4 million network traffic records.
From: A Survey of Deep Learning Methods for Cyber Security - Daniel S. Berman
Published Post: [_posts/2026-09-24-cybersecurity-datasets-and-deep-learning-from-kdd99-to-foundation-models.md](file:///c:/Users/Richard/RD/myprojects/rdjarbeng.github.io/_posts/2026-09-24-cybersecurity-datasets-and-deep-learning-from-kdd99-to-foundation-models.md)
- [ ] Need an analytics dashboard for this site so I can see the percentage of categories for posts, gallery items, progression of posts, the paths in the sitemap, how long it takes to load the site,.. Etc
- [ ] Collage of the pictures that can be dragged around and keep text on top of it, make it in such a way that it can be easily used by an agent
- [ ] Contact page's form needs work in formatting
- [ ] What are the API wars that happened? Something about restricting access
- [ ] What does this mean?
Stop what you’re doing and build a plugin extension for ChatGPT.

We’ve grown over 2000% since the announcement!

https:// 
x.com /0x_meden/status/2103423701349781606
- [ ] Book for enlighten project - Introduction to Applied Linear Algebra – Vectors, Matrices, and Least Squares

https://web.stanford.edu/~boyd/vmls/
- [ ] Add to enlighten project: Principles of Robot Autonomy

https://porabook.com/
Preface is here consider extracting to enlighten project so that readers can know whats in the book:

https://porabook.com/book/
- [ ] Top SaaS models of business that scaled to unicorn status and the different types of business they do
- [ ] HoT published about me in the work I did consulting for them:
You can find the public link to that document displayed on the Humanitarian OpenStreetMap Team's (HOT) official Linktree page.

They are currently featuring it under their "HOT Case Studies Collection" section with the title:
"HOT Climate Resilience Case Studies (PDF) - 2025"

Here is the link to the page where it is officially hosted for the public:
https://linktr.ee/hotosm

Because HOT uses this Linktree as the main "link in bio" for all of their official social media accounts (including Instagram, Facebook, and LinkedIn), this document is actively being shared with their followers across those platforms.
- [ ] Add resource to post about eleventy: https://learneleventy.dev/
- [ ] Company spotlight on https://adaptionlabs.ai/

The last decade has been characterized by brute force: larger and larger volumes of compute to build larger and larger monolithic systems.

Intelligence shouldn’t be frozen in training data or updated in slow expensive cycles.

We are betting against scaling, and instead building efficient AI that continually learns.

Where others chase scale, we are building adaptability-first systems
- [ ] Write a post on the pull request that listed contributors on the countdown page
- [ ] Find quote: Reasonable men conform to their environment therefore all progress is due to unreasonable men
- [ ] This post needs updating and to be more readable to the average person: 

samurai-advancing-zero-shot-visual-tracking-with-motion-aware-memory/
- [ ] Use cases for Amazon S3, EBS, or AWS for the average person
- [ ] The human eye acts as a spatial low-pass filter: it is extraordinarily sensitive to smooth gradients and broad luminance variations (low frequencies), but largely blind to subtle, high-frequency pixel transitions and chromatic phase shifts. Consequently, standard codecs are fundamentally designed to **throw away high-frequency data first** and apply smoothing filters across macroblock boundaries.
- [ ] Need to move my embedded youtube videos from my personal channel to the site youtube channel at RdjarbengWeb. Wonder if there's an efficient way to do this?
- [ ] Compression methods and techniques for the cloud and why it matters
- [ ] Planet scale exabyte data systems
- [ ] Add to about page -Teaching Assistant for Operating Systems (CPEN 307) and Fundamentals of Information Transmission (CPEN 308) at University of Ghana
- [ ] The bitter lesson - Richard Sutton -General methods that leverage computation are ultimately the most effective, the positive & negative
If you work on projects that become more effective as compute/intelligence scales then the result would be much higher feedback. 

The negative is that you really don't wanna work on projects that are gonna be solved anyway with scale\
- [ ] Small choices early in exponential growth that have huge Consequences
Proposal for standardized email (SMTP) but not chat protocol in 1980 Free sharing of HeLa immortal human cell line Hobbyist creation of Linux operating system Introduction of invasive rabbits to Australia as food animal Work on Haber-Bosch nitrogen fixation process Choice of lead as anti-knocking agent in gasoline Proposal of, and choice to commercialize, PageRank algorithm Founding of professional organization (American Medical Association, American Bar Association, ...) Establishment of academic peer review system
- [ ] Add David Vernon's paper about mistakes in teaching software engineering (link needed: paper not found; not a book, so not for Enlighten)

Perhaps enlighten project should contain some useful links to sites I found useful. Such as quantas, they have an excellent explanation of the Fourier transform which I like
- [ ] What is the problem with African salaries? Highly skilled engineers getting paid $2500 a year, not a month. 
supposedly good ones can be up to $25000 a year, these are the senior engineers. 
Meanwhile that won't even pass for a graduate monthly salary in many parts of the world. If a person asks about this the usual argument is That it's the local rate. I find this argument baseless and more of a convenient excuse.

One key evidence for this is the companies who pay abysmal salaries but yet hire expatriates paying them at an excellent rate.
If they can pay expats that rate, who are not permanent workers why discredit the workers.

The alternative for most have been to turn to remote jobs, to access other markets.


However now it seems remote jobs are like ghosts. Most people believe they exist, some have even claimed to see some, but to find one walking out in the daylight would be a miracle
- [ ] The whole working weekend shift has brought another conversation about if tech engineers, such as security engineers would be paid overtime or bonus

Overtime? Bonus, In Africa?

My boy in Security asking for bonus after he resolved 10 major vulnerabilities (insert man standing up to ask a question)

The boss watching you demand for your weekend bonus

The other engineers - they are formally employed so do get bonuses

The veteran watching this unfold- he's seen this many times - watch what management has to say here, is it going to be something about the contract being fixed, they'll think about it, no way to stop ot being abused, you think it's easy to run a business,... Something along those lines

The story is that a lot of qualified engineers can do those security jobs for African institutions; banks, tech firms but will rather work for a Canadian/ltalian agency that is brought in to solve the issues and get paid expert rate (it makes them expatriates) no pun intended

Also because of the way they treat their employees with dignity, it is something to be envied, they'll rather work there. Don't know any company in tech in Africa who's employees treatments can be envied

Introducing Kwaku from Hamburg when you ask a German security firm to send you their best man for the job
- [ ] Future predictions, predictions nade that can be quantified, those that can be verified, have a way or time to ascertain, those that came true, false and Kinda. Those still in progress. Eg: Ian Richardson in 2003 in his book H.264 and MPEG-4 Video Compression: Video Coding for Next-generation Multimedia predicted "H.264 may become the technical leader that will drive the next generation of digital video applications" (How did that turn out?)
- [ ] Warren Buffet's big bet - S&P 500 will outperform hedge funds and all the other financial instruments over the long term
- [ ] Paper: A FIX FOR SOFTMAX AND CROSS-ENTROPY, has this been implemented in pytorch and the other places it's used?
- [ ] About files that are cloud-optimised GeoTIFFs and rasterio
- [ ] Nice quote:

"...the mere consciousness of an engagement will sometimes worry a whole day."

– Charles Dickens
- [ ] Paul Graham Quote: After a while you get tired of lying on the beach. If you want to stay happy, you have to do something.

https://www.paulgraham.com/love.html
- [ ] Thinking of using figkit or the video animator to try and make text content that animates. This quote from Paul Graham might be a good start: That's what leads people to try to write novels, for example. They like reading novels. They notice that people who write them win Nobel prizes. What could be more wonderful, they think, than to be a novelist? But liking the idea of being a novelist is not enough; you have to like the actual work of novel-writing if you're going to be good at it; you have to like making up elaborate lies.
- [ ] Write a post on the neural basis of cognition I see CMU has a Center for the Neural Basis of Cognition where does that fall, let's see how to structure this
- [ ] Consider building on top of this for agents, so that when it comes to experimentation when it comes to obtaining the right image model for a particular task it will be easy for an agent to select: https://dronelab.dev/posts/which-image-models-are-best-updated/
- [ ] Decoding distance information from latitude and longitude GPS coordinates:

Metres. The code stores each latitude and longitude as a whole number in millionths of a degree. One degree of latitude is about 111,320 m, so one unit is about 0.111 m (M_PER_UNIT = 0.111 in the code). Kigali is almost on the equator, so a unit of longitude is the same size. An error of 300 units is 300 × 0.111 ≈ 33 m.
- [ ] Are we all just skeletons In a fleshy cage??
- [ ] How the google ai studio apps are deployed. Seems it's setup as a cloud run in google cloud that isn't billed directly to your account. Need to understand how it's setup. https://aistudio.google.com/ The nice thing however is that they give you a '.ai.studio' url on deploy
- [ ] State of Open Source on Hugging Face: Fall 2026
https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026

Lots of interesting perspectives shared in this blog post
- [ ] This post needs better writing:

https://rdjarbeng.com/how-to-fix-vscode-merge-editor-not-showing-inline-ui-instead-appears/
- [ ] Let's see what we can make out of this, if not we drop it:

https://www.anthropic.com/research/writing-tools-for-agents
- [ ] Added a post on building in Ghana focused on heat, wanted to make it look as if I'm looking for guest writers, but not sure how to phrase it, since I'm not currently paying for posts
- [ ] Thinking I might start with this series, and go on to the land system and companies that are building and the price of building, getting a building out up, the process and some of the quick ways such as buying an already developed property and things to watch out for
- [ ] Add linear algebra by Gilbert strang book and tutorial (link needed: Strang's textbook is not free online; the free MIT 18.06 lectures are a course, not a book, so no Enlighten entry)
- [ ] Add linear algebra by Gilbert strang book and tutorial
- [ ] Add Boyd and Vandenburg, introduction to Linear algebra to enlighten project
- [ ] Boyd book almost skips eigenvalues
- [ ] Linear Algebra done right is free online, add to enlighten project
- [ ] Check if different networks of different countries consume different amount of energy. Eg that prompted this post, traveled to a different country and saw that my battery percentage is 46% used by mobile network and I don't think I've used this much before in my home country, test the hypothesis
- [ ] Using smartphones to capture fingerprints during registration interesting what else can you use smartphones for??
- [ ] Can we estimate how long it will take a phone to charge from the specs alone, does it make a difference if it is the older generation phone, nokias vs the newer smart phones. Is there any significant difference to be mentioned for the reader? Do we have to make the simplifying assumptions that the phones are off? Do the current phones have more charge and discharge cycles? Is that a good or bad thing? What about the downsides that existed ld batteries used to swell when left alone on a drawer after a while, degrade and release gas if punctured, do new phones have that problem? Have the battery technologies changed, the Li-Ion in a nokia 3310 and S25 ultra are they similar or fundamentally different?
- [ ] How do you manage situations where something is unused most of the time but all of a sudden it's in high demand. Example stadium, highway or airport at Christmas. There should be some literature on this
- [ ] The importance of the oceans. Number 1, sea transportation, source of food and fish. Number 2, employment, recreation and tourism. Number 4, 5, source of minerals, energy. Number 5, which is tidal and waves, energy.
- [ ] Let's look at the advantages and disadvantages of the different means of transport. On land and in water, we have rail transport and water transport, inland water, the ocean transport. And looking at the world shipping route, the North Atlantic route, the commodities involved such as petroleum, tobacco, cotton, then the Panama Canal route, the commodities over there are oil, cotton, coffee, oils. The Trans-Pacific route, longest in distance from Western USA to China, Japan, Australia, and New Zealand. The Cape route, one of the oldest routes, first sailed by Vasco da Gama. The South Atlantic route starts from northeast of the island of Newfoundland over the North Atlantic Ocean to Central Africa. Let's look at air transport. We have international air transport. For Ghana, we have the Kotoka International Airport, which is Accra International Airport.
- [ ] movies where the audience rating is higher than the critic rating, or where there's a large disparity between the two ratings
