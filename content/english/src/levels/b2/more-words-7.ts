// More words of B2, seventh part: words of degree, difficulty, health, formal verbs and the arts from the Ministry of
// Education's senior selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose
// themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const degree = vocabularyTopic({
  id: "b2-words-barely-merely-and-somewhat",
  title: t("Barely, Merely and Somewhat", "勉强、仅仅和有点"),
  summary: t(
    "Barely, merely and somewhat; altogether and overall; literally and precisely; anyhow and aside.",
    "勉强、仅仅和有点；完全和总体上；字面上和精确地；无论如何和在一边。",
  ),
  intro: t(
    "I **barely** slept, and the test was **somewhat** harder than I expected. It was **merely** a practice test, so I wasn't **altogether** worried. **Overall**, I did well: **precisely** 80 out of 100. These small words help you say how much, how exactly and how far something is true.",
    "我 **barely**（几乎没）睡，考试也 **somewhat**（有点）比预想的难。那 **merely**（只是）一次模拟考，所以我并不 **altogether**（完全）担心。**Overall**（总体上）我考得不错：**precisely**（正好）100 分里拿了 80 分。这些小词帮你说明事情有多真、多准、到什么程度。",
  ),
  prerequisites: ["b2-words-certainty"],
  words: [
    word(
      "barely",
      "only just; almost not",
      "几乎不；勉强",
      "I was so tired I could {barely} keep my eyes open.|precisely altogether | We {barely} had time to catch the train.|precisely literally | She's {barely} 16, but she's already at university.|precisely overall",
      "precisely altogether",
    ),
    word(
      "merely",
      "only; nothing more than",
      "仅仅；只是",
      "I was {merely} asking a question: don't be angry.|precisely barely | It's {merely} a game, so don't take it so seriously.|precisely somewhat | He {merely} smiled and said nothing.|precisely altogether",
      "precisely somewhat",
    ),
    word(
      "somewhat",
      "rather; to some degree",
      "有点；稍微",
      "The test was {somewhat} harder than I expected.|merely barely | I was {somewhat} surprised to see him there.|merely aside | Prices have fallen {somewhat} this year.|merely aside",
      "merely barely",
    ),
    word(
      "altogether",
      "completely; in total; on the whole",
      "完全；总共；总之",
      "The noise stopped {altogether}.|barely aside | There were 30 people {altogether}.|barely aside | {Altogether}, it was a good holiday.|Barely Aside",
      "barely aside",
    ),
    word(
      "literally",
      "in the real, exact sense of the words; used to stress something",
      "按字面意思地；确实地",
      "'Bonjour' {literally} means 'good day'.|merely somewhat | There were {literally} thousands of people at the concert.|merely somewhat | Don't take everything he says {literally}: he's joking.|merely somewhat",
      "merely somewhat",
    ),
    word(
      "precisely",
      "exactly",
      "精确地；恰恰",
      "The train left at {precisely} 8:15.|somewhat barely | That's {precisely} what I meant!|somewhat barely | I don't know {precisely} how it works.|somewhat merely",
      "somewhat barely",
    ),
    word(
      "overall",
      "including everything; in general",
      "总体的；总的来说",
      "{Overall}, the trip was a success.|Barely Aside | The {overall} cost of the project is ten million.|aside barely | Who was the {overall} winner of the competition?|aside merely",
      "aside barely",
    ),
    word(
      "anyhow",
      "anyway; in a careless way",
      "无论如何；随便地",
      "It was raining, but we went out {anyhow}.|aside overall | {Anyhow}, let's get back to work.|Aside Overall | He threw his clothes on the floor {anyhow}.|precisely overall",
      "aside overall",
    ),
    word(
      "aside",
      "to one side; away for later use",
      "在一边；留出",
      "She stepped {aside} to let him pass.|overall anyhow | I put {aside} some money every month.|overall precisely | {Aside} from the rain, it was a great day.|Overall Precisely",
      "overall anyhow",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Barely* means only just, *merely* means only, and *somewhat* means a little. *Altogether* means completely or in total, and *overall* means including everything.",
        "*barely* 是勉强，*merely* 是仅仅，*somewhat* 是有点。*altogether* 是完全、总共，*overall* 是总体上。",
      ),
      meaning: t(
        "*Literally* means in the exact sense of the words, and *precisely* means exactly. *Anyhow* means anyway, and *aside* means to one side or saved for later.",
        "*literally* 是字面上，*precisely* 是精确地。*anyhow* 是无论如何，*aside* 是在一边、留出。",
      ),
      spell: t(
        "*Altogether* has one l, *somewhat* is one word, and *barely* comes from *bare*.",
        "*altogether* 只有一个 l，*somewhat* 是一个词，*barely* 来自 *bare*。",
      ),
    },
    notes: `
      barely|keeping your eyes open;catching a train;16 at university|barely means only just, almost not; nearly means almost|barely 是勉强、几乎不；nearly 是几乎|precisely=*precisely keep my eyes open* says exactly, not only just=precisely 是精确地;altogether=altogether means completely, the opposite of only just=altogether 是完全;literally=*literally had time* adds nothing about being late=literally 是确实地;overall=*overall 16* isn't English=overall 是总体上|can barely · barely enough|*barely* is *bare* + -ly, and sounds like *bear-ly*|*barely* 是 *bare* 加 -ly
      merely|asking a question;a game;smiling and saying nothing|merely means only, nothing more; barely means only just|merely 是仅仅；barely 是勉强|precisely=*precisely asking* says exactly, not only=precisely 是正好;barely=*barely asking a question* means almost not asking=barely 是几乎不;somewhat=somewhat means a little, and *somewhat a game* isn't English=somewhat 是有点;altogether=*altogether smiled* isn't English=altogether 是完全|merely a · not merely … but also|*merely* is *mere* + -ly|*merely* 是 *mere* 加 -ly
      somewhat|a test;being surprised;falling prices|somewhat means a little, to some degree; very means to a great degree|somewhat 是有点；very 是非常|merely=*merely harder* isn't English, since merely means only=merely 是仅仅;barely=*barely harder* would mean almost not harder=barely 是几乎不;aside=aside means to one side, not a little=aside 是在旁边|somewhat better · somewhat surprised|*somewhat* is *some* + *what*, one word|*somewhat* 是 *some* 加 *what*，一个词
      altogether|noise stopping;30 people;a good holiday|*altogether* means completely or in total; *all together* means all in one place|altogether 是完全、总共；all together 是全部一起|barely/Barely=barely means only just, and noise can't *barely stop* completely=barely 是勉强;aside/Aside=aside means to one side, not in total=aside 是一边|30 altogether · stop altogether|*altogether* has one l: *all together* is two words with a different meaning|*altogether* 只有一个 l
      literally|bonjour;thousands at a concert;taking a joke|literally means in the exact sense of the words; figuratively means not in the exact sense|literally 是字面上；figuratively 是比喻地|merely=*merely means good day* says only, not word for word=merely 是仅仅;somewhat=*somewhat thousands* isn't English=somewhat 是有点|take something literally · literally translated|*literally* comes from *literal*, about letters and words|*literally* 来自 *literal*
      precisely|a train at 8:15;what I meant;how it works|precisely means exactly; roughly means about|precisely 是精确地；roughly 是大约|somewhat=*somewhat 8:15* isn't English, since somewhat means a little=somewhat 是有点;barely=*barely 8:15* isn't English for a time=barely 是勉强;merely=*I don't know merely how* isn't English=merely 是仅仅|at precisely · precisely because|*precisely* comes from *precise*|*precisely* 来自 *precise*
      overall|a successful trip;the cost of a project;a competition winner|overall means including everything, or in general; partly means in some ways|overall 是总体的；partly 是部分地|Barely/barely=*barely the trip was a success* isn't English, and *the barely cost* isn't either=barely 是勉强;Aside/aside=aside means to one side, and *the aside cost* isn't English=aside 是一边;merely=*the merely winner* isn't English=merely 是仅仅|overall cost · overall winner|*overall* is one word: *over* + *all*|*overall* 是 *over* 加 *all*，一个词
      anyhow|going out in rain;getting back to work;clothes on the floor|anyhow means anyway, or carelessly; somehow means in a way you don't know|anyhow 是无论如何、随便地；somehow 是不知怎么地|aside/Aside=*went out aside* isn't English=aside 是在一边;overall/Overall=*went out overall* isn't English, and *overall* doesn't change the subject=overall 是总体上;precisely=clothes thrown *precisely* would be done with care=precisely 是精确地|anyhow, … · in any case|*anyhow* means the same as *anyway*|*anyhow* 和 *anyway* 同义
      aside|letting someone pass;money every month;the rain|aside means to one side, or saved for later; *aside from* means except for|aside 是在一边、留出；aside from 是除了|overall/Overall=*stepped overall* isn't English, and *overall from* isn't a phrase=overall 是总体上;anyhow=*stepped anyhow* means carelessly, not to the side=anyhow 是随便地;precisely/Precisely=*put precisely some money* isn't English=precisely 是精确地|put aside · aside from|*aside* is *a* + *side*|*aside* 是 *a* 加 *side*
    `,
  },
});

