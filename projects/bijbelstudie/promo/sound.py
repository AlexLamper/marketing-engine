import numpy as np, wave
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(3)
T=lambda d: np.arange(int(d*SR))/SR
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'bandpass',fs=SR,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,'highpass',fs=SR,output='sos'),x)
def lp(x,f): return sosfilt(butter(2,f,'lowpass',fs=SR,output='sos'),x)
def nz(d): return rng.uniform(-1,1,int(d*SR))
def sweep(f0,f1,d,k=1): f=f0*(f1/f0)**((T(d)/d)**k); return np.sin(2*np.pi*np.cumsum(f)/SR)
def bell(f,d,dec,parts=((1,1),(2.76,.35),(5.4,.15))):
    t=T(d); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*dec*(1+r*.3)) for r,a in parts)*np.minimum(1,t/.004)
def mixat(buf,x,t,g=1):
    i=int(t*SR)
    if i<len(buf):
        n=min(len(x),len(buf)-i); buf[i:i+n]+=x[:n]*g
def whoosh(d=.5,cut=900,g=.13):
    x=lp(lp(nz(d),cut),cut); x=hp(x,180)*np.sin(np.pi*T(d)/d)**2.4
    return x/max(1e-9,np.abs(x).max())*g
def sfx(k):
    if k=='whoosh': return whoosh()
    if k=='swipe': return whoosh(.28,1500,.06)
    if k=='slide': return whoosh(.6,700,.12)
    if k=='pop': t=T(.14); return sweep(380,950,.14,.4)*np.exp(-t*32)*np.minimum(1,t/.003)*.55
    if k=='click': t=T(.05); return (hp(nz(.05),2500)*np.exp(-t*180)+np.sin(2*np.pi*1900*t)*np.exp(-t*120))*.3
    if k=='tap': t=T(.18); return (np.sin(2*np.pi*190*t)*np.exp(-t*40)+hp(nz(.18),3000)*np.exp(-t*220)*.5)*.6
    if k=='tick': t=T(.05); return (np.sin(2*np.pi*2300*t)+.5*np.sin(2*np.pi*3700*t))*np.exp(-t*140)*.22
    if k=='ding': return (bell(1318,.6,7,((1,1),(2,.25)))+np.pad(bell(1760,.5,8,((1,1),(2,.2))),(int(.1*SR),0)))*.22
    if k=='chime':
        x=np.zeros(int(1.8*SR))
        for i,f in enumerate([784,988,1175,1568]): mixat(x,bell(f,1.4,3.2,((1,1),(2,.2),(3,.08))),i*.07,.16)
        return x
    if k=='sparkle':
        x=np.zeros(int(1.3*SR))
        for i in range(14): mixat(x,bell(2000+rng.uniform(0,2600),.4,12,((1,1),)),i*.055,.1*(1-i/20))
        return x
    if k=='correct':
        x=np.zeros(int(.9*SR)); mixat(x,bell(880,.5,6),0,.3); mixat(x,bell(1319,.7,5),.13,.3); return x
    if k=='impact': t=T(.6); return sweep(140,42,.6,.3)*np.exp(-t*7)*.8+lp(nz(.6),900)*np.exp(-t*22)*.45
    if k=='thud': t=T(.3); return sweep(170,60,.3,.3)*np.exp(-t*16)*.65+lp(nz(.3),1400)*np.exp(-t*45)*.35
    if k=='riser': t=T(.7); return (lp(hp(nz(.7),600),2200)*.08+sweep(250,1100,.7,1.6)*.18)*(t/.7)**2.5
    if k=='flip':
        x=np.zeros(int(.6*SR))
        for a,d,g in [(0,.18,.5),(.14,.3,.8),(.4,.12,.35)]: mixat(x,bp(nz(d),900,3800)*np.hanning(int(d*SR))*(1+.6*np.sin(2*np.pi*38*T(d))),a,g*.35)
        return x
    if k=='alarm':
        x=np.zeros(int(.8*SR))
        for i in range(4): mixat(x,bell(1046 if i%2==0 else 1318,.2,14,((1,1),(2,.3))),i*.16,.22)
        return x
    if k=='powerdown': t=T(.6); return sweep(520,60,.6,.6)*np.exp(-t*4)*.35+whoosh(.6,600,.08)
    # edit-style experiments (stijl-*): the hits, clicks and risers of Alex's inspiration reels, kept soft
    if k=='boom': t=T(1.3); return sweep(95,32,1.3,.35)*np.exp(-t*3.2)*.75+lp(nz(1.3),500)*np.exp(-t*14)*.3
    if k=='hit': t=T(.35); return sweep(160,55,.35,.3)*np.exp(-t*14)*.6+bp(nz(.35),600,2600)*np.exp(-t*30)*.25
    if k=='shutter':
        x=np.zeros(int(.2*SR))
        for a,g in [(0,.5),(.07,.35)]: mixat(x,bp(nz(.05),1800,7000)*np.exp(-T(.05)*110),a,g)
        return x
    if k=='glitch':
        x=np.zeros(int(.32*SR))
        for i in range(7): mixat(x,np.sign(np.sin(2*np.pi*rng.uniform(300,2400)*T(.025)))*.1,i*.042,1)
        return lp(x,5000)
    if k=='marker': d=.34; return bp(nz(d),1500,6000)*np.hanning(int(d*SR))*(.6+.4*np.sin(2*np.pi*55*T(d)))*.3
    if k=='paper': d=.22; return bp(nz(d),800,5000)*np.exp(-T(d)*16)*np.minimum(1,T(d)/.01)*.32
    if k=='suck': d=.55; return whoosh(d,2600,.14)*(T(d)/d)**2
    raise ValueError(k)
