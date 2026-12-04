// C1 words of speaking and manner: ways of saying things, and how people behave when they talk
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const ways = vocabularyTopic({
  id: "c1-words-speaking-and-manner-1",
  title: t("Speaking and Manner, 1", "说话与方式（一）"),
  summary: t(
    "Ways of saying things: to interject, blurt, preach, profess and woo; interjections, flattery, sarcasm, irony and eloquence.",
    "说话的方式：插话、脱口而出、说教、声称和争取；感叹词、奉承、讽刺、反讽和口才。",
  ),
  intro: t(
    "We say things in many ways. To **interject** is to break in with a remark, and an **interjection** is a word like *Oh!* To **blurt** something out is to say it suddenly without thinking. To **preach** is to tell people how to behave, to **profess** is to claim, and to **woo** is to try to win someone's support. **Flattery** is praise that is too much to be sincere. **Sarcasm** says the opposite of what you mean in order to mock, and **irony** is a gap between what is said and what is meant, or between what is expected and what happens. **Eloquence** is the gift of speaking well.",
    "我们说话的方式很多。**interject**（插话）是插进一句话，**interjection**（感叹词）是 *Oh!* 这样的词。**blurt** out 是不假思索地脱口而出。**preach**（说教）是告诉别人该怎样做，**profess**（声称）是自称，**woo**（争取）是设法赢得支持。**flattery**（奉承）是过分而不真诚的赞美。**sarcasm**（讽刺挖苦）说反话来嘲弄，**irony**（反讽）是说的与想的、或预期的与发生的之间的反差。**eloquence**（口才）是善于言辞的天赋。",
  ),
  prerequisites: ["c1-words-texts-and-publishing-2", "b2-words-tone"],
  words: [
    word(
      "interject interjects interjected interjecting",
      "to say something that interrupts someone who is speaking",
      "插话；插嘴",
      "*But that's not fair!* she {interjected} before he could finish.|preached professed | May I {interject} a quick point here?|woo profess | He {interjected} a joke into the serious discussion.|wooed professed",
      "blurt interrupt",
    ),
    word(
      "blurt blurts blurted blurting",
      'to say something suddenly and without thinking, usually with "out"',
      "脱口而出",
      "He {blurted} out the secret before he could stop himself.|wooed professed | Don't just {blurt} out the answer; put your hand up.|woo preach | She {blurted} out *I'm sorry!* and ran from the room.|wooed preached",
      "interject profess",
    ),
    word(
      "preach preaches preached preaching",
      "to give a religious talk; to tell others how they should behave, often in an annoying way",
      "布道；说教",
      "The coach {preaches} hard work and patience to every player.|blurts interjects | Don't {preach} at me: I know I was wrong.|woo profess | Practice what you {preach}: if you tell us to be on time, be on time yourself.|woo blurt",
      "profess teach",
    ),
    word(
      "profess professes professed professing",
      "to claim that something is true, often when it is not; to state a feeling or belief openly",
      "声称；公开表明",
      "He {professes} to love jazz, but he never listens to it.|preaches woos | She {professed} her surprise at winning.|wooed preached | The new students {professed} no knowledge of the old rules.|wooed blurted",
      "preach confess",
    ),
    word(
      "woo woos wooed wooing",
      "to try to get the support of people, such as customers or voters",
      "争取；招揽",
      "The shop gave away free gifts to {woo} new customers.|preach interject | Cities try to {woo} tourists with festivals.|profess blurt | The team {wooed} the young player with the promise of a starting place.|professed preached",
      "win attract",
    ),
    word(
      "interjection interjections",
      "a word or phrase such as Oh! or Wow! that expresses a sudden feeling; a remark that interrupts",
      "感叹词；插话",
      "*Oh!*, *Wow!* and *Ouch!* are {interjections}.|sarcasm irony | An {interjection} expresses a sudden feeling.|eloquence irony | His {interjection} broke the silence: *Hey!*|flattery eloquence",
      "conjunction exclamation",
    ),
    word(
      "flattery",
      "praise that is too much or not sincere, often to get something",
      "奉承；恭维",
      "{Flattery} like *you're the smartest person here* is not always sincere.|Irony Interjection | Don't be fooled by {flattery}; ask what he really wants.|interjection irony | Imitation is the sincerest form of {flattery}.|sarcasm irony",
      "praise compliment",
    ),
    word(
      "sarcasm",
      "saying the opposite of what you mean in order to mock or criticize",
      "讽刺；挖苦",
      "*Oh, great, more rain*, he said with {sarcasm}.|flattery eloquence | Her {sarcasm} hurt: she said *Well done* when I failed.|eloquence flattery | Some readers miss the {sarcasm} in the writer's praise.|eloquence interjection",
      "irony humor",
    ),
    word(
      "irony ironies",
      "a difference between what is said and what is meant, or between what is expected and what happens",
      "反讽；讽刺意味",
      "The {irony} is that the fire station burned down.|flattery eloquence | With gentle {irony}, the writer calls the messy room *tidy*.|flattery interjection | There is a sad {irony} in a doctor who never looks after his own health.|flattery eloquence",
      "sarcasm humor",
    ),
    word(
      "eloquence",
      "the ability to speak or write well and persuasively",
      "口才；雄辩",
      "The speaker's {eloquence} moved the whole audience.|sarcasm interjection | She argued with such {eloquence} that everyone agreed.|irony interjection | {Eloquence} is the gift of speaking well and persuading others.|Sarcasm Irony",
      "fluency flattery",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *interject* is to break in, to *blurt* is to say without thinking, to *preach* is to tell others how to behave, to *profess* is to claim, and to *woo* is to try to win support.",
        "*interject* 是插话，*blurt* 是脱口而出，*preach* 是说教，*profess* 是声称，*woo* 是争取支持。",
      ),
      meaning: t(
        "An *interjection* is a word like *Oh!*; *flattery* is insincere praise; *sarcasm* mocks by saying the opposite; *irony* is a gap between words and meaning or between hopes and events; *eloquence* is speaking well.",
        "*interjection* 是 *Oh!* 这样的词；*flattery* 是不真诚的赞美；*sarcasm* 用反话嘲弄；*irony* 是言与意或期望与结果之间的反差；*eloquence* 是口才。",
      ),
      spell: t(
        "*Blurt* is almost always *blurt out*; *eloquence* ends *-ence*; *woo* has double o.",
        "*blurt* 几乎总是 *blurt out*；*eloquence* 以 *-ence* 结尾；*woo* 有两个 o。",
      ),
    },
    notes: `
      interject|but that's not fair;a quick point;a joke in a serious discussion|to interject is to break in with a remark; to interrupt is to stop someone, with or without words|interject 是插话；interrupt 是打断|preached=preaching tells people how to behave, it isn't a sudden *that's not fair*=preach 是说教;professed=professing claims a belief, it isn't breaking in=profess 是声称;woo=you woo people, not a point=woo 是争取;profess=*may I profess a quick point* isn't English=profess 是声称;wooed=you can't woo a joke into a discussion=woo 是争取|interject a remark · if I may interject|*inter-* means between: words thrown between|*inter-* 意为之间
      blurt|a secret out;the answer out;I'm sorry out|to blurt out is to say suddenly without thinking; to whisper is to say quietly|blurt 是脱口而出；whisper 是耳语|wooed/woo=you woo people, not a secret or an answer=woo 是争取;professed=professing is a deliberate claim, not saying without thinking=profess 是声称;preach/preached=*preach out the answer* isn't English=preach 是说教|blurt out · blurt out the truth|*blurt* almost always takes *out*|*blurt* 几乎总带 *out*
      preach|hard work and patience;don't lecture me;practice what you say|to preach is to tell others how to behave; to teach is to help them learn|preach 是说教；teach 是教|blurts=you blurt out words, not hard work=blurt 是脱口而出;interjects=you interject a remark into talk, not hard work to players=interject 是插话;woo=*don't woo at me* isn't English=woo 是争取;profess=to profess is to claim a belief, not to lecture someone=profess 是声称;blurt=the saying is *practice what you preach*=blurt 是脱口而出|preach at someone · practice what you preach|*preach* also means to give a religious talk|*preach* 也指布道
      profess|loving jazz but never listening;surprise at winning;no knowledge of the rules|to profess is to claim, sometimes falsely; to confess is to admit something wrong|profess 是声称；confess 是承认|preaches=*preaches to love jazz* isn't English=preach 是说教;woos/wooed=you woo people, not a feeling or a love of jazz=woo 是争取;preached=you don't preach your own surprise=preach 是说教;blurted=*blurted no knowledge* isn't English, and blurt takes *out*=blurt 是脱口而出|profess to be · professed interest|*profess* gives *profession* and *professor*|*profess* 派生 *profession*、*professor*
      woo|free gifts for customers;tourists and festivals;a young player|to woo is to try to win support; to force is to make someone do something|woo 是争取；force 是强迫|preach=you don't preach customers with gifts=preach 是说教;interject=*interject new customers* isn't English=interject 是插话;profess=*profess tourists* isn't English=profess 是声称;blurt=you blurt out words, not people=blurt 是脱口而出;professed=you profess a belief, not a player=profess 是声称;preached=you preach a lesson, and a promise doesn't preach a player=preach 是说教|woo customers · woo voters|*woo* rhymes with *too*|*woo* 和 *too* 押韵
      interjection|Oh, Wow and Ouch;a sudden feeling;Hey breaking the silence|an interjection is a word like *Oh!*; a conjunction joins clauses|interjection 是感叹词；conjunction 是连词|sarcasm=*Oh!* and *Wow!* are not mockery=sarcasm 是讽刺;irony=*Oh!* is not a gap between words and meaning=irony 是反讽;eloquence=eloquence is a skill, not one sudden word=eloquence 是口才;flattery=*Hey!* is not praise=flattery 是奉承|an interjection like · use an interjection|*interjection* comes from *interject*|*interjection* 来自 *interject*
      flattery|you're the smartest person here;what he really wants;the sincerest form|flattery is insincere praise; a compliment can be sincere|flattery 是奉承；compliment 是真诚的称赞|Irony/irony=*you're the smartest* is too much praise, not a gap between words and meaning=irony 是反讽;Interjection/interjection=praise is not a word like *Oh!*=interjection 是感叹词;sarcasm=the saying is *the sincerest form of flattery*=sarcasm 是讽刺|flattery will get you nowhere · empty flattery|*flattery* comes from *flatter*, with double t|*flattery* 来自 *flatter*，有两个 t
      sarcasm|great, more rain;well done when I failed;praise that mocks|sarcasm mocks by saying the opposite; irony is a wider gap between words and meaning|sarcasm 是挖苦；irony 是反讽|flattery=*Oh, great, more rain* doesn't praise anyone=flattery 是奉承;eloquence=eloquence is speaking well, and it doesn't hurt=eloquence 是口才;interjection=*miss the interjection in the praise* isn't the meaning=interjection 是感叹词|with sarcasm · a hint of sarcasm|*sarcasm* is SAR · kaz · um|*sarcasm* 读 SAR · kaz · um
      irony|the fire station burned down;a messy room called tidy;a doctor who neglects his health|irony is a gap between what is expected and what happens; a coincidence is a chance meeting of events|irony 是反讽；coincidence 是巧合|flattery=a burned fire station is not praise=flattery 是奉承;eloquence=eloquence is speaking well, not a strange result=eloquence 是口才;interjection=calling a room *tidy* is not a word like *Oh!*=interjection 是感叹词|the irony is that · gentle irony|*irony* is EYE · ruh · nee|*irony* 读 EYE · ruh · nee
      eloquence|a moved audience;everyone agreed;speaking well and persuading|eloquence is the gift of speaking well; fluency is speaking easily without stopping|eloquence 是口才；fluency 是流利|sarcasm=mockery doesn't move an audience or persuade=sarcasm 是讽刺;interjection=one word like *Oh!* can't move a whole audience=interjection 是感叹词;irony=*argued with such irony that everyone agreed* misses the meaning=irony 是反讽;Sarcasm=sarcasm mocks people, it doesn't persuade them=sarcasm 是讽刺;Irony=irony is a gap in meaning, not a gift of speaking=irony 是反讽|great eloquence · speak with eloquence|*eloquence* ends *-ence*, from *eloquent*|*eloquence* 来自 *eloquent*
    `,
  },
});

