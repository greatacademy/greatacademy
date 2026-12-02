// More words of B2, fourth part: words of jobs, movements, tools, danger and the past from the Ministry of Education's
// senior selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const jobs = vocabularyTopic({
  id: "b2-words-jobs-and-roles",
  title: t("Jobs and Roles", "职业和角色"),
  summary: t(
    "Chairmen, clerks and consultants; salesmen and operators; chemists, photographers and politicians; applicants.",
    "主席、职员和顾问；推销员和操作员；化学家、摄影师和政治家；申请人。",
  ),
  intro: t(
    "Two hundred **applicants** wanted the job. The **chairman** of the company met the best ten with a **consultant**, while a **clerk** took notes and a **photographer** took pictures for the website. These words help you talk about the people who do different jobs.",
    "两百名 **applicants**（申请人）想要这份工作。公司 **chairman**（董事长）和一位 **consultant**（顾问）面试了最好的十个人，一名 **clerk**（职员）做记录，一名 **photographer**（摄影师）为网站拍照。这些词帮你谈论做不同工作的人。",
  ),
  prerequisites: ["b2-words-vocations"],
  words: [
    word(
      "chairman chairmen chairwoman chairwomen",
      "the person who leads a meeting, a committee or a company's board",
      "主席；董事长",
      "The {chairman} opened the meeting at nine o'clock.|clerk applicant | She became {chairwoman} of the company's board last year.|clerk photographer | The {chairman} asked everyone to vote.|applicant clerk",
      "clerk applicant",
    ),
    word(
      "salesman salesmen saleswoman saleswomen",
      "a person whose job is to sell things",
      "推销员；售货员",
      "The car {salesman} told us the price.|chemist politician | A {saleswoman} showed me three different phones.|chemist politician | {Salesmen} went from door to door selling books.|Chemists Politicians",
      "chemist politician",
    ),
    word(
      "clerk clerks",
      "a person who keeps records or does office work; someone who serves in a shop or hotel",
      "职员；店员",
      "The bank {clerk} counted the money.|chairman politician | I asked the {clerk} at the hotel desk for my key.|chairman consultant | She works as a {clerk} in a government office, keeping records.|chairman photographer",
      "chairman consultant",
    ),
    word(
      "chemist chemists",
      "a scientist who studies what substances are made of and how they change; in Britain, a person or shop that sells medicines",
      "化学家；药剂师；药店",
      "Marie Curie was a famous {chemist}.|salesman clerk | Go to the {chemist}'s and buy some medicine for your cold.|salesman clerk | The {chemist} mixed the two liquids in the lab.|operator salesman",
      "salesman operator",
    ),
    word(
      "operator operators",
      "a person who works a machine; a person who connects telephone calls; a company that runs a service",
      "操作员；接线员；运营商",
      "The crane {operator} lifted the steel into the air.|applicant chemist | Call the {operator} and ask for the number.|applicant consultant | My phone {operator} sends the bill every month.|applicant chemist",
      "applicant chemist",
    ),
    word(
      "photographer photographers",
      "a person who takes photos, often as a job",
      "摄影师",
      "The wedding {photographer} took 500 pictures.|politician consultant | {Photographers} waited outside the hotel to see the film star.|Politicians Applicants | She works as a {photographer} for a nature magazine.|politician clerk",
      "politician consultant",
    ),
    word(
      "politician politicians",
      "a person whose job is in politics, especially someone elected",
      "政治家；政客",
      "The {politician} promised to build more schools.|photographer clerk | {Politicians} from both parties voted for the new law.|Photographers Salesmen | Voters didn't believe the {politician}'s promises.|photographer operator",
      "photographer operator",
    ),
    word(
      "consultant consultants",
      "a person whose job is to give expert advice; in Britain, a senior hospital doctor",
      "顾问；（英国）高级专科医生",
      "The company paid a {consultant} to advise on its plans.|applicant clerk | She works as a computer {consultant}.|applicant chairman | The {consultant} at the hospital looked at my test results.|applicant salesman",
      "applicant clerk",
    ),
    word(
      "applicant applicants",
      "a person who asks for a job, a place at a school or something official",
      "申请人",
      "There were 200 {applicants} for the job.|consultants chairmen | Every {applicant} must fill in this form.|operator photographer | The university chose ten {applicants} from a thousand.|consultants clerks",
      "consultant operator",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *chairman* leads a meeting or a board, a *clerk* keeps records or serves at a desk, and a *consultant* gives expert advice. An *applicant* asks for a job or a place.",
        "*chairman* 主持会议或董事会，*clerk* 做记录或在柜台服务，*consultant* 提供专业建议。*applicant* 申请工作或名额。",
      ),
      meaning: t(
        "A *salesman* sells things, an *operator* works a machine or runs a service, and a *photographer* takes photos. A *chemist* studies substances or sells medicines, and a *politician* works in government.",
        "*salesman* 卖东西，*operator* 操作机器或经营服务，*photographer* 拍照。*chemist* 研究物质或卖药，*politician* 从政。",
      ),
      spell: t(
        "*Chairman* becomes *chairmen*, *chemist* has ch said k, and *politician* ends in -ician like *musician*.",
        "*chairman* 复数是 *chairmen*，*chemist* 的 ch 读 k，*politician* 和 *musician* 一样以 -ician 结尾。",
      ),
    },
    notes: `
      chairman|opening the meeting;the company's board;asking everyone to vote|a chairman leads a meeting or a board; a clerk keeps records in an office|chairman 是主席、董事长；clerk 是职员|clerk=a clerk keeps records and doesn't lead a meeting or a board=clerk 是办事员;applicant=an applicant is asking for a job, not leading the meeting=applicant 是申请人;photographer=a photographer takes photos, not leads a board=photographer 是摄影师|the chairman of the board · Madam Chairwoman|*chairman* is *chair* + *man*: the person in the chair. *Chairperson* or *chair* also works for anyone|*chairman* 是 *chair* 加 *man*，也可说 *chairperson* 或 *chair*
      salesman|the price of a car;showing three phones;door to door|a salesman sells things; a clerk works in an office or a shop|salesman 是推销员；clerk 是职员|chemist/Chemists=a chemist sells medicines or studies substances, not cars or books door to door=chemist 是药剂师或化学家;politician/Politicians=a politician works in government, not selling phones=politician 是政治家|a car salesman · a good saleswoman|*salesman* has an s in the middle: *sales* + *man*|*salesman* 中间有 s：*sales* 加 *man*
      clerk|counting money at a bank;a hotel desk;keeping records|a clerk keeps records or serves at a desk; a consultant gives expert advice|clerk 是职员；consultant 是顾问|chairman=a chairman leads meetings and doesn't count money at a desk=chairman 是主席;politician=a politician is elected and doesn't count bank money=politician 是政治家;consultant=a consultant gives expert advice, not room keys=consultant 是顾问;photographer=a photographer takes photos, not keeps records=photographer 是摄影师|a bank clerk · a hotel clerk|*clerk* is said *clark* in British English and *clurk* in American|*clerk* 英式读 *clark*，美式读 *clurk*
      chemist|Marie Curie;medicine for a cold;two liquids in a lab|a chemist is a scientist of substances or someone who sells medicines; an operator works a machine|chemist 是化学家、药剂师；operator 是操作员|salesman/salesman's=a salesman sells cars or books, not medicine for a cold in a lab=salesman 是推销员;clerk/clerk's=a clerk works in an office and isn't a famous scientist=clerk 是职员;operator=an operator works a machine or a phone line, not mixes liquids=operator 是操作员|a research chemist · at the chemist's|*chemist* has ch said k, like *chemistry*|*chemist* 的 ch 读 k
      operator|a crane lifting steel;asking for a number;a phone bill|an operator works a machine or runs a service; an applicant asks for a job|operator 是操作员、运营商；applicant 是申请人|applicant=an applicant asks for a job and doesn't lift steel or send bills=applicant 是申请人;chemist=a chemist studies substances or sells medicine, not works a crane=chemist 是化学家;consultant=a consultant gives advice and doesn't connect calls=consultant 是顾问|a machine operator · a tour operator|*operator* is *operate* + -or|*operator* 是 *operate* 加 -or
      photographer|500 wedding pictures;waiting outside for a film star;a nature magazine|a photographer takes photos; a novelist writes books|photographer 是摄影师；novelist 是小说家|politician/Politicians=a politician works in government, not takes wedding pictures=politician 是政治家;consultant=a consultant gives advice, not photos for a magazine=consultant 是顾问;Applicants=applicants are asking for jobs, not waiting to photograph a star=applicant 是申请人;clerk=a clerk keeps records, not takes pictures of nature=clerk 是职员|a press photographer · a wedding photographer|*photographer* puts the stress on *tog*: pho · TOG · ra · pher|*photographer* 重音在 TOG
      politician|promising schools;voting for a law;voters|a politician works in government and is often elected; a consultant gives expert advice|politician 是政治家；consultant 是顾问|photographer/Photographers=photographers take pictures and don't vote for laws=photographer 是摄影师;clerk=a clerk does office work and doesn't promise voters schools=clerk 是职员;Salesmen=salesmen sell things and don't vote in parliament=salesman 是推销员;operator=an operator works a machine and has no voters=operator 是操作员|a local politician · politicians and voters|*politician* ends in -ician, like *musician*: po · li · TI · cian|*politician* 和 *musician* 一样以 -ician 结尾
      consultant|advice on plans;computers;a hospital|a consultant gives expert advice; an applicant asks for a job|consultant 是顾问；applicant 是申请人|applicant=an applicant is asking for a job, not paid for advice=applicant 是申请人;clerk=a clerk does office work and isn't paid for expert advice=clerk 是职员;chairman=a chairman leads a board, not advises on computers=chairman 是主席;salesman=a salesman sells, and doesn't look at hospital test results=salesman 是推销员|a management consultant · a hospital consultant|*consultant* comes from *consult*, to ask for advice|*consultant* 来自 *consult*（咨询）
      applicant|200 for a job;filling in a form;a university choosing ten|an applicant asks for a job or a place; a consultant gives advice|applicant 是申请人；consultant 是顾问|consultants/consultant=consultants give advice and aren't chosen by a university from a thousand=consultant 是顾问;chairmen=chairmen lead boards and don't fill in forms for a job=chairman 是主席;operator=an operator works a machine, not asks for a job=operator 是操作员;photographer=a photographer takes photos and isn't filling in a form=photographer 是摄影师;clerks=clerks do office work and aren't asking for a place=clerk 是职员|a job applicant · successful applicants|*applicant* comes from *apply*: *apply* → *applicant*|*applicant* 来自 *apply*
    `,
  },
});

