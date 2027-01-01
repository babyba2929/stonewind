"""땅은 초록, 바람은 노랑으로 (2027-01-01 사용자, 할 일 0-26). 그림의 모양과 밝기는 그대로 두고 잎, 풀, 깃, 원소 그림의 빛깔만 옮긴다. GPT 없이 한다.
쓰는 법: python3 dev/tools/art_v42/recolor.py .        (저장소 맨 위에서 **한 번만**. 이미 바꿨으면 스스로 멈춘다)
  그다음 dev/build.sh, 굽기: python3 dev/serve.py & node dev/tools/bake_ext.js http://localhost:8790/ .   (150장쯤, 2분)
바꾸는 것: ext 의 ea_* ai_* (건물, 물건, 사람), 바닥 ea_leaf ea_moss ai_grass ai_grass2, 원소 그림과 효과와 진화석, ext/ui/wall 의 땅과 바람, 지도의 작은 땅 그림, 코드의 빛깔
바람: 옥빛만 골라 금빛으로. 돌, 뼈, 밧줄, 살빛, 나무는 그대로
땅: 금빛 잎만 골라 초록으로. 나무 기둥과 빛깔이 이어져 있어 잎이 모인 자리를 LEAFY 에 적어 두었다
직접 넣은 18종은 건드리지 않는다. 펫도 건드리지 않는다(땅 펫은 이미 초록 잎, 바람 펫은 이미 금빛이다)"""
import sys,os,re,glob
import numpy as np,cv2
from PIL import Image
GOLD=[(0,(38,22,6)),(.16,(94,54,14)),(.34,(164,108,24)),(.52,(222,166,42)),(.70,(248,206,80)),(.86,(254,231,146)),(1,(255,251,230))]
LEAF=[(0,(12,24,10)),(.16,(26,56,22)),(.34,(48,98,34)),(.52,(88,148,46)),(.70,(138,190,70)),(.86,(190,222,118)),(1,(246,252,214))]
def grad(t,G):
    x=[g[0] for g in G];return np.stack([np.interp(t,x,[g[1][c] for g in G]) for c in range(3)],-1)
def hsv(a):
    mx=a.max(-1);mn=a.min(-1);d=mx-mn;r,g,b=a[...,0],a[...,1],a[...,2];e=d+1e-6
    h=np.where(mx==r,((g-b)/e)%6,np.where(mx==g,(b-r)/e+2,(r-g)/e+4))*60;return h,d/(mx+1e-6),mx/255
ss=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
def wind(a,name=''):
    if name in KEEPW: return a
    lo,hi=(.24,.38) if name.startswith(('ai_ak_hole','ai_ak_rock','ai_wp_trough','ai_wp_barrel')) else (.05,.20)
    h,s,v=hsv(a);w=ss(h,92,118)*(1-ss(h,196,214))*ss(s,lo,hi);y=(a@[.30,.59,.11])/255
    # 금빛은 같은 밝기의 옥빛보다 어두워 보이니 조금 올린다
    t=np.clip(y**.92,0,1);n=grad(t,GOLD);k=np.clip(s/.45,0,1)[...,None];n=n*k+(y*255)[...,None]*np.array([1.03,1.0,.90])*(1-k);return np.clip(a*(1-w[...,None])+n*w[...,None],0,255)
