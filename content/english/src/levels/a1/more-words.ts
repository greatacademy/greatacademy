// More words of A1: the rest of the Ministry of Education's level 2 words (curriculum §16.5), each topic placed in the
// unit whose theme it shares.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const family = vocabularyTopic({
  id: "a1-words-family-and-names",
  title: t("Family and Names", "家人和称呼"),
  summary: t(
    "Aunts, uncles, cousins, parents and kids; Mr, Mrs, Ms and Miss; missing people; dear and whose.",
    "姑姨、叔舅、堂表兄弟姐妹、父母和孩子；Mr、Mrs、Ms 和 Miss；想念；dear 和 whose。",
  ),
  intro: t(
    "My **aunt** and **uncle** have two **kids**, so I have two **cousins**. At school I say *Good morning, **Mr** Green* to my teacher. These words name the people in your family and the people you meet.",
    "我的 **aunt**（阿姨）和 **uncle**（叔叔）有两个 **kids**（孩子），所以我有两个 **cousins**（表兄弟姐妹）。在学校我对老师说 *Good morning, **Mr** Green*。这些词说出家里的人和你遇见的人。",
  ),
  prerequisites: ["a1-words-about-me"],
  words: [
    word(
      "aunt aunts",
      "the sister of your mother or father",
      "阿姨；姑姑",
      "My dad's sister is my {aunt}. | {Aunt} Mary, my mom's sister, gave me a dress for my birthday. | My {aunt} and her husband, my uncle, live in Shanghai.",
      "uncle cousin",
    ),
    word(
      "uncle uncles",
      "the brother of your mother or father",
      "叔叔；舅舅；伯伯",
      "My mom's brother is my {uncle}. | {Uncle} Jack, my dad's brother, lives on a farm with a lot of cows. | My {uncle} and his wife, my aunt, have two children: my cousins.",
      "aunt cousin",
    ),
    word(
      "cousin cousins",
      "a child of your uncle or aunt",
      "堂兄弟姐妹；表兄弟姐妹",
      "My uncle's kid is my {cousin}. | Lily and I are {cousins}: our mothers are sisters.|aunts uncles | My {cousin} Tom is my age. His mother is my aunt.",
      "aunt uncle",
    ),
    word(
      "parent parents",
      "a mother or a father",
      "父亲或母亲",
      "Your mother and father are your {parents}.|cousins grandparents | Kids, ask your {parents} before you go out: your mom or your dad must say yes.|cousins grandparents | Each child has two {parents}: a mother and a father.|cousins grandparents",
      "cousin grandparent",
    ),
    word(
      "kid kids",
      "a child",
      "孩子",
      "My aunt has two {kids}, a boy and a girl.|parents uncles | The {kids} are playing in the park after school.|parents aunts | When I was a {kid}, I lived in a small town.|parent cousin",
      "parent cousin",
    ),
    word(
      "miss misses missed missing",
      "to not catch a bus, a train or a plane; to feel sad that someone is not with you; with a capital M, a word before the name of a girl or a young woman",
      "错过；想念；小姐（用在女孩或年轻女子的姓前）",
      "Hurry up, or we'll {miss} the train! | I {missed} the bus, so I walked to school.|caught lost | I {miss} my cousins. They live far away. | {Miss} Lee is our dance teacher. She is young and kind.|Mr Uncle",
      "catch lose",
    ),
    word(
      "Mr",
      "a word before the family name of a man",
      "先生（用在男子的姓前）",
      "{Mr} Brown is our music teacher. He plays the piano. | This is {Mr} Wang, my dad's friend. He is a doctor. | That's {Mr} Green. He lives next to us, and he has a big dog.",
      "Mrs Ms",
    ),
    word(
      "Mrs",
      "a word before the family name of a woman, often a mother",
      "太太；夫人（用在已婚女子的姓前）",
      "{Mrs} Green is Tom's mother. She makes great cakes. | {Mrs} Li has two kids, and she takes them to school every day. | Mr Smith and {Mrs} Smith are Lucy's parents. She is a nurse, and he is a cook.",
      "Mr Uncle",
      "Ms",
    ),
    word(
      "Ms",
      "a word before the family name of any woman",
      "女士（用在女子的姓前）",
      "{Ms} White is our new English teacher. She is very kind. | Please give this note to {Ms} Chen. She is in the office. | Our doctor is {Ms} Park. She is very good with kids.",
      "Mr Uncle",
      "Mrs",
    ),
    word(
      "dear",
      "a word at the start of a letter; loved very much",
      "亲爱的",
      "{Dear} Grandma, thank you for the lovely present. | She is a very {dear} friend. | Oh {dear}! I've lost my keys.",
      "welcome proud",
    ),
    word(
      "whose",
      "a word that asks or tells who something belongs to",
      "谁的",
      "{Whose} bag is this? I want to give it back to its owner. | That's the girl {whose} father is a pilot. | I don't know {whose} phone this is.",
      "whom which",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Look for *he* or *she* after a name: *Mr* is for a man, and *Mrs* and *Ms* are for a woman. *Whose* asks who something belongs to, and *dear* starts a letter.",
        "注意名字后面的 *he* 或 *she*：*Mr* 用于男子，*Mrs* 和 *Ms* 用于女子。*whose* 问东西是谁的，*dear* 用在信的开头。",
      ),
      meaning: t(
        "Your *aunt* is a woman and your *uncle* a man, the sister or brother of a parent; a *cousin* is their child. A *parent* is a mother or a father, and a *kid* is a child.",
        "*aunt* 是女性，*uncle* 是男性，都是父母的姐妹或兄弟；*cousin* 是他们的孩子。*parent* 是父亲或母亲，*kid* 是孩子。",
      ),
      spell: t(
        "*Mr*, *Mrs* and *Ms* start with a capital M. *Aunt* has au, *uncle* ends in -le, *cousin* has ou, and *whose* has a silent w and an e at the end.",
        "*Mr*、*Mrs* 和 *Ms* 都以大写 M 开头。*aunt* 里有 au，*uncle* 以 -le 结尾，*cousin* 里有 ou，*whose* 的 w 不发音，结尾有 e。",
      ),
    },
    notes: `
      aunt|a dad's sister;a mom's sister;the wife of an uncle|an aunt is a woman, the sister of a parent; an uncle is a man|aunt 是父母的姐妹，女性；uncle 是男性|uncle=uncle is a man, the brother of a parent or the husband of an aunt, not a sister=uncle 是男性，是父母的兄弟或阿姨的丈夫，不是姐妹;cousin=cousin is a child of your uncle or aunt, not your parent's sister=cousin 是叔叔阿姨的孩子，不是父母的姐妹|my aunt · Aunt Mary|au, said like *ah* or like *ant*|au 读作 *ah* 或像 *ant*
      uncle|a mom's brother;a dad's brother;the husband of an aunt|an uncle is a man, the brother of a parent; an aunt is a woman|uncle 是父母的兄弟，男性；aunt 是女性|aunt=aunt is a woman, the sister of a parent or the wife of an uncle, not a brother=aunt 是女性，是父母的姐妹或叔叔的妻子，不是兄弟;cousin=cousin is a child of your uncle or aunt, not your parent's brother=cousin 是叔叔阿姨的孩子，不是父母的兄弟|my uncle · Uncle Jack|-cle at the end, said like *kl*|结尾 -cle 读作 *kl*
      cousin|an uncle's son;mothers who are sisters;someone whose mother is my aunt|a cousin is the child of your uncle or aunt; an aunt is your parent's sister|cousin 是叔叔阿姨的孩子；aunt 是父母的姐妹|aunt=aunt is your parent's sister, one generation older, not the child of your uncle or aunt=aunt 是父母的姐妹，比你大一辈，不是叔叔阿姨的孩子;uncle=uncle is your parent's brother, one generation older, not the child of your uncle or aunt=uncle 是父母的兄弟，比你大一辈，不是叔叔阿姨的孩子|my cousin Tom|ou said like short u: cous · in|ou 读短元音 u：cous · in
      parent|a mother and a father;a mom or dad saying yes;two for each child|your parents are your mother and father; your grandparents are their parents|parents 是爸爸妈妈；grandparents 是爸爸妈妈的父母|cousin/cousins=cousin is a child of your uncle or aunt, not your mother or father=cousin 是叔叔阿姨的孩子，不是爸爸妈妈;grandparent/grandparents=grandparent is the mother or father of your mother or father, not your own mom or dad=grandparent 是爸爸妈妈的父母，不是自己的爸爸妈妈|ask your parents|par · ent, with -ent at the end|par · ent，结尾是 -ent
      kid|two children of my aunt;children playing in the park;when I was young|a kid is a child; a parent is a mother or a father|kid 是孩子；parent 是父亲或母亲|parent/parents=parent is a mother or a father, not a child=parent 是父亲或母亲，不是孩子;cousin=cousin is the child of your aunt or uncle, but here it means any child=cousin 是姑姨叔舅的孩子，这里说的是任何孩子;uncle/uncles=uncle is a man, the brother of your mother or father, not a child=uncle 是叔叔或舅舅，不是孩子;aunt/aunts=aunt is a woman, the sister of your mother or father, not a child=aunt 是阿姨或姑姑，不是孩子|kid · kids|a short i, and d at the end|短元音 i，结尾是 d
      miss|having to hurry to get the train;walking to school after the bus left;cousins who live far away;a young dance teacher|you miss a bus when you are too late; you catch it when you are in time|没赶上车是 miss；赶上车是 catch|catch/caught=catch means getting on a bus or a train in time, the opposite of miss, and it is not feeling sad about people far away=catch 是及时赶上车，和 miss 相反，也不表示想念远方的人;lose/lost=lose means you cannot find something, not being too late for a bus or a train or being sad about people far away=lose 是丢了、找不到，不是没赶上车，也不是想念远方的人;Mr=Mr goes before the name of a man, but the teacher is a young woman, as *she* shows=Mr 用于男子，可 *she* 说明老师是年轻女子;Uncle=uncle is a man, the brother of a parent, not a young woman teacher=uncle 是男性，不是年轻的女老师|miss|the double s at the end|结尾双写 s
      Mr|a music teacher who is a man;my dad's friend, a doctor;a man next door with a dog|Mr goes before the name of a man; Mrs and Ms go before the name of a woman|Mr 用在男子的姓前；Mrs 和 Ms 用在女子的姓前|Mrs=Mrs is for a woman, often a mother, and this person is a man, as *he* shows=Mrs 用于女子，常是母亲，可 *he* 说明这是男子;Ms=Ms is for any woman, and the word *he* after the name tells you this is a man=Ms 用于任何女子，可名字后面的 *he* 说明这是男子|Mr|a capital M and r, said like *mister*|大写 M 加 r，读作 *mister*
      Mrs|Tom's mother;a woman who takes her kids to school;Lucy's mother, a nurse|Mrs goes before the name of a woman; Mr goes before the name of a man|Mrs 用在女子的姓前；Mr 用在男子的姓前|Mr=Mr goes before the name of a man, but the sentence says *she*=Mr 用于男子，可句子里说的是 *she*;Uncle=uncle is a man, the brother of a parent, and the sentence says *she*=uncle 是男性，可句子里说的是 *she*|Mrs|a capital M, then rs, said like *missiz*|大写 M 加 rs，读作 *missiz*
      Ms|a new English teacher;a woman in the office;a doctor who is a woman|Ms goes before the name of any woman; Mr goes before the name of a man|Ms 用在任何女子的姓前；Mr 用在男子的姓前|Mr=Mr goes before the name of a man, but the sentence says *she*=Mr 用于男子，可句子里说的是 *she*;Uncle=uncle is a man, the brother of a parent, and the sentence says *she*=uncle 是男性，可句子里说的是 *she*|Ms|a capital M and s, said like *miz*|大写 M 加 s，读作 *miz*
      dear|the start of a letter to Grandma;a friend loved very much;what you say when you have lost your keys|dear begins a letter or means loved; welcome is what you say to a guest|dear 用于信的开头或表示亲爱的；welcome 是对客人说的|welcome=welcome is what you say to a guest, not the word that starts a letter or shows you are upset=welcome 是对客人说的，不是信的开头，也不是表示着急的话;proud=proud means pleased about something good you did, not loved or at the start of a letter=proud 是为成就自豪，不是亲爱的，也不是信的开头|dear|ear, as in *near*|ear 和 *near* 里的一样
      whose|a bag given back to its owner;a girl and her pilot father;a phone that belongs to someone|whose asks or tells who something belongs to; whom is the person something is done to|whose 问或说明属于谁；whom 是动作的对象|whom=whom is the person after to, with or for, not the owner of something=whom 是介词后面的“谁”，不是东西的主人;which=which asks you to choose from a group, not who owns something=which 是在几个中选一个，不是问谁的东西|whose|*whose* says who owns it; *who's* is *who is*|*whose* 表示归属；*who's* = who is
    `,
  },
});

