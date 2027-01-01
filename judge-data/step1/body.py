import json,sys
ch={c['chunk']:c for c in json.load(open('chunks.json'))}
B='https://raw.githubusercontent.com/me565/laminelahouasnia.com/image-inbox/'
def body(name,effort,maxtok):
    c=ch[name]; parts=[{"type":"file","file":{"filename":name+".pdf","file_data":B+"judge-data/step1/"+name+".pdf"}},{"type":"text","text":"Follow the instructions in the attached file. The %d pictures follow."%len(c['codes'])}]
    for i,code in enumerate(c['codes']):
        parts+= [{"type":"text","text":str(i+1)},{"type":"image_url","image_url":{"url":B+"j/"+code+".jpg"}}]
    return {"messages":[{"role":"user","content":parts}],"reasoning":{"effort":effort},"max_tokens":maxtok,"plugins":[{"id":"file-parser","pdf":{"engine":"pdf-text"}}]}
if __name__=='__main__':
    names=sys.argv[3].split(','); 
    print(json.dumps([{"custom_id":f"{n}-{sys.argv[1]}-r{sys.argv[4]}","body":body(n,sys.argv[1],int(sys.argv[2]))} for n in names],separators=(',',':')))
