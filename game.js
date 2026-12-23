/* Little Detective: the engine. The words are in case1.js. */
const C=CASE,$=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},wait=ms=>new Promise(r=>setTimeout(r,ms));
const PPL=Object.keys(C.people),NAME={akari:['Akari','アカリ'],kai:['Kai','カイ'],kagi:['Kagi','カギ'],...C.people};
const FULL=5; let S,run=0;
const fresh=who=>({who,phase:'intro',clues:[],grid:{},log:[],hearts:FULL,lost:0,q:0,bags:[]});
const KEY='ld-case1',save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},wipe=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
const best=v=>{try{if(v!=null){localStorage.setItem('ld-best1',Math.max(v,best()))}return +localStorage.getItem('ld-best1')||0}catch(e){return 0}};
const img=n=>`img/${n}.webp`;

/* ---------- screen size: 1rem = 10 units of a 1366 x 598 screen ---------- */
function fit(){const w=innerWidth,h=Math.min(innerHeight,innerWidth*.8),u=Math.min(w/1366,h/598);document.documentElement.style.fontSize=u*10+'px';const G=$('#game').style;G.height=h+'px';G.top=(innerHeight-h)/2+'px';G.bottom='auto';
  const k=Math.max(w/1600,h/900),r=$('#room');r.style.width=1600*k+'px';r.style.height=900*k+'px';r.style.left=(w-1600*k)/2+'px';r.style.top=(h-900*k)/2+'px';}
addEventListener('resize',fit);fit();

/* ---------- English you can tap ---------- */
const KEYS=Object.keys(WORDS).sort((a,b)=>b.length-a.length);
function eng(t){ let out='',i=0,low=t.toLowerCase(); const edge=c=>!c||!/[a-z0-9']/.test(c);
  while(i<t.length){ const k=edge(low[i-1])&&KEYS.find(k=>low.startsWith(k,i)&&edge(low[i+k.length])); if(k){out+=`<span class="w" data-k="${k}">${t.substr(i,k.length)}</span>`;i+=k.length}else out+=t[i++]; } return `<span class="en" lang="en">${out}</span>`; }
let popT; function wordCard(e,k){ document.querySelectorAll('.pop').forEach(x=>x.remove()); const r=e.getBoundingClientRect(),[p,j]=WORDS[k],b=el('div','pop',`<span>${p}</span><b lang="en">${e.textContent}</b><i>${j}</i>`); document.body.append(b);
  const w=b.offsetWidth; b.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px'; let y=r.top-b.offsetHeight-8; b.style.top=(y<4?r.bottom+8:y)+'px'; Snd.tap(); clearTimeout(popT); popT=setTimeout(()=>b.remove(),2800); }
document.addEventListener('click',e=>{ Snd.start(); const w=e.target.closest('.w'); if(w){e.stopPropagation();e.preventDefault();wordCard(w,w.dataset.k)} else document.querySelectorAll('.pop').forEach(x=>x.remove()); },true);

/* ---------- people on the stage ---------- */
const real=w=>w==='me'?S.who:w;
function show(w,x){ const n=real(w); if(n==='kagi')return; const left=n===S.who,i=left?$('#left'):$('#right'); const src=img(n+'_'+x); if(!i.src.endsWith(src)){i.src=src} i.dataset.n=n; i.classList.add('on'); i.classList.remove('hop'); void i.offsetWidth; i.classList.add('hop'); $('#left').classList.toggle('dim',!left); $('#right').classList.toggle('dim',left); }
const clearCast=()=>{for(const i of[$('#left'),$('#right')]){i.classList.remove('on','dim')}};
function type(node,who,html,done){ node.innerHTML=html; const ls=[]; (function go(n){[...n.childNodes].forEach(c=>{ if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=el('span','ch');s.textContent=ch;ls.push(s);f.append(s)});c.replaceWith(f)}else go(c)})})(node);
  let i=0,over=false; const fin=()=>{if(over)return;over=true;clearInterval(t);ls.forEach(s=>s.classList.add('on'));done&&done()}; const t=setInterval(()=>{ if(!node.isConnected||i>=ls.length)return fin(); ls[i].classList.add('on'); if(i%2===0&&ls[i].textContent.trim())Snd.babble(who); i++; },34); return {fin,get over(){return over}}; }
