"""돌바람 부족의 음악을 만드는 도구: 악기 소리와 섞기. 소리는 모두 여기서 계산한다. 남의 음악이나 녹음은 쓰지 않는다. (make_town.py, make_village.py, make_field.py, make_battle.py 가 부른다)
- 끝과 처음이 이어진다: 울림이 끝을 넘으면 처음으로 돌려 더하므로 되풀이해도 끊기지 않는다. mp3 는 앞뒤에 빈틈이 생기므로 뒤에 첫 부분을 PAD 초만큼 더 붙이고, 게임은 0.1초부터 0.1+길이 초까지를 되풀이한다 (data/v37_data.js 의 music)"""
import subprocess, numpy as np
from scipy.signal import butter, sosfilt
SR, PAD = 44100, .5
R = np.random.default_rng(20261225)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
N, mix = 0, {}


def song(beat, beats):
    """beat 한 박의 칸 수, beats 모두 몇 박인지. 되풀이되는 길이를 정한다"""
    global N
    N = int(round(SR * beat * beats))
    mix.clear(); mix.update({k: np.zeros((2, N)) for k in ('lead', 'kal', 'bass', 'pad', 'drum')})


def put(tr, y, t, vol, pan=0.):
    """t 초 자리에 더한다. 끝을 넘은 울림은 처음으로 돌린다"""
    i = (int(round(t * SR)) + np.arange(len(y))) % N
    a = (pan + 1) * np.pi / 4
    np.add.at(mix[tr][0], i, y * vol * np.cos(a) * 1.414)
    np.add.at(mix[tr][1], i, y * vol * np.sin(a) * 1.414)


def T(d): return np.arange(int(d * SR)) / SR
def bp(y, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), y)
def lp(y, f): return sosfilt(butter(2, f, fs=SR, output='sos'), y)


def kalimba(m, soft=0.):
    f, t = hz(m), T(2.2)
    y = np.sin(2*np.pi*f*t) * np.exp(-t/.62) + .13*np.sin(2*np.pi*2*f*t+.4) * np.exp(-t/.34) + (.3-.14*soft)*np.sin(2*np.pi*4.02*f*t) * np.exp(-t/.15) + (.08-.04*soft)*np.sin(2*np.pi*9.3*f*t) * np.exp(-t/.03)
    n = lp(R.normal(size=len(t)), 2600) * np.exp(-t/.006) * .16 * (1-soft*.6)
    return (y + n) * np.minimum(1, t/.0025)


def ocarina(m, d):
    f, t = hz(m), T(d + .16)
    vib = np.clip((t-.28)/.35, 0, 1) * .0052 * np.sin(2*np.pi*4.7*t)
    fr = f * (1 + vib - .02*np.exp(-t/.032))
    ph = 2*np.pi*np.cumsum(fr)/SR
    e = np.minimum(1, t/.055)**1.3 * np.clip((d+.16-t)/.16, 0, 1) * (.86+.14*np.sin(np.pi*np.clip(t/d, 0, 1)))
    y = np.sin(ph) + .24*np.sin(2*ph+.3) + .14*np.sin(3*ph+.8) + .05*np.sin(4*ph)
    br = bp(R.normal(size=len(t)), min(f*1.6, 3000), min(f*5, 7800)) * (.05 + .16*np.exp(-t/.05))
    return (y + br) * e


def string(m):
    f, t = hz(m), T(2.4)
    return (np.sin(2*np.pi*f*t)*np.exp(-t/.95) + .42*np.sin(2*np.pi*2*f*t+.2)*np.exp(-t/.5) + .2*np.sin(2*np.pi*3*f*t)*np.exp(-t/.3) + .08*np.sin(2*np.pi*4*f*t)*np.exp(-t/.16)) * np.minimum(1, t/.005)


