# Usuwanie pogłosu pokoju (tłumienie późnego pogłosu, metoda Lebarta) + bramka widmowa.
# Użycie: dereverb.py in.wav out.wav [rt60=0.6] [siła=1.0]
import sys,numpy as np,wave

def uniform_filter1d(A,size,axis=1):
    k=np.ones(size)/size;return np.apply_along_axis(lambda v:np.convolve(v,k,mode='same'),axis,A)
def stft(x,sr,nperseg,noverlap):
    hop=nperseg-noverlap;win=np.hanning(nperseg);pad=np.concatenate([np.zeros(nperseg),x,np.zeros(nperseg)])
    idx=range(0,len(pad)-nperseg,hop);Z=np.array([np.fft.rfft(pad[i:i+nperseg]*win) for i in idx]).T
    return None,None,Z
def istft(Z,sr,nperseg,noverlap):
    hop=nperseg-noverlap;win=np.hanning(nperseg);L=(Z.shape[1]-1)*hop+nperseg;y=np.zeros(L);ws=np.zeros(L)
    for j in range(Z.shape[1]):
        fr=np.fft.irfft(Z[:,j],nperseg)*win;y[j*hop:j*hop+nperseg]+=fr;ws[j*hop:j*hop+nperseg]+=win**2
    y=y/np.maximum(ws,1e-8);return None,y[nperseg:]
fi,fo=sys.argv[1],sys.argv[2];rt=float(sys.argv[3]) if len(sys.argv)>3 else 0.6;k=float(sys.argv[4]) if len(sys.argv)>4 else 1.0
w=wave.open(fi);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float64)/32768;w.close()
n=1024;hop=256
f,t,Z=stft(x,sr,nperseg=n,noverlap=n-hop)
P=np.abs(Z)**2;Ps=uniform_filter1d(P,3,axis=1)
Td=0.05;d=max(1,int(round(Td*sr/hop)));delta=3*np.log(10)/rt
late=np.zeros_like(P);late[:,d:]=np.exp(-2*delta*Td)*Ps[:,:-d]
# rekurencyjnie: pogłos z pogłosu (dłuższe ogony)
for i in range(d,P.shape[1]):late[:,i]=np.maximum(late[:,i],np.exp(-2*delta*Td)*late[:,i-d])
G=np.maximum(1-k*late/(P+1e-12),0.08)
G=uniform_filter1d(G,3,axis=1)
_,y=istft(Z*np.sqrt(G),sr,nperseg=n,noverlap=n-hop)
y=y[:len(x)];y=y/max(1e-9,np.abs(y).max())*0.9
w=wave.open(fo,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype(np.int16).tobytes());w.close()