/* one spoken line; waits for a tap */
function line([w,x,t]){ return new Promise(res=>{ const my=run,n=real(w),box=$('#talk'); if(typeof t==='object')t=t[S.who]; t=t.replace('{n}',NAME[S.who][0]); const ja=/[ぁ-んァ-ン]/.test(t);
  box.hidden=false; box.className=(n==='kagi'?'cat ':'')+(n===S.who?'me ':'')+(ja?'ja':''); $('#who').textContent=NAME[n][0]; $('#who').dataset.n=n; $('#next').classList.remove('on');
  if(n==='kagi'){$('#kagi').src=img('kagi_'+x);for(const i of[$('#left'),$('#right')])i.classList.add('dim')} else show(w,x);
  if(x==='shock')n==='kagi'?Snd.uhoh():Snd.hurt();
  const ty=type($('#words'),n,ja?t:eng(t),()=>$('#next').classList.add('on')); const t0=Date.now();
  const go=e=>{ if(e.target.closest('.w,#hud,.pop,#over,#card'))return; if(Date.now()-t0<180)return; if(my!==run){off();return} if(!ty.over){ty.fin();return} off();Snd.tap();res(); }; const off=()=>{$('#game').removeEventListener('click',go);removeEventListener('keydown',key)}; const key=e=>{if((e.key===' '||e.key==='Enter')&&!$('#over').firstChild)go({target:box})};
  $('#game').addEventListener('click',go); addEventListener('keydown',key); line.off=off; }); }
async function talk(ls){ for(const l of ls)await line(l); $('#talk').hidden=true; }
let tipT; function tip(t,x='normal',keep){ document.querySelectorAll('.tip').forEach(e=>e.remove()); const b=el('div','tip',`<img src="${img('kagi_'+x)}" alt=""><p>${t}</p>`); $('#game').append(b); Snd.babble('kagi'); b.onclick=()=>b.remove(); clearTimeout(tipT); if(!keep)tipT=setTimeout(()=>b.remove(),Math.max(4200,t.length*150)); }
const noTip=()=>document.querySelectorAll('.tip').forEach(e=>e.remove());
const shake=()=>{const g=$('#game');g.classList.remove('shake');void g.offsetWidth;g.classList.add('shake')};
const view=(...n)=>{const v=$('#view');v.innerHTML='';v.append(...n);return v};
function stepName(t){ $('#step').innerHTML=t; $('#hud').hidden=!t; }
const hearts=()=>{$('#hearts').innerHTML=Array.from({length:FULL},(_,i)=>`<i class="${i<S.hearts?'':'off'}">♥</i>`).join('')};

/* ---------- clue card, notebook ---------- */
const clueCard=k=>{const c=C.clues[k];return `<img src="${img('card_'+k)}" alt=""><div><p>${eng(c.en)}</p><small>${c.ja}</small></div>`};
function getClue(k,say){ return new Promise(res=>{ Snd.clue(); const b=$('#card'),c=C.clues[k]; b.hidden=false; b.innerHTML=`<div class="big"><h3>しょうこ ゲット！</h3><div class="clue">${clueCard(k)}</div><div class="cat"><img src="${img('kagi_normal')}" alt=""><p>${say||c.say}</p></div><button class="go">OK ▶</button></div>`; b.querySelector('.go').onclick=()=>{b.hidden=true;Snd.tap();if(!S.clues.includes(k))S.clues.push(k);save();res()}; }); }
function grid(mark,pick){ let h='<table class="grid"><tr><th></th>'+C.columns.map(c=>`<th><span>${c.pic}</span>${c.ja}</th>`).join('')+'</tr>'; h+='<tr class="need"><th>🔎 はんにんは…</th>'+C.columns.map(()=>'<td><b class="o">○</b></td>').join('')+'</tr>';
  for(const p of PPL)h+=`<tr data-p="${p}" class="${pick?'pick':''}"><th><img src="${img(p+'_head')}" alt="">${NAME[p][0]}</th>`+C.columns.map(c=>{const v=(S.grid[p]||{})[c.q],m=mark&&mark[0]===p&&mark[1]===c.q;return `<td data-c="${c.q}" class="${m?'now':''}">${v==null?(m?'？':''):v?'<b class="o">○</b>':'<b class="x">×</b>'}</td>`}).join('')+'</tr>';
  return h+'</table>'; }
