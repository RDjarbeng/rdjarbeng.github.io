/**
 * Prose style rules shared by scripts/lint-post.mjs and the Claude Code hook
 * (scripts/hooks/style-gate.mjs). Only high-precision rules live here, because the hook
 * makes the agent rewrite on every hit.
 *
 * checkProse(markdown, firstLineNumber) -> [{ line, rule, message }]
 *
 * Skipped: fenced code, `inline code`, blockquotes, table rows, HTML lines, and text inside
 * double quotes (so a post or reply can quote a bad example on purpose).
 */

const NEG = "doesn't|does not|didn't|did not|don't|do not|isn't|is not|aren't|are not|wasn't|was not|weren't|were not|won't|will not|can't|cannot|never";
const BE_NEG = /^(isn't|is not|aren't|are not|wasn't|was not|weren't|were not)$/i;
const PRONOUN = "It|It's|Its|They|They're|This|That|These|Those|He|She|We|I|You|Instead,? it|Instead,? they";

// treat / treats / treated / treating -> treat
function stem(w) {
  return w.toLowerCase().replace(/(ies|ied)$/, "y").replace(/(ing|ed|es|s)$/, "").replace(/(.)\1$/, "$1").replace(/e$/, "");
}

export function prepare(line) {
  return line
    .replace(/`[^`]*`/g, "X")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/"[^"\n]*"|“[^”\n]*”/g, "Q");
}

function sentences(text) {
  return text
    .replace(/\b(e\.g|i\.e|etc|vs|Dr|Mr|Ms|St)\./g, "$1")
    .split(/(?<=[.!?;])\s*(?=[A-Z"“(])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function checkProse(markdown, firstLine = 1) {
  const hits = [];
  let inFence = false;
  markdown.replace(/\r\n/g, "\n").split("\n").forEach((raw, i) => {
    const line = firstLine + i;
    const fence = /^\s*(```|~~~)/.test(raw);
    if (fence) inFence = !inFence;
    if (inFence || fence || /^\s*(>|\||<)/.test(raw)) return;
    const text = prepare(raw);
    const add = (rule, message) => hits.push({ line, rule, message });

    if (/[—–]/.test(text)) add("Dash", "Em or en dash. Use a comma, period or colon, or split the sentence.");
    if (/[^\s-]\s+-\s+[^\s-]/.test(text) && !text.includes("$$")) add("Spaced hyphen", "' - ' used as a dash. Use real punctuation.");

    if (/\bnot only\b[^.]*\bbut\b/i.test(text) ||
        /\bnot (as|a|an|the|about|because|for|to)\b[^.;]{3,80},\s*but\b/i.test(text) ||
        /\b(isn't|is not|aren't|are not|wasn't|was not|doesn't|don't|didn't) (just|merely|simply)\b/i.test(text) ||
        /\bit('s| is) not (about|just)\b[^.]*\bit('s| is)\b/i.test(text)) {
      add("Contrast framing", "'not only... but' / 'isn't just X' / 'it's not about X, it's about Y'. State the point directly.");
    }

    const ss = sentences(text);
    for (let k = 0; k < ss.length; k++) {
      const a = ss[k], b = ss[k + 1] || "";

      // "It doesn't treat X. It treats Y." / "It isn't X. It's Y." (any length)
      const neg = a.match(new RegExp(`\\b(${NEG})\\s+(?:just\\s+|really\\s+|simply\\s+|merely\\s+)?(\\w+)`, "i"));
      const next = b.match(new RegExp(`^(?:${PRONOUN})\\s+(?:also\\s+|just\\s+|really\\s+)?(\\w+)`));
      if (neg && b) {
        const bOpensWithBe = /^(It's|They're|It is|They are|This is|That is|It was|They were|He's|She's|We're)\b/.test(b);
        if ((BE_NEG.test(neg[1]) && bOpensWithBe) || (next && stem(next[1]) === stem(neg[2]) && stem(neg[2]).length > 2)) {
          add("Contrast framing", `'${(a + " " + b).slice(0, 110)}': a denial, then the same verb corrected. Say only what it does.`);
          continue;
        }
        // Short denial, short correction: "The agent doesn't remember. It rereads."
        if (/^(It|It's|They|This|That|I|We|You|He|She)\b/.test(b) && b.split(/\s+/).length <= 6 && a.split(/\s+/).length <= 12) {
          add("Contrast framing", `'${a} ${b}': a short denial, then a short correction. Say the positive point plainly.`);
        }
      }

      // "Rather than treating X as Y, the university treats Z" (same verb repeated)
      const rt = a.match(/\b(?:rather than|instead of)\s+(\w+?)ing\b/i);
      if (rt) {
        const rest = a.slice(rt.index + rt[0].length);
        const v = stem(rt[1]);
        if (v.length > 2 && rest.split(/\W+/).some((w) => w && stem(w) === v)) {
          add("Contrast framing", `'${a.slice(0, 110)}': 'rather than X-ing..., it X-es...'. Say only what it does.`);
        }
      }

      // "Not a vague preference, a hard rule."
      if (/^Not (a|an|the|just|some|my|your|one|really)\b[^,;:]{2,60},\s*(but\s+)?(a|an|the|just|one|my|your)\b/.test(a)) {
        add("Contrast framing", `'${a.slice(0, 90)}': 'Not X, Y'. State what it is.`);
      }
    }
  });
  return hits;
}
