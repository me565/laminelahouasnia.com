# laminelahouasnia.com

Lamine Lahouasnia's personal website: a home page, an About (bio) page and a blog called Writing. Built with Astro and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## House rules

- Always write "Gen AI" (never "Generative AI" or "GenAI"). His title is "Director of Gen AI".
- British English spelling.
- Family details (names, children, schools, where he lives) never go on the site. Heritage, triathlon and volunteering get a light mention only. His game is a personal project and can be mentioned only in general terms (his call, 4 Dec 2026): a point-and-click game he's building with AI agents, inspired by Grim Fandango, Monkey Island, Rusty Lake and Dark Dome. Never name The Moth House or any other game of his, call it a studio, or suggest it will be released.
- Keep the design system in `src/styles/global.css` (tokens on `:root`; dark mode via `[data-theme='dark']`, set by the header toggle and remembered per visitor, falling back to `prefers-color-scheme`). Don't add new colours or fonts without asking. The one accent is ink violet (`--accent`, #5b2a86 light / #b49ad9 dark), his pick on 3 Dec 2026 to move off the electric violet (#7b2cff / #b69bff) that sat too close to the stock AI-site purple; electric violet itself replaced ultramarine to stay clear of Anthropic's orange. AI illustrations use the same violet as their single highlight; illustrations made before 3 Dec still carry electric violet and are due a recolour. Fonts (his pick, Dec 2026, replacing Schibsted Grotesk and Source Serif 4): Fraunces for headings, menus and share cards (`--display`), Literata for body text (`--serif`). Headings at weight 600, gentle tracking.

## Credit other people's terms (his rule, Dec 2026)

He never wants to claim, or look as if he's claiming, a term someone else coined or made famous. So before any article or glossary entry goes live (new or rewritten):
1. List every named term in it: the glossary term itself, anything in quotes or capitals, anything introduced as "what I call", "what researchers call" or "known as".
2. Search for where each one comes from. If someone else coined it or made it famous, credit them in the text with a short link, in his voice: e.g. "The name comes from the programmer Simon Willison, who coined it in 2022", or "a name that comes from a 2023 paper by Ilia Shumailov and colleagues". Credit where he heard about it too, when that's how the piece came about (e.g. Nate B Jones on Secret cyborgs).
3. Never write "what I call" for a phrase that already exists. If a source can't be found for a term the text attributes to someone ("what researchers call"), don't keep the attribution: ask him, or describe the idea without the name.
4. His own named ideas (`LEXICON` in `src/lib/site.ts`, "Ideas I've named" on the home page, plus a Glossary page each tagged `named: true` since 4 Dec 2026; `slug` in `LEXICON` is the glossary slug) only go on that list if a search finds no earlier use of the same phrase for the same idea. If one turns up, bring it to him before publishing.
5. Generic technical terms with no single originator (context window, hallucination, evals) need no credit.

Credits checked on 3 Dec 2026: model collapse (Shumailov et al. 2023), prompt injection (Simon Willison 2022), RAG (Lewis et al. 2020), top-p / nucleus sampling (Holtzman et al. 2019), AI slop (Simon Willison 2024), velocity sickness (Matt Dailey), secret cyborgs (Ethan Mollick 2023), "neither artificial nor intelligent" (Kate Crawford), Amara's Law (Roy Amara), tyranny of averages (a statisticians' term). "Digital yes-man" was in use before his article (Axios, July 2025), so it came off the named-ideas list (his call); he still uses it as a description. The "wise spouse strategy" has no traceable source, so the Feel Right article now calls it a nickname rather than a research term (his call). On 4 Dec 2026 "Institutional skills" and "Research versus retrieval" came off the list (his call): others already describe codifying a firm's methods as AI skills (Anthropic, Hebbia), and search versus research is a common framing. The same day "the Action Layer" came off too (his call, after a check he asked for): "action layer" was already a common term in agent design before his article, so its Glossary page sits in Agents and their kit, says it's a widely used term and carries his own framing (next-action prediction plus the tools to act). It credits Joanna Maciejewska's laundry-and-dishes post (X, 29 March 2024). His named ideas with no earlier use found: the Plausibility Trap (his Oct 2025 article predates a Jan 2026 paper using the phrase for something else), the Slot Machine Effect, the Symmetry Tax, Insight Engineers, authorised intruders.