function notebook(tab='people'){ const o=$('#over'); Snd.page(); noTip();
  const page={ people:()=>S.clues.length<3&&!S.log.length?'<p class="empty">まずは きょうしつを しらべよう！</p>':grid(),
    clues:()=>'<div class="cards">'+(S.clues.map(k=>`<div class="clue">${clueCard(k)}</div>`).join('')||'<p class="empty">まだ しょうこが ないよ。</p>')+'</div>',
    talk:()=>PPL.map(p=>{const l=S.log.filter(x=>x[0]===p);return l.length?`<div class="log"><img src="${img(p+'_head')}" alt=""><div>${l.map(x=>`<p><em>${eng(x[1])}</em>${eng(x[2])}</p>`).join('')}</div></div>`:''}).join('')||'<p class="empty">まだ だれとも はなして いないよ。</p>' };
  o.innerHTML=`<div class="book"><nav>${[['people','👥 ひと'],['clues','🔎 しょうこ'],['talk','💬 きろく']].map(([k,t])=>`<button data-t="${k}" class="${k===tab?'on':''}">${t}</button>`).join('')}<button class="x">✕ とじる</button></nav><section>${page[tab]()}</section></div>`;
  o.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>notebook(b.dataset.t)); o.querySelector('.x').onclick=()=>{o.innerHTML='';Snd.page()}; }

/* ---------- 1 look ---------- */
function look(){ return new Promise(res=>{ clearCast(); Snd.tune('look'); const total=C.look.filter(l=>l.clue).length; const name=()=>stepName(`<b>🔎 しらべる</b> しょうこ ${S.clues.length} / ${total}`); name(); tip('あやしい ところを タップ してね。しょうこは 3つ あるよ！');
  const r=$('#room'); r.innerHTML=''; let glint=setTimeout(()=>r.classList.add('help'),14000);
  C.look.forEach(l=>{ const b=el('button','spot'+(l.clue?' key':'')); const[x,y,w,h]=l.at; Object.assign(b.style,{left:x/16+'%',top:y/9+'%',width:w/16+'%',height:h/9+'%'}); if(l.clue&&S.clues.includes(l.clue))b.classList.add('done');
    b.onclick=async()=>{ if(b.classList.contains('done'))return; if(!l.clue){Snd.tap();tip((l.en?eng(l.en)+'<br>':'')+l.ja);return} noTip(); r.classList.remove('help'); clearTimeout(glint); b.classList.add('done'); await getClue(l.clue); name(); glint=setTimeout(()=>r.classList.add('help'),9000); if(S.clues.length>=total){clearTimeout(glint);r.innerHTML='';r.classList.remove('help');res()} }; r.append(b); }); }); }

