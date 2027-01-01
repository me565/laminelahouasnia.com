import csv, hashlib, json, random, os, re
from PIL import Image
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
from xml.sax.saxutils import escape
M=json.load(open('/home/claude/work/step0/master.json'))
REPO='/home/claude/laminelahouasnia.com'; OUT=REPO+'/j'; os.makedirs(OUT,exist_ok=True)
RAW='https://raw.githubusercontent.com/me565/laminelahouasnia.com/image-inbox/j/'
rng=random.Random(20270101)
codes=list(range(1,len(M)+1)); rng.shuffle(codes)
for r,c in zip(M,codes):
    r['code']='p%03d'%c
    im=Image.open(r['local']).convert('RGB'); w,h=im.size
    if w>1024: im=im.resize((1024,round(h*1024/w)),Image.LANCZOS)
    im.save(OUT+'/'+r['code']+'.jpg',quality=90)
scenes=dict(l.rstrip('\n').split('|',1) for l in open('scenes.psv'))
T=[r for r in M if r['set']=='tuning']
fams=sorted({r['family'] for r in T}); 
# two folds by idea, balanced on fails
best=None
for t in range(20000):
    A={f for f in fams if rng.random()<0.5}
    a=[r for r in T if r['family'] in A]; b=[r for r in T if r['family'] not in A]
    sc=abs(len(a)-len(b))+abs(sum(r['verdict']=='Fail' for r in a)-sum(r['verdict']=='Fail' for r in b))+abs(sum(r['era']=='new' for r in a)-sum(r['era']=='new' for r in b))+abs(sum(r['era']=='new' and r['verdict']=='Fail' for r in a)-sum(r['era']=='new' and r['verdict']=='Fail' for r in b))
    if best is None or sc<best[0]: best=(sc,A)
A=best[1]
for r in T: r['fold']='A' if r['family'] in A else 'B'
def clean(c): return re.sub(r'\s*\(v\d\)','',c)
def mem_line(r):
    w=r['his_words'].strip(); s=scenes.get(r['id'],'')
    if not w and not s: return None
    v=('Borderline ' if r['borderline'] else '')+r['verdict'].lower()
    t=f"{clean(r['concept'])}. "
    if s: t+=f"Scene: {s}. "
    t+=f"His mark: {v.upper()}."
    if w: t+=f" His words: {w}"
    return t
def lenience(rs):
    c=[r for r in rs if r['cold']=='yes']
    def rate(f): 
        x=[r for r in c if f(r)]; return (sum(r['verdict']=='Pass' for r in x),len(x))
    o=rate(lambda r:r['era']=='old'); n=rate(lambda r:r['era']!='old' and not r['source'].startswith(('fresh','decisive'))); u=rate(lambda r:r['source'].startswith('fresh'))
    return (f"How lenient he is, from his past marks: of older pictures he passed {o[0]} of {o[1]}, many of them only just. Of recent pictures that had already been checked before he saw them he passed {n[0]} of {n[1]}. Of recent first drawings that nobody had checked he passed {u[0]} of {u[1]}. "
            "You are not told which kind you are looking at, so do not assume a pass rate: judge each picture on what is in it.")
HEAD=("You are standing in for Lamine. He commissions explainer pictures for the AI glossary and the articles on his website. Each picture has to explain one idea to a stranger within seconds, with no caption. The house style is cut paper with navy lines and one violet accent; hand-lettered words are allowed when they carry the meaning.\n\n"
"Lamine marks each picture PASS or FAIL. He sees only the picture and the name of the idea. Your job is to predict his mark for each new picture you are shown. You are not giving your own opinion of the picture: you are predicting his.\n\n"
"Below are marks he has given to other pictures, with his own words where he gave any. None of them is about the pictures you will judge. Use them to learn what he notices and how strict he is.")
TAIL=("Look closely at every picture, including hands, arms, what is held, which way things face, relative sizes, and whether the scene would really happen that way.\n\n"
"Answer with one JSON array and nothing else, one object per picture, in order:\n"
'[{"n": 1, "verdict": "pass" or "fail", "p_pass": 0 to 100, "kind": "analogy" | "staging" | "drawing" | "trigger" | "other" | "none", "reason": "at most 25 words"}]\n'
"p_pass is your probability, in percent, that Lamine would pass the picture. verdict is pass when p_pass is 50 or more. kind is the main reason he would fail it (none if he would pass).")
def pdf(path,text):
    st=getSampleStyleSheet()['BodyText']; st.fontSize=9; st.leading=11
    doc=SimpleDocTemplate(path,pagesize=A4,leftMargin=36,rightMargin=36,topMargin=36,bottomMargin=36)
    doc.build([x for p in text.split('\n') for x in ((Paragraph(escape(p),st),) if p.strip() else (Spacer(1,6),))])
os.makedirs(REPO+'/judge-data/step1',exist_ok=True)
chunks=[]; bodies={}
for fold in 'AB':
    judged=[r for r in T if r['fold']==fold]; mem=[r for r in T if r['fold']!=fold]
    lines=[m for m in (mem_line(r) for r in mem) if m]; rng.shuffle(lines)
    rng.shuffle(judged); k=3; size=-(-len(judged)//k)
    for i in range(k):
        ch=judged[i*size:(i+1)*size]; name=f'{fold}{i+1}'
        plist='\n'.join(f"Picture {j+1}. Idea: {clean(r['concept'])}."+(f" What it means: {r['definition']}" if r['definition'] else '') for j,r in enumerate(ch))
        text=HEAD+'\n\n'+lenience(mem)+'\n\nHIS PAST MARKS\n\n'+'\n\n'.join('- '+l for l in lines)+f"\n\nTHE {len(ch)} PICTURES TO JUDGE\n\nThe pictures are attached to this message in this order, each preceded by its number.\n\n"+plist+'\n\n'+TAIL
        open(f'{REPO}/judge-data/step1/{name}.txt','w').write(text); pdf(f'{REPO}/judge-data/step1/{name}.pdf',text)
        chunks.append(dict(chunk=name,fold=fold,ids=[r['id'] for r in ch],codes=[r['code'] for r in ch],chars=len(text),mem=len(lines)))
        for j,r in enumerate(ch): r['chunk']=name; r['pos']=j+1
json.dump(chunks,open('chunks.json','w'),indent=1)
cols=['id','code','set','fold','chunk','pos','concept','verdict','borderline','fail_kinds','cold','era','source']
with open('step1_key.csv','w',newline='') as f:
    w=csv.DictWriter(f,cols,extrasaction='ignore'); w.writeheader(); w.writerows(M)
json.dump(M,open('master1.json','w'))
for c in chunks: print(c['chunk'],len(c['ids']),'pics, memory',c['mem'],'chars',c['chars'],' '.join(x[1:] for x in c['codes']))
for f in 'AB':
    x=[r for r in T if r['fold']==f]; print(f,len(x),'fails',sum(r['verdict']=='Fail' for r in x),'new',sum(r['era']=='new' for r in x))
