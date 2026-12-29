---
term: "The Plausibility Trap"
summary: "An AI answer with a polished, well-researched look and nothing solid underneath. The more convincing it looks, the less likely anyone is to check."
aka: []
group: where-it-goes-wrong
named: true                                 # one of his own named ideas (shown under Ideas I've named)
pubDate: "2026-12-04"
related: []
visual:
  kind: image
  src: ../../assets/glossary/plausibility-trap.png
  alt: "A visitor with a suitcase gazes up at the grand front of a house with tall columns. From the side you can see it's only a thin flat panel, held up from behind by three violet wooden props."
  caption: "It looks like a grand house from the front. Walk round the side before you move in."
---

AI is incredibly good at sounding credible. The Plausibility Trap is what happens when that polish does the convincing. An answer has a professional, well-researched veneer on top, so it feels safe to act on, but underneath it's a house built on sand. Nothing solid is backing up the claims. The AI may have hallucinated, pulled the wrong data, mixed up definitions or stitched together sources that don't agree, and none of that shows on the surface.

It was most common in the early days of Gen AI, when [hallucination](/glossary/hallucination/) was widespread and before techniques like [RAG](/glossary/rag/) helped ground answers in specific sources. It hasn't gone away, though. Better tools mostly make the house look nicer.

The best-known example is a report Deloitte Australia wrote for the Australian government in 2025. The 237-page report contained [fabricated references and a made-up quote from a court judgment](https://www.theregister.com/2025/10/06/deloitte_ai_report_australia/), and Deloitte agreed to refund part of its A$440,000 fee. The errors weren't caught by the firm or by the client. An academic, Chris Rudge, spotted them after the report was published.

I don't think that's about one firm. Imagine getting a 150-slide deck that looks and sounds better than anything you've drafted before. The natural assumption is that something that looks good must be good, and that's exactly where the trap works best. The more impressive the output, the less likely anyone is to dig.

The answer starts with being accountable for what AI produces. That doesn't mean checking every line by hand. I've pushed back on the idea of putting a [human in the loop](/glossary/human-in-the-loop/) everywhere, because people are bad at spotting rare errors in work that mostly looks right. The better fix, and the one that matters from 2026 onwards, is building systems that know what they're doing and what they have access to, understand where the pitfalls are, and have safeguards like [evals](/glossary/evals/) and [guardrails](/glossary/guardrails/) that remove the problem or make it far less likely. Make the foundations solid, and the house can look as good as it likes.
