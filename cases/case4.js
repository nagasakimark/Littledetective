/* CASE 4: Who Is This?  New: fix the photo, Guess Who board. */
CASES[4]={ no:4, en:'Who Is This?', ja:'なぞの しゃしん', letter:'B', pic:'oldphoto', bg:'office',
 used:['Who is this?','Is she funny?','Can she run fast?','She is good at cooking.'],
 clues:{
  oldphoto:{en:'An old photo. Who is this?',ja:'やぶれた 古い しゃしん',say:'古い しゃしんだ。むねに 星の バッジ… たんていの しゃしん!?'},
  badge:{en:'Detective Sumi.',ja:'たんていの バッジ',say:'「たんてい スミ」と かいて ある。スミって だれ？'},
  ticket:{en:'An old tram ticket.',ja:'古い 電車の きっぷ',say:'みなとまちの 古い きっぷだ。この じむしょは、むかし 電車だったんだよ。'} },
 flow:[
 {talk:[['kagi','normal','ここは たんてい じむしょ。古い 電車を つかって いるんだ。'],['pal','talk','{n}, look at this!'],['pal','stuck','The Phantom is very smart.'],['kagi','normal','ファントムを つかまえるには、もっと すごい たんていの ちからが いるね…。'],['kagi','happy','むかし、この まちに すごい たんていが いたって きいたよ。じむしょの 中を さがして みよう！']]},
 {look:{spots:[{at:[804,530,140,110],clue:'oldphoto'},{at:[1450,400,84,80],clue:'badge'},{at:[280,560,110,60],clue:'ticket'},{at:[960,170,150,190],en:'The Phantom... Who is it?',ja:'ファントムは だれなんだろう…。'},{at:[500,310,180,100],en:'The Big Star is beautiful.',ja:'まちの たからもの、ビッグスター。'},{at:[60,140,300,280],en:'I can see the sea.',ja:'まどから うみが 見えるよ。'},{at:[1060,560,70,70],en:'A bell.',ja:'チーン！ じけんが あると なる ベルだよ。'}]}},
 {talk:[['me','talk','Oh, no! The photo is not good.'],['kagi','normal','しゃしんが バラバラだ。なおして みよう！']]},
 {jigsaw:{q:'しゃしんを もとどおりに しよう',img:'jigsaw'}},
 {talk:[['me','talk','Who is this?'],['kagi','shock','かおだけ きえて いる…！ そこへ けいさつの おかさんが やって きた。'],['oka','happy','Hello! Oh, this photo!'],['oka','talk','She is a great detective.'],['me','talk','Who is she?'],['oka','happy',"It's a secret! Ask me!"],['kagi','happy','おかさんに きいて、8人の 中から 見つけよう！']]},
 {guess:{who:'oka',ans:'ysumi',tip:'しつもんを して、こたえと ちがう 人を うらがえそう！',traits:[['f','😆','funny','「おもしろい？」 Is she funny?'],['c','🍳','cooking','「りょうりが とくい？」 Is she good at cooking?'],['r','💨','run','「はやく 走れる？」 Can she run fast?'],['g','🎸','guitar','「ギターが ひける？」 Can she play the guitar?']],
  people:[{id:'aya',en:'Aya',tr:'fc'},{id:'emi',en:'Emi',tr:'fr'},{id:'rie',en:'Rie',tr:'cr'},{id:'nao',en:'Nao',tr:'fcr'},{id:'yuki',en:'Yuki',tr:'rg'},{id:'kiyo',en:'Kiyo',tr:'cg'},{id:'toki',en:'Toki',tr:'g'},{id:'ysumi',en:'Sumi',tr:'frg'}].map(p=>({...p,tr:[...p.tr]})),
  groups:[[['is','Is she','彼女は ～？'],['can','Can she','～できる？']],[['funny','funny','😆'],['kind','kind','😇'],['cook','good at cooking','🍳'],['run','run fast','💨'],['gui','play the guitar','🎸'],['swim','swim','🏊']]],
  q:{'is funny':{t:'f',y:'Yes, she is! She is very funny.',n:"No, she isn't."},'is cook':{t:'c',y:'Yes, she is.',n:"No, she isn't. She is bad at cooking!"},'can run':{t:'r',y:'Yes, she can! She is fast.',n:"No, she can't."},'can gui':{t:'g',y:'Yes, she can. She is cool!',n:"No, she can't."},'is kind':{v:true,y:'Yes, she is. She is very kind.',n:'',note:'みんな やさしい 人みたい。だれも へらないね。'},'can swim':{v:true,y:'Yes, she can.',n:'',note:'みんな およげるみたい。だれも へらないね。'}},
  bad:'Is she の あとは「どんな 人」、Can she の あとは「できる こと」だよ。'}},
 {talk:[['me','shock','Sumi?! No... My grandmother?!'],['kagi','shock','スミって… {nj}の おばあちゃんの 名前だ！'],['sumi','happy','Hello, {n}! I have cookies.'],['kagi','normal','ちょうど おばあちゃんが きた！ でも、なんだか ようすが おかしいよ…？']]},
 {state:{who:'sumi',lines:[{say:'I can run fast.',more:'I run in the park every day!',face:'happy'},{say:'I like cats.',more:'Kagi is my good friend.',face:'happy'},{say:"I'm not a detective.",more:'No, no! Not me!',face:'normal',clue:['badge','oldphoto']},{say:'I can play the guitar.',more:"I'm good at music."}],hints:['4つの ことばを よんで みよう。','バッジに かいて あった 名前は？',"「I'm not a detective.」… バッジには「Detective Sumi」！"]}},
 {explain:{who:'sumi',n:1,face:'normal',groups:[[['this','This is','こちらは ～'],['he','He is','彼は ～'],['she','She is','彼女は ～']],[['gm','my grandmother','👵'],['det','a great detective','🔎'],['cook','good at cooking','🍳'],['cat','a cat','🐱'],['ghost','a ghost','👻']]],ok:['she det'],tip:'おかさんに おしえて あげよう。おばあちゃんは、本当は…？',bad:{'this gm':'そのとおり！ でも、いま いいたいのは「すごい たんてい」だと いう ことだよ。','she gm':'そのとおり！ でも、いま いいたいのは「すごい たんてい」だと いう ことだよ。','he det':'おばあちゃんは 女の 人。He じゃ なくて…？'},no:'バッジに かいて あった ことを いおう！',hints:['女の 人の ことを いう ときは She is …','「すごい たんてい」= a great detective']}},
 {party:1},
 {talk:[['sumi','happy','OK, OK! Yes, I am!'],['me','happy','Wow! You are cool!'],['sumi','talk','The Phantom is very smart.'],['sumi','happy','But you can do it!'],['kagi','normal','おばあちゃんは むかし、この まちで いちばんの たんていだったんだね。'],['oka','happy','Good luck, {n}!'],['kagi','shock','あっ、しゃしんの うらに カードが！ いつの まに…？']]},
 {letter:1} ]};
