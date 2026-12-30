---
title: "Humans Are Terrible Fact-Checkers. So Why Is 'Human-in-the-Loop' Our Go-To AI Strategy?"
description: "Human-in-the-loop is everyone’s favourite guardrail, and on its own it fails. Delegate the task, never the responsibility."
pubDate: "2025-10-13"
rewritten: "2026-12-03"
originalUrl: "https://www.linkedin.com/pulse/humans-terrible-fact-checkers-so-why-our-go-to-ai-lamine-lahouasnia-rp6fc/"
image:
  src: ../../assets/writing/humans-are-terrible-fact-checkers.png
  alt: "A yawning man props his head on one hand, three coffee mugs beside him, as he checks a list of AI answers on a screen. Every line has a tick, including the violet one that says there are 25 hours in a day."
---

Last week, after the widely reported Deloitte AI incident, I asked my network what they saw as the single most important guardrail for our industry.

It was a landslide. 87% chose mandatory human-in-the-loop (HITL) review.

I understand the instinct, but I think it's dangerous. It rests on a rosy view of human oversight, and on its own, human-in-the-loop is a weak strategy for market research and consulting.

We like to treat human analysts as the gold standard next to AI. In practice, people get tired, bored and distracted. Consider three data points:

- Studies in legal e-discovery have found that lawyers reviewing documents can be surprisingly inaccurate, and AI now does that task more reliably.
- A recent study from the Stanford Human-Computer Interaction Lab found that "automation bias", where people over-trust automated systems, leads to a 25% increase in missed errors after just 20 minutes of review.
- Research from institutions like University College London (UCL) has shown that people can only spot AI-generated text accurately about 60% of the time.

Asking our best analysts to check every data point in a global market report or consulting study by hand is inefficient. It also wears down their motivation and, ironically, leads to more missed errors.

So setting HITL against AI validation misreads both of them. Trustworthy research comes from a workflow that uses what each does best.

## Who does what

The principle I keep coming back to is this: delegate the task, but never the responsibility. Think of a spell checker. Nobody expects a person to find every spelling mistake in a document any more, because software catches most of them. The editor's job moves up a level, to the flow, the argument and whether the piece lands. Nobody should be correcting an AI's spelling by hand.

So the answer is a system that protects methodological rigour, with people placed where they add the most, rather than people dropped into every step.

AI validation is the quality control that scales. A closed-loop RAG system, for example, is verifiable by design: it can't reach unvetted sources, and it has to stick to a consistent taxonomy. In my own work, a lot of our effort now goes into building these "check the checker" steps into the system itself.

That changes the human role. The analyst becomes the person who designs and oversees the system, making sure the checks are working as they should. Their review of the output stops being a low-value data check and becomes a strategic critique. They finally have time for the why behind the what, and for connecting the data to the client's commercial goals.

## How the two layers fit

The first layer is the system checking itself. A closed-loop tool can only draw on a vetted library of reports and datasets, so the basic fact-checking happens before a person ever sees the answer.

The second layer is the expert. Once the system has produced an answer with its sources attached, the analyst reviews whether it holds up strategically, knowing the underlying data has already been checked. Their questions move from what the answer says to what it means.

That's how you hand over the task without handing over the responsibility.

To show how easily a plausible fact slips past us, I put three data points near the top of this article. Two are true and one is made up.

Without using AI to check, how sure are you that you spotted it? It's a sobering exercise.
