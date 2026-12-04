// C1 words with in- and its forms im-, ir- and il-: adjectives of what can't be done, described or done without,
// and of what isn't enough, right or regular (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const beyond = vocabularyTopic({
  id: "c1-words-in-and-im-words-1",
  title: t("Words with in- and im-, 1", "带 in- 和 im- 的词（一）"),
  summary: t(
    "What can't be done, described or done without: ineffective, inanimate, inborn and inseparable; irresistible, indescribable, inexhaustible and inexplicable; indefinite and indispensable.",
    "做不到、说不出、少不了：无效的、无生命的、天生的、分不开的；无法抗拒的、难以形容的、用不完的、无法解释的；不确定的、必不可少的。",
  ),
  intro: t(
    "A medicine that doesn't work is **ineffective**, a rock is **inanimate**, a sense of rhythm can be **inborn**, and two best friends are **inseparable**. The smell of fresh bread is **irresistible**, a mountain view can be **indescribable**, the sun is an almost **inexhaustible** source of energy, and a light in an empty house is **inexplicable**. A museum may close for an **indefinite** time, and a good map is **indispensable** on a hike.",
    "不起作用的药 **ineffective**（无效），石头 **inanimate**（无生命），节奏感可能是 **inborn**（天生的），两个好朋友 **inseparable**（形影不离）。新鲜面包的香味 **irresistible**（让人无法抗拒），山顶的景色美得 **indescribable**（难以形容），太阳几乎是 **inexhaustible**（用之不竭的）能源，空房子里亮起的灯 **inexplicable**（无法解释）。博物馆可能 **indefinite**（无限期）关闭，远足时好地图 **indispensable**（必不可少）。",
  ),
  prerequisites: ["c1-words-un-words-2"],
  words: [
    word(
      "ineffective",
      "not producing the result you want",
      "无效的；不起作用的",
      "The cough medicine was {ineffective}, and I coughed all night.|helpful powerful | Shouting at the puppy was {ineffective}, because it kept chewing the shoe.|successful useful | The old fence was {ineffective} at keeping the goats in, and they escaped again.|excellent perfect",
      "effective infective",
    ),
    word(
      "inanimate",
      "not alive, like a stone or a chair",
      "无生命的",
      "A rock is an {inanimate} object, so it can't feel pain.|angry eager | Young children sometimes talk to {inanimate} things like teddy bears.|hungry wild | In the story, the {inanimate} toys come to life at night.|living breathing",
      "animate intimate",
    ),
    word(
      "inborn",
      "that you have from birth, not learned",
      "天生的；与生俱来的",
      "She has an {inborn} sense of rhythm and clapped in time almost from birth.|acquired old | Is a love of learning {inborn}, or do we pick it up at school?|bought borrowed | Babies seem to have an {inborn} fear of falling, even before they can crawl.|earned empty",
      "unborn inbound",
    ),
    word(
      "inseparable",
      "always together, or impossible to separate",
      "分不开的；形影不离的",
      "The two best friends are {inseparable} and do everything together.|distant apart | For her, music and happiness are {inseparable}.|opposite unrelated | The puppy and the little girl soon became {inseparable}.|strangers rivals",
      "separable insufferable",
    ),
    word(
      "irresistible",
      "too pleasant or strong to say no to",
      "无法抗拒的；极诱人的",
      "The smell of fresh bread was {irresistible}, so I bought two loaves.|awful faint | The puppy's sad eyes were {irresistible}, and we took him home.|frightening dull | She felt an {irresistible} urge to laugh and couldn't stop herself.|easy idle",
      "resistible irresponsible",
    ),
    word(
      "indescribable",
      "too great, beautiful or strange to describe",
      "难以形容的",
      "The view from the mountain top was {indescribable}, and no photo could show it.|ordinary dull | She felt an {indescribable} joy when she first held her baby brother.|everyday average | The smell in the old fridge was {indescribable}, and we all held our noses.|mild fresh",
      "describable indestructible",
    ),
    word(
      "inexhaustible",
      "that can never be used up",
      "用不完的；无穷无尽的",
      "The sun is an almost {inexhaustible} source of energy.|empty useless | The puppy seems to have {inexhaustible} energy and never gets tired.|little low | Our teacher's supply of funny stories seems {inexhaustible}.|small limited",
      "exhausted inexpensive",
    ),
    word(
      "inexplicable",
      "impossible to explain or understand",
      "无法解释的；费解的",
      "A light came on in the empty house for some {inexplicable} reason.|simple obvious | Her sudden anger was {inexplicable}, and nobody knew what had upset her.|clear expected | At first, the noises in the attic were {inexplicable}, but then we found a family of mice.|loud familiar",
      "explicit inexperienced",
    ),
    word(
      "indefinite",
      "without a fixed end, limit or shape",
      "无限期的；不确定的",
      "The museum is closed until further notice, for an {indefinite} time.|exact agreed | Her plans after school are still {indefinite}.|final settled | He left for a stay of {indefinite} length, with no return date.|fixed set",
      "definite infinite",
    ),
    word(
      "indispensable",
      "too important or useful to be without",
      "必不可少的；不可或缺的",
      "A good map is {indispensable} on a long hike.|useless pointless | She became an {indispensable} member of the team, and everyone relied on her.|unknown idle | Water is {indispensable} to all living things.|harmful foreign",
      "dispensable dispenser",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Useless medicine is *ineffective*, a rock is *inanimate*, rhythm can be *inborn*, best friends are *inseparable*, and fresh bread is *irresistible*.",
        "没用的药 *ineffective*，石头 *inanimate*，节奏感可能 *inborn*，好朋友 *inseparable*，新鲜面包 *irresistible*。",
      ),
      meaning: t(
        "A great view is *indescribable*, the sun is *inexhaustible*, a strange light is *inexplicable*, a closure without an end is *indefinite*, and a map is *indispensable*.",
        "美景 *indescribable*，太阳 *inexhaustible*，奇怪的灯光 *inexplicable*，没有尽头的关闭 *indefinite*，地图 *indispensable*。",
      ),
      spell: t(
        "*In-* becomes *ir-* before r: *irresistible* has a double r; *inexhaustible* keeps the silent h of *exhaust*.",
        "*in-* 在 r 前变成 *ir-*：*irresistible* 有两个 r；*inexhaustible* 保留 *exhaust* 中不发音的 h。",
      ),
    },
    notes: `
      ineffective|cough medicine;shouting at a puppy;a fence and goats|ineffective doesn't work; effective works well|ineffective 是无效的；effective 是有效的|helpful=coughing all night means it didn't help=helpful 是有帮助的;powerful=a strong medicine would stop the cough=powerful 是强效的;successful=the puppy kept chewing, so it failed=successful 是成功的;useful=it changed nothing, so it wasn't of use=useful 是有用的;excellent=the goats escaped again=excellent 是极好的;perfect=a fence the goats got through isn't without fault=perfect 是完美的|ineffective at · largely ineffective|*ineffective* has a double f|*ineffective* 有两个 f
      inanimate|a rock and pain;teddy bears;toys that come to life|inanimate is not alive; intimate is very close|inanimate 是无生命的；intimate 是亲密的|angry=a rock has no feelings at all=angry 是生气的;eager=a rock can't want anything=eager 是渴望的;hungry=teddy bears don't eat=hungry 是饿的;wild=teddy bears are toys, not animals=wild 是野生的;living=toys that come to life weren't alive before=living 是活着的;breathing=toys only breathe once they come to life=breathing 是在呼吸的|inanimate objects · inanimate things|*inanimate* has three a's|*inanimate* 有三个 a
      inborn|rhythm from birth;a love of learning;a baby's fear|inborn is there from birth; unborn is not born yet|inborn 是天生的；unborn 是未出生的|acquired=something there from birth isn't picked up later=acquired 是后天习得的;old=being there from birth is about where it came from=old 是旧的;bought=a love can't be bought=bought 是买来的;borrowed=you can't borrow a love of learning=borrowed 是借来的;earned=a baby before crawling hasn't earned anything=earned 是挣来的;empty=a fear isn't empty=empty 是空的|an inborn talent · inborn ability|*inborn* is one word|*inborn* 是一个词
      inseparable|two best friends;music and happiness;a puppy and a girl|inseparable can't be parted; separable can be parted|inseparable 是分不开的；separable 是可分开的|distant=friends who do everything together aren't distant=distant 是疏远的;apart=doing everything together isn't being apart=apart 是分开的;opposite=for her, the two go together=opposite 是相反的;unrelated=for her, they are joined=unrelated 是无关的;strangers=they soon became close=strangers 是陌生人;rivals=a puppy and a girl don't compete=rivals 是对手|inseparable friends · become inseparable|*inseparable* has *par* in the middle|*inseparable* 中间是 *par*
      irresistible|fresh bread;a puppy's sad eyes;an urge to laugh|irresistible is too strong to resist; irresponsible is careless|irresistible 是无法抗拒的；irresponsible 是不负责任的|awful=you don't buy two loaves of awful-smelling bread=awful 是糟糕的;faint=a faint smell wouldn't pull you in=faint 是微弱的;frightening=frightening eyes wouldn't make you take him home=frightening 是吓人的;dull=dull eyes wouldn't win you over=dull 是无神的;easy=she couldn't stop it=easy 是容易的;idle=an urge she couldn't stop is strong=idle 是懒散的|irresistible urge · simply irresistible|*irresistible* has double r and double s|*irresistible* 有两个 r 和两个 s
      indescribable|a mountain view;holding a baby brother;an old fridge|indescribable can't be put into words; indestructible can't be destroyed|indescribable 是难以形容的；indestructible 是坚不可摧的|ordinary=no photo could show it, so it was special=ordinary 是普通的;dull=a view no photo could show isn't dull=dull 是乏味的;everyday=first holding a baby brother doesn't happen every day=everyday 是日常的;average=a first moment like that isn't average=average 是一般的;mild=holding your nose means it was strong=mild 是轻微的;fresh=a fresh smell doesn't make you hold your nose=fresh 是清新的|indescribable joy · an indescribable feeling|*indescribable* drops the *e* of *describe*|*indescribable* 去掉 *describe* 的 *e*
      inexhaustible|the sun's energy;a puppy's energy;a teacher's stories|inexhaustible can't be used up; inexpensive is cheap|inexhaustible 是用不完的；inexpensive 是便宜的|empty=the sun is full of energy=empty 是空的;useless=the sun's energy is very useful=useless 是无用的;little=a puppy that never gets tired has a lot=little 是很少的;low=never getting tired isn't low energy=low 是低的;small=the stories never seem to run out=small 是少的;limited=a supply that never runs out has no limit=limited 是有限的|an inexhaustible supply · inexhaustible energy|*inexhaustible* has a silent h|*inexhaustible* 中的 h 不发音
      inexplicable|a light in an empty house;sudden anger;noises in the attic|inexplicable can't be explained; explicit is stated clearly|inexplicable 是无法解释的；explicit 是明确的|simple=a light in an empty house has no clear cause=simple 是简单的;obvious=an empty house gives no reason for a light=obvious 是明显的;clear=nobody knew why, so it wasn't clear=clear 是清楚的;expected=nobody knew what upset her=expected 是意料之中的;loud=at first they couldn't be explained, not that they were loud=loud 是响的;familiar=the noises were strange until the mice were found=familiar 是熟悉的|for some inexplicable reason · quite inexplicable|*inexplicable* has *pli*|*inexplicable* 含 *pli*
      indefinite|a museum closed until further notice;plans after school;a stay with no return date|indefinite has no fixed end; infinite has no end at all|indefinite 是无限期的；infinite 是无限的|exact=until further notice means no fixed time=exact 是确切的;agreed=no date has been agreed=agreed 是商定的;final=plans that are still open aren't final=final 是最终的;settled=still open plans aren't settled=settled 是确定了的;fixed=with no return date, the length isn't fixed=fixed 是固定的;set=no return date means no set length=set 是规定的|for an indefinite period · indefinitely|*indefinite* ends in *-ite*|*indefinite* 以 *-ite* 结尾
      indispensable|a map on a hike;a team member;water and life|indispensable can't be done without; a dispenser gives out things|indispensable 是必不可少的；dispenser 是分配器|useless=a map is very useful on a hike=useless 是无用的;pointless=a map on a long hike has a clear purpose=pointless 是无意义的;unknown=everyone relied on her, so they knew her=unknown 是不知名的;idle=a member everyone relies on is busy=idle 是闲着的;harmful=water keeps living things alive=harmful 是有害的;foreign=water is part of all living things=foreign 是外来的|indispensable to · absolutely indispensable|*indispensable* ends in *-able*|*indispensable* 以 *-able* 结尾
    `,
  },
});

