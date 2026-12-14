---
date: 2026-11-30T18:00:00+01:00
published: false
publish_at: 2026-12-15
author: Richard
category: "AI"
tags:
  - Google Analytics
  - AI Agents
  - Claude Code
  - Web Analytics
title: "Give Your AI Agent Read-Only Access to Google Analytics"
description: "How to let a coding agent query Google Analytics with a read-only service account, why to check engagement before trusting any total, and what ChatGPT sends to my site."
image: /assets/images/posts/covers/ga_agent_read_only_cover.jpg
image_alt: "A robot looks through a Viewer Only window at an analytics chart where most bars are grey bot outlines and one blue bar is a person, under the headline Read-only analytics for your AI agent"
layout: post
content_type: guide
ai_assistance:
  - drafting
  - code
key_points:
  - "A Google Cloud service account with the Viewer role lets an agent read your Analytics reports and change nothing."
  - "Keep the key file outside the repo and give the agent its path, never its contents."
  - "Ask for engaged sessions next to every count: a large total can include automated visits that nobody made."
  - "ChatGPT was the only AI assistant sending me visitors, mostly to gallery and personal pages rather than technical posts."
card_items:
  - name: "Service account"
    description: "A Google Cloud identity for a program rather than a person. It signs in with a key file and has only the access you grant it."
  - name: "Engagement rate"
    description: "The share of Google Analytics sessions that lasted over 10 seconds, viewed two or more pages, or triggered a key event."
  - name: "AI Assistant channel"
    description: "A default channel group in Google Analytics 4 for visits referred by AI chat tools such as chatgpt.com."
---
I asked my coding agent where this site's readers come from, and it said it couldn't tell without seeing my Google Analytics. So I gave it a read-only key. Once it could run its own reports, it showed me that ChatGPT sends readers to pages I never thought of as popular.

![A robot looks through a Viewer Only window at an analytics chart where most bars are grey bot outlines and one blue bar is a person, under the headline Read-only analytics for your AI agent](/assets/images/posts/covers/ga_agent_read_only_cover.jpg "Read-only analytics for your AI agent")

## Why use a read-only key instead of your login

You could sign in to Google Analytics in a browser the agent controls. That works for one look, but the agent then works inside your Google session, which may also open your Gmail, Drive and anything else on that account.

A **service account** is safer. It is a separate Google identity with its own key file, and in Google Analytics you give it the **Viewer** role, which can read reports and nothing else. If the key leaks, someone can read your traffic numbers. They can't change settings, delete data or touch your Google account. To revoke it, remove the account under Property access management or delete its key in Cloud Console.

The Google Analytics Data API is free. A standard property gets 200,000 "core tokens" a day, Google's unit for how heavy a report is, unrelated to AI tokens ([quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)), and the small reports below use a handful each.

## Setting it up (about 10 minutes, menus as of November 2026)

