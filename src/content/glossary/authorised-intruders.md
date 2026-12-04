---
term: "Authorised intruders"
summary: "AI agents that log into paywalled sites and subscription platforms with your credentials, as if you were at the screen. Hugely efficient, and on shaky legal ground."
group: ideas-ive-named
pubDate: "2026-12-04"
related: []
visual:
  kind: flow
  title: "How an authorised intruder gets in"
  steps:
    - label: "You give an agent your browser"
      note: "With your saved logins and subscriptions"
    - label: "It logs in as you"
      note: "Paywalled sites and portals see a normal user"
    - label: "It collects what you can see"
      note: "Reports, data and articles, often overnight"
    - label: "You get the briefing"
      note: "Before you've woken up"
  caveat: "Most publishers' terms assume a person is reading, so this puts you at odds with them."
---

Authorised intruders are AI agents that you let into places the site itself never approved. You authorise them, by handing over your browser or your login, but to the platform they're intruders.

Take LinkedIn. Some of its information is public, and an AI tool can fetch it with a normal web search. Some of it might come through an official connector or API. But say you want an agent to work with your LinkedIn messages. There's no public page, no API and no connector for that. LinkedIn hasn't built a path for it, so it shouldn't really be possible. With browser control, though, an agent can open LinkedIn as you, signed in, and read whatever you can see. Desktop control does the same for whole applications.

That usually breaks the site's terms and conditions. It doesn't stop people, because as long as the value of doing it outweighs the risk of getting caught, people will keep doing it. And the value is real: you can do things with that information you never could before.

I think the answer will come from two directions. The first is a proper front door. More and more platforms now offer MCP connectors to the main AI tools. Pulling data through one of those is far cheaper and more efficient than sending an agent to take screenshots of a login page and click its way through several screens, which burns through tokens and creates security risks along the way (an agent holding your logins while reading untrusted pages is exactly what [prompt injection](/glossary/prompt-injection/) targets). Once the legitimate route is easier, most people will stop using the back door.

The second is registration. Platforms are starting to make customers register the agents that use them. Salesforce is [requiring AI agents to be registered](https://www.salesforceben.com/salesforce-will-charge-flex-credits-for-agentic-mcp-and-api-calls/) before they use its platform, and Google now [requires agents to connect to Workspace through its MCP servers](https://workspace.google.com/blog/product-announcements/built-for-trust-and-control-new-ai-agent-protections-and-developer-tools-in-google-workspace). How well that gets policed, and whether platforms can even spot an authorised intruder, is still an open question.

The parallel I keep coming back to is music. In the early days of MP3s, Napster and then LimeWire were often the only way to get digital music, legal or not. Once iTunes and then streaming services like Spotify made the legitimate route easier, most people stopped bothering with the dubious one. I expect agents to go the same way.
