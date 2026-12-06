import sys,numpy as np,subprocess
from faster_whisper import WhisperModel
m=WhisperModel("medium",device="cpu",compute_type="int8")
for f in sys.argv[1:]:
    au=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(au,language="pl",condition_on_previous_text=False)
    print(f,"|"," ".join(s.text for s in segs))