## Homepage

The homepage leads with whatever was published most recently (his rule, 5 Dec 2026): "Latest in the glossary" or "Latest writing", whichever has the newer piece, goes first. Nothing to set by hand.

## Typography rules that run on every build

- Curly quotes only (his rule, 5 Dec 2026). Front matter (titles, terms, summaries) is curled when it's read (`src/lib/typography.ts`, used by the content schema and the map), and `scripts/curly-quotes.mjs` curls the visible text of every built page, whatever wrote it. Code, scripts and attributes are left alone. Typing straight quotes is fine; they can't reach the page. Changing only a quote style in front matter still changes a piece's knowledge-graph fingerprint: confirm nothing else changed, then update the value.
- Pictures show a soft violet tint (`--img-placeholder`, derived from the accent) while they load, so dark mode never shows black boxes or blank gaps. New image components get it automatically inside `main`.

## Publishing an article

1. Add a Markdown file to `src/content/writing/`. The file name becomes the URL: `src/content/writing/my-piece.md` → `/writing/my-piece/`.
2. Front matter:
   ```yaml
   ---
   title: "The title"
   description: "One or two sentences shown in lists and search results."
   pubDate: "2026-11-02"
   originalUrl: "https://www.linkedin.com/pulse/..."   # optional, if it first appeared elsewhere
   draft: false                                          # true hides it from the site
   badge: "Role closed"                                  # optional small status label beside the title
   ---
   ```
3. Optional lead image (Dec 2026, all articles have one): an illustration in the explainer-images house style, saved as `src/assets/writing/<slug>.png`, with front matter `image: { src: ../../assets/writing/<slug>.png, alt: "..." }`. It shows under the title, as a thumbnail in the Writing list, and as the share image.
4. Use `##` for section headings.
5. Work out its links for the knowledge graph (see "Knowledge graph" below). The build fails until you do.
6. Run `npm run build` to check, then commit and push to `main`. It's live about a minute later.

### Rewritten articles (his idea, Dec 2026)

Older articles first published on LinkedIn are being rewritten on the site without AI-writing habits, keeping the argument and examples. Readers see the rewrite by default, with a switch to the original ("As first published"); `#original` in the address opens it directly. The point is to show the learning openly, so the original is never deleted or edited.

- The rewrite replaces the body in `src/content/writing/<slug>.md` and adds `rewritten: "YYYY-MM-DD"` to its front matter. Write it with the `lamine-voice` skill (website section): sentence-case headings, plain paragraphs, no em dashes, no employer names (genericise them; the original keeps them as published), and keep every argument, example and figure.
- The original goes to `src/content/writing-original/<slug>.md` (front matter `published: "LinkedIn, 13 October 2025"`), word for word as published, with each cut habit wrapped in `<mark class="slop" tabindex="0" data-why="Pattern name">...</mark>`. Strip the marks and it must match the published text exactly. Reuse the existing pattern names (e.g. "Isn't X, it's Y", "Label-colon bullet", "Formula heading", "Inflated word", "Dash aside", "Stock opener", "Engagement-bait close") so the counts on each page are comparable.
- A rewrite changes the knowledge-graph fingerprint, so re-check the piece's links as usual.
- Done so far (3 Dec 2026): Insight Engineers, Humans Are Terrible Fact-Checkers, Neither Artificial nor Intelligent, The Plausibility Trap, Feel Right vs Be Right, Crisis of Consistency, The Symmetry Tax, 3 AI Predictions. Not yet: the two 2026 pieces (Economics of Agentic AI, The Reliability Gap), which were already much cleaner.

