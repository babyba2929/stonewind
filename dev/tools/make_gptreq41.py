"""GPT 그림 요청 v41: 고른 랩터 다섯의 여덟 방향 서기, 공격, 맞기 15장 (2027-01-01). 공격은 순발력이 빠른 셋(골드 13, 블루 10, 레드 8)은 왼발 차기, 느리고 단단한 둘(블랙 7, 그린 6)은 왼팔 → 오른팔. 모양은 v40 에서 저장소 주인이 골랐다. 색은 dev/art_src/v40 의 둘 가운데 하나. 탈 때 사람 앞을 가리는 그림(ride_front)은 받은 idle 에서 우리가 오린다.
쓰는 법: python3 dev/tools/make_gptreq41.py <zip> [둘째_진한색|첫째_밝은색]  → zip 과 dev/docs/GPT요청_v41_랩터동작.md"""
import sys,os,io,zipfile
from collections import deque
import numpy as np
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));BG=(111,140,96)
# 이름, 파일, v40 그림에서 오릴 자리, 허벅지와 등의 무늬
N=[('cerulean_frill','blue','블루랩터','물',(160,20,510,490),'흐르는 물결 줄무늬. 옥빛'),
('cinder_frill','black','블랙랩터','불',(620,20,975,490),'금이 간 숯처럼 갈라진 붉은 줄무늬'),
('gold_frill','gold','골드랩터','바람',(1085,20,1440,490),'동그랗게 말린 소용돌이 무늬. base 의 허벅지 줄무늬와 같은 색(흰색과 옅은 옥색)'),
('ruby_frill','red','레드랩터','불',(385,515,740,990),'위로 타오르는 불길 모양 무늬. 검붉은색'),
('fern_frill','green','그린랩터','땅',(855,515,1210,990),'나뭇잎의 잎맥 무늬. 연두색')]
A=[('준비: 왼팔을 뒤로',(52,34,48,46,44,64,18,60,36,26,64,50,56,74,56,88,38,76,34,84)),('왼팔로 할퀴기',(66,36,58,46,46,62,18,50,92,58,44,36,64,72,70,88,36,74,28,82)),('오른팔로 크게 할퀴기',(72,38,62,48,46,60,16,44,46,38,96,56,62,74,66,90,34,72,24,80)),('자세를 다시 잡음',(60,28,54,42,46,62,20,66,70,44,66,54,56,74,56,88,40,74,38,84))]
K=[('낮게 웅크림',(56,44,50,54,44,70,16,62,64,56,60,62,56,78,50,88,38,80,36,86)),('뛰어오름',(50,20,46,34,44,52,18,64,60,34,32,40,62,48,58,62,40,66,30,74)),('왼발로 차기',(34,18,38,32,46,48,20,66,56,24,24,40,68,46,97,48,46,62,34,70)),('내려딛음',(60,30,54,43,46,62,18,58,70,46,64,54,60,74,66,88,38,75,30,83))]
def stick(d,x,y,q,z,back):
    P=[(q[i],q[i+1]) for i in range(0,20,2)]
    if back: P=[(100-a,c-.42*(a-46)) for a,c in P]
    f=lambda t:(x+t[0]*z,y+(t[1]+4)*z);h,s,p,t,lh,rh,lk,lf,rk,rf=P;I=(40,30,20);L=(214,50,40);B=(40,90,200);w=max(2,int(3.2*z))
    d.line([f(p),f(t)],fill=(120,100,70),width=w+2);M=((s[0]+lh[0])/2,(s[1]+lh[1])/2+6);N2=((s[0]+rh[0])/2,(s[1]+rh[1])/2+6)
    O=[(B,[s,N2,rh]),(B,[p,rk,rf]),(I,[s,p]),(L,[s,M,lh]),(L,[p,lk,lf])]
    if not back: O=[O[3],O[4],O[2],O[0],O[1]]
    for c,l in O:
        d.line([f(v) for v in l],fill=c,width=w+(3 if c==I else 0),joint='curve')
        if c!=I: a=f(l[-1]);r=2.6*z;d.ellipse([a[0]-r,a[1]-r,a[0]+r,a[1]+r],fill=c)
    a=f(h);r=8*z;d.ellipse([a[0]-r,a[1]-r,a[0]+r,a[1]+r],fill=(240,214,150),outline=I,width=3);e=f((h[0]+(-13 if back else 13),h[1]+(-5 if back else 4)));d.line([a,e],fill=I,width=w)
