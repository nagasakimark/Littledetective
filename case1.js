/* CASE 1: The Last Pudding.   Edit the words here; game.js never needs to change.
   A line is [who, face, words].  who: me = Akari or Kai, kagi = the cat (Japanese), mei / ken / sora (English).
   faces  Akari, Kai: normal talk shout happy shock stuck     friends: normal talk happy sad puzzled shock sorry     Kagi: normal happy shock
   {n} = the detective's name.   After changing words run:  node source/check.js  */
const CASE = {
  no: 1, en: 'The Last Pudding', ja: 'さいごの プリン', letter: 'K', fewQuestions: 8,
  people: { mei: ['Mei','メイ'], ken: ['Ken','ケン'], sora: ['Sora','ソラ'] },

  intro: [
    ['kagi','normal','きゅうしょくの あとの きょうしつ。なんだか さわがしいよ…？'],
    ['mei','shock','Oh, no! Where is the pudding?'],
    ['ken','sad','Oh, no! I like pudding!'],
    ['sora','talk','Um... I like cake.'],
    ['kagi','shock','さいごの 1この プリンが きえちゃった！ 先生が たかい たなの 上に おいて いたんだって。'],
    ['me','talk',"I'm {n}. I'm a detective!"],
    ['me','normal',{ akari:'この じけん、わたしに まかせて！', kai:'わからないなら、きけば いい。それだけだよ。' }],
    ['kagi','happy','ぼくは カギ！ いっしょに かんがえるよ。まずは きょうしつを しらべよう！'],
  ],

  /* places to tap in the classroom picture (1600 x 900): x, y, width, height */
  look: [
    { at:[1200,110,170,130], clue:'shelf' },
    { at:[1372,150,104,90],  clue:'hair' },
    { at:[606,184,170,190],  clue:'calendar' },
    { at:[60,120,440,370],   en:"It's sunny.", ja:'まどの 外は いい 天気。うみも 見えるね。' },
    { at:[780,50,100,96],    en:"It's 1:20.",  ja:'1時20分。もうすぐ 5時間目だよ。' },
    { at:[1230,604,90,84],   en:'A soccer ball.', ja:'サッカーボールだ。…プリンは かくれて いないね。' },
    { at:[1204,376,250,100], en:'I like books.', ja:'本が いっぱい。よみたく なるけど、いまは そうさ中！' },
    { at:[926,190,110,140],  en:"Let's play soccer!", ja:'サッカークラブの ポスターだね。' },
    { at:[572,494,536,186],  ja:'ともだちの カバンを かってに 見ちゃ ダメ！' },
  ],
  clues: {
    shelf:    { en:'The shelf is high.', ja:'プリンが あった たな', say:'おさらだけ のこって いる。とても たかい たなだね。どんな 人なら とどくかな？' },
    hair:     { en:'White cat hair.', ja:'たなに あった 白い 毛', say:'白い ネコの 毛だ！ …ぼくのじゃ ないよ。ぼくは オレンジだもん！' },
    calendar: { en:"A star! It's today.", ja:'カレンダーの ★', say:'きょうの 日に ★が ついて いる。なんの 日かな？ おぼえて おこう。' },
    dog:      { en:'My dog, Choco.', ja:'メイの カバンの しゃしん', say:'メイの 犬の しゃしんだ。' },
    black:    { en:'My black cat, Kuro.', ja:'ケンの カバンの しゃしん', say:'ケンの ネコは 黒い ネコなんだね。' },
    white:    { en:'My white cat, Momo.', ja:'ソラの カバンの ノート', say:'ソラの ノートに… 白い ネコの え!?' },
  },
  bags: [ { who:'mei', at:[580,502,164,170], clue:'dog' }, { who:'ken', at:[758,502,164,170], clue:'black' }, { who:'sora', at:[936,502,164,170], clue:'white' } ],

  afterLook: [
    ['kagi','happy','しょうこが 3つ そろったね！'],
    ['kagi','normal','つぎは 3人に しつもん しよう。ことばを 2つ えらんで、えいごの しつもんを つくってね。'],
  ],

  starters: { can:['Can you','～できる？'], have:['Do you have','～もって いる？'], like:['Do you like','～すき？'] },
  endings:  { jump:['jump high','🦘'], swim:['swim','🏊'], cat:['a cat','🐱'], dog:['a dog','🐶'], pudding:['pudding','🍮'], cake:['cake','🍰'] },
  /* every question that makes sense, and what each person says:  [face, words] */
  answers: {
    'can jump':     { mei:['happy','Yes, I can! I like P.E.'], ken:['sad',"No, I can't."], sora:['talk','Yes, I can.'] },
    'can swim':     { mei:['talk','Yes, I can.'], ken:['happy','Yes, I can! I can swim fast.'], sora:['sad',"No, I can't."] },
    'have cat':     { mei:['talk',"No, I don't. I have a dog."], ken:['happy','Yes, I do. Kuro is my cat.'], sora:['normal',"No, I don't."] },
    'have dog':     { mei:['happy','Yes, I do! Choco is cute.'], ken:['talk',"No, I don't."], sora:['talk',"No, I don't."] },
    'have pudding': { mei:['talk',"No, I don't."], ken:['sad',"No, I don't. I want pudding!"], sora:['puzzled','Um... Do you like soccer?'] },
    'have cake':    { mei:['talk',"No, I don't."], ken:['sad',"No, I don't."], sora:['talk',"No, I don't."] },
    'like pudding': { mei:['happy','Yes, I do!'], ken:['happy','Yes, I do! I like pudding!'], sora:['talk',"No, I don't. I like cake."] },
    'like cake':    { mei:['talk','Yes, I do.'], ken:['happy','Yes, I do! I like cake, too.'], sora:['happy','Yes, I do! I like cake.'] },
  },
  /* what Kagi says after some answers */
  notes: {
    'like pudding sora':'ソラは プリンが すきじゃ ないんだね。でも、すきじゃ なくても、とる ことは できるよ…。',
    'have pudding sora':'あれ？ しつもんに こたえて いないね…。',
    'have cat ken':'ケンは ネコを かって いるんだね。ノートに かこう！',
  },
  /* the notebook columns. t = the people for whom the ANSWER is yes; Sora's lie goes in the notebook as she tells it */
  columns: [
    { q:'can jump', pic:'🦘', ja:'たかく ジャンプ できる', yes:['mei','sora'], from:'shelf',
      hints:['たなは とても たかいね。どんな 人なら 手が とどくかな？','「たかく ジャンプ できる？」って きいて みよう。'], three:['jump','swim','cake'] },
    { q:'have cat', pic:'🐱', ja:'ネコを かって いる', yes:['ken'], from:'hair',
      hints:['たなに ネコの 毛が ついて いたね。その ネコは だれの ネコ？','「ネコを かって いる？」って きいて みよう。かって いる = have だよ。'], three:['cat','dog','pudding'] },
  ],
  nonsense: {
    can:'Can you の あとは「うごき」だよ。 jump high や swim だね。',
    have:'Do you have の あとは「もの」や「どうぶつ」だよ。 a cat や cake だね。',
    like:'Do you like の あとは「すきな もの」だよ。 pudding や cake だね。',
  },

  nobody: [
    ['kagi','shock','あれ？ あてはまる 人が いない！'],
    ['me','stuck',{ akari:'えっ、どういう こと!?', kai:'おかしいな…。なにかが まちがって いる。' }],
    ['kagi','normal','ということは… だれかが ウソを ついて いるんだ！'],
    ['kagi','normal','ウソは 1つの じけんに 1つだけ。カバンの 中を 見せて もらおう。'],
    ['me','talk','Your bags, please!'],
  ],
  liar: 'sora', liarNo: { mei:'メイの しゃしんは 犬。「犬を かって いる」と いって いたから、本当だね。', ken:'ケンは「ネコを かって いる」と いって いたよ。しゃしんと あって いるね。' },
  beforeStatement: [
    ['me','talk','Sora! Is this your cat?'],
    ['sora','shock','Um... No!'],
    ['kagi','normal','ソラの はなしを よく よもう。しょうこと あわない ことばが 1つ あるよ！'],
  ],
  statement: [
    { say:'I like cake.', more:'I like ice cream, too!', face:'talk' },
    { say:'I can jump high.', more:'I can run fast, too!', face:'happy' },
    { say:"I don't have a cat.", more:'Cats? No, no, no!', face:'normal', clue:'white' },
    { say:"I don't like pudding.", more:'Pudding? No, thank you.', face:'talk' },
  ],
  statementHints: ['4つの ことばを ぜんぶ よんで みよう。▶ で すすめるよ。','カバンの 中に あった しょうこと くらべて みよう。',"「I don't have a cat.」… 本当かな？"],
  broken: [ ['sora','shock','Oh, no! Momo!'], ['kagi','happy','やったね！ じゃあ、さいごに えいごで せつめい しよう。どうして ソラだと わかったの？'] ],

  explain: { starters:{ can:'You can', have:'You have', like:'You like' }, endings:['jump','swim','cat','dog','pudding'], need:['can jump','have cat'],
    no:'それは しょうこに ならないよ。たなと 白い 毛を おもいだして！' },
  afterExplain: [
    ['sora','sorry',"Yes... I'm sorry."],
    ['sora','talk','The pudding is in the box.'],
    ['kagi','normal','はこが 3つ あるよ。でも、本当の ことが かいて ある はこは 1つだけ！'],
  ],
  boxes: [
    { c:'red',   say:"It's in the red box.",     no:'もし 赤に あったら、赤も 青も 本当に なっちゃう。本当は 1つだけだよ！' },
    { c:'blue',  say:"It's not in the blue box.", ok:1 },
    { c:'green', say:"It's not in the red box.",  no:'もし みどりに あったら、青も みどりも 本当に なっちゃう。本当は 1つだけだよ！' },
  ],
  boxHints: ['not が あると「～には ない」と いう いみに なるよ。','「もし 赤に あったら？」と かんがえて、3つの はこが 本当か ウソか しらべて みよう。','赤だと 本当が 2つ、みどりでも 本当が 2つ。のこりは…？'],
  truth: [
    ['sora','talk','This is for you, Ken.'],
    ['sora','happy','Happy birthday!'],
    ['ken','shock','Wow! For me?'],
    ['ken','happy','Thank you, Sora! I like pudding!'],
    ['mei','happy','Happy birthday, Ken!'],
    ['kagi','happy','カレンダーの ★は ケンの たんじょう日だったんだ！ ソラは サプライズの ために ウソを ついたんだね。'],
    ['me','happy',{ akari:'じけん かいけつ！', kai:'きいて みないと、わからない ことも あるね。' }],
    ['kagi','shock','あれ？ はこの 下に カードが あるよ…。'],
  ],
  used: ['Can you jump high?','Do you have a cat?','Do you like pudding?'],
};

