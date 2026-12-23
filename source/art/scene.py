from lib import *
import math,random
random.seed(4)
# ---------- animals ----------
def cathead(c,d,x=0,y=0,k=1,eye_='#3b7d4a',kind='open',stripes=None,m='smile'):
  s=T('M-46 -20 L-52 -62 L-20 -44 Q0 -50 20 -44 L52 -62 L46 -20 C60 4 50 40 0 42 C-50 40 -60 4 -46 -20Z',c,F('M20 -50 L60 -66 V50 H10 C44 30 48 0 34 -30Z',d,'opacity=".55"')+(stripes or ''),2.6)
  s+=F('M-44 -30 L-47 -52 L-30 -40Z M44 -30 L47 -52 L30 -40Z','#f2a7a0')
  for q in(-1,1):
    if kind=='open': s+=E(q*21,-2,10,12,'#fff',O,2.4)+E(q*21,0,7.5,10,eye_)+E(q*21,0,3.6,8,O)+E(q*21-3,-5,2.8,3.4,'#fff')
    if kind=='wide': s+=E(q*21,-3,13,14,'#fff',O,2.4)+E(q*21,-3,4,6,O)
    if kind=='smile': s+=L(f'M{q*21-10} 2 Q{q*21} -12 {q*21+10} 2',O,3.4)
    s+=L(f'M{q*40} 12 L{q*62} 8 M{q*40} 18 L{q*62} 20',O,1.5)
  s+=F('M-5 12 H5 L0 18Z','#d9686a')
  s+=L('M-11 20 Q-5 27 0 19 Q5 27 11 20',O,2.2) if m=='smile' else T('M-10 20 Q0 24 10 20 Q9 36 0 36 Q-9 36 -10 20Z','#8c2f35',E(0,36,7,6,'#e8807f'),2.2)
  return G(s,f'translate({x} {y}) scale({k})')
def kagi(kind,m):
  c,d='#f2a04a','#cf7830'
  st=''.join(F(p,d) for p in['M-6 -50 L-3 -28 L0 -50Z','M6 -50 L9 -30 L14 -50Z','M-18 -50 L-13 -32 L-9 -50Z','M-54 6 L-34 8 L-54 14Z','M54 6 L34 8 L54 14Z'])
  s=P('M150 214 C196 214 206 180 192 156 C186 146 190 134 204 136 L214 128 L202 118 C176 116 166 138 172 158 C178 178 166 190 146 190Z',c)   # the bent "key" tail
  s+=L('M196 158 l-14 4 M193 178 l-15 -2',d,5)
  s+=T('M66 230 C50 180 66 136 104 130 C146 130 168 170 160 230 C150 240 76 240 66 230Z',c,F('M130 130 C150 160 150 200 140 240 H180 V130Z',d,'opacity=".55"')+E(108,196,26,34,'#fff3df'))
  s+=T('M78 226 C76 214 96 212 98 226 C98 236 78 236 78 226Z','#fff3df','')+T('M118 226 C118 212 138 214 138 226 C138 236 118 236 118 226Z','#fff3df','')
  s+=cathead(c,d,108,92,1.2,'#3b7d4a',kind,st,m)
  s+=P('M70 136 Q108 156 146 136 L144 146 Q108 166 72 146Z','#2f6fb0')+E(108,164,8,8,'#ffd34d',O,2)+P('M106 171 h4 v18 h6 v4 h-6 v4 h-4Z','#ffd34d',w=1.8)
  return s
def dog(x,y,k):
  s=T('M-44 -20 C-40 -50 40 -50 44 -20 C52 20 30 44 0 44 C-30 44 -52 20 -44 -20Z','#fff',F('M4 -50 H60 V10 H26 C10 0 6 -20 4 -50Z','#b5733f'))+P('M-42 -30 C-66 -34 -70 10 -56 22 C-44 18 -40 -6 -36 -24Z','#b5733f')+P('M42 -30 C66 -34 70 10 56 22 C44 18 40 -6 36 -24Z','#8a5228')
  for q in(-1,1): s+=E(q*18,-6,6,8,O)+E(q*18-2,-9,2.2,2.8,'#fff')
  s+=E(0,10,9,6.5,O)+L('M0 16 V22 Q-10 30 -16 22 M0 22 Q10 30 16 22',O,2.2)+P('M-6 27 Q0 44 7 26Z','#f08a8a',w=2)
  return G(s,f'translate({x} {y}) scale({k})')