const people = vocabularyTopic({
  id: "a1-words-what-people-are-like",
  title: t("What People Are Like", "人的样子和性格"),
  summary: t(
    "Clever, famous, helpful, healthy and strong; thin and heavy; lovely and wonderful.",
    "聪明、有名、乐于助人、健康和强壮；瘦和重；可爱和极好。",
  ),
  intro: t(
    "My grandma is ninety, but she is **healthy** and **strong**. She is very **clever** and **helpful**, and she makes **wonderful** cakes. These words say what people and things are like.",
    "我奶奶九十岁了，可她 **healthy**（健康）又 **strong**（强壮）。她很 **clever**（聪明），也很 **helpful**（乐于助人），还做 **wonderful**（极好的）蛋糕。这些词说出人和事物是什么样的。",
  ),
  prerequisites: ["a1-words-describing-people"],
  words: [
    word(
      "clever cleverer cleverest",
      "quick at learning and understanding",
      "聪明的；机灵的",
      "What a {clever} answer! You worked out the puzzle so quickly. | She's the {cleverest} girl in the class. She always gets full marks.|bravest kindest | My little brother is {clever}. He can already read, and he's only four.",
      "brave kind",
      "intelligent wise",
    ),
    word(
      "famous",
      "known by many people",
      "著名的",
      "The Great Wall is {famous}: people all over the world know its name. | He's a {famous} singer. Everyone knows his songs. | Paris is {famous} for its food: people everywhere know about it.",
      "important rich",
    ),
    word(
      "healthy healthier healthiest",
      "well and strong, not ill; good for your body",
      "健康的",
      "Eat {healthy} food like fruit and vegetables. | My dog is old, but he is very {healthy} and still runs every day. | Swimming keeps you {healthy}.",
      "ill hurt",
    ),
    word(
      "helpful",
      "ready to help; useful",
      "乐于助人的；有用的",
      "The man at the station was very {helpful}. He showed us the way. | Thanks, that's very {helpful}! | This map is {helpful}.",
      "rude lonely",
    ),
    word(
      "lovely lovelier loveliest",
      "very nice; beautiful",
      "可爱的；美好的",
      "What a {lovely} dress! The colors are so pretty.|helpful healthy | We had a {lovely} day at the beach. The sun was warm.|helpful clever | Thank you for the {lovely} flowers!|clever strong",
      "helpful clever",
      "wonderful",
    ),
    word(
      "wonderful",
      "very, very good",
      "极好的；精彩的",
      "The film was {wonderful}! I want to see it again. | You got every answer right? That's {wonderful}! | We had a {wonderful} time at the party.",
      "heavy thin",
      "lovely",
    ),
    word(
      "strong stronger strongest",
      "having a lot of power in your body",
      "强壮的",
      "He's {strong}. He can lift a big box. | Milk makes your bones {strong}. | Ants are small but very {strong}.",
      "weak careful",
      "fit",
    ),
    word(
      "thin thinner thinnest",
      "not thick; not fat",
      "薄的；瘦的",
      "This paper is so {thin} that you can see through it. | He's very {thin} because he doesn't eat much. | Cut the bread into {thin} slices, each only half a centimeter from side to side.",
      "thick fat",
    ),
    word(
      "heavy heavier heaviest",
      "weighing a lot; hard to lift",
      "重的",
      "This box is too {heavy} for me to carry. | Metal is {heavier} than plastic.|lighter thicker | The elephant is the {heaviest} animal on land.|lightest thickest",
      "light thick",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Read the whole sentence for the clue: lifting something big needs a *strong* person, a lot of people know a *famous* one, and a person who eats well and runs is *healthy*.",
        "读完整句找线索：搬大东西要 *strong* 的人，很多人都认识 *famous* 的人，吃得好又爱跑步的人是 *healthy* 的。",
      ),
      meaning: t(
        "*Thin* and *heavy* are about the body: not much fat, or a lot of weight. *Clever* is about the mind, *helpful* about doing things for others, and *lovely* and *wonderful* say something is very nice.",
        "*thin* 和 *heavy* 说身体：瘦，或者重。*clever* 说头脑，*helpful* 说帮别人做事，*lovely* 和 *wonderful* 说某样东西很好。",
      ),
      spell: t(
        "*Thin* doubles n in *thinner*; *heavy* and *healthy* change y to i in *heavier* and *healthier*. *Helpful* and *wonderful* end in one l.",
        "*thin* 的比较级 *thinner* 双写 n；*heavy* 和 *healthy* 变 y 为 i：*heavier*、*healthier*。*helpful* 和 *wonderful* 结尾只有一个 l。",
      ),
    },
    notes: `
      clever|a puzzle worked out quickly;full marks every time;reading at four|clever means quick at learning; kind means nice to others|clever 是聪明机灵；kind 是善良的|brave/bravest=brave means not afraid of danger, not quick at learning=brave 是勇敢的，不是学得快;kind/kindest=kind means nice and helpful to others, not quick at learning=kind 是善良的，不是学得快|clev · er|clever, cleverer, cleverest|比较级 cleverer，最高级 cleverest
      famous|the Great Wall known all over the world;a singer whose songs everyone knows;Paris known everywhere for its food|famous means known by many people; important means that matters a lot|famous 是有名；important 是重要|important=important means that matters a lot, not known by many people=important 是重要，不是很多人都知道;rich=rich means having a lot of money, not known by many people=rich 是有很多钱，不是很多人都知道|fa · mous|-ous at the end|结尾是 -ous
      healthy|food like fruit and vegetables;an old dog that still runs every day;swimming|healthy means well and strong; ill means not well|healthy 是健康强壮；ill 是生病|ill=ill means not well, the opposite of well and strong=ill 是生病，和健康强壮正相反;hurt=hurt means having pain from a fall or a cut, not well and strong=hurt 是因摔倒或割伤而疼，不是健康强壮|healthy food · keep healthy|health + -y|health 加 -y
      helpful|a man at the station who showed the way;thanks for something useful;a useful map|helpful means ready to help or useful; rude means not polite|helpful 是乐于助人或有用；rude 是没礼貌|rude=rude means not polite, and you do not say thanks for it or use it like a map=rude 是没礼貌，不会为此道谢，也不像地图那样有用;lonely=lonely means sad because you are alone, not useful or ready to help=lonely 是因独自一人而难过，不是有用或乐于助人|help · ful|help + -ful with one l|help 加 -ful，只有一个 l
      lovely|a pretty dress;a warm day at the beach;flowers as a present|lovely means very nice; helpful means doing things for others|lovely 是美好的；helpful 是乐于助人的|helpful=helpful is about a person who does things for others, not a dress, a day or flowers=helpful 说的是帮别人做事的人，不是裙子、日子或花;healthy=healthy means well and not ill, not pretty=healthy 是健康，不是漂亮;clever=clever is about a quick mind, not a dress, a day or flowers=clever 说的是头脑聪明，不是裙子、日子或花;strong=strong means able to lift heavy things, not pretty or nice=strong 是有力气，不是漂亮或美好|love · ly|*love* and -ly|*love* 加 -ly
      wonderful|a film to see again;every answer right;a good time at a party|wonderful means very, very good; heavy means weighing a lot|wonderful 是极好的；heavy 是重的|heavy=heavy means weighing a lot, not very good=heavy 是重，不是很好;thin=thin means not fat, not very good=thin 是瘦，不是很好|won · der · ful|o said like the u in *sun*, and one l at the end|o 读作 *sun* 里的 u，结尾只有一个 l
      strong|lifting a big box;milk and bones;small ants|strong means having a lot of power; weak means not strong|strong 是力气大；weak 是虚弱|weak=weak means without much power, the opposite of strong=weak 是没力气，和 strong 意思相反;careful=careful means thinking about what you do, not having a lot of power=careful 是小心，不是力气大|very strong · strong bones|str at the start, and -ong at the end|开头是 str，结尾是 -ong
      thin|paper you can see through;someone who doesn't eat much;bread slices half a centimeter across|thin means not thick or not fat; thick means big from one side to the other|thin 是薄或瘦；thick 是厚|thick=thick means big from one side to the other, the opposite of thin=thick 是厚，和 thin 意思相反;fat=fat means having a big round body, the opposite of thin=fat 是胖，和 thin 意思相反|thin|double the n: *thinner*, *thinnest*|双写 n：*thinner*、*thinnest*
      heavy|a box too hard to carry;metal and plastic;the elephant on land|heavy means weighing a lot; light means weighing little|heavy 是重；light 是轻|light/lighter/lightest=light means weighing little, the opposite of heavy=light 是轻，和 heavy 意思相反;thick/thicker/thickest=thick means big from one side to the other, not weighing a lot=thick 是厚，不是重|heav · y|ea said like short e, and y changes to i: *heavier*|ea 读短元音 e，y 改 i：*heavier*
    `,
  },
});

