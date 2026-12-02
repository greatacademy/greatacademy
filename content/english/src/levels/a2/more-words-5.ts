// More words of A2, fifth part: the last words of the Ministry of Education's level 3 (curriculum §16.5) that no level
// taught yet, in topics placed in the A2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const kings = vocabularyTopic({
  id: "a2-words-kings-and-legends",
  title: t("Kings and Legends", "帝王和传说"),
  summary: t(
    "Kings, queens, princes and emperors; gods and spirits; treasure; attacking, killing and shooting; guns and guards.",
    "国王、王后、王子和皇帝；神和精灵；财宝；攻击、杀死和射击；枪和卫兵。",
  ),
  intro: t(
    "In the old story, a thief took the **king**'s **treasure**. The **guards** could not stop him, so the young **prince** went to find it. These words help you talk about kings, emperors and the legends people tell.",
    "在古老的故事里，一个小偷偷走了 **king**（国王）的 **treasure**（财宝）。**guards**（卫兵）没拦住他，于是年轻的 **prince**（王子）出发去找。这些词帮你谈论国王、皇帝和人们讲的传说。",
  ),
  prerequisites: ["a2-words-wars-and-disasters"],
  words: [
    word(
      "king kings",
      "a man who rules a country because he is from the family that rules it",
      "国王",
      "The {king} lived in a big castle with his family. | When the old {king} died, his son became king. | Long ago, {kings} ruled most countries.|queens guards",
      "queen prince",
    ),
    word(
      "queen queens",
      "a woman who rules a country; the wife of a king",
      "女王；王后",
      "The {queen} wore a beautiful gold ring. | The king and the {queen} had three children.|prince guard | Elizabeth was {queen} of Britain for seventy years.|king emperor",
      "king prince",
    ),
    word(
      "prince princes princess princesses",
      "the son of a king or queen; a princess is the daughter",
      "王子；公主",
      "The {prince} is the king's only son. | In the story, the {princess} lives in a tall tower.|queen emperor | One day, the young {prince} will be king.",
      "king queen",
    ),
    word(
      "emperor emperors empress",
      "a man who rules a very big country or a group of countries",
      "皇帝",
      "The first {emperor} of China built a great wall. | The {emperor} lived in the Forbidden City in Beijing.|god guard | Wu Zetian was the only woman to rule China as {empress}.|queen princess",
      "god guard",
    ),
    word(
      "god gods God",
      "a spirit that people believe made the world or has power over it",
      "神；上帝",
      "In old Greek stories, Zeus was the king of the {gods}.|dragons spirits | Many people pray to {God} every day.|magic treasure | The farmers asked the {god} of rain for water.|dragon guard",
      "dragon spirit",
    ),
    word(
      "treasure treasures",
      "gold, money or things of great value; something very special",
      "财宝；珍宝",
      "The pirates hid their {treasure} on an island. | They found a box full of gold {treasure} under the sea.|magic spirits | The old photos are my grandma's {treasure}: she keeps them in a box.",
      "magic gun",
    ),
    word(
      "spirit spirits",
      "the part of a person that is not the body; a being with no body; a feeling or way of thinking",
      "精神；灵魂；精灵",
      "Our team has great {spirit}: we never give up. | Some people believe the {spirits} of the dead come back at night.|guards dragons | The {spirit} of the Spring Festival is being together with family.",
      "magic treasure",
    ),
    word(
      "attack attacks attacked attacking",
      "to start fighting or hurting someone; a fight or a sudden start of an illness",
      "攻击；袭击",
      "The enemy {attacked} the city at night.|guarded killed | A big dog {attacked} the boy, but he was not badly hurt.|guarded shot | The soldiers stopped the {attack}.",
      "guard kill",
    ),
    word(
      "kill kills killed killing",
      "to make someone or something die",
      "杀死",
      "The hunter {killed} the wolf to keep the sheep safe.|guarded attacked | Smoking {kills} many people every year. | The storm {killed} three people and broke many houses.|guarded scared",
      "guard attack",
    ),
    word(
      "shoot shoots shot shooting",
      "to send a bullet from a gun; to kick or throw a ball at the goal",
      "射击；射门",
      "The hunter {shot} a bird with his gun.|guarded attacked | Don't {shoot}! I'm a friend! | He {shot} the ball, and it went into the goal.|guarded killed",
      "guard kill",
    ),
    word(
      "gun guns",
      "a thing that shoots bullets",
      "枪",
      "Police officers in Britain don't usually carry {guns}. | The soldier held his {gun} with both hands. | The race started when the man fired the {gun}.|guard spirit",
      "guard dragon",
    ),
    word(
      "guard guards guarded guarding",
      "a person whose job is to keep a place or people safe; to keep safe",
      "警卫；保卫",
      "Two {guards} stood at the gate of the palace.|guns dragons | The dog {guards} the house at night.|kills attacks | The soldiers {guarded} the bridge all night.|killed shot",
      "gun attack",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *guard* is to keep safe, and to *attack* is to start a fight: they are opposites. You *shoot* with a *gun*, and to *kill* is to make something die. Look at who does what to whom.",
        "*guard* 是保卫，*attack* 是进攻：两者相反。用 *gun* 来 *shoot*，*kill* 是使死亡。看清谁对谁做了什么。",
      ),
      meaning: t(
        "A *king* rules a country and a *queen* is a woman ruler or a king's wife; their son is a *prince* and their daughter a *princess*. An *emperor* rules a very big country, like China long ago.",
        "*king* 是国王，*queen* 是女王或王后；他们的儿子是 *prince*，女儿是 *princess*。*emperor* 统治很大的国家，比如古代中国。",
      ),
      spell: t(
        "*Guard* has a silent u, *treasure* has s said like the s in *usual*, and *shoot* is *shot* in the past.",
        "*guard* 的 u 不发音，*treasure* 的 s 读法和 *usual* 一样，*shoot* 的过去式是 *shot*。",
      ),
    },
    notes: `
      king|a castle;an old one who died;rulers long ago|a king is a man who rules a country; a queen is a woman who rules or the wife of a king|king 是国王；queen 是女王、王后|queen/queens=a queen is a woman, and the old ruler here had a son and is called his=queen 是女性，可这里说的是“他”;prince=a prince is the son of a king, not the ruler himself=prince 是王子，不是国王本人;guards=guards keep a ruler safe, they do not rule countries=guard 是卫兵，不统治国家|the king of · a king and queen|*king* ends in -ng, like *ring* and *sing*|*king* 和 *ring*、*sing* 一样以 -ng 结尾
      queen|a beautiful gold ring;a king's wife;Elizabeth of Britain|a queen is a woman who rules or the wife of a king; a king is a man who rules|queen 是女王、王后；king 是国王|king=a king is a man, but Elizabeth and the woman with the ring here are women=king 是男性;prince=a prince is a young man, the son of a king, not his wife=prince 是王子，不是国王的妻子;emperor=an emperor is a man who rules a big empire, not a woman=emperor 是皇帝，是男性;guard=a guard keeps the king safe, not his wife=guard 是卫兵|the queen of · king and queen|*queen* has qu and double e|*queen* 是 qu 加两个 e
      prince|the king's only son;a girl in a tall tower;one day to be king|a prince is the son of a king or queen, and a princess is the daughter; a king is the ruler|prince 是王子，princess 是公主；king 是国王|king=the king is the father, not his son, and he is already king=king 是父亲本人;queen=a queen is the ruler or the king's wife, not a young daughter in a story=queen 是女王或王后，不是女儿;emperor=an emperor rules an empire, and he is a man, not a girl in a tower=emperor 是皇帝|a young prince · a princess in a story|*princess* is *prince* + -ss, with a double s|*princess* 是 *prince* 加 -ss
      emperor|the first of China;the Forbidden City;Wu Zetian|an emperor rules a very big country or many countries; a king rules one country|emperor 是皇帝；king 是国王|god=a god is a spirit people pray to, not a man who built a wall=god 是神，不是修长城的人;guard=a guard keeps the ruler safe, and he does not live as the ruler in the Forbidden City=guard 是卫兵;queen=China had an empress, not a queen=中国是女皇帝，不叫 queen;princess=a princess is a daughter of a ruler, not the ruler herself=princess 是公主|the first emperor · the emperor of|*emperor* ends in -or; a woman who rules is an *empress*|*emperor* 以 -or 结尾；女皇是 *empress*
      god|Zeus;praying every day;rain for farmers|a god is a spirit with great power that people pray to; a dragon is an animal in stories|god 是神；dragon 是龙|dragon/dragons=a dragon is an animal in stories, and Zeus was not a dragon=dragon 是故事里的动物;spirit/spirits=a spirit is a being with no body, but Zeus was king of beings people pray to=spirit 是灵魂、精灵，不是主神;magic=magic is power to do things that are not possible, and nobody prays to it=magic 是魔法;treasure=treasure is gold and money, and people do not pray to it=treasure 是财宝;guard=a guard keeps people safe, and he cannot bring rain=guard 是卫兵|pray to God · the god of|*God* with a capital G is the one God of many religions|大写的 *God* 指许多宗教中唯一的神
      treasure|pirates on an island;a box of gold under the sea;grandma's old photos|treasure is gold, money or something very special; magic is power to do things that are not possible|treasure 是财宝；magic 是魔法|magic=magic cannot be hidden in a box on an island like gold=magic 是魔法，不能藏在岛上;gun=a gun is for shooting, not something very special kept like photos=gun 是枪;spirits=spirits have no body, so a box cannot be full of them like gold=spirit 是灵魂|hidden treasure · a treasure map|*treasure* has s said like the s in *usual*|*treasure* 的 s 和 *usual* 里的 s 读法一样
      spirit|a team that never gives up;the dead coming back;being together at the festival|spirit is the part of you that is not your body, a being with no body, or a feeling; a god is a spirit with great power|spirit 是精神、灵魂；god 是神|magic=magic is power in stories, and a team does not have great magic for never giving up=magic 是魔法;treasure=treasure is gold, not a feeling of being together=treasure 是财宝;guards=guards are real people, not the dead coming back=guard 是卫兵;dragons=dragons are animals in stories, not the dead coming back=dragon 是龙|team spirit · the spirit of|*spirit* has two i's: s-p-i-r-i-t|*spirit* 拼作 s-p-i-r-i-t，有两个 i
      attack|an enemy at night;a dog and a boy;soldiers stopping it|to attack is to start fighting or hurting; to guard is to keep safe|attack 是攻击；guard 是保护|guard/guarded=to guard is to keep safe, not to fight a city=guard 是保卫;kill/killed=to kill is to make someone die, but the boy was not badly hurt=kill 是杀死，可孩子没大碍;shot=to shoot is with a gun, and a dog has no gun=shoot 是用枪射|attack a city · a heart attack|*attack* has a double t and ends in -ck|*attack* 有两个 t，以 -ck 结尾
      kill|a hunter and a wolf;smoking;a storm and three people|to kill is to make someone die; to attack is to start fighting|kill 是杀死；attack 是攻击|guard/guarded=to guard is to keep safe, not to make something die=guard 是保护;attack/attacked=to attack is to start fighting, and you cannot attack many people every year like smoking=attack 是攻击;scared=to scare is to make someone afraid, not to make them die=scare 是吓唬|kill time · be killed|*kill* has a double l|*kill* 有两个 l
      shoot|a hunter and a bird;shouting to stop;a ball into the goal|to shoot is to send a bullet or kick a ball at the goal; to kill is to make something die|shoot 是射击、射门；kill 是杀死|guard/guarded=to guard is to keep safe, not to fire a gun=guard 是保卫;kill/killed=to kill a ball into a goal makes no sense=kill 不能用于球;attacked=to attack a bird with a gun is not the word: you shoot it=用枪打要说 shoot|shoot a gun · shoot the ball|*shoot* is *shot* in the past|*shoot* 过去式是 *shot*
      gun|police in Britain;a soldier's hands;starting a race|a gun shoots bullets; a guard keeps people safe|gun 是枪；guard 是卫兵|guard=a guard is a person, and a soldier does not hold a guard with both hands=guard 是卫兵;dragon=a dragon is an animal in stories, not something police carry=dragon 是龙;spirit=a spirit cannot be fired to start a race=spirit 是灵魂|fire a gun · carry a gun|*gun* rhymes with *sun* and *fun*|*gun* 和 *sun*、*fun* 押韵
      guard|at a palace gate;a dog at night;soldiers and a bridge|a guard keeps a place safe, and to guard is to keep safe; to attack is to start fighting|guard 是警卫、保卫；attack 是攻击|gun/guns=guns are things, and they cannot stand at a gate by themselves=gun 是枪，不会站岗;attack/attacks=a dog that attacks the house does not keep it safe=attack 是攻击;dragons=dragons are animals in stories, not people at a gate=dragon 是龙;kills=a dog does not kill a house=kill 是杀死;killed/shot=to kill or shoot a bridge makes no sense=不能 kill 或 shoot 桥|a security guard · guard the door|*guard* has a silent u: GARD|*guard* 的 u 不发音
    `,
  },
});

