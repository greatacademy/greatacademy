// More words of B1, first part: words of the Ministry of Education's senior high school list (curriculum §16.5) that
// B2 taught, brought down to B1, in topics placed in the B1 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const ideas = vocabularyTopic({
  id: "b1-words-ideas-and-issues",
  title: t("Ideas and Issues", "观点和问题"),
  summary: t(
    "Issues, aspects and factors; approaches and contexts; features and content; contributions and impressions.",
    "问题、方面和因素；方法和背景；特点和内容；贡献和印象。",
  ),
  intro: t(
    "Climate change is a big **issue**. To understand it, we look at every **aspect** of it and every **factor** that causes it, and we need a new **approach** to solving it. These words help you talk about ideas and the problems people discuss.",
    "气候变化是一个大 **issue**（问题）。要理解它，我们要看它的每个 **aspect**（方面）和造成它的每个 **factor**（因素），还需要新的 **approach**（方法）来解决它。这些词帮你谈论观点和人们讨论的问题。",
  ),
  prerequisites: ["b1-words-opinions"],
  words: [
    word(
      "approach approaches approached approaching",
      "a way of dealing with something; to come near",
      "方法；接近",
      "We need a new {approach} to teaching reading, a different way of doing it. | Winter is {approaching}: the days are getting shorter and colder.|retreating reproaching | A man {approached} me in the street and asked the way.|reproached avoided",
      "reproach retreat",
      "perspective",
    ),
    word(
      "aspect aspects",
      "one part or side of a situation, an idea or a problem",
      "方面",
      "Cost is an important {aspect} of the plan, one side we must think about. | We discussed every {aspect} of the problem, looking at it from all sides. | Music is an {aspect} of every culture, one part of its life.",
      "aspen expectation",
      "feature",
    ),
    word(
      "context contexts",
      "the situation in which something happens, which helps you understand it",
      "背景；语境",
      "You can guess the word's meaning from the {context}, the sentences around it. | His words were taken out of {context}, so they sounded worse than he meant. | The events must be seen in their historical {context}, the situation of the time.",
      "contest contact",
    ),
    word(
      "factor factors",
      "one of the things that cause or influence something",
      "因素",
      "Price is a key {factor} in choosing a phone: it influences what we buy. | Many {factors}, like food, sleep and stress, affect your health.|factories actors | Luck was one {factor} in her success, though hard work mattered more.",
      "factory actor",
      "aspect",
    ),
    word(
      "feature features",
      "an important or typical part of something; a part of the face",
      "特点；特征；五官",
      "The phone has some useful new {features}, such as a better camera.|futures fractures | A large garden is the main {feature} of the house, the thing everyone notices. | Her eyes are her best {feature}: they are the most beautiful part of her face.",
      "future fracture",
      "aspect",
    ),
    word(
      "issue issues",
      "a subject or a problem that people discuss",
      "问题；议题",
      "Climate change is a global {issue} that every country discusses. | We discussed several {issues} at the meeting, from pay to holidays.|tissues isles | Money is not the {issue}: the real problem is time.",
      "tissue isle",
    ),
    word(
      "content",
      "the information, videos and pictures on a website or a channel",
      "（网站等的）内容",
      "The site has a lot of free {content}: films, articles and courses. | Creators earn money from the {content} they make, such as videos, songs and posts. | Videos that show violence are harmful {content}, and the site removes them.",
      "engagement algorithm",
    ),
    word(
      "contribution contributions",
      "something you give or do to help; a part in causing something",
      "贡献；捐款；促成作用",
      "Farming makes a large {contribution} to emissions. | Thank you for your {contribution} to the project. | Small {contributions} from many people add up: the fund now has \\$5,000.|consequences implications",
      "consequence implication",
    ),
    word(
      "impression impressions",
      "an opinion or feeling about someone or something, often formed quickly",
      "印象",
      "She made a good {impression} at the interview. | First {impressions} are hard to change.|clarifications postures | I got the {impression} that he wasn't listening.",
      "clarification posture",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *issue* is a problem people discuss, and a *factor* is one thing that causes something. An *aspect* is one side of a thing, and an *approach* is a way of dealing with it. Look for *discuss*, *cause*, *side* or *way*.",
        "*issue* 是人们讨论的问题，*factor* 是造成某事的一个因素。*aspect* 是事物的一个方面，*approach* 是处理它的方法。找 *discuss*、*cause*、*side* 或 *way*。",
      ),
      meaning: t(
        "The *context* is the situation around something, and the *content* is what is inside it, like the videos on a site. A *feature* is an important part, and an *impression* is the feeling something gives you.",
        "*context* 是周围的情况，*content* 是里面的内容，比如网站上的视频。*feature* 是重要的部分，*impression* 是某事给你的感觉。",
      ),
      spell: t(
        "*Issue* has a double s said like sh, *approach* has a double p, and *contribution* is *contribute* + -ion.",
        "*issue* 有两个 s，读 sh，*approach* 有两个 p，*contribution* 是 *contribute* 加 -ion。",
      ),
    },
    notes: `
      approach|a different way of teaching reading;winter coming with shorter, colder days;a man coming up to ask the way|an approach is a way of dealing with something, and to approach is to come near; to retreat is to move back|approach 是方法、接近；retreat 是后退|reproach/reproaching/reproached=reproach means to blame or criticize someone, not a way of doing something or coming nearer=reproach 是责备，不是做事方法或靠近;retreat/retreating=retreat means to move back or away, the opposite of a new way forward or a season coming nearer=retreat 是后退离开，和新办法或季节临近正相反;avoided=avoid means to keep away from someone, the opposite of coming up to ask them the way=avoid 是避开，和走上前问路正相反|ap · proach|a double p, then -roach|双写 p，结尾是 -roach
      aspect|one side of a plan to think about;looking at a problem from all sides;one part of every culture's life|an aspect is one side of something; an expectation is what you think will happen|aspect 是方面；expectation 是期望|aspen=aspen is a kind of tree, not one side of a plan or a problem=aspen 是白杨树，不是计划或问题的一个方面;expectation=expectation is what you believe will happen, not one side of a plan, a problem or a culture=expectation 是预期，不是计划、问题或文化的一个方面|as · pect|a + spect|a + spect
      context|the sentences around a word;words that sounded worse when taken out;the situation of the time|context is the situation around something; a contest is a competition|context 是语境、背景；contest 是比赛|contest=contest is a competition, not the sentences or the situation around something=contest 是比赛，不是周围的句子或情况;contact=contact is touching or communicating with someone, not the situation that helps you understand something=contact 是接触或联系，不是帮助理解的背景|con · text|con + text|con + text
      factor|price influencing what we buy;food, sleep and stress affecting health;luck as one cause of success|a factor is something that influences a result; an aspect is one side of a situation|factor 是因素；aspect 是方面|factory/factories=factory is a building where goods are made, not something that influences a result=factory 是工厂，不是影响结果的因素;actor/actors=actor is a person who performs in films and plays, not a cause of success or health=actor 是演员，不是成功或健康的原因|fac · tor|fact + or|fact + or
      feature|a better camera on a phone;a garden everyone notices;the most beautiful part of her face|a feature is an important part of something; a fracture is a break in a bone|feature 是特点、五官；fracture 是骨折|future/futures=future is the time that is coming, not a part of a phone, a house or a face=future 是未来，不是手机、房子或脸的组成部分;fracture/fractures=fracture is a crack or break in a bone, not a useful or beautiful part=fracture 是骨折、裂缝，不是有用或好看的部分|fea · ture|feat + ure|feat + ure
      issue|climate change that every country discusses;pay and holidays at a meeting;money compared with the real problem|an issue is a subject or problem people discuss; a tissue is a paper handkerchief|issue 是议题、问题；tissue 是纸巾|tissue/tissues=tissue is a soft paper handkerchief or the cells of a body, not a subject people discuss=tissue 是纸巾或身体组织，不是人们讨论的议题;isle/isles=isle is an island, not a problem or a subject=isle 是小岛，不是问题或议题|is · sue|a double s, said like *sh*|双写 s，读作 *sh*
      content|free films, articles and courses on a site;videos, songs and posts that creators make;violent videos a site removes|content is what is posted; engagement is how people react to it|content 是发布的内容；engagement 是人们的互动|engagement=engagement is how much people like, share and reply, not the videos and articles themselves=engagement 是人们点赞、转发和回复的多少，不是视频和文章本身;algorithm/algorithms=an algorithm is the set of rules that chooses what you see, not the films, songs and posts you see=algorithm 是挑选内容的规则，不是你看到的影片、歌曲和帖子|con · tent|stress on the first part, CON · tent; it has no plural here|重音在前，CON · tent；这里没有复数
      contribution|farming's share of emissions;help given to a project;small gifts of money adding up to \\$5,000|a contribution is a part given or played in something; a consequence is a result|contribution 是贡献或促成作用；consequence 是结果|consequence/consequences=consequence is a result that follows something, not a share given or played by farming, a helper or a donor=consequence 是随之而来的结果，不是农业所占的份额，也不是帮忙者或捐款人的付出;implication/implications=implication is a possible effect or a hidden meaning, not something people give to help=implication 是可能的影响或言外之意，不是人们为帮忙而付出的东西|con · tri · bu · tion|contribute + ion, with the e dropped|contribute + ion，去掉 e
      impression|a good start at an interview;opinions formed at first;a feeling that he wasn't listening|an impression is an opinion formed quickly; a clarification is an explanation|impression 是印象；clarification 是澄清|clarification/clarifications=a clarification is an explanation, not an opinion you form about someone=clarification 是解释，不是对人的看法;posture/postures=posture is how you hold your body, not an opinion you form=posture 是身体姿势，不是形成的看法|im · pres · sion|impress + ion, with a double s|impress + ion，双写 s
    `,
  },
});

