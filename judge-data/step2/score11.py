import json,re,collections,itertools
F='/tmp/claude-tool-results/51809453-fdcb-56cd-958d-ce5ff2da8680/toolu_01LrNLZFxRmPgg7QCiiQKW7G-b7450617.txt'
t=open(F).read(); j=json.loads(t[t.index('{\n'):])
M=json.load(open('master1.json')); T=[r for r in M if r['set']=='tuning']
pos={(r['chunk'],r['pos']):r for r in T}; byid={r['id']:r for r in T}
raw={}; S=collections.defaultdict(dict); W={}
for r in j['results']:
    cid=r['custom_id']; ch,eff,run=cid.split('-'); ms=r['response']['body']['choices'][0]; txt=ms['message']['content'] or ''
    raw[cid]=dict(text=txt,finish=ms['finish_reason'])
    m=re.search(r'\[.*\]',txt,re.S)
    try: arr=json.loads(m.group(0))
    except Exception as e: print('PARSE FAIL',cid,ms['finish_reason'],len(txt)); continue
    for o in arr:
        p=pos.get((ch,o.get('n')))
        if p: S[eff+'-'+run][p['id']]=float(o.get('slip_fails',50)); W[(eff+'-'+run,p['id'])]=o.get('worst')
json.dump(raw,open('results_v11.json','w')); json.dump({k:v for k,v in S.items()},open('v11_scores.json','w'))
print('cost',j['usage']['cost'],{k:len(v) for k,v in S.items()})
def auc(ps,ys):
    P=[p for p,y in zip(ps,ys) if y]; N=[p for p,y in zip(ps,ys) if not y]
    return sum((a>b)+.5*(a==b) for a in P for b in N)/(len(P)*len(N)) if P and N else float('nan')
def avg(keys): 
    ids=[i for i in byid if all(i in S[k] for k in keys)]
    return {i:sum(S[k][i] for k in keys)/len(keys) for i in ids}
low=avg(['low-r1','low-r2','low-r3']); high=avg(['high-r1']); allr=avg(['low-r1','low-r2','low-r3','high-r1'])
# V5 and V10 slip
def load(pref):
    out=collections.defaultdict(list); sl=collections.defaultdict(list)
    for r in ('r1','r2','r3'):
        for rec in json.load(open(f'results/{pref}_{r}.json')):
            ch=rec['custom_id'].split('-')[0]; m=re.search(r'\[.*\]',rec['text'],re.S)
            for o in json.loads(m.group(0)):
                p=pos.get((ch,o.get('n')))
                if p:
                    out[p['id']].append(float(o.get('p_pass',50)))
                    if 'slip_fails' in o: sl[p['id']].append(float(o['slip_fails']))
    return {i:sum(v)/len(v) for i,v in out.items()},{i:sum(v)/len(v) for i,v in sl.items()}
v5,_=load('v5_opus_low_criteria'); v10,s10=load('v10')
cold=[r['id'] for r in T if r['cold']=='yes' and r['id'] in low and r['id'] in v5]
print('eras',collections.Counter(byid[i]['era'] for i in cold))
Y={i:byid[i]['verdict'].lower().startswith('pass') for i in cold}
subs={'all':cold,'newer':[i for i in cold if byid[i]['era']!='old'],'old':[i for i in cold if byid[i]['era']=='old']}
for e in set(byid[i]['era'] for i in cold): subs['era:'+e]=[i for i in cold if byid[i]['era']==e]
print('\nRANKING (AUC)')
for n,ids in subs.items():
    y=[Y[i] for i in ids]
    print(f"{n:14s} n={len(ids):3d} pass={sum(y):2d} | V5 {auc([v5[i] for i in ids],y):.3f} | V10slip {auc([-s10[i] for i in ids],y):.3f} | V11low {auc([-low[i] for i in ids],y):.3f} | V11high {auc([-high.get(i,50) for i in ids],y):.3f} | V11all {auc([-allr[i] for i in ids],y):.3f} | V5-V11low/2 {auc([v5[i]-low[i] for i in ids],y):.3f}")
