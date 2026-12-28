/* Little Detective: the engine. Each case is a list of steps in cases/; the small games are in games.js; tap-a-word meanings are in words.js. */
const $=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},wait=ms=>new Promise(r=>setTimeout(r,ms));
const NAMES={akari:['Akari','アカリ'],kai:['Kai','カイ'],kagi:['Kagi','カギ'],mei:['Mei','メイ'],ken:['Ken','ケン'],sora:['Sora','ソラ'],hana:['Hana','ハナ'],riku:['Riku','リク'],mori:['Ms. Mori','もり先生'],goto:['Mr. Goto','ごとう校長先生'],ban:['Mr. Ban','ばんさん'],umi:['Ms. Umi','うみさん'],oka:['Mr. Oka','けいさつの おかさん'],leo:['Leo','レオさん'],ana:['Ana','アナさん'],ben:['Ben','ベンさん'],sumi:['Grandma','おばあちゃん'],phantom:['Phantom','ファントム'],phantom2:['Phantom','ファントム']};
/* which part of each picture to keep when the screen is short: 0 = top, 1 = bottom */
const BGY={music:1,cafe:1,party:1,kitchen:1,aqua:.7,fest:.8,festn:0,market:.75,book:.7,office:.6,gym:.6,class:.5};
const FULL=5; let S={who:'akari'},C=CASES[1],run=0;
let P={who:'akari',done:{},save:null}; try{P=Object.assign(P,JSON.parse(localStorage.getItem('ld2')))}catch(e){}
const keep=()=>{try{localStorage.setItem('ld2',JSON.stringify(P))}catch(e){}}, save=()=>{P.save=S;keep()};
const img=n=>`img/${n}.webp`,pal=()=>S.who==='akari'?'kai':'akari',real=w=>w==='me'?S.who:w==='pal'?pal():w;
const isJa=t=>/[ぁ-んァ-ン一-龥]/.test(t);
/* {n} {p}: the two detectives in English, {nj} {pj}: in Japanese.  {akari:'..',kai:'..'} picks by detective */
function tr(t){ if(t&&typeof t==='object')t=t[S.who]; return (t||'').replace(/\{(\w+)\}/g,(m,k)=>({n:NAMES[S.who][0],nj:NAMES[S.who][1],p:NAMES[pal()][0],pj:NAMES[pal()][1],pw:pal(),pc:S.who==='akari'?'yellow':'red'}[k]??m)); }
const name=w=>NAMES[real(w)];

/* ---------- screen size: 1rem = 10 units of a 1366 x 598 screen ---------- */
function fit(){const w=innerWidth,h=Math.min(innerHeight,innerWidth*.8),u=Math.min(w/1366,h/598);document.documentElement.style.fontSize=u*10+'px';const G=$('#game').style;G.height=h+'px';G.top=(innerHeight-h)/2+'px';G.bottom='auto';
  const r=$('#room'),k=Math.max(w/1600,h/900);
  const clues=r.classList.contains('search')?C.flow[S.i]?.look?.spots.filter(l=>l.clue):null;
  // Use the full background. Pan only as far as needed to protect edge clues.
  function frame(axis,length,screen,anchor,margin){
    let scale=k,offset=(screen-length*scale)*anchor;
    if(clues?.length){
      const start=Math.min(...clues.map(l=>l.at[axis]));
      const end=Math.max(...clues.map(l=>l.at[axis]+l.at[axis+2]));
      scale=Math.max(screen/length,Math.min(scale,(screen-margin)/(end-start)));
      offset=Math.max(screen-length*scale,Math.min(0,screen-end*scale,Math.max(offset,margin-start*scale)));
    }
    return [length*scale+'px',offset+'px'];
  }
  [r.style.width,r.style.left]=frame(0,1600,w,.5,0);
  [r.style.height,r.style.top]=frame(1,900,h,BGY[S.bg]??.5,63*u);
}
addEventListener('resize',fit);

/* ---------- English you can tap ---------- */
const KEYS=Object.keys(WORDS).sort((a,b)=>b.length-a.length);
function eng(t){ let out='',i=0,low=t.toLowerCase(); const edge=c=>!c||!/[a-z0-9']/.test(c);
  while(i<t.length){ const k=edge(low[i-1])&&KEYS.find(k=>low.startsWith(k,i)&&edge(low[i+k.length])); if(k){out+=`<span class="w" data-k="${k}">${t.substr(i,k.length)}</span>`;i+=k.length}else out+=t[i++]; } return `<span class="en" lang="en">${out}</span>`; }
const say=t=>{t=tr(t);return isJa(t)?t:eng(t)};
let popT; function wordCard(e,k){ document.querySelectorAll('.pop').forEach(x=>x.remove()); const r=e.getBoundingClientRect(),[p,j]=WORDS[k],b=el('div','pop',`<span>${p}</span><b lang="en">${e.textContent}</b><i>${j}</i>`); document.body.append(b);
  const w=b.offsetWidth; b.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px'; let y=r.top-b.offsetHeight-8; b.style.top=(y<4?r.bottom+8:y)+'px'; Snd.tap(); clearTimeout(popT); popT=setTimeout(()=>b.remove(),2800); }
document.addEventListener('click',e=>{ Snd.start(); const w=e.target.closest('.w'); if(w){e.stopPropagation();e.preventDefault();wordCard(w,w.dataset.k)} else document.querySelectorAll('.pop').forEach(x=>x.remove()); },true);

/* ---------- people on the stage ---------- */
function pose(i,n,x){
  const src=img(n+'_'+x);
  if(i.getAttribute('src')!==src)i.src=src;
  i.dataset.n=n;
  i.dataset.pose=x;
}
function listen(i){
  i.classList.add('dim');
  i.classList.remove('react');
  if(i.classList.contains('on') && ['talk','shout','notes','lens','resolve','point'].includes(i.dataset.pose))
    pose(i,i.dataset.n,'normal');
}
// Paired gestures (questions, proof and mistakes) must remain visible together.
function show(w,x,paired=false){
  const n=real(w);
  if(n==='kagi')return;
  const left=n===S.who, i=$(left?'#left':'#right');
  if(!paired)listen($(left?'#right':'#left'));
  pose(i,n,x);
  i.classList.add('on');
  i.classList.remove('dim','react');
  void i.offsetWidth;
  i.classList.add('react');
}
const clearCast=()=>{for(const i of[$('#left'),$('#right')])i.classList.remove('on','dim','mid','react','far','miss')};
function type(node,who,html,done){ node.innerHTML=html; const ls=[]; (function go(n){[...n.childNodes].forEach(c=>{ if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=el('span','ch');s.textContent=ch;ls.push(s);f.append(s)});c.replaceWith(f)}else go(c)})})(node);
  let i=0,over=false; const fin=()=>{if(over)return;over=true;clearInterval(t);ls.forEach(s=>s.classList.add('on'));done&&done()}; const t=setInterval(()=>{ if(!node.isConnected||i>=ls.length)return fin(); ls[i].classList.add('on'); if(i%2===0&&ls[i].textContent.trim())Snd.babble(who); i++; },34); return {fin,get over(){return over}}; }