def pudding(x,y,k):
  s=E(0,44,76,14,'#fff',O,2.6)+T('M-34 -36 C-30 -44 30 -44 34 -36 L50 38 C36 50 -36 50 -50 38Z','#ffdf83',F('M10 -50 H60 V60 H30Z','#f0bf55','opacity=".7"')+F('M-60 -60 H60 V-22 C50 -8 40 -22 30 -14 C18 -4 10 -20 -2 -14 C-14 -4 -22 -22 -34 -12 L-60 -10Z','#9a5326'))+E(-14,-30,12,4,'#fff','none',0,'opacity=".45"')+E(0,-48,9,9,'#e23c4a',O,2.2)+L('M2 -56 Q6 -70 16 -70',O,2.2)
  return G(s,f'translate({x} {y}) scale({k})')
def lunchbox(x,y,k,c,d,op=False):
  if op: s=T('M-80 -10 H80 L72 50 H-72Z',c,F('M20 -10 H90 V60 H10Z',d))+T('M-80 -10 L-66 -34 H66 L80 -10Z',d,'')+pudding(0,-34,.78)+G(R(-78,-18,156,30,c,O,2.6,9),'translate(-96 -44) rotate(-68)')
  else: s=T('M-80 -16 H80 L72 50 H-72Z',c,F('M20 -20 H90 V60 H10Z',d))+T('M-86 -40 H86 C92 -40 92 -14 86 -14 H-86 C-92 -14 -92 -40 -86 -40Z',c,F('M-90 -22 H90 V-10 H-90Z',d))+R(-34,-22,68,14,'#fff',O,2.2,5)
  return G(s,f'translate({x} {y}) scale({k})')
def star(x,y,r,f,s=O,w=2):
  p=' '.join(f'{x+(r if i%2==0 else r*.45)*math.sin(i*math.pi/5):.1f},{y-(r if i%2==0 else r*.45)*math.cos(i*math.pi/5):.1f}' for i in range(10))
  return f'<polygon points="{p}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round"/>'
def hair(x,y,k): return G(''.join(L(d,'#8fa6ba',4.4)+L(d,'#fff',2.6) for d in['M-30 8 Q-10 -18 18 -8','M-24 14 Q4 2 30 10','M-10 -12 Q8 -4 14 16','M-34 -4 Q-14 10 2 20','M6 -16 Q24 -10 32 -2']),f'translate({x} {y}) scale({k})')
def calendar(x,y,k):
  s=R(-70,-76,140,152,'#fff',O,2.8,6)+T('M-70 -70 Q-70 -76 -64 -76 H64 Q70 -76 70 -70 V-42 H-70Z','#e5484d','',2.6)
  for i in range(-2,3): s+=R(i*26-3,-86,6,18,'#c8ced6',O,1.6,3)
  for r in range(4):
    for c in range(6): s+=R(-58+c*20,-32+r*26,15,18,'#e9edf2' if c else '#fbd5d5','none',0,2)
  s+=star(10,29,15,'#ffc531')
  return G(s,f'translate({x} {y}) scale({k})')
# ---------- classroom ----------
def plank(x,y,w,h,c='#d59a5b',d='#b87c40'): return T(f'M{x} {y} H{x+w} V{y+h} H{x}Z',c,F(f'M{x} {y+h*.62} H{x+w} V{y+h} H{x}Z',d),2.8)
def books(x,y,cs):
  s=''
  for i,(c,w,h) in enumerate(cs): s+=R(x,y-h,w,h,c,O,2.4,2)+R(x+2,y-h+10,w-4,6,'#fff','none',0,0,'opacity=".7"'); x+=w
  return s
def bag(x,y,c,d,tag):
  return G(T('M-46 48 C-52 0 -44 -46 0 -48 C44 -46 52 0 46 48Z',c,F('M16 -50 H60 V60 H10 C30 20 30 -20 16 -50Z',d))+T('M-42 14 C-48 -16 -40 -44 0 -45 C40 -44 48 -16 42 14 C20 24 -20 24 -42 14Z',c,F('M18 -50 H60 V40 H16Z',d))+R(-9,12,18,16,'#ffd34d',O,2.2,3)+L('M-14 -48 Q0 -62 14 -48',O,4),f'translate({x} {y})')
