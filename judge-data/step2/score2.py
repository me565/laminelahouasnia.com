import json
from analyse import runs,T,auc,reach
EXC={'T079','T047','T060','T067','L96','X41','L98'}
cold=[r for r in T if r['cold']=='yes']
def row(cfg,s):
    rs=runs[cfg]; ps=[sum(rs[k][r['id']][0] for k in rs)/len(rs) for r in s]; ys=[r['verdict']=='Pass' for r in s]
    ship=[y for p,y in zip(ps,ys) if p>=50]; f=[p for p,y in zip(ps,ys) if not y]
    st=sum(len({rs[k][r['id']][0]>=50 for k in rs})==1 for r in s)/len(s)
    return f"agree {sum((p>=50)==y for p,y in zip(ps,ys))}/{len(s)} auc {auc(ps,ys):.3f} reach {reach(ps,ys):.2f} ship {sum(ship)}/{len(ship)} fails caught {sum(p<50 for p in f)}/{len(f)} runs {len(rs)} steady {st:.2f}"
for name,s in [('all 99',cold),('92 (excl quoted)',[r for r in cold if r['id'] not in EXC]),('new-style excl quoted',[r for r in cold if r['id'] not in EXC and r['era']=='new'])]:
    print('==',name)
    for cfg in sorted(runs):
        if cfg[:2] in ('P0','V5','V7','V8','V9'): print(' ',cfg.ljust(28),row(cfg,s))
# per-run V5
for k in runs['V5 opus|low|criteria']:
    rs=runs['V5 opus|low|criteria'][k]; ps=[rs[r['id']][0] for r in cold]; ys=[r['verdict']=='Pass' for r in cold]
    print('V5',k,'agree',sum((p>=50)==y for p,y in zip(ps,ys)),'auc',round(auc(ps,ys),3),'reach',round(reach(ps,ys),2))
