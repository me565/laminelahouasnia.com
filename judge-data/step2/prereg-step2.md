# Judge bake-off, step 2: plan and pass marks (written 1 Jan 2027, 11:20 UK time, before any step 2 result was read)

**Question:** with the model fixed, which changes to the set-up make the judge predict Lamine better?

## Fixed
- **Model:** anthropic/claude-opus-5.6 at low thinking. In step 1 it was as good as anything tested (ranking score 0.79) at a third of the dearest model's cost.
- **Pictures and scoring:** the same 112 tuning pictures, scored on the 99 cold ones, same two-half memory so no judge sees his mark on the idea it's judging. The locked 45 stay unseen.
- **Delivery:** instructions and pictures in one PDF per request (pictures embedded at 1024 wide, one per page). Typing every picture link into every request was the bottleneck in step 1.

## Runs
- **P0, delivery check:** step 1 instructions, unchanged, sent the new way. It must land within 0.04 of step 1's Opus-low ranking score (0.79). If not, the new delivery loses picture detail and step 2 goes back to links. P0 is the baseline every change is compared with.
- **V2, one narrow question per fail kind:** the judge first describes the scene in plain words, then scores analogy, staging, trigger and drawing separately, then predicts his mark. The questions are written from his words on tuning pictures only.
- **V4, one picture per request:** step 1 instructions, but each picture judged alone (112 requests), as it would be in the live loop.
- If V2 and V4 both help, **V2+V4** together.
- Later changes (close-ups, his nearest past marks, recent pictures alongside, a panel) get their own dated entry here before they run.

## Measures
Same as step 1: ranking score (AUC), reach at 9-in-10 trust, fails caught by kind, and all of it again on the 36 new-style pictures.

## What counts (set now)
- **Keep a change** if it beats P0 by at least 0.05 of ranking score or 8 points of reach on the 99, and is not worse on the 36 new-style pictures. One run each first; a change that clears the bar gets 2 more runs and must still clear it on the 3-run average.
- **Good enough for the locked test:** reach of at least 40% at 9-in-10 trust on the 99 and on the 36 new-style pictures.
- Smaller gains are recorded as "no clear difference" and not kept.

## Spending
About $0.50 to $1.50 per run; cap for step 2 is $12.
