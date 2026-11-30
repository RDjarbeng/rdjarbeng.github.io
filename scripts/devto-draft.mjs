#!/usr/bin/env node
// Upload a blog post to dev.to as an UNPUBLISHED draft with canonical_url pointing at rdjarbeng.com.
// Usage: node scripts/devto-draft.mjs <_posts/file.md> [--dry-run] [--force-update-published]
// Key: DEVTO_API_KEY, else ~/.config/devto/dev-to-key-rdjarbeng.txt. Never printed. See scripts/devto-draft.md.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const matter = require("gray-matter");

const SITE = "https://rdjarbeng.com";
const API = "https://dev.to/api";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const forcePublished = args.includes("--force-update-published");
const file = args.find((a) => !a.startsWith("--"));
if (!file) {
  console.error("Usage: node scripts/devto-draft.mjs <post.md> [--dry-run] [--force-update-published]");
  process.exit(1);
}

// Same slug rule as _data/site.js: file name minus the date prefix, or front-matter permalink.
function postUrl(filePath) {
  const fm = matter(fs.readFileSync(filePath, "utf8")).data;
  const slug = path.basename(filePath, ".md").replace(/^\d{4}-\d{2}-\d{2}-/, "");
  return SITE + (fm.permalink || `/${slug}/`);
}

