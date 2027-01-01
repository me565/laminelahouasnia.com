# Judge bake-off, step 1: plan and pass marks (written 1 Jan 2027, before any scored run)

**Question:** was the model the limit? Does any other model, or more thinking, predict Lamine's pass or fail better than GPT-6.2 Sol with the same instructions?

## Fixed for every model
- **Instructions:** the rebuilt memory judge. His past marks in his own words, a note on how lenient he is, and no checklist. Files `judge-data/step1/A1..B3.txt` on the image-inbox branch (commit ec6dab2).
- **Pictures:** the 112 tuning pictures only, as same-size copies (`j/`, 1024 wide). Scored on the 99 marked cold (55 passes, 44 fails). The locked 45 are not sent to any model.
- **No leaks:** tuning ideas are split into two halves. A judge marking one half gets memory from the other half only, so it never sees his mark on the idea it's judging.
- **Request shape:** 18 or 19 pictures per request (6 requests cover the set), each answered as pass or fail plus a 0 to 100 chance he'd pass it.

## Models (chosen from OpenRouter's list on 1 Jan 2027)
openai/gpt-6.2-sol (baseline), openai/gpt-6.3-astra, anthropic/claude-opus-5.6, anthropic/claude-fable-5.2, google/gemini-4-argon, qwen/qwen4-max, x-ai/grok-4.7. Each at **low** and **high** thinking. If a model can't be run (no batch route, refuses the file or pictures), it is replaced once by moonshotai/kimi-k3.1-pro and the swap is recorded.

## Stages
1. **Screen:** every model at both thinking levels, 1 run.
2. **Confirm:** the 4 best set-ups from stage 1 (ranked by reach, then by ranking score), plus the baseline at its better level if it isn't among them, get 2 more runs. Their score is the average of 3 runs.

## Measures
- **Trust:** of the pictures the judge would ship, the share he passed.
- **Reach:** the largest share of pictures it can ship while trust stays at 9 in 10 or better (cut-off chosen on the judge's own 0 to 100 score; this flatters every judge equally because the cut-off is picked on the same pictures).
- **Ranking score (AUC):** chance that a picture he passed gets a higher score than one he failed. 0.5 is a coin toss.
- **Steadiness:** share of pictures with the same verdict in all 3 runs (stage 2 only).
- Fails caught, by kind. All of the above again on the 36 new-style pictures alone (24 passes, 12 fails).

## What counts as an answer (set now)
- **"The model matters":** after stage 2, some set-up beats the baseline (GPT-6.2 Sol, better of its two levels, 3 runs) by at least 10 points of reach, or by at least 0.08 of ranking score, on the 99. That model becomes the lead judge for step 2.
- **"Thinking matters":** the same margins between low and high for the same model, in at least 3 of the 7 models.
- **"The model isn't the limit":** nobody clears those margins. Step 2 then runs on the cheapest model within 0.03 of the best ranking score.
- **Good enough to skip ahead:** reach of at least 40% at 9-in-10 trust on the 99 and on the 36 new-style pictures. Even then it still has to pass the locked test and the live test.
- With 99 pictures, a gap under about 8 points of reach between two set-ups is within chance, so smaller gaps are reported as "no clear difference".

## Changes from the written plan, and why
- Several pictures per request, not one, and 1 run before 3: the plan's cost estimate assumed far cheaper calls. One picture per request for 7 models, 2 levels and 3 runs would cost over $100.
- Uses OpenRouter's batch route (half price).
- One pilot request (GPT-6.2 Sol, low, first 19 pictures) was run and read before this was written, to check the pictures and file arrive. It is rerun as part of stage 1.

## Spending
Expected $8 to $11 for stage 1 and $3 to $6 for stage 2. Thinking is capped at 20,000 output tokens per request.
