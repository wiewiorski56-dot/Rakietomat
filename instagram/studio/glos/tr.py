import sys,json,wave,numpy as np
from faster_whisper import WhisperModel
src,dst=sys.argv[1],sys.argv[2]
m=WhisperModel("medium",device="cpu",compute_type="int8")
wf=wave.open(src);au=np.frombuffer(wf.readframes(wf.getnframes()),np.int16).astype(np.float32)/32768
segs,_=m.transcribe(au,language="pl",word_timestamps=True,condition_on_previous_text=False,initial_prompt="Rakietomat, rakietomat.pl, Coello, Tapia, Galán, padel, squash. Stop. Wytnij. Złe. Dobre. Super. Git. Idziemy dalej.")
out=[]
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text}",flush=True)
    out.append({"s":s.start,"e":s.end,"t":s.text,"w":[(w.start,w.end,w.word) for w in s.words]})
json.dump(out,open(dst,"w"),ensure_ascii=False)
