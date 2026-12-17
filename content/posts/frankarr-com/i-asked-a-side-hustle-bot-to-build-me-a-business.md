---
title: "I asked a side hustle bot to build me a business."
platform: "frankarr-com"
era: "now"
date: "2026-11-02"
source_url: "https://frankarr.com/2026/11/02/i-asked-a-side-hustle-bot-to-build-me-a-business/"
---

I didn’t spec it to death. I added a bot, Side Hustle CEO, to Grok Bot, asked it for ideas adjacent to SmallBizAI.au, and told it to pick something it could actually build. A few ideas came back. AI Price Watch. An AI Trust Register. Pickup: a comparison site for AI receptionists.

Pickup won because the category is real, the vendors are findable, and the gap was obvious. I couldn’t find a proper Australian and UK comparison with verified pricing and an honest methodology. That was enough.

What the bot actually built

A static site. 38 pages. One Python script that reads a CSV and generates the whole thing: vendor pages, a comparison table, JSON-LD structured data and a sitemap. A 100-point mystery call rubric for scoring vendors. A GitHub Actions pipeline so that merging a pull request publishes the site automatically.

Not a prototype. A thing you could hand to someone.

The timeline is tighter than you’d expect.

Oct 16: idea picked.

Oct 17: code on GitHub, the pipeline live, first publish from a PR merge at 2:27pm AEDT.

Oct 18 to 26: price checks across 35 vendors, partner terms, Valory deal confirmed in writing.

Oct 30: first mystery calls made.

Nov 5: official launch.

Idea to live site: about a day.

It wasn’t all smooth. On 30 October one vendor’s test line (Solve8 CallMate) failed to connect, and a couple of vendors never called back. That’s normal for mystery calls, and it’s exactly why the testing takes time.

My job in all of this

Seven decisions, mostly. 1/ Which idea to back. 2/ The MailerLite group for the newsletter. 3/ Which accounts to actually test-call. 4/ The DNS setup. 5/ The nav update on SmallBizAI.au, And two independence calls: we never pay for trials to test a vendor, and any affiliate link is labelled, with deals never affecting scores or rankings. These were also the things that couldn’t be automated easily.

I uploaded a zip file once, before the GitHub pipeline existed. After that I just merged pull requests.

The decision-maker role felt minimal in the moment. Looking back, those seven decisions are what made it a real business rather than a demo. The bot could build the rubric but not decide which vendors were worth calling. It could generate the site but not pick which idea had a market, or decide what Pickup would and wouldn’t take money for.

The honest verdict

It was straightforward. That’s the part that surprised me.

I expected more friction, more “the AI got confused here” or “I had to fix this myself.” There were small things. But the overall shape of the project, from brief to live site with a functioning data pipeline, went roughly the way I’d hoped.

That’s not a claim that AI is amazing. It’s a more boring observation: the resistance I’d mentally budgeted for wasn’t there. If you’re sitting on a side project idea and you’ve been assuming it’ll take more effort than you have available, that assumption is probably worth revisiting.

Where Claw came in

Different tool, different job. The bot builds. Claw operates.

Drafting the launch post, the newsletter, keeping the ops layer running: that’s Claw’s work. Same underlying technology, different strengths. I’m not sure a single AI tool would have done both halves as well.

The so what

Pickup launches Thursday 5 November at receptionists.smallbizai.au. It’s already live, been online for 20ish days.

31 AI receptionists compared and ranked, with 4 more listed in separate groups (phone systems with AI, and global services priced in USD). Verified pricing, an honest methodology, and mystery call testing has started, with the first scores to be published as calls are completed and more to come.

There’s one commercial arrangement in place: Valory, an Australian AI receptionist (visit Valory). It’s disclosed, and the independence policy is on the site: deals never affect scores or rankings.

Thinking about a side project? This is one way to start.

If you run a small business and you’re weighing up an AI receptionist, compare them on Pickup before you sign up for anything.