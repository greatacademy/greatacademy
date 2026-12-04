// C1 words of faults of character: small faults of behavior, and the ways people fail others
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const small = vocabularyTopic({
  id: "c1-words-bad-character-1",
  title: t("Faults of character, 1", "性格缺点（一）"),
  summary: t(
    "Small faults of behavior: bossy, cheeky, naughty and childish; petty, picky and vain; quarrelsome, bad-tempered and smug.",
    "小毛病：爱指使人的、调皮无礼的、淘气的和幼稚的；小气的、挑剔的和自负的；爱争吵的、脾气坏的和沾沾自喜的。",
  ),
  intro: t(
    "A **bossy** person tells everyone what to do. A **cheeky** child is rude in a playful way, a **naughty** one behaves badly, and **childish** behavior is silly for someone's age. A **petty** person cares too much about small things, a **picky** eater refuses lots of food, and a **vain** person thinks too much about their looks. A **quarrelsome** person starts arguments, a **bad-tempered** one gets angry easily, and a **smug** one is too pleased with themselves.",
    "**bossy**（爱指使人的）人总是告诉别人该做什么。**cheeky**（调皮无礼的）孩子没礼貌但带着玩闹，**naughty**（淘气的）孩子不守规矩，**childish**（幼稚的）行为与年龄不符。**petty**（小气的）人过分计较小事，**picky**（挑剔的）吃饭的人很多东西都不吃，**vain**（自负的）人太在意自己的外表。**quarrelsome**（爱争吵的）人爱挑起争执，**bad-tempered**（脾气坏的）人容易生气，**smug**（沾沾自喜的）人对自己太满意。",
  ),
  prerequisites: ["c1-words-character-2"],
  words: [
    word(
      "bossy",
      "always telling other people what to do",
      "爱指使人的；专横的",
      "My {bossy} sister always tells everyone what to do.|picky petty | Don't be so {bossy}: let the others choose a game too.|picky vain | The {bossy} captain gave orders to the whole team.|picky childish",
      "boss bully",
    ),
    word(
      "cheeky",
      "rude or not respectful, often in a playful way",
      "调皮无礼的；厚脸皮的",
      "The {cheeky} boy stuck his tongue out at the teacher.|picky petty | She gave me a {cheeky} grin and took the last cake.|picky quarrelsome | The {cheeky} monkey stole a tourist's sunglasses.|picky smug",
      "cheek chubby",
    ),
    word(
      "naughty",
      "behaving badly, used mostly of children and pets",
      "淘气的；不听话的",
      "The {naughty} puppy chewed my shoes.|smug picky | If you're {naughty}, you won't get any dessert.|smug picky | The {naughty} twins drew on the walls with crayons.|smug picky",
      "nasty naught",
    ),
    word(
      "childish",
      "silly and behaving like a young child, when you are older",
      "幼稚的；孩子气的",
      "It's {childish} to cry because you lost a game of cards.|picky bossy | Grown men fighting over a parking space looked very {childish}.|picky bossy | His {childish} joke made the adults roll their eyes.|picky quarrelsome",
      "childlike childhood",
    ),
    word(
      "petty",
      "caring too much about small, unimportant things",
      "小气的；斤斤计较的",
      "Don't be {petty}: it was only one cookie.|bossy smug | They stopped talking over a {petty} argument about a pen.|bossy naughty | Keeping score of who paid for coffee is {petty}.|bossy cheeky",
      "pretty pity",
    ),
    word(
      "picky",
      "hard to please, especially about food",
      "挑剔的；挑三拣四的",
      "He is a {picky} eater who won't touch vegetables.|bossy smug | Cats can be {picky} about their food.|bossy quarrelsome | She's {picky} about clothes and tries on everything twice.|bossy quarrelsome",
      "fussy pick",
    ),
    word(
      "vain",
      "too proud of your looks or abilities",
      "自负的；爱虚荣的",
      "He is so {vain} that he checks his hair in every window.|picky quarrelsome | The {vain} queen asked her mirror who was the most beautiful.|picky quarrelsome | She isn't {vain}: she rarely looks in the mirror.|picky quarrelsome",
      "vein proud",
    ),
    word(
      "quarrelsome",
      "often arguing or starting fights",
      "爱争吵的",
      "The {quarrelsome} neighbors argued about every fence and tree.|picky cheeky | When he's tired, he becomes {quarrelsome} and starts fights.|picky smug | The {quarrelsome} brothers couldn't play for five minutes without a fight.|picky smug",
      "quarrel troublesome",
    ),
    word(
      "bad-tempered",
      "easily made angry",
      "脾气坏的；易怒的",
      "He's always {bad-tempered} before breakfast and shouts at everyone.|picky smug | The {bad-tempered} old dog growled at visitors.|picky cheeky | She was {bad-tempered} after a long day and snapped at her friend.|picky smug",
      "even-tempered moody",
    ),
    word(
      "smug",
      "too pleased with yourself and your success",
      "沾沾自喜的；自鸣得意的",
      "He gave a {smug} smile after winning, as if he were better than us.|picky naughty | Don't look so {smug}: you only won by luck.|picky naughty | She felt {smug} because she finished first, and she told everyone.|picky bad-tempered",
      "snug proud",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Bossy* gives orders, *cheeky* is playfully rude, *naughty* behaves badly, and *childish* is silly for your age.",
        "*bossy* 爱发号施令，*cheeky* 调皮无礼，*naughty* 不守规矩，*childish* 与年龄不符地幼稚。",
      ),
      meaning: t(
        "*Petty* fusses over small things, *picky* is hard to please, *vain* loves its looks, *quarrelsome* argues, *bad-tempered* gets angry, and *smug* is too pleased.",
        "*petty* 计较小事，*picky* 难以取悦，*vain* 爱外表，*quarrelsome* 爱争吵，*bad-tempered* 易怒，*smug* 太得意。",
      ),
      spell: t(
        "*Petty* is not *pretty*; *vain* is not *vein*; *bad-tempered* keeps the hyphen.",
        "*petty* 不是 *pretty*；*vain* 不是 *vein*；*bad-tempered* 有连字符。",
      ),
    },
    notes: `
      bossy|telling everyone what to do;letting others choose;orders to a team|bossy gives orders; a bully hurts people|bossy 是爱指使人的；bully 是欺负人的人|picky=being hard to please about food isn't telling people what to do or giving orders=picky 是挑剔的;petty=caring about small things isn't telling everyone what to do=petty 是小气的;vain=letting others choose a game isn't about looks=vain 是自负的;childish=a captain giving orders isn't being silly like a young child=childish 是幼稚的|bossy and loud · don't be bossy|*boss* + *-y*|*boss* 加 *-y*
      cheeky|a tongue out at a teacher;a grin and the last cake;a monkey and sunglasses|cheeky is playfully rude; cheek is part of the face|cheeky 是调皮无礼的；cheek 是脸颊|picky=being hard to please isn't sticking your tongue out or taking cake=picky 是挑剔的;petty=a tongue out isn't fussing over small things=petty 是小气的;quarrelsome=a grin isn't starting an argument=quarrelsome 是爱争吵的;smug=a monkey stealing sunglasses isn't too pleased with its success=smug 是沾沾自喜的|a cheeky grin · cheeky monkey|*cheek* + *-y*|*cheek* 加 *-y*
      naughty|a puppy chewing shoes;no dessert;crayons on walls|naughty behaves badly; nasty is mean and unpleasant|naughty 是淘气的；nasty 是恶劣的|smug=a puppy chewing shoes isn't too pleased with itself, and no dessert isn't for smugness=smug 是沾沾自喜的;picky=twins drawing on walls aren't hard to please=picky 是挑剔的|a naughty child · naughty puppy|*naughty* has a silent gh|*naughty* 中 gh 不发音
      childish|crying over cards;grown men and a parking space;eye-rolling adults|childish is silly for your age; childlike is innocent in a nice way|childish 是幼稚的；childlike 是天真的|picky=crying over a lost game isn't being hard to please=picky 是挑剔的;bossy=grown men fighting over a parking space aren't giving orders=bossy 是爱指使人的;quarrelsome=*a quarrelsome joke* isn't what makes adults roll their eyes=quarrelsome 是爱争吵的|childish behavior · don't be childish|*child* + *-ish*|*child* 加 *-ish*
      petty|only one cookie;an argument about a pen;scores about coffee|petty fusses over small things; pretty is good-looking|petty 是小气的；pretty 是漂亮的|bossy=*don't be bossy: it was only one cookie* misses the point about small things=bossy 是爱指使人的;smug=a cookie isn't about being pleased with yourself=smug 是沾沾自喜的;naughty=*a naughty argument* isn't about a small thing=naughty 是淘气的;cheeky=keeping score of coffee isn't playfully rude=cheeky 是调皮无礼的|a petty argument · petty jealousy|*petty* is not *pretty*|*petty* 不是 *pretty*
      picky|an eater who won't touch vegetables;cats and food;trying on clothes twice|picky is hard to please; fussy is the same in British English|picky 是挑剔的；fussy 是挑剔的（英式常用）|bossy=*a bossy eater* doesn't refuse vegetables=bossy 是爱指使人的;smug=not touching vegetables isn't being pleased with yourself=smug 是沾沾自喜的;quarrelsome=cats and clothes don't start arguments=quarrelsome 是爱争吵的|a picky eater · picky about|*pick* + *-y*|*pick* 加 *-y*
      vain|hair in every window;the most beautiful in a mirror;rarely looking in a mirror|vain loves its looks; a vein carries blood|vain 是自负的；vein 是静脉|picky=checking your hair in windows is about looks, not about being hard to please=picky 是挑剔的;quarrelsome=asking a mirror about beauty isn't arguing=quarrelsome 是爱争吵的|vain about · in vain|*vain* is not *vein*|*vain* 不是 *vein*
      quarrelsome|neighbors and every fence;starting fights when tired;brothers who fight|quarrelsome starts arguments; a quarrel is an argument|quarrelsome 是爱争吵的；quarrel 是争吵|picky=being hard to please isn't arguing about fences or starting fights=picky 是挑剔的;cheeky=playful rudeness isn't arguing about every tree=cheeky 是调皮无礼的;smug=being pleased with yourself doesn't start fights=smug 是沾沾自喜的|quarrelsome neighbors · become quarrelsome|*quarrel* + *-some*|*quarrel* 加 *-some*
      bad-tempered|shouting before breakfast;a dog growling;snapping after a long day|bad-tempered gets angry easily; moody changes mood often|bad-tempered 是脾气坏的；moody 是喜怒无常的|picky=shouting at everyone isn't being hard to please=picky 是挑剔的;smug=shouting and snapping aren't being pleased with yourself=smug 是沾沾自喜的;cheeky=a growling dog isn't playfully rude=cheeky 是调皮无礼的|bad-tempered and grumpy · a bad-tempered dog|*bad* + *tempered*|*bad* 加 *tempered*
      smug|a smile after winning;winning by luck;telling everyone she finished first|smug is too pleased with yourself; snug is warm and cozy|smug 是沾沾自喜的；snug 是舒适的|picky=a winner's smile isn't hard to please=picky 是挑剔的;naughty=a winner who thinks he's better isn't behaving like a bad child=naughty 是淘气的;bad-tempered=finishing first and telling everyone isn't being angry=bad-tempered 是脾气坏的|a smug smile · look smug|*smug* is not *snug*|*smug* 不是 *snug*
    `,
  },
});