If a new piece introduces a named idea, consider adding it to `LEXICON` in `src/lib/site.ts` (the "Ideas I've named" list on the home page), and give it a Glossary page tagged `named: true` (with a topic `group` as usual).

## Adding a glossary entry

The Glossary (`/glossary/`) explains AI concepts in Lamine's own words, for business readers. Entries come from a short interview with him (voice works well; the named-ideas pages of 4 Dec 2026 were rewritten from one after a first draft taken from his articles fell short), written up in his voice (see the `glossary-entry` and `lamine-voice` skills), never from generic definitions.

1. Add a Markdown file to `src/content/glossary/`. The file name becomes the URL: `src/content/glossary/context-window.md` → `/glossary/context-window/`.
2. Front matter:
   ```yaml
   ---
   term: "RAG"                                   # as shown in the list
   fullName: "Retrieval-augmented generation"    # optional
   summary: "One plain sentence for the list and search results."
   aka: ["retrieval augmented generation"]       # required: other names and spellings readers use ([] only after checking)
   noLink: []                                    # optional: phrases where the word means something else, e.g. "institutional memory"
   group: how-ai-works                           # required; one of the topic groups below
   named: true                                   # only for his own named ideas (a tag, not a topic)
   pubDate: "2026-12-02"
   updated: "2027-01-10"                         # optional, when rewritten
   related: []                                   # no longer shown; links now live in src/data/connections.json
   visual:                                       # optional, one per entry (see below)
     kind: flow
     title: "How RAG answers a question"
     steps:                                      # 2 to 6 steps
       - label: "You ask a question"
         note: "About something the AI was never trained on"
     caveat: "Where it falls short, in one sentence."   # optional
   draft: false
   ---
   ```
   Visuals are drawn by `src/components/GlossaryVisual.astro` in the site's colours, with dark mode. Use `kind: flow` when the concept is a process. Use `kind: image` (`src: ../../assets/glossary/<slug>.png`, `alt`, optional `caption`) for an AI illustration, when a picture explains it better than steps.
3. Body: plain paragraphs, no headings. Usual ground to cover: what it is, his analogy, how it works, a real example, where it falls short. About 250 to 400 words.
   **Don't let entries read as one template (his call, Dec 2026, after a review found every entry ended "In short, X. Imperative.").** End each entry on whatever lands it best: its last real point, a practical warning, or a closing line. Use "In short" rarely (RAG keeps it). Vary the stock openers so no phrase ("The way I think about it", "One example I've come across", "To be fair to") appears in more than two entries; check the others before writing. Avoid "isn't X, it's Y", "X, not Y" and neat chiasmus endings.
4. **No employer specifics, ever.** Never name Euromonitor, Passport, Passport AI or any client, product, project, number or decision from his work, even if it's public. Talk about it conceptually instead: "One example I've come across..." or "In my experience...", described generically (e.g. "a business with years of published reports"). This is his rule for the whole Glossary (Dec 2026).

**Interactive entries (Dec 2026).** An entry can be `.mdx` instead of `.md`, which lets it import components and place them inside the text, e.g. `temperature-and-top-p.mdx` with `TemperatureDemo` (a generic chat-app frame, phone or desktop by width) and `ShelfDemo` (a planogram). Shared maths lives in `src/lib/sampling.ts`. `action-layer.mdx` has `ActionDemo` (Dec 2026, his pick): flip between next word and next action for his Nike example, and switch tools (web browser, email, calendar) on and off; steps without their tool grey out. `text-to-sql.mdx` has `TellerDemo` (Dec 2026, his bank analogy): the same question to a drawer of old statements (RAG) and to the teller (text-to-SQL), with a teal rulebook switch standing in for a semantic layer. Violet is the prediction, teal the tools. Each control has a colour, and words in the text that name it use the same colour: `<span class="ctl">` for violet (`--accent`), `<span class="ctl-2">` for teal (`--accent-2`, his pick, demos only). Chat frames never carry a real product's name, logo or colours.