const hard = vocabularyTopic({
  id: "b2-words-complex-rare-and-intense",
  title: t("Complex, Rare and Intense", "复杂、罕见和强烈"),
  summary: t(
    "Complex, complicated and straightforward; thorough; intense and massive; rare, unusual and random.",
    "复杂的、难懂的和简单的；彻底的；强烈的和巨大的；罕见的、不寻常的和随机的。",
  ),
  intro: t(
    "The doctor's check was **thorough**, because his illness was **rare** and **complex**. The pain was **intense**, but the treatment was **straightforward**: a **massive** dose of medicine for three days. It's **unusual** for a boy his age, but not **random**. These words help you describe how hard, how strong and how common things are.",
    "医生的检查很 **thorough**（彻底），因为他的病 **rare**（罕见）又 **complex**（复杂）。疼痛 **intense**（剧烈），但治疗 **straightforward**（简单）：连续三天 **massive**（大剂量）用药。这在他这个年龄 **unusual**（不常见），但并非 **random**（偶然）。这些词帮你描述事情多难、多强、多常见。",
  ),
  prerequisites: ["b2-words-academic-adjectives"],
  words: [
    word(
      "complex complexes",
      "having many connected parts and hard to understand; a group of buildings",
      "复杂的；综合大楼",
      "The human brain is very {complex}.|straightforward random | Climate change is a {complex} problem with no easy answer.|straightforward rare | They live in a big apartment {complex}.|random thorough",
      "straightforward random",
    ),
    word(
      "complicated",
      "made of many parts and difficult to understand or deal with",
      "复杂的；难懂的",
      "The instructions are too {complicated}: I can't follow them.|straightforward thorough | It's a {complicated} story, so I'll tell you later.|straightforward random | Their relationship is {complicated}.|straightforward intense",
      "straightforward thorough",
    ),
    word(
      "straightforward",
      "easy to understand or do; honest and direct",
      "简单的；坦率的",
      "The question is {straightforward}: you'll answer it easily.|complicated complex | She's very {straightforward}: she always says what she thinks.|complicated rare | Setting up the phone was {straightforward}.|complicated intense",
      "complicated complex",
    ),
    word(
      "thorough",
      "careful and complete, with attention to every detail",
      "彻底的；详尽的",
      "The police made a {thorough} search of the house.|random rare | The doctor gave me a {thorough} check-up.|random massive | She's very {thorough}: she checks everything twice.|random massive",
      "random rare",
    ),
    word(
      "intense",
      "very strong or extreme",
      "强烈的；紧张的",
      "The heat in the desert was {intense}.|thorough straightforward | After {intense} training, she won the gold medal.|straightforward rare | I felt an {intense} pain in my leg.|thorough straightforward",
      "thorough straightforward",
    ),
    word(
      "massive",
      "very large and heavy; very great",
      "巨大的；大量的",
      "A {massive} rock blocked the road.|rare thorough | The film was a {massive} success.|thorough straightforward | He had a {massive} heart attack.|thorough random",
      "rare thorough",
    ),
    word(
      "rare rarer rarest",
      "not often seen or found; meat cooked only a little",
      "罕见的；稀有的；半熟的",
      "Pandas are {rare} animals.|massive thorough | It's {rare} for him to be late: he's usually early.|intense massive | I'd like my steak {rare}, please.|thorough intense",
      "massive thorough",
    ),
    word(
      "unusual",
      "different from what is normal or common",
      "不寻常的；独特的",
      "It's {unusual} to see snow here in April.|thorough straightforward | She has an {unusual} name: I've never heard it before.|thorough massive | It's not {unusual} for trains to be late.|thorough massive",
      "thorough straightforward",
    ),
    word(
      "random",
      "happening or chosen without any plan or pattern",
      "随机的；随意的",
      "The winner was chosen at {random}.|intense rare | The computer makes a {random} list of numbers.|thorough intense | He asked me some {random} questions about cats.|thorough massive",
      "intense thorough",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Complex* and *complicated* mean having many parts and hard to understand, and *straightforward* means easy. *Thorough* means careful and complete.",
        "*complex*、*complicated* 是复杂的，*straightforward* 是简单的。*thorough* 是彻底的。",
      ),
      meaning: t(
        "*Intense* means very strong and *massive* means very large. *Rare* means not often found, *unusual* means not normal, and *random* means without a plan.",
        "*intense* 是强烈的，*massive* 是巨大的。*rare* 是罕见的，*unusual* 是不寻常的，*random* 是随机的。",
      ),
      spell: t(
        "*Thorough* isn't *through*, *straightforward* is one word, and *complex* is COM · plex.",
        "*thorough* 不是 *through*，*straightforward* 是一个词，*complex* 读 COM · plex。",
      ),
    },
    notes: `
      complex|the brain;climate change;an apartment|complex means having many connected parts, or a group of buildings; simple means easy|complex 是复杂的、建筑群；simple 是简单的|straightforward=straightforward means easy, the opposite of complex=straightforward 是简单的;random=random means by chance, and a problem isn't random because it's hard=random 是随机的;rare=a rare problem is unusual, not hard=rare 是罕见的;thorough=*a thorough complex* isn't English for buildings=thorough 是彻底的|a complex system · a sports complex|*complex* puts the stress first: COM · plex|*complex* 读 COM · plex
      complicated|instructions;a story for later;a relationship|complicated means difficult because of many parts; complex is more formal and also used in science|complicated 是复杂难懂的；complex 更正式|straightforward=straightforward instructions are easy to follow=straightforward 是简单的;thorough=thorough instructions are careful and complete, which helps you follow them=thorough 是详尽的;random=a random story is chosen by chance, not hard to tell=random 是随意的;intense=an intense relationship is strong, not hard to explain=intense 是强烈的|a complicated process · it's complicated|*complicated* is said COM · pli · ca · ted|*complicated* 读 COM · pli · ca · ted
      straightforward|an easy question;saying what you think;setting up a phone|straightforward means easy or honest; complicated means hard|straightforward 是简单的、坦率的；complicated 是复杂的|complicated=a complicated question isn't easy to answer=complicated 是复杂的;complex=complex means having many parts, the opposite of easy=complex 指部分繁多、不简单;rare=a rare person is unusual, not one who says what she thinks=rare 是罕见的;intense=*intense* means very strong, not easy to set up=intense 是强烈的|fairly straightforward · a straightforward answer|*straightforward* is *straight* + *forward*|*straightforward* 是 *straight* 加 *forward*
      thorough|searching a house;a check-up;checking twice|thorough means careful and complete; quick means fast|thorough 是彻底的、仔细的；quick 是快的|random=a random search is chosen by chance, not careful and complete=random 是随机的;rare=a rare search is one that seldom happens=rare 是罕见的;massive=massive means very big, not careful=massive 是巨大的|a thorough check · thoroughly|*thorough* ends in -ough said *uh*: THUR · uh. Don't mix it up with *through*|*thorough* 读 THUR · uh，别和 *through* 混淆
      intense|desert heat;training for a gold medal;a pain in the leg|intense means very strong; mild means not strong|intense 是强烈的；mild 是温和的|thorough=thorough heat isn't English, and thorough means careful=thorough 是彻底的;straightforward=straightforward training is easy, not hard enough for gold=straightforward 是简单的;rare=*rare training* happens seldom, not hard=rare 是罕见的|intense heat · intense pressure|*intense* gives *intensity* and *intensive*|*intense* 派生 *intensity*、*intensive*
      massive|a rock on the road;a film's success;a heart attack|massive means very large; tiny means very small|massive 是巨大的；tiny 是极小的|rare=a rare rock is unusual, not one big enough to block a road=rare 是罕见的;thorough=a thorough rock isn't English=thorough 是彻底的;straightforward=a straightforward success is a simple one, not a very big one=straightforward 是简单的;random=a random heart attack happens by chance, not a big one=random 是随机的|a massive amount · massive damage|*massive* comes from *mass*: double s|*massive* 来自 *mass*
      rare|pandas;being late;a steak|rare means not often found, or lightly cooked; common means often found|rare 是罕见的、半熟的；common 是常见的|massive=pandas aren't massive animals, and *massive for him to be late* isn't English=massive 是巨大的;thorough=*thorough animals* isn't English, and a thorough steak isn't a cooking order=thorough 是彻底的;intense=*intense for him to be late* isn't English=intense 是强烈的|a rare chance · rarely|*rare* gives *rarely*, not often|*rare* 的副词 *rarely* 是很少
      unusual|snow in April;a name you've never heard;late trains|unusual means not normal or common; usual means normal|unusual 是不寻常的；usual 是通常的|thorough=*thorough to see snow* isn't English=thorough 是彻底的;straightforward=straightforward means easy, not uncommon=straightforward 是简单的;massive=a massive name isn't English, and *not massive for trains* isn't either=massive 是巨大的|unusual for · an unusual name|*unusual* is *un-* + *usual*|*unusual* 是 *un-* 加 *usual*
      random|choosing a winner;a list of numbers;questions about cats|random means without a plan; planned means arranged first|random 是随机的；planned 是有计划的|intense=*at intense* isn't English=intense 是强烈的;rare=*at rare* isn't English, though *rarely* means not often=rare 是罕见的;thorough=a thorough list is careful and complete, not without pattern=thorough 是彻底的;massive=massive questions are very big ones, not unplanned ones=massive 是巨大的|at random · a random sample|*random* has the phrase *at random*: by chance|*at random* 是随机地
    `,
  },
});

