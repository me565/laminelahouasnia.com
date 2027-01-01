import json
from b2lib import pdf,D,O
CRIT=("WHAT LAMINE IS JUDGING\n\nHe is judging whether the picture does its job: a stranger who has never heard the explanation should understand the idea from the picture within seconds. These are the things he checks, in rough order of weight. They come from his own comments on past pictures.\n\n"
"1. A stranger gets it in seconds. This is his most common reason to fail. If the picture needs explaining, or only makes sense once you know how it was made, it fails. It must not ask the viewer to do too much work.\n\n"
"2. It is built on something everyone already knows. Geese flying in formation, a castle moat, a house built on sand and a crash barrier on a cliff road passed. A chart on an easel on sand, and lab hatches for a software standard, did not. A metaphor that already exists in the language beats one invented for the picture.\n\n"
"3. The analogy carries the whole idea. It must show what sets this idea apart from a neighbouring one: if the same picture would do just as well for a similar idea, it fails. It must not shrink a broad idea to one narrow example. If the idea replaces an older way, he likes the old and new side by side.\n\n"
"4. The scene would really happen. People use the props they would really use, in the way they would use them, and the person shown is the one whose job it really is. Nothing is posed for the viewer: papers and screens face the people using them. The logic of the scene holds: vehicles face the way they would, barriers block what they are meant to block. The size of any change shown matches real life.\n\n"
"5. The reason is in the picture. If the scene shows an answer, a reaction or a result, its cause is visible: the question being asked, the thing being looked for, the mouthful just taken. The moment shown is the one where the idea pays off. People in the picture act on the idea; they do not just look on.\n\n"
"6. Few parts, and every object explains itself. Unexplained objects, crowded scenes and anything whose meaning he has to guess count against it. Roles are clear: nobody reads as a rival or a bystander by accident.\n\n"
"7. Violet is used once, on the thing that makes the difference. Not on the largest object, not on a supporting part, not on several things.\n\n"
"8. It is drawn correctly. The right number of arms and hands, hands the right way round, things visibly held, people and objects in proportion, nothing missing or cut off, familiar objects looking as they do in life. The frame is used well.\n\n"
"Words, numbers and arrows are welcome when they carry the meaning.\n\n"
"How strict he is: one clear fault under points 1 to 6 fails the picture even when it is well drawn. Small drawing blemishes are forgiven when the meaning lands at once, and fail the picture when a familiar thing looks plainly wrong. He also fails a picture whose scene repeats one he has just seen.\n\n")
for c in json.load(open('chunks.json')):
    base=open(f"{D}/{c['chunk']}i.txt").read()
    a,b=base.split('Below are marks he has given',1)
    t=a+CRIT+'Below are marks he has given'+b
    pdf(f"{O}/V5-{c['chunk']}.pdf",t,c['codes']); open(f"{O}/V5-{c['chunk']}.txt",'w').write(t)
print('ok',len(CRIT))