const great = vocabularyTopic({
  id: "a2-words-great-and-awful",
  title: t("Great and Awful", "好极了和糟透了"),
  summary: t(
    "Amazing, excellent and fantastic; awful; crazy, mad and silly; handsome; comfortable and familiar; curious, energetic and strict.",
    "了不起的、极好的和奇妙的；糟糕的；疯狂的、生气的和傻的；英俊的；舒服的和熟悉的；好奇的、精力充沛的和严格的。",
  ),
  intro: t(
    "Our new teacher is **energetic** and **strict**, but her lessons are **amazing**. Yesterday's test was **awful**, though: I made a **silly** mistake! These words help you say how good or bad something is and what people are like.",
    "新老师 **energetic**（精力充沛）又 **strict**（严格），但她的课 **amazing**（精彩极了）。不过昨天的测验 **awful**（糟透了）：我犯了个 **silly**（愚蠢的）错误！这些词帮你说事物有多好或多坏、人是什么样的。",
  ),
  prerequisites: ["a2-words-feelings-and-character"],
  words: [
    word(
      "amazing",
      "very surprising and very good",
      "令人惊奇的；了不起的",
      "The view from the top of the mountain was {amazing}! | You got full marks? That's {amazing}! | She can speak five languages: {amazing}!|awful silly",
      "awful silly",
    ),
    word(
      "awful",
      "very bad",
      "糟糕的；可怕的",
      "The food was {awful}: cold and too salty. | I feel {awful}: I have a bad cold.|amazing fantastic | What {awful} weather! It's been raining for a week.",
      "amazing fantastic",
    ),
    word(
      "excellent",
      "very, very good",
      "极好的；优秀的",
      "Your English is {excellent}! | She is an {excellent} student and always gets top marks. | The food here is {excellent}: you should try it.|awful silly",
      "awful silly",
    ),
    word(
      "fantastic",
      "very good; very strange, like something in a dream",
      "极好的；奇异的",
      "We had a {fantastic} holiday by the sea. | You won? {Fantastic}!|Awful Silly | The film is full of {fantastic} animals and strange lands.",
      "awful strict",
    ),
    word(
      "crazy crazier craziest",
      "very silly or strange; liking something very much",
      "疯狂的；痴迷的",
      "You want to swim in the river in winter? That's {crazy}! | My brother is {crazy} about football: he watches every game.|strict handsome | The traffic in the city center is {crazy} at six o'clock.",
      "strict comfortable",
    ),
    word(
      "mad",
      "very angry; very silly; liking something very much",
      "生气的；疯的；狂热的",
      "Dad was {mad} at me because I broke the window. | You're {mad} to go out in this storm! | She is {mad} about music and plays the piano all day.|strict curious",
      "silly strict",
    ),
    word(
      "silly sillier silliest",
      "not clever or not serious; funny in a childish way",
      "傻的；愚蠢的",
      "Don't be {silly}: there's no monster under the bed. | It was a {silly} mistake: I forgot my name on the test! | The children made {silly} faces at the camera.",
      "strict excellent",
    ),
    word(
      "handsome",
      "nice to look at, used mostly about men",
      "英俊的",
      "Her brother is tall and {handsome}. | The prince in the story was young and {handsome}.|strict familiar | What a {handsome} horse!",
      "strict curious",
    ),
    word(
      "comfortable",
      "nice to sit in, wear or be in; not worried",
      "舒服的；自在的",
      "This sofa is very {comfortable}. | Wear {comfortable} shoes for the long walk.|strict curious | I don't feel {comfortable} speaking in front of the whole class.|curious handsome",
      "strict familiar",
    ),
    word(
      "familiar",
      "known to you because you have seen or heard it before",
      "熟悉的",
      "Her face looks {familiar}: have we met before? | The song sounds {familiar}, but I can't remember its name. | Are you {familiar} with this part of the city?|curious strict",
      "curious strict",
    ),
    word(
      "curious",
      "wanting to know or learn about something",
      "好奇的",
      "Children are {curious} about everything around them. | I was {curious} to see what was in the box. | Cats are {curious} animals: they look into every bag.",
      "familiar strict",
    ),
    word(
      "energetic",
      "full of energy, active",
      "精力充沛的",
      "The little boy is very {energetic}: he never stops running. | Our {energetic} teacher makes every lesson fun. | I feel {energetic} after a good sleep.",
      "strict familiar",
    ),
    word(
      "strict stricter strictest",
      "making people follow rules carefully",
      "严格的",
      "Our teacher is very {strict}: we can't talk in class. | My parents are {strict} about bedtime: lights out at nine. | The school has {strict} rules about phones.",
      "curious energetic",
    ),
    word(
      "stupid",
      "not clever; showing bad thinking",
      "愚蠢的",
      "It was {stupid} of me to leave my keys at home again. | Don't ask {stupid} questions!|excellent fantastic | That was a {stupid} mistake: you forgot to add two numbers.",
      "clever excellent",
      "silly",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Amazing*, *excellent* and *fantastic* mean very good, and *awful* means very bad: look for clues like *full marks* or *too salty*. *Mad at* someone is angry; *crazy about* something is loving it.",
        "*amazing*、*excellent*、*fantastic* 都是很好，*awful* 是很糟：找 *full marks* 或 *too salty* 这样的线索。*mad at* 某人是生气，*crazy about* 某物是痴迷。",
      ),
      meaning: t(
        "*Familiar* means known before, and *curious* means wanting to know. *Strict* is about rules, and *energetic* means full of energy. *Comfortable* is nice to sit in or wear.",
        "*familiar* 是熟悉的，*curious* 是好奇的。*strict* 说的是规矩，*energetic* 是精力充沛。*comfortable* 是坐着、穿着舒服。",
      ),
      spell: t(
        "*Excellent* has a double l, *handsome* has a silent d, and *comfortable* is *comfort* + -able.",
        "*excellent* 有两个 l，*handsome* 的 d 不发音，*comfortable* 是 *comfort* 加 -able。",
      ),
    },
    notes: `
      amazing|a view from a mountain;full marks;five languages|amazing means very surprising and very good; awful means very bad|amazing 是令人惊奇的；awful 是糟糕的|awful=awful means very bad, but full marks and five languages are very good=awful 是糟糕的;silly=silly means not clever, but speaking five languages is clever=silly 是傻的|an amazing view · That's amazing!|*amazing* drops the e of *amaze*|*amazing* 去掉 *amaze* 的 e
      awful|cold, salty food;a bad cold;a week of rain|awful means very bad; amazing means very good|awful 是糟糕的；amazing 是了不起的|amazing=amazing means very good, but cold, salty food is bad=amazing 是很好的;fantastic=fantastic means very good, not how you feel with a bad cold=fantastic 是极好的|feel awful · awful weather|*awful* has one l at the end, though *full* has two|*awful* 结尾只有一个 l
      excellent|someone's English;a student with top marks;food you should try|excellent means very, very good; awful means very bad|excellent 是优秀的；awful 是糟糕的|awful=awful means very bad, and you would not tell someone to try awful food=awful 是糟糕的;silly=silly means not clever, but top marks are clever=silly 是傻的|excellent work · an excellent student|*excellent* has a double l and ends in -ent|*excellent* 有两个 l，以 -ent 结尾
      fantastic|a holiday by the sea;winning;strange animals in a film|fantastic means very good or very strange; awful means very bad|fantastic 是极好的、奇异的；awful 是糟糕的|awful/Awful=awful means very bad, but winning and a holiday by the sea are good=awful 是糟糕的;strict=strict is about rules, not a holiday or strange animals=strict 是严格的;Silly=you do not say silly when someone wins=别人赢了不说 silly|a fantastic time · Fantastic!|*fantastic* is *fantasy* + -tic, and ends in -ic|*fantastic* 以 -ic 结尾
      crazy|swimming in winter;loving football;traffic at six|crazy means very strange or liking something very much; strict means making people follow rules|crazy 是疯狂的；strict 是严格的|strict=strict is about rules, and you are not strict about football=strict 是严格的;comfortable=comfortable means nice and easy, but the traffic at six is not=comfortable 是舒服的;handsome=handsome is about a nice face, not about liking football=handsome 是英俊的|crazy about · That's crazy!|*crazy* changes y to i: *crazier*|*crazy* 的 y 变 i：*crazier*
      mad|Dad and a broken window;going out in a storm;music all day|mad means very angry, very silly, or liking something very much; silly means not clever|mad 是生气的、疯的；silly 是傻的|silly=silly is not as strong, and Dad is not silly at me=silly 是傻的，不说 silly at;strict=strict is about rules, not being angry about a window=strict 是严格的;curious=curious means wanting to know, not liking music very much=curious 是好奇的|mad at · mad about|*mad at* someone means angry; *mad about* something means loving it|*mad at* 是生气，*mad about* 是痴迷
      silly|no monster under the bed;forgetting your name on a test;faces at a camera|silly means not clever or not serious; excellent means very good|silly 是傻的；excellent 是优秀的|strict=strict is about rules, and a strict mistake makes no sense=strict 是严格的;excellent=forgetting your name is not an excellent mistake=excellent 是优秀的|Don't be silly · a silly mistake|*silly* has a double l and changes y to i: *sillier*|*silly* 有两个 l，y 变 i
      handsome|a tall brother;a prince in a story;a horse|handsome means nice to look at, mostly for men; beautiful is used mostly for women|handsome 是英俊的；beautiful 多用于女性|strict=strict is about rules, not how someone looks=strict 是严格的;curious=curious means wanting to know, not nice to look at=curious 是好奇的;familiar=familiar means known before, not how a prince looks=familiar 是熟悉的|tall and handsome · a handsome man|*handsome* has a silent d: HAN · sum|*handsome* 的 d 不发音
      comfortable|a sofa;shoes for a long walk;speaking in front of the class|comfortable means nice to sit in or wear, or not worried; strict means making people follow rules|comfortable 是舒服的；strict 是严格的|strict=strict is about rules, and a sofa or shoes are not strict=strict 是严格的;familiar=familiar means known before, not nice to sit in=familiar 是熟悉的;curious=curious means wanting to know, not nice to wear=curious 是好奇的;handsome=handsome is about looks, not how you feel speaking=handsome 是英俊的|comfortable shoes · feel comfortable|*comfortable* is *comfort* + -able: COMF · ta · bul|*comfortable* 是 *comfort* 加 -able
      familiar|a face met before;a song you can't name;a part of the city|familiar means known because you have seen or heard it before; curious means wanting to know|familiar 是熟悉的；curious 是好奇的|curious=curious means wanting to know, and a face does not look curious because you met before=curious 是好奇的;strict=strict is about rules, not a song you heard before=strict 是严格的|look familiar · familiar with|*familiar* comes from *family*: things you know like family|*familiar* 和 *family* 同源
      curious|children and everything;what was in a box;cats and bags|curious means wanting to know; familiar means known before|curious 是好奇的；familiar 是熟悉的|familiar=familiar means known before, but you want to see what is in the box because you do not know=familiar 是熟悉的;strict=strict is about rules, not wanting to look into bags=strict 是严格的|curious about · curious to know|*curious* ends in -ous; the noun is *curiosity*|*curious* 以 -ous 结尾，名词是 *curiosity*
      energetic|a boy who never stops;a teacher who makes lessons fun;after a good sleep|energetic means full of energy; strict means making people follow rules|energetic 是精力充沛的；strict 是严格的|strict=a strict teacher is about rules, and you do not feel strict after sleep=strict 是严格的;familiar=familiar means known before, not full of energy=familiar 是熟悉的|feel energetic · an energetic boy|*energetic* is *energy* + -etic|*energetic* 来自 *energy*
      strict|no talking in class;bedtime at nine;rules about phones|strict means making people follow rules; energetic means full of energy|strict 是严格的；energetic 是精力充沛的|curious=curious means wanting to know, not making rules=curious 是好奇的;energetic=energetic means full of energy, and it does not stop you from talking=energetic 是精力充沛的|strict rules · strict about|*strict* ends in -ct|*strict* 以 -ct 结尾
      stupid|keys left at home again;questions you shouldn't ask;forgetting to add two numbers|stupid means not clever; clever means quick to learn and think|stupid 是愚蠢的；clever 是聪明的|clever=clever is the opposite, and leaving keys at home or making a mistake is not clever=clever 意思相反;excellent=excellent means very good, not a bad mistake or a bad question=excellent 是极好的，不是糟糕的错误;fantastic=fantastic means wonderful, not a question you shouldn't ask=fantastic 是极好的|a stupid mistake · it was stupid of me|*stupid* is rude about a person: say *That was a silly mistake* to be kind|*stupid* 说人很不礼貌，委婉时用 *silly*
    `,
  },
});

