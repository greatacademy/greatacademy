// C2 words of praise and blame: speaking against, forbidding, flattering and giving in, and the words of standing,
// showing off and strong feelings against others (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const speakingFor = vocabularyTopic({
  id: "c2-words-praise-and-blame-1",
  title: t("Praise and blame, 1", "褒与贬（一）"),
  summary: t(
    "Speaking for and against: deprecate, revile, proscribe, solicit, patronize, ingratiate, offend, excel, indulge and wrangle.",
    "褒扬与批评：贬低、辱骂、禁止、征求、居高临下地对待、讨好、冒犯、擅长、纵容和争吵。",
  ),
  intro: t(
    "To **deprecate** something is to say it has little value, and to **revile** someone is to attack them with angry words. To **proscribe** is to forbid by law. To **solicit** is to ask for something, such as help or opinions. To **patronize** someone is to treat them as if they were less clever than you, and to **ingratiate** yourself is to try to make someone like you, often by flattery. To **offend** is to upset someone by being rude. To **excel** is to be very good at something. To **indulge** is to let yourself or others have what is wanted, and to **wrangle** is to argue for a long time.",
    "**deprecate**（贬低）某物是说它没什么价值；**revile**（辱骂）某人是用愤怒的言语攻击他。**proscribe**（禁止）是依法禁止。**solicit**（征求）是请求某物，比如帮助或意见。**patronize**（居高临下地对待）某人是把他当成不如你聪明的人；**ingratiate**（讨好）自己是想方设法让别人喜欢你，常靠奉承。**offend**（冒犯）是因无礼而惹人不快。**excel**（擅长）是在某方面非常出色。**indulge**（纵容、沉溺）是让自己或他人得到想要的东西；**wrangle**（争吵）是长时间争论。",
  ),
  prerequisites: ["c1-words-agreeing-and-objecting-1"],
  words: [
    word(
      "deprecate deprecates deprecated deprecating",
      "to say that something has little value; to disapprove of",
      "贬低；不赞成",
      "She tends to {deprecate} her own talent, saying anyone could paint like her.|excel solicit | The report {deprecates} the use of plastic bags.|excels solicits | He spoke in a self-{deprecating} way about his poor cooking.|excelling soliciting",
      "excel solicit",
    ),
    word(
      "revile reviles reviled reviling",
      "to criticize someone in a very angry and hateful way",
      "辱骂；痛斥",
      "The cruel king was {reviled} by his people.|solicited excelled | Critics {reviled} the film, but audiences loved it.|solicited indulged | It is easy to {revile} people you have never met.|excel solicit",
      "solicit excel",
    ),
    word(
      "proscribe proscribes proscribed proscribing proscription",
      "to forbid something officially, by law",
      "（正式）禁止",
      "The law {proscribes} fishing in the river during spring.|solicits indulges | Smoking is {proscribed} in all public buildings.|solicited indulged | The old rules {proscribed} girls from playing football.|solicited excelled",
      "solicit indulge",
    ),
    word(
      "solicit solicits solicited soliciting",
      "to ask someone for something, such as money, help or opinions",
      "征求；请求",
      "The museum is {soliciting} ideas for its new exhibition.|reviling proscribing | The charity {solicits} money from local businesses.|reviles proscribes | The teacher {solicited} the students' views on homework.|reviled proscribed",
      "revile proscribe",
    ),
    word(
      "patronize patronizes patronized patronizing patronise",
      "to speak to someone as if they were less clever or important than you",
      "以恩人自居地对待；屈尊俯就",
      "Don't {patronize} me; I know how to boil an egg!|excel indulge | She hated the way the salesman {patronized} her, explaining everything twice.|excelled indulged | His {patronizing} smile made her feel like a child.|excelling indulging",
      "excel indulge",
    ),
    word(
      "ingratiate ingratiates ingratiated ingratiating",
      "to try hard to make someone like you, often by praising them",
      "讨好；巴结",
      "He tried to {ingratiate} himself with the new boss by laughing at all her jokes.|excel offend | The puppy's {ingratiating} eyes won everyone over.|offending excelling | She {ingratiated} herself with the neighbors by baking them bread.|excelled offended",
      "excel offend",
    ),
    word(
      "offend offends offended offending",
      "to upset someone, especially by being rude or showing no respect",
      "冒犯；得罪",
      "I'm sorry if my joke {offended} you.|excelled indulged | Shouting during the ceremony would {offend} the family.|excel solicit | She was {offended} that nobody asked her opinion.|excelled indulged",
      "excel indulge",
    ),
    word(
      "excel excels excelled excelling",
      "to be extremely good at something",
      "擅长；胜过",
      "He {excels} at mathematics and wants to be an engineer.|offends revisits | She {excelled} in every sport she tried.|offended indulged | The team {excelled} itself and won the final.|offended reviled",
      "offend indulge",
    ),
    word(
      "indulge indulges indulged indulging indulgence",
      "to let yourself or someone else have or do what is wanted, especially too much",
      "纵容；沉溺；满足",
      "On her birthday she {indulged} in a huge slice of cake.|offended excelled | Grandparents often {indulge} their grandchildren with sweets.|offend proscribe | Reading in the bath is my favorite {indulgence}.|proscription offense",
      "offend excel",
    ),
    word(
      "wrangle wrangles wrangled wrangling",
      "to argue in a long, noisy and complicated way",
      "争吵；争论不休",
      "The two neighbors {wrangled} for years over the fence.|excelled indulged | After much {wrangling}, they agreed on a price.|excelling indulging | The brothers {wrangle} over who sits in the front seat.|excel indulge",
      "excel indulge",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *excel at* a subject; you *ingratiate yourself with* a boss; you *indulge in* cake; you *solicit* ideas; neighbors *wrangle over* a fence; the law *proscribes* fishing.",
        "*excel at* 某科；*ingratiate yourself with* 上司；*indulge in* 蛋糕；*solicit* 意见；邻居 *wrangle over* 篱笆；法律 *proscribe* 捕鱼。",
      ),
      meaning: t(
        "To *deprecate* is to say something is worth little; to *revile* is to attack hatefully; to *patronize* is to talk down to; to *offend* is to upset by rudeness.",
        "*deprecate* 是贬低；*revile* 是痛斥；*patronize* 是居高临下；*offend* 是冒犯。",
      ),
      spell: t(
        "*Proscribe* forbids, while *prescribe* orders a medicine; *excel* doubles its l: *excelled*; *patronize* is *patronise* in British spelling.",
        "*proscribe* 是禁止，*prescribe* 是开药方；*excel* 双写 l：*excelled*；*patronize* 英式拼作 *patronise*。",
      ),
    },
    notes: `
      deprecate|her own talent;plastic bags;his poor cooking|to deprecate is to say something is worth little; to depreciate is to lose value|deprecate 是贬低；depreciate 是贬值|excel/excels/excelling=to excel is to be very good, not to run down=excel 是擅长;solicit/solicits/soliciting=to solicit is to ask for, not to run down=solicit 是征求|self-deprecating humor · deprecate the use of|*deprecate*, not *depreciate*|不要与 *depreciate* 混淆
      revile|a cruel king;a film critics hated;people never met|to revile is to attack with hateful words; to criticize can be mild|revile 是痛斥；criticize 是批评|solicited/solicit=to solicit is to ask for, not to attack=solicit 是征求;excelled/excel=to excel is to be very good, not to attack=excel 是擅长;indulged=to indulge is to give what is wanted, not to attack=indulge 是纵容|reviled by many · widely reviled|*re-* + *vile*|*re-* 加 *vile*
      proscribe|spring fishing;smoking in public buildings;girls and football|to proscribe is to forbid; to prescribe is to order or advise|proscribe 是禁止；prescribe 是开处方|solicits/solicited=to solicit is to ask for, not to forbid=solicit 是征求;indulges/indulged=to indulge is to allow, the opposite of forbid=indulge 是纵容;excelled=to excel is to be very good, not to forbid=excel 是擅长|proscribe by law · a proscription on|*pro-* + *scribe*, not *pre-*|是 *pro-*，不是 *pre-*
      solicit|ideas for an exhibition;money from businesses;views on homework|to solicit is to ask for formally; to demand is to ask firmly|solicit 是征求；demand 是要求|reviling/reviles/reviled=to revile is to attack, not to ask for=revile 是痛斥;proscribing/proscribes/proscribed=to proscribe is to forbid, not to ask for=proscribe 是禁止|solicit opinions · solicit donations|*solicit*, as in *solicitor*|与 *solicitor* 同源
      patronize|boiling an egg;a salesman explaining twice;a smile that makes you feel a child|to patronize is to talk down to; to insult is to be openly rude|patronize 是居高临下；insult 是侮辱|excel/excelled/excelling=to excel is to be very good, not to talk down=excel 是擅长;indulge/indulged/indulging=to indulge is to give what is wanted, not to talk down=indulge 是纵容|a patronizing tone · don't patronize me|also *patronise*|也拼作 *patronise*
      ingratiate|laughing at a boss's jokes;a puppy's eyes;baking bread for neighbors|to ingratiate yourself is to win favor, often falsely; to befriend is simply to make a friend|ingratiate 是讨好；befriend 是结交|excel/excelling/excelled=to excel is to be very good, not to win favor=excel 是擅长;offend/offending/offended=to offend is to upset, the opposite of win favor=offend 是冒犯|ingratiate yourself with · an ingratiating smile|*in-* + *grati-*, as in *gratitude*|与 *gratitude* 同源
      offend|a joke;shouting at a ceremony;nobody asked her opinion|to offend is to upset by rudeness; to hurt is to cause pain|offend 是冒犯；hurt 是伤害|excelled/excel=to excel is to be very good, not to upset=excel 是擅长;indulged=to indulge is to give what is wanted, not to upset=indulge 是纵容;solicit=to solicit is to ask for, not to upset=solicit 是征求|offend someone · be offended by|*of-* + *fend*|*of-* 加 *fend*
      excel|mathematics and engineering;every sport;winning the final|to excel is to be very good; to improve is to get better|excel 是擅长；improve 是进步|offends/offended=to offend is to upset, not to be very good=offend 是冒犯;revisits=to revisit is to go back to, not to be very good=revisit 是重访;indulged=to indulge is to give what is wanted, not to be good=indulge 是纵容;reviled=to revile is to attack, not to be very good=revile 是痛斥|excel at · excel in|double l in *excelled*|*excelled* 中 l 双写
      indulge|cake on a birthday;grandparents and sweets;reading in the bath|to indulge is to allow pleasure; to spoil is to indulge so much it harms|indulge 是纵容；spoil 是宠坏|offended/offend=to offend is to upset, not to allow pleasure=offend 是冒犯;excelled=to excel is to be very good, not to allow pleasure=excel 是擅长;proscribe=to proscribe is to forbid, the opposite of allow=proscribe 是禁止;proscription=a proscription is a ban, not a pleasure=proscription 是禁令;offense=an offense is a wrong act, not a pleasure=offense 是冒犯|indulge in · a small indulgence|*indul-* + *-ge*|以 *-ge* 结尾
      wrangle|neighbors over a fence;agreeing a price;the front seat|to wrangle is to argue long and noisily; to quarrel is to argue angrily|wrangle 是争吵不休；quarrel 是吵架|excelled/excelling/excel=to excel is to be very good, not to argue=excel 是擅长;indulged/indulging/indulge=to indulge is to give what is wanted, not to argue=indulge 是纵容|wrangle over · legal wrangling|silent w: *wrangle*|w 不发音
    `,
  },
});

