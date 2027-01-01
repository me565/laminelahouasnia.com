import json,sys,re
# usage: ingest.py <saved file> <config label>
t=open(sys.argv[1]).read(); j=json.loads(t[t.index('{\n'):] if '{\n' in t else t[t.index('{'):])
out=[]
for r in j['results']:
    b=(r.get('response') or {}).get('body') or {}
    ch=(b.get('choices') or [{}])[0]; u=b.get('usage',{})
    out.append(dict(config=sys.argv[2],custom_id=r['custom_id'],text=(ch.get('message') or {}).get('content') or '',finish=ch.get('finish_reason'),err=r.get('error') or ((r.get('response') or {}).get('status_code')!=200 and b),
      ptok=u.get('prompt_tokens'),ctok=u.get('completion_tokens'),rtok=(u.get('completion_tokens_details') or {}).get('reasoning_tokens'),cost=(j['usage'] or {}).get('cost',0)/len(j['results'])))
fn='results/'+re.sub(r'[^a-z0-9.]+','_',sys.argv[2].lower())+'_'+out[0]['custom_id'].split('-')[-1]+'.json'
json.dump(out,open(fn,'w'))
print(fn, j['status'], 'cost',(j['usage'] or {}).get('cost'), [(o['custom_id'],o['finish'],o['ptok'],o['ctok'],o['rtok'],bool(o['err'])) for o in out])