const feel = vocabularyTopic({
  id: "a2-words-feelings-good-and-bad",
  title: t("Feelings Good and Bad", "好心情和坏心情"),
  summary: t(
    "Pleasure, pride and confidence; shame, pity and regret; disappointing and satisfying; scaring and shocking; being aware; humor and trouble.",
    "愉快、自豪和自信；羞愧、同情和后悔；使失望和使满意；吓唬和震惊；意识到；幽默和麻烦。",
  ),
  intro: t(
    "I was **disappointed** with my first test, but I worked hard and the next one **satisfied** my teacher. Now I take **pride** in my English and speak with **confidence**. These words help you talk about good and bad feelings.",
    "第一次测验让我很 **disappointed**（失望），但我努力学习，下一次就让老师 **satisfied**（满意）了。现在我为自己的英语感到 **pride**（自豪），说起话来也有 **confidence**（自信）。这些词帮你谈论好的和坏的感受。",
  ),
  prerequisites: ["a2-words-great-and-awful"],
  words: [
    word(
      "pleasure",
      "a feeling of being happy; something that makes you happy",
      "愉快；乐趣",
      "Reading is my greatest {pleasure}. | 'Thank you for your help.' — 'My {pleasure}.' | It's a {pleasure} to meet you.|shame pity",
      "shame pity",
    ),
    word(
      "pride",
      "a happy feeling about something good you or people close to you did",
      "自豪；骄傲",
      "She looked at her son's prize with {pride}. | We take {pride} in our clean school. | The new bridge is the {pride} of the town.",
      "shame regret",
    ),
    word(
      "shame",
      "a bad feeling when you have done something wrong; something sad",
      "羞愧；遗憾",
      "He felt {shame} after he lied to his mother. | It's a {shame} you can't come to the party. | What a {shame}! The concert is cancelled.|pleasure pride",
      "pride pleasure",
    ),
    word(
      "pity",
      "a feeling of being sorry for someone; something sad",
      "同情；遗憾",
      "I felt {pity} for the hungry dog and gave it some food.|pride pleasure | It's a {pity} that it rained on our trip. | What a {pity} you missed the bus!",
      "pride confidence",
    ),
    word(
      "regret regrets regretted regretting",
      "to feel sorry about something you did or did not do",
      "后悔；遗憾",
      "I {regret} saying those unkind words to my friend. | You won't {regret} it: the film is great! | She {regretted} not studying harder for the test.|scared satisfied",
      "satisfy scare",
    ),
    word(
      "confidence",
      "believing that you can do something well",
      "信心；自信",
      "She speaks English with {confidence}. | Winning the race gave him more {confidence}.|shame pity | Don't lose {confidence}: you can do it!",
      "shame pity",
    ),
    word(
      "disappoint disappoints disappointing",
      "to make someone sad because something is not as good as they hoped",
      "使失望",
      "Losing the final game was very {disappointing}.|satisfying scaring | The film was {disappointing}: the story was boring.|satisfying scaring | Don't {disappoint} your parents: do your best.|satisfy scare",
      "satisfy shock",
    ),
    word(
      "satisfy satisfies satisfying",
      "to make someone happy by giving them what they want or need",
      "使满意",
      "Good marks {satisfy} my parents.|disappoint scare | Nothing can {satisfy} him: he always wants more.|scare shock | It was a {satisfying} meal: we were all full and happy.|shocking scaring",
      "disappoint scare",
    ),
    word(
      "scare scares scaring",
      "to make someone afraid",
      "使惊吓；使害怕",
      "Loud noises {scare} the baby.|satisfy regret | Big dogs {scare} my little sister.|satisfy regret | Don't {scare} me like that!|satisfy regret",
      "satisfy regret",
    ),
    word(
      "shock shocks shocked",
      "a sudden, bad surprise; to surprise and upset someone very much",
      "震惊；使震惊",
      "The news of the accident was a {shock} to everyone. | We were {shocked} to hear that the old school was on fire.|satisfied regretted | Don't touch the wire: you'll get a {shock}!",
      "pleasure pride",
    ),
    word(
      "aware",
      "knowing about something",
      "意识到的；知道的",
      "Are you {aware} of the danger of swimming here? | I wasn't {aware} that the shop was closed on Sundays. | Everyone should be {aware} of the rules.",
      "proud curious",
    ),
    word(
      "humor",
      "being funny; being able to laugh at things",
      "幽默",
      "My dad has a great sense of {humor}: he always makes us laugh. | The book is full of {humor}. | She told the story with {humor}, and we all laughed.",
      "pride shame",
    ),
    word(
      "trouble troubles",
      "a problem or a difficult situation",
      "麻烦；困难",
      "You'll be in {trouble} if you're late again. | I have {trouble} sleeping when it's hot.|pride pleasure | What's the {trouble}? You look sad.",
      "pleasure pride",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Disappoint* and *satisfy* are opposites: look for clues like *didn't get the job* or *full and happy*. Say *What a shame!* or *What a pity!* about something sad, and *My pleasure* after *Thank you*.",
        "*disappoint* 和 *satisfy* 意思相反：找 *didn't get the job* 或 *full and happy* 这样的线索。对令人遗憾的事说 *What a shame!* 或 *What a pity!*，别人道谢时说 *My pleasure*。",
      ),
      meaning: t(
        "*Pride* is a happy feeling about something good, and *shame* a bad feeling about something wrong. To *regret* is to feel sorry about what you did. To be *aware* of something is to know about it.",
        "*pride* 是为好事感到自豪，*shame* 是为错事感到羞愧。*regret* 是后悔做过的事。*aware* of something 是知道、意识到。",
      ),
      spell: t(
        "*Disappoint* has one s and a double p, *regret* doubles the t in *regretted*, and *humor* is *humour* in British English.",
        "*disappoint* 有一个 s、两个 p，*regret* 变 *regretted* 时双写 t，*humor* 的英式拼法是 *humour*。",
      ),
    },
    notes: `
      pleasure|reading;answering thank you;meeting someone|pleasure is a feeling of being happy; shame is a bad feeling after doing wrong|pleasure 是愉快；shame 是羞愧|shame=shame is a bad feeling, and reading does not give you shame=shame 是羞愧;pity=pity is feeling sorry, and you do not say my pity after thank you=pity 是同情、遗憾|my pleasure · with pleasure|*pleasure* has s said like the s in *treasure*|*pleasure* 的 s 和 *treasure* 一样
      pride|a son's prize;a clean school;a new bridge|pride is a happy feeling about something good; shame is a bad feeling about something wrong|pride 是自豪；shame 是羞愧|shame=shame is a bad feeling, but a prize and a clean school are good=shame 是羞愧;regret=regret is being sorry about something you did, not happy about a bridge=regret 是后悔|take pride in · with pride|*pride* is the noun of *proud*|*pride* 是 *proud* 的名词
      shame|lying to a mother;not coming to a party;a concert stopped|shame is a bad feeling after doing wrong, and a shame is something sad; pride is a good feeling|shame 是羞愧、遗憾；pride 是自豪|pride=pride is a good feeling, but lying to your mother is wrong=pride 是自豪;pleasure=pleasure is a happy feeling, but missing a party is sad=pleasure 是愉快|What a shame! · It's a shame|*shame* has a-e, like *name*|*shame* 和 *name* 一样是 a-e
      pity|a hungry dog;rain on a trip;missing the bus|pity is feeling sorry for someone, and a pity is something sad; pride is a happy feeling|pity 是同情、遗憾；pride 是自豪|pride=pride is a good feeling, not feeling sorry for a hungry dog=pride 是自豪;confidence=confidence is believing in yourself, not feeling sorry=confidence 是自信;pleasure=pleasure is being happy, not feeling sorry for a dog=pleasure 是愉快|What a pity! · feel pity for|*pity* ends in -ty, like *city*|*pity* 和 *city* 一样以 -ty 结尾
      regret|unkind words;a great film;not studying harder|to regret is to feel sorry about what you did; to satisfy is to make someone happy with what they get|regret 是后悔；satisfy 是使满意|satisfy/satisfied=to satisfy is to make happy, and you do not satisfy saying unkind words=satisfy 是使满意;scare/scared=to scare is to make afraid, not to feel sorry=scare 是吓唬|regret doing · no regrets|*regret* doubles the t: *regretted*|*regret* 双写 t：*regretted*
      confidence|speaking English;winning a race;you can do it|confidence is believing you can do well; shame is a bad feeling after doing wrong|confidence 是自信；shame 是羞愧|shame=shame is a bad feeling, and winning does not give you more shame=shame 是羞愧;pity=pity is feeling sorry for someone, not believing in yourself=pity 是同情|with confidence · lose confidence|*confidence* ends in -ence; the word for a person is *confident*|*confidence* 以 -ence 结尾，形容词是 *confident*
      disappoint|losing the final;a boring film;doing your best for your parents|to disappoint is to make someone sad because it is not as good as hoped; to satisfy is to make someone happy with it|disappoint 是使失望；satisfy 是使满意|satisfy/satisfied/satisfying=to satisfy is to make happy, but losing a final or a boring film does not=satisfy 是使满意;shock/shocked=to shock is to surprise badly and suddenly, more than not getting a job=shock 是震惊;scare/scaring=losing a game or a boring film does not scare=输球和无聊的电影都不吓人|disappoint someone · a disappointing result|*disappoint* has one s and a double p: dis · ap · point|*disappoint* 有一个 s、两个 p
      satisfy|good marks and my parents;someone who always wants more;a meal that made us full|to satisfy is to make someone happy with what they get; to disappoint is to make them sad|satisfy 是使满意；disappoint 是使失望|disappoint/disappointed=to disappoint is to make sad, but good marks make parents happy=disappoint 是使失望;scare/scared/scaring=to scare is to make afraid, not to make happy=scare 是吓唬;shock/shocking=to shock is to surprise badly, not to make full and happy=shock 是震惊|satisfy someone · a satisfying meal|*satisfy* changes y to i: *satisfied*|*satisfy* 的 y 变 i：*satisfied*
      scare|loud noises and a baby;big dogs and a little sister;surprising someone|to scare is to make afraid; to satisfy is to make happy|scare 是吓唬；satisfy 是使满意|satisfy/satisfied=to satisfy is to make happy, but loud noises do not make a baby happy=satisfy 是使满意;regret/regretted=to regret is to feel sorry, and a noise cannot feel sorry=regret 是后悔|scare someone · scare away|*scare* has are, like *care*|*scare* 和 *care* 一样是 are
      shock|news of an accident;the old school on fire;touching a wire|a shock is a sudden bad surprise; pleasure is a happy feeling|shock 是震惊；pleasure 是愉快|pleasure=pleasure is a happy feeling, but an accident is bad news=pleasure 是愉快;pride=pride is a happy feeling about something good, not about an accident=pride 是自豪;satisfied=you are not satisfied to hear that a school is on fire=satisfy 是使满意;regretted=you regret what you did, not news you hear=regret 是后悔|a shock to · be shocked|*shock* ends in -ck|*shock* 以 -ck 结尾
      aware|the danger of swimming;a shop closed on Sundays;rules|aware means knowing about something; curious means wanting to know|aware 是知道的、意识到的；curious 是好奇的|curious=curious is wanting to know, but here it is about already knowing or not knowing=curious 是好奇的;proud=proud is feeling happy about something good, not knowing about danger=proud 是自豪的|aware of · aware that|*aware* is *a* + *ware*, like *awake* is *a* + *wake*|*aware* 是 *a* 加 *ware*
      humor|a dad who makes us laugh;a funny book;a story that made us laugh|humor is being funny; pride is a happy feeling about something good|humor 是幽默；pride 是自豪|pride=pride is a happy feeling about something good, not being funny=pride 是自豪;shame=shame is a bad feeling, and people do not laugh because of it=shame 是羞愧|a sense of humor · full of humor|*humor* is *humour* in British English|英式拼作 *humour*
      trouble|being late again;sleeping when hot;looking sad|trouble is a problem; pleasure is a happy feeling|trouble 是麻烦；pleasure 是愉快|pleasure=pleasure is a happy feeling, and you are not in pleasure for being late=pleasure 是愉快;pride=pride is a happy feeling, and you do not ask what's the pride when someone looks sad=pride 是自豪|in trouble · have trouble doing|*trouble* has ou said like u in *up*|*trouble* 的 ou 读 u
    `,
  },
});

