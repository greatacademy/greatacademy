// More words of B2, eighth part: words of growth, politics, ideas, inside things and social verbs from the Ministry of
// Education's senior selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose
// themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const grow = vocabularyTopic({
  id: "b2-words-boosting-and-strengthening",
  title: t("Boosting and Strengthening", "促进和加强"),
  summary: t(
    "Boost, enhance, strengthen and stimulate; sustain; gain and attain; expansion and extension.",
    "促进、提高、加强和刺激；维持；获得和达到；扩张和延期。",
  ),
  intro: t(
    "The new factory will **boost** jobs and **stimulate** the town's economy. Its **expansion** will **strengthen** local schools too. But can the town **sustain** this growth? Workers **gain** skills, and some **attain** top jobs. These words help you talk about making things bigger, better and stronger.",
    "新工厂将 **boost**（增加）就业、**stimulate**（刺激）小镇经济。它的 **expansion**（扩张）也会 **strengthen**（加强）本地学校。但小镇能 **sustain**（维持）这样的增长吗？工人们 **gain**（获得）技能，有些人 **attain**（达到）高位。这些词帮你谈论让事物变大、变好、变强。",
  ),
  prerequisites: ["b2-words-skills"],
  words: [
    word(
      "boost boosts boosted boosting",
      "to help something increase or improve; an increase or help",
      "促进；提高；推动",
      "The new park will {boost} tourism in the town.|sustain attain | Winning the prize {boosted} her confidence.|attained sustained | The government gave the economy a {boost}.|gain expansion",
      "sustain attain",
    ),
    word(
      "enhance enhances enhanced enhancing",
      "to improve the quality or value of something",
      "提高；增强",
      "Good lighting {enhances} the beauty of the room.|attains gains | This course will {enhance} your writing skills.|attain gain | The new photos {enhanced} the website.|attained gained",
      "attain gain",
    ),
    word(
      "strengthen strengthens strengthened strengthening",
      "to make something stronger",
      "加强；巩固",
      "Exercise {strengthens} your muscles.|sustains attains | The two countries want to {strengthen} their friendship.|attain gain | The bridge was {strengthened} with steel.|attained gained",
      "attain gain",
    ),
    word(
      "stimulate stimulates stimulated stimulating",
      "to make something more active; to make someone interested or excited",
      "刺激；激发",
      "Lower taxes will {stimulate} the economy.|attain sustain | Good teachers {stimulate} students to think.|attain gain | Coffee {stimulates} the brain.|attains gains",
      "attain sustain",
    ),
    word(
      "sustain sustains sustained sustaining",
      "to keep something going over time; to suffer an injury or loss",
      "维持；保持；遭受",
      "We can't {sustain} this speed for long.|boost stimulate | Food and water {sustain} life.|boost enhance | He {sustained} serious injuries in the crash.|boosted enhanced",
      "boost enhance",
    ),
    word(
      "gain gains gained gaining",
      "to get or win something, often slowly; an increase",
      "获得；增加",
      "She {gained} a lot of experience in her first job.|boosted enhanced | I've {gained} three kilos this winter.|enhanced stimulated | There was a small {gain} in sales this month.|stimulus attainment",
      "boost enhance",
    ),
    word(
      "attain attains attained attaining",
      "to succeed in reaching a goal or a level",
      "达到；获得",
      "She {attained} the highest score in the class.|boosted sustained | Few people {attain} their dreams without hard work.|boost stimulate | He {attained} the rank of general.|boosted stimulated",
      "boost sustain",
    ),
    word(
      "expansion expansions",
      "becoming bigger, or making something bigger",
      "扩张；扩大",
      "The company plans an {expansion} into Asia.|extension boost | The rapid {expansion} of cities causes traffic problems.|extension gain | Heat causes the {expansion} of metal.|boost gain",
      "extension boost",
    ),
    word(
      "extension extensions",
      "an added part or extra time; a telephone line in a building",
      "延期；扩建部分；分机",
      "I asked my teacher for an {extension} on my essay.|expansion boost | They built an {extension} on the back of the house.|expansion gain | Call me on {extension} 204.|expansion boost",
      "expansion boost",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *boost* is to help something rise, to *enhance* is to improve its quality, and to *strengthen* is to make stronger. To *stimulate* is to make more active, and to *sustain* is to keep going.",
        "*boost* 是促进，*enhance* 是提高质量，*strengthen* 是加强。*stimulate* 是刺激，*sustain* 是维持。",
      ),
      meaning: t(
        "To *gain* is to get or increase, and to *attain* is to reach a goal. An *expansion* is growing bigger, and an *extension* is an added part or more time.",
        "*gain* 是获得，*attain* 是达到。*expansion* 是扩张，*extension* 是延期、扩建部分。",
      ),
      spell: t(
        "*Strengthen* is *strength* + -en, *attain* has a double t, and *extension* comes from *extend*.",
        "*strengthen* 是 *strength* 加 -en，*attain* 有两个 t，*extension* 来自 *extend*。",
      ),
    },
    notes: `
      boost|tourism;confidence after a prize;the economy|to boost is to help something grow or improve quickly; to sustain is to keep it going|boost 是促进、提高；sustain 是维持|sustain/sustained=to sustain is to keep at the same level, not to raise it=sustain 是维持;attain/attained=to attain is to reach a goal yourself, and a park can't attain tourism=attain 是达到;gain=*gave the economy a gain* isn't English=gain 是获得;expansion=*gave the economy an expansion* isn't how we say help=expansion 是扩张|boost sales · a boost to|*boost* rhymes with *roost*|*boost* 和 *roost* 押韵
      enhance|lighting in a room;writing skills;photos on a website|to enhance is to make better in quality; to increase is to make more in number|enhance 是提高质量；increase 是增加数量|attains/attain/attained=to attain is to reach a goal, and lighting can't reach beauty=attain 是达到;gains/gain/gained=to gain is to get more of something, not to make a room's beauty better=gain 是获得|enhance quality · enhanced|*enhance* has an h after en: en · HANCE|*enhance* 读 en · HANCE
      strengthen|muscles;friendship between countries;a bridge with steel|to strengthen is to make stronger; to weaken is to make weaker|strengthen 是加强；weaken 是削弱|sustains=to sustain muscles is to keep them alive, not to make them stronger=sustain 是维持;attains/attain/attained=to attain is to reach a goal, and a bridge can't be attained with steel=attain 是达到;gain/gained=*gain their friendship* means win it, not make it stronger=gain 是赢得|strengthen ties · strengthen the economy|*strengthen* is *strength* + -en, with ng and th together|*strengthen* 是 *strength* 加 -en
      stimulate|lower taxes;teachers and thinking;coffee and the brain|to stimulate is to make more active or interested; to calm is to make quieter|stimulate 是刺激、激发；calm 是使平静|attain/attains=to attain is to reach a goal, not to make something active=attain 是达到;sustain=to sustain an economy is to keep it going, not to wake it up=sustain 是维持;gain/gains=*gain students to think* isn't English=gain 是获得|stimulate growth · a stimulating idea|*stimulate* gives *stimulus* and *stimulation*|*stimulate* 派生 *stimulus*、*stimulation*
      sustain|keeping up speed;food, water and life;injuries in a crash|to sustain is to keep going, or to suffer an injury; to stop is to end|sustain 是维持、遭受；stop 是停止|boost/boosted=to boost is to raise quickly, and *boosted injuries* isn't English=boost 是提高;stimulate=to stimulate speed is to start it, not keep it going=stimulate 是刺激;enhance/enhanced=*enhance life* is to improve it, but food keeps it going=enhance 是提高|sustainable · sustain an injury|*sustain* gives *sustainable*, able to last|*sustain* 派生 *sustainable*
      gain|experience in a first job;three kilos;sales this month|to gain is to get or increase; to lose is to stop having|gain 是获得、增加；lose 是失去|boosted/boost=you boost something else, but you gain experience for yourself=boost 是提高;enhanced/enhance=you don't enhance kilos=enhance 是提高质量;stimulated=you don't stimulate three kilos=stimulate 是刺激;stimulus=a stimulus causes a change, it isn't a rise in sales=stimulus 是刺激物;attainment=attainment is reaching a goal, not a small rise=attainment 是成就|gain weight · no pain, no gain|*gain* rhymes with *rain*|*gain* 和 *rain* 押韵
      attain|the highest score;dreams;the rank of general|to attain is to reach a goal through effort; to aim is to try to reach it|attain 是达到；aim 是瞄准|boosted/boost=to boost a score is to raise it, not to reach the top=boost 是提高;sustained=to sustain the highest score is to keep it, not to reach it=sustain 是维持;stimulate/stimulated=*stimulate their dreams* is to excite them, not to reach them=stimulate 是激发|attain a goal · attainment|*attain* has a double t|*attain* 有两个 t
      expansion|a company into Asia;growing cities;heated metal|expansion is becoming bigger in all directions; an extension is an added part or longer time|expansion 是扩张；extension 是延长、扩建部分|extension=an extension is an added part or more time, not a company moving into a new market=extension 是延期;boost=*the boost of metal* isn't English=boost 是推动;gain=*the gain of cities* isn't English for growth=gain 是增加|rapid expansion · expansion into|*expansion* comes from *expand*|*expansion* 来自 *expand*
      extension|more time for an essay;the back of a house;a phone number|an extension is an added part or more time; an expansion is growing bigger overall|extension 是延期、扩建、分机；expansion 是扩张|expansion=an expansion is growing bigger in general, not extra days or one added room=expansion 是扩张;boost=a boost is a quick rise, not more days or a room=boost 是推动;gain=*built a gain on the house* isn't English=gain 是增加|an extension of · phone extension|*extension* comes from *extend*|*extension* 来自 *extend*
    `,
  },
});

