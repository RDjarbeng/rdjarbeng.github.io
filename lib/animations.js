// {% animation "rain" %}: an animated line drawing that follows the light/dark theme.
// Options, in any order: a size ("small", "medium", "large" or a width such as "260px" or "50%")
// and a description for screen readers. {% animation "rain", "small", "Rain over Kigali" %}
// "inline" makes it text-sized, to sit inside a sentence: ...it rained. {% animation "rain", "inline" %}
// The drawing is assets/animations/<name>.svg, so a new animation is just a new .svg file there.
// Shared colours and speeds: assets/animations/shared.css. Start on scroll: play.js.
const fs = require("fs");
const path = require("path");

// Gallery sections whose drawing has a different file name. "" means no drawing.
const GALLERY = {
  "artemis-ii-astronauts": "astronaut",
  "artemis-ii-launch": "launch",
  "artemis-ii-splashdown-and-return": "splashdown",
  "journey-to-the-moon": "moon-journey",
  "nasa-apod": "apod",
  "from-movies-and-animation": "movies",
  "ai-generations": "generative-ai",
  external: "iconic-images",
  youtube: "videos",
  twitter: "videos",
  instagram: "videos",
  tiktok: "videos",
};

// Tags whose drawing has a different file name. People get generic figures.
const TAGS = {
  "artificial-intelligence": "ai",
  google: "search",
  spacex: "rocket",
  nvidia: "gpu",
  fintech: "money-fintech",
  research: "research-learning",
  "hugging-face": "models",
  "elon-musk": "person",
  "andrew-ng": "teacher",
};

const SIZES = { small: "96px", medium: "180px", large: "320px" };

const dir = path.join(__dirname, "..", "assets", "animations");
const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

module.exports = function registerAnimations(eleventyConfig) {
  // {{ slug | animation_for }} for categories, "gallery", "tag" or "series": the drawing's name, or "" if none.
  eleventyConfig.addFilter("animation_for", (slug, kind) => {
    let name = String(slug || "");
    if (kind === "gallery") {
      name = name.split("/")[0]; // videos/<genre> and <section>/<folder> use the section's drawing
      name = GALLERY[name] ?? name;
    }
    if (kind === "tag") name = TAGS[name] || name;
    if (kind === "series") name = `series-${name}`;
    return /^[a-z0-9-]+$/.test(name) && fs.existsSync(path.join(dir, `${name}.svg`)) ? name : "";
  });

  // An empty label ("") marks a drawing as decoration beside a heading that already names it.
  eleventyConfig.addShortcode("animation", (name, ...options) => {
    let width = "";
    let label;
    let inline = false;
    for (const option of options) {
      const text = String(option).trim();
      if (text === "inline") inline = true;
      else if (SIZES[text] || /^\d+(px|%|rem)$/.test(text)) width = SIZES[text] || text;
      else label = text;
    }
    const style = width ? ` style="width:${width};max-width:100%"` : "";
    const file = path.join(dir, `${name}.svg`);
    if (!/^[a-z0-9-]+$/.test(name) || !fs.existsSync(file)) {
      throw new Error(`animation "${name}": no such file in assets/animations/`);
    }
    // No blank lines: markdown would end the HTML block and print the rest as code.
    const svg = fs.readFileSync(file, "utf8").replace(/\r?\n\s*(?=\r?\n)/g, "").trim();
    const tag = inline ? "span" : "figure"; // a figure would end the paragraph it sits in
    const cls = `anim anim--${name}${inline ? " anim--inline" : ""}`;
    const html = [
      label === ""
        ? `<${tag} class="${cls}" aria-hidden="true"${style}>`
        : `<${tag} class="${cls}" role="img" aria-label="${escape(label || name)}"${style}>`,
      svg,
      `</${tag}><link rel="stylesheet" href="/assets/animations/shared.css"><script src="/assets/animations/play.js" defer></script>`,
    ].join("\n");
    return inline ? html.replace(/\s*\r?\n\s*/g, " ") : html;
  });
};