function line([w,x,t]){ return new Promise(res=>{ const my=run,n=real(w),box=$('#talk'); t=tr(t); const ja=isJa(t);
  box.hidden=false; box.className=(n==='kagi'?'cat ':'')+(ja?'ja':''); $('#who').textContent=NAMES[n][0]; $('#who').dataset.n=n; $('#next').classList.remove('on','nudge');
  if(n==='kagi'){
    const cat=$('#kagi');
    cat.dataset.pose=x;
    cat.src=img('kagi_'+x);
    for(const i of[$('#left'),$('#right')])listen(i);
  }else show(w,x);
  if(x==='panic')Snd.uhoh();
  if(x==='notes')Snd.page();
  if(x==='lens')Snd.lift();
  if(x==='win')Snd.star(1);
  if(x==='tell' && n==='ben')Snd.snap();
  if(x==='tell' && ['mei','sumi'].includes(n))Snd.star(0);
  if(x==='shock')n==='kagi'?Snd.uhoh():Snd.hurt();
  const ty=type($('#words'),n,ja?t:eng(t),()=>$('#next').classList.add('on')),t0=Date.now();
  /* only the red arrow or the space bar moves the story on, so tapping words is always safe */
  const nx=$('#next'); let ready=0; const off=()=>{nx.onclick=box.onclick=null;removeEventListener('keydown',key)};
  const go=()=>{ if(my!==run)return off(); if(Date.now()-t0<180)return; if(!ty.over){ready=Date.now()+250;return ty.fin()} if(Date.now()<ready)return; off();Snd.tap();res(); };
  const key=e=>{ if(e.key!==' ')return; e.preventDefault(); if(!e.repeat&&!$('#over').firstChild)go() };
  nx.onclick=e=>{e.stopPropagation();nx.blur();go()}; addEventListener('keydown',key);
  box.onclick=()=>{ if(!ty.over)return ty.fin(); nx.classList.remove('nudge');void nx.offsetWidth;nx.classList.add('nudge') };
  line.off=off; }); }
async function talk(ls){ for(const l of ls)await line(l); $('#talk').hidden=true; }

/* ---------- the helper (Kagi, or your partner when Kagi is gone) ---------- */
const helper=()=>S.helper==='pal'?pal():'kagi', hpic=x=>helper()==='kagi'?img('kagi_'+(x||'think')):img(helper()+(['happy','shock'].includes(x)?'_'+x:'')+'_head');
const hintBtn=()=>`<button class="kagiBtn ${helper()==='kagi'?'':'face'}"><img src="${hpic()}" alt=""><b>ヒント</b></button>`, hinted=()=>{S.h++;save()};
let tipT; function tip(t,x='think',stay){ noTip(); const b=el('div','tip',`<img src="${hpic(x)}" alt=""><p>${tr(t)}</p>`); $('#game').append(b); Snd.babble(helper()); if(b.querySelector('.w')){const x=el('button','tx','✕');x.onclick=()=>b.remove();b.append(x)}else b.onclick=()=>b.remove(); clearTimeout(tipT); if(!stay)tipT=setTimeout(()=>b.remove(),Math.max(4200,t.length*150)); }
const noTip=()=>document.querySelectorAll('.tip').forEach(e=>e.remove());
const shake=()=>{const g=$('#game');g.classList.remove('shake');void g.offsetWidth;g.classList.add('shake')};
const view=(...n)=>{const v=$('#view');v.innerHTML='';v.append(...n);return v};
const stepName=t=>{$('#step').innerHTML=t;$('#hud').hidden=!t}, hearts=()=>{$('#hearts').innerHTML=Array.from({length:FULL},(_,i)=>`<i class="${i<S.hearts?'':'off'}">♥</i>`).join('')};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const setBg=b=>{S.bg=b;$('#room').style.backgroundImage=`url(${img('bg_'+b)})`;fit()};