const proving = vocabularyTopic({
  id: "b1-words-showing-and-proving",
  title: t("Showing and Proving", "表明和证明"),
  summary: t(
    "Assuming, confirming and determining; establishing and illustrating; indicating and revealing; ensuring and maintaining.",
    "假定、证实和确定；建立和说明；表明和揭示；确保和坚持。",
  ),
  intro: t(
    "Scientists **assumed** the old bones were 1,000 years old. New tests **revealed** they were much older, and a second lab **confirmed** it. These words help you talk about how we find out, show and prove what is true.",
    "科学家 **assumed**（以为）这些旧骨头有 1000 年历史。新的检测 **revealed**（揭示）它们要古老得多，第二个实验室 **confirmed**（证实）了这一点。这些词帮你谈论我们如何查明、表明和证明真相。",
  ),
  prerequisites: ["b1-words-research"],
  words: [
    word(
      "assume assumes assumed assuming",
      "to think that something is true without being sure",
      "假定；以为",
      "I {assume} you've already eaten, since it's so late. | Don't just {assume} that everyone agrees with you: ask them. | We {assumed} the shop would be open, but it was closed.|refuted implied",
      "refute imply",
    ),
    word(
      "confirm confirms confirmed confirming",
      "to show or say that something is definitely true or will definitely happen",
      "证实；确认",
      "Please {confirm} your booking by email. | The tests {confirmed} that she had the virus, as the doctor had thought.|denied simulated | Can you {confirm} the time of the meeting? Is it still at ten?",
      "deny simulate",
    ),
    word(
      "determine determines determined determining",
      "to find out the facts about something; to decide or control what happens",
      "确定；决定",
      "Tests will {determine} the cause of death. | Your genes partly {determine} how tall you will be. | Scientists are trying to {determine} the exact age of the rock.",
      "monitor simulate",
    ),
    word(
      "establish establishes established establishing",
      "to start a company or an organization; to show that something is true",
      "建立；确立；证实",
      "The school was {established} in 1890 and is still open today.|estimated abolished | Scientists have {established} a link between sleep and memory.|estimated abolished | We need to {establish} the facts first.",
      "estimate abolish",
    ),
    word(
      "illustrate illustrates illustrated illustrating",
      "to explain something with an example; to add pictures to a book",
      "说明；配插图",
      "The book is {illustrated} with photos on every page.|monitored simulated | This example {illustrates} the problem clearly.|monitors simulates | Let me {illustrate} my point with a story.",
      "monitor simulate",
      "demonstrate",
    ),
    word(
      "indicate indicates indicated indicating",
      "to show that something is probably true; to point to something",
      "表明；指出",
      "Early results {indicate} that the treatment works. | Please {indicate} your answer with a tick in the box. | A red light {indicates} danger.|simulates monitors",
      "simulate monitor",
    ),
    word(
      "reveal reveals revealed revealing",
      "to make known something that was secret or hidden",
      "揭示；透露",
      "The tests {revealed} a small tumor that no one knew about.|confirmed simulated | She refused to {reveal} her age: it was her secret. | The report {revealed} serious mistakes that had been hidden.|confirmed simulated",
      "confirm simulate",
    ),
    word(
      "ensure ensures ensured ensuring",
      "to make certain that something happens (formal)",
      "确保",
      "Please {ensure} that all doors are locked before you leave, so no one can get in. | The new rules {ensure} that everyone is treated fairly, so no one is left out.|doubts denies | Teachers are responsible for {ensuring} students' safety.|doubting denying",
      "doubt deny",
    ),
    word(
      "maintain maintains maintained maintaining",
      "to keep saying that something is true, even when others disagree; to keep something in good condition",
      "坚持（认为）；维护",
      "He {maintained} his innocence until the end.|proposed advocated | She {maintains} that the plan will work, though everyone else doubts it.|proposes advocates | It is expensive to {maintain} an old car.",
      "propose advocate",
      "assert insist",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *assume* is to think something is true without being sure, and to *confirm* is to show it is true. To *reveal* is to show what was hidden. Look for *without being sure*, *as we thought* or *secret*.",
        "*assume* 是没把握地认为，*confirm* 是证实。*reveal* 是揭示隐藏的东西。找 *without being sure*、*as we thought* 或 *secret*。",
      ),
      meaning: t(
        "To *ensure* is to make sure something happens, and to *maintain* is to keep saying something is true. To *establish* is to start something or to prove it, and to *illustrate* is to explain with an example or pictures.",
        "*ensure* 是确保，*maintain* 是坚持说。*establish* 是建立或证实，*illustrate* 是用例子或图片说明。",
      ),
      spell: t(
        "*Assume* has a double s, *determine* ends in -ine, and *ensure* is *en-* + *sure*.",
        "*assume* 有两个 s，*determine* 以 -ine 结尾，*ensure* 是 *en-* 加 *sure*。",
      ),
    },
    notes: `
      assume|thinking someone has eaten because it is late;thinking everyone agrees without asking;expecting a shop to be open|to assume is to believe without being sure; to refute is to prove something wrong|assume 是不确定地以为；refute 是证明为错|refute/refutes/refuted=refute means to prove something wrong, not to think it is true without being sure=refute 是证明为错，不是不确定地以为是真的;imply/implies/implied=imply means to suggest something without saying it, not to believe it without proof=imply 是暗示，不是没有证据地相信|as · sume|a double s, and the u-e spelling|双写 s，u-e 的拼法
      confirm|a booking checked by email;tests matching what the doctor thought;a meeting time checked|to confirm is to show or say that something is definitely true; to deny is to say it is not|confirm 是确认；deny 是否认|deny/denied=deny means to say something is not true, but the tests matched what the doctor thought=deny 是否认，而检测结果与医生的判断一致;simulate/simulated=simulate means to copy a situation, not to say a booking or a time is definite=simulate 是模拟，不是确认预订或时间|con · firm|con + firm|con + firm
      determine|finding the cause of death;genes controlling height;finding the age of a rock|to determine is to find out the facts or to control what happens; to monitor is to watch over time|determine 是确定、决定；monitor 是监测|monitor=monitor means to watch something over time, not to find the cause or control how tall you grow=monitor 是长期观察，不是查明原因或决定身高;simulate=simulate means to copy a real situation, not to find out a cause or an age=simulate 是模拟，不是查明原因或年龄|de · ter · mine|de + termine, ending in -ine|de + termine，以 -ine 结尾
      establish|a school started in 1890;a link between sleep and memory;facts found first|to establish is to start something or show it is true; to abolish is to end it|establish 是建立、确立；abolish 是废除|estimate/estimated=estimate means to guess an amount, not to start a school or prove a link=estimate 是估计数量，不是建校或证实联系;abolish/abolished=abolish means to end something officially, but the school is still open=abolish 是正式废除，而学校至今还开着|es · tab · lish|e + stab + lish|e + stab + lish
      illustrate|photos on every page;an example that shows a problem;a story to make a point|to illustrate is to explain with an example or add pictures; to simulate is to copy a real situation|illustrate 是举例说明、配插图；simulate 是模拟|monitor/monitored/monitors=monitor means to watch over time, not to add pictures or explain with an example=monitor 是长期监测，不是配图或举例;simulate/simulated/simulates=simulate means to copy a real situation, not to add photos or explain a point with a story=simulate 是模拟真实情境，不是配图或用故事说明|il · lus · trate|il + lus + trate, with a double l|il + lus + trate，双写 l
      indicate|early results suggesting a treatment works;a tick in a box;a red light meaning danger|to indicate is to show or point to something; to simulate is to copy a situation|indicate 是表明、指出；simulate 是模拟|simulate/simulates=simulate means to copy a real situation, not to show something is probably true or point to an answer=simulate 是模拟，不是表明或指出答案;monitor/monitors=monitor means to watch over time, not to show an answer or a meaning=monitor 是长期监测，不是表示答案或含义|in · di · cate|in + di + cate|in + di + cate
      reveal|a tumor no one knew about;an age kept secret;mistakes that had been hidden|to reveal is to make known something hidden; to confirm is to show that something already believed is true|reveal 是揭示；confirm 是证实|confirm/confirmed=confirm means to show that what people already thought is true, but no one knew about this or it was hidden=confirm 是证实已有的看法，而这里无人知晓或被隐藏;simulate/simulated=simulate means to copy a real situation, not to make a secret known=simulate 是模拟，不是揭露秘密|re · veal|re + veal, with ea|re + veal，是 ea
      ensure|doors locked so no one gets in;fair treatment so no one is left out;teachers keeping students safe|to ensure is to make certain something happens; to doubt is to think it may not be true|ensure 是确保；doubt 是怀疑|doubt/doubts/doubting=doubt means to think something may not be true, not to make certain that doors are locked or people are treated fairly=doubt 是怀疑，不是确保门锁好或人人受到公平对待;deny/denies/denying=deny means to say something is not true, the opposite of making sure it happens=deny 是否认，和确保某事发生正相反|en · sure|en + sure|en + sure
      maintain|innocence kept to the end;a plan everyone doubts;the cost of an old car|to maintain is to keep saying something, or keep it in good condition; to propose is to suggest|maintain 是坚持认为、维护；propose 是提议|propose/proposed/proposes=propose suggests a new plan, not keeps saying the same thing or keeps a car working=propose 是提出新计划，不是一直坚持或维护汽车;advocate/advocated/advocates=advocate supports a plan in public, not keeps saying you are innocent=advocate 是公开支持某主张，不是一直坚称无罪|main · tain|main + tain, with ai twice|main + tain，两处都是 ai
    `,
  },
});