const moves = vocabularyTopic({
  id: "b2-words-bending-grabbing-and-staring",
  title: t("Bending, Grabbing and Staring", "弯腰、抓取和凝视"),
  summary: t("Chew and choke; shave; bend and stare; grab, drag, fetch and seize.", "咀嚼和噎住；刮胡子；弯腰和凝视；抓、拖、取和夺。"),
  intro: t(
    "The dog **grabbed** my shoe, **dragged** it under the table and began to **chew** it. I **bent** down and **stared** at it, and it ran off to **fetch** its ball instead. These words help you say what people and animals do with their hands, mouths and bodies.",
    "狗 **grabbed**（叼起）我的鞋，**dragged**（拖）到桌下开始 **chew**（啃）。我 **bent**（弯下腰）**stared**（盯着）它，它就跑去 **fetch**（叼回）自己的球了。这些词帮你说出人和动物用手、嘴和身体做的事。",
  ),
  prerequisites: ["b2-words-body-language"],
  words: [
    word(
      "chew chews chewed chewing",
      "to bite food again and again in your mouth before you swallow it",
      "咀嚼",
      "{Chew} your food well before you swallow.|Stare Fetch | Don't {chew} gum in class.|stare bend | The dog {chewed} my shoe.|stared fetched",
      "stare fetch",
    ),
    word(
      "choke chokes choked choking",
      "to be unable to breathe because something is in your throat; to stop someone breathing",
      "噎住；窒息",
      "He {choked} on a fish bone.|chewed shaved | Cut the grapes in half so the baby doesn't {choke}.|chew shave | The smoke was so thick that we started {choking}.|chewing staring",
      "chew shave",
    ),
    word(
      "shave shaves shaved shaving",
      "to cut hair off your face or body with a razor",
      "刮（胡子）；剃",
      "My father {shaves} every morning.|chews bends | He {shaved} off his beard for the summer.|chewed dragged | She {shaved} her head for charity.|dragged fetched",
      "chew drag",
    ),
    word(
      "bend bends bent bending",
      "to make something curve; to move the top of your body down",
      "弯曲；弯腰",
      "{Bend} your knees when you lift a heavy box.|Stare Chew | He {bent} down to pick up the coin.|stared chewed | The strong wind {bent} the young trees.|chewed shaved",
      "stare chew",
    ),
    word(
      "stare stares stared staring",
      "to look at someone or something for a long time",
      "盯着看",
      "It's rude to {stare} at people.|chew bend | She {stared} out of the window, thinking.|chewed shaved | Everyone {stared} at the man in the strange hat.|chewed fetched",
      "chew fetch",
    ),
    word(
      "grab grabs grabbed grabbing",
      "to take hold of something quickly and roughly",
      "抓住；抢",
      "The thief {grabbed} her bag and ran.|chewed bent | {Grab} my hand and I'll pull you up!|Stare Shave | Let's {grab} a sandwich before the train leaves.|stare bend",
      "stare bend",
    ),
    word(
      "drag drags dragged dragging",
      "to pull something heavy along the ground; to move something on a screen with a mouse",
      "拖；拽",
      "He {dragged} the heavy box across the floor.|chewed stared | {Drag} the file into the folder.|Chew Shave | The children {dragged} their feet because they didn't want to go.|chewed shaved",
      "chew stare",
    ),
    word(
      "fetch fetches fetched fetching",
      "to go and get someone or something and bring them back",
      "取来；接来",
      "Can you {fetch} me a glass of water?|stare chew | The dog {fetched} the ball.|stared bent | I'll {fetch} the children from school at four.|chew shave",
      "stare chew",
    ),
    word(
      "seize seizes seized seizing",
      "to take something suddenly and firmly; to take something by force or by law",
      "抓住；夺取；没收",
      "She {seized} my arm and pulled me back from the road.|stared chewed | Police {seized} drugs worth a million dollars.|stared fetched | {Seize} the chance while you can!|Stare Chew",
      "stare chew",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *chew* is to bite food again and again, and to *choke* is to be unable to breathe. To *shave* is to cut hair off with a razor, and to *bend* is to make something curve or move your body down.",
        "*chew* 是咀嚼，*choke* 是噎住。*shave* 是用剃刀刮，*bend* 是弯曲或弯腰。",
      ),
      meaning: t(
        "To *stare* is to look for a long time. To *grab* is to take hold quickly, to *seize* is to take suddenly and firmly, to *drag* is to pull along the ground, and to *fetch* is to go and bring back.",
        "*stare* 是盯着看。*grab* 是一把抓住，*seize* 是猛地抓住或夺取，*drag* 是拖，*fetch* 是去取来。",
      ),
      spell: t(
        "*Bend* becomes *bent*, *grab* doubles b in *grabbed*, and *seize* has e before i.",
        "*bend* 过去式是 *bent*，*grab* 双写 b 成 *grabbed*，*seize* 是 e 在 i 前。",
      ),
    },
    notes: `
      chew|food before swallowing;gum in class;a dog and a shoe|to chew is to bite food again and again; to choke is to be unable to breathe|chew 是咀嚼；choke 是噎住|Stare/stare/stared=to stare is to look for a long time, and you don't look gum=stare 是盯着看;Fetch/fetched=to fetch is to go and bring, not to bite food before swallowing=fetch 是取来;bend=to bend is to make something curve, not what you do with gum=bend 是弯曲|chew gum · chew your food|*chew* has ew said *oo*: it rhymes with *new*|*chew* 和 *new* 押韵
      choke|a fish bone;grapes and a baby;thick smoke|to choke is to be unable to breathe; to chew is to bite food|choke 是噎住、窒息；chew 是咀嚼|chewed/chew/chewing=chewing is safe and is what stops you choking=chew 是咀嚼;shaved/shave=shaving is cutting hair, nothing to do with a fish bone or a baby=shave 是刮;staring=staring is looking, and smoke doesn't start you looking=stare 是盯着看|choke on · choke back tears|*choke* rhymes with *smoke*|*choke* 和 *smoke* 押韵
      shave|every morning;a beard;a head for charity|to shave is to cut hair off with a razor; to chew is to bite food|shave 是刮胡子、剃；chew 是咀嚼|chews/chewed/chew=chewing is biting food, not cutting off a beard=chew 是咀嚼;bends=to bend is to make something curve, not something you do every morning to your face=bend 是弯曲;dragged/drag=to drag is to pull along the ground, not to cut off hair=drag 是拖;fetched=to fetch is to bring, and you can't fetch your head for charity=fetch 是取来|shave off · a close shave|*shave* drops e before -ing: *shaving*|*shave* 加 -ing 去 e：*shaving*
      bend|knees for a heavy box;picking up a coin;wind and young trees|to bend is to make something curve; to stare is to look for a long time|bend 是弯曲；stare 是盯着看|Stare/stared=staring is looking, and you don't stare down to pick up a coin=stare 是盯着看;Chew/chewed=chewing is biting food, and the wind can't chew trees=chew 是咀嚼;shaved=shaving cuts hair off, and the wind doesn't do that to trees=shave 是剃|bend down · bend the rules|*bend* has the past *bent*, like *send* and *sent*|*bend* 过去式 *bent*，和 *send*、*sent* 一样
      stare|being rude to people;out of the window;a strange hat|to stare is to look for a long time; to glance is to look quickly|stare 是盯着看；glance 是瞥一眼|chew/chewed=chewing is biting food, and you can't chew out of a window=chew 是咀嚼;bend=bending at people is not English=bend 是弯曲;shaved=shaving cuts hair, not looks out of a window=shave 是剃;fetched=to fetch is to bring, and *fetched at* is not English=fetch 是取来|stare at · stare into space|*stare* rhymes with *care*|*stare* 和 *care* 押韵
      grab|a thief and a bag;a hand to pull you up;a quick sandwich|to grab is to take hold of quickly; to drag is to pull along the ground|grab 是抓住；drag 是拖|chewed=chewing is biting food, not taking a bag and running=chew 是咀嚼;bent/bend=bending is making something curve, not taking a hand or a sandwich=bend 是弯曲;Stare/stare=staring is looking, and looking at a hand won't pull you up=stare 是盯着看;Shave=shaving is cutting hair, not holding a hand=shave 是剃|grab hold of · grab a bite|*grab* doubles b: *grabbed*, *grabbing*|*grab* 双写 b：*grabbed*
      drag|a heavy box;a file into a folder;feet that didn't want to go|to drag is to pull along the ground; to grab is to take hold of quickly|drag 是拖；grab 是抓|chewed/Chew=chewing is biting food, not pulling a box across the floor=chew 是咀嚼;stared=staring is looking, and looking doesn't move a box=stare 是盯着看;Shave/shaved=shaving cuts hair, not moves a file or feet=shave 是剃|drag your feet · drag and drop|*drag* doubles g: *dragged*, *dragging*|*drag* 双写 g：*dragged*
      fetch|a glass of water;a dog and a ball;children from school|to fetch is to go and bring back; to grab is to take hold of quickly|fetch 是取来；grab 是抓|stare/stared=staring is looking, and looking doesn't bring water=stare 是盯着看;chew=chewing is biting, and you don't chew a glass of water for someone=chew 是咀嚼;bent=bending is making something curve, and a dog doesn't bend a ball=bend 是弯曲;shave=you don't shave children from school=shave 是剃|fetch a doctor · go and fetch|*fetch* has tch, like *catch*|*fetch* 和 *catch* 一样以 tch 结尾
      seize|an arm by the road;police and drugs;a chance|to seize is to take suddenly and firmly, or by force; to fetch is to go and bring|seize 是抓住、没收；fetch 是取来|stared/Stare=staring is looking, and looking doesn't pull someone back or take a chance=stare 是盯着看;chewed/Chew=chewing is biting food, not an arm or a chance=chew 是咀嚼;fetched=police don't fetch drugs by force, they take them by law=fetch 是取来|seize the chance · seize power|*seize* breaks the rule: e before i. Say SEEZ|*seize* 是 e 在 i 前的例外，读 SEEZ
    `,
  },
});

