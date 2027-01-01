import json,sys,re
D='/tmp/claude-tool-results/51809453-fdcb-56cd-958d-ce5ff2da8680/'
def load(f):
    t=open(D+f).read(); return json.loads(t[t.index('{\n'):])
def rec(r,cfg,cid,cost):
    b=r['response']['body']; ch=b['choices'][0]
    return dict(config=cfg,custom_id=cid,text=ch['message']['content'] or '',finish=ch['finish_reason'],err=False,cost=cost)
j=load('toolu_01BsxDNzDA2VbiHBTxfqgJ8b-764fb51e.txt'); c=j['usage']['cost']/12
for run in ('r2','r3'):
    json.dump([rec(r,'V5 opus|low|criteria',r['custom_id'],c) for r in j['results'] if r['custom_id'].endswith(run)],open(f'results/v5_opus_low_criteria_{run}.json','w'))
j=load('toolu_01B4CA9ZQ4LwmLZoTrxtkdmX-f70cc0ea.txt'); c=j['usage']['cost']/18; print('round1 cost',j['usage']['cost'])
for v,lab in (('V7','V7 opus|low|not-required'),('V8','V8 opus|low|stricter-real'),('V9','V9 opus|low|both')):
    json.dump([rec(r,lab,r['custom_id'].split('-')[1]+'-low-r1',c) for r in j['results'] if r['custom_id'].startswith(v)],open(f'results/{v.lower()}_r1.json','w'))