/* ---------- clue cards, notebook ---------- */
const clue=k=>C.clues[k], cpic=k=>img('card_'+tr(clue(k).img||k));
const clueCard=k=>`<img src="${cpic(k)}" alt=""><div><p>${eng(tr(clue(k).en))}</p><small>${tr(clue(k).ja)}</small></div>`;
function getClue(k){ return new Promise(res=>{ Snd.clue(); const b=$('#card'),c=clue(k); b.hidden=false; b.innerHTML=`<div class="big"><h3>しょうこ ゲット！</h3><div class="clue">${clueCard(k)}</div><div class="cat"><img src="${hpic('lens')}" alt=""><p>${tr(c.say)}</p></div><button class="go">OK ▶</button></div>`; b.querySelector('.go').onclick=()=>{b.hidden=true;Snd.tap();if(!S.clues.includes(k))S.clues.push(k);save();res()}; }); }
const lastAsk=()=>{for(let i=S.i;i>=0;i--)if(C.flow[i]?.ask)return C.flow[i].ask;return null}, colWho=A=>A.board||A.who;
const cell=(c,v)=>v===true?'<b class="o">○</b>':v===false?'<b class="x">×</b>':(o=>`<span class="v"><i>${o[1]}</i>${o[2]}</span>`)(c.opts.find(o=>o[0]===v));
function grid(A,mark,pick){ const G=S.grid[A.id||'a']||{}; let h='<table class="grid"><tr><th></th>'+A.cols.map(c=>`<th><span>${c.pic}</span>${c.ja}</th>`).join('')+'</tr>'; if(A.crit&&Object.keys(A.crit).length)h+=`<tr class="need"><th>🔎 ${A.critName||'はんにんは…'}</th>`+A.cols.map(c=>`<td>${c.q in A.crit?cell(c,A.crit[c.q]):''}</td>`).join('')+'</tr>';
  for(const p of colWho(A))h+=`<tr data-p="${real(p)}" class="${pick?'pick':''}"><th><img src="${img(real(p)+'_head')}" alt="">${name(p)[0]}</th>`+A.cols.map(c=>{const v=(G[p]||{})[c.q],m=mark&&mark[0]===p&&mark[1]===c.q;return `<td data-c="${c.q}" class="${m?'now':''}">${v==null?(m?'？':''):cell(c,v)}</td>`}).join('')+'</tr>';
  return h+'</table>'; }
function notebook(tab='people'){ const o=$('#over'),A=lastAsk(); Snd.page(); noTip();
  const page={ people:()=>A?grid(A):'<p class="empty">まだ だれとも はなして いないよ。</p>', clues:()=>`<div class="cards ${S.clues.length>6?'many':''}">`+(S.clues.map(k=>`<div class="clue">${clueCard(k)}</div>`).join('')||'<p class="empty">まだ しょうこが ないよ。</p>')+'</div>',
    talk:()=>[...new Set(S.log.map(l=>l[0]))].map(p=>`<div class="log"><img src="${img(real(p)+'_head')}" alt=""><div>${S.log.filter(x=>x[0]===p).map(x=>`<p><em>${eng(x[1])}</em>${eng(x[2])}</p>`).join('')}</div></div>`).join('')||'<p class="empty">まだ だれとも はなして いないよ。</p>' };
  o.innerHTML=`<div class="book"><nav>${[['people','👥 ひと'],['clues','🔎 しょうこ'],['talk','💬 きろく']].map(([k,t])=>`<button data-t="${k}" class="${k===tab?'on':''}">${t}</button>`).join('')}<button class="x">✕ とじる</button></nav><section>${page[tab]()}</section></div>`;
  o.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>notebook(b.dataset.t)); o.querySelector('.x').onclick=()=>{o.innerHTML='';Snd.page()}; }

/* ---------- sentence builder, shared by asking, guessing and explaining ----------
   groups: 2 or 3 lists of tiles [id, English, Japanese or picture].  The last list is the picture tiles. */
function builder(tray,groups,o){ let pick=groups.map(()=>null); const last=groups.length-1;
  function draw(glow={},three){ tray.className='tray g'+groups.length; const slots=groups.map((g,i)=>{const t=g.find(t=>t[0]===pick[i]);return `<span>${t?tr(t[1]):'…'}</span>`}).join('');
    tray.innerHTML=hintBtn()+groups.slice(0,last).map(()=>'<div class="st"></div>').join('')+`<div class="mid"><div class="slots">${slots}<em>${o.end}</em></div><button class="askBtn" ${pick.every(x=>x)?'':'disabled'}>${o.btn}</button></div><div class="endt n${groups[last].length}"></div>`;
    groups.slice(0,last).forEach((g,i)=>g.forEach((t,j)=>{const b=el('button',`tile c${j}${pick[i]===t[0]?' on':''}${glow[i]===t[0]?' glow':''}`,`<b lang="en">${tr(t[1])}</b><i>${t[2]||''}</i>`);b.dataset.id=t[0];b.onclick=()=>{pick[i]=t[0];Snd.tap();draw(glow,three)};tray.querySelectorAll('.st')[i].append(b)}));
    groups[last].forEach(t=>{const b=el('button',`tile e${pick[last]===t[0]?' on':''}${three&&!three.includes(t[0])?' fade':''}`,`<span>${t[2]}</span><b lang="en">${tr(t[1])}</b>`);if(t[1].length>11&&t[1].includes(' '))b.classList.add('long');b.dataset.id=t[0];b.onclick=()=>{pick[last]=t[0];Snd.tap();draw(glow,three)};tray.querySelector('.endt').append(b)});
    if(o.guide){
      const index=pick.indexOf(null);
      const next=index<0?tray.querySelector('.askBtn'):index===last?tray.querySelector('.endt'):tray.querySelectorAll('.st')[index];
      next.classList.add('nextPick');
      if(pick.some(Boolean))o.guide();
    }
    tray.querySelector('.kagiBtn').onclick=()=>o.hint(three); tray.querySelector('.askBtn').onclick=()=>{const k=pick.join(' '),t=groups.map((g,i)=>tr(g.find(t=>t[0]===pick[i])[1])).join(' ')+o.end;o.send(k,t,[...pick])}; }
  return {draw,clear(){pick=groups.map(()=>null)},drop(i){pick[i]=null}}; }