const tools = vocabularyTopic({
  id: "b2-words-pipes-wires-and-nails",
  title: t("Pipes, Wires and Nails", "管道、电线和钉子"),
  summary: t(
    "Nails, wires and plugs; pipes, tubes and tanks; nets, drills and capsules.",
    "钉子、电线和插头；管道、管子和罐；网、钻和胶囊。",
  ),
  intro: t(
    "A water **pipe** burst under the kitchen, so the plumber came with a **drill**, a box of **nails** and some **wire**. He turned off the water **tank** and pulled out the **plug** of the washing machine. These words help you talk about the things that keep a house working.",
    "厨房下的水 **pipe**（管道）爆了，水管工带着 **drill**（电钻）、一盒 **nails**（钉子）和一些 **wire**（金属线）来了。他关掉水 **tank**（箱），拔掉洗衣机 **plug**（插头）。这些词帮你谈论让房子运转的东西。",
  ),
  prerequisites: ["b2-words-around-the-house"],
  words: [
    word(
      "nail nails nailed",
      "a thin pointed piece of metal you hit with a hammer; the hard part at the end of a finger or toe",
      "钉子；指甲",
      "He hit the {nail} with a hammer.|wire tube | Don't bite your {nails}!|wires pipes | She {nailed} the picture to the wall.|wired piped",
      "wire tube",
    ),
    word(
      "wire wires",
      "a long thin piece of metal like a thread; one that carries electricity",
      "金属线；电线",
      "The fence is made of {wire}.|nail capsule | Don't touch that {wire}: it carries electricity!|nail tank | The phone {wires} were cut in the storm.|nails tanks",
      "nail tank",
    ),
    word(
      "pipe pipes",
      "a tube that carries water, gas or oil; a tube for smoking tobacco",
      "管道；烟斗",
      "A water {pipe} burst and the kitchen flooded.|wire nail | The gas comes to the city in a long {pipe}.|nail plug | My grandfather smoked a {pipe}.|nail plug",
      "nail plug",
    ),
    word(
      "plug plugs plugged plugging",
      "the part on the end of a wire that you push into the wall to get electricity; a thing that fills a hole",
      "插头；塞子；接通电源",
      "Pull out the {plug} before you clean the machine.|pipe tank | {Plug} in the kettle.|Nail Drill | Put the {plug} in the bath and fill it with water.|net tank",
      "pipe tank",
    ),
    word(
      "tube tubes",
      "a long hollow pipe; a soft container you squeeze; in London, the underground railway",
      "管；软管；（伦敦）地铁",
      "Squeeze the {tube} of toothpaste from the bottom.|net nail | The doctor put a {tube} into his throat to help him breathe.|net plug | We took the {Tube} to Oxford Circus.|Net Tank",
      "net nail",
    ),
    word(
      "tank tanks",
      "a large container for liquid or gas; a heavy army vehicle with a big gun",
      "罐；箱；坦克",
      "Fill the {tank} with petrol.|net tube | We keep fish in a glass {tank}.|net plug | {Tanks} rolled into the city.|Nets Plugs",
      "net plug",
    ),
    word(
      "net nets",
      "material of string or rope with holes in it, used to catch fish or in games; the internet",
      "网；网络",
      "The fishermen pulled in their {nets}.|tanks tubes | The ball hit the {net}.|tank pipe | I found the answer on the {Net}.|Tank Pipe",
      "tank pipe",
    ),
    word(
      "drill drills drilled drilling",
      "a tool that makes holes; to make a hole with it; a practice done again and again",
      "钻；钻孔；操练",
      "He used a {drill} to make a hole in the wall.|net tank | They {drilled} for oil under the sea.|plugged nailed | We had a fire {drill} at school today.|net capsule",
      "net tank",
    ),
    word(
      "capsule capsules",
      "a small container of medicine that you swallow; a part of a spacecraft that holds people",
      "胶囊；太空舱",
      "Take one {capsule} three times a day.|tank net | The space {capsule} landed in the sea.|tube net | The doctor gave me some {capsules} for my cough.|tanks nets",
      "tank net",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *nail* is a pointed piece of metal you hammer in, a *wire* is a thin metal thread, and a *plug* goes into the wall for electricity. A *drill* makes holes.",
        "*nail* 是钉子，*wire* 是金属线、电线，*plug* 是插头。*drill* 是钻。",
      ),
      meaning: t(
        "A *pipe* carries water or gas, a *tube* is a long hollow pipe or a soft container you squeeze, and a *tank* is a big container. A *net* has holes for catching fish, and a *capsule* is a small container of medicine.",
        "*pipe* 输送水或气，*tube* 是管子或软管，*tank* 是大罐。*net* 是网，*capsule* 是胶囊。",
      ),
      spell: t(
        "*Plug* doubles g in *plugged*, *wire* rhymes with *fire*, and *tube* rhymes with *cube*.",
        "*plug* 双写 g 成 *plugged*，*wire* 和 *fire* 押韵，*tube* 和 *cube* 押韵。",
      ),
    },
    notes: `
      nail|a hammer;biting;a picture on the wall|a nail is a pointed piece of metal or the hard end of a finger; a wire is a thin metal thread|nail 是钉子、指甲；wire 是电线|wire/wires/wired=a wire is a thin metal thread, and you don't hit it with a hammer or bite it=wire 是金属线;tube=a tube is a long hollow pipe, not hit with a hammer=tube 是管子;pipes/piped=pipes carry water, and you don't bite them=pipe 是管道|hit the nail on the head · paint your nails|*nail* rhymes with *tail*|*nail* 和 *tail* 押韵
      wire|a fence;electricity;phones cut in a storm|a wire is a long thin piece of metal; a pipe is a tube for water or gas|wire 是金属线、电线；pipe 是管道|nail/nails=a nail is short and pointed, not a long thread for a fence=nail 是钉子;capsule=a capsule is a small container, not a fence=capsule 是胶囊;tank/tanks=a tank holds liquid and doesn't carry phone calls=tank 是罐|electric wire · a wire fence|*wire* rhymes with *fire*|*wire* 和 *fire* 押韵
      pipe|a flooded kitchen;gas for the city;a grandfather smoking|a pipe is a tube for water or gas, or for smoking; a wire carries electricity|pipe 是管道、烟斗；wire 是电线|wire=a wire carries electricity, not water=wire 是电线;nail=a nail is a short piece of metal, and nothing flows through it=nail 是钉子;plug=a plug goes into a socket, and nobody smokes it=plug 是插头|a water pipe · smoke a pipe|*pipe* rhymes with *ripe*|*pipe* 和 *ripe* 押韵
      plug|cleaning a machine;a kettle;a bath|a plug goes into the wall for electricity or fills a hole; a pipe carries water|plug 是插头、塞子；pipe 是管道|pipe=a pipe carries water, and you don't pull it out to clean a machine=pipe 是管道;tank=a tank is a big container, too big to put in a bath=tank 是罐;Nail=you don't nail in a kettle=nail 是钉;Drill=to drill is to make a hole, not to give a kettle electricity=drill 是钻;net=a net is full of holes and can't keep water in=net 是网|plug in · pull the plug|*plug* doubles g: *plugged*|*plug* 双写 g：*plugged*
      tube|toothpaste;breathing;Oxford Circus|a tube is a long hollow pipe or a container you squeeze; a tank is a big container|tube 是管子、地铁；tank 是罐|net/Net=a net is made of string with holes, and you can't squeeze toothpaste from it=net 是网;nail=a nail is solid, so air can't pass through=nail 是钉子;plug=a plug fills a hole, and doesn't help you breathe=plug 是塞子;Tank=a tank is a container or an army vehicle, not a train in London=tank 是坦克|a tube of toothpaste · take the Tube|*tube* rhymes with *cube*|*tube* 和 *cube* 押韵
      tank|petrol;fish;rolling into a city|a tank is a big container or an army vehicle; a tube is a long hollow pipe|tank 是罐、坦克；tube 是管|net/Nets=a net has holes and can't hold petrol or water=net 是网;tube=a tube is long and thin, too small to fill a car with petrol=tube 是管;plug/Plugs=a plug fills a hole, and fish don't live in it=plug 是塞子|a fuel tank · a fish tank|*tank* rhymes with *bank*|*tank* 和 *bank* 押韵
      net|fishermen;a ball;finding an answer|a net is material with holes, or the internet; a tank is a big container|net 是网、互联网；tank 是罐|tanks/tank/Tank=a tank is a container, not something fishermen throw into the sea or the internet=tank 是罐;tubes=tubes are long and hollow and can't catch fish=tube 是管;pipe/Pipe=a pipe carries water, and you don't find answers on it=pipe 是管道|a fishing net · on the Net|*net* rhymes with *get*, and *the Net* means *the internet*|*net* 和 *get* 押韵，*the Net* 指互联网
      drill|a hole in the wall;oil under the sea;fire at school|a drill makes holes, or is a practice done again and again; a nail is hit into a hole|drill 是钻、操练；nail 是钉子|net=a net catches fish and can't make holes=net 是网;tank=a tank holds liquid and doesn't make holes=tank 是罐;plugged=plugging fills a hole, not makes one for oil=plug 是塞住;nailed=nailing fixes things together, not finds oil=nail 是钉;capsule=a capsule is a small container, not a school practice=capsule 是胶囊|an electric drill · a fire drill|*drill* has a double l|*drill* 有两个 l
      capsule|three times a day;landing in the sea;a cough|a capsule is a small container of medicine or part of a spacecraft; a tablet is a pill|capsule 是胶囊、太空舱；tablet 是药片|tank/tanks=a tank is far too big to swallow=tank 是罐;net/nets=a net has holes and can't hold medicine=net 是网;tube=a tube is a pipe, not the part of a spacecraft holding people=tube 是管|a space capsule · a time capsule|*capsule* ends in -sule: CAP · syool|*capsule* 以 -sule 结尾
    `,
  },
});

