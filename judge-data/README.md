# Judge data (image loop)

Everything a new chat needs to test which model and set-up can judge Lamine's explainer pictures. Plan: Co-founder Project doc `claude/judge-model-plan.md`. Handover: `claude/judge-handover.md`.

Pictures can be given to a model straight from the raw URLs (`https://raw.githubusercontent.com/me565/laminelahouasnia.com/image-inbox/<path>`).

## Files
- `manifest.csv` / `manifest.json`: 45 pictures marked cold by Lamine on 31 Dec 2026 and 1 Jan 2027 (16 fails), with concept, definition where known, verdict, borderline, his words, kind of fail, batch, rules, which judges have seen it. Pictures in `pictures/`.
- `exam-e-key.csv`: the 49 exam pictures in `e/` (30 Dec), mapped to test-set ids. Verdicts and his words for those ids are in the Project doc `claude/image-loop-test-set.md`.
- `branch-files.txt`: every picture on this branch. The rest of the 100-picture test set can be matched by its `source` column (`<source>.png`); chat screenshots and replaced site pictures are not available.
- `checks_rows91-100.txt`: his 8-check ticks and the model's for loop rows 91-100 (id|verdict|his ticks|model ticks).
- `prompts/`: gate A prompts from runs 2 and 3, and the 30 Dec realism-check request. The memory judge prompt was not saved; rebuild it from the manifest.
- `history/`: pre-registered plans and results of every judge test (prereg3 decisive test, prereg4 memory judge, prereg5 fresh test, prereg7 run 2, prereg8 run 3).
- `tools.py` + `PatrickHand.ttf`: recolour and hand-lettering helpers.

## Caveats
- Some pictures were used to tune earlier judges (see `judge_seen`). Lock a test set that nobody tunes on.
- Decisive-test pictures (D01-D10) were half drawn weak on purpose.
- Fresh-test pictures (F01-F10) had no Claude check, so they are failure-heavy.
