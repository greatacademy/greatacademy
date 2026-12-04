// C1 words with un-: adjectives and a noun in which un- means not, and verbs in which un- undoes an action, such as
// opening, taking out or taking off (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md;
// every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const notWords = vocabularyTopic({
  id: "c1-words-more-un-words-1",
  title: t("More words with un-, 1", "更多带 un- 的词（一）"),
  summary: t(
    "Un- meaning not: unattractive, unavailable, uneven and unhappiness; unhelpful, unsatisfactory, unsuccessful and unoccupied; unmanned and unassisted.",
    "表示“不”的 un-：不吸引人的、无法获得的、不平的、不快乐；无益的、不令人满意的、不成功的、空着的；无人驾驶的、无人帮助的。",
  ),
  intro: t(
    "An old car park is **unattractive**, the doctor is **unavailable** today, a path is **uneven** and full of holes, and a sad face shows **unhappiness**. A shop assistant is **unhelpful**, work that must be done again is **unsatisfactory**, a climb stopped by snow is **unsuccessful**, and the house next door is **unoccupied**. A spacecraft with no astronauts is **unmanned**, and a baby takes her first **unassisted** steps.",
    "旧停车场 **unattractive**（不好看），医生今天 **unavailable**（没空），小路 **uneven**（不平）满是坑，难过的脸显出 **unhappiness**（不快乐）。店员 **unhelpful**（不肯帮忙），要重做的作业 **unsatisfactory**（不令人满意），被大雪挡住的登山 **unsuccessful**（不成功），隔壁房子 **unoccupied**（空着）。没有宇航员的飞船是 **unmanned**（无人驾驶的），宝宝迈出第一步 **unassisted**（无人扶的）。",
  ),
  prerequisites: ["c1-words-firm-and-loose-2"],
  words: [
    word(
      "unattractive",
      "not nice to look at, or not interesting or wanted",
      "不吸引人的；难看的",
      "The old car park is {unattractive}, so the town is planting trees around it.|beautiful charming | The low pay made the job {unattractive} to most people, and nobody applied.|appealing popular | Some people find spiders {unattractive}, but I think they're amazing.|lovely cute",
      "attractive unattended",
    ),
    word(
      "unavailable",
      "not able to be got, used or reached",
      "无法获得的；没空的",
      "The doctor is {unavailable} today, so you'll have to see someone else.|free here | The book was {unavailable}, because every shop had sold out.|plentiful everywhere | Sorry, that size is {unavailable} until next month.|ready stocked",
      "available unavoidable",
    ),
    word(
      "uneven",
      "not flat or smooth, or not equal",
      "不平的；不均匀的；不相等的",
      "Be careful, because the path is {uneven} and full of holes.|level flat | The two teams were {uneven}: one had ten players, the other only six.|equal fair | Her handwriting was {uneven}, with big and small letters mixed up.|neat regular",
      "eleven unseen",
    ),
    word(
      "unhappiness",
      "the feeling of not being happy",
      "不快乐；不幸福",
      "His {unhappiness} showed in his sad face.|joy delight | Moving schools caused her a lot of {unhappiness} at first, until she made friends.|fun laughter | The children's {unhappiness} at losing the match didn't last long.|pride luck",
      "happiness happenings",
    ),
    word(
      "unhelpful",
      "not useful, or not willing to help",
      "无益的；不肯帮忙的",
      "The shop assistant was {unhelpful} and didn't answer our questions.|friendly kind | Shouting at a lost child is {unhelpful}, so speak calmly instead.|wise useful | The map was {unhelpful}, because it didn't show the new roads.|clear handy",
      "helpful unhealthy",
    ),
    word(
      "unsatisfactory",
      "not good enough",
      "不令人满意的",
      "His work was {unsatisfactory}, so the teacher asked him to do it again.|excellent perfect | The reply to my letter was {unsatisfactory}, so I wrote again.|helpful complete | The hotel room was {unsatisfactory}, because it was dirty and noisy.|spotless peaceful",
      "satisfactory unsanitary",
    ),
    word(
      "unsuccessful",
      "not achieving what you wanted",
      "不成功的",
      "Their attempt to climb the mountain was {unsuccessful}, because of the heavy snow.|easy triumphant | After three {unsuccessful} tries, she finally passed her driving test.|perfect winning | The search for the lost cat was {unsuccessful} until a neighbor found it in her shed.|fruitful quick",
      "successful excessive",
    ),
    word(
      "unoccupied",
      "empty, with no one in it or using it",
      "无人占用的；空着的",
      "The house next door has been {unoccupied} for months.|crowded noisy | The seat next to me was {unoccupied}, so my friend sat there.|taken broken | The {unoccupied} rooms of the old hotel were full of dust.|packed lively",
      "occupied unaccompanied",
    ),
    word(
      "unmanned",
      "without people on board or in charge",
      "无人驾驶的；无人值守的",
      "The {unmanned} spacecraft took photos of Mars, with no astronauts on board.|crowded crewed | The little railway station is {unmanned}, so you buy tickets from a machine.|staffed attended | The lighthouse has been {unmanned} since a computer took over the job.|inhabited busy",
      "manned unmanaged",
    ),
    word(
      "unassisted",
      "without help from anyone",
      "无人帮助的；独立完成的",
      "The baby took her first {unassisted} steps across the room.|guided supported | He climbed the wall {unassisted}, without a rope or a friend's hand.|together helped | Patients can leave the hospital when they can walk {unassisted}.|sideways backwards",
      "assisted unassigned",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An ugly car park is *unattractive*, a busy doctor is *unavailable*, a bumpy path is *uneven*, a sad face shows *unhappiness*, and a shop assistant who won't help is *unhelpful*.",
        "难看的停车场是 *unattractive*，没空的医生是 *unavailable*，坑洼的小路是 *uneven*，难过的脸显出 *unhappiness*，不肯帮忙的店员是 *unhelpful*。",
      ),
      meaning: t(
        "Work to be done again is *unsatisfactory*, a climb stopped by snow is *unsuccessful*, an empty house is *unoccupied*, a craft with no crew is *unmanned*, and steps taken alone are *unassisted*.",
        "要重做的作业是 *unsatisfactory*，被大雪挡住的登山是 *unsuccessful*，空房子是 *unoccupied*，没有乘员的飞船是 *unmanned*，独自迈出的步子是 *unassisted*。",
      ),
      spell: t(
        "Un- adds a letter: *unmanned* keeps *nn* from *manned*, *unoccupied* has *cc*, and *unsuccessful* has *cc* and *ss*.",
        "un- 直接加在词前：*unmanned* 保留 *manned* 的 *nn*，*unoccupied* 有 *cc*，*unsuccessful* 有 *cc* 和 *ss*。",
      ),
    },
    notes: `
      unattractive|an old car park;a job with low pay;spiders|unattractive is not nice to look at; unattended is left alone|unattractive 是不吸引人的；unattended 是无人看管的|beautiful=you don't plant trees to hide something beautiful=beautiful 是美丽的;charming=a car park that needs trees around it isn't charming=charming 是迷人的;appealing=nobody applied, so the job wasn't appealing=appealing 是有吸引力的;popular=a popular job has many people asking for it=popular 是受欢迎的;lovely=the word but shows the others don't like spiders=lovely 是可爱的;cute=people who don't like spiders don't find them cute=cute 是萌的|un · at · trac · tive|*unattractive* has *tt*|*unattractive* 含 *tt*
      unavailable|a doctor today;a sold-out book;a size until next month|unavailable can't be had; unavoidable can't be avoided|unavailable 是无法获得的；unavoidable 是不可避免的|free=a free doctor could see you=free 是有空的;here=if the doctor were here, you'd see her=here 是在这里;plentiful=sold out isn't plentiful=plentiful 是充足的;everywhere=every shop had sold out=everywhere 是到处都有的;ready=a size ready now isn't for next month=ready 是现成的;stocked=a size in stock isn't waiting for next month=stocked 是有货的|un · a · vail · a · ble|*unavailable* has *ai*|*unavailable* 含 *ai*
      uneven|a path full of holes;teams of ten and six;handwriting with big and small letters|uneven is not flat or equal; unseen is not seen|uneven 是不平的；unseen 是没被看见的|level=a path full of holes isn't level=level 是水平的;flat=holes make a path bumpy=flat 是平坦的;equal=ten and six aren't equal=equal 是相等的;fair=ten against six isn't fair=fair 是公平的;neat=mixed-up letters aren't neat=neat 是整洁的;regular=mixed sizes aren't regular=regular 是规则的|un · e · ven|*uneven* has one *n* in the middle|*uneven* 中间只有一个 *n*
      unhappiness|a sad face;moving schools;losing a match|unhappiness is not being happy; happiness is the feeling of joy|unhappiness 是不快乐；happiness 是快乐|joy=a sad face doesn't show joy=joy 是快乐;delight=delight would light up his face, not make it sad=delight 是欣喜;fun=moving schools was hard until she made friends=fun 是乐趣;laughter=being without friends isn't laughter=laughter 是笑声;pride=losing a match doesn't make you proud=pride 是自豪;luck=losing a match isn't luck=luck 是运气|un · hap · pi · ness|*unhappiness* changes *y* to *i*|*unhappiness* 把 *y* 变成 *i*
      unhelpful|a shop assistant;shouting at a lost child;a map without new roads|unhelpful doesn't help; unhealthy is bad for health|unhelpful 是无益的；unhealthy 是不健康的|friendly=not answering questions isn't friendly=friendly 是友好的;kind=a kind assistant would help us=kind 是善良的;wise=shouting at a lost child isn't wise=wise 是明智的;useful=shouting doesn't help a lost child=useful 是有用的;clear=a map missing roads isn't clear=clear 是清楚的;handy=a handy map is easy to use on the way=handy 是方便的|un · help · ful|*unhelpful* ends in one *l*|*unhelpful* 以一个 *l* 结尾
      unsatisfactory|work done again;a reply to a letter;a dirty, noisy room|unsatisfactory isn't good enough; unsanitary is dirty and unhealthy|unsatisfactory 是不令人满意的；unsanitary 是不卫生的|excellent=excellent work isn't done again=excellent 是优秀的;perfect=perfect work needs no second try=perfect 是完美的;helpful=a helpful reply doesn't make you write again=helpful 是有帮助的;complete=a full answer doesn't need another letter=complete 是完整的;spotless=a dirty room isn't spotless=spotless 是一尘不染的;peaceful=a noisy room isn't peaceful=peaceful 是安静的|un · sat · is · fac · to · ry|*unsatisfactory* ends in *-ory*|*unsatisfactory* 以 *-ory* 结尾
      unsuccessful|a climb in heavy snow;three driving tests;a search for a lost cat|unsuccessful doesn't succeed; excessive is too much|unsuccessful 是不成功的；excessive 是过度的|easy=heavy snow stopped the climb=easy 是容易的;triumphant=a climb stopped by snow isn't a win=triumphant 是胜利的;perfect=she passed only after these tries=perfect 是完美的;winning=she hadn't passed yet=winning 是获胜的;fruitful=the cat wasn't found until later=fruitful 是有成果的;quick=the search went on until a neighbor found it=quick 是快的|un · suc · cess · ful|*unsuccessful* has *cc* and *ss*|*unsuccessful* 含 *cc* 和 *ss*
      unoccupied|a house next door;a seat beside me;old hotel rooms|unoccupied is empty; occupied is in use|unoccupied 是空着的；occupied 是有人用的|crowded=a house empty for months isn't crowded=crowded 是拥挤的;noisy=a house with nobody in it isn't noisy=noisy 是吵闹的;taken=my friend could sit there, so it wasn't taken=taken 是有人坐的;broken=my friend sat there, so it wasn't broken=broken 是坏的;packed=rooms full of dust aren't full of people=packed 是挤满的;lively=dusty rooms with no one in them aren't lively=lively 是热闹的|un · oc · cu · pied|*unoccupied* has *cc*|*unoccupied* 含 *cc*
      unmanned|a spacecraft to Mars;a small railway station;a lighthouse run by computer|unmanned has nobody on board; unmanaged is not looked after|unmanned 是无人驾驶的；unmanaged 是无人管理的|crowded=no astronauts on board means it wasn't crowded=crowded 是拥挤的;crewed=no astronauts means no crew=crewed 是有乘员的;staffed=you buy from a machine because no one works there=staffed 是有员工的;attended=no one is there to sell tickets=attended 是有人照看的;inhabited=a computer took the job, so no one lives there=inhabited 是有人住的;busy=a computer doing the job means no people there=busy 是忙碌的|un · manned|*unmanned* has *nn*|*unmanned* 含 *nn*
      unassisted|a baby's first steps;a wall with no rope;patients leaving hospital|unassisted is without help; unassigned is not given to anyone|unassisted 是无人帮助的；unassigned 是未分配的|guided=first steps on her own aren't guided=guided 是被引导的;supported=steps on her own aren't held up=supported 是被扶着的;together=with no friend's hand he was alone=together 是一起;helped=no rope or hand means no help=helped 是被帮助的;sideways=patients go home when they walk on their own=sideways 是侧着;backwards=walking backwards isn't why patients go home=backwards 是倒着|un · as · sist · ed|*unassisted* has *ss*|*unassisted* 含 *ss*
    `,
  },
});