def poses():
    F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',17);G2=F.font_variant(size=24);W=200;g=Image.new('RGB',(W*8,2*(W+62)+50),(228,224,214));d=ImageDraw.Draw(g);d.text((12,8),'빨강 = 왼팔과 왼발      파랑 = 오른팔과 오른발      갈색 = 꼬리',font=G2,fill=(40,30,20))
    R2=[('black, green 의 attack.png  :  왼팔 → 오른팔',A),('blue, gold, red 의 attack.png  :  왼발 차기',K)]
    for j,(t,l) in enumerate(R2):
        y=50+j*(W+62);d.text((12,y+2),t,font=G2,fill=(160,40,20))
        for i in range(8):
            x=i*W;n,q=l[i%4];d.rectangle([x+2,y+34,x+W-3,y+W+56],outline=(150,140,124),fill=(240,237,229) if i<4 else (226,232,238));d.text((x+8,y+37),('앞 ' if i<4 else '뒤 ')+str(i%4+1)+' '+n,font=F,fill=(40,30,20));stick(d,x+14,y+56,q,1.7,i>3)
    return g
T='''돌바람 부족 그림 작업 지시서 v41 : 랩터 다섯 형제의 방향과 동작

너는 이 파일에 적힌 대로 처음부터 끝까지 스스로 진행한다. 사용자에게 고르게 하거나 확인을 받지 않는다. 애매하면 이 지시서에 가장 맞는 쪽으로 정하고 계속한다.

[무엇을 만드나]
base 폴더의 랩터 다섯은 왼쪽 아래를 보는 그림 한 장씩뿐이다. 모양은 이미 정해졌다. **이 아이들을 그대로** 여러 방향과 동작으로 그린다. 한 마리에 석 장, 모두 15장이다.
이 다섯은 게임에서 손꼽히게 귀한 펫이다. **하나뿐인 펫답게, 움직임이 한눈에 멋있어야 한다.**

[자료]
- base/blue.png, black.png, gold.png, red.png, green.png : 생김새와 색의 기준. 머리 뒤로 넘긴 깃, 노란 눈, 씩 웃는 입, 몸의 비율을 바꾸지 않는다
- style/ : 우리 게임의 다른 짐승 넷. **칠하는 방법만** 본다
- battle.jpg : 게임의 전투 화면. 다 그린 랩터가 이 안에 서 있게 된다
- format/idle.png, react.png : 칸 배치의 기준(늑대). 칸 자리, 방향, 동작의 순서만 본다
- format/guide.jpg : idle 과 react 의 칸마다 무엇을 그리는지 글로 적은 안내
- format/pose.png : attack 의 자세를 막대로 그린 것. **빨강이 왼팔과 왼발, 파랑이 오른팔과 오른발**이다. 머리, 팔다리, 꼬리가 어디로 가는지 본다. 그림체나 굵기는 따라 하지 않는다
- 결과 그림에는 글자를 넣지 않는다

[base 와 달라야 하는 두 가지]
1. 칠하는 방법을 우리 게임에 맞춘다. base 는 윤곽선이 굵은 검정이고 몸이 풍선처럼 매끈해서 게임 안에서 스티커처럼 떠 보인다. 윤곽선은 조금 가늘게 짙은 갈색으로, 몸에는 작은 비늘 결, 깃에는 깃털 결을 넣고, 번들거리는 흰 빛은 줄인다. 빛은 왼쪽 위에서 온다. **생김새와 색은 base 그대로다.** 다섯 마리 모두 몸, 배, 깃, 깃 끝, 등의 돌기 색을 바꾸지 않는다.
2. base 는 다섯 마리의 허벅지 줄무늬가 모두 같다. 이 줄무늬 대신 저마다 다른 무늬를 허벅지와 등에 넣는다:
'''+'\n'.join(f'- {f} {n} ({e}) : {m}' for _,f,n,e,_,m in N)+'''
무늬는 크고 단순하게. 게임에서는 높이 100픽셀쯤으로 작게 보인다.

[칸마다 그릴 것] 모든 장은 가로 4칸, 세로 2칸
- idle.png (서 있기, 여덟 방향)
  윗줄: 왼쪽 아래를 봄(base 와 같음), 정면, 오른쪽 아래를 봄, 오른쪽 옆
  아랫줄: 왼쪽 옆, 왼쪽 위를 봄(뒷모습), 완전한 뒷모습, 오른쪽 위를 봄(뒷모습)
  두 팔은 몸 앞에 가볍게 들고, 두 발로 당당하게 선다
- attack.png (공격, 네 장면. **두 마리는 팔로, 세 마리는 발로** 친다)
  윗줄은 오른쪽 아래를 보는 앞모습, 아랫줄은 왼쪽 위를 보는 뒷모습
  · black, green (느리지만 단단하고 힘센 둘) : **팔로 친다.** 왼팔을 뒤로 당겨 준비 → 왼팔로 할퀴기 → 한 발 내디디며 오른팔로 더 크게 할퀴기 → 자세를 다시 잡음. 묵직하고 사납다
  · blue, gold, red (몸이 빠른 셋) : **왼발로 찬다.** 낮게 웅크림 → 용수철처럼 튀어 올라 두 발이 모두 뜸 → 뜬 채로 왼발을 앞으로 쭉 내질러 차기 → 내려딛음. 가볍고 날카롭다
  세 번째 장면이 가장 크고 세다. 같은 무리끼리는 자세가 같다
- react.png
  윗줄은 오른쪽 아래를 보는 앞모습, 아랫줄은 왼쪽 위를 보는 뒷모습
  장면: 맞아서 움찔 → 뒤로 넘어짐 → 옆으로 쓰러짐 → 이겨서 고개를 들고 신나게 울부짖음
[왼쪽과 오른쪽을 헷갈리지 않기] 왼팔과 왼발은 랩터의 왼쪽이다.
- 앞모습(오른쪽 아래를 봄): 왼팔과 왼발은 화면에서 **먼 쪽**, 오른팔과 오른발은 **가까운 쪽**
- 뒷모습(왼쪽 위를 봄): 왼팔과 왼발은 화면에서 **가까운 쪽**, 오른팔과 오른발은 **먼 쪽**

[멋있게 그리는 법]
- 치는 순간에 온몸을 쓴다. 허리가 돌고, 어깨가 나가고, 꼬리는 반대쪽으로 크게 휘어 활처럼 팽팽하다. 팔이나 발만 움직이면 안 된다.
- 머리의 깃이 감정이다. 준비할 때는 뒤로 눕고, 치는 순간 바람에 확 날리고, 이겼을 때는 부채처럼 활짝 펼쳐진다.
- 치는 팔과 발은 앞으로 크게 그려 힘을 보여 준다. 발톱은 활짝 편다. 눈은 늘 적을 본다.
- 검게 칠해 겉모양만 남겨도 무슨 동작인지 알 수 있어야 한다. 한 번에 0.5초 안에 지나가니 네 장면의 차이를 크게 한다.
- 씩 웃는 입은 이 아이들의 버릇이다. 칠 때는 이를 드러내며 웃는다.
- 번쩍이는 빛, 불꽃, 물보라, 잔상은 그리지 않는다. 그것은 게임이 넣는다. 멋은 자세로 낸다.

가장 중요한 칸은 「왼쪽 위를 보는 뒷모습」이다. 우리 편은 늘 왼쪽 위의 적을 보고 싸운다. 등, 뒤통수, 머리 깃의 뒷면, 꼬리가 보이고 얼굴은 볼 끝만 살짝 보여야 한다.

[그림 규칙]
- 석 장, 스물네 칸이 모두 같은 한 마리여야 한다. 몸 크기, 머리와 몸의 비율, 깃의 수와 모양, 등의 돌기 수, 꼬리 길이, 무늬의 자리와 색이 칸마다 같다. 뒷모습의 무늬도 앞모습과 이어진다.
- 다섯 마리는 몸 크기가 같고, attack 말고는 자세도 같다.
- 몸에서 불, 물, 빛이 뿜어 나오게 하지 않는다. 옷, 갑옷, 목걸이, 안장을 더하지 않는다. 등에는 사람이 타게 되니 등에 다른 것을 얹지 않는다.
- 이 게임만의 디자인이다. 다른 게임이나 만화의 공룡을 떠올리게 바꾸지 않는다.
- 뒤집기로 때우지 않는다. 왼쪽과 오른쪽은 빛이 왼쪽 위에서 오게 따로 그린다.

[파일 규칙]
- 모든 장 PNG 32비트 1536×768 = 384×384 칸이 가로 4, 세로 2. 배경은 완전 투명(알파 0). 체크무늬, 색 바탕, 글자, 칸 선, 워터마크, 땅 그림자를 넣지 않는다.
- 발 자리는 칸의 가로 50%, 세로 85%. 서 있을 때 몸 높이(머리 깃 끝까지)는 칸의 74%쯤. 뛰어오르거나 발을 뻗을 때도 칸 밖으로 넘치지 않는다.

[순서]
1. blue → black → gold → red → green. 블루를 가장 먼저 끝낸다.
2. 한 마리의 idle 을 먼저 끝내고, 그 그림과 base 를 함께 참고해 attack, react 를 그린다. 이미지 생성으로 그린다. 블루가 끝난 뒤 다른 빛깔을 그릴 때도 색 필터나 코드로 색만 바꾸지 않는다.
3. 파이썬으로 칸을 맞춰 1536×768 로 만들고 배경을 투명하게 한다. 크기, 방향, 발 자리, 넘침을 검사하고 틀린 것만 다시 만든다.
4. 한 마리가 끝날 때마다 대화에도 보여 준다. "계속할까요?"라고 묻지 않는다.
5. 사용 한도 때문에 멈춰야 하면 석 장이 다 끝난 랩터만 ZIP 으로 주고 남은 이름을 한 줄로 적는다. 사용자가 "계속"이라고 하면 남은 것부터 이어서 하고, 먼저 만든 것까지 합친 ZIP 을 준다.

[결과]
- stonewind_raptor_art.zip 하나. 그 안에 blue/idle.png, attack.png, react.png 처럼 다섯 마리의 폴더.
- 만들지 않은 것을 만들었다고 하지 않는다.
'''
G=[['왼쪽 아래','정면','오른쪽 아래','오른쪽 옆','왼쪽 옆','왼쪽 위 (뒷모습)','뒷모습','오른쪽 위 (뒷모습)'],['앞 1 웅크림','앞 2 뛰어오름','앞 3 물기','앞 4 내려앉음','뒤 1 웅크림','뒤 2 뛰어오름','뒤 3 물기','뒤 4 내려앉음'],['앞 맞음','앞 넘어짐','앞 쓰러짐','앞 이김','뒤 맞음','뒤 넘어짐','뒤 쓰러짐','뒤 이김']]
def b(im,f,**k): o=io.BytesIO();im.save(o,f,**k);return o.getvalue()
def cut(im):
    """가장자리에서 이어진 바탕색만 지운다"""
    a=np.asarray(im.convert('RGB')).astype(int);ok=np.abs(a-a[5:25,5:25].reshape(-1,3).mean(0)).sum(2)<70;H,W=ok.shape;m=np.zeros((H,W),bool);q=deque((y,x) for y in range(H) for x in range(W) if (y in(0,H-1) or x in(0,W-1)) and ok[y,x])
    for y,x in q:m[y,x]=1
    while q:
        y,x=q.popleft()
        for Y,X in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0<=Y<H and 0<=X<W and ok[Y,X] and not m[Y,X]:m[Y,X]=1;q.append((Y,X))
    return Image.fromarray(np.dstack([a.astype('uint8'),np.where(m,0,255).astype('uint8')]),'RGBA')
