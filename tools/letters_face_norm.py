# 頭頂〜あごの長さ・頭頂の位置・顔の中心を4人でそろえる（拡大縮小と位置だけ。顔は変えない）
from PIL import Image, ImageDraw
import numpy as np, cv2
S=400
# 元画像720px上の 頭頂y, あごy, 顔の中心x, 微調整倍率
P={'nozaki':(62,410,364,1.02,0),'haraguchi':(82,410,374,.985,2),'watanabe':(69,366,358,.97,-3),'shikami':(78,360,371,.965,0)}
TOP,H=26,262
out=[]
for n,(t,c,x,k,dy) in P.items():
    i=Image.open(f'src/{n}.png').convert('RGBA')
    s=H*k/(c-t); chin=TOP+H+(k-1)*H/2+dy
    # 出力(X,Y)→元
    # 切り抜きの縁に残った水色のにじみを、すぐ内側の色に置き換える
    q=np.array(i); al=q[...,3]
    e=cv2.erode((al>200).astype('uint8'),np.ones((3,3),np.uint8),iterations=4)
    rgb=q[...,:3].astype(int); cast=(rgb[...,2]-rgb[...,0]>6)
    good=((e>0)&(rgb[...,2]-rgb[...,0]<=6)).astype('uint8')
    _,lab=cv2.distanceTransformWithLabels(1-good,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    ys,xs=np.where(good>0); m=np.zeros((lab.max()+1,2),int); m[lab[ys,xs]]=np.c_[ys,xs]
    src=m[lab]; fix=(e==0)&(al>0)&cast
    q[...,:3][fix]=q[src[...,0],src[...,1],:3][fix]
    i=Image.fromarray(q,'RGBA')
    a=np.array(i).astype('float32');a[...,:3]*=a[...,3:]/255
    pm=Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA')
    w=S/s; x0=x-w/2; y0=c-chin/s
    o=pm.transform((S*2,S*2),Image.AFFINE,(w/S/2,0,x0,0,w/S/2,y0),Image.BICUBIC).resize((S,S),Image.LANCZOS)
    b=np.array(o).astype('float32');al=b[...,3:];b[...,:3]=np.where(al>0,b[...,:3]*255/np.maximum(al,1),0)
    o=Image.fromarray(b.clip(0,255).astype('uint8'),'RGBA')
    m=np.array(o)[...,3]>128; r=np.where(m.any(1))[0]; cc=np.where(m.any(0))[0]
    print(n,'scale %.3f'%s,'rows',r[0],r[-1],'cols',cc[0],cc[-1],'bottom',np.where(m[-1])[0][[0,-1]])
    o.save(f'new/cut_{n}_1228.webp',quality=88,method=6); out.append(o)
sh=Image.new('RGB',(1600,400),(200,220,241))
for k,o in enumerate(out): sh.paste(o,(k*400,0),o)
d=ImageDraw.Draw(sh)
for y in (26,157,288): d.line((0,y,1600,y),fill=(255,0,0))
for k in range(4): d.line((k*400+200,0,k*400+200,400),fill=(255,120,120))
sh.save('new.png')
