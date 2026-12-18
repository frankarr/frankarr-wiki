---
title: "Building the frankarr Wiki: All Those Years of Writing in One Place"
platform: "frankarr-com"
era: "now"
date: "2026-12-18"
source_url: "https://frankarr.com/2026/12/18/building-the-frankarr-wiki-all-those-years-of-writing-in-one-place/"
---

Somewhere in the Microsoft Learn archive, there’s a blog post I wrote in 2003.

I had forgotten it existed. Then Claw found it, cleaned it up, and published it at wiki.frankarr.com alongside 4,000 other things I’d written and mostly forgotten.

That’s the short version of how the frankarr wiki came to be. Here’s the longer one.

The problem: Over 20 years of writing, scattered everywhere

I’ve been writing on the internet since the early days of blogging. Radio UserLand in 2003. MSDN Blog through the Microsoft years. Blogspot. LinkedIn Pulse. frankarr.com. Twitter — 60,000+ tweets over 20 years.

None of it was connected. Some of it was barely findable. The MSDN archive still exists on Microsoft Learn but it’s not exactly prominent. Radio UserLand is still live (which is remarkable in itself — a 20-year-old blogging platform, still serving pages). Blogspot, same.

But there was no single place that said: here is everything Frank Arrigo wrote, in one place, searchable, with context.

I thought that should exist. So we built it.

What it took to build

The honest answer: a lot of Python and a lot of patience.

Each platform required a different approach:

MSDN Blog — 1,709 posts from 2003–2013. Scraped from the Microsoft Learn archive. Frontmatter links back to the live page on each one.

Radio UserLand — 1,421 posts from 2003–2008. The original host is still live, which made this easier. Posts still have their original Technorati-era tags — a time capsule of how we categorised things in 2004.

Blogspot — 117 posts. Encoding issues everywhere. Malformed dates. Missing titles. A cleaning pass fixed most of it.

frankarr.com — 744 posts exported from WordPress, converted to Markdown. Now syncs automatically via a weekly GitHub Action.

LinkedIn Articles — 18 long-form pieces from LinkedIn Pulse. LinkedIn doesn’t expose article content via API so each one was scraped individually.

After scraping came cleaning: Mojibake (mis-encoded characters), bad dates recovered from URL paths, untitled posts where the title had to be pulled from the first line of body text, comment sections and boilerplate stripped out. The cleaning script ran across 3,975+ files.

Then there’s the social layer. The Twitter/X archive: 60,689 tweets spanning December 2006 to December 2026. Full export, parsed from two JSON files, summarised by year. Peak year was 2016 — 7,371 tweets. Top mention was @stkildafc, which will surprise nobody who knows me.

LinkedIn: 7,818 connections, 11,274 posts, 20-position career timeline from Aspect Computing in 1984 to now.

The stack

Quartz v5 — a Markdown-to-website framework built for digital gardens. Handles full-text search, graph view, backlinks, tag pages, and folder navigation out of the box.

Cloudflare Pages — hosting. Auto-deploys every time code is pushed to the main branch.

Python 3 — all the scraping, cleaning, and frontmatter generation.

GitHub Actions — the frankarr.com sync runs every Monday morning automatically.

Browse by era, not just by date

One thing I wanted to get right was context. A post from 2007 means something different depending on whether I was at Microsoft in Redmond, ninemsn in Sydney, or leading technical evangelism across APJ.

So every post is tagged with an era:

Aspect Computing (1984–1991) — mainframes, minis, PCs, pre-internet

Microsoft (1991–2014) — 23 years, 8 roles, two countries, five cities

Telstra (2014–2018) — API strategy, muru-D mentor, developer relations

Amazon Web Services (2018–2024) — SA leadership across ANZ and APJ

Now (2024–) — career break, London, building in public

Each era page has the full LinkedIn role breakdown for that period. When you read a post from 2009, you know I was running Windows Digital Media evangelism across APAC at the time.

What’s still being built

Navigation is mostly there — breadcrumbs on every page, folder structure by platform and era. The main gap is a persistent top nav bar (linking Home / Browse by Platform / Browse by Era), which is next.

The “Browse all posts” section on era pages is showing empty — that’s a Quartz plugin issue with custom frontmatter fields that I haven’t cracked yet.

Individual LinkedIn posts (11,274 of them) are documented by count only right now. Full import is a future project.

What I actually found

Honestly? The main surprise was how consistent the themes were.

Scroll through 23 years of MSDN posts and the same things keep coming up: developer community, local software ecosystem, Australia punching above its weight in tech, the gap between what gets built here and what gets noticed globally.

Same themes I’m writing about now, just with different tools.

The archive makes that visible in a way that no single platform could. It’s not just a backup. It’s a record of how someone’s thinking evolves — or in this case, how it stays remarkably consistent — over 40 years of working in technology.

If you want to have a dig around: wiki.frankarr.com

Related reading

If this sparked any curiosity about the archive project, here’s the backstory:

I Spent a Weekend Archiving 23 Years of My Digital Life. Here’s What I Found. — where the idea started. The original digital dossier post.

Mapping My LinkedIn Journey: 23 Years of Professional Connections — the LinkedIn data deep dive that fed into the wiki’s LinkedIn section.

Twenty Years on X — What 35,000 Tweets Actually Look Like — I wrote this in September working from a partial export. The full December archive has 60,689 tweets. The September numbers were wrong. The conclusions hold.