"""Music and effects of the BijbelQuiz promo videos, own synth (no samples, no whoosh).
STY has one tune per video. Usage: python3 sound.py <spec.json> <out.wav>, spec: {"music", "sfx": [[t, name, gain]], "seconds"}."""
import json, sys, wave
import numpy as np

SR = 44100
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def env(n, a=.005, d=.3, rel=.05):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a) * np.exp(-t / d)
    r = int(rel * SR)
    if n > r: e[-r:] *= np.linspace(1, 0, r)
    return e

def tone(m, dur, inst):
    n = int(dur * SR); t = np.arange(n) / SR; f = hz(m)
    s = lambda k, a=1.0: a * np.sin(2 * np.pi * f * k * t)
    if inst == 'marimba':  return (s(1) + s(4, .22) * np.exp(-t * 18) + s(10, .05) * np.exp(-t * 40)) * env(n, .003, .22)
    if inst == 'epiano':   return np.sin(2*np.pi*f*t + 1.3*np.exp(-t*5)*np.sin(2*np.pi*f*t)) * env(n, .006, .6)
    if inst == 'bell':     return (s(1) + s(2.76, .28) * np.exp(-t*4) + s(5.4, .08) * np.exp(-t*9)) * env(n, .002, .55)
    if inst == 'pluck':    return sum(s(k, 1/k**1.6) * np.exp(-t * k * 3.2) for k in range(1, 8)) * env(n, .002, .5)
    if inst == 'piano':    return sum(s(k * (1 + .0004*k*k), 1/k**1.8) * np.exp(-t * (1 + k)) for k in range(1, 7)) * env(n, .004, .9)
    if inst == 'glass':    return (s(1) + s(3, .12) * np.exp(-t*6)) * env(n, .012, .45)
    if inst == 'flute':    return (s(1) + s(2, .12)) * np.minimum(1, t/.08) * env(n, .001, 3, .12)
    if inst == 'bass':     return (s(1) + s(2, .18)) * env(n, .01, .45)
    if inst == 'pad':      return (s(1) + .5*np.sin(2*np.pi*f*1.004*t) + s(2, .15)) * np.minimum(1, t/.35) * env(n, .001, 9, .4)
    raise ValueError(inst)

def add(buf, start, sig, gain=1.0, pan=0.0):
    i = int(start * SR)
    if i >= len(buf): return
    sig = sig[:len(buf) - i]
    buf[i:i+len(sig), 0] += sig * gain * (1 - max(0, pan))
    buf[i:i+len(sig), 1] += sig * gain * (1 + min(0, pan))

MAJ, MIN = (0, 4, 7), (0, 3, 7)
# video: bpm, root (midi), chords [(semitone, quality)], instrument, arpeggio per bar (8th notes), bass, percussion
STY = {
 'raad-het-boek': (92,  50, [(0,MIN),(8,MAJ),(3,MAJ),(10,MAJ)], 'pluck',   [0,1,2,1,3,2,1,2], True,  'shaker'),
 'welk-niveau': (108, 60, [(0,MAJ),(9,MIN),(5,MAJ),(7,MAJ)],  'marimba', [0,2,1,2,3,2,1,2], True,  'kick'),
 'wie-zei-dit': (84,  53, [(0,MAJ),(4,MIN),(9,MIN),(5,MAJ)],  'epiano',  [0,None,1,2,None,3,2,1], True, None),
 'maak-het-vers-af': (76,  55, [(0,MAJ),(5,MAJ),(9,MIN),(5,MAJ)],  'piano',   [0,1,2,3,2,1,2,1], True,  None),
 'kerst-waar-of-niet': (96,  65, [(0,MAJ),(7,MAJ),(9,MIN),(5,MAJ)],  'bell',    [0,None,2,None,1,None,3,2], True, 'sleigh'),
 'zet-op-volgorde': (100, 57, [(0,MIN),(5,MIN),(10,MAJ),(3,MAJ)], 'glass',   [0,2,1,3,0,2,1,3], True,  'shaker'),
 'ruzie-in-de-groepsapp': (112, 58, [(0,MAJ),(7,MAJ),(5,MAJ),(7,MAJ)],  'pluck',   [0,None,2,1,None,2,3,None], True, 'kick'),
 'quizavond-geregeld': (116, 52, [(0,MIN),(10,MAJ),(8,MAJ),(10,MAJ)],'marimba', [0,0,2,1,0,2,3,2], True,  'kick'),
 'voornemens-2027': (80,  62, [(0,MAJ),(9,MIN),(2,MIN),(7,MAJ)],  'flute',   [2,None,None,3,None,1,None,None], True, None),
 'even-wachten': (104, 55, [(0,MAJ),(10,MAJ),(5,MAJ),(0,MAJ)], 'epiano',  [0,2,None,1,3,None,2,1], True, 'shaker'),
 'hoeveel-dagen': (88,  57, [(0,MIN),(7,MIN),(3,MAJ),(10,MAJ)], 'glass',   [0,None,1,2,None,1,3,None], True, None),
 'staat-het-erin': (102, 59, [(0,MAJ),(5,MAJ),(7,MAJ),(9,MIN)],  'marimba', [0,1,2,1,3,2,1,None], True, None),
 'wie-ben-ik': (90,  54, [(0,MIN),(8,MAJ),(10,MAJ),(7,MAJ)],  'piano',   [0,2,1,2,3,1,2,None], True, 'shaker'),
 'johannes-doper': (94,  56, [(0,MAJ),(7,MAJ),(9,MIN),(5,MAJ)],  'flute',   [0,None,1,2,None,3,2,None], True, 'shaker'),
 'zacheus-boom': (98,  53, [(0,MAJ),(5,MAJ),(0,MAJ),(7,MAJ)],  'pluck',   [0,1,2,1,3,None,2,1], True, None),
 'wie-ben-ik-petrus': (86,  50, [(0,MIN),(5,MIN),(8,MAJ),(10,MAJ)], 'glass',  [0,2,1,3,2,1,None,2], True, 'shaker'),
}