/* ---------- STEP: look (tap the picture; dark = search with a torch) ---------- */
let stopSearch;
function look(d){ return new Promise(res=>{
  clearCast();
  const my=run,need=d.spots.filter(l=>l.clue),r=$('#room');
  const count=()=>need.filter(l=>S.clues.includes(l.clue)).length;
  let glint,busy=false;
  function update(){
    if(count()===need.length)return finish();
    stepName(`<b>${d.bag?'🎒 カバンを 見る':d.dark?'🔦 くらやみを さがす':'🔎 しらべる'}</b> しょうこ ${count()} / ${need.length}`);
    glint=setTimeout(()=>r.classList.add('help'),count()?9000:d.dark?26000:14000);
  }
  tip(d.tip||`あやしい ところを タップ してね。しょうこは ${need.length}つ あるよ！`);
  r.innerHTML=''; r.classList.add(d.bag?'zoom':'search');fit();
  let lx=0,ly=0,px=0,py=0,dk;
  if(d.dark){ dk=el('div','darkness'); $('#view').append(dk); const mv=e=>{const b=$('#game').getBoundingClientRect();lx=e.clientX-b.left;ly=e.clientY-b.top;dk.style.setProperty('--x',lx+'px');dk.style.setProperty('--y',ly+'px')}; r.onpointerdown=e=>{px=lx;py=ly;mv(e)}; r.onpointermove=mv; lx=innerWidth*.5;ly=innerHeight*.5; dk.style.setProperty('--x',lx+'px');dk.style.setProperty('--y',ly+'px'); }
  stopSearch=()=>{clearTimeout(glint);r.innerHTML='';r.className='';r.onpointerdown=r.onpointermove=null;fit();stopSearch=null};
  function finish(){stopSearch();noTip();stepName('');view();res()}
  d.spots.forEach(l=>{ const b=el('button','spot'+(l.clue?' key':'')+(d.bag?' bag':''),d.bag?`<b>${name(l.who)[0]}</b>`:''),[x,y,w,h]=l.at; Object.assign(b.style,{left:x/16+'%',top:y/9+'%',width:w/16+'%',height:h/9+'%'}); if(l.img){const im=el('img','prop');im.src=img(tr(l.img));b.append(im)} if(l.clue){b.dataset.clue=l.clue;if(S.clues.includes(l.clue))b.classList.add('done')}
    b.setAttribute('aria-label',d.bag?name(l.who)[0]:'しらべる '+(d.spots.indexOf(l)+1));
    b.onclick=async e=>{ if(busy||my!==run||b.classList.contains('done'))return; if(d.dark&&e.isTrusted&&e.clientX){const q=b.getBoundingClientRect(),g=$('#game').getBoundingClientRect(),cx=Math.max(q.left-g.left,Math.min(px,q.right-g.left)),cy=Math.max(q.top-g.top,Math.min(py,q.bottom-g.top));if(Math.hypot(cx-px,cy-py)>innerWidth*.13)return}
      if(!l.clue){
        Snd.tap();return tip((l.en?eng(tr(l.en))+'<br>':'')+tr(l.ja));
      }
      busy=true;noTip();clearTimeout(glint);r.classList.remove('help');
      await getClue(l.clue);
      if(my!==run)return;
      b.classList.add('done');busy=false;update();
    };
    r.append(b);
  });
  update();
}); }

