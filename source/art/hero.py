import cv2,numpy as np,base64,io,os
from PIL import Image
from lib import *
SK={'a':(253,225,204),'k':(252,218,186)}
M={'a':dict(
  eyeL=[(365,203),(384,200),(404,205),(408,216),(405,236),(396,240),(378,240),(371,226),(362,217)],
  eyeR=[(443,206),(462,196),(487,202),(490,209),(484,222),(482,230),(462,235),(446,233),(441,216)],
  mouth=[(410,255),(454,255),(454,274),(410,274)],
  brow=[(383,197),(396,196.5),(410,198),(410,207),(384,203)], browR=[(434,196),(440,193),(449,190),(462,189),(476,194),(484,197),(484,203),(434,206)]),
 'k':dict(
  eyeL=[(367,219),(378,216),(396,224),(398,250),(388,254),(372,252),(363,236)],
  eyeR=[(434,212),(455,207),(475,213),(477,222),(470,238),(458,246),(440,245),(429,230)],
  mouth=[(405,272),(446,270),(446,284),(424,290),(405,288)],
  brow=[(378,204),(388,206),(398,213),(398,221),(378,217)], browR=[(424,206),(432,200),(456,193),(478,194),(480,202),(450,210),(428,222),(420,220)])}
def base(n,wipe):
  im=cv2.imread(n+'.png'); h,w=im.shape[:2]
  m=np.zeros((h+2,w+2),np.uint8)
  seeds=[(x,y) for x in range(0,w,8) for y in (0,h-1)]
  seeds+=dict(a=[(376,277),(533,481),(534,512)],k=[(535,518)])[n]
  c,l,st,_=cv2.connectedComponentsWithStats((im.min(2)>251).astype(np.uint8),connectivity=4)
  for i in range(1,c):
    x,y,ww,hh,ar=st[i]
    if ar>=5 and im[l==i].mean()>253.2 and y>=250 and y+hh<330: ys,xs=np.where(l==i); seeds.append((int(xs[0]),int(ys[0])))
  for x,y in seeds:
    if m[y+1,x+1]==0 and im[y,x].min()>248: cv2.floodFill(im.copy(),m,(x,y),0,(16,)*3,(16,)*3,4|cv2.FLOODFILL_MASK_ONLY|(255<<8)|cv2.FLOODFILL_FIXED_RANGE)
  bg=m[1:-1,1:-1].copy()
  c,l,st,_=cv2.connectedComponentsWithStats((bg==0).astype(np.uint8),connectivity=4); bg[l!=1+st[1:,4].argmax()]=255
  # soft edge pixels: treat as black line at partial opacity
  near=cv2.dilate(bg,np.ones((3,3),np.uint8))>0
  lum=im.min(2).astype(np.float32); al=np.full((h,w),255,np.float32); al[bg>0]=0
  e=near&(bg==0); al[e]=np.clip((255-lum[e])*1.15,0,255)
  if wipe:
    k=np.zeros((h*4,w*4),np.uint8)
    for r in wipe: cv2.fillPoly(k,[np.array([(int(a*4),int(b*4)) for a,b in M[n][r]],np.int32)],255)
    k=cv2.resize(k,(w,h),interpolation=cv2.INTER_AREA)[...,None]/255.
    im=(im*(1-k)+np.array(SK[n][::-1])*k).astype(np.uint8)
  im[e]=(32,31,35)
  K=3
  big=cv2.resize(im,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
  big=cv2.bilateralFilter(big,7,34,5)
  bl=cv2.GaussianBlur(big,(0,0),2.2); big=cv2.addWeighted(big,1.55,bl,-.55,0)
  A=cv2.resize(al,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC); A=np.clip((A-90)*1.9,0,255).astype(np.uint8)
  return Image.fromarray(np.dstack([big[...,::-1],A]))
def emb(im):
  b=io.BytesIO(); im.save(b,'png'); return f'<image width="864" height="1152" xlink:href="data:image/png;base64,{base64.b64encode(b.getvalue()).decode()}"/>'
FACE={'a':dict(L=(385,220),R=(465,217),m=(431,264),ir='#4a4a4e',l=1),'k':dict(L=(382,236),R=(455,229),m=(424,279),ir='#50525a',l=0)}
ALL=['eyeL','eyeR','brow','browR','mouth']
def over(n,x):
  f=FACE[n]; (lx,ly),(rx,ry),(mx,my)=f['L'],f['R'],f['m']
  two=lambda k,**q: eye(lx,ly,k,f['ir'],32,36,side=-1,lash=f['l'],**q)+eye(rx,ry,k,f['ir'],38,37,side=1,lash=f['l'],**q)
  bl=lambda dy,tilt: brow(lx+15,ly-24+dy+tilt,lx,ly-30+dy,lx-15,ly-22+dy-tilt)+brow(rx-19,ry-25+dy+tilt,rx,ry-32+dy,rx+19,ry-23+dy-tilt)
  if x=='talk': return mouth(mx,my,'talk',.95)
  if x=='shout': return mouth(mx,my+(2 if n=='a' else -1),'shout',1.0 if n=='a' else .8)
  if x=='happy': return two('smile')+bl(-3,0)+mouth(mx,my-3,'grin',.95 if n=='a' else .72)+blush(lx-6,ly+22)+blush(rx+10,ry+24)
  if x=='shock': return two('wide')+bl(-7,0)+mouth(mx,my-2,'o')
  if x=='stuck': return two('open',look=(3,-3))+bl(-3,-7)+mouth(mx,my,'wobble',.9)+sweat(rx+38 if n=='k' else rx+16,ry-34 if n=='k' else ry-2)
WIPE=dict(normal=[],talk=['mouth'],shout=['mouth'],happy=ALL,shock=ALL,stuck=ALL)
if __name__=='__main__':
  os.makedirs('out',exist_ok=True)
  for n,nm in(('a','akari'),('k','kai')):
    for x,w in WIPE.items():
      body=emb(base(n,w))+(over(n,x) or '')
      png('230 50 420 570',body,882,1197,f'out/{nm}_{x}.png')
    png('230 50 420 1090',emb(base(n,[])),630,1635,f'out/{nm}_full.png')