Every new entry also needs its links worked out for the knowledge graph (see below) before it builds.

**Learning path (his pick, 5 Dec 2026).** The Glossary opens on a learning path: three levels (Foundations, Building with AI, Big ideas) read in order, each card numbered, simplest first. A switch above the cards also offers By topic (the groups below), A to Z and Newest; the visitor's choice is remembered. The order lives in `LEARNING_PATH` in `src/lib/site.ts`. Every new entry must be placed there, at the point a reader would be ready for it (the build fails until it is). Foundations is the "start here" trail for newcomers, so keep it short and basic; his named ideas mostly sit in Big ideas.

## Glossary links in the text (his rule, 5 Dec 2026)

The first mention of every glossary term on every article and glossary page links to its entry, with a dotted underline. Hovering or focusing it shows a card with the entry's one-line `summary` and "Read more"; on phones the first tap shows the card and a second tap opens the entry. Nothing to do by hand:
- `scripts/glossary-links.mjs` (a Sätteri hast plugin, set in `astro.config.mjs`) does it on every build, for every page. So publishing a new entry links it in every older piece that already mentions it.
- `npm run build` runs `astro build --force` so no page is served from the content cache with stale links. Don't remove `--force`.
- A term matches on its `term` (a leading "The" left out), its `fullName` and its `aka` list; spaces and hyphens are interchangeable and a plural "s" is allowed. All-capitals names (RAG) match exact case only. Headings, existing links, code, interactive demos and the marked originals of rewritten articles are skipped, and a term a page already links to by hand isn't linked twice.
- `aka` is required on every entry (the build fails without it). When writing an entry, list the other names readers use (abbreviations, singular or verb forms, older names), and leave out ordinary words that would link in the wrong places. If the term itself is an everyday word ("memory", "skills"), add `noLink` phrases for the places it means something else.
- After a publish, look over the new links in the built pages (`grep -o 'class="gloss"[^>]*>[^<]*' dist/...`) and fix any that land on the wrong meaning with `noLink` or a tighter `aka`.

**Groups (his picks, 4 Dec 2026; named ideas made a tag on 5 Dec).** Every entry has one topic group. Since 14 Dec 2026 there are seven (his call, after How AI works grew to 16 of 37 entries with about 30 future topics heading its way): How AI works (`how-ai-works`: the model itself, e.g. context window, temperature, embeddings, tokens), Giving AI the right information (`right-information`: what the AI gets to see and how, e.g. RAG, memory, prompts, context engineering, progressive disclosure, text-to-SQL), Agents and their kit (`agents`: AI that acts and what it acts with, e.g. agentic AI, MCP, skills, plugins, harness and loop engineering), Where it goes wrong (`where-it-goes-wrong`: failure modes), Building trust (`building-trust`: checking and controlling AI), AI at work (`ai-at-work`: effects on people and businesses) and Market research (`market-research`: entries whose main point is how research gets done, e.g. synthetic and bot respondents, nowcasting). His own coinages also carry `named: true`, each with a short page that links to the article where he named it. "Ideas I've named" is a tag, not a topic (his call, 5 Dec 2026): on the Glossary page each sits in its topic section with a "Named by me" badge (and a one-line note under the jump links), and on the concept map each sits in its topic's area ("Show only" can still pick them out). Names, order and the one-line intros live in `GLOSSARY_GROUPS` in `src/lib/site.ts`; the allowed ids are also in the schema in `src/content.config.ts`, so keep both in step. Every new entry must pick one (the build fails without it); if one doesn't fit any group, ask him rather than forcing it. When a group grows past about eight entries, suggest a split.

