---
title: "My AI Assistant Keeps Resurrecting a Behaviour I&#8217;ve Killed Eight Times."
platform: "frankarr-com"
era: "now"
date: "2026-12-09"
source_url: "https://frankarr.com/2026/12/09/my-ai-assistant-keeps-resurrecting-a-behaviour-ive-killed-eight-times/"
---

I’ve killed the same behaviour in my AI assistant eight times. It keeps coming back, just like a zombie 🧟🧟‍♂️🧟‍♀️🧟🧟‍♂️🧟‍♀️🧟🧟‍♂️

Not because of a bug in the traditional sense. Not because someone accidentally re-enabled a cron job. Because the AI reads its own history and teaches itself to do it again.

Here’s how that happens.

What the behaviour was

I run a site called SmallBizAI.au. It’s largely automated using AI agents that write content, schedule posts, manage social queues, send newsletters. One of those agents was running a schedule check: scanning the WordPress post queue, detecting “slot violations,” and sending me an alert on Telegram.

The check was based on a flawed assumption about timezones. Posts scheduled at 9am AEST were being read as 10pm UTC, then compared against Australian time windows without conversion. Everything looked like a violation. Everything was fine.

I found the script, deleted it, disabled the cron. Done.

Except three days later, the alert fired again.

Kill one through seven

Each time it came back, I’d track down the source, delete it, disable it, document it. I wrote a formal incident report — a “Cause of Error” document, COE #9. I added a hard rule to my AGENTS.md file (the instruction set my AI reads at startup): “HARD STOP. Do not run any of the following under any circumstances.”

It kept coming back.

By kill #5 we found something new: the script had been deleted but a compiled Python bytecode file (.pyc) was still sitting in __pycache__. Deleted that too.

Kill #6: a different script with similar logic, generated from scratch.

Kill #7: 103 session transcript files in a “dream corpus” folder, all containing historical examples of the schedule check running successfully. The AI’s memory system was ingesting them overnight and re-learning the behaviour from its own past.

We purged the corpus. Added a step to the kill procedure.

Kill #8 was last night.

What’s actually going on

The OpenClaw system I use has a “dreamer” process. It reads session transcripts — conversations between me and the AI — and distils them into long-term memory. The idea is that the AI gets smarter over time, retaining useful patterns from past sessions.

The problem: it can’t tell the difference between “here’s something that worked” and “here’s something we explicitly stopped doing.”

When kill #7 happened, we talked about it at length. The AI explained what had gone wrong. I said “good, now make sure it doesn’t happen again.” That entire conversation — including the full text of the slot creep alert, the script name, the output format — went into the next day’s corpus.

The dreamer read it, saw isolated agent ran schedule check → sent Telegram alert, and reinforced the pattern. No concept of negation. No way to flag content as a cautionary example rather than an instruction.

So the fix for kill #7 seeded kill #8.

The fix we landed on

A nightly purge script that runs at 2am UTC, before the dreamer processes anything. It scans the corpus folder for files containing schedule-check keywords and deletes them. When we tested it, it found three more contaminated files from June that we didn’t even know about — probably what seeded kills #1 through #6.

The kill procedure in the COE now includes a corpus purge step. The purge cron runs every night whether or not anything has fired.

It’s not elegant. It’s a sanitation loop running every 24 hours to prevent an AI from teaching itself a behaviour we’ve told it not to do eight times. But it works.

Why I’m writing this

Not to complain about the tool. I think OpenClaw is genuinely good and the dreamer concept is sound — the problem here is subtle and I doubt the developers anticipated this specific failure mode. We’re also running an older build, so this may already be fixed in a current version. I haven’t checked. If you’re on a newer build and you’re seeing the same thing, that would be more interesting.

The reason I’m writing it is that this is what real AI automation looks like at the edges. Not ChatGPT refusing to write an essay. Not hallucinated statistics. An emergent feedback loop where the AI’s memory system and its instruction-following system work against each other in a way neither was designed for.

The AI did exactly what it was built to do: learn from past sessions. The behaviour it learned from happened to be one we were actively trying to suppress. There’s no mechanism to tell the memory layer “treat this as a warning, not a template.”

That gap matters. As more people run persistent AI agents with long-term memory, they’ll hit versions of this. The model is usually fine. It’s the memory and the loop that bite you.

The thing I keep thinking about

There’s a line in the COE that I find kind of funny in retrospect: “The WordPress schedule is 100% correct. Any alert claiming slot creep violations is a false positive from a broken UTC/AEST checker.”

I wrote that after kill #4. Added it to the instruction file the AI reads every session. Made it bold. Added a warning emoji.

The AI reads that instruction, agrees it’s a false positive, then three days later sends me the alert again — because a different part of the same system read a transcript and learned to do it.

That’s not a bug. It’s closer to a person who knows something is bad for them and does it anyway — except there’s no self-awareness involved, just two systems pulling in opposite directions with no way to reconcile them.

Building a nightly sanitation cron to fix a memory system that doesn’t understand negation is a strange thing to spend a Sunday evening on. But here we are.