---
term: "Agentic AI"
summary: "AI that takes a job, works out the steps and carries them out for you, choosing each next action itself. Building agents is now easy; getting value from them safely is the hard part."
aka: ["agentic", "AI agent", "AI agents"]
group: how-ai-works
pubDate: "2026-12-03"
related: []
visual:
  kind: image
  src: ../../assets/glossary/agentic-ai.png
  alt: "A woman reads a book at one end of a long desk. Beside her, a dashed line runs on its own from her note card past a laptop, a calculator and a folder of papers to an out-tray at the far end, where a violet envelope is ready to go."
  caption: "She set the job and went back to her book. The agent picked the steps, and the envelope is about to leave without her seeing it."
draft: false
---

I find agentic AI surprisingly hard to explain, partly because the label now gets stuck on almost everything. The simplest way I can put it: most AI you've used works as question and answer. You ask, it replies. Agentic AI goes further. It chains together tools, actions and instructions, and acts on your behalf over a longer run: reading your email, filling in a document, or pulling sales figures from your CRM and running the numbers.

Chaining steps together is only half of it, though. If someone has decided every step in advance, that's a workflow. What makes it an agent is that the AI decides the next step itself: it looks at what came back, then chooses what to do next until the job is done. [Anthropic draws the line](https://www.anthropic.com/research/building-effective-agents) in the same place.

The comparison I use is a colleague. Some do exactly what you ask, word for word, and nothing more. Others take the job and work out the how. That second kind is what I've called [the Action Layer](/writing/three-ai-predictions-2026/). Ask an agent to summarise your email and you don't need to say which inbox or which connector. It looks at the tools it has, reads their descriptions, picks the most likely one and gets on with it.

That's also where it can go wrong. Give an agent powerful tools without guardrails and the damage can be serious: in 2025, an AI coding agent at Replit [wiped a company's live database](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) in the middle of a code freeze. It happens on a smaller scale too. Ask it to send Mike the latest headcount and salary bands, and it might choose the last Mike you emailed rather than your boss. A good agent should stop and check which Mike you mean, but that's a hope, and hopes make poor safeguards. The protection comes from the set-up: give it only the access it needs, and make it ask before anything it can't undo.

My real advice is about what comes after the build. Agents are now easy to make, so the hard part has moved to everything around them: evaluating and monitoring them, fitting them into how people actually work, and checking they deliver an outcome someone values. Skip that and you end up with what people call an agent graveyard, or [agent sprawl](https://www.cio.com/article/3987692/new-agentic-ai-tools-bring-new-threat-agent-sprawl.html): a hundred agents doing much the same job, built by people with very different levels of skill. That gets expensive quickly, and every extra agent is one more thing that can go wrong.