/* ---------- STEP: ask ---------- */
function ask(A){ return new Promise(res=>{ const G=S.grid[A.id||'a']=S.grid[A.id||'a']||{},colsFor=p=>A.cols.filter(c=>p in c.v),left_=p=>colsFor(p).find(c=>(G[p]||{})[c.q]==null),all=()=>A.who.every(p=>!left_(p));
  if(all())return res();
  let who=A.who.find(p=>left_(p)),hint=0,busy=false;
  const nm=()=>stepName(A.who.length>1?'<b>👆 かおを タップで こうたい</b>':'<b>💬 しつもん する</b>');
  const faces=el('div','faces'),tray=el('div','tray'),bub=el('div','bubble'),qb=el('div','bubble q');
  const guide=el('div','topic');
  guide.setAttribute('aria-live','polite');
  view(faces,guide,bub,qb,tray);
  function drawFaces(){
    faces.innerHTML='';
    if(A.who.length<2)return;
    for(const p of A.who){
      const cols=colsFor(p),n=cols.filter(c=>G[p]?.[c.q]!=null).length,done=n===cols.length;
      const f=el('button',done?'complete':p===who?'on':'',
        `<span><img src="${img(real(p)+'_head')}" alt=""></span><b>${name(p)[0]}</b><i>${done?'✓ OK':(p===who?'いま ':'')+n+' / '+cols.length}</i>`);
      f.dataset.p=p;f.disabled=done;
      f.setAttribute('aria-pressed',String(p===who));
      f.onclick=()=>{if(!busy&&p!==who&&!done)switchTo(p)};
      faces.append(f);
    }
  }
  function promptTopic(){
    const c=left_(who);
    bub.hidden=qb.hidden=true;
    guide.innerHTML=`<b>${name(who)[1]}に きいてみよう</b><p>${c.pic} ${c.ja}？</p>`;
  }
  const B=builder(tray,A.groups,{end:'?',btn:'きく！',hint:help,send,guide:promptTopic});
  function switchTo(p){
    who=p;hint=0;B.clear();noTip();Snd.page();meet();
  }
  function meet(){
    faces.inert=false;nm();promptTopic();drawFaces();
    show('me','normal');show(who,'normal',true);
    $('#left').classList.remove('dim');
    busy=false;B.draw();
  }
  function help(three){ hinted(); const c=left_(who); const k=c.q.split(' '); hint++; const glow={}; k.slice(0,-1).forEach((x,i)=>glow[i]=x);
    if(hint<=2)return tip(c.hints[hint-1]); if(hint===3){tip(`「${k.slice(0,-1).map((x,i)=>tr(A.groups[i].find(t=>t[0]===x)[1])).join(' ')} …」を つかうよ。`);return B.draw(glow)} tip('ことばを 3つに しぼったよ。どれかな？');B.draw(glow,c.three); }
  async function send(k,txt,pick){ busy=true; faces.inert=true;noTip(); const my=run,ans=A.a[k]; tray.classList.add('away'); show('me',S.q%3===2?'notes':'talk'); $('#right').classList.remove('dim'); qb.hidden=false; bub.hidden=true;
    await new Promise(r=>type(qb,S.who,eng(txt),r)); await wait(420); if(my!==run)return; show('me',S.q%3===1?'lens':'normal');
    const speak=async(x,t)=>{ show(who,x,true); bub.hidden=false; await new Promise(r=>type(bub,real(who),eng(tr(t)),r)); await wait(500); };
    if(!ans){ Snd.silly(); await speak('puzzled' in (A.no||{})?'normal':real(who)===pal()?'stuck':real(who)==='phantom'?'normal':'puzzled','Sorry?'); if(my!==run)return; const th=el('div','think',`${A.groups.at(-1).find(t=>t[0]===pick.at(-1))[2]}<i>？</i>`); $('#view').append(th); tip(A.bad[k]||A.bad[pick[0]]||'ことばの くみあわせを かえて みよう。'); await wait(1700); th.remove(); if(my!==run)return; busy=false;faces.inert=false; B.drop(A.groups.length-1); return B.draw(); }
    const an=ans[who]; if(!S.log.some(l=>l[0]===who&&l[1]===txt)){S.q++;S.log.push([who,txt,tr(an[1])]);save()} nm(); await speak(...an); if(my!==run)return;
    const c=A.cols.find(c=>c.q===k&&who in c.v),nt=(A.note||{})[k+' '+who]; B.clear(); hint=0;
    if(c&&(G[who]||{})[k]==null){
      await file(c);if(my!==run)return;
      drawFaces();
      if(all()){await wait(700);if(my!==run)return;noTip();view();return res()}
      if(!left_(who))return switchTo(A.who.find(p=>left_(p)));
      promptTopic();
    }
    if(nt)tip(nt);
    faces.inert=false;busy=false;B.draw();
  }
  function file(c){ return new Promise(r=>{ tray.className='tray file'; const val=typeof c.v[who]==='function'?c.v[who]():c.v[who], opts=c.opts; tray.innerHTML=`<div class="left">${grid(A,[who,c.q])}</div><div class="right"><p>${name(who)[1]}は「<b>${c.ja}</b>」？</p><div class="${opts?'opts':'ox'}">${opts?opts.map(o=>`<button data-v="${o[0]}"><i>${o[1]}</i>${o[2]}</button>`).join(''):'<button class="o" data-v="true">○</button><button class="x" data-v="false">×</button>'}</div></div>`; Snd.page();
    tray.querySelectorAll('.right button').forEach(bt=>bt.onclick=()=>{ if(bt.dataset.v!==String(val)){ Snd.no(); bt.disabled=true; bub.querySelectorAll('.w').forEach(w=>{if(c.key?c.key.test(w.dataset.k):/^(yes|no|can|can't|do|don't|am|not)$/.test(w.dataset.k))w.classList.add('look')}); return tip('こたえを もういちど よんで みよう。ひかる ことばを タップ！'); }
      noTip(); (G[who]=G[who]||{})[c.q]=val; save(); Snd.stamp(); const td=tray.querySelector('td.now'); td.innerHTML=cell(c,val); td.firstChild.classList.add('in'); tray.querySelector('.right').innerHTML='<p>ノートに かいたよ！</p>'; setTimeout(r,850); }); }); }
  meet(); }); }

/* ---------- STEP: fit (who matches the clues?) and choose (pick a picture) ---------- */
function fitStep(d){ return new Promise(res=>{ clearCast(); const A=lastAsk(); stepName('<b>🧠 かんがえる</b>'); const b=el('div','book solo',`<section><h3>${tr(d.q||'はんにんの しょうこと おなじ 人は だれ？')}</h3>${grid(A,0,1)}<button class="none">${d.none||'だれも いない'}</button></section>`); view(b); Snd.page();
  const win=()=>{noTip();if(d.ans){Snd.clue();setTimeout(()=>{view();res()},700)}else{shake();Snd.uhoh();b.classList.add('shakeit');setTimeout(()=>{view();res()},1100)}};
  b.querySelectorAll('tr.pick').forEach(tr_=>tr_.onclick=()=>{ const p=tr_.dataset.p; if(d.ans&&real(d.ans)===p){tr_.classList.add('good');return win()} Snd.no(); const G=S.grid[A.id||'a'],pk=colWho(A).find(x=>real(x)===p),c=A.cols.find(c=>A.crit&&c.q in A.crit&&G[pk][c.q]!==A.crit[c.q]); if(c){const td=tr_.querySelector(`[data-c="${c.q}"]`);td.classList.add('bad');setTimeout(()=>td.classList.remove('bad'),1600);} tip(d.no&&d.no[p]||`${NAMES[p][1]}は「${c?c.ja:''}」が ちがうよ。`); });
  b.querySelector('.none').onclick=()=>{ if(!d.ans)return win(); Snd.no(); tip(d.noNone||'よく 見て。ぴったりの 人が いるよ！'); }; }); }
function choose(d){ return new Promise(res=>{ clearCast(); stepName(`<b>${d.name||'🧠 かんがえる'}</b>`); const b=el('div','book solo',`<section><h3>${tr(d.q)}</h3><div class="three n${d.opts.length}">${d.opts.map((o,i)=>`<button data-i="${i}">${o.who?`<img class="f" src="${img(real(o.who)+'_head')}" alt=""><b>${name(o.who)[0]}</b>`:''}${o.en?`<p>${eng(tr(o.en))}</p>`:''}${o.ja?`<p>${tr(o.ja)}</p>`:''}${o.pic?`<span class="pic">${o.pic}</span>`:''}${o.clue?`<img class="c" src="${cpic(o.clue)}" alt="">`:''}</button>`).join('')}</div></section>`); view(b); Snd.page(); if(d.tip)tip(d.tip);
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{ const o=d.opts[x.dataset.i]; if(!o.ok&&!d.any){Snd.no();x.classList.add('no');return tip(o.no)} noTip();Snd.clue();x.classList.add('yes'); if(d.any){S.pick=[o.pic,o.en];save()} setTimeout(()=>{view();res()},900) }); }); }