const care = vocabularyTopic({
  id: "a1-words-feeling-well-and-safe",
  title: t("Feeling Well and Safe", "身体好，平安"),
  summary: t(
    "Ill, hurt, OK and safe; careful, should and hurry; excited, interesting and worry; hard.",
    "生病、受伤、没事和安全；小心、应该和赶快；兴奋、有趣和担心；难。",
  ),
  intro: t(
    "I was **ill** yesterday, and my mom was **worried**. Today I'm **OK**. She says, *You **should** be **careful** on your bike.* These words help you talk about how you feel and how to stay **safe**.",
    "我昨天 **ill**（生病了），妈妈很 **worried**（担心）。今天我 **OK**（没事了）。她说：*You **should** be **careful** on your bike*（你骑车 **should**（应该）**careful**（小心））。这些词帮你说出感觉，以及怎样保持 **safe**（安全）。",
  ),
  prerequisites: ["a1-words-feelings"],
  words: [
    word(
      "careful",
      "thinking about what you are doing so nothing bad happens",
      "小心的",
      "Be {careful}! The road is busy. | {Careful}! The floor is wet. | Please be {careful} with that glass.",
      "weak fit",
    ),
    word(
      "excited",
      "very happy because something good is going to happen",
      "兴奋的",
      "The children were so {excited} about the trip to the zoo that they couldn't sit still. | I'm so {excited} that I can't stop jumping: we're going to Disneyland tomorrow! | He was too {excited} to sleep the night before his birthday.",
      "exciting calm",
    ),
    word(
      "interesting",
      "making you want to know more",
      "有趣的",
      "This book is very {interesting}. I can't stop reading it. | The museum was {interesting}, and we learned a lot. | That's a really {interesting} idea: tell me more!",
      "boring bored",
    ),
    word(
      "worry worries worried worrying",
      "to keep thinking about problems or bad things that may happen",
      "担心",
      "Don't {worry} about it. Everything will be fine. | My mom {worries} about me when I come home late.|checks hurts | I'm {worried} about my test.|checked hurt",
      "check hurt",
    ),
    word(
      "hurt hurts hurting",
      "to give pain; to feel pain",
      "疼；伤害",
      "My leg {hurts}. I can't walk.|coughs shouts | Ouch! That {hurt}!|coughed shouted | I fell off my bike and {hurt} my arm.|coughed shouted",
      "cough shout",
    ),
    word(
      "ill",
      "not well; having something wrong with your body",
      "生病的",
      "Tom isn't at school today. He's {ill} with a cold. | I felt {ill} because I had a fever, so I went to bed. | She was {ill} for a week with a bad cough.",
      "healthy hurt",
    ),
    word(
      "safe safer safest",
      "not in danger; not dangerous",
      "安全的",
      "Keep your money in a {safe} place where nobody can take it. | The children are {safe} at home now, away from the storm. | This quiet street is {safe} at night: it has lots of lights, and nobody gets hurt here.",
      "dangerous crowded",
    ),
    word(
      "OK",
      "all right; good enough; yes",
      "好的；没事；还可以",
      "Are you {OK}? — Yes, I'm fine, thanks.|ill hurt | Can I sit here? — {OK}, sit down.|careful ill | The food isn't great, but it's {OK}.|careful excited",
      "ill careful",
    ),
    word(
      "hurry hurries hurried hurrying",
      "to do something or go somewhere quickly",
      "赶快；匆忙",
      "{Hurry} up! The bus is coming! | We {hurried} to the station.|dropped happened | There's lots of time. Don't {hurry}.",
      "drop happen",
    ),
    word(
      "should",
      "a word that gives advice: it is a good idea to",
      "应该",
      "You look tired. You {should} go to bed, but you don't have to. | It's only a good idea, not a rule: you {should} drink more water. | {Should} I call a doctor? What do you think is best?|Must Would",
      "must would",
    ),
    word(
      "hard harder hardest",
      "with a lot of effort; not soft",
      "努力地；硬的",
      "She studied {hard} for many weeks and passed the test. | It's raining {hard}. Take an umbrella. | This bed is as {hard} as a rock, so I can't sleep.|soft easy",
      "easily badly",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Should* comes before a verb with no *to*: *You should go*. *Hurry* goes with *up*, and *worry* with *about*. *Excited* is how you feel; *interesting* is what a book or a film is.",
        "*should* 后面直接跟动词，不加 *to*：*You should go*。*hurry* 常和 *up* 连用，*worry* 常和 *about* 连用。*excited* 说你的感觉；*interesting* 说书或电影本身。",
      ),
      meaning: t(
        "*Ill* means not well, and *hurt* means a part of you feels pain. *Safe* means nothing bad can happen; *careful* means you take care so it doesn't. *OK* means all right.",
        "*ill* 是生病，*hurt* 是身体某处受伤疼痛。*safe* 是安全、不会出事；*careful* 是小心，免得出事。*OK* 是没事、还好。",
      ),
      spell: t(
        "*Careful* ends in one l; *worry* and *hurry* have two r's and change y to i in *worried* and *hurried*. *Hurt* stays *hurt* in the past, and *should* has a silent l.",
        "*careful* 结尾只有一个 l；*worry* 和 *hurry* 有两个 r，过去式变 y 为 i：*worried*、*hurried*。*hurt* 的过去式不变，*should* 里的 l 不发音。",
      ),
    },
    notes: `
      careful|a busy road;a wet floor;a glass|careful means thinking so nothing bad happens; weak means not strong|careful 是小心；weak 是虚弱|weak=weak means not strong, not paying attention so nothing bad happens=weak 是虚弱，不是注意别出事;fit=fit means healthy from exercise, not paying attention so nothing bad happens=fit 是锻炼得健康，不是注意别出事|be careful · careful with that glass|care + -ful with one l|care 加 -ful，只有一个 l
      excited|children who couldn't sit still before a zoo trip;not being able to stop jumping before Disneyland;being unable to sleep before a birthday|excited is how a person feels; exciting describes the thing that makes you feel it|excited 描述人的感受；exciting 描述让人兴奋的事物|exciting=exciting describes a thing like a match or a trip, not how a person feels=exciting 描述比赛、旅行这类事物，不描述人的感受;calm=calm means quiet and not worried, the opposite of being too happy to sit still or sleep=calm 是平静、不着急，和兴奋得坐不住、睡不着正相反|ex · cit · ed|-ed at the end for the feeling|表示感受的结尾是 -ed
      interesting|a book I can't stop reading;learning a lot in a museum;wanting to hear more|interesting means making you want to know more; boring is the opposite|interesting 是有趣、让人想多了解；boring 意思相反|boring=boring means not interesting, the opposite of making you want to know more=boring 是乏味，和让人想多了解正相反;bored=bored describes how a person feels, not a book, a museum or an idea=bored 描述人的感受，不描述书、博物馆或想法|very interesting · an interesting idea|in · ter · est · ing, with the middle e often quiet|in · ter · est · ing，中间的 e 常常读得很轻
      worry|everything being fine;a mom and coming home late;a test|you worry when you keep thinking about problems; you check when you look to see if something is right|worry 是担心；check 是查看对不对|check/checks/checked=check means looking at something to see if it is right, not thinking about problems=check 是查看对不对，不是担心问题;hurt=hurt means giving or feeling pain, not thinking about problems=hurt 是疼或弄疼，不是担心问题|don't worry · worried about my test|or said like *ur*, and y becomes ie: worries, worried|or 读作 *ur*，y 变 ie：worries、worried
      hurt|a leg too painful to walk on;an ouch;a fall off a bike|hurt means to give or feel pain; cough means to push air out of your throat with a noise|hurt 是疼或弄疼；cough 是咳嗽|cough/coughs/coughed=cough means pushing air out of your throat with a noise, not giving or feeling pain=cough 是咳嗽，不是疼或弄疼;shout/shouts/shouted=shout means saying words very loudly, not giving or feeling pain=shout 是大声说话，不是疼或弄疼|my leg hurts · hurt my arm|the past is *hurt* too, never *hurted*|过去式也是 *hurt*，没有 *hurted*
      ill|Tom away from school with a cold;a fever and going to bed;a week with a bad cough|ill means sick with something like a cold; hurt means in pain from a fall or a cut|ill 是得了感冒之类的病；hurt 是因摔倒或割伤而疼|healthy=healthy means well and strong, the opposite of ill=healthy 是健康强壮，和 ill 意思相反;hurt=hurt means having pain from a fall or a cut, not being sick with a cold, a fever or a cough=hurt 是因摔倒或割伤而疼，不是得了感冒、发烧或咳嗽|feel ill · be ill with a cold|the double l|双写 l
      safe|a place where nobody can take money;children at home away from a storm;a quiet street with lights where nobody gets hurt|safe means not in danger; dangerous means it can hurt you|safe 是安全；dangerous 是会伤到人|dangerous=dangerous means it can hurt you, the opposite of safe=dangerous 是会伤到人，和 safe 意思相反;crowded=crowded means full of people, not out of danger=crowded 是挤满了人，不是没有危险|safe|a that says its name before the silent e|不发音的 e 前面，a 读字母本音
      OK|fine after a fall;yes, you can sit;food that is good enough|OK means all right; ill means not well|OK 是没事、还好；ill 是生病|ill=ill means not well, but the answer is *I'm fine*=ill 是生病，可回答是 *I'm fine*;hurt=hurt means in pain, but the answer is *I'm fine*=hurt 是受伤疼痛，可回答是 *I'm fine*;careful=careful means taking care, not yes or good enough=careful 是小心，不是好的或还可以;excited=excited is how a person feels, not how food is=excited 说人的感觉，不说食物|O · K|two capital letters, said *oh-kay*|两个大写字母，读作 *oh-kay*
      hurry|a bus coming;going quickly to a station;having lots of time|hurry means to go or do something quickly; drop means to let something fall|hurry 是赶快；drop 是失手掉下|drop/dropped=drop means letting something fall, not going quickly=drop 是让东西掉下去，不是赶快走;happen/happened=happen means to take place, and a person cannot happen to a station=happen 是发生，人不能“发生”到车站|Hurry up! · hurry to the station|the double r, and y becomes ie: hurried|双写 r，y 变 ie：hurried
      should|being tired but not having to go to bed;a good idea, not a rule;asking what is best|should gives advice, a good idea; must says something has to be done|should 是给建议，是好主意；must 是必须做|must=must says something has to be done, like a rule, not just a good idea=must 表示必须做，像规定一样，不只是好主意;would=would talks about something imagined or asks politely, not what is a good idea to do=would 用于假想或客气地问，不表示做什么是好主意|you should · should I|a silent l: s-h-o-u-l-d|l 不发音：s-h-o-u-l-d
      hard|studying for many weeks before a test;rain that needs an umbrella;a bed like a rock|hard means with a lot of effort, or not soft; easily means without difficulty|hard 是努力地，或硬的；easily 是轻松地|easily=easily means without difficulty, not with a lot of effort or strong rain=easily 是轻松，不是努力，也不是雨下得大;badly=badly means not well, not with a lot of effort or strong rain=badly 是糟糕，不是努力，也不是雨下得大;soft=soft means not hard, the opposite of a rock=soft 是软的，和石头一样硬正相反;easy=easy means not difficult, not hard like a rock=easy 是容易，不是像石头一样硬|hard|the same word as an adverb: *study hard*, not *hardly*|作副词时不变：*study hard*，不是 *hardly*
    `,
  },
});