hz=lambda m: 440*2**((m-69)/12)
def pad(ms,d):
    t=T(d); x=sum(np.sin(2*np.pi*hz(m)*t*(1+dt))+.25*np.sin(4*np.pi*hz(m)*t*(1-dt)) for m in ms for dt in (-.0025,.0025))
    return x*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6)/len(ms)/2
def pluck(m,d=.7,dec=7,bright=.4):
    t=T(d); f=hz(m); return (np.sin(2*np.pi*f*t)+bright*np.sin(4*np.pi*f*t)*np.exp(-t*12)+bright*.5*np.sin(6*np.pi*f*t)*np.exp(-t*20))*np.exp(-t*dec)*np.minimum(1,t/.004)
def marimba(m,d=.6): t=T(d); f=hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-t*8)+.3*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*30))*np.minimum(1,t/.003)
def guitar(m,d=1.4):
    f=hz(m); P=int(SR/f); n=int(d*SR); buf=lp(rng.uniform(-1,1,P*4),3500)[-P:]; out=np.empty(n)
    a=buf.copy(); i=0
    while i<n:
        k=min(P,n-i); out[i:i+k]=a[:k]; a=.996*.5*(a+np.roll(a,-1)); i+=k
    return out*np.minimum(1,(d-T(d))/.2)
