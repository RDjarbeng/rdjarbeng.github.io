const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const markdownItKatex = require("./scripts/markdown-it-katex.js");
const pluginTOC = require("eleventy-plugin-toc");
const siteData = require("./_data/site.js");
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

function slugify(str) {
  if (!str) return "";
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleize(input) {
  if (!input) return "";
  const smallWords = new Set(["a", "an", "the", "at", "by", "for", "in", "of", "on", "to", "up", "and", "as", "but", "if", "or", "nor"]);
  const romanNumerals = new Set(["ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"]);
  const words = input.toString().split(/(\s+)/);
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (/^\s+$/.test(word)) continue;
    if (romanNumerals.has(word.toLowerCase())) {
      words[i] = word.toUpperCase();
      continue;
    }
    if (/[A-Z]/.test(word.slice(1))) continue;
    const isFirst = i === 0;
    const isLast = i === words.length - 1;
    const isSmall = smallWords.has(word.toLowerCase());
    if (isFirst || isLast || !isSmall) {
      words[i] = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    } else {
      words[i] = word.toLowerCase();
    }
  }
  return words.join("");
}

module.exports = function(eleventyConfig) {
  // {% media "<gallery path>" %}: embed a gallery item in a post (lib/media.js)
  require("./lib/media.js")(eleventyConfig, siteData);
  // {% animation "rain" %}: animated line drawings from assets/animations/ (lib/animations.js)
  require("./lib/animations.js")(eleventyConfig);
  // 1. Markdown configuration
  const mdLib = markdownIt({
    html: true,
    breaks: false,
    linkify: true,
  })
    .use(markdownItAnchor, {
      level: [2, 3, 4],
      permalink: false,
      slugify: slugify,
    })
    .use(markdownItKatex);

  eleventyConfig.setLibrary("md", mdLib);

  // 2. Plugins
  eleventyConfig.addPlugin(pluginTOC, {
    tags: ["h2", "h3", "h4"],
    wrapper: "ul",
    wrapperClass: "section-nav",
    ul: true,
  });

  // 3. Liquid configuration & include_cached support
  // Parsed includes/layouts are cached for the length of one build (Eleventy leaves Liquid's
  // cache off, so every {% include %} was re-read from disk and re-parsed: ~3x slower builds).
  // Emptied before each build so `--serve` still picks up edits to _includes and _layouts.
  const liquidTemplateCache = new Map();
  eleventyConfig.on("eleventy.before", () => liquidTemplateCache.clear());

  // {{ image | img_shape }}: "wide", "square" or "tall", read from the image file itself, so
  // layouts can place a cover by its real shape instead of cropping it into a fixed frame.
  // {{ image | img_ratio }}: the width/height ratio (falls back to 16:9 for remote images).
  const { imageRatio } = require("./lib/image-ratio.js");
  eleventyConfig.addFilter("img_ratio", (src) => {
    const r = imageRatio(src);
    return r ? Math.round(r * 1000) / 1000 : 1.778;
  });
  eleventyConfig.addFilter("img_shape", (src) => {
    const r = imageRatio(src) || 1.778;
    return r >= 1.25 ? "wide" : r <= 0.8 ? "tall" : "square";
  });

  // {{ image | thumb: 300 }}: a sharp, pre-sized WebP thumbnail of a local image, made with
  // @11ty/eleventy-img. Browsers blur detailed covers when they shrink a 1300px image into a
  // 150px slot; resizing at build time (Lanczos) keeps them crisp and cuts the download size.
  // Pass about 2x the displayed CSS width for sharp results on high-density screens.
  // Generated files are written once and reused (eleventy-img skips existing outputs).
  // Remote URLs and missing files are returned unchanged.
  // eleventy-img v6 is an ES module; require() returns its namespace with the function on .default
  const eleventyImgModule = require("@11ty/eleventy-img");
  const EleventyImage = eleventyImgModule.default || eleventyImgModule.Image || eleventyImgModule;
  eleventyConfig.addAsyncFilter("thumb", async (src, width = 300) => {
    if (process.env.NO_THUMBS) return src; // NO_THUMBS=1 skips resizing for quick local builds
    if (typeof src !== "string" || !src.startsWith("/") || src.startsWith("//")) return src;
    const file = path.join(__dirname, decodeURIComponent(src.split("?")[0]));
    if (!fs.existsSync(file)) return src;
    try {
      const meta = await EleventyImage(file, {
        widths: [Number(width) || 300],
        formats: ["webp"],
        // Write next to the rest of the build, whatever --output is (not always _site)
        outputDir: path.join(eleventyConfig.directories?.output || path.join(__dirname, "_site"), "img", "thumbs"),
        urlPath: "/img/thumbs/",
        sharpWebpOptions: { quality: 82 },
      });
      return meta.webp[0].url;
    } catch (e) {
      console.warn(`[thumb] ${src}: ${e.message}`);
      return src;
    }
  });

  // {{ image | thumb_srcset }}: a srcset string (480w, 800w, 1100w WebP) for a local image, from the same
  // resizer as `thumb`, so the lead image can be served at the right size and preloaded.
  eleventyConfig.addAsyncFilter("thumb_srcset", async (src, widths = "480,800,1100") => {
    if (process.env.NO_THUMBS) return "";
    if (typeof src !== "string" || !src.startsWith("/") || src.startsWith("//")) return "";
    const file = path.join(__dirname, decodeURIComponent(src.split("?")[0]));
    if (!fs.existsSync(file)) return "";
    try {
      const meta = await EleventyImage(file, {
        widths: String(widths).split(",").map(Number),
        formats: ["webp"],
        outputDir: path.join(eleventyConfig.directories?.output || path.join(__dirname, "_site"), "img", "thumbs"),
        urlPath: "/img/thumbs/",
        sharpWebpOptions: { quality: 82 },
      });
      return meta.webp.map((m) => `${m.url} ${m.width}w`).join(", ");
    } catch (e) {
      console.warn(`[thumb_srcset] ${src}: ${e.message}`);
      return "";
    }
  });

  // {{ url | thumb_url }}: smaller image for thumbnails. NASA's image server resizes on request,
  // so gallery cards no longer download 6000px APOD originals just to show a small card.
  // Other URLs are returned unchanged.
  eleventyConfig.addFilter("thumb_url", (url, width = 800) => {
    if (typeof url !== "string" || !url.includes("assets.science.nasa.gov/dynamicimage/")) return url;
    try {
      const u = new URL(url);
      u.searchParams.set("w", String(width));
      u.searchParams.delete("h");
      u.searchParams.set("fit", "clip");
      return u.toString();
    } catch (e) {
      return url;
    }
  });

  // Build log: a full build writes ~2,400 pages, and one "Writing ..." line per page buried
  // warnings and broke terminal scrollback. Quiet mode drops those lines; this prints a short
  // summary instead. Small rebuilds (e.g. saving one post under --serve) still list each file.
  // Warnings ([katex], Sass, errors) are printed separately and stay visible.
  eleventyConfig.setQuietMode(true);

  // Dev server only: one line per rebuild with heap after a forced GC (needs --expose-gc,
  // which `npm start` passes) and total process memory. If "heap after GC" keeps climbing
  // across ordinary edits, something is holding on to old builds.
  if (process.env.ELEVENTY_RUN_MODE === "serve") {
    let buildNo = 0;
    eleventyConfig.on("eleventy.after", () => {
      buildNo++;
      if (typeof global.gc === "function") global.gc();
      const m = process.memoryUsage();
      const mb = (n) => Math.round(n / 1048576);
      console.log(`[mem] build ${buildNo}: heap after GC ${mb(m.heapUsed)} MB, RSS ${mb(m.rss)} MB`);
    });
  }
  eleventyConfig.on("eleventy.after", ({ results }) => {
    if (!Array.isArray(results) || results.length === 0) return;
    if (results.length <= 15) {
      for (const r of results) console.log(`[11ty] wrote ${r.url || r.outputPath} (from ${String(r.inputPath).replace(/^\.\//, "")})`);
      return;
    }
    const groups = {};
    for (const r of results) {
      const seg = String(r.url || "").split("/").filter(Boolean)[0] || "(home)";
      const key = /^\d|\.|^page$/.test(seg) ? "other" : seg;
      groups[key] = (groups[key] || 0) + 1;
    }
    const top = Object.entries(groups).sort((a, b) => b[1] - a[1]);
    const shown = top.slice(0, 6).map(([k, n]) => `${k} ${n}`);
    const rest = top.slice(6).reduce((sum, [, n]) => sum + n, 0);
    console.log(`[11ty] ${results.length} pages: ${shown.join(", ")}${rest ? `, posts and other pages ${rest}` : ""}`);
  });

  eleventyConfig.setLiquidOptions({
    dynamicPartials: false,
    strictFilters: false,
    jekyllInclude: true,
    cache: {
      read: (key) => liquidTemplateCache.get(key),
      write: (key, value) => { liquidTemplateCache.set(key, value); },
      remove: (key) => { liquidTemplateCache.delete(key); },
      clear: () => liquidTemplateCache.clear(),
    },
  });

  eleventyConfig.addLiquidTag("include_cached", function(liquidEngine) {
    return liquidEngine.tags["include"];
  });

  // 4. Custom Liquid Tags
  eleventyConfig.addLiquidTag("post_url", function() {
    return {
      parse(token) {
        this.slug = token.args;
      },
      render() {
        let s = (this.slug || "").trim().replace(/^['"]|['"]$/g, "");
        s = s.replace(/^\d{4}-\d{2}-\d{2}-/, "");
        return `/${s}/`;
      },
    };
  });

  eleventyConfig.addLiquidTag("feed_meta", function() {
    return {
      parse() {},
      render() {
        return `<link type="application/atom+xml" rel="alternate" href="https://rdjarbeng.com/feed.xml" title="${siteData.title}" />`;
      },
    };
  });

  // Self-hosted videos in a post body (<video><source src="/assets/videos/x.mp4">). Google only lists a
  // page as having a video when it finds VideoObject data for it, so the seo tag below adds one per file.
  const videoSrcCache = new Map();
  const selfHostedVideos = (inputPath) => {
    if (!inputPath) return [];
    const file = path.resolve(inputPath);
    let mtime = 0;
    try { mtime = fs.statSync(file).mtimeMs; } catch (e) { return []; }
    const hit = videoSrcCache.get(file);
    if (hit && hit.mtime === mtime) return hit.videos;
    const raw = fs.readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
    const videos = [];
    for (const m of raw.matchAll(/<video\b([^>]*)>([\s\S]*?)<\/video>/gi)) {
      const poster = (m[1].match(/\bposter=["']([^"']+)["']/i) || [])[1];
      const src = (m[2].match(/<source[^>]*\bsrc=["']\s*(?:\{\{\s*['"])?([^'"}\s]+)/i) || m[1].match(/\bsrc=["']([^"']+)["']/i) || [])[1];
      if (src && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src) && !videos.some((v) => v.src === src)) videos.push({ src, poster });
    }
    videoSrcCache.set(file, { mtime, videos });
    return videos;
  };
  // {{ post.relative_path | self_hosted_videos }}: the same list, for video-sitemap.xml
  eleventyConfig.addFilter("self_hosted_videos", (p) => selfHostedVideos(p));

  eleventyConfig.addLiquidTag("seo", function() {
    return {
      parse() {},
      render(ctx) {
        const env = ctx.environments || {};
        const page = env.page || {};
        const url = page.url || "";
        
        // Find matching post/document in siteData to retrieve precomputed title, excerpt, and image
        const siteDoc = url ? (
          (siteData.posts || []).find((p) => p.url === url) ||
          (siteData.personal || []).find((p) => p.url === url) ||
          (siteData.gallery || []).find((p) => p.url === url) ||
          (siteData.video_collections || []).find((p) => p.url === url)
        ) : null;

        const rawTitle = env.title || page.title || (siteDoc && siteDoc.title) || "";
        const title = rawTitle
          ? `${rawTitle} - ${siteData.title}`
          : siteData.title;

        let pageDesc = env.description || page.description || env.head_description;
        if (!pageDesc && siteDoc && siteDoc.description) {
          pageDesc = siteDoc.description;
        }
        if (!pageDesc && siteDoc && siteDoc.clean_excerpt) {
          pageDesc = siteDoc.clean_excerpt;
        }
        if (!pageDesc) {
          pageDesc = env.excerpt || page.excerpt || siteData.description || "";
        }
        const desc = pageDesc.replace(/"/g, "&quot;");
        const canonical = url ? `https://rdjarbeng.com${url}` : "https://rdjarbeng.com/";
        const img = env.image || page.image || (siteDoc && (siteDoc.image || siteDoc.thumbnail)) || env.thumbnail || page.thumbnail || env.vid_thumbnail || siteData.logo;
        const imgUrl = img ? (img.startsWith("http") ? img : `https://rdjarbeng.com${img.startsWith("/") ? "" : "/"}${img}`) : "";

        // Structured data (schema.org JSON-LD). Replaces what jekyll-seo-tag generated before the
        // Eleventy migration: BlogPosting + breadcrumbs on posts, Person on the about page.
        const SITE = "https://rdjarbeng.com";
        const isPost = Boolean(siteDoc) && (siteData.posts || []).includes(siteDoc);
        const isPersonal = Boolean(siteDoc) && (siteData.personal || []).includes(siteDoc);
        const authorPerson = {
          "@type": "Person",
          name: (siteData.author && siteData.author.name) || "Richard Djarbeng",
          url: `${SITE}/about/`,
          image: `${SITE}/assets/images/richard/richard-djarbeng-headshot.jpg`,
          jobTitle: "Research Associate",
          worksFor: { "@type": "Organization", name: "Kigali Collaborative Research Center", address: "Kigali, Rwanda" },
          alumniOf: { "@type": "CollegeOrUniversity", name: "Carnegie Mellon University" },
          knowsAbout: ["Machine learning", "Computer vision", "Internet of Things", "Environmental sensing", "Satellite and climate data"],
          sameAs: (siteData.social && siteData.social.links) || [],
        };
        const graph = [];
        if (isPost || isPersonal) {
          const section = isPost ? { name: "Posts", url: `${SITE}/posts/` } : { name: "Personal", url: `${SITE}/personal/` };
          const info = siteDoc.author_info || {};
          const author = info.is_guest
            ? { "@type": "Person", name: info.display_name, ...(info.url ? { url: SITE + info.url } : {}) }
            : authorPerson;
          const posting = {
            "@type": "BlogPosting",
            "@id": `${canonical}#article`,
            headline: rawTitle,
            description: pageDesc,
            url: canonical,
            mainEntityOfPage: canonical,
            datePublished: siteDoc.iso_date,
            dateModified: env.last_modified_at ? new Date(env.last_modified_at).toISOString() : siteDoc.iso_date,
            author,
            publisher: authorPerson,
            inLanguage: siteData.lang || "en",
          };
          if (imgUrl) posting.image = imgUrl;
          if ((siteDoc.categories || []).length) posting.articleSection = siteDoc.categories;
          if (env.content_type) posting.genre = env.content_type;
          if ((siteDoc.tags || []).length) posting.keywords = siteDoc.tags.join(", ");
          const series = (siteData.series || []).find((sr) => sr.parts.some((part) => part.url === url));
          if (series) {
            posting.position = series.parts.findIndex((part) => part.url === url) + 1;
            posting.isPartOf = { "@type": "CreativeWorkSeries", name: series.name, url: SITE + series.url };
          }
          const abs = (u) => (u.startsWith("http") ? u : `${SITE}${u.startsWith("/") ? "" : "/"}${encodeURI(u)}`);
          const vids = selfHostedVideos(page.inputPath);
          const videoObjects = vids.map((v, i) => ({
            "@type": "VideoObject",
            "@id": `${canonical}#video${vids.length > 1 ? `-${i + 1}` : ""}`,
            name: vids.length > 1 ? `${rawTitle} (video ${i + 1})` : rawTitle,
            description: pageDesc || rawTitle,
            thumbnailUrl: [v.poster ? abs(v.poster) : imgUrl].filter(Boolean),
            uploadDate: siteDoc.iso_date,
            contentUrl: abs(v.src),
            url: canonical,
          })).filter((v) => v.thumbnailUrl.length);
          if (videoObjects.length) posting.video = videoObjects.map((v) => ({ "@id": v["@id"] }));
          graph.push(posting, ...videoObjects, {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: section.name, item: section.url },
              { "@type": "ListItem", position: 3, name: rawTitle, item: canonical },
            ],
          });
        } else if (siteDoc && (siteData.gallery || []).includes(siteDoc)) {
          // Gallery item: VideoObject for videos (eligible for video results), ImageObject otherwise
          const isoDate = new Date(siteDoc.date || Date.now()).toISOString();
          if (siteDoc.type === "video" && imgUrl) {
            const video = {
              "@type": "VideoObject",
              "@id": `${canonical}#video`,
              name: rawTitle,
              description: pageDesc || rawTitle,
              thumbnailUrl: [imgUrl],
              uploadDate: isoDate,
              url: canonical,
            };
            const yt = String(siteDoc.youtube_id || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)?([A-Za-z0-9_-]{11})(?:[?&#].*)?$/);
            if (siteDoc.platform === "youtube" && yt) {
              video.embedUrl = `https://www.youtube.com/embed/${yt[1]}`;
              video.contentUrl = `https://www.youtube.com/watch?v=${yt[1]}`;
            }
            graph.push(video);
          } else if (imgUrl) {
            graph.push({
              "@type": "ImageObject",
              "@id": `${canonical}#image`,
              name: rawTitle,
              description: pageDesc || rawTitle,
              contentUrl: imgUrl,
              url: canonical,
              uploadDate: isoDate,
            });
          }
          const crumbs = [
            { name: "Home", item: `${SITE}/` },
            { name: "Gallery", item: `${SITE}/gallery/` },
          ];
          const galleryCat = (siteData.gallery_categories || []).find((c) =>
            c.slug && siteDoc.category && c.slug === slugify(siteDoc.category));
          if (galleryCat) crumbs.push({ name: galleryCat.title, item: SITE + galleryCat.url });
          crumbs.push({ name: rawTitle, item: canonical });
          graph.push({
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
          });
        } else if (url === "/about/") {
          // Dated role history, so search engines and AI agents get the order of positions right.
          // Keep in sync with the Experience section of about.md.
          const org = (name, address) => ({ "@type": "Organization", name, address });
          graph.push({
            "@type": "ProfilePage",
            "@id": `${canonical}#page`,
            url: canonical,
            dateModified: new Date().toISOString().slice(0, 10),
            mainEntity: {
              ...authorPerson,
              url: canonical,
              worksFor: [
                { "@type": "EmployeeRole", roleName: "Research Associate", startDate: "2026-10",
                  worksFor: org("Kigali Collaborative Research Center", "Kigali, Rwanda") },
                { "@type": "EmployeeRole", roleName: "Research Associate", startDate: "2024-07", endDate: "2025-10",
                  worksFor: org("Carnegie Mellon University Africa", "Kigali, Rwanda") },
                { "@type": "EmployeeRole", roleName: "Research Assistant", startDate: "2024-01", endDate: "2024-05",
                  worksFor: org("Center for Atmospheric Particle Studies, Carnegie Mellon University", "Pittsburgh, PA, USA") },
              ],
              alumniOf: [
                { "@type": "CollegeOrUniversity", name: "Carnegie Mellon University" },
                { "@type": "CollegeOrUniversity", name: "University of Ghana" },
              ],
            },
          });
        } else if (url === "/" || url === "") {
          graph.push({
            "@type": "WebSite",
            "@id": `${SITE}/#website`,
            url: `${SITE}/`,
            name: siteData.title || "Richard Djarbeng",
            description: siteData.description || "",
            publisher: authorPerson,
          }, authorPerson);
        } else {
          // Listing pages: the archives, video collections and series pages
          const parents = [
            [/^\/series\/[^/]+\/$/, "Series", "/series/"],
            [/^\/categories\/[^/]+\/$/, "Categories", "/categories/"],
            [/^\/tags\/[^/]+\/$/, "Tags", "/tags/"],
            [/^\/gallery\/videos\/[^/]+\/$/, "Videos", "/videos/"],
            [/^\/gallery\/[^/]+\/$/, "Gallery", "/gallery/"],
          ];
          const isListing = /^\/(gallery|videos|youtube|posts|personal|series|categories|tags)\//.test(url) ||
            (siteData.video_collections || []).some((v) => v.url === url);
          if (isListing) {
            graph.push({
              "@type": "CollectionPage",
              "@id": `${canonical}#page`,
              name: rawTitle || siteData.title,
              description: pageDesc,
              url: canonical,
              isPartOf: { "@type": "WebSite", name: siteData.title, url: `${SITE}/` },
            });
            const parent = parents.find(([re]) => re.test(url));
            if (parent && rawTitle) {
              graph.push({
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                  { "@type": "ListItem", position: 2, name: parent[1], item: SITE + parent[2] },
                  { "@type": "ListItem", position: 3, name: rawTitle, item: canonical },
                ],
              });
            }
          }
        }
        const jsonLd = graph.length
          ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`
          : "";
        const articleMeta = (isPost || isPersonal)
          ? `<meta property="article:published_time" content="${siteDoc.iso_date}" />` +
            (siteDoc.categories || []).map((c) => `\n<meta property="article:section" content="${String(c).replace(/"/g, "&quot;")}" />`).join("")
          : "";

        let highwireMeta = "";
        if (isPost) {
          const pubDate = siteDoc.iso_date ? siteDoc.iso_date.slice(0, 10).replace(/-/g, "/") : "";
          const authorName = (siteDoc.author_info && siteDoc.author_info.display_name) || (siteData.author && siteData.author.name) || "Richard Djarbeng";
          highwireMeta = `
<!-- Highwire Press / Google Scholar / Zotero Metadata -->
<meta name="citation_title" content="${String(rawTitle).replace(/"/g, "&quot;")}" />
<meta name="citation_author" content="${String(authorName).replace(/"/g, "&quot;")}" />
<meta name="citation_publication_date" content="${pubDate}" />
<meta name="citation_fulltext_html_url" content="${canonical}" />
<meta name="citation_language" content="${siteData.lang || "en"}" />`;
          if (imgUrl) {
            highwireMeta += `\n<meta name="citation_image" content="${imgUrl}" />`;
          }
        }

        const twitterHandle = siteData.twitter ? siteData.twitter.username || "DjarbengRichard" : "DjarbengRichard";
        const twitterCard = siteData.twitter ? siteData.twitter.card || "summary_large_image" : "summary_large_image";

        return `
<!-- SEO & Social Meta Tags -->
<title>${title}</title>
<meta name="generator" content="Eleventy 3.1.6" />
<meta name="description" content="${desc}" />
<link rel="canonical" href="${canonical}" />
${isPost || isPersonal ? `<link rel="alternate" type="text/markdown" href="${canonical}index.md" title="Markdown version" />` : ""}
<link rel="alternate" type="application/feed+json" href="${SITE}/feed.json" title="${siteData.title || "Richard Djarbeng"} (JSON Feed)" />

<!-- OpenGraph / Facebook -->
<meta property="og:type" content="${isPost || isPersonal ? "article" : "website"}" />
${articleMeta}
${highwireMeta}
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:site_name" content="${siteData.title}" />
<meta property="og:locale" content="${siteData.lang || "en"}" />
${imgUrl ? `<meta property="og:image" content="${imgUrl}" />\n<meta property="og:image:alt" content="${title}" />` : ""}

<!-- Twitter / X Cards -->
<meta name="twitter:card" content="${twitterCard}" />
<meta name="twitter:site" content="@${twitterHandle}" />
<meta name="twitter:creator" content="@${twitterHandle}" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${desc}" />
${imgUrl ? `<meta name="twitter:image" content="${imgUrl}" />\n<meta name="twitter:image:alt" content="${title}" />` : ""}
${jsonLd}
`;
      },
    };
  });

  eleventyConfig.addLiquidTag("toc", function() {
    return {
      parse() {},
      render(ctx) {
        const content = ctx.environments.content || "";
        if (!content) return "";
        // Match headings h2-h4
        const headingRegex = /<h([2-4])[^>]*id="([^"]+)"[^>]*>(.*?)<\/h\1>/gi;
        const entries = [];
        let match;
        while ((match = headingRegex.exec(content)) !== null) {
          const level = parseInt(match[1], 10);
          const id = match[2];
          const text = match[3].replace(/<[^>]+>/g, "").trim();
          entries.push({ level, id, text });
        }
        if (entries.length === 0) return "";

        let html = '<ul id="toc" class="section-nav">\n';
        for (const e of entries) {
          html += `  <li class="toc-entry toc-h${e.level}"><a href="#${e.id}">${e.text}</a></li>\n`;
        }
        html += "</ul>";
        return html;
      },
    };
  });

  // 5. Custom Filters
  eleventyConfig.addFilter("relative_url", (url) => url || "");
  eleventyConfig.addFilter("absolute_url", (url) => {
    if (!url) return "https://rdjarbeng.com";
    if (url.startsWith("http")) return url;
    return `https://rdjarbeng.com${url.startsWith("/") ? "" : "/"}${url}`;
  });
  eleventyConfig.addFilter("jsonify", (val) => JSON.stringify(val));
  eleventyConfig.addFilter("slugify", slugify);
  eleventyConfig.addFilter("titleize", titleize);
  eleventyConfig.addFilter("number_of_words", (str) =>
    str ? str.toString().trim().split(/\s+/).length : 0
  );
  eleventyConfig.addFilter("strip_newlines", (str) =>
    str ? str.toString().replace(/[\r\n]+/g, " ") : ""
  );
  eleventyConfig.addFilter("strip_html", (str) =>
    str ? str.toString().replace(/<[^>]+>/g, "") : ""
  );
  eleventyConfig.addFilter("markdownify", (str) =>
    str ? mdLib.render(str.toString()) : ""
  );
  eleventyConfig.addFilter("sort", (input, prop) => {
    if (!input) return [];
    if (Array.isArray(input)) {
      const arr = [...input];
      if (prop) {
        return arr.sort((a, b) => {
          let valA = a && a.data && a.data[prop] !== undefined ? a.data[prop] : a ? a[prop] : undefined;
          let valB = b && b.data && b.data[prop] !== undefined ? b.data[prop] : b ? b[prop] : undefined;
          // Front matter dates arrive as Date when unquoted and as strings when
          // quoted; compare them as timestamps so the two kinds sort together.
          if (prop === "date") {
            const toTime = (v) => (v instanceof Date ? v.getTime() : v == null ? v : Date.parse(v));
            valA = toTime(valA);
            valB = toTime(valB);
            if (Number.isNaN(valA)) valA = undefined;
            if (Number.isNaN(valB)) valB = undefined;
          }
          if (valA instanceof Date) valA = valA.getTime();
          if (valB instanceof Date) valB = valB.getTime();
          if (valA === valB) return 0;
          if (valA === undefined || valA === null) return 1;
          if (valB === undefined || valB === null) return -1;
          if (typeof valA === "string" && typeof valB === "string") return valA.localeCompare(valB);
          return valA > valB ? 1 : -1;
        });
      }
      return arr.sort((a, b) => {
        if (a === b) return 0;
        if (a === undefined || a === null) return 1;
        if (b === undefined || b === null) return -1;
        if (typeof a === "string" && typeof b === "string") return a.localeCompare(b);
        return a > b ? 1 : -1;
      });
    }
    if (typeof input === "object") {
      return Object.entries(input).sort((a, b) => a[0].localeCompare(b[0]));
    }
    return [input];
  });
  eleventyConfig.addFilter("sample", (arr, n = 1) => {
    if (!Array.isArray(arr) || arr.length === 0) return n === 1 ? null : [];
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return n === 1 ? shuffled[0] : shuffled.slice(0, n);
  });
  eleventyConfig.addFilter("where", (arr, key, val) => {
    if (!Array.isArray(arr)) return [];
    return arr.filter((item) => {
      const v = item && item.data ? item.data[key] : item ? item[key] : undefined;
      if (val === undefined) return !!v;
      if (v === val) return true;
      if (typeof v === "string" && typeof val === "string" && v.toLowerCase() === val.toLowerCase()) return true;
      return false;
    });
  });
  // Series box data for one post: {name, url, number, total, parts[], next, prev}, or null
  eleventyConfig.addFilter("seriesNav", (seriesList, seriesName, inputPath) => {
    if (!seriesName || !Array.isArray(seriesList)) return null;
    const s = seriesList.find((x) => x.name.toLowerCase() === seriesName.toString().trim().toLowerCase());
    if (!s) return null;
    const here = path.resolve(inputPath || "");
    const idx = s.parts.findIndex((p) => p.inputPath === here);
    if (idx === -1) return null;
    const parts = s.parts.map((p, i) => ({ ...p, current: i === idx }));
    const next = parts.slice(idx + 1).find((p) => p.card) || null;
    const prev = parts.slice(0, idx).reverse().find((p) => p.card) || null;
    return { name: s.name, url: s.url, number: idx + 1, total: parts.length, parts, next, prev };
  });

  eleventyConfig.addFilter("getPrevPost", function(currentUrl, collection) {
    const list = Array.isArray(collection) ? collection : siteData.posts;
    const cleanUrl = (currentUrl || "").replace(/\/+$/, "") + "/";
    const idx = list.findIndex(p => ((p && p.url) || "").replace(/\/+$/, "") + "/" === cleanUrl);
    if (idx !== -1 && idx + 1 < list.length) {
      return list[idx + 1];
    }
    return null;
  });
  eleventyConfig.addFilter("getNextPost", function(currentUrl, collection) {
    const list = Array.isArray(collection) ? collection : siteData.posts;
    const cleanUrl = (currentUrl || "").replace(/\/+$/, "") + "/";
    const idx = list.findIndex(p => ((p && p.url) || "").replace(/\/+$/, "") + "/" === cleanUrl);
    if (idx !== -1 && idx - 1 >= 0) {
      return list[idx - 1];
    }
    return null;
  });
  const expCache = new Map();
  eleventyConfig.addFilter("where_exp", function(arr, keyOrItem, exp) {
    if (!Array.isArray(arr) || arr.length === 0) return [];
    if (!exp) return arr;

    // Fast-path known hot expressions across templates
    if (exp === "item.title != item_title" || exp === "item.title != page.title") {
      // LiquidJS's context.get takes a path array; a plain string silently
      // returns undefined, which let pages recommend themselves.
      const lookup = (path) => {
        try { return this.context.get(path); } catch (e) { return undefined; }
      };
      let avoid = "";
      let avoidUrl = "";
      if (this && this.context && typeof this.context.get === "function") {
        avoid = lookup(["item_title"]) || lookup(["page", "title"]) || lookup(["title"]) || "";
        avoidUrl = lookup(["page", "url"]) || "";
      }
      return arr.filter((item) => {
        if (!item) return false;
        if (avoidUrl && item.url === avoidUrl) return false;
        return (item.title || (item.data && item.data.title)) !== avoid;
      });
    }
    if (exp === "b.known_for != nil and b.known_for != ''") {
      return arr.filter((b) => b && (b.known_for || (b.data && b.data.known_for)));
    }
    if (exp === "p.image != nil and p.image != ''") {
      return arr.filter((p) => p && (p.image || (p.data && p.data.image)));
    }
    if (exp === "item.type == 'video'") {
      return arr.filter((item) => item && (item.type || (item.data && item.data.type)) === "video");
    }
    if (exp === "item.type != 'video'") {
      return arr.filter((item) => item && (item.type || (item.data && item.data.type)) !== "video");
    }
    if (exp === "item.author != nil and item.author != '' and item.author != 'Richard' and item.author != 'richard'") {
      return arr.filter((item) => {
        const author = item && (item.author || (item.data && item.data.author));
        return author && author !== "Richard" && author !== "richard";
      });
    }

    const cacheKey = `${keyOrItem}:${exp}`;
    let fn = expCache.get(cacheKey);
    if (!fn) {
      try {
        const jsExp = exp
          .replace(/\bnil\b/g, "null")
          .replace(/\band\b/g, "&&")
          .replace(/\bor\b/g, "||");
        fn = new Function(keyOrItem, "page", "context", `try { with(context || {}) { with(${keyOrItem} || {}) { return Boolean(${jsExp}); } } } catch(e) { return false; }`);
        expCache.set(cacheKey, fn);
      } catch (e) {
        return [];
      }
    }
    let ctx = {};
    if (this && this.context) {
      if (typeof this.context.getAll === "function") {
        ctx = this.context.getAll();
      } else {
        const scopes = this.context.scopes || [];
        for (const s of scopes) {
          Object.assign(ctx, s);
        }
      }
    }
    const page = ctx.page || ((this && this.page) ? this.page : {});
    return arr.filter((item) => {
      const target = item && item.data ? { ...item.data, url: item.url, date: item.date } : item;
      return fn(target, page, ctx);
    });
  });

  // 6. Passthrough copies
  eleventyConfig.addPassthroughCopy("assets");
  // Speedlify score web component (npm: speedlify2-score) for the dev-only /review/ and /journey/
  // pages. Copied only under the dev server, so production builds don't ship it.
  if ((process.env.npm_lifecycle_event || "").startsWith("serve:")) {
    eleventyConfig.addPassthroughCopy({ "node_modules/speedlify2-score/speedlify2-score.js": "assets/js/speedlify2-score.js" });
  }
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy("documents");
  eleventyConfig.addPassthroughCopy("favicon.ico");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("google611ac759df8b329b.html");
  eleventyConfig.addPassthroughCopy("c1a71520d5504c3b932e5cce4931df21.txt");

  // Internal links without a trailing slash ("/posts") make GitHub Pages answer
  // with a 301 to "/posts/", and Search Console reports every such link as
  // "Page with redirect". Add the slash to internal page links (paths whose last
  // segment has no file extension) so links go straight to the real URL.
  eleventyConfig.addTransform("trailing-slash-links", function (content) {
    const out = (this.page && this.page.outputPath) || "";
    if (typeof out !== "string" || !out.endsWith(".html")) return content;
    return content.replace(
      /(<a\b[^>]*?\shref=")((?:https:\/\/rdjarbeng\.com)?\/[^"?#\s]*)([?#][^"]*)?"/g,
      (m, pre, p, rest = "") => {
        if (p.endsWith("/") || p.startsWith("//")) return m;
        if (p.slice(p.lastIndexOf("/") + 1).includes(".")) return m;
        return `${pre}${p}/${rest}"`;
      }
    );
  });

  // Responsive images in post bodies: give local raster <img> tags a srcset of resized WebP
  // variants (same resizer and output folder as `thumb`). The original `src` stays as the
  // fallback and the original files are never touched. Skipped by NO_THUMBS=1.
  eleventyConfig.addTransform("responsive-body-images", async function (content) {
    const out = (this.page && this.page.outputPath) || "";
    if (process.env.NO_THUMBS || typeof out !== "string" || !out.endsWith(".html")) return content;
    if (!content.includes("/assets/images/")) return content;
    const outputDir = path.join(eleventyConfig.directories?.output || path.join(__dirname, "_site"), "img", "thumbs");
    const re = /<img\b[^>]*?>/g;
    const tags = [...new Set(content.match(re) || [])];
    for (const tag of tags) {
      if (/\ssrcset=/i.test(tag)) continue;
      const m = tag.match(/\ssrc=(["'])(\/assets\/images\/[^"']+?\.(?:jpe?g|png|webp))\1/i);
      if (!m) continue;
      const file = path.join(__dirname, decodeURIComponent(m[2]));
      if (!fs.existsSync(file)) continue;
      try {
        const meta = await EleventyImage(file, {
          widths: [480, 800, 1200],
          formats: ["webp"],
          outputDir,
          urlPath: "/img/thumbs/",
          sharpWebpOptions: { quality: 82 },
        });
        if (meta.webp.length < 2) continue; // small original: nothing to choose between
        const srcset = meta.webp.map((x) => `${x.url} ${x.width}w`).join(", ");
        const sizes = /\ssizes=/i.test(tag) ? "" : ` sizes="(max-width: 800px) 100vw, 800px"`;
        content = content.split(tag).join(tag.replace(/<img\b/, `<img srcset="${srcset}"${sizes}`));
      } catch (e) {
        console.warn(`[responsive-body-images] ${m[2]}: ${e.message}`);
      }
    }
    return content;
  });

  // 7. Ignores
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("CLAUDE.md");
  eleventyConfig.ignores.add("GEMINI.md");
  eleventyConfig.ignores.add("AGENTS.md");
  eleventyConfig.ignores.add("TODO*.md");
  eleventyConfig.ignores.add("index_old.md");
  eleventyConfig.ignores.add("posts.md.bak");
  eleventyConfig.ignores.add(".replit");
  eleventyConfig.ignores.add(".replit/**");
  eleventyConfig.ignores.add("replit.md");
  eleventyConfig.ignores.add(".github/**");
  eleventyConfig.ignores.add(".vscode/**");
  eleventyConfig.ignores.add(".jekyll-cache/**");
  eleventyConfig.ignores.add(".sass-cache/**");
  eleventyConfig.ignores.add("_plugins/**");
  eleventyConfig.ignores.add("crawls_from_web/**");
  eleventyConfig.ignores.add("misc_files_plans/**");
  eleventyConfig.ignores.add("vendor/**");
  eleventyConfig.ignores.add("scripts/**");
  eleventyConfig.ignores.add(".bundle/**");
  eleventyConfig.ignores.add(".ruby-lsp/**");
  eleventyConfig.ignores.add("node_modules/**");
  eleventyConfig.ignores.add("_sass/**");
  eleventyConfig.ignores.add(".agent/**");
  eleventyConfig.ignores.add(".agents/**");
  eleventyConfig.ignores.add("_site/**");
  eleventyConfig.ignores.add("_site_dev/**");
  eleventyConfig.ignores.add("*.rb");
  eleventyConfig.ignores.add("Gemfile*");
  eleventyConfig.ignores.add("_config*.yml");
  eleventyConfig.ignores.add("*.log");
  eleventyConfig.ignores.add("build_logs_final.txt");
  eleventyConfig.ignores.add("dropdownlists.txt");
  eleventyConfig.ignores.add("kroki_urls.txt");
  eleventyConfig.ignores.add("yt_card_styles.txt");
  // Post history pages read git and the working copy, which slows every rebuild, so they are
  // built only by `npm run start:journey`. Otherwise remove old output so it can't be served stale.
  if (process.env.npm_lifecycle_event !== "serve:11ty:journey") {
    eleventyConfig.ignores.add("journey/**");
    for (const out of ["_site", "_site_dev"]) fs.rmSync(path.join(__dirname, out, "journey"), { recursive: true, force: true });
  }
  eleventyConfig.ignores.add("lighthouse.json");
  eleventyConfig.ignores.add("*.png");

  // 8. Collections & Site Bridge
  // An item's own fields, without what Eleventy merges in from the global data. Never copy
  // `item.data` itself into siteData: it contains `site`, so each rebuild's copy kept the
  // previous rebuild's `site` alive, adding about 150 MB of heap per rebuild under --serve.
  const globalDataKeys = new Set([
    ...fs.readdirSync(path.join(__dirname, "_data")).map((f) => path.parse(f).name),
    "collections", "page", "eleventy", "pkg",
  ]);
  const ownData = (item) =>
    Object.fromEntries(Object.entries(item.data).filter(([key]) => !globalDataKeys.has(key)));

  eleventyConfig.addCollection("posts", (collectionApi) => {
    const posts = collectionApi.getFilteredByGlob("_posts/**/*.md")
      .filter((p) => p.data.published !== false)
      .sort((a, b) => b.date - a.date);
    // Notes added by scripts/writer-note.mjs are for drafts only.
    for (const p of posts) {
      if ((p.rawInput || "").includes("<!-- WRITER NOTE")) {
        console.warn(`[writer-note] ${p.inputPath} is published but still has a writer note. Remove it with: node scripts/writer-note.mjs ${p.inputPath} --remove`);
      }
    }
    return posts;
  });

  eleventyConfig.addCollection("personal", (collectionApi) => {
    return collectionApi.getFilteredByGlob("_personal/**/*.md")
      .filter((p) => p.data.published !== false)
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("gallery", (collectionApi) => {
    return collectionApi.getFilteredByGlob("_gallery/**/*.md")
      .filter((p) => p.data.published !== false)
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("searchable", (collectionApi) => {
    const posts = collectionApi.getFilteredByGlob("_posts/**/*.md").filter((p) => p.data.published !== false);
    const personal = collectionApi.getFilteredByGlob("_personal/**/*.md").filter((p) => p.data.published !== false);
    const gallery = collectionApi.getFilteredByGlob("_gallery/**/*.md").filter((p) => p.data.published !== false);
    return [...posts, ...personal, ...gallery].sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("authors", (collectionApi) => {
    const authors = collectionApi.getFilteredByGlob("_authors/**/*.md");
    siteData.authors = authors.map((a) => ({ ...ownData(a), url: a.url }));
    return authors;
  });

  eleventyConfig.addCollection("video_collections", (collectionApi) => {
    const vids = collectionApi.getFilteredByGlob("_video_collections/**/*.md");
    siteData.video_collections = vids.map((v) => ({
      ...ownData(v),
      slug: v.fileSlug,
      url: v.url
    }));
    return vids;
  });

  eleventyConfig.addCollection("books", (collectionApi) => {
    // site.books comes from _data/site.js, which reads every _books file at load. Overwriting it
    // here from the collection left it empty on incremental dev rebuilds (Enlighten showed no books).
    return collectionApi.getFilteredByGlob("_books/**/*.md");
  });

  eleventyConfig.addCollection("book_categories", (collectionApi) => {
    // site.book_categories comes from _data/site.js (see the books collection above)
    return collectionApi.getFilteredByGlob("_book_categories/**/*.md");
  });

  eleventyConfig.addCollection("gallery_categories", (collectionApi) => {
    const cats = collectionApi.getFilteredByGlob("_gallery_categories/**/*.md");
    siteData.gallery_categories = cats.map((c) => ({ ...ownData(c), url: c.url }));
    return cats;
  });

  eleventyConfig.addCollection("category_info", (collectionApi) => {
    const info = collectionApi.getFilteredByGlob("_category_info/**/*.md");
    siteData.category_info = info.map((c) => ({ ...ownData(c), url: c.url }));
    return info;
  });

  // Series: each file in _series/ defines one; posts opt in with `series` (the series_name)
  // and an optional `series_part`. Drafts are read from disk so they can show as "coming soon".
  // Problems only warn: a post with an unknown series simply renders without the series box.
  eleventyConfig.addCollection("seriesList", (collectionApi) => {
    const byName = new Map();
    for (const def of collectionApi.getFilteredByGlob("_series/**/*.md")) {
      const name = (def.data.series_name || "").toString().trim();
      if (!name) {
        console.warn(`[series] ${def.inputPath} has no series_name; skipped.`);
        continue;
      }
      byName.set(name.toLowerCase(), {
        slug: def.fileSlug,
        name,
        description: def.data.description || "",
        coverImage: def.data.image || "",
        url: `/series/${def.fileSlug}/`,
        parts: [],
      });
    }

    const live = new Map(
      collectionApi.getFilteredByGlob("_posts/**/*.md").map((p) => [path.resolve(p.inputPath), p])
    );
    const postsDir = path.join(__dirname, "_posts");
    for (const file of fs.readdirSync(postsDir)) {
      if (!file.endsWith(".md")) continue;
      const full = path.join(postsDir, file);
      const { data } = matter(fs.readFileSync(full, "utf8"));
      if (!data.series) continue;
      const entry = byName.get(data.series.toString().trim().toLowerCase());
      if (!entry) {
        console.warn(`[series] ${file}: unknown series "${data.series}". Add it in _series/; no series box is shown.`);
        continue;
      }
      const post = live.get(full);
      entry.parts.push({
        title: data.title,
        part: Number(data.series_part) || null,
        date: new Date(data.date || 0),
        url: post ? post.url : null,
        inputPath: full,
        card: post ? (siteData.posts || []).find((p) => p.url === post.url) : null,
      });
    }

    const list = [...byName.values()];
    for (const s of list) {
      s.parts.sort((a, b) => (a.part || Infinity) - (b.part || Infinity) || a.date - b.date);
      const seen = new Set();
      s.parts.forEach((p, i) => {
        if (p.part && seen.has(p.part)) {
          console.warn(`[series] "${s.name}": two posts claim part ${p.part}; ordering by date.`);
        }
        if (p.part) seen.add(p.part);
        p.number = i + 1;
      });
      // For series cards: what a reader can open now, where to start, and when it last grew
      s.published = s.parts.filter((p) => p.card);
      s.firstPart = s.published[0] || null;
      s.updated = s.published.reduce((latest, p) => (p.date > latest ? p.date : latest), new Date(0));
      // Cover: the series' own `image` (set in the CMS), else Part 1's cover
      s.image = s.coverImage || (s.firstPart && s.firstPart.card && s.firstPart.card.image) || "";
    }
    siteData.series = list;
    // Most recently updated first, so new and growing series lead on the homepage and /series/
    return list.sort((a, b) => b.updated - a.updated || a.name.localeCompare(b.name));
  });

  // Categories & Tags collections for archives (paginated in category-archive.liquid and tag-archive.liquid)
  // Every category used by a technical or personal post has a page
  // (siteData.categoryIndex). "" means the value is not a category at all.
  const categoryUrls = new Map(siteData.categoryIndex.map((c) => [c.slug, c.url]));
  eleventyConfig.addFilter("category_url", (cat) => categoryUrls.get(slugify(cat)) || "");

  eleventyConfig.addCollection("categoriesList", () => siteData.categoryIndex);

  // ── Tags ────────────────────────────────────────────────────────────────
  // Every tag is reduced to one key per topic, so "AI", "ai" and "Artificial Intelligence"
  // share a page. Automatic: case, punctuation, plurals and run-together words.
  // Manual: true synonyms in _data/tag_aliases.json (e.g. "ml" -> "machine-learning").
  // Tags with TAG_PAGE_MIN_POSTS or more posts get /tags/<key>/; smaller tags link to the
  // tag view at /tags/?tag=<key> instead of producing hundreds of near-empty pages.
  const TAG_PAGE_MIN_POSTS = 3;
  let tagIndex = null;
  eleventyConfig.on("eleventy.before", () => { tagIndex = null; });

  function buildTagIndex() {
    if (tagIndex) return tagIndex;
    let aliases = {};
    try {
      aliases = JSON.parse(fs.readFileSync(path.join(__dirname, "_data", "tag_aliases.json"), "utf8"));
    } catch (e) {
      console.warn(`[tags] Could not read _data/tag_aliases.json: ${e.message}`);
    }
    // "_distinct": pairs that look alike but are different topics (silences the warning below)
    const distinct = new Set((aliases._distinct || []).map((pair) => [...pair].sort().join("|")));
    aliases = Object.fromEntries(Object.entries(aliases).filter(([k]) => !k.startsWith("_")));
    const docs = [...(siteData.posts || []), ...(siteData.personal || [])];

    // 1. raw slug -> how often each spelling is used
    const rawCounts = new Map();
    const spellings = new Map();
    for (const doc of docs) {
      for (const raw of (doc.tags || [])) {
        const s = slugify(raw);
        if (!s) continue;
        rawCounts.set(s, (rawCounts.get(s) || 0) + 1);
        if (!spellings.has(s)) spellings.set(s, new Map());
        const name = raw.toString().trim();
        spellings.get(s).set(name, (spellings.get(s).get(name) || 0) + 1);
      }
    }

    // 2. raw slug -> key: run-together words, plurals, then manual aliases
    const slugs = [...rawCounts.keys()];
    const byJoined = new Map();
    for (const s of slugs) {
      const joined = s.replace(/-/g, "");
      const prev = byJoined.get(joined);
      // prefer the hyphenated, then the more used spelling ("artificialintelligence" -> "artificial-intelligence")
      if (!prev || (s.includes("-") && !prev.includes("-")) || rawCounts.get(s) > rawCounts.get(prev)) byJoined.set(joined, s);
    }
    const keyOf = new Map();
    const resolve = (s) => {
      let k = byJoined.get(s.replace(/-/g, "")) || s;
      const singular = k.endsWith("ies") ? k.slice(0, -3) + "y" : k.endsWith("s") && !k.endsWith("ss") ? k.slice(0, -1) : null;
      if (singular && rawCounts.has(singular)) k = singular;
      for (let hops = 0; aliases[k] && hops < 5; hops++) k = aliases[k];
      return k;
    };
    for (const s of slugs) keyOf.set(s, resolve(s));
    for (const [from, to] of Object.entries(aliases)) if (!keyOf.has(from)) keyOf.set(from, resolve(to));

    // 3. key -> entry
    const byKey = new Map();
    for (const doc of docs) {
      const seen = new Set();
      for (const raw of (doc.tags || [])) {
        const s = slugify(raw);
        if (!s) continue;
        const key = keyOf.get(s);
        if (seen.has(key)) continue;
        seen.add(key);
        if (!byKey.has(key)) byKey.set(key, { slug: key, posts: [], names: new Map() });
        const entry = byKey.get(key);
        entry.posts.push(doc);
        for (const [name, n] of spellings.get(s)) entry.names.set(name, (entry.names.get(name) || 0) + n);
      }
    }
    for (const entry of byKey.values()) {
      // display the most used spelling, e.g. "AI" over "ai"
      entry.displayName = [...entry.names.entries()].sort((a, b) => b[1] - a[1])[0][0];
      delete entry.names;
      entry.posts.sort((a, b) => new Date(b.date) - new Date(a.date));
      entry.count = entry.posts.length;
      entry.hasPage = entry.count >= TAG_PAGE_MIN_POSTS;
      entry.url = entry.hasPage ? `/tags/${entry.slug}/` : `/tags/?tag=${entry.slug}`;
    }

    // 4. post cards read tags_data[].url, so point those at the right place too
    for (const doc of docs) {
      for (const t of (doc.tags_data || [])) {
        const entry = byKey.get(keyOf.get(slugify(t.name)));
        if (entry) t.url = entry.url;
      }
    }

    // 5. flag likely duplicates that were not merged automatically (one letter apart)
    const keys = [...byKey.keys()].filter((k) => k.length >= 5).sort();
    const close = (a, b) => {
      if (Math.abs(a.length - b.length) > 1) return false;
      let i = 0, j = 0, edits = 0;
      while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; continue; }
        if (++edits > 1) return false;
        if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
      }
      return edits + (a.length - i) + (b.length - j) <= 1;
    };
    for (let x = 0; x < keys.length; x++) {
      for (let y = x + 1; y < keys.length; y++) {
        if (close(keys[x], keys[y]) && !distinct.has(`${keys[x]}|${keys[y]}`)) {
          console.warn(`[tags] "${keys[x]}" and "${keys[y]}" look like the same tag. Add an alias to _data/tag_aliases.json, or list them under "_distinct".`);
        }
      }
    }

    const all = [...byKey.values()].sort((a, b) => a.slug.localeCompare(b.slug));
    tagIndex = { keyOf, byKey, all };
    return tagIndex;
  }

  // Where a tag should link: its own page, or the tag view for small tags
  eleventyConfig.addFilter("tag_url", (raw) => {
    const s = slugify(raw);
    const { keyOf, byKey } = buildTagIndex();
    const entry = byKey.get(keyOf.get(s) || s);
    return entry ? entry.url : `/tags/?tag=${s}`;
  });

  // Every tag (for the /tags/ page and its tag view)
  eleventyConfig.addCollection("allTags", () => buildTagIndex().all);

  // Compact JSON for the /tags/?tag=<key> view: small tags list their posts, big tags their page
  eleventyConfig.addFilter("tag_view_json", () => {
    const { keyOf, all } = buildTagIndex();
    const posts = [];
    const postIndex = new Map();
    const tags = {};
    for (const t of all) {
      if (t.hasPage) {
        tags[t.slug] = { name: t.displayName, page: t.url };
        continue;
      }
      tags[t.slug] = {
        name: t.displayName,
        posts: t.posts.map((p) => {
          if (!postIndex.has(p.url)) {
            postIndex.set(p.url, posts.length);
            posts.push({ t: p.title, u: p.url, e: p.clean_excerpt || "", i: p.image || "", d: p.formatted_date || "" });
          }
          return postIndex.get(p.url);
        }),
      };
    }
    const aliases = {};
    for (const [raw, key] of keyOf) if (raw !== key) aliases[raw] = key;
    return JSON.stringify({ tags, aliases, posts }).replace(/</g, "\\u003c");
  });

  // Tags that get their own archive page (paginated in tag-archive.liquid)
  eleventyConfig.addCollection("tagsList", () => {
    const tags = buildTagIndex().all.filter((t) => t.hasPage);
    // `npm start` and `npm run start:journey` skip the tag archive pages for faster rebuilds;
    // `npm run start:full`, `npm run build` and deploys build them all.
    if (["serve:11ty", "serve:11ty:journey"].includes(process.env.npm_lifecycle_event)) {
      const top = tags.filter((t) => t.count >= 5); // the ones /tags/ shows as rows
      console.log(`[dev] Skipping ${tags.length - top.length} tag pages for faster rebuilds. Use "npm run start:full" to include them.`);
      return top;
    }
    return tags;
  });

  // 9. Post build event (cover-images.txt generation)
  eleventyConfig.on("eleventy.after", async ({ dir }) => {
    const coverImages = new Set();
    const allDocs = [
      ...(siteData.posts || []),
      ...(siteData.personal || []),
      ...(siteData.gallery || []),
    ];
    for (const doc of allDocs) {
      const img = doc.image || (doc.data && doc.data.image);
      const thumb = doc.thumbnail || (doc.data && doc.data.thumbnail);
      if (img && typeof img === "string") {
        coverImages.add(img.replace(/^\//, ""));
      }
      if (thumb && typeof thumb === "string") {
        coverImages.add(thumb.replace(/^\//, ""));
      }
    }
    const outputPath = path.join(dir.output, "cover-images.txt");
    fs.writeFileSync(outputPath, Array.from(coverImages).join("\n") + "\n");
    console.log(`[Cover Images] Wrote ${coverImages.size} image paths to cover-images.txt`);

    // Under --serve, return memory sooner between rebuilds. This cannot free anything still referenced.
    if (typeof global.gc === "function") {
      global.gc();
    }
  });

  // 10. Dev-only review mode (highlight-and-comment overlay and /review/ page).
  // Everything here is switched on only by `eleventy --serve`; a normal build gets devReview=false,
  // the layouts leave out the script tag, review.liquid has no permalink, and the script file is
  // removed from the output after the build.
  const devReview = process.env.ELEVENTY_RUN_MODE === "serve";
  // BUILD_DRAFTS=1 builds unpublished posts at /drafts/<slug>/ for the private phone preview
  // (.github/workflows/drafts-preview.yml). The live deploy never sets it.
  eleventyConfig.addGlobalData("buildDrafts", process.env.BUILD_DRAFTS === "1");
  // Card data for the drafts list pages, newest first: draftPosts for /drafts/ (drafts.liquid) and
  // draftPersonal for /drafts/personal/ (drafts-personal.liquid). Empty in the live build.
  const draftCards = (dir, pre, kind) => {
    if (process.env.BUILD_DRAFTS !== "1" && !devReview) return [];
    const out = [];
    {
      for (const f of fs.readdirSync(path.join(__dirname, dir))) {
        if (!f.endsWith(".md")) continue;
        const { data: fm, content } = matter(fs.readFileSync(path.join(__dirname, dir, f), "utf8"));
        if (fm.published !== false) continue;
        const slug = f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
        const date = fm.date ? new Date(fm.date) : fs.statSync(path.join(__dirname, dir, f)).mtime;
        const text = content.replace(/```[\s\S]*?```/g, " ").replace(/<[^>]+>|!\[[^\]]*\]\([^)]*\)|[#*_>`]|\{%[\s\S]*?%\}/g, " ")
          .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
        const words = text ? text.split(" ").length : 0;
        out.push({
          url: pre + slug + "/", title: fm.title || slug, image: fm.image || "", image_alt: fm.image_alt || "",
          category: kind === "Personal" ? "Personal" : fm.category || "", date, iso_date: date.toISOString(),
          formatted_date: date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
          clean_excerpt: text.slice(0, 220) + (text.length > 220 ? "…" : ""), read_time: Math.max(1, Math.round(words / 200)),
        });
      }
    }
    return out.sort((a, b) => b.date - a.date);
  };
  eleventyConfig.addGlobalData("draftPosts", () => draftCards("_posts", "/drafts/", "Post"));
  eleventyConfig.addGlobalData("draftPersonal", () => draftCards("_personal", "/drafts/personal/", "Personal"));
  eleventyConfig.addGlobalData("devReview", devReview);
  // Review sets: each Claude session lists the files it is working on in review/sets/<id>.json
  // ({title, session, updated, files[]}, written by scripts/review-set.mjs). /review/ shows each set
  // as post cards, so Richard sees only what one session touched. Serve mode only; review/ is git-ignored.
  if (devReview) eleventyConfig.addWatchTarget("./review/sets/");
  eleventyConfig.addGlobalData("reviewSets", () => {
    if (!devReview) return [];
    const dir = path.join(__dirname, "review", "sets");
    if (!fs.existsSync(dir)) return [];
    const card = (file) => {
      const full = path.join(__dirname, file);
      if (!fs.existsSync(full)) return null;
      const { data: fm, content } = matter(fs.readFileSync(full, "utf8"));
      const personal = file.startsWith("_personal/");
      const slug = path.basename(file, ".md").replace(/^\d{4}-\d{2}-\d{2}-/, "");
      const draft = fm.published === false;
      const url = draft ? (personal ? `/drafts/personal/${slug}/` : `/drafts/${slug}/`) : (fm.permalink || (personal ? `/personal/${slug}/` : `/${slug}/`));
      const date = new Date(fm.date || fs.statSync(full).mtime);
      const words = content.replace(/[#>*_`\[\]()!-]/g, " ").split(/\s+/).filter(Boolean);
      return {
        file, url, draft, title: fm.title || slug, image: fm.image || "", image_alt: fm.image_alt || "",
        date, iso_date: date.toISOString(), formatted_date: date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
        categories: fm.category ? [fm.category] : [], category: fm.category,
        clean_excerpt: fm.description || words.slice(0, 30).join(" "), read_time: Math.max(1, Math.round(words.length / 180)),
      };
    };
    return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => {
      try {
        const set = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
        return { id: f.replace(/\.json$/, ""), ...set, cards: (set.files || []).map(card).filter(Boolean) };
      } catch (e) { return null; }
    }).filter(Boolean).sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
  });
  eleventyConfig.addGlobalData("journeyOn", process.env.npm_lifecycle_event === "serve:11ty:journey");
  // Every unpublished post and personal post, for the Drafts list on /review/ (serve mode only)
  eleventyConfig.addGlobalData("reviewDrafts", () => {
    if (!devReview) return [];
    const out = [];
    for (const [dir, pre] of [["_posts", "/drafts/"], ["_personal", "/drafts/personal/"]]) {
      for (const f of fs.readdirSync(path.join(__dirname, dir))) {
        if (!f.endsWith(".md")) continue;
        const fm = matter(fs.readFileSync(path.join(__dirname, dir, f), "utf8")).data;
        if (fm.published !== false) continue;
        const slug = f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
        const mt = fs.statSync(path.join(__dirname, dir, f)).mtime;
        out.push({ file: `${dir}/${f}`, title: fm.title || slug, url: pre + slug + "/", slug, kind: dir === "_posts" ? "post" : "personal", day: mt.toISOString().slice(0, 10) });
      }
    }
    return out.sort((a, b) => b.day.localeCompare(a.day));
  });
  eleventyConfig.addGlobalData("reviewRecent", () => {
    if (!devReview) return [];
    try {
      const { execFileSync } = require("child_process");
      const out = execFileSync(
        "git",
        ["log", "--since=14.days", "--name-only", "--pretty=format:@@%cI|%s", "--", "_posts", "_personal"],
        { cwd: __dirname, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
      );
      const seen = new Map();
      let cur = null;
      for (const line of out.split(/\r?\n/)) {
        if (line.startsWith("@@")) {
          const i = line.indexOf("|");
          cur = { date: line.slice(2, i), subject: line.slice(i + 1) };
        } else if (line.trim() && cur && /\.md$/.test(line) && !seen.has(line)) {
          seen.set(line, cur); // git lists newest commits first, so the first hit is the latest
        }
      }
      const rows = [];
      for (const [file, c] of seen) {
        if (!fs.existsSync(path.join(__dirname, file))) continue;
        const fm = matter(fs.readFileSync(path.join(__dirname, file), "utf8")).data;
        const slug = path.basename(file, ".md").replace(/^\d{4}-\d{2}-\d{2}-/, "");
        const personal = file.startsWith("_personal/");
        const published = fm.published !== false;
        const url = published ? (fm.permalink || (personal ? `/personal/${slug}/` : `/${slug}/`)) : (personal ? `/drafts/personal/${slug}/` : `/drafts/${slug}/`);
        rows.push({
          file,
          kind: personal ? "personal" : "post",
          title: fm.title || slug,
          slug,
          url,
          published,
          date: c.date,
          day: c.date.slice(0, 10),
          subject: c.subject,
        });
      }
      return rows.sort((a, b) => b.date.localeCompare(a.date));
    } catch (e) {
      console.warn(`[review] git log failed: ${e.message}`);
      return [];
    }
  });
  if (!devReview) {
    eleventyConfig.on("eleventy.after", ({ dir }) => {
      fs.rmSync(path.join(dir.output, "assets", "js", "review-mode.js"), { force: true });
      fs.rmSync(path.join(dir.output, "assets", "js", "review-compare.js"), { force: true });
      fs.rmSync(path.join(dir.output, "review"), { recursive: true, force: true });
    });
  }

  return {
    dir: {
      input: ".",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["html", "liquid", "md", "markdown"],
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid",
  };
};