const things = vocabularyTopic({
  id: "a1-words-clothes-toys-and-gifts",
  title: t("Clothes, Toys and Gifts", "衣服、玩具和礼物"),
  summary: t(
    "A cap, shorts, a sweater, trousers and a pair of shoes; a box, a candle, a doll and a schoolbag.",
    "鸭舌帽、短裤、毛衣、长裤和一双鞋；盒子、蜡烛、玩偶和书包。",
  ),
  intro: t(
    "For my birthday I got a **box** with a **sweater** and a **pair** of **shorts**, and my little sister got a **doll**. These words name more clothes and things you have.",
    "我生日那天收到一个 **box**（盒子），里面有一件 **sweater**（毛衣）和一 **pair**（条）**shorts**（短裤），我妹妹收到一个 **doll**（玩偶）。这些词说出更多衣服和你有的东西。",
  ),
  prerequisites: ["a1-words-clothes"],
  words: [
    word(
      "cap caps",
      "a soft hat, often with a hard part at the front",
      "鸭舌帽",
      "Tom wears a red {cap} on his head. | My {cap} keeps the sun out of my eyes. | She put her {cap} on and went out to play in the sun.|candle doll",
      "sweater doll",
    ),
    word(
      "shorts",
      "short trousers for hot days",
      "短裤",
      "It's hot today, so I'm wearing {shorts}. | In summer I play football in a T-shirt and {shorts}. | My legs are cold in these {shorts}. I want my long trousers.|sweaters caps",
      "sweaters candles",
    ),
    word(
      "sweater sweaters",
      "a warm piece of clothing with long arms, often made of wool",
      "毛衣",
      "Put on a {sweater} with long arms. It's cold. | Grandma knitted me a red {sweater} with long arms. | This wool {sweater} keeps my arms and body warm in winter.",
      "scarf jeans",
    ),
    word(
      "trousers",
      "clothes for your legs, from your middle down to your feet",
      "长裤",
      "It's cold, so wear your long {trousers}, not shorts. | Dad wears a shirt and black {trousers} to work. | My {trousers} are too long. They're on the floor at my feet.|caps boxes",
      "caps dolls",
    ),
    word(
      "pair pairs",
      "two things of the same kind used together",
      "一双；一对",
      "I bought a new {pair} of shoes. | A {pair} of glasses costs a lot. | Work in {pairs}: two students in each group.|pieces kilos",
      "piece kilo",
    ),
    word(
      "box boxes",
      "a container with straight sides, often made of paper or wood",
      "盒子；箱子",
      "Put the old toys in a {box} and close the lid. | We bought a {box} of chocolates for Grandma. | The kitchen is full of {boxes} because we're moving house.|shapes fires",
      "shape fire",
    ),
    word(
      "candle candles",
      "a stick of wax with a string in it, which you burn for light",
      "蜡烛",
      "Blow out the {candles} on your birthday cake!|lanterns fireworks | There was no power, so we lit a wax {candle}. | There are ten {candles} on the cake.|lanterns fireworks",
      "lantern firework",
    ),
    word(
      "doll dolls",
      "a toy that looks like a small person or a baby",
      "玩偶；洋娃娃",
      "My little sister plays with her {doll} every day.|candle sweater | The {doll} has long hair and a pink dress.|candle cap | I got a {doll} for my birthday. It can close its eyes.",
      "candle box",
    ),
    word(
      "schoolbag schoolbags",
      "a bag for your books for school",
      "书包",
      "Put your books in your {schoolbag}. | My {schoolbag} is heavy with all these books. | Don't forget your {schoolbag}! Your homework is in it.|candle cap",
      "candle doll",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Shorts* and *trousers* are always plural: *these shorts*, *my trousers are*. Say *a pair of* shoes or socks, and look for clues like *on his head* or *hot today*.",
        "*shorts* 和 *trousers* 总是复数：*these shorts*、*my trousers are*。说 *a pair of* 鞋或袜子，注意 *on his head*、*hot today* 这样的线索。",
      ),
      meaning: t(
        "A *cap* goes on your head, and a *sweater* keeps you warm. *Shorts* are short and *trousers* are long. A *doll* is a toy, a *candle* gives light, and a *schoolbag* carries your books.",
        "*cap* 戴在头上，*sweater* 让你暖和。*shorts* 短，*trousers* 长。*doll* 是玩具，*candle* 照明，*schoolbag* 装书。",
      ),
      spell: t(
        "*Trousers* has ou and ends in -ers; *sweater* has ea; *box* adds -es in *boxes*; *schoolbag* is one word, *school* and *bag*.",
        "*trousers* 里有 ou，以 -ers 结尾；*sweater* 里有 ea；*box* 的复数加 -es：*boxes*；*schoolbag* 是 *school* 和 *bag* 合成的一个词。",
      ),
    },
    notes: `
      cap|a red one on his head;keeping the sun out of my eyes;put on to play in the sun|a cap goes on your head; a sweater goes on your body|cap 戴在头上；sweater 穿在身上|sweater=sweater keeps your body warm, not your head or your eyes=sweater 让身体暖和，不戴在头上，也不挡眼睛;doll=doll is a toy, not something you wear on your head=doll 是玩具，不戴在头上;candle=candle gives light, not something you put on to play in the sun=candle 照明，不是出去玩时戴的|cap|a short a, and p at the end|短元音 a，结尾是 p
      shorts|clothes for a hot day;with a T-shirt for football;cold legs, not long trousers|shorts are short trousers for hot days; a sweater is warm|shorts 是夏天穿的短裤；sweater 很暖和|sweater/sweaters=sweater is warm clothes for your body, not for a hot day or for your legs=sweater 是暖和的上衣，不在热天穿，也不穿在腿上;candle/candles=candle gives light, you do not wear it=candle 照明，不能穿;cap/caps=cap goes on your head, not on your legs=cap 戴在头上，不穿在腿上|shorts|*short* and an s, and always plural|*short* 加 s，总是复数
      sweater|something with long arms to put on in the cold;a red thing with long arms Grandma knitted;wool that keeps arms and body warm|a sweater is warm with long arms; a scarf goes around your neck|sweater 是有长袖的保暖衣；scarf 围在脖子上|scarf=scarf goes around your neck and has no arms=scarf 围在脖子上，没有袖子;jeans=jeans are trousers you wear on your legs, not something with long arms for your body=jeans 是穿在腿上的裤子，不是有长袖、穿在身上的衣服|sweat · er|ea said like short e, as in *sweat*|ea 读短元音 e，和 *sweat* 一样
      trousers|long ones for a cold day;black ones with a shirt for work;too long, at my feet|trousers are long, for your legs; a cap is for your head|trousers 是穿在腿上的长裤；cap 戴在头上|cap/caps=cap goes on your head, not on your legs or down to your feet=cap 戴在头上，不穿在腿上;doll/dolls=doll is a toy, not clothes for your legs=doll 是玩具，不是裤子;box/boxes=box holds things, you do not wear it on your legs=box 装东西，不能穿在腿上|trou · sers|ou said like *now*, and -ers at the end|ou 读作 *now* 里的音，结尾是 -ers
      pair|new shoes;glasses;two students working together|a pair is two things used together; a piece is one part|pair 是成对的两样东西；piece 是一部分|piece/pieces=piece is one part of something, and shoes and glasses come in twos, not pieces=piece 是某物的一部分，而鞋和眼镜是成对的;kilo/kilos=kilo is a weight of a thousand grams, not two things used together=kilo 是一千克的重量，不是成对的两样东西|pair|air at the end, said like *air*|结尾是 air，读音和 *air* 一样
      box|old toys put in something with a lid;chocolates bought for Grandma;the containers of a family moving house|a box is a container with straight sides; a shape is the form of something|box 是有直边的容器；shape 是东西的形状|shape/shapes=shape is the form of something, like round or square, and you cannot put things in it=shape 是东西的形状，比如圆形或方形，里面不能装东西;fire/fires=fire is heat and flames, not a container you put things in=fire 是热和火焰，不是装东西的容器|box|x at the end, and *boxes* with -es|词尾是 x，复数 *boxes* 加 -es
      candle|things to blow out on a birthday cake;a wax light lit when the power is off;ten things on a cake|a candle is a stick of wax that burns; a lantern is a paper light you hang|candle 是燃烧的蜡烛；lantern 是挂着的纸灯|lantern/lanterns=lantern is a paper ball or box with a light, not a stick of wax you put on a cake=lantern 是里面有灯的纸灯或灯箱，不是插在蛋糕上的蜡烛;firework/fireworks=firework explodes in the sky, so you never put it on a cake or blow it out=firework 在天上爆炸，不会插在蛋糕上，也吹不灭|can · dle|-dle at the end, said like *dl*|结尾 -dle 读作 *dl*
      doll|a toy my sister plays with;long hair and a pink dress;a birthday present that closes its eyes|a doll is a toy like a small person; a candle gives light|doll 是像小人的玩具；candle 照明|candle=candle gives light, it has no hair, no dress and no eyes=candle 照明，没有头发、裙子或眼睛;sweater=sweater is warm clothes, not a toy to play with=sweater 是衣服，不是玩具;cap=cap is a hat, it has no hair or dress=cap 是帽子，没有头发或裙子;box=box holds things, it cannot close its eyes=box 装东西，不会闭眼睛|doll|a short o, and two l's|短元音 o，两个 l
      schoolbag|a bag for books;heavy with books;homework inside|a schoolbag carries books; a candle gives light|schoolbag 装书；candle 照明|candle=candle gives light, you do not put books in it=candle 照明，不能装书;doll=doll is a toy, not a bag for books=doll 是玩具，不是装书的包;cap=cap is a hat, your homework is not in it=cap 是帽子，作业不装在里面|school · bag|*school* and *bag* in one word|*school* 和 *bag* 合成一个词
    `,
  },
});