/* ---------- 2 ask ---------- */
const doneWith=p=>C.columns.every(c=>(S.grid[p]||{})[c.q]!=null), allDone=()=>PPL.every(doneWith);
function ask(){ return new Promise(res=>{ Snd.tune('look'); let who=PPL.find(p=>!doneWith(p))||PPL[0],a=null,b=null,hint=0,busy=false;
  const name=()=>stepName(`<b>💬 しつもん する</b> しつもん ${S.q}`); name();
  const faces=el('div','faces'),tray=el('div','tray'),bub=el('div','bubble'),qb=el('div','bubble q'); bub.hidden=qb.hidden=true; view(faces,bub,qb,tray);
  const drawFaces=()=>{faces.innerHTML='';PPL.forEach(p=>{const f=el('button',p===who?'on':'',`<span><img src="${img(p+'_head')}" alt=""></span><b>${NAME[p][0]}</b><i>${C.columns.map(c=>(S.grid[p]||{})[c.q]!=null?'●':'○').join('')}</i>`);f.onclick=()=>{if(busy||p===who)return;who=p;hint=0;a=b=null;Snd.page();meet()};faces.append(f)})};
  const meet=()=>{ bub.hidden=qb.hidden=true; $('#right').classList.remove('on'); show('me','normal'); setTimeout(()=>{if($('.tray')){show(who,'normal');$('#left').classList.remove('dim')}},60); drawFaces(); draw(); };
  function draw(glow,three){ busy=false; const E_=C.endings; tray.className='tray'; tray.innerHTML=`<button class="kagiBtn"><img src="${img('kagi_normal')}" alt=""><b>ヒント</b></button><div class="st"></div><div class="mid"><div class="slots"><span class="s1">${a?C.starters[a][0]:'…'}</span><span class="s2">${b?E_[b][0]:'…'}</span><em>?</em></div><button class="askBtn" ${a&&b?'':'disabled'}>きく！</button></div><div class="end"></div>`;
    for(const k in C.starters){const t=el('button','tile '+k+(a===k?' on':'')+(glow===k?' glow':''),`<b lang="en">${C.starters[k][0]}…</b><i>${C.starters[k][1]}</i>`);t.onclick=()=>{a=k;Snd.tap();draw(0,three)};tray.querySelector('.st').append(t)}
    for(const k in E_){const t=el('button','tile e'+(b===k?' on':'')+(three&&!three.includes(k)?' fade':''),`<span>${E_[k][1]}</span><b lang="en">${E_[k][0]}</b>`);t.onclick=()=>{b=k;Snd.tap();draw(glow&&a!==glow?glow:0,three)};tray.querySelector('.end').append(t)}
    tray.querySelector('.kagiBtn').onclick=()=>help(three); tray.querySelector('.askBtn').onclick=send; }
  function help(){ const c=C.columns.find(c=>(S.grid[who]||{})[c.q]==null); if(!c)return tip(`${NAME[who][1]}には もう だいじな ことを きいたよ。ほかの 人にも きいて みよう！`,'happy'); const s=c.q.split(' ')[0]; hint++;
    if(hint<=2)return tip(c.hints[hint-1]); if(hint===3){tip(`「${C.starters[s][0]}…」を つかうよ。${C.starters[s][1]} と いう いみだね。`);return draw(s)} tip('ことばを 3つに しぼったよ。どれかな？');draw(s,c.three); }
  async function send(){ busy=true; noTip(); const my=run,q=a+' '+b,ans=C.answers[q],txt=`${C.starters[a][0]} ${C.endings[b][0]}?`; tray.classList.add('away'); show('me','talk'); $('#right').classList.remove('dim'); qb.hidden=false; bub.hidden=true;
    await new Promise(r=>type(qb,S.who,eng(txt),r)); await wait(420); if(my!==run)return; show('me','normal');
    const say=async(x,t)=>{ show(who,x); $('#left').classList.remove('dim'); bub.hidden=false; await new Promise(r=>type(bub,who,eng(t),r)); await wait(500); };
    if(!ans){ Snd.silly(); await say('puzzled','Sorry?'); if(my!==run)return; const th=el('div','think',`${C.endings[b][1]}<i>？</i>`); $('#view').append(th); tip(a==='like'?'「〜は すき？」の ときは Do you like '+b+'s? と いうよ。いまは べつの ことばで きいて みよう。':C.nonsense[a]); await wait(1700); th.remove(); if(my!==run)return; b=null; return draw(); }
    if(!S.log.some(l=>l[0]===who&&l[1]===txt)){S.q++;S.log.push([who,txt,ans[who][1]]);save()} name(); await say(...ans[who]); if(my!==run)return;
    const col=C.columns.find(c=>c.q===q),nt=C.notes[q+' '+who]; a=b=null; hint=0;
    if(col&&(S.grid[who]||{})[q]==null){ await file(col); if(my!==run)return; if(nt)tip(nt); drawFaces(); if(allDone()){await wait(700);if(my!==run)return;noTip();view();return res()} if(doneWith(who)){const p=PPL.find(p=>!doneWith(p));tip(`${NAME[who][1]}は OK！ つぎは ${NAME[p][1]}に きいて みよう。`,'happy')} draw(); }
    else { if(nt)tip(nt); draw(); } }
  function file(col){ return new Promise(r=>{ tray.className='tray file'; tray.innerHTML=`<div class="left">${grid([who,col.q])}</div><div class="right"><p>${NAME[who][1]}は「<b>${col.ja}</b>」？</p><div class="ox"><button class="o">○</button><button class="x">×</button></div></div>`; Snd.page();
    tray.querySelectorAll('.ox button').forEach(bt=>bt.onclick=()=>{ const v=bt.className==='o'; if(v!==col.yes.includes(who)){ Snd.no(); bt.disabled=true; bub.querySelectorAll('.w').forEach(w=>{if(/^(yes|no|can|can't|do|don't)$/.test(w.dataset.k))w.classList.add('look')}); return tip('こたえを もういちど よんで みよう。ひかる ことばを タップ！'); }
      noTip(); (S.grid[who]=S.grid[who]||{})[col.q]=v; save(); Snd.stamp(); const td=tray.querySelector('td.now'); td.innerHTML=v?'<b class="o in">○</b>':'<b class="x in">×</b>'; tray.querySelector('.right').innerHTML='<p>ノートに かいたよ！</p>'; setTimeout(r,850); }); }); }
  meet(); tip('左の ことばと 右の ことばを えらんで「きく！」を おしてね。'); }); }