def music(key, dur):
    bpm, root, chords, inst, arp, bass, perc = STY[key]
    buf = np.zeros((int(dur * SR), 2))
    beat = 60 / bpm; bar = 4 * beat
    for b in range(int(np.ceil(dur / bar))):
        semi, q = chords[b % len(chords)]
        notes = [root + semi + i for i in q] + [root + semi + 12]
        for i, x in enumerate(q):
            add(buf, b*bar, tone(root + semi + x, bar + .3, 'pad'), .045, (i-1)*.4)
        if bass:
            for k in (0, 2):
                add(buf, b*bar + k*beat, tone(root + semi - 12, beat*1.8, 'bass'), .2)
        for j, step in enumerate(arp):
            if step is None: continue
            vel = .17 * (1.1 if j % 2 == 0 else .85) * rng.uniform(.9, 1.08)
            add(buf, b*bar + j*beat/2, tone(notes[step] + 12 if inst not in ('bell',) else notes[step], 1.1, inst), vel, .25 if j % 2 else -.2)
        for j in range(8):
            when = b*bar + j*beat/2
            if perc == 'shaker' or perc == 'sleigh':
                n = int(.07*SR); noise = np.diff(rng.standard_normal(n+1)) * env(n, .008, .018)
                if perc == 'sleigh': noise *= 1 + np.sin(2*np.pi*5200*np.arange(n)/SR)
                add(buf, when, noise, .012 if j % 2 else .02, .5)
            if perc == 'kick' and j % 4 == 0:
                t = np.arange(int(.16*SR))/SR
                add(buf, when, np.sin(2*np.pi*(55*t + 30*np.exp(-t*30)/30*3))*np.exp(-t*22), .2)
    # a light room
    wet = np.zeros_like(buf)
    for d, g in ((.061, .22), (.097, .16), (.149, .11), (.223, .07)):
        k = int(d*SR); wet[k:] += buf[:-k][:, ::-1] * g
    buf += wet
    fi, fo = int(.25*SR), int(1.3*SR)
    buf[:fi] *= np.linspace(0, 1, fi)[:, None]; buf[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return buf / np.abs(buf).max() * .42, root

def effect(name, root):
    t = lambda d: np.arange(int(d*SR))/SR
    hi = root + 24 if root < 60 else root + 12   # effects sit in the key of the tune
    if name in ('tick', 'tick2'):
        x = t(.06); return np.sin(2*np.pi*(1150 if name=='tick' else 1550)*x)*np.exp(-x*95), .16
    if name == 'pop':
        x = t(.11); return np.sin(2*np.pi*(380*x + 1400*x*x))*np.exp(-x*38)*np.minimum(1, x/.004), .2
    if name == 'key':
        n = int(.025*SR); return np.convolve(rng.standard_normal(n), np.ones(6)/6, 'same')*env(n, .001, .005, .004), .09
    if name == 'tap':
        x = t(.05); return np.sin(2*np.pi*520*x)*np.exp(-x*110), .28
    if name == 'msg':
        x = t(.14); return (np.sin(2*np.pi*hz(hi)*x) + .3*np.sin(2*np.pi*hz(hi+12)*x))*np.exp(-x*30)*np.minimum(1, x/.006), .14
    if name == 'send':
        return np.concatenate([tone(hi, .08, 'marimba'), tone(hi+7, .25, 'marimba')]), .18
    if name == 'correct':
        out = np.zeros(int(1.0*SR))
        for i, m in enumerate((hi, hi+4, hi+7)):
            s = tone(m, .8, 'bell'); k = int(i*.075*SR); out[k:k+len(s)] += s[:len(out)-k]
        return out, .13
    if name == 'fanfare':
        out = np.zeros(int(1.2*SR))
        for i, m in enumerate((hi, hi+4, hi+7, hi+12)):
            s = tone(m, .8, 'marimba'); k = int(i*.11*SR); out[k:k+len(s)] += s[:len(out)-k]
        return out, .17
    if name == 'soft':
        return tone(hi-12, .9, 'glass') + tone(hi-5, .9, 'glass'), .09
    if name == 'slide':   # two gentle notes instead of a swipe noise
        out = np.zeros(int(.7*SR)); a = tone(hi-5, .5, 'glass'); b = tone(hi+2, .5, 'glass')
        out[:len(a)] += a; k = int(.14*SR); out[k:k+len(b)] += b[:len(out)-k]
        return out, .1
    if name.startswith('step'):
        return tone(hi + [0, 2, 4, 7][int(name[4])], .35, 'marimba'), .16
    if name == 'bell':
        return tone(hi+7, 1.4, 'bell'), .11
    raise ValueError(name)

if __name__ == '__main__':
    j = json.load(open(sys.argv[1]))
    mus, root = music(j['music'], j['seconds'])
    fx = np.zeros_like(mus)
    for t, name, gain in j['sfx']:
        s, g = effect(name, root)
        add(fx, t, s, g * gain * 1.25)
    mix = np.tanh((mus * .8 + fx) * 1.1)
    with wave.open(sys.argv[2], 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
