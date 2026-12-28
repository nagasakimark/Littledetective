/* Each search has one optional English find and one close-up to clean.
   Match a background detail, never an item required to finish the case. */
const hunts = {
  1: ['⚽','Find a soccer ball.', 'A soccer ball.', 'hair'],
  2: ['🥁','Find a drum.', 'A drum.', 'ring'],
  3: ['🍕','Find pizza.', 'I like pizza.', 'cakecard'],
  4: ['⭐','Find the Big Star.', 'The Big Star is beautiful.', 'oldphoto'],
  5: ['🦈','Find a shark.', 'I can see a shark!', 'prints'],
  6: ['🥚','Find a big egg.', 'An egg. It is big!', 'photo5'],
  7: ['🏀','Find a basketball.', 'A basketball.', 'player'],
  8: ['🍦','Find ice cream.', "Let's eat ice cream!", 'weather'],
  9: ['🧀','Find cheese.', "Cheese! It's yellow.", 'fur'],
  10:['📚','Find a lot of books.', 'A lot of books!', 'bell']
};
const huntKey=n=>'find'+n;
function badges(){
  const done=Object.values(P.done), total=done.reduce((n,v)=>n+v,0);
  return [
    ...Object.entries(hunts).map(([n,[icon,goal]])=>[icon,'Case '+n,goal,P.stamps?.[huntKey(n)]]),
    ['kagi_lens','Rookie','じけんを 1つ かいけつ',done.length>=1],
    ['kagi_wink','Sharp Eyes','★を 15こ あつめる',total>=15],
    ['akari_happy_head','Team Akari','アカリで かいけつ',P.stamps?.akari],
    ['kai_happy_head','Team Kai','カイで かいけつ',P.stamps?.kai],
    ['kagi_happy','Perfect','★を 3つ とる',done.includes(3)],
    ['kagi_normal','Master','10この じけんを かいけつ',done.length===10]
  ];
}
const badgeCount=()=>badges().filter(b=>b[3]).length;
function album(){
  noTip(); Snd.page();
  const o=$('#over'),list=badges();
  o.innerHTML=`<section class="album"><header><h2>たんてい スタンプ</h2>
    <b>★ ${badgeCount()} / ${list.length}</b><button>✕ とじる</button></header>
    <div>${list.map(([icon,title,goal,won])=>`<article class="${won?'earned':''}">
    <i>${!won?'?':icon.includes('_')?`<img src="${img(icon)}" alt="">`:icon}</i>
    <div><b lang="en">${title}</b><p>${isJa(goal)?goal:eng(goal)}</p></div></article>`).join('')}</div></section>`;
  o.querySelector('button').onclick=()=>{o.innerHTML='';Snd.page()};
}
function foundStamp([icon,goal],detail){
  (P.stamps??={})[huntKey(C.no)]=true; keep();
  Snd.win(); noTip();
  const card=$('#card');
  card.innerHTML=`<div class="big prize"><h3>スタンプ ゲット！</h3><i>${icon}</i>
    <b lang="en">${goal}</b><p>${eng(detail.en)}</p><small>${detail.ja}</small>
    <div><button class="go">OK ▶</button></div></div>`;
  card.hidden=false;
  return new Promise(resolve=>card.querySelector('button').onclick=()=>{card.hidden=true;resolve()});
}

// One continuous swipe, several taps, or a keyboard shortcut all work.
function brush(k){
  const card=$('#card');
  card.innerHTML=`<div class="big brush"><h3 lang="en">What is it?</h3>
    <p>こすって しょうこを 見つけよう！</p>
    <div class="dust"><img src="${cpic(k)}" alt="">
    ${'<i></i>'.repeat(24)}</div>
    <button class="go">ブラシで はらう</button></div>`;
  card.hidden=false;
  return new Promise(resolve=>{
    const pad=card.querySelector('.dust'),cells=[...pad.querySelectorAll('i')];
    let finished=false;
    function swipe(x,y,all=false){
      if(finished)return;
      cells.forEach((cell,j)=>{
        if(all||Math.hypot(j%6+.5-x,Math.floor(j/6)+.5-y)<1.65)cell.classList.add('clean');
      });
      if(all||cells.filter(c=>c.classList.contains('clean')).length>=14){
        finished=true;pad.classList.add('clear');Snd.lift();setTimeout(resolve,280);
      }
    }
    function point(e){
      const r=pad.getBoundingClientRect();
      swipe(6*(e.clientX-r.left)/r.width,4*(e.clientY-r.top)/r.height);
    }
    pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);point(e)};
    pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))point(e)};
    card.querySelector('button').onclick=()=>swipe(0,0,true);
  });
}

// Highlight the part of the original statement and card worth comparing.
const contrasts={
  white:["don't have a cat","white cat"], concert:["can't","can"],
  team:['May 5th','August 8th'], badge:['not a detective','Detective Sumi'],
  oldphoto:['not a detective','old photo'], prints2:['No penguins','Footprints'],
  photo5:['not on my chair','on the chair'], log:['6:00','8:30 p.m.'],
  weather:['sunny','rainy'], fur:['black','Orange'], kagiphoto:['black cat','Kagi'],
  bell:['not from Minato Town','Minato Town'], whitehair:['black','White']
};
function marked(text,focus){
  const at=text.indexOf(focus);
  if(at<0)return eng(text);
  return eng(text.slice(0,at))+'<mark>'+eng(focus)+'</mark>'+eng(text.slice(at+focus.length));
}
function compareEvidence(c,d,k,line){
  const [claim,proof]=contrasts[k]||[];
  const panel=el('div','compare',`
    <section><small>${name(d.who)[0]}</small><p>${marked(tr(line.say),claim)}</p></section>
    <b>≠</b>
    <section><small>しょうこ</small><p>${marked(tr(clue(k).en),proof)}</p></section>
    <button class="go">つぎへ ▶</button>`);
  c.append(panel); Snd.star(2);
  return new Promise(resolve=>panel.querySelector('button').onclick=()=>{Snd.tap();resolve()});
}