const abs = (u) => (/^\//.test(u) && !u.startsWith("//") ? SITE + u : u);

const raw = fs.readFileSync(file, "utf8");
const { data: postFm, content: postBody } = matter(raw);
// --body-file=<adapted.md>: upload an adapted version. Its body replaces the post's; its front matter
// may override title, description and tags. canonical_url and the cover still come from the post.
const bodyArg = args.find((a) => a.startsWith("--body-file="));
const adapted = bodyArg ? matter(fs.readFileSync(bodyArg.slice(12), "utf8")) : null;
const fm = adapted ? { ...postFm, ...Object.fromEntries(["title", "description", "tags"].filter((k) => adapted.data[k]).map((k) => [k, adapted.data[k]])) } : postFm;
const content = adapted ? adapted.content : postBody;
if (adapted) delete fm.key_points; // the adaptation decides what goes at the top
const canonical = postUrl(file);
const unconverted = [];

// Rewrite outside fenced code blocks only; code samples may legitimately show {% %}.
function rewrite(text) {
  // {% post_url 2025-10-09-slug %} -> absolute post URL
  text = text.replace(/\{%-?\s*post_url\s+([\w-]+)\s*-?%\}/g, (m, name) => {
    const p = path.join(path.dirname(file), name + ".md");
    if (fs.existsSync(p)) return postUrl(p);
    unconverted.push(`${m} (post not found)`);
    return SITE + "/" + name.replace(/^\d{4}-\d{2}-\d{2}-/, "") + "/";
  });
  // {% raw %} / {% endraw %} wrappers: drop the tags, keep the content
  text = text.replace(/\{%-?\s*(end)?raw\s*-?%\}/g, "");
  // Any other Liquid/Nunjucks tag or output dev.to would misread as its own liquid tags
  text = text.replace(/\{%-?[\s\S]*?-?%\}|\{\{[\s\S]*?\}\}/g, (m) => {
    unconverted.push(m.replace(/\s+/g, " ").slice(0, 80));
    return "";
  });
  // <picture> (dev.to drops <source>): keep the <img> only, as a Markdown image
  text = text.replace(/<picture>[\s\S]*?(<img[^>]*>)[\s\S]*?<\/picture>/g, (m, img) => {
    const src = (img.match(/src=["']([^"']+)/) || [])[1] || "";
    const alt = ((img.match(/alt="([^"]*)"/) || [])[1] || "").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    return `![${alt.replace(/[\[\]]/g, "")}](${src})`;
  });
  // Markdown links/images: ](/path)
  text = text.replace(/\]\((\/[^)\s]*)/g, (m, u) => "](" + abs(u));
  // HTML src/href="/path"
  text = text.replace(/\b(src|href)=(["'])(\/[^"']*)\2/g, (m, a, q, u) => `${a}=${q}${abs(u)}${q}`);
  // Reference-style link definitions: [id]: /path
  text = text.replace(/^(\s*\[[^\]]+\]:\s*)(\/\S+)/gm, (m, pre, u) => pre + abs(u));
  return text;
}

// Code (fenced blocks and inline spans) is kept as is; if it shows {% %} or {{ }}, wrap it in
// {% raw %} so dev.to's own Liquid parser doesn't choke on it.
const src = content.replace(/\{%-?\s*(end)?raw\s*-?%\}/g, "");
const parts = src.split(/(^```[\s\S]*?^```[ \t]*$|^~~~[\s\S]*?^~~~[ \t]*$|`[^`\n]+`)/m);
const guard = (code) => (/\{%|\{\{/.test(code) ? (code.startsWith("`") && !code.startsWith("```") ? `{% raw %}${code}{% endraw %}` : `{% raw %}\n${code}\n{% endraw %}`) : code);
let body = parts.map((p, i) => (i % 2 ? guard(p) : rewrite(p))).join("");
// dev.to shows main_image above the title, so drop the same cover from the body.
if (fm.image) {
  const cover = abs(String(fm.image)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  body = body.replace(new RegExp(`^!\\[[^\\]]*\\]\\(${cover}(\\s+"[^"]*")?\\)[ \\t]*$`, "m"), "");
}
// key_points only render in the site's layout; put them at the top so they aren't lost.
if (Array.isArray(fm.key_points) && fm.key_points.length) {
  body = "**Key points**\n\n" + fm.key_points.map((k) => `- ${k}`).join("\n") + "\n\n" + body;
}
const dropped = Object.keys(fm).filter((k) => ["card_items", "faq", "steps"].includes(k));
if (dropped.length) unconverted.push(`front matter not carried over: ${dropped.join(", ")}`);
body = body.replace(/\n{3,}/g, "\n\n").trim() + "\n";

// Tags: dev.to wants up to 4, lowercase alphanumeric only.
// --tags a,b,c overrides; otherwise category first, then the post's tags.
const tagArg = args.find((a) => a.startsWith("--tags="));
const srcTags = tagArg ? tagArg.slice(7).split(",") : [].concat(fm.category || [], fm.categories || [], fm.tags || []);
const tags = [...new Set(srcTags.map((t) => String(t).toLowerCase().replace(/[^a-z0-9]/g, "")).filter(Boolean))].slice(0, 4);

function firstParagraph(md) {
  const para = md.split(/\n\s*\n/).map((s) => s.trim()).find((s) => s && !/^(#|!\[|<|\||```|>|-|\*|\d+\.)/.test(s)) || "";
  return para.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ");
}
let description = String(fm.description || fm.excerpt || fm.summary || firstParagraph(body));
if (description.length > 250) description = description.slice(0, 247).replace(/\s+\S*$/, "") + "...";

const article = {
  title: String(fm.title || "").trim(),
  published: false,
  body_markdown: body,
  canonical_url: canonical,
  tags,
  description,
};
if (fm.image) article.main_image = abs(String(fm.image));
if (fm.series) article.series = String(fm.series);
if (!article.title) {
  console.error("Post has no title in front matter.");
  process.exit(1);
}

function readKey() {
  if (process.env.DEVTO_API_KEY) return process.env.DEVTO_API_KEY.trim();
  const p = path.join(os.homedir(), ".config", "devto", "dev-to-key-rdjarbeng.txt");
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8").trim() : "";
}

function report() {
  if (unconverted.length) {
    console.error(`\nRemoved ${unconverted.length} template tag(s) dev.to can't render (check the draft):`);
    for (const u of unconverted) console.error("  - " + u);
  }
}

if (dryRun) {
  console.log(JSON.stringify({ headers: { "api-key": "[REDACTED]" }, article }, null, 2));
  report();
  process.exit(0);
}

const key = readKey();
if (!key) {
  console.error("No dev.to API key: set DEVTO_API_KEY or create ~/.config/devto/dev-to-key-rdjarbeng.txt.");
  process.exit(1);
}
const headers = { "api-key": key, "Content-Type": "application/json", Accept: "application/vnd.forem.api-v1+json" };

async function call(method, url, payload) {
  const res = await fetch(API + url, { method, headers, body: payload ? JSON.stringify(payload) : undefined });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${url} -> ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}

const norm = (s) => String(s || "").toLowerCase().replace(/\/+$/, "").trim();
let existing = null;
for (let page = 1; page < 50 && !existing; page++) {
  const list = await call("GET", `/articles/me/all?per_page=1000&page=${page}`);
  existing = list.find((a) => (a.canonical_url && norm(a.canonical_url) === norm(canonical)) || norm(a.title) === norm(article.title));
  if (list.length < 1000) break;
}

let result;
if (existing) {
  if (existing.published && !forcePublished) {
    console.error(`Already published on dev.to: ${existing.url}\nNot touching it. Pass --force-update-published to update it.`);
    process.exit(2);
  }
  const payload = { ...article };
  if (existing.published) delete payload.published; // never flip a live post back to draft silently, never publish
  result = await call("PUT", `/articles/${existing.id}`, { article: payload });
  console.error(`Updated existing article ${existing.id}.`);
} else {
  result = await call("POST", "/articles", { article });
  console.error(`Created draft ${result.id}.`);
}
report();
const editPath = result.path || (result.url ? new URL(result.url).pathname : `/${result.user?.username}/${result.slug}`);
console.log(`https://dev.to${editPath}/edit`);