const inClass = vocabularyTopic({
  id: "a2-words-in-class",
  title: t("In Class", "课堂上"),
  summary: t(
    "Absent; chalk, notebooks and diaries; units, paragraphs, passages and dialogues; pronouncing and reading aloud; labs and primary schools; pardon and excuse.",
    "缺席的；粉笔、笔记本和日记；单元、段落、短文和对话；发音和朗读；实验室和小学；请再说一遍和打扰一下。",
  ),
  intro: t(
    "Today we started **Unit** 5. The teacher wrote new words on the board in **chalk**, and we read the **passage** **aloud** and practiced the **dialogue**. 'How do you **pronounce** this word?' I asked. These words help you talk about what happens in class.",
    "今天我们开始学第 5 **Unit**（单元）。老师用 **chalk**（粉笔）在黑板上写新单词，我们 **aloud**（出声地）朗读 **passage**（短文），练习 **dialogue**（对话）。“这个词怎么 **pronounce**（发音）？”我问。这些词帮你谈论课堂上发生的事。",
  ),
  prerequisites: ["a2-words-papers-and-forms"],
  words: [
    word(
      "absent",
      "not at school, work or a meeting when you should be",
      "缺席的",
      "Tom is {absent} today because he is ill. | Three students were {absent} from the class. | Who's {absent}? Let me check the list.",
      "primary aloud",
    ),
    word(
      "chalk",
      "a soft white stick for writing on a blackboard",
      "粉笔",
      "The teacher wrote on the blackboard with {chalk}. | My hands were white with {chalk}. | The children drew pictures on the ground with {chalk}.|diaries notebooks",
      "notebook diary",
    ),
    word(
      "notebook notebooks",
      "a small book of empty pages for writing in",
      "笔记本",
      "Write the new words in your {notebook}. | I bought a new {notebook} for my English class. | She keeps a {notebook} with her ideas for stories.",
      "chalk paragraph",
    ),
    word(
      "diary diaries",
      "a book where you write what happens each day",
      "日记；日记本",
      "I write in my {diary} every night before bed. | In her {diary}, Anne wrote about her life in hiding. | Do you keep a {diary}?",
      "dialogue paragraph",
    ),
    word(
      "paragraph paragraphs",
      "a part of a piece of writing that starts on a new line",
      "段落",
      "Read the first {paragraph} and answer the questions. | Write a short {paragraph} about your family. | The story has five {paragraphs}.|dialogues diaries",
      "dialogue diary",
    ),
    word(
      "passage passages",
      "a short part of a book or text; a narrow way between rooms",
      "（文章的）一段；通道",
      "Read the {passage} and answer the questions below. | The teacher read us a {passage} from the novel. | A dark {passage} led to the kitchen.",
      "paragraph unit",
    ),
    word(
      "dialogue dialogues",
      "a talk between two or more people, written or spoken",
      "对话",
      "Listen to the {dialogue} between Tom and his mother. | Practice the {dialogue} with your partner. | The film has very little {dialogue}: the actors hardly speak.",
      "diary paragraph",
    ),
    word(
      "pronounce pronounces pronounced pronouncing",
      "to say a word in the right way",
      "发音",
      "How do you {pronounce} this word? | The k in *know* is not {pronounced}. | She {pronounces} English words very clearly.",
      "excuse pardon",
    ),
    word(
      "aloud",
      "in a voice that others can hear",
      "出声地；大声地",
      "Read the story {aloud} to the class. | 'I'm hungry,' he said {aloud}. | Don't think {aloud}: just write your answer.",
      "absent primary",
    ),
    word(
      "unit units",
      "one part of a course book; one thing or amount",
      "单元；单位",
      "Today we start {Unit} 5 of our English book.|Passage Paragraph | Each {unit} has a story and some exercises. | The meter is a {unit} for measuring length.",
      "paragraph lab",
    ),
    word(
      "lab labs",
      "a room where people do science",
      "实验室",
      "We did an experiment in the science {lab}. | The {lab} has new computers. | Wear glasses in the {lab} to keep your eyes safe.",
      "unit chalk",
    ),
    word(
      "primary",
      "for children from about 6 to 12; first or most important",
      "初级的；首要的",
      "My little sister goes to {primary} school. | Our {primary} goal is to keep everyone safe. | She teaches at a {primary} school in the village.",
      "absent junior",
    ),
    word(
      "pardon",
      "a word you say when you did not hear someone; forgiving someone",
      "请再说一遍；原谅",
      "{Pardon}? I didn't hear you. | '{Pardon} me, can you say that again?'|Excuse Pronounce | The king gave the man a {pardon}, and he went free.",
      "excuse pronounce",
    ),
    word(
      "excuse excuses excused",
      "to forgive; a reason you give for doing something wrong",
      "原谅；借口",
      "{Excuse} me, where is the library?|Pardon Pronounce | That's not a good {excuse} for being late. | Please {excuse} my bad handwriting.",
      "pardon pronounce",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Say *Excuse me* before you ask or pass, and *Pardon?* when you did not hear. You *read aloud* so others hear. A *paragraph* starts on a new line, and a *passage* is a short part of a text.",
        "提问或借过之前说 *Excuse me*，没听清时说 *Pardon?*。*read aloud* 是读出声让别人听见。*paragraph* 另起一行开始，*passage* 是一段文字。",
      ),
      meaning: t(
        "A *diary* is a book about your days, and a *notebook* is for any notes. A *dialogue* is people talking. *Absent* means not there, and *primary school* is for children from about 6 to 12.",
        "*diary* 记你每天的事，*notebook* 记各种笔记。*dialogue* 是对话。*absent* 是缺席的，*primary school* 是小学，约 6 到 12 岁。",
      ),
      spell: t(
        "*Chalk* has a silent l, *paragraph* ends in ph said like f, and *dialogue* is *dialog* in American English.",
        "*chalk* 的 l 不发音，*paragraph* 结尾的 ph 读 f，*dialogue* 美式也拼作 *dialog*。",
      ),
    },
    notes: `
      absent|an ill boy;three students;checking the list|absent means not there when you should be; present means there|absent 是缺席的；present 是出席的|primary=primary means first or for young children, not away from school=primary 是初级的;aloud=aloud means so others can hear, not away from class=aloud 是出声地|absent from · be absent|*absent* is the opposite of *present*|*absent* 和 *present* 意思相反
      chalk|writing on a blackboard;white hands;pictures on the ground|chalk is a soft white stick for writing on a blackboard; a notebook is a book you write in|chalk 是粉笔；notebook 是笔记本|notebook/notebooks=a notebook is a book you write in, not something you write on a blackboard with=notebook 是笔记本;diary/diaries=a diary is a book about your days, and it does not make your hands white=diary 是日记|a piece of chalk · write in chalk|*chalk* has a silent l: CHAWK|*chalk* 的 l 不发音
      notebook|new words;a new one for English class;ideas for stories|a notebook is a small book for writing in; chalk is for writing on a blackboard|notebook 是笔记本；chalk 是粉笔|chalk=chalk is a stick you write with, not a book you write in=chalk 是粉笔;paragraph=a paragraph is a group of sentences, and you cannot buy one for class=paragraph 是段落|in your notebook · a new notebook|*notebook* is *note* + *book*|*notebook* 是 *note* 加 *book*
      diary|writing every night;Anne in hiding;keeping one|a diary is a book of what happens each day; a dialogue is people talking|diary 是日记；dialogue 是对话|dialogue=a dialogue is a talk between people, not a book of your days=dialogue 是对话;paragraph=a paragraph is part of a text, and you do not keep a paragraph=paragraph 是段落|keep a diary · write in a diary|*diary* changes y to i: *diaries*|*diary* 的复数 y 变 i：*diaries*
      paragraph|reading the first;writing about your family;five in a story|a paragraph is a part of a text starting on a new line; a dialogue is people talking|paragraph 是段落；dialogue 是对话|dialogue/dialogues=a dialogue is people talking, and a story is not cut into five dialogues=dialogue 是对话;diary/diaries=a diary is a whole book about your days, not part of a story=diary 是日记|the first paragraph · write a paragraph|*paragraph* has ph said like f, at the end|*paragraph* 结尾的 ph 读 f
      passage|questions below;a part of a novel;a dark way to the kitchen|a passage is a short part of a text or a narrow way; a paragraph starts on a new line|passage 是一段文字或通道；paragraph 是段落|paragraph=a paragraph is part of writing, not a way that leads to a kitchen=paragraph 是段落;unit=a unit is a part of a course book, not a dark way=unit 是单元|read the passage · a dark passage|*passage* is *pass* + -age|*passage* 是 *pass* 加 -age
      dialogue|Tom and his mother;practicing with a partner;actors who hardly speak|a dialogue is people talking; a diary is a book of your days|dialogue 是对话；diary 是日记|diary=a diary is written by one person about their days, not a talk between people=diary 是日记;paragraph=a paragraph is part of writing, and actors do not speak paragraphs to show a talk=paragraph 是段落|practice the dialogue · a short dialogue|*dialogue* is *dialog* in American English|美式也拼作 *dialog*
      pronounce|how to say a word;the k in know;saying English clearly|to pronounce is to say a word in the right way; to excuse is to forgive|pronounce 是发音；excuse 是原谅|excuse=to excuse is to forgive, not to say a word=excuse 是原谅;pardon=pardon is a word you say when you did not hear, not how you say a letter=pardon 是请再说一遍|pronounce a word · how to pronounce|*pronounce* drops the o in *pronunciation*|名词 *pronunciation* 里没有 *pronounce* 的 o
      aloud|reading to the class;saying you're hungry;thinking out loud|aloud means in a voice others can hear; absent means not there|aloud 是出声地；absent 是缺席的|absent=absent means not there, and you cannot read absent=absent 是缺席的;primary=primary means first or for young children, not in a voice=primary 是初级的|read aloud · think aloud|*aloud* is *a* + *loud*|*aloud* 是 *a* 加 *loud*
      unit|starting number 5;a story and exercises;the meter|a unit is one part of a course book or an amount for measuring; a lab is a room for science|unit 是单元、单位；lab 是实验室|paragraph/Paragraph=a paragraph does not have a story and exercises in it=paragraph 是段落;lab=a lab is a room, not a part of a book or the meter=lab 是实验室;Passage=a passage is a short part of a text, and books are not cut into numbered passages like this=passage 是一段文字|Unit 5 · a unit of|*unit* is said YOO · nit|*unit* 读作 YOO · nit
      lab|an experiment;new computers;glasses for safe eyes|a lab is a room for science; a unit is part of a course book|lab 是实验室；unit 是单元|unit=a unit is part of a book, not a room with computers=unit 是单元;chalk=chalk is a stick, not a room=chalk 是粉笔|science lab · computer lab|*lab* is short for *laboratory*|*lab* 是 *laboratory* 的简称
      primary|a little sister's school;the first goal;teaching in a village|primary means for young children or most important; absent means not there|primary 是初级的、首要的；absent 是缺席的|absent=absent means not there, not a kind of school=absent 是缺席的;junior=junior high school is after primary school, for older children=junior 是初中|primary school · the primary goal|*primary* ends in -ary: PRI · ma · ry|*primary* 以 -ary 结尾
      pardon|not hearing;asking to say it again;a king and a man set free|pardon is said when you did not hear, or means forgiving; excuse me is said before you ask or pass|pardon 是请再说一遍、原谅；excuse 是原谅、打扰一下|excuse/Excuse=say excuse me before you ask or pass, but pardon when you want to hear again=excuse me 是打扰一下;pronounce/Pronounce=to pronounce is to say a word, not to ask someone to say it again=pronounce 是发音|Pardon? · I beg your pardon|*pardon* has a silent-like o: PAR · dun|*pardon* 读作 PAR · dun
      excuse|asking the way;a reason for being late;bad handwriting|to excuse is to forgive, and an excuse is a reason you give; pardon is said when you did not hear|excuse 是原谅、借口；pardon 是请再说一遍|pardon/Pardon=pardon is said when you did not hear, not before you ask the way=pardon 是请再说一遍;pronounce/Pronounce=to pronounce is to say words, not to forgive=pronounce 是发音|Excuse me · a good excuse|*excuse* the verb ends in a z sound; the noun ends in an s sound|动词 *excuse* 末尾读 z，名词读 s
    `,
  },
});

