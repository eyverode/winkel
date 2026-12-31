# python mezcla.py <effects folder> <song> <song of another tab>: the music obeys what is done on screen.
# At 1x the song is heard slowed down with its own pitch, small and dull; at 1.8x it reaches its real tempo.
import subprocess as s,sys,numpy as np
from scipy.signal import butter,sosfilt
fx,song,other=sys.argv[1:4]; SR=48000; D=24; N=SR*D
def load(f): return np.frombuffer(s.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def sos(kind,f,x,n=2): return sosfilt(butter(n,f,kind,fs=SR,output='sos'),x,axis=0)
T=np.arange(N)/SR; u=lambda a,b:np.clip((T-a)/(b-a),0,1); io=lambda x:np.where(x<.5,4*x**3,1-(-2*x+2)**3/2)
speed=np.where(T<5.1,1,np.where(T>=7,1.8,2**(4*(.5+.212*io(u(5.1,7)))-2)))
m=load(song); m/=np.abs(m).max()
mono=m[:SR*60].mean(1); h=480; e=np.array([np.abs(np.fft.rfft(mono[i:i+1024]*np.hanning(1024))) for i in range(0,len(mono)-1024,h)]); o=np.maximum(0,np.diff(np.log1p(e*20),axis=0)).sum(1); o-=o.mean()
bpm=max(np.arange(80,170,.1),key=lambda b:sum(np.dot(o[:-l],o[l:]) for l in [int(round(k*6000/b)) for k in(1,2,4)])); beat=60/bpm
phase=max(np.arange(0,beat,.01),key=lambda p:sum(o[min(len(o)-1,int((p+k*beat)*100)+d)] for k in range(int(55/beat)) for d in(-1,0)))
print('bpm',round(float(bpm),1),'phase',round(float(phase),2))
# the time read in the song at each moment, so that a bar starts when the W lands (18.95 s)
rate=speed/1.8; pos=np.cumsum(rate)/SR; land=pos[int(18.95*SR)]; bar=4*beat; start=min((phase+k*bar-land for k in range(80)),key=lambda v:abs(v-8)); pos+=start; print('song from',round(float(start),2))
W=2048; H=W//2; win=np.hanning(W+1)[:W,None]; y=np.zeros((N+W,2)); R=600; prev=None
for i in range(0,N-W,H):                       # WSOLA: tempo without pitch
    a=int(pos[i]*SR)
    if prev is not None and rate[i]<.999:
        want=m[prev+H:prev+H+W].mean(1); area=m[a-R:a+R+W].mean(1); c=np.correlate(area,want,'valid'); en=np.sqrt(np.convolve(area**2,np.ones(W),'valid'))+1e-6; a=a-R+int((c/en).argmax())
    elif prev is not None: a=prev+H
    y[i:i+W]+=m[a:a+W]*win; prev=a
y=y[:N]; vol=100+160*io(u(8.7,10.5)); gain=.1*(vol/100)**1.8
dull=sos('low',1500,sos('high',190,y)); clear=u(14.2,14.6); bass=6*io(u(12.3,13.4))/6; open_=np.clip((vol-100)/160,0,1)
mid=sos('low',5200,sos('high',110,y)); x=dull*(1-open_)[:,None]+mid*open_[:,None]; full=y
x=x*(1-clear)[:,None]+full*clear[:,None]; x+=sos('low',120,y)*(bass*.75)[:,None]; x*=gain[:,None]
b=load(other); b=b/np.abs(b).max(); b=sos('low',2600,b[SR*20:SR*20+N]); x+=b*(.2*u(15.5,15.75)*(T<16.52))[:,None]   # the other tabs, until Solo
x*=(1-.45*u(17.4,17.9)*(1-u(18.85,18.95)))[:,None]; x*=(1-u(22.7,23.95)**1.5)[:,None]*u(0,.4)[:,None]
def put(f,t,db,cut=None):
    k=load(fx+'/'+f); p=int(np.abs(k).sum(1).argmax()); k=k/np.abs(k).max()*10**(db/20)
    if cut: k=k[:int(cut*SR)]; q=int(.04*SR); k[-q:]*=np.linspace(1,0,q)[:,None]
    a=int(t*SR)-p; c=max(0,-a); a=max(0,a); k=k[c:c+N-a]; fxs[a:a+len(k)]+=k
fxs=np.zeros((N,2))
for t in (3,11.7,14.3,15.5,16.5): put('click-crisp.wav',t,-13)
put('whoosh-deep.wav',18.2,-13)
def wood(t,f,db):                                                # the panel's own ratchet: a short wooden tick
    n=int(.045*SR); q=np.arange(n)/SR; k=np.sin(2*np.pi*f*q)*np.exp(-q*150)+.4*np.sin(2*np.pi*f*2.76*q)*np.exp(-q*260); a=int(t*SR); fxs[a:a+n]+=(k*10**(db/20))[:,None]
last=None
for i in range(0,N,240):
    now=(round(speed[i]*10),round(vol[i]/10),round(6*float(bass[i])))
    if last and now!=last: wood(i/SR,900+(speed[i]-1)*700+(vol[i]-100)*3,-19)
    last=now
for k in range(3): wood(19.7+k*.09,1150+k*230,-20)
x+=fxs
env=np.abs(x).max(1); from scipy.ndimage import maximum_filter1d as mx,uniform_filter1d as uf
g=uf(np.minimum(1,.84/np.maximum(mx(env,960),1e-6)),960); x*=g[:,None]
s.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000','salida/final.wav'],input=x.tobytes(),check=True)
f=load('salida/final.wav'); print('peak',round(float(np.abs(f).max()),3),'level by second',[round(20*np.log10(np.sqrt((f[i*SR:(i+1)*SR]**2).mean())+1e-9)) for i in range(D)])
