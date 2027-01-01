import json
from b2lib import pdf,D,O
META=("What he does NOT require. He always sees the idea's name next to the picture, and so does his reader. So the picture does not have to show a computer, a robot or the letters AI, and it does not have to act out every clause of the definition. A familiar everyday scene that captures the one central mechanism of the idea is a pass for him, even when a literal-minded viewer could say 'nothing here shows it is about AI'. The ladder to an open window passed for authorised intruders, a false plank in a rope bridge passed for hallucination, an iceberg with a desk on top passed for secret cyborgs, and an empty seat on a train passed for a quote about people leaving your life. Do not fail a picture only because the metaphor leaves the AI part to the title.\n\n")
REAL=("Where he is stricter than you might expect. He fails scenes that feel set up for the picture even when the idea is easy to read. A shop assistant pulling out an oversized calculator to answer a customer's sum failed: 'None of this is realistic.' A woman bringing a printed photo to the hairdresser failed: 'Nobody takes a sheet of paper to the hairdresser.' A pupil holding up a 10 out of 10 with the answers in a giant envelope by his desk failed: 'It just doesn't look like the reason he did so well.' Ask of every scene: would these people, in this place, really do this, with objects this size, held this way? If the honest answer is no, he fails it however clear the message is.\n\n")
V={'V7':META,'V8':REAL,'V9':META+REAL}
for c in json.load(open('chunks.json')):
    base=open(f"{O}/V5-{c['chunk']}.txt").read()
    a,b=base.split('How strict he is:',1)
    for k,add in V.items():
        # the examples quoted in the added text are tuning pictures; drop a quoted example if it is in the half being judged
        t=a+add+'How strict he is:'+b
        pdf(f"{O}/{k}-{c['chunk']}.pdf",t,c['codes']); open(f"{O}/{k}-{c['chunk']}.txt",'w').write(t)
print('ok')