/* tap a word to see this: [picture, Japanese].  Longer pieces are matched first. */
const WORDS = {
  'oh, no':['😱','たいへん！'],'where is':['❓📍','どこに ある？'],'pudding':['🍮','プリン'],'i':['🙋','わたし・ぼく'],'like':['❤️','すき'],'um':['💭','えーっと'],'cake':['🍰','ケーキ'],
  "i'm":['🙋','わたしは～です'],'detective':['🔎','たんてい'],'a':['1️⃣','1つの'],'the':['👉','その'],"it's":['👉','それは～です'],'sunny':['☀️','はれ'],'1:20':['🕐','1時20分'],'soccer':['⚽','サッカー'],'ball':['🏐','ボール'],'books':['📚','本'],"let's play":['🤝','～を しよう'],
  'shelf':['🗄️','たな'],'is':['=','～です'],'high':['⬆️','たかい・たかく'],'white':['⚪','白い'],'cat':['🐱','ネコ'],'cats':['🐱🐱','ネコ'],'hair':['〰️','毛'],'today':['📅','きょう'],'star':['⭐','ほし'],'day':['🌞','日'],'my':['🙋','わたしの・ぼくの'],'dog':['🐶','犬'],'choco':['🐶','チョコ (メイの 犬)'],'black':['⚫','黒い'],'kuro':['🐈‍⬛','クロ (ケンの ネコ)'],'momo':['🐱','モモ'],
  'can you':['💪❓','～できる？'],'do you have':['👜❓','～もって いる？ かって いる？'],'do you like':['❤️❓','～は すき？'],'jump':['🦘','ジャンプ する'],'swim':['🏊','およぐ'],'yes':['🙆','はい'],'no':['🙅','いいえ'],'thank you':['🙏','ありがとう'],'no, thank you':['🙅','いいえ、けっこうです'],'can':['💪⭕','できる'],"can't":['💪❌','できない'],'do':['⭕','そうです'],"don't":['❌','～ない'],'have':['👜','もって いる・かって いる'],'fast':['💨','はやく'],'run':['🏃','走る'],'p.e':['🤸','たいいく'],'want':['🥺','ほしい'],'too':['➕','～も'],'cute':['🥰','かわいい'],
  'ice cream':['🍨','アイスクリーム'],'your':['👉','あなたの'],'you':['👉','あなた'],'bags':['🎒','カバン'],'please':['🙏','おねがい します'],'is this':['👇❓','これは～？'],'this is':['👇','これは～です'],'really':['😲','本当？'],'sorry':['🙇','ごめん・え、なに？'],"i'm sorry":['🙇','ごめんなさい'],'in':['📦⬇️','～の 中に'],'box':['📦','はこ'],'not':['❌','～では ない'],'red':['🔴','赤い'],'blue':['🔵','青い'],'green':['🟢','みどりの'],'for you':['🎁','あなたに'],'for me':['🎁','わたしに・ぼくに'],'happy birthday':['🎂','おたんじょう日 おめでとう'],'wow':['😲','わあ！'],
  'mei':['👧','メイ'],'ken':['👦','ケン'],'sora':['👦','ソラ'],'akari':['🔎','アカリ'],'kai':['🔎','カイ'],
};
if (typeof module!=='undefined') module.exports={CASE,WORDS};
