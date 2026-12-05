---
term: "Prompt injection"
summary: "Hiding instructions inside something an AI reads, so it follows a stranger's orders instead of yours. The bigger the AI's powers, the bigger the risk."
aka: ["prompt injections", "injection attack"]
group: where-it-goes-wrong
pubDate: "2026-12-02"
related: ["three-ai-predictions-2026"]
visual:
  kind: image
  src: ../../assets/glossary/prompt-injection.png
  alt: "A courier carrying a parcel walks past a front door with a violet note on it, an arrow pointing to the house next door. He follows it towards the neighbouring door, where a hooded stranger waits behind it, half hidden."
  caption: "The courier is doing his job well. He's just following the wrong person's instructions."
---

Prompt injection is when someone slips their own instructions into something an AI is going to read, and the AI follows them as if they came from you. The name comes from the programmer [Simon Willison](https://simonwillison.net/2022/Sep/12/prompt-injection/), who coined it in 2022 after Riley Goodside showed the trick working.

I think of it as a courier delivering a parcel. He knows the job: take it to this address and hand it over. Then he arrives and finds a note on the door: "Not in, please leave with the neighbour." It looks perfectly normal, so he does what it says. But the note wasn't written by the person expecting the parcel. It was written by someone who wanted it, and they're waiting next door.

An AI works in a similar way. You give it a task, and to do that task it reads things: emails, web pages, documents, files. The problem is that it struggles to tell the difference between the content it's meant to be reading and instructions it's meant to be following. So a line of hidden text in a web page, or a sentence buried at the bottom of an email, can redirect it. You never see the note. Only the AI does.

This matters much more now that AI can act as well as answer. Agents can send emails, move files, update records and buy things on your behalf. So a successful injection can do more than produce an embarrassing answer or leak some information. It can take an action in your name. Picture an assistant that's been asked to sort your inbox, opening an email that quietly tells it to forward your latest invoices to an outside address.

What people get wrong is assuming this is a bug that will be patched next week. It isn't fully solved, and it may never be completely. The practical answer is to limit the damage: give an agent only the access it truly needs, keep a person approving anything risky or irreversible, and treat anything the AI reads as information, never as orders.