def ship(ids,sl,c): return [i for i in ids if v5[i]>=50 and sl[i]<c]
def best(ids,sl):
    b=None
    for c in sorted(set(sl[i] for i in ids))+[101]:
        s=ship(ids,sl,c); 
        if s and sum(Y[i] for i in s)/len(s)>=0.9 and (b is None or len(s)>b[1]): b=(c,len(s))
    return b[0] if b else 0
print('\nCROSS-FITTED RULE: ship if V5>=50 and slip<cut (cut set on other fold)')
for name,sl in (('V11low',low),('V11high',high),('V11all',allr),('V10slip',s10)):
    for sn in ('newer','all'):
        ids=subs[sn]; tot=[]; cuts=[]
        for f in 'AB':
            tr=[i for i in ids if byid[i]['fold']!=f]; te=[i for i in ids if byid[i]['fold']==f]
            c=best(tr,sl); cuts.append(c); tot+=ship(te,sl,c)
        a=[i for i in ids if v5[i]>=50]
        print(f"{name:8s} {sn:6s} n={len(ids)} cuts={cuts} ships {len(tot)} passes {sum(Y[i] for i in tot)} | V5 alone ships {len(a)} passes {sum(Y[i] for i in a)}")
    for c in (20,30,40,50):
        s=ship(subs['newer'],sl,c); print(f"   fixed cut {c}: newer ships {len(s)} passes {sum(Y[i] for i in s)}")
print('\nWrongly shipped on newer at V11low cut 30:')
for i in ship(subs['newer'],low,30):
    if not Y[i]: print(i,byid[i]['concept'],round(v5[i]),round(low[i]),byid[i]['his_words'][:120])
print('\nNewer passes held back by slip (V5>=50, slip>=30):')
for i in subs['newer']:
    if Y[i] and v5[i]>=50 and low[i]>=30: print(i,byid[i]['concept'],round(v5[i]),round(low[i]),'|',W.get(('low-r1',i)))
print('\nV5 ALONE on newer, by cut-off')
ids=subs['newer']
for c in (50,55,60,65,70,75,80):
    s=[i for i in ids if v5[i]>=c]; print(c,len(s),sum(Y[i] for i in s))
def bestv(ids):
    b=None
    for c in sorted(set(v5[i] for i in ids)):
        s=[i for i in ids if v5[i]>=c]
        if s and sum(Y[i] for i in s)/len(s)>=0.9 and (b is None or len(s)>b[1]): b=(c,len(s))
    return b[0] if b else 101
tot=[]
for f in 'AB':
    c=bestv([i for i in ids if byid[i]['fold']!=f]); tot+=[i for i in ids if byid[i]['fold']==f and v5[i]>=c]; print('cut',c)
print('V5 alone cross-fitted: ships',len(tot),'passes',sum(Y[i] for i in tot))
print('fails shipped by V5>=50 & V11low<cut crossfit:')
for f,c in (('A',44.0),('B',62.0)):
    for i in ids:
        if byid[i]['fold']==f and v5[i]>=50 and low[i]<c and not Y[i]: print(i,byid[i]['concept'],round(v5[i]),round(low[i]),byid[i]['borderline'],byid[i]['his_words'][:140])
print('\nWITHIN-IDEA: does V5 put his pass above his fail for the same idea?')
for sn in ('all','newer'):
    g=collections.defaultdict(list)
    for i in subs[sn]: g[byid[i]['family']].append(i)
    w=t=0; top=ok=0
    for f,v in g.items():
        P=[i for i in v if Y[i]]; N=[i for i in v if not Y[i]]
        for a in P:
            for b in N: t+=1; w+=(v5[a]>v5[b])+.5*(v5[a]==v5[b])
        if P and N: top+=1; ok+=Y[max(v,key=lambda i:v5[i])]
    print(sn,'pairs',t,'right',w,round(w/t,2) if t else '','| ideas with both:',top,'top pick is his pass:',ok)
