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
- [ ] Why is there a difference in sound quality across platforms and how does it work? Is it the file formats, equipment used, how does it compare to a live band
- [ ] Fastai original paper tweet on Twitter convert to post
- [ ] Footballers model on Hugging face and how to build
- how to use a free background remover (modify for dev.to how to build)
- Hackathon platforms- what is a Hackathon
- [ ] Witness a master watchmaker assemble a complex tourbillon inside a microscopic glass sphere
- [ ] Jet engine and aviation industry, what if I told you...
- [ ] LLM application safety:

Resources

Owasp top 10 LLM applications
AI incident database
AVID - vulnerability database
- [ ] Compilation of 'mind your language' episodes on YouTube, pull the lever Kronk, YouTube Playlists
there are only like 5-6 tricks in systems - divide and conquer
- caching
- indirection
- batching
- redundancy
- lazy eval
and then you apply arbitrarily complicated variations of these in clever ways to build whatever you want
- [ ] Modelling plant growth and the weather using mathematics, from there determine expected yield of plant, eg, cocoa account for pther variables that may affect this  irrigation, disease
- [ ] Biggest fumble  IBM rejects Renaissance technologies, passes up on $2 bn
- [ ] Revolut says on the details for accounts for local US transfers: If the sending bank supports rapid payments, the payment will arrive in a few seconds. Only local transfers are
accepted. For international transfers, please use the SWIFT details found above Otherwise, it will take up to 2 business days

 ( What is this rapid payments)
- [ ] Market Flash crash of 2000s
- [ ] About the hugging face inference API
- [ ] A way to visualize countries amd highlight them, might be an interesting project, like that country dashboard in mission impossible, final reckoning
Video codecs separate brightness (Y) from color (U, V) because the human eye resolves brightness detail far better than color detail. 

## Biological basis:
 The retina has roughly 20 times more brightness-sensing rods than color-sensing cones. 

## Chroma subsampling:
 4:2:0 stores color at one quarter the luma resolution, cutting file size with minimal visible loss.
- [ ] Tearable UI gallery to reveal your picture, make an app for users
- [ ] Check out hugging face inference api for converting trhe free background remover
- [ ] Add content from groundsource
 
Static Space Article
🌐 rdjarbeng/groundsource-analysis

A beautifully formatted static HTML article covering the complete analysis: dataset inspection, claim verification, the real-time forecasting architecture, Africa gap quantification, domain transferability analysis, and a hands-on tutorial. Accessible to anyone via direct URL.

3. Markdown Blog Post
A ready-to-publish markdown version (blog_post.md) is stored in the Space repo. This is formatted with the YAML frontmatter required for the HF Community Blog.
- [ ] Try tabFPN from zindi
- [ ] Animate decade by decade evolution of AI- What is an AI winter?
- use remotion or hyper frames to animate flight paths from country to Country, the country of origin should light up when the plane arrives
- [ ] I wonder if there's a benchmark that measures the runability of the code generated from these LLMs. For example I'm 60-80% sure code from claue will run on first try, 50-70% sure for GPT, about 40% sure for gemini
- [ ] Future Africa investors
- [ ] Write about product hunt and what it does
- [ ] Songs that sound differently with headphones- Emmanuel Ese for instance has a bass line and drum kick sound that is so much refined and noticeable on headphones
- [ ] This post needs more content

spacex-did-it-again-precision-engineering-on-display/
- [ ] This post needs a more descriptive message:

https://rdjarbeng.com/gallery/videos/y-combinator-request-for-startups-visualizer-by-rdjarbeng/
- [ ] A brief intro to energy storage systems, battery packs, we're talking AH, not mAH

