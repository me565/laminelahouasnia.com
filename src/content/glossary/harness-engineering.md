---
term: "Harness engineering"
summary: "Building everything around an AI model that turns it into a working agent: its loop, tools, memory, guardrails and checks. The model is the horse; the harness is what puts it to work."
aka: ["agent harness", "AI harness", "harness engineer"]
noLink: []
group: agents
pubDate: "2026-12-08"
related: []
visual:
  kind: image
  src: ../../assets/glossary/harness-engineering.png
  alt: "Two identical white horses. On the left one rears up on its hind legs with nothing on it. On the right the other walks calmly in a violet harness, with a bridle, collar, straps and reins, pulling a cart loaded with boxes while a driver holds the reins."
  caption: "Same horse, same strength. The harness is what turns it into work."
draft: false
---

Harness engineering is building everything around an AI model that turns it into a working agent: the loop that keeps it going, the tools it acts with, how its context and memory are managed, the guardrails on what it can touch and the checks on its own work. The name caught on in February 2026 after an [OpenAI post](https://openai.com/index/harness-engineering/) on building software with coding agents, and LangChain's Vivek Trivedy summed it up: [if you're not the model, you're the harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness).

I see it as a ring around [prompt engineering](/glossary/prompt-engineering/) and [context engineering](/glossary/context-engineering/). The prompt sits inside the context, the context sits inside the harness, and [loop engineering](/glossary/loop-engineering/) wraps around the outside. Memory shows where the lines fall. Context engineering decides which memories go on the table for a task, while the harness owns the filing cabinet they come from.

A wild horse has all the power you could want, but it isn't going to do any work for you. Put it in a harness and that changes. The collar and straps let it pull a loaded cart, the blinkers keep its eyes on the road, and the reins tell it where to go and when to stop. The model is the horse, and the harness is everything you put around it. The same horse can pull a cart or plough a field, depending on what you hitch it to.

Claude Code is the harness I use most, on a point-and-click game I'm building with AI agents. The code sits in a repository with version control, skills keep each new level consistent, and memory holds recent decisions until the ones worth keeping become permanent instructions. Above all, it can run the game, see what broke and fix it, which a plain chat with the same model can't.

People often credit the model when the harness made the difference. Claude's models are available inside Microsoft Copilot, yet they feel quite different to me there than in Anthropic's own apps. Manus built its agent on other labs' models, Claude among them, and Meta was still willing to pay a reported $2 billion for it, before [China blocked the deal](https://techcrunch.com/2026/04/27/china-vetoes-metas-2b-manus-deal-after-months-long-probe/).

Harnesses also age, because much of one makes up for what today's model can't do. The prompt frameworks under prompt engineering are one case. Anthropic gives another: one of its models wrapped up early as its context filled, so the harness kept resetting it, and once [Opus 4.5 stopped doing that](https://www.anthropic.com/engineering/harness-design-long-running-apps) the resets went. Safety checks are the exception, and stay whatever the model can do.

And a harness raises the stakes. In a plain chat, a bad answer is just words on a screen. With tools and a loop, a mistake becomes an action, like a deleted file or a sent email. Every tool is another way in for [prompt injection](/glossary/prompt-injection/), and every lap costs tokens. The harness is also where you set the limits: which tools it gets, what needs your approval and when it stops. Those limits are the reins.