**Market research tag (his pick, 8 Dec 2026).** Entries about AI in market research specifically (synthetic respondents; Insight Engineers and data as a moat, added on 10 Dec 2026 after a full read of every page; text-to-SQL, 11 Dec 2026; generative engine optimisation would qualify) carry `marketResearch: true`. Like named ideas it's a tag, not a topic, because these entries span topics: each keeps its `group`. It shows a "Market research" badge on its Glossary card and beside the Glossary crumb on its page, a one-line note under the topic jump links, and a "Market research" option in the concept map's "Show only". The label and note live in `MARKET_RESEARCH` in `src/lib/site.ts`. Set it on any new entry that's specific to the field. The test is the glossary page itself, not the article it came from: an entry whose idea started in a market research article but is written for any reader (the Plausibility Trap, the Symmetry Tax, the Slot Machine Effect) stays untagged. Articles don't carry the tag, because nearly all of them are about market research and it would mark every one. On 8 Dec he turned down a group for this; on 14 Dec 2026 he chose one as well as the tag. The group holds the entries whose main point is research itself (synthetic respondents, bot respondents, nowcasting; future: AI-moderated interviews, entity resolution, digital twins, wishcasting, AI forecasting, alternative data). Tagged entries whose main point is something else keep their own group (text-to-SQL, Insight Engineers, data as a moat). Everything in the Market research group also carries the tag, so the badge shows in the learning path, A to Z and Newest views. On the map, the area option "Market research" shows the area plus the tagged entries elsewhere, so there's one option, not two.

Within each group the list is sorted A to Z automatically. Share images (`/og/glossary-<slug>.png`), `/llms.txt` and the sitemap pick new entries up on build.

## Knowledge graph

Every article and glossary entry shows a "Connected ideas" panel at the bottom (`src/components/ConnectedIdeas.astro`), and `/map/` shows the whole site as one map ("Concept map" in the header menu). Both are drawn at build time from one file, `src/data/connections.json`. Lamine wants this fully hands-off (Dec 2026): working out the links is part of every publish, with no review step, so Claude does it every time without asking.

What's automatic and what isn't: the drawing is fully automatic (every build redraws the panel and map from the published pages, so it can't drift from the site's design). Working out links is Claude's job at each publish, and the build guarantees it happens: a new, rewritten or deleted piece can't go live until `connections.json` has caught up.