const house = vocabularyTopic({
  id: "a1-words-around-the-house",
  title: t("Around the House", "家里家外"),
  summary: t(
    "Lights, fans and the toilet; chores, sweeping and tidying; sharing and cutting; the top and the middle.",
    "灯、风扇和厕所；家务、扫地和整理；分享和切；顶部和中间。",
  ),
  intro: t(
    "Every Saturday we do our **chores**. I **sweep** the floor and **tidy** my room, and my brother **cuts** the bread and **shares** it with me. These words help you talk about life at home.",
    "每个星期六我们做 **chores**（家务）。我 **sweep**（扫）地，**tidy**（整理）房间，哥哥 **cuts**（切）面包，和我 **shares**（分享）。这些词帮你说出家里的生活。",
  ),
  prerequisites: ["a1-words-housework"],
  words: [
    word(
      "light lights",
      "what makes it possible to see; a lamp",
      "光；灯",
      "Plants need {light} from the sun and water to grow. | Turn off the {light} when you leave the room, so it's dark. | The {light} from the city lamps is beautiful at night.",
      "dark air",
    ),
    word(
      "fan fans",
      "a person who loves a team, a sport or a famous person",
      "迷；粉丝",
      "Many {fans} came to the game to see their team play.|winners champions | I'm a big {fan} of that singer. | Thousands of {fans} came to watch the match.|winners champions",
      "winner champion",
    ),
    word(
      "toilet toilets",
      "the room or the bowl you use when you go to the bathroom",
      "厕所；马桶",
      "Where is the {toilet}, please? — It's next to the kitchen. | Wash your hands after you use the {toilet}.|fan top | Our bathroom has a bath and a {toilet}.|chore middle",
      "fan chore",
    ),
    word(
      "chore chores",
      "a job you have to do regularly at home, such as cleaning",
      "家务；杂事",
      "Washing the dishes is my least favorite {chore}.|spouse upbringing | We share the {chores} at home, like cooking and cleaning.|spouses nieces | I can go out after I've done my {chores}.|spouses nephews",
      "choir hobby",
    ),
    word(
      "sweep sweeps swept sweeping",
      "to clean a floor with a brush",
      "扫",
      "After dinner I {sweep} the kitchen floor. | Dad is {sweeping} the floor because it's dirty.|cutting sharing | {Sweep} the floor before Mom comes home.",
      "cut share",
    ),
    word(
      "tidy tidies tidied tidying tidier tidiest",
      "with everything in its place; to put things in their places",
      "整洁的；整理",
      "Please {tidy} your room. Put the toys back in the box. | Her desk is always {tidy}. Every pen is in its place. | I'm {tidying} my clothes and putting them away.|cutting sweeping",
      "cut middle",
    ),
    word(
      "share shares shared sharing",
      "to have or use something with other people",
      "分享",
      "Let's {share} the cake: one piece for each of us. | I {share} a room with my brother. | Thanks for {sharing} your lunch with me.|borrowing lending",
      "borrow lend",
    ),
    word(
      "cut cuts cutting",
      "to make something into pieces with a knife",
      "切",
      "{Cut} the apple in half. | I {cut} my finger with a knife.|mixed poured | Can you {cut} the bread, please?",
      "mix pour",
    ),
    word(
      "top tops",
      "the highest part of something",
      "顶部；上面",
      "We climbed up to the highest part, the {top} of the hill. | Write your name at the {top} of the page, above the first line. | The {top} of the mountain is white with snow.",
      "middle inside",
    ),
    word(
      "middle",
      "the part that is the same distance from all the sides or ends",
      "中间",
      "There is a big table in the {middle} of the room. | I woke up in the {middle} of the night. | She sits in the {middle}, between Tom and Anna.",
      "top inside",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We *sweep* a floor and *tidy* a room. *Cut* stays *cut* in the past; *share* goes with *with*: *share it with me*. *At the top of* and *in the middle of* tell you where.",
        "我们 *sweep* 地板，*tidy* 房间。*cut* 的过去式不变；*share* 常和 *with* 连用：*share it with me*。*at the top of* 和 *in the middle of* 说位置。",
      ),
      meaning: t(
        "A *chore* is a job at home. A *light* helps you see and a *fan* makes the air move. *Sweep* is to clean a floor; *tidy* is to put things in their places.",
        "*chore* 是家务活。*light* 让你看得见，*fan* 让空气流动。*sweep* 是扫地；*tidy* 是把东西放好。",
      ),
      spell: t(
        "*Sweep* becomes *swept* in the past; *tidy* changes y to i in *tidied*; *cut* doubles t in *cutting*; *toilet* has oi, and *middle* has two d's.",
        "*sweep* 的过去式是 *swept*；*tidy* 变 y 为 i：*tidied*；*cutting* 双写 t；*toilet* 里有 oi，*middle* 有两个 d。",
      ),
    },
    notes: `
      light|the sun helping plants;a room going dark;city lamps at night|light is what makes it possible to see, or a lamp; dark is no light|light 是光或灯；dark 是黑暗|dark=dark means little or no light, the opposite of light=dark 是没有光，和 light 意思相反;air=air is what you breathe, and you cannot see it or turn it off=air 是呼吸的空气，看不见，也不能关掉|turn off the light|a silent gh: l-i-g-h-t|gh 不发音：l-i-g-h-t
      fan|people in the stands singing and waving flags;someone who loves a singer;thousands watching a match|a fan loves a team or a famous person; a winner wins|fan 是喜爱某队或名人的人；winner 是获胜者|winner/winners=winner is the one who wins, not a person who watches and loves a team or a singer=winner 是获胜的人，不是观看、喜爱队伍或歌手的人;champion/champions=champion is the best player or team, not someone who watches and loves them=champion 是最好的选手或队伍，不是观看、喜爱他们的人|fan|a short a|短元音 a
      toilet|asking where it is;washing hands after;a bath and one in the bathroom|a toilet is in the bathroom; a fan moves the air|toilet 在卫生间里；fan 让空气流动|fan=fan moves the air to make a room cool, you do not use it in the bathroom like this=fan 让房间凉快，不是这样用的;chore=chore is a job at home, not a place you ask the way to=chore 是家务活，不是一个地方;top=top is the highest part of something, not a room you use=top 是最上面，不是一个房间;middle=middle is the part in the center, not something in a bathroom=middle 是中间，不是卫生间里的东西|toi · let|oi said like *boy*, and -et at the end|oi 读作 *boy* 里的音，结尾是 -et
      chore|washing dishes;cooking and cleaning shared;jobs done before going out|a chore is a regular job at home; a spouse is a husband or wife|chore 是家务；spouse 是配偶|spouse/spouses=a spouse is a husband or wife, not a job at home=spouse 是配偶，不是家务;upbringing=upbringing is how parents raise a child, not a job at home=upbringing 是养育方式，不是家务;nieces=nieces are your brother's or sister's daughters, not jobs at home=niece 是侄女，不是家务;nephews=nephews are your brother's or sister's sons, not jobs at home=nephew 是侄子，不是家务|do the chores · household chores|usually plural: *chores*|常用复数 *chores*
      sweep|the kitchen floor after dinner;a dirty floor;the floor before Mom comes|you sweep a floor to clean it; you cut bread with a knife|sweep 是扫地；cut 是用刀切|cut/cutting=cut means to make into parts with a knife, not to clean a floor=cut 是用刀切开，不是扫地;share/sharing=share means to give part of something to others, not to clean a floor=share 是分享，不是扫地|sweep|ee said like *see*, and the past *swept*|ee 读作 *see* 里的音，过去式是 *swept*
      tidy|toys back in the box;every pen in its place;clothes put away|tidy means everything in its place; cut means to make into parts|tidy 是整齐；cut 是切开|cut/cutting=cut means to make into parts with a knife, not to put things in their places=cut 是用刀切开，不是收拾;middle=middle is the center of something, not a word for putting a room in order=middle 是中间，不是收拾;sweeping=sweep is for a floor, and you do not sweep clothes to put them away=sweep 用于地板，衣服不能扫|ti · dy|i said like *eye*, and y at the end|i 读作 *eye* 里的音，结尾是 y
      share|one piece of cake for each of us;a room used with a brother;a lunch someone gave part of|you share something with others; you lend something for a short time|share 是和别人一起用；lend 是暂时借给别人|borrow/borrowing=borrow means taking something for a short time and giving it back, and you do not borrow a cake, a room or a lunch with someone=borrow 是借来用一段时间再还，不会和别人一起“借”蛋糕、房间或午饭;lend/lending=lend means giving something for a short time to get it back, and you do not lend a cake, a room or a lunch with someone=lend 是借出去再收回，不会和别人一起“借出”蛋糕、房间或午饭|share|sh at the start, and -are at the end|开头是 sh，结尾是 -are
      cut|an apple made into two halves;a finger hurt by a knife;bread made into pieces|you cut with a knife; you mix things by stirring them together|cut 是用刀切；mix 是把东西搅在一起|mix/mixed=mix means stirring things together, not making pieces with a knife=mix 是把东西搅拌在一起，不是用刀切成块;pour/poured=pour means making a liquid flow out, and apples, fingers and bread are not liquids=pour 是倒液体，而苹果、手指和面包都不是液体|cut|the past is also *cut*, and *cutting* doubles the t|过去式也是 *cut*；*cutting* 要双写 t
      top|the highest part of a hill;the place on a page above the first line;the snowy highest part of a mountain|the top is the highest part; the middle is halfway between the sides|top 是最高的部分；middle 是正中间|middle=middle is the part halfway between the sides or ends, not the highest part=middle 是两边或两端正中的部分，不是最高的部分;inside=inside is the part in a room or a container, not the highest part of something=inside 是房间或容器里面，不是某物最高的部分|top|a short o, as in *hot*, and p at the end|短元音 o，和 *hot* 一样，结尾是 p
      middle|a table at the center of a room;halfway through the night;a seat between Tom and Anna|the middle is the same distance from the sides; the top is the highest part|middle 到两边距离相等；top 是最高的部分|top=top is the highest part of something, not the part between two sides or halfway through the night=top 是某物最高的部分，不是两边之间或半夜的那一段;inside=inside is the part in a room or a container, not a point between two sides=inside 是房间或容器里面，不是两边之间的位置|mid · dle|the double d, and -le at the end|双写 d，结尾是 -le
    `,
  },
});

