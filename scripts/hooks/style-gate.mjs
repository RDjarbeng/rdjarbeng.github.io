#!/usr/bin/env node
/**
 * Claude Code hook: checks prose the agent writes against scripts/lib/style-rules.mjs and
 * sends it back for a rewrite when a rule hits.
 *
 *   node scripts/hooks/style-gate.mjs edit   PostToolUse on Write|Edit: checks the text just
 *                                            written to _posts/ or _drafts/ (Edit: new_string
 *                                            only, so old text elsewhere in the post is ignored)
 *   node scripts/hooks/style-gate.mjs reply  Stop: checks the agent's final reply text
 *
 * Wired up in .claude/settings.json. Test by piping hook JSON on stdin.
 */
import fs from "node:fs";
import { checkProse } from "../lib/style-rules.mjs";

const mode = process.argv[2];
let input = {};
try {
  input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0);
}

function report(hits, intro) {
  if (!hits.length) process.exit(0);
  const list = hits.slice(0, 8).map((h) => `- line ${h.line}: [${h.rule}] ${h.message}`).join("\n");
  console.log(JSON.stringify({ decision: "block", reason: `${intro}\n${list}` }));
  process.exit(0);
}

if (mode === "edit") {
  const ti = input.tool_input || {};
  const file = String(ti.file_path || "").replace(/\\/g, "/");
  if (!/(^|\/)(_posts|_drafts)\/[^/]+\.md$/.test(file)) process.exit(0);
  let text = input.tool_name === "Write" ? String(ti.content || "") : String(ti.new_string || "");
  // Skip front matter in full-file writes
  let first = 1;
  const fm = text.match(/^---\n[\s\S]*?\n---\n/);
  if (fm) {
    first = fm[0].split("\n").length;
    text = text.slice(fm[0].length);
  }
  report(checkProse(text, first), `Style gate: the text you just wrote to ${file.split("/").pop()} breaks Richard's writing rules. Rewrite these sentences (line numbers are within the text you wrote):`);
}

if (mode === "reply") {
  if (input.stop_hook_active) process.exit(0);
  let text = input.last_assistant_message || "";
  if (!text && input.transcript_path && fs.existsSync(input.transcript_path)) {
    const rows = fs.readFileSync(input.transcript_path, "utf8").trim().split("\n").map((l) => {
      try { return JSON.parse(l); } catch { return null; }
    }).filter(Boolean);
    const parts = [];
    for (let i = rows.length - 1; i >= 0; i--) {
      const r = rows[i];
      const content = r.message?.content;
      if (r.type === "user") {
        const toolResult = Array.isArray(content) && content.some((c) => c.type === "tool_result");
        if (!toolResult) break;
        continue;
      }
      if (r.type === "assistant" && Array.isArray(content)) {
        for (const c of content) if (c.type === "text") parts.unshift(c.text);
      }
    }
    text = parts.join("\n");
  }
  report(checkProse(text), "Style gate: your reply breaks Richard's writing rules. Send a one-line corrected version of only these sentences, without commenting on the hook:");
}

process.exit(0);
