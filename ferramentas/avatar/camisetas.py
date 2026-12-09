import cv2, numpy as np, sys, os, glob
from PIL import Image
# Gera as camisetas dos colégios a partir das poses do professor (camiseta Xadrez Express).
# Uso: python3 ferramentas/avatar/camisetas.py unus   (ou arena, prevest, agostiniano)
# Precisa de: pip install opencv-python-headless pillow numpy
AQUI=os.path.dirname(os.path.abspath(__file__))
AV=os.path.join(AQUI,'..','..','sistema','aulas','avatar')+'/'
LG=os.path.join(AQUI,'logos')+'/'

def masks(rgba):
    bgr=cv2.cvtColor(rgba[:,:,:3],cv2.COLOR_RGB2BGR); hsv=cv2.cvtColor(bgr,cv2.COLOR_BGR2HSV)
    H,S,V=hsv[:,:,0].astype(int),hsv[:,:,1].astype(int),hsv[:,:,2].astype(int)
    a=rgba[:,:,3]>40
    navy=a&(H>=100)&(H<=135)&(S>45)&(V<150)
    nb=cv2.morphologyEx(navy.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    navy=navy&(cv2.dilate(nb,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))>0)
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31))
    hull=cv2.morphologyEx(navy.astype(np.uint8)*255,cv2.MORPH_CLOSE,k)
    # a camiseta encosta na borda de baixo: fecha a borda para o logo cortado entrar
    rows=np.where(navy.any(1))[0]
    if len(rows):
        yb=rows.max(); xs=np.where(navy[max(0,yb-25):yb+1].any(0))[0]
        hull[max(0,yb-3):yb+1,xs.min():xs.max()+1]=255
    # preenche buracos
    cnts,_=cv2.findContours(hull,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    hullf=np.zeros_like(hull); cv2.drawContours(hullf,cnts,-1,255,-1)
    hullf=(hullf>0)&a
    # parte de baixo: entre a primeira e a última casa azul de cada linha (as mãos não fecham o contorno)
    ys=np.where(navy)[0]
    if len(ys):
        yc=int(np.mean(ys))
        for y in range(yc,navy.shape[0]):
            xs=np.where(navy[y])[0]
            if len(xs)>1: hullf[y,xs.min():xs.max()+1]|=a[y,xs.min():xs.max()+1]
    yellow=(H>=18)&(H<=38)&(S>110)&(V>60)
    white=(S<60)&(V>165)
    skin=(H>=3)&(H<=17)&(S>50)&(S<215)&(V>70)
    # pedacinhos "cor de pele" dentro da camiseta são do logo (o foguete laranja), não mãos
    ns,labs,sts,_=cv2.connectedComponentsWithStats(skin.astype(np.uint8),8)
    grande=np.isin(labs,[i for i in range(1,ns) if sts[i,4]>=900])
    pertoG=cv2.dilate(grande.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))>0
    for i in range(1,ns):
        if sts[i,4]<900:
            m=labs==i
            if hullf[m].mean()>0.8 and not pertoG[m].any(): skin[m]=False
    pele=cv2.dilate(grande.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))>0
    # logo: amarelo e branco dentro da camiseta, longe do rosto
    cand=(yellow|white)&hullf
    n,lab,st,_=cv2.connectedComponentsWithStats(cand.astype(np.uint8),8)
    keep=np.zeros_like(cand)
    for i in range(1,n):
        if st[i,4]>=6:
            m=lab==i
            # brilho da mão (unhas, reflexo) não é logo
            if pele[m].mean()>0.5: continue
            keep|=m
    k2=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17))
    blob=cv2.morphologyEx(keep.astype(np.uint8)*255,cv2.MORPH_CLOSE,k2)
    blob=cv2.dilate(blob,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))
    # maior grupo (o logo); junta grupos próximos
    n,lab,st,_=cv2.connectedComponentsWithStats(blob,8)
    if n<=1: return navy,hullf,np.zeros_like(navy),skin,np.zeros_like(navy)
    big=1+np.argmax(st[1:,4]); x,y,w,h=st[big,:4]
    logo=np.zeros_like(navy)
    for i in range(1,n):
        xi,yi,wi,hi,ar=st[i]
        if ar>=0.03*st[big,4] and xi<x+w+110 and xi+wi>x-110 and yi<y+h+110 and yi+hi>y-110: logo|=lab==i
    core=logo&hullf
    # pedaços amarelos do logo que ficaram fora do contorno (embaixo dos braços)
    ya=((yellow|white)&a&~skin).astype(np.uint8)
    borda=cv2.dilate((~a).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))>0
    nw,labw=cv2.connectedComponents(ya,8)
    toca=np.unique(labw[borda&(ya>0)])
    ya[np.isin(labw,toca[toca>0])]=0
    ya=cv2.morphologyEx(ya,cv2.MORPH_CLOSE,k2)
    ys0=np.where(navy.any(1))[0]; topo=ys0.min() if len(ys0) else 0
    n2,lab2,st2,_=cv2.connectedComponentsWithStats(ya,8)
    cy0,cy1,cx0,cx1=y,y+h,x,x+w
    for i in range(1,n2):
        xi,yi,wi,hi,ar=st2[i]
        if ar>=0.05*st[big,4] and yi>topo and xi<cx1+60 and xi+wi>cx0-60 and yi<cy1+90 and yi+hi>cy0-20: logo|=lab2==i
    zona=cv2.dilate(logo.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(23,23)))>0
    perto=cv2.dilate(skin.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))>0
    escuro=V<70
    logo=zona&(hullf|(logo>0))&a&~skin&~(escuro&perto)&~navy | (logo&~skin)
    rim=(cv2.dilate(hullf.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))>0)&a&(H>=125)&(H<=172)&(S>40)&~skin
    navy=navy|rim
    return navy,hullf,logo,skin,core

