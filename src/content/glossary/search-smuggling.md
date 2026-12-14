---
term: "Search smuggling"
summary: "When an AI guesses the answer first, then types that guess into its web searches, so the sources it finds agree with it. The citations look fine; the sample was rigged."
aka: ["smuggled search", "smuggled searches", "smuggling searches"]
group: where-it-goes-wrong
marketResearch: true
pubDate: "2026-12-14"
related: []
visual:
  kind: image
  src: ../../assets/glossary/search-smuggling.png
  alt: "A lawyer, seen from behind with his hands in his pockets, leans towards a witness in a witness box. His speech bubble holds a violet price tag, and her answering bubble holds the identical tag."
  caption: "Leading the witness: the answer is already in the question. Search smuggling does the same, with the AI's own guess typed into its searches."
draft: false
---

Search smuggling is when an AI guesses the answer before it looks, then searches for evidence that backs the guess, instead of searching first and seeing what the evidence says. The name comes from [Dan Shapiro](https://www.danshapiro.com/blog/2026/12/search-smuggling/), CEO of Glowforge and a senior fellow at Wharton's Generative AI Lab, in a December 2026 post that someone in my team sent me.

His example: asked what the priciest therapists in Seattle charge an hour, ChatGPT answered $250, and the searches it ran had $250 and $275 typed into them. Of course the results agreed. Across 1,075 runs of 11 models, 54% smuggled a price into at least one search. Turning up the thinking doesn't protect you: the models searched far more, which gave them more chances to smuggle. Their average answer of $274 sat well below the $447 he found in Medicare data.

It takes me back to a Google Power Searching course I did in 2012. One of the first lessons was that if you lead the search engine, you get results that agree with you. This is the same confirmation bias, running at machine speed, and you rarely see the query.

Think of a lawyer leading the witness: "You were at the bar at nine, weren't you?" The answer is already in the question, which is why courts don't let you ask leading questions of your own witness.

It bites hardest when people rely on the web search built into whichever AI assistant their company licenses. You can ask a neutral question and still have no say in how it gets turned into searches. I think the AI companies can fix this, but until they do, desk research needs a skill or prompt that searches neutrally when exploring and only types in a figure when the job is to check one. The catch is that the guess often creeps in several searches deep, so the fix has to watch the agent's own queries as well as your question. In a small test, Shapiro stopped it by pointing the model at his post before it started.

You can spot it by opening the steps and reading the searches. When I asked an assistant what market reports cost, it searched for a handful of well-known research firms by name. No price was smuggled, but the sample had already been narrowed to firms it had in mind. Check the queries, as well as the citations.
