"""GPT 그림 요청 v14: 늑돌이 네 빛깔의 여러 방향과 동작 12장 (전투에서 옆을 보고 있어 부자연스럽다는 사용자 말, 12-29)
쓰는 법: python3 dev/tools/make_gptreq14.py 4_first_friend.png  → /tmp/out/stonewind_gpt_request_v14.zip"""
import sys,os,io,zipfile
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))+'/ext/pets/gaegol_f/'
IDS=[('f','불','검붉은 털, 노랑·주황 불꽃 무늬. 갈기와 꼬리 끝은 불꽃 모양 털'),('e','땅','갈색 털, 연두 잎맥 무늬. 갈기와 꼬리 끝은 나뭇잎 모양 털'),('w','물','남색 털, 하늘색과 흰색 물결 무늬. 갈기와 꼬리 끝은 물결 모양 털'),('a','바람','황금색 털, 흰 소용돌이 무늬. 갈기와 꼬리는 흰 바람결 모양 털')]
T="""돌바람 부족 그림 작업 지시서 v14 : 새끼 늑대 「늑돌이」의 방향과 동작

너는 이 파일에 적힌 대로 처음부터 끝까지 스스로 진행한다. 사용자에게 고르게 하거나 확인을 받지 않는다. 애매하면 이 지시서에 가장 맞는 쪽으로 정하고 계속한다.

[무엇을 만드나]
base 폴더의 새끼 늑대 네 빛깔은 왼쪽 아래를 보는 그림 한 장씩뿐이다. 그래서 전투에서 적을 등지거나 옆을 보고 서 있어 어색하다.
같은 늑대를 여러 방향과 동작으로 그린다. 한 마리에 석 장, 모두 12장이다.

[자료]
- base/neukdae_f.png, _e, _w, _a : 늑대의 생김새, 색, 무늬의 기준. 새로 꾸미지 말고 이 아이를 그대로 돌려 그린다
- format/idle.png, attack.png, react.png : 칸 배치의 기준(다른 짐승 개구리). 칸 자리, 방향, 동작의 순서만 본다. 개구리의 생김새는 따라 하지 않는다
- format/guide.jpg : 칸마다 무엇을 그리는지 글로 적은 안내. 결과 그림에는 글자를 넣지 않는다

[네 마리]
"""+'\n'.join(f'- neukdae_{k} {n} : {d}' for k,n,d in IDS)+"""

[칸마다 그릴 것] 모든 장은 가로 4칸, 세로 2칸
- idle.png (서 있기, 여덟 방향)
  윗줄: 왼쪽 아래를 봄(base 와 같음), 정면, 오른쪽 아래를 봄, 오른쪽 옆
  아랫줄: 왼쪽 옆, 왼쪽 위를 봄(뒷모습), 완전한 뒷모습, 오른쪽 위를 봄(뒷모습)
- attack.png (물기 공격, 네 장면)
  윗줄은 오른쪽 아래를 보는 앞모습, 아랫줄은 왼쪽 위를 보는 뒷모습
  장면: 몸을 낮춰 웅크림 → 뛰어오름 → 앞으로 뻗어 물기 → 내려앉음
- react.png
  윗줄은 오른쪽 아래를 보는 앞모습, 아랫줄은 왼쪽 위를 보는 뒷모습
  장면: 맞아서 움찔 → 뒤로 넘어짐 → 엎드려 쓰러짐 → 이겨서 고개를 들고 신나게 짖음
가장 중요한 칸은 「왼쪽 위를 보는 뒷모습」이다. 우리 편은 늘 왼쪽 위의 적을 보고 싸운다. 등, 뒤통수, 귀의 뒷면, 꼬리가 보이고 얼굴은 볼 끝만 살짝 보여야 한다.

[그림 규칙]
- 석 장, 스물네 칸이 모두 같은 한 마리여야 한다. 몸 크기, 머리와 몸의 비율, 귀, 갈기, 꼬리, 무늬의 자리와 색이 칸마다 같다. 뒷모습의 무늬도 앞모습과 이어진다.
- 짐승이다. 갈기와 꼬리의 털 모양에만 원소 느낌이 있다. 몸에서 불, 물, 빛이 뿜어 나오게 하지 않는다. 옷, 갑옷, 목걸이를 더하지 않는다.
- 그림체는 base 와 같은 고해상도 도트풍. 윤곽선은 짙은 갈색으로 또렷하게, 빛은 왼쪽 위에서. 다른 게임이나 만화의 캐릭터를 떠올리게 하지 않는다.
- 뒤집기로 때우지 않는다. 왼쪽과 오른쪽은 빛이 왼쪽 위에서 오게 따로 그린다.

[파일 규칙]
- 모든 장 PNG 32비트 1536×768 = 384×384 칸이 가로 4, 세로 2. 배경은 완전 투명(알파 0). 체크무늬, 흰 배경, 글자, 칸 선, 워터마크, 땅 그림자를 넣지 않는다.
- 발 자리는 칸의 가로 50%, 세로 85%. 서 있을 때 몸 높이(귀 끝까지)는 칸의 60%쯤. 칸 밖으로 넘치지 않는다.

[순서]
1. neukdae_f (불) → neukdae_e (땅) → neukdae_w (물) → neukdae_a (바람). 불을 가장 먼저 끝낸다.
2. 한 마리의 idle 을 먼저 끝내고, 그 그림과 base 를 함께 참고해 attack, react 를 그린다. 이미지 생성으로 그린다. 색 필터나 코드로 색만 바꾸지 않는다.
3. 파이썬으로 칸을 맞춰 1536×768 로 만들고 배경을 투명하게 한다. 크기, 방향, 발 자리, 넘침을 검사하고 틀린 것만 다시 만든다.
4. 한 마리가 끝날 때마다 대화에도 보여 준다. "계속할까요?"라고 묻지 않는다.
5. 사용 한도 때문에 멈춰야 하면 석 장이 다 끝난 늑대만 ZIP 으로 주고 남은 이름을 한 줄로 적는다. 사용자가 "계속"이라고 하면 남은 것부터 이어서 하고, 먼저 만든 것까지 합친 ZIP 을 준다.

[결과]
- stonewind_art.zip 하나. 그 안에 pets/neukdae_f/idle.png, attack.png, react.png 처럼 네 마리의 폴더.
- 만들지 않은 것을 만들었다고 하지 않는다.
"""
G=[['왼쪽 아래','정면','오른쪽 아래','오른쪽 옆','왼쪽 옆','왼쪽 위 (뒷모습)','뒷모습','오른쪽 위 (뒷모습)'],['앞 1 웅크림','앞 2 뛰어오름','앞 3 물기','앞 4 내려앉음','뒤 1 웅크림','뒤 2 뛰어오름','뒤 3 물기','뒤 4 내려앉음'],['앞 맞음','앞 넘어짐','앞 쓰러짐','앞 이김','뒤 맞음','뒤 넘어짐','뒤 쓰러짐','뒤 이김']]
def b(im,f,**k): o=io.BytesIO();im.save(o,f,**k);return o.getvalue()
if __name__=='__main__':
    os.makedirs('/tmp/out',exist_ok=True);O='/tmp/out/stonewind_gpt_request_v14.zip';c=Image.open(sys.argv[1]).convert('RGB');F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',22)
    X={'e':(40,8,400,330),'w':(418,8,778,330),'f':(796,8,1156,330),'a':(1160,8,1520,330)};g=Image.new('RGB',(1200,1890),(217,213,207));d=ImageDraw.Draw(g)
    for j,f in enumerate(('idle','attack','react')):
        a=Image.open(R+f+'.png').convert('RGBA').resize((1200,600));g.paste(a,(0,j*630+30),a);d.text((10,j*630+2),f+'.png',font=F,fill=(160,40,20))
        for i,t in enumerate(G[j]): x,y=i%4*300,j*630+30+i//4*300;d.rectangle([x,y,x+299,y+299],outline=(120,110,100));d.text((x+10,y+6),t,font=F,fill=(40,30,20))
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('START_HERE.txt',T)
        for k,_,_ in IDS: im=c.crop(X[k]);z.writestr(f'base/neukdae_{k}.png',b(im.resize((im.width*2,im.height*2),Image.LANCZOS),'PNG'))
        for f in('idle','attack','react'): z.write(R+f+'.png',f'format/{f}.png')
        z.writestr('format/guide.jpg',b(g,'JPEG',quality=90))
    g.save('/tmp/sw/g.png');print(os.path.getsize(O)//1024,'KB',zipfile.ZipFile(O).namelist());open('/tmp/out/v14.txt','w').write(T)