# 잎이 모여 있는 자리 (그림의 점). 이 안에서는 그늘진 갈색 잎까지 바꾼다. 나무 기둥은 더 붉어서 남는다
B=lambda *q:[[(a,b),(c,b),(c,d),(a,d)] for a,b,c,d in q]
LEAFY={
'ea_bigtree':[[(25,300),(25,140),(75,85),(150,38),(330,12),(480,18),(610,70),(695,145),(705,250),(640,300),(560,300),(540,260),(620,230),(600,175),(540,140),(480,160),(440,150),(390,130),(330,140),(270,180),(190,150),(150,170),(185,215),(160,310),(90,310)]]+B((150,175,205,225),(85,460,160,520),(300,470,370,530),(580,450,640,500),(405,455,460,500)),
'ea_chief':[[(112,335),(185,215),(300,165),(365,125),(400,118),(470,165),(545,215),(612,338),(560,318),(495,268),(472,318),(430,275),(392,235),(350,280),(232,318),(170,335)]]+B((205,22,345,158),(495,12,718,190),(155,305,245,395),(155,395,215,470),(500,300,575,390),(530,390,585,465),(245,420,290,515),(365,440,400,520)),
'ea_gate':B((165,45,285,112),(245,15,325,78),(405,28,520,100),(80,118,185,210),(50,250,152,345),(22,295,85,385),(530,170,618,265),(490,95,548,152),(120,348,198,405),(250,280,298,392),(375,305,425,388),(500,345,592,402),(590,285,645,382),(225,195,245,300)),
'ea_inn':[[(112,245),(148,160),(230,108),(350,72),(395,45),(440,88),(540,118),(602,200),(608,250),(560,205),(505,220),(425,145),(335,155),(248,215),(180,190)]]+B((200,18,312,98),(488,18,578,102),(140,205,200,330),(528,200,590,330),(62,300,155,405),(565,292,652,425),(355,398,430,498),(482,415,530,485)),
'ea_pen':[[(248,175),(288,108),(350,82),(450,58),(500,78),(600,128),(650,138),(688,245),(640,215),(602,185),(585,245),(520,175),(400,195),(330,190)]]+B((295,18,372,92),(565,62,672,148),(80,312,125,440),(218,372,290,480),(385,402,440,490),(615,345,702,442),(510,432,545,480)),
'ea_smith':[[(142,255),(178,168),(280,118),(400,68),(430,45),(460,88),(560,118),(642,200),(645,250),(590,205),(532,245),(440,148),(380,172),(265,218),(228,195)]]+B((210,18,322,112),(528,18,622,108),(165,208,210,340),(560,205,625,360),(90,292,182,400),(602,288,682,412),(385,402,472,498),(508,398,562,482)),
'ea_store':[[(158,255),(192,165),(290,118),(420,68),(445,38),(480,88),(590,128),(672,200),(678,255),(612,205),(562,245),(470,138),(400,166),(285,212),(248,190)]]+B((240,18,355,108),(545,28,652,112),(190,212,245,350),(595,205,655,350),(120,312,205,408),(640,312,738,412),(398,392,470,492),(518,402,565,492)),
'ea_tunnel':B((225,18,338,112),(340,12,462,70),(438,42,548,112),(118,88,242,192),(50,238,162,322),(22,288,80,352),(292,95,392,182),(488,108,612,188),(538,192,662,272),(482,258,562,306),(332,368,402,422)),
'ea_tree':[[(0,0),(416,0),(416,175),(330,205),(300,165),(250,180),(210,160),(160,180),(120,165),(80,200),(0,195)]]+B((0,255,75,330),(290,300,416,367),(355,240,416,300),(190,270,225,340)),
'ea_sapling':[[(0,0),(474,0),(474,1000),(0,1000)]],'ea_bush':[[(0,0),(474,0),(474,293),(0,293)]],'ea_root':B((180,0,350,45),(0,190,528,257)),
'ea_lamp':B((0,200,301,312)),'ea_mush':B((0,215,278,324)),'ea_mushes':B((0,120,289,245)),'ea_rock':B((0,60,301,190)),'ea_acorn':B((0,170,75,272),(190,150,297,272)),
}
# 빛깔을 바꾸지 않는 것: 씨앗, 도토리 바구니, 흙과 나무와 뿌리로 된 물건
KEEPW={'ai_ar_sprout','ai_wp_pine','ai_wp_hut','ai_wp_pear'} # 새싹과 소나무, 배나무는 초록 그대로
KEEP={'ea_es_first','ea_es_prop','ea_es_prop2','ea_es_planks','ea_es_mark','ea_ek_rake','ea_ek_knot','ea_ek_dish','ea_ek_ash','ea_eh_mud'}
def earth(a,al,name='',flat=False):
    h,s,v=hsv(a);y=(a@[.30,.59,.11])/255;H,W=h.shape
    if flat: w=ss(h,14,24)*(1-ss(h,66,80))*ss(s,.18,.34)
    elif name in KEEP: return a
    else:
        olive=ss(h,41,48)*(1-ss(h,80,100))*ss(s,.30,.45);w=olive
        if name.startswith('ea_el_'): w=np.maximum(w,ss(h,33,38)*(1-ss(h,80,100))*ss(s,.55,.68))
        if name in LEAFY:
            m=np.zeros((H,W),np.uint8);
            for p in LEAFY[name]:cv2.fillPoly(m,[np.array(p,np.int32)],255)
            m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),2);w=np.maximum(w,m*ss(h,26,32)*(1-ss(h,80,100))*(ss(s,.46,.58) if name in('ea_mush','ea_mushes') else ss(s,.24,.40)))
            if name in('ea_mush','ea_mushes','ea_lamp'): w=w*m*(1-ss(v,.86,.95)*(1-ss(s,.5,.7)))
            if name=='ea_bush':w=w*(1-ss(h,40,43)*ss(v,.82,.92)*ss(s,.5,.62))
        elif name.startswith('npc'):
            w=np.maximum(w,ss(h,32,37)*(1-ss(h,80,100))*ss(s,.34,.48))
    n=grad(np.clip(y,0,1),LEAF);return np.clip(a*(1-w[...,None])+n*w[...,None],0,255)
