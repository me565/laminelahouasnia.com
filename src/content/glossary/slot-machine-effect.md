---
term: "The Slot Machine Effect"
summary: "Gen AI gives a different answer each time you ask. That's welcome in creative work and a real problem when you need the same fact every time."
aka: ["slot machine"]
group: where-it-goes-wrong
named: true                                 # one of his own named ideas (shown under Ideas I've named)
pubDate: "2026-12-04"
related: []
visual:
  kind: image
  src: ../../assets/glossary/slot-machine-effect.png
  alt: "A desk calculator with a violet slot-machine lever fixed to its side. The display reads 2 + 2 =, and three paper slips underneath give three different answers: 4, 5 and 3."
  caption: "Same question, three pulls of the lever, three different answers."
---

Gen AI is probabilistic. Ask it the same question twice and you won't get the same answer, because every time it predicts the next word it's effectively rolling dice, within limits set by settings like [temperature and top-p](/glossary/temperature-and-top-p/). That's fine until you need a fixed answer. I call it the Slot Machine Effect: you want a deterministic outcome, but you're pulling the lever on a probabilistic process.

Take a simple market sizing question, like how big the pet care industry is in Japan. Run it through an AI tool out of the box and it will search the web for the answer. Each time, it may land on a different article, or read the same article slightly differently, and the dice roll on top of that. Pull the lever again and you get a different number. In one test I've seen, AI agents sized the same brands with the same prompts five times in a row, and for one brand the estimates ranged from about $300 million to $1.2 billion. One run confidently came back with zero.

The variability isn't always bad. It depends on the job. If you're looking up a sales figure that sits in your CRM, you don't want creativity. It's this number or that number, and you want the same one every time. For that kind of work, give the AI proper tools that fetch information the same way every time, such as letting it query the database directly (often called text-to-SQL) instead of guessing or searching.

Where you want variety is creative work: writing, image generation, ideas. There, getting a slightly different result each time is a feature. Without it, the output starts to feel robotic and repetitive, and nobody wants to read it.

So the skill is deciding where each part of a task needs to be deterministic and where it can be left to chance, then building it that way. Facts come through fixed tools and a stable method. Creativity gets to roll the dice. It also helps to keep a set of questions you already know the answers to, and rerun them regularly to check the facts haven't started drifting.