/* ---------- STEP: state (find the lie) ---------- */
function state(d){ return new Promise(res=>{ clearCast(); $('#game').classList.add('hot'); Snd.tune('tense'); $('#hearts').hidden=false; hearts(); stepName(`<b>⚡ ${d.name||'ウソを 見つける'}</b>`); let i=0,hint=0,busy=false; const p=el('div','state'); view(p); const face=x=>{show(d.who,x);$('#right').classList.add('mid')};
  // Pressure depends on how many statements were pressed, never which one is false.
  const pressed=new Set();
  function draw(more){
    const s=d.lines[i];
    if(more)pressed.add(i);
    const reaction=d.reaction||'tell';
    if(more && pressed.size>1 && d.who==='ben')Snd.snap();
    face(more ? (pressed.size>1?reaction:'talk') : (s.face||'talk'));
    p.innerHTML=`<div class="say ${more?'more':''}"><small>${i+1} / ${d.lines.length}</small><p></p></div><div class="ctl"><button class="pv" ${i?'':'disabled'}>◀</button><button class="press"><b lang="en">Really?</b><i>もっと きく</i></button><button class="ev">🔎 しょうこを 見せる</button><button class="hp" aria-label="ヒント"><img src="${hpic()}" alt=""></button><button class="nx" ${i<d.lines.length-1?'':'disabled'}>▶</button></div>`;
    type(p.querySelector('.say p'),real(d.who),eng(tr(more?s.more:s.say))); p.querySelector('.pv').onclick=()=>{if(busy)return;i--;Snd.page();draw()}; p.querySelector('.nx').onclick=()=>{if(busy)return;i++;Snd.page();draw()}; p.querySelector('.press').onclick=()=>{if(!busy){Snd.tap();draw(!more)}}; p.querySelector('.hp').onclick=()=>{hinted();tip(d.hints[Math.min(hint++,d.hints.length-1)])}; p.querySelector('.ev').onclick=()=>{if(!busy)evid()}; }
  function evid(){ noTip(); Snd.page(); const o=$('#over'); o.innerHTML=`<div class="book pickC"><nav><h3>「${eng(tr(d.lines[i].say))}」 に 見せる しょうこは？</h3><button class="x">✕ もどる</button></nav><section><div class="cards ${S.clues.length>6?'many':''}">${S.clues.map(k=>`<div class="clue btn" data-k="${k}">${clueCard(k).replace(/<\/div>$/,'<button>これ！</button></div>')}</div>`).join('')}</div></section></div>`; o.querySelector('.x').onclick=()=>{o.innerHTML='';Snd.page()}; o.querySelectorAll('.clue button').forEach(b=>b.onclick=()=>{o.innerHTML='';present(b.closest('.clue').dataset.k)}); }
  async function present(k){ const my=run,s=d.lines[i]; busy=true;
    if(s.clue&&[].concat(s.clue).includes(k)){ noTip(); view(); Snd.tune(''); await cutIn(d,k,s); if(my!==run)return; $('#hearts').hidden=true; $('#game').classList.remove('hot'); res(); return }
    S.hearts--; S.lost++; save(); hearts(); Snd.hurt(); shake(); face('happy'); show('me',S.lost%2?'panic':'stuck',true); $('#left').classList.add('miss'); p.querySelector('.say p').innerHTML=eng('No, no, no!');
    await wait(800);
    if(my!==run)return;
    $('#left').classList.remove('on','miss');
    if(S.hearts<=0){ await line([helper(),helper()==='kagi'?'shock':'stuck','ハートが なくなっちゃった！ でも だいじょうぶ。ノートは のこって いるよ。もういちど はじめから よんで みよう。']); if(my!==run)return; $('#talk').hidden=true; S.hearts=FULL; save(); hearts(); i=0; busy=false; return draw(); }
    tip(s.clue?'その しょうこじゃ ないみたい。でも、その ことばは あやしい…！':'その ことばは、しょうこと あって いるか かんけい ないみたい。'); await wait(900); if(my!==run)return; busy=false; draw(); }
  draw(); if(d.tip!==0)tip(d.tip||'◀ ▶ で ことばを よんで、ウソの ことばに しょうこを 見せよう！'); }); }
// Keep the selected clue between the two actors so the payoff shows what worked.
async function cutIn(d,k,line){
  const c=$('#cut'),my=run,round=d.reaction==='grip'?1:d.who==='phantom2'?2:0;
  const [gesture,words]=C.no===10
    ? [['notes','Look!'],['shout','Really?!'],['point','Got it!']][round]
    : [['point','Really?!'],['notes','Look!'],['shout','Wait!']][(C.no-1)%3];
  const witness=d.reaction||(d.who==='phantom'?'shock':'tell');
  c.innerHTML=`<div class="reveal ${S.who}">
    <img class="presenter" src="${img(S.who+'_'+gesture)}" alt="">
    <img class="beforeProof" src="${img(real(d.who)+'_'+(line.face||'talk'))}" alt="">
    <img class="witness" src="${img(real(d.who)+'_'+witness)}" alt="">
    <i class="shockMark" aria-hidden="true">${round===2?'!!!':d.who==='ben'?'?!':'!!'}</i>
    <img class="exhibit" src="${cpic(k)}" alt="">
    <strong lang="en">${words}</strong></div>`;
  c.hidden=false;
  Snd.slam(); shake();
  await wait(630);
  if(my!==run)return;
  c.querySelector('.reveal').classList.add('impact');
  if(d.who==='ben')Snd.snap();else Snd.stamp();
  await wait(480);
  if(my!==run)return;
  await compareEvidence(c,d,k,line);
  if(my!==run)return;
  c.hidden=true; c.innerHTML=''; clearCast();
}