const schoolLife = vocabularyTopic({
  id: "a1-words-school-life",
  title: t("School Life", "学校生活"),
  summary: t(
    "The blackboard and the playground; studying, exercise and PE; ping-pong, winning and catching; letters and a welcome.",
    "黑板和操场；学习、锻炼和体育课；乒乓球、赢和接住；信和欢迎。",
  ),
  intro: t(
    "In **PE** we run on the **playground**, and after school I play **ping-pong**. In class the teacher writes on the **blackboard**, and we **study** hard. These words help you talk about your school day.",
    "上 **PE**（体育课）时我们在 **playground**（操场）上跑步，放学后我打 **ping-pong**（乒乓球）。上课时老师在 **blackboard**（黑板）上写字，我们努力 **study**（学习）。这些词帮你说出学校里的一天。",
  ),
  prerequisites: ["a1-words-schoolwork"],
  words: [
    word(
      "blackboard blackboards",
      "the big black thing on a classroom wall that a teacher writes on",
      "黑板",
      "The teacher writes the new words on the {blackboard}. | Look at the {blackboard}, please. Can you read this word?|playground PE | Tom, please clean the {blackboard} after class.|letter PE",
      "playground letter",
    ),
    word(
      "playground playgrounds",
      "a place outside where children play",
      "游乐场；操场",
      "The children are playing ball in the school {playground}. | At break time, we run outside and play in the school {playground}. | There's a new {playground} in the park, so let's go and play.",
      "park classroom",
    ),
    word(
      "study studies studied studying",
      "to learn about a subject; to read and learn for a test",
      "学习；研究",
      "She is a student who {studies} science at university.|graduates teaches | I {studied} for three hours for the test.|graduated taught | Where did you {study} English before you could speak it so well?",
      "graduate teach",
    ),
    word(
      "PE",
      "lessons where you play sports and move your body",
      "体育课",
      "We run and jump in {PE}.|letters blackboards | My favorite lesson is {PE} because I love sports. | In {PE} today we played basketball.|letters blackboards",
      "letter blackboard",
    ),
    word(
      "ping-pong",
      "a game where players hit a small light ball over a net on a table",
      "乒乓球",
      "We play {ping-pong} on a green table. | A {ping-pong} ball is small, white and very light, and it bounces on a table. | China has many {ping-pong} champions, the best players at the table.",
      "tennis badminton",
    ),
    word(
      "exercise exercises exercised exercising",
      "to move your body to stay healthy; movement like this",
      "锻炼",
      "I get some {exercise} every morning: I run around the park before school. | Swimming is good {exercise} because it moves your whole body. | Dogs need {exercise} every day, so we take ours for a long walk.",
      "diet habit",
    ),
    word(
      "letter letters",
      "a written message that you send by post; a sign such as A, B or C",
      "信；字母",
      "I wrote a {letter} to my pen friend in Canada. | The English alphabet has 26 {letters}.|radios voices | Did the postman bring any {letters} today?|radios voices",
      "radio voice",
    ),
    word(
      "win wins won winning",
      "to be first or best in a game or race",
      "赢",
      "Who {won} the race and got the gold medal?|lost caught | Our team {won} the game, 3 to 0.|lost caught | I hope we {win} tomorrow!",
      "lose catch",
    ),
    word(
      "catch catches caught catching",
      "to take and hold something that is moving; to get on a bus or train",
      "接住；赶上",
      "{Catch} the ball with both hands! | We {caught} the last bus home.|won broke | The cat {caught} a mouse.|won broke",
      "win break",
    ),
    word(
      "welcome welcomes welcomed welcoming",
      "to say hello to a guest in a friendly way; a word you say to guests",
      "欢迎",
      "{Welcome} to our home! | The children {welcomed} the new student to the class.|surprised wrapped | Thank you! — You're {welcome}.",
      "congratulations surprise",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We *play* ping-pong but *do* exercise; we *win* a game but *catch* a ball. *Welcome to* a place, and *study* for a test.",
        "我们 *play* 乒乓球，但 *do* 锻炼；*win* 比赛，*catch* 球。*welcome to* 某地，*study* 准备考试。",
      ),
      meaning: t(
        "The *blackboard* is in the classroom and the *playground* is outside. *PE* is the lesson for sports, and *exercise* is moving your body to stay well. A *letter* is a note you send.",
        "*blackboard* 在教室里，*playground* 在外面。*PE* 是体育课，*exercise* 是活动身体保持健康。*letter* 是寄出的信。",
      ),
      spell: t(
        "*Win* becomes *won* and *winning*; *catch* becomes *caught*; *study* changes y to i in *studies*. *PE* is two capital letters, and *ping-pong* has a hyphen.",
        "*win* 变 *won* 和 *winning*；*catch* 变 *caught*；*study* 变 y 为 i：*studies*。*PE* 是两个大写字母，*ping-pong* 中间有连字符。",
      ),
    },
    notes: `
      blackboard|new words written by the teacher;a word to read in class;cleaned after class|a blackboard is in the classroom; a playground is outside|blackboard 在教室里；playground 在室外|playground=playground is outside where you play, the teacher does not write words on it=playground 是室外玩耍的地方，老师不在上面写字;letter=letter is a note you send, not a big thing on the wall=letter 是寄出的信，不是墙上的大板;PE=PE is a lesson, not something you read words on or clean=PE 是一门课，不能在上面读字或擦干净|black · board|*black* and *board* in one word|*black* 和 *board* 合成一个词
      playground|children playing ball at school;playing outside at break time;a new place to play in a park|a playground is a place outside where children play; a park is a big green place in a town|playground 是孩子们在户外玩的地方；park 是城里的大片绿地|park=park is a big green public place in a town, not a small place to play inside a school or a park=park 是城里的大片公共绿地，不是学校或公园里的小游乐区;classroom=classroom is a room indoors where you have lessons, not a place outside to play=classroom 是上课的室内房间，不是户外玩耍的地方|play · ground|play + ground, one word|play + ground，合成一个词
      study|a biology student;three hours before a test;learning to speak English well|you study to learn; a teacher teaches|study 是学习；teach 是教|graduate/graduates/graduated=graduate means finishing your studies, not reading and learning about a subject=graduate 是完成学业，不是学习某门学科;teach/teaches/taught=teach means helping others learn, not learning something yourself=teach 是教别人，不是自己学|study for a test · study English|y becomes ie: studies, studied|y 变 ie：studies、studied
      PE|running and jumping;a favorite lesson for sports;basketball in a lesson|PE is the lesson for sports; a letter is a note you send|PE 是体育课；letter 是信|letter/letters=letter is a note you send, not a lesson where you run=letter 是信，不是跑步的课;blackboard/blackboards=blackboard is the thing a teacher writes on, not a lesson=blackboard 是老师写字的板，不是一门课|P · E|two capital letters, said *pee-ee*|两个大写字母，读作 *pee-ee*
      ping-pong|a green table;a small white light ball that bounces on a table;the best players at the table in China|ping-pong is played on a table; tennis is played on a court|ping-pong 在球桌上打；tennis 在球场上打|tennis=tennis is played on a big court with yellow balls, not on a table=tennis 在大球场上打黄色的球，不在桌上打;badminton=badminton uses a shuttlecock with feathers, not a small white ball on a table=badminton 打带羽毛的球，不在桌上打白色小球|ping-pong|a hyphen between *ping* and *pong*|*ping* 和 *pong* 中间有连字符
      exercise|running around the park;swimming moving the whole body;a dog's long walk|exercise is moving your body to stay healthy; a diet is the food you eat|exercise 是活动身体以保持健康；diet 是吃的食物|diet=diet is the food you usually eat, not moving your body=diet 是平时吃的食物，不是活动身体;habit=habit is something you do often almost without thinking, good or bad, not moving your body to stay healthy=habit 是不假思索常做的事，有好有坏，不是为健康活动身体|get some exercise · good exercise|ex · er · cise, ending in -cise|ex · er · cise，结尾是 -cise
      letter|a message to a pen friend in Canada;the signs of the English alphabet;mail the postman brings|a letter is a written message or a sign like A; a voice is a sound|letter 是信或字母；voice 是声音|radio/radios=radio is a machine you listen to, not a message you write or a sign of the alphabet=radio 是收听的机器，不是写的信，也不是字母;voice/voices=voice is the sound a person makes, not something you write or post=voice 是人发出的声音，不是写下或寄出的东西|let · ter|the double t in the middle|中间双写 t
      win|a gold medal;3 to 0;hoping for tomorrow|win means to be first or score more; lose is the opposite|win 是赢；lose 是输|lose/lost=lose means scoring less or not being first, the opposite of win=lose 是得分少或没得第一，和 win 意思相反;catch/caught=catch means taking and holding something moving, not being first in a game or race=catch 是接住移动的东西，不是比赛得第一|win a race · win the game|the past is *won*, said like *one*|过去式是 *won*，读音和 *one* 一样
      catch|a ball and both hands;the last bus home;a cat and a mouse|catch means to take and hold something moving, or to get on a bus; win means to be first|catch 是接住或赶上；win 是赢|win/won=win means being first in a game or race, not taking and holding a ball or a mouse=win 是比赛得第一，不是接住球或抓住老鼠;break/broke=break means making something go into pieces, not taking and holding it=break 是把东西打碎，不是接住它|catch the ball · catch a bus|tch at the end, and the past is *caught*|结尾是 tch，过去式是 *caught*
      welcome|guests arriving at a home;children saying hello to a new student;the answer to "thank you"|you welcome a guest; you congratulate someone on good news|welcome 是迎接客人；congratulations 是祝贺好消息|congratulations=congratulations is what you say for good news, not to a guest or after "thank you"=congratulations 是为好消息说的，不是对客人说的，也不是回答“谢谢”的;surprise/surprised=surprise means giving someone something they did not expect, not saying hello in a friendly way=surprise 是给人意想不到的东西，不是友好地打招呼;wrap/wrapped=wrap means covering something with paper, not saying hello to someone=wrap 是用纸包东西，不是向人打招呼|wel · come|one l: wel- + come|只有一个 l：wel- + come
    `,
  },
});

const sky = vocabularyTopic({
  id: "a1-words-the-sky-and-the-world",
  title: t("The Sky and the World", "天空和世界"),
  summary: t(
    "Air, the earth, the moon, stars and space; astronauts and robots; the world, China and the Internet.",
    "空气、地球、月亮、星星和太空；宇航员和机器人；世界、中国和互联网。",
  ),
  intro: t(
    "At night I look up at the **moon** and the **stars**. One day I want to be an **astronaut** and see the **earth** from **space**. These words help you talk about the sky and the **world**.",
    "晚上我抬头看 **moon**（月亮）和 **stars**（星星）。将来我想当一名 **astronaut**（宇航员），从 **space**（太空）看 **earth**（地球）。这些词帮你说出天空和 **world**（世界）。",
  ),
  prerequisites: ["a1-words-nature"],
  words: [
    word(
      "air",
      "what you breathe; the space above the ground",
      "空气",
      "Open the window and let in some fresh {air}. | There is no {air} to breathe on the moon. | The bird flew up into the {air}.",
      "space light",
    ),
    word(
      "earth",
      "the world we live on; the soil that plants grow in",
      "地球；泥土",
      "The {earth} goes around the sun. | Plant the seeds in the soft brown {earth} of the garden and water them. | The moon is smaller than the {earth}.",
      "land sand",
    ),
    word(
      "moon moons",
      "the round thing that goes around the earth and shines at night",
      "月亮；卫星",
      "The {moon} is full tonight. It's very bright. | People first walked on the {moon} in 1969. | Jupiter has many {moons}.|stars planets",
      "star planet",
    ),
    word(
      "star stars",
      "a very far sun that you see as a small light in the sky at night",
      "星星",
      "Look at all the little {stars} in the sky tonight!|planets moons | The sun is a {star}. | At night, thousands of {stars} shine like small lights.|planets moons",
      "planet moon",
    ),
    word(
      "space",
      "the area outside the earth, where the stars and planets are; room to put things",
      "太空；空间",
      "The rocket flew up through the air and out into {space}. | There's no {space} in my suitcase for these shoes. | From {space}, the earth looks blue.",
      "air world",
    ),
    word(
      "astronaut astronauts",
      "a person who travels into space",
      "宇航员",
      "The {astronaut} is a woman. She is going to live in space for six months. | When I grow up, I want to fly into space and be an {astronaut}.|earth air | The {astronauts} wear big white suits in space.",
      "robot star",
    ),
    word(
      "robot robots",
      "a machine that can move and do jobs like a person",
      "机器人",
      "In the future, {robots} will clean our homes.|networks addresses | This {robot} can play chess. | A {robot} brought the food to our table.|network address",
      "network address",
    ),
    word(
      "world worlds",
      "the earth and all the people and places on it",
      "世界",
      "Mount Everest is the highest mountain in the {world}. | She wants to travel around the {world} and visit every country. | There are about two hundred countries in the {world}.",
      "space sky",
    ),
    word(
      "internet",
      "the network that joins computers all over the world",
      "互联网",
      "I looked on many websites all over the {internet} and found the answer. | Is there {internet} in the hotel? | We can't watch the film online: the {internet} in the whole house isn't working.",
      "website app",
    ),
    word(
      "China",
      "the country where Beijing is",
      "中国",
      "Beijing is a big city in {China}. | My friend Li Ming is from {China}. He speaks Chinese.|space world | {China} is a big country with a lot of people.",
      "space air",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We say *the moon*, *the earth* and *the world*, but *space* with no *the*. *On the Internet* takes *on*, and *China* always starts with a capital C.",
        "我们说 *the moon*、*the earth*、*the world*，但 *space* 前面不加 *the*。*on the Internet* 用 *on*，*China* 总是大写 C 开头。",
      ),
      meaning: t(
        "*Air* is what you breathe; *space* is outside the earth, with no air. An *astronaut* is a person who goes there, and a *robot* is a machine. The *world* is all the countries, *China* among them.",
        "*air* 是呼吸的空气；*space* 是地球外面的太空，没有空气。*astronaut* 是去太空的人，*robot* 是机器。*world* 是所有国家，*China* 是其中之一。",
      ),
      spell: t(
        "*Earth* has ea, *moon* has oo, and *astronaut* has au; *Internet* and *China* start with a capital letter.",
        "*earth* 里有 ea，*moon* 里有 oo，*astronaut* 里有 au；*Internet* 和 *China* 以大写字母开头。",
      ),
    },
    notes: `
      air|a window and fresh breath;the moon having none to breathe;a bird flying up|air is what you breathe; space is outside the earth|air 是呼吸的空气；space 是地球外的太空|space=space is the area outside the earth, where there is nothing to breathe=space 是地球外面的太空，那里没有可呼吸的东西;light=light is what makes it possible to see, not what you breathe or fly in=light 让人看得见，不是呼吸的东西，也不是飞翔的地方|fresh air · into the air|air, said like *where*|air 读音和 *where* 押韵
      earth|going around the sun;seeds in a garden;the moon being smaller|the earth is our world, or the soil in a garden; land is the part that is not sea|earth 是地球或园子里的泥土；land 是不是海的陆地|land=land is the part of the world that is not sea, not the whole planet or soft soil for seeds=land 是不是海的陆地，不是整个地球，也不是种子种进去的软土;sand=sand is very small pieces of rock on a beach, not the planet or garden soil=sand 是海滩上的细沙，不是地球，也不是园子里的泥土|the earth · in the earth|ear said like *er*, and -th at the end|ear 读作 *er*，结尾是 -th
      moon|a full bright one tonight;walking there in 1969;many around Jupiter|the moon goes around the earth; a star is a far sun|moon 绕地球转；star 是遥远的太阳|star=star is a far sun with its own light, not the round thing close to us that people walked on=star 是自己发光的遥远太阳，不是离我们很近、人类走上去过的圆球;planet/planets=planet goes around the sun, not around the earth or around Jupiter=planet 绕太阳转，不绕地球或木星转|a full moon · on the moon|the double o: m-o-o-n|两个 o：m-o-o-n
      star|many shining in tonight's sky;the sun;thousands of small lights at night|a star is a far sun that shines with its own light; a planet goes around a star|star 是自己发光的恒星；planet 绕恒星转|planet/planets=planet goes around a star and has no light of its own, and there are only eight around our sun=planet 绕恒星转，自己不发光，绕太阳转的只有八颗;moon=moon goes around a planet, and our sky has only one of it=moon 绕行星转，我们的天上只有一个|the stars in the sky|-ar at the end|结尾是 -ar
      space|a rocket out past the air;a full suitcase;the earth looking blue|space is outside the earth, or room to put things; air is what you breathe|space 是太空或空间；air 是呼吸的空气|air=air is what you breathe close to the earth, not the area far outside it or room in a suitcase=air 是地球表面附近我们呼吸的空气，不是地球外的太空，也不是箱子里的空间;world=world is the earth and the people on it, not the area outside the earth or room in a suitcase=world 是地球和上面的人，不是地球外的太空，也不是箱子里的空间|into space · no space for|-ace at the end, said like *ace*|结尾是 -ace，读作 *ace*
      astronaut|a woman who lives in space;a job flying into space;white suits in space|an astronaut is a person who goes into space; a robot is a machine|astronaut 是去太空的人；robot 是机器|robot/robots=robot is a machine, not a woman who lives in space, and it does not grow up=robot 是机器，不是女人，也不会长大;star/stars=star is a bright light in the night sky, not a person=star 是夜空里的亮光，不是人;earth=earth is the world we live on, you cannot be an earth=earth 是地球，人不能当地球;air=air is what you breathe, you cannot be an air=air 是空气，人不能当空气|as · tro · naut|au said like *saw*, and t at the end|au 读作 *saw* 里的音，结尾是 t
      robot|machines cleaning homes in the future;a machine that plays chess;a machine bringing food to a table|a robot is a machine that moves and works like a person; a network is things joined together|robot 是像人一样干活的机器；network 是连在一起的东西|network/networks=network is a group of things joined together, and it cannot clean, play chess or bring food=network 是连在一起的一组东西，不会打扫、下棋或送菜;address/addresses=address is where someone lives, and it cannot clean, play chess or bring food=address 是住址，不会打扫、下棋或送菜|ro · bot|o that says its name, then -bot|o 读字母本音，后面是 -bot
      world|the highest mountain;visiting every country;two hundred countries|the world is the earth and its people and places; space is outside it|world 是地球和上面的人与地方；space 是外面的太空|space=space is the area outside the earth, with no mountains or countries in it=space 是地球外面的太空，那里没有山，也没有国家;sky=sky is the space above you, with no mountains or countries in it=sky 是头顶的天空，那里没有山，也没有国家|in the world · around the world|or said like *er*: w-o-r-l-d|or 读作 *er*：w-o-r-l-d
      internet|answers found on many websites;a hotel;a film that can't be watched online at home|the internet is the network that joins computers; a website is one place on it|internet 是连接电脑的网络；website 是网上的一个地方|website=website is one place on the internet, not the network that joins all computers=website 是网上的一个地方，不是连接所有电脑的网络;app=app is one program on a phone, not the network that joins all computers=app 是手机上的一个程序，不是连接所有电脑的网络|in · ter · net|inter- + net|inter- + net
      China|a country with the city Beijing;a friend who speaks Chinese;a big country with many people|China is a country; space is outside the earth|China 是一个国家；space 是地球外的太空|space=space is outside the earth, not a country with cities=space 是地球外的太空，不是有城市的国家;world=world is all the countries, not one country where people speak Chinese=world 是所有国家，不是一个国家;air=air is what you breathe, not a country=air 是空气，不是国家|Chi · na|a capital C, and ch said like *chair*|大写 C，ch 读作 *chair* 里的音
    `,
  },
});

