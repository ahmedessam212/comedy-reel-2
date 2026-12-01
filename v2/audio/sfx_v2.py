import numpy as np, json, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; rng=np.random.default_rng(7)
tl=json.load(open('/home/claude/proj/remotion/src/timeline.json')); T=tl['t']; DUR=tl['duration']
N=int((DUR+1.0)*SR); L=np.zeros(N); R=np.zeros(N)
import soundfile as sf
DLG,_=sf.read('/home/claude/proj/work/dialogue.wav'); DM=DLG.mean(1) if DLG.ndim>1 else DLG

db=lambda x:10**(x/20)
def bp(x,lo,hi,o=3): return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=3): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=3): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def tt(d): return np.arange(int(d*SR))/SR
def decay(d,k): t=tt(d); return np.exp(-t*k)
def put(x,t,g=0,pan=0):
    i=int(t*SR); x=x*db(g); n=min(len(x),N-i)
    if n<=0: return
    L[i:i+n]+=x[:n]*(1-max(pan,0)); R[i:i+n]+=x[:n]*(1+min(pan,0))
def noise(d): return rng.standard_normal(int(d*SR))
def sweep(f0,f1,d,curve=2.0):
    t=tt(d); f=f1+(f0-f1)*np.exp(-t*curve*(1/d)*2); return np.sin(2*np.pi*np.cumsum(f)/SR)
# ---- sound building blocks
def thump(w=1.0):
    d=0.35; s=sweep(150,48,d,3)*decay(d,14)*0.9+lp(noise(d),600)*decay(d,40)*0.6
    s[:int(.002*SR)]*=np.linspace(0,1,int(.002*SR)); return s*w
def slap(w=1.0):
    d=0.12; return bp(noise(d),1200,6000)*decay(d,45)*0.8*w
def stamp(w=1.0): 
    a=thump(w); b=np.zeros(len(a)); sl=slap(w*.7); b[:len(sl)]=sl; return a+b
def bell(f,d=1.0,k=4.0,g=1.0):
    t=tt(d); s=sum(a*np.sin(2*np.pi*f*r*t+p) for r,a,p in [(1,1,0),(2.01,.5,1),(2.76,.35,2),(4.07,.2,.5),(5.4,.12,3)])
    return s*np.exp(-t*k)*g*0.35
def cash(w=1.0):
    d=1.3; out=np.zeros(int(d*SR))
    cha=bp(noise(.05),2500,8000)*decay(.05,70)*0.9; out[:len(cha)]+=cha
    dr=lp(noise(.18),1800)*np.sin(np.linspace(0,np.pi,int(.18*SR)))*0.5; out[int(.03*SR):int(.03*SR)+len(dr)]+=dr
    b=bell(2637,1.2,3.2)+bell(3520,1.2,4.0)*.6; out[int(.07*SR):int(.07*SR)+len(b)]+=b[:len(out)-int(.07*SR)]
    return out*w
def flutter(d,dens=40):
    out=np.zeros(int(d*SR))
    for _ in range(int(d*dens)):
        s=rng.uniform(0,d-.04); n=bp(noise(.03),1500,7000)*decay(.03,90)*rng.uniform(.3,1)
        i=int(s*SR); out[i:i+len(n)]+=n
    return out*0.5
def swish(d=.14,lo=900,hi=4500): n=bp(noise(d),lo,hi)*np.sin(np.linspace(0,np.pi,int(d*SR)))**2; return n*0.8
def click(f=1800): d=.03; t=tt(d); return (np.sin(2*np.pi*f*t)*decay(d,160)*0.7+noise(d)*decay(d,400)*0.3)
def pop(f0=420,f1=900,d=.09): s=sweep(f0,f1,d,1.0)*np.sin(np.linspace(0,np.pi,int(d*SR)))**.6; return s*.8
def bloop(): d=.28; t=tt(d); f=330+120*np.sin(2*np.pi*3.5*t)+ (1-t/d)*140; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.linspace(0,np.pi,len(t)))**.5*.8
def chime(notes,gap=.075,k=5):
    out=np.zeros(int(1.6*SR))
    for j,f in enumerate(notes):
        b=bell(f,1.2,k); i=int(j*gap*SR); out[i:i+len(b)]+=b[:len(out)-i]
    return out