const health = vocabularyTopic({
  id: "b2-words-drugs-and-disability",
  title: t("Drugs and Disability", "药物和残疾"),
  summary: t(
    "Drugs and tobacco; disability and disabled; abnormal; breasts; mosquitoes; depress; intervention.",
    "药物和烟草；残疾和残疾的；异常的；胸部；蚊子；使沮丧；干预。",
  ),
  intro: t(
    "**Mosquitoes** spread malaria, **tobacco** causes cancer, and some **drugs** destroy lives. Doctors look for **abnormal** cells, and quick **intervention** can save a life. Buildings now have lifts for **disabled** people. These words help you talk about health and the help people need.",
    "**Mosquitoes**（蚊子）传播疟疾，**tobacco**（烟草）致癌，一些 **drugs**（毒品）毁人一生。医生寻找 **abnormal**（异常）细胞，及时 **intervention**（干预）能挽救生命。如今建筑都为 **disabled**（残疾）人设有电梯。这些词帮你谈论健康和人们需要的帮助。",
  ),
  prerequisites: ["b2-words-health-systems"],
  words: [
    word(
      "drug drugs",
      "a medicine; an illegal substance people take for its effect",
      "药物；毒品",
      "Scientists are testing a new {drug} for cancer.|tobacco mosquito | {Drugs} like heroin destroy people's lives.|Tobaccos Mosquitoes | The police found {drugs} in his car.|tobaccos breasts",
      "tobacco mosquito",
    ),
    word(
      "disability disabilities",
      "a condition that makes it hard for someone to do some things other people can do",
      "残疾",
      "The building has ramps for people with {disabilities}.|interventions inspections | She didn't let her {disability} stop her from becoming a lawyer.|intervention inspection | Blindness is a {disability}.|intervention tobacco",
      "intervention inspection",
    ),
    word(
      "disabled",
      "having a condition that makes some things hard to do",
      "残疾的",
      "There are special parking places for {disabled} drivers.|abnormal depressing | The lift helps {disabled} people reach the second floor.|abnormal depressing | He was {disabled} in an accident and uses a wheelchair.|depressing abnormal",
      "abnormal depressing",
    ),
    word(
      "abnormal",
      "different from what is normal, often in a worrying way",
      "反常的；异常的",
      "The test showed {abnormal} cells in his blood.|disabled depressing | It's {abnormal} for a child to sleep 15 hours a day.|disabled depressing | The weather this year has been {abnormal}: snow in May!|disabled depressing",
      "disabled depressing",
    ),
    word(
      "breast breasts",
      "either of the two round parts on a woman's chest that make milk; the chest; the meat from a bird's chest",
      "乳房；胸部；胸脯肉",
      "The baby drinks milk from its mother's {breast}.|tobacco drug | Robins have a red {breast}.|tobacco drug | I'll have the chicken {breast} with rice.|tobacco mosquito",
      "tobacco drug",
    ),
    word(
      "tobacco",
      "the dried leaves of a plant that people smoke in cigarettes or pipes",
      "烟草",
      "Smoking {tobacco} causes cancer.|drug mosquito | The shop no longer sells {tobacco}.|breast mosquito | {Tobacco} is grown in Yunnan.|Breast Mosquito",
      "drug mosquito",
    ),
    word(
      "mosquito mosquitoes",
      "a small flying insect that bites people and animals and can spread disease",
      "蚊子",
      "A {mosquito} bit me on the arm.|drug tobacco | {Mosquitoes} can spread malaria.|Drugs Breasts | Close the window or the {mosquitoes} will get in.|drugs breasts",
      "drug tobacco",
    ),
    word(
      "depress depresses depressing",
      "to make someone sad; to make prices or activity lower",
      "使沮丧；使降低",
      "Rainy days {depress} me.|disable inspect | The news was so {depressing} that I turned off the TV.|disabling inspecting | High prices {depress} sales.|disable inspect",
      "disable inspect",
    ),
    word(
      "intervention interventions",
      "getting involved in a situation to change or improve it",
      "干预；介入",
      "Without the doctor's quick {intervention}, he would have died.|disability inspection | The government's {intervention} stopped prices from rising.|disability inspection | Some people are against military {intervention} in other countries.|disability tobacco",
      "disability inspection",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *drug* is a medicine or an illegal substance, and *tobacco* is a plant people smoke. A *mosquito* is a small insect that bites, and a *breast* is the chest.",
        "*drug* 是药物或毒品，*tobacco* 是烟草。*mosquito* 是蚊子，*breast* 是胸部。",
      ),
      meaning: t(
        "A *disability* makes some things hard to do, and *disabled* means having one. *Abnormal* means not normal, to *depress* is to make sad or lower, and an *intervention* is getting involved to change things.",
        "*disability* 是残疾，*disabled* 是残疾的。*abnormal* 是异常的，*depress* 是使沮丧，*intervention* 是干预。",
      ),
      spell: t(
        "*Mosquito* becomes *mosquitoes*, *tobacco* has a double c, and *breast* has ea said e.",
        "*mosquito* 复数是 *mosquitoes*，*tobacco* 有两个 c，*breast* 的 ea 读 e。",
      ),
    },
    notes: `
      drug|a cancer test;heroin;police and a car|a drug is a medicine or an illegal substance; a pill is one small piece of medicine|drug 是药物、毒品；pill 是药片|tobacco/Tobaccos/tobaccos=tobacco is smoked in cigarettes, not tested for cancer, and it has no plural=tobacco 是烟草;mosquito/Mosquitoes=a mosquito is an insect, not a medicine=mosquito 是蚊子;breasts=breasts are part of the body, not something police find in a car=breast 是胸部|drug abuse · a new drug|*drug* rhymes with *bug*|*drug* 和 *bug* 押韵
      disability|ramps in a building;becoming a lawyer;blindness|a disability makes some things hard to do; an illness is being sick|disability 是残疾；illness 是疾病|interventions/intervention=an intervention is getting involved to help, not a condition of the body=intervention 是干预;inspections/inspection=an inspection is a careful check, not blindness=inspection 是检查;tobacco=tobacco is a plant people smoke, not a condition=tobacco 是烟草|people with disabilities · a learning disability|*disability* is *dis-* + *ability*|*disability* 是 *dis-* 加 *ability*
      disabled|parking places;a lift to the second floor;a wheelchair|disabled means having a disability; injured means hurt|disabled 是残疾的；injured 是受伤的|abnormal=abnormal means not normal, which is unkind and wrong for drivers=abnormal 是反常的;depressing=depressing means making you sad, not needing a wheelchair=depressing 是令人沮丧的|disabled people · disabled access|*disabled* is *dis-* + *abled*. Many prefer *people with disabilities*|*disabled* 是 *dis-* 加 *abled*
      abnormal|cells in blood;a child sleeping 15 hours;snow in May|abnormal means not normal, often worrying; normal means usual|abnormal 是异常的；normal 是正常的|disabled=disabled describes people with a disability, not cells or weather=disabled 是残疾的;depressing=depressing means making you sad, but the test says the cells aren't normal=depressing 是令人沮丧的|abnormal results · abnormally|*abnormal* is *ab-* (away from) + *normal*|*abnormal* 是 *ab-*（偏离）加 *normal*
      breast|a baby drinking milk;a robin;chicken with rice|a breast is the chest, or the part that makes milk; the back is behind you|breast 是乳房、胸部；back 是背部|tobacco=tobacco is a plant for smoking, not part of a mother or a bird=tobacco 是烟草;drug=a drug is a medicine, not the red part of a robin=drug 是药物;mosquito=a mosquito is an insect, not a part of a chicken you eat=mosquito 是蚊子|breast milk · chicken breast|*breast* has ea said like *e* in *best*|*breast* 的 ea 读 e
      tobacco|cancer from smoking;a shop;Yunnan|tobacco is a plant people smoke; a cigarette is a small roll of it|tobacco 是烟草；cigarette 是香烟|drug=*smoking drug* isn't how we name what's in cigarettes=drug 是药物;mosquito/Mosquito=a mosquito is an insect, not grown in Yunnan or sold in shops=mosquito 是蚊子;breast/Breast=a breast is part of the body, not a plant=breast 是胸部|tobacco smoke · tobacco leaves|*tobacco* has one b and a double c|*tobacco* 有一个 b 和两个 c
      mosquito|a bite on the arm;malaria;an open window|a mosquito is a small insect that bites; a fly is an insect that doesn't bite|mosquito 是蚊子；fly 是苍蝇|drug/Drugs/drugs=a drug is a medicine, it can't bite or fly in through a window=drug 是药物;tobacco=tobacco is a plant, it doesn't bite=tobacco 是烟草;Breasts/breasts=breasts are part of the body, they don't spread malaria=breast 是胸部|a mosquito bite · mosquito net|*mosquito* adds -es: *mosquitoes*|*mosquito* 复数加 -es
      depress|rainy days;sad news;high prices|to depress is to make sad or lower; to cheer up is to make happier|depress 是使沮丧、使降低；cheer up 是使振作|disable/disabling=to disable is to stop something from working, not to make someone sad=disable 是使失灵;inspect/inspecting=to inspect is to check carefully, not to make sad=inspect 是检查|depressing news · depress prices|*depress* gives *depressed*, *depressing* and *depression*|*depress* 派生 *depressed*、*depressing*、*depression*
      intervention|a doctor saving a life;the government and prices;the military|intervention is getting involved to change things; prevention is stopping something before it starts|intervention 是干预；prevention 是预防|disability=a disability is a condition, not a quick act that saves someone=disability 是残疾;inspection=an inspection only checks things, it doesn't stop prices=inspection 是检查;tobacco=tobacco is a plant, not an army act=tobacco 是烟草|medical intervention · military intervention|*intervention* comes from *intervene*: *inter* between, *vene* come|*intervention* 来自 *intervene*
    `,
  },
});