def kick(): t=T(.25); return sweep(110,45,.25,.4)*np.exp(-t*18)
def hat(): t=T(.06); return hp(nz(.06),7000)*np.exp(-t*90)
def clap(): t=T(.12); return bp(nz(.12),900,3500)*np.exp(-t*35)
ALIAS={'duolingo-bijbel':'bright','als-ik-wist':'morning','quiz-eerst':'quiz','vijf-stappen':'marimba','saai-tot':'pulse','duolingo-foto':'morning','foto-tarwe':'morning','foto-zee':'dawn','foto-zon':'bright'}
STY={ # bpm, chords (midi), layers
 'pulse':(100,[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]),
 'deep':(86,[[50,53,57],[46,50,53],[53,57,60],[48,52,55]]),
 'bright':(108,[[60,64,67],[65,69,72],[57,60,64],[67,71,74]]),
 'morning':(76,[[65,69,72,76],[67,71,74],[64,67,71],[69,72,76]]),
 'night':(60,[[52,56,59,63],[49,52,56],[45,52,56,61],[47,51,54]]),
 'homey':(84,[[55,59,62],[52,55,59],[48,52,55],[50,54,57]]),
 'shelf':(94,[[50,54,57],[55,59,62],[57,61,64],[50,54,57]]),
 'marimba':(112,[[60,64,67],[57,60,64],[62,65,69],[55,59,62]]),
 'dawn':(66,[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]]),
 'quiz':(104,[[53,57,60],[58,62,65],[55,58,62],[60,64,67]]),
 'noach-quiz':(92,[[62,66,69],[59,62,66],[55,59,62],[57,61,64]]),
 'vraag-bij-vers':(62,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]]),
 'boom-groeit':(72,[[57,61,64],[62,66,69],[59,62,66],[64,68,71]]),
 'david-quiz':(98,[[52,55,59],[48,52,55],[45,48,52],[47,51,54]]),
 'hoeveel-boeken':(78,[[60,64,67],[65,69,72],[62,65,69],[67,71,74]]),
 'duolingo-bijbel':(112,[[60,64,67],[65,69,72],[57,60,64],[67,71,74]]),
 'als-ik-wist':(72,[[57,60,64,67],[53,57,60,64],[60,64,67],[55,59,62,67]]),
 'quiz-eerst':(110,[[53,57,60],[58,62,65],[55,58,62],[60,64,67]]),
 'vijf-stappen':(104,[[60,64,67],[57,60,64],[62,65,69],[55,59,62]]),
 'saai-tot':(98,[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]),
 'duolingo-foto':(68,[[57,60,64,67],[53,57,60,64],[60,64,67],[55,59,62,67]]),
 'foto-tarwe':(70,[[57,60,64,67],[55,59,62,67],[53,57,60,64],[60,64,67]]),
 'foto-zee':(64,[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]]),
 'foto-zon':(106,[[60,64,67],[65,69,72],[57,60,64],[67,71,74]]),
 'vers-bewaren':(64,[[53,57,60,64],[55,58,62],[52,55,59,62],[57,60,64]]),
 'stijl-doc':(84,[[45,52,57],[41,48,53],[48,55,60],[43,50,55]]),
 'stijl-dossier':(92,[[50,53,57],[46,50,53],[43,46,50],[45,49,52]]),
 'stijl-serif':(82,[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]]),
 'stijl-radar':(100,[[52,55,59],[48,52,55],[55,59,62],[50,54,57]]),
 'stijl-collage':(112,[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]),
 'nul-dag1':(96,[[50,57,62],[46,53,58],[53,57,60],[48,55,60]])}
