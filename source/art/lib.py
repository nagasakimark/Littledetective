import itertools,subprocess,base64
O='#231f20'
_n=itertools.count()
def P(d,f='none',s=O,w=2.3,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def F(d,f,x=''): return f'<path d="{d}" fill="{f}" {x}/>'
def L(d,s=O,w=1.8,x=''): return P(d,'none',s,w,x)
def E(x,y,rx,ry,f,s='none',w=2,x2=''): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{s}" stroke-width="{w}" {x2}/>'
def R(x,y,w,h,f,s='none',sw=2.3,rx=0,x2=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" stroke="{s}" stroke-width="{sw}" {x2}/>'
def clip(d,inner):
  i=next(_n); return f'<clipPath id="c{i}"><path d="{d}"/></clipPath><g clip-path="url(#c{i})">{inner}</g>'
def T(d,f,inner='',w=2.3): return F(d,f)+clip(d,inner)+P(d,w=w)
def G(s,t): return f'<g transform="{t}">{s}</g>'
def mir(s,cx): return G(s,f'translate({2*cx} 0) scale(-1 1)')
def svg(vb,body,w,h): return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w}" height="{h}" viewBox="{vb}">{body}</svg>'
def png(vb,body,w,h,out):
  p=subprocess.run(['rsvg-convert','--unlimited','-f','png','-o',out],input=svg(vb,body,w,h).encode(),capture_output=True)
  if p.returncode: raise SystemExit(p.stderr.decode()[:500])

# ---- eyes: drawn for the character's right eye (screen left); mirrored for the other
def eye(cx,cy,kind='open',iris='#4a4a4e',w=38,h=36,look=(0,0),side=-1,lash=0):
  a,b=w/2,h/2; s=''
  if kind=='smile': return L(f'M{cx-a} {cy+5} C{cx-a*.6} {cy-b*.75} {cx+a*.6} {cy-b*.75} {cx+a} {cy+5}',O,4)
  if kind=='shut':  return L(f'M{cx-a} {cy-1} C{cx-a*.5} {cy+b*.55} {cx+a*.5} {cy+b*.55} {cx+a} {cy-1}',O,3.6)+L(f'M{cx+side*a} {cy-1} l{side*5} {2}',O,2.4)
  if kind=='squeeze': return L(f'M{cx-a*.8*side*-1} {cy-9} L{cx+a*.6*side*-1} {cy} L{cx-a*.8*side*-1} {cy+9}',O,3.8)
  ih=b*(.82 if kind=='open' else .5); iw=a*(.52 if kind=='open' else .36)
  up=-b*(.86 if kind=='open' else .98); dn=b*(.92 if kind=='open' else .86)
  if kind=='half': up=-b*.35
  shape=f'M{cx-a} {cy+1} C{cx-a*.8} {cy+up*1.05} {cx+a*.8} {cy+up*1.05} {cx+a} {cy+1} C{cx+a*.8} {cy+dn} {cx-a*.8} {cy+dn} {cx-a} {cy+1}Z'
  ix,iy=cx+look[0],cy+look[1]+1
  inn=F(shape,'#fff')+F(f'M{cx-a} {cy+up*1.2} H{cx+a} V{cy+up*.42} H{cx-a}Z','#c9ccd2')
  inn+=E(ix,iy,iw,ih,iris)+E(ix,iy-ih*.45,iw,ih*.62,'#231f20')+E(ix,iy+ih*.05,iw*.46,ih*.42,'#121012')
  inn+=E(ix,iy+ih*.62,iw*.6,ih*.24,'#fff','none',0,'opacity=".28"')+E(ix,iy,iw,ih,'none',O,2)
  s+=clip(shape,inn)+E(ix-iw*.42,iy-ih*.42,iw*.36,ih*.27,'#fff')
  t=4.6 if kind!='wide' else 3.4
  s+=F(f'M{cx-a-2.5} {cy+3} C{cx-a*.8} {cy+up*1.05-t} {cx+a*.8} {cy+up*1.05-t} {cx+a+2.5} {cy+3} C{cx+a*.74} {cy+up*1.0+1} {cx-a*.74} {cy+up*1.0+1} {cx-a-2.5} {cy+3}Z',O)
  s+=L(f'M{cx-a*.42} {cy+dn*.86} Q{cx} {cy+dn*.98} {cx+a*.42} {cy+dn*.86}',O,1.5)
  if lash:
    q=cx+side*a; s+=F(f'M{q-side*3} {cy-6} L{q+side*8} {cy-7} L{q} {cy+3}Z',O)+F(f'M{q-side*7} {cy-12} L{q+side*3} {cy-17} L{q-side*2} {cy-8}Z',O)
  if kind=='open': s+=L(f'M{cx-a*.55} {cy+up*1.05-6} Q{cx} {cy+up*1.05-11} {cx+a*.55} {cy+up*1.05-6}','#c98f72',1.4)
  return s
def brow(x1,y1,cxq,cyq,x2,y2,w=4,c=O):
  return F(f'M{x1} {y1} Q{cxq} {cyq-w/2} {x2} {y2} Q{cxq} {cyq+w/2} {x1} {y1}Z',c)+L(f'M{x1} {y1} Q{cxq} {cyq} {x2} {y2}',c,1.3)
def mouth(x,y,k,s=1.0):
  if k=='smile': return L(f'M{x-19*s} {y-3} Q{x} {y+9*s} {x+19*s} {y-3}',O,2.3)
  if k=='flat': return L(f'M{x-11*s} {y+1} Q{x} {y-2} {x+11*s} {y+1}',O,2.3)
  if k=='sad': return L(f'M{x-12*s} {y+4} Q{x} {y-6*s} {x+12*s} {y+4}',O,2.4)
  if k=='wobble': return L(f'M{x-16*s} {y+2} q5 -7 10 -1 t10 0 t12 -2',O,2.3)
  if k=='o': return E(x,y+2,6*s,8*s,'#8c2f35',O,2.2)
  if k=='talk':
    d=f'M{x-12*s} {y-3} Q{x} {y-6*s} {x+12*s} {y-3} Q{x+8*s} {y+11*s} {x} {y+11*s} Q{x-8*s} {y+11*s} {x-12*s} {y-3}Z'
    return T(d,'#8c2f35',E(x,y+12*s,9*s,6*s,'#e8807f'),2.2)
  if k=='grin':
    d=f'M{x-21*s} {y-6} Q{x} {y} {x+21*s} {y-6} Q{x+15*s} {y+16*s} {x} {y+17*s} Q{x-15*s} {y+16*s} {x-21*s} {y-6}Z'
    return T(d,'#8c2f35',F(f'M{x-22*s} {y-8} H{x+22*s} V{y+1} Q{x} {y+6*s} {x-22*s} {y+1}Z','#fff')+E(x,y+18*s,12*s,8*s,'#e8807f'),2.4)
  if k=='shout':
    d=f'M{x-17*s} {y-11*s} Q{x} {y-17*s} {x+19*s} {y-12*s} Q{x+20*s} {y+9*s} {x+4*s} {y+16*s} Q{x-15*s} {y+13*s} {x-17*s} {y-11*s}Z'
    return T(d,'#8c2f35',F(f'M{x-20*s} {y-20*s} H{x+22*s} V{y-6*s} Q{x} {y-9*s} {x-20*s} {y-5*s}Z','#fff')+E(x+1,y+14*s,12*s,8*s,'#e8807f'),2.6)
def blush(x,y): return ''.join(L(f'M{x+i*6} {y+4} l3 -8','#e88f7c',1.8) for i in(-1,0,1))
def sweat(x,y): return P(f'M{x} {y} C{x+7} {y+11} {x+8} {y+20} {x} {y+20} C{x-8} {y+20} {x-7} {y+11} {x} {y}Z','#bfe6f5',O,1.8)