def tick(f=1500): d=.012; return bp(noise(d),f*.6,f*1.8)*decay(d,350)
def boing(): d=.3; t=tt(d); f=260+(1-t/d)*300+60*np.sin(2*np.pi*14*t); return np.sin(2*np.pi*np.cumsum(f)/SR)*decay(d,9)*.7
def laptop():
    d=.3; th=sweep(110,55,d,2.5)*decay(d,18)*0.9; th+=lp(noise(d),500)*decay(d,35)*.6
    pl=np.zeros(len(th)); c=bp(noise(.03),1800,5500)*decay(.03,160); pl[int(.012*SR):int(.012*SR)+len(c)]=c*.9
    return th+pl
def shutdown():
    d=.7; s=sweep(720,40,d,2.0)*decay(d,3.5)*.8; s=lp(s,2500)
    out=np.zeros(int(1.0*SR)); out[:len(s)]=s
    for j,o in enumerate([0,.12,.22,.34]):
        c=click(900-j*120); i=int(o*SR); out[i:i+len(c)]+=c*.7
    return out
def impact(w): # comedic controlled impact
    d=.5; b=sweep(95,38,d,2.2)*decay(d,9)*0.9; st=stamp(w)*0.7; b[:len(st)]+=st
    return b*w

# ---------- dialogue-relative engine ----------
win=int(.3*SR); hop=int(.05*SR)
env=np.array([np.sqrt(np.mean(DM[i:i+win]**2)+1e-12) for i in range(0,len(DM)-win,hop)]); envdb=20*np.log10(env)
voiced=envdb[envdb>-45]; REF=np.percentile(voiced,70)
def local_ref(t,w=.5):
    a=max(0,int((t-w)/.05)); b=min(len(envdb),int((t+w)/.05)+1); m=envdb[a:b].max() if b>a else REF
    return max(m,REF-8)
