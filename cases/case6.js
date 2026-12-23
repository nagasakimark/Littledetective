/* CASE 6: The Secret Menu.  New: take orders and add up the bill; prove that someone is innocent. */
CASES[6]={ no:6, en:'The Secret Menu', ja:'ひみつの レシピ', letter:'O', pic:'recipe', bg:'cafe',
 used:["What would you like?","I'd like pizza and salad.","How much is it?","It's 850 yen."],
 clues:{
  photo5:{en:'The recipe is on the chair.',ja:'5時の しゃしん',say:'5時に とった しゃしんだ。レシピが 青い いすの 上に ある！'},
  recipe:{en:'Secret recipe. Curry and rice.',ja:'レシピの コピー',say:'レシピの うすい コピーだ。本ものは この 1まいだけ なんだって。'},
  back:{en:'The recipe is on Mr. Ban!',ja:'ばんさんの せなか',say:'あはは！ レシピは ばんさんに くっついて いたんだ！'} },
 flow:[
 {talk:[['ban','shock','Oh, no! My secret recipe!'],['ban','shock','The recipe is not here!'],['kagi','shock','あしたの りょうりコンテストで つかう、ひみつの カレーの レシピが なくなった！'],['ban','sad',"Leo! You are a cook, too. It's you!"],['leo','shock',"No, no! It's not me!"],['leo','sad','I like your curry. I like you.'],['kagi','shock','レオさんは コンテストに 出られなくなっちゃう…。レオさんは 本当に はんにんなのかな？'],['me','shout',"Wait! Let's look and listen."]]},
 {look:{spots:[{at:[165,695,90,70],clue:'photo5'},{at:[1230,335,135,85],clue:'recipe'},{at:[470,120,330,300],en:'Pizza is 600 yen.',ja:'メニューと ねだんだよ。'},{at:[1370,340,100,80],en:'An egg. It is big!',ja:'おおきな たまごやきだ。'},{at:[1440,740,130,100],en:'Fish for today.',ja:'きょうの さかなだね。'},{at:[70,140,330,300],en:"It's cloudy.",ja:'まどの 外は まちが 見えるよ。'}],tip:'しょうこは 2つ あるよ！'}},
 {talk:[['kagi','normal','5時には、レシピは 青い いすの 上に あった。そのあと、だれが いすに…？'],['kagi','normal','おきゃくさんに はなしを ききたいけど、ばんさんは おちこんで うごけない。かわりに ちゅうもんを とろう！'],['me','happy','Hello! What would you like?']]},
 {order:{tip:'ちゅうもんを よんで、りょうりを えらぼう。ねだんも けいさんするよ！',menu:[['pizza','🍕','pizza',600],['burger','🍔','hamburger',450],['curry','🍛','curry and rice',500],['spa','🍝','spaghetti',550],['salad','🥗','salad',250],['soup','🥣','soup',280],['juice','🧃','juice',180],['tea','🍵','green tea',150],['ice','🍨','ice cream',230]],
  guests:[{who:'mei',say:"I'd like a hamburger and juice.",need:['burger','juice'],after:[['mei','happy',"Thank you! It's delicious!"],['mei','talk','The blue chair? I can see it.'],['mei','talk',"It's Mr. Ban's chair."]]},
   {who:'goto',say:"I'd like curry and rice. And salad and green tea, please.",need:['curry','salad','tea'],after:[['goto','happy','Thank you. I like this curry.'],['goto','talk','Mr. Ban is always on that chair.']]},
   {who:'leo',say:"I'd like pizza and soup, please. And ice cream for dessert.",need:['pizza','soup','ice'],after:[['leo','talk','Thank you, {n}.'],['leo','talk','I have no secret. Look in my bag!'],['kagi','normal','レオさんの カバンには、レシピは 入って いないね。']]}]}},
 {choose:{q:'レシピは いま どこに あると おもう？',opts:[{en:"It's in Leo's bag.",pic:'👜',no:'レオさんの カバンには 入って いなかったよ。'},{en:"It's under the table.",pic:'🍽️',no:'テーブルの 下には なにも なかったよ。'},{en:"It's on Mr. Ban's chair.",pic:'💺',ok:1}]}},
 {talk:[['me','talk','Mr. Ban! Look at your chair!'],['ban','puzzled',"My chair? No, no. It's Leo!"],['kagi','normal','こんどの「まちがい」は ウソじゃ なくて、おもいこみかも。しょうこで 見せて あげよう！']]},
 {state:{who:'ban',name:'まちがいを 見つける',lines:[{say:'Leo is good at cooking.',more:'His pizza is delicious.'},{say:'This is my blue chair.',more:'I like this chair.',face:'normal'},{say:'The recipe is not on my chair.',more:"I'm on the chair. No recipe!",face:'talk',clue:'photo5'},{say:'My curry is the best!',more:'It is delicious!',face:'happy'}],hints:['4つの ことばを よんで みよう。','5時の しゃしんを おもいだして。','レシピは 青い いすの 上に あったよね？'],tip:'ばんさんの ことばの 中に、しょうこと あわない ものが 1つ あるよ！'}},
 {get:'back'},
 {talk:[['leo','happy',"Mr. Ban! It's on you!"],['ban','shock','What?! On me?!'],['kagi','happy','ばんさんは レシピの 上に すわって いたんだ！ ズボンに くっついて いたよ。']]},
 {explain:{who:'ban',n:2,groups:[[['rec','The recipe is','レシピは ～'],['leo','Leo is','レオさんは ～'],['ban','Mr. Ban is','ばんさんは ～']],[['you','on you','👖'],['kind','kind','😇'],['bag',"in Leo's bag",'👜'],['bad','bad','😈'],['fish','a fish','🐟']]],ok:['rec you','leo kind'],hit:'sorry',tip:'レシピの ばしょと、レオさんが どんな 人かを いって あげよう！',no:'レシピは どこに あった？ レオさんは どんな 人？',hints:['レシピは ばんさんに くっついて いた = on you','レオさんは「ばんさんの カレーが すき」と いって くれた。やさしいね。']}},
 {party:1},
 {talk:[['ban','sorry',"I'm sorry, Leo."],['leo','happy',"It's OK, Mr. Ban."],['leo','happy',"Let's cook together!"],['ban','happy','Yes! Curry pizza!'],['kagi','happy','しょうこが ないのに、人を うたがっちゃ いけないね。レオさんを まもれて よかった！'],['me','happy',"I'd like curry pizza, please!"],['kagi','shock','メニューの うらに カード…！ ファントムは どこにでも いるの!?']]},
 {letter:1} ]};
