---
term: "Model collapse"
summary: "What happens when AI learns from AI: each generation copies the last, the unusual details vanish first, and everything drifts towards a bland average."
aka: []
group: where-it-goes-wrong
pubDate: "2026-12-02"
related: []
visual:
  kind: image
  src: ../../assets/glossary/model-collapse.png
  alt: "Three framed pictures of flowers in a vase, each a copy of the one before. The first is rich and detailed with one unusual violet flower; by the third, only a few plain identical flowers are left. An artist at an easel paints a fourth, even simpler version, copying the third picture rather than the original."
  caption: "Each copy is made from the last copy, not the original. The unusual flower is the first thing to go."
---

AI models are only as good as what they've learned from. Their power comes from enormous amounts of training data: billions of examples that teach them, essentially, which word is most likely to come next. More data has meant better models, and every new release has been fed by fresh corners of the public domain that hadn't been scraped yet.

Now, we're running out of those corners. Almost everything public has already been collected and fed in. So the industry has started turning to synthetic data, text written by AI, to train the next generation of AI. On paper that's very efficient. The catch is that you're feeding a model's output back in as its input.

Think of it as asking an artist to draw a picture of a photo. Then you hand that drawing to another artist and ask them to draw it. Then another, and another. Each copy loses a little, and by the time you get to the tenth, you've drifted a long way from the original.

That drift is model collapse, a name that comes from [a 2023 paper by Ilia Shumailov and colleagues](https://arxiv.org/abs/2305.17493). And what goes first isn't random. The rare, unusual details disappear first, and what's left slides towards a bland, safe average. Statisticians have long warned about the [tyranny of averages](https://en.wikipedia.org/wiki/Tyranny_of_averages), and here it's built into the training itself.

It isn't only a deliberate choice, either. The web is filling up with AI-written content, so even a fresh scrape of the internet now swallows AI output by accident (some of it slop that nobody checked).

Synthetic data isn't automatically fatal, though. The problem comes when it replaces real, human-made data rather than being mixed in carefully. Original data, from real people and real signals, is becoming more valuable as a result.
