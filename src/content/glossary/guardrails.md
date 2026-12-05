---
term: "Guardrails"
summary: "The safety barriers around an AI system that stop anything too risky from happening. The best ones are aimed at the most likely risks, with a final check on what comes out."
aka: ["guardrail", "guard rails"]
group: building-trust
pubDate: "2026-12-03"
related: []
visual:
  kind: image
  src: ../../assets/glossary/guardrails.png
  alt: "A sports car speeds along a road that curves round the edge of a cliff. A violet crash barrier runs along the outside of the bend, between the road and the drop."
  caption: "Only the barrier stands between a fast car and the drop."
draft: false
---

Guardrails are the safety barriers you put around an AI system so that nothing too risky happens. At first glance they can look like an annoyance. They're there for your safety, though, and for the people around you: the colleagues you work with and the customers whose data you hold.

Picture driving a very fast car down a motorway. The central barrier, the crash rails on the bends and the speed bumps on the way in don't make the journey any quicker, and some slow you down. But the faster the car, the more they matter, and AI has made a lot of work very fast (the strain that puts on people is what Matt Dailey calls [velocity sickness](/glossary/velocity-sickness/)).

There are two broad kinds. Some check what goes in and what comes out: screening a request for anything harmful, or scanning a draft before anyone sees it. Others limit what the AI is allowed to do in the first place, such as which data it can reach, or whether it can delete anything at all. Take an agent that writes reports. It might draw on a CRM, interview notes or internal documents, any of which could hold someone's name or details. A guardrail at the output end means the finished report can never contain personal information, whether that's about a customer, a colleague or someone who was interviewed for it.

In my experience they go wrong far more often by being too strict. Corporate AI tools tend to stack restriction on restriction, and you end up approving step after step for work that carries no real risk. That has a hidden cost. Once you're used to clicking approve a hundred times a day, you click it the hundred-and-first time too, when it actually matters. In security this is known as [alert fatigue](https://www.ibm.com/think/topics/alert-fatigue), and AI tools now have their own version in approval fatigue. It's the same weakness I described under [human in the loop](/glossary/human-in-the-loop/): a check that always gets passed stops being a check.

Getting them right starts with the risks most likely to happen. Understand what data each agent can reach, and cut it back to what the job needs. Watch the input side, where [prompt injection](/glossary/prompt-injection/) is the threat to plan for, although the models and platforms now handle much of that. Then put the most care into the output. Layering checks like this is what security people call defence in depth, and the last layer matters most: if everything before it fails, or was never built, the check on what leaves the building is the one that saves you.
