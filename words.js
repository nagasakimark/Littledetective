/* Tap a word to see this: [picture, Japanese].  Longer pieces are matched first. */
const CASES={};
const WORDS=Object.fromEntries(`
i|🙋|わたし・ぼく
i'm|🙋|わたしは～です
you|👉|あなた
you are|👉|あなたは～です
my|🙋|わたしの・ぼくの
your|👉|あなたの
me|🙋|わたし・ぼく
he|👨|彼は
she|👩|彼女は
she is|👩|彼女は～です
he is|👨|彼は～です
his|👨|彼の
it|👇|それ
it is|👇|それは～です
it's|👇|それは～です
this|👇|これ・この
this is|👇|これは～です
is this|👇❓|これは～？
that|👉|あの
we|👫|わたしたち
everyone|👨‍👩‍👧‍👦|みんな
a|1️⃣|1つの
an|1️⃣|1つの
the|👉|その
is|🟰|～です
are|🟰|～です
am|🟰|～です
was|⏪|～でした
and|➕|～と
or|↔️|または
but|↩️|でも
yes|🙆|はい
no|🙅|いいえ・ない
not|❌|～では ない
ok|👌|だいじょうぶ・いいよ
um|💭|えーっと
oh|😮|あっ
oh, no|😱|たいへん！
wow|😲|わあ！
really|😲|本当？・本当に
sorry|🙇|ごめん・え、なに？
i'm sorry|🙇|ごめんなさい
please|🙏|おねがい します
thank you|🙏|ありがとう
no, thank you|🙅|いいえ、けっこうです
hello|👋|こんにちは
good evening|🌆|こんばんは
good luck|🍀|がんばって！
good job|👏|よく できました！
welcome|🤗|ようこそ
let's|🤝|～しよう
let's go|🏃|行こう！
let's play|🤝|～を しよう・あそぼう
go|➡️|行く
go in|🚪|中に 入る
wait|✋|まって
stop|🛑|とまって
listen|👂|きいて
look|👀|見て
look at|👀|～を 見て
look in|👀|～の 中を 見て
ask|💬|きく・しつもん する
help|🆘|たすけて・たすける
where is|❓📍|どこに ある？
where|❓📍|どこ
where do|❓📍|どこに
who|❓👤|だれ
who is|❓👤|～は だれ？
who is it|❓👤|だれ？
what|❓|なに
what is|❓|～は なに？
what are you|❓|あなたは なにが～？
why|❓💭|なぜ
when is|❓📅|～は いつ？
what time|❓🕐|なん時
what color|❓🎨|なにいろ
what sport|❓🏅|どんな スポーツ
what cat|❓🐱|どの ネコ？
how was|❓🙂|～は どうだった？
how much is it|❓💴|いくら？
what would you like|❓🍽️|なにに しますか？
can|💪⭕|できる
can't|💪❌|できない
can you|💪❓|～できる？
can she|💪❓|彼女は ～できる？
is she|👩❓|彼女は ～？
do|⭕|する・そうです
don't|❌|～ない
do you|❓|あなたは ～する？
did you|⏪❓|～した？
do you have|👜❓|～もって いる？
do you like|❤️❓|～は すき？
what do you want|❓🎁|なにが ほしい？
like|❤️|すき
i'd like|🍽️|～を ください
want|🥺|ほしい
want to|🥺|～したい
want to go|✈️|行きたい
want to be|🌟|～に なりたい
have|👜|もって いる・かって いる
see|👀|見る・見える
see you|👋|またね
find|🔍|見つける
eat|🍽️|食べる
eat dinner|🍽️|ばんごはんを 食べる
play|🎮|あそぶ・する・ひく
play the piano|🎹|ピアノを ひく
play the guitar|🎸|ギターを ひく
play soccer|⚽|サッカーを する
sing|🎤|うたう
dance|💃|ダンスする
dancing|💃|ダンス
practice|🔁|れんしゅう する
run|🏃|走る
running|🏃|走ること
walk|🚶|さんぽ する・歩く
jump|🦘|ジャンプ する
swim|🏊|およぐ
fly|🕊️|とぶ
cook|🧑‍🍳|りょうり する・コック
cooking|🍳|りょうり
read|📖|読む
watch|📺|見る
work|🛠️|はたらく
live|🏠|すむ
get up|⏰|おきる
go home|🏠|いえに かえる
go to bed|🛏️|ねる
go to school|🏫|学校へ 行く
do after dinner|🌙|ばんごはんの あとに する
do on sunday|📅|日曜日に する
do my homework|✏️|しゅくだいを する
went|⏪🚶|行った
went to|⏪🚶|～へ 行った
went with|⏪👫|～と 行った
saw|⏪👀|見た
ate|⏪🍽️|食べた
played|⏪⚽|した・あそんだ
usually|🔁|ふだんは
always|💯|いつも
every day|📅|まい日
every night|🌙|まいばん
now|⏱️|いま
today|📅|きょう
tonight|🌙|こんや
good|👍|よい
good at|🌟|～が とくい
bad|👎|わるい・へた
bad at|👎|～が にがて
well|👍|じょうずに
great|🎉|すごい・すばらしい
best|🥇|いちばん
beautiful|✨|きれいな
cute|🥰|かわいい
cool|😎|かっこいい
fun|😄|たのしい
funny|😆|おもしろい
kind|😇|やさしい
smart|🧠|かしこい
shy|☺️|はずかしがりや
happy|😊|うれしい
delicious|😋|おいしい
big|🐘|大きい
small|🐜|小さい
old|🕰️|古い
new|✨|新しい
hot|🥵|あつい
cold|🥶|つめたい・さむい
wet|💧|ぬれた
open|🚪|あいて いる
broken|💔|こわれた
fast|💨|はやい・はやく
high|⬆️|たかい・たかく
isn't|❌|～では ない
together|👫|いっしょに
our|👫|わたしたちの
ready|✅|じゅんび OK
sad|😢|かなしい
be|🌟|～に なる
very|‼️|とても
very much|‼️|とても
too|➕|～も
friend|🤝|友だち
in|📦⬇️|～の 中に
on|📦⬆️|～の 上に
under|⬇️|～の 下に
by|↔️|～の そばに
at|📍|～に・～時に
to|➡️|～へ
for|🎁|～の ために
for you|🎁|あなたに
for me|🎁|わたしに・ぼくに
for today|📅|きょうの
for your birthday|🎂|たんじょう日に
from|🌏|～から
with|👫|～と いっしょに
about|💭|～に ついて
of|🔗|～の
one|1️⃣|1
two|2️⃣|2
three|3️⃣|3
twelve|🕛|12
many|🔢|たくさんの
a lot of|🔢|たくさんの
last|🏁|さいごの
next|➡️|つぎ
red|🔴|赤い
blue|🔵|青い
green|🟢|みどりの
yellow|🟡|きいろの
pink|🩷|ピンク
orange|🟠|オレンジ色の
black|⚫|黒い
white|⚪|白い
sunny|☀️|はれ
rainy|☔|雨
cloudy|☁️|くもり
rainbow|🌈|にじ
star|⭐|星
stars|✨|星
big star|🌟|ビッグスター
sea|🌊|うみ
forest|🌲|森
summer|🌻|夏
day|🌞|日
night|🌙|よる
at night|🌙|よるに
march|🎎|3月
may|🎏|5月
june|☔|6月
august|🌻|8月
october|🎃|10月
3rd|3️⃣|3日
5th|5️⃣|5日
8th|8️⃣|8日
10th|🔟|10日
12th|📅|12日
saturday|📅|土曜日
sunday|📅|日曜日
sundays|📅|日曜日
weekend|🎉|週末
p.m|🌙|午後
yen|💴|円
cm|📏|センチ
birthday|🎂|たんじょう日
happy birthday|🎂|おたんじょう日 おめでとう
party|🎉|パーティー
festival|🏮|お祭り
sports day|🏃|うんどう会
detective|🔎|たんてい
detectives|🔎|たんてい
phantom|🎩|ファントム
the phantom's|🎩|ファントムの
ghost|👻|おばけ
ghosts|👻|おばけ
secret|🤫|ひみつ
lies|🤥|ウソ
puzzles|🧩|パズル
letter|✉️|てがみ・文字
letters|🔤|文字
card|🃏|カード
photo|📷|しゃしん
bell|🔔|ベル
ticket|🎫|きっぷ
tram|🚋|ろめん電車
key book|🔑📖|カギの ノート
recipe|📜|レシピ
labels|🏷️|ラベル・ふだ
name|📛|名前
names|📛|名前
scarf|🧣|マフラー
hat|🎩|ぼうし
cap|🧢|ぼうし
shoes|👞|くつ
bag|👜|カバン
bags|🎒|カバン
book|📖|本
books|📚|本
box|📦|はこ
glue|🧴|のり
ball|🏐|ボール
candles|🕯️|ろうそく
ice|🧊|こおり
shelf|🗄️|たな
table|🍽️|テーブル
chair|🪑|いす
window|🪟|まど
door|🚪|ドア
kitchen|🍳|キッチン
hair|〰️|毛・かみの毛
footprints|👣|足あと
music|🎵|音楽
music player|📻|ラジカセ
piano|🎹|ピアノ
guitar|🎸|ギター
drum|🥁|たいこ
color|🎨|いろ
homework|✏️|しゅくだい
tv|📺|テレビ
soccer|⚽|サッカー
soccer ball|⚽|サッカーボール
baseball|⚾|やきゅう
basketball|🏀|バスケットボール
tennis|🎾|テニス
p.e|🤸|たいいく
cat|🐱|ネコ
cats|🐱🐱|ネコ
dog|🐶|犬
dogs|🐶🐶|犬
birds|🐦|とり
animals|🐾|どうぶつ
penguin|🐧|ペンギン
penguins|🐧🐧|ペンギン
shark|🦈|サメ
fish|🐟|さかな
sea turtles|🐢|ウミガメ
hawks|🦅|タカ
pandas|🐼|パンダ
pudding|🍮|プリン
cake|🍰|ケーキ
cakes|🍰🍰|ケーキ
chocolate|🍫|チョコレート
chocolate cake|🍫🍰|チョコケーキ
cookies|🍪|クッキー
ice cream|🍨|アイスクリーム
dessert|🍨|デザート
pizza|🍕|ピザ
hamburger|🍔|ハンバーガー
hot dog|🌭|ホットドッグ
hot dogs|🌭|ホットドッグ
curry|🍛|カレー
curry and rice|🍛|カレーライス
spaghetti|🍝|スパゲッティ
salad|🥗|サラダ
soup|🥣|スープ
egg|🥚|たまご
cheese|🧀|チーズ
bananas|🍌|バナナ
beef|🥩|牛にく
juice|🧃|ジュース
tea|🍵|お茶
green tea|🍵|りょく茶
coffee|☕|コーヒー
food|🍽️|食べもの
drink|🥤|のみもの
hero|🦸|ヒーロー
treasure|💎|たからもの
family|👪|かぞく
father|👨|お父さん
grandma|👵|おばあちゃん
grandmother|👵|おばあちゃん
grandfather|👴|おじいちゃん
woman|👩|女の 人
teacher|🧑‍🏫|先生
singer|🎤|歌手
vet|🐾|じゅうい
player|⚽|せんしゅ
school|🏫|学校
park|🌳|公園
station|🚉|えき
hospital|🏥|びょういん
library|📚|としょかん
bookstore|📚|本屋
convenience store|🏪|コンビニ
post office|📮|ゆうびんきょく
fire station|🚒|しょうぼうしょ
restaurant|🍽️|レストラン
supermarket|🛒|スーパー
aquarium|🐬|水族館
shrine|⛩️|じんじゃ
castle|🏰|おしろ
house|🏠|いえ
office|🚋|じむしょ
city|🏙️|まち（大きい）
minato town|🏘️|みなとまち
ship|🚢|ふね
go straight|⬆️|まっすぐ
turn right|↱|右に まがる
turn left|↰|左に まがる
right|➡️|右
on your right|➡️|あなたの 右に
block|🟦|1ブロック
blocks|🟦🟦|ブロック
round|🔄|回戦
rounds|🔄|回戦
italy|🇮🇹|イタリア
spain|🇪🇸|スペイン
brazil|🇧🇷|ブラジル
india|🇮🇳|インド
egypt|🇪🇬|エジプト
canada|🇨🇦|カナダ
australia|🇦🇺|オーストラリア
philippines|🇵🇭|フィリピン
there|📍|そこに
here|📍|ここに
things|📦|もの
choco|🐶|チョコ (メイの 犬)
kuro|🐈‍⬛|クロ (ケンの ネコ)
momo|🐱|モモ (ソラの ネコ)
pip|🐧|ピップ (ペンギン)
kagi|🐱|カギ (ネコ)
mei|👧|メイ
ken|👦|ケン
sora|👦|ソラ
hana|👧|ハナ
riku|👦|リク
akari|🔎|アカリ
kai|🔎|カイ
leo|👨‍🍳|レオさん
leo's|👨‍🍳|レオさんの
ana|👩‍🍳|アナさん
ben|📷|ベンさん
sumi|👵|スミ (おばあちゃん)
ms. mori|🧑‍🏫|もり先生
mr. goto|👨‍🏫|ごとう校長先生
mr. ban|👨‍🍳|ばんさん
mr. ban's|👨‍🍳|ばんさんの
`.trim().split('\n').map(l=>{const[k,p,j]=l.split('|');return[k,[p,j]]}));
if(typeof module!=='undefined')module.exports={CASES,WORDS};
