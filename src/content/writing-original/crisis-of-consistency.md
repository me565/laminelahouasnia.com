---
published: "LinkedIn, 1 December 2025"
---

<mark class="slop" tabindex="0" data-why="Stock opener">I'll be honest:</mark> I use AI desk research all the time.

When I need a quick summary of a topic for a casual chat, or I'm brainstorming ideas for a blog post, or if I'm checking reviews for a restaurant date with my wife where the worst-case scenario is a mediocre meal... I happily accept the AI's answer.

In those moments, I can live with "sub-par." I can live with variability. The cost of being wrong is low.

But when I was an analyst, updating historical market sizes for a client's 5-year strategic forecast? <mark class="slop" tabindex="0" data-why="Stock phrase">That was a different world.</mark>

I knew that our clients were building multi-million dollar decisions on those numbers. I knew they had <mark class="slop" tabindex="0" data-why="Inflated word">zero tolerance for mistakes and even less tolerance for unjustified changes</mark>. If I changed a historical figure, I had to be <mark class="slop" tabindex="0" data-why="Stock phrase">on my A-game</mark>. I would triple-check everything and prepare a "reasons for change" brief before I even touched the database.

<mark class="slop" tabindex="0" data-why="Summary line">This experience taught me that in market research, consistency is trust.</mark>

Today, many are considering handing this delicate task to AI, and we are often ignoring <mark class="slop" tabindex="0" data-why="Inflated word">a critical flaw</mark>. <mark class="slop" tabindex="0" data-why="Summary line">We are so dazzled by the speed of the answer that we are blind to the volatility of the method.</mark>

## <mark class="slop" tabindex="0" data-why="Formula heading">The "Slot Machine" Effect</mark>

We usually treat computers as deterministic machines: Input A always leads to Output B. A calculator doesn't change its mind about 2+2.

But Gen AI is probabilistic. It is a prediction engine, constantly rolling the dice to choose the next most likely word.

I call this the "Slot Machine Effect." You pull the lever (write a prompt), and you get a payout (an insight). If you pull the lever again with the exact same prompt, you might get a <mark class="slop" tabindex="0" data-why="Inflated word">radically different</mark> payout.

We recently proved this with an internal stress test. We asked the same AI agents to size the exact same brands, with the exact same prompts, five times in a row. <mark class="slop" tabindex="0" data-why="Colon reveal">The results were sobering:</mark>

- For one brand ('Meiking'), the estimates ranged from $295 million to $1.2 billion.
- For another run, the AI confidently returned a market size of zero.
- The overall coefficient of variation across the test was over 100%.

If I had delivered those numbers as an analyst, <mark class="slop" tabindex="0" data-why="Isn't X, it's Y">I wouldn't just have faced an upset client; I would have been fired.</mark>

## <mark class="slop" tabindex="0" data-why="Formula heading">Why This Destroys "Trend" Analysis</mark>

This variability is <mark class="slop" tabindex="0" data-why="Stock phrase">a silent killer</mark> for trend analysis.

In our work at Euromonitor International, we define markets by their direction of travel. Is the category growing or shrinking?

If your AI tool says a market is "growing rapidly" on Tuesday because it prioritised a bullish blog, but says it is "facing headwinds" on Wednesday because it prioritised a bearish report, you haven't measured the market. <mark class="slop" tabindex="0" data-why="Summary line">You've measured the AI's mood.</mark>

This gets worse with Model Drift. The companies behind these models are constantly tweaking them. A prompt that worked perfectly in February might yield a degraded result in March, not because your skills slipped, but because the model's weights shifted.

## <mark class="slop" tabindex="0" data-why="Formula heading">The Missing Variable: Tribal Knowledge</mark>

<mark class="slop" tabindex="0" data-why="Rhetorical Q and A">So, how do we fix this?</mark> Technical fixes like "temperature settings" are important, but they aren't enough.

The root cause of the "Slot Machine Effect" is often a lack of context.

A generalist AI doesn't know how to size a niche market consistently. It doesn't know which sources to trust in Brazil vs. Japan. It doesn't know the rules. So, it guesses.

<mark class="slop" tabindex="0" data-why="Summary line">This is why I argue that consistency requires context.</mark>

To stop the variability, we have to do more than just tweak prompts. We have to encode our "tribal knowledge"<mark class="slop" tabindex="0" data-why="Dash aside">—our 50 years of specialist logic—</mark>directly into the system.

When the AI knows the rules of the market (e.g., "always prioritise source A over source B for this category"), <mark class="slop" tabindex="0" data-why="Isn't X, it's Y">it stops guessing and starts calculating reliably</mark>. It anchors the probabilistic engine to a deterministic methodology.

## <mark class="slop" tabindex="0" data-why="Formula heading">The Insight Engineer's Job: Building a "Test Harness"</mark>

This brings us back to the role of the "Insight Engineer."

<mark class="slop" tabindex="0" data-why="Isn't X, it's Y">A casual AI user accepts the first answer. An Insight Engineer demands reproducibility.</mark>

If we want to use AI for serious research, <mark class="slop" tabindex="0" data-why="Isn't X, it's Y">we have to stop treating it like a chat and start treating it like a laboratory experiment</mark>. This means:

- <mark class="slop" tabindex="0" data-why="Label-colon bullet">Freezing the Variables:</mark> Using API settings (like setting 'Temperature' to 0) to force the model to be as deterministic as possible.
- <mark class="slop" tabindex="0" data-why="Label-colon bullet">The "Golden Set" Validation:</mark> Creating a benchmark set of questions where we know the right answer. We run these repeatedly to check for drift.
- <mark class="slop" tabindex="0" data-why="Label-colon bullet">Triangulation by Default:</mark> Never relying on a single run. As our internal report concluded, we must implement "deterministic consolidation strategies"<mark class="slop" tabindex="0" data-why="Dash aside">—running the query multiple times, removing the outliers (like the zeros and the billions), and triangulating the stable centre</mark>.

## <mark class="slop" tabindex="0" data-why="Formula heading">Moving from "Vibes" to Science</mark>

The "Plausibility Trap" is about whether the data looks true. The "Consistency Crisis" is about whether the method is stable.

<mark class="slop" tabindex="0" data-why="Isn't X, it's Y">If we cannot reproduce a result, it's not research; it's an anecdote.</mark>

As we integrate these tools, we must be <mark class="slop" tabindex="0" data-why="Inflated word">ruthless</mark> about consistency. We need to build systems that stabilise the "shaky camera" of AI so we can see the clear picture of the market.

<mark class="slop" tabindex="0" data-why="Engagement-bait close">My question to my network:</mark> Have you noticed "drift" in your AI results? How are you ensuring that your AI-powered insights are <mark class="slop" tabindex="0" data-why="Isn't X, it's Y">reproducible next month, not just plausible today</mark>?