/* ---------- STEP: explain ---------- */
function explain(d){ return new Promise(res=>{ clearCast(); show('me','notes'); show(d.who,d.face||'sorry',true); stepName('<b>✏️ えいごで せつめい する</b>'); const done=[]; let hint=0; const tray=el('div','tray'),list=el('div','proof'); view(list,tray);
  const slots=()=>{list.innerHTML=Array.from({length:d.n},(_,i)=>`<p class="${done[i]?'ok':''}">${done[i]?eng(done[i][1]):`${d.n>1?i+1+'. ':''}…`}</p>`).join('')};
  const B=builder(tray,d.groups,{end:'.',btn:'いう！',hint(){hinted();tip(d.hints[Math.min(hint++,d.hints.length-1)])},async send(k,t){ const my=run; if(!d.ok.includes(k)||done.some(x=>x[0]===k)){Snd.no();tip(done.some(x=>x[0]===k)?'それは もう いったよ。もう 1つ あるね。':(d.bad||{})[k]||d.no);B.clear();return B.draw()} noTip();done.push([k,t]);Snd.stamp();shake();show('me',done.length===d.n?'resolve':'shout');show(d.who,d.hit||(done.length===d.n?'shock':'tell'),true);B.clear();B.draw();slots();if(done.length===d.n){tray.remove();await wait(1700);if(my!==run)return;view();res()} }});
  slots(); B.draw(); if(d.tip)tip(d.tip); }); }

/* ---------- STEP: letter card, end ---------- */
function letter(){ return new Promise(res=>{ clearCast(); Snd.clue(); const b=$('#card'); b.hidden=false; b.innerHTML=`<div class="big phantom"><button class="flip"><span class="fr"><img src="${img('card_letter')}" alt=""></span><span class="bk" lang="en">${C.letter}</span></button><p>カードを めくって みよう</p></div>`; let f=0; b.querySelector('.flip').onclick=async e=>{ if(f)return; f=1; e.currentTarget.classList.add('on'); Snd.uhoh(); b.querySelector('p').textContent=C.no===1?`「${C.letter}」…？ これは だれからの メッセージだろう？`:`ファントムの 文字は「${C.letter}」！`; const g=el('button','go','つぎへ ▶'); await wait(900); b.querySelector('.big').append(g); g.onclick=()=>{b.hidden=true;res()} }; }); }
const got=()=>Object.keys(P.done).map(n=>CASES[n]?.letter).filter(Boolean);
async function end(){ clearCast(); stepName(''); Snd.tune('happy'); show('me',S.lost===0?'win':'happy'); const few=C.few,st=[1,S.lost===0,few?S.q<=few:S.h<=3],n=st.filter(Boolean).length; const before=badgeCount(); (P.stamps??={})[S.who]=true; P.done[C.no]=Math.max(n,P.done[C.no]||0); P.save=null; keep(); const L=got();
  const v=el('div','end',`<h1 lang="en">${C.no===10?'THE END':'CASE CLOSED!'}</h1><h2>じけん ${C.no}「${C.ja}」 かいけつ！</h2><ul>${[['じけんを かいけつ した',''],['ハートを 1つも なくさなかった',''],few?[`しつもん ${few}こ までで かいけつ`,`${S.q}こ`]:['ヒント 3かい までで かいけつ',`${S.h}かい`]].map((r,i)=>`<li class="${st[i]?'':'off'}"><i>★</i>${r[0]}<small>${r[1]}</small></li>`).join('')}</ul><div class="used"><b>きょう つかった えいご</b>${C.used.map(u=>`<p>${eng(u)}</p>`).join('')}</div>${C.no===10?`<div class="dream">${S.pick?S.pick[0]+' '+eng(`I want to be ${S.pick[1]}!`):''}</div>`:`<div class="letters">${Array.from({length:9},(_,i)=>`<span class="${L[i]?'got':''}">${L[i]||'?'}</span>`).join('')}</div>`}<div class="bt"><button class="again">もういちど</button><button class="brd">じけんを えらぶ</button>${CASES[C.no+1]?'<button class="nxt">つぎの じけん ▶</button>':''}</div>`); view(v);
  const earned=badgeCount()-before;
  const book=el('button','stampEnd',`★ スタンプ ${earned?'+'+earned:badgeCount()+'/'+badges().length}`);
  book.onclick=album;v.append(book);
  v.querySelectorAll('li').forEach((l,i)=>setTimeout(()=>{l.classList.add('in');if(st[i])Snd.star(i)},500+i*450)); v.querySelector('.again').onclick=()=>begin(C.no); v.querySelector('.brd').onclick=board; const nx=v.querySelector('.nxt'); if(nx)nx.onclick=()=>begin(C.no+1); confetti(); }
function confetti(){ const c=el('div','conf'); for(let i=0;i<50;i++){const p=el('i');Object.assign(p.style,{left:Math.random()*100+'%',background:['#e8505b','#ffc531','#4b9be0','#58b368','#fff'][i%5],animationDelay:Math.random()*2+'s',animationDuration:2.6+Math.random()*2+'s'});c.append(p)} $('#game').insertBefore(c,$('#cast')); setTimeout(()=>c.remove(),7000); }

/* ---------- running a case ---------- */
const DO={ talk, look, ask, fit:fitStep, choose, state, explain, letter, get:getClue, bg:async b=>{clearCast();setBg(b)}, party:async()=>{Snd.tune('happy');confetti()}, tune:async t=>Snd.tune(t), helper:async h=>{S.helper=h}, drop:async k=>{S.clues=S.clues.filter(c=>!k.includes(c))}, ...GAMES };
const QUIET=['bg','party','tune','helper','drop','get'];
async function begin(no,sv){ reset(); C=CASES[no]; S=sv||{who:P.who,no,i:0,clues:[],grid:{},log:[],hearts:FULL,lost:0,q:0,h:0,helper:'kagi',bg:C.bg}; const my=run; setBg(S.bg); preload(); Snd.start(); Snd.tune('look'); if(!sv)await caseCard(); if(my!==run)return;
  for(;S.i<C.flow.length;S.i++){ const st=C.flow[S.i],k=Object.keys(st)[0]; save(); if(k==='talk')stepName('<b>📖 おはなし</b>'); $('#hearts').hidden=k!=='state'; $('#bNote').hidden=!S.clues.length&&!S.log.length; await DO[k](st[k]); if(my!==run)return; if(!QUIET.includes(k))noTip(); if(k==='state')Snd.tune('look'); } end(); }
