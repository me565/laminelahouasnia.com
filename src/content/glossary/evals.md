---
term: "Evals"
fullName: "Evaluations"
summary: "A fixed set of scored checks that every AI output is tested against, every time. They catch the problems you can define, so people can spend their time on the ones you can't."
aka: ["eval", "AI evals"]
group: building-trust
pubDate: "2026-12-03"
related: []
visual:
  kind: image
  src: ../../assets/glossary/evals.png
  alt: "A single report lies on a test bench, wired to a panel of five meters. Four needles sit calmly in the middle. The violet one has swung hard to the right, flagging a problem on the page."
  caption: "Five checks on one report, each with its own score. One of them has caught something."
draft: false
---

Insight work is under pressure to scale. More reports, produced faster, with AI doing a growing share of the writing. Nobody wants to publish something full of AI slop: the em dashes, the tidy "it's not this, it's that" arguments, the lists of exactly three. You could ask someone to read every report looking for those habits, but that's a vibe check at best, and a tired human in the loop at worst. Habits like these are exactly what a system should be catching.

That system is an eval, short for evaluation. You write down what good looks like, turn it into checks, and run every output through the same checks in the same way, every time. Some checks are simple enough for code: count the em dashes, flag a banned phrase. Others need judgement, so a second AI model reads the output and scores it, an approach known as LLM as a judge.

A proper eval usually runs as a suite, testing several things in one go: signs of slop, factual accuracy, whether every claim has a citation, whether the writing matches your house style, and whether the answer stays consistent from one run to the next. Each check gets its own score, and each is measured against a golden set, a collection of examples you've already agreed are right. Because the whole thing is repeatable, you can run it every time you change a prompt or swap a model, and see straight away whether things got better or worse.

Evals have their limits, though. They only catch what someone thought to define, so a new kind of mistake sails straight through until a check is added for it. Golden sets go stale as the work changes around them. And an AI judge has biases of its own (they tend to favour longer answers, and writing that sounds like their own), so the judge needs checking against people every so often.

The thing no eval captures well is taste: whether a piece is actually worth reading. That's where people still matter most. Let the evals clear away everything you can define, and spend your reviewers' time on the part only they can judge.