def run(f,kind,**k):
    im=Image.open(f);k.setdefault('name',('npc' if '/npcs/' in f else '')+f.split('/')[-2]);A=np.asarray(im.convert('RGBA')).astype(np.float32);a=A[...,:3];o=wind(a,k['name']) if kind=='w' else earth(a,A[...,3],**k);return Image.fromarray(np.dstack([o,A[...,3]]).round().astype('uint8'),'RGBA')
def ui(a,al,kind,f):
    """원소 그림, 효과, 창 꾸밈"""
    h,s,v=hsv(a);y=(a@[.30,.59,.11])/255
    if kind=='w':
        w=ss(h,62,84)*(1-ss(h,200,216))*ss(s,.05,.18) if 'stage_' not in f else ss(h,54,70)*(1-ss(h,230,250))*ss(s,.01,.05)
        if 'fx2_' in f: n=grad(np.clip(y*.98,0,1),GOLD)
        elif 'mark_' in f or 'tab_' in f or 'pet_' in f: n=grad(np.clip(y*1.12+.06,0,1),[(0,(70,40,6)),(.3,(150,98,10)),(.5,(206,146,22)),(.75,(238,190,70)),(1,(255,244,206))])
        elif 'stage_' in f: n=grad(np.clip(y,0,1),[(0,(90,60,10)),(.5,(190,140,40)),(.72,(226,184,92)),(.85,(242,212,150)),(1,(255,246,224))])
        else: n=grad(np.clip(y**.92,0,1),GOLD)
    else:
        w=(1-ss(h,62,80))*ss(s,.16,.34)+ss(h,300,335)*ss(s,.16,.34);w=np.clip(w,0,1)
        if 'stage_' in f: # 바탕은 모래빛 그대로, 진하게 그은 선만
            w=w*ss(s,.44,.56)
        n=grad(np.clip(y,0,1),LEAF)
        if 'mark_' in f or 'tab_' in f or 'pet_' in f: n=grad(np.clip(y,0,1),[(0,(20,44,16)),(.3,(58,104,34)),(.5,(84,138,46)),(.75,(140,190,84)),(1,(240,250,214))])
    return np.clip(a*(1-w[...,None])+n*w[...,None],0,255)
def runui(f):
    A=np.asarray(Image.open(f).convert('RGBA')).astype(np.float32);b=f.split('/')[-1];k='w' if 'wind' in b else 'e';return Image.fromarray(np.dstack([ui(A[...,:3],A[...,3],k,b),A[...,3]]).round().astype('uint8'),'RGBA')
def isle(f):
    """세계 지도에 그려 둔 작은 땅 그림"""
    A=np.asarray(Image.open(f).convert('RGBA')).astype(np.float32);a=A[...,:3]
    if 'wind_' in f.split('/')[-1]: o=wind(a)
    else:
        h,s,v=hsv(a);w=ss(h,32,38)*(1-ss(h,80,100))*ss(s,.30,.44);n=grad(np.clip((a@[.30,.59,.11])/255,0,1),LEAF);o=a*(1-w[...,None])+n*w[...,None]
    return Image.fromarray(np.dstack([np.clip(o,0,255),A[...,3]]).round().astype('uint8'),'RGBA')