const verbs = vocabularyTopic({
  id: "b2-words-consisting-and-concluding",
  title: t("Consisting and Concluding", "组成和得出结论"),
  summary: t(
    "Consist, comprise and involve; relate; conclude and resolve; assign and inquire; pretend.",
    "组成、包括和涉及；联系；得出结论和解决；分配和询问；假装。",
  ),
  intro: t(
    "The project **involves** five students and **consists** of three parts. The teacher **assigned** each of us a task. When I **inquired** about the deadline, she said we must **resolve** any problems ourselves. In the end we **concluded** that teamwork is hard. These formal verbs help you write about plans and results.",
    "这个项目 **involves**（涉及）五名学生，**consists**（由）三部分（组成）。老师给每人 **assigned**（分配）了任务。我 **inquired**（询问）截止日期时，她说问题要自己 **resolve**（解决）。最后我们 **concluded**（得出结论）：团队合作很难。这些正式动词帮你书写计划和结果。",
  ),
  prerequisites: ["b2-words-formal-verbs"],
  words: [
    word(
      "conclude concludes concluded concluding",
      "to decide that something is true after thinking about it; to end",
      "得出结论；结束",
      "The police {concluded} that the fire was an accident.|consisted pretended | He {concluded} his speech with a joke.|consisted inquired | What can we {conclude} from these results?|consist pretend",
      "consist pretend",
    ),
    word(
      "comprise comprises comprised",
      "to have as parts; to be made up of",
      "包括；由……组成",
      "The house {comprises} three bedrooms, a kitchen and a garden.|involves resolves | The exam {comprises} two parts: reading and writing.|resolves relates | China {comprises} 34 provincial-level regions.|resolves relates",
      "resolve relate",
    ),
    word(
      "consist consists consisted consisting",
      "followed by of: to be made of or formed from",
      "由……组成",
      "Water {consists} of hydrogen and oxygen.|involves concludes | The team {consists} of five players.|relates involves | Breakfast {consisted} of bread and milk.|related involved",
      "involve relate",
    ),
    word(
      "involve involves involved involving",
      "to include something as a necessary part; to make someone take part",
      "涉及；包含；使参与",
      "The job {involves} a lot of travel.|consists concludes | Three cars were {involved} in the accident.|consisted comprised | We want to {involve} parents in school life.|consist conclude",
      "consist conclude",
    ),
    word(
      "relate relates relating",
      "to show or see a connection between things; to understand how someone feels",
      "联系；理解；涉及",
      "Can you {relate} the story to your own life?|consist comprise | The report {relates} to last year's sales.|consists comprises | I can {relate} to how you feel: I was nervous too.|consist assign",
      "consist comprise",
    ),
    word(
      "resolve resolves resolved resolving",
      "to find an answer to a problem; to decide firmly",
      "解决；决心",
      "We need to {resolve} this problem quickly.|relate pretend | The two sides {resolved} their argument peacefully.|related consisted | She {resolved} to work harder next year.|related comprised",
      "relate pretend",
    ),
    word(
      "assign assigns assigned assigning",
      "to give someone a job or a task; to send someone to work somewhere",
      "分配；指派",
      "The teacher {assigned} us an essay for homework.|inquired pretended | Each student is {assigned} a seat number.|inquired related | He was {assigned} to the office in Shanghai.|inquired pretended",
      "inquire pretend",
    ),
    word(
      "inquire inquires inquired inquiring enquire enquires enquired enquiring",
      "to ask for information",
      "询问；打听",
      "I'm calling to {inquire} about the job.|assign pretend | She {inquired} whether the train was on time.|assigned pretended | Many people have {enquired} about the flat.|assigned resolved",
      "assign pretend",
    ),
    word(
      "pretend pretends pretended pretending",
      "to act as if something is true when it is not",
      "假装",
      "He {pretended} to be asleep when his mother came in.|assigned resolved | Let's {pretend} we're pirates!|inquire assign | Don't {pretend} you didn't hear me.|resolve assign",
      "assign resolve",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Consist of* and *comprise* mean be made up of, to *involve* is to include as a part, and to *relate* is to connect. To *conclude* is to decide after thinking, or to end.",
        "*consist of*、*comprise* 是由……组成，*involve* 是涉及，*relate* 是联系。*conclude* 是得出结论或结束。",
      ),
      meaning: t(
        "To *resolve* is to solve or decide firmly, to *assign* is to give a task, and to *inquire* is to ask for information. To *pretend* is to act as if something is true.",
        "*resolve* 是解决、决心，*assign* 是分配，*inquire* 是询问。*pretend* 是假装。",
      ),
      spell: t(
        "*Assign* has a silent g, *consist* takes *of*, and *inquire* is also spelled *enquire*.",
        "*assign* 的 g 不发音，*consist* 接 *of*，*inquire* 也拼作 *enquire*。",
      ),
    },
    notes: `
      conclude|the police and a fire;a speech with a joke;results|to conclude is to decide after thinking, or to end; to assume is to think something without proof|conclude 是得出结论、结束；assume 是假定|consisted/consist=*consisted that* isn't English, and *consist* needs *of*=consist 要接 of;pretended/pretend=to pretend is to act as if something is true, not decide it from evidence=pretend 是假装;inquired=*inquired his speech* isn't English=inquire 是询问|conclude that · in conclusion|*conclude* gives *conclusion*|*conclude* 的名词是 *conclusion*
      comprise|a house;an exam in two parts;China's regions|to comprise is to be made up of; to include means some parts, not all|comprise 是由……组成；include 是包括其中一部分|involves=a house *involves* bedrooms isn't English=involve 是涉及;resolves/resolved/resolve=to resolve is to solve or decide, not to be made of=resolve 是解决;related/relates/relate=to relate is to connect, and an exam doesn't relate two parts=relate 是联系|comprise · be comprised of|*comprise* doesn't take *of* in careful English: the house comprises three rooms|*comprise* 正式用法后不接 *of*
      consist|water;a team of five;breakfast|*consist of* means be made of; *contain* means have inside|consist of 是由……组成；contain 是包含|involves/involved=*involve* takes its object directly, with no *of*=involve 后不接 of;concludes=to conclude is to end or decide, not to be made of=conclude 是得出结论;relates/related=to relate is to connect two things, not to be formed from=relate 是联系|consist of · consist in|*consist* always takes *of* for what something is made of|*consist* 表示组成时接 *of*
      involve|a job and travel;three cars in an accident;parents and school|to involve is to include as a part, or make take part; to exclude is to keep out|involve 是涉及、使参与；exclude 是排除|consists/consisted/consist=*consist* needs *of* and can't take *a lot of travel* or *parents*=consist 要接 of;concludes/conclude=to conclude is to end or decide, not to include travel=conclude 是结束;comprised=cars aren't comprised in an accident=comprise 是组成|be involved in · involve someone in|*involve* gives *involvement*|*involve* 的名词是 *involvement*
      relate|a story and your life;a report on sales;how you feel|to relate is to connect, or understand someone's feelings; to compare is to find likeness and difference|relate 是联系、理解；compare 是比较|consist/consists=*consist the story to* isn't English, and *consist* takes *of*=consist 要接 of;comprise/comprises=*comprises to* isn't English=comprise 是组成;assign=to assign is to give a job, not to understand how someone feels=assign 是分配|relate to · related|*relate* gives *relation* and *relationship*|*relate* 派生 *relation*、*relationship*
      resolve|a problem;an argument;working harder|to resolve is to solve, or to decide firmly; to cause is to make a problem happen|resolve 是解决、决心；cause 是引起|relate/related=to relate a problem is to connect or tell it, not to solve it=relate 是联系;pretend=to pretend a problem is to act as if it's there, not solve it=pretend 是假装;consisted=*consisted their argument* isn't English=consist 要接 of;comprised=*comprised to work* isn't English=comprise 是组成|resolve a problem · resolve to|*resolve* gives *resolution*|*resolve* 的名词是 *resolution*
      assign|homework;a seat number;an office in Shanghai|to assign is to give a task or a place; to sign is to write your name|assign 是分配；sign 是签名|inquired/inquire=to inquire is to ask, and a teacher doesn't *inquire us an essay*=inquire 是询问;pretended/pretend=to pretend is to act as if, not give a task=pretend 是假装;related=*related a seat number* isn't how we give each student a seat=relate 是联系|assign a task · assignment|*assign* has a silent g: a · SINE|*assign* 的 g 不发音
      inquire|calling about a job;whether a train was on time;people and a flat|to inquire is to ask for information; to require is to need|inquire 是询问；require 是需要|assign/assigned=to assign is to give a job, not to ask about one=assign 是分配;pretend/pretended=*pretended whether* isn't English=pretend 是假装;resolved=*resolved about the flat* isn't English=resolve 是解决|inquire about · make inquiries|*inquire* is American and *enquire* British; both are said in · KWIRE|*inquire* 是美式，*enquire* 是英式
      pretend|being asleep;pirates;not hearing|to pretend is to act as if something is true; to intend is to plan|pretend 是假装；intend 是打算|assigned/assign=*assigned to be asleep* would mean he was given that job, not acting=assign 是分配;resolved/resolve=*resolved to be asleep* would mean decided firmly=resolve 是决心;inquire=*inquire we're pirates* isn't English=inquire 是询问|pretend to · let's pretend|*pretend* gives *pretence*|*pretend* 的名词是 *pretence*
    `,
  },
});