const standingAndScorn = vocabularyTopic({
  id: "c2-words-praise-and-blame-2",
  title: t("Praise and blame, 2", "褒与贬（二）"),
  summary: t(
    "Standing, showing off and strong feelings: repute, affectation, self-aggrandizement, snobbery, an indiscretion, spite, revenge, revulsion, consternation and a furor.",
    "名声、炫耀与强烈情绪：名声、做作、自我吹嘘、势利、言行失检、恶意、报复、厌恶、惊愕和轰动。",
  ),
  intro: t(
    "**Repute** is the opinion people have of someone; a doctor of good repute is trusted. An **affectation** is a way of speaking or acting that is not natural, done to impress. **Self-aggrandizement** is making yourself seem more important than you are, and **snobbery** is looking down on people of lower class or taste. An **indiscretion** is a careless act or remark that reveals something private. **Spite** is the wish to hurt someone, and **revenge** is hurting someone because they hurt you. **Revulsion** is a strong feeling of disgust, **consternation** is shocked worry, and a **furor** is a great public outburst of anger or excitement.",
    "**repute**（名声）是人们对某人的看法；名声好的医生受人信任。**affectation**（做作）是为了给人留下印象而采取的不自然的言谈举止。**self-aggrandizement**（自我吹嘘）是让自己显得比实际更重要；**snobbery**（势利）是看不起出身或品味较低的人。**indiscretion**（言行失检）是泄露隐私的轻率行为或话语。**spite**（恶意）是想伤害他人的念头；**revenge**（报复）是因别人伤害了你而伤害他。**revulsion**（厌恶）是强烈的反感；**consternation**（惊愕）是震惊的担忧；**furor**（轰动、狂怒）是公众爆发的强烈愤怒或兴奋。",
  ),
  prerequisites: ["c2-words-praise-and-blame-1", "c1-words-anger-and-contempt-2"],
  words: [
    word(
      "repute",
      "the opinion that people generally have of someone or something",
      "名声；名誉",
      "She is a doctor of good {repute}, trusted by the whole town.|spite revulsion | The hotel was of such ill {repute} that no one stayed there.|spite revulsion | He is a scientist of international {repute}.|spite snobbery",
      "spite snobbery",
    ),
    word(
      "affectation affectations",
      "a way of speaking or behaving that is not natural, put on to impress",
      "做作；矫揉造作",
      "His French accent was an {affectation}; he had never been to France.|indiscretion revulsion | She wore glasses as an {affectation}, though her eyes were perfect.|indiscretion consternation | Without any {affectation}, the old farmer spoke plainly.|indiscretion revulsion",
      "indiscretion revulsion",
    ),
    word(
      "self-aggrandizement self-aggrandisement",
      "the act of making yourself seem more important or powerful than you are",
      "自我吹嘘；自我膨胀",
      "His speech was pure {self-aggrandizement}, all about his own success.|consternation revulsion | The statue of the leader was an act of {self-aggrandizement}.|consternation indiscretion | Good leaders serve others, without {self-aggrandizement}.|consternation revulsion",
      "consternation revulsion",
    ),
    word(
      "snobbery",
      "the attitude of looking down on people of a lower class or with less refined taste",
      "势利；自命不凡",
      "Refusing to eat in cheap cafés is plain {snobbery}.|repute revenge | There was a lot of {snobbery} about which school you went to.|repute revenge | He laughed at the {snobbery} of people who only drank expensive tea.|repute revenge",
      "repute revenge",
    ),
    word(
      "indiscretion indiscretions",
      "a careless act or remark, especially one that reveals something private",
      "轻率；言行失检",
      "In a moment of {indiscretion}, he told the reporter the secret plan.|affectation consternation | Her one {indiscretion} was to read her sister's diary.|affectation revulsion | Youthful {indiscretions} should not follow you forever.|affectations revulsions",
      "affectation consternation",
    ),
    word(
      "spite spiteful",
      "a wish to hurt, annoy or upset someone",
      "恶意；怨恨",
      "She broke his pencil out of {spite}.|repute furor | It was pure {spite} that made him tell the teacher.|repute snobbery | We went on the trip in {spite} of the rain.|repute furor",
      "repute furor",
      "revenge",
    ),
    word(
      "revenge",
      "the act of hurting someone because they have hurt you",
      "报复；复仇",
      "The story is about a prince who seeks {revenge} for his father's death.|repute snobbery | They got their {revenge} by winning the next match 5-0.|repute snobbery | {Revenge} rarely makes anyone happy in the end.|Repute Snobbery",
      "repute snobbery",
      "spite",
    ),
    word(
      "revulsion",
      "a sudden strong feeling of disgust",
      "厌恶；强烈反感",
      "She turned away in {revulsion} from the rotten meat.|repute affectation | The cruel pictures filled him with {revulsion}.|repute affectation | Many people feel {revulsion} at the sight of snakes.|repute affectation",
      "repute affectation",
    ),
    word(
      "consternation",
      "a feeling of shock and worry",
      "惊愕；惊恐",
      "To our {consternation}, the bridge had been washed away.|affectation repute | The sudden news caused {consternation} in the office.|affectation repute | She looked at the empty bank account in {consternation}.|affectation repute",
      "affectation repute",
    ),
    word(
      "furor furore",
      "a sudden public outburst of anger or excitement",
      "轰动；狂怒",
      "The new law caused a {furor} among farmers.|repute snobbery | The painting created a {furor} when it was first shown.|repute snobbery | The {furor} over the referee's decision lasted for weeks.|repute snobbery",
      "repute snobbery",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A doctor is *of good repute*; you act *out of spite*; you *seek revenge*; you turn away *in revulsion*; *to our consternation*, the bridge was gone; a law *causes a furor*.",
        "医生 *of good repute*；*out of spite* 行事；*seek revenge*；*in revulsion* 转身；*to our consternation* 桥没了；法律 *causes a furor*。",
      ),
      meaning: t(
        "An *affectation* is put on to impress; *self-aggrandizement* makes oneself seem greater; *snobbery* looks down on others; an *indiscretion* reveals what should stay private.",
        "*affectation* 是做作；*self-aggrandizement* 是自我吹嘘；*snobbery* 是势利；*indiscretion* 是泄露隐私的轻率之举。",
      ),
      spell: t(
        "*Furor* is *furore* in British spelling; *self-aggrandizement* has a hyphen and a double g; *in spite of* is three words.",
        "*furor* 英式拼作 *furore*；*self-aggrandizement* 带连字符，g 双写；*in spite of* 是三个词。",
      ),
    },
    notes: `
      repute|a trusted doctor;a hotel no one stayed at;an international scientist|repute is the opinion held of someone; fame is being widely known|repute 是名声；fame 是名气|spite=spite is a wish to hurt, not an opinion others hold=spite 是恶意;revulsion=revulsion is disgust, not standing=revulsion 是厌恶;snobbery=snobbery is looking down on others, not standing=snobbery 是势利|of good repute · ill repute|*re-* + *pute*, as in *reputation*|与 *reputation* 同源
      affectation|a French accent;glasses on perfect eyes;a plain-speaking farmer|an affectation is put on to impress; a habit is done without thinking|affectation 是做作；habit 是习惯|indiscretion=an indiscretion is a careless remark, not a put-on manner=indiscretion 是言行失检;revulsion=revulsion is disgust, not a manner=revulsion 是厌恶;consternation=consternation is shocked worry, not a manner=consternation 是惊愕|a mere affectation · without affectation|*affect* + *-ation*|*affect* 加 *-ation*
      self-aggrandizement|a speech about success;a leader's statue;serving others|self-aggrandizement makes oneself seem greater; ambition is the wish to succeed|self-aggrandizement 是自我吹嘘；ambition 是抱负|consternation=consternation is shocked worry, not boasting=consternation 是惊愕;revulsion=revulsion is disgust, not boasting=revulsion 是厌恶;indiscretion=an indiscretion is a careless remark, not boasting=indiscretion 是言行失检|pure self-aggrandizement · an act of self-aggrandizement|hyphen, double g|带连字符，两个 g
      snobbery|cheap cafés;which school;expensive tea|snobbery looks down on others; pride is a sense of one's own worth|snobbery 是势利；pride 是自豪|repute=repute is standing, not looking down on others=repute 是名声;revenge=revenge is hurting back, not looking down=revenge 是报复|plain snobbery · intellectual snobbery|double b: *snob-bery*|两个 b
      indiscretion|a secret plan told to a reporter;a sister's diary;youthful ones|an indiscretion reveals what is private; a mistake is any wrong act|indiscretion 是言行失检；mistake 是错误|affectation/affectations=an affectation is a put-on manner, not a careless remark=affectation 是做作;consternation=consternation is shocked worry, not a careless act=consternation 是惊愕;revulsion/revulsions=revulsion is disgust, not a careless act=revulsion 是厌恶|a moment of indiscretion · youthful indiscretions|*in-* + *discretion*|*in-* 加 *discretion*
      spite|a broken pencil;telling the teacher;in spite of rain|spite is a wish to hurt; revenge is hurting back|spite 是恶意；revenge 是报复|repute=repute is standing, not a wish to hurt=repute 是名声;furor=a furor is a public outburst, not a private wish to hurt=furor 是轰动;snobbery=snobbery is looking down, not a wish to hurt=snobbery 是势利|out of spite · in spite of|*in spite of* means despite|*in spite of* 意为尽管
      revenge|a prince and his father;winning 5-0;rarely happy|revenge is hurting back; justice is fair punishment|revenge 是报复；justice 是正义|repute/Repute=repute is standing, not hurting back=repute 是名声;snobbery/Snobbery=snobbery is looking down, not hurting back=snobbery 是势利|seek revenge · get your revenge|*re-* + *venge*, as in *avenge*|与 *avenge* 同源
      revulsion|rotten meat;cruel pictures;snakes|revulsion is strong disgust; dislike is mild|revulsion 是强烈厌恶；dislike 是不喜欢|repute=repute is standing, not disgust=repute 是名声;affectation=an affectation is a put-on manner, not disgust=affectation 是做作|in revulsion · a feeling of revulsion|*re-* + *vulsion*|*re-* 加 *vulsion*
      consternation|a washed-away bridge;sudden news in an office;an empty bank account|consternation is shocked worry; confusion is not understanding|consternation 是惊愕；confusion 是困惑|affectation=an affectation is a put-on manner, not shock=affectation 是做作;repute=repute is standing, not shock=repute 是名声|to our consternation · cause consternation|*con-* + *sternation*|*con-* 加 *sternation*
      furor|a law and farmers;a painting first shown;a referee's decision|a furor is a public outburst; a fuss is a smaller show of worry|furor 是轰动；fuss 是小题大做|repute=repute is standing, not an outburst=repute 是名声;snobbery=snobbery is looking down, not an outburst=snobbery 是势利|cause a furor · the furor over|also *furore*|也拼作 *furore*
    `,
  },
});

/** topics are the word topics of praise and blame. */
export const topics: readonly TopicDef[] = [speakingFor, standingAndScorn].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [speakingFor, standingAndScorn].map((v) => v.batch);