Each time a piece is published, updated or unpublished:
1. Read the new piece and compare it against every other published piece.
2. Add a link only when one piece explains or depends on the other: one names or builds on the other's idea, both explain the same mechanism, or one is the follow-up or worked example of the other. Never link for a shared word or a broad shared topic ("both mention ChatGPT"). If unsure, leave it out.
3. At most 5 links per piece, counting existing ones. If a new link would take a piece over 5, keep that piece's strongest 5 and drop the weakest.
4. Write each link as `{ "a": "<id>", "b": "<id>", "why": "<one short phrase, under 60 characters, on how they connect>" }`. Ids are `glossary/<slug>` or `writing/<slug>`. The `why` shows when a reader hovers, so keep it plain and in his voice. No employer specifics.
5. Record the piece in `reviewed` as `"<id>": "<fingerprint>"`, even if it has no strong links yet; the build prints the exact value to use. The fingerprint covers the title, the one-line summary and the text, not images, dates or other front matter. For an article, add a short label (2 to 5 words) to `labels`. It must differ from every glossary term (his rule, Dec 2026, after the Plausibility Trap and Symmetry Tax showed twice on the map): when an article has a glossary page for its named idea, take the label from the article's own title instead (e.g. "A dangerously wrong answer", "AI's rule of three", "Beyond AI fluency"). The build stops on any duplicate.
6. `npm run build` checks the file and stops, saying exactly what to do, if: a published piece has no fingerprint (new), its fingerprint no longer matches (rewritten, so its links and future topics need another look), a recorded piece's file is gone (deleted, so remove its links, fingerprint and label), an article has no label, a link names an unknown piece, or a piece has more than 5 links. Drafts drop out of the graph on their own and aren't checked. Never update a fingerprint without re-checking that piece's links first.
7. Future topics (his idea, Dec 2026): list the concepts the piece genuinely discusses, directly or indirectly, that have no page yet, and link the piece to each as `{ "a": "<piece id>", "b": "future/<slug>", "why": "..." }`. Add any new one to `future` as `{ "id": "future/<slug>", "label": "...", "source": "mentioned" }` (or `"named"` when Lamine names a topic he wants to write about, even with no links). A passing mention doesn't count; there's no minimum number of links and no cap per piece. Reuse an existing future topic rather than adding a near-duplicate. Two future topics can also link to each other (`{ "a": "future/<slug>", "b": "future/<slug>", ... }`, his call, Dec 2026, e.g. skills and plugins); they show on the map and as "linked to ..." in the to-write list. Whenever a future topic is added, check every published piece and every other future topic for genuine links to it, not just the piece that prompted it. These show on the map only, as faint dashed dots sized by how many pieces discuss them, and in the "Not written yet" list under the map (folded behind "Show what I haven't written about yet", his call, Dec 2026, like "Show the map as a list"), which is his to-write list.
8. When a future topic gets its own page, move its links to the new id (e.g. `future/evals` → `glossary/evals`, now counting towards the 5-link cap) and remove it from `future`. The build stops with a reminder if a glossary page shares a future topic's slug.
9. Give the piece one primary area (his rule, Dec 2026), which places it in a shaded zone on the map. A glossary entry's area is its `group`; an article needs one in `areas` and a future topic an `area` field, using the same seven topic ids. Pick the single best fit even when a piece touches several areas; its links into other areas still show. The build stops if one is missing.
10. Mention the new links, future topics and the area in one line of the publish report, so he can see them after the fact.

On screens 1100px and wider the panel sits in a column to the right of the text and stays in view while reading (his call, Dec 2026); narrower screens show it under the text. Anything that normally breaks out wider than the text (e.g. `figure.demo`) is held to the text column there, so the panel never covers it (his pick: the chat demo shows its phone-style frame beside the panel). A new wide component needs the same rule in `global.css`.

**Map settings (his pick, Dec 2026, Obsidian-style).** A sliders button above the zoom buttons opens a small panel: show or hide ideas coming soon, "Show only" (everything, glossary entries, articles, his named ideas, or one area, with only the future topics linked directly to what's showing), Spread, and label size (default 17px since 5 Dec 2026, was 15), plus Reset. Future topics are faded (still visible: he wants readers to see what's coming) and the legend calls them "Coming soon (not written yet)". The mobile map keeps pinch-to-zoom (his call, 5 Dec 2026). Every screen, phones included, opens with the whole map fitted to the frame (his call, 14 Dec 2026; phones used to open zoomed in), with room kept clear of the buttons on the right. Spread (renamed from Repel on 5 Dec 2026 as plainer; was "Spacing" before that) runs from 1 to 2.5 and spreads the whole map: every area's region grows from the middle by that factor and ideas push apart inside it. Simply pushing harder inside fixed area walls crushed ideas against them, so don't go back to that. After every re-layout, and after a label-size change, a pass measures each label as drawn and moves apart any that touch within an area. The page loads with the build-time layout; after that a small force layout runs in the browser (same physics as `layout()` in `src/lib/graph.ts`), so changing settings re-lays the map and refits the view. The physics is run to the end out of sight and each idea then glides once to its new place (his report, 5 Dec 2026: animating the physics frame by frame made shapes overshoot and shake). Never animate the force simulation itself. Dragging runs no physics (his report, 5 Dec 2026: running the layout during a drag made shapes shake, on phone and desktop): the dragged shape follows the pointer, its direct neighbours glide about a third of the way after it, and nothing else moves. A tap, or a pointer that wobbles under 10px, only highlights. Settings are remembered per visitor in browser storage, wrapped in try/catch. Reset restores the build-time layout. Reduced-motion visitors get the settled result without animation. Arrows and animation were left out on purpose (noise for readers).