const power = vocabularyTopic({
  id: "b2-words-people-parties-and-power",
  title: t("People, Parties and Power", "人民、政党和权力"),
  summary: t(
    "Communist and socialist; liberation; the premier; the navy; mankind; gender and racial equality; fellow.",
    "共产主义的和社会主义的；解放；总理；海军；人类；性别和种族平等；同伴的。",
  ),
  intro: t(
    "The **Communist** Party of China was founded in 1921, and the People's **Liberation** Army in 1927. Today China is a **socialist** country, its **Premier** leads the State Council, and its **navy** guards the sea. People everywhere work for equality of **gender** and race and against **racial** hatred, for the good of all **mankind**. These words help you talk about politics and society.",
    "中国 **Communist**（共产）党成立于 1921 年，人民 **Liberation**（解放）军成立于 1927 年。今天中国是 **socialist**（社会主义）国家，国务院由 **Premier**（总理）领导，**navy**（海军）守卫海疆。各地的人们为 **gender**（性别）和种族平等努力，反对 **racial**（种族）仇恨，为了全 **mankind**（人类）的福祉。这些词帮你谈论政治和社会。",
  ),
  prerequisites: ["b2-words-politics"],
  words: [
    word(
      "communist communists",
      "of or supporting communism, a system in which property is owned by everyone together; a person who supports it",
      "共产主义的；共产党员",
      "The {Communist} Party of China was founded in 1921.|Premier Naval | Karl Marx wrote *The {Communist} Manifesto*.|Premier Racial | Her grandfather joined the party and became a {communist}.|premier fellow",
      "premier fellow",
    ),
    word(
      "socialist socialists",
      "of or supporting socialism, a system in which the government or the people own the main industries; a person who supports it",
      "社会主义的；社会主义者",
      "China is a {socialist} country.|racial naval | The {socialist} government built free hospitals.|racial naval | He was a {socialist} who fought for workers' rights.|premier fellow",
      "racial naval",
    ),
    word(
      "liberation",
      "making someone or a place free",
      "解放",
      "The People's {Liberation} Army was founded in 1927.|Navy Gender | The {liberation} of the city came after a long war.|navy mankind | They fought for the {liberation} of women.|navy gender",
      "navy gender",
    ),
    word(
      "premier premiers",
      "the head of the government in some countries, such as China; best or most important",
      "总理；首要的",
      "The {Premier} of the State Council spoke at the meeting.|Navy Fellow | The {premier} visited the flooded villages.|navy fellow | Manchester United play in the {Premier} League.|Navy Fellow",
      "navy fellow",
    ),
    word(
      "navy navies",
      "the part of a country's armed forces that fights at sea",
      "海军",
      "He joined the {navy} and served on a ship.|premier liberation | The {navy} sent two ships to rescue the fishermen.|premier gender | China's {navy} is growing quickly.|premier mankind",
      "premier liberation",
    ),
    word(
      "mankind",
      "all people, as a group",
      "人类",
      "\"That's one small step for man, one giant leap for {mankind}.\"|gender navy | Climate change is a danger to all {mankind}.|gender navy | Fire was one of {mankind}'s first discoveries.|gender liberation",
      "gender navy",
    ),
    word(
      "gender genders",
      "the fact of being male or female",
      "性别",
      "Jobs should be open to everyone, whatever their {gender}.|navy premier | Write your name, age and {gender} on the form.|navy mankind | Some languages have {gender}: nouns are masculine or feminine.|navy liberation",
      "navy premier",
    ),
    word(
      "racial",
      "of race, the groups people are divided into by their family and body",
      "种族的",
      "{Racial} discrimination is against the law.|Naval Premier | Martin Luther King fought for {racial} equality.|naval socialist | The city has people of many {racial} groups.|naval premier",
      "naval premier",
    ),
    word(
      "fellow fellows",
      "of the same group or kind; a man; a member of a society or college",
      "同伴的；家伙；会员",
      "She was popular with her {fellow} students.|racial naval | He's a nice old {fellow}.|navy premier | He is a {fellow} of the Royal Society.|navy premier",
      "navy premier",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Communist* and *socialist* name political systems and the people who support them, and *liberation* is setting free. A *premier* is a head of government, and the *navy* fights at sea.",
        "*communist* 是共产主义的，*socialist* 是社会主义的，*liberation* 是解放。*premier* 是总理，*navy* 是海军。",
      ),
      meaning: t(
        "*Mankind* is all people, *gender* is being male or female, and *racial* means of race. *Fellow* means of the same group, or a man.",
        "*mankind* 是人类，*gender* 是性别，*racial* 是种族的。*fellow* 是同伴的、家伙。",
      ),
      spell: t(
        "*Gender* has a g said j, *racial* comes from *race*, and *fellow* has a double l.",
        "*gender* 的 g 读 j，*racial* 来自 *race*，*fellow* 有两个 l。",
      ),
    },
    notes: `
      communist|a party founded in 1921;Karl Marx;a grandfather joining a party|a communist supports a system where property belongs to all; a socialist supports sharing wealth through the state|communist 是共产主义者；socialist 是社会主义者|Premier=a premier is a head of government, not a kind of party=premier 是总理;Naval=naval means of the navy, not a political party=naval 是海军的;Racial=*The Racial Manifesto* isn't Marx's book=racial 是种族的;premier=you don't become a premier by joining a party=premier 是总理;fellow=a fellow is a man or a member of a group, not a political belief=fellow 是伙伴|the Communist Party · communism|*communist* comes from *common*: owned in common|*communist* 来自 *common*（共同）
      socialist|China;free hospitals;workers' rights|socialist means supporting public ownership of industries; capitalist means supporting private ownership|socialist 是社会主义的；capitalist 是资本主义的|racial=racial means of race, not a kind of country=racial 是种族的;naval=naval means of the navy, not a kind of government=naval 是海军的;premier=a premier leads a government, not one who fought for workers=premier 是总理;fellow=a fellow is a man or member, not a political belief=fellow 是伙伴|socialist country · socialism|*socialist* comes from *social*|*socialist* 来自 *social*
      liberation|an army founded in 1927;a city after a war;women|liberation is making free; occupation is controlling another place by force|liberation 是解放；occupation 是占领|Navy/navy=*the People's Navy Army* isn't English, and *the navy of the city* isn't freeing it=navy 是海军;Gender/gender=*the gender of women* doesn't mean making them free=gender 是性别;mankind=*the mankind of the city* isn't English=mankind 是人类|liberation day · women's liberation|*liberation* comes from *liberate*, to set free|*liberation* 来自 *liberate*
      premier|the State Council;flooded villages;Manchester United|a premier is the head of a government, or most important; a president is a head of state|premier 是总理；president 是国家主席、总统|Navy/navy=the navy is part of the army at sea, not a person who leads a government=navy 是海军;Fellow/fellow=a fellow is any man or member, not a head of government or a football league=fellow 是伙伴|the Premier League · Premier Li|*premier* has stress first: PREM · ee · er|*premier* 读 PREM · ee · er
      navy|serving on a ship;two ships for fishermen;China|the navy fights at sea; the air force fights in the air|navy 是海军；air force 是空军|premier=a premier is a head of government, and you don't join one=premier 是总理;liberation=liberation is setting free, not an army at sea=liberation 是解放;gender=a gender can't send ships=gender 是性别;mankind=mankind is all people, not a country's force at sea=mankind 是人类|join the navy · navy blue|*navy* gives *naval* and the colour *navy blue*|*navy* 派生 *naval* 和颜色 *navy blue*
      mankind|a step on the moon;climate change;fire|mankind is all people; humankind means the same and includes everyone more clearly|mankind 是人类；humankind 也是人类|gender=gender is being male or female, not all people=gender 是性别;navy=a navy fights at sea and isn't all people=navy 是海军;liberation=liberation is setting free, not a group that discovers fire=liberation 是解放|all mankind · the history of mankind|*mankind* is *man* + *kind*, one word. Many now say *humankind*|*mankind* 是一个词，现常用 *humankind*
      gender|jobs open to all;a form;languages with nouns|gender is being male or female; race is the group of people you belong to by family and body|gender 是性别；race 是种族|navy=*whatever their navy* isn't English=navy 是海军;premier=*whatever their premier* doesn't mean male or female=premier 是总理;mankind=*name, age and mankind* isn't English=mankind 是人类;liberation=*languages have liberation* isn't English=liberation 是解放|gender equality · gender roles|*gender* has g said *j*: JEN · der|*gender* 的 g 读 j
      racial|discrimination;Martin Luther King;many groups in a city|racial means of race; racist means treating people badly because of their race|racial 是种族的；racist 是种族主义的|Naval/naval=naval means of the navy, not of race=naval 是海军的;Premier/premier=*premier discrimination* isn't English=premier 是首要的;socialist=socialist equality is about money and work, but Martin Luther King fought about race=socialist 是社会主义的|racial equality · racial discrimination|*racial* comes from *race*: RAY · shul|*racial* 读 RAY · shul
      fellow|popular with students;a nice old man;the Royal Society|fellow means of the same group, or a man, or a member of a society; a colleague is someone you work with|fellow 是同伴、家伙、会员；colleague 是同事|racial=*racial students* isn't the same as students like her=racial 是种族的;naval=naval students study the navy, not the ones in her class=naval 是海军的;navy=*a nice old navy* isn't English=navy 是海军;premier=*a premier of the Royal Society* isn't how its members are named=premier 是总理|fellow students · a fellow of|*fellow* has a double l and ends in -ow|*fellow* 有两个 l
    `,
  },
});

