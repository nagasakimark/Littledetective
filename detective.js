function badges(){
  const done=Object.values(P.done), total=done.reduce((n,v)=>n+v,0);
  return [
    // Honour stamps already earned under the previous search rules.
    ...Object.values(CASES).map(c=>['card_'+c.pic,'Case '+c.no,'じけん '+c.no+' を かいけつ',
      P.done[c.no] || P.stamps?.['find'+c.no]]),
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
