---
term: "Vibe check"
summary: "Judging an AI process by running it a couple of times and seeing if the output feels right. A fine start, but no substitute for evals."
aka: ["vibe checks", "vibe-checking", "vibe checking"]
group: building-trust
pubDate: "2026-12-02"
related: ["crisis-of-consistency"]
visual:
  kind: image
  src: ../../assets/glossary/vibe-check.png
  alt: "A cook with his hands behind his back leans over the first of seven soup bowls on a long counter and sniffs it, eyes closed and smiling. Further down the row, near the serving hatch, one bowl is violet: the bad one, about to go out unchecked."
  caption: "One bowl smells fine, so the whole batch must be fine. The one that isn't is further down the line."
---

Outside of AI, we'd call it a sniff test. Something smells the way it should, so it passes. You haven't really examined it, but it seems right, and that's enough to move on.

A vibe check is the same approach applied to AI: an agentic workflow, a skill, a prompt, an automated process. You run it a couple of times, it produces the output you were looking for, and you assume you've cracked it. It's doing what you need, so you've done enough checking.

The trouble is that a couple of good runs tell you very little. AI doesn't give you the same answer every time, so two good outputs say nothing about the twentieth, or the two-hundredth. And the moment something changes (a new model, a tweaked prompt, different data coming in), the old vibe check no longer counts, but it still feels like it does.

The grown-up, professional version is evals, short for evaluations. Instead of eyeballing a few outputs, you set out what good looks like across several criteria, build a set of test cases, and measure accuracy systematically. Because it's repeatable, you can run it again every time you change something and see whether you've made things better or worse. Vibe checks are manual, so they can't scale like that, and they depend on whoever happens to be looking.

I saw this in my own work on the illustrations for this site. The first few images looked great, and it would have been easy to call the process done. Once I started logging every image against the same checks, only three in ten were passing first time. That log was the step from vibe check to eval.

Vibe checks still have their place. They're the right way to start, and they catch things a scorecard can miss, like tone. And evals aren't perfectly objective either: a person still decides what counts as good. They're just consistent.

A vibe check tells you it worked once. An eval tells you it keeps working.