const ideas = vocabularyTopic({
  id: "b2-words-proof-clues-and-reality",
  title: t("Proof, Clues and Reality", "证据、线索和现实"),
  summary: t(
    "Definitions and emphasis; for instance; intentions and expectations; ideals and reality; proof and clues.",
    "定义和强调；例如；意图和预期；理想和现实；证据和线索。",
  ),
  intro: t(
    "The detective had a **clue**, but no **proof**. His **intention** was to catch the thief, and everyone had high **expectations**. In an **ideal** world he would solve it in a day, but the **reality** was different. These words help you talk about ideas, plans and facts.",
    "侦探有一条 **clue**（线索），却没有 **proof**（证据）。他的 **intention**（意图）是抓住小偷，大家都抱有很高的 **expectations**（期望）。在 **ideal**（理想）世界里他一天就能破案，但 **reality**（现实）不同。这些词帮你谈论想法、计划和事实。",
  ),
  prerequisites: ["b2-words-abstract-nouns"],
  words: [
    word(
      "definition definitions",
      "a statement of what a word means; how clear something is",
      "定义；清晰度",
      "Look up the {definition} of this word in the dictionary.|emphasis instance | What's your {definition} of success?|emphasis intention | The TV has high {definition}, so the picture is very clear.|emphasis intention",
      "emphasis instance",
    ),
    word(
      "emphasis emphases",
      "special importance given to something; extra force on a word or sound",
      "强调；重点",
      'Our school puts great {emphasis} on reading.|definition instance | The {emphasis} is on the first syllable: TA-ble.|definition proof | He said "no" with great {emphasis}.|definition clue',
      "definition instance",
    ),
    word(
      "instance instances",
      "an example or a single case of something",
      "例子；实例",
      "Some birds can't fly: for {instance}, penguins.|emphasis definition | There have been several {instances} of cheating this year.|emphases definitions | In this {instance}, I think you're right.|emphasis clue",
      "emphasis definition",
    ),
    word(
      "intention intentions",
      "a plan to do something; what you mean to do",
      "意图；打算",
      "I have no {intention} of leaving my job.|expectation definition | Her {intentions} were good, but the plan failed.|expectations definitions | It wasn't my {intention} to hurt you.|definition emphasis",
      "definition emphasis",
    ),
    word(
      "expectation expectations",
      "a belief that something will happen; a hope about what someone will do",
      "期待；预期",
      "The film didn't meet my {expectations}.|intentions definitions | Parents often have high {expectations} of their children.|intentions instances | Against all {expectations}, the small team won.|definitions emphases",
      "intention definition",
    ),
    word(
      "ideal ideals",
      "perfect, or the best possible; a principle or a standard you aim for",
      "理想的；理想",
      "This is an {ideal} place for a picnic.|real proof | In an {ideal} world, nobody would be poor.|real clue | He's a man of high {ideals}.|proofs clues",
      "real proof",
    ),
    word(
      "reality realities",
      "the way things really are, not as you imagine them",
      "现实",
      "He dreams of being rich, but the {reality} is different.|ideal intention | Her dream of flying to space became a {reality}.|clue proof | The film is about the harsh {realities} of war.|clues ideals",
      "ideal intention",
    ),
    word(
      "proof proofs",
      "facts or things that show something is true",
      "证据；证明",
      "Do you have any {proof} that he took the money?|clue intention | Keep your ticket as {proof} of payment.|clue emphasis | The photo is {proof} that she was there.|clue ideal",
      "clue intention",
    ),
    word(
      "clue clues",
      "a sign or piece of information that helps you find an answer",
      "线索；提示",
      "The detective found a {clue}: a footprint by the window.|proof reality | I have no {clue} where my keys are.|proof ideal | Read the {clues} and fill in the crossword.|proofs ideals",
      "proof reality",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *definition* says what a word means, and *emphasis* is special importance. An *instance* is an example, an *intention* is a plan, and an *expectation* is what you think will happen.",
        "*definition* 是定义，*emphasis* 是强调。*instance* 是例子，*intention* 是意图，*expectation* 是预期。",
      ),
      meaning: t(
        "*Ideal* means perfect, and *reality* is how things really are. *Proof* shows that something is true, and a *clue* helps you find an answer.",
        "*ideal* 是理想的，*reality* 是现实。*proof* 是证据，*clue* 是线索。",
      ),
      spell: t(
        "*Emphasis* gives *emphasize*, *proof* gives *prove*, and *clue* rhymes with *blue*.",
        "*emphasis* 的动词是 *emphasize*，*proof* 的动词是 *prove*，*clue* 和 *blue* 押韵。",
      ),
    },
    notes: `
      definition|a word in a dictionary;success;a clear TV picture|a definition says what a word means; an explanation tells why or how|definition 是定义；explanation 是解释|emphasis=emphasis is stress on something important, not what a word means=emphasis 是强调;instance=an instance is an example, not a dictionary meaning=instance 是例子;intention=an intention is a plan, and TVs don't have high intention=intention 是意图|by definition · high definition|*definition* comes from *define*|*definition* 来自 *define*
      emphasis|reading at school;the first syllable;saying no|emphasis is special importance or force; a definition is what a word means|emphasis 是强调；definition 是定义|definition=you don't put a definition on reading, you give it importance=definition 是定义;instance=*the instance is on the first syllable* isn't English=instance 是例子;proof=proof shows something is true, not where stress falls=proof 是证据;clue=*said no with great clue* isn't English=clue 是线索|put emphasis on · emphasize|*emphasis* gives the verb *emphasize*|*emphasis* 的动词是 *emphasize*
      instance|birds that can't fly;cheating;being right|an instance is an example or case; an incident is something that happens|instance 是例子；incident 是事件|emphasis/emphases=*for emphasis, penguins* isn't how we give an example=emphasis 是强调;definition/definitions=*for definition* isn't English, and cheating has no definitions this year=definition 是定义;clue=*in this clue* isn't English=clue 是线索|for instance · in this instance|*for instance* means the same as *for example*|*for instance* 与 *for example* 同义
      intention|not leaving a job;good but failed;hurting someone|an intention is what you plan to do; an expectation is what you think will happen|intention 是意图；expectation 是预期|expectation/expectations=an expectation is what you think others will do, not what you plan to do=expectation 是预期;definition/definitions=*her definitions were good* says nothing about plans=definition 是定义;emphasis=*it wasn't my emphasis to hurt you* isn't English=emphasis 是强调|have no intention of · good intentions|*intention* comes from *intend*|*intention* 来自 *intend*
      expectation|a film;parents and children;a small team winning|an expectation is what you think will happen; an intention is what you plan|expectation 是期待；intention 是意图|intentions=*the film didn't meet my intentions* isn't how we say it disappointed=intention 是意图;definitions=*high definitions of their children* isn't English=definition 是定义;instances=*high instances of children* isn't English=instance 是例子;emphases=*against all emphases* isn't English=emphasis 是强调|meet expectations · high expectations|*expectation* comes from *expect*|*expectation* 来自 *expect*
      ideal|a picnic place;a world with no poor people;a man of principles|ideal means perfect or a high aim; real means existing in fact|ideal 是理想的；real 是真实的|real=a real place for a picnic is one that exists, not a perfect one=real 是真实的;proof/proofs=proof shows something is true, and *a man of high proofs* isn't English=proof 是证据;clue/clues=*a clue world* isn't English=clue 是线索|ideal for · high ideals|*ideal* has three syllables: eye · DEE · al|*ideal* 读 eye · DEE · al
      reality|being rich;a dream of space;war|reality is how things really are; a dream is how you imagine them|reality 是现实；dream 是梦想|ideal/ideals=*the ideal is different* says the perfect thing, the opposite of what really is=ideal 是理想;intention=*the intention is different* is his plan, not how things are=intention 是意图;clue/clues=*became a clue* isn't how a dream comes true=clue 是线索;proof=*became a proof* isn't how a dream comes true=proof 是证明|in reality · become a reality|*reality* comes from *real*|*reality* 来自 *real*
      proof|someone taking money;a ticket;a photo|proof shows that something is true; a clue only helps you find the answer|proof 是证据；clue 是线索|clue=a clue only helps you guess, it doesn't show for sure=clue 是线索;intention=*intention that he took the money* isn't English=intention 是意图;emphasis=*as emphasis of payment* isn't English=emphasis 是强调;ideal=*the photo is ideal that she was there* isn't English=ideal 是理想的|proof of · the proof is|*proof* gives the verb *prove*|*proof* 的动词是 *prove*
      clue|a footprint;not knowing where keys are;a crossword|a clue helps you find an answer; proof shows it is true|clue 是线索；proof 是证据|proof/proofs=a footprint alone isn't proof, and *I have no proof where* isn't English=proof 是证据;reality=*found a reality* isn't how we name a footprint=reality 是现实;ideal/ideals=*no ideal where my keys are* isn't English=ideal 是理想|have no clue · find a clue|*clue* rhymes with *blue*|*clue* 和 *blue* 押韵
    `,
  },
});

