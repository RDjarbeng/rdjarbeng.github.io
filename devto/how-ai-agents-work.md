---
title: "Why My AI Agent Keeps Forgetting Things: Tokens, Context Windows and Compaction"
description: "My coding agent broke a rule I gave it an hour earlier. Here is how the context window and compaction work, and where to write rules so they survive."
date: 2026-11-30
author: Richard
category: "AI"
tags: [ai, llm, agents, productivity]
image: /assets/images/posts/covers/ai_agent_forgets_cover.jpg
image_alt: "A desk piled to a dashed limit line with stacked pages, while a coral sticky note slides off the edge, under the headline Why your AI agent forgets"
published: false
source_post: _posts/2026-11-23-how-ai-agents-work-tokens-context-and-memory.md
---
An hour into a session, I watched my coding agent break a strict rule I had given it at the start: run database commands only against my local copy. It had followed that rule all morning. Then, a little after a message saying the conversation was being "compacted", it acted as if I had never said it.

![A desk piled to a dashed limit line with stacked pages, while a coral sticky note slides off the edge, under the headline Why your AI agent forgets](/assets/images/posts/covers/ai_agent_forgets_cover.jpg)

The agent wasn't being careless. As far as it could tell, I really hadn't said it. Once you see why, the fix is simple: a matter of where you write things down. My examples come from Claude Code, but Cursor, Copilot, Codex, Gemini CLI and Cline work on the same principle: each rereads a limited window, summarises when it fills, and reloads an instruction file you control.

## The agent rereads everything at every step

A language model keeps nothing between requests. Each time I send a message, Claude Code sends the model the whole conversation so far plus its instructions, and the model writes the next step. For the step after that, all of it is sent again.

