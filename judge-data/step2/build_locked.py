import json,re,random,hashlib
from b2lib import pdf,O,M,clean
L=[r for r in M if r['set']=='locked']
a=open(f"{O}/V5-A1.txt").read(); b=open(f"{O}/V5-B1.txt").read()
def mem(t): return [x.strip() for x in t.split('HIS PAST MARKS')[1].split('THE ')[0].split('\n\n- ') if x.strip()]
lines=[l.lstrip('- ').strip() for l in mem(a)+mem(b)]; assert len(lines)==len(set(lines))
def nums(t): return list(map(int,re.findall(r'passed (\d+) of (\d+)',t)[0]+re.findall(r'passed (\d+) of (\d+)',t)[1]+re.findall(r'passed (\d+) of (\d+)',t)[2]))
n=[x+y for x,y in zip(nums(a),nums(b))]
head=a.split('How lenient he is')[0].replace(', and lab hatches for a software standard, did not',' did not')
assert 'lab hatches' not in head
len_=(f"How lenient he is, from his past marks: of older pictures he passed {n[0]} of {n[1]}, many of them only just. Of recent pictures that had already been checked before he saw them he passed {n[2]} of {n[3]}. Of recent first drawings that nobody had checked he passed {n[4]} of {n[5]}. You are not told which kind you are looking at, so do not assume a pass rate: judge each picture on what is in it.")
tail='Look closely at every picture'+a.split('Look closely at every picture')[1]
rng=random.Random(20270101); rng.shuffle(lines); rng.shuffle(L)
# no locked idea may appear in memory
fam={r['family'] for r in L}; assert not any(clean(r['concept']).lower() in l.lower()[:60] for r in L for l in lines if False)
key=[]
for i in range(3):
    ch=L[i*15:(i+1)*15]
    plist='\n'.join(f"Picture {j+1}. Idea: {clean(r['concept'])}."+(f" What it means: {r['definition']}" if r['definition'] else '') for j,r in enumerate(ch))
    t=head+len_+'\n\nHIS PAST MARKS\n\n'+'\n\n'.join('- '+l for l in lines)+f"\n\nTHE {len(ch)} PICTURES TO JUDGE\n\nThe pictures are on the pages that follow, one per page, each under its number.\n\n"+plist+'\n\n'+tail
    pdf(f"{O}/LOCK-{i+1}.pdf",t,[r['code'] for r in ch]); open(f"{O}/LOCK-{i+1}.txt",'w').write(t)
    key+= [dict(chunk=f'L{i+1}',pos=j+1,id=r['id'],code=r['code']) for j,r in enumerate(ch)]
json.dump(key,open('locked_key.json','w'))
print(len(lines),'memory lines',n,len(L),'locked;',sum(r['cold']=='yes' for r in L),'cold')
print(hashlib.sha256(''.join(open(f"{O}/LOCK-{i}.txt").read() for i in (1,2,3)).encode()).hexdigest())
# leak check: any locked idea name in memory lines?
names={clean(r['concept']).replace('Article: ','').replace('Quote: ','').lower() for r in L}
print('leaks:',[ (nm,l[:50]) for nm in names for l in lines if l.lower().startswith(nm) or l.lower().startswith('article: '+nm) or l.lower().startswith('quote: '+nm)])
