// node source/check.js   Checks every case: words with no meaning card, long sentences, answers, lies, puzzles.
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..'); const ctx={module:{},console}; vm.createContext(ctx); const rd=f=>fs.readFileSync(path.join(R,f),'utf8');
vm.runInContext(rd('words.js')+';'+Array.from({length:10},(_,i)=>rd(`cases/case${i+1}.js`)).join(';')+';this.CASES=CASES;this.WORDS=WORDS',ctx); const {CASES,WORDS}=ctx; let bad=0,n=0; const no=m=>{bad++;console.log('✗ '+m)};
const ja=/[ぁ-んァ-ン一-龥]/, keys=Object.keys(WORDS).sort((a,b)=>b.length-a.length), miss={}; const images=new Set(fs.readdirSync(path.join(R,'img')).map(f=>f.replace('.webp','')));
const pic=(k,w)=>{ if(!images.has(k))no(`${w}: no picture img/${k}.webp`) };
// Poses triggered by game actions rather than by a scripted line.
for(const hero of ['akari','kai'])
  for(const pose of ['normal','talk','panic','stuck','point','notes','lens','shout','resolve','happy','win'])
    pic(hero+'_'+pose,'detective');
function eng(t,w){ if(t&&typeof t==='object')return Object.values(t).forEach(x=>eng(x,w)); if(!t||ja.test(t))return; n++; t=t.replace(/\{n\}|\{p\}/g,'Akari').replace(/\{pc\}/g,'red'); let s=t.toLowerCase(),out='',i=0; const edge=c=>!c||!/[a-z0-9']/.test(c);
  while(i<s.length){ const k=edge(s[i-1])&&keys.find(k=>s.startsWith(k,i)&&edge(s[i+k.length])); if(k)i+=k.length; else out+=s[i++]; } const left=out.replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean); left.forEach(x=>(miss[x]=miss[x]||[]).push(`${w}: ${t}`));
  t.replace(/(Mr|Ms)\. /g,'$1 ').replace(/P\.E\.|p\.m\./g,'PM').split(/(?<=[.!?])\s+/).forEach(x=>{const c=x.split(/\s+/).length;if(c>8)no(`${w}: ${c} words: "${x}"`)}); }