async function caseCard(){ const c=$('#card'); c.hidden=false; c.innerHTML=`<div class="case"><small lang="en">CASE ${C.no}</small><h1 lang="en">${C.en}</h1><p>${C.ja}</p><img src="${img('card_'+C.pic)}" alt=""></div>`; Snd.clue(); await wait(2300); c.hidden=true; }
function preload(){
  const s=new Set(['normal','talk','shout','happy','win','notes','panic','point','resolve','lens'].map(x=>S.who+'_'+x));
  if(C.no<9)for(const pose of ['think','lens','shock','happy'])s.add('kagi_'+pose);
  for(const st of C.flow){
    for(const [w,x] of st.talk||[]){
      s.add(real(w)+'_'+x);
      s.add(real(w)+'_normal');
    }
    for(const p of st.ask?.who||[]){
      for(const x of ['normal','talk','happy',...Object.values(st.ask.a).map(a=>a[p]?.[0]).filter(Boolean)])
        s.add(real(p)+'_'+x);
    }
    if(st.state){
      const n=real(st.state.who);
      for(const x of ['happy','shock','talk','tell',st.state.reaction].filter(Boolean))s.add(n+'_'+x);
    }
    if(st.bg)s.add('bg_'+st.bg);
  }
  s.forEach(n=>{new Image().src=img(n)});
}

function reset(){ run++; stopSearch?.(); line.off&&line.off(); clearCast(); noTip(); view(); $('#over').innerHTML=''; $('#cut').innerHTML=''; $('#cut').hidden=$('#card').hidden=$('#talk').hidden=true; $('#desk').hidden=true; $('#room').innerHTML=''; $('#room').className=''; $('#room').onpointerdown=$('#room').onpointermove=null; $('#game').className=''; $('#hearts').hidden=true; document.querySelectorAll('.conf,.pop').forEach(e=>e.remove()); }

/* ---------- title and case board ---------- */
const snd=()=>$('#bSound').textContent=Snd.muted?'🔇':'🔊';
function title(){ reset(); S={who:P.who}; setBg('class'); stepName(''); Snd.tune('happy'); const n=Object.keys(P.done).length; const v=el('div','title',`<div class="logo"><small>えいごで きいて、ウソを 見やぶれ！</small><h1 lang="en"><span>Little</span><span>Detective</span></h1></div>
  <button class="hero akari" data-w="akari"><img src="${img('akari_full')}" alt=""><b lang="en">Akari<i>アカリ</i></b></button><button class="hero kai" data-w="kai"><img src="${img('kai_full')}" alt=""><b lang="en">Kai<i>カイ</i></b></button>
  <div class="menu"><p>たんていを えらんでね</p>${P.save?`<button class="cont">▶ つづきから <small>じけん ${P.save.no}・${NAMES[P.save.who][1]}</small></button>`:''}<div class="c1"><img src="${img('card_challenge')}" alt=""><span><small lang="en">10 CASES</small>かいけつ ${n} / 10</span><img class="mascot" src="${img('kagi_wink')}" alt="カギ"></div></div><button class="fs" aria-label="ぜんがめん">⛶</button><button class="snd">${Snd.muted?'🔇':'🔊'}</button>`); view(v);
  v.querySelectorAll('.hero').forEach(h=>h.onclick=()=>{Snd.start();Snd.clue();P.who=h.dataset.w;keep();board()}); const c=v.querySelector('.cont'); if(c)c.onclick=()=>begin(P.save.no,P.save);
  v.querySelector('.fs').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}; v.querySelector('.snd').onclick=e=>{Snd.start();Snd.toggle();e.currentTarget.textContent=Snd.muted?'🔇':'🔊';snd()}; }
function board(){ reset(); S={who:P.who}; setBg('office'); Snd.tune('happy'); stepName(`<b>🚋 たんてい じむしょ</b><button class="showAlbum">★ スタンプ ${badgeCount()} / ${badges().length}</button>`);
  $('#step .showAlbum').onclick=album; $('#bNote').hidden=true; const L=got(),open=n=>P.all||n===1||P.done[n-1]!=null||P.done[n]!=null; let taps=0;
  const v=el('div','board',`<div class="cork">${Object.values(CASES).map(c=>{const o=open(c.no),s=P.done[c.no];return `<button data-n="${c.no}" class="${o?'':'lock'} ${o&&s==null?'new':''}"><img src="${img('card_'+(o?c.pic:'letter'))}" alt=""><b lang="en">CASE ${c.no}</b><span>${o?c.ja:'？？？'}</span><em>${s!=null?'★'.repeat(s)+'☆'.repeat(3-s):o?'NEW!':'🔒'}</em></button>`}).join('')}</div><div class="letters">${Array.from({length:9},(_,i)=>`<span class="${L[i]?'got':''}">${L[i]||'?'}</span>`).join('')}</div>`); view(v);
  v.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(!open(n)){Snd.no();return tip('まえの じけんを かいけつすると ひらくよ。')}begin(n)}); v.querySelector('.letters').onclick=()=>{if(++taps===5){P.all=!P.all;keep();Snd.win();board()}}; }

$('#bNote').onclick=()=>notebook(); $('#bSound').onclick=()=>{Snd.toggle();snd()}; $('#bHome').onclick=()=>{S.no?board():title()}; $('#turn').onclick=()=>$('#turn').remove();
snd(); title();
