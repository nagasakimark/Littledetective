from cast import *
import math,sys
LONG='M360 180 C359 218 363 246 377 266 C393 288 416 301 431 304 C446 301 469 288 484 266 C498 246 502 218 501 180 C501 130 470 104 430 104 C390 104 360 130 360 180Z'
def feat(k,ir,br,o):
  if o.get('old'):   # softer, smaller eyes for grown-ups
    lx,rx,y,w,h=389,466,218,35,31
  else: lx,rx,y,w,h=388,467,220,40,41
  my=265+o.get('my',0); L_=o.get('lash',0); bw_=o.get('bw',4.4)
  two=lambda kk,**q: eye(lx,y,kk,ir,w,h,side=-1,lash=L_,**q)+eye(rx,y,kk,ir,w,h,side=1,lash=L_,**q)
  b=lambda dy,t: brow(lx+17,y-26+dy+t,lx-1,y-33+dy,lx-19,y-25+dy-t,bw_,br)+brow(rx-17,y-26+dy+t,rx+1,y-33+dy,rx+19,y-25+dy-t,bw_,br)
  s=nose(426,246) if not o.get('nose') else L('M424 232 C418 242 416 250 424 254 Q430 256 434 252',O,1.8)
  bl=o.get('noblush') and '' or blush(374,y+24)+blush(484,y+24)
  m=lambda k_,sc=1,dy=0: mouth(428,my+dy,k_,sc)
  return s+{'normal':lambda:two('open')+b(0,0)+m('smile',.8),'talk':lambda:two('open')+b(-1,-1)+m('talk'),'happy':lambda:two('smile')+b(-4,-1)+m('grin',1,-2)+bl,
   'sad':lambda:two('open',look=(-2,4))+b(1,-7)+m('sad'),'puzzled':lambda:two('open',look=(4,-4))+brow(lx+17,y-25,lx,y-26,lx-19,y-23,bw_,br)+brow(rx-17,y-33,rx+1,y-43,rx+19,y-34,bw_,br)+m('wobble',.8),
   'shock':lambda:two('wide')+b(-9,-3)+m('shout',.85,2)+sweat(498,172),'sorry':lambda:two('shut')+b(2,-8)+m('wobble',.7)+bl}[k]()
def vneck(c='#fff',d='#d5d8e4'): return F('M398 318 L404 420 L430 470 L458 420 L464 318Z',c)+F('M404 330 L410 420 L430 470 L424 400 L414 346Z',d)
def necktop(sk,sd): return T('M403 312 L402 328 C410 348 452 348 460 328 L459 312Z',sk,F('M396 296 H466 V328 C450 338 414 338 396 326Z',sd))
def collar(c): return P('M402 320 L376 342 L396 380 L430 350Z',c)+P('M460 320 L486 342 L466 380 L430 350Z',c)
def person(k,o):
  sk,sd=o.get('skin',(SKN,SKD)); h,hd,hl=o['hair']; s=o.get('behind','')
  if o.get('back'): s+=T(o['back'],hd,o.get('backin',''))
  s+=neck(sk,sd)+o['body'](sk,sd)
  s+=G(ears(sk,sd),'translate(0 2)')+o.get('ear','')
  s+=head(o.get('face',FACE),sk,sd,o['front'],h,o.get('hs','')if o.get('hs') else F('M496 90 C520 124 518 176 504 214 L540 200 V90Z',hd),hl,o.get('under','')+feat(k,o.get('iris','#5b3d2a'),o.get('browc',hd),o)+o.get('mid',''),shine(o.get('sy',116),o.get('sx',[(374,14),(390,22),(406,13),(446,22),(462,14),(478,19)]),hl)+strands(o.get('st',[]),hd))
  return s+o.get('top','')
def B_shirt(c,d,col=None,inner='',w=-16,extra=''): return lambda sk,sd: torso(c,d,inner,w)+necktop(sk,sd)+(collar(col) if col else L('M392 326 C402 366 458 366 470 326',O,2.4))+extra
def B_suit(c,d,tie,w=-4,shirt='#fff',extra=''):
  return lambda sk,sd: torso(c,d,vneck(shirt),w)+necktop(sk,sd)+P('M422 356 H438 L442 376 L436 470 L430 480 L424 470 L418 376Z',tie)+collar(shirt)+T('M392 330 L366 352 L356 400 L376 408 L366 422 L430 500 L404 400Z',c,F('M392 330 L404 400 L430 500 L420 480 L390 400Z',d))+T('M468 330 L494 352 L504 400 L484 408 L494 422 L430 500 L456 400Z',c,F('M494 352 L504 400 L484 408 L494 422 L430 500 L470 430Z',d))+L('M430 500 V640',O,2.3)+E(440,540,5,5,d,O,1.8)+E(440,590,5,5,d,O,1.8)+extra