const {hunts,contrasts}=vm.runInNewContext(rd('detective.js')+';({hunts,contrasts})');
for(const C of Object.values(CASES)){
  const [,goal,detail,brush]=hunts[C.no];
  eng(goal,'hunt '+C.no);
  const searches=C.flow.filter(step=>step.look).map(step=>step.look.spots);
  if(!searches.some(spots=>spots.some(l=>!l.clue&&l.en===detail)&&spots.some(l=>l.clue===brush)))
    no('Missing hunt or close-up in case '+C.no);
  for(const {state} of C.flow)if(state)for(const l of state.lines)for(const k of [].concat(l.clue||[])){
    const pair=contrasts[k];
    if(!pair||!l.say.includes(pair[0])||!C.clues[k].en.includes(pair[1]))no('Missing contrast in case '+C.no+' ('+k+')');
  }
  const W='case '+C.no; pic('card_'+C.pic,W); C.used.forEach(u=>eng(u,W)); const img=c=>[].concat(c.img&&typeof c.img==='object'?Object.values(c.img):c.img||[]); const got=new Set();
  for(const [k,c] of Object.entries(C.clues)){ eng(c.en,W); (c.img?img(c):[k]).forEach(x=>pic('card_'+x,W)); if(!c.ja||!c.say)no(`${W}: clue ${k} has no Japanese`); }
  const clueOk=k=>{if(!C.clues[k])no(`${W}: no clue called ${k}`)}; let ask=null;
  for(const st of C.flow){ const [t,d]=Object.entries(st)[0];
    if(t==='talk')for(const l of d){ if(l[0]!=='kagi')eng(l[2],W); for(const p of l[0]==='me'?['akari','kai']:l[0]==='pal'?['akari','kai']:[l[0]])pic(p+'_'+l[1],W); if(l[0]==='kagi'&&!ja.test(typeof l[2]==='object'?l[2].kai:l[2]))no(W+': Kagi speaks English'); }
    if(t==='bg')pic('bg_'+d,W); if(t==='get'){clueOk(d);got.add(d)}
    if(t==='look')for(const s of d.spots){ if(s.clue){clueOk(s.clue);got.add(s.clue)}else{eng(s.en,W);if(!s.ja)no(W+': a spot has no Japanese')} }
    if(t==='ask'){ ask=d; for(const [k,a] of Object.entries(d.a)){ const ids=k.split(' '); let q=[],r=k; d.groups.forEach(g=>{const x=g.find(x=>r===x[0]||r.startsWith(x[0]+' '));if(!x)return no(`${W}: ${k} does not match the tiles`);q.push(x[1]);r=r.slice(x[0].length+1)}); eng(q.join(' ')+'?',W+' question'); for(const p of d.who){ if(!a[p])no(`${W}: ${k}: no answer from ${p}`); else{eng(a[p][1],W);for(const w of p==='pal'?['akari','kai']:[p])pic(w+'_'+a[p][0],W)} } }
      for(const c of d.cols){ if(!d.a[c.q])no(`${W}: column ${c.q} has no question`); for(const p of d.who)if(!(p in c.v))no(`${W}: column ${c.q} has nothing for ${p}`); if(c.opts)for(const v of Object.values(c.v))if(!c.opts.some(o=>o[0]===v))no(`${W}: ${v} is not an option`); if(!c.opts)for(const p of d.who)if(/^Yes/.test(d.a[c.q][p][1])!==c.v[p])no(`${W}: ${c.q} ${p}: notebook and answer disagree`); if(!c.three.includes(c.q.split(' ').at(-1)))no(`${W}: hint for ${c.q} hides the answer`); }
      for(const g of d.groups[0])if(!d.bad[g[0]])no(`${W}: no help text for ${g[0]}`); }
    if(t==='fit'){ const fits=ask.who.filter(p=>Object.entries(ask.crit||{}).every(([q,v])=>ask.cols.find(c=>c.q===q).v[p]===v)); if(!d.ans&&Object.keys(ask.crit||{}).length&&fits.length)no(`${W}: somebody already fits: ${fits}`); }
    if(t==='choose'){ d.opts.forEach(o=>{eng(o.en,W);if(o.clue)clueOk(o.clue);if(!o.ok&&!o.no&&!d.any)no(W+': a wrong choice has no reason')}); if(!d.any&&d.opts.filter(o=>o.ok).length!==1)no(W+': choose needs one answer'); }
    if(t==='state'){ pic(d.who+'_'+(d.reaction||'tell'),W); pic(d.who+'_talk',W); d.lines.forEach(l=>{eng(l.say,W);eng(l.more,W);[].concat(l.clue||[]).forEach(k=>{clueOk(k);if(!got.has(k))no(`${W}: ${k} is needed before it is found`)});pic(d.who+'_'+(l.face||'talk'),W)}); pic(d.who+'_happy',W); if(d.lines.filter(l=>l.clue).length!==1)no(W+': a statement needs exactly one false line'); }
    if(t==='explain'){ pic(d.who+'_'+(d.face||'sorry'),W); pic(d.who+'_'+(d.hit||'shock'),W); if(d.n>1&&!d.hit)pic(d.who+'_tell',W); const all=k=>{let r=k;return d.groups.every(g=>{const x=g.find(x=>r===x[0]||r.startsWith(x[0]+' '));if(!x)return false;eng(x[1],W);r=r.slice(x[0].length+1);return true})}; d.ok.forEach(k=>{if(!all(k))no(`${W}: explain ${k} cannot be built`)}); if(d.ok.length<d.n)no(W+': explain asks for too many'); d.groups.at(-1).forEach(x=>eng(x[1],W)); }
    if(t==='boxes'){ const T=(s,at)=>{const m=s.match(/(not )?in the (\w+) box/);return(m[2]===at)!==!!m[1]},ok=['red','blue','green'].filter(a=>d.boxes.filter(b=>T(b.say,a)).length===1); if(ok.length!==1||!d.boxes.find(b=>b.c===ok[0]).ok)no(W+': box puzzle '+ok); }
    if(t==='sort')d.items.forEach(i=>eng(i.en,W)); if(t==='match'){d.items.forEach(i=>{eng(i.en,W);if(!d.targets.some(t=>t.id===i.to))no(`${W}: match ${i.to}`)});d.targets.forEach(t=>eng(t.en,W))}
    if(t==='guess'){ const A=d.people.find(p=>p.id===d.ans); if(d.people.filter(p=>d.traits.every(t=>p.tr.includes(t[0])===A.tr.includes(t[0]))).length!==1)no(W+': two people match the answers'); Object.values(d.q).forEach(q=>{eng(q.y,W);eng(q.n,W)}); d.people.forEach(p=>pic('alb_'+p.id,W)); d.groups.flat().forEach(g=>eng(g[1],W)); }
    if(t==='map'){ d.places.forEach(p=>eng(p.en,W)); for(const r of d.routes){let[c,y]=r.from,a=r.dir;for(const[s,m]of r.steps){eng(s,W);for(const x of m){if(x==='F'){c+=[0,1,0,-1][a];y+=[-1,0,1,0][a];if(c<0||c>4||y<0||y>3)no(W+': route leaves the map')}else a=(a+(x==='R'?1:3))%4}} r.end=[c,y]; r.after.forEach(l=>{if(l[0]!=='kagi')eng(l[2],W)})} for(let i=1;i<d.routes.length;i++)if(String(d.routes[i].from)!==String(d.routes[i-1].end))no(`${W}: route ${i+1} starts at ${d.routes[i].from}, not ${d.routes[i-1].end}`); }
    if(t==='hide')d.rounds.forEach(r=>{eng(r.en,W);if(!d.spots.some(s=>s.id===r.id))no(W+': hide '+r.id)}); if(t==='order')d.guests.forEach(g=>{eng(g.say,W);g.after.forEach(l=>eng(l[2],W));g.need.forEach(k=>{if(!d.menu.some(m=>m[0]===k))no(W+': menu '+k)})});
    if(t==='letters'){const p=[...d.pool];for(const l of d.word){const i=p.indexOf(l);if(i<0)no(`${W}: ${d.word} needs ${l}`);else p.splice(i,1)}(d.note||[]).forEach(x=>eng(x,W))}
  } }
for(const [w,l] of Object.entries(miss))no(`no meaning card for "${w}"   (${l[0]})`);
if(Object.values(CASES).map(c=>c.letter||'').sort().join('')!==[...'BOOKSTORE'].sort().join(''))no('the nine letters do not make BOOKSTORE');
console.log(bad?bad+' problem(s)':`✓ all ${Object.keys(CASES).length} cases are fine: ${n} English lines checked`); process.exit(bad?1:0);
