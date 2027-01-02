"""GPT 그림 요청 v56: 정해진 라키오 네 마리의 여덟 방향 서기, 공격, 맞기 12장 (2027-01-03). 걷는 그림과 탔을 때의 그림은 이것이 온 다음
   python3 dev/tools/make_gptreq56.py <나올 zip>   모양은 dev/art_src/v55/rakio.webp"""
import sys,os,zipfile
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import make_gptreq52 as M
from make_gptreq52 import R,BG,FN,G,H,b,P
from PIL import Image,ImageDraw,ImageFont
M.K['rakio']=('라키오',[('brown','브라운라키오','dino_brown','흙빛 갈색 몸, 상아색 배. 짧고 굵은 뿔 둘이 바깥으로 휘었다. 옆구리에 삐뚤빼뚤한 나이테 무늬 하나. 꼬리 끝은 돌을 뭉친 듯한 둥근 공. 초록 눈. 목 뒤에 작은 돌기 둘, **등에 도톰한 판 넷**(앞이 크고 뒤로 갈수록 작다)'),
 ('blue','블루라키오','dino_blue','짙은 바다빛 몸, 상아색 배. 이마 위에서 뒤로 휜 큰 뿔 하나. 옆구리에 겹친 물결 무늬. 꼬리 끝은 고래 꼬리처럼 둘로 갈라졌다. 호박색 눈. 목 뒤에 작은 돌기 넷, **등은 매끈하다**'),
 ('red','레드라키오','dino_red','석류빛 몸, 상아색 배, 다리 아래와 뿔은 숯빛. 위로 뻗은 뾰족한 뿔 둘. 옆구리에 굳은 땅이 갈라진 듯한 금빛 줄무늬. 꼬리 끝에 검은 가시 셋. 붉은 눈, 찌푸린 눈썹. 목 뒤에 작은 돌기 셋, **등은 매끈하다**'),
 ('yellow','옐로라키오','dino_yellow','밀빛 노란 몸, 상아색 배, 다리 아래는 흙빛. 끝이 둘로 갈라진 사슴 같은 뿔 둘. 옆구리에 흰 바람 소용돌이 무늬. 꼬리 끝은 조개처럼 펼친 부채. 호박색 눈, 찌푸린 눈썹. 목 뒤에 작은 돌기 둘, **등에 도톰한 판 넷**(앞이 크고 뒤로 갈수록 작다)')],72,
 '네 다리를 기둥처럼 딛고 선다. **목은 길고 곧게 선다**(브라키오사우루스처럼). 목의 길이와 몸집은 base 와 꼭 같다. 눈은 반쯤 내리뜬 시큰둥한 얼굴',
 ['목을 뒤로 당김','목을 크게 쳐듦','머리와 뿔로 내리침','목을 되돌리며 버팀'],
 '앞다리로 버티며 긴 목을 뒤로 활처럼 당긴다 → 한 발을 내디디며 목을 높이 쳐든다 → 긴 목을 채찍처럼 휘둘러 머리와 뿔로 앞의 땅 가까이까지 내리친다. 목이 앞으로 길게 뻗었고 꼬리는 반대로 치켜 올라간다 → 목을 되돌리며 네 발로 버틴다. 느리게 시작해서 한 번에 무겁게 친다. 세 번째 장면이 가장 크다',
 '이긴 장면은 긴 목을 하늘로 쭉 뻗고 눈을 감은 채 길게 우는 모습',
 '뿔의 모양, 꼬리 끝의 모양, 목의 돌기와 등의 판의 수는 네 마리가 서로 다르고, 한 마리 안에서는 칸마다 같다. 뒷모습에서는 목 뒤의 돌기, 넓은 등, 꼬리 끝이 보이고, brown 과 yellow 는 등의 판도 보인다. 목을 뻗거나 꼬리를 들 때 **칸 밖으로 나가지 않는다.** 넘칠 것 같으면 목과 꼬리를 더 굽힌다(몸을 줄이지 않는다)')