Power systems (also portable power systems
Eg: Chinese companies ALL top

Example projects: Malaysia, Tanzania, China, Ethiopia

What's an offgrid inverter? 
State of solar pumps are they reliable? What about solar led lights? Are they still expensive?

Solar has been misconstrued as not being powerful enough, limited to lights and small appliances let's see if that assumption still holds.
What are the heaviest loads that we can find running solar? Can it power my ACs off-grid in the Saudi desert? What about my trucks?
- [ ] One of the memorable scenes in animation, I told them I would ASK in ratatouille
- [ ] Jensen Huang on the Lex Fridman podcast spoke about the token/watt/second

Its time to look at companies working on these problems


Tokens/sec by groq, fastest LLM responses ever
- [ ] Let's look at how the rembg package works. Is this AI that's so good you don't even notice it? What about the other models being used in my background remover package how do those work?
- [ ] You as a developer and AI. Let's try and get a high level overview. There's some projects that might require some level of AI use. Some could just be an API call (comes with tradeoffs woth cost) , others might involve building a small machine learning model, others might use AI on a way that's agnostic to you, you probably just import a package and don't think about it. Let's look at it example scenarios with progressing levels  from no AI, to some AI, to fully AI powered app and things in between
- [ ] Kaggle benchmarks https://www.kaggle.com/benchmarks
Interesting seeing the top models fighting it out on the leaderboard, some of the scores are abysmal 14% and all but still interesting. I wonder if there's a benchmark that evaluates the chance of the generated code running
- [ ] Sometimes there's some ML projects, for example a computer vision focused problem that my initial approach to build it would be to implement a custom model. However sometimes I just want a simple demo to show a prospective client and I find it's usually much simpler to use an existing model from one of the tech companies, Gemini (Google)  GPT (openai), Landing AI, etc

The analogy I use for this kind of scenario is a highly skilled mechanic, could probably spend days fixing and diagnosing an issue with a car part, perhaps machine a custom part that elegantly fixes the problem, but that isn't necessarily what the customer wants. "Just fix my Toyota bro" says the customer when you try to explain this entire process. At this point it's easier to source a replacement part for the damaged part, install and bill the customer and it would still be a working solution. But by all means if you are working on an F1 🏎️ car where you're trying to squeeze every possible performance boost you can gp crazy on the maintenance. But since most people don't drive an f1 car, 'Just fix my Toyota bro'
- [ ] All the world cup songs combined
- [ ] The history of wire transfers from a tech perspective
- [ ] A note about tourism, it starts from the airline, the airport they land in, and continues to the officer will face greet the tourists to the airport pickup by this time the tourist has already made up his mind on first impressions
- [ ] An interesting wordpress website, beautiful
Marina Amaral is a digital colorist who specializes in manually adding color to black and white photographs and “breathing life into the past”. 
https://marinamaral.com/about/
- [ ] Improve the Nvidia build catalog post, most people don't even know what the Nvidia build catalog is
- [ ] A plant that grows with the equation of a logarithmic equation
- [ ] There's a man who dedicated his time to making cheap sanitary pads for women. Motivated after he saw his wife using rags for pads
- [ ] The battle against Malaria and mosquitoes, are we winning?
- [ ] The emperor who preferred daughters to sons, shout-out to Genghis Khan
- [ ] The Tech CEO who hand delivers hardware - a story with Mr Jensen
- [ ] A random collection of songs from Africa, starting with Contribution from Ntando
- [ ] Write about Project Glasswing: Securing critical software for the AI era \ Anthropic
https://www.anthropic.com/glasswing
- [ ] Look at these companies from a commerce and tech perspective, a look at Dutch influence in e-commerce : alyen, booking. Com, we transfer, startup Hears, dorie & Rose, Picnic, Naduvi
- [ ] How do we automate forex, hoe about an account that automatically forwards based on the amount received? I'm able to query the current exchange rate. I send say 200 USD to a certain account say for USD/EUR or USD/GHS, then include info on how to receive the second pair currency. For example bank account or mobile money.
The automated account verifies the amount received and sends the second currency pair based on info the user provided. No human needed
- [ ] Publish the code and yearly numbers behind the Dunkwa-on-Offin satellite post, labelled as a first pass, with the next post in the series (the river itself). The [published post](https://rdjarbeng.com/mining-around-dunkwa-on-offin-from-space-2017-2026/) promises readers both.
- [ ] How Galamsey affects energy production according to ASEC

Asec+April+2026+Newsletter.pdf
https://static1.squarespace.com/static/67e7df08beca793d9f3911dd/t/6a188d827a75f60b91e3aee0/1779993986359/Asec+April+2026+Newsletter.pdf
- [ ] Germany USA Mexico in Argentina are the ones who are so far qualified and confirm their place in the knockout stages of the World Cup
- [ ] Announcing the Monetization Gateway: charge for any resource behind Cloudflare via x402
https://blog.cloudflare.com/monetization-gateway/?utm_campaign=cf_blog&utm_content=20260701&utm_medium=organic_social&utm_source=twitter

Cloudflare pay per crawl
- [ ] Evolution of tap to pay and why nobody should use magnetic strips on credit cards anymore. How we went from no digital to some-digital to barely going to the bank on payday. Tap to pay is also faster in a queue compared to pin and magnetic strip.
Sometimes it's a little unsettling, just tapping and the money is gone (see video from MKBHD), takes a bit of getting used to when your default is POS and pin
- [ ] CaCTüS – Computation and Cognition Tübingen Summer Internship
https://www.projects.tuebingen.mpg.de/

Could be a recurring program that good to highlight
- [ ] What is this programming thing?and what's the big deal. 
- What is a coding interview?
- [ ] A guide for graduate school and academic programs. What is important and what isn't, Grades, internships, academic success, Hackathons, scholarships, extra curricula activities, languages
- [ ] Guide to shopping for milk 1%, 3%, whole milk which is just milk
- [ ] This and the 23 hilbert problems could be good content:  In 2000, the Clay Mathematics Institute issued another list of problems, known as the Millennium Problems, that they deemed the most important open questions in the field. Each problem has a $1 million bounty on its head. The statements of these problems are watertight and precise. There is no room for interpretation. With $1 million at stake for each, there can be no debate about what would count as a solution.

https://www.simonsfoundation.org/2026/06/18/hilberts-23-problems-at-icm-2026-where-are-we-now/?utm_source=Simons+Foundation&utm_campaign=2924e3f2ff-SF_MONTHLY_NEWSLETTER_JULY_2026&utm_medium=email&utm_term=0_-3984777585-746582298

entire industries that are built on power law distributions and 2014 private equity firm Horsley bridge invested in 7,000 different startups and over half of their investments actually lost money but the top 6% more than 10x in value and generated 60% of the firm's overall profit. In fact, the best venture Capital firms often have more investments that lose money. They just have a few crazy outliers that show extraordinary growth. A few outliers that carry the entire performance of their return out of the 280 startups they invested in a world that depends on taking risks
- [ ] On Netflix brand we see a similar pattern play out on streaming platforms on Netflix. The top 6 percent of shows account for over half of all viewing hours on the platform on YouTube. Less than 4% of videos ever reached 10,000 views for those videos. Account for over 93% of all views all
- [ ] The top companies in Africa - let's see who the leaders in Africa are and what are the sectors they operate in
- [ ] Write about these datasets: https://github.com/awesomedata/awesome-public-datasets
- [ ] Lucy - Live AI Video Editing by Decart
https://decart.ai/lucy

Real time AI video editing lucy
- [ ] MCP for automation with agents -means your agent can use the tool in an easier well defined way
- [ ] The biggest winners at the fifa world cup. Who's making money, Google with ads changed their homepage, X/Twitter had a summary from the beginning, DRC fan even made an advert, who else is getting paid
- [ ] Apparently ASML is a Dutch company, who knew?
- [ ] Register - Application System - Computer and Information Science @ Max Planck Society
https://apply.cis.mpg.de/register/internship

Max-Planck internship
- [ ] 2027 Max Planck Internships in Germany (Bachelors & Masters) | Fully Funded | Scholarship Region
https://www.scholarshipregion.com/max-planck-internships-in-germany/
- [ ] AI solves Jacobian Conjectures - List of solved problems that AI has proved should be an interesting post
- [ ] Nvidia signs letter supporting open models- content
- [ ] Which one drains more battery, Mobile network or wifi? Should start with a preview
- [ ] Many important breakthroughs are made in research and industry by folks
without a PhD, such as the paper “Unsupervised Representation Learning with Deep
Convolutional Generative Adversarial Networks”—one of the most influential papers
of the last decade, with over 5,000 citations—which was written by Alec Radford when he was an undergraduate.
https://arxiv.org/abs/1511.06434

This paper could be good for paper review
- [ ] A game to simulate the docking at a space station. Sending power to the engines to boost towards the port rather enlarges the orbit and causes the docking to fail, instead you have to do the counter intuitive method of slowing down to get closer
- [ ] Apparently you can travel East Africa with a working visa
- [ ] AI hall of fame - Geoffrey Hinton, Andrew Ng, Yann Le Cun, Ian deepfellow, Andrej Karparthy,.... Maybe add 3blue1brown
- [ ] The unevolved ship of Theseus vs the evolved ship of Theseus
- [ ] https://ioai-official.org/republic-of-kazakhstan

International olympiad in AI what is that about?
- [ ] Finding the flight data for airports in Africa as a dataset and looking at if it can predict something such as as GDP, tourism. Any outliers?
- [ ] What are the top 50 or 100 biggest companies in Africa, are they public or private. Who can invest and where?
- [ ] An innovative art design that illustrates  'find time'
- [ ] Project enlighten, link to books that are available on the internet
- [ ] RLHF for fine-tuning, needs a clarifier post
- [ ] Add this book to enlighten books project: https://pages.cs.wisc.edu/~remzi/OSTEP/#book-chaptersOperating Systems: Three Easy Pieces
- [ ] Add https://gameprogrammingpatterns.com/ Game Programming Patterns to books
- [ ] African visa openness report from the ASG mindset reset forum
- [ ] Does Africa have a payment system fpr travel across the continent?

Example of how Maxwell withdrew 5k RWF and was charged 112 GH¢
- [ ] How do Africans measure value among their currencies. Currently we can try to change to USD and then tp the target currency. But this isn't a good system/generalization in terms of buying power. What can $5 get you in Accra and will that be the same in South Africa or Nairobi? What about rent in Lagos vs KIGALI? how can you compare these without using the USD?
- [ ] What are the biggest milk producers in Africa, and where is the imported milk from?
- [ ] What are the biggest salt producers in Africa, and where is the imported salt from?
- [ ] How do you move money now if you're moving continents? Wait and create a bank account for the destination country?

What if you're constantly on the move? Rely on your home country bank/default bank using their visa card? But cards can expire and some banks have policy of in-person pickup or mail to existing address. Of care is not taken your money can be cutoff till you can travel back to your country
- [ ] Africa accounts for only 2% of global aor traffic - RwandAir Ceo
- [ ] Removing roaming charges for traveling across east Africa? The travel time from 21 days to 4 daus from Mombasa to Kigali for goods

Africa reset forum, people were placed in trucks to observe what the delays were at the border and report back

Led to reforms in insurance across EAC, tracking of goods, payment of goods was from country of entry and exit only. Which meeting was this?

Seen Zimbabwe stop export of raw lithium (verify this) ? What does this mean? What is needed from this in energy, infrastructure, factories? Let's look at the lithium processing pipeline
- [ ] How do other countries handle processing of minerals/resources outside of them and still make a profit?
- [ ] What other countries have done this upstream processing. Indonesia for instance with downstream nickel processing. How did this work in 2010 vs now? Which companies are involved in this refining process, any multi national cross country ones?
- [ ] 5/6 country that are 50% of Africa's GDP.

Let's try and see if we can make a simulation how much it costs ti travel between them
- [ ] Samson's riddle, out of the eater came something to eat
- [ ] How To Scale Your Model
https://jax-ml.github.io/scaling-book/

Five years ago ML had a colorful landscape of architectures — ConvNets, LSTMs, MLPs, Transformers — but now we mostly just have the Transformer
. We strongly believe it’s worth understanding every piece of the Transformer architecture:
- [ ] Add the to-do above on the scaling book to the enlighten project
- [ ] Why does it cost $300 to travel from Uganda to Rwanda? - good post

From Africa reset forum
- [ ] What do you do when you sleep past the meal on a plane?
- [ ] What do you do when you miss your flight?
- [ ] What countries in Africa have nomad/visitor visa? What about skilled workers, remote workers who can just stay?
- [ ] Is there a nomad index that measures how well a country is to live in without having to worry about basic needs
- [ ] Does it matter the day you renew your subscription, days before, vs the day ot expires vs waiting for it to expire
- [ ] Alkebulan experimens - another name for African experiment
- [ ] What stope communities from Africa from taking charge of their own development, roads, water, electricity?
What is the current policy on fixing roads yourself
- [ ] Why do you need a passport to travel? Seems like a stupid question till you think about it.
- [ ] RwandAir boss speaks out on why flying in Africa is expensive - The New Times
https://www.newtimes.co.rw/article/38468/news/aviation/rwandair-boss-speaks-out-on-why-flying-in-africa-is-expensive
- [ ] Add book

https://github.com/stas00/ml-engineering
- [ ] Let's find African experts who are the best in their field now, subjective but it could work. Neurosurgeons, robotics, mechanical engineering, science...
- [ ] Y-combinator founders who made it after pivoting ideas
- [ ] Applying for PhD programs in computer science, add to resources:

https://www.cs.cmu.edu/~harchol/gradschooltalk.pdf
- [ ] Model a small aerial vehicle that doesn't use propellers or exposed blades, that is safe to move around and is now used as the transportation of the future for personal travel. How do we handle the flight problems can there be an augmented pathway for east-west travel vs North-South.
How is this thing propelled tiny rockets or wind currents?
- [ ] Creating a blog with eleventy,tutorial, handling pages, navigating, posts, 
images, categories and tags. Extra stuff, search, XML feeds, site maps, anything else for modern blogs
- [ ] Fonio, Ghana food movement, chef Abiro
- [ ] is there an esim that offers unlimited data
Yes, multiple travel eSIM providers offer unlimited data plans.
Popular eSIM Providers with Unlimited Data
Holafly: Offers unlimited data packages across hundreds of destinations and regional plans, though heavy usage may involve a fair usage policy or speed throttling after high daily volumes. [1]
Airalo: Provides unlimited data options for select destinations, typically offering a set amount of high-speed data per day (such as 3GB) before reducing speeds to a lower, continuous browsing rate. [1]
Maya Mobile: Offers daily unlimited data plans across multiple countries. [1]
Truely: Sells daily unlimited data options with high-speed thresholds and a feature to pause unused days in their app. [1]
Things to Know Before Buying
Fair Usage Policies (FUP): "Unlimited" rarely means entirely unrestricted maximum speed. Most providers throttle speeds (e.g., down to 1 Mbps) after you use a specific threshold of high-speed data per day. [1]
Hotspot Limits: Some unlimited providers restrict or cap personal hotspot/tethering sharing, while others allow it up to a daily limit. [1]
Data-Only vs. Calls: Most unlimited travel eSIMs are data-only, meaning you will need VoIP apps like WhatsApp or FaceTime for voice calls. [1]


Editors note: wish there was an esim that does calls and data unlimited no matter where you are especially if it's not a very strange or vague place. 

Current solutions vary by country and may not have both data and call
- [ ] Rising star in the AI space fal.Ai
- [ ] Songs from Genesis, or books pf the bible, each book or verse matched to the contemporary song
- [ ] Why do customer care lines not go through sometimes was it not made to be always on. My experience sometimes the call isn't even connected to hear that automated welcome message. It behaves as if the number is invalid. Can having multiple support numbers improve this?
- [ ] How tech has been used in the financial sector, from 'come to our bank branch' vs 'call our branch' vs just do it in the app. Some people go full digital, eg: mosy people on revolut have never met their banker physically
- [ ] Where do the borders come from, America, Canada, Mexico

Within Europe, South East Asia. How was Africa's borders drawn
- [ ] Add a visualization for the YouTube page on what each YouTube channel has as their timeline of videos listing videos by year as cards so the user can scroll through them and see a timeline of the Youtubers channel and how they are doing
- [ ] How to know when you've got development right? What are the measures, for a country
- [ ] Is there a way to access messages on your phone when it has no signal, or receive calls. The way I'm thinking is that there is a server or endpoint that holds these messages and calls, so taking advantage of the internet you can ensure that you are going to remain online  and can still receive messages even when you ɔr phone has no signal. For authentication you can ensure that the owner of that number is the only one who can access that particular web account
- [ ] AI company spotlight DeepMind, OpenAI, FAIR, AI2
- [ ] Check if this is an annual event, if yes, mark it as recurring and add to opportunities page 

Microsoft Research Data Science Summer School - Microsoft Research
https://www.microsoft.com/en-us/research/academic-program/data-science-summer-school/program-details/
- [ ] Spotlight people in AI: Demis Hassabis, Shane Legg, Marcus Hutter, F. Chollet, Murray Shanahan.
- [ ] Three explorers - sometimes the advent of companies in a particular sector, it seems to be a race but sometimes I like to look at it as separate branches of exploration 
- one explorer goes to distant lands that may or may not exist expecting to find people and new civilisations, the horizon calls them, and they want to see where it will lead them and how far it goes, they invent new, faster ways of traveling and bigger vessels to stay exploring for longer 
 - another goes beneath the seas in search of whatever they may fond underneath the deep expanse of the ocean, not satisfied with the surface view of water and the horizon, to venture underneath to see what's hidden in the deep, they create vessels that can survive the pressures and extreme temperatures, and devices to record their encounters at such depths 
- another takes to space, venturing beyond the atmosphere, into places no man has been trying to reach the stars, they invent capsules that can reach tremendous speed to break the hold of gravity and carry enough supplies for their galactic journey 

Now none of these three types of explorers are necessarily in a race neither should they be put on a scale to measure and compare them
- [ ] What on earth is dynamic programming - CLRS book
- [ ] Create a Github repo specifically for the enlighten project, mostly a readme of the current books listed
- [ ] Why does everyone want you to install their app, even if you're in the browser and it works fine, they keep suggest the app to you
- [ ] I wonder which companies are guilty of this, app is almost the aane as web version or wherever you were, (looking at you quora) vs the ones that genuinely have a better experience in the app or need you to be in the app to access certain features
- [ ] Book thinking fast and slow
- [ ] About creating software artifacts that can function at large scales woth high throughput, low latency, fundamental work tied to backend engineering thinking
- [ ] Stock Exchanges in Africa, Joburg, Nigeria, Botswana, Ghana. Problem with the ones that are not liquid, is it because they are owned by pension funds?
- [ ] If someone has a product in Accra that is desired of in Nairobi how can they deliver to their customer's door?
- [ ] Mark Rober on Zipline and their operations in Rwanda 
https:// youtu.be/ DOWDNBu9DkU
- [ ] The concept of a super-model that controls other models, the nice thing about this is that the supermodel remains available instead of being stuck 
Like a garage, before you will have to buy and sell different cars as the times change but you were stuck during the change, but this time you have a range of cars to choose from but the garage stays open, like a delivery service, instead of doing each delivery yourself
- [ ] If you assembled all the cars in the world over the ocean, what area would they cover, would it be bigger than Madagascar?
- [ ] Rapid animations, template I feel like shouting, extendable
- [ ] https://github.com/TrenTorch/TrenTorch

Trentorch for learning ML
- [ ] https://epoch.ai/

Investigating the trajectory of AI for the benefit of society.

They've got some really cool visualizations and graphs on how AI is growing and changing
- [ ] Connection the raspberry pi  to a network when you have just a keyboard. Use Ctrl+alt+T

To open the terminal, then nmtui to open the network manager TUI
- [ ] 42 fortune 500 companies came from his lab, guy from one university - find him

- recycling silicon for use in photovoltaic systems-investigate the idea

- Anne makene moved from Oxford to Rwanda
- [ ] Accelerators - reduce the number of years to market-who are they what do they do-connected to the military as well
- [ ] Book: startup nation
- [ ] 2025 Nobel prize on chemistry Omer Yagi, Charles Liber father of nano technology
- [ ] Biggest markets in Africa - Energy, finance, commerce - which countries are

Romain Murenzi - Current Academic Role
​Worcester Polytechnic Institute (WPI): Joined WPI as a full Professor in the Department of Physics in January 2024.  
​Research Focus: His scientific work focuses on wavelets, group theory, phase space representations, coherent states, and multidimensional signal processing
- [ ] Building cost-models for businesses as an engineer

 - Auditors report for Ghana, is it available online
- [ ] Elon Musk bought Glenco?
- [ ] ​Cobalt Offtake Contracts: In 2020, Tesla signed a long-term supply agreement with Glencore to purchase up to 6,000 tons of cobalt annually from its industrial mining operations (principally in the Democratic Republic of the Congo) to supply Tesla battery factories in Shanghai and Berlin
- [ ] Musk has consistently pointed out that the macro bottleneck for electrifying transport and expanding AI data centers is the power transmission infrastructure.  
​He has warned about a coming collision between AI compute demand and the physical grid: transformers, substations, and high-voltage transmission lines require immense amounts of copper and electrical steel, but manufacturing lead times for large-scale transformers stretch between two to five years.
- [ ] Marcus Beuhlerh - civil engineering but does more materials engineering
- [ ] Institute Professor Robert Langer at MIT. Highest level of MIT Source: Koch Insti tute for
- [ ] Carol dweck - growth mindset
- [ ] Post on AI generated songs you thought were real - Yes, the viral song "I Speak Blessings" and its credited artist, Delana Hope, are
entirely AI-generated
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
- [ ] SpaceX successful launches vs failures/explosions visualization
- [ ] Why machine learning works - CMU
- [ ] 👆 It's a thesis I found on the CMU website
- [ ] Google timesfm for timeseries forecasts
- [ ] Comparing the Stanford AI report 2026-2025
- [ ] Destocked getty images alternative: https://www.destockd.com/#/
- [ ] Summarize the terms of service for these AI companies for anything un particular that the user might want to know about
- [ ] About high school in Ghana and why it's a big deal
- [ ] All the stages of a Healthcare system, from most basic to most advanced. What separates Healthcare systems in Europe, Africa, ASIA, Americas
- [ ] Sometimes instead of looking through the instructions or docs of some software to find the thing I'm looking for, I will just ask an AI model about it.

Sometimes it's outdated or not available so what I've found useful is to find the docs/tutorial and point the model at it to update it's knowledge.
Grok is good at this, updating it's knowledge based on currently available information. Gemini is also good for expanding steps to perform a task into the simplest set, especially for those who are not tech savvy.

It feels like you have a teacher/coach showing you how to do a certain task
- [ ] Reason why my website is moving to 11ty
- [ ] Smallest AI model to largest model
- [ ] Smallest computer to largest computer
- [ ] A paradigm for AI model use, general models do averagely on tasks, but when fine tuned for a particular task such as coding for example they do excellent. So the desire becomes building a model that's good at a particular thing. So the coder gets their tuned model, the biologist gets their tuned model, the materials engineer gets their tuned model, but can every field get their own model (perhaps that is a potential business opportunity), however that seems to be almost a step back to classical machine learning where we built models for each task instead of using one model that can generalize across a series of tasks. The disadvantage of the old classical  way is that the model will be almost useless for the other task. For example the biologist's model could be of little use to the materials engineer. 
Now what I'm asking is that can we find a better way to do this? Is there a way to have a scalable way of building models that can be excellent at a task of interest, and be able to switch to another task or field and do excellently there as well. This might seem like a general purpose model all over again where a model does averagely across a set of tasks, but I'm asking you what of its not just another general purpose model?
- [ ] Papers: Training language models to follow instructions with human feedback
- [ ] Book: Thinking fast and slow
- [ ] Books: crushing it
- [ ] Good links from Aleksa Gordić 👇 medium page 
https://gordicaleksa.medium.com/5-tips-to-boost-your-learning-d6eb5edfe6d

https://gordicaleksa.medium.com/how-i-got-a-job-at-deepmind-as-a-research-engineer-without-a-machine-learning-degree-1a45f2a781de



https://gordicaleksa.medium.com/get-started-with-ai-and-machine-learning-in-3-months-5236d5e0f230
- [ ] Big players in AI at the moment companies and people
OpenAI Grok Anthropic  meta Zuckerberg Elon Musk Dario Amodei Sam Altman Jensen Huang Karparthy, Yann Le Cunn, Nvidia, AMD, Intel, Microsoft, Google, Tesla, XAI, SpaceX Deepseek (China), honorable mention Mistral, Cohere
- [ ] Cybersecurity Datasets for Deep Learning
One of the most widely used datasets for intrusion detection is the Knowledge Discovery and Dissemination (KDD) 1999 dataset [57]. This dataset was created for the KDD Cup challenge in 1999 and is composed of more than 4 million network traffic records.
From: A Survey of Deep Learning Methods for Cyber Security - Daniel S. Berman
Published Post: [_posts/2026-09-24-cybersecurity-datasets-and-deep-learning-from-kdd99-to-foundation-models.md](file:///c:/Users/Richard/RD/myprojects/rdjarbeng.github.io/_posts/2026-09-24-cybersecurity-datasets-and-deep-learning-from-kdd99-to-foundation-models.md)
- [ ] Met my first person from Mozambique at the Agrismat summer school. So they speak Portuguese and have a coast line, what else can be said about them. Let's do a country spotlight
- [ ] Company spotlight Crane AI - building high quality African language data
- [ ] How do you engineer a tank so that it does not need cleaning and deposits don't form in it, it should remain clean. Is this impossible or will there always be dirt at the bottom of the tank?
- [ ] Need an analytics dashboard for this site so I can see the percentage of categories for posts, gallery items, progression of posts, the paths in the sitemap, how long it takes to load the site,.. Etc
- [ ] Found out that the man in the music group Bonney M, with the afro wasn't actually singing but was lip syncing
- [ ] Meet Jev
Our first (public) System One model

We’re excited to share with you a new class of AI models optimized for programmatic (inside code) use. Think: Smart if-statements.

Welcome message for Jev for typesafe AI For the last two years, we’ve been researching a new training algorithm that we’ve dubbed RLCD (Reinforcement Learning for Calibrated Decisions) to overcome issues such as mode dropping, hallucinations, and lack of reliability inherent to RLHF, the method used to train modern-day LLMs.

Our claims may sound too good to be true, but the bitterest lesson in AI is that optimizing for the right task gets you an unfair advantage.

May your intelligence be ever reliable,

Signatures of Diogo, Erik, and Sasha
- [ ] What does this mean to the average person: Smart Cities, the Smart Power Grid, Smart Manufacturing, Smart Healthcare, green cloud computing, and Industry 4.0.
- [ ] InstaVM 10 mins sandbox execution for agents, honestly have no idea what to do with it
- [ ] How AI has been used across nations on a national level
- [ ] DHH calls an end to handwritten code
- [ ] Giving agents a means of payment on the internet, bank account for agents?
- [ ] Eniac patent was invalidated? How from YouTube: John Vincent Atanasoff invented the first computer...but no one has heard of him (including me until last week)! That's criminal, so we have to talk about it.
- [ ] The difference between Chatgpt, Claude, gemini chatbot vs using the models via API

Advantages: more control of parameters like temperature
Also able to structure an output
- [ ] Different airplanes type per continent, which Airbus or Boeing planes are you going to see on each continent
- [ ] Collage of the pictures that can be dragged around and keep text on top of it, make it in such a way that it can be easily used by an agent
- [ ] Top labs that are publishing research in the major conferences, journals amd papers
- [ ] Contact page's form needs work in formatting
- [ ] What are the API wars that happened? Something about restricting access
- [ ] What does this mean?
Stop what you’re doing and build a plugin extension for ChatGPT.

We’ve grown over 2000% since the announcement!

https:// 
x.com /0x_meden/status/2103423701349781606
- [ ] from chelsea finn: 

@chelseabfinn

LLM post-training used to mean fine-tuning to a downstream task

Robotics has been stuck in this setting, needing task-specific fine-tuning for best performance

π07 changes this: It works out of the box & outperforms fine-tuned specialists

Details: http://pi.website/pi07
- [ ] Book for enlighten project - Introduction to Applied Linear Algebra – Vectors, Matrices, and Least Squares

https://web.stanford.edu/~boyd/vmls/
- [ ] MIT’s Department of Aeronautics and Astronautics (AeroAstro, or Course 16) is globally renowned as a premier program for aerospace engineering education and research.
Program Overview & Ranking
• Consistently ranked as the top program in aerospace engineering worldwide for both undergraduate and graduate studies.
• Focuses on air, space, and computing sectors—spanning autonomous systems, sustainable propulsion, astrodynamics, and human-system collaboration.
• Emphasizes the CDIO (Conceive, Design, Operate, Implement) engineering framework through hands-on laboratory and capstone subjects.
Degrees Offered
• Undergraduate: Bachelor of Science in Aerospace Engineering (Course 16) and Bachelor of Science in Engineering (Course 16-ENG), both ABET-accredited.
• Graduate: Master of Science (SM), Doctor of Philosophy (PhD), and Doctor of Science (ScD), alongside multiple interdisciplinary programs.
• Core Curriculum: Features foundational cross-disciplinary courses like Unified Engineering, which integrates materials, structures, signals, systems, fluid dynamics, and thermodynamics.
- [ ] The Jet Propulsion Laboratory is a federally funded research and development center in La Cañada Flintridge, California, United States. Founded in 1936 by California Institute of Technology researchers, the laboratory is now owned and sponsored by NASA and administered and managed by Caltech
https://www.jpl.nasa.gov/
- [ ] A NASA-funded air pollution monitoring network has provided one of the most detailed long-term views yet of the role of black carbon, or soot produced by fires, diesel vehicles, and other combustion sources, in Ethiopia’s capital, Addis Ababa. The detailed measurements show how pollution changes by time of day and season, including increases associated with rush-hour traffic and holiday celebrations. The findings are relevant to cities around the world, including in the United States

https://www.jpl.nasa.gov/news/nasa-mission-studies-air-pollution-over-ethiopia/
- [ ] https://science.nasa.gov/mission/maia/
Nasa air quality project
Multi-Angle Imager for Aerosols

Future Mission
- [ ] How tonget Google traffic data, traffic ahead?
- [ ] Insurance, environment and ride hailing concerns for companies in mobility
- [ ] Post on ambient AQ west Africa needs an update
- [ ] Summarize the global assessment of air quality
- [ ] Starting with LeRobot, what if you don't have a robot, simulations?

https://huggingface.co/docs/lerobot/index
Simulation section:
https://huggingface.co/docs/lerobot/main/en/envhub
- [ ] The agents economy and agent swarms, what happens when agents are doing what humans are doing. Do you have coordination between agents, agents instructing agents, agents building for agents, agents having their own economy, spending, eg: site where agents can hire humans, soon to be redundant once agents figure out ways to get agents to do other tasks on their behalf and have leader agents and hierarchies. Will an agent sacrifice itself for another agent, ignoring its instructions ?

Current paradigm is 99% of agents are controlled by humans, a small percentage of agents controlled by agents currently called subagents, rare case of agent swarms where agents are intentionally working together, similar to the subagents architecture but not exactly, because subagents suggest higher and lower models, swarms suggests an equal group of agents all collaborating to perform a task
- [ ] Add to enlighten project: Principles of Robot Autonomy

https://porabook.com/
Preface is here consider extracting to enlighten project so that readers can know whats in the book:

https://porabook.com/book/
- [ ] What is really happening when your internet goes down? Is there a way to know why and how it happens?
- [ ] Building in stealth what GLM did. What is a stealth model
- [ ] Top SaaS models of business that scaled to unicorn status and the different types of business they do
- [ ] https://www.ri.cmu.edu/ri-people/zachary-manchester/

Zachary Manchester at CMU robotics institude- one interesting paper mjorbit: A Simulation Framework for Space Robotics

https://arxiv.org/abs/2609.08010
- [ ] fast ai resources on deep learning with audio:

https://forums.fast.ai/t/deep-learning-with-audio-thread/38123?replies_to_post_number=12
- [ ] HoT published about me in the work I did consulting for them:
You can find the public link to that document displayed on the Humanitarian OpenStreetMap Team's (HOT) official Linktree page.

They are currently featuring it under their "HOT Case Studies Collection" section with the title:
"HOT Climate Resilience Case Studies (PDF) - 2025"

Here is the link to the page where it is officially hosted for the public:
https://linktr.ee/hotosm

Because HOT uses this Linktree as the main "link in bio" for all of their official social media accounts (including Instagram, Facebook, and LinkedIn), this document is actively being shared with their followers across those platforms.
- [ ] Gee community catalogs with tutorials. These were not there back when I was learning GEE, this current generation is lucky:

https://gee-community-catalog.org/tutorials/
- [ ] From: https://eartharxiv.org/repository/view/14175/
A community data commons for equitable Earth Science
Plain Language Summary

Satellites and sensors now produce more information about our planet than ever before, but most of it is not ready to use. Before scientists can study floods, droughts, or cities, they must spend weeks preprocessing data, and every group repeats this work separately. Researchers with limited funding, connectivity, and computational power are hit hardest.

We describe a community data commons in the form of a free, volunteer-run catalog where people help curate datasets, document and make them available for everyone without any barriers. Over six years this catalog has grown to more than four thousand datasets and now serves millions of requests every month from nearly every country on Earth. The catalog hosts datasets from a wide range that affect governance and narratives around Indigenous territories and health facilities and those that are created by local communities.

We draw five lessons from this experience for anyone building shared scientific resources, and we argue that science funders, agencies, and universities should support this kind of community infrastructure, because accessibility begins with findability and we are arguing for usability as part of the paradigm. It is truly one of the fastest ways to make Earth science both equitable, fair and accessible.
- [ ] This page has a search bot that can search the gee community catalog for the community, might consider integrating with this one with other dataset sources.

https://search.gee-community-catalog.org/
- [ ] Write about this: https://www.cs.cmu.edu/~harchol/gradschooltalk.pdf
Applying to Ph.D. Programs in Computer Science
- [ ] Academic Research Opportunities for International Students

https://github.com/smsnobin77/Academic-research-opportunities-for-international-students
- [ ] bottlenecks of large-scale Internet of Things (IoT) deployments
- [ ] How do IoT systems deal with the the high transmission overhead, storage footprints, and energy costs associated with continuous sensor streams?
- [ ] What is NPU (Neural Processing Unit) and how does it differ from a GPU?
- [ ] Add resource to post about eleventy: https://learneleventy.dev/
- [ ] Write about: Ruikai Peng 16-year-old security researcher
- [ ] Are these the current leaders in the AI race? Anthropic , Google , Open AI , DeepSeek , Zai 
OpenAI	
Anthropic	
Databricks	
Gemini	
Amazon Bedrock	
LiteLLM

Mistral	
xAI / Grok	
Ollama	
Groq	
DeepSeek	
Qwen

Moonshot AI	
Cohere	
BytePlus	
Novita AI	
FireworksAI	
Together AI
- [ ] Company spotlight on https://adaptionlabs.ai/

The last decade has been characterized by brute force: larger and larger volumes of compute to build larger and larger monolithic systems.

Intelligence shouldn’t be frozen in training data or updated in slow expensive cycles.

We are betting against scaling, and instead building efficient AI that continually learns.

Where others chase scale, we are building adaptability-first systems
- [ ] Spacex Crew-12 Mission | Splashdown what's that? What's happening, context and post about this
- [ ] Use this as a reference in a post on whether autonomous vehicles have surpassed humans in driving safety per km. Under mandatory federal incident reporting from the NHTSA Standing General Order, Waymo's dataset spanning more than 270 million rider-only miles shows an 82% reduction in injury crashes and a 95% reduction in serious injury crashes compared to human drivers, corroborated by research from the Insurance Institute for Highway Safety (IIHS).
- [ ] The MPEG Video Coding for Machines (VCM) Ad Hoc Group was created in July 2019 by ISO/IEC JTC1/SC29 WG2 to standardize video and feature compression designed specifically for machine vision tasks rather than human viewing.

Key Objectives and Tracks

• Track 1 (Feature Coding / FCM): Focuses on compressing and transmitting intermediate neural network feature tensors rather than pixels, also standardized under MPEG-AI Part 4.
• Track 2 (Image/Video Coding / VCM): Applies task-aware coding tools and neural-network-based optimizations (such as decoder-side chroma synthesis) directly in the pixel domain.
• Core Tasks: Object detection, multi-object tracking, instance segmentation, and action recognition.
• Primary Use Cases: Autonomous driving, smart cities, surveillance, IoT edge devices, and industrial automation.
• Performance Gains: Achieves significant bitrate savings (ranging from roughly 12% to over 60% depending on the configuration and sequence) while maintaining high task accuracy compared to standard codecs like HEVC or VVC.
Learn more about how MPEG's Feature Coding for Machines standard works for AI video analysis:
58:34
- [ ] Write a post on the pull request that listed contributors on the countdown page
- [ ] Check if a country's outlook in Global media is good or bad, nice project to see if the media is being fair in their reporting on different countries. For instance are all BBC reports on Kenya negative or neutral? 🤔
- [ ] Find quote: Reasonable men conform to their environment therefore all progress is due to unreasonable men
- [ ] Psalms of David 139 is just something, after he asks God to kill his enemies and the wicked. "oh, that You would slay the wicked, O God !"

Then he says "I hate them with perfect hatred"

After that he then says "Search me O God and know my heart" and then "And see if there is any wicked way in me"
😂😂
I'm sorry Sir David, what? 🌝 You were just calling for your enemies to be slain now you're out here saying "if there is any wicked way in me", herh King David
- [ ] - The day of the agent: An agent has influenced something in the real world, Agent can place an order/command and men will move to fulfill that agent's request. An invisible software entity has influenced something in the real world. An agent can organize an event, cause people to appear or all move towards a certain direction, cause a traffic jam because of people going for the event, an agent has influenced something in the real world. Gentlemen welcome to the day of the agent 
- The token economy and the token bank. Is there a place where you can go and get tokens or loan tokens. Who are this rich tokenaires who will set up this bank or monetary or tokenary fund so agents don't run dry on tokens
- [ ] Write about red teaming and what it takes to break a model? What about blue teaming, how do you defend this if you're deploying a model, generally a larger parameter model is less susceptible to prompt injections but not everybody can deploy the largest model they have. And from the standpoint of a developer of an AI app what can be done to ensure your bank chatbot is not being taken over by prompt injections and giving output it wasn't supposed to give
- [ ] What is a model for an average person? Can you call it the soul of your chatbot like Chatgpt
- [ ] Average age people buy brand new cars, vs used cars per country
- [ ] This post needs updating and to be more readable to the average person: 

samurai-advancing-zero-shot-visual-tracking-with-motion-aware-memory/
- [ ] Muse Wonder | Meta
https://dev.meta.ai/models/muse-wonder

See the benchmarks on this page amd extract them for a post in model benchmarks
- [ ] People shaping AI:


Sam Altman

CEO, OpenAI

Jack Clark

Head of Public Benefit, Anthropic

Nand Mulchandani

Former CTO, CIA

Trae Stephens

Co-Founder, Anduril

Nick Clegg

Former President of Global Affairs, Meta

Arthur Mensch

CEO, Mistral AI

Garry Tan

President, Y Combinator

Alfred Lin

Partner, Sequoia Capital

Balaji Srinivasan

Former CTO, Coinbase

Peter Steinberger

Founder, OpenClaw
- [ ] Write about this improvement of services, need to write more posts like this that are about policy and large scale impact instead of in one small area 

Rockefeller Foundation, OpenAI Foundation Announce $50 Million Partnership To Help Cities Improve Public Services Through AI | RF
https://www.rockefellerfoundation.org/news/rockefeller-openai-50-million-partnership-cities-improve-public-services-ai/
- [ ] We should run an experiment looking at submissions to journals and conferences since Chatgpt was released and whether the results were significant. Might want to add to the post with the info that now the amount of published papers have exceeded what can physically be read
- [ ] Use cases for Amazon S3, EBS, or AWS for the average person
- [ ] Papers of interest: Original Yann LeCun CNN for text detection described in LeCun et al.'s NeurIPS (then known as NIPS) 1989 paper Handwritten Digit Recognition with a Back-Propagation Network. A 28×28 input, four hidden layers, ten output classes.
Link to video: https://www.youtube.com/watch?v=FwFduRA_L6Q
- [ ] Interesting project, measure how long ot takes to get a government service such as register a business, get a passport, file a worker’s visa, get a police report, open a bank account, etc across different countries
- [ ] New AI framework bridges a critical gap in mid-range weather forecasts - Microsoft Research
https://www.microsoft.com/en-us/research/story/new-ai-framework-bridges-a-critical-gap-in-mid-range-weather-forecasts/
- [ ] Timeline of notable events in AI 
AlexNet before 2014
Transformers -2017
GPT3-2020
Dall-E- 2021
ChatGPT -2022
- [ ] Wonder if I can make a visualization of this that's interactive and can be embedded and screenshotted
- [ ] How are video games made?
- [ ] How is an iPhone made?
- [ ] How is a smartphone made?
- [ ] Evolution of smartphones not from telephones, but from first smartphone to now
- [ ] Innovations, companies that have come from universities and research, a parallel to the NASA spinoffs
- [ ] From
https://www.linkedin.com/posts/nikolai-barnwell_moving-money-between-banks-and-mobile-activity-7517226151606669312-BKtx?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAC7j1ZQBIejpa-6ArmTXSq7lz30h2l2SjQU&utm_campaign=copy_link
Moving money between banks and mobile wallets in Rwanda now costs at most RWF 20, under 2 US cents.
Before the cap, some banks charged up to RWF 5,000 for the same transfer. Since 14 July, every person-to-person transfer between banks and wallets runs through the national switch, eKash.
NIt did 10.5 million transactions worth RWF 960 billion (about $650 milion) in the first three weeks. People using interoperable payments went from 740,787 in June to 1.97 million by the end of July. 

Sources:
BNR eKash performance update (Aug 2026): https://www.bnr.rw/documents/PressRelease-_Update_on_the_Performance_of_eKash_Aug_2026.pdf
TechMoonshot:
https://techmoonshot.com/2026/07/1 5 Irwanda-makes-ekash-mandatory-kills-the -wallet-app-that-carried-it/ Global Finance:
htps://gfmag.com/transaction-banking /rwandas-ekash-instant-payment-system -growth/
- [ ] Do you know what happened to processor design? You develop middleware and think that a machine cannot do better what you do. Have a read on how processors are being designed for the last 15+ years... not by hand. Machines do a much better job calculating the layour and physics (heat, energy etc) of milions of transistors. More people than ever work on processor design, but none of them do it by hand. Those who insisted a human does transistor layout better don't design CPUS anymore; those who embraced machines plus their experience still do!

https://www.linkedin.com/posts/gergelyorosz_a-middleware-engineer-in-south-korea-wrote-activity-7517698256982933504-DKId?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAC7j1ZQBIejpa-6ArmTXSq7lz30h2l2SjQU&utm_campaign=copy_link
- [ ] Would like to write about this: From the vision book: https://visionbook.mit.edu/how_to_do_research.html

For a presentation to the visiting admitted MIT computer science graduate students, I emailed all MIT Computer Science and Artificial Intelligence Laboratory (CSAIL) researchers and faculty members, asking “Please send me what you think is the most important quality for success in graduate school.” I compiled their responses (along with photos of the responders) into slides that are available online:
http://people.csail.mit.edu/billf/talks/10minFreeman2013.pdf
- [ ] The human eye acts as a spatial low-pass filter: it is extraordinarily sensitive to smooth gradients and broad luminance variations (low frequencies), but largely blind to subtle, high-frequency pixel transitions and chromatic phase shifts. Consequently, standard codecs are fundamentally designed to **throw away high-frequency data first** and apply smoothing filters across macroblock boundaries.
- [ ] Application development withput programmers book, what is it about?
- [ ] Interesting content: 
Kaggle game arena: https://www.kaggle.com/game-arena

Introducing Kaggle Game Arena
Watch models compete in complex games providing a verifiable and dynamic measure of their capabilities
- [ ] Need to move my embedded youtube videos from my personal channel to the site youtube channel at RdjarbengWeb. Wonder if there's an efficient way to do this?
- [ ] Google deepmind launches deepreview:

https://research.google/blog/analyzing-technical-documents-with-deep-review/?utm_source=tw&utm_medium=social&utm_campaign=nfg
- [ ] Who's selling my data, a look at the ad networks and how they operate
- [ ] The first computer to hit 1 petaflop, IBM's Roadrunner in 2008, cost $100M and filled 6,000 square feet. In 2016 Jensen Huang CEO of Nvidia delivered one Petaflop and 128GB of memory to a small company called OpenAI, that occupied a desktop now he posts about one Petaflop in 2026 but he's holding it one hand. What's next a Petaflop in your palm or on your wrist?

https://x.com/nvidia/status/2112854401207439553?s=20
- [ ] From Google: An agent is a dynamic software entity acting autonomously — often on-behalf-of (OBO) a human user

https://cloud.google.com/blog/topics/ai-infrastructure/agent-compute-engine-deep-dive
- [ ] Most agents are waiting, most of the time
When we measured typical agent sessions, we found that agents spend most of their lives waiting. They wait for the model to return the next step, and they wait for the user to reply. At any moment, only a small portion of open sessions were running code.

My take: Agents are mostly idle over their lifetime, something to consider in the agent economy
- [ ] How long does it take for a research method published to get implemented
- [ ] What are golden images when it comes to deploys?
- [ ] Compression methods and techniques for the cloud and why it matters
- [ ] Planet scale exabyte data systems
- [ ] Go higher, a look at the aerospace industry and why planes don't go in a straight line. How the shape of the earth and the atmosphere changes travel, and why going higher seems to be creating a longer curve but is actually shorter
- [ ] IoT and data flow how to manage all that data in a way that does not overwhelm servers and what are the tradeoffs, edge processing, compression, etc
- [ ] Google does not guarantee permanent availability for any AI model. All models follow a strict lifecycle from General Availability (GA) to deprecation and eventual shutdown

AI Mode conversation: is gemini 2.5 flash still available
You said: is gemini 2.5 flash still available
is gemini 2.5 flash still available
Yes, Gemini 2.5 Flash is still available through the Gemini API and Vertex AI, though its official retirement date is scheduled for October 20, 2026. [1, 2]
Key Details:
- Availability Status: It is still active for existing users/workflows, though Google has restricted access to users who have actively used it in the past. [1]
- Retirement Date: Google's lifecycle documentation lists October 20, 2026 as the retirement date for Gemini 2.5 Flash. [1]
- Recommended Replacements: Google recommends migrating new projects or transitioning older ones to Gemini 3.8 Flash or Gemini 3.5 Flash-Lite. [1]
- Past Issues: The model experienced temporary 404 errors/outages in July 2026 that caused confusion regarding early shutdown, which Google rolled back and confirmed was a configuration issue. [1]
You can check the full model timeline on the Google AI Studio Deprecations Page. [1]
Are you trying to access Gemini 2.5 Flash via the API / Google AI Studio or looking for a newer replacement model for your project?
- Google AI for Developers
Gemini deprecations | Gemini API | Google AI for Developers
Table_title: Gemini 2. 5 Pro models Table_content: | Model | Release date | Shutdown date | Recommended replacement | | --- | --- ...
- Google Cloud Documentation
Model versions and lifecycle | Gemini Enterprise Agent Platform
Table_title: Models available for at least 12 months after release Table_content: | Model ID | Release date | Retirement date | Re...
- Google AI Developers Forum
Gemini 2.5 Flash deprecated without warning earlier than shutdown date - Gemini API - Google AI Developers Forum
Gemini 2.5 Flash deprecated without warning earlier than shutdown date * Ruthvik July 9, 2026, 7:11pm 1. Hi, we are using Gemini 2...
Source preferences
So what happens if I want to use other lower models like gemini, 1,2,3 not the latest ones for my app, how can I make sure it's available
To ensure older or "lower" generations of Gemini models remain available for your app, you must hardcode specific version-pinned model IDs into your API calls and actively monitor Google's official deprecation timelines. [1, 2]
Google does not guarantee permanent availability for any AI model. All models follow a strict lifecycle from General Availability (GA) to deprecation and eventual shutdown. [1, 2]
To manage your app's dependencies on older models, implement these engineering strategies:
1. Pin the Explicit Model Version
Do not use generic aliases like gemini-flash or gemini-pro, as Google automatically maps these to the latest stable versions. Instead, lock your code to a specific, immutable version identifier (e.g., gemini-2.5-flash-001 or gemini-2.0-flash-exp). This prevents your app's behavior from changing overnight when a new model generation rolls out. [1, 2]
2. Understand Google’s Availability Windows
- The 12-Month Guarantee: For primary stable GA models, Google generally guarantees availability for at least 12 months after the initial release date. [1]

3. Build a Fallback and Migration Architecture
Because models will eventually shut down completely—at which point the endpoint returns a 404 or 410 error—your app must be designed to adapt: [1, 2]
- Abstract the Model ID: Store the target model identifier in an environment variable or a remote configuration database rather than deep within your application code. This allows you to swap models instantly without pushing an app store update or redeploying code. [1]
- Graceful Degradation: Implement a try/catch mechanism in your API client. If your pinned older model fails or returns a service error, configure a fallback to automatically route traffic to a designated alternative (like a newer, cheap alternative such as gemini-3.5-flash-lite). [1]
4. Monitor the Official Lifecycles
Keep a close
- [ ] eye on the Google AI Studio Deprecations Page and the Google Cloud Release Notes. Google typically provides several months of notice before a model enters "deprecation" (no longer supported/restricted access) and moves to "shutdown" (completely turned off). [1, 2]
- [ ] Add to about page -Teaching Assistant for Operating Systems (CPEN 307) and Fundamentals of Information Transmission (CPEN 308) at University of Ghana
- [ ] The bitter lesson - Richard Sutton -General methods that leverage computation are ultimately the most effective, the positive & negative
If you work on projects that become more effective as compute/intelligence scales then the result would be much higher feedback. 

The negative is that you really don't wanna work on projects that are gonna be solved anyway with scale\
- [ ] Small choices early in exponential growth that have huge Consequences
Proposal for standardized email (SMTP) but not chat protocol in 1980 Free sharing of HeLa immortal human cell line Hobbyist creation of Linux operating system Introduction of invasive rabbits to Australia as food animal Work on Haber-Bosch nitrogen fixation process Choice of lead as anti-knocking agent in gasoline Proposal of, and choice to commercialize, PageRank algorithm Founding of professional organization (American Medical Association, American Bar Association, ...) Establishment of academic peer review system
- [ ] Add David Vernon's paper about mistakes in teaching software engineering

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
- [ ] About the cms and deploys with Github pages, sometimes a build can be in progress then a new change comes in what happens then. If it's paused what happens if multiple changes keep coming especially for a large site with multiple editors and changes being made concurrently. Is this something the CMS should worry about?
- [ ] University of Florida giving application fee waivers especially of you attend their info session

- CMU PhD applications open, especially for robotics institute
- [ ] Low-cost particulate matter sensors suffer from severe baseline drift under high relative humidity conditions, making long-term trend analysis unreliable without frequent lab recalibration.
- [ ] about linking your phone to windows PC it comes with it's own storage costs that are not properly managed, In my case 60+ GB of my computer storage was being used to store files I already had on my phone. I like to sync phone to my PC it's convenient, but a couple GBs, 1-3 GB is what I can allow, I was never asked this. anyway here's how to delete it:

This is Windows’ Phone Link / Cross Device sync, which copies your phone's photos and files onto the PC. It’s a copy, so the originals are still on the phone or in Google Photos.
- Make sure the photos are backed up in Google Photos first.
- Then go to Settings → Bluetooth & devices → Mobile devices → Manage devices, and turn off “Show mobile device in File Explorer” or remove the Pixel. After that, delete the ~CrossDevice\PhoneName folder.
- [ ] When do you go from one perceptron to the next? 

Then in 1969, Marvin Minsky and Seymour Papert published a book called Perceptrons. They proved mathematically that a single-layer network could not solve a basic logical operation called exclusive or. Given two binary inputs, output one if exactly one of them is one. Trivial for a human. Mathematically impossible for a single- perceptron.

Funding dried up immediately. Research halted. The period became known as the first Al winter. The irony is that Minsky and Papert were technically correct about single-layer networks. Multi-layer networks could solve exclusive or. The problem was that nobody knew how to train them. That problem sat unsolved for seventeen years.
- [ ] [2606.05608v2] Agentic Software: How AI Agents Are Restructuring the Software Paradigm
https://arxiv.org/abs/2606.05608v2
- [ ] Removing the friction of dealing with another human being:

Let me attempt a definition: the Waymo effect is what happens when a technology removes the friction of dealing with another human being, and we experience that removal as pure gain – because the costs of the friction were always visible to us, while its benefits were not.

https://www.researchagenda.news/articles/the-waymo-effect.html
- [ ] Mapreduce, BigTable, Tensorflow, AlphaChip, who is Jeff Dean?
- [ ] Who is Noam Shazeer? Who are all these authors: Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, Illia Polosukhin

ANd what is "Attention is all you need?"
- [ ] Strange thing is that going to the hubs would be expected to be cheaper, for example Kigali to Addis-Ababa(854)can be more expensive than Kigali to Lagos transit through Addis $567

Wonder how that works?
- [ ] The concept of a software factory, now in the age of AI and agents. Are agents your friend?
- [ ] A thesis on urban air quality monitoring and what the challenges are and how it is attempted to be solved in Switzerland:

https://infoscience.epfl.ch/entities/publication/af829a94-1ad7-4101-9eb2-7f1d110f3cd2
- [ ] How old are the current encryption methods being used, is SHA-256 still the golden standard?
- [ ] What can be seen from space, and how has that changed from way back in the 80s till now, buildings, elevation, that's in physical, what if we switch ti thermals and instruments what do you see,  ocean currents, gulf stream,. Wind currents, animal migrations,. How small can we see. What invisible thing is now clearly visible?
- [ ] Do radar systems still behave like the way we were taught, a beam bouncing back? In my experiments with ultra sonic sensors I've found that certain materials behave differently and nets, foam for instance may not even appear to be physically present although it is right on front of the sensor, is radar also susceptible to this?
- [ ] What is the model and software version or type of bots that scrape ly site, which ones get blocked by cloudflare and which ones get through? Why block certain bots anyway if it's all public?
- [ ] Move 37 moment : a time when a machine has been verified to have surpassed human understanding
- [ ] A problem well defined, why can't we just increase context windows? 

Standard attention compares every token with every other token, even when only a few of them matter, so the cost grows quadratically with context length. That's why really long context gets so slow and expensive.
- [ ] Unsloth notebooks seem to be getting a lot of love nowadays, but I've really never heard of them. Would be good to do a series on them

https://unsloth.ai/docs
- [ ] Differences between Google research, deepmind, google brain. What's the difference
- [ ] This site might prove a good reference on the agent economy post: https://near.org/
- [ ] Conversation model trained only on speech
https://block.xyz/dessa
- [ ] Paper: A FIX FOR SOFTMAX AND CROSS-ENTROPY, has this been implemented in pytorch and the other places it's used?
- [ ] Paper: Training language models to follow instructions with human feedback - can we replicate this with a 2B parameter model or less?
- [ ] News; Anthropic in a lot of heat as devs demonstrate that their models are 'mis-aligned' as the models work to sabotage ML researchers. And the crazy thing is they actually admitted to this. Is anthropic acting as a self appointed police over AI model development and what is their effect on trust? Did this affect their revenue or stock price?
- [ ] Interesting research here, need to explain this simpler

Plato’s Key · Hazy Research
https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key

Introducing Plato's Key. A single rotation lets independently trained LLMs use each other’s representations as their own. No gradients required

https://x.com/viviencheng__/status/2125631050319831474?a=Y1j4mv12eKP8RbZZUmY&s=20
- [ ] What's .mjs, I realize some of my files use it, not sure exactly: schema.mjs
- [ ] About files that are cloud-optimised GeoTIFFs and rasterio
- [ ] I wonder if something like this exists for the major conferences that's combined https://papercopilot.com/statistics/cvpr-statistics/
- [ ] Need a post on this: https://arxiv.org/html/2606.28277v1

This post can also be referenced in the how models proces pdfs posts and the context window posts oin why AI agents forget.

this paragraph is of interest:


The obvious baseline is a single inference call to a language model with the full paper given as input. While simple and not totally ineffective given today’s models, this approach is limited by the effective context window of the model to perform deep analysis of the entire paper. Verifying complex mathematical claims requires generating a large number of “thinking tokens,” which can easily exceed a single model’s context capacity.
- [ ] Write about this, on where to find data on Mining in Ghana.

https://ghana.revenuedev.org/dashboard

can include some analytics and interesting insights.  Wonder which other sites like this are available
- [ ] This might make a good post on dev.to or this website, should consider how to structure it so it's not seen as complaining but something the reader can take away from:
I opened an issue 3 years ago on React charts that got closed today. Why even bother?https://github.com/reactchartjs/react-chartjs-2/issues/1192#event-37753836296
- [ ] Paper for google's deep review tool, not sure how to frame it as a post though: https://arxiv.org/html/2606.28277v1
- [ ] Nice quote:

"...the mere consciousness of an engagement will sometimes worry a whole day."

– Charles Dickens
- [ ] Profiles on people: Sam Altman, Trevor Blackwell, Paul Buchheit, Jessica Livingston, and Robert Morris

These people are credited by Paul Graham in his essay Maker's Schedule, Manager's Schedule https://www.paulgraham.com/makersschedule.html

Side note: what does Paul Graham mean in this, with the Einstein stuff:
https://www.paulgraham.com/love.html
It was not till I was in college that the idea of work finally broke free from the idea of making a living. Then the important question became not how to make money, but what to work on. Ideally these coincided, but some spectacular boundary cases (like Einstein in the patent office) proved they weren't identical.
- [ ] Paul Graham Quote: After a while you get tired of lying on the beach. If you want to stay happy, you have to do something.

https://www.paulgraham.com/love.html
- [ ] Thinking of using figkit or the video animator to try and make text content that animates. This quote from Paul Graham might be a good start: That's what leads people to try to write novels, for example. They like reading novels. They notice that people who write them win Nobel prizes. What could be more wonderful, they think, than to be a novelist? But liking the idea of being a novelist is not enough; you have to like the actual work of novel-writing if you're going to be good at it; you have to like making up elaborate lies.
- [ ] Write a post on the neural basis of cognition I see CMU has a Center for the Neural Basis of Cognition where does that fall, let's see how to structure this
- [ ] What do you know about smartAfrica, the AI Africa Academy and Google. I saw them have a session at CMU-Africa and I am interested in how this works. Is it with funding from Google? This funding can anyone apply, organization, lab, individual? Who would be a good fit, Would it be AI related? What are some possible projects they've worked on in the past or funded? And what are the expected outcomes?
- [ ] Scalable AI | Fall 2026 | UC Berkeley
https://scalable-ai.eecs.berkeley.edu/F2026/#syllabus

Consider this UC Berkeley course, especially the recommended reading section
- [ ] One problem I would like solved: how to open word in a way that other apps can edit while looking at a document
- [ ] Desktop Word places a temporary lock file ~$) on local files while open, which can block other programs or scripts from writing to the file. Close Word (and end any leftover WINWORD.EXE processes in Task Manager if a lock lingers) when another app needs to modify the file directly.
- [ ] The problem with long horizon tasks >10minutes, how are we doing  in tech & robotics so far
- [ ] Some startup programmes in Tech worth knowing: Nvidia Inception, Google for Startups Cloud, AWS Activate and Microsoft for Startups
- [ ] How to get faster internet, run jobs in the cloud for instance? on this connection the same 8 GB stack took over an hour that Kaggle did in 3 minutes.
- [ ] Consider building on top of this for agents, so that when it comes to experimentation when it comes to obtaining the right image model for a particular task it will be easy for an agent to select: https://dronelab.dev/posts/which-image-models-are-best-updated/
- [ ] Let's try running two agents (multi-agent system) where two agents are aware of the other, hmm would it make a difference if they are working on the same project but they are not aware of each other's presence, will they eventually catch on that there's another one editing or contributing to the project.

Proposed implementation

Give a task to both agents and tell them to work on this. But there is one thing they should know their other agent is also working on this. Would ve interesting to know if they will willingly collaborate or not. Does it make a difference when they are just aware of each others presence vs when they are told to collaborate (be nice to each other). How will they collaborate? Will there be a power struggle to see who coordinates vs who implements. Will one of them assign themselves as the boss/manager over the project or will it be equal basis. I'm thinking one of them will be lazy and leave the work to the other one. Or both might try to outdo each other.

Wondering which type of project would be suitable for this. It has to be something the agents can do but a little non-trivial, a website landing page is something agents have mastered so thats out, although it might be a good base experiment. 
The outcome also needs to be measurable, one metric, later we can scale to other metrics if we figure out how to evaluate them easily 

The project shouldn't use API's in my opinion because that introduces an external factor. Let's think more about this
- [ ] Continuation: Maybe we can make a benchmark that measures how our agents can collaborate with each other I wonder you do use English or find some other ways to talk to each other
- [ ] Decoding distance information from latitude and longitude GPS coordinates:

Metres. The code stores each latitude and longitude as a whole number in millionths of a degree. One degree of latitude is about 111,320 m, so one unit is about 0.111 m (M_PER_UNIT = 0.111 in the code). Kigali is almost on the equator, so a unit of longitude is the same size. An error of 300 units is 300 × 0.111 ≈ 33 m.
- [ ] Add this to the post on the AQI scale: 

https://x.com/yashv_r/status/2129107054975676488?a=cGfSe1PhklW4N_meYMg&s=20

Embedded post on twitter:

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">Google was using US AQI with the VPN on, and Indian AQI with it off.

Came across this really good read while trying to understand the difference - -

https://t.co/DzNyl5YiNB https://t.co/PIXNaN6ovx</p>&mdash; Yashveer (@yashv_r) <a href="https://x.com/yashv_r/status/2129107054975676488?ref_src=twsrc%5Etfw">December 5, 2026</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>
- [ ] Are we all just skeletons In a fleshy cage??
- [ ] Semantic Binary Segmentation using Convolutional Networks without Decoders
Interesting paper to look at, and why we need encoders and decoders vs when we don;t
https://arxiv.org/abs/1805.00138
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
- [ ] How the google ai studio apps are deployed. Seems it's setup as a cloud run in google cloud that isn't billed directly to your account. Need to understand how it's setup. https://aistudio.google.com/ The nice thing however is that they give you a '.ai.studio' url on deploy
- [ ] What's the most amount of compute you can get with $20 vs $100, what about $1000 vs $10000 how many flops are we talking? Is it gonna be from one platform, or shared across AWS, Google cloud, Azure. Is it even gonna come from a top lab, maybe hugging face, of molab, paperspace. Would make an interesting video
- [ ] Since floating point numbers cost more to store I wonder if anyone has tried converting model weights to integers either during training or post-training to reduce the model sizes. Might need to check if model keeps it's speed/accuracy though. Maybe this is related to quantization
- [ ] State of Open Source on Hugging Face: Fall 2026
https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026

Lots of interesting perspectives shared in this blog post
- [ ] Forecasting weather with 🤗 Transformers
https://huggingface.co/blog/huggingface/forecasting-weather-with-transformers

Another good one for content
- [ ] About the US Naval Research Laboratory- they publish some nice papers such as https://arxiv.org/html/1803.09820v2
- [ ] How humidity readings work, themal comfort and the Urban Heat Index
- [ ] This post needs better writing:

https://rdjarbeng.com/how-to-fix-vscode-merge-editor-not-showing-inline-ui-instead-appears/
- [ ] Nice paper from CMU: https://vt-intrinsic.github.io/
- [ ] Interesting paper from CMU: spatially varying autofocus

https://openaccess.thecvf.com/content/ICCV2025/papers/Qin_Spatially-Varying_Autofocus_ICCV_2025_paper.pdf on
- [ ] One weird paper but seems cool: https://imaging.cs.cmu.edu/shape_from_heat/
- [ ] Continental leadership in African AI generally spans established researchers, startup founders, and policymakers:
- Research & academia: Figures such as Dr. Joy Buolamwini (Ghana), Dr. Abeba Birhane (Ethiopia), Dr. Adji Bousso Dieng (Senegal), Dr. David Ifeoluwa Adelani (Nigeria), and Dr. Shamsuddeen Hassan Muhammad (Nigeria). [1]
- Industry & startups: Leaders building African AI infrastructure and language models, including Jade Abbott and Pelonomi Moiloa (Lelapa AI, South Africa), Kate Kallot (Kenya), and Darlington Akogo (Ghana). [1, 2]
- Policy & ecosystem: Government and continental figures like Rwanda's ICT Minister Paula Ingabire, Nigeria's Dr. Bosun Tijani, and Smart Africa CEO Lacina Koné. [1, 2]
- [ ] . One of the biggest bottlenecks in African environmental AI is scarce, uncalibrated ground-truth data. Publishing an open-source, calibrated multi-city dataset or a lightweight ML calibration model for low-cost sensors would help
- [ ] Are we still disconnected when in a plane, a study on the different ways of connecting planes to the internet and airlines that have internet on board and to what extent
- [ ] How do you know when your systems or methods are outdated? Is there some literature on this. Are there examples of systems that are outdated but are still being used even after years of a better alternative. Caveat: New may not necessarily mean better
- [ ] How programming and development has changed, from manually typing code to ftp servers, to Github and version control, and what is the SOTA now
- [ ] What has made robotics now become the 2nd largest dataset on Hugging face what has changed
- [ ] Analyzing traffic patterns from Madina to Kasoa
- [ ] Revisiting Unreasonable Effectiveness of Data in Deep Learning Era

Nice paper from Abhinav Shrivastava to discuss

https://arxiv.org/pdf/1707.02968
- [ ] An issue I created on GitHub on SveltiaCMS, AI-Powered Content Assistance Integration that has been implemented finally after more than a year, it took a while but it's worth it I guess

https://github.com/sveltia/sveltia-cms/issues/555

https://sveltiacms.app/docs/integrations/ai#supported-models
- [ ] CMU AI agents course by Graham Neubig: https://www.youtube.com/watch?v=UwfjzyLnvMg
- [ ] Users can now sign in with other accounts other than github on sveltia CMS:

https://sveltiacms.app/docs/additions/users
From the sveltiaCMS digest
- [ ] How long would it take to implement this, or demo this?

https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner
- [ ] Let's see what we can make out of this, if not we drop it:

https://www.anthropic.com/research/writing-tools-for-agents
- [ ] MIT course on self-evolving AI:
 How To AI an AI for (Almost) Anything
aka, Self-Evolving AI

Hope I don't forget it, might be good to pair with that post from cohere AI introducting adaption:

https://mit-mi.github.io/how2ai-course/fall2026/
- [ ] Architecting systems that are constantly working 24/7, how this should work. Github actions, cron jobs are the old ways, what is the current one, python anywhere with agents or what?
- [ ] Why you might no longer need the most powerful laptop. Trend I've seen is developers using small devices just for work, Chromebook or MacBook, instead of a huge workstation
- [ ] Find out if accra has gotten hotter over the last few years. What could change the city's temperature, trees, water bodies, open vs covered ground, UHI, find out
- [ ] Can you test this hypothesis?

What if big AI models are mostly a giant memorized encyclopedia wrapped around a tiny "reasoning core"?
What would go inside the model anyway? what if we represent the model as a sparse matrix where only a few useful neurons/units are actually firing?

What happens if you take the encyclopedia out and isolate the reasoning core, how does that behave? Would it be advantageous over a tiny model trained specifically for that, what is expected, vs what actually happens?

Similar idea; https://github.com/ParkingSoman/Cale_Experimentation
- [ ] Easing Power Grid Congestion with CANOS-PST & CANOS-Switch — Google DeepMind
https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/
- [ ] Added a post on building in Ghana focused on heat, wanted to make it look as if I'm looking for guest writers, but not sure how to phrase it, since I'm not currently paying for posts
- [ ] Thinking I might start with this series, and go on to the land system and companies that are building and the price of building, getting a building out up, the process and some of the quick ways such as buying an already developed property and things to watch out for
- [ ] Add linear algebra by Gilbert strang book and tutorial
- [ ] Add Boyd and Vandenburg, introduction to Linear algebra to enlighten project
- [ ] Boyd book almost skips eigenvalues
- [ ] Linear Algebra done right is free online, add to enlighten project
- [ ] Check if different networks of different countries consume different amount of energy. Eg that prompted this post, traveled to a different country and saw that my battery percentage is 46% used by mobile network and I don't think I've used this much before in my home country, test the hypothesis
- [ ] There's a thing called ghost jobs where companies claim to be hiring but they really are not.
