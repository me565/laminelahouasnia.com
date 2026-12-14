---
term: "RAG"
fullName: "Retrieval-augmented generation"
summary: "A way of letting AI consult a library it was never trained on, so its answers point back to a real source. Great for words, not for numbers."
aka: ["retrieval augmented generation"]
group: right-information
pubDate: "2026-12-02"
updated: "2026-12-03"
related: ["humans-are-terrible-fact-checkers", "economics-of-agentic-ai"]
visual:
  kind: image
  src: ../../assets/glossary/rag.png
  alt: "A woman sits at a reading desk beside a tall bookshelf. One book is missing from the shelf, leaving a gap; that book, the only violet one, lies open in front of her, and she points to a line on its page."
  caption: "Before answering, it goes to the library and pulls the right book. The gap on the shelf shows exactly where the answer came from."
---

AI models are incredibly powerful, but they only know what they've been trained on. That's mostly public text, and it's always finite. Ask about something live, or something private that was never in the public domain, and the model simply doesn't have it.

RAG is a way of extending its reach. The idea and the name come from [a 2020 paper by Patrick Lewis and colleagues at Facebook AI Research](https://arxiv.org/abs/2005.11401). Think of it as saying to the AI: great that you've got your own training, but for this topic you need to go and consult this library of books.

It works in three steps. First the library gets indexed. When a question comes in, the AI searches that index and pulls out the most relevant passages (chunks of text, essentially). Those passages are then added to what the model already knows before it answers. The result is an answer grounded in a specific source you can check, which helps with trust and cuts the risk of hallucination.

One example I've come across is a business sitting on years of its own published reports. Out of the box, an AI model has never read any of them. Index them, let the AI search them, and every answer points back to a real report the business can stand behind.

Where RAG falls short is numbers. It searches text, so it can find a growth rate quoted in a report... but a report is a snapshot in time, and the statistics behind it get updated quarterly or annually. And if the number needs calculating, say market size per capita, it's probably not written down anywhere. You'd need to retrieve the market size, retrieve the population and divide one by the other. That's a calculation, and RAG can't do it. For that, the AI needs a calculator pointed at the actual database.

In short, RAG extends what AI knows and grounds its answers in real sources. Use it for words, not numbers.