So the agent's "memory" is one big document it rereads at every step. Anthropic calls it the **context window** and describes it as the model's "working memory" ([context windows guide](https://platform.claude.com/docs/en/build-with-claude/context-windows)). Andrej Karpathy compares LLMs to someone with anterograde amnesia, the condition of the hero in the 2000 film *Memento*: no new long-term memories ([Software Is Changing (Again)](https://www.youtube.com/watch?v=LCEmiRjPEtQ), June 2025).

Picture it as a desk. Everything the agent needs for the next step has to fit on it, and the desk has a fixed size, measured in **tokens**: chunks of text roughly the size of a short word or part of a long one.

## What fills the desk

The desk is never empty. Before your first prompt, the [Claude Code context docs](https://code.claude.com/docs/en/context-window) say "CLAUDE.md, auto memory, MCP tool names, and skill descriptions all load into context," on top of the system prompt. Then every message, every file the agent opens and every command it runs lands on the desk too.

Some rough weights (where a number is my estimate, I say so):

| Thing on the desk | Roughly how many tokens |
|---|---|
| A 1,000 × 1,000 screenshot | 1,296 ([vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)) |
| A 500-line source file | 5,000 to 7,500 (my estimate) |
| A 200-line CLAUDE.md | a few thousand (my estimate) |
| A test run that prints 1 MB of output | 290,000 to 370,000 (my estimate, at roughly 3 characters per token for log text) |

The last row causes most of the trouble: an hour of chat might add up to tens of thousands of tokens, and one noisy test run can outweigh all of it.

![The same desk after the agent reads a test run that printed 1 MB of output. That output is one wide block covering three full rows, bigger than everything else on the desk put together.](/assets/images/diagrams/context-desk-3.png)

Type `/context` in Claude Code to see how full your window is, broken down by category ([commands reference](https://code.claude.com/docs/en/commands)). In my sessions it shows about 7 percent used before I've typed anything. Yours will differ with how many skills, plug-ins and instruction files you have.

![Claude Code /context output showing token usage by category](/assets/images/posts/claude-code-context-command.png)

## When the desk is full: compaction

A long session eventually fills the desk. Claude Code then does what you'd do with a desk buried in paper: writes a summary of the important bits, clears the desk, and puts the summary back. That's **compaction**, which Anthropic's [context engineering post](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) describes as summarising the conversation and starting a new context window from that summary.

![Before and after compaction. Before: system prompt, CLAUDE.md and memory at the bottom, with messages, tool output and an instruction from an hour ago stacked up to the compaction point. After: the system prompt, CLAUDE.md and memory are re-read from disk, everything else becomes one small summary block, and the instruction from an hour ago is left as a dashed outline.](/assets/images/diagrams/context-compaction.png)

It happens automatically near the top of the window; the exact point depends on your model and settings ([model configuration docs](https://code.claude.com/docs/en/model-config#context-window-and-auto-compaction)). You can trigger it yourself with `/compact`.

## What survives, and what quietly disappears

As of November 2026, the Claude Code docs list [what survives compaction](https://code.claude.com/docs/en/context-window#what-survives-compaction). In short:

- **Word for word:** the system prompt, your project-root CLAUDE.md and auto memory. They're reloaded from disk.
- **Trimmed:** skills you already used come back capped at 5,000 tokens each, and up to five recently edited files are re-read.
- **Summarised:** everything else. Your messages, its replies, the files it read, the dead ends you hit together.

A summary is lossy by design. Here's what tends to fall out (illustrations, not quotes from a real summary):

1. **A rule you only said in chat.** The summary says "the user is fixing a bug in the orders table." The goal survived; "never touch the live database" did not.
2. **A dead end you already tried.** The summary keeps "stayed on date library v2" but not *why* (v3 broke every timestamp). An hour later the agent helpfully suggests upgrading.
3. **Exact details.** It remembers it "fixed the checkout crash," not the line numbers or the error text. Getting them back means rereading files.

| Where the information lived | After compaction |
|---|---|
| Something you said in chat | Kept only if the summary kept it |
| A line in your project CLAUDE.md | Reloaded word for word |
| A note in a file (`PROGRESS.md`, a plan) | Still on disk, word for word |

## You can forget without compacting

A 1 million token window often never compacts, and the agent can still drift. The instruction is on the desk, just buried. Anthropic notes that "as token count grows, accuracy and recall degrade" and calls this **context rot** ([context windows guide](https://platform.claude.com/docs/en/build-with-claude/context-windows)). The [Lost in the Middle](https://arxiv.org/abs/2307.03172) study found models struggle most with information in the middle of a long input.

A rule given once in chat, two hours and fifty files ago, competes with everything after it. A rule in CLAUDE.md is sent fresh every time. Both kinds of forgetting have the same main fix: put the rule in a file.

## How to stop losing instructions

Two habits do most of the work: put lasting rules in a file the agent reloads, and start a fresh session for each task.

### Put lasting rules in your instruction file

CLAUDE.md is a Markdown file the agent reads at the start of every session, and the project-root one is reloaded word for word after compaction. The [memory docs](https://code.claude.com/docs/en/memory) recommend putting anything that must persist there. Other tools have the same idea under other names: `AGENTS.md` (Codex, Cursor, Copilot, Gemini CLI and many others, per [agents.md](https://agents.md/)), `GEMINI.md`, `.cursor/rules/`, `.github/copilot-instructions.md`. If you switch tools, one `AGENTS.md` at the repo root carries your rules with you, and the [memory docs](https://code.claude.com/docs/en/memory) say Claude Code reads it when there's no CLAUDE.md.

Keep it short, since every line sits on the desk in every session. The memory docs suggest "under 200 lines per CLAUDE.md file," because "longer files consume more context and reduce adherence."

### Keep a progress file for the current task

Decisions and dead ends for today's work don't belong in CLAUDE.md, but they need to survive too. Anthropic's [context engineering post](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) calls this structured note-taking. Mine look like this:

```markdown
# Progress: add "forgot password"

## Rules
- Database commands only on the local copy. Never the live database.

## Decided
- Stay on date library v2. v3 broke every timestamp (tried Tuesday).

## Next
- Make reset links expire after one hour.
```

Add one line to CLAUDE.md, "Before continuing any task, read PROGRESS.md," and the pointer comes back after every compaction.

### Start fresh between unrelated tasks

The [best practices page](https://code.claude.com/docs/en/best-practices) says to use "/clear between unrelated tasks. It costs nothing, and it means the next task doesn't keep paying for the previous one's history." And when you've corrected the agent twice without luck, the same page says "/clear plus one new prompt that folds in what you learned works better almost every time."

### Keep noisy work off the main desk

- **Subagents** run a side task in "its own context window" ([subagents docs](https://code.claude.com/docs/en/sub-agents)) and return a short answer, so searching fifty files doesn't bury your main session.
- **Skills** keep long procedures off the desk: the agent sees only a one-line description until it needs the full file ([best practices](https://code.claude.com/docs/en/best-practices)).
- **Pipe noisy output** to a file and read only what matters: `npm test > test.log 2>&1`, then ask the agent to read only the FAIL lines in `test.log` instead of the whole log.

### Tell compaction what to keep, then check

When you do compact, give it a focus: `/compact keep the API changes and the test commands` ([best practices](https://code.claude.com/docs/en/best-practices)). Afterwards, ask the agent to list the rules you've given it this session. If one is missing, move it into CLAUDE.md.

## Rules that matter belong in a file

The agent never had a memory to lose. It has a desk it rereads every step, and when the desk fills, the chat gets squeezed into a summary. What survives is what lives in files.

So the rule about the live database goes in CLAUDE.md, where the agent rereads it at every step and after every compaction.

*The full version, with a tool-by-tool comparison, token costs, and why context windows can't just keep growing, is on [my blog](https://rdjarbeng.com/how-ai-agents-work-tokens-context-and-memory/).*