/* ---------- 3 nobody fits ---------- */
function nobody(){ return new Promise(res=>{ clearCast(); stepName('<b>🧠 かんがえる</b>'); const b=el('div','book solo',`<section><h3>はんにんの ○と おなじ 人は だれ？</h3>${grid(0,1)}<button class="none">だれも いない</button></section>`); view(b); Snd.page();
  b.querySelectorAll('tr.pick').forEach(tr=>tr.onclick=()=>{ Snd.no(); const p=tr.dataset.p,c=C.columns.find(c=>!c.yes.includes(p)); tr.querySelector(`[data-c="${c.q}"]`).classList.add('bad'); setTimeout(()=>tr.querySelector('.bad')?.classList.remove('bad'),1600); tip(`${NAME[p][1]}は「${c.ja}」が × だよ。`); });
  b.querySelector('.none').onclick=()=>{ noTip(); shake(); Snd.uhoh(); b.classList.add('shakeit'); setTimeout(()=>{view();res()},1100) }; }); }
/* ---------- 4 bags ---------- */
function bags(){ return new Promise(res=>{ clearCast(); const r=$('#room'),name=()=>stepName(`<b>🎒 カバンを 見る</b> ${S.bags.length} / 3`); name(); r.innerHTML=''; r.classList.add('zoom'); tip('カバンを タップ してね。');
  C.bags.forEach(g=>{ const b=el('button','spot bag',`<b>${NAME[g.who][0]}</b>`),[x,y,w,h]=g.at; Object.assign(b.style,{left:x/16+'%',top:y/9+'%',width:w/16+'%',height:h/9+'%'}); if(S.bags.includes(g.who))b.classList.add('done'); b.onclick=async()=>{ if(S.bags.includes(g.who))return; noTip(); S.bags.push(g.who); b.classList.add('done'); await getClue(g.clue); name(); if(S.bags.length===3){r.innerHTML='';r.classList.remove('zoom');res()} }; r.append(b); });
  if(S.bags.length===3){r.innerHTML='';r.classList.remove('zoom');res()} }); }
function liar(){ return new Promise(res=>{ stepName('<b>🧠 かんがえる</b>'); const b=el('div','book solo',`<section><h3>ことばと カバンの 中を くらべよう。ウソを ついたのは だれ？</h3><div class="three">${C.bags.map(g=>{const c=C.columns[1],v=S.grid[g.who][c.q];return `<button data-p="${g.who}"><img class="f" src="${img(g.who+'_head')}" alt=""><b>${NAME[g.who][0]}</b><p>${eng(C.answers['have cat'][g.who][1])}</p><img src="${img('card_'+g.clue)}" alt=""></button>`}).join('')}</div></section>`); view(b); Snd.page();
  b.querySelectorAll('button[data-p]').forEach(x=>x.onclick=()=>{ if(x.dataset.p!==C.liar){Snd.no();x.classList.add('no');return tip(C.liarNo[x.dataset.p])} noTip();Snd.clue();x.classList.add('yes');setTimeout(()=>{view();res()},800) }); }); }

