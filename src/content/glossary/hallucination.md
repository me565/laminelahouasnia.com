---
term: "Hallucination"
summary: "When an AI states something false with complete confidence. It sounds exactly as sure as the parts that are true, which is what makes it dangerous."
aka: ["hallucinate", "hallucinates", "hallucinated", "hallucinating"]
group: where-it-goes-wrong
pubDate: "2026-12-02"
related: ["the-plausibility-trap", "humans-are-terrible-fact-checkers"]
visual:
  kind: image
  src: ../../assets/glossary/hallucination.png
  alt: "A man walks calmly across a rope bridge over a deep gap. Every plank looks the same, but two steps ahead of him one plank is only a thin sheet of violet paper. He hasn't noticed."
  caption: "Every plank looks just as solid. He won't know which one isn't until he steps on it."
---

A hallucination is when an AI tells you something that isn't true, and says it with exactly the same confidence as everything else.

To understand why it happens, you have to remember what these models actually are: prediction engines. Their job is to predict the next word, and they'll always do their best to produce one, even when they don't have a high level of certainty about the answer. On top of that, they've mostly been trained and scored in ways that reward giving an answer over saying "I don't know". So a confident guess wins over admitting uncertainty.

Things also get blurred. Different facts can look very similar to a model, so ask it about one thing and it may conflate it with something it read somewhere else that looked alike. That's why I'd say a hallucination is rarely invented out of nothing. It's always made from something. It's just not made from the right ingredients to be true.

The effect is what worries me most. Picture a rope bridge where every plank looks solid, and one of them is only paper. Because AI writing is so fluent and plausible, you read it and think: that looks good, that makes sense. The tone doesn't change when it's wrong. A made-up statistic sounds exactly as sure as a real one, so nothing warns you which plank to avoid.

This is where people tend to get caught out. They check the first few claims, find them right, and relax. The wrong one is usually the specific detail: a number, a date, a name, a quote.

There are ways to reduce it. Grounding the AI in real sources, as with [RAG](/glossary/rag/), helps a lot, and so does asking it to show where each claim comes from. But they reduce hallucination rather than eliminate it. For anything that matters, the specific facts still need checking against a source. Check the planks that carry the weight.
