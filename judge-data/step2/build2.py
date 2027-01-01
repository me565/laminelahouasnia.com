import json,os,re
from reportlab.lib.pagesizes import landscape,A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, PageBreak
from reportlab.lib.styles import getSampleStyleSheet
from xml.sax.saxutils import escape
REPO='/home/claude/laminelahouasnia.com'; D=REPO+'/judge-data/step1'; O=REPO+'/judge-data/step2'; os.makedirs(O,exist_ok=True)
M=json.load(open('master1.json')); byid={r['id']:r for r in M}
ss=getSampleStyleSheet(); st=ss['BodyText']; st.fontSize=9; st.leading=11; h=ss['Heading2']
def clean(c): return re.sub(r'\s*\(v\d\)','',c)
def pdf(path,text,codes):
    fl=[x for p in text.split('\n') for x in ((Paragraph(escape(p),st),) if p.strip() else (Spacer(1,6),))]
    for i,code in enumerate(codes):
        fl+=[PageBreak(),Paragraph(f'Picture {i+1}',h),Image(f'{REPO}/j/{code}.jpg',width=760,height=760*576/1024)]
    SimpleDocTemplate(path,pagesize=landscape(A4),leftMargin=36,rightMargin=36,topMargin=30,bottomMargin=30).build(fl)
RUB=("HOW TO JUDGE EACH PICTURE\n\nWork through each picture in this order before you give a verdict.\n\n"
"1. Scene. Say in one plain sentence what is literally happening in the picture, as a stranger would describe it. Do not use the idea's name.\n\n"
"2. Analogy (0 to 100). Is the scene something everyone already knows from ordinary life, and does it carry the whole idea, not one narrow example of it? Would people in that situation really do and say this? If the point is a result or a payoff, is that moment the one shown? Score low if a stranger could not link the scene to the idea within seconds, or if the same picture would fit a neighbouring idea just as well.\n\n"
"3. Staging (0 to 100). Is everything placed and used the way the people in the scene would use it, not posed for the viewer? Check which way papers, screens, signs and vehicles face, whether anything blocks or holds what it is meant to, and whether the scene would really happen that way.\n\n"
"4. Trigger (0 to 100). If the scene shows an answer, a reaction or a result, is its cause visibly in the picture: the question asked, the thing searched for, the mouthful just taken?\n\n"
"5. Drawing (0 to 100). Count arms and hands on every figure. Check who is holding what, whether hands face the right way, relative sizes of people and objects, missing or cut-off parts, and anything a familiar object would never look like.\n\n"
"He fails a picture for one clear fault of any of these kinds. He lets small blemishes go when the meaning lands at once.\n\n"
"Answer with one JSON array and nothing else, one object per picture, in order:\n"
'[{"n": 1, "scene": "one sentence", "analogy": 0-100, "staging": 0-100, "trigger": 0-100, "drawing": 0-100, "p_pass": 0-100, "verdict": "pass" or "fail", "kind": "analogy" | "staging" | "drawing" | "trigger" | "other" | "none", "reason": "at most 25 words"}]\n'
"Each of the four scores is how sound the picture is on that point (100 = no problem). p_pass is your probability, in percent, that Lamine would pass the picture. verdict is pass when p_pass is 50 or more. kind is the main reason he would fail it (none if he would pass).")
chunks=json.load(open('chunks.json')); v4=[]
for c in chunks:
    base=open(f"{D}/{c['chunk']}i.txt").read()
    head,tail=base.split('Look closely at every picture',1)
    pdf(f"{O}/V2-{c['chunk']}.pdf", head+RUB, c['codes']); open(f"{O}/V2-{c['chunk']}.txt",'w').write(head+RUB)
    # V4: one picture per file, same instructions as step 1
    pre=base.split('THE ')[0]  # up to the list of pictures
    for i,(rid,code) in enumerate(zip(c['ids'],c['codes'])):
        r=byid[rid]
        t=pre+"THE PICTURE TO JUDGE\n\nThe picture is on the next page.\n\nPicture 1. Idea: "+clean(r['concept'])+"."+(f" What it means: {r['definition']}" if r['definition'] else '')+"\n\nLook closely at every picture"+tail.replace('one object per picture, in order','with one object for this picture')
        pdf(f"{O}/V4-{code}.pdf", t, [code]); v4.append(code)
json.dump(v4,open('v4codes.json','w'))
print(len(v4), sum(os.path.getsize(f"{O}/{f}") for f in os.listdir(O))//1e6,'MB'); print(open(f"{O}/V2-A1.txt").read()[-900:]); 
