---
term: "Context engineering"
summary: "Deciding what an AI gets to see for a task, and how it gets there. Too little and it guesses from weaker sources; too much and the detail rots."
aka: []
group: right-information
pubDate: "2026-12-05"
related: []
visual:
  kind: image
  src: ../../assets/glossary/context-engineering.png
  alt: "A meeting table laid out for a kickoff with just four items in a neat row: two white folders, a project brief and one violet folder. On the floor beside it stands a tall stack of many more folders, kept off the table."
  caption: "Out of everything available, only what the task needs makes it onto the table, including the one source that holds the answer."
draft: false
---

Context engineering is deciding what an AI gets to see while it works on a task. You don't throw everything at it, and you don't leave it with nothing. You choose the sources it needs for this job, right now.

It reminds me of a project kickoff. You agree the scope first, then work out what it takes to deliver: which data sources, which documents, which experts you bring into the room. Nobody invites the whole company, and nobody runs the project from an empty table.

Leave out what it needs and the AI fills the gaps itself. It falls back on its training data or a public web search, and the answer is weaker than it needed to be. Take a company's sales figures. The published numbers often lag behind, while an internal or third-party dataset may hold something far more recent. If that dataset was never brought into the kickoff, the AI won't touch it, and it may confidently hand you the older figure. The expert who actually knew the answer was left off the invite list.

Overload it and you hit different problems. The more you load in, the less reliably a model recalls and uses any one piece. Researchers at Chroma named this [context rot](https://research.trychroma.com/context-rot) in 2025, and it sets in well before the [context window](/glossary/context-window/) is full. When the window does fill, older material gets summarised or dropped. Every extra token costs money too. And when two sources disagree, the AI struggles to reconcile them, because nothing in front of it says which one to trust. There's insufficient context to understand the context.

The engineering is in how you deliver it. Some sources are best uploaded as files, some reached through connectors, some written into the instructions. It covers more than documents, too: instructions, the conversation so far and anything the AI looks up all share the same space. Instructions you keep retyping can become permanent context, saved as a [skill](/glossary/skills/) or a [memory](/glossary/memory/), so the AI picks them up when the task needs them.

I see it as a level up from prompt engineering. A well-written prompt still matters, but it's now one part of a system you design. The name was [popularised in June 2025](https://simonwillison.net/2025/Jun/27/context-engineering/) by Shopify's CEO Tobi Lütke and picked up days later by Andrej Karpathy, and Anthropic's guide to [context engineering for agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) is a good next read.

If I had to put it in a line: build context, not prompts.
