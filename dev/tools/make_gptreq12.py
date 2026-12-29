import zipfile, io, os, glob
from PIL import Image
"""GPT 그림 요청 v12: 불의 부족 방향 잡기 9장. 참고 화면은 /tmp/v12/shots 에 먼저 찍어 둔다"""
R='/home/claude/stonewind_repo/'; X=R+'ext/'
COMMON="""너는 모바일 웹 RPG 「돌바람 부족」의 아트 디렉터다. 석기시대 원시 부족이 짐승을 길들여 함께 싸우는 게임이다.
먼저 shots 의 게임 화면과 ref 의 그림을 보고 시작한다.

[그림체]
- 2000년대 PC RPG 느낌의 고해상도 도트풍. 윤곽선은 짙은 갈색으로 또렷하게, 빛은 왼쪽 위에서. shots 의 화면과 한 게임으로 보여야 한다.
- 석기시대 세계다. 돌, 뼈, 뿔, 나무, 가죽, 털, 덩굴, 흙, 숯, 황토만 쓴다. 금속, 유리창, 현대 물건은 쓰지 않는다.
- 이 게임만의 새 디자인으로 그린다. 다른 게임, 만화, 영화의 캐릭터나 마을, 몬스터를 베끼거나 떠올리게 하는 모양은 피한다.
- 그림 안에 글자, 숫자, 로고, 워터마크, 화면 단추를 넣지 않는다.

[불의 부족은 어떤 곳인가]
- 이름은 잿불 부족, 마을은 불씨골. 잠든 화산의 둥근 분화구 안에 있다.
- 이들에게 불은 무서운 것이 아니라 따뜻한 것이다. 마을 한가운데에 한 번도 꺼진 적 없는 큰 화로 「첫 불」이 있고, 모든 집의 불은 여기서 나눠 받는다.
- 게임에 이미 있는 붉은 산(shots/2, 4)은 검붉은 바위와 용암뿐인 거친 땅이다. 불씨골은 그것과 확실히 달라야 한다: 검은 흑요석 바위, 잿빛 흙, 불꽃처럼 붉고 노란 잎의 나무, 김이 오르는 따뜻한 웅덩이, 바닥 틈의 은은한 주황 빛. 해 질 녘 화롯가처럼 포근한 느낌.
- 색: 숯검정 #2b2422, 재회색 #8c837b, 불잎 빨강 #c8452a, 불씨 주황 #f08a2c, 화로 노랑 #ffd36b, 온천 청록은 아주 조금만 #5fb3a8.

"""
SCENE="[장면 그림 규칙] 1536×1024 (또는 가장 가까운 가로 크기). 게임처럼 위에서 비스듬히 내려다본 쿼터뷰(아이소메트릭 2:1). 사람 키가 그림 높이의 7~9%쯤 되게 해서 땅과 건물이 넓게 보이게. 길, 막힌 곳, 들어가는 곳이 한눈에 읽히게.\n"
T1=COMMON+"[이번에 만들 것: 마을 불씨골의 모습 2장]\n"+SCENE+"""두 장은 같은 마을의 서로 다른 안이다. 사용자가 하나를 고른다. 분위기와 짜임이 확실히 다르게.
- concept/1a_village.png : 1안 「화로를 둘러싼 마을」. 가운데 큰 화로 「첫 불」을 둥글게 둘러싸고 집들이 모여 있다. 분화구 벽이 마을을 감싼다. 불잎 나무가 많고 포근하다.
- concept/1b_village.png : 2안 「검은 바위 계단 마을」. 흑요석 바위 층층에 집이 얹혀 있고, 돌계단과 나무다리로 이어진다. 맨 위에 「첫 불」이 봉화처럼 타오른다. 아래로 따뜻한 김이 흐른다.
두 안 모두 있어야 할 것: 족장의 집, 대장간, 상점, 쉬어 가는 집, 펫을 돌보는 우리, 들판으로 나가는 문.
"""
T2=COMMON+"[이번에 만들 것: 마을 밖 땅 3장]\n"+SCENE+"""처음 시작하는 사람이 레벨 1에서 7까지 지내는 곳이다. 무섭지 않고, 셋이 한눈에 다른 곳으로 보이게.
- concept/2a_ashfield.png : 잿빛 들. 고운 재가 덮인 부드러운 들판. 재 위로 붉은 새싹과 불잎 덤불이 돋는다. 넓고 트여 있다.
- concept/2b_emberstream.png : 불씨 개울. 폭이 좁은 느린 용암 개울과 김 오르는 웅덩이 사이로 난 길. 검은 바위 징검다리와 통나무 다리.
- concept/2c_firebreath_cave.png : 불숨 굴의 안. 숨 쉬듯 밝아졌다 어두워지는 주황 빛의 둥근 동굴. 벽에 옛 부족의 불 벽화(사냥꾼과 짐승, 손바닥 자국). 가장 안쪽에 큰 짐승이 자는 자리.
"""
T3=COMMON+"""[이번에 만들 것: 건물, 자연물, 사람 견본 3장]
- 한 장 1536×1024, 배경은 고른 연회색 #d9d5cf. 물건끼리 닿지 않게 띄워 놓는다. 바닥은 그리지 않는다. 쿼터뷰(아이소메트릭 2:1), 문은 왼쪽 아래나 오른쪽 아래를 본다.
- concept/3a_buildings.png : 건물 6개. 큰 화로 「첫 불」, 족장의 집, 대장간, 상점, 쉬어 가는 집, 마을 문. 검은 돌과 불에 그을린 나무, 짐승 가죽 지붕, 뼈 장식. 한 부족이 지은 것처럼 닮게.
- concept/3b_nature.png : 자연물 9개. 불잎 큰 나무, 불잎 어린 나무, 불잎 덤불, 흑요석 큰 바위, 흑요석 작은 바위, 빛이 새는 갈라진 돌, 김 오르는 웅덩이, 재 위의 붉은 새싹, 뼈 횃불.
- concept/3c_people.png : 부족 사람 5명이 서 있는 모습(정면에서 조금 비스듬히). 나이 든 여자 족장, 덩치 큰 대장장이, 불을 지키는 젊은이, 등짐을 멘 상인, 호기심 많은 아이. ref/people.png 의 사람들과 같은 몸 비율과 그림체. 얼굴이나 팔에 재로 그린 무늬가 있다.
"""
T4=COMMON+"""[이번에 만들 것: 처음 만나는 벗 후보 1장]
사냥꾼이 부족에서 처음 받는 어린 짐승이다. 모양 하나를 정하면 땅, 물, 불, 바람 네 부족이 같은 모양을 저마다의 빛깔과 무늬로 받는다. 그래서 네 빛깔이 모두 예뻐야 한다.
- concept/4_first_friend.png : 1536×1024, 배경은 고른 연회색 #d9d5cf. 가로 4칸, 세로 3줄로 열두 마리. 칸끼리 닿지 않게.
  줄: 첫째 줄 늑대 새끼(귀가 크고 발이 도톰하다), 둘째 줄 곰 새끼(둥글고 묵직하다), 셋째 줄 여우 새끼(꼬리가 크고 날렵하다)
  칸: 왼쪽부터 땅(갈색과 풀빛, 나이테나 잎맥 무늬), 물(파랑, 물결 무늬), 불(빨강과 주황, 불꽃 무늬), 바람(노랑과 흰색, 소용돌이 무늬)
- 색만 바꾸지 말고 빛깔마다 무늬와 털끝 모양을 다르게 한다. 몸에서 불이나 물이 뿜어 나오게 하지는 않는다. 자세와 크기, 보는 방향(왼쪽 아래를 봄)은 열두 마리가 같게.
- ref/four_colors.png 는 이 게임에서 같은 모양을 네 빛깔로 나눠 쓰는 보기다. 이 짐승들과 한 게임으로 보이게, 그러나 겹치지 않는 새 모양으로.
"""
TASKS={'1_village':T1,'2_fields':T2,'3_props_people':T3,'4_first_friend':T4}
START="""돌바람 부족 그림 작업 지시서 v12 : 불의 부족 방향 잡기

이번에는 게임에 바로 넣는 그림이 아니라, 새 땅의 느낌을 정하려고 보는 그림이다. 모두 9장이다.
너는 이 파일에 적힌 대로 처음부터 끝까지 스스로 진행한다. 중간에 확인을 받지 않는다. 애매하면 지시서와 참고 그림에 가장 맞는 쪽으로 정하고 계속한다.

[자료]
- tasks/1_village.txt ~ 4_first_friend.txt : 할 일 4묶음
- shots/ : 지금 게임 화면. ref/ : 지금 쓰는 그림

[순서]
1. tasks 를 1번부터 4번까지 차례로 한다. 한 번에 한 장씩 그린다.
2. 그릴 때마다 지시서의 색과 규칙에 맞는지 스스로 보고, 글자가 들어갔거나 그림체가 shots 와 많이 다르면 한 번만 다시 그린다.
3. 한 장을 그릴 때마다 대화에도 보여 준다. 그래야 사용자가 보면서 고를 수 있다.
4. 사용 한도 때문에 멈춰야 하면 남은 그림 이름만 한 줄로 적는다. 사용자가 "계속"이라고 하면 남은 것부터 이어서 한다.

[결과]
- stonewind_concept.zip 하나. 그 안에 concept/ 폴더와 그림 9장. 파일 이름은 tasks 에 적힌 그대로.
- 만들지 못한 것을 만들었다고 하지 않는다.
"""
def jpg(im,q=88):
    b=io.BytesIO();im.convert('RGB').save(b,'JPEG',quality=q);return b.getvalue()