const clubs = vocabularyTopic({
  id: "a2-words-clubs-teams-and-training",
  title: t("Clubs, Teams and Training", "社团、团队和训练"),
  summary: t(
    "Activities and training; teamwork; awards; duties and voluntary work; the Olympic Games; aims; moving forward.",
    "活动和训练；团队合作；奖；职责和志愿工作；奥运会；目标；向前。",
  ),
  intro: t(
    "Our team has **training** twice a week. Our **aim** is to win the city cup, and good **teamwork** helped us win an **award** last year. One day, maybe one of us will be at the **Olympic** Games! These words help you talk about clubs, teams and training.",
    "我们队每周 **training**（训练）两次。我们的 **aim**（目标）是赢得市杯赛，去年良好的 **teamwork**（团队合作）帮我们拿了个 **award**（奖）。也许有一天，我们中会有人参加 **Olympic**（奥林匹克）运动会！这些词帮你谈论社团、团队和训练。",
  ),
  prerequisites: ["a2-words-fit-and-brave"],
  words: [
    word(
      "activity activities",
      "something you do for fun or to learn",
      "活动",
      "After-school {activities} include music, art and sport.|duties awards | Swimming is my favorite {activity}. | The children did a fun {activity} in class.",
      "duty training",
    ),
    word(
      "training",
      "learning and practice for a job or a sport",
      "训练；培训",
      "The team has {training} every Tuesday and Friday. | New workers get two weeks of {training}. | She hurt her leg during {training}.",
      "teamwork activity",
    ),
    word(
      "teamwork",
      "working well together as a group",
      "团队合作",
      "We won the game because of good {teamwork}. | {Teamwork} is important in a football team.|Training Activity | The project needs {teamwork}: no one can do it alone.",
      "training duty",
    ),
    word(
      "award awards awarded",
      "a prize for doing something well; to give a prize",
      "奖；授予",
      "She won an {award} for her paintings. | The film got three {awards}.|activities duties | He was {awarded} a medal for saving the child.",
      "duty aim",
    ),
    word(
      "duty duties",
      "something you must do because it is right or it is your job",
      "职责；义务",
      "It's our {duty} to help old people. | A doctor's {duty} is to look after the ill. | Who is on {duty} today? — Li Ming cleans the classroom.",
      "aim award",
    ),
    word(
      "voluntary",
      "done because you want to, not because you must, often without pay",
      "自愿的；义务的",
      "She does {voluntary} work at the hospital on weekends. | Joining the club is {voluntary}: you don't have to. | The school has a {voluntary} reading program.",
      "general proper",
    ),
    word(
      "Olympic Olympics",
      "of the Olympic Games; the Olympics are the Games themselves",
      "奥林匹克的；奥运会",
      "Beijing held the {Olympic} Games in 2008. | She won an {Olympic} gold medal for swimming.|general central | Athletes from more than 200 countries took part in the 2008 {Olympics} in Beijing.|medals prizes",
      "general central",
    ),
    word(
      "aim aims aimed",
      "what you want to do; to point at or try to do something",
      "目标；瞄准；力求",
      "My {aim} is to run 5 kilometers in 25 minutes. | He {aimed} the ball at the goal and shot.|awarded trained | We {aim} to finish the work by Friday.|award train",
      "duty award",
    ),
    word(
      "forward",
      "toward the front; to a later time",
      "向前",
      "Take one step {forward}. | I'm looking {forward} to the holidays!|aloud ahead | The bus moved {forward} slowly in the traffic.",
      "aloud absent",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *aim* is what you want to do, and a *duty* is what you must do. *Voluntary* work is done because you want to. Say *look forward to* for something you are happy about in the future.",
        "*aim* 是想做的事，*duty* 是必须做的事。*voluntary* 工作是自愿做的。期待将来的事说 *look forward to*。",
      ),
      meaning: t(
        "An *activity* is anything you do for fun or to learn, and *training* is practice for a sport or a job. *Teamwork* is working well together, and an *award* is a prize.",
        "*activity* 是为了好玩或学习做的事，*training* 是体育或工作的训练。*teamwork* 是团队合作，*award* 是奖。",
      ),
      spell: t(
        "*Olympic* starts with a capital O, *activity* changes y to i in *activities*, and *teamwork* is *team* + *work*.",
        "*Olympic* 首字母大写，*activity* 的复数是 *activities*，*teamwork* 是 *team* 加 *work*。",
      ),
    },
    notes: `
      activity|music, art and sport after school;swimming;fun in class|an activity is something you do for fun or to learn; a duty is something you must do|activity 是活动；duty 是职责|duty/duties=a duty is what you must do, not music and art for fun=duty 是职责;awards=awards are prizes, not things you do=award 是奖;training=training is learning for a job or sport, not a fun thing in class=training 是训练|after-school activities · a fun activity|*activity* changes y to i: *activities*|*activity* 的复数 y 变 i
      training|every Tuesday and Friday;new workers;hurting a leg|training is practice for a job or sport; teamwork is working well together|training 是训练；teamwork 是团队合作|teamwork=teamwork is working together, not something you have every Tuesday=teamwork 是团队合作;activity=an activity is anything you do, but new workers get training for the job=activity 是活动|football training · job training|*training* is *train* + -ing|*training* 是 *train* 加 -ing
      teamwork|winning a game;a football team;a project no one can do alone|teamwork is working well together; training is practice|teamwork 是团队合作；training 是训练|training/Training=training is practice, but no one can do it alone is about working together=training 是训练;duty=a duty is something you must do, not working together=duty 是职责;Activity=an activity is anything you do, not working well together=activity 是活动|good teamwork · teamwork is important|*teamwork* is *team* + *work*|*teamwork* 是 *team* 加 *work*
      award|paintings;a film;a medal for saving a child|an award is a prize; a duty is something you must do|award 是奖；duty 是职责|duty/duties=a duty is what you must do, and you do not win a duty for paintings=duty 是职责;aim=an aim is what you try to do, not a prize=aim 是目标;activities=activities are things you do, not prizes a film gets=activity 是活动|win an award · be awarded|*award* has a said like *or*: a · WORD|*award* 读作 a · WORD
      duty|helping old people;a doctor;cleaning the classroom|a duty is something you must do; an aim is something you want to do|duty 是职责；aim 是目标|aim=an aim is a goal, and you are not on aim today=aim 是目标;award=an award is a prize, not something you must do=award 是奖|on duty · our duty to|*duty* changes y to i: *duties*|*duty* 的复数 y 变 i
      voluntary|weekends at the hospital;joining a club;a reading program|voluntary means done because you want to, often without pay; proper means right|voluntary 是自愿的；proper 是恰当的|general=general means for most people, but you don't have to is about choosing=general 是一般的;proper=proper means right or correct, not done because you want to=proper 是恰当的|voluntary work · it's voluntary|*voluntary* ends in -ary; a person who does it is a *volunteer*|*voluntary* 以 -ary 结尾，志愿者是 *volunteer*
      Olympic|Beijing 2008;a gold medal for swimming;athletes from 200 countries|Olympic means of the Olympic Games; general means for most things|Olympic 是奥林匹克的；general 是一般的|general=general means for most things, not the Games in Beijing=general 是一般的;central=central means in the middle, not a gold medal=central 是中心的;medal/medals=medals are what winners get, not the Games that athletes take part in=medal 是奖牌，不是运动会;prize/prizes=prizes are what winners get, not the Games themselves=prize 是奖品，不是运动会|the Olympic Games · an Olympic medal|*Olympic* starts with a capital O|*Olympic* 首字母大写
      aim|running 5 km;the ball at the goal;finishing by Friday|an aim is what you want to do, and to aim is to point at; a duty is what you must do|aim 是目标、瞄准；duty 是职责|duty=a duty is what you must do, not what you want to reach in a race=duty 是职责;award/awarded=to award is to give a prize, not to point a ball at a goal=award 是授予;train/trained=to train is to practice, and you do not train the ball at a goal=train 是训练|aim to · aim at|*aim* has ai, like *rain*|*aim* 和 *rain* 一样是 ai
      forward|one step;the holidays;a bus in traffic|forward means toward the front; aloud means in a voice others hear|forward 是向前；aloud 是出声地|aloud=aloud is about your voice, not about moving to the front=aloud 是出声地;absent=absent means not there, and a bus does not move absent=absent 是缺席的;ahead=you look forward to the holidays, not look ahead to them=期待要说 look forward to|look forward to · step forward|*forward* is *for* + *ward*; *backward* is its opposite|*forward* 的反义词是 *backward*
    `,
  },
});

