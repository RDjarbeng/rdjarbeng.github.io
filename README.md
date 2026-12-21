# rdjarbeng.com - Richard Djarbeng's Personal Website

This is the source code for **rdjarbeng.com**, my personal corner of the web. I write troubleshooting guides and fixes I've worked out, explain AI tools and research, and now and then share personal stories from Ghana (my home country), the USA, Germany, Uganda and beyond.

The site is built with **Eleventy (11ty)**, and I edit posts in **Sveltia CMS**. GitHub Actions builds it and **GitHub Pages** hosts it. If you want an Eleventy blog with a Git-based CMS, preview sites for every pull request and an AI agent that fixes small bugs, the setup is all here.

🚀 Live site: [rdjarbeng.com](https://rdjarbeng.com)

<img width="1349" height="628" alt="Home page of rdjarbeng.com, January 2026" src="https://github.com/user-attachments/assets/6d159f02-c539-45fc-9481-10d5191bbb5f" />

<details>
<summary>More of the home page (screenshots from January 2026)</summary>

<img width="1342" height="634" alt="Home page: technical post cards with cover images" src="https://github.com/user-attachments/assets/1e3ef4d0-4451-4b2c-89a8-21b2bc7070cd" />
<img width="1277" height="620" alt="Home page: View all posts button and the start of the personal posts section" src="https://github.com/user-attachments/assets/ab3e7838-5740-47c3-8290-a6eca6102905" />
<img width="1344" height="628" alt="Home page: personal post cards" src="https://github.com/user-attachments/assets/c0397adb-0922-49f1-9050-eb1c28a5fd6f" />
<img width="1351" height="633" alt="Home page: footer with contact and social links" src="https://github.com/user-attachments/assets/503ba0de-c6e9-4b5c-8a1c-5c135442bb09" />

</details>

## Key Pages & Sections

- **[Home](https://rdjarbeng.com/)**: the latest posts and a short intro.
- **[Posts](https://rdjarbeng.com/posts/)**: articles on AI, software, earth observation, security and how things work. A few posts to start with:
  - [Can an AI model sabotage your work?](https://rdjarbeng.com/can-an-ai-model-sabotage-your-work/): what lab tests show about AI agents working against their users, and what to check in your own setup.
  - [Why My AI Agent Keeps Forgetting Things](https://rdjarbeng.com/how-ai-agents-work-tokens-context-and-memory/): tokens, context windows and compaction.
  - [Why Flight Tickets in Africa Are So Expensive](https://rdjarbeng.com/why-are-flight-tickets-in-africa-so-expensive-who-gets-the-taxes-and-fees/): where the taxes and fees go, from first principles.
  - [PHP2Shell](https://rdjarbeng.com/php2shell-php-vulnerabilities-week-of-october-21/): the two PHP bugs that took government websites offline, and what to do.
  - [The Six Levels of Autonomous Driving](https://rdjarbeng.com/the-six-levels-of-autonomous-driving/): a two-part series, from driver assist to robotaxis.
- **[Series](https://rdjarbeng.com/series/)**: posts that build on each other, in reading order.
- **[Library](https://rdjarbeng.com/library/)**: downloadable PDFs: slide decks, presentations and longer technical articles.
- **[Personal](https://rdjarbeng.com/personal/)**: travel stories, memes and everyday life, for example my [trip to Kampala and Silver Springs](https://rdjarbeng.com/personal/trip-to-kampala-uganda-and-silver-springs/).
- **[Gallery](https://rdjarbeng.com/gallery/)**: post images, memes, photos from Ghana and Rwanda, and videos (mine and ones I found), including [the Artemis II collection](https://rdjarbeng.com/gallery/artemis-ii/).
  <img width="1179" height="598" alt="Gallery page screenshot 23-Jan-2026" src="https://github.com/user-attachments/assets/505cdbdc-4bb1-4fa0-8362-e29333f9630d" />
- **[About](https://rdjarbeng.com/about/)**: my background as a machine learning engineer, how to [contact me](https://rdjarbeng.com/contact/) and how to [support my work](https://rdjarbeng.com/about/#donate).
- **[Editorial policy](https://rdjarbeng.com/editorial-policy/)**: how posts are sourced, corrected and updated, and how I use AI tools.

## Tech Stack & Features

- **Static site generator**: [Eleventy (11ty) 3.x](https://www.11ty.dev/) with Liquid templates. It builds the site's 2,000+ pages in under a minute. (The site moved here from Jekyll.)
- **Content management**: [Sveltia CMS](https://github.com/sveltia/sveltia-cms) at `/admin/` for posts, gallery items and collections, configured in `admin/config.yml`.
- **Styling**: SCSS compiled with Dart Sass, with light and dark mode.
- **Search**: [Algolia](https://www.algolia.com/), indexed on each deploy by `scripts/algolia-sync.js`.
- **Markdown extras**: KaTeX math, heading anchors, a table of contents and diagrams.
- **Deployment**: every push to `main` builds the site and publishes it to GitHub Pages.
- **Previews**: each pull request gets its own preview site on Cloudflare Pages. Unpublished drafts get a preview there too, at an unlisted address that search engines are told not to index.
- **Automation**: scheduled workflows sync YouTube playlists and NASA's Astronomy Picture of the Day, and check book links. A Telegram bot (`scripts/telegram-bot/`) lets me add videos and todos from my phone.
- **Maintenance bot**: when I label an issue `bug` or mention `@claude` in a comment, a Claude agent (`.github/workflows/maintainer.yml`) attempts small fixes such as broken links and typos and opens a pull request for me to review. It never pushes to `main`.
- **Quality checks**: `scripts/lint-post.mjs` checks posts for unsourced quotes, front matter that doesn't match the CMS, and common writing problems. `scripts/screenshot-source.cjs` takes dated screenshots of cited sources.
- **SEO and feeds**: meta tags, Open Graph cards, JSON-LD, sitemaps (including image and video sitemaps), RSS and JSON feeds, and an `llms.txt`.

### 📖 How This Site Was Built

- [Building a Modern Blog with Eleventy 3.x (Liquid Edition)](https://rdjarbeng.com/building-a-modern-blog-with-eleventy-3-x-liquid-edition/)
- [Sveltia CMS Is Feature Complete. Time to Switch from Decap CMS](https://rdjarbeng.com/sveltia-cms-is-feature-complete-time-to-switch-from-decap-cms/)
- [Story Time: Add a CMS to a Jekyll / GitHub Pages Website](https://rdjarbeng.com/story-time-add-a-cms-to-a-jekyll-github-pages-website/) (written before the move to Eleventy)

## Quick Start: Local Development

Requires Node.js 20 or newer (the deploy uses Node 24).

1. **Clone the repo**:
   ```
   git clone https://github.com/RDjarbeng/rdjarbeng.github.io.git
   cd rdjarbeng.github.io
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the dev server** (watches SCSS and templates, with live reload):
   ```
   npm start
   ```
   Open [http://localhost:8080](http://localhost:8080). The dev server writes to `_site_dev/`, so a production build can run alongside it.

4. **Build for production**:
   ```
   npm run build
   ```
   Output goes to `_site/`. Run `npm run check:links` afterwards to catch broken internal links.

5. **Edit content**: use Sveltia CMS at `/admin/`, or edit the Markdown files in `_posts/`, `_personal/`, `_gallery/` and the other collection folders directly.

## Repository Structure

```
├── _posts/              # Technical blog posts
├── _personal/           # Personal posts
├── _gallery/            # Gallery images and videos
├── _video_collections/  # Video playlists / collections
├── _books/, _projects/, _authors/, _series/ ...  # Other collections
├── _data/               # Global data (site.js builds site-wide metadata and collections)
├── _includes/           # Template partials (header, footer, cards)
├── _layouts/            # Page layouts
├── _sass/               # SCSS partials
├── assets/              # Images, JS, compiled CSS
├── documents/           # PDFs shown in the Library
├── admin/               # Sveltia CMS
├── scripts/             # Search sync, Telegram bot, lint and check scripts
├── .github/workflows/   # Deploy, previews, maintenance bot and scheduled syncs
├── eleventy.config.js   # Eleventy configuration (Markdown, filters, collections)
└── package.json         # Dependencies and build scripts
```

## Guest Posts

I welcome guest posts. [Open an issue](https://github.com/RDjarbeng/rdjarbeng.github.io/issues) to pitch an idea first, or send a pull request with two files:

- your post at `_posts/YYYY-MM-DD-your-title.md`, with front matter copied from a recent post and `author:` set to your short name;
- an author file at `_authors/yourname.md` with `short_name`, `display_name`, `position` and a one-paragraph bio. [`_authors/bright.md`](_authors/bright.md) is an example.

What I look for:

- **Useful to this site's readers**: a fix, an explanation or a hands-on test, with sources linked.
- **Your real name**, matching your GitHub profile or another public profile you link.
- **Links**: I only link to sites I've checked. The author page can link your GitHub profile or personal site. I don't publish links added mainly to promote another site.
- **AI help disclosed** in the `ai_assistance` front-matter field, as on my own posts. List any of `drafting`, `editing`, `images`, `research` or `code` where AI played a substantial part.

I'll edit for clarity and suggest changes in the pull request. The [editorial policy](https://rdjarbeng.com/editorial-policy/) explains the standard posts are held to.

You can also suggest a fix or report an error by [opening an issue](https://github.com/RDjarbeng/rdjarbeng.github.io/issues).

---

**Author**: [Richard Djarbeng](https://rdjarbeng.com/about/) | Follow on [X/Twitter](https://twitter.com/DjarbengRichard) for updates.  
Other projects: [Countdown App](https://github.com/RDjarbeng/countdown-app) · [3D Game AI](https://github.com/RDjarbeng/3d-character-game)