def load_logo(name):
    if name=='unus':
        im=np.array(Image.open(LG+'unus.webp').convert('RGBA'))
    elif name=='arena':
        im=np.array(Image.open(LG+'arena.jpg').convert('RGBA'))
        rgb=im[:,:,:3].astype(int); mx=rgb.max(2)
        im[:,:,3]=np.clip((mx-28)*6,0,255).astype(np.uint8)
        gray=(rgb.max(2)-rgb.min(2))<40
        im[gray,:3]=[238,242,244]
        im[:,:,3]=np.where(gray,np.clip((mx-30)*5,0,255),im[:,:,3]).astype(np.uint8)
    elif name=='prevest':
        im=np.array(Image.open(LG+'prevest.jpg').convert('RGBA'))
        h,w=im.shape[:2]; yy,xx=np.mgrid[:h,:w]; cy,cx,r=h*0.5,w*0.5,min(h,w)*0.465
        d=np.sqrt((yy-cy)**2+(xx-cx)**2); circ=np.clip((r-d)*3,0,255)
        rgb=im[:,:,:3].astype(float); bg=np.median(rgb[(d<r*0.8)&(d>r*0.55)],axis=0)
        dist=np.sqrt(((rgb-bg)**2).sum(2)); im[:,:,3]=np.minimum(circ,np.clip((dist-30)*4,0,255)).astype(np.uint8)
    elif name=='agostiniano':
        im=np.array(Image.open(LG+'agostiniano.png').convert('RGBA'))
        rgb=im[:,:,:3].astype(int); mn=rgb.min(2)
        im[:,:,3]=np.minimum(im[:,:,3],np.clip((250-mn)*5,0,255)).astype(np.uint8)
    a=im[:,:,3]>10; ys,xs=np.where(a); im=im[ys.min():ys.max()+1,xs.min():xs.max()+1]
    return im

def recolor(rgba,navy,hullf,logo,skin,target):
    out=rgba.copy().astype(float)
    rgb=rgba[:,:,:3].astype(float)
    L=rgb.mean(2)
    shirt=(navy|logo)
    ref=np.median(L[navy]) if navy.any() else 40
    s=L/ref
    # tecido onde era logo: sombreamento médio da vizinhança
    if logo.any():
        sl=s.copy(); sl[~navy]=0; wgt=navy.astype(float)
        bl=cv2.GaussianBlur(sl,(0,0),12); bw=cv2.GaussianBlur(wgt,(0,0),12)+1e-6
        s=np.where(logo,bl/bw,s)
    t=np.array(target,float)
    lum=t.mean()
    # cores claras: o sombreamento escurece menos
    gamma=0.55 if lum>170 else 1.0
    f=np.clip(s,0,2.2)**gamma
    new=np.clip(t[None,None,:]*f[:,:,None],0,255)
    # borda suave
    m=cv2.GaussianBlur(shirt.astype(np.float32),(0,0),0.8)
    m=np.maximum(m,shirt)
    out[:,:,:3]=rgb*(1-m[:,:,None])+new*m[:,:,None]
    return out.astype(np.uint8),shirt

def poe_logo(out,logo,skin,hullf,lg,escala=0.95):
    ys,xs=np.where(logo if logo.any() else logo)
    if len(xs)==0: return out
    x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
    bw,bh=x1-x0+1,y1-y0+1; cx,cy=(x0+x1)/2,(y0+y1)/2
    lh,lw=lg.shape[:2]
    sc=min(bw*escala/lw,bh*1.25/lh) if lw/lh>1.6 else min(bw*0.8/lw,bh*1.15/lh)
    nw,nh=max(1,int(lw*sc)),max(1,int(lh*sc))
    small=np.array(Image.fromarray(lg).resize((nw,nh),Image.LANCZOS))
    X0,Y0=int(cx-nw/2),int(cy-nh/2)
    H,W=out.shape[:2]
    for yy in range(nh):
        Y=Y0+yy
        if Y<0 or Y>=H: continue
        xa=max(0,X0); xb=min(W,X0+nw)
        if xb<=xa: continue
        seg=small[yy,xa-X0:xb-X0].astype(float); al=seg[:,3:4]/255
        ok=(hullf[Y,xa:xb]&~skin[Y,xa:xb])[:,None]
        al=al*ok
        out[Y,xa:xb,:3]=(out[Y,xa:xb,:3]*(1-al)+seg[:,:3]*al).astype(np.uint8)
    return out

CAMISAS={'unus':(246,246,248),'arena':(38,44,48),'prevest':(76,40,150),'agostiniano':(205,224,245)}
if __name__=='__main__':
    nome=sys.argv[1]; poses=sys.argv[2:] or [os.path.basename(f)[:-5] for f in sorted(glob.glob(AV+'*.webp'))]
    lg=load_logo(nome); dst=os.environ.get('DST',AV+nome)
    os.makedirs(dst,exist_ok=True)
    for p in poses:
        rgba=np.array(Image.open(AV+p+'.webp').convert('RGBA'))
        navy,hullf,logo,skin,core=masks(rgba)
        out,shirt=recolor(rgba,navy,hullf,logo,skin,CAMISAS[nome])
        out=poe_logo(out,core,skin,hullf|logo,lg)
        Image.fromarray(out).save(dst+'/'+p+'.webp',quality=88)