const shows = vocabularyTopic({
  id: "a2-words-shows-and-parties",
  title: t("Shows and Parties", "演出和聚会"),
  summary: t(
    "Christmas, balloons and presents; dragons, cartoons, magic, opera and folk songs; honor.",
    "圣诞节、气球和礼物；龙、动画片、魔术、戏曲和民歌；荣誉。",
  ),
  intro: t(
    "At the school party, we blew up **balloons**, a man did **magic** tricks, and our class sang a **folk** song. Then we watched a **dragon** dance, and every child got a small **present**. These words help you talk about shows and parties.",
    "学校聚会上，我们吹起 **balloons**（气球），一位叔叔表演了 **magic**（魔术），我们班唱了一首 **folk**（民间）歌曲。然后我们看了舞 **dragon**（龙），每个孩子都得到一份小 **present**（礼物）。这些词帮你谈论演出和聚会。",
  ),
  prerequisites: ["a2-words-festivals"],
  words: [
    word(
      "dragon dragons",
      "a large animal in stories that has wings and can breathe fire",
      "龙",
      "The {dragon} in the story breathed fire. | In China, the {dragon} is a sign of good luck and power. | We watched the {dragon} boat race at the festival.",
      "god spirit",
    ),
    word(
      "magic",
      "a power in stories that makes things happen that are not possible; tricks that seem like it",
      "魔法；魔术",
      "In the story, the old woman used {magic} to turn the boy into a frog. | The man did {magic} tricks with cards at the party.|treasure gun | Harry Potter goes to a school of {magic}.",
      "treasure spirit",
    ),
    word(
      "Christmas",
      "a holiday on 25 December when Christians remember the birth of Jesus",
      "圣诞节",
      "{Christmas} is on 25 December. | We put up a {Christmas} tree and sing songs.|folk cartoon | What did you get for {Christmas}?",
      "folk opera",
    ),
    word(
      "balloon balloons",
      "a colorful rubber bag you fill with air",
      "气球",
      "We blew up {balloons} for the party. | The child let go of the {balloon}, and it flew away. | A red {balloon} was tied to the chair.",
      "cartoon present",
    ),
    word(
      "cartoon cartoons",
      "a funny drawing; a film made of drawings",
      "卡通；动画片",
      "My little brother watches {cartoons} every Saturday morning. | Mickey Mouse is a famous {cartoon}. | The newspaper has a funny {cartoon} on the back page.",
      "opera balloon",
    ),
    word(
      "opera operas",
      "a play in which all or most of the words are sung",
      "歌剧；戏曲",
      "Beijing {opera} has colorful faces and beautiful songs. | We went to the {opera} and listened to the singers. | My grandpa loves Chinese {opera}.",
      "cartoon folk",
    ),
    word(
      "folk",
      "of the ordinary people of a country, from long ago",
      "民间的；民俗的",
      "We learned a Chinese {folk} song in music class. | {Folk} dances are part of the festival.|Opera Present | The story of the Cowherd and the Weaver Girl is a {folk} tale.",
      "opera cartoon",
    ),
    word(
      "present presents",
      "a gift; being in a place; now",
      "礼物；出席的；现在",
      "I bought my mom a birthday {present}. | All the students are {present} today: nobody is absent.|honor folk | At {present}, she lives in Shanghai.",
      "honor balloon",
    ),
    word(
      "honor honors honored",
      "great respect; something that makes you proud",
      "荣誉；尊敬",
      "It's an {honor} to meet you, sir. | The party was in {honor} of the old teacher.|present congratulation | They {honored} the brave fireman with a medal.",
      "present congratulation",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Say *It's an honor* when you feel proud to meet someone, and *in honor of* someone when a party is for them. *Present* means a gift, but also *here*: *All the students are present*.",
        "荣幸见到某人说 *It's an honor*；为某人举办的聚会是 *in honor of* 某人。*present* 是礼物，也表示“在场”：*All the students are present*。",
      ),
      meaning: t(
        "A *cartoon* is a funny drawing or a film of drawings, and an *opera* is a play with singing, like Beijing opera. *Folk* songs and tales come from ordinary people long ago.",
        "*cartoon* 是漫画或动画片，*opera* 是唱出来的戏，比如京剧。*folk* 歌曲和故事来自很久以前的普通百姓。",
      ),
      spell: t(
        "*Christmas* has a silent t, *balloon* has a double l and a double o, and *honor* is *honour* in British English.",
        "*Christmas* 的 t 不发音，*balloon* 有两个 l、两个 o，*honor* 的英式拼法是 *honour*。",
      ),
    },
    notes: `
      dragon|breathing fire;good luck and power;a boat race|a dragon is a big animal in stories; a god is a spirit people pray to|dragon 是龙；god 是神|god=a god is a spirit people pray to, not an animal that breathes fire=god 是神;spirit=a spirit has no body, and it cannot race boats=spirit 是灵魂|the Dragon Boat Festival · a dragon dance|*dragon* is said DRAG · un|*dragon* 读作 DRAG · un
      magic|a boy turned into a frog;card tricks at a party;Harry Potter's school|magic is power to do things that are not possible; treasure is gold and money|magic 是魔法、魔术；treasure 是财宝|treasure=treasure is gold and money, and it cannot turn a boy into a frog=treasure 是财宝，不能把人变青蛙;spirit=a spirit is a being with no body, not tricks with cards=spirit 是精灵;gun=a gun shoots, and you cannot do card tricks with it=gun 是枪|magic tricks · a magic show|*magic* ends in -ic; a person who does it is a *magician*|*magic* 以 -ic 结尾；魔术师是 *magician*
      Christmas|25 December;a tree and songs;presents you get|Christmas is the holiday on 25 December; the Spring Festival is the Chinese New Year|Christmas 是圣诞节；Spring Festival 是春节|folk=folk means of ordinary people, not a day in December=folk 是民间的;opera=an opera is a play with singing, not a holiday=opera 是歌剧;cartoon=a cartoon is a funny drawing, not a kind of tree=cartoon 是卡通|Merry Christmas · a Christmas tree|*Christmas* has a silent t: KRIS · mus|*Christmas* 的 t 不发音
      balloon|blowing up for a party;flying away;tied to a chair|a balloon is a rubber bag filled with air; a present is a gift|balloon 是气球；present 是礼物|cartoon=a cartoon is a funny drawing, and you cannot blow it up=cartoon 是卡通;present=a present is a gift, and it does not fly away when you let go=present 是礼物|blow up a balloon · a red balloon|*balloon* has a double l and a double o|*balloon* 有两个 l、两个 o
      cartoon|Saturday morning TV;Mickey Mouse;a funny drawing in a newspaper|a cartoon is a funny drawing or a film of drawings; an opera is a play with singing|cartoon 是卡通；opera 是歌剧|opera=an opera is a play with singing, and Mickey Mouse is not one=opera 是歌剧;balloon=a balloon is a bag of air, not a drawing in a newspaper=balloon 是气球|watch cartoons · a cartoon character|*cartoon* has a double o|*cartoon* 有两个 o
      opera|colorful faces and songs;singers;grandpa's love|an opera is a play with singing; a cartoon is a film of drawings|opera 是歌剧、戏曲；cartoon 是动画片|cartoon=a cartoon is a film of drawings, not a play with singers=cartoon 是动画片;folk=folk means of ordinary people, and it needs a noun after it=folk 是形容词|Beijing opera · go to the opera|*opera* ends in -a: O · pe · ra|*opera* 以 -a 结尾
      folk|a song in music class;dances at a festival;the Cowherd and the Weaver Girl|folk means of the ordinary people from long ago; an opera is a play with singing|folk 是民间的；opera 是歌剧|opera/Opera=an opera is a play, and it does not go before song or tale=opera 是歌剧;cartoon=a cartoon tale is not a story from long ago=cartoon 是卡通;Present=a present is a gift, not a kind of dance=present 是礼物|folk song · folk tale|*folk* has a silent l: FOKE|*folk* 的 l 不发音
      present|a birthday gift;nobody absent;now|a present is a gift, and present also means here or now; an honor is great respect|present 是礼物、出席、现在|honor=an honor is respect, not a gift you buy for a birthday=honor 是荣誉;balloon=a balloon is a bag of air, and you are not balloon today=balloon 是气球;folk=folk is about ordinary people from long ago, not being here today=folk 是民间的|a birthday present · at present|*present* the noun is said PREZ · ent|名词 *present* 读作 PREZ · ent
      honor|meeting someone;a party for an old teacher;a brave fireman|honor is great respect; a present is a gift|honor 是荣誉、尊敬；present 是礼物|present=a present is a gift, and you do not say it's a present to meet you=present 是礼物;congratulation=a party in congratulation of a teacher is not said=congratulation 不这样用|in honor of · It's an honor|*honor* has a silent h; British English spells it *honour*|*honor* 的 h 不发音；英式拼作 *honour*
    `,
  },
});

