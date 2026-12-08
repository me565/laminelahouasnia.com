---
term: "Loop engineering"
summary: "Designing an automated cycle where AI does the work, scores it, fixes what fell short and scores it again, until it's good enough. It only works with a way out and scores you can trust."
aka: []
group: how-ai-works
pubDate: "2026-12-04"
updated: "2026-12-08"
related: []
visual:
  kind: image
  src: ../../assets/glossary/loop-engineering.png
  alt: "A paper conveyor belt loop runs clockwise. Under a gantry of three dials, a stamp grades each page. A page stamped A turns off into an out-tray, next to a bin holding a crumpled rejected page. A page stamped C sits under a marker pen that has struck out a line and written a violet correction. Another corrected page rides back towards the gantry to be graded again."
  caption: "Scored, fixed, scored again. The page only leaves the loop once it passes, and every lap costs tokens."
draft: false
---

Most of us still use AI one request at a time. We ask, read the answer, then ask again. Loop engineering takes you out of that back and forth. You design a cycle where the AI does the work, checks it, fixes what fell short and checks again, until the result is good enough.

Take an article. First it runs through evals, tests that score it against criteria you've set, so you can see where it gets 90% and where it gets 60%. A second step takes the article and those scores and comes up with specific fixes (shorten paragraph three, link two sections better, swap a heading), then makes them. The new version goes back through the same evals to see what improved and whether anything got worse. The better version is kept, the worse one is thrown away, and the new scores feed the next round. An article is just my example. The same cycle works for code, images, research, anything you can score.

A loop also needs a way out. Some people cap the number of rounds, based on how many tokens each one burns. Others stop once the scores hit a target. Many do both and stop at whichever comes first. Without a proper stop, a loop just keeps burning tokens, so a spending limit with the model provider is a sensible backstop.

Now, there's a catch. [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law), named after the economist Charles Goodhart, says that when a measure becomes a target, it stops being a good measure. Left alone, a loop finds the cheapest way to raise its score, and an article can hit 90% while getting blander. Humans writing the evals, especially the ones about taste, is the starting point. The rest comes down to how the system is built. Keep the judge apart from whatever does the rewriting, hold back some tests the loop never sees, and check now and then that the judge still scores the way a person would. That makes you the human on the loop rather than in it. You sample the output to catch drift instead of approving every round.

I'm building one for the illustrations on this site. Each draft is checked for meaning, then anatomy, then style before I see it. My rule is three attempts, then it comes to me, and we either change the idea or live with the flaw. The next step is an outer loop that rewrites its own instructions from its failures, so the next image passes first time. Before I let it do that alone, I want to see the edits it proposes. If enough of them are ones I'd have made myself, it earns the right to run without me.

Loop is one of those words, like agent, that now gets used for almost everything, so I find two names useful. A task loop keeps working on one job until it's good enough, with the same instructions every round: the agent's own act-and-check cycle inside the [harness](/glossary/harness-engineering/), plus the scoring and fixing above. An instruction loop sits a level up. It looks across many finished jobs and rewrites the instructions themselves, so the next job starts better. Laurie Voss [uses task loop](https://www.oreilly.com/radar/what-the-hell-is-a-loop-anyway/) for much the same idea, and others simply talk about inner and outer loops.

The name took off in June 2026, when Peter Steinberger and Boris Cherny both said they'd stopped prompting their coding agents and were designing loops to do it instead, and [Addy Osmani wrote it up as loop engineering](https://addyosmani.com/blog/loop-engineering/).