const garden = vocabularyTopic({
  id: "a1-words-plants-pets-and-autumn",
  title: t("Plants, Pets and Autumn", "植物、宠物和秋天"),
  summary: t(
    "Plants and bees; a pet with a tail; cute and little; grapes in autumn; a fire.",
    "植物和蜜蜂；有尾巴的宠物；可爱和小；秋天的葡萄；火。",
  ),
  intro: t(
    "We have a **little** garden with **plants** and **bees**. Our **pet** dog has a long **tail**, and he is very **cute**. In **autumn** we eat **grapes** by the **fire**. These words help you talk about plants, animals and the season after summer.",
    "我们有一个 **little**（小）花园，里面有 **plants**（植物）和 **bees**（蜜蜂）。我们的 **pet**（宠物）狗有一条长 **tail**（尾巴），非常 **cute**（可爱）。**autumn**（秋天）我们在 **fire**（火）边吃 **grapes**（葡萄）。这些词帮你说出植物、动物和夏天之后的季节。",
  ),
  prerequisites: ["a1-words-wild-animals"],
  words: [
    word(
      "plant plants planted planting",
      "to put a seed or a young tree in the ground; a living thing that grows in the ground",
      "种植；植物",
      "We {planted} young trees in the ground in the park.|repaired collected | Water the {plants} every day.|notices volunteers | Let's {plant} these seeds in the ground.|repair collect",
      "repair notice",
    ),
    word(
      "bee bees",
      "a flying insect that makes honey",
      "蜜蜂",
      "{Bees} make honey.|Ants Butterflies | The {bee} flew onto my arm and stung me! | The {bees} are flying from flower to flower to make honey.|ants butterflies",
      "ant butterfly",
    ),
    word(
      "tail tails",
      "the long part at the back of an animal's body",
      "尾巴",
      "The dog has a long brown {tail}. | Monkeys can hold branches with their long {tails}.|wings beaks | A mouse has a long, thin {tail} at the back of its body.",
      "wing beak",
    ),
    word(
      "pet pets",
      "an animal that lives with you at home",
      "宠物",
      "A {pet} can be a dog, a cat, a bird or even a fish. | Dogs and cats are the most popular {pets} in our town.|kittens cages | My {pet} rabbit lives with us in the house.",
      "kitten cage",
    ),
    word(
      "cute cuter cutest",
      "small and pretty, so that you like it",
      "可爱的",
      "Look at that little cat! It's so {cute}. | The baby has a {cute} little smile.|autumn fire | My dog is very {cute}, with big eyes and a small nose.",
      "autumn grape",
    ),
    word(
      "fire fires",
      "the heat and flames that come when something burns",
      "火；火灾",
      "We sat around the warm {fire} and sang songs. | Call 119 if you see a {fire}! | The {fire} burned the old house to the ground.",
      "box shape",
    ),
    word(
      "autumn autumns",
      "the season after summer and before winter",
      "秋天",
      "In {autumn} the leaves turn red and yellow and fall from the trees. | After summer comes {autumn}, and then winter.|grape fire | We pick apples in {autumn}.",
      "grape tail",
    ),
    word(
      "grape grapes",
      "a small round green or purple fruit",
      "葡萄",
      "I eat a bowl of {grapes} after lunch. | These {grapes} are sweet and green. | Can I have a {grape}? — Sure, take some.",
      "bee tail",
    ),
    word(
      "little less least",
      "not much; with a: some",
      "很少；（a little）一点",
      "Add a {little} oil to the pan. | There's very {little} milk left. Let's buy some. | I speak a {little} French.",
      "few bit",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Say *in autumn*, with *in*. A *pet* lives with you, and a dog wags its *tail*. *Little* comes before a noun: *a little garden*; *a little* water means some.",
        "说 *in autumn*，用 *in*。*pet* 和你住在一起，狗会摇 *tail*。*little* 放在名词前：*a little garden*；*a little* water 表示一点儿。",
      ),
      meaning: t(
        "A *plant* grows in the ground and a *bee* makes honey. A *grape* is a fruit, and *autumn* is the season after summer. *Cute* means small and pretty.",
        "*plant* 长在地里，*bee* 酿蜂蜜。*grape* 是水果，*autumn* 是夏天之后的季节。*cute* 是小巧可爱。",
      ),
      spell: t(
        "*Autumn* has au and a silent n at the end; *cute* has a silent e; *bee* has two e's; *little* has two t's and ends in -le.",
        "*autumn* 里有 au，结尾的 n 不发音；*cute* 结尾 e 不发音；*bee* 有两个 e；*little* 有两个 t，以 -le 结尾。",
      ),
    },
    notes: `
      plant|young trees put in the ground in a park;green things to water every day;seeds put in the ground|you plant seeds and trees in the ground; you repair something broken|plant 是把种子和树种进土里；repair 是修理坏的东西|repair/repaired=repair means fixing something broken, not putting trees or seeds into the ground=repair 是修理坏的东西，不是把树或种子种进土里;collect/collected=collect means bringing things together from different places, not putting trees or seeds into the ground=collect 是把各处的东西收集到一起，不是把树或种子种进土里;notice/notices=a notice is a paper with information on a wall, and you do not water it=notice 是贴在墙上的通知，不用浇水;volunteer/volunteers=volunteers are people who work for no money, and you do not water them=volunteer 是不拿报酬做事的人，不用给他们浇水|plant|-ant at the end|结尾是 -ant
      bee|insects that make honey;an insect flying onto an arm and stinging;insects flying from flower to flower to make honey|a bee flies and makes honey; an ant walks on the ground|bee 会飞、会酿蜜；ant 在地上爬|ant/Ants=ant is a tiny insect that walks on the ground with no wings and makes no honey=ant 是在地上爬的小昆虫，没有翅膀，也不酿蜜;butterfly/Butterflies=butterfly has big colorful wings and does not make honey or sting=butterfly 有彩色的大翅膀，不酿蜜，也不蜇人|bee|the double e at the end|词尾双写 e
      tail|a dog's long brown part;the long parts monkeys hold branches with;the long, thin part at the back of a mouse|a tail is the long part at the back; a wing is for flying|tail 是身后长长的部分；wing 用来飞|wing/wings=wing is the part a bird or an insect flies with, not the long part at the back of an animal=wing 是鸟或昆虫用来飞的部分，不是动物身后长长的部分;beak/beaks=beak is a bird's hard mouth at the front, not a part at the back of the body=beak 是鸟前面坚硬的嘴，不是身体后面的部分|tail|ai for the long a sound, not *tale*, the word for a story|ai 发长 a 音，别写成表示故事的 *tale*
      pet|animals of many kinds, from dogs to fish;the dogs and cats people like to keep;a rabbit living with a family in the house|a pet is any animal you keep at home; a kitten is only a young cat|pet 指在家里养的任何动物；kitten 只是小猫|kitten/kittens=kitten is a young cat, one kind of animal, not any animal you keep at home=kitten 是小猫，只是一种动物，不是在家养的任何动物;cage/cages=cage is a box of metal bars an animal is kept in, not the animal itself=cage 是关动物的金属笼子，不是动物本身|pet|the short e, as in *wet*|短元音 e，和 *wet* 一样
      cute|a little cat;a baby's smile;a dog with big eyes|cute means small and pretty; autumn is a season|cute 是小巧可爱；autumn 是季节|autumn=autumn is the season after summer, not how a cat or a dog looks=autumn 是季节，不说猫狗的样子;grape=grape is a fruit, not how a cat or a dog looks=grape 是水果，不说猫狗的样子;fire=fire is hot and burns, not a word for a smile=fire 是火，不说笑容|cute|u said like *you*, and a silent e|u 读作 *you*，词尾 e 不发音
      fire|something warm that people sat around and sang;something burning to call 119 about;flames that burned a house down|a fire is heat and flames; a box is a container|fire 是热和火焰；box 是容器|box=box is a container for things, not heat and flames=box 是装东西的容器，不是热和火焰;shape=shape is the form of something, not heat and flames=shape 是东西的形状，不是热和火焰|fire|i that says its name, and the silent e at the end|i 读字母本音，词尾 e 不发音
      autumn|red and yellow leaves falling;after summer, before winter;picking apples|autumn is a season; a grape is a fruit|autumn 是季节；grape 是水果|grape=grape is a fruit, not a time of the year=grape 是水果，不是一年中的时候;tail=tail is part of an animal, not a time of the year=tail 是动物的尾巴，不是季节;fire=fire is hot and burns, not a season=fire 是火，不是季节|au · tumn|au said like *saw*, and a silent n at the end|au 读作 *saw* 里的音，结尾 n 不发音
      grape|a bowl after lunch;sweet and green;take some|a grape is a fruit; a bee is an insect|grape 是水果；bee 是会飞的小虫|bee/bees=bee is a small animal that flies and makes honey, you do not eat it=bee 是会飞、酿蜜的小动物，不能吃;tail/tails=tail is part of an animal's body, not a sweet fruit=tail 是动物的尾巴，不是甜水果|grape|a said like *make*, and a silent e|a 读作 *make* 里的音，词尾 e 不发音
      little|a small amount of oil;not much milk left;some French|little goes with things you cannot count; few goes with things you can count|little 修饰不可数的东西；few 修饰可数的东西|few=few goes with things you can count, like apples, not with oil, milk or a language=few 修饰苹果这样可数的东西，不修饰油、牛奶或语言;bit=bit needs *of* before a noun, as in *a bit of oil*, and is not used with *very*=bit 后面接名词要加 *of*，如 *a bit of oil*，也不和 *very* 连用|lit · tle|the double t, and -le at the end|双写 t，结尾是 -le
    `,
  },
});