const little = vocabularyTopic({
  id: "a2-words-little-words",
  title: t("Little Words", "小词"),
  summary: t(
    "None and nor; rather and such; shall; whatever; except; general and proper.",
    "没有一个和也不；相当和如此；提议用的 shall；无论什么；除……之外；一般的和恰当的。",
  ),
  intro: t(
    "'**Shall** we go to the park?' — 'I'd **rather** stay home: it's **such** a cold day.' Everyone came **except** Tom, and **none** of us wanted to go out. These little words help you join ideas and say exactly what you mean.",
    "“我们去公园好吗（**Shall** we）？”——“我 **rather**（宁愿）待在家里：天 **such**（这么）冷。”除了（**except**）汤姆大家都来了，我们 **none**（没有一个人）想出去。这些小词帮你连接意思，准确表达。",
  ),
  prerequisites: ["a2-words-common-words"],
  words: [
    word(
      "none",
      "not one; not any",
      "没有一个；毫无",
      "I looked for apples, but there were {none} left. | {None} of my friends can come to the party. | 'How much money do you have?' — '{None}.'",
      "nor rather",
    ),
    word(
      "nor",
      "and not",
      "也不",
      "I can't swim, {nor} can my brother. | He doesn't like tea, {nor} does he like coffee. | Neither Tom {nor} Mary was at school.",
      "none rather",
    ),
    word(
      "rather",
      "quite; more willingly",
      "相当；宁愿",
      "It's {rather} cold today: take a coat. | I'd {rather} stay at home than go out in the rain. | The test was {rather} easy.",
      "none proper",
    ),
    word(
      "shall",
      "used to offer or suggest something, with I or we",
      "（用于 I 或 we，提出建议）要不要",
      "{Shall} I open the window? It's hot. | {Shall} we go to the park after lunch? | It's late: what {shall} we do?",
      "rather none",
    ),
    word(
      "such",
      "so, very; of this kind",
      "如此；这样的",
      "It was {such} a nice day that we went to the beach. | I've never seen {such} a big dog! | Don't be {such} a baby!",
      "rather whatever",
    ),
    word(
      "whatever",
      "anything; no matter what",
      "无论什么；任何……的事物",
      "Eat {whatever} you like. | {Whatever} happens, I'll help you. | You can wear {whatever} you want to the party.",
      "rather such",
    ),
    word(
      "except",
      "but not",
      "除……之外",
      "Everyone came {except} Tom: he was ill. | The shop is open every day {except} Monday. | I like all fruit {except} bananas.",
      "general rather",
    ),
    word(
      "general",
      "for most people or things, not detailed; an officer of high rank in an army",
      "一般的；总的；将军",
      "In {general}, girls do better at languages. | This is a {general} book about animals, not a science book. | The {general} told his soldiers to wait.",
      "proper except",
    ),
    word(
      "proper",
      "right, correct or suitable",
      "恰当的；正确的",
      "Wear {proper} shoes for running. | Put the books back in their {proper} place. | You need a {proper} meal, not just snacks.",
      "general such",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Such* goes before *a* and a noun (*such a cold day*), and *so* before an adjective alone. *Shall* starts offers with *I* and *we*. *Nor* follows a *not* and puts the verb first: *nor can I*.",
        "*such* 后接 *a* 和名词（*such a cold day*），*so* 后接形容词。*shall* 用 *I* 和 *we* 提出建议。*nor* 跟在否定后，主谓倒装：*nor can I*。",
      ),
      meaning: t(
        "*None* means not one, and *except* means but not. *Whatever* means anything or no matter what. *General* means for most things, and *proper* means right or suitable.",
        "*none* 是一个也没有，*except* 是除……之外（不包括）。*whatever* 是无论什么。*general* 是一般的，*proper* 是恰当的。",
      ),
      spell: t(
        "*None* is said like *nun*, *whatever* is *what* + *ever*, and *I'd rather* is *I would rather*.",
        "*none* 读音同 *nun*，*whatever* 是 *what* 加 *ever*，*I'd rather* 是 *I would rather*。",
      ),
    },
    notes: `
      none|apples left;friends who can come;how much money|none means not one or not any; nor means and not|none 是没有一个；nor 是也不|nor/Nor=nor joins two negative things and does not answer how much=nor 是“也不”;rather=rather means quite, and it cannot stand for zero apples=rather 是相当|none of · none left|*none* is said like *nun*|*none* 读音和 *nun* 一样
      nor|swimming;tea and coffee;Tom and Mary|nor means and not; or gives a choice|nor 是也不；or 表示选择|none=none means not one, and it cannot join two sentences=none 是没有一个;rather=rather means quite, not and not=rather 是相当|neither ... nor · nor can I|After *nor*, the verb comes before the subject: *nor can I*|*nor* 后面主谓倒装：*nor can I*
      rather|cold today;staying at home;an easy test|rather means quite, or more willingly with would; none means not any|rather 是相当、宁愿；none 是没有一个|none=none means not any, and it does not go before cold or easy=none 是没有一个;proper=proper means right, and I'd proper stay is not English=proper 是恰当的|would rather · rather cold|*I'd rather* is *I would rather*|*I'd rather* 是 *I would rather*
      shall|opening a window;going to the park;what to do|shall with I or we offers or suggests; should says what is right to do|shall 用于提议；should 是应该|rather/Rather=rather means quite or more willingly, and it cannot start a question like this=rather 是相当;none/None=none means not any, and it cannot ask a question=none 是没有一个|Shall I ... ? · Shall we ... ?|*Shall* goes with *I* and *we* in questions|*shall* 用于 *I* 和 *we* 的疑问句
      such|a nice day and the beach;a big dog;don't be a baby|such goes before a or an and a noun; so goes before an adjective alone|such 后接 a/an 和名词；so 后接形容词|rather=rather a nice day is said, but not rather ... that like here=rather 不用于 ... that 句型;whatever=whatever means anything, not so very=whatever 是无论什么|such a · such ... that|*such a nice day*, but *so nice*|说 *such a nice day*，但 *so nice*
      whatever|eating what you like;what happens;wearing what you want|whatever means anything or no matter what; such means so or of this kind|whatever 是无论什么；such 是如此|rather=rather means quite, and it cannot mean anything=rather 是相当;such=such needs a noun after it, like such a dress=such 后接名词|whatever you like · whatever happens|*whatever* is *what* + *ever*|*whatever* 是 *what* 加 *ever*
      except|everyone but Tom;every day but Monday;all fruit but bananas|except means but not; besides means and also|except 是除……之外（不包括）；besides 是除……之外还有|general=general means for most people, and it does not leave one out=general 是一般的;rather=rather means quite, not but not=rather 是相当|except for · every day except|*except* has a c said like s: ek · SEPT|*except* 读作 ek · SEPT
      general|girls and languages;a book about animals;soldiers told to wait|general means for most things or not detailed, and a general leads soldiers; proper means right|general 是一般的、将军；proper 是恰当的|proper=proper means right or correct, and it does not lead soldiers=proper 是恰当的;except=except means but not, and it cannot come after a=except 是除……之外|in general · a general|*general* is said JEN · rul|*general* 读作 JEN · rul
      proper|shoes for running;books back in place;a meal, not snacks|proper means right or suitable; general means for most things|proper 是恰当的；general 是一般的|general=general means not detailed, and general shoes are not the right ones for running=general 是一般的;such=such needs a or an after it, not before shoes=such 后要接 a/an|proper shoes · the proper place|*proper* is said PROP · er|*proper* 读作 PROP · er
    `,
  },
});

const ideas = vocabularyTopic({
  id: "a2-words-ideas-and-ways",
  title: t("Ideas and Ways", "想法和方式"),
  summary: t(
    "Advantages and purposes; manners and ways; characteristics; objects and standards; basic; socialism; steps.",
    "优势和目的；方式；特征；物体和标准；基本的；社会主义；步骤。",
  ),
  intro: t(
    "What is the **purpose** of learning English? One **advantage** is that you can make friends around the world. Learn the **basic** words first, then go **step** by **step**. These words help you talk about ideas, reasons and ways of doing things.",
    "学英语的 **purpose**（目的）是什么？一个 **advantage**（好处）是你可以结交世界各地的朋友。先学 **basic**（基本的）单词，然后一 **step**（步）一 **step** 来。这些词帮你谈论想法、理由和做事的方式。",
  ),
  prerequisites: ["a2-words-school-and-work-tasks"],
  words: [
    word(
      "advantage advantages",
      "something that helps you or makes you better than others",
      "优势；好处",
      "Being tall is an {advantage} in basketball. | One {advantage} of living in the city is the good buses. | What are the {advantages} of learning English?|purposes manners",
      "purpose manner",
    ),
    word(
      "purpose purposes",
      "the reason why you do or make something",
      "目的；用途",
      "What's the {purpose} of your visit? — I'm here on holiday. | The {purpose} of this meeting is to plan the trip. | He broke the cup on {purpose}: it wasn't an accident.|advantage standard",
      "advantage object",
    ),
    word(
      "manner",
      "the way you do something or behave",
      "方式；礼貌",
      "She spoke in a friendly {manner}.|standard object | The doctor has a kind {manner} with children.|standard step | Do it in this {manner}: slowly and carefully.|standard object",
      "standard step",
    ),
    word(
      "characteristic characteristics",
      "something that is typical of a person or thing and helps you know it",
      "特征；特点",
      "Long necks are a {characteristic} of giraffes. | One {characteristic} of Chinese food is rice. | What are the main {characteristics} of a good teacher?|steps manners",
      "standard object",
    ),
    word(
      "object objects",
      "a thing that you can see and touch",
      "物体；东西",
      "There's a strange {object} in the sky! | Put three small {objects} on the table: a pen, a key and a cup. | The museum has {objects} from ancient China.|standards manners",
      "standard purpose",
    ),
    word(
      "standard standards",
      "a level of quality; normal and usual",
      "标准；标准的",
      "Her work is of a very high {standard}. | The food in this school meets the national {standards}.|objects manners | This is the {standard} size: most people use it.",
      "object step",
    ),
    word(
      "basic",
      "simple and most important, the part you need first",
      "基本的；基础的",
      "Food and water are {basic} needs. | First, learn the {basic} rules of the game. | This is a {basic} computer: it has no extra programs.",
      "standard general",
    ),
    word(
      "socialism",
      "a way of running a country in which the people together own the land, factories and other main things",
      "社会主义",
      "China is building {socialism} with Chinese characteristics. | In history class, we learned about {socialism} and other ideas. | {Socialism} puts the needs of all the people first.",
      "standard purpose",
    ),
    word(
      "step steps stepped",
      "one movement of your foot; one action in a list of actions",
      "步；步骤",
      "The baby took her first {steps} today! | Follow these three {steps} to make tea.|objects standards | Be careful: don't {step} on the cat!",
      "object standard",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *purpose* is the reason why, and an *advantage* is something that helps: look for *why* or *helps*. Say *on purpose* for something you mean to do, and *step by step* for doing one thing at a time.",
        "*purpose* 是原因、目的，*advantage* 是有帮助的东西：找 *why* 或 *helps*。故意做说 *on purpose*，一步一步来说 *step by step*。",
      ),
      meaning: t(
        "An *object* is a thing you can see and touch, and a *standard* is a level of quality. A *characteristic* is something typical of a person or thing. A *manner* is the way you do something or behave.",
        "*object* 是看得见摸得着的东西，*standard* 是质量标准。*characteristic* 是人或事物的典型特征。*manner* 是做事或待人的方式。",
      ),
      spell: t(
        "*Characteristic* starts with ch said like k, *advantage* ends in -age, and *socialism* is *social* + -ism.",
        "*characteristic* 的 ch 读 k，*advantage* 以 -age 结尾，*socialism* 是 *social* 加 -ism。",
      ),
    },
    notes: `
      advantage|being tall in basketball;good buses in the city;learning English|an advantage is something that helps you; a purpose is the reason you do something|advantage 是优势；purpose 是目的|purpose/purposes=a purpose is a reason, and being tall is not a reason in basketball=purpose 是目的;manner/manners=manners are polite ways of acting, not good things about learning English=manners 是礼貌|an advantage of · take advantage of|*advantage* ends in -age: ad · VAN · tij|*advantage* 以 -age 结尾
      purpose|a visit on holiday;a meeting to plan a trip;not an accident|a purpose is the reason for doing something; an advantage is something that helps|purpose 是目的；advantage 是优势|advantage=an advantage helps you, but the question asks why you came=advantage 是优势;object=an object is a thing, not a reason for a meeting=object 是物体;standard=on standard is not said for not an accident=standard 是标准|on purpose · the purpose of|*purpose* is said PUR · pus|*purpose* 读作 PUR · pus
      manner|speaking friendly;a kind doctor;slowly and carefully|a manner is the way you do something or behave; a standard is a level of quality|manner 是方式；standard 是标准|standard=a standard is how good something must be, not the way someone speaks or acts=standard 是标准;step=a step is one action in a list, not the way a doctor behaves=step 是步骤;object=an object is a thing, not the way you do something=object 是物体|in a friendly manner · in this manner|*manner* has a double n; *manners* with -s means polite ways|*manner* 有两个 n；带 -s 的 *manners* 是礼貌
      characteristic|giraffes' necks;rice in Chinese food;a good teacher|a characteristic is something typical that helps you know a person or thing; a standard is a level of quality|characteristic 是特征；standard 是标准|standard=a standard is a level you must reach, not what giraffes are known by=standard 是标准;object=an object is a thing you can touch, not something typical of a teacher=object 是物体;steps=steps are actions in a list, not what a good teacher is like=step 是步骤;manners=manners are polite ways, but long necks are not manners=manners 是礼貌|a characteristic of · main characteristics|*characteristic* starts with ch said like k: kar · ak · ter · IS · tik|*characteristic* 的 ch 读 k
      object|something strange in the sky;a pen, a key and a cup;a museum|an object is a thing you can see and touch; a purpose is a reason|object 是物体；purpose 是目的|standard/standards=a standard is a level of quality, and you cannot put it on a table=standard 是标准;purpose=a purpose is a reason, and you cannot see one in the sky=purpose 是目的;manners=manners are ways of acting, not things in a museum=manners 是礼貌|a strange object · everyday objects|*object* the noun is said OB · ject|名词 *object* 读作 OB · ject
      standard|high quality work;school food;the normal size|a standard is a level of quality, and standard means normal; an object is a thing|standard 是标准；object 是物体|object/objects=an object is a thing you touch, not a level of quality=object 是物体;step=a step is one action in a list, not the normal size=step 是步骤;manners=manners are polite ways, and food cannot meet manners=manners 是礼貌|a high standard · the standard size|*standard* ends in -ard: STAN · dard|*standard* 以 -ard 结尾
      basic|food and water;the rules of a game;a computer with no extras|basic means simple and needed first; general means for most things|basic 是基本的；general 是一般的|general=general means for most things, and you do not say general needs for food and water=general 是一般的;standard=standard means normal, not the simple rules you learn first=standard 是标准的|basic needs · the basics|*basic* is the word that goes with *base*|*basic* 来自 *base*
      socialism|China's road;history class ideas;the needs of all the people|socialism is a way of running a country where people own the main things together; a standard is a level of quality|socialism 是社会主义；standard 是标准|standard=a standard is a level of quality, not a way of running a country=standard 是标准;purpose=a purpose is a reason, not a set of ideas about a country=purpose 是目的|socialism with Chinese characteristics · build socialism|*socialism* is *social* + -ism|*socialism* 是 *social* 加 -ism
      step|a baby's first walk;making tea;the cat|a step is one movement of the foot or one action in a list; a standard is a level of quality|step 是步、步骤；standard 是标准|object/objects=objects are things, not actions in a list for making tea=object 是物体;standard/standards=a standard is a level, and you cannot step on the cat with it=standard 是标准|step by step · step on|*step* doubles the p: *stepped*|*step* 双写 p：*stepped*
    `,
  },
});

