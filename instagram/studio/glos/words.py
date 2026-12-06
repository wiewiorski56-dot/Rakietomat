import sys,json,numpy as np,subprocess
from faster_whisper import WhisperModel
m=WhisperModel("medium",device="cpu",compute_type="int8")
TXT=json.load(open(sys.argv[1]));d=sys.argv[2];out=[]
for i,t in enumerate(TXT,1):
    f=f"{d}/l{i}.wav"
    au=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(au,language="pl",word_timestamps=True,initial_prompt=t)
    W=[(w.start,w.end,w.word.strip()) for s in segs for w in s.words]
    tok=t.split()
    if len(tok)==len(W): W=[(a,b,x) for (a,b,_),x in zip(W,tok)];ok="OK"
    else:
        # distribute by proportional index
        ok=f"MISMATCH {len(tok)} vs {len(W)}"
        n=len(W);W=[(W[min(n-1,int(k*n/len(tok)))][0],W[min(n-1,int(k*n/len(tok)))][1],x) for k,x in enumerate(tok)]
    dur=len(au)/16000
    print(i,ok,round(dur,2));out.append({"dur":dur,"w":W})
json.dump(out,open(f"{d}/words.json","w"),ensure_ascii=False)