const linking = vocabularyTopic({
  id: "b1-words-linking-and-degree",
  title: t("Linking Words and Degree", "连接词和程度"),
  summary: t(
    "Despite, moreover and thus; eventually, obviously and certainly; sufficient and equal; tending to.",
    "尽管、此外和因此；最后、显然和当然；足够的和平等的；倾向于。",
  ),
  intro: t(
    "The trip was long. **Moreover**, it rained every day. **Despite** the rain, we **eventually** reached the top, and we were **obviously** very happy. These words help you link ideas and say how sure or how much.",
    "旅途很长。**Moreover**（而且）每天都下雨。**Despite**（尽管）下雨，我们 **eventually**（最终）登上了山顶，**obviously**（显然）非常开心。这些词帮你连接观点，并说明有多确定、有多少。",
  ),
  prerequisites: ["b1-words-little-words-5"],
  words: [
    word(
      "despite",
      "without being stopped by something; in spite of (followed by a noun or an -ing form)",
      "尽管（后接名词或 -ing 形式）",
      "We went out {despite} the heavy rain. | {Despite} his age, he still runs every day. | She got the job {despite} having no experience.",
      "whereas although",
    ),
    word(
      "moreover",
      "in addition; and more importantly (formal)",
      "而且；再者",
      "The hotel was dirty. {Moreover}, the staff were rude. | The job is well paid; {moreover}, it is interesting. | Walking is free. {Moreover}, it is good for the planet.",
      "nonetheless hence",
      "furthermore",
    ),
    word(
      "thus",
      "in this way; as a result (formal)",
      "因此；这样",
      "The new road is shorter, {thus} saving time. | She worked hard and {thus} passed easily. | Water was scarce. {Thus}, farmers had to share it.",
      "nevertheless likewise",
      "consequently hence",
    ),
    word(
      "eventually",
      "in the end, after a long time or a lot of problems",
      "最后；终于",
      "After hours of waiting, the bus {eventually} came. | She {eventually} found a job after a year of searching. | You'll {eventually} get used to it, though it takes time.",
      "immediately previously",
      "ultimately",
    ),
    word(
      "obviously",
      "in a way that is easy to see or understand",
      "显然；明显地",
      "He was {obviously} tired: he kept yawning. | {Obviously}, you can't drive after drinking; everyone knows that. | She was {obviously} upset, because she was crying.",
      "allegedly supposedly",
      "certainly",
    ),
    word(
      "certainly",
      "without any doubt; used to agree politely",
      "当然；肯定",
      "I {certainly} didn't take your phone; I've been in the garden all day! | Don't worry about the meeting; I'll {certainly} be there. | This is {certainly} the best pizza I've ever eaten.",
      "allegedly reportedly",
      "surely",
    ),
    word(
      "sufficient",
      "enough for a purpose",
      "足够的；充分的",
      "We don't have {sufficient} money to buy a car. | Two hours is {sufficient} time to finish the test, so nobody needs to rush. | The evidence was not {sufficient} to prove he was guilty, so he went free.",
      "insufficient efficient",
      "adequate",
    ),
    word(
      "equal",
      "the same in size, number, value or rights",
      "平等的；相等的",
      "All citizens have {equal} rights: the law treats everyone the same. | Men and women should get {equal} pay for the same work. | Cut the cake into eight {equal} pieces, all the same size.",
      "unequal equipped",
    ),
    word(
      "tend tends tended tending",
      "to usually do or be something",
      "往往；倾向于",
      "People {tend} to eat more when they are stressed. | It {tends} to rain a lot here in spring.|tempts reinforces | Older drivers {tended} to have fewer accidents.|tempted reinforced",
      "tempt reinforce",
      "tendency",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Despite* is followed by a noun or an -ing form, not by a full sentence. *Moreover* adds a point, and *thus* gives a result. *Eventually* means in the end, after a long time.",
        "*despite* 后接名词或 -ing 形式，不接完整句子。*moreover* 补充一点，*thus* 引出结果。*eventually* 是经过很久之后最终。",
      ),
      meaning: t(
        "*Sufficient* means enough, and *equal* means the same. To *tend to* do something is to usually do it. *Obviously* means easy to see, and *certainly* means without any doubt.",
        "*sufficient* 是足够的，*equal* 是相等的、平等的。*tend to* 是往往、倾向于。*obviously* 是显然，*certainly* 是毫无疑问。",
      ),
      spell: t(
        "*Sufficient* has a double f and ci said like sh, *eventually* has a double l, and *moreover* is *more* + *over*.",
        "*sufficient* 有两个 f，ci 读 sh，*eventually* 有两个 l，*moreover* 是 *more* 加 *over*。",
      ),
    },
    notes: `
      despite|going out in heavy rain;running every day at an old age;getting a job with no experience|despite comes before a noun or an -ing form; although comes before a clause|despite 后接名词或 -ing 形式；although 后接从句|whereas=whereas needs a clause with a verb, not a noun such as *the heavy rain*=whereas 后面要接带动词的从句，不接 *the heavy rain* 这样的名词;although=although needs a clause such as *it rained*, not *his age* or *having no experience*=although 后面要接 *it rained* 这样的从句，不接 *his age* 或 *having no experience*|de · spite|de + spite, with no *of*|de + spite，后面不加 *of*
      moreover|a dirty hotel with rude staff too;a well-paid job that is also interesting;walking that is free and green|moreover adds a stronger point; nonetheless shows a contrast|moreover 表示补充；nonetheless 表示转折|nonetheless=nonetheless shows a contrast, but here two bad or two good points are added together=nonetheless 表示转折，而这里是两个同样好或同样坏的点相加;hence=hence shows a result, but dirt does not cause rude staff=hence 表示结果，而脏乱不会导致员工粗鲁|more · o · ver|more + over, one word|more + over，连写成一个词
      thus|a shorter road saving time;hard work leading to an easy pass;scarce water leading to sharing|thus shows a result or how something happens; nevertheless shows a contrast|thus 表示因此；nevertheless 表示转折|nevertheless=nevertheless shows a surprise, but a shorter road is expected to save time=nevertheless 表示出乎意料，而路更短本来就会省时间;likewise=likewise shows the same way, not the result of hard work or scarce water=likewise 表示同样，不是努力或缺水的结果|thus|th + us|th + us
      eventually|a bus that came after hours of waiting;a job found after a year of searching;getting used to something over time|eventually means in the end after a long time; immediately means at once|eventually 是终于；immediately 是立刻|immediately=immediately means at once, the opposite of after hours, after a year or over time=immediately 是立刻，和几小时后、一年后、需要时间正相反;previously=previously means before, but here the action comes at the end of the waiting=previously 是以前，而这里的动作在等待结束时才发生|e · ven · tu · al · ly|eventual + ly, with a double l|eventual + ly，双写 l
      obviously|someone who kept yawning;something everyone knows about drinking and driving;someone who was crying|obviously means easy to see or understand; allegedly means only claimed|obviously 是显然；allegedly 是据称|allegedly=allegedly means someone claims it without proof, but yawning and crying are plain to see and everyone knows it=allegedly 是有人声称而无证据，但打哈欠、哭泣看得见，这件事也人人都知道;supposedly=supposedly means people say it though it may be false, not something you can see for yourself=supposedly 是据说但可能不实，不是亲眼看得到的事|ob · vi · ous · ly|obvious + ly|obvious + ly
      certainly|not taking a phone while in the garden all day;promising to be at a meeting;the best pizza ever eaten|certainly means without any doubt; allegedly means people say it without proof|certainly 是肯定；allegedly 是据称|allegedly=allegedly means others claim it without proof, not something you say firmly about yourself=allegedly 是别人无证据的说法，不是你对自己坚定的表态;reportedly=reportedly means according to reports, not your own firm promise or your own opinion of a pizza=reportedly 是据报道，不是你自己的承诺或你对披萨的看法|cer · tain · ly|certain + ly|certain + ly
      sufficient|money to buy a car;two hours so nobody needs to rush;evidence to prove guilt|sufficient means enough; insufficient means not enough|sufficient 是足够的；insufficient 是不足的|insufficient=insufficient means not enough, but here enough means nobody rushes, and not having it lets a man go free=insufficient 是不够的，而这里够了才不用赶，不够才会放人;efficient=efficient means working well without waste, not enough for a purpose=efficient 是高效的，不是足够的|suf · fi · cient|suf + fi + cient, with a double f|suf + fi + cient，双写 f
      equal|the law treating everyone the same;the same pay for the same work;pieces all the same size|equal means the same in size or rights; unequal means different|equal 是平等的、相等的；unequal 是不平等的|unequal=unequal means not the same, the opposite of treating everyone the same or pieces of the same size=unequal 是不相等的，和一视同仁或大小相同正相反;equipped=equipped means having the tools you need, not the same in size or rights=equipped 是装备好的，不是大小或权利相同|e · qual|e + qual, with qu said like *kw*|e + qual，qu 读作 *kw*
      tend|eating more when stressed;rain in spring;older drivers having fewer accidents|to tend to do something is to usually do it; to tempt is to make someone want something|tend 是往往；tempt 是引诱|tempt/tempts/tempted=tempt means to make someone want something, not to usually do or be something=tempt 是引诱，不是往往会做;reinforce/reinforces/reinforced=reinforce means to make something stronger, not to usually do something=reinforce 是加强，不是往往会做|tend|t-e-n-d, not *tempt*|t-e-n-d，不要写成 *tempt*
    `,
  },
});

