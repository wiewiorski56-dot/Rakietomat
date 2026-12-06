# Muzyka w tle: ciepły pop/lo-fi, 96 bpm, akordy Fmaj7-Am7-Dm7-C(add9), pad + pluck arpeggio + bas + miękka perkusja
import numpy as np,wave,sys
SR=48000;T=float(sys.argv[2]);out=sys.argv[1];N=int(T*SR);rng=np.random.default_rng(7)
bpm=96;beat=60/bpm;bar=4*beat
def m2f(m):return 440*2**((m-69)/12)
def env(n,a,d,s=0.0,r=0.0):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4));return e*np.exp(-t/d) if d else e
L=np.zeros(N);R=np.zeros(N)
def add(sig,t0,gl,gr=None):
    i=int(t0*SR);j=min(N,i+len(sig))
    if i>=N:return
    L[i:j]+=sig[:j-i]*gl;R[i:j]+=sig[:j-i]*(gl if gr is None else gr)
chords=[[53,57,60,64],[57,60,64,67],[50,53,57,60],[48,55,62,64]]  # Fmaj7 Am7 Dm7 Cadd9
bass=[41,45,38,36]
def lp(x,a):  # one-pole lowpass
    y=np.empty_like(x);acc=0.0
    for i in range(len(x)):acc+=a*(x[i]-acc);y[i]=acc
    return y
# pad per bar
t=0.0;k=0
while t<T:
    ch=chords[k%4];n=int(bar*SR*1.05);tt=np.arange(n)/SR;s=np.zeros(n)
    for m in ch:
        for det in(-0.08,0.08):
            f=m2f(m+det*0.1);s+=np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt)+0.12*np.sin(2*np.pi*3*f*tt)
    e=np.minimum(1,tt/0.5)*np.minimum(1,(bar*1.05-tt)/0.4);add(s*e*0.035,t,1,0.85)
    # bass: root on 1 and 3, octave pop on and-of-4
    b=m2f(bass[k%4]);
    for off,mul,g in((0,1,.22),(2*beat,1,.18),(3.5*beat,2,.1)):
        nn=int(beat*1.6*SR);tb=np.arange(nn)/SR;sg=np.sin(2*np.pi*b*mul*tb)+0.25*np.sin(2*np.pi*2*b*mul*tb)
        add(sg*np.minimum(1,tb/0.01)*np.exp(-tb/0.5)*g,t+off,1)
    # pluck arpeggio 8ths
    pat=[0,2,1,3,2,1,3,2]
    for i8,p in enumerate(pat):
        m=ch[p]+12;nn=int(0.5*SR);tb=np.arange(nn)/SR;f=m2f(m)
        sg=(np.sin(2*np.pi*f*tb)+0.5*np.sin(2*np.pi*2*f*tb)*np.exp(-tb/0.05))*np.exp(-tb/0.18)
        pan=0.6+0.4*((i8%2)*2-1)*0.5
        add(sg*0.05*(1.0 if i8%2==0 else 0.75),t+i8*beat/2,pan,1.2-pan)
    # drums
    for bb in range(4):
        tb0=t+bb*beat
        if bb in(0,2):
            nn=int(.3*SR);tb=np.arange(nn)/SR;f=55+90*np.exp(-tb/0.03);ph=2*np.pi*np.cumsum(f)/SR
            add(np.sin(ph)*np.exp(-tb/0.12)*0.35,tb0,1)
        if bb in(1,3):
            nn=int(.25*SR);tb=np.arange(nn)/SR;nz=rng.standard_normal(nn)
            sn=(lp(nz,0.35)-lp(nz,0.05))*np.exp(-tb/0.07)*0.45+np.sin(2*np.pi*190*tb)*np.exp(-tb/0.04)*0.12
            add(sn,tb0,0.9,1)
        for h in(0,0.5):
            nn=int(.05*SR);tb=np.arange(nn)/SR;nz=rng.standard_normal(nn);hh=(nz-lp(nz,0.5))*np.exp(-tb/0.012)
            add(hh*(0.07 if h else 0.04),tb0+h*beat,0.8,1)
    t+=bar;k+=1
# soft room: simple stereo delays
for d,g in((0.031,.25),(0.047,.2),(0.089,.12)):
    s=int(d*SR);L[s:]+=R[:-s]*g*0.5;R[s:]+=L[:-s]*g*0.5
tt=np.arange(N)/SR;fade=np.minimum(1,np.minimum(tt/1.0,(T-tt)/1.5))
L*=fade;R*=fade;mx=max(np.abs(L).max(),np.abs(R).max());L/=mx;R/=mx
st=np.stack([L,R],1)*0.85
w=wave.open(out,'w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes());w.close()