const danger = vocabularyTopic({
  id: "b2-words-bombs-traps-and-theft",
  title: t("Bombs, Traps and Theft", "炸弹、陷阱和盗窃"),
  summary: t(
    "Bombs that explode; murder and theft; traps and tricks; threats, spies and incidents.",
    "会爆炸的炸弹；谋杀和盗窃；陷阱和诡计；威胁、间谍和事件。",
  ),
  intro: t(
    "In the film, a **spy** finds a **bomb** that could **explode** at any moment. The man who **threatened** the city set a **trap**, but she **tricks** him, and the police arrest him for **murder** and **theft**. These words help you talk about crime and danger in the news and in stories.",
    "电影里，一名 **spy**（间谍）发现一颗随时可能 **explode**（爆炸）的 **bomb**（炸弹）。**threatened**（威胁）城市的人设下 **trap**（陷阱），但她 **tricks**（骗过）了他，警方以 **murder**（谋杀）和 **theft**（盗窃）罪逮捕了他。这些词帮你谈论新闻和故事中的犯罪与危险。",
  ),
  prerequisites: ["b2-words-crime-2"],
  words: [
    word(
      "bomb bombs bombed bombing",
      "a weapon that explodes; to attack with these",
      "炸弹；轰炸",
      "The {bomb} went off in the station.|trap spy | Planes {bombed} the bridge during the war.|trapped tricked | Police found a {bomb} under the car.|spy trick",
      "trap spy",
    ),
    word(
      "explode explodes exploded exploding",
      "to burst with a loud noise and great force",
      "爆炸",
      "The gas tank {exploded} and the building caught fire.|threatened trapped | Fireworks {explode} in the sky at New Year.|threaten trick | The bomb could {explode} at any moment.|threaten spy",
      "threaten trap",
    ),
    word(
      "murder murders murdered murdering",
      "the crime of killing someone on purpose; to kill someone on purpose",
      "谋杀",
      "He was sent to prison for {murder}.|theft trick | The detective found out who {murdered} the rich man.|tricked threatened | There were three {murders} in the city last year.|thefts incidents",
      "theft trick",
    ),
    word(
      "theft thefts",
      "the crime of stealing",
      "盗窃",
      "He was arrested for car {theft}.|murder bomb | Report any {theft} to the police.|bomb murder | {Thefts} from shops rise before the holidays.|Bombs Murders",
      "murder bomb",
    ),
    word(
      "trap traps trapped trapping",
      "a thing for catching animals; a plan to catch someone; to keep someone in a place they can't get out of",
      "陷阱；困住",
      "The hunter set a {trap} for the fox.|bomb spy | The miners were {trapped} underground for two days.|exploded murdered | Don't answer: it's a {trap}!|spy theft",
      "bomb spy",
    ),
    word(
      "trick tricks tricked tricking",
      "something done to fool someone; a clever act; to fool someone",
      "诡计；把戏；欺骗",
      "He {tricked} me into giving him my money.|trapped bombed | My dog can do lots of {tricks}.|traps bombs | The magician showed us a card {trick}.|trap theft",
      "trap bomb",
    ),
    word(
      "threaten threatens threatened threatening",
      "to say you will hurt someone if they don't do what you want; to be a danger to",
      "威胁",
      "The man {threatened} to hit him if he didn't give him his phone.|exploded trapped | Climate change {threatens} many animals.|explodes tricks | They {threatened} to call the police.|tricked spied",
      "explode trick",
    ),
    word(
      "spy spies spied spying",
      "a person who secretly collects information about another country or group; to do this",
      "间谍；暗中监视",
      "The {spy} sent secret messages home.|bomb trap | He was arrested for {spying} for another country.|trapping tricking | Stop {spying} on me!|trapping bombing",
      "bomb trap",
    ),
    word(
      "incident incidents",
      "something that happens, especially something bad or unusual",
      "事件；事故",
      "Police are looking into the {incident}.|spy trap | The trip passed without {incident}.|theft trick | There have been several {incidents} of fighting at the school.|spies traps",
      "spy trap",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *bomb* is a weapon that can *explode*, or burst with a loud noise. *Murder* is killing someone on purpose, and *theft* is stealing. To *threaten* is to say you will hurt someone.",
        "*bomb* 是炸弹，*explode* 是爆炸。*murder* 是谋杀，*theft* 是盗窃。*threaten* 是威胁。",
      ),
      meaning: t(
        "A *trap* catches someone, and a *trick* fools them or is a clever act. A *spy* secretly collects information, and an *incident* is something that happens, often bad.",
        "*trap* 是陷阱，*trick* 是诡计或把戏。*spy* 是间谍，*incident* 是事件。",
      ),
      spell: t(
        "*Bomb* has a silent b, *theft* comes from *thief*, and *spy* becomes *spies*.",
        "*bomb* 的 b 不发音，*theft* 来自 *thief*，*spy* 复数是 *spies*。",
      ),
    },
    notes: `
      bomb|a station;planes and a bridge;under a car|a bomb is a weapon that explodes; a trap catches someone|bomb 是炸弹；trap 是陷阱|trap/trapped=a trap catches someone, and doesn't go off in a station=trap 是陷阱;spy=a spy collects secrets, not something that goes off=spy 是间谍;tricked=planes can't trick a bridge=trick 是欺骗;trick=a trick fools someone, and police don't find it under a car=trick 是把戏|a bomb attack · set off a bomb|*bomb* has a silent final b: BOM|*bomb* 末尾 b 不发音
      explode|a gas tank;fireworks at New Year;a bomb|to explode is to burst with a loud noise; to threaten is to say you will hurt someone|explode 是爆炸；threaten 是威胁|threatened/threaten=to threaten is to warn of harm, and fireworks don't warn the sky=threaten 是威胁;trapped/trap=to trap is to catch, and a gas tank can't catch anything=trap 是困住;trick=to trick is to fool, not burst in the sky=trick 是欺骗;spy=to spy is to watch secretly, not to burst=spy 是暗中监视|explode with anger · an explosion|*explode* gives the noun *explosion*|*explode* 的名词是 *explosion*
      murder|prison;a detective and a rich man;three in a city|murder is killing someone on purpose; theft is stealing|murder 是谋杀；theft 是盗窃|theft/thefts=theft is stealing, and nobody is killed=theft 是盗窃;trick/tricked=a trick fools someone, not the reason a detective looks for a killer=trick 是骗局;threatened=a threat is only words, and a detective looks for who did the killing=threaten 是威胁;incidents=*incidents* is too general for a city's killings count, so *murders* fits=incident 是事件|commit murder · a murder case|*murder* has er twice: MUR · der|*murder* 读 MUR · der
      theft|cars;reporting to the police;shops before holidays|theft is stealing; murder is killing on purpose|theft 是盗窃；murder 是谋杀|murder/Murders=murder is killing, but car crime means stealing cars=murder 是谋杀;bomb/Bombs=a bomb is a weapon that explodes, not a crime of stealing from shops=bomb 是炸弹|car theft · identity theft|*theft* is the noun of *thief*: a thief commits theft|*theft* 是 *thief* 的行为
      trap|a hunter and a fox;miners underground;a question not to answer|a trap catches someone; a trick fools someone|trap 是陷阱；trick 是诡计|bomb=a bomb explodes and doesn't catch a fox=bomb 是炸弹;spy=a spy collects secrets, and a hunter doesn't set one=spy 是间谍;exploded=miners can't be exploded underground for two days=explode 是爆炸;murdered=someone murdered isn't stuck for two days=murder 是谋杀;theft=theft is stealing, not a question you shouldn't answer=theft 是盗窃|set a trap · fall into a trap|*trap* doubles p: *trapped*|*trap* 双写 p：*trapped*
      trick|giving away money;a clever dog;a magician's cards|a trick fools someone or is a clever act; a trap catches someone|trick 是诡计、把戏；trap 是陷阱|trapped/traps/trap=a trap catches and holds, and a dog doesn't do traps=trap 是陷阱;bombed/bombs=bombing is attacking with explosions, not getting someone's money=bomb 是轰炸;theft=theft is stealing, not what a magician shows with cards=theft 是盗窃|play a trick on · a magic trick|*trick* ends in ck, like *quick*|*trick* 以 ck 结尾
      threaten|hitting for a phone;animals and climate;calling the police|to threaten is to say you will hurt someone, or to be a danger; to trap is to catch|threaten 是威胁；trap 是困住|exploded/explodes=to explode is to burst, and *exploded to hit* is not English=explode 是爆炸;trapped=to trap is to catch, and *trapped to hit him* is not English=trap 是困住;tricks/tricked=to trick is to fool, but climate change doesn't fool animals=trick 是欺骗;spied=to spy is to watch secretly, and *spied to call* is not English=spy 是监视|threaten to · a threat|*threaten* comes from *threat*: th said like *thing*, ea said like *bread*|*threaten* 来自 *threat*，ea 读音同 *bread*
      spy|secret messages;another country;someone watching you|a spy secretly collects information; a thief steals|spy 是间谍；thief 是小偷|bomb/bombing=a bomb explodes and doesn't send messages, and *bombing on me* is not English=bomb 是炸弹;trap/trapping=a trap catches animals and doesn't send messages=trap 是陷阱;tricking=*tricking for another country* is not English=trick 是欺骗|spy on · a spy story|*spy* changes y to ie: *spies*, *spied*|*spy* 变 *spies*、*spied*
      incident|police looking into it;a trip that went well;fighting at school|an incident is something that happens, often bad; an accident is something bad that happens by chance|incident 是事件；accident 是意外|spy/spies=a spy is a person, and police don't look into a person passing a trip=spy 是间谍;trap/traps=a trap catches, and there are no traps of fighting=trap 是陷阱;theft=*without theft* is possible, but the set phrase for a trip with nothing bad is *without incident*=theft 是盗窃;trick=*without trick* is not English=trick 是骗局|a minor incident · without incident|*incident* has stress on *in*: IN · ci · dent|*incident* 重音在 IN
    `,
  },
});