const arts = vocabularyTopic({
  id: "b2-words-drafts-phrases-and-antiques",
  title: t("Drafts, Phrases and Antiques", "草稿、短语和古董"),
  summary: t(
    "Literary drafts and phrases; handwriting; carving; antiques and contemporary art; grand; beauty.",
    "文学的草稿和短语；笔迹；雕刻；古董和当代艺术；宏伟的；美。",
  ),
  intro: t(
    "The museum is a **grand** old building. Upstairs you can see **antique** vases, stones **carved** a thousand years ago, and a poet's first **draft** in his own **handwriting**. Downstairs is **contemporary** art. Every room has its own **beauty**. These words help you talk about writing and art.",
    "博物馆是一座 **grand**（宏伟）的老建筑。楼上有 **antique**（古董）花瓶、千年前 **carved**（雕刻）的石头，还有一位诗人亲笔 **handwriting**（手迹）的初 **draft**（稿）。楼下是 **contemporary**（当代）艺术。每间展厅都有自己的 **beauty**（美）。这些词帮你谈论写作和艺术。",
  ),
  prerequisites: ["b2-words-heritage"],
  words: [
    word(
      "literary",
      "of literature or writing",
      "文学的",
      "*Dream of the Red Chamber* is a great {literary} work.|antique grand | She won a {literary} prize for her first novel.|antique contemporary | He uses a {literary} style with long sentences.|antique grand",
      "antique grand",
    ),
    word(
      "phrase phrases",
      "a group of words that go together",
      "短语；词组",
      '"In the morning" is a {phrase}, not a sentence.|draft beauty | Learn some useful {phrases} before you travel to Paris.|drafts beauties | What does the {phrase} "break a leg" mean?|draft beauty',
      "draft beauty",
    ),
    word(
      "draft drafts drafted",
      "an early version of writing or a plan; to write one",
      "草稿；起草",
      "This is only the first {draft} of my essay.|phrase beauty | She {drafted} a letter to the manager.|phrased carved | Read through your {draft} before you hand it in.|phrase carving",
      "phrase beauty",
    ),
    word(
      "handwriting",
      "the way someone writes by hand",
      "笔迹；书法",
      "Your {handwriting} is so neat!|draft phrase | I can't read the doctor's {handwriting}.|draft phrase | Children practise their {handwriting} every day.|draft phrase",
      "draft phrase",
    ),
    word(
      "carve carves carved carving",
      "to cut wood or stone into a shape; to cut cooked meat into slices",
      "雕刻；切（肉）",
      "He {carved} a bird out of wood.|drafted phrased | The statue was {carved} from a single stone.|drafted phrased | Dad {carved} the roast chicken.|drafted phrased",
      "draft phrase",
    ),
    word(
      "antique antiques",
      "old and valuable; an old valuable object",
      "古董；古董的",
      "Grandma has an {antique} clock from the Qing Dynasty.|contemporary literary | The shop sells {antiques} and old books.|phrases drafts | This {antique} vase is worth a fortune.|contemporary literary",
      "contemporary literary",
    ),
    word(
      "contemporary contemporaries",
      "of the present time; living or happening at the same time",
      "当代的；同时代的；同时代的人",
      "I prefer {contemporary} art to old paintings.|antique literary | Shakespeare was a {contemporary} of Tang Xianzu.|antique grand | The museum shows {contemporary} Chinese design.|antique grand",
      "antique grand",
    ),
    word(
      "grand grander grandest",
      "big and impressive; very important",
      "宏伟的；盛大的",
      "They had a {grand} wedding with 500 guests.|literary antique | The Forbidden City is a {grand} palace.|literary contemporary | The {grand} prize is a trip to Paris.|literary antique",
      "literary antique",
    ),
    word(
      "beauty beauties",
      "the quality of being beautiful; a beautiful person or thing",
      "美；美人；美好的东西",
      "We were amazed by the {beauty} of the mountains.|draft phrase | Guilin is famous for its natural {beauty}.|handwriting draft | That old car is a real {beauty}.|draft phrase",
      "draft phrase",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Literary* means of literature, a *phrase* is a group of words, and a *draft* is an early version of writing. *Handwriting* is how someone writes by hand.",
        "*literary* 是文学的，*phrase* 是短语，*draft* 是草稿。*handwriting* 是笔迹。",
      ),
      meaning: t(
        "To *carve* is to cut wood or stone into a shape. *Antique* means old and valuable, *contemporary* means modern, *grand* means big and impressive, and *beauty* is being beautiful.",
        "*carve* 是雕刻。*antique* 是古董的，*contemporary* 是当代的，*grand* 是宏伟的，*beauty* 是美。",
      ),
      spell: t(
        "*Antique* is said an · TEEK, *phrase* has ph said f, and *beauty* has eau said yoo.",
        "*antique* 读 an · TEEK，*phrase* 的 ph 读 f，*beauty* 的 eau 读 yoo。",
      ),
    },
    notes: `
      literary|Dream of the Red Chamber;a prize for a novel;a style with long sentences|literary means of literature; literal means exact in meaning|literary 是文学的；literal 是字面的|antique=antique means old and valuable, and a prize isn't antique=antique 是古董的;grand=a grand work is big and impressive, not about writing=grand 是宏伟的;contemporary=a contemporary prize is just a modern one, not one for writing=contemporary 是当代的|a literary prize · literary works|*literary* comes from *literature*: LIT · er · ar · y|*literary* 来自 *literature*
      phrase|in the morning;useful words for Paris;break a leg|a phrase is a group of words without a full sentence; a sentence has a subject and verb|phrase 是短语；sentence 是句子|draft/drafts=a draft is a first version of writing, not a group of words=draft 是草稿;beauty/beauties=beauty is being lovely, not a group of words=beauty 是美|a useful phrase · phrase book|*phrase* has ph said f: FRAYZ|*phrase* 的 ph 读 f
      draft|an essay;a letter to a manager;handing it in|a draft is an early version; a final copy is the finished one|draft 是草稿；final copy 是定稿|phrase/phrased=a phrase is a group of words, not a whole first essay=phrase 是短语;beauty=beauty is loveliness, not an essay=beauty 是美;carved/carving=carving is cutting wood or stone, not writing a letter=carve 是雕刻|first draft · draft a letter|*draft* is American and British; *draught* is British for air or drink|*draft* 英美通用，*draught* 英式指气流
      handwriting|neat;a doctor;children practising|handwriting is how someone writes by hand; typing is writing with a keyboard|handwriting 是笔迹；typing 是打字|draft=a draft is an early version, and it can be neat or not, but it's the writing style we mean=draft 是草稿;phrase=a phrase is a group of words, not the way letters are formed=phrase 是短语|neat handwriting · in your own handwriting|*handwriting* is *hand* + *writing*, one word|*handwriting* 是 *hand* 加 *writing*
      carve|a bird from wood;a statue from stone;a roast chicken|to carve is to cut into a shape or into slices; to paint is to put color on|carve 是雕刻、切；paint 是画|drafted=to draft is to write an early version, not to cut wood=draft 是起草;phrased=to phrase is to put into words, not to cut a statue=phrase 是措辞|carve wood · stone carving|*carve* rhymes with *starve*|*carve* 和 *starve* 押韵
      antique|a Qing clock;a shop;a valuable vase|antique means old and valuable; contemporary means modern|antique 是古董的；contemporary 是当代的|contemporary=a contemporary clock is modern, not from the Qing Dynasty=contemporary 是当代的;literary=a literary clock isn't English=literary 是文学的;phrases/drafts=a shop selling phrases and drafts isn't an old-things shop=phrase 是短语，draft 是草稿|an antique shop · antique furniture|*antique* ends in -ique said *eek*: an · TEEK|*antique* 读 an · TEEK
      contemporary|art versus old paintings;Shakespeare and Tang Xianzu;Chinese design|contemporary means modern, or living at the same time; ancient means very old|contemporary 是当代的、同时代的；ancient 是古代的|antique=antique means old, and the sentence prefers it to old paintings=antique 是古董的;literary=*literary art* isn't the opposite of old paintings=literary 是文学的;grand=*a grand of Tang Xianzu* isn't English=grand 是宏伟的|contemporary art · a contemporary of|*contemporary* is *con-* (with) + *temporary* (time)|*contemporary* 是 *con-*（共同）加时间
      grand|500 wedding guests;the Forbidden City;a trip to Paris|grand means big and impressive; humble means simple and small|grand 是宏伟的、盛大的；humble 是简朴的|literary=a literary wedding isn't English, and literary means of writing=literary 是文学的;antique=an antique wedding isn't English, and an antique prize is just old=antique 是古董的;contemporary=a contemporary palace is a modern one, not an impressive one=contemporary 是当代的|grand prize · a grand opening|*grand* is also in *grandmother*, *grandson*|*grand* 也在 *grandmother*、*grandson* 中
      beauty|mountains;Guilin;an old car|beauty is the quality of being beautiful; ugliness is the opposite|beauty 是美；ugliness 是丑|draft=a draft is an early version of writing, not something you see in mountains=draft 是草稿;phrase=a phrase is a group of words, not why Guilin is famous=phrase 是短语;handwriting=handwriting is how you write, not natural scenery=handwriting 是笔迹|natural beauty · a beauty salon|*beauty* has eau said *yoo*: BYOO · tee|*beauty* 的 eau 读 yoo
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [degree, hard, health, verbs, arts].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [degree, hard, health, verbs, arts].map((v) => v.batch);