/* ---------- 5 the statement ---------- */
function statement(){ return new Promise(res=>{ $('#game').classList.add('hot'); Snd.tune('tense'); $('#left').classList.remove('on'); $('#hearts').hidden=false; hearts(); stepName('<b>⚡ ウソを 見つける</b>'); let i=0,hint=0,busy=false; const seen=new Set();
  const p=el('div','state'); view(p);
  function draw(more){ const s=C.statement[i]; seen.add(i); show('sora',more?'talk':s.face); $('#right').classList.add('mid'); p.innerHTML=`<div class="say ${more?'more':''}"><small>${i+1} / ${C.statement.length}</small><p></p></div><div class="ctl"><button class="pv" ${i?'':'disabled'}>◀</button><button class="press"><b lang="en">Really?</b><i>もっと きく</i></button><button class="ev">🔎 しょうこを 見せる</button><button class="hp"><img src="${img('kagi_normal')}" alt=""></button><button class="nx" ${i<C.statement.length-1?'':'disabled'}>▶</button></div>`;
    type(p.querySelector('.say p'),'sora',eng(more?s.more:s.say)); p.querySelector('.pv').onclick=()=>{if(busy)return;i--;Snd.page();draw()}; p.querySelector('.nx').onclick=()=>{if(busy)return;i++;Snd.page();draw()}; p.querySelector('.press').onclick=()=>{if(!busy){Snd.tap();draw(!more)}}; p.querySelector('.hp').onclick=()=>tip(C.statementHints[Math.min(hint++,2)]); p.querySelector('.ev').onclick=()=>{if(!busy)evid()}; }
  function evid(){ noTip(); Snd.page(); const o=$('#over'); o.innerHTML=`<div class="book pickC"><nav><h3>「${eng(C.statement[i].say)}」 に 見せる しょうこは？</h3><button class="x">✕ もどる</button></nav><section><div class="cards">${S.clues.map(k=>`<div class="clue btn" data-k="${k}">${clueCard(k).replace(/<\/div>$/,'<button>これ！</button></div>')}</div>`).join('')}</div></section></div>`; o.querySelector('.x').onclick=()=>{o.innerHTML='';Snd.page()}; o.querySelectorAll('.clue button').forEach(b=>b.onclick=()=>{o.innerHTML='';present(b.closest('.clue').dataset.k)}); }
  async function present(k){ const my=run,s=C.statement[i]; busy=true;
    if(s.clue===k){ noTip(); view(); Snd.tune(''); await cutIn(); if(my!==run)return; $('#hearts').hidden=true; res(); return }
    S.hearts--; S.lost++; save(); hearts(); Snd.hurt(); shake(); show('sora','happy'); $('#right').classList.add('mid'); const q=p.querySelector('.say p'); q.innerHTML=eng('No, no, no!');
    if(S.hearts<=0){ await wait(900); if(my!==run)return; await line(['kagi','shock','ハートが なくなっちゃった！ でも だいじょうぶ。ノートは のこって いるよ。もういちど はじめから よんで みよう。']); $('#talk').hidden=true; S.hearts=FULL; save(); hearts(); i=0; busy=false; return draw(); }
    tip(s.clue?'その しょうこじゃ ないみたい。でも、その ことばは あやしい…！':'その ことばは、しょうこと あって いるか かんけい ないみたい。'); await wait(1500); if(my!==run)return; busy=false; draw(); }
  draw(); tip('◀ ▶ で ことばを よんで、ウソの ことばに しょうこを 見せよう！'); }); }
async function cutIn(){ const c=$('#cut'); c.innerHTML=`<div class="band ${S.who}"><img src="${img(S.who+'_shout')}" alt=""></div><h1 lang="en"><span>REALLY?!</span></h1>`; c.hidden=false; Snd.slam(); shake(); await wait(1750); c.hidden=true; c.innerHTML=''; $('#right').classList.remove('mid'); }

/* ---------- 6 explain, boxes, end ---------- */
function explain(){ return new Promise(res=>{ clearCast(); show('me','talk'); show('sora','sorry'); $('#left').classList.remove('dim'); stepName('<b>✏️ せつめい する</b>'); const X=C.explain,done=[]; let a=null,b=null,miss=0; const tray=el('div','tray'),list=el('div','proof'); view(list,tray);
  const word=q=>{const[s,e]=q.split(' ');return `${X.starters[s]} ${C.endings[e][0]}.`};
  function draw(){ list.innerHTML=X.need.map((n,i)=>`<p class="${done[i]?'ok':''}">${done[i]?eng(word(done[i])):`${i+1}. …`}</p>`).join('');
    tray.innerHTML=`<button class="kagiBtn"><img src="${img('kagi_normal')}" alt=""><b>ヒント</b></button><div class="st"></div><div class="mid"><div class="slots"><span class="s1">${a?X.starters[a]:'…'}</span><span class="s2">${b?C.endings[b][0]:'…'}</span><em>.</em></div><button class="askBtn" ${a&&b?'':'disabled'}>いう！</button></div><div class="end"></div>`;
    for(const k in X.starters){const t=el('button','tile '+k+(a===k?' on':''),`<b lang="en">${X.starters[k]}…</b><i>${{can:'あなたは ～できる',have:'あなたは ～を かって いる',like:'あなたは ～が すき'}[k]}</i>`);t.onclick=()=>{a=k;Snd.tap();draw()};tray.querySelector('.st').append(t)}
    X.endings.forEach(k=>{const t=el('button','tile e'+(b===k?' on':''),`<span>${C.endings[k][1]}</span><b lang="en">${C.endings[k][0]}</b>`);t.onclick=()=>{b=k;Snd.tap();draw()};tray.querySelector('.end').append(t)});
    tray.querySelector('.kagiBtn').onclick=()=>{const n=X.need.find(n=>!done.includes(n)),c=C.columns.find(c=>c.q===n);tip(`「${c.ja}」と いう しょうこが あったね。`)};
    tray.querySelector('.askBtn').onclick=async()=>{ const q=a+' '+b; a=b=null; if(!X.need.includes(q)||done.includes(q)){Snd.no();miss++;tip(done.includes(q)?'それは もう いったよ。もう 1つ あるね。':C.answers[q]?X.no:C.nonsense[q.split(' ')[0]].replace('Do you have','You have').replace('Do you like','You like').replace('Can you','You can'));return draw()} noTip(); done.push(q); Snd.stamp(); shake(); show('me','shout'); show('sora','shock'); $('#left').classList.remove('dim'); draw(); if(done.length===X.need.length){tray.remove();await wait(1500);view();res()} }; }
  draw(); }); }
