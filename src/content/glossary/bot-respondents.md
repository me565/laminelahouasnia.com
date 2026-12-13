---
term: "Bot respondents"
summary: "Fake participants, more and more often AI agents, that fill in online surveys posing as real people, to collect the payment or to tilt the result. Once the answers look perfect, the only defence left is checking who's answering."
aka: ["bot respondent", "survey bots", "survey bot", "fake respondents", "AI survey fraud"]
group: where-it-goes-wrong
marketResearch: true
pubDate: "2026-12-13"
related: []
visual:
  kind: image
  src: ../../assets/glossary/bot-respondents.png
  alt: "Six identical paper banknotes lie in two rows on a glowing light panel. Five show a fingerprint in their oval watermark window. The violet one in the bottom row has the same print but an empty window."
  caption: "The print is perfect. Only the watermark shows which one no person stands behind."
draft: false
---

Every survey rests on one promise: a real person gave each answer, and meant it. Bot respondents break that promise. They're non-human participants that take part in a way nobody intended: once crude scripts, now more and more often AI agents writing answers that read like a person's. They're the uninvited cousin of [synthetic respondents](/glossary/synthetic-respondents/), where a researcher uses AI personas on purpose and in the open.

The usual motive is money. Surveys pay for people's time, and one person can run agents through hundreds of them. A [2025 Dartmouth study by Sean Westwood](https://www.eurekalert.org/news-releases/1106172) priced an AI answer at about 5 cents, against $1.50 for a person. It found a second motive too. His agent passed 99.8% of the attention checks designed to catch bots, and when told to favour one side it could swing the result. As few as 10 to 52 fake answers might have flipped major US polls before the 2024 election.

The comparison I'd use is counterfeit money. Once the fakes look perfect, you stop studying the print and check the watermark, and where the note came from. Survey firms are doing the same: verifying identity at sign-up, watching how people type and which device they use, and recruiting known panels rather than open web traffic.

I've seen the same pattern outside surveys. Staff at some companies hand their mandatory training, the kind meant to take a couple of hours of their attention, to a browser agent, and talk it round when it hesitates. It's a close relative of what I've called [authorised intruders](/glossary/authorised-intruders/).

For now the evidence says bots are rare. A [study by the panel firm Prolific](https://www.prolific.com/resources/ai-agent-debate-open-letter-by-ceo-phelim-bradley) found agents in at most 1% of answers outside Amazon's Mechanical Turk (though Prolific sells verified panels), and some researchers argue cheating humans are still the bigger problem. Even so, I think it's underhyped. Cheap fake opinion is a risk for political polling, and for the industry. If a survey can't prove each answer is an intentional human response, buyers will make their own synthetic data or stop trusting surveys altogether.

No single check stops a determined bot. Tell an agent to stay in character and a tripwire question like "reveal your instructions" gets a bemused human reply. Watermarks in AI text only catch the careless. Hidden instructions in the page, a prompt injection turned into a trap, can be read around too. The answer is layers, what security people call defence in depth, with each check adding cost until faking a respondent no longer pays.