if __name__=='__main__':
    O=sys.argv[1];C=sys.argv[2] if len(sys.argv)>2 else '둘째_진한색';F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',22);I=cut(Image.open(f'{R}/dev/art_src/v40/{C}.webp'));see=Image.new('RGB',(1500,310),BG)
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',T)
        for i,(_,f,_,_,bx,_) in enumerate(N):
            c=I.crop(bx);c=c.crop(c.getbbox());k=1.45;c=c.resize((round(c.width*k),round(c.height*k)),Image.LANCZOS);p=Image.new('RGBA',(768,768),BG+(255,));p.alpha_composite(c,(384-c.width//2,720-c.height));z.writestr(f'base/{f}.png',b(p.convert('RGB'),'PNG'));see.paste(p.convert('RGB').resize((300,300)),(i*300,5))
        g=Image.new('RGB',(1200,1260),(217,213,207));d=ImageDraw.Draw(g)
        for j,f in enumerate(('idle','react')):
            s=f'{R}/ext/pets/neukdae_f/{f}.png';z.write(s,f'format/{f}.png');a=Image.open(s).convert('RGBA').resize((1200,600));g.paste(a,(0,j*630+30),a);d.text((10,j*630),f+'.png',font=F,fill=(160,40,20))
            for i,t in enumerate(G[j*2]):x,y=i%4*300,j*630+30+i//4*300;d.rectangle([x,y,x+299,y+299],outline=(120,110,100));d.text((x+10,y+6),t,font=F,fill=(40,30,20))
        pz=poses();z.writestr('format/pose.png',b(pz,'PNG'));pz.save('/tmp/sw/p41.png');z.writestr('format/guide.jpg',b(g,'JPEG',quality=90))
        for k in('dubol','dwijip','neukdae_f','skyfang'):
            a=Image.open(f'{R}/ext/pets/{k}/idle.png').convert('RGBA').crop((0,0,384,384)).resize((768,768),Image.NEAREST);p=Image.new('RGBA',a.size,BG+(255,));p.alpha_composite(a);z.writestr(f'style/{k}.png',b(p.convert('RGB'),'PNG'))
        if len(sys.argv)>3: z.writestr('battle.jpg',b(Image.open(sys.argv[3]).convert('RGB'),'JPEG',quality=90))
    see.save('/tmp/sw/b41.png');print(os.path.getsize(O)//1024,'KB',zipfile.ZipFile(O).namelist())
    P='붙인 ZIP을 풀고 지시서.txt 를 끝까지 읽은 뒤, 거기 적힌 대로 처음부터 끝까지 네가 알아서 진행해 줘. base 의 랩터 다섯을 그대로 살려서 여러 방향과 동작으로 그리는 일이야. 귀한 펫이라 공격이 한눈에 멋있어야 해. 블랙과 그린은 팔로, 블루와 골드와 레드는 왼발로 쳐. 팔다리는 format/pose.png 를 봐. 색만 바꾸는 필터나 코드는 쓰지 말고 이미지 생성으로 그려 줘. 중간에 나에게 묻지 말고, 다 되면 stonewind_raptor_art.zip 하나로 줘.'
    open(R+'/dev/docs/GPT요청_v41_랩터동작.md','w',encoding='utf8').write(f'''# GPT 그림 요청 v41: 랩터 다섯의 방향과 동작 (2027-01-01)

**기다리는 중.** 모양은 v40 에서 저장소 주인이 골랐다(`dev/art_src/v40/`). 색은 「{C}」. 그림 15장(다섯 마리 × 서기, 공격, 맞기).

- 공격(저장소 주인이 정함): 두 마리는 팔, 세 마리는 발. 나누는 기준은 순발력이다. 빠른 골드(13), 블루(10), 레드(8)는 왼발 차기, 느리고 단단한 블랙(7), 그린(6)은 왼팔 → 오른팔. 기술 때도 같은 그림을 쓴다(`skill` 이 없으면 `attack` 을 빌려 쓴다)

- 묶음: `python3 dev/tools/make_gptreq41.py <zip> [둘째_진한색|첫째_밝은색] [전투 화면.png]`
- 받은 뒤: '''+', '.join(f'{f} → `{k}`' for k,f,*_ in N)+'''. 펫 ID 와 이름은 그대로 둔다. 칸 배치와 적는 법은 `pets/emberhorn` 과 같다(idle dir8, attack, react, ride). 탈 때 사람 앞을 가리는 `ride_front.png` 와 앉는 자리는 받은 idle 에서 만든다.
- **새 그림이 다 오고 저장소 주인이 좋다고 하기 전에는 게임의 랩터를 건드리지 않는다.**

붙여 넣을 글

```
'''+P+'''
```

지시서 (ZIP 안의 지시서.txt 와 같다)

```
'''+T+'''```
''');print(P)