function boxes(){ return new Promise(res=>{ clearCast(); $('#desk').hidden=false; stepName('<b>🧩 なぞとき</b>'); let hint=0; const v=el('div','boxes',`<h2>プリンは どの はこ？<small>本当の ことが かいて あるのは 1つだけ！</small></h2><div>${C.boxes.map(b=>`<div class="bx"><p>${eng(b.say)}</p><button data-c="${b.c}"><img src="${img('box_'+b.c)}" alt="${b.c}"><b>あける</b></button></div>`).join('')}</div><button class="kagiBtn"><img src="${img('kagi_normal')}" alt=""><b>ヒント</b></button>`); view(v);
  v.querySelector('.kagiBtn').onclick=()=>tip(C.boxHints[Math.min(hint++,2)],'normal',1);
  v.querySelectorAll('.bx button').forEach(b=>b.onclick=async()=>{ const x=C.boxes.find(x=>x.c===b.dataset.c); if(!x.ok){Snd.no();b.classList.add('no');setTimeout(()=>b.classList.remove('no'),600);return tip('からっぽだ…。'+x.no,'shock',1)} noTip(); Snd.win(); v.classList.add('open'); b.innerHTML=`<img src="${img('box_open')}" alt="">`; await wait(2000); view(); $('#desk').hidden=true; res(); }); }); }
function letter(){ return new Promise(res=>{ clearCast(); Snd.clue(); const b=$('#card'); b.hidden=false; b.innerHTML=`<div class="big phantom"><button class="flip"><span class="fr"><img src="${img('card_letter')}" alt=""></span><span class="bk" lang="en">${C.letter}</span></button><p>カードを めくって みよう</p></div>`; let f=0; b.querySelector('.flip').onclick=async e=>{ if(f)return; f=1; e.currentTarget.classList.add('on'); Snd.uhoh(); b.querySelector('p').textContent='「K」…？ これは だれからの メッセージだろう？'; const g=el('button','go','つぎへ ▶'); await wait(900); b.querySelector('.big').append(g); g.onclick=()=>{b.hidden=true;res()} }; }); }
async function end(){ clearCast(); stepName(''); $('#game').classList.remove('hot'); Snd.tune('happy'); show('me','happy'); const st=[1,S.lost===0,S.q<=C.fewQuestions],n=st.filter(Boolean).length; best(n); const who=S.who; wipe();
  const v=el('div','end',`<h1 lang="en">CASE CLOSED!</h1><h2>じけん ${C.no}「${C.ja}」 かいけつ！</h2><ul>${[['じけんを かいけつ した',''],['ハートを 1つも なくさなかった',''],[`しつもん ${C.fewQuestions}こ までで かいけつ`,`${S.q}こ`]].map((r,i)=>`<li class="${st[i]?'':'off'}"><i>★</i>${r[0]}<small>${r[1]}</small></li>`).join('')}</ul><div class="used"><b>きょう つかった えいご</b>${C.used.map(u=>`<p>${eng(u)}</p>`).join('')}</div><div class="letters"><span>${C.letter}</span>${'<span>?</span>'.repeat(8)}</div><div class="bt"><button class="again">もういちど</button><button class="ttl">タイトルへ</button></div>`); view(v);
  v.querySelectorAll('li').forEach((l,i)=>setTimeout(()=>{l.classList.add('in');if(st[i])Snd.star(i)},500+i*450)); v.querySelector('.again').onclick=()=>begin(fresh(who==='akari'?'akari':'kai')); v.querySelector('.ttl').onclick=title; confetti(); }
function confetti(){ const c=el('div','conf'); for(let i=0;i<50;i++){const p=el('i');Object.assign(p.style,{left:Math.random()*100+'%',background:['#e8505b','#ffc531','#4b9be0','#58b368','#fff'][i%5],animationDelay:Math.random()*2+'s',animationDuration:2.6+Math.random()*2+'s'});c.append(p)} $('#game').append(c); setTimeout(()=>c.remove(),7000); }

