---
description: Writing style guidelines for blog and personal posts on rdjarbeng.com
---

# Writing Style Guidelines

When writing or editing posts for this website, follow these rules:

## Punctuation

1. **No em dashes or en dashes**: Do NOT use em dashes (`—`) or en dashes (`–`) anywhere in post content. Do NOT replace them with spaced hyphens (` - `) either, that looks just as unnatural.
   - ❌ `the skill — and the finish`
   - ❌ `the skill - and the finish`
   - ✅ Rewrite the sentence using natural punctuation: commas, periods, semicolons, colons, or parentheses.
   - ✅ `the skill, and the finish`
   - ✅ `The post exploded. Over 52,000 likes...`
   - ✅ `Watch the full sequence: the skill, the drive, and the finish.`

## Tone

0. **No "not X, it's Y" framing**, in any form. The full rule, shared by all projects, is the `richard-writing-style` skill (`~/.claude/skills/richard-writing-style/SKILL.md`).

1. **Avoid asking questions to the reader** unless the post is explicitly a discussion or Q&A. Posts should make statements, not interview the reader.
   - ❌ `What do you think? Best moment in history?`
   - ❌ `Destiny?`
   - ✅ `Written in the stars.`
   - ✅ `One of the best moments in Premier League history, no doubt.`

2. **Keep the tone matching the post type**:
   - Banter/fun posts: Punchy, declarative statements. No rhetorical questions.
   - Technical posts: Clear, instructive tone.
   - Personal reflection posts: Conversational but still statement-driven.

3. **Expand, Don't Summarize**: When completing a post, unless explicitly told to summarize, add more information and detail to make the post longer and more comprehensive. Improve the wording while keeping all original details, links and embeds (see section 8 of `.agent/instructions/editing_posts.md`).

## Media Embedding

1. **Embed Tweets**: If a post contains links to X (formerly Twitter) posts, embed them using the standard HTML blockquote format. Ensure the `widgets.js` script is included.
   - Example: `<blockquote class="twitter-tweet"><a href="URL"></a></blockquote><script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`

2. **Embed YouTube Videos**: If a post contains YouTube links, embed them using an `<iframe>`.
   - Example: `<iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO_ID" frameborder="0" allowfullscreen></iframe>`
   - **CRITICAL Video Verification**: NEVER guess or fabricate YouTube video IDs. Always verify that a video is live, public, and embeddable before inserting it into posts or video collections.
     - Validate via YouTube oEmbed API (`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=VIDEO_ID&format=json` must return HTTP 200).
     - Or use the `watch` skill (`~/.gemini/config/skills/watch/`) to inspect transcripts and confirm content validity.
     - In video collections (`_video_collections/`) and synchronized playlists (`.github/scripts/sync_youtube_playlists.rb`), preserve existing playlist URLs and valid video IDs so sync workflows are not disrupted.

## Math & KaTeX Formatting (STRICT)

1. **Inline math uses single dollars `$...$`**:
   - ✅ `$O(N)$`, `$n$`, `$2 \times O(N)$`
   - ❌ `$$O(N)$$` in the middle of a sentence: double dollars only render as display maths on their own line, so inline they show as raw text.
   - Plain currency like `$1,000` is normal text, never maths.

2. **Display Math MUST use `$$` on separate lines**:
   - ✅
     ```markdown
     $$
     \bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
     $$
     ```

## Checklist Before Publishing

- [ ] No em dashes (`—`) or en dashes (`–`) in the text
- [ ] No spaced hyphens used as dash substitutes (` - `)
- [ ] No unnecessary questions directed at the reader
- [ ] Tone matches the post type
- [ ] Inline math uses single dollars (`$math$`); `$$` only for display maths on its own line
- [ ] All embedded YouTube videos and playlist URLs verified live via oEmbed or the `watch` skill