const manner = vocabularyTopic({
  id: "c1-words-speaking-and-manner-2",
  title: t("Speaking and Manner, 2", "说话与方式（二）"),
  summary: t(
    "How people behave as they talk: tact and courtesy; tactful, talkative, offhand, impolite, communicative and interpersonal; wordlessly and emphatically.",
    "人们说话时的举止：得体和礼貌；得体的、健谈的、随便的、不礼貌的、善于交流的和人际的；一言不发地和断然地。",
  ),
  intro: t(
    "**Tact** is the skill of saying difficult things without hurting people, so a **tactful** friend chooses her words with care. **Courtesy** is polite behavior, and an **impolite** person is rude. A **talkative** person talks a lot, and a **communicative** one shares information and feelings easily. **Interpersonal** skills are skills of getting on with others. An **offhand** remark is careless and casual. If you say something **emphatically**, you say it with force; if you do something **wordlessly**, you say nothing at all.",
    "**tact**（得体、圆通）是说难听的话而不伤人的本领，所以 **tactful**（得体的）朋友会仔细斟酌用词。**courtesy**（礼貌）是礼貌的举止，**impolite**（不礼貌的）人很粗鲁。**talkative**（健谈的）人话很多，**communicative**（善于交流的）人乐于分享信息和感受。**interpersonal**（人际的）技能是与人相处的技能。**offhand**（随便的）话是漫不经心的。**emphatically**（断然地）说话是有力地说，**wordlessly**（一言不发地）做事是什么也不说。",
  ),
  prerequisites: ["c1-words-speaking-and-manner-1"],
  words: [
    word(
      "tact",
      "the skill of saying or doing the right thing without upsetting people",
      "得体；圆通",
      "It takes {tact} to tell a friend a hard truth without hurting her.|wordlessly offhand | Telling the host the food was cold showed little {tact}.|talkative impolite | He handled the argument with {tact}, so nobody was upset.|impolite offhand",
      "courtesy tactful",
    ),
    word(
      "tactful",
      "careful not to upset people by what you say or do",
      "得体的；圆通的",
      "A {tactful} reply was \"It's an interesting color.\"|talkative wordlessly | Be {tactful} when you correct a friend's mistakes.|offhand impolite | It was {tactful} of her not to mention his bad haircut.|talkative communicative",
      "tact tactless",
    ),
    word(
      "talkative",
      "liking to talk a lot",
      "健谈的；话多的",
      "The {talkative} boy chatted to everyone on the bus.|tactful interpersonal | Parrots can be very {talkative}.|tactful interpersonal | She is shy at school but {talkative} at home.|interpersonal emphatically",
      "communicative chatty",
    ),
    word(
      "wordlessly wordless",
      "without saying anything",
      "一言不发地；默默地",
      "He {wordlessly} handed her a tissue.|emphatically talkative | They shook hands {wordlessly}, too moved to speak.|emphatically tactful | She pointed at the broken window {wordlessly}, without a single word.|talkative interpersonal",
      "silently emphatically",
    ),
    word(
      "emphatically emphatic",
      "in a strong and definite way that shows you are sure",
      "断然地；强调地",
      "*No!* she said {emphatically}, shaking her head hard.|wordlessly offhand | The study {emphatically} rejects the old idea.|wordlessly tactful | He {emphatically} denied taking the last cake.|wordlessly talkative",
      "wordlessly strongly",
    ),
    word(
      "offhand",
      "casual and careless, without thought or interest; without checking",
      "随便的；不假思索地",
      "I can't tell you the date {offhand}; I'll need to check.|emphatically wordlessly | His {offhand} remark about my drawing hurt my feelings.|tactful communicative | Her answer was {offhand}, as if the question did not matter.|tactful interpersonal",
      "casual tactful",
    ),
    word(
      "courtesy courtesies",
      "polite behavior that shows respect; something done to be helpful",
      "礼貌；好意",
      "It is common {courtesy} to say thank you.|talkative interpersonal | As a {courtesy}, the hotel gave us a free breakfast.|wordlessly offhand | Please show {courtesy} to other passengers.|wordlessly emphatically",
      "tact politeness",
    ),
    word(
      "impolite",
      "rude; not behaving in a polite way",
      "不礼貌的；粗鲁的",
      "It is {impolite} to talk with your mouth full.|interpersonal communicative | Interrupting the teacher is {impolite}.|talkative communicative | He didn't mean to be {impolite}; he just forgot to say thank you.|tactful communicative",
      "rude tactful",
    ),
    word(
      "communicative",
      "willing to talk and share information; to do with communication",
      "善于交流的；交际的",
      "Language classes now use {communicative} activities like role plays.|impolite offhand | The baby is very {communicative}: she smiles and points at everything.|interpersonal tactful | Teenagers are not always {communicative} with their parents.|interpersonal wordlessly",
      "talkative interpersonal",
    ),
    word(
      "interpersonal",
      "to do with relationships and communication between people",
      "人际的",
      "Teamwork needs good {interpersonal} skills.|wordlessly offhand | {Interpersonal} relationships are the links between people.|Talkative Offhand | Nurses need {interpersonal} skills as well as medical knowledge.|emphatically offhand",
      "communicative personal",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Tact* is the skill of not upsetting people, and a *tactful* person has it. *Courtesy* is polite behavior, and *impolite* means rude.",
        "*tact* 是不伤人的本领，*tactful* 的人有这种本领。*courtesy* 是礼貌，*impolite* 是不礼貌的。",
      ),
      meaning: t(
        "*Talkative* means talking a lot; *communicative* means sharing easily; *interpersonal* is about relations between people; *offhand* is casual; *emphatically* is with force; *wordlessly* is without a word.",
        "*talkative* 是话多的；*communicative* 是乐于交流的；*interpersonal* 是人际的；*offhand* 是随便的；*emphatically* 是有力地；*wordlessly* 是一言不发地。",
      ),
      spell: t(
        "*Tactful* has one l; *courtesy* is KUR · tuh · see; *emphatically* ends *-ically*.",
        "*tactful* 只有一个 l；*courtesy* 读 KUR · tuh · see；*emphatically* 以 *-ically* 结尾。",
      ),
    },
    notes: `
      tact|a hard truth to a friend;the cold food;an argument handled well|tact is the skill of not upsetting people; honesty is telling the truth|tact 是得体；honesty 是诚实|wordlessly=*it takes wordlessly* isn't English=wordlessly 是默默地;offhand=being careless is the opposite of not hurting her=offhand 是随便的;talkative=*showed little talkative* isn't English=talkative 是话多的;impolite=telling the host the food was cold was rude, and *showed little impolite* isn't English=impolite 是不礼貌的;impolite=*with impolite* isn't English=impolite 是不礼貌的|show tact · with great tact|*tact* gives *tactful* and *tactless*|*tact* 派生 *tactful*、*tactless*
      tactful|an interesting color;correcting a friend;a bad haircut not mentioned|tactful means careful not to upset; honest means saying what is true|tactful 是得体的；honest 是诚实的|talkative=*It's an interesting color* is a short, careful reply, not a chatty one=talkative 是话多的;wordlessly=a reply in words is not wordless=wordlessly 是默默地;offhand=a careless manner hurts, which is the opposite of the advice=offhand 是随便的;impolite=no one is told to be rude=impolite 是不礼貌的;communicative=not mentioning something is not sharing information=communicative 是善于交流的|a tactful reply · be tactful|*tactful* has one l|*tactful* 只有一个 l
      talkative|chatting to everyone on the bus;parrots;shy at school|talkative means talking a lot; communicative means sharing information well|talkative 是话多的；communicative 是善于交流的|tactful=chatting to everyone is not about being careful with feelings, and parrots aren't tactful=tactful 是得体的;interpersonal=*the interpersonal boy* and *very interpersonal* aren't English=interpersonal 是人际的;emphatically=*but emphatically at home* isn't English=emphatically 是断然地|very talkative · a talkative child|*talk* + *-ative*|*talk* 加 *-ative*
      wordlessly|a tissue handed over;too moved to speak;without a single word|wordlessly means without speaking; quietly means with little noise|wordlessly 是一言不发地；quietly 是安静地|emphatically=being too moved to speak means there are no strong words, and nobody says *No!*=emphatically 是断然地;talkative=*talkative* is an adjective, and the action is without words=talkative 是话多的;tactful=*shook hands tactful* isn't English=tactful 是得体的;interpersonal=*pointed interpersonal* isn't English=interpersonal 是人际的|wordlessly hand · stand wordlessly|*word* + *-less* + *-ly*|*word* 加 *-less* 加 *-ly*
      emphatically|no with a shaken head;a study rejecting an idea;denying taking the cake|emphatically means in a strong, sure way; quietly means softly|emphatically 是断然地；quietly 是轻声地|wordlessly=*No!* is spoken, and a study rejects an idea in words=wordlessly 是默默地;offhand=shaking her head hard is not careless=offhand 是随便的;tactful=*tactful* is an adjective and can't describe *rejects*=tactful 是得体的;talkative=*talkative denied* isn't English=talkative 是话多的|emphatically deny · say emphatically|*emphatically* comes from *emphasis*|*emphatically* 来自 *emphasis*
      offhand|a date without checking;a remark about my drawing;an answer as if it didn't matter|offhand means casual, without thought; careful means with thought|offhand 是随便的；careful 是仔细的|emphatically=*tell you emphatically* is not about without checking=emphatically 是断然地;wordlessly=you can't tell a date without words=wordlessly 是默默地;tactful=a tactful remark doesn't hurt, and a tactful answer isn't careless=tactful 是得体的;communicative=*his communicative remark* isn't the meaning=communicative 是善于交流的;interpersonal=*her answer was interpersonal* isn't English=interpersonal 是人际的|an offhand remark · I can't say offhand|*offhand* means without preparing, as if *off the hand*|*offhand* 意为不假思索
      courtesy|saying thank you;a free breakfast;other passengers|courtesy is polite behavior; tact is the skill of not upsetting people|courtesy 是礼貌；tact 是得体|talkative=saying thank you isn't about talking a lot=talkative 是话多的;interpersonal=*common interpersonal* isn't English=interpersonal 是人际的;wordlessly=*as a wordlessly* isn't English=wordlessly 是默默地;offhand=a free breakfast is kind, not careless=offhand 是随便的;emphatically=*show emphatically to passengers* isn't English=emphatically 是断然地|common courtesy · as a courtesy|*courtesy* is KUR · tuh · see, from *court*|*courtesy* 读 KUR · tuh · see
      impolite|talking with your mouth full;interrupting the teacher;forgetting to say thank you|impolite means rude; polite means showing good manners|impolite 是不礼貌的；polite 是礼貌的|interpersonal=talking with your mouth full is not about relationships=interpersonal 是人际的;communicative=talking with your mouth full and interrupting aren't about sharing well=communicative 是善于交流的;talkative=interrupting is rude, not just talking a lot=talkative 是话多的;tactful=*he didn't mean to be tactful* makes no sense here=tactful 是得体的|it is impolite to · an impolite question|*im-* + *polite*|*im-* 加 *polite*
      communicative|role plays in class;a baby who smiles and points;teenagers and parents|communicative means sharing information easily; talkative means talking a lot|communicative 是善于交流的；talkative 是话多的|impolite=role plays are not rude=impolite 是不礼貌的;offhand=class activities are planned, not careless=offhand 是随便的;interpersonal=*a very interpersonal baby* isn't English=interpersonal 是人际的;tactful=a baby isn't praised for tact=tactful 是得体的;wordlessly=*wordlessly* is an adverb and can't follow *not always*=wordlessly 是默默地|communicative skills · a communicative approach|*communicative* is kuh · MYOO · nih · kuh · tiv|*communicative* 读 kuh · MYOO · nih · kuh · tiv
      interpersonal|teamwork;links between people;nurses and knowledge|interpersonal is about relations between people; personal is about one person|interpersonal 是人际的；personal 是个人的|wordlessly=*wordlessly skills* isn't English=wordlessly 是默默地;emphatically=*emphatically skills* isn't English, as it is an adverb=emphatically 是断然地;offhand=*offhand skills* would be careless ones=offhand 是随便的;Talkative=*talkative relationships* isn't how we name links between people=talkative 是话多的;Offhand=links between people aren't careless remarks=offhand 是随便的|interpersonal skills · interpersonal relationships|*inter-* means between, so between persons|*inter-* 意为之间
    `,
  },
});

/** topics are the word topics of speaking and manner. */
export const topics: readonly TopicDef[] = [ways, manner].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [ways, manner].map((v) => v.batch);