/* ---------- the order of a case ---------- */
const PH=['intro','look','ask','nobody','bags','statement','explain','boxes','truth'];
const DO={ intro:()=>talk(C.intro), look:async()=>{await look();await talk(C.afterLook)}, ask, nobody:async()=>{await nobody();await talk(C.nobody)}, bags:async()=>{await bags();await liar();await talk(C.beforeStatement)},
  statement:async()=>{await statement();await talk(C.broken)}, explain:async()=>{await explain();Snd.tune('look');$('#game').classList.remove('hot');await talk(C.afterExplain)}, boxes, truth:async()=>{Snd.tune('happy');confetti();await talk(C.truth);await letter()} };
async function begin(s){ reset(); S=s; const my=run; Snd.start(); Snd.tune(S.phase==='intro'?'look':'look'); if(S.phase==='intro')await caseCard(); if(my!==run)return;
  for(let i=PH.indexOf(S.phase);i<PH.length;i++){ S.phase=PH[i]; save(); $('#bNote').hidden=i<1||i>6; stepName(i<1?'<b>📖 おはなし</b>':$('#step').innerHTML||'　'); if(i>0&&i!==5)$('#hearts').hidden=true; await DO[PH[i]](); if(my!==run)return; } end(); }
async function caseCard(){ const c=$('#card'); c.hidden=false; c.innerHTML=`<div class="case"><small lang="en">CASE ${C.no}</small><h1 lang="en">${C.en}</h1><p>${C.ja}</p><img src="${img('card_pudding')}" alt=""></div>`; Snd.clue(); await wait(2300); c.hidden=true; }
function reset(){ run++; line.off&&line.off(); clearCast(); noTip(); view(); $('#over').innerHTML=''; $('#cut').hidden=$('#card').hidden=$('#talk').hidden=true; $('#desk').hidden=true; $('#room').innerHTML=''; $('#room').className=''; $('#game').className=''; $('#hearts').hidden=true; $('#right').classList.remove('mid'); document.querySelectorAll('.conf,.pop').forEach(e=>e.remove()); }
function title(){ reset(); S={who:'akari'}; stepName(''); Snd.tune('happy'); const sv=load(),b=best(); const v=el('div','title',`<div class="logo"><small>えいごで きいて、ウソを 見やぶれ！</small><h1 lang="en"><span>Little</span><span>Detective</span></h1></div>
  <button class="hero akari" data-w="akari"><img src="${img('akari_full')}" alt=""><b lang="en">Akari<i>アカリ</i></b></button><button class="hero kai" data-w="kai"><img src="${img('kai_full')}" alt=""><b lang="en">Kai<i>カイ</i></b></button>
  <div class="menu"><p>たんていを えらんでね</p>${sv&&PH.indexOf(sv.phase)>0?`<button class="cont">▶ つづきから <small>${NAME[sv.who][1]}</small></button>`:''}<div class="c1"><img src="${img('card_pudding')}" alt=""><span><small lang="en">CASE 1</small>${C.ja}</span><em>${'★'.repeat(b)}${'☆'.repeat(3-b)}</em></div></div><button class="fs" aria-label="ぜんがめん">⛶</button><button class="snd">${Snd.muted?'🔇':'🔊'}</button>`); view(v);
  v.querySelectorAll('.hero').forEach(h=>h.onclick=()=>{Snd.start();Snd.clue();begin(fresh(h.dataset.w))}); const c=v.querySelector('.cont'); if(c)c.onclick=()=>begin(sv);
  v.querySelector('.fs').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}; v.querySelector('.snd').onclick=e=>{Snd.start();Snd.toggle();e.currentTarget.textContent=Snd.muted?'🔇':'🔊';snd()}; }
const snd=()=>$('#bSound').textContent=Snd.muted?'🔇':'🔊'; snd();
$('#bNote').onclick=()=>notebook(); $('#bSound').onclick=()=>{Snd.toggle();snd()}; $('#bHome').onclick=()=>title();
/* load the faces early so nobody blinks in */
const pre=()=>{for(const p of['akari','kai'])for(const x of['normal','talk','shout','happy','stuck'])new Image().src=img(p+'_'+x);for(const p of PPL)for(const x of['normal','talk','happy','sad','puzzled','shock','sorry'])new Image().src=img(p+'_'+x);for(const x of['normal','happy','shock'])new Image().src=img('kagi_'+x)}; addEventListener('load',()=>setTimeout(pre,300));
$('#turn').onclick=()=>$('#turn').remove();
title();
