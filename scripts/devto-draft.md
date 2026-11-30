# devto-draft.mjs

Uploads a post to dev.to as an **unpublished draft** with `canonical_url` set to the post on
rdjarbeng.com. You press Publish on dev.to yourself.

```bash
node scripts/devto-draft.mjs _posts/2026-05-16-open-meteo-archive-free-historical-weather-data.md --dry-run
node scripts/devto-draft.mjs _posts/2026-05-16-open-meteo-archive-free-historical-weather-data.md
```

- Key: `DEVTO_API_KEY`, else `~/.config/devto/dev-to-key-rdjarbeng.txt` (dev.to → Settings → Extensions → API keys).
  Never commit it.
- `--dry-run` prints the payload (key redacted) and calls nothing.
- If an article with the same canonical URL or title exists, it updates that draft instead of
  creating a new one. It refuses to touch a published article unless `--force-update-published`
  is passed (and even then it never changes the published state).
- Body: relative links and images become `https://rdjarbeng.com/...`; `{% post_url %}` becomes
  the post's URL; other Liquid tags outside code are removed and listed. Code that shows
  `{% %}` or `{{ }}` is wrapped in `{% raw %}` so dev.to renders it.
- Tags: `--tags=ai,llm,agents` overrides; else first 4 of category + tags, lowercased, non-alphanumerics dropped. Description:
  `description`/`excerpt` front matter, else the first paragraph (max 250 chars).
- `<picture>` becomes a plain image; `key_points` go to the top as a list; a body copy of the cover is removed (dev.to shows it as the main image).
- Prints the draft's edit URL.

Medium has no usable API: use Medium's "Import a story" with the post URL.

## Adapted versions (preferred)

Cross-posts should be versions written for dev.to, not copies of the whole post: shorter
(about 1,200 to 1,800 words), a developer hook, the core explanation and practical tips, and one
closing line linking the full post. Write them in `devto/<name>.md` (kept out of the build by
`.eleventyignore`) and upload with:

```bash
node scripts/devto-draft.mjs _posts/<post>.md --body-file=devto/<name>.md --dry-run
```

The adapted file's front matter can set `title`, `description` and `tags`; `canonical_url` and the
cover come from the original post. Use PNG or JPG images: dev.to doesn't render SVG reliably.