const past = vocabularyTopic({
  id: "b2-words-kingdoms-and-the-past",
  title: t("Kingdoms and the Past", "王国和古代"),
  summary: t(
    "Kingdoms, royal and noble families; Confucius and Confucianism; BC; memorials; bows and arrows.",
    "王国、王室和贵族；孔子和儒家思想；公元前；纪念碑；弓和箭。",
  ),
  intro: t(
    "**Confucius** was born in 551 **BC**, when China was divided into many small states and **kingdoms**. He taught the sons of **noble** families, and **Confucianism** later shaped Chinese schools for two thousand years. Soldiers then fought with **bows** and **arrows**. These words help you talk about history.",
    "**Confucius**（孔子）生于 551 **BC**（公元前），那时中国分成许多小国和 **kingdoms**（王国）。他教过 **noble**（贵族）家的子弟，后来 **Confucianism**（儒家思想）影响中国教育两千年。那时士兵用 **bows**（弓）和 **arrows**（箭）作战。这些词帮你谈论历史。",
  ),
  prerequisites: ["b2-words-history"],
  words: [
    word(
      "kingdom kingdoms",
      "a country ruled by a king or queen",
      "王国",
      "The United {Kingdom} has a king.|Arrow Memorial | Long ago, China was divided into three {kingdoms}.|memorials arrows | The prince would rule the {kingdom} one day.|memorial arrow",
      "memorial arrow",
    ),
    word(
      "royal",
      "of or belonging to a king or queen and their family",
      "皇家的；王室的",
      "The {royal} family lives in a palace.|noble memorial | The {royal} palace in Beijing is now a museum.|memorial arrow | He wrote a letter to the {Royal} Society of Science.|Memorial Arrow",
      "memorial arrow",
    ),
    word(
      "noble nobles",
      "belonging to a high social class; good, brave and honest",
      "贵族的；高尚的",
      "She was born into a {noble} family and owned land.|memorial arrow | It was a {noble} act to give his life for others.|memorial royal | The king and the {nobles} met in the great hall.|memorials arrows",
      "memorial arrow",
    ),
    word(
      "Confucius",
      "a Chinese thinker and teacher of the 6th and 5th centuries BC",
      "孔子",
      '{Confucius} said: "Is it not a pleasure to learn and practise what you have learned?"|Confucianism BC | {Confucius} was born in the state of Lu.|Confucianism Memorial | The sayings of {Confucius} were written down by his students.|Confucianism BC',
      "Confucianism BC",
    ),
    word(
      "Confucianism",
      "the ideas and teaching of the Chinese thinker Kong Fuzi, about respect, duty and good behaviour",
      "儒家思想；儒学",
      "{Confucianism} teaches respect for parents.|Confucius Kingdom | For two thousand years, {Confucianism} shaped Chinese schools.|Confucius Memorial | {Confucianism} spread to Korea and Japan.|Confucius BC",
      "Confucius BC",
    ),
    word(
      "BC",
      "used after a year to show it was before the birth of Christ",
      "公元前",
      "Confucius was born in 551 {BC}.|Royal Noble | The Great Wall was first built in the 7th century {BC}.|royal noble | Qin Shi Huang united China in 221 {BC}.|Royal Memorial",
      "royal noble",
    ),
    word(
      "memorial memorials",
      "a statue, stone or building that helps people remember a person or event; made for this",
      "纪念碑；纪念的",
      "They built a {memorial} to the soldiers who died in the war.|kingdom arrow | We visited the Lincoln {Memorial} in Washington.|Kingdom Arrow | A {memorial} service was held for the teacher.|royal noble",
      "kingdom arrow",
    ),
    word(
      "arrow arrows",
      "a thin stick with a point that is shot from a bow; a sign like → that shows a direction",
      "箭；箭头",
      "Robin Hood shot an {arrow} at the target.|kingdom memorial | Follow the {arrows} to the exit.|kingdoms memorials | Click the {arrow} to see the next page.|kingdom memorial",
      "kingdom memorial",
    ),
    word(
      "bow bows bowed bowing",
      "a curved stick with a string for shooting arrows (said like *go*); to bend your head or body forward to show respect (said like *how*); a knot with two loops",
      "弓；鞠躬；蝴蝶结",
      "He pulled back the {bow} and shot the arrow.|kingdom memorial | In Japan, people {bow} when they meet.|arrow memorial | She tied a red {bow} in her hair.|kingdom memorial",
      "kingdom memorial",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *kingdom* is a country with a king or queen. *Royal* means of a king or queen and their family, and *noble* means of a high class, or good and brave.",
        "*kingdom* 是王国。*royal* 是王室的，*noble* 是贵族的或高尚的。",
      ),
      meaning: t(
        "*Confucius* was the great Chinese thinker, and *Confucianism* is his teaching. *BC* marks years before Christ, a *memorial* helps people remember the dead, a *bow* shoots *arrows*, and to *bow* is to bend in respect.",
        "*Confucius* 是孔子，*Confucianism* 是儒家思想。*BC* 是公元前，*memorial* 是纪念碑，*bow* 是弓或鞠躬，*arrow* 是箭。",
      ),
      spell: t(
        "*BC* goes after the year, *arrow* has a double r, and *bow* is said two ways.",
        "*BC* 放在年份后，*arrow* 有两个 r，*bow* 有两种读音。",
      ),
    },
    notes: `
      kingdom|the United one;China divided into three;a prince who will rule|a kingdom is a country with a king or queen; a memorial reminds people of the dead|kingdom 是王国；memorial 是纪念碑|Arrow/arrows/arrow=an arrow is shot from a bow, and a prince doesn't rule it=arrow 是箭;Memorial/memorials/memorial=a memorial helps people remember, it isn't a country to rule=memorial 是纪念碑|the Three Kingdoms · the animal kingdom|*kingdom* is *king* + -dom, like *freedom*|*kingdom* 是 *king* 加 -dom
      royal|a family in a palace;a palace in Beijing;a society of science|royal means of a king or queen; noble means of a high social class|royal 是王室的；noble 是贵族的|noble=noble families have high rank but don't own the palace, which belongs to the king's family=noble 是贵族的;memorial/Memorial=a memorial helps people remember the dead, not a family that lives in a palace=memorial 是纪念的;arrow/Arrow=an arrow is shot from a bow, not a family or a palace=arrow 是箭|the royal family · royal palace|*royal* comes from French: *roi* means king|*royal* 来自法语 *roi*（国王）
      noble|a family with land;giving your life for others;a great hall|noble means of high class or good and brave; royal means of a king or queen|noble 是贵族的、高尚的；royal 是王室的|memorial/memorials=a memorial helps people remember, it isn't a family or people in a hall=memorial 是纪念碑;arrow/arrows=arrows are shot from a bow, they don't meet the king=arrow 是箭;royal=*royal* means of a king, and giving your life for others is brave, not kingly=royal 是王室的|a noble family · a noble cause|*noble* gives *nobility*|*noble* 的名词是 *nobility*
      Confucius|a pleasure to learn;the state of Lu;sayings written by students|Confucius is the person, the great thinker; Confucianism is his set of ideas|Confucius 是孔子本人；Confucianism 是儒家思想|Confucianism=Confucianism is a set of ideas, and ideas aren't born or say things=Confucianism 是儒家思想;BC=BC marks years before Christ, not a person=BC 是公元前;Memorial=a memorial is built to remember someone, it isn't born=memorial 是纪念碑|the teachings of Confucius · the Analects of Confucius|*Confucius* comes from *Kong Fuzi*, Master Kong|*Confucius* 来自“孔夫子”
      Confucianism|respect for parents;two thousand years of schools;Korea and Japan|Confucianism is a set of ideas; Confucius is the man who taught them|Confucianism 是儒家思想；Confucius 是孔子|Confucius=Confucius was one man who lived for 72 years, not ideas that shaped two thousand years=Confucius 是人;Kingdom=a kingdom is a country, and it doesn't teach respect=kingdom 是王国;Memorial=a memorial is built to remember, and it doesn't shape schools=memorial 是纪念碑;BC=BC is a way of counting years, and it can't spread to Korea=BC 是公元前|the ideas of Confucianism · Confucianism and Taoism|*Confucianism* is *Confucius* + -anism, minus the -us|*Confucianism* 由 *Confucius* 变来
      BC|Confucius born in 551;the Great Wall;China united in 221|BC is for years before Christ's birth; AD is for years after it|BC 是公元前；AD 是公元|Royal/royal=*royal* means of a king, and it doesn't go after a year=royal 是王室的;Noble/noble=*noble* means of high class, and it doesn't go after a year=noble 是贵族的;Memorial=*memorial* means helping people remember, not a way to count years=memorial 是纪念的|551 BC · from 221 BC|*BC* stands for *before Christ* and goes after the year: 551 BC|*BC* 是 *before Christ* 的缩写，放在年份后
      memorial|soldiers who died;Lincoln in Washington;a service for a teacher|a memorial helps people remember the dead; a monument can mark any great thing|memorial 是纪念碑；monument 是纪念性建筑|kingdom/Kingdom=a kingdom is a country, not something built to remember soldiers=kingdom 是王国;arrow/Arrow=an arrow is shot from a bow, not visited in Washington=arrow 是箭;royal=a royal service is for a king, not for a teacher=royal 是王室的;noble=*noble service* is good work, not a service to remember someone who died=noble 是高尚的|a war memorial · a memorial service|*memorial* comes from *memory*|*memorial* 来自 *memory*
      arrow|Robin Hood and a target;the exit;the next page|an arrow is a pointed stick shot from a bow, or a sign showing a way; a bow is what shoots it|arrow 是箭、箭头；bow 是弓|kingdom/kingdoms=a kingdom is a country, not something you shoot or click=kingdom 是王国;memorial/memorials=a memorial is a statue for the dead, and you don't follow it to an exit=memorial 是纪念碑|a bow and arrow · follow the arrows|*arrow* has a double r and ends in -ow|*arrow* 有两个 r
      bow|shooting an arrow;meeting in Japan;a red knot in her hair|a bow shoots arrows, or a bend of the head; an arrow is what the bow shoots|bow 是弓、鞠躬；arrow 是箭|kingdom=a kingdom is a country, and you don't pull it back or tie it in your hair=kingdom 是王国;memorial=a memorial is a statue for the dead, not something you shoot with=memorial 是纪念碑;arrow=you don't *arrow* when you meet, and an arrow is shot from something else=arrow 是箭|a bow and arrow · bow to someone|*bow* has two sounds: a bow (BOH) shoots arrows, and to bow (BOW) is to bend|*bow* 两种读音：弓读 BOH，鞠躬读 BOW
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [jobs, moves, tools, danger, past].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [jobs, moves, tools, danger, past].map((v) => v.batch);