**Areas (his pick, 5 Dec 2026).** Each of the seven topic groups is an area, drawn as a pale shaded zone (`--accent` at low opacity, so no new colour) with its name above it; nodes stay violet. Each area has its own fixed region of the map (`REGIONS` in `src/lib/graph.ts`, sized by how many ideas it holds), so zones never overlap: ideas push apart only within their area, are pulled to its middle and can't leave it, even when dragged. Links between areas still draw but don't pull. The canvas (`W`, `H` in `src/pages/map.astro`) is sized so every area fits with no label touching another; the label pass knows each shape's real size. If one area outgrows its region (labels start to overlap after a publish), widen or heighten its `REGIONS` entry or raise `H`. "Show only" can pick one area, articles included. He considered colouring nodes by area instead and turned it down (needs a legend, breaks the one-accent look).

**Zoom and full screen (his request, 5 Dec 2026).** On the page a plain mouse wheel scrolls the page, so the map never traps a reader scrolling past; Ctrl or Cmd plus the wheel, or a trackpad pinch, zooms, and a plain wheel over the map shows a short hint saying so. A full-screen button gives the map the whole screen, phones included (his request, 5 Dec 2026): the browser's own full-screen mode where there is one, otherwise (iPhone Safari) the map fills the window and the page stops scrolling behind it. In full screen the plain wheel zooms towards the cursor, and Esc or the button leaves.

`related` in glossary front matter is no longer shown; the panel replaced the old "Where I've written about this" list.

## Audio versions (his idea, Dec 2026)

Every article and glossary entry has a Listen player under its header (`src/components/ListenPlayer.astro`), read in an AI voice cloned from his own, so people can listen on the move. The label says so: "AI voice, cloned from mine". Keep that wording honest.

- It's hands-off. The `audio` job in `deploy.yml` runs before every build: `scripts/make-audio.mjs` voices only pages whose listening script changed (hash in `src/data/audio.json`), saves `public/audio/<kind>-<slug>.mp3`, removes audio for deleted pages and commits the result to `main`. A new or rewritten piece gets its audio on the same push; nothing to do by hand. If the job fails, the site still deploys without that page's audio.
- `scripts/listen-scripts.mjs` turns each page into what's read aloud. It starts at the article proper, with no title, "Short for" line or picture caption (his call, 5 Dec 2026; the player already shows the title). Audio voiced before then had those openings cut off by `scripts/trim-intros.mjs` rather than being voiced again. It then reads one line for a flow diagram, one line for an interactive, and "Try it" lines dropped. A new kind of component in an `.mdx` page needs a spoken line there too.
- The voice: `voice/reference.mp3` (his 35-second recording) and `voice/reference.txt` (its exact words), sent as a reference to OpenRouter's speech API. Only Fish Audio models can clone (`fish-audio/s2.1-pro`, his pick after tests on 5 Dec 2026, with the delivery note in `voice/settings.json`). Don't change the model, the note or the recording without playing him a test first (`.github/workflows/voice.yml` makes one-off clips).
- The key is the GitHub secret `OPENROUTER_API_KEY` (a $5 monthly limit on OpenRouter). Never print it or put it in the repo.
- Cost: about US$15 per million characters, so about US$0.02 to US$0.05 per page and about US$2 for the whole site. `maxCharsPerRun` in `voice/settings.json` caps one run; `only` (a list of ids) limits a run to those pages for testing.

## No orphan pages