const effort = vocabularyTopic({
  id: "b1-words-learning-and-effort",
  title: t("Learning and Effort", "学习和努力"),
  summary: t(
    "Acquiring and adapting; struggling and hesitating; inspiring; lectures and pronunciation; achievement and satisfaction.",
    "习得和适应；挣扎和犹豫；激励；讲座和发音；成就和满足。",
  ),
  intro: t(
    "At first I **struggled** with English **pronunciation**, and I **hesitated** before I spoke. A great teacher **inspired** me, and now I can follow a **lecture** in English. That is my biggest **achievement**! These words help you talk about learning and hard work.",
    "起初我在英语 **pronunciation**（发音）上 **struggled**（很吃力），开口前总是 **hesitated**（犹豫）。一位好老师 **inspired**（激励）了我，现在我能听懂英语 **lecture**（讲座）了。这是我最大的 **achievement**（成就）！这些词帮你谈论学习和努力。",
  ),
  prerequisites: ["b1-words-study-skills"],
  words: [
    word(
      "achievement achievements",
      "something good that you have done through hard work",
      "成就",
      "Winning the prize was a great {achievement} after years of work. | The moon landing was one of the greatest {achievements} in history.|failures agreements | Her {achievements} at school, top marks in every subject, were impressive.|failures agreements",
      "failure agreement",
      "accomplishment triumph",
    ),
    word(
      "acquire acquires acquired acquiring",
      "to get or learn something, such as a skill or a language",
      "获得；习得",
      "Children {acquire} languages quickly by listening to the people around them. | She {acquired} a taste for coffee while living in Italy, though she hated it before.|required lost | He has {acquired} new skills at work by training every week.|required lost",
      "require lose",
      "acquisition",
    ),
    word(
      "adapt adapts adapted adapting",
      "to change so that you fit a new situation; to change something for a new use",
      "适应；改编",
      "Animals must {adapt} to changes in their environment. | She {adapted} quickly to life in a new country.|adopted abolished | The book was {adapted} for television as a six-part series.|adopted abolished",
      "adopt abolish",
      "adjust",
    ),
    word(
      "struggle struggles struggled struggling",
      "to try very hard to do something difficult",
      "努力；挣扎",
      "Many new students {struggle} with managing their time and often fall behind. | She {struggled} for years before she finally passed her driving test.|succeeded relaxed | He was {struggling} to stay motivated after losing his job.|succeeding relaxing",
      "succeed relax",
    ),
    word(
      "hesitate hesitates hesitated hesitating",
      "to pause before you do or say something, because you are not sure",
      "犹豫；迟疑",
      "If you have any questions, don't {hesitate} to ask. | She {hesitated} for a moment, unsure, before opening the door.|deliberated tempted | He {hesitates}, unsure what to say, whenever someone asks him a direct question.|deliberates tempts",
      "deliberate tempt",
      "deliberate",
    ),
    word(
      "inspire inspires inspired",
      "to give someone the wish and the ideas to do something",
      "激励；启发",
      "Reading her story, I felt {inspired} and decided to become a doctor.|discouraged inspected | Great teachers {inspire} their students and fill them with new ideas. | The film's idea came from real life: it was {inspired} by a true story.|discouraged inspected",
      "discourage inspect",
      "motivate",
    ),
    word(
      "lecture lectures",
      "a talk to students or other people about a subject",
      "讲座；讲课",
      "The {lecture} starts at nine in the main hall, where 300 students listen to the professor. | I missed two {lectures} last week, so I borrowed my friend's notes on the talks.|lecturers seminars | She gave a {lecture} on climate change to a hall full of students.",
      "lecturer seminar",
      "seminar",
    ),
    word(
      "pronunciation",
      "the way a word is said",
      "发音",
      "Her {pronunciation} is almost perfect: when she speaks English, she sounds like a native. | English {pronunciation} doesn't always follow the spelling. | Listen and repeat to improve your {pronunciation}.",
      "punctuation jargon",
    ),
    word(
      "satisfaction",
      "the pleasant feeling when you have achieved something or got what you wanted",
      "满足；满意",
      "There is great {satisfaction} in finishing a difficult job. | Customer {satisfaction} is our first priority. | She smiled with {satisfaction} at her finished painting.",
      "apathy complacency",
      "fulfillment",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *struggle* is to try hard at something difficult, and to *hesitate* is to stop before you act because you are not sure. To *inspire* someone is to give them the wish to do something. Look for *difficult*, *unsure* or *decided to*.",
        "*struggle* 是费力地做难事，*hesitate* 是因不确定而犹豫。*inspire* 是激励某人想去做某事。找 *difficult*、*unsure* 或 *decided to*。",
      ),
      meaning: t(
        "To *acquire* is to get or learn something, and to *adapt* is to change to fit something new. An *achievement* is something good you have done, and *satisfaction* is the good feeling it gives you.",
        "*acquire* 是获得、习得，*adapt* 是改变以适应新情况。*achievement* 是你做成的好事，*satisfaction* 是它带给你的满足感。",
      ),
      spell: t(
        "*Pronunciation* is spelled with nun, not noun, though *pronounce* has ou. *Achievement* keeps the e of *achieve*, and *acquire* starts with acq.",
        "*pronunciation* 拼作 nun，不是 noun，虽然 *pronounce* 有 ou。*achievement* 保留 *achieve* 的 e，*acquire* 以 acq 开头。",
      ),
    },
    notes: `
      achievement|a prize won after years of work;the moon landing in history;top marks in every subject|an achievement is something good done through hard work; a failure is not succeeding|achievement 是成就；failure 是失败|failure/failures=a failure is not succeeding, the opposite of winning a prize, landing on the moon or top marks=failure 是失败，和获奖、登月、门门第一正相反;agreement/agreements=an agreement is a decision people share, not a success won through hard work=agreement 是协议，不是努力换来的成就|a · chieve · ment|achieve + ment, keeping the e|achieve + ment，保留 e
      acquire|languages learned by listening;a taste for coffee gained in Italy;skills gained by training every week|to acquire is to get or learn something new; to lose is to stop having it|acquire 是获得、习得；lose 是失去|require/required=require means to need something, not to get or learn it=require 是需要，不是获得或学会;lose/lost=lose means to stop having something, the opposite of learning languages, a taste or new skills=lose 是失去，和学会语言、养成口味或掌握技能正相反|ac · quire|ac + quire, with a c before the q|ac + quire，q 前有 c
      adapt|animals and a changing environment;life in a new country;a book made into a TV series|to adapt is to change to fit something new; to adopt is to take as your own|adapt 是适应、改编；adopt 是采用、收养|adopt/adopted=adopt means to take a child or an idea as your own, not to change to fit=adopt 是收养或采用，不是改变以适应;abolish/abolished=abolish means to end officially, not to fit a new life or become a TV series=abolish 是正式废除，不是适应新生活或改编成电视剧|a · dapt|a + dapt, with a, not *adopt*|a + dapt，是 a，不要写成 *adopt*
      struggle|new students falling behind;years of trying to pass a driving test;staying motivated after losing a job|to struggle is to try very hard at something difficult; to succeed is to do it well|struggle 是费力挣扎；succeed 是成功|succeed/succeeded/succeeding=succeed means to do something well, not to find it hard=succeed 是成功，不是费力挣扎;relax/relaxed/relaxing=relax means to rest and stop trying, the opposite of trying very hard=relax 是放松休息，和拼命努力正相反|strug · gle|a double g before -le|-le 前双写 g
      hesitate|questions you should ask freely;a pause before opening a door;not knowing what to say to a direct question|to hesitate is to pause because you are unsure; to deliberate is to think carefully for a long time|hesitate 是犹豫停顿；deliberate 是长时间考虑|deliberate/deliberated/deliberates=deliberate means to think carefully for a long time, not to pause for a moment=deliberate 是长时间仔细考虑，不是短暂停顿;tempt/tempted/tempts=tempt means to make someone want something, not to pause because you are unsure=tempt 是引诱，不是犹豫停顿|hes · i · tate|hes + i + tate, with one s and one t in the middle|hes + i + tate，中间一个 s、一个 t
      inspire|deciding to become a doctor after a story;filling students with new ideas;a film whose idea came from real life|to inspire is to give someone the wish and ideas to act; to discourage is to take that wish away|inspire 是激励、启发；discourage 是使泄气|discourage/discouraged=discourage means to make someone lose the wish to act, the opposite of deciding to become a doctor or being filled with ideas=discourage 是使泄气，和决定当医生或充满新想法正相反;inspect/inspected=inspect means to look at something carefully to check it, not to give someone ideas=inspect 是仔细检查，不是给人启发|in · spire|in + spire|in + spire
      lecture|300 students listening to a professor;talks a friend took notes on;a talk on climate change to a full hall|a lecture is a talk to many students; a seminar is a small group discussion|lecture 是讲座课；seminar 是研讨课|lecturer/lecturers=lecturer is the person who gives the talk, not the talk that starts at nine or that you miss=lecturer 是讲课的人，不是九点开始或被错过的那堂课;seminar/seminars=seminar is a small group discussion, not one person talking to a hall full of students=seminar 是小组讨论，不是一个人对满堂学生讲话|lec · ture|lect + ure|lect + ure
      pronunciation|speaking English like a native;the way English words sound compared with their spelling;listening and repeating|pronunciation is how words sound; punctuation is commas and full stops in writing|pronunciation 是读音；punctuation 是书面上的标点|punctuation=punctuation is commas and full stops in writing, not the way words sound when you speak or listen=punctuation 是书面标点，不是说话和听时词的读音;jargon=jargon is the special words of a job, not how words sound=jargon 是行业术语，不是词的读音|pro · nun · ci · a · tion|*nun* in the middle, without the o of *pronounce*|中间是 *nun*，没有 *pronounce* 里的 o
      satisfaction|finishing a difficult job;customers' happiness with a service;a finished painting|satisfaction is the pleasure of achieving something; fulfillment is the happiness of doing something important|satisfaction 是满足；fulfillment 是成就感|apathy=apathy is a lack of interest, not a pleasant feeling of achievement=apathy 是冷漠，不是有所成就的愉快;complacency=complacency is being too pleased with yourself to keep trying, not the pleasure of a job done=complacency 是自满懈怠，不是完成工作的愉快|sat · is · fac · tion|satis + faction|satis + faction
    `,
  },
});