const screens = vocabularyTopic({
  id: "a2-words-phones-and-screens",
  title: t("Phones and Screens", "手机和屏幕"),
  summary: t(
    "Mobiles, smart watches and electronic things; AI; ads and posts; backgrounds, models and symbols.",
    "手机、智能手表和电子产品；人工智能；广告和帖子；背景、型号和符号。",
  ),
  intro: t(
    "My new **mobile** is the latest **model**. It is **smart**: it uses **AI** to understand what I say. I **posted** a photo with mountains in the **background**, and my friends clicked the heart **symbol**. These words help you talk about phones and screens.",
    "我的新 **mobile**（手机）是最新 **model**（型号）。它很 **smart**（智能）：用 **AI**（人工智能）听懂我说的话。我 **posted**（发布）了一张 **background**（背景）是群山的照片，朋友们点了心形 **symbol**（符号）。这些词帮你谈论手机和屏幕。",
  ),
  prerequisites: ["a2-words-whats-new"],
  words: [
    word(
      "ad ads",
      "a short piece of text, picture or film that tries to sell something",
      "广告",
      "There are too many {ads} on TV. | I saw an {ad} for a new phone on the bus.|model symbol | She put an {ad} in the newspaper to sell her old bike.",
      "model post",
    ),
    word(
      "AI",
      "computer programs that can learn and think a little like people",
      "人工智能",
      "{AI} can now write stories and draw pictures. | My phone uses {AI} to understand what I say. | Will {AI} do some of our jobs in the future?",
      "model symbol",
    ),
    word(
      "electronic",
      "using electricity and small chips, like phones and computers",
      "电子的",
      "Phones and computers are {electronic} things. | We send {electronic} messages instead of letters. | Don't take {electronic} things into the exam room.",
      "mobile smart",
    ),
    word(
      "mobile",
      "easy to move or carry; a phone you can carry with you",
      "可移动的；手机",
      "Please turn off your {mobile} in the cinema. | A {mobile} phone is easy to carry everywhere. | The library has a {mobile} bus that brings books to villages.",
      "smart electronic",
    ),
    word(
      "post posts posted",
      "letters sent by mail; a message on the internet; to send or share",
      "邮件；帖子；发布",
      "I {posted} some photos of my trip online.|modeled aimed | Did anything come in the {post} today? — Yes, two letters. | Her {post} about the lost dog got a thousand likes.",
      "ad symbol",
    ),
    word(
      "background backgrounds",
      "the part of a picture behind the main things; a person's family, school and work before",
      "背景",
      "In the photo, you can see mountains in the {background}. | The computer has a blue {background}. | People from different {backgrounds} work in our company.|models symbols",
      "model symbol",
    ),
    word(
      "smart smarter smartest",
      "clever; (of machines) able to do things on their own; nicely dressed",
      "聪明的；智能的；整洁漂亮的",
      "She's a {smart} girl: she learns very fast. | My {smart} watch tells me how many steps I take. | You look {smart} in that suit!",
      "mobile electronic",
    ),
    word(
      "model models",
      "a small copy of something; a type of a product; a person who wears clothes for photos",
      "模型；型号；模特",
      "My brother made a {model} of a plane. | This is the newest {model} of the phone. | She works as a {model} in Paris.",
      "symbol ad",
    ),
    word(
      "symbol symbols",
      "a sign or picture that stands for something",
      "符号；象征",
      "The dove is a {symbol} of peace. | Click the heart {symbol} if you like the post. | What does this {symbol} on the map mean?",
      "model background",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *ad* tries to sell something, and a *post* is a message people share. *Smart* means clever, and *mobile* means easy to carry. Look for *sell*, *share*, *clever* or *carry*.",
        "*ad* 是推销东西的广告，*post* 是大家分享的帖子。*smart* 是聪明的，*mobile* 是便于携带的。找 *sell*、*share*、*clever* 或 *carry*。",
      ),
      meaning: t(
        "A *model* is a small copy, a type of product or a person who shows clothes. A *symbol* is a sign that stands for something. The *background* is the part of a picture behind the main things.",
        "*model* 是模型、型号或模特。*symbol* 是代表某事物的符号。*background* 是图片中主体后面的部分。",
      ),
      spell: t(
        "*Ad* is short for *advertisement*, *AI* for *artificial intelligence*, and *background* is *back* + *ground*.",
        "*ad* 是 *advertisement* 的简称，*AI* 是 *artificial intelligence* 的缩写，*background* 是 *back* 加 *ground*。",
      ),
    },
    notes: `
      ad|too many on TV;a new phone on the bus;selling a bike|an ad tries to sell something; a post is a message on the internet|ad 是广告；post 是帖子|model=a model is a small copy or a type of thing, not a film that sells=model 是模型、型号;post=a post is a message you share online, and TV does not show posts=post 是帖子;symbol=a symbol is a sign, and you cannot sell a bike with it in a paper=symbol 是符号|an ad for · TV ads|*ad* is short for *advertisement*|*ad* 是 *advertisement* 的简称
      AI|writing stories and drawing;a phone that understands you;jobs in the future|AI is computer programs that learn a little like people; a model is a small copy or a type|AI 是人工智能；model 是模型、型号|model=a model is a type of thing, and it cannot understand what you say on its own=model 是型号;symbol=a symbol is a sign, and it cannot write stories=symbol 是符号|AI can · use AI|*AI* is short for *artificial intelligence*|*AI* 是 *artificial intelligence* 的缩写
      electronic|phones and computers;messages instead of letters;the exam room|electronic means using electricity and chips; mobile means easy to move|electronic 是电子的；mobile 是可移动的|mobile=mobile means easy to carry, not using electricity=mobile 是移动的;smart=smart means clever, and smart messages are not messages sent by computer=smart 是智能的|electronic messages · electronic things|*electronic* is *electron* + -ic|*electronic* 是 *electron* 加 -ic
      mobile|turning off in the cinema;a phone you carry;a bus with books|mobile means easy to move, and a mobile is a phone; smart means clever|mobile 是可移动的、手机；smart 是聪明的|smart=a smart bus is not a bus that moves from village to village=smart 是智能的;electronic=electronic means using electricity, and you cannot say turn off your electronic=electronic 是形容词|a mobile phone · on my mobile|*mobile* is the British word for a cell phone|英式把手机叫 *mobile*
      post|photos of a trip;two letters;a lost dog|post is mail, or a message online, and to post is to send or share; an ad tries to sell something|post 是邮件、帖子、发布；ad 是广告|ad=an ad sells something, but a message about a lost dog is not selling=ad 是广告;symbol=a symbol is a sign, and letters do not come in the symbol=symbol 是符号;modeled=to model is to show clothes or make a copy, not to share photos=model 是展示、模仿;aimed=to aim is to point, not to share photos=aim 是瞄准|by post · post a photo|*post* also means mail in British English|英式中 *post* 也指邮件
      background|mountains in a photo;a blue computer screen;different people in a company|the background is the part behind the main things or a person's past; a symbol is a sign|background 是背景；symbol 是符号|model/models=a model is a copy or a type, not the part behind the people=model 是模型;symbol/symbols=a symbol is a sign, and people do not come from different symbols=symbol 是符号|in the background · a family background|*background* is *back* + *ground*|*background* 是 *back* 加 *ground*
      smart|learning fast;a watch counting steps;a nice suit|smart means clever, able to do things on its own, or nicely dressed; mobile means easy to move|smart 是聪明的、智能的、漂亮的；mobile 是可移动的|mobile=mobile is about being carried, not being clever or nicely dressed=mobile 是可移动的;electronic=an electronic girl is not a clever girl=electronic 是电子的|a smart phone · look smart|*smart* has ar, like *start*|*smart* 和 *start* 一样是 ar
      model|a small plane;the newest phone;work in Paris|a model is a small copy, a type of product, or a person who shows clothes; a symbol is a sign|model 是模型、型号、模特；symbol 是符号|symbol=a symbol is a sign, and you do not make a symbol of a plane like a toy=symbol 是符号;ad=an ad sells the phone, not a type of it=ad 是广告|the newest model · a model plane|*model* ends in -el: MOD · el|*model* 以 -el 结尾
      symbol|the dove and peace;a heart to click;a sign on a map|a symbol is a sign that stands for something; a model is a small copy|symbol 是符号、象征；model 是模型|model=a model is a copy or a type, and a dove is not a model of peace=model 是模型;background=the background is behind the main things, not a sign that means something=background 是背景|a symbol of · the heart symbol|*symbol* has y said like i: SIM · bul|*symbol* 的 y 读 i
    `,
  },
});

/** topics are the word topics this file adds to A2. */
export const topics: readonly TopicDef[] = [kings, great, feel, inClass, clubs, shows, little, ideas, screens].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [kings, great, feel, inClass, clubs, shows, little, ideas, screens].map((v) => v.batch);
