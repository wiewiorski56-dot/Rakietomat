import json,sys,wave,numpy as np
d=sys.argv[1];out=sys.argv[2];music=len(sys.argv)<4 or sys.argv[3]=='music';soft=len(sys.argv)>=4 and sys.argv[3]=='vo'
E=json.load(open(d+'/events.json'));SR=44100;T=E['frames']/30+0.3;N=int(SR*T)
a=np.zeros(N);rng=np.random.default_rng(1)
def put(sig,t,g=1.0):
    i=int(t*SR);j=min(N,i+len(sig));a[i:j]+=sig[:j-i]*g
def env(n,att=0.005,dec=0.1):
    t=np.arange(n)/SR;return np.minimum(1,t/att)*np.exp(-t/dec)
def whoosh():
    n=int(.45*SR);x=rng.standard_normal(n);t=np.arange(n)/SR
    # sweep lowpass via cumulative one-pole with varying coef
    f=300+3500*np.sin(np.pi*t/.45)**2;y=np.zeros(n);c=0
    for k in range(n):
        al=f[k]/(f[k]+SR/6.28);c+=al*(x[k]-c);y[k]=c
    return y*np.sin(np.pi*t/.45)**2*0.9
def tone(f0,f1,dur,dec):
    n=int(dur*SR);t=np.arange(n)/SR;f=np.linspace(f0,f1,n);ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*env(n,0.002,dec)
W=whoosh()
S={'whoosh':(W,.55),'pop':(tone(520,980,.12,.05),.35),'tap':(tone(1800,900,.05,.012)+rng.standard_normal(int(.05*SR))*env(int(.05*SR),.0005,.004)*.5,.5),
   'key':(rng.standard_normal(int(.03*SR))*env(int(.03*SR),.0005,.005),.25),
   'ding':(tone(1318,1318,.6,.25)+.6*tone(1976,1976,.6,.2),.3)}
for f,k in E['ev']: put(S[k][0],f/30,S[k][1]*(0.45 if soft else 1))
if music:
    bpm=104;beat=60/bpm;t=np.arange(N)/SR
    kick=tone(120,45,.25,.09);hat=rng.standard_normal(int(.04*SR))*env(int(.04*SR),.0005,.01);snap=rng.standard_normal(int(.12*SR))*env(int(.12*SR),.001,.04)
    notes=[45,45,48,43];i=0;tt=0.0;m=np.zeros(N)
    while tt<T:
        b=int(round(tt/beat))
        i0=int(tt*SR)
        def add(sig,g):
            j=min(N,i0+len(sig));m[i0:j]+=sig[:j-i0]*g
        add(kick,.8)
        if b%2==1: add(snap,.35)
        # bass
        midi=notes[(b//4)%4];fr=440*2**((midi-69)/12);n=int(beat*SR*.9);tb=np.arange(n)/SR
        add(np.tanh(2*np.sin(2*np.pi*fr*tb))*env(n,.01,.25),.25)
        # offbeat hat + chord stab
        i0=int((tt+beat/2)*SR)
        if i0<N:
            add(hat,.25)
        tt+=beat
    fade=np.minimum(1,np.minimum(t/0.6,(T-t)/0.8));a+=m*fade*.55
a=a/max(1e-9,np.abs(a).max())*(0.4 if soft else 0.85)
w=wave.open(out,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a*32767).astype(np.int16).tobytes());w.close()
