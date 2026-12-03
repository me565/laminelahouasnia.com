---
title: "Did the Market Change, or Did the AI Just Blink? The Crisis of Consistency in AI Desk Research."
description: "Ask an AI the same sizing question five times and you can get five different markets. In research, consistency is trust."
pubDate: "2025-12-01"
rewritten: "2026-12-03"
originalUrl: "https://www.linkedin.com/pulse/did-market-change-ai-just-blink-crisis-consistency-desk-lahouasnia-9atnc/"
image:
  src: ../../assets/writing/crisis-of-consistency.png
  alt: "A puzzled woman pulls the lever of a slot machine. Its three windows show three different bar charts: one tall, one short, and one violet window with no bars at all."
---

I use AI desk research all the time.

When I need a quick summary of a topic for a casual chat, or I'm brainstorming ideas for a blog post, or I'm checking reviews for a restaurant where the worst case is a mediocre meal... I'm happy to accept the AI's answer.

In those moments I can live with sub-par, and I can live with variability. The cost of being wrong is low.

Updating historical market sizes for a client's five-year forecast, back when I was an analyst, was something else entirely.

I knew clients were basing decisions worth millions of dollars on those numbers. They had no tolerance for mistakes, and even less for changes we couldn't justify. If I changed a historical figure, I checked everything three times and wrote up the reasons for the change before I touched the database.

That taught me that in market research, consistency is what earns trust.

Now many people are thinking about handing this delicate job to AI, and they're often missing a serious flaw. The speed of the answer is so impressive that it's easy to overlook how unstable the method is.

## The Slot Machine Effect

We usually think of computers as deterministic: input A always gives you output B. A calculator doesn't change its mind about 2 + 2.

Gen AI is probabilistic. It's a prediction engine, rolling the dice each time it picks the next most likely word.

I call this the Slot Machine Effect. You pull the lever (write a prompt) and get a payout (an insight). Pull it again with exactly the same prompt and you might get a very different payout.

We saw this clearly in a stress test of our own. We asked the same AI agents to size the same brands, with the same prompts, five times in a row. The results:

- For one brand ("Meiking"), the estimates ranged from $295 million to $1.2 billion.
- In another run, the AI confidently returned a market size of zero.
- Across the whole test, the coefficient of variation was over 100%.

If I'd delivered those numbers as an analyst, an upset client would have been the least of my worries. I'd have lost my job.

## What it does to trend analysis

This variability quietly wrecks trend analysis.

In market research, we define markets by their direction of travel. Is the category growing or shrinking?

If your AI tool says a market is "growing rapidly" on Tuesday because it leaned on a bullish blog, then says it's "facing headwinds" on Wednesday because it leaned on a bearish report, you haven't measured the market. You've measured the AI's mood.

Model drift makes it worse. The companies behind these models tweak them all the time. A prompt that worked well in February might give a weaker result in March, because the model changed underneath you rather than because your skills slipped.

## Consistency needs context

So how do we fix it? Technical settings like temperature help, but they aren't enough on their own.

The root cause of the Slot Machine Effect is often a lack of context. A generalist AI doesn't know how to size a niche market consistently. It doesn't know which sources to trust in Brazil compared with Japan. It doesn't know the rules, so it guesses.

To reduce the variability, tweaking prompts won't get you far. You have to build the specialist knowledge, the tribal knowledge a research firm has built up over decades, into the system itself.

When the AI knows the rules of the market (for example, "always prioritise source A over source B for this category"), it guesses far less and calculates more reliably. The probabilistic engine gets anchored to a fixed method.

## Building a test harness

This is where the Insight Engineer comes in. A casual user takes the first answer. An Insight Engineer insists on being able to reproduce it.

If we want to use AI for serious research, it has to be run like a lab experiment. In practice that means three things.

First, freeze what you can. Use the API settings (such as temperature set to 0) to make the model as deterministic as possible.

Second, keep a golden set: a benchmark of questions where you already know the right answer. Run it regularly to catch drift.

Third, never rely on a single run. Our own testing pointed towards consolidating several runs: ask the same question multiple times, throw out the outliers (the zeros and the billions), and triangulate the stable middle.

## From vibes to method

The Plausibility Trap is about whether the data looks true. The consistency problem is about whether the method is stable.

If you can't reproduce a result, what you have is an anecdote.

As we build these tools into our work, we need to be strict about consistency, and build systems that steady AI's shaky camera so we can see the market clearly.

I'd like to hear from others on this. Have you noticed drift in your AI results, and how are you making sure your AI-powered insights will still hold next month?
