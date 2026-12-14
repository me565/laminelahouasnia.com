---
term: "Prompt engineering"
summary: "Writing the brief an AI works from, so it gets the job right more often than not. The AI can now write most of the wording itself; what good looks like still has to come from you."
aka: ["prompting", "prompt engineer", "prompt engineers", "prompt design", "prompt writing"]
noLink: []
group: right-information
pubDate: "2026-12-08"
related: []
visual:
  kind: image
  src: ../../assets/glossary/prompt-engineering.png
  alt: "Seen from behind, a person sits at a desk facing a wall. Pinned in the middle of the wall is a violet brief with five bulleted lines. Beside it are two sample pages: a neat one with a tick next to it and a messy one crossed out. On the desk lies the finished page, laid out exactly like the neat sample."
  caption: "The brief sets out the steps, and the two samples show what good looks like. The finished page matches the one with the tick."
draft: false
---

Prompt engineering is the craft of writing instructions for an AI so that you get the result you're after, and get it more often than not. At its simplest, it's communicating clearly with something that will take you quite literally.

A prompt is a brief: what you'd hand a capable person for one job today. A [skill](/glossary/skills/) is the standard operating procedure you write once a brief keeps working and you want it followed the same way every time.

A good brief says what the work is for and what a good result looks like. It sets out the steps in the order they need to be done, and it covers what typically goes wrong and how to put it right. Of those, what good looks like matters most. When I first used AI to draft written reports, we could be as specific as we liked about the steps and still get disappointing output. What changed it was showing the model an excellent example, and a poor one, so it could see the standard for itself.

In the early days a lot of time and energy went into the wording itself. Frameworks told you to give the AI a role, then the steps, then the output format, and prompt engineer became a job title. It was as much art as science, and it mattered most before agentic systems took on longer jobs. Briefs grew long along the way, and length has a cost. It eats into the [context window](/glossary/context-window/), and today's models follow instructions so closely that a pile of rules, or shouting in capitals, can make them rigid. Explaining why a rule matters [works better](https://claude.com/resources/articles/best-practices-for-prompt-engineering) than repeating it.

Most of that craft has since been handed to the AI. I give a model the specifics I need, what I'm trying to achieve and what good looks like, then ask it to turn that into a well-structured prompt, with guardrails and examples of good and bad, that can run again and again. What it can't supply is the knowledge of the subject and your judgement of what good means, so those still have to come from you.

Even a great brief doesn't guarantee the same answer twice (the [Slot Machine Effect](/glossary/slot-machine-effect/)), so run it several times before you trust it, and set up [evals](/glossary/evals/) once it matters. And the prompt is only one part of what the AI sees while it works, which is where [context engineering](/glossary/context-engineering/) takes over.