const notEnough = vocabularyTopic({
  id: "c1-words-in-and-im-words-2",
  title: t("Words with in- and im-, 2", "带 in- 和 im- 的词（二）"),
  summary: t(
    "Not enough, not right, not regular: inadequate, incapable, incorrect and insignificant; invisible, imperfect, impractical and irregular; irreplaceable and illegible.",
    "不够、不对、不规则：不足的、不能的、不正确的、微不足道的；看不见的、不完美的、不切实际的、不规则的；不可替代的、难以辨认的。",
  ),
  intro: t(
    "A small heater is **inadequate** for a big room, a baby is still **incapable** of walking, two answers are **incorrect**, and a one-cent difference is **insignificant**. Air is **invisible**, a cracked vase is **imperfect**, high heels are **impractical** on a forest walk, and *go* is an **irregular** verb. Grandma's old letters are **irreplaceable**, and a doctor's handwriting may be **illegible**.",
    "小暖气对大房间来说 **inadequate**（不够），婴儿还 **incapable**（不能）走路，两个答案 **incorrect**（不正确），一分钱的差别 **insignificant**（微不足道）。空气 **invisible**（看不见），有裂纹的花瓶 **imperfect**（不完美），在林中散步穿高跟鞋 **impractical**（不实用），*go* 是 **irregular**（不规则）动词。奶奶的旧信 **irreplaceable**（无可替代），医生的字可能 **illegible**（难以辨认）。",
  ),
  prerequisites: ["c1-words-in-and-im-words-1"],
  words: [
    word(
      "inadequate",
      "not enough, or not good enough",
      "不足的；不够好的",
      "The food was {inadequate} for so many guests, and some went hungry.|ample generous | He felt {inadequate} next to his brilliant older sister.|superior proud | The small heater was {inadequate} for such a big room, and we were cold.|perfect powerful",
      "adequate inaccurate",
    ),
    word(
      "incapable",
      "not able to do something",
      "不能的；无能力的",
      "The baby is still {incapable} of walking, so she crawls everywhere.|fond tired | She is {incapable} of telling a lie and always tells the truth.|proud guilty | Without its battery, the phone is {incapable} of working.|afraid sure",
      "capable inescapable",
    ),
    word(
      "incorrect",
      "not right, wrong",
      "不正确的；错误的",
      "Two of your answers are {incorrect}, so please check them again.|right perfect | It is {incorrect} to say that bats are blind, because most bats can see.|true wise | She gave me the {incorrect} change, and I got five dollars too little.|exact proper",
      "correct indirect",
    ),
    word(
      "insignificant",
      "too small or unimportant to matter",
      "不重要的；微不足道的",
      "The difference in price was {insignificant}, just one cent.|huge major | Standing under the stars, I felt small and {insignificant}.|giant mighty | Don't worry about such an {insignificant} mistake.|enormous awful",
      "significant insufficient",
    ),
    word(
      "invisible",
      "impossible to see",
      "看不见的；隐形的",
      "Air is {invisible}, but we can feel it as wind.|colorful bright | In the story, the boy has a coat that makes him {invisible}.|taller louder | The tiny germs are {invisible} without a microscope.|huge obvious",
      "visible indivisible",
    ),
    word(
      "imperfect",
      "having faults or mistakes",
      "不完美的；有缺陷的",
      "The vase was {imperfect}, with a small crack, so it was cheaper.|spotless whole | Everyone is {imperfect}, so don't be too hard on yourself.|faultless ideal | My French is still {imperfect}, but I can order food in a café.|fluent flawless",
      "perfect impure",
    ),
    word(
      "impractical",
      "not sensible or useful in real life",
      "不切实际的；不实用的",
      "High heels are {impractical} for a long walk in the woods.|comfortable sensible | The plan was clever but {impractical}, because it would cost too much.|cheap simple | White carpets are {impractical} in a house with muddy dogs.|handy smart",
      "practical impartial",
    ),
    word(
      "irregular",
      "not regular in shape, time or pattern",
      "不规则的；不定期的",
      "Go is an {irregular} verb, because its past form is went.|ordinary easy | His heartbeat was {irregular}, so the doctor checked it again.|steady normal | The stone had an {irregular} shape, with bumps and sharp corners.|even oval",
      "regular irrigate",
    ),
    word(
      "irreplaceable",
      "too special or rare to be replaced",
      "不可替代的；无法取代的",
      "Grandma's old letters are {irreplaceable}, so we keep them safe.|cheap common | A good teacher is {irreplaceable}, and the whole school missed her when she left.|forgettable ordinary | The fire destroyed {irreplaceable} paintings that were hundreds of years old.|modern worthless",
      "replaceable irrepressible",
    ),
    word(
      "illegible",
      "impossible to read because it is badly written or damaged",
      "难以辨认的；字迹模糊的",
      "The doctor's handwriting was {illegible}, so the nurse had to ask what it said.|neat clear | The rain washed the ink away and made the sign {illegible}.|louder heavier | His note was so {illegible} that nobody could read it.|tidy short",
      "legible eligible",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A small heater is *inadequate*, a baby is *incapable* of walking, wrong answers are *incorrect*, one cent is *insignificant*, and air is *invisible*.",
        "小暖气 *inadequate*，婴儿 *incapable* 走路，错的答案 *incorrect*，一分钱 *insignificant*，空气 *invisible*。",
      ),
      meaning: t(
        "A cracked vase is *imperfect*, high heels are *impractical* in the woods, *go* is *irregular*, old letters are *irreplaceable*, and messy writing is *illegible*.",
        "有裂纹的花瓶 *imperfect*，林中穿高跟鞋 *impractical*，*go* 是 *irregular*，旧信 *irreplaceable*，潦草的字 *illegible*。",
      ),
      spell: t(
        "*In-* becomes *im-* before p, *ir-* before r and *il-* before l: *imperfect*, *irregular*, *illegible*.",
        "*in-* 在 p 前变 *im-*，在 r 前变 *ir-*，在 l 前变 *il-*：*imperfect*、*irregular*、*illegible*。",
      ),
    },
    notes: `
      inadequate|food for many guests;a brilliant older sister;a small heater|inadequate is not enough; inaccurate is not exact|inadequate 是不足的；inaccurate 是不准确的|ample=some guests went hungry=ample 是充足的;generous=a generous amount wouldn't leave anyone hungry=generous 是丰盛的;superior=next to someone brilliant, he felt less=superior 是优越的;proud=feeling less than his sister isn't feeling proud=proud 是自豪的;perfect=we were cold, so it didn't work well=perfect 是完美的;powerful=a powerful heater would keep us warm=powerful 是功率大的|inadequate for · feel inadequate|*inadequate* ends in *-ate*|*inadequate* 以 *-ate* 结尾
      incapable|a baby who crawls;a girl who tells the truth;a phone without a battery|incapable can't do it; capable can do it well|incapable 是不能的；capable 是有能力的|fond=crawling everywhere shows she can't walk yet=fond 是喜爱的;tired=a baby who has never walked can't be tired of it=tired 是厌倦的;proud=always telling the truth means she never lies=proud 是自豪的;guilty=someone who always tells the truth isn't guilty of lying=guilty 是有罪的;afraid=a phone has no fear=afraid 是害怕的;sure=a phone can't be sure of anything=sure 是确信的|incapable of · utterly incapable|*incapable* is followed by *of*|*incapable* 后接 *of*
      incorrect|answers to check again;bats and blindness;wrong change|incorrect is wrong; indirect is not straight|incorrect 是不正确的；indirect 是间接的|right=you don't check right answers again=right 是对的;perfect=perfect answers need no checking=perfect 是完美的;true=most bats can see, so it isn't true=true 是真实的;wise=saying something false isn't wise=wise 是明智的;exact=five dollars too little isn't exact=exact 是精确的;proper=getting too little change isn't proper=proper 是恰当的|incorrect answers · politically incorrect|*incorrect* has a double r|*incorrect* 有两个 r
      insignificant|one cent;under the stars;a small mistake|insignificant is unimportant; insufficient is not enough|insignificant 是微不足道的；insufficient 是不够的|huge=one cent isn't huge=huge 是巨大的;major=just one cent isn't major=major 是重大的;giant=feeling small isn't feeling giant=giant 是巨大的;mighty=under the stars you feel small, not strong=mighty 是强大的;enormous=you'd worry about an enormous mistake=enormous 是极大的;awful=an awful mistake would worry you=awful 是可怕的|an insignificant amount · seem insignificant|*insignificant* has *sign* inside|*insignificant* 里有 *sign*
      invisible|air and wind;a magic coat;germs and a microscope|invisible can't be seen; indivisible can't be divided|invisible 是看不见的；indivisible 是不可分的|colorful=air has no color=colorful 是彩色的;bright=you can't see air at all=bright 是明亮的;taller=the magic coat hides the boy=taller 是更高的;louder=a coat doesn't make you louder=louder 是更响的;huge=germs are tiny=huge 是巨大的;obvious=you need a microscope to see them=obvious 是明显的|invisible to · almost invisible|*invisible* ends in *-ible*|*invisible* 以 *-ible* 结尾
      imperfect|a cracked vase;everyone;French in a café|imperfect has faults; impure is mixed with something|imperfect 是不完美的；impure 是不纯的|spotless=a vase with a crack has a flaw=spotless 是无瑕的;whole=a cracked vase isn't whole=whole 是完整的;faultless=nobody is without faults=faultless 是无过错的;ideal=nobody is ideal=ideal 是理想的;fluent=being able only to order food isn't fluent=fluent 是流利的;flawless=still learning means mistakes=flawless 是完美无缺的|imperfect but · far from perfect|*imperfect* has *im-* before p|*imperfect* 在 p 前用 *im-*
      impractical|high heels in the woods;a costly plan;white carpets and dogs|impractical isn't useful in real life; impartial is fair|impractical 是不实用的；impartial 是公正的|comfortable=high heels hurt on a long walk=comfortable 是舒适的;sensible=heels in the woods aren't sensible=sensible 是明智的;cheap=it would cost too much=cheap 是便宜的;simple=the problem was the cost=simple 是简单的;handy=white carpets and mud don't go together=handy 是方便的;smart=muddy dogs make white carpets a bad idea=smart 是明智的|impractical for · highly impractical|*impractical* has *im-* before p|*impractical* 在 p 前用 *im-*
      irregular|go and went;a heartbeat;a bumpy stone|irregular doesn't follow the pattern; irrigate is to water land|irregular 是不规则的；irrigate 是灌溉|ordinary=went doesn't follow the usual -ed pattern=ordinary 是普通的;easy=its odd past form makes it harder=easy 是容易的;steady=the doctor checked it because it wasn't steady=steady 是平稳的;normal=a normal heartbeat needs no second check=normal 是正常的;even=bumps and corners aren't even=even 是平整的;oval=an oval has no sharp corners=oval 是椭圆形的|irregular verbs · at irregular times|*irregular* has a double r|*irregular* 有两个 r
      irreplaceable|grandma's letters;a good teacher;old paintings|irreplaceable can't be replaced; irrepressible can't be held back|irreplaceable 是无法替代的；irrepressible 是抑制不住的|cheap=you keep cheap things less carefully=cheap 是便宜的;common=letters from grandma are one of a kind=common 是普通的;forgettable=the whole school missed her=forgettable 是容易被忘记的;ordinary=a teacher everyone misses is special=ordinary 是平凡的;modern=paintings hundreds of years old aren't modern=modern 是现代的;worthless=old paintings are very valuable=worthless 是没有价值的|irreplaceable loss · truly irreplaceable|*irreplaceable* keeps the *e* of *replace*|*irreplaceable* 保留 *replace* 的 *e*
      illegible|a doctor's handwriting;a rained-on sign;a note nobody could read|illegible can't be read; eligible is allowed to take part|illegible 是难以辨认的；eligible 是有资格的|neat=the nurse had to ask, so it wasn't neat=neat 是整洁的;clear=the nurse couldn't read it=clear 是清楚的;louder=a sign doesn't make sound=louder 是更响的;heavier=rain washing ink away doesn't make it heavier=heavier 是更重的;tidy=tidy writing can be read=tidy 是整齐的;short=being short doesn't stop you reading it=short 是短的|illegible handwriting · almost illegible|*illegible* has *il-* before l|*illegible* 在 l 前用 *il-*
    `,
  },
});

/** topics are the word topics of words with in- and im-. */
export const topics: readonly TopicDef[] = [beyond, notEnough].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [beyond, notEnough].map((v) => v.batch);