const inside = vocabularyTopic({
  id: "b2-words-inner-tight-and-loose",
  title: t("Inner, Tight and Loose", "内部、紧和松"),
  summary: t(
    "Inner and internal; the core; domestic; joint; loose and tight; delicate; respective.",
    "内部的和国内的；核心；家庭的；共同的；松和紧；易碎的；各自的。",
  ),
  intro: t(
    "The **core** of the earth is hot, and the **inner** ear keeps your balance. Old people have pain in their **joints**. My shoes are too **tight**, but my tooth is **loose**. Glass is **delicate**. After the party we went to our **respective** homes. These words help you describe the inside of things and how they fit.",
    "地球的 **core**（核心）很热，**inner**（内）耳帮你保持平衡。老人的 **joints**（关节）会疼。我的鞋太 **tight**（紧），牙却 **loose**（松）了。玻璃很 **delicate**（易碎）。聚会后我们回到 **respective**（各自的）家。这些词帮你描述事物的内部和松紧。",
  ),
  prerequisites: ["b2-words-materials-2"],
  words: [
    word(
      "inner",
      "inside or near the middle; private and not shown",
      "内部的；内心的",
      "Shanghai's {inner} city is very crowded.|loose tight | She has an {inner} strength that helps her in hard times.|loose joint | The {inner} ear helps you keep your balance.|loose delicate",
      "loose tight",
    ),
    word(
      "internal",
      "inside something, such as a body, a country or a company",
      "内部的；国内的",
      "He had {internal} injuries after the crash.|domestic respective | The company is looking into the problem with an {internal} report.|loose delicate | One country shouldn't interfere in the {internal} affairs of another.|loose respective",
      "loose respective",
    ),
    word(
      "core cores",
      "the central or most important part of something; the hard middle of some fruit",
      "核心；果核",
      "The {core} of the earth is very hot.|joint tight | Honesty is a {core} value of our school.|loose tight | Don't eat the apple {core}.|joint inner",
      "joint tight",
    ),
    word(
      "domestic",
      "of the home or family; inside one country; tame, not wild",
      "家庭的；国内的；驯养的",
      "Take the {domestic} flight from Beijing to Chengdu.|internal respective | She doesn't like cleaning and other {domestic} jobs.|joint respective | Cats and dogs are {domestic} animals.|inner respective",
      "internal respective",
    ),
    word(
      "joint joints",
      "shared by two or more people; a place where two bones or parts join",
      "共同的；关节；接头",
      "The two companies made a {joint} decision.|respective inner | Old people often have pain in their {joints}.|cores domestics | The report was a {joint} effort by three students.|respective domestic",
      "respective inner",
    ),
    word(
      "loose looser loosest",
      "not tight or firmly fixed; free",
      "松的；宽松的；松散的",
      "One of my teeth is {loose}.|tight inner | She wears {loose} clothes in summer to stay cool.|tight internal | The dog got {loose} and ran into the road.|tight joint",
      "tight inner",
    ),
    word(
      "tight tighter tightest",
      "fixed or held firmly; fitting closely; with little time or money",
      "紧的；牢固的；紧张的",
      "These shoes are too {tight}: they hurt my feet.|loose delicate | Hold on {tight}!|loose inner | Money is {tight} this month, so we can't go out.|loose joint",
      "loose delicate",
    ),
    word(
      "delicate",
      "easily broken or hurt; needing careful handling; fine and pretty",
      "易碎的；微妙的；精致的",
      "Be careful with those glasses: they're very {delicate}.|loose tight | This is a {delicate} matter, so don't tell anyone.|loose joint | She has {delicate} hands, like a pianist.|loose internal",
      "loose tight",
    ),
    word(
      "respective",
      "belonging to each of the people or things just mentioned",
      "各自的",
      "After the party, we went back to our {respective} homes.|joint domestic | Tom and Mary are good at their {respective} jobs.|joint inner | The two teams and their {respective} coaches arrived.|joint inner",
      "joint domestic",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Inner* means inside or private, and *internal* means inside a body, country or company. The *core* is the central part, and *domestic* means of the home or one country.",
        "*inner* 是内部的、内心的，*internal* 是内部的、国内的。*core* 是核心，*domestic* 是家庭的、国内的。",
      ),
      meaning: t(
        "*Joint* means shared, or a place where bones meet. *Loose* means not tight, *tight* means firm or close, *delicate* means easily broken, and *respective* means each one's own.",
        "*joint* 是共同的、关节。*loose* 是松的，*tight* 是紧的，*delicate* 是易碎的，*respective* 是各自的。",
      ),
      spell: t(
        "*Loose* has a double o, but *lose* has one; *tight* has a silent gh; *respective* isn't *respectful*.",
        "*loose* 有两个 o，*lose* 只有一个；*tight* 的 gh 不发音；*respective* 不是 *respectful*。",
      ),
    },
    notes: `
      inner|a crowded city centre;strength in hard times;balance|inner means inside or private; outer means on the outside|inner 是内部的、内心的；outer 是外部的|loose=a loose city or ear isn't English, since loose means not tight=loose 是松的;tight=*the tight city* isn't English=tight 是紧的;joint=*a joint strength* is shared by two, not inside her=joint 是共同的;delicate=a delicate ear is easily hurt, not the inside part=delicate 是脆弱的|inner city · inner peace|*inner* is the opposite of *outer*|*inner* 的反义词是 *outer*
      internal|injuries after a crash;a company report;another country's affairs|internal means inside; external means outside|internal 是内部的；external 是外部的|domestic=domestic means of the home or the country, not inside the body=domestic 是家庭的、国内的;respective=*respective injuries* means each person's own, not inside the body=respective 是各自的;loose=*a loose report* isn't English for one kept inside the company=loose 是松散的;delicate=a delicate report is sensitive, not kept inside=delicate 是敏感的|internal affairs · internal organs|*internal* is the opposite of *external*|*internal* 的反义词是 *external*
      core|the earth;a value of a school;an apple|the core is the central part; the surface is the outside|core 是核心；surface 是表面|joint=a joint is where two bones meet, not the middle of the earth or an apple=joint 是关节;tight=*the tight of the earth* isn't English=tight 是紧的;loose=*a loose value* is not held firmly, the opposite of central=loose 是松散的;inner=*inner* is an adjective and can't follow *the apple*=inner 是形容词|core values · rotten to the core|*core* sounds like *corps*|*core* 和 *corps* 同音
      domestic|a flight from Beijing to Chengdu;cleaning;cats and dogs|domestic means of the home or of one country, or tame; foreign means of another country|domestic 是家庭的、国内的；foreign 是外国的|internal=an internal flight is said for one country too, but airports say *domestic*, and *internal jobs* isn't about the home=internal 是内部的;respective=*respective flight* means each person's own=respective 是各自的;joint=joint jobs are shared, not about the home=joint 是共同的;inner=*inner animals* isn't English=inner 是内部的|domestic flights · domestic violence|*domestic* comes from Latin *domus*, home|*domestic* 来自拉丁语 *domus*（家）
      joint|two companies deciding;pain in old people;a report by three students|joint means shared, or a place where bones meet; separate means done alone|joint 是共同的、关节；separate 是单独的|respective=respective means each one's own, the opposite of shared=respective 是各自的;inner=an inner decision is private, not shared by two companies=inner 是内心的;cores=cores are the middles of things, not where bones meet=core 是核心;domestics=*domestics* isn't a body part=domestic 是家庭的;domestic=a domestic effort is in the home, not shared by three=domestic 是家庭的|a joint effort · knee joint|*joint* has oi as in *point*|*joint* 和 *point* 押韵
      loose|a tooth;summer clothes;a dog in the road|loose means not tight, or free; lose means to stop having|loose 是松的；lose 是失去|tight=a tight tooth is firm, and tight clothes don't keep you cool=tight 是紧的;inner=*my teeth is inner* isn't English=inner 是内部的;internal=internal clothes isn't English=internal 是内部的;joint=*the dog got joint* isn't English=joint 是共同的|loose clothes · break loose|*loose* has a double o and rhymes with *goose*. *Lose* has one o|*loose* 有两个 o，*lose* 只有一个
      tight|shoes that hurt;holding on;money this month|tight means firm, close, or with little to spare; loose means not tight|tight 是紧的；loose 是松的|loose=loose shoes don't hurt, and you don't hold on loose=loose 是松的;delicate=delicate shoes break easily, they don't squeeze feet=delicate 是精致的;inner=*hold on inner* isn't English=inner 是内部的;joint=*money is joint* means shared, not short=joint 是共同的|a tight schedule · sit tight|*tight* has a silent gh: TITE|*tight* 的 gh 不发音
      delicate|glasses;a secret matter;a pianist's hands|delicate means easily broken, needing care, or fine; strong means hard to break|delicate 是易碎的、微妙的；strong 是结实的|loose=loose glasses aren't easy to break, just not fixed=loose 是松的;tight=tight glasses would be firm, not easily broken=tight 是紧的;joint=*a joint matter* is shared, not one needing care=joint 是共同的;internal=*internal hands* isn't English=internal 是内部的|a delicate balance · delicate skin|*delicate* is said DEL · i · kut|*delicate* 读 DEL · i · kut
      respective|going home after a party;Tom and Mary's jobs;two teams and coaches|respective means each one's own; joint means shared|respective 是各自的；joint 是共同的|joint=joint homes would be shared, but each went to their own=joint 是共同的;domestic=*domestic homes* says nothing about each person's own=domestic 是家庭的;inner=*their inner jobs* isn't English=inner 是内部的|their respective · respectively|*respective* isn't *respectful* (polite)|*respective* 不是 *respectful*（尊敬的）
    `,
  },
});