const society = vocabularyTopic({
  id: "b1-words-government-and-society",
  title: t("Government and Society", "政府和社会"),
  summary: t(
    "Authorities, policies and republics; justice and permits; battles and the military; seniors; settling in a place.",
    "当局、政策和共和国；正义和许可证；战斗和军队；老年人；定居。",
  ),
  intro: t(
    "The country became a **republic** after a long **battle**. Today the **authorities** make **policies** for everyone: free buses for **seniors**, fair courts for **justice**, and **permits** for building. These words help you talk about government and society.",
    "这个国家经过长期 **battle**（战斗）成为 **republic**（共和国）。如今 **authorities**（当局）为所有人制定 **policies**（政策）：**seniors**（老年人）免费坐公交，法院公正维护 **justice**（正义），建房要有 **permits**（许可证）。这些词帮你谈论政府和社会。",
  ),
  prerequisites: ["b1-words-crime"],
  words: [
    word(
      "authority authorities",
      "the power to give orders; an official organization; an expert",
      "权力；当局；权威",
      "The local {authorities} closed the road after the flood.|regimes republics | Teachers need {authority} in the classroom. | She is the leading {authority} on Chinese art: experts ask her for advice.",
      "regime republic",
    ),
    word(
      "policy policies",
      "a plan of what to do that a government, a company or a person has agreed on",
      "政策；方针",
      "The government has changed its {policy} on immigration. | The company has a strict {policy} on phones at work. | Their new {policies} will help small businesses.|regimes monarchies",
      "regime monarchy",
    ),
    word(
      "republic republics",
      "a country with an elected president and no king or queen",
      "共和国",
      "France is a {republic}, so it has no king. | The {republic} was founded in 1949, with an elected president. | The country became a {republic} when the king left.",
      "monarchy regime",
    ),
    word(
      "battle battles",
      "a fight between armies; a struggle",
      "战役；斗争",
      "Thousands of soldiers died in the {battle}. | She lost her {battle} with cancer. | The {battle} took place near the river, and both armies lost many men.",
      "treaty ally",
      "war conflict",
    ),
    word(
      "military",
      "of soldiers or an army; a country's armed forces",
      "军事的；军队",
      "He did two years of {military} service in the army. | The {military} sent planes and soldiers to help after the flood. | There is a {military} base near the coast with ships and soldiers.",
      "artificial automatic",
    ),
    word(
      "justice",
      "fair treatment of people; the system of law courts and punishment",
      "公正；司法",
      "The victims' families are still waiting for {justice}, for the killer to be tried. | The criminal {justice} system is too slow. | She has a strong sense of {justice} and always defends the weak.",
      "injustice juice",
    ),
    word(
      "permit permits permitted permitting",
      "to allow something; a document that allows you to do something",
      "允许；许可证",
      "Photography is not {permitted} in the museum, so please put your camera away.|prohibited permeated | You need a {permit} to fish here.|ban fine | Weather {permitting}, the match will start at noon.|prohibiting permeating",
      "prohibit permeate",
      "legalize",
    ),
    word(
      "senior seniors",
      "an older person, especially one over 60; higher in rank",
      "老年人；高级的",
      "The bus is free for {seniors} over 65.|toddlers infants | The club offers gentle yoga for retired {seniors}.|toddlers infants | She is the {senior} doctor on the ward, with thirty years' experience.",
      "toddler infant",
    ),
    word(
      "settle settles settled settling",
      "to go and live in a place and make it your home",
      "定居",
      "After years of travel, they {settled} in a small town and made it their home.|migrated declined | My grandparents {settled} here in the 1950s and never left.|migrated declined | Farmers {settled} along the river because the land was good.|migrated declined",
      "migrate decline",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "The *authorities* are the people with power to decide, and a *policy* is their plan. A *permit* is a paper that allows you to do something. Look for *closed the road*, *plan* or *allowed*.",
        "*authorities* 是有权决定的机构，*policy* 是他们的方针。*permit* 是许可证。找 *closed the road*、*plan* 或 *allowed*。",
      ),
      meaning: t(
        "A *republic* has a president and no king. *Military* is about soldiers and the army, and a *battle* is a fight between armies. To *settle* in a place is to make it your home, and a *senior* is an older person.",
        "*republic* 是共和国，有总统、没有国王。*military* 指军队、军事，*battle* 是军队之间的战斗。*settle* 是定居，*senior* 是老年人。",
      ),
      spell: t(
        "*Authority* ends in -ity, *military* ends in -ary, and *permitted* doubles the t.",
        "*authority* 以 -ity 结尾，*military* 以 -ary 结尾，*permitted* 双写 t。",
      ),
    },
    notes: `
      authority|officials who closed a road;the power teachers need;an expert others ask|authority is power, an official organization or an expert; a regime is a government|authority 是权力、当局、权威；regime 是政权|regime/regimes=a regime is a whole government, not the local officials who close a road or an art expert=regime 是整个政权，不是封路的地方官员或艺术专家;republic/republics=a republic is a country, not power in a classroom or an expert=republic 是国家，不是课堂上的威信或专家|au · thor · i · ty|author + ity|author + ity
      policy|rules on immigration;rules on phones at work;plans to help small businesses|a policy is an agreed plan of what to do; a regime is a government|policy 是政策；regime 是政权|regime/regimes=a regime is a government, not a plan on immigration or phones=regime 是政权，不是关于移民或手机的方针;monarchy/monarchies=a monarchy is a system with a king, not a plan about phones or businesses=monarchy 是君主制，不是关于手机或企业的计划|pol · i · cy|poli + cy, not *police*|poli + cy，不要写成 *police*
      republic|France with no king;a country with an elected president;a country after a king left|a republic has an elected president and no king; a monarchy has a king or queen|republic 是共和国；monarchy 是君主制|monarchy=a monarchy has a king, but here there is no king or he left=monarchy 有国王，而这里没有国王或国王走了;regime=a regime is often not elected, but here there is an elected president=regime 往往不经选举，而这里有民选总统|re · pub · lic|re + public|re + public
      battle|thousands of soldiers dying;a struggle with cancer;a fight near a river|a battle is one fight; a treaty is a written agreement|battle 是战役、斗争；treaty 是条约|treaty=a treaty is a written agreement, not a fight where soldiers die=treaty 是书面协议，不是让士兵丧命的战斗;ally=an ally is a friend who helps, not a fight or a struggle=ally 是帮助你的盟友，不是战斗或斗争|bat · tle|a double t, and -le at the end|双写 t，以 -le 结尾
      military|two years in the army;planes and soldiers after a flood;a base with ships and soldiers|military means of soldiers and armies; artificial means made by people, not natural|military 是军事的；artificial 是人造的|artificial=artificial means made by people instead of natural, not to do with soldiers=artificial 是人造的，和军人无关;automatic=automatic means working by itself, which has nothing to do with an army=automatic 是自动的，和军队无关|military service · a military base|*military* has i three times: m · i · l · i · t · a · r · y|*military* 里有三个 i
      justice|a killer tried for the victims' families;the system of courts that is too slow;defending the weak|justice is fair treatment and the law courts; injustice is unfair treatment|justice 是公正、司法；injustice 是不公|injustice=injustice is unfair treatment, not what families wait for or what someone who defends the weak believes in=injustice 是不公，不是家属期待或保护弱者的人所信奉的;juice=juice is a drink made from fruit, not fair treatment or the courts=juice 是果汁，不是公正或法院|jus · tice|jus + tice|jus + tice
      permit|photography not allowed so cameras go away;a document needed to fish;a match that starts if the weather allows|to permit is to allow, and a permit is a paper that allows you; to prohibit is to ban|permit 是允许、许可证；prohibit 是禁止|prohibit/prohibited/prohibiting=prohibit means to ban, but not banned would not make you put your camera away, and bad weather is what stops a match=prohibit 是禁止，不被禁止就不必收起相机，而能阻止比赛的是坏天气;permeate/permeated/permeating=permeate means to spread through every part of something, not to allow it=permeate 是渗透，不是允许;ban=a ban stops you from fishing, it does not let you fish=ban 是禁令，不会让你可以钓鱼;fine=a fine is money you pay for breaking a rule, not a paper that lets you fish=fine 是罚款，不是允许你钓鱼的证件|per · mit|per + mit, doubling the t in *permitted*|per + mit，*permitted* 里双写 t
      senior|a free bus over 65;yoga for the retired;a doctor with thirty years' experience|a senior is an older person or higher in rank; a toddler is a young child|senior 是老年人、高级的；toddler 是幼儿|toddler/toddlers=a toddler is about two, not over 65, retired or a doctor=toddler 大约两岁，不会超过 65 岁、退休或当医生;infant/infants=an infant is a baby, not someone retired or with thirty years' experience=infant 是婴儿，不会退休，也没有三十年经验|sen · ior|sen + ior|sen + ior
      settle|making a small town home;grandparents who never left;farmers staying by a good river|to settle is to go and live in a place for good; to migrate is to keep moving|settle 是定居；migrate 是迁移|migrate/migrated=migrate means to move away, but here people stay and make a home=migrate 是迁走，而这里人们留下安家;decline/declined=decline means to become fewer, not to make a home=decline 是减少，不是安家|set · tle|a double t, and -le at the end|双写 t，以 -le 结尾
    `,
  },
});

