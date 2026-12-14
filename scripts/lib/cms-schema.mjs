// Checks a post's front matter against the CMS config (admin/config.yml),
// which is the single source of truth for field names and shapes.
// Used by scripts/lint-post.mjs; also runnable on its own:
//   node scripts/lib/cms-schema.mjs <files...>
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const yaml = require("js-yaml");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
let cfgCache = null;

// Front-matter keys the site's templates read but the CMS deliberately doesn't show.
// The CMS keeps unknown keys when it saves (checked in git history, Nov 2026), so these are safe.
//   description: meta description; written by an agent, otherwise generated from the post (head.html)
//   noindex: rare, set by hand on thin pages (head.html)
//   publish_at: date a draft goes live (scripts/publish-scheduled.mjs); removed when it publishes
const SITE_FIELDS = new Set(["description", "noindex", "publish_at"]);

function loadConfig() {
  if (!cfgCache) cfgCache = yaml.load(fs.readFileSync(path.join(ROOT, "admin", "config.yml"), "utf8"));
  return cfgCache;
}

// First collection whose folder matches the file's folder (posts before post_drafts).
function collectionFor(file) {
  const rel = path.relative(ROOT, path.resolve(file)).split(path.sep).join("/");
  const dir = path.posix.dirname(rel);
  return (loadConfig().collections || []).find((c) => c.folder === dir) || null;
}

const isRequired = (f) => f.required !== false && f.widget !== "hidden" && f.widget !== "markdown" && !("default" in f);

function checkFields(fields, data, where, problems) {
  const known = new Map(fields.map((f) => [f.name, f]));
  const blank = (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
  for (const key of Object.keys(data)) {
    // an empty leftover key does no harm, so only flag unknown keys that hold a value
    if (!known.has(key) && !(where === "" && SITE_FIELDS.has(key)) && !blank(data[key])) problems.push(`${where}unknown field '${key}' (not in admin/config.yml)`);
  }
  for (const f of fields) {
    if (f.name === "body") continue;
    const v = data[f.name];
    if (blank(v)) {
      // empty optional fields are fine; only a missing title (or a card's name) is an error
      if (isRequired(f) && f.name === "title" || (where && f.name === "name")) problems.push(`${where}missing required field '${f.name}'`);
      continue;
    }
    if (f.widget === "select" && f.options) {
      const opts = f.options.map((o) => (typeof o === "object" ? o.value : o));
      const vals = f.multiple ? (Array.isArray(v) ? v : [v]) : [v];
      for (const x of vals) if (!opts.includes(x)) problems.push(`${where}'${f.name}' value '${x}' is not one of: ${opts.join(", ")}`);
    }
    if (f.widget === "list" && f.fields) {
      if (!Array.isArray(v)) { problems.push(`${where}'${f.name}' must be a list`); continue; }
      v.forEach((item, i) => {
        if (item && typeof item === "object") checkFields(f.fields, item, `${where}${f.name}[${i}].`, problems);
        else problems.push(`${where}${f.name}[${i}] must be an object with fields ${f.fields.map((s) => s.name).join(", ")}`);
      });
    }
    if (f.widget === "boolean" && typeof v !== "boolean") problems.push(`${where}'${f.name}' must be true or false`);
  }
}

// Returns { collection, problems: string[] }. A YAML syntax error is reported as a problem.
export function checkCmsSchema(file, content) {
  const col = collectionFor(file);
  if (!col) return { collection: null, problems: [] };
  const m = content.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { collection: col.name, problems: ["no front matter block"] };
  let data;
  try {
    data = yaml.load(m[1]) || {};
  } catch (e) {
    return { collection: col.name, problems: [`front matter is not valid YAML: ${e.message.split("\n")[0]}`] };
  }
  const problems = [];
  checkFields(col.fields || [], data, "", problems);
  return { collection: col.name, problems };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"))) {
  let bad = 0;
  for (const f of process.argv.slice(2)) {
    const { problems } = checkCmsSchema(f, fs.readFileSync(f, "utf8"));
    if (problems.length) { bad++; console.log(`${f}\n  - ${problems.join("\n  - ")}`); }
  }
  console.log(`${bad} of ${process.argv.length - 2} files fail the CMS schema`);
  process.exit(bad ? 1 : 0);
}
