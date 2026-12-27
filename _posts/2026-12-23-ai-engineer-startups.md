---
layout: post
title: What happened to every startup that spoke at AI Engineer?
categories: [ai, markets]
description: 233 startups spoke at the AI Engineer conferences between June 2024 and June 2025. 50 were acquired, are being acquired or had their team hired, 53 are independent and were last valued at $1B or more, and 10 have shut down. The full list, with sources.
extra: aie
---

I went to the [AI Engineer](https://www.ai.engineer/) World's Fair in San Francisco in June 2025 ([my notes from it](/2025/06/16/ai-engineer-world-fair-takeaway)), and I kept wondering what happened to all the people who spoke there. So we (me and my friend Claude) looked up their companies, plus the two conferences before it: the World's Fair in June 2024 and the Summit in February 2025.

That came to 328 companies, 233 of them startups. As of December 23, 2026:

- 53 are independent and were last valued at $1B or more
- 50 were acquired, are being acquired, or had their team hired away
- 10 have shut down, as far as we can tell

Click any company on this page to see its timeline and sources. The [full list](#every-company) is at the bottom, and you can [download the data](#raw-data).

### Where they are now

Each square is one startup.

{% include aie/outcomes.html %}

### Then and now

34 of the startups had a known valuation when they spoke and have been priced again since. The median went up about 6x. [Baseten](#c-baseten) went from about $200M to $30B and [Cognition](#c-cognition) from $2B to $78B. [Character.ai](#c-character-ai) went from $1B to selling its app out of bankruptcy for $24.7M in cash.

This is the flattering part of the list. Companies announce the good rounds, and another 17 startups had a valuation back then but no newer one we could find. We left out [Groq](#c-groq), which became a different business after Nvidia licensed its technology and hired its leaders.

{% include aie/valuations.html %}

### Who got acquired

Newest first. A blank price means we didn't find one. Most of the others come from press reports, and some include retention pay or later payouts. [Windsurf](#c-windsurf-formerly-codeium)'s is only for what was left after Google paid a reported $2.4B to license its technology and hire its CEO. [Voyage AI](#c-voyage-ai) and [Rasgo](#c-rasgo) had already been acquired before their talks.

{% include aie/exits.html %}

### Who shut down

We found no shutdown notice from [DevDay](#c-devday) or [Hypermode](#c-hypermode). Their products have stopped and the people running them have moved on, so we counted them.

{% include aie/shutdowns.html %}

### What kind of startups got acquired

The ones that test and monitor AI. 11 of those 26 startups were acquired, agreed to be, or had their team hired (42%), against 39 of the other 207 (19%). The buyers include OpenAI, Databricks, Cisco, CoreWeave and Microsoft.

{% include aie/categories.html %}

### Where the speakers went

At least 14 people who spoke for another company now work at OpenAI, Anthropic or Google. A few had another job in between.

{% include aie/moves.html %}

### How we did this

We started from the conference's own [archive of talks](https://ai.engineer): 473 recorded talks, plus 129 scheduled sessions we couldn't find a recording for, so a few of them may not have happened. Each company is the one the speaker represented at the time, not where they work now.

Then one AI worker per company went through Google News, TechCrunch, Hacker News and the company's own site, and wrote a dated timeline with a source for every event. A second model looked up the biggest names and the quietest startups again to catch mistakes. A script checked that the links are real pages, but nobody has read all 4,335 of them. So a few things to know before you quote a number:

- Most valuations and almost all revenue figures come from the press or the companies themselves. Revenue mixes ARR, run rate and yearly revenue, because companies report different things.
- Labels like "Took off" and "Growing" are our own read of the timeline.
- Not every deal has closed. [Character.ai](#c-character-ai)'s sale was still pending. For [All Hands AI](#c-all-hands-ai), [Chroma](#c-chroma), [Daily](#c-daily), [Graphite](#c-graphite), [HoneyHive](#c-honeyhive), [Neptune.ai](#c-neptune-ai) and [Reforge](#c-reforge) we found the announcement but no closing notice.
- We didn't search Crunchbase or PitchBook.

If we got anything wrong on yours, <a href="/about" data-m="contact">let me know</a> and I'll fix it.

### Raw data

- [Companies (CSV)](/assets/ai-engineer/ai-engineer-companies.csv): one row per company, with outcome, acquirer, price, valuation, funding and revenue then and now
- [Timeline (CSV)](/assets/ai-engineer/ai-engineer-timeline.csv): all 2,876 events, with source links
- [Everything (JSON)](/assets/ai-engineer/ai-engineer-companies.json): the above plus talks, speakers and a source for each number
