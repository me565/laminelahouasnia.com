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