const timeAndPlaces = vocabularyTopic({
  id: "a1-words-time-and-places",
  title: t("Then, Next and Where", "过去、将来和地点"),
  summary: t(
    "Yesterday, tomorrow, ago and will; age; my hometown, the cinema and the supermarket; beside.",
    "昨天、明天、以前和将要；年龄；家乡、电影院和超市；在旁边。",
  ),
  intro: t(
    "**Yesterday** I went to the **supermarket**. **Tomorrow** I **will** go to the **cinema** **beside** it. Ten years **ago** I lived in my **hometown**. These words help you talk about when and where.",
    "**Yesterday**（昨天）我去了 **supermarket**（超市）。**Tomorrow**（明天）我 **will**（将）去它 **beside**（旁边）的 **cinema**（电影院）。十年 **ago**（以前）我住在 **hometown**（家乡）。这些词帮你说出什么时候和在哪里。",
  ),
  prerequisites: ["a1-words-town"],
  words: [
    word(
      "age ages",
      "how old a person or thing is",
      "年龄",
      "What {age} is your sister? She's twelve. | He started school at the {age} of six. | Children of all {ages} can join the club.|years meters",
      "year meter",
    ),
    word(
      "ago",
      "back in time from now, after a number of days or years",
      "以前",
      "We moved here two years {ago}. | I had lunch an hour {ago}. | My grandpa was born a long time {ago}.",
      "until soon",
    ),
    word(
      "tomorrow",
      "the day after today",
      "明天",
      "Today is Monday, so {tomorrow} is Tuesday. | Good night! See you {tomorrow} at school at eight. | I'm going to the dentist {tomorrow} morning.",
      "yesterday someday",
    ),
    word(
      "yesterday",
      "the day before today",
      "昨天",
      "I saw Tom {yesterday}. | {Yesterday} was Sunday, so today is Monday. | Where were you {yesterday} afternoon?",
      "tomorrow ago",
    ),
    word(
      "will won't I'll you'll he'll she'll we'll they'll it'll",
      "a word used to talk about the future",
      "将；会",
      "It {will} rain tomorrow, so take an umbrella. | Don't worry. I {won't} tell anyone when I see them tomorrow.|didn't don't | Your bags are heavy. Tomorrow I {will} help you carry them to the station.|did do",
      "did does",
    ),
    word(
      "hometown hometowns",
      "the town or city you come from",
      "家乡",
      "My {hometown} is a small town by the sea. | I go back to my {hometown} every summer to see my old friends. | Shanghai is my {hometown}. I lived there as a kid.",
      "cinema supermarket",
    ),
    word(
      "cinema cinemas",
      "a building where you go to watch films",
      "电影院",
      "Let's go to the {cinema} tonight. There's a new film. | The {cinema} next to the shopping center shows five films a day. | There are three {cinemas} in our town, so we can see all the new films.|museums libraries",
      "museum library",
    ),
    word(
      "supermarket supermarkets",
      "a big shop that sells food and things for the home",
      "超市",
      "We buy milk, bread and fruit at the {supermarket}, the big food shop near our flat. | The {supermarket} near our flat sells food and things for the home, and it is open until ten. | Mom pushed the cart full of food around the {supermarket}.",
      "bookstore mall",
    ),
    word(
      "beside",
      "next to; at the side of",
      "在……旁边",
      "Come and sit {beside} me on the sofa; there's room next to me. | There's a small café right {beside} the river, so close you can touch the water. | He stood {beside} his father in the photo, shoulder to shoulder.",
      "opposite beyond",
      "nearby",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Ago* comes after the time: *two days ago*. *Yesterday* goes with the past and *tomorrow* with *will*. *Beside* means next to, not *besides*.",
        "*ago* 放在时间后面：*two days ago*。*yesterday* 跟过去时，*tomorrow* 跟 *will*。*beside* 是在旁边，不是 *besides*。",
      ),
      meaning: t(
        "*Yesterday* is the day before today, and *tomorrow* the day after. Your *age* is how old you are, and your *hometown* is where you come from. You see films at a *cinema* and buy food at a *supermarket*.",
        "*yesterday* 是今天的前一天，*tomorrow* 是后一天。*age* 是你多大，*hometown* 是你来自的地方。在 *cinema* 看电影，在 *supermarket* 买食物。",
      ),
      spell: t(
        "*Tomorrow* has one m and two r's; *yesterday* ends in -day; *cinema* starts with c said like s; *will not* is *won't*.",
        "*tomorrow* 有一个 m、两个 r；*yesterday* 以 -day 结尾；*cinema* 的 c 读作 s；*will not* 缩写为 *won't*。",
      ),
    },
    notes: `
      age|how old a sister is;being six when school started;children of every number of years|your age is how old you are; a year is one unit of time|age 是年龄；year 是一年|year/years=year is one unit of twelve months, so you ask *how old*, not *what year*, and say *at the age of six*=year 是十二个月的时间单位，问年龄说 *how old*，不说 *what year*，要说 *at the age of six*;meter/meters=meter is a measure of length, not how old someone is=meter 是长度单位，不是年龄|age|a that says its name, and g said like j before e|a 读字母本音，e 前面的 g 读作 j
      ago|moving two years back;lunch an hour back;a grandpa born long back|ago comes after a length of time back from now; until means up to a time|ago 放在一段时间后，表示多久以前；until 是直到|until=until means up to a time and comes before it, as in *until nine*, never after *two years* or *an hour*=until 是直到，放在时间前面，如 *until nine*，不放在 *two years*、*an hour* 后面;soon=soon means in a short time from now, so it never goes with past words like *moved*, *had* or *was born*=soon 是不久以后，不和 *moved*、*had*、*was born* 这类过去的词连用|two years ago · a long time ago|a said like *uh*, and go at the end|a 读作 *uh*，结尾是 go
      tomorrow|the day after Monday is Tuesday;seeing someone at school at eight after good night;going to the dentist in the morning|tomorrow is the day after today; yesterday is the day before today|tomorrow 是明天；yesterday 是昨天|yesterday=yesterday is the day before today, not a time still to come=yesterday 是昨天，不是还没到的时间;someday=someday means some time in the future that you do not know, not the very next day at a time you name=someday 是将来不确定的某一天，不是有明确时间的第二天|to · mor · row|one m and a double r|一个 m，双写 r
      yesterday|seeing Tom;Sunday before Monday;where someone was in the afternoon|yesterday is the day before today; tomorrow is the day after|yesterday 是昨天；tomorrow 是明天|tomorrow=tomorrow is the day after today, so it never goes with past words like *saw*, *was* or *were*=tomorrow 是明天，不和 *saw*、*was*、*were* 这类过去的词连用;ago=ago comes after a length of time, as in *two days ago*, and never stands alone=ago 放在一段时间后面，如 *two days ago*，不能单独用|yesterday afternoon · the day before yesterday|yes + ter + day, with -day at the end|yes + ter + day，结尾是 -day
      will|rain tomorrow and an umbrella;not telling anyone when you see them tomorrow;helping carry heavy bags tomorrow|will talks about the future; did talks about the past|will 说将来；did 说过去|did/didn't=did and didn't talk about the past, not about tomorrow=did 和 didn't 说的是过去，不说明天;do/does/don't=do, does and don't talk about what usually happens or is true now, not about tomorrow=do、does 和 don't 说的是经常发生的事或现在的事实，不是明天|will · won't|won't is will + not, with the o changed|won't 是 will + not，元音变成了 o
      hometown|a small town by the sea;going back every summer;where I lived as a kid|your hometown is where you come from; a cinema is where you see films|hometown 是家乡；cinema 是看电影的地方|cinema=cinema is a place to see films, not a town you come from=cinema 是看电影的地方，不是家乡;supermarket=supermarket is a big shop, not a town or a city=supermarket 是大商店，不是城镇|home · town|*home* and *town* in one word|*home* 和 *town* 合成一个词
      cinema|a place to see a new film tonight;a building showing five films a day;places in town for seeing new films|a cinema is where you watch films; a museum is where you look at old and famous things|cinema 是看电影的地方；museum 是参观古老名贵物品的地方|museum/museums=museum is a building where you look at old and famous things, not where you watch films=museum 是参观古老名贵物品的地方，不是看电影的地方;library/libraries=library is a building where you borrow books, not where you watch films=library 是借书的地方，不是看电影的地方|cin · e · ma|c said like s, and a at the end|c 读作 s，词尾是 a
      supermarket|the big food shop near our flat;a shop open until ten that sells food and things for the home;a cart full of food|a supermarket is a big shop for food; a mall is a building with many shops|supermarket 是卖食物的大商店；mall 是有许多商店的大楼|bookstore=bookstore is a shop that sells books, not food=bookstore 是卖书的店，不卖食物;mall=mall is a big building with many shops inside, not one shop that sells food=mall 是里面有许多商店的大楼，不是一家卖食物的店|su · per · mar · ket|super + market, one word|super + market，合成一个词
      beside|room next to someone on a sofa;a café so close you can touch the water;shoulder to shoulder in a photo|beside means right next to; besides, with an s, means as well|beside 是在旁边；带 s 的 besides 是“此外”|opposite=opposite means facing something from the other side, not touching it side by side=opposite 是隔着东西相对，不是紧挨着;beyond=beyond means far away on the other side, not right next to something=beyond 是在远处的另一边，不是紧挨着|be · side|be- + side, with no s at the end|be- 加 side，结尾没有 s
    `,
  },
});

/** topics are the word topics that teach the rest of the Ministry's level 2 words, by theme. */
export const topics: readonly TopicDef[] = [family, people, care, things, house, schoolLife, sky, garden, timeAndPlaces].map(
  (v) => v.topic,
);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [family, people, care, things, house, schoolLife, sky, garden, timeAndPlaces].map(
  (v) => v.batch,
);