def B_apron(c,d,a,ad,col='#fff',extra='',w=-8):
  return lambda sk,sd: torso(c,d,F('M380 420 H482 V500 C520 510 530 560 534 640 H328 C332 560 342 510 380 500Z',a)+F('M482 420 V500 C520 510 530 560 534 640 H500 C498 560 490 520 460 500 V420Z',ad),w)+necktop(sk,sd)+(collar(col) if col else '')+L('M380 420 H482 V500 M380 420 V500 M380 420 L372 344 M482 420 L490 344',O,2.3)+L('M380 500 C342 510 332 560 328 640 M482 500 C520 510 530 560 534 640',O,2.3)+R(392,540,78,56,a,O,2.2,6)+extra
def cap(c,d,badge='',vis=None): return T('M348 168 C340 110 372 66 430 66 C488 66 522 110 514 168 C480 150 382 150 348 168Z',c,F('M470 60 C520 80 524 130 514 176 L480 160 C490 120 486 90 460 66Z',d))+T('M350 166 C382 144 480 144 512 166 C520 178 510 186 496 180 C460 166 402 166 366 180 C352 186 342 178 350 166Z',vis or d,'')+badge
FR_STR='M430 80 C376 78 342 112 342 176 L346 254 C356 252 364 236 365 214 L368 197 C384 202 404 204 430 204 C456 204 478 202 494 197 L497 214 C499 236 507 252 516 254 L519 176 C519 112 484 78 430 80Z'
FR_MORI='M446 84 C380 72 342 112 344 180 C346 206 350 222 354 236 C362 214 366 196 372 182 C396 176 428 158 446 128 C458 156 480 174 492 184 C498 200 502 218 506 236 C514 218 518 200 518 178 C518 116 488 82 446 84Z'
FR_GOTO='M356 194 C344 150 350 110 386 95 C426 78 480 84 500 112 C514 132 514 166 504 196 C500 178 497 162 489 150 C460 148 420 142 392 126 C380 142 366 160 356 194Z'
FR_LEO='M352 192 C338 150 348 106 384 92 C396 74 430 68 452 78 C488 74 518 104 517 146 C517 164 513 182 506 196 C502 180 498 170 490 160 C482 170 470 170 462 158 C452 170 436 170 428 156 C418 168 402 170 394 156 C386 168 374 170 368 162 C360 170 356 180 352 192Z'
FR_SHORT='M354 198 C344 160 348 120 372 104 H490 C512 120 516 160 506 198 C502 186 498 176 492 168 L476 180 L462 164 L444 180 L428 164 L410 180 L396 164 L382 180 L368 168 C362 178 358 188 354 198Z'
BK_BOB='M430 80 C362 76 334 120 336 190 C336 236 338 270 350 292 C362 300 380 296 392 284 L470 284 C482 296 500 300 512 292 C522 270 526 236 525 190 C526 120 498 76 430 80Z'
BK_LONG='M430 80 C362 76 332 120 334 190 L324 410 C350 420 372 414 382 400 L478 400 C490 414 512 420 536 410 L526 190 C528 120 498 76 430 80Z'
curls=lambda pts,f,s=O,w=2.3: ''.join(E(x,y,r,r,f,s,w) for x,y,r in pts)
AN=[(350,140,34),(372,106,34),(410,84,36),(452,84,36),(490,106,34),(512,140,34),(520,180,30),(342,182,30),(338,222,28),(524,222,28),(346,258,24),(516,258,24)]
moust=lambda c: T('M428 250 C414 244 396 248 388 262 C402 262 416 264 428 258 C440 264 454 262 468 262 C460 248 442 244 428 250Z',c,'',2)
RED=('#e2524f','#b4383a')
C2=dict(
 hana=dict(hair=('#2d3350','#1c2036','#6f7cb0'),front=FR_STR,back=BK_LONG,iris='#4a5590',lash=1,sy=122,st=['M400 92 C388 130 384 160 384 196','M460 92 C472 130 476 160 476 196','M430 84 V200'],
   body=B_shirt('#6a86d6','#4b65b0','#fff',extra=''.join(E(430,y,5,5,'#fff',O,1.8) for y in(410,460,510,560,610))),top=P('M352 128 C376 92 484 92 510 128 L506 138 C480 106 380 106 356 138Z','#f7c948')),
 riku=dict(hair=('#7b3f22','#532813','#b8744a'),front='M354 200 C346 176 346 160 352 146 H510 C516 160 516 176 506 200 C502 188 498 180 490 172 L474 184 L458 170 L440 184 L424 170 L406 184 L390 170 L374 184 C364 180 358 190 354 200Z',iris='#6b4a2a',bw=5.4,sx=[],
   body=B_shirt('#fff','#d5d8e4',None,F('M250 640 L262 500 L300 360 L330 350 L320 430 L318 640Z M610 640 L598 500 L560 360 L530 350 L540 430 L542 640Z','#e2524f'),-14,L('M430 366 V640',O,2.2)+f'<text x="462" y="470" font-family="Lilita One" font-size="64" fill="#e2524f" stroke="{O}" stroke-width="2">7</text>'),top=cap(*RED,badge=f'<text x="417" y="124" font-family="Lilita One" font-size="40" fill="#fff">M</text>')),
 mori=dict(old=1,face=LONG,my=3,hair=('#6b4632','#472c1e','#a87a5c'),front=FR_MORI,back=BK_BOB,iris='#5b4030',lash=1,st=['M446 88 C420 110 390 140 372 180','M450 90 C476 116 488 150 492 182'],
   body=B_suit('#e9c98f','#c79f60','#fff',-14,'#fff'),),
 goto=dict(old=1,face=LONG,my=8,nose=1,noblush=1,hair=('#b9bfc9','#8a919e','#e6eaf0'),browc='#7d8492',bw=7,front=FR_GOTO,iris='#4a4a4e',sx=[(396,14),(414,18),(440,16),(462,18)],sy=108,
   body=B_suit('#55607a','#3b445a','#b5413f',2),mid=moust('#b9bfc9')+L('M368 238 q6 8 14 9 M488 238 q-6 8 -14 9','#c98f72',1.6)),
 ban=dict(old=1,face=FAT,my=9,nose=1,skin=('#f8cfa8','#e2a57c'),hair=('#33292a','#1f1819','#6d5650'),browc='#33292a',bw=7.5,front=FR_SHORT,sx=[],
   body=B_shirt('#fff','#d5dae6',None,'',14,''.join(E(x,y,6,6,'#33508c',O,1.8) for y in(420,480,540,600) for x in(404,456))+P('M396 324 C410 350 450 350 466 324 L478 350 C450 378 410 378 384 350Z','#e2524f')),
   mid=moust('#33292a'),top=T('M356 146 C322 140 318 84 360 80 C366 44 424 36 438 56 C470 34 512 56 506 86 C546 92 540 140 506 146Z','#fff',F('M480 50 C530 60 550 120 506 150 L470 150 C500 120 500 80 480 50Z','#d5dae6'))+T('M354 142 H508 L504 172 C470 162 392 162 358 172Z','#fff',F('M470 140 H510 V176 H470Z','#d5dae6'))),
 umi=dict(old=1,my=0,skin=('#f3c79c','#d79c6c'),hair=('#3a2c2a','#241a1a','#7a5f55'),front=FR_MORI,iris='#2f7f86',lash=1,sx=[],behind=T('M500 150 C560 140 584 200 566 270 C560 296 546 306 536 300 C546 260 540 220 500 200Z','#3a2c2a',F('M540 160 C590 200 570 280 536 300 L580 310 V150Z','#241a1a')),
   body=B_shirt('#2fa7a0','#1f7d78','#fff',F('M396 430 h64 v44 h-64z','#fff'),-14,G(E(0,0,20,11,'#2f74b3',O,2)+P('M16 0 L32 -10 V10Z','#2f74b3',w=2)+E(-9,-3,2.4,2.4,'#fff'),'translate(424 452)')),top=cap('#2fa7a0','#1f7d78',G(E(0,0,18,10,'#fff',O,2)+P('M14 0 L28 -9 V9Z','#fff',w=2),'translate(424 108)'))),
 oka=dict(old=1,face=LONG,my=6,noblush=1,hair=('#2b2624','#181514','#5a504c'),bw=7,front=FR_SHORT,sx=[],
   body=B_suit('#3a5a9c','#28427a','#22304f',0,'#dbe7f7',G(P('M0 -16 L14 -8 V6 L0 18 L-14 6 V-8Z','#f7c948'),'translate(516 440)')),top=cap('#3a5a9c','#28427a',G(P('M0 -16 L14 -8 V6 L0 18 L-14 6 V-8Z','#f7c948'),'translate(430 112)'),'#1d2740')),
 leo=dict(old=1,face=LONG,my=4,nose=1,hair=('#8a5128','#5f3416','#c98a50'),front=FR_LEO,iris='#3f7d52',bw=6,skin=('#fbd9b8','#e6ad82'),
   under=F('M366 236 C372 262 392 288 431 304 C470 288 490 262 496 236 C486 256 470 262 456 258 C440 252 420 252 406 258 C392 262 376 256 366 236Z','#c9976c','opacity=".45"'),
   body=B_apron('#fff','#d5d8e4','#c8413f','#992f30','#fff')),
 ana=dict(old=1,my=0,skin=('#c98a5f','#a2683f'),hair=('#3b2520','#251512','#7a5145'),front='M430 92 C384 90 352 120 350 184 C360 176 366 168 372 158 C384 168 398 164 406 152 C418 164 436 164 446 152 C458 166 474 166 484 156 C492 168 500 176 512 184 C510 120 476 90 430 92Z',iris='#4a2c1c',lash=1,behind=curls(AN,'#251512'),
   ear=E(350,262,8,8,'none','#f7c948',3.4)+E(510,262,8,8,'none','#f7c948',3.4),body=B_apron('#f7c948','#d39c22','#3fa66a','#2b7f50',None),top=curls([(362,136,24),(386,106,25),(420,90,26),(456,92,25),(488,112,24),(506,144,22)],'#3b2520')+''.join(L(f'M{x-10} {y+4} q10 -14 20 -2','#7a5145',2) for x,y in[(386,100),(420,86),(456,88),(488,108)])),
 ben=dict(old=1,face=LONG,my=4,nose=1,hair=('#e3b75c','#b98a34','#fff0b8'),browc='#a87a2c',front=FR_SHORT,sx=[],iris='#3f86c0',bw=6,skin=('#fbd0ae','#e39f78'),
   body=B_shirt('#c9b27c','#a08a55','#c9b27c',F('M398 318 L420 400 H444 L464 318Z','#fff'),-6,L('M392 340 C380 420 390 480 410 500 M470 340 C482 420 474 480 452 500',"#4a3a2a",6)+R(392,488,78,54,'#3c4250',O,2.6,8)+E(431,516,19,19,'#8a97a8',O,2.4)+E(431,516,10,10,'#22304f')+R(404,480,20,10,'#3c4250',O,2)),
   top=T('M356 152 C352 100 380 66 430 66 C480 66 510 100 506 152Z','#a8794a',F('M470 60 C520 90 512 130 506 156 H474 C484 120 482 90 460 66Z','#835a33'))+F('M354 134 H508 V152 H354Z','#5f3f22')+T('M318 158 C340 140 390 148 430 148 C470 148 520 140 544 158 C530 176 480 170 430 170 C380 170 330 176 318 158Z','#a8794a',F('M430 164 H550 V180 H430Z','#835a33'))),
 sumi=dict(old=1,my=3,hair=('#e9ecf2','#b7becb','#ffffff'),browc='#a5adbb',front=FR_MORI,iris='#4a4a4e',lash=1,sx=[],back=BK_BOB.replace('292','262').replace('270','250').replace('284','258').replace('300','270').replace('296','266'),behind=T('M392 74 C384 34 476 34 468 74 C464 98 396 98 392 74Z','#e9ecf2',F('M440 40 C480 40 476 100 440 96Z','#b7becb')+L('M400 66 C420 50 446 52 460 70','#b7becb',2.4)),st=['M446 88 C420 110 390 140 372 180','M450 90 C476 116 488 150 492 182'],
   body=lambda sk,sd: torso('#7a6bb0'.replace('7a6bb0','4f8f96'),'#37696f','',-22)+necktop(sk,sd)+T('M392 322 C350 340 306 356 292 420 C340 450 400 452 430 470 C460 452 520 450 568 420 C554 356 510 340 470 322 C462 360 446 380 430 392 C414 380 400 360 392 322Z','#f0a6a0',F('M430 392 V470 C460 452 520 450 568 420 L560 396 C520 430 470 430 430 392Z','#cf7a76'))+E(430,430,12,12,'#f7c948',O,2.2),
   mid=L('M366 236 q6 8 14 8 M490 236 q-6 8 -14 8 M404 276 q-6 4 -8 10 M454 276 q6 4 8 10','#d79a80',1.6)+''.join(E(x,224,24,20,'#fff','#8a6a3a',2.6,'fill-opacity=".10"') for x in(389,466))+L('M413 222 Q428 215 442 222','#8a6a3a',2.6)),
)
def phantom(k,stage=0):
  s=T('M330 330 C270 420 240 540 226 640 H634 C620 540 590 420 530 330 C500 380 360 380 330 330Z','#2c3f7a',F('M430 380 C500 380 540 360 530 330 C590 420 620 540 634 640 H500 C520 540 500 440 430 380Z','#1f2d5a'))
  s+=F('M396 356 L372 640 H488 L464 356Z','#e8ecf6')+P('M430 372 L404 360 L406 392 L430 382 L454 392 L456 360Z','#f7c948')+L('M396 356 L372 640 M464 356 L488 640',O,2.3)
  if stage: s=T('M392 74 C384 34 476 34 468 74 C464 98 396 98 392 74Z','#e9ecf2',F('M440 40 C480 40 476 100 440 96Z','#b7becb'))+s
  s=(T(BK_BOB,'#b7becb')if stage else '')+neck(SKN,SKD)+s+P('M330 330 L352 270 L400 330 L430 372 L460 330 L508 270 L530 330 L430 420Z','#3d549c')+ears(SKN,SKD)
  fr=FR_MORI if stage else FR_SHORT
  hc=('#e9ecf2','#b7becb','#fff') if stage else ('#1c2036','#12152a','#3b4470')
  mk='M352 200 C380 182 410 190 430 200 C450 190 480 182 510 200 C512 232 494 256 466 256 C450 256 438 246 430 236 C422 246 410 256 394 256 C366 256 348 232 352 200Z'
  e={'normal':'open','talk':'open','happy':'smile','shock':'wide','sorry':'shut'}[k]; m={'normal':'smile','talk':'talk','happy':'grin','shock':'o','sorry':'wobble'}[k]
  s+=head(FACE,SKN,SKD,fr,hc[0],F('M496 90 C520 124 518 176 504 214 L540 200 V90Z',hc[1]),hc[2],T(mk,'#fff',F('M470 186 H520 V260 H450Z','#d5dae6'))+eye(389,220,e,'#4a4a4e',34,30,side=-1)+eye(468,220,e,'#4a4a4e',34,30,side=1)+mouth(428,272,m,.85),'')
  if not stage: s+=T('M366 140 L372 34 C400 22 460 22 488 34 L494 140Z','#2c3f7a',F('M456 20 L494 30 V144 H470Z','#1f2d5a'))+F('M368 108 L492 108 L494 134 H366Z','#f7c948')+T('M318 146 C350 124 510 124 542 146 C530 166 330 166 318 146Z','#2c3f7a',F('M430 146 H550 V170 H430Z','#1f2d5a'))+G(P('M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4Z','#fff',w=1.8),'translate(430 82)')
  return s
def draw(n,k):
  if n in('phantom','phantom2'): return phantom(k,n=='phantom2')
  if n in C2: return person(k,C2[n])
  return {'mei':mei,'ken':ken,'sora':sora}[n](k)
if __name__=='__main__':
  only=sys.argv[1:]
  for n in list(C2)+['phantom','phantom2']:
    if only and n not in only: continue
    for k in(KS if n[0:3]!='pha' else['normal','talk','happy','shock','sorry']): png('230 20 420 600',draw(n,k),735,1050,f'out/{n}_{k}.png')