def png(im):
    b=io.BytesIO();im.save(b,'PNG');return b.getvalue()
def sheet(fs,cell,cols,bg=(217,213,207)):
    n=len(fs);rows=-(-n//cols);o=Image.new('RGB',(cell*cols,cell*rows),bg)
    for i,f in enumerate(fs):
        a=f if isinstance(f,Image.Image) else Image.open(f).convert('RGBA');bb=a.getchannel('A').getbbox();a=a.crop(bb) if bb else a;a.thumbnail((cell-20,cell-20),Image.LANCZOS);o.paste(a,(i%cols*cell+(cell-a.width)//2,i//cols*cell+cell-10-a.height),a)
    return o
if __name__=='__main__':
    O='/tmp/out/stonewind_gpt_request_v12.zip';os.makedirs('/tmp/out',exist_ok=True)
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('START_HERE.txt',START)
        for k,t in TASKS.items(): z.writestr(f'tasks/{k}.txt',t)
        names={'1':'1_village','2':'2_red_mountain','3':'3_meadow','4':'4_fire_cave','5':'5_battle'}
        for f in sorted(glob.glob('/tmp/v12/shots/*.png')): z.writestr('shots/'+names[os.path.basename(f)[0]]+'.jpg',jpg(Image.open(f)))
        z.writestr('ref/people.png',png(sheet([X+f'characters/{k}/portrait.webp' for k in('hero','hero2','hero3','hero4','hero5')],400,5)))
        z.writestr('ref/four_colors.png',png(Image.open('/tmp/v12/ref/four.png')))
        z.writestr('ref/buildings_now.png',png(sheet([p for k in('b_chief','b_smith','b_store','house_hide','totem','torch') for p in glob.glob(X+f'buildings/{k}/main.*')[:1]],420,3)))
        z.writestr('ref/mood.jpg',jpg(Image.open(X+'ui/select_bg.jpg')))
    z=zipfile.ZipFile(O);print([ (i.filename,i.file_size//1024) for i in z.infolist()],os.path.getsize(O)//1024,'KB')
