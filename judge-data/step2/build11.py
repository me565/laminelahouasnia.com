import json,re
from b2lib import pdf,O,M,clean,byid
fold={r['id']:r.get('fold') for r in M if r['set']=='tuning'}
Q=[('L96',1,"A shop assistant answers a customer's sum with a huge calculator. 'None of this is realistic.'"),
('X41',1,"A customer shows her hairdresser a printed photo. 'Nobody takes a sheet of paper to the hairdresser.'"),
('L98',1,"A pupil holds up full marks with the answers in a giant envelope by his desk. 'It just doesn't look like the reason he did so well.' Violet was on the envelope, not the answers."),
('F05',1,"A gate attendant holds back a queue. 'The guy stopping the queue is facing the wrong way.'"),
('F09',1,"An official times cars on a start line. 'We're timing the start rather than the finish.' 'The man is too big relative to the cars.'"),
('F07',1,"A taxi scene. 'For some reason the doors are not there.' 'The front of the car looks truncated.' 'I'm not sure who's supposed to be saying what first.'"),
('F02',1,"A relay hand-over. 'The baton looks like it's being dropped. Neither of them are actually holding it.' A third runner 'looks like he's in competition with the first two'."),
('F06',1,"A driving lesson. 'The drivers are facing forward but the car looks like it is facing left.'"),
('E9',1,"A guide answers a visitor. 'It doesn't even look like a question is being asked.'"),
('T078',1,"A man checks a long stream of paper. 'His stool stands on top of the stream of paper, which is not realistic.'"),
('T012',1,"An inspector at a conveyor has two right arms."),
('L87',1,"The same order gets a coffee one day and a fish the next. 'Not coffee to fish. That's not realistic. More like coffee to cappuccino.'"),
('L101',1,"A customer and an assistant at a shop counter, straight after another picture in the same setting. 'We've already seen this type of scene.' Also 'the hand is pointing the wrong way'."),
('E4',0,"A woman builds a shelf holding the instructions towards the viewer. 'Those instructions would be lying on the floor, facing her.' He still passed it, as borderline."),
('E3',0,"A man with an old map meets a short wall with a path either side. 'It doesn't feel very natural.' He still passed it, as borderline."),
('T047',0,"A rope bridge. 'The rope is too low for the walker's height.' Still a pass."),
('T052',0,"A car on a cliff road. 'Speed lines appear in front of the car and should be behind it.' Still a pass, borderline."),
('T055',0,"A boat with an outboard motor. 'The motor is too big for the size of the boat.' Still a pass, borderline."),
('T067',0,"A train. 'Two passengers sit where a train door should be.' Still a pass."),
('L99',0,"A cyclist delivers a letter. 'I'd also like to have seen a motorbike, and a postal worker.' Still a pass."),
('L104',0,"A receptionist with a card of rules on the desk facing outwards. Still a pass, borderline.")]
HEAD=("You are a continuity checker for Lamine's explainer pictures. Each picture explains one idea from his AI glossary by showing an everyday scene. The house style is cut paper with navy lines and one violet accent; hand-lettered words are allowed.\n\n"
"You are NOT judging whether the analogy is a good one. Another judge does that. Assume the idea is clear. Your only job is to find the one thing in the scene that is false, and to say how likely Lamine is to fail the picture for it. He fails clear, well-meant pictures for a single false detail, and these are the pictures other judges wrongly pass.\n\n"
"GO ROUND EACH PICTURE WITH THESE QUESTIONS\n\n"
"1. Every object: would a real person in this scene have it, at this size, and use it this way? Look for objects nobody would bring, and objects drawn far too big so the viewer can see them.\n"
"2. Order of events: in a before-and-after or with-and-without pair, does each half show the right moment? The 'before' half must not already contain what only the 'after' should have. If something is being measured or answered, is it the right moment (the finish, not the start; the question, then the answer)? Does the worse half read as clearly as the better half?\n"
"3. Connections: is every cable plugged into something, every handed-over thing actually gripped, every object resting on something, every speech bubble attached to the right speaker?\n"
"4. Direction: does every person, vehicle and sign face the way its job requires?\n"
"5. Bodies and objects: count arms and hands on every figure; check relative sizes of people, vehicles and furniture; look for missing or cut-off parts.\n"
"6. Violet: is it on the thing that makes the difference, not on its container or a bystander object?\n"
"7. Roles: does anyone read as a rival, a bystander or the wrong profession by accident?\n"
"8. Repeats: does another picture in this set use the same setting and cast? Flag the later one.\n\n"
"WHERE HIS LINE IS\n\nA slip fails the picture when it makes the scene untrue: it would not happen, it contradicts the story, or a body or familiar object is plainly wrong. A slip is only a note when the scene is true but drawn a little awkwardly. These are his own reactions to other pictures:\n\n")
OUT=("Look at each picture closely, as if checking a film still for continuity errors.\n\nAnswer with one JSON array and nothing else, one object per picture, in order:\n"
'[{"n": 1, "slips": ["each slip in at most 12 words", "..."], "worst": "the most serious slip, or none", "slip_fails": 0-100}]\n'
"slips lists up to three things you found (empty list if none). slip_fails is your probability, in percent, that Lamine would FAIL the picture because of what you found: near 0 when the scene is true, around 30 for an awkward detail he would probably note and let go, 60 or more for something that makes the scene untrue.")
for c in json.load(open('chunks.json')):
    other='B' if c['fold']=='A' else 'A'
    fails=[q for i,f,q in Q if f and fold.get(i)==other]; notes=[q for i,f,q in Q if not f and fold.get(i)==other]
    plist='\n'.join(f"Picture {j+1}. Idea: {clean(byid[i]['concept'])}." for j,i in enumerate(c['ids']))
    t=HEAD+"He FAILED these:\n"+'\n'.join('- '+x for x in fails)+"\n\nHe noticed these and still PASSED the picture:\n"+'\n'.join('- '+x for x in notes)+f"\n\nTHE {len(c['ids'])} PICTURES TO CHECK\n\nThe pictures are on the pages that follow, one per page, each under its number.\n\n"+plist+'\n\n'+OUT
    pdf(f"{O}/V11-{c['chunk']}.pdf",t,c['codes']); open(f"{O}/V11-{c['chunk']}.txt",'w').write(t)
    print(c['chunk'],len(fails),len(notes),len(t))