def classroom():
  s='<defs><linearGradient id="wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6dc"/><stop offset="1" stop-color="#f6e2bb"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5dbdf0"/><stop offset="1" stop-color="#c8edfb"/></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8a162"/><stop offset="1" stop-color="#e9bd80"/></linearGradient></defs>'
  s+=R(0,0,1600,700,'url(#wall)')+R(0,0,1600,40,'#fffdf4')+L('M0 40 H1600','#c9ae7e',3)+R(0,560,1600,130,'#dcb67c')+L('M0 560 H1600',O,2.4)
  s+=''.join(L(f'M{x} 560 V690','#c39a5e',2) for x in range(0,1600,64))
  s+=R(0,690,1600,210,'url(#fl)')+L('M0 690 H1600',O,3)
  for i in range(-14,30): s+=L(f'M{800+(i*64-60)} 690 L{800+(i*64-60)*2.1} 900','#bb8447',2)
  for y in(722,768,830): s+=L(f'M0 {y} H1600','#bb8447',2)
  s+=F('M120 690 L520 690 L760 900 L60 900Z','#fff','opacity=".22"')
  # windows, sea and hills
  win='M66 130 H506 V480 H66Z'
  v=R(60,120,460,370,'url(#sky)')+E(180,210,60,20,'#fff')+E(222,196,46,26,'#fff')+E(140,214,40,14,'#fff')+E(420,250,50,15,'#fff')+E(396,242,30,18,'#fff')
  v+=F('M60 400 C130 330 190 320 260 370 C330 310 420 300 520 380 V480 H60Z','#6fb77b')+F('M60 430 C140 380 200 380 280 410 C360 380 440 380 520 420 V480 H60Z','#4e9a66')
  for x,y in[(110,424),(150,412),(190,418),(330,408),(372,402),(412,408),(456,416),(236,430),(296,430)]: v+=R(x,y,22,20,'#fff7ea',O,1.4)+P(f'M{x-3} {y} L{x+11} {y-11} L{x+25} {y}Z',random.choice(['#e0695a','#4f83b8','#c65a4a']),w=1.4)
  v+=R(60,452,460,40,'#3f9fd0')+L('M90 464 h40 M210 470 h50 M360 462 h36','#bfe6f7',3)
  s+=T(win,'#fff',v,3)+R(278,130,16,350,'#fff',O,2.6)+R(56,120,460,14,'#fff',O,2.6,3)+R(46,476,480,20,'#fff',O,2.8,4)+R(66,296,440,8,'#fff',O,2)
  for x0,q in((56,1),(516,-1)): s+=G(T('M0 116 H76 C70 220 60 330 30 420 C36 460 40 480 44 500 H-14 C-10 380 -6 240 0 116Z','#ffd98a',F('M52 116 H76 C70 220 60 330 30 420 L20 420 C44 330 52 220 52 116Z M20 116 H30 C28 240 20 400 8 500 H-2 C14 380 20 240 20 116Z','#eebc5c')),f'translate({x0} 0) scale({q} 1)')
  s+=R(30,104,512,14,'#a8753e',O,2.6,7)
  # board with posters + calendar
  s+=R(590,150,480,270,'#c98d4e',O,3,6)+R(604,164,452,242,'#7dbd93',O,2.4,2)
  s+=calendar(690,284,1.12)
  s+=G(R(-62,-50,124,100,'#fff',O,2.4)+E(-24,-8,18,18,'#ffcf3f',O,2)+F('M-62 50 L-20 10 L14 38 L36 16 L62 50Z','#67b36b')+L('M-62 50 L-20 10 L14 38 L36 16 L62 50',O,2),'translate(850 236) rotate(-3)')+E(850,190,6,6,'#e5484d',O,1.6)
  s+=G(R(-50,-62,100,124,'#fff3c9',O,2.4)+E(0,-10,26,26,'#fff',O,2.4)+F('M-9 -20 L9 -20 L14 -4 L0 8 L-14 -4Z',O)+R(-30,28,60,8,'#e58a4e')+R(-22,42,44,8,'#e58a4e'),'translate(980 262) rotate(3)')+E(980,206,6,6,'#3f83c9',O,1.6)
  s+=R(790,322,120,62,'#fff',O,2.4)+R(802,334,96,8,'#9cc5e8')+R(802,350,70,8,'#9cc5e8')+R(802,366,84,8,'#9cc5e8')
  # clock
  s+=E(830,98,42,42,'#fff',O,4)+''.join(L(f'M{830+34*math.sin(a):.0f} {98-34*math.cos(a):.0f} L{830+29*math.sin(a):.0f} {98-29*math.cos(a):.0f}',O,2.4) for a in[i*math.pi/6 for i in range(12)])+L('M830 98 L842 84',O,5)+L('M830 98 L856 113',O,3.4)+E(830,98,4,4,'#e5484d')
  # cubbies with school bags
  s+=plank(560,474,560,20)+R(572,494,536,186,'#a9713a',O,3)
  for i,(c,d) in enumerate([('#e2546a','#b93550'),('#3c4250','#272b36'),('#58aee0','#3785b5')]):
    x=580+i*178; s+=R(x,502,164,170,'#7d4f27',O,2.6)+R(x,650,164,22,'#c58a4c',O,2.2)+bag(x+82,596,c,d,'')
  s+=plank(560,672,560,20)
  # tall shelf
  s+=T('M1186 96 H1496 V690 H1186Z','#d59a5b',F('M1470 96 H1496 V690 H1470Z','#b87c40'),3.2)+R(1204,118,276,560,'#9c6735',O,2.6)
  for y in(236,356,476,590): s+=plank(1200,y,284,16)
  s+=P('M1212 236 L1236 218 H1346 L1332 236Z','#dfe5ea')+E(1282,227,30,6,'#fff',O,2)+L('M1318 224 L1338 214',O,5)+L('M1318 224 L1338 214','#dfe5ea',2.4)
  s+=hair(1420,224,.8)
  s+=books(1386,356,[('#e0695a',24,86),('#4f83b8',20,92),('#f0b43c',26,78),('#67b36b',20,88)])+E(1262,316,36,36,'#6fc0e6',O,2.6)+F('M1238 300 q14 -16 30 -6 q4 14 -10 16 q-14 6 -20 -10Z M1268 324 q16 -8 24 4 q-8 18 -20 14Z','#67b36b')+R(1244,350,36,6,'#8a97a8',O,2)
  s+=books(1212,476,[('#67b36b',22,80),('#e0695a',20,88),('#8a6fc0',24,76),('#4f83b8',18,90),('#f0b43c',22,84),('#5cb3a6',20,78)])+R(1372,420,92,56,'#f2e3c0',O,2.6,4)+R(1396,440,44,12,'#fff',O,2)
  s+=R(1214,520,110,70,'#58aee0',O,2.6,5)+R(1244,542,50,14,'#fff',O,2)+R(1344,528,116,62,'#e2546a',O,2.6,5)+R(1376,548,50,14,'#fff',O,2)
  s+=E(1272,644,34,34,'#fff',O,2.6)+F('M1261 632 L1283 632 L1290 650 L1272 663 L1254 650Z',O)+L('M1261 632 L1250 622 M1283 632 L1294 622 M1290 650 L1304 654 M1272 663 V677 M1254 650 L1240 654',O,2.2)
  s+=R(1350,620,110,58,'#c9a063',O,2.6,4)
  # plant
  s+=''.join(P(d,'#5fae6a') for d in['M1548 560 C1500 540 1500 480 1512 460 C1540 480 1556 520 1550 560Z','M1550 560 C1540 500 1566 450 1590 440 C1600 490 1580 540 1554 562Z','M1546 566 C1510 570 1496 546 1490 530 C1520 526 1544 544 1550 562Z'])+T('M1510 562 H1592 L1580 690 H1522Z','#d97b52',F('M1560 562 H1592 L1580 690 H1550Z','#b45c38'))
  # desks at the front
  for x in(40,470,900,1330):
    s+=L(f'M{x+28} 826 V900 M{x+232} 826 V900','#6e7a88',12)+T(f'M{x} 790 L{x+24} 762 H{x+236} L{x+260} 790 V818 H{x}Z','#e8b878',F(f'M{x} 790 H{x+260} V820 H{x}Z','#c58a4c'),3)
  s+=G(R(-44,-14,88,16,'#58aee0',O,2.4,2)+R(-38,-26,76,12,'#fff',O,2.2,2),'translate(160 780)')+pudding(0,0,0)
  s+=G(R(-50,-10,100,14,'#ffd34d',O,2.4,7)+L('M-20 -10 V4 M20 -10 V4',O,2),'translate(1030 778)')
  return s