if __name__=='__main__':
    R=sys.argv[1].rstrip('/')+'/';n=0
    _h,_s,_=hsv(np.asarray(Image.open(R+'ext/environment/ai_tree/main.png').convert('RGB')).astype(np.float32))
    if ((_h>140)&(_h<180)&(_s>.3)).mean()<.01: sys.exit('이미 바뀌어 있다')
    def put(im,f):
        global n
        o=Image.open(f);mode=o.mode;e=f.rsplit('.',1)[1]
        if e=='jpg':im.convert('RGB').save(f,quality=92)
        elif e=='webp':im.save(f,quality=92,method=6)
        else:im.save(f,optimize=True)
        n+=1
    for k,c in(('ea','e'),('ai','w')):
        for f in sorted(glob.glob(R+f'ext/buildings/{k}_*/*.png')+glob.glob(R+f'ext/environment/{k}_*/*.png')+glob.glob(R+f'ext/npcs/{k}_*/*.png')):put(run(f,c),f)
    for f in('ea_leaf','ea_moss'):put(run(R+f'ext/textures/{f}.jpg','e',flat=True),R+f'ext/textures/{f}.jpg')
    for f in('ai_grass','ai_grass2'):put(run(R+f'ext/textures/{f}.jpg','w'),R+f'ext/textures/{f}.jpg')
    for f in['assets/ui/el_%s.png','ext/ui/mat_e_%s.png','ext/ui/fx_el_%s.png','ext/ui/fx2_%s.webp']+['ext/ui/wall/'+x for x in('i_el_%s.webp','mark_%s_a.webp','mark_%s_b.webp','tab_%s.webp','pet_%s.webp','stage_%s.webp')]:
        for e in('earth','wind'):put(runui(R+f%e),R+f%e)
    for e in('earth','wind'):put(isle(R+f'assets/maps/{e}_land.webp'),R+f'assets/maps/{e}_land.webp')
    # 코드의 빛깔
    def col(x,c):
        a=np.array([[[int(x[i:i+2],16) for i in(1,3,5)]]],np.float32)
        if c=='w':o=wind(a)
        else:
            h,s,v=hsv(a);w=ss(h,37,42)*(1-ss(h,80,100))*ss(s,.30,.44);y=(a@[.30,.59,.11])/255;o=a*(1-w[...,None])+grad(y,LEAF)*w[...,None]
        return '#%02x%02x%02x'%tuple(int(round(float(q))) for q in o[0,0])
    def code(f,c):
        s=open(f,encoding='utf8').read();M={}
        def r(m):
            n=col(m.group(0),c)
            if n!=m.group(0).lower():M[m.group(0)]=n
            return n if n!=m.group(0).lower() else m.group(0)
        s=re.sub(r'#[0-9a-fA-F]{6}\b',r,s);open(f,'w',encoding='utf8').write(s);print(os.path.basename(f),' '.join(f'{a}>{b}' for a,b in M.items()))
    for f in('v38_earth','v38_earth2','v38_earth3','v38_eland','v38_band'):code(R+f'dev/src/patches/{f}.js','e')
    for f in('v38_wind','v38_wind2','v38_wind3','v38_wland','v38_pass'):code(R+f'dev/src/patches/{f}.js','w')


    # 원소의 네 빛깔을 모아 둔 자리
    M=[('v38_pwin.js',"EA4C=['#8a6a34','#2f78b8','#b8432a','#2f9486']","EA4C=['#3f8a34','#2f78b8','#b8432a','#c08a1c']"),
    ('index_before_apply9.html',"땅:['#9a7a4a','#d9c08a']","땅:['#4f8a34','#b6dc7c']"),('index_before_apply9.html',"바람:['#3fa07c','#d8ffd0']","바람:['#d69a24','#fff0b4']"),
    ('v38_juice.js',"땅:['#d9c08a','#8a6a3c']","땅:['#b6dc7c','#4f8a34']"),('v38_juice.js',"바람:['#e4ffd8','#5fc08a']","바람:['#fff3c4','#e8b53c']"),
    ('v38_magic.js',"earth:'#e8b45a'","earth:'#8fd05a'"),('v38_magic.js',"wind:'#86f0b4'","wind:'#ffdc6a'"),
    ('v38_over.js',"땅:['#ffdca0','#5a3210','#e8a850']","땅:['#d6f2a0','#1e4a18','#7cc04a']"),('v38_over.js',"바람:['#b6f8d0','#0f4a34','#6fe0a4']","바람:['#fff0b0','#5a3a06','#f2c64a']"),
    ('v38_earth.js',"glow:'255,214,120'","glow:'190,240,130'"),('v38_wind.js',"glow:'170,255,224'","glow:'255,226,140'"),('v38_wind.js',"150,226,212,.85","250,216,120,.85"),
    ('v38_wall.js',"[data-el=wind]{--c:#12705c}","[data-el=wind]{--c:#8f6206}[data-el=earth]{--c:#2f6a24}")]
    for f,x,y in M:
        q=R+'dev/src/patches/'+f;s=open(q,encoding='utf8').read();assert s.count(x)==1,(f,x,s.count(x));open(q,'w',encoding='utf8').write(s.replace(x,y))
    print('그림',n,'장과 코드의 빛깔을 바꿨다. 이제 build, bake_ext 를 돌린다')
