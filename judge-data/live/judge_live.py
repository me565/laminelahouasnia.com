"""Pick-the-best judge for the image loop (set up 1 Jan 2027).
Builds one PDF holding the tested judge brief (V5, with 102 of Lamine's past marks) and the candidate pictures.

  python3 judge_live.py <run-name> "<Idea>" "<definition or ''>" pic1 pic2 pic3 [--recent "scene one; scene two"]

Writes judge-data/live/<run-name>.pdf and copies of the pictures to j/live/. Commit and push to image-inbox, then send the
PDF's raw URL three times to anthropic/claude-opus-5.6 (reasoning low, max_tokens 3000) through OpenRouter send-batch:
  {"type":"file","file":{"filename":"a.pdf","file_data":"<raw url>"}} + text "Follow the instructions in the attached file."
Average p_pass per picture over the three runs. Show Lamine the highest one only if its average is 62 or more.
"""
import sys,os,shutil
from PIL import Image as PI
from reportlab.lib.pagesizes import landscape,A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, PageBreak
from reportlab.lib.styles import getSampleStyleSheet
from xml.sax.saxutils import escape
H=os.path.dirname(os.path.abspath(__file__)); REPO=os.path.dirname(os.path.dirname(H))
a=sys.argv[1:]; recent=''
if '--recent' in a: i=a.index('--recent'); recent=a[i+1]; a=a[:i]+a[i+2:]
name,idea,defn,pics=a[0],a[1],a[2],a[3:]
os.makedirs(f'{REPO}/j/live',exist_ok=True); out=[]
for k,p in enumerate(pics):
    im=PI.open(p).convert('RGB'); w,h=im.size; im=im.resize((1024,round(h*1024/w))); d=f'{REPO}/j/live/{name}-{k+1}.jpg'; im.save(d,quality=88); out.append((d,im.size))
line=f"Idea: {idea}."+(f" What it means: {defn}" if defn else '')
t=open(f'{H}/brief_head.txt').read()
if recent: t+=f"THE PICTURES HE HAS JUST SEEN\n\nScenes in the last few pictures he marked: {recent}. He fails a picture whose setting and cast repeat one of these.\n\n"
t+=f"THE {len(pics)} PICTURES TO JUDGE\n\nThe pictures are on the pages that follow, one per page, each under its number. They are {len(pics)} different drawings for the same idea. Judge each one on its own; they can all pass or all fail.\n\n"
t+='\n'.join(f"Picture {k+1}. {line}" for k in range(len(pics)))+'\n\n'+open(f'{H}/brief_tail.txt').read()
ss=getSampleStyleSheet(); st=ss['BodyText']; st.fontSize=9; st.leading=11
fl=[x for p in t.split('\n') for x in ((Paragraph(escape(p),st),) if p.strip() else (Spacer(1,6),))]
for k,(d,(w,h)) in enumerate(out): fl+=[PageBreak(),Paragraph(f'Picture {k+1}',ss['Heading2']),Image(d,width=min(760,480*w/h),height=min(760,480*w/h)*h/w)]
SimpleDocTemplate(f'{H}/{name}.pdf',pagesize=landscape(A4),leftMargin=36,rightMargin=36,topMargin=30,bottomMargin=30).build(fl)
print(f'https://raw.githubusercontent.com/me565/laminelahouasnia.com/image-inbox/judge-data/live/{name}.pdf')
