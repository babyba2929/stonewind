"""싸움 음악 「뿔나팔이 울리면」을 만든다. 이 게임을 위해 새로 지은 곡이고, 악보(아래 표)와 악기 소리(music_kit.py)를 모두 스크립트가 계산한다. 남의 음악이나 녹음은 쓰지 않는다.
쓰는 법: python3 make_battle.py <나올 mp3>      (손으로 돌린다. 게임 빌드는 이 스크립트를 부르지 않는다)
- 가단조, ♩=144, 큰북이 이끄는 빠른 네 박. 32마디 53.3초. 뿔나팔 가락, 셋째 부분만 흙피리가 받는다"""
import sys
import music_kit as K
from music_kit import R, put, kalimba, ocarina, string, pad, drum, seed, block, horn, stac, taiko
BEAT = 60 / 144
STEP = BEAT / 2
K.song(BEAT, 32 * 4)
# ---- 악보 ---- 화음: (밑음, 엄지피아노의 여섯 음, 옅은 화음). 한 마디 8칸
CH = {'Am': (45, (57, 60, 64, 69, 72, 76), (57, 60, 64)), 'F': (41, (53, 57, 60, 65, 69, 72), (57, 60, 65)), 'G': (43, (55, 59, 62, 67, 71, 74), (55, 59, 62)),
      'Dm': (38, (53, 57, 62, 65, 69, 74), (57, 62, 65)), 'E': (40, (52, 56, 59, 64, 68, 71), (56, 59, 64)), 'C': (48, (55, 60, 64, 67, 72, 76), (55, 60, 64))}
A1 = ['Am', 'Am', 'F', 'G', 'Am', 'Am', 'Dm', 'E']
PROG = A1 + A1 + ['F', 'G', 'Am', 'C', 'F', 'G', 'E', 'E'] + A1
OST = [0, 0, 7, 0, 12, 0, 7, 12]
ARP = [0, 2, 4, 2, 3, 5, 4, 2]
H = {0: [(0, 3, 69), (3, 3, 72), (6, 2, 76)], 1: [(0, 4, 74), (4, 2, 72), (6, 2, 71)], 2: [(0, 3, 72), (3, 3, 69), (6, 2, 65)], 3: [(0, 6, 67)],
     4: [(0, 3, 69), (3, 3, 72), (6, 2, 76)], 5: [(0, 4, 79), (4, 2, 76), (6, 2, 74)], 6: [(0, 3, 77), (3, 3, 74), (6, 2, 69)], 7: [(0, 6, 71)]}
FL = {16: [(0, 2, 77), (2, 2, 76), (4, 4, 72)], 17: [(0, 2, 79), (2, 2, 77), (4, 4, 74)], 18: [(0, 2, 81), (2, 2, 79), (4, 2, 76), (6, 2, 72)], 19: [(0, 6, 76)],
      20: [(0, 2, 77), (2, 2, 76), (4, 4, 72)], 21: [(0, 2, 74), (2, 2, 76), (4, 2, 77), (6, 2, 79)], 22: [(0, 3, 80), (3, 3, 76), (6, 2, 71)], 23: [(0, 8, 76)]}
LAST = {31: [(0, 4, 71), (4, 2, 74), (6, 2, 76)]}
for b, c in enumerate(PROG):
    t0, C, two, fill = b*8*STEP, 16 <= b < 24, 8 <= b < 16 or b >= 24, b % 8 == 7
    root, ar, pd = CH[c]
    j = lambda s: R.normal(0, s)
    for s, q in enumerate(OST): put('bass', stac(root+q), t0+s*STEP+j(.002), (.3 if s in (0, 3, 6) else .2)*(.8 if C else 1), -.12)
    put('bass', string(root if root > 40 else root+12), t0, .2)
    if two or C:
        for s, q in enumerate(ARP): put('kal', kalimba(ar[q]+(12 if b >= 24 else 0), .2), t0+s*STEP+abs(j(.003)), (.13 if s % 4 == 0 else .09)*(1+j(.07)), .36)
    for m in pd:
        for si, ce in ((-.75, -5), (.75, 6)): put('pad', pad(m, 8*STEP, ce), t0-.2, .03, si)
    for s, l, m in LAST.get(b) or H.get(b % 8 if not C else -1, []):
        put('lead', horn(m, l*STEP*.93), t0+s*STEP+abs(j(.004)), .2, -.08); put('lead', horn(m-12, l*STEP*.93), t0+s*STEP+abs(j(.005)), .09, .15)
        if two: put('lead', ocarina(m+12 if m < 74 else m, l*STEP*.95), t0+s*STEP+abs(j(.005)), .065, .3)
    for s, l, m in FL.get(b, []): put('lead', ocarina(m, l*STEP*.95), t0+s*STEP+abs(j(.004)), .19, .06); put('lead', horn(m-12, l*STEP*.9), t0+s*STEP+abs(j(.005)), .06, -.2)
    hit = {0: .62, 3: .42, 6: .5} if not C else {0: .55, 4: .3}
    if fill: hit = {0: .55, 2: .36, 4: .5, 5: .42, 6: .56, 7: .62}
    for s, v in hit.items(): put('drum', taiko(1), t0+s*STEP+j(.002), v*.85, -.04)
    for s in (2, 5, 7) if not fill else (): put('drum', drum(1), t0+s*STEP+j(.003), .17*(.7 if C else 1), .22)
    for s in range(16): put('drum', seed(), t0+s*STEP/2+j(.002), (.13 if s % 4 == 0 else .075 if s % 2 == 0 else .04)*(.7 if C else 1)*(1+j(.12)), .42)
    for s in (2, 6): put('drum', block(680), t0+s*STEP+j(.002), .1*(.6 if C else 1), -.42)
if __name__ == '__main__': K.render(sys.argv[1], '뿔나팔이 울리면 (돌바람 부족 싸움 음악)')
