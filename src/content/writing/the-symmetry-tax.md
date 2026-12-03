---
title: "The Symmetry Tax: How AI's 'Rule of Three' is Costing You Real Insight"
description: "AI loves tidy lists of three. That habit deletes outliers and inflates minor points, and it costs you real insight."
pubDate: "2025-11-24"
rewritten: "2026-12-03"
originalUrl: "https://www.linkedin.com/pulse/symmetry-tax-how-ais-rule-three-costing-you-real-lamine-lahouasnia-rarzc/"
image:
  src: ../../assets/writing/the-symmetry-tax.png
  alt: "A tray with three square compartments, each holding an identical white cube, sits on a table. Beside it, an irregular violet shape that fits none of the compartments tips over the table's edge."
---

I love the Rule of Three.

In communication it's hard to beat. "Blood, sweat and tears." "Stop, look and listen." When we present findings to a client, three strategic pillars stick in people's minds, while seventeen is a data dump. I use it all the time to make complex ideas land.

But using the Rule of Three to communicate an answer is very different from using it to find one.

The trouble with Gen AI is that it mixes the two up.

## Why AI loves a tidy list

Ask an AI for the drivers of a market trend or the risks of a new launch, and it will often hand you a neat, symmetrical list.

That comes from reinforcement learning from human feedback (RLHF). The models are trained to please us, and people are naturally drawn to symmetry. We reward answers that look complete and well structured.

So the AI has learned that a list of three looks like a correct answer, and a messy list of eight major factors and four minor outliers looks wrong. It ends up choosing symmetry over accuracy.

## What gets lost, and what gets inflated

This habit creates two separate risks for market research.

The first is omission. To fit a complicated reality into neat bullet points, the AI drops the outliers: the messy, weak signals that don't fit the main themes. Those outliers are often where the real insight is.

The second is inflation, and it's harder to spot. If there are only two strong factors, the AI will often promote a minor point to sit alongside them, just to make up a set of three. That creates a false equivalence, and teams end up spending time on small issues because the AI dressed them up as strategic pillars.

## Threes inside threes

I saw this recently when I tested an AI on a famously complex question: "What are the primary factors that influence purchasing behaviour in China?"

At first glance the response was impressive, long and detailed. But look at the structure.

Under "1. Digital Ecosystem & Platform Dynamics", it broke the drivers into perfect triads:

- Algorithmic discovery: 1. Short-video content, 2. Trending topics, 3. Influencer recommendations.
- Seamless journeys: 1. Low friction, 2. Impulse-driven shopping, 3. High conversion.

Even inside a long answer, it used the Rule of Three to tidy up the detail.

It's plausible, it's symmetrical, and at a high level it's even true. It's also reductive. To get that neat micro-symmetry, what did it leave out? Did it merge distinct platform mechanics? Did it drop a fourth, messier factor, like the role of private domain traffic (WeChat groups), because it spoiled the rhythm of the list?

By forcing the chaos of Chinese consumer behaviour into neat triplets, it gave a clean view of the market that may miss the messy edge cases where the real opportunity sits.

## Designing against it

Human-in-the-loop on its own won't fix this. Asking a person to check every AI summary by hand for missing nuance doesn't scale.

The fix is in how the workflow is designed. We have to set up our AI interactions to work against this bias on purpose.

In the early stages, that means using the AI to retrieve rather than to synthesise:

- Don't ask: "What are the top 3 drivers?"
- Do ask: "List every potential driver mentioned in the data, regardless of frequency. Do not group them. Prioritise outliers and contradictions."

The workflow should make the AI show its working before it tidies up the room.

As domain experts, our job is to stay with the messiness of how people actually behave. The Rule of Three is fine for telling the story at the end. Just don't let the AI use it to decide the story at the start.