const undoWords = vocabularyTopic({
  id: "c1-words-more-un-words-2",
  title: t("More words with un-, 2", "更多带 un- 的词（二）"),
  summary: t(
    "Un- that undoes an action: undo, unlock, unpack and unwrap; unfold, unzip, unload and uncover; unveil and unsettle.",
    "表示“反向动作”的 un-：解开、开锁、打开行李、拆开；展开、拉开拉链、卸下、揭开；揭幕、使不安。",
  ),
  intro: t(
    "You **undo** a knot, **unlock** a door, **unpack** a suitcase and **unwrap** a present. You **unfold** a map, **unzip** a jacket, **unload** boxes from a lorry and **uncover** a pot of rice. A mayor **unveils** a statue, and strange noises in the night **unsettle** a dog.",
    "你 **undo**（解开）绳结，**unlock**（打开）门锁，**unpack**（打开）行李箱，**unwrap**（拆开）礼物。你 **unfold**（展开）地图，**unzip**（拉开）夹克，从卡车上 **unload**（卸下）箱子，**uncover**（揭开）饭锅。市长为雕像 **unveils**（揭幕），夜里的怪声 **unsettle**（使不安）狗。",
  ),
  prerequisites: ["c1-words-more-un-words-1"],
  words: [
    word(
      "undo undoes undid undone undoing",
      "to open something tied or fastened, or to reverse what was done",
      "解开；撤销",
      "I can't {undo} this knot, because it's too tight.|tie paint | Press this button to {undo} your last change.|repeat print | Her top button was {undone}, so she fastened it.|fastened sewn",
      "undue under",
    ),
    word(
      "unlock unlocks unlocked unlocking",
      "to open with a key or code, or to make something available",
      "开锁；解锁",
      "She {unlocked} the door and stepped inside.|locked bolted | Enter the code to {unlock} the phone.|charge drop | Finishing this level {unlocks} a new world in the game.|deletes hides",
      "unblock uncork",
    ),
    word(
      "unpack unpacks unpacked unpacking",
      "to take things out of a bag, box or case",
      "打开（行李）取出东西",
      "As soon as we arrived, we {unpacked} our suitcases and hung up our clothes.|locked closed | Help me {unpack} the shopping and put it in the fridge.|forget hide | The teacher {unpacked} the box of new books and handed them out.|sealed taped",
      "unpick backpack",
    ),
    word(
      "unwrap unwraps unwrapped unwrapping",
      "to take the paper or covering off something",
      "打开（包装）",
      "The children couldn't wait to {unwrap} their presents.|hide return | {Unwrap} the cheese and cut it into slices.|Freeze Bury | She carefully {unwrapped} the old vase from its newspaper.|dropped glued",
      "unwarp wrapper",
    ),
    word(
      "unfold unfolds unfolded unfolding",
      "to open something that was folded, or to develop as you watch",
      "展开；逐渐展现",
      "He {unfolded} the map and spread it on the table.|crumpled tore | The bird {unfolded} its wings and flew away.|lost washed | We watched the story {unfold} on the stage.|freeze shrink",
      "enfold unfound",
    ),
    word(
      "unzip unzips unzipped unzipping",
      "to open by pulling a zip, or to open a compressed computer file",
      "拉开拉链；解压缩",
      "She {unzipped} her jacket because it was hot.|ironed buttoned | {Unzip} the file before you open the pictures.|Delete Lose | He {unzipped} his tent and looked out at the stars.|packed folded",
      "zippy unpin",
    ),
    word(
      "unload unloads unloaded unloading",
      "to take things off or out of a vehicle or machine",
      "卸（货）；取出",
      "The workers {unloaded} the boxes from the lorry.|painted ordered | Can you {unload} the dishwasher and put the plates away?|fix sell | The ship took two days to {unload}.|build float",
      "upload overload",
    ),
    word(
      "uncover uncovers uncovered uncovering",
      "to take a cover off, or to find something hidden",
      "揭开；发现",
      "{Uncover} the pot when the rice is cooked.|Paint Hide | Scientists {uncovered} the bones of a dinosaur in the desert.|buried built | The reporter {uncovered} the truth about the missing money.|forgot sold",
      "recover undercover",
    ),
    word(
      "unveil unveils unveiled unveiling",
      "to take a cover off something new, or to show it to the public for the first time",
      "揭幕；首次展示",
      "The mayor {unveiled} the new statue in the town square.|hid lost | The company will {unveil} its new phone next week.|cancel scrap | The artist {unveiled} her painting to loud applause.|covered smudged",
      "unravel unwell",
    ),
    word(
      "unsettle unsettles unsettled",
      "to make someone feel worried or uneasy, or to change and be hard to predict",
      "使不安；扰乱；（天气）多变",
      "The strange noises in the night {unsettled} the dog, and it began to bark.|calmed soothed | Moving house can {unsettle} young children.|delight comfort | The weather is {unsettled}, so take an umbrella.|sunny clear",
      "settle unsaddle",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *undo* a knot, *unlock* a door, *unpack* a suitcase, *unwrap* a present and *unfold* a map.",
        "你 *undo* 绳结，*unlock* 门，*unpack* 行李箱，*unwrap* 礼物，*unfold* 地图。",
      ),
      meaning: t(
        "You *unzip* a jacket, *unload* a lorry, *uncover* a pot, a mayor *unveils* a statue, and strange noises *unsettle* a dog.",
        "你 *unzip* 夹克，*unload* 卡车，*uncover* 锅，市长 *unveils* 雕像，怪声 *unsettle* 狗。",
      ),
      spell: t(
        "*Undo* gives *undid* and *undone*; *unwrap* and *unzip* double to *unwrapped* and *unzipped*; *unveil* has *ei*.",
        "*undo* 变 *undid*、*undone*；*unwrap* 和 *unzip* 双写成 *unwrapped*、*unzipped*；*unveil* 含 *ei*。",
      ),
    },
    notes: `
      undo|a tight knot;a button for the last change;a top button|undo opens or reverses; undue is more than is fair|undo 是解开或撤销；undue 是过度的|tie=a knot already tied is what you can't open=tie 是系;paint=nobody paints a knot=paint 是涂;repeat=a button to fix a change takes it back=repeat 是重复;print=printing doesn't take back a change=print 是打印;fastened=she fastened it, so it was open before=fastened 是扣上的;sewn=a button that needs fastening was open, not sewn=sewn 是缝上的|un · do|*undo*, *undid*, *undone*|*undo* 变 *undid*、*undone*
      unlock|a door and stepping inside;a phone and a code;a new world in a game|unlock opens a lock; uncork takes out a cork|unlock 是开锁；uncork 是拔开瓶塞|locked=you can't step inside a door you just locked=lock 是锁上;bolted=a bolted door keeps you out=bolt 是闩上;charge=a code opens a phone=charge 是充电;drop=a code doesn't drop a phone=drop 是掉落;deletes=finishing a level opens new things=delete 是删除;hides=finishing a level shows new worlds=hide 是隐藏|un · lock|*unlock* ends in *ck*|*unlock* 以 *ck* 结尾
      unpack|suitcases after arriving;the shopping into the fridge;a box of new books|unpack takes things out; a backpack is a bag on your back|unpack 是打开取出；backpack 是背包|locked=you can't hang clothes from a locked case=lock 是锁上;closed=you take clothes out of an open case=close 是关上;forget=shopping put in the fridge isn't forgotten=forget 是忘记;hide=you put shopping in the fridge, not hide it=hide 是藏;sealed=you can't hand out books from a sealed box=seal 是封上;taped=taping a box closes it=tape 是用胶带封|un · pack|*unpack* ends in *ck*|*unpack* 以 *ck* 结尾
      unwrap|presents;cheese before slicing;a vase in newspaper|unwrap takes the paper off; a wrapper is the covering|unwrap 是拆开；wrapper 是包装纸|hide=children can't wait to open presents=hide 是藏;return=children want to see their presents=return 是退回;freeze=you take the paper off cheese to cut it=freeze 是冷冻;bury=nobody buries cheese before slicing it=bury 是埋;dropped=carefully handling a vase isn't dropping it=drop 是掉落;glued=you take a vase out of paper, not glue it=glue 是粘|un · wrap|*unwrap* has a silent *w*|*unwrap* 的 *w* 不发音
      unfold|a map on a table;a bird's wings;a story on a stage|unfold opens out; enfold wraps around|unfold 是展开；enfold 是包住|crumpled=you spread a map flat, not crush it=crumple 是揉皱;tore=a torn map can't be spread out=tear 是撕;lost=a bird flying away still has its wings=lose 是失去;washed=opening wings comes before flying=wash 是洗;freeze=we watched the story go on=freeze 是停住;shrink=a story on stage develops=shrink 是缩小|un · fold|*unfold* ends in *-old*|*unfold* 以 *-old* 结尾
      unzip|a jacket on a hot day;a file of pictures;a tent at night|unzip opens a zip; unpin takes out a pin|unzip 是拉开拉链；unpin 是取下别针|ironed=you open a jacket when you're hot=iron 是熨;buttoned=a zip is opened, not buttoned=button 是扣扣子;delete=a deleted file can't be opened=delete 是删除;lose=a lost file can't be opened=lose 是丢失;packed=a packed tent has no one looking out=pack 是收起;folded=you can't look out of a folded tent=fold 是折叠|un · zip|*unzip*, *unzipped*|*unzip* 变 *unzipped*
      unload|boxes from a lorry;plates from a dishwasher;a ship for two days|unload takes off a load; upload sends files to the internet|unload 是卸下；upload 是上传|painted=workers take boxes off a lorry=paint 是涂;ordered=ordering boxes doesn't take them off a lorry=order 是订购;fix=putting plates away means emptying it=fix 是修理;sell=you empty a dishwasher, not sell it=sell 是卖;build=building a ship takes far longer=build 是建造;float=a ship floats at once=float 是漂浮|un · load|*unload* has *oa*|*unload* 含 *oa*
      uncover|a pot of cooked rice;dinosaur bones;the truth about money|uncover takes off a cover; recover is to get better|uncover 是揭开；recover 是恢复|paint=you open a pot when rice is cooked=paint 是涂;hide=cooked rice is ready to see=hide 是藏;buried=scientists dig bones up=bury 是埋;built=nobody builds old bones=build 是建造;forgot=a reporter finds the truth=forget 是忘记;sold=reporters find truth, not sell it=sell 是卖|un · cov · er|*uncover* ends in *-er*|*uncover* 以 *-er* 结尾
      unveil|a statue in a square;a new phone;a painting and applause|unveil shows something new; unravel undoes threads|unveil 是揭幕；unravel 是解开|hid=a mayor shows a new statue to the town=hide 是藏;lost=you can't lose a statue in a square=lose 是丢失;cancel=a company shows a new phone=cancel 是取消;scrap=nobody throws away a new phone=scrap 是废弃;covered=applause comes when a painting is shown=cover 是盖住;smudged=nobody claps for a spoiled painting=smudge 是弄脏|un · veil|*unveil* has *ei*|*unveil* 含 *ei*
      unsettle|noises and a dog;young children moving house;changing weather|unsettle makes you uneasy; settle makes you calm|unsettle 是使不安；settle 是使安定|calmed=a dog that starts barking isn't calm=calm 是使平静;soothed=a barking dog wasn't comforted=soothe 是安抚;delight=moving house is hard for children=delight 是使高兴;comfort=moving house doesn't comfort children=comfort 是安慰;sunny=you don't need an umbrella when it's sunny=sunny 是晴朗的;clear=clear weather needs no umbrella=clear 是晴的|un · set · tle|*unsettle* has *tt*|*unsettle* 含 *tt*
    `,
  },
});

/** topics are the word topics of more words with un-. */
export const topics: readonly TopicDef[] = [notWords, undoWords].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [notWords, undoWords].map((v) => v.batch);