def deskbg():
  s='<defs><radialGradient id="g" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#fff1c9"/><stop offset="1" stop-color="#f3c98a"/></radialGradient></defs>'+R(0,0,1600,900,'url(#g)')
  s+=T('M-20 560 H1620 V920 H-20Z','#e0a765',''.join(L(f'M0 {y} C400 {y-14} 1100 {y+16} 1600 {y}','#c98d4e',4) for y in(620,690,770,850))+R(-20,552,1650,22,'#f0c48a'),4)
  return s
def wrap(cx,cy,inner,bg): return R(0,0,300,220,bg)+inner
CARDS=dict(
 shelf=wrap(0,0,R(60,30,180,200,'#d59a5b',O,3)+R(74,44,152,190,'#9c6735',O,2.6)+plank(66,96,168,14)+plank(66,160,168,14)+P('M100 96 L116 82 H190 L180 96Z','#dfe5ea')+E(146,88,22,5,'#fff',O,1.8)+books(100,160,[('#e0695a',16,40),('#4f83b8',14,44),('#f0b43c',18,36)])+P('M268 190 V56 H256 L274 30 L292 56 H280 V190Z','#e5484d'),'#fff1c9'),
 hair=wrap(0,0,plank(-10,150,320,30)+hair(150,112,2.5),'#bfe3f2'),
 calendar=wrap(0,0,calendar(150,118,1.12),'#a9d8b8'),
 dog=wrap(0,0,R(50,20,200,180,'#fff',O,3,4)+R(64,34,172,130,'#9bd3ee',O,2.4)+dog(150,104,1.2),'#ffe0e6'),
 black=wrap(0,0,R(50,20,200,180,'#fff',O,3,4)+R(64,34,172,130,'#ffe39a',O,2.4)+cathead('#4a4a55','#2c2c35',150,108,1.15,'#e5b93c'),'#cfeed8'),
 white=wrap(0,0,P('M46 24 H254 V200 H46Z','#58aee0')+P('M62 18 H254 V194 H62Z','#fff')+''.join(E(62,y,6,4,'#c8ced6',O,1.6) for y in range(34,190,22))+cathead('#ffffff','#d5dbe4',160,112,1.2,'#4a90c8')+F('M100 170 h120 v5 h-120z','#bcd3e6'),'#cdeaf8'),
 pudding=wrap(0,0,pudding(150,112,1.35),'#ffe9ef'),
 letter=wrap(0,0,G(R(-62,-84,124,168,'#1f2f55',O,3,10)+R(-52,-74,104,148,'none','#f2cc5c',3,6)+star(-34,-56,9,'#f2cc5c','none',0)+star(34,56,9,'#f2cc5c','none',0),'translate(150 110) rotate(-6)'),'#f3e6c4'))
if __name__=='__main__':
  png('0 0 1600 900',classroom(),2000,1125,'out/bg_class.png'); png('0 0 1600 900',deskbg(),1600,900,'out/bg_desk.png')
  for k,(e,m) in dict(normal=('open','smile'),happy=('smile','open'),shock=('wide','open')).items(): png('20 12 200 230',kagi(e,m),400,460,f'out/kagi_{k}.png')
  for k,v in CARDS.items(): png('0 0 300 220',v,540,396,f'out/card_{k}.png')
  for c,(a,b) in dict(red=('#e8505b','#b93340'),blue=('#4b9be0','#2f74b3'),green=('#58b368','#39884a')).items(): png('-110 -80 220 150',lunchbox(0,0,1,a,b),660,450,f'out/box_{c}.png')
  png('-140 -130 280 200',lunchbox(0,0,1,'#4b9be0','#2f74b3',True),840,600,'out/box_open.png')