def T():
    s=M.T('rakio')
    def r(a,c):
        nonlocal s
        assert s.count(a)==1,a
        s=s.replace(a,c)
    r('지시서 v52-rakio','지시서 v56');r('- battle.jpg : 게임의 전투 화면. 다 그린 짐승이 이 안에 서 있게 된다. 글자와 단추는 무시한다\n','')
    r('- 등에 한 사람이 탄다. 목 뒤에서 허리까지는 앉을 수 있게 비워 둔다. 안장이나 옷, 목걸이를 걸치지 않는다.','- blue 와 red 의 등에는 판이나 가시를 새로 더하지 않는다. brown 과 yellow 의 등에는 base 에 있는 판을 그대로 그린다.\n- 사람, 안장, 옷, 목걸이를 그리지 않는다. 어깨에 돌 뭉치를 붙이지 않는다.')
    r('이 아이들을 그대로** 여러','이 아이들을 그대로**(몸집, 목의 길이, 얼굴, 뿔, 꼬리를 하나도 바꾸지 않고) 여러')
    return s
def cuts():
    a=Image.open(f'{R}/dev/art_src/v55/rakio.webp').convert('RGB')
    return [a.crop((x,y,x+460,y+460)).resize((768,768),3) for x,y in((200,12),(880,12),(200,484),(880,484))]
if __name__=='__main__':
    O=sys.argv[1];F=ImageFont.truetype(FN,22);L=M.K['rakio']
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',T());see=Image.new('RGB',(1200,300))
        for i,c in enumerate(cuts()):z.writestr(f'base/{L[1][i][0]}.png',b(c,'PNG'));see.paste(c.resize((300,300)),(i*300,0))
        g=Image.new('RGB',(1200,1890),(217,213,207));d=ImageDraw.Draw(g)
        for j,(f,lab) in enumerate((('idle',G),('attack',[s+t for s in('앞 ','뒤 ') for t in [f'{q+1} {v}' for q,v in enumerate(L[4])]]),('react',[s+t for s in('앞 ','뒤 ') for t in H]))):
            d.text((10,j*630),f+'.png',font=F,fill=(160,40,20))
            if f!='attack': s=f'{R}/ext/pets/neukdae_f/{f}.png';z.write(s,f'format/{f}.png');a=Image.open(s).convert('RGBA').resize((1200,600));g.paste(a,(0,j*630+30),a)
            for i,t in enumerate(lab):
                x,y=i%4*300,j*630+30+i//4*300;d.rectangle([x,y,x+299,y+299],outline=(120,110,100));d.text((x+10,y+6),t,font=F,fill=(40,30,20))
                if f=='attack': d.text((x+60,y+140),'오른쪽 아래를 봄' if i<4 else '왼쪽 위를 봄',font=F,fill=(120,90,60))
        z.writestr('format/guide.jpg',b(g,'JPEG',quality=90))
        for s in('dubol','dwijip','mammoth_ice','boar_brown'):
            a=Image.open(f'{R}/ext/pets/{s}/idle.png').convert('RGBA').crop((0,0,384,384)).resize((768,768),Image.NEAREST);p=Image.new('RGBA',a.size,BG+(255,));p.alpha_composite(a);z.writestr(f'style/{s}.png',b(p.convert('RGB'),'PNG'))
    see.save('/tmp/b.png');print(O,os.path.getsize(O)//1024,'KB')
    open(R+'/dev/docs/GPT요청_v56_라키오동작.md','w',encoding='utf8').write(f'''# GPT 그림 요청 v56: 라키오 네 마리의 방향과 동작 (2027-01-03)

**기다리는 중.** 모양은 사용자가 GPT 와 정했다(`dev/art_src/v55/rakio.webp`, 03:25). 긴 목과 몸집은 브라키오사우루스처럼 일부러 그렇게 한 것이다. **브라운과 옐로의 등에 있는 판도 일부러 넣었다. 사람이 탔을 때만 앉는 자리의 판을 뺀 그림을 쓴다**(사용자).

- 묶음: `python3 dev/tools/make_gptreq56.py <나올 zip>`. 그림 12장(네 마리 × 서기, 공격, 맞기)
- 펫 ID: brown `dino_brown`, blue `dino_blue`, red `dino_red`, yellow `dino_yellow`
- 이것이 오면 1번이 검사하고 이어서 부탁한다: 걷기(네 마리), 탔을 때 쓸 판 없는 그림(brown, yellow 의 서기, 걷기, 공격, 맞기)
- **다 오기 전에는 게임의 라키오를 바꾸지 않는다**

## 붙여 넣을 글

```
{P(0)}
```

## 지시서

```
{T()}```
''')