def music(name,D):
    base=ALIAS.get(name,name); bpm,ch=STY[name]; b=60/bpm; x=np.zeros(int(D*SR)+SR*2); bar=4*b
    for n in range(int(D/bar)+1):
        c=ch[n%4]; t0=n*bar
        mixat(x,pad(c,bar+.5),t0,{'night':.34,'morning':.26,'deep':.24}.get(base,.14))
        if base=='pulse':
            for i in range(8):
                mixat(x,pluck(c[i%3]+12,.4,10),t0+i*b/2,.11)
                if i%2==0: mixat(x,kick(),t0+i*b/2,.3); mixat(x,pluck(c[0]-12,.5,6,.2),t0+i*b/2,.2)
                else: mixat(x,hat(),t0+i*b/2,.09)
        if base=='deep':
            for i in range(4):
                mixat(x,pluck(c[0]-12,.8,4,.15),t0+i*b,.3); mixat(x,kick(),t0+i*b,.22 if i%2==0 else 0)
                mixat(x,pluck(c[(i*2)%3]+12,.9,5,.2),t0+i*b+b*.75,.09)
        if base=='bright':
            for i,k in enumerate([0,2,1,2,0,2,1,2]): mixat(x,marimba(c[k]+12),t0+i*b/2,.13)
            for i in range(4): mixat(x,pluck(c[0]-12,.4,8,.2),t0+i*b,.2); mixat(x,clap(),t0+i*b,.09 if i%2 else 0)
        if base=='morning':
            for i,k in enumerate([0,2,3,1,2,0]): mixat(x,pluck(c[k%len(c)]+12,1.2,3.2,.15),t0+i*b*.66,.12)
        if base=='night':
            for i,k in enumerate([2,0,1]): mixat(x,bell(hz(c[k]+12),2.2,1.8,((1,1),(2,.15))),t0+i*b*1.33,.07)
        if base=='homey':
            for i,k in enumerate([0,1,2,1,0,2,1,2]): mixat(x,guitar(c[k]+(0 if i else -12)),t0+i*b/2,.16)
        if base=='shelf':
            for i in range(4):
                mixat(x,guitar(c[[0,2,0,1][i]]-12,.5),t0+i*b,.3); mixat(x,marimba(c[(i+1)%3]+12),t0+i*b+b/2,.12); mixat(x,hat(),t0+i*b+b/2,.05)
        if base=='marimba':
            for i,k in enumerate([0,1,2,1,2,0,1,2]): mixat(x,marimba(c[k]+(24 if i in (4,7) else 12)),t0+i*b/2,.14)
            for i in range(4): mixat(x,pluck(c[0]-12,.35,9,.2),t0+i*b,.22); mixat(x,hat(),t0+i*b+b/2,.07)
        if base=='dawn':
            mixat(x,pad(c[:3],bar+.8),t0,.2)
            mixat(x,bell(hz(c[0]-12),3.0,.9,((1,1),(2,.3))),t0,.09)
            for i,k in enumerate([0,1,2,3,2,1,3,2]): mixat(x,bell(hz(c[k]+12),1.8,2.2,((1,1),(2,.22),(3,.06))),t0+i*b/2,.075 if i else .1)
        if base=='quiz':
            for i in range(8):
                mixat(x,pluck(c[0]-12 if i%2==0 else c[1+i%2],.25,14,.3),t0+i*b/2,.2)
            mixat(x,marimba(c[2]+12),t0+b*1.5,.1); mixat(x,marimba(c[1]+12),t0+b*3.5,.1)
        if base=='noach-quiz':
            for i,k in enumerate([0,1,2,1,2,1,0,2]): mixat(x,marimba(c[k]+12),t0+i*b/2,.12)
            for i in range(2): mixat(x,pluck(c[0]-12,.6,6,.2),t0+i*2*b,.22)
        if base=='vraag-bij-vers':
            for i,k in enumerate([0,2,1,3,2,1]): mixat(x,pluck(c[k]+12,1.4,3,.1),t0+i*b*.66,.1)
            mixat(x,bell(hz(c[0]-12),3.2,.9,((1,1),(2,.25))),t0,.08)
        if base=='boom-groeit':
            for i,k in enumerate([0,1,2,1,2,0,2,1]): mixat(x,guitar(c[k]+(0 if i else -12),1.1),t0+i*b/2,.15)
            mixat(x,bell(hz(c[2]+24),1.6,2.5,((1,1),(2,.2))),t0+b*3,.05)
        if base=='david-quiz':
            for i,k in enumerate([0,1,2,1,0,2,1,2]): mixat(x,pluck(c[k]+12,.5,9,.3),t0+i*b/2,.13)
            for i in range(2): mixat(x,pluck(c[0]-12,.8,5,.2),t0+i*2*b,.26); mixat(x,hat(),t0+i*2*b+b,.05)
        if base=='hoeveel-boeken':
            for i,k in enumerate([0,1,2,1,2,0,1,2]): mixat(x,marimba(c[k]+12+(12 if i==7 else 0)),t0+i*b/2,.11)
            mixat(x,bell(hz(c[0]-12),2.4,1.6,((1,1),(2,.2))),t0,.1)
        if base=='stijl-doc':   # low drone, heartbeat, a ticking eighth
            mixat(x,pad([c[0]-12,c[1]-12],bar+.6),t0,.3)
            for i in range(8):
                mixat(x,hat(),t0+i*b/2,.035)
                if i in (0,3): mixat(x,kick(),t0+i*b/2,.3)
            mixat(x,pluck(c[2]+12,1.2,3,.1),t0+b*2,.09)
        if base=='stijl-dossier':
            for i in range(8): mixat(x,pluck(c[0]-12,.22,16,.4),t0+i*b/2,.17 if i%2==0 else .09)
            mixat(x,pad(c,bar+.5),t0,.12); mixat(x,kick(),t0,.28); mixat(x,clap(),t0+2*b,.07)
        if base=='stijl-serif':
            for i in range(4):
                mixat(x,kick(),t0+i*b,.26)
                mixat(x,guitar(c[[0,2,1,3][i]],1.1),t0+i*b+b/2,.13); mixat(x,hat(),t0+i*b+b/2,.05)
        if base=='stijl-radar':
            for i,k in enumerate([0,1,2,1,0,2,1,2]): mixat(x,pluck(c[k]+12,.5,8,.2),t0+i*b/2,.1)
            for i in range(4): mixat(x,kick(),t0+i*b,.22); mixat(x,pluck(c[0]-12,.5,7,.15),t0+i*b,.14)
        if base=='stijl-collage':
            for i in range(8):
                mixat(x,pluck(c[i%3]+12,.3,13),t0+i*b/2,.09)
                if i%2==0: mixat(x,kick(),t0+i*b/2,.3)
                else: mixat(x,hat(),t0+i*b/2,.08)
            mixat(x,clap(),t0+b,.08); mixat(x,clap(),t0+3*b,.08)
        if base=='nul-dag1':   # curious: soft pulse, plucked question-and-answer figure
            for i in range(4): mixat(x,kick(),t0+i*b,.2); mixat(x,pluck(c[0]-12,.45,8,.15),t0+i*b,.16)
            for i,k in enumerate([0,2,1,2,0,1,2,1]): mixat(x,pluck(c[k]+12,.45,9,.25),t0+i*b/2,.09)
            mixat(x,marimba(c[(n+1)%3]+24),t0+b*2.5,.07); mixat(x,hat(),t0+b*1.5,.04); mixat(x,hat(),t0+b*3.5,.04)
        if base=='vers-bewaren':
            for i,k in enumerate([0,2,1,2,1,2]): mixat(x,guitar(c[k%len(c)]+(-12 if i==0 else 0),1.6),t0+i*b*.66,.15)
            mixat(x,bell(hz(c[1]+24),2.0,2.0,((1,1),(2,.15))),t0+b*2.6,.05)
    x=x[:int(D*SR)]; t=T(D)[:len(x)]; x*=np.minimum(1,t/.15)*np.minimum(1,(D-t)/1.2); return lp(x,9000)
def save(y,path):
    with wave.open(path,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes())
def make(style,events,D,path,split=False):   # split: music and effects apart, so the voice only ducks the music
    m=music(style,D); e=np.zeros_like(m)
    for t,k,g in events: mixat(e,sfx(k),t,g)
    # small room on the effects
    wet=e.copy()
    for d,g in [(.031,.18),(.047,.14),(.073,.1),(.109,.07)]: n=int(d*SR); wet[n:]+=e[:-n]*g
    if split: save(m*.55/max(1,np.abs(m*.55).max()/.95),path); save(wet*.85,path+'.fx.wav'); return
    y=m*.55+wet*.85; y/=max(1,np.abs(y).max()/.95)
    with wave.open(path,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes())

if __name__=='__main__':   # python3 sound.py <spec.json> <out.wav>   spec: {"music":..,"sfx":[[t,name,gain]],"seconds":..}
    import json,sys
    j=json.load(open(sys.argv[1])); make(j['music'],j['sfx'],j['seconds'],sys.argv[2],j.get('split',False))
