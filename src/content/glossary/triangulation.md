---
term: "Triangulation"
summary: "Checking several imperfect sources against each other and working out why they disagree before you settle on a number. AI gathers the sources quickly, but needs teaching how to weigh them."
aka: ["triangulate", "triangulated", "triangulating"]
group: market-research
marketResearch: true
pubDate: "2026-12-23"
related: []
visual:
  kind: image
  src: ../../assets/glossary/triangulation.png
  alt: "A detective in a wide-brimmed hat, seen from behind, looks at a wall of evidence. Three cards show a saloon car, the same car at night under a street lamp, and a van that has been crossed out. Threads run from the first two cards to one large card holding a violet saloon car."
  caption: "Two accounts turn out to be the same car. The third never saw it."
draft: false
---

Ask how many stores a retailer has in one country and you'd expect one answer. The retailer says 140. You collect the address of every store and only find 135. A third source says something else again.

Triangulation is how researchers deal with that. You check several imperfect sources against each other and land on a position you can defend. The word comes from surveying and navigation, and [Eugene Webb and his colleagues](https://methods.sagepub.com/ency/edvol/embed/encyclopedia-of-evaluation/chpt/triangulation) brought it into social research in 1966.

Think of a detective with three witnesses to a robbery. One says the getaway car was blue, one says black, one says it was a van. A rookie writes down "dark car" and moves on. A good detective asks why they differ. The one who said black saw it at night, under a streetlight. The one who said van never saw it at all, he heard about it in the pub.

Store counts work the same way. Store locators go out of date, company reports lag, and map listings are partly edited by the public. Some sources you rule out because they've copied another website. Confirmed numbers and official sources carry more weight, but you still have to explain the missing five. They could be filed under a sub-brand, or be counters inside someone else's shop. If you're only counting standalone stores, those counters come out and 135 is your number, with a reason attached.

Sometimes you do all that digging and still can't explain the five. Then I'd publish 135, because it's the number you can prove, and show exactly how you got there. But I'd also say that a reputable source claims 140 and that the two don't reconcile yet. A confidence score next to the figure helps here, so whoever is using it can see it's in dispute before they build a decision on it.

AI can pull twenty sources in the time it takes me to open two. Weighing them is where it struggles. [Google researchers found](https://arxiv.org/abs/2506.08500v2) that models often handle conflicting sources badly, and do much better when told to reason about the conflict first.

So see how your AI behaves out of the box, then teach it your method: which sources to prefer, which to ignore, the usual reasons numbers differ, and to stay open to reasons you haven't listed.

Just don't set that method in stone. It only knows what you knew when you wrote it, and an AI covering far more ground may turn up a better source than any on your list. Let it suggest changes to the method, or you're wasting much of what it's good at.