1. **Enable the API.** In the [Google Cloud Console](https://console.cloud.google.com/), choose or create a project. Go to **APIs & Services → Library**, search for **Google Analytics Data API** and enable it.
2. **Create a service account.** Go to **IAM & Admin → Service Accounts → Create service account**. I called mine `ga-reader`. Skip the optional step that grants it project roles: it needs none.
3. **Make a key.** Open the new service account, go to **Keys → Add key → Create new key → JSON**. A file downloads. Move it somewhere outside any Git repository, for example `~/.config/ga/ga-reader.json`.
4. **Give it access in Google Analytics.** In Analytics, open **Admin → Property access management**, click **+**, then choose **Add users** (not "Add user groups"). Paste the service account's email, which ends in `iam.gserviceaccount.com`, and select the **Viewer** role.
5. **Find your property ID.** It's under **Admin → Property details**, a number like `412345678`.

Then tell your agent two things: the property ID and the path to the key. Don't paste the key's contents into the chat. The agent only needs the path, and anything pasted into a chat may end up in logs. The report rows do go to your AI provider when the agent reads them, so check that you're happy with that.

A good first request is: "Using this property ID and key, show sessions and engaged sessions by country for the last 90 days." If rows come back, the setup works. If you get a permission error, check that you enabled the API in step 1 and added the service account's email in step 4.

## The query script

My agent wrote a short Python script with Google's [client library](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart-client-libraries). Install it with `pip install google-analytics-data`. The core is a few lines:

```python
import os
os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = os.path.expanduser("~/.config/ga/ga-reader.json")

from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import RunReportRequest, DateRange, Dimension, Metric

client = BetaAnalyticsDataClient()
report = client.run_report(RunReportRequest(
    property="properties/412345678",          # your property ID
    date_ranges=[DateRange(start_date="90daysAgo", end_date="yesterday")],
    dimensions=[Dimension(name="country")],
    metrics=[Metric(name="sessions"), Metric(name="engagementRate")],
))
for row in report.rows:
    print(row.dimension_values[0].value, [m.value for m in row.metric_values])
```

Change the dimension to `language`, `sessionSource`, `sessionDefaultChannelGroup` or `landingPage` to ask other questions. The full list is in the [API schema](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema). Once the script exists, you can leave the queries to the agent. When I ask "which pages do AI assistants send people to?", the agent adds a query and runs it. The answer comes back as plain rows, shown here without the visit counts:

```text
source | landing page
chatgpt.com | /gallery/elon-musk-staring-at-a-bunch-of-scrap-metal-while-squatting
chatgpt.com | /personal/andrewng_youtube
chatgpt.com | /personal/ussd-codes-for-mtn-rwanda
```

## Check engagement before you trust a total

The first thing worth asking the agent for is engagement next to every count. Google Analytics counts a visit as an **engaged session** when it lasts longer than 10 seconds, has at least two page views or triggers a key event, which is an action you marked as important, such as a sign-up ([Google's definition](https://support.google.com/analytics/answer/12195621)).

This helps you spot automated visits. Analytics removes traffic from bots it knows about, but [Google says](https://support.google.com/analytics/answer/9888366) you can't see how much was removed. Bots it doesn't recognise can still be counted. A country or source with many sessions and almost no engaged ones deserves a closer look before you believe the total.

Ask for `engagedSessions` next to `sessions` in every report:

```python
metrics=[Metric(name="sessions"), Metric(name="engagedSessions")]
```

To drop a source you know is junk, define a filter and pass it to `RunReportRequest` as `dimension_filter`:

```python
from google.analytics.data_v1beta.types import Filter, FilterExpression

no_spam = FilterExpression(not_expression=FilterExpression(filter=Filter(
    field_name="sessionSource",
    string_filter=Filter.StringFilter(value="spam-referrer.example"),
)))

# then: RunReportRequest(..., dimension_filter=no_spam)
```

The prompt I'd give an agent: "Report sessions and engaged sessions side by side, and flag any country or source with an engagement rate under 5%."

## What ChatGPT sends me

Since May 2026, Google Analytics 4 has an **AI Assistant** channel, for visits from "sources like ChatGPT, Gemini, Deepseek, Copilot, or Grok" ([Google's channel definitions](https://support.google.com/analytics/answer/9756891), [release note](https://support.google.com/analytics/answer/9164320)). 

![Google Analytics Help page listing default channels, with the AI Assistant row highlighted](/assets/images/posts/give-your-ai-agent-read-only-access-to-google-analytics/src-ga-ai-assistant-channel.jpg "Google's AI Assistant channel definition")
*Google Analytics Help, captured 30 November 2026. Highlight added.*

On my site it contains exactly one source, chatgpt.com. The numbers are small, but from September to November 2026 those visits had a much higher engagement rate than the site as a whole. I didn't expect where they land:

- [a gallery photo of Elon Musk squatting next to scrap metal](/gallery/elon-musk-staring-at-a-bunch-of-scrap-metal-while-squatting/)
- [my page on Andrew Ng's YouTube channel](/personal/andrewng_youtube/)
- [a personal post listing MTN Rwanda USSD codes](/personal/ussd-codes-for-mtn-rwanda/)
- [a gallery video explaining the words of the Lion King's opening song](/gallery/videos/what-the-words-to-the-lion-king-opening-song-actually-mean-from-learnmore-jonasi-and-one54africa-podcast/)

Analytics can't show what people asked ChatGPT, so the reasons are my guess. People new to AI may ask where to start learning and get the Andrew Ng page. The USSD page answers one narrow question, which suits a chat citation. My long technical posts barely appear.

The useful step is to open the pages on your own list, check that they're still correct, and link them to the related posts you'd like those visitors to read next.

A caveat: the channel only catches visits where the browser reports that the visitor came from an AI tool. A link opened from a desktop or phone app may not carry that information and would then count as "Direct", so treat the channel's count as a minimum.

## What the agent could finally tell me

My agent started out unable to say anything about this site's readers. With a read-only key it found that ChatGPT sends people to pages I'd never have picked, which the totals on the Analytics home page didn't show me. I wouldn't have dug for it without an agent that could run the follow-up reports.

If you set this up:

- Use a service account with the Viewer role, never your own login.
- Keep the key file outside every repo, and give the agent only its path.
- Ask the agent for engagement alongside every count.
- Check which pages AI assistants send people to. They may not be the pages you'd guess.
