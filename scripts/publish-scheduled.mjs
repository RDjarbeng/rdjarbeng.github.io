// Publishes drafts whose publish_at time has arrived. Run every morning by
// .github/workflows/publish-scheduled.yml; also runnable by hand.
//
// To schedule a draft, add this to its front matter and push it:
//   published: false
//   publish_at: 2026-12-15
// A date with a time also works: 2026-12-15T08:00:00+02:00. A plain date means any time that day (UTC).
// To cancel, delete the publish_at line before that morning.
//
//   node scripts/publish-scheduled.mjs [--dry-run] [--now <ISO time>]
//
// When it publishes, it sets published: true, sets date to the real publish time (Kigali, UTC+2)
// and removes publish_at.
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const nowArg = args.includes("--now") ? args[args.indexOf("--now") + 1] : null;
const now = nowArg ? new Date(nowArg) : new Date();
if (Number.isNaN(now.getTime())) throw new Error(`bad --now value: ${nowArg}`);

const stamp = new Date(now.getTime() + 2 * 3600 * 1000).toISOString().slice(0, 19) + "+02:00";
const dir = "_posts";
let failed = false;

for (const name of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const file = path.join(dir, name);
  const text = fs.readFileSync(file, "utf8");
  const fm = text.match(/^---\r?\n[\s\S]*?\r?\n---(?=\r?\n)/);
  const at = fm && fm[0].match(/^publish_at:[ \t]*["']?([^"'\s#]+)/m);
  if (!at || !/^published:[ \t]*false[ \t]*$/m.test(fm[0])) continue;

  const due = new Date(at[1]);
  if (Number.isNaN(due.getTime())) {
    console.error(`${file}: can't read publish_at "${at[1]}"`);
    failed = true;
    continue;
  }
  if (due > now) {
    console.log(`waiting: ${file} (${at[1]})`);
    continue;
  }

  let next = fm[0]
    .replace(/^published:[ \t]*false[ \t]*$/m, "published: true")
    .replace(/^publish_at:.*\r?\n/m, "");
  next = /^date:/m.test(next)
    ? next.replace(/^date:.*$/m, `date: ${stamp}`)
    : next.replace(/^---\r?\n/, `$&date: ${stamp}\n`);
  if (!dryRun) fs.writeFileSync(file, next + text.slice(fm[0].length));
  console.log(`${dryRun ? "would publish" : "published"}: ${file} (${stamp})`);
}
process.exit(failed ? 1 : 0);