const failing = vocabularyTopic({
  id: "c1-words-bad-character-2",
  title: t("Faults of character, 2", "性格缺点（二）"),
  summary: t(
    "How people fail others: hypocritical and irresponsible; thoughtless, inconsiderate, insensitive and unkind; neglectful and scornful; a coward and a slob.",
    "人们怎样辜负他人：虚伪的和不负责任的；欠考虑的、不体谅人的、不顾及他人感受的和不友善的；疏忽的和轻蔑的；懦夫和懒汉。",
  ),
  intro: t(
    "A **hypocritical** person tells others to do what they don't do themselves. An **irresponsible** person doesn't take care of what they should. **Thoughtless** and **inconsiderate** people don't think about others, an **insensitive** remark hurts someone's feelings, and **unkind** words are cruel. A **neglectful** owner doesn't look after a pet, and a **scornful** laugh shows that you think someone is worthless. A **coward** is not brave, and a **slob** is lazy and untidy.",
    "**hypocritical**（虚伪的）人要求别人做自己都做不到的事。**irresponsible**（不负责任的）人不照管自己该照管的事。**thoughtless**（欠考虑的）和 **inconsiderate**（不体谅人的）人不为别人着想，**insensitive**（不顾及他人感受的）话会伤人，**unkind**（不友善的）话很刻薄。**neglectful**（疏忽的）主人不照顾宠物，**scornful**（轻蔑的）笑表示你认为对方一文不值。**coward**（懦夫）不勇敢，**slob**（懒汉）又懒又邋遢。",
  ),
  prerequisites: ["c1-words-bad-character-1"],
  words: [
    word(
      "hypocritical hypocrite hypocrites",
      "saying people should do something that you don't do yourself; a person who does this",
      "虚伪的；伪君子",
      "It's {hypocritical} to tell children not to shout and then shout at them.|neglectful cowardly | The {hypocritical} leader told people to save water but filled his own pool.|neglectful cowardly | It would be {hypocritical} of me to complain about noise when I play drums all night.|neglectful cowardly",
      "hypocrisy critical",
    ),
    word(
      "irresponsible",
      "not thinking about the results of what you do; not taking care of what you should",
      "不负责任的",
      "It was {irresponsible} to leave the baby alone in the bath.|hypocritical scornful | {Irresponsible} drivers who text at the wheel cause accidents.|Hypocritical Scornful | Spending all the rent money on games was {irresponsible}.|hypocritical scornful",
      "responsible unresponsive",
    ),
    word(
      "thoughtless",
      "not thinking about how your actions affect other people",
      "欠考虑的；轻率的",
      "It was {thoughtless} of him to forget her birthday.|hypocritical cowardly | A {thoughtless} comment can hurt for a long time.|hypocritical cowardly | She was {thoughtless} and played loud music while the baby slept.|hypocritical cowardly",
      "thoughtful careless",
    ),
    word(
      "neglectful",
      "not giving enough care or attention to someone or something",
      "疏忽的；不关心的",
      "The {neglectful} owner left the dog without food for days.|hypocritical scornful | Parents who never check on their children are {neglectful}.|hypocritical scornful | He was {neglectful} of his health and never saw a doctor.|hypocritical scornful",
      "neglected negligible",
    ),
    word(
      "insensitive",
      "not noticing or caring about how other people feel",
      "不顾及他人感受的；麻木的",
      "It was {insensitive} to joke about her illness.|neglectful cowardly | His {insensitive} remark about her weight made her cry.|neglectful cowardly | Don't be {insensitive}: he has just lost his pet.|neglectful cowardly",
      "sensitive senseless",
    ),
    word(
      "inconsiderate",
      "not thinking about other people's needs or feelings",
      "不体谅人的；不为他人着想的",
      "It's {inconsiderate} to park across someone's driveway.|cowardly scornful | {Inconsiderate} neighbors played loud music until three in the morning.|Cowardly Scornful | It was {inconsiderate} of you not to call when you were late.|cowardly scornful",
      "considerate inconsistent",
    ),
    word(
      "unkind unkindness",
      "not kind, rather cruel",
      "不友善的；刻薄的",
      "It's {unkind} to laugh at someone who has fallen.|irresponsible neglectful | She said something {unkind} about his drawing, and he cried.|irresponsible neglectful | The bully's {unkind} words stayed with her for years.|irresponsible neglectful",
      "unkindly mean",
    ),
    word(
      "coward cowards",
      "a person who is not brave",
      "懦夫；胆小鬼",
      "He's a {coward}: he ran away and left his friend in trouble.|slob hypocrite | Only a {coward} picks on someone smaller.|slob hypocrite | Don't call him a {coward}: he was brave to say no.|slob hypocrite",
      "cowardly cow",
    ),
    word(
      "slob slobs",
      "a lazy, untidy person",
      "懒汉；邋遢鬼",
      "He's such a {slob}: dirty plates everywhere and clothes on the floor.|coward hypocrite | On Sundays I'm a {slob} and stay in my pajamas all day.|coward hypocrite | Their room is a mess because they are both {slobs}.|cowards hypocrites",
      "snob sloth",
    ),
    word(
      "scornful scorn",
      "showing that you think someone or something is worthless; that feeling",
      "轻蔑的；鄙视",
      "She gave a {scornful} laugh at my cheap shoes.|neglectful irresponsible | He was {scornful} of anyone who couldn't speak French.|neglectful irresponsible | The critic was {scornful} of the film and called it rubbish.|neglectful irresponsible",
      "scorn scary",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Hypocritical* doesn't do what it tells others; *irresponsible* doesn't take care; *thoughtless* and *inconsiderate* don't think of others; *insensitive* hurts feelings; *unkind* is cruel.",
        "*hypocritical* 说一套做一套；*irresponsible* 不负责任；*thoughtless* 和 *inconsiderate* 不为别人着想；*insensitive* 伤人感情；*unkind* 刻薄。",
      ),
      meaning: t(
        "*Neglectful* doesn't look after, *scornful* looks down on, a *coward* isn't brave, and a *slob* is lazy and untidy.",
        "*neglectful* 不照顾，*scornful* 瞧不起，*coward* 不勇敢，*slob* 又懒又邋遢。",
      ),
      spell: t(
        "*Hypocritical* is hip · uh · KRIT · ih · kul; *irresponsible* has a double r and ends in *-ible*; *inconsiderate* starts with *in-*.",
        "*hypocritical* 读 hip · uh · KRIT · ih · kul；*irresponsible* 有两个 r，以 *-ible* 结尾；*inconsiderate* 以 *in-* 开头。",
      ),
    },
    notes: `
      hypocritical|telling children not to shout;saving water but a full pool;complaining while playing drums|hypocritical says one thing and does another; critical finds fault|hypocritical 是虚伪的；critical 是挑剔的|neglectful=shouting after saying not to shout isn't failing to look after someone=neglectful 是疏忽的;cowardly=a leader filling his pool isn't afraid, and playing drums isn't a lack of courage=cowardly 是胆小的|it's hypocritical to · a hypocrite|*hypocrite* gives *hypocritical*|*hypocrite* 派生 *hypocritical*
      irresponsible|a baby alone in a bath;texting at the wheel;rent spent on games|irresponsible doesn't take care; responsible does|irresponsible 是不负责任的；responsible 是负责任的|hypocritical=leaving a baby alone isn't telling others to do what you don't=hypocritical 是虚伪的;scornful/Scornful=texting drivers and spending the rent don't look down on anyone=scornful 是轻蔑的|irresponsible behavior · grossly irresponsible|*ir-* + *responsible*, double r|*ir-* 加 *responsible*，两个 r
      thoughtless|a forgotten birthday;a comment that hurts;loud music while a baby sleeps|thoughtless doesn't think of others; thoughtful does|thoughtless 是欠考虑的；thoughtful 是体贴的|hypocritical=forgetting a birthday isn't saying one thing and doing another=hypocritical 是虚伪的;cowardly=a hurtful comment and loud music aren't a lack of courage=cowardly 是胆小的|a thoughtless comment · thoughtless of him|*thought* + *-less*|*thought* 加 *-less*
      neglectful|a dog without food;parents who never check;health without a doctor|neglectful fails to look after; neglected is what gets no care|neglectful 是疏忽的；neglected 是被忽视的|hypocritical=leaving a dog without food isn't saying one thing and doing another=hypocritical 是虚伪的;scornful=not seeing a doctor isn't looking down on anyone=scornful 是轻蔑的|neglectful parents · neglectful of|*neglect* + *-ful*|*neglect* 加 *-ful*
      insensitive|joking about illness;a remark about weight;a lost pet|insensitive doesn't notice feelings; sensitive does|insensitive 是不顾及他人感受的；sensitive 是敏感的|neglectful=joking about illness isn't failing to look after someone=neglectful 是疏忽的;cowardly=a hurtful remark isn't a lack of courage=cowardly 是胆小的|an insensitive remark · insensitive to|*in-* + *sensitive*|*in-* 加 *sensitive*
      inconsiderate|parking across a driveway;loud music at three in the morning;not calling when late|inconsiderate ignores others' needs; inconsistent changes all the time|inconsiderate 是不体谅人的；inconsistent 是不一致的|cowardly/Cowardly=parking badly and loud music aren't a lack of courage=cowardly 是胆小的;scornful/Scornful=not calling isn't looking down on someone=scornful 是轻蔑的|inconsiderate of you · inconsiderate neighbors|*in-* + *considerate*|*in-* 加 *considerate*
      unkind|laughing at someone who fell;a comment on a drawing;a bully's words|unkind is cruel; mean is unkind and selfish|unkind 是不友善的；mean 是刻薄的|irresponsible=laughing at someone isn't failing to take care of a duty=irresponsible 是不负责任的;neglectful=a bully's words aren't a failure to look after someone=neglectful 是疏忽的|unkind words · unkind to|*un-* + *kind*|*un-* 加 *kind*
      coward|running away from a friend in trouble;picking on someone smaller;brave to say no|a coward isn't brave; cowardly is the adjective|coward 是懦夫；cowardly 是形容词|slob=a lazy, untidy person doesn't run away from danger=slob 是懒汉;hypocrite=running away isn't saying one thing and doing another=hypocrite 是伪君子|a coward · call someone a coward|*coward* gives *cowardly*|*coward* 派生 *cowardly*
      slob|dirty plates and clothes;pajamas all day;a messy room|a slob is lazy and untidy; a snob looks down on people|slob 是懒汉；snob 是势利小人|coward/cowards=dirty plates and pajamas aren't about being afraid=coward 是懦夫;hypocrite/hypocrites=a messy room isn't about saying one thing and doing another=hypocrite 是伪君子|a lazy slob · such a slob|*slob* is not *snob*|*slob* 不是 *snob*
      scornful|laughing at cheap shoes;anyone who couldn't speak French;a film called rubbish|scornful looks down on; scorn is the feeling|scornful 是轻蔑的；scorn 是名词|neglectful=laughing at shoes isn't failing to look after something=neglectful 是疏忽的;irresponsible=calling a film rubbish isn't failing a duty=irresponsible 是不负责任的|scornful of · a scornful laugh|*scorn* + *-ful*|*scorn* 加 *-ful*
    `,
  },
});

/** topics are the word topics of faults of character. */
export const topics: readonly TopicDef[] = [small, failing].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [small, failing].map((v) => v.batch);
