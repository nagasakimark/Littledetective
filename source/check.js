// node source/check.js   Checks a case: words, answers, the one lie, and that it can be solved.
const {CASE:C,WORDS:W}=require('../case1.js'); let bad=0; const no=m=>{bad++;console.log('✗ '+m)};
const eng=[]; const add=(t,w)=>eng.push([t,w]);
for(const k of['intro','nobody','beforeStatement','broken','afterExplain','truth','afterLook']) for(const [w,,t] of C[k]) if(w!=='kagi'&&typeof t==='string') add(t,k);
for(const l of C.look) if(l.en) add(l.en,'look');
for(const c of Object.values(C.clues)) add(c.en,'clue');
for(const [q,a] of Object.entries(C.answers)){ const [s,e]=q.split(' '); add(C.starters[s][0]+' '+C.endings[e][0]+'?','question'); for(const p in C.people){ if(!a[p]) no(q+': no answer from '+p); else add(a[p][1],q+' '+p);} }
for(const s of C.statement){ add(s.say,'statement'); add(s.more,'statement'); } for(const b of C.boxes) add(b.say,'box');
const keys=Object.keys(W).sort((a,b)=>b.length-a.length);
for(const [t,w] of eng){ let s=' '+t.toLowerCase().replace('{n}','akari').replace(/[!?…]|\.(?= |$)|\.\.\./g,' ')+' ';
  for(const k of keys) s=s.split(' '+k+' ').join('  ').split(' '+k+',').join(' ').split(' '+k+' ').join('  ');
  s=s.replace(/[.,\s]+/g,' ').trim(); if(s) no(`"${t}" (${w}) has words with no meaning card: ${s}`);
  for(const one of t.split(/(?<=[.!?])\s+(?=[A-Z])/)) if(one.split(' ').length>7) no(`"${one}" is longer than 7 words`); }
const fit=Object.keys(C.people).filter(p=>C.columns.every(c=>c.yes.includes(p))); if(fit.length) no('somebody already fits the clues: '+fit);
for(const c of C.columns) for(const p in C.people){ const y=/^Yes/.test(C.answers[c.q][p][1]); if(y!==c.yes.includes(p)) no(c.q+' '+p+': the notebook and the answer disagree'); }
if(C.statement.filter(s=>s.clue).length!==1) no('there must be exactly one false line');
const col=['red','blue','green'], T=(say,at)=>{ const m=say.match(/(not )?in the (\w+) box/); return (m[2]===at)!==!!m[1]; };
const ok=col.filter(at=>C.boxes.filter(b=>T(b.say,at)).length===1); if(ok.length!==1||!C.boxes.find(b=>b.c===ok[0]).ok) no('box puzzle: answers '+ok);
console.log(bad?bad+' problem(s)':'✓ Case '+C.no+' is fine: '+eng.length+' English lines checked'); process.exit(bad?1:0);
