#!/usr/bin/env node
/**
 * Post Quality Linter & Scorecard for rdjarbeng.com
 *
 * Verifies post frontmatter, cover image presence/placement, punctuation rules
 * (zero em dashes, zero en dashes, zero spaced hyphens), AI slop patterns (humanizer),
 * and citation integrity.
 *
 * Usage:
 *   node scripts/lint-post.mjs [file...] [--fetch] [--strict]
 *
 * Exit code 0 on PASS (Score >= 90 with 0 critical errors).
 * Exit code 1 on FAIL.
 */

import fs from "node:fs";
import path from "node:path";
import { checkCmsSchema } from "./lib/cms-schema.mjs";
import { checkProse } from "./lib/style-rules.mjs";

const args = process.argv.slice(2);
const doFetch = args.includes("--fetch");
const strict = args.includes("--strict");
let files = args.filter((a) => !a.startsWith("--"));

if (!files.length) {
  // Default to recently modified posts in git or _posts directory
  try {
    const { execFileSync } = await import("node:child_process");
    const diff = execFileSync("git", ["diff", "--name-only", "HEAD", "--", "_posts"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    files = diff.split("\n").filter((f) => f.endsWith(".md"));
  } catch {
    // Fallback: check all posts
  }
}

if (!files.length) {
  console.log("No posts specified or changed. Usage: node scripts/lint-post.mjs <path-to-post.md>");
  process.exit(0);
}

// Banned words & AI vocabulary from humanizer §7 & §1
const AI_BUZZWORDS = [
  { word: "the one that bites", weight: 5, hint: "Manufactured drama; say what the problem is (Richard, 2026-11-30)" },
  { word: "here's the kicker", weight: 5, hint: "Manufactured drama; say the point plainly" },
  { word: "here's the thing", weight: 5, hint: "Manufactured drama; say the point plainly" },
  { word: "testament", weight: 8, hint: "Copula avoidance / inflated significance (Humanizer §1, §7)" },
  { word: "pivotal", weight: 8, hint: "Overused AI vocabulary (Humanizer §7)" },
  { word: "delve", weight: 10, hint: "High-frequency AI vocabulary (Humanizer §7)" },
  { word: "stands as", weight: 8, hint: "Copula avoidance; use 'is' or rewrite (Humanizer §8)" },
  { word: "serves as", weight: 8, hint: "Copula avoidance; use 'is' or rewrite (Humanizer §8)" },
  { word: "underscores", weight: 6, hint: "Superficial emphasis / AI vocabulary (Humanizer §1, §7)" },
  { word: "deeply rooted", weight: 6, hint: "Inflated metaphor (Humanizer §1)" },
  { word: "vocal point", weight: 6, hint: "Overused AI cliché" },
  { word: "focal point", weight: 6, hint: "Overused AI cliché (Humanizer §1)" },
  { word: "evolving landscape", weight: 8, hint: "Abstract landscape cliché (Humanizer §1, §7)" },
  { word: "groundbreaking", weight: 8, hint: "Promotional puffery (Humanizer §4)" },
  { word: "nestled in", weight: 8, hint: "Promotional stock phrase (Humanizer §4)" },
  { word: "bustling", weight: 6, hint: "Promotional stock phrase (Humanizer §4)" },
];

// Clickbait / AI heading clichés (§17, §27, §28, §32)
const AI_HEADING_PATTERNS = [
  { pattern: /^##\s+doing the math/i, hint: "AI tutorial cliché 'Doing the math' (Humanizer §27, §28)" },
  { pattern: /^##\s+the irony of/i, hint: "Aphorism / manufactured punchline (Humanizer §25, §32)" },
  { pattern: /^##\s+at its core/i, hint: "Persuasive authority trope (Humanizer §27)" },
  { pattern: /^##\s+challenges and (the )?future/i, hint: "Formulaic outline section (Humanizer §6)" },
  { pattern: /^##\s+here'?s what you need to know/i, hint: "Signposting tutorial cliché (Humanizer §28)" },
];

function checkPost(file) {
  if (!fs.existsSync(file)) {
    return { file, error: `File not found: ${file}`, pass: false, score: 0 };
  }

  // git on Windows checks files out with CRLF; normalise so the front matter regex matches
  const content = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const issues = [];
  const warnings = [];
  let score = 100;

  // 1. Frontmatter parsing
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!fmMatch) {
    return {
      file,
      error: "Missing or malformed YAML frontmatter",
      pass: false,
      score: 0,
      issues: [{ rule: "Frontmatter", message: "Missing --- delimiters", severity: "CRITICAL" }],
    };
  }

  const fmLines = fmMatch[1].split("\n");
  const fm = {};
  let currentKey = null;

  for (const line of fmLines) {
    const keyMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (keyMatch) {
      currentKey = keyMatch[1];
      let val = keyMatch[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      fm[currentKey] = val;
    } else if (currentKey && /^\s*-\s+/.test(line)) {
      if (typeof fm[currentKey] === "string" && !fm[currentKey]) {
        fm[currentKey] = [];
      }
      if (Array.isArray(fm[currentKey])) {
        fm[currentKey].push(line.replace(/^\s*-\s+/, "").trim());
      }
    }
  }

  const body = content.slice(fmMatch[0].length);
  const bodyLines = body.split("\n");

  // Check required frontmatter fields
  const requiredFields = ["title", "date", "published", "author", "category", "tags", "image", "image_alt"];
  for (const field of requiredFields) {
    const val = fm[field];
    const isMissing =
      val === undefined ||
      val === null ||
      (typeof val === "string" && val.trim() === "") ||
      (Array.isArray(val) && val.length === 0);

    if (isMissing && field === "published") {
      // The site treats a post with no `published` field as published
      warnings.push({ rule: "Frontmatter", message: "No 'published' field (treated as published)", penalty: 0 });
    } else if (isMissing) {
      issues.push({
        rule: "Frontmatter",
        message: `Missing required field '${field}'`,
        severity: "CRITICAL",
        penalty: 15,
      });
    }
  }

  // Title colon check: if title has a colon, it must be quoted in raw frontmatter
  for (const line of fmLines) {
    if (line.startsWith("title:")) {
      const rawTitle = line.slice(6).trim();
      if (rawTitle.includes(":") && !rawTitle.startsWith('"') && !rawTitle.startsWith("'")) {
        issues.push({
          rule: "YAML Syntax",
          message: "Title contains a colon (':') but is not enclosed in double quotes.",
          severity: "CRITICAL",
          penalty: 15,
        });
      }
    }
  }

  // Category capitalization
  if (fm.category && /^[a-z]/.test(fm.category)) {
    issues.push({
      rule: "Category",
      message: `Category '${fm.category}' must be capitalized (e.g. '${fm.category.charAt(0).toUpperCase() + fm.category.slice(1)}')`,
      severity: "CRITICAL",
      penalty: 10,
    });
  }

  // 2. Cover image validation
  // Posts dated before the cover rules (2026-11-20) keep their old cover paths and formats:
  // those findings become warnings, so the linter only fails on what matters for them.
  const legacyCover = fm.date && new Date(String(fm.date).replace(/["']/g, "")) < new Date("2026-11-20");
  const coverIssue = (i) => (legacyCover ? warnings.push({ rule: i.rule, message: i.message + " (older post: warning only)", penalty: 0 }) : issues.push(i));
  if (fm.image) {
    if (!fm.image.startsWith("/assets/images/posts/covers/")) {
      coverIssue({
        rule: "Cover Image",
        message: `Image path '${fm.image}' must start with '/assets/images/posts/covers/'`,
        severity: "CRITICAL",
        penalty: 15,
      });
    }
    if (!fm.image.endsWith(".jpg")) {
      coverIssue({
        rule: "Cover Image",
        message: `Cover image '${fm.image}' must have a '.jpg' extension to avoid preview bugs.`,
        severity: "CRITICAL",
        penalty: 15,
      });
    }

    const diskPath = path.join(process.cwd(), fm.image.replace(/^\//, ""));
    if (!fs.existsSync(diskPath)) {
      issues.push({
        rule: "Cover Image Disk",
        message: `Cover image file does not exist on disk: ${diskPath}`,
        severity: "CRITICAL",
        penalty: 25,
      });
    } else {
      const stats = fs.statSync(diskPath);
      if (stats.size === 0) {
        issues.push({
          rule: "Cover Image Disk",
          message: `Cover image is empty (0 bytes): ${diskPath}`,
          severity: "CRITICAL",
          penalty: 25,
        });
      } else if (stats.size > 350 * 1024) {
        warnings.push({
          rule: "Cover Image Size",
          message: `Cover image is ${(stats.size / 1024).toFixed(0)} KB (exceeds recommended 300 KB target).`,
          penalty: 5,
        });
      }
    }

    // Check that cover image is embedded in the body after the first paragraph
    const bodyParagraphs = body.split(/\n\s*\n/).filter((p) => p.trim() && !p.trim().startsWith("#"));
    const imageEmbedPattern = new RegExp(`!\\[[^\\]]*\\]\\(${fm.image}(?:\\s+"[^"]*")?\\)`);
    if (!imageEmbedPattern.test(body)) {
      coverIssue({
        rule: "Cover Image Embed",
        message: "Cover image is not embedded in the post body right after paragraph 1.",
        severity: "CRITICAL",
        penalty: 15,
      });
    }
  }

  // 3. Punctuation checks (Zero tolerance)
  // Code is code: spaced hyphens ('a - b') and file trees in code blocks or `inline code` are fine.
  let inCode = false;
  bodyLines.forEach((line, idx) => {
    const lineNum = fmMatch[0].split("\n").length + idx;
    const fence = /^\s*(```|~~~)/.test(line);
    if (fence) inCode = !inCode;
    const prose = inCode || fence ? "" : line.replace(/`[^`]*`/g, "``");

    // Em dash check (— \u2014)
    if (line.includes("\u2014") || line.includes("—")) {
      issues.push({
        line: lineNum,
        rule: "Banned Punctuation",
        message: "Em dash (—) detected. Cut it: use a comma, period, colon, or restructure (Writing Style §1).",
        severity: "CRITICAL",
        penalty: 15,
      });
    }

    // En dash check (– \u2013)
    if (line.includes("\u2013") || line.includes("–")) {
      issues.push({
        line: lineNum,
        rule: "Banned Punctuation",
        message: "En dash (–) detected. Cut it: write natural text or ranges like '10 to 14' (Writing Style §1).",
        severity: "CRITICAL",
        penalty: 10,
      });
    }

    // Spaced hyphen as dash substitute: " word - word "
    if (/[^\s-]\s+-\s+[^\s-]/.test(prose)) {
      // Ignore markdown math or table lines
      if (!line.trim().startsWith("|") && !line.includes("$$") && !/^(>\s*)+[-*]\s/.test(line.trim())) {
        issues.push({
          line: lineNum,
          rule: "Banned Punctuation",
          message: "Spaced hyphen (' - ') used as dash substitute. Use natural punctuation (Writing Style §1).",
          severity: "CRITICAL",
          penalty: 10,
        });
      }
    }

    // Decorative ASCII diagrams (boxes / tree diagrams)
    if (/[┌┐└┘├┤┬┴┼│─═║]/.test(prose) || /^\s*\+[-=+]{6,}\+\s*$/.test(prose)) {
      issues.push({
        line: lineNum,
        rule: "ASCII Diagram",
        message: "Decorative ASCII box / tree diagram detected. Use a Markdown table or real SVG diagram.",
        severity: "CRITICAL",
        penalty: 15,
      });
    }

    // Inline math uses single dollars: $x$. Double dollars render only as display maths on
    // their own line, so $$x$$ in the middle of a sentence shows as raw text.
    const trimmed = line.trim();
    const displayLine = /^(>\s*)?\$\$[\s\S]*\$\$$/.test(trimmed) || /^(>\s*)?\$\$$/.test(trimmed);
    const inlineDouble = !displayLine && line.match(/\$\$([^$]+)\$\$/);
    if (inlineDouble) {
      issues.push({
        line: lineNum,
        rule: "KaTeX Math",
        message: `Inline double-dollar math '$$${inlineDouble[1]}$$' detected. Use single dollars '$math$' inside a sentence; keep '$$' for display maths on its own line.`,
        severity: "HIGH",
        penalty: 10,
      });
    }

    // Direct questions aimed at the reader
    if (
      /^(What do you think|Can you|Do you|Ever wonder|Have you ever|Why not)\b/i.test(line.trim()) &&
      line.trim().endsWith("?")
    ) {
      warnings.push({
        line: lineNum,
        rule: "Reader Interrogation",
        message: `Rhetorical question aimed at reader: '${line.trim()}'. Make declarative statements instead (Writing Style §2).`,
        penalty: 5,
      });
    }
  });

  // 4. Humanizer & AI slop patterns
  let inFence = false;
  bodyLines.forEach((line, idx) => {
    const lineNum = fmMatch[0].split("\n").length + idx;
    if (/^\s*```/.test(line)) inFence = !inFence;
    const lower = line.toLowerCase();

    // Buzzword checks
    for (const b of AI_BUZZWORDS) {
      if (lower.includes(b.word)) {
        warnings.push({
          line: lineNum,
          rule: "AI Buzzword",
          message: `High-frequency AI term '${b.word}' found: ${b.hint}`,
          penalty: b.weight,
        });
      }
    }

    // Heading checks (§17: Title Case in headings, and AI clichés)
    if (/^##+\s+/.test(line)) {
      for (const h of AI_HEADING_PATTERNS) {
        if (h.pattern.test(line)) {
          warnings.push({
            line: lineNum,
            rule: "AI Heading Cliché",
            message: `Heading matches cliché: ${h.hint}`,
            penalty: 10,
          });
        }
      }

      // Check for Title Case in headings (capitalized minor words)
      const words = line.replace(/^##+\s+/, "").split(/\s+/);
      const titleCasedWords = words.filter((w) => /^[A-Z][a-z]{3,}$/.test(w));
      if (words.length >= 4 && titleCasedWords.length / words.length > 0.75) {
        // High density of Title Case words
        warnings.push({
          line: lineNum,
          rule: "Heading Title Case",
          message: `Heading '${line.trim()}' appears to be in Title Case. Headings should be in sentence case (Humanizer §17).`,
          penalty: 5,
        });
      }
    }

    // Negative parallelisms ("not only... but", "it is not that... it is that")
    // Also "This isn't just X; it's Y", "He didn't just X; he Y", "not merely X, but Y"
    if (/\bnot only\b[\s\S]*?\bbut (also)?\b/i.test(line) || /\bit('s| is) not (about|just)[\s\S]*?\bit('s| is)\b/i.test(line) ||
        /\b(isn't|is not|aren't|are not|wasn't|was not|doesn't|don't|didn't) (just|merely|simply)\b/i.test(line) ||
        /\bnot (just|merely) (a|an|about)\b[^.]*[;,]\s*(it|they|but|he|she)\b/i.test(line)) {
      warnings.push({
        line: lineNum,
        rule: "Negative Parallelism",
        message: "Negative parallelism ('isn't just X, it's Y', 'not only... but', 'it's not about... it's about') detected (Humanizer §9).",
        penalty: 6,
      });
    }

    // Bare "Not X, Y" contrast opening a sentence: "Not a vague preference, a hard rule."
    // Same move as the negative parallelism above, shorter. Richard, 2026-11-30: just say what
    // it was ("a strict rule: ..."). The trailing form ("a model estimate, not a monitor
    // reading") is often a real clarification, so it's left to the draft-judge.
    const prose = !inFence && !/^\s*(#|\||<|-\s|\*\s|\d+\.\s|>)/.test(line);
    if (prose && /(^|[.!?]\s+)Not (a|an|the|just|some|my|your|one|really)\b[^.!?;:]{2,60},\s*(but\s+)?(a|an|the|just|one|my|your)\b[^.!?]{1,60}[.:!]/.test(line)) {
      warnings.push({
        line: lineNum,
        rule: "Not-X-But-Y Fragment",
        message: "'Not X, (but) Y' contrast (e.g. 'Not a vague preference, a hard rule.'). State what it is plainly instead of correcting a claim nobody made (Humanizer §9).",
        penalty: 6,
      });
    }

    // Negation then a short correcting sentence, in headings too: "The agent doesn't remember.
    // It rereads." / "It didn't forget. I never wrote it down." / "It doesn't belong in the chat.
    // It belongs in the file." Richard, 2026-11-30: state the point plainly instead.
    if (!inFence && !/^\s*(\||<)/.test(line)) {
      const re = /([^.!?]*\b(doesn't|does not|didn't|did not|isn't|is not|wasn't|was not|don't|do not|can't|cannot|won't|never)\b[^.!?]{0,80}[.!])\s+((It|It's|They|This|That|I|We|You|He|She)\b[^.!?]{1,45}[.!])/g;
      for (const m of line.matchAll(re)) {
        if (m[3].trim().split(/\s+/).length <= 7) {
          warnings.push({
            line: lineNum,
            rule: "Negation Punchline",
            message: `'${(m[1].trim() + " " + m[3].trim()).replace(/^#+\s*/, "").slice(0, 90)}': a denial followed by a short correcting sentence. Say the positive point in one plain sentence (Humanizer §9).`,
            penalty: 6,
          });
        }
      }
    }

    // Punchline fragments: a verbless 1-4 word sentence inside a paragraph ("A hard rule.",
    // "Every time.", "Gone.") that acts as a drumbeat instead of telling the story.
    if (prose && line.trim().split(/\s+/).length >= 15) {
      const VERB = /\b(is|are|was|were|be|been|am|has|have|had|do|does|did|can|could|will|would|should|may|might|must|go|goes|went|get|gets|got|see|saw|run|runs|ran|work|works|worked|make|makes|made|take|takes|took|try|tried|stop|stops|stopped|let|lets|use|uses|used|said|says)\b|\w+(ed|ing|'s|'re|'ll|n't)\b/i;
      // Drop links, inline code and file names (CLAUDE.md, .cursor/rules) so dots in them
      // don't cut sentences; split only where a sentence really ends.
      const clean = line.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/`[^`]*`/g, "X")
        .replace(/[\w./-]*\w\.(md|js|mjs|cjs|json|ya?ml|html|css|py|txt|toml|io|com|org|dev|ai)\b/gi, "X")
        .replace(/\b(e\.g|i\.e|etc|vs|Dr|Mr|Ms|St)\./g, "$1");
      const sentences = clean.split(/(?<=[.!?]["”’)]?)\s+(?=["“(]?[A-Z])/);
      // Punchlines start like "A hard rule." / "Every time." / "No exceptions." / "Just once."
      const OPENER = /^(A|An|The|Every|Each|No|Not|Just|Only|Always|Never|One|Zero|Nothing|Gone|Again|Same|Exactly|Twice|Still|Instantly|Silently)\b/;
      for (const s of sentences) {
        const t = s.trim().replace(/[*_"“”]/g, "");
        const words = t.split(/\s+/).filter(Boolean);
        // "The research agrees." has a verb (-s ending after a subject); "The U.S." / "A." are abbreviations.
        const presentVerb = words.length >= 3 && /^(The|A|An|One|Every|Each)$/.test(words[0]) && /[a-z]s[.!]$/.test(t) && !/ss[.!]$/.test(t);
        const abbrev = /^((The|A|An)\s+)?([A-Z]\.)+$/.test(t);
        if (words.length >= 1 && words.length <= 4 && /[.!]$/.test(t) && OPENER.test(t) && !VERB.test(t) && !/\d/.test(t) && !presentVerb && !abbrev) {
          warnings.push({
            line: lineNum,
            rule: "Punchline Fragment",
            message: `Verbless fragment '${t}' used as a punchline. Fold it into the sentence it belongs to; tell the story instead of landing a beat in every paragraph.`,
            penalty: 3,
          });
        }
      }
    }

    // Unlinked attribution: a paragraph that reports what someone said or quotes them
    // must link to the source in that paragraph, otherwise it reads as hearsay.
    // Generic subjects ("the agent says", "the same passage says") are hypotheticals or
    // continue a source linked just before, so they don't count.
    const generic = /\b(agent|model|summary|suite|tests?|passage|it|they|you)\s+(says|said|wrote|claims|reports)\b/i.test(line) ||
      /\b(I|we|you|only)\s+(say|said|tell|told|wrote)\b/.test(line) || /^#/.test(line);
    const attributes = !generic && /\b(said|says|saying|told|wrote|writes|posted|tweeted|claimed|claims|quoted|according to|stated|announced|denied|responded|replied)\b/i.test(line);
    // The quote must sit right next to the verb ('says: "...', '"..." according to'), so
    // a stray quoted phrase elsewhere in the line doesn't count.
    const V = "(said|says|saying|told|wrote|writes|posted|tweeted|claimed|quoted|stated|announced|denied|responded|replied)";
    const quotes = new RegExp(`\\b${V}\\b[,:]?\\s*["“][_*]?[^"”]{12,}|["”]\\s*,?\\s*(according to|${V})\\b`, "i").test(line) &&
      /"[^"]{12,}"|“[^”]{12,}”/.test(line);
    if (attributes && quotes && !inFence && !/\]\((https?:|\/)|href=/.test(line) && !/^(\s*(<!--|\|)|\s{4})/.test(line)) {
      issues.push({
        line: lineNum,
        rule: "Unlinked Attribution",
        message: "Paragraph quotes or reports what someone said but has no link to the source. Link the post, statement or article inline in this paragraph.",
        severity: "HIGH",
        penalty: 15,
      });
    }

    // Superficial -ing endings at end of clauses
    if (/,\s+(highlighting|underscoring|emphasizing|symbolizing|fostering|showcasing)\b/i.test(line)) {
      warnings.push({
        line: lineNum,
        rule: "Superficial -ing Ending",
        message: "Sentence uses tacked-on present participle ('..., highlighting/underscoring...') for fake depth (Humanizer §3).",
        penalty: 6,
      });
    }
  });

  // Contrast framing of any length ("It doesn't treat X. It treats Y.", "Rather than treating
  // X, it treats Y"), shared with the Claude Code style-gate hook. Skip lines already flagged.
  const flagged = new Set(warnings.filter((w) => /Parallelism|Punchline/.test(w.rule)).map((w) => w.line));
  for (const h of checkProse(body, fmMatch[0].split("\n").length)) {
    if (h.rule === "Contrast framing" && !flagged.has(h.line)) {
      warnings.push({ line: h.line, rule: "Contrast Framing", message: h.message, penalty: 6 });
    }
  }

  // Source screenshots: a sourced post should show at least one key source (paper abstract,
  // statement, report page). Made with scripts/screenshot-source.cjs, saved as src-*.jpg.
  // Suggestion only, no penalty.
  const extLinks = (body.match(/\]\(https?:\/\//g) || []).length;
  if (extLinks >= 5 && !/\/src-[^)\s]+\.(jpg|png|webp)/.test(body)) {
    warnings.push({
      rule: "Source Screenshot",
      message: `${extLinks} external sources but no source screenshot. Capture the key one(s) with 'node scripts/screenshot-source.cjs <url> assets/images/posts/<slug>/src-<name>.jpg --text "<passage>"' and caption it with the capture date.`,
      penalty: 0,
    });
  }

  // Calculate final score
  const totalPenalties =
    issues.reduce((acc, i) => acc + (i.penalty ?? 10), 0) +
    warnings.reduce((acc, w) => acc + (w.penalty ?? 5), 0);

  score = Math.max(0, 100 - totalPenalties);

  // CMS schema gate: admin/config.yml is the source of truth for front matter.
  // A post that breaks it can't be edited safely in the CMS (or doesn't build), so its
  // score is capped at 30/100 however good the prose is.
  const cms = checkCmsSchema(file, content);
  if (cms.problems.length) {
    for (const p of cms.problems) {
      issues.push({ rule: "CMS schema", message: p, severity: "CRITICAL", penalty: 0 });
    }
    score = Math.min(score, 30);
  }
  const criticalCount = issues.filter((i) => i.severity === "CRITICAL").length;
  const pass = criticalCount === 0 && (strict ? score >= 90 : score >= 80);

  return {
    file,
    score,
    pass,
    criticalCount,
    issues,
    warnings,
    wordCount: body.match(/\S+/g)?.length || 0,
  };
}

// Run checks
let hasFailures = false;
console.log("\n=======================================================");
console.log("             POST QUALITY LINTER & SCORECARD           ");
console.log("=======================================================\n");

for (const file of files) {
  const res = checkPost(file);
  const statusBadge = res.pass ? "✅ PASS" : "❌ FAIL";
  const color = res.pass ? "\x1b[32m" : "\x1b[31m";
  const reset = "\x1b[0m";

  console.log(`${color}${statusBadge} [Score: ${res.score}/100]${reset} ${file} (${res.wordCount} words)`);

  if (res.issues.length > 0) {
    console.log(`\n  🚨 CRITICAL VIOLATIONS (${res.issues.length}):`);
    for (const err of res.issues) {
      const lineStr = err.line ? `Line ${err.line}: ` : "";
      console.log(`    - ${lineStr}[${err.rule}] ${err.message}`);
    }
  }

  if (res.warnings.length > 0) {
    console.log(`\n  ⚠️  WARNINGS & STYLE SUGGESTIONS (${res.warnings.length}):`);
    for (const w of res.warnings) {
      const lineStr = w.line ? `Line ${w.line}: ` : "";
      console.log(`    - ${lineStr}[${w.rule}] ${w.message}`);
    }
  }

  if (!res.pass) {
    hasFailures = true;
  }
  console.log("\n-------------------------------------------------------\n");
}

if (hasFailures) {
  console.log("💥 Result: Quality check FAILED. Fix the violations above before submitting.");
  process.exit(1);
} else {
  console.log("🎉 Result: Quality check PASSED.");
  process.exit(0);
}