const plans = vocabularyTopic({
  id: "b1-words-plans-and-trade",
  title: t("Plans and Trade", "计划和贸易"),
  summary: t(
    "Exports and imports; funds; decisions, strategies and targets; competitions, collections and agreements.",
    "出口和进口；资金；决定、战略和目标；竞争、收藏和协议。",
  ),
  intro: t(
    "Our company **exports** tea and **imports** machines. This year we made a big **decision**: a new **strategy** to sell online, with a **target** of a million customers. These words help you talk about plans, business and trade.",
    "我们公司 **exports**（出口）茶叶，**imports**（进口）机器。今年我们做了一个重大 **decision**（决定）：采用网上销售的新 **strategy**（战略），**target**（目标）是一百万名顾客。这些词帮你谈论计划、商业和贸易。",
  ),
  prerequisites: ["b1-words-business"],
  words: [
    word(
      "export exports exported exporting",
      "to sell goods to another country; something sold to another country",
      "出口；出口商品",
      "China {exports} electronics, sending them to many countries.|imports consumes | Coffee, grown here and sold abroad, is the country's main {export}. | The company {exported} goods worth two million dollars, selling them to buyers abroad.|imported consumed",
      "import expert",
    ),
    word(
      "import imports imported importing",
      "to buy goods from another country; something bought from another country",
      "进口；进口商品",
      "Japan has little oil of its own, so it {imports} most of its oil from abroad.|exports produces | The country grows little food, so it must {import} most of what it eats. | Bananas cannot grow in Britain, so every banana sold there has been {imported}.|exported produced",
      "export produce",
    ),
    word(
      "fund funds",
      "an amount of money kept for a purpose; money that is available",
      "基金；资金",
      "We are raising money for a school {fund} that will buy new computers. | The {fund} pays for students' books. | The museum is short of {funds} and may have to close.|debts fines",
      "debt fine",
      "funding",
    ),
    word(
      "decision decisions",
      "a choice that you make after thinking",
      "决定",
      "It was a hard {decision} to leave my job, and I thought about it for weeks. | Who made the {decision} to close the school? | We need a {decision} by Friday: yes or no.",
      "division precision",
    ),
    word(
      "strategy strategies",
      "a plan for reaching a goal, often over a long time",
      "战略；策略",
      "The company needs a new marketing {strategy} to decide how it will win more customers. | Our {strategy} is to sell more online and close some shops. | What's your {strategy} for winning the game: attack or defend?",
      "tragedy budget",
    ),
    word(
      "target targets",
      "a result that you try to reach; a thing that you aim at",
      "目标；靶子",
      "We met our sales {target} for the year, selling the 5,000 cars we aimed for. | The {target} is to plant a million trees by 2030. | The arrow hit the {target} in the very center.",
      "market margin",
      "objective",
    ),
    word(
      "competition competitions",
      "trying to be more successful than others; a contest",
      "竞争；比赛",
      "There is strong {competition} between the two shops, which both want the same customers. | {Competition} between sellers, each trying to win customers, keeps prices low. | She won first prize in a singing {competition}.",
      "cooperation completion",
    ),
    word(
      "collection collections",
      "a group of objects of the same kind brought together",
      "收藏品；收集",
      "The museum has a fine {collection} of Chinese pottery, gathered over a hundred years. | He has a huge stamp {collection}: more than 5,000 stamps in forty albums. | The library's {collections} of old books and maps are open to the public.|corrections connections",
      "correction connection",
      "archive",
    ),
    word(
      "agreement agreements",
      "an arrangement or promise between people or countries",
      "协议；一致",
      "The Paris {agreement} on climate was signed in 2015 by almost every country. | The two countries reached an {agreement} on fishing. | We are in {agreement} about the main points.",
      "argument incentive",
      "regulation",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *export* is to sell to another country, and to *import* is to buy from one: they are opposites. Look for *sell abroad* or *buy from abroad*. A *target* is a result you aim for.",
        "*export* 是出口，*import* 是进口：两者相反。找 *sell abroad* 或 *buy from abroad*。*target* 是要达到的目标。",
      ),
      meaning: t(
        "A *strategy* is a long plan, and a *decision* is one choice. A *fund* is money kept for a purpose. An *agreement* is a promise between people, a *collection* is a group of things kept together, and a *competition* is trying to win.",
        "*strategy* 是长期计划，*decision* 是一次选择。*fund* 是专用资金。*agreement* 是协议，*collection* 是收藏，*competition* 是竞争。",
      ),
      spell: t(
        "*Decision* ends in -sion, *competition* in -tion, and *strategy* has a g said like j.",
        "*decision* 以 -sion 结尾，*competition* 以 -tion 结尾，*strategy* 的 g 读 j。",
      ),
    },
    notes: `
      export|electronics sent to many countries;coffee grown here and sold abroad;goods sold to buyers abroad|to export is to sell goods to another country; to import is to buy them from another country|export 是出口；import 是进口|import/imports/imported=import means to buy goods from another country, the opposite of sending and selling them abroad=import 是进口，和把货物卖到国外正相反;consume/consumes/consumed=consume means to use goods up yourself, not to send them to buyers abroad=consume 是自己消耗，不是卖给国外买家;expert=an expert is a person with special knowledge, and coffee is not a person=expert 是专家，咖啡不是人|ex · port|ex + port, like *import* with ex-|ex + port，和 *import* 只差前缀
      import|oil from abroad for a country with little;food for a country that grows little;bananas that cannot grow in Britain|to import is to buy goods from another country; to export is to sell them there|import 是进口；export 是出口|export/exports/exported=export means to sell goods to another country, which a country cannot do with what it lacks=export 是出口，一个国家无法出口自己缺少的东西;produce/produces/produced=produce means to make or grow something yourself, the opposite of having little oil or growing little food=produce 是自己生产，和缺油、缺粮正相反|im · port|im + port, with m before p|im + port，p 前是 m
      fund|money raised to buy new computers;money that pays for students' books;money a museum lacks|a fund is money kept for a purpose; a debt is money owed|fund 是基金、资金；debt 是债务|debt/debts=a debt is money you owe, not money kept to buy things or pay for books=debt 是欠款，不是留着买东西、付书钱的资金;fine/fines=a fine is money paid as a punishment, not money kept for a purpose=fine 是罚款，不是为某用途留存的钱|fund|f + und, not *found*|f + und，别写成 *found*
      decision|weeks of thought about leaving a job;the choice to close a school;a yes or no by Friday|a decision is a choice you make; a division is a split into parts|decision 是决定；division 是分割|division=a division is a split into parts or a section of a company, not a choice such as yes or no=division 是划分或部门，不是是或否的选择;precision=precision is being exact and accurate, not a choice you think about and make=precision 是精确，不是经过思考做出的选择|de · ci · sion|decide with -de changed to -sion|decide 的 -de 改成 -sion
      strategy|a marketing plan to win more customers;selling online and closing shops;attacking or defending to win a game|a strategy is a plan to reach a goal; a budget is the money you can spend|strategy 是战略；budget 是预算|tragedy=a tragedy is a very sad event or play, not a plan for winning customers or games=tragedy 是悲剧，不是赢得客户或比赛的计划;budget=a budget is an amount of money to spend, not a plan for how to win or what to sell=budget 是预算，不是怎么赢、卖什么的计划|strat · e · gy|strat + egy, with a g before the y|strat + egy，y 前是 g
      target|5,000 cars sold as aimed for;a million trees to plant by 2030;the very center the arrow hit|a target is a result or a thing you aim at; a market is where things are sold|target 是目标、靶子；market 是市场|market=a market is where goods are bought and sold, not a number you aim for or something an arrow hits=market 是市场，不是瞄准的数字或箭射中的东西;margin=a margin is an edge or the difference between cost and price, not the result you aim for=margin 是边缘或利润差额，不是瞄准的结果|tar · get|tar + get|tar + get
      competition|two shops wanting the same customers;sellers each trying to win customers;a singing contest with a first prize|competition is trying to beat others; cooperation is working together|competition 是竞争；cooperation 是合作|cooperation=cooperation is working together, the opposite of each trying to win the same customers or a prize=cooperation 是合作，和争夺客户或奖项正相反;completion=completion is the finishing of something, not a contest or the trying to win=completion 是完成，不是竞争或比赛|com · pe · ti · tion|compet + ition, with a single t each time|compet + ition，每处只有一个 t
      collection|Chinese pottery gathered over a hundred years;5,000 stamps in forty albums;old books and maps open to the public|a collection is a group of objects kept together; a connection is a link between things|collection 是收藏品；connection 是联系|correction/corrections=correction is a change that fixes a mistake, not a group of objects kept together=correction 是改正错误，不是收在一起的一批物品;connection/connections=connection is a link between things, not a group of pottery, stamps or books=connection 是事物之间的联系，不是一批陶器、邮票或书|col · lec · tion|a double l, then -tion|双写 l，结尾是 -tion
      agreement|a deal on climate signed by almost every country;two countries settling fishing;people sharing a view on the main points|an agreement is an arrangement both sides accept; an argument is a quarrel|agreement 是双方接受的约定；argument 是争吵|argument=argument is a quarrel between people who disagree, the opposite of a deal both sides sign=argument 是意见不合的争吵，和双方签署的协议正相反;incentive=incentive is a reward that encourages people, not a deal between countries or a shared view=incentive 是鼓励人的好处，不是国家之间的协议或一致的看法|a · gree · ment|agree + ment, with the double e kept|agree + ment，保留两个 e
    `,
  },
});

/** topics are the word topics this file adds to B1. */
export const topics: readonly TopicDef[] = [ideas, proving, linking, effort, society, plans].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [ideas, proving, linking, effort, society, plans].map((v) => v.batch);