const social = vocabularyTopic({
  id: "b2-words-accompanying-and-appreciating",
  title: t("Accompanying and Appreciating", "陪伴和感激"),
  summary: t(
    "Accompany and participate; accuse; appreciate and impress; bless; dare; devote; encounter.",
    "陪伴和参加；指控；感激和使钦佩；祝福；敢；献身；遇到。",
  ),
  intro: t(
    "My grandmother **devotes** her life to her family. When I **participated** in my first race, she **accompanied** me. I **encountered** many problems, but I didn't **dare** to give up, and I **impressed** everyone by finishing. I really **appreciate** her love. These verbs help you talk about how people treat each other.",
    "奶奶把一生 **devotes**（献给）家人。我 **participated**（参加）第一次赛跑时，她 **accompanied**（陪着）我。我 **encountered**（遇到）许多困难，但不 **dare**（敢）放弃，最后跑完全程，让大家 **impressed**（刮目相看）。我真心 **appreciate**（感激）她的爱。这些动词帮你谈论人们怎样相待。",
  ),
  prerequisites: ["b2-words-bonds"],
  words: [
    word(
      "accompany accompanies accompanied accompanying",
      "to go somewhere with someone; to play music while someone sings",
      "陪伴；伴奏",
      "Children under 12 must be {accompanied} by an adult.|accused devoted | May I {accompany} you to the station?|accuse dare | She sang, and her brother {accompanied} her on the piano.|accused blessed",
      "accuse dare",
    ),
    word(
      "accuse accuses accused accusing",
      "to say that someone has done something wrong",
      "指控；指责",
      "He was {accused} of stealing a car.|accompanied appreciated | Don't {accuse} me of lying!|appreciate impress | She {accused} her brother of eating all the cake.|impressed devoted",
      "appreciate impress",
    ),
    word(
      "appreciate appreciates appreciated appreciating",
      "to be grateful for something; to understand how good or important something is",
      "感激；欣赏；理解",
      "I really {appreciate} your help.|accuse dare | You can't {appreciate} Beijing opera without understanding the story.|accuse bless | I {appreciate} that this is hard for you.|accuse dare",
      "accuse dare",
    ),
    word(
      "bless blesses blessed blessing",
      "to ask God to protect someone or bring them good things; said to someone who sneezes",
      "祝福；保佑",
      '"Atchoo!" "{Bless} you!"|Dare Accuse | The priest {blessed} the new ship.|dared accused | We are {blessed} with good health.|dared impressed',
      "dare accuse",
    ),
    word(
      "dare dares dared daring",
      "to be brave enough to do something; to ask someone to do something dangerous to show they are brave",
      "敢；激（某人做某事）",
      "I don't {dare} to tell my parents about the broken window.|accuse appreciate | How {dare} you speak to me like that!|accuse bless | I {dare} you to jump into the cold river!|accuse bless",
      "accuse appreciate",
    ),
    word(
      "devote devotes devoting",
      "to give your time, energy or love to something",
      "献身；致力于；专心于",
      "She {devotes} her life to helping the poor.|accuses accompanies | I {devote} two hours a day to reading.|accuse accompany | He {devotes} every weekend to his kids.|accuses dares",
      "accuse accompany",
    ),
    word(
      "impress impresses impressed impressing",
      "to make someone admire or respect you",
      "给……留下深刻印象；使钦佩",
      "She {impressed} the teacher with her excellent essay.|accused dared | I was {impressed} by how fast he learned Chinese.|accused blessed | He's trying to {impress} his new girlfriend.|accuse bless",
      "accuse bless",
    ),
    word(
      "participate participates participated participating",
      "to take part in an activity or event",
      "参加；参与",
      "Everyone is welcome to {participate} in the race.|accompany devote | Over 200 students {participated} in the competition.|accompanied impressed | She {participates} actively in class discussions.|accompanies impresses",
      "accompany devote",
    ),
    word(
      "encounter encounters encountered encountering",
      "to meet someone or something, often by chance; to face a difficulty; a meeting",
      "遇到；遭遇；邂逅",
      "We {encountered} many problems during the project.|participated accompanied | On the walk, we {encountered} a bear!|participated devoted | It was a short but friendly {encounter}.|participation devotion",
      "participate accompany",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *accompany* is to go with someone, and to *participate* is to take part. To *accuse* is to say someone did wrong, to *appreciate* is to be grateful, and to *impress* is to make someone admire you.",
        "*accompany* 是陪伴，*participate* 是参加。*accuse* 是指控，*appreciate* 是感激，*impress* 是使钦佩。",
      ),
      meaning: t(
        "To *bless* is to ask God's protection, to *dare* is to be brave enough, and to *devote* is to give your time or love. To *encounter* is to meet by chance or face a problem.",
        "*bless* 是祝福，*dare* 是敢，*devote* 是献身。*encounter* 是遇到。",
      ),
      spell: t(
        "*Accuse* takes *of*, *devote* takes *to*, *participate* takes *in*, and *appreciate* has a double p.",
        "*accuse* 接 *of*，*devote* 接 *to*，*participate* 接 *in*，*appreciate* 有两个 p。",
      ),
    },
    notes: `
      accompany|children under 12;going to the station;a song on the piano|to accompany is to go with someone or play music for them; to follow is to go behind|accompany 是陪伴、伴奏；follow 是跟随|accused/accuse=to accuse is to say someone did wrong, not to go with them=accuse 是指控;devoted=devoted children love an adult, but must be *with* one=devote 是献身;dare=*may I dare you to the station* isn't English=dare 是敢;blessed=*blessed her on the piano* isn't English=bless 是祝福|accompanied by · accompany someone|*accompany* is *ac-* + *company*: keeping company|*accompany* 有 *company*（陪伴）
      accuse|stealing a car;lying;eating all the cake|to accuse is to say someone did wrong; to blame is to say someone is responsible|accuse 是指控；blame 是责怪|accompanied=*accompanied of stealing* isn't English=accompany 是陪伴;appreciated/appreciate=*appreciate me of lying* isn't English, and you appreciate good things=appreciate 是感激;impress/impressed=*impressed her brother of eating* isn't English=impress 是给……留下深刻印象;devoted=*devoted her brother of* isn't English=devote 是献身|accuse of · the accused|*accuse* takes *of*: accuse someone of something|*accuse* 接 *of*
      appreciate|help;Beijing opera;something hard for you|to appreciate is to be grateful for, or to understand the value of; to ignore is to take no notice|appreciate 是感激、欣赏；ignore 是忽视|accuse=you don't accuse someone of help, and *accuse that this is hard* isn't English=accuse 是指控;dare=*dare your help* isn't English=dare 是敢;bless=*bless Beijing opera* is asking God's help, not understanding its value=bless 是祝福|I appreciate it · appreciate art|*appreciate* has a double p and ci said *sh*: a · PREE · shee · ate|*appreciate* 有两个 p
      bless|someone sneezing;a priest and a ship;good health|to bless is to ask for God's protection; a blessing is something good you're thankful for|bless 是祝福；blessing 是福气|Dare/dared=*Dare you!* after a sneeze isn't what we say, and a priest doesn't dare a ship=dare 是敢;Accuse/accused=*Accuse you!* after a sneeze isn't English=accuse 是指控;impressed=*impressed with good health* means it surprised you, not that you're lucky to have it=impress 是给人印象|bless you · a blessing|*bless* has a double s|*bless* 有两个 s
      dare|telling parents;speaking rudely;jumping into a river|to dare is to be brave enough, or to challenge someone; to fear is to be afraid|dare 是敢；fear 是害怕|accuse=*I don't accuse to tell* isn't English=accuse 是指控;appreciate=you appreciate kindness people show you, not something you're afraid to do=appreciate 是感激;bless=*how bless you* isn't English, and you don't bless someone into a cold river=bless 是祝福|how dare you · I dare you|*dare* rhymes with *care*|*dare* 和 *care* 押韵
      devote|helping the poor;reading two hours a day;a father with his kids|to devote is to give your time or love to something; to waste is to use badly|devote 是献身、致力于；waste 是浪费|accuses/accuse=*accuses her life to* isn't English=accuse 是指控;accompanies/accompany=*accompany two hours to reading* isn't English=accompany 是陪伴;dares=*dares every weekend to his kids* isn't English=dare 是敢|devote to · devoted to|*devote* takes *to*: devote time to something|*devote* 接 *to*
      impress|an excellent essay;learning Chinese fast;a new girlfriend|to impress is to make someone admire you; to disappoint is to make them sad you weren't better|impress 是使钦佩；disappoint 是使失望|accused/accuse=to accuse is to blame, and nobody does that with an excellent essay=accuse 是指控;dared=*dared the teacher with* isn't English=dare 是敢;blessed/bless=*blessed by how fast* means lucky, not admiring=bless 是保佑|be impressed by · impressive|*impress* gives *impression* and *impressive*|*impress* 派生 *impression*、*impressive*
      participate|a race;200 students in a competition;class discussions|to participate is to take part; to watch is to look without taking part|participate 是参加；watch 是观看|accompany/accompanied/accompanies=*accompany in the race* isn't English, since accompany takes an object=accompany 是陪伴;devote=*devote in the race* isn't English=devote 要接 to;impressed/impresses=*impressed in the competition* isn't English=impress 是给人印象|participate in · participant|*participate* takes *in*|*participate* 接 *in*
      encounter|problems in a project;a bear on a walk;a short friendly meeting|to encounter is to meet by chance or face a problem; to avoid is to keep away|encounter 是遇到；avoid 是避开|participated/participate=*participated many problems* isn't English=participate 要接 in;accompanied/accompany=we didn't go with a bear, we met one by chance=accompany 是陪伴;devoted=*devoted a bear* isn't English=devote 是献身;participation=*a short participation* isn't a meeting=participation 是参与;devotion=*a short devotion* isn't a meeting=devotion 是忠诚|encounter problems · a chance encounter|*encounter* is *en-* + *counter*: en · COUN · ter|*encounter* 读 en · COUN · ter
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [grow, power, ideas, inside, social].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [grow, power, ideas, inside, social].map((v) => v.batch);
