import json,re
from reportlab.lib.pagesizes import landscape,A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, PageBreak
from reportlab.lib.styles import getSampleStyleSheet
from xml.sax.saxutils import escape
from b2lib import D,O,REPO,st,h,clean,byid,M
scenes=dict(l.rstrip('\n').split('|',1) for l in open('scenes.psv'))
T={r['id']:r for r in M if r['set']=='tuning'}
# point -> (bad candidates, good candidates), tuning pictures only, in order of preference
EX={1:(['T002','T042','T050','T021'],['T079','T003']),
    2:(['T014','T089','T056'],['T003','T053','T052','T008']),
    3:(['X25','N-tri1','L96','T097','T071'],['X46','N-tri2','L096v2']),
    4:(['X41','T078','T064','L98'],['X30','L100','N-judge2']),
    5:(['T084','X49','E9','F09','T019'],['X20','L89','N-slop2']),
    6:(['T099','T069','T082','T058'],['T094','L102']),
    7:(['T092','T054'],['T055','X01']),
    8:(['T012','F02','F05','F06','T066'],['T047','T052'])}
NAMES={1:'A stranger gets it in seconds',2:'Built on something everyone already knows',3:'Carries the whole idea and sets it apart',4:'The scene would really happen',5:'The reason is in the picture',6:'Few parts, every object explains itself',7:'Violet once, on what makes the difference',8:'Drawn correctly'}
chunks=json.load(open('chunks.json')); fold={r['id']:r['fold'] for r in M if r['set']=='tuning'}
log={}
for c in chunks:
    other='B' if c['fold']=='A' else 'A'
    base=open(f"{O}/V5-{c['chunk']}.txt").read()
    a,b=base.split('Below are marks he has given',1)
    note=("EXAMPLES FOR EACH POINT\n\nAfter the instructions you will find example pictures, each on its own page, showing one of his fails and one of his passes for each of the eight points, with his mark and his words. They are there to show you where his line is. They are not pictures to judge. The pictures to judge come after them, each headed 'Picture' and a number.\n\n")
    text=a+note+'Below are marks he has given'+b
    text=text.replace('The pictures are on the pages that follow, one per page, each under its number.','The pictures to judge are on the pages after the examples, one per page, each under its number.')
    fl=[x for p in text.split('\n') for x in ((Paragraph(escape(p),st),) if p.strip() else (Spacer(1,6),))]
    used=[]
    for pt,(bad,good) in EX.items():
        for kind,cands in (('FAIL',bad),('PASS',good)):
            pick=next((i for i in cands if i in T and fold[i]==other),None)
            if not pick: continue
            r=T[pick]; w=r['his_words'].strip() or scenes.get(pick,'')
            mark=('Borderline ' if r['borderline'] else '')+r['verdict'].lower()
            cap=f"Example for point {pt} ({NAMES[pt]}). Idea: {clean(r['concept'])}. His mark: {mark.upper()}. "+(f"His words: {w}" if r['his_words'].strip() else f"Scene: {w}")
            fl+=[PageBreak(),Paragraph(escape(f'EXAMPLE, not to be judged'),h),Paragraph(escape(cap),st),Spacer(1,6),Image(f"{REPO}/j/{r['code']}.jpg",width=700,height=700*576/1024)]
            used.append((pt,kind,pick))
    for i,code in enumerate(c['codes']):
        fl+=[PageBreak(),Paragraph(f'Picture {i+1}',h),Image(f'{REPO}/j/{code}.jpg',width=760,height=760*576/1024)]
    SimpleDocTemplate(f"{O}/V6-{c['chunk']}.pdf",pagesize=landscape(A4),leftMargin=36,rightMargin=36,topMargin=30,bottomMargin=30).build(fl)
    open(f"{O}/V6-{c['chunk']}.txt",'w').write(text+'\n\nEXAMPLES USED: '+json.dumps(used)); log[c['fold']]=used
for f,u in log.items(): print(f,len(u),u)