def shape(x,hi=9500,lo=70):
    x=lp(hp(x,lo,2),hi,2); n=len(x); f=min(int(.004*SR),n//4)
    fo=min(f*5,n//2); x[:f]*=np.linspace(0,1,f); x[-fo:]*=np.linspace(1,0,fo); return x
def act_rms(x,span=.25):
    seg=x[:int(span*SR)]; return np.sqrt(np.mean(seg**2)+1e-12)
CUES=[]
def C(t,x,rel,pan=0,span=.25):
    """rel = dB BELOW the local dialogue level (RMS of the cue's first span)."""
    x=shape(np.asarray(x,float).copy()); tgt=local_ref(t)-rel
    g=10**(tgt/20)/act_rms(x,span); x=x*g
    put(x,t,0,pan); CUES.append((round(t,2),round(tgt,1)))
# ---------- placement ----------
C(T['resign_in'],swish(.16),16,-.2); C(T['resign_stamp'],stamp(.9),11,-.2,.12)
C(T['resign_out'],swish(.13,1200,6000),17,-.2)
C(T['million_in'],pop(500,1000),15,.2,.08); C(T['cash1'],cash(),9,0,.2); C(T['cash1']+.02,flutter(.55,50),17,0,.4)
C(T['plan_in'],pop(380,820),15,-.15,.08)
for k in ('flip1','flip2','flip3'): C(T[k],swish(.1,700,3200),17,-.1,.1)
for k in ('flip1','flip2','flip3'): C(T[k]+.03,click(900),20,0,.03)
C(T['n8n_in'],pop(420,980),14,-.15,.08); C(T['w2_in'],pop(480,1050),14,.15,.08)
C(T['achv'],chime([1046,1318,1568,2093]),10,0,.3); C(T['achv']+.18,flutter(.3,40),20,0,.3)
C(T['plan_out'],swish(.14,1000,5000),18)
C(T['ad_in'],bell(3136,.8,5)+bell(4186,.8,6)*.5,13,0,.2); C(T['ad_in']+.08,chime([1319,1568,2093],.09),12,0,.3)
C(T['ad_in']+.3,pop(520,980,.07),15,.2,.07); C(T['ad_out'],pop(900,300,.07),16,0,.07)
C(T['q_in'],bloop(),13,-.15,.2); C(T['money_in'],pop(700,250,.08),15,-.1,.08); C(T['money_in']+.03,flutter(.75,70),15,0,.5)
C(T['dollar_slam'],cash(1.0),8,0,.2); C(T['dollar_slam'],stamp(.85),12,0,.12); C(T['dollar_slam']+.05,flutter(.5,60),16,0,.4)
C(T['laptop'],laptop(),12,.2,.15); C(T['laptop']+.02,swish(.18,600,2600),18,.2,.15)
for k in ('edu1','edu2','edu3'): C(T[k],click(1400),17,.2,.03); C(T[k]+.02,bell(1568,.5,8)+bell(2093,.5,9)*.6,16,.2,.2)
C(T['edu3']+1.0,bell(1319,.8,6)+bell(1760,.8,6)*.8,17,.2,.2)
C(T['machine_in'],boing(),13,-.2,.2)
for i in range(8): C(T['label']+i*2.5/30,tick(2200),22,-.2,.012)
t0=29.7; t1=T['shutdown']; t=t0
while t<t1+0.4:
    sl=1.0 if t<t1 else max(0.2,1-(t-t1)/0.45)
    C(t,tick(900+rng.uniform(-150,150)),(22 if sl>.3 else 30),-.15,.012); t+=(1/13)/max(sl,.25)
th=tt(t1-t0+.5); hum=(np.sin(2*np.pi*72*th)+.5*np.sin(2*np.pi*144*th+1))*(0.6+0.4*np.sin(2*np.pi*13*th))*np.minimum(1,th/.2)*np.minimum(1,((t1-t0+.5)-th)/.4)
C(t0,hum,24,-.1,1.0)
t=T['feed0']
while t<T['done']-.1: C(t,pop(rng.uniform(1300,2400),rng.uniform(1300,2400),.04),21,-.1,.04); t+=rng.uniform(.25,.4)
for i in range(8): C(T['feed0']+i*.125,swish(.1,1000,5000),19,-.25,.1)
for i in range(8): C(T['out0']+i*.16,bell(rng.choice([1976,2349,2637]),.35,14),19,.15,.2)
C(T['done'],bell(2093,1.6,2.6)+bell(3136,1.6,3.2)*.5,9,0,.3); C(T['done'],stamp(.8),12,-.1,.12)
C(T['shutdown'],shutdown(),11,.2,.3)
C(T['sal1'],impact(.7),10,-.1,.15); C(T['sal1']+.01,slap(.9),16,0,.08)
C(T['sal2'],impact(1.0),7,0,.15); C(T['sal2']+.01,slap(1.0),12,0,.08)
C(T['sal2'],lp(noise(.3),220)*decay(.3,9),11,0,.2)
# whoosh variety for camera crash-zooms
for tz,r in ((2.6,12),(7.52,13),(17.1,12),(17.88,11),(19.84,15),(38.64,13),(39.68,11)): C(tz-.07,swish(.12,500,2400),r+3,0,.12)
# ---------- sidechain ducking: SFX bus dips up to 4 dB while speech is active ----------
sp_env=np.interp(np.arange(N)/SR,np.arange(len(envdb))*.05+.15,envdb,left=-90,right=-90)
act=(sp_env>REF-14).astype(float); k=int(.12*SR); act=np.convolve(act,np.ones(k)/k,'same')
duck=10**(-4*act/20)
bus=np.stack([L*duck,R*duck],1); bus=np.tanh(bus*1.0)
n=int(DUR*SR); bus=bus[:n]
sf.write('sfx_track_v2.wav',bus,SR,subtype='PCM_24')
d=DLG[:n] if len(DLG)>=n else np.pad(DLG,((0,n-len(DLG)),(0,0)))
mix=d+bus; sf.write('premix_v2.wav',mix,SR,subtype='PCM_24')
pk=lambda x:20*np.log10(np.abs(x).max()+1e-9)
print('REF',round(REF,1),'dlg pk',round(pk(d),1),'sfx pk',round(pk(bus),1),'mix pk',round(pk(mix),1),'cues',len(CUES))
