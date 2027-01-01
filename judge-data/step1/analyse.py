import json,glob,re,sys,collections,csv
M=json.load(open('master1.json')); T=[r for r in M if r['set']=='tuning']
pos={(r['chunk'],r['pos']):r for r in T}
def parse(txt):
    m=re.search(r'\[.*\]',txt,re.S)
    return json.loads(m.group(0)) if m else []
# results/*.json : list of {"config": "model|effort", "custom_id": "...", "text": "...", "usage": {...}}
runs=collections.defaultdict(lambda: collections.defaultdict(dict)); cost=collections.Counter(); bad=[]
for f in glob.glob('results/*.json'):
    for x in json.load(open(f)):
        ch,eff,run=x['custom_id'].split('-'); cfg=x['config']
        try: arr=parse(x['text'])
        except Exception as e: bad.append((cfg,x['custom_id'],'parse')); continue
        n=len([1 for (c,p) in pos if c==ch])
        if len(arr)!=n: bad.append((cfg,x['custom_id'],f'{len(arr)} of {n}'))
        for o in arr:
            r=pos.get((ch,o.get('n')))
            if r: runs[cfg][run][r['id']]=(float(o.get('p_pass',50)),o.get('verdict'),o.get('kind'))
        cost[cfg]+=x.get('cost',0) or 0
def auc(ps,ys):
    P=[p for p,y in zip(ps,ys) if y]; N=[p for p,y in zip(ps,ys) if not y]
    return sum((p>n)+0.5*(p==n) for p in P for n in N)/(len(P)*len(N)) if P and N else float('nan')
def reach(ps,ys,trust=0.9):
    best=0
    for t in sorted(set(ps)):
        s=[y for p,y in zip(ps,ys) if p>=t]
        if s and sum(s)/len(s)>=trust: best=max(best,len(s)/len(ps))
    return best
def report(sub,label,out):
    ids=[r['id'] for r in sub]; Y={r['id']:r['verdict']=='Pass' for r in sub}
    for cfg in sorted(runs):
        rs=runs[cfg]; common=[i for i in ids if all(i in rs[k] for k in rs)]
        if len(common)<len(ids)*0.9: out.append((label,cfg,'incomplete',len(common))); continue
        ps=[sum(rs[k][i][0] for k in rs)/len(rs) for i in common]; ys=[Y[i] for i in common]
        ship=[y for p,y in zip(ps,ys) if p>=50]; 
        agree=sum((p>=50)==y for p,y in zip(ps,ys))
        fails=[(p,i) for p,i,y in zip(ps,common,ys) if not y]
        steady=sum(len({rs[k][i][0]>=50 for k in rs})==1 for i in common)/len(common) if len(rs)>1 else None
        out.append(dict(subset=label,config=cfg,runs=len(rs),n=len(common),agree=agree,auc=round(auc(ps,ys),3),ship_n=len(ship),ship_trust=round(sum(ship)/len(ship),2) if ship else None,
          reach90=round(reach(ps,ys),2),fails_caught=sum(p<50 for p,_ in fails),fails=len(fails),steady=None if steady is None else round(steady,2),cost=round(cost[cfg],3)))
if __name__=='__main__':
    cold=[r for r in T if r['cold']=='yes']; out=[]
    report(cold,'cold tuning',out); report([r for r in cold if r['era']=='new'],'new-style only',out); report([r for r in cold if not r['borderline']],'clear only',out)
    for o in out: print(o)
    print('bad',bad)
