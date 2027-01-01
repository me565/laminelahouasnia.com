import json
from b2lib import pdf,O
FIT=("HOW HE READS THE ANALOGY (he is more generous here than most judges)\n\n"
"He never sees a picture without the idea's name beside it, and nor does his reader. So the question is not 'could a stranger guess the idea from this picture?' It is: 'knowing the name, does the scene map onto the idea at once?'\n\n"
"- The picture does not need a computer, a robot or the letters AI, and it does not need to act out every clause of the definition, or show the harm or the benefit. One central mechanism, shown in a familiar scene, is enough.\n"
"- Everyday scenes from work, shops, kitchens, clinics, homes and travel pass when what the people are doing mirrors what the idea does, even though the same scene, with no title, would just look like ordinary life. Do not fail a picture because 'this reads as an ordinary such-and-such'. That is the point of an analogy.\n"
"- A single familiar object with no people can pass when the violet part marks the point of the idea.\n"
"- An invented machine or diagram passes only when arrows, letters or numbers make each part's job readable.\n"
"- 'There are probably better ways to show it' is still a pass for him. He passes a workable analogy that is not the best one, often calling it borderline.\n"
"- He fails on the analogy only when the scene needs explaining even with the name beside it, when the heart of the idea is missing or the picture would suit a neighbouring idea better, when a broad idea is shrunk to one narrow case, or when there is too much going on.\n\n")
SLIP=("THE SLIP AUDIT (he is stricter here than most judges)\n\nWhen the idea reads clearly, he still fails the picture for one thing that makes the scene false. Clear pictures with one such slip are the ones other judges wrongly pass. So after judging the analogy, go round the picture once more and ask:\n\n"
"1. Every object: would a real person in this scene have it, at this size, and use it this way? An object nobody would bring, or one drawn far too big so the viewer can see it, fails the picture.\n"
"2. Order of events: in a before-and-after or with-and-without pair, does each half show the right moment? The 'before' half must not already contain what only the 'after' should have. The half that shows the old or worse way must read as clearly as the good half.\n"
"3. Connections: is every cable plugged into something, every handed-over thing actually held, every object resting on something?\n"
"4. Violet: is it on the thing that makes the difference, not on its container or a bystander object?\n"
"5. People: right number of arms, hands the right way round, everyone facing the way their job requires.\n"
"6. Repeats: does another picture in this same set use the same setting and cast (for example two people at a shop counter)? He fails the repeat.\n\n"
"A slip fails the picture when it makes the scene untrue: it would not happen, or it contradicts the story. A slip is only a note when the scene is true but drawn a little awkwardly (a prop angled towards the viewer, a rope slightly low, a small object a bit large).\n\n")
OUT=("Answer with one JSON array and nothing else, one object per picture, in order:\n"
'[{"n": 1, "fit": 0-100, "slip": "none" or the one slip in at most 12 words, "slip_fails": 0-100, "p_pass": 0-100, "verdict": "pass" or "fail", "kind": "analogy" | "staging" | "drawing" | "trigger" | "other" | "none", "reason": "at most 25 words"}]\n'
"fit is how well the scene maps onto the idea given its name (100 = at once). slip_fails is your probability, in percent, that he would fail the picture for that slip (0 if none). p_pass is your probability, in percent, that Lamine would pass the picture, taking both into account. verdict is pass when p_pass is 50 or more. kind is the main reason he would fail it (none if he would pass).")
for c in json.load(open('chunks.json')):
    base=open(f"{O}/V5-{c['chunk']}.txt").read()
    a,b=base.split('How strict he is:',1)
    rest,_=b.split('Answer with one JSON array',1)
    t=a+FIT+SLIP+'How strict he is:'+rest+OUT
    pdf(f"{O}/V10-{c['chunk']}.pdf",t,c['codes']); open(f"{O}/V10-{c['chunk']}.txt",'w').write(t)
print('ok',len(FIT)+len(SLIP))