def pad(m, d, cents):
    f, t = hz(m) * 2**(cents/1200), T(d + 1.6)
    e = np.minimum(1, t/1.1) * np.clip((d+1.6-t)/1.6, 0, 1); e = e*e*(3-2*e)
    return sum(np.sin(2*np.pi*f*n*t + n*1.7 + m) / n**2.1 for n in range(1, 6)) * e


def drum(hard):
    t = T(.6); f = 78 + 46*np.exp(-t/.03)
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.17) + lp(R.normal(size=len(t)), 700)*np.exp(-t/.018)*.5*hard) * np.minimum(1, t/.002)


def seed():
    t = T(.11); return bp(R.normal(size=len(t)), 4200, 9500) * np.minimum(1, t/.014) * np.exp(-np.maximum(0, t-.014)/.03)


def block(f):
    t = T(.2); return (np.sin(2*np.pi*f*t)*np.exp(-t/.032) + .4*np.sin(2*np.pi*f*1.61*t)*np.exp(-t/.018)) * np.minimum(1, t/.0012)


def horn(m, d):
    """뿔나팔: 배음을 더하고 높은 배음은 부는 힘(처음 0.1초)에 따라 늦게 열린다"""
    f, t = hz(m), T(d + .14)
    ph = 2*np.pi*np.cumsum(f * (1 - .018*np.exp(-t/.03) + np.clip((t-.25)/.3, 0, 1)*.004*np.sin(2*np.pi*5.3*t)))/SR
    op = .55 + .45*np.minimum(1, t/.1)
    y = sum(np.sin(n*ph + n*.6) / n * np.exp(-n*f/(1900*op)) for n in range(1, 11))
    return y * np.minimum(1, t/.03) * np.clip((d+.14-t)/.14, 0, 1) * (.9 + .1*np.exp(-t/.2))


def stac(m):
    """짧게 끊어 뜯는 굵은 줄"""
    f, t = hz(m), T(.55)
    return sum(np.sin(2*np.pi*n*f*t + n) / n**1.15 * np.exp(-t*(5.5+2.6*n)) for n in range(1, 8)) * np.minimum(1, t/.003)


def taiko(hard):
    """큰북"""
    t = T(.9); f = 58 + 62*np.exp(-t/.035)
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.26) + .35*np.sin(2*np.pi*np.cumsum(f*1.58)/SR)*np.exp(-t/.09) + lp(R.normal(size=len(t)), 1500)*np.exp(-t/.02)*.7*hard) * np.minimum(1, t/.0015)


def render(path, title):
    """섞고 울림(되풀이되는 길이로 합성곱)을 더해 mp3 로 적는다"""
    t = T(2.6); ir = np.stack([lp(R.normal(size=len(t)), 4200)*np.exp(-t/.42)*np.minimum(1, t/.004) for _ in range(2)]); ir = np.pad(ir, ((0, 0), (int(.02*SR), 0))); ir /= np.sqrt((ir**2).sum(1, keepdims=True))
    send = mix['lead']*.34 + mix['kal']*.26 + mix['pad']*.3 + mix['drum']*.12 + mix['bass']*.06
    wet = np.stack([np.fft.irfft(np.fft.rfft(send[c]*.8+send[1-c]*.2) * np.fft.rfft(ir[c], N), N) for c in range(2)])
    out = sum(mix.values()) + wet
    sp = np.fft.rfft(out, axis=1); f = np.fft.rfftfreq(N, 1/SR); sp *= (f/(f+34)) * (1/(1+(f/13000)**4)) * (1+.75*(f/1500)**2/(1+(f/1500)**2)) * (1-.22/(1+(f/150)**2)); out = np.fft.irfft(sp, N, axis=1)  # 아주 낮은 소리와 아주 높은 소리를 덜어 낸다
    out = np.tanh(out/np.abs(out).max()*1.25)*.72
    loop = np.concatenate([out, out[:, :int(PAD*SR)]], 1).T.astype(np.float32)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '112k', '-metadata', 'title=' + title, path], input=loop.tobytes(), check=True)
    print('길이', N/SR, '초, 파일', loop.shape[0]/SR)
    return out