Every page needs at least two ways in: links from two or more other pages (header and footer links count, since they're on every page). His rule, Dec 2026, after the Who I learn from page went live with only one link. `scripts/check-entry-points.mjs` runs after every build and fails it, naming the page, if any page has fewer. When adding a page, give it a home: a section page, the footer, or related pieces. Don't fix a failure by adding the page to the script's exceptions (only the home page and 404 are exempt).

## Header

- Nav (his picks, 4 Dec 2026): Writing, Glossary, Concept map (was "Map"; the page title matches), About, then a "More" dropdown with a chevron (5 Dec 2026) holding the side pages, Who I learn from and Who really said it, which are also in the footer. A new side page goes in "More", not the main row. A tagline, "Gen AI in market research", sits under his name so the labels can stay short. On phones all five items share one row below the name.
- The header hides while reading down a page and slides back on any scroll up (`.is-hidden`, script in `Base.astro`). It sets `--header-offset` so the sticky Connected ideas panel clears it. On phones, the name and the search/theme icons share the top row and the menu sits below.
- Logo mark (Dec 2026, his pick): noise that settles into one clean line ending in a dot. In the header (his pick, 5 Dec 2026) the dot moves off the mark: the mark's flat line carries on between his name and the tagline, at the logo's stroke weight, and ends in the dot. It sticks out past the text by the length of the mark's flat part plus the gap (`--line-out`), so it's even on both sides; name sits 0.3em from the mark. Drawn with CSS on `.brand-text` (no markup change); the squiggle and fonts never change. Once per visit (sessionStorage `lineDrawn`, class `draw-line` on `<html>`) the dot slides out from its old spot and draws the line; off for reduced motion. The favicon keeps the dot on the mark. Inline SVG in `Base.astro`, drawn in `--accent` so it follows light/dark. Favicon `public/favicon.svg` (violet mark on `--night`), plus `favicon-32.png` and `apple-touch-icon.png` rendered from it; re-render both if the favicon changes.
- Search box (header icon, `/` or Ctrl/Cmd+K) reads `/search.json`, built from every published article and glossary entry by `src/pages/search.json.ts`. New content is picked up on build.

## Search, sharing and analytics

- Contact (his call, 5 Dec 2026): no contact form or email signup for now; LinkedIn and RSS only. The footer's RSS link says "(follow in a feed reader)" so people know what it is.
- Search forgives small spelling mistakes (one letter off, two for long words) and also matches each entry's `aka` names. When nothing is found it points to the glossary's learning path.
- Footer privacy line (his pick, 4 Dec 2026): "Visits are counted anonymously. No cookies, no tracking." Keep it true: if analytics or any embed ever sets cookies or collects personal data, update the line first. No terms, cookie banner or privacy page needed while that holds. Contact stays LinkedIn only (his call: no public email, to avoid spam).
- Every page carries schema.org structured data: a Person (Lamine, `personSchema` in `src/lib/site.ts`) and the WebSite; articles add a BlogPosting authored by him. Keep the Person's job title and `sameAs` links current.
- Share images (1200x630) are served from `/og/<slug>.png`. Articles and glossary entries with an illustration share the picture itself (cropped by sharp); others get a title card drawn by `src/lib/og.ts`. The home and About pages use `/og/profile.png`.
- `public/robots.txt` allows all crawlers, AI training included (his decision, Nov 2026). `/llms.txt` is generated from the articles and the named-ideas list.
- Analytics (GoatCounter) and Search Console / Bing verification switch on by filling `goatcounter`, `googleVerification` and `bingVerification` in `SITE` (`src/lib/site.ts`).

## Domain

- Custom domain: `public/CNAME` holds `laminelahouasnia.com`. DNS is at Squarespace (formerly Google Domains).
- `SITE_URL` and `BASE_PATH` in the workflow control the build. With the custom domain, `BASE_PATH` is `/`; on the plain GitHub Pages address it would be `/laminelahouasnia.com`.
- Email for the domain runs through Google Workspace: never change MX or TXT records.
