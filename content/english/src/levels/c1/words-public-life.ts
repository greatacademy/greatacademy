// C1 words of public life: belonging to a nation and a society and how people learn its ways, and how communities
// give, celebrate and pull together (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md;
// every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const society = vocabularyTopic({
  id: "c1-words-public-life-1",
  title: t("Public life, 1", "公共生活（一）"),
  summary: t(
    "A nation and its ways: nationwide, patriotic, patriotism, a subculture, customary, a formality, socialize, socialization, communal and civility.",
    "国家及其风俗：全国性的、爱国的、爱国主义、亚文化、惯常的、例行公事、社交、社会化、公共的和礼貌。",
  ),
  intro: t(
    "Something **nationwide** reaches every part of a country. Love of your country is **patriotism**, and songs that show it are **patriotic**. Within a society there are smaller groups with their own style, each a **subculture**. What is **customary** is usual by tradition; a **formality** is a step done only because the rules ask for it. Children learn the ways of their society through **socialization**, and grown-ups **socialize** when they meet friends. What a group shares is **communal**, and **civility** is politeness to others.",
    "**nationwide**（全国性的）的事物遍及全国。对祖国的热爱是 **patriotism**（爱国主义），表达这种热爱的歌是 **patriotic**（爱国的）。社会中有一些风格独特的小群体，每个都是一种 **subculture**（亚文化）。**customary**（惯常的）是按传统通常如此；**formality**（例行公事、拘礼）是只因规定才走的程序。孩子通过 **socialization**（社会化）学习社会的规矩，成年人和朋友见面就是 **socialize**（社交）。群体共享的东西是 **communal**（公共的），**civility**（礼貌、文明）是对他人的礼貌。",
  ),
  prerequisites: ["c1-words-belief-2", "b2-words-society"],
  words: [
    word(
      "nationwide",
      "happening or existing in every part of a country",
      "全国性的；在全国范围内",
      "The bank has two hundred branches {nationwide}.|communal patriotic | A {nationwide} search was launched for the missing painting.|communal patriotic | The new law applies {nationwide}, in every city and village.|communal patriotic",
      "communal patriotic",
    ),
    word(
      "patriotic",
      "showing love of your country and loyalty to it",
      "爱国的",
      "Out of love for their country, the crowd sang {patriotic} songs.|communal customary | He felt {patriotic} when his country won the gold medal.|communal customary | She joined the army for {patriotic} reasons: she wanted to serve her nation.|communal customary",
      "communal customary",
    ),
    word(
      "patriotism",
      "love of your country and loyalty to it",
      "爱国主义；爱国精神",
      "{Patriotism} is love of and loyalty to one's country.|Formality Civility | The national day is a time of {patriotism}, with flags on every street.|formality civility | True {patriotism} means wanting the best for your country, not hating others.|formality civility",
      "formality civility",
    ),
    word(
      "subculture subcultures",
      "a group within a society whose members share their own style, interests and ways",
      "亚文化；次文化",
      "Skateboarders have their own {subculture}, with its own clothes, music and words.|patriotism civility | Punk began as a {subculture} of young people in London in the 1970s.|patriotism civility | Within the city there is a lively {subculture} of street artists.|patriotism civility",
      "patriotism civility",
    ),
    word(
      "customary",
      "usual because it is a tradition or a habit",
      "惯常的；习惯的；按习俗的",
      "It is {customary} in Japan to take off your shoes before entering a home.|patriotic communal | As is {customary}, the bride's father gave a speech.|patriotic communal | He greeted us with his {customary} smile.|patriotic communal",
      "patriotic communal",
    ),
    word(
      "formality formalities",
      "something done only because the rules require it; correct, formal behavior",
      "例行公事；手续；拘礼",
      "The signature is just a {formality}: the decision has already been made.|subculture patriotism | Weddings have less {formality} than they used to: some couples marry in jeans.|subculture patriotism | Please drop the {formality} and call me by my first name.|subculture patriotism",
      "subculture patriotism",
    ),
    word(
      "socialize socializes socialized socializing",
      "to spend time with other people for pleasure; to teach someone to behave well with others",
      "社交；交际；使适应社会",
      "After work, she likes to {socialize} with her colleagues over dinner.|isolate adopt | Puppies need to be {socialized} with other dogs while they are young.|isolated adopted | Shy children may find it hard to {socialize} at parties.|isolate adopt",
      "isolate adopt",
    ),
    word(
      "socialization",
      "the process by which people learn to behave in the ways their society expects",
      "社会化",
      "School plays a big part in the {socialization} of children, teaching them how to behave with others.|formality subculture | Through {socialization}, we learn the habits and rules of our society.|formality subculture | Playing in groups helps the {socialization} of young animals.|formality subculture",
      "formality subculture",
    ),
    word(
      "communal",
      "shared by all the members of a group",
      "公共的；共用的；集体的",
      "The students share a {communal} kitchen on each floor.|customary patriotic | The village has a {communal} garden where everyone grows vegetables.|customary patriotic | In the {communal} showers at the camp, everyone washes in the same room.|customary patriotic",
      "customary patriotic",
    ),
    word(
      "civility civilities",
      "polite and respectful behavior toward other people",
      "礼貌；文明；客气",
      "Even in a heated debate, the two leaders kept their {civility}.|patriotism subculture | A little {civility}, like saying please and thank you, goes a long way.|patriotism subculture | The online forum asks users to treat each other with {civility}.|patriotism subculture",
      "patriotism subculture",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Nationwide* covers the whole country, *communal* is shared by a group, and *customary* is usual by tradition; *patriotic* shows love of country.",
        "*nationwide* 覆盖全国，*communal* 由群体共享，*customary* 按传统通常如此；*patriotic* 表达对祖国的热爱。",
      ),
      meaning: t(
        "A *subculture* is a group with its own style; a *formality* is a step the rules require; *civility* is politeness; *socialization* is learning a society's ways.",
        "*subculture* 是有独特风格的群体；*formality* 是规定要求的程序；*civility* 是礼貌；*socialization* 是学习社会的规矩。",
      ),
      spell: t(
        "*Socialize* and *socialization* use z, *socialise* in British English; *nationwide* and *subculture* are one word each.",
        "*socialize* 和 *socialization* 用 z，英式拼作 *socialise*；*nationwide* 和 *subculture* 都写成一个词。",
      ),
    },
    notes: `
      nationwide|two hundred branches;a search for a painting;every city and village|nationwide is across a country; worldwide is across the world|nationwide 是全国的；worldwide 是全世界的|communal=communal means shared by a group, not across the whole country=communal 是公共的;patriotic=patriotic means loving your country, not reaching every part of it=patriotic 是爱国的|a nationwide search · branches nationwide|*nation* + *wide*, one word|*nation* 加 *wide*，写成一个词
      patriotic|songs from love of country;a gold medal;serving a nation|patriotic shows love of country; nationalist puts one's nation above others|patriotic 是爱国的；nationalist 是民族主义的|communal=communal means shared by everyone in a group, not about love of one's country=communal 是公共的;customary=customary means usual by tradition, not proud of one's nation=customary 是惯常的|patriotic songs · feel patriotic|*patriot* + *-ic*|*patriot* 加 *-ic*
      patriotism|love and loyalty;flags on a national day;wanting the best without hating|patriotism is love of country; nationalism can mean looking down on others|patriotism 是爱国主义；nationalism 是民族主义|formality=formality is following fixed rules of behavior, not love of one's country=formality 是礼节;civility=civility is polite behavior toward others, not loyalty to a nation=civility 是礼貌|a sense of patriotism · true patriotism|*patriot* + *-ism*|*patriot* 加 *-ism*
      subculture|skateboarders' clothes and music;punk in London;street artists in a city|a subculture is a group within a society; a culture is the whole way of life|subculture 是亚文化；culture 是文化|patriotism=patriotism is love of one's country, not a small group with its own style=patriotism 是爱国主义;civility=civility is politeness, not a group with its own clothes and music=civility 是礼貌|a youth subculture · the subculture of|*sub-* + *culture*: a culture under a culture|*sub-* 加 *culture*
      customary|shoes off in Japan;a speech by the bride's father;a usual smile|customary means usual by tradition; compulsory means required by rules|customary 是惯常的；compulsory 是强制的|patriotic=patriotic means showing love for one's country, not what is usual or traditional=patriotic 是爱国的;communal=communal means shared by a group, not done by habit or tradition=communal 是公共的|it is customary to · as is customary|*custom* + *-ary*|*custom* 加 *-ary*
      formality|a signature after the decision;weddings in jeans;first names|a formality is a step required by rules; a ceremony is a formal event|formality 是例行公事、拘礼；ceremony 是仪式|subculture=a subculture is a group with its own style, not a fixed rule or step=subculture 是亚文化;patriotism=patriotism is love of one's country, not official correctness=patriotism 是爱国主义|just a formality · drop the formality|*formal* + *-ity*|*formal* 加 *-ity*
      socialize|colleagues over dinner;puppies with other dogs;shy children at parties|to socialize is to mix with people; to network is to meet people for work|socialize 是社交；network 是建立人脉|isolate/isolated=to isolate is to keep apart from others, the opposite of mixing with them=isolate 是隔离;adopt/adopted=to adopt is to take a child or an idea as your own, not to mix with people=adopt 是收养、采用|socialize with · well socialized|*social* + *-ize*; British *socialise*|*social* 加 *-ize*，英式拼作 *socialise*
      socialization|children learning at school;habits and rules of a society;young animals in groups|socialization is learning a society's ways; education is formal learning|socialization 是社会化；education 是教育|formality=formality is a fixed rule or polite manner, not the process of learning to live with others=formality 是礼节;subculture=a subculture is a group with its own style, not learning how to behave in society=subculture 是亚文化|the socialization of children · early socialization|*socialize* drops its e before *-ation*|*socialize* 去 e 加 *-ation*
      communal|a kitchen on each floor;a village garden;showers at a camp|communal is shared by a group; private belongs to one person|communal 是公共的；private 是私人的|customary=customary means usual by tradition, not shared by everyone=customary 是惯常的;patriotic=patriotic means loving your country, not shared by a group=patriotic 是爱国的|a communal kitchen · communal living|*commune* drops its e before *-al*|*commune* 去 e 加 *-al*
      civility|a heated debate;please and thank you;an online forum|civility is basic politeness; kindness goes further and cares|civility 是礼貌；kindness 是善良|patriotism=patriotism is love of one's country, not being polite to others=patriotism 是爱国主义;subculture=a subculture is a group with its own style, not polite behavior=subculture 是亚文化|treat with civility · basic civility|*civil* + *-ity*|*civil* 加 *-ity*
    `,
  },
});

const together = vocabularyTopic({
  id: "c1-words-public-life-2",
  title: t("Public life, 2", "公共生活（二）"),
  summary: t(
    "Communities that give and celebrate: adoption, cooperative, united, philanthropy, a philanthropist, charitable, a fundraiser, a festivity, townspeople and goodwill.",
    "给予和庆祝的社区：收养、合作的、团结的、慈善事业、慈善家、慈善的、募捐活动、庆祝活动、镇民和善意。",
  ),
  intro: t(
    "The **townspeople** of a town are its people, and when they stand **united** they act as one. **Goodwill** is a friendly wish to help, and people who are **cooperative** gladly work with others. **Charitable** acts help people in need: a **fundraiser** collects money for a good cause, and a **philanthropist** gives a fortune away; such giving is **philanthropy**. **Adoption** gives a child, or a pet, a new family, and also means accepting a plan or a law. When the town celebrates, there are **festivities**.",
    "一个镇的 **townspeople**（镇民）就是那里的人，他们 **united**（团结的）时便齐心协力。**goodwill**（善意）是友好地愿意帮助，**cooperative**（合作的）人乐于与别人合作。**charitable**（慈善的）行为帮助有需要的人：**fundraiser**（募捐活动、募捐者）为善事筹款，**philanthropist**（慈善家）捐出巨额财富；这样的捐赠是 **philanthropy**（慈善事业）。**adoption**（收养、采纳）给孩子或宠物一个新家，也指接受一项计划或法律。镇上庆祝时会有 **festivity**（庆祝活动）。",
  ),
  prerequisites: ["c1-words-public-life-1"],
  words: [
    word(
      "adoption adoptions",
      "taking another person's child into your family as your own; starting to use a plan, a law or an idea",
      "收养；采纳；采用",
      "The couple chose {adoption} and gave a home to a little girl.|goodwill festivity | The {adoption} of the new law took two years.|goodwill festivity | The shelter finds families for dogs through {adoption}.|goodwill festivity",
      "goodwill festivity",
    ),
    word(
      "cooperative cooperatives",
      "willing to help and work with others; a business owned and run by its members",
      "合作的；配合的；合作社",
      "The children were very {cooperative} and tidied up without being asked.|charitable customary | The farmers set up a {cooperative} to sell their fruit together.|charitable customary | Thanks to the {cooperative} witness, the police found the lost child quickly.|charitable customary",
      "charitable customary",
    ),
    word(
      "united",
      "joined together, acting or feeling as one",
      "团结的；联合的",
      "The whole country stood {united} after the earthquake, helping one another.|charitable customary | The team was {united} behind its new captain.|charitable customary | The two villages are {united} by a long friendship.|charitable customary",
      "charitable customary",
    ),
    word(
      "philanthropy",
      "giving money and help to make other people's lives better",
      "慈善事业；博爱",
      "Through her {philanthropy}, she paid for new libraries in many towns.|adoption festivity | He made a fortune in business and then turned to {philanthropy}.|adoption festivity | {Philanthropy} keeps many museums and hospitals running.|Adoption Festivity",
      "adoption festivity",
    ),
    word(
      "philanthropist philanthropists",
      "a rich person who gives large amounts of money to help others",
      "慈善家",
      "The {philanthropist} gave away most of her fortune to schools and hospitals.|fundraiser cooperative | As a {philanthropist}, he gives millions to fight disease.|fundraiser cooperative | The library is named after the {philanthropist} who paid for it.|fundraiser cooperative",
      "fundraiser cooperative",
    ),
    word(
      "charitable",
      "giving help to people in need; kind when judging others",
      "慈善的；宽厚的",
      "The money from the sale goes to {charitable} causes such as children's hospitals.|united cooperative | It was {charitable} of you to say my singing was good.|united cooperative | He does a lot of {charitable} work, helping homeless people.|united cooperative",
      "united cooperative",
    ),
    word(
      "fundraiser fundraisers",
      "an event held to collect money for a cause; a person who collects it",
      "募捐活动；募捐者",
      "The school held a {fundraiser} to pay for a new playground.|festivity philanthropy | Our bake sale was the most successful {fundraiser} of the year, raising 500 dollars.|festivity philanthropy | She is a tireless {fundraiser} for the animal shelter, always asking people to give.|festivity philanthropy",
      "festivity philanthropy",
    ),
    word(
      "festivity festivities",
      "celebration and enjoyment; the events of a celebration",
      "庆祝活动；欢庆",
      "The {festivities} went on until midnight, with music and fireworks.|goodwill adoption | The town is getting ready for the New Year {festivities}.|goodwill adoption | Lanterns, songs and dancing filled the streets in a night of {festivity}.|goodwill adoption",
      "goodwill adoption",
    ),
    word(
      "townspeople",
      "the people who live in a town",
      "镇民；市民",
      "The {townspeople} gathered in the square to hear the mayor.|festivities adoptions | All the {townspeople} turned out to welcome the team home.|festivities adoptions | The {townspeople} voted to keep the old market.|festivities adoptions",
      "festivity adoption",
    ),
    word(
      "goodwill",
      "friendly feelings toward others and a wish to help",
      "善意；友好",
      "As a gesture of {goodwill}, the shop gave every customer a free drink.|festivity adoption | The visit was meant to build {goodwill} between the two countries.|festivity adoption | Neighbors showed great {goodwill}, helping the family after the fire.|festivity adoption",
      "festivity adoption",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Cooperative* people work with others, *united* people act as one, and *charitable* acts help those in need.",
        "*cooperative* 的人与人合作，*united* 的人齐心协力，*charitable* 的行为帮助有需要的人。",
      ),
      meaning: t(
        "A *philanthropist* gives a fortune and *philanthropy* is that giving; a *fundraiser* collects money; *goodwill* is friendly feeling; *festivities* are celebrations.",
        "*philanthropist* 捐出巨额财富，*philanthropy* 是这种捐赠；*fundraiser* 筹集钱款；*goodwill* 是友好情意；*festivities* 是庆祝活动。",
      ),
      spell: t(
        "*Philanthropy* has *ph* and *th*; *festivity* becomes *festivities*; *townspeople* and *goodwill* are each one word.",
        "*philanthropy* 含 *ph* 和 *th*；*festivity* 复数是 *festivities*；*townspeople* 和 *goodwill* 都写成一个词。",
      ),
    },
    notes: `
      adoption|a home for a little girl;a new law;dogs from a shelter|adoption takes a child or a plan as your own; fostering cares for a child for a time|adoption 是收养、采纳；fostering 是寄养|goodwill=goodwill is a friendly attitude, not taking a child or a pet into your family or accepting a law=goodwill 是善意;festivity=a festivity is a happy celebration, not making someone part of your family or accepting a plan=festivity 是庆祝活动|adoption of · put up for adoption|*adopt* + *-ion*|*adopt* 加 *-ion*
      cooperative|children who tidied up;farmers selling fruit;a witness who helped|cooperative means willing to help; obedient means doing what you're told|cooperative 是合作的；obedient 是顺从的|charitable=charitable means giving to people in need, not willing to help with a task or owned by its members=charitable 是慈善的;customary=customary means usual by tradition, not working together=customary 是惯常的|a farmers' cooperative · very cooperative|*co-* + *operative*; also *co-operative* in Britain|*co-* 加 *operative*，英式也写作 *co-operative*
      united|a country after an earthquake;a team behind its captain;two villages and a friendship|united means acting as one; similar means alike|united 是团结的；similar 是相似的|charitable=charitable means giving help to those in need, not joined together as one=charitable 是慈善的;customary=customary means usual by tradition, not standing together=customary 是惯常的|stand united · united by|*unite* drops its e before *-ed*|*unite* 去 e 加 *-ed*
      philanthropy|new libraries in many towns;a fortune from business;museums and hospitals|philanthropy is generous giving; charity is also the giving or the group that gives|philanthropy 是慈善事业；charity 是慈善、慈善机构|adoption=adoption is taking someone into your family or accepting a plan, not giving money to good causes=adoption 是收养、采纳;festivity=festivity is celebration, not generous giving=festivity 是庆祝活动|turn to philanthropy · a life of philanthropy|*phil-* means loving and *anthrop-* means people|*phil-* 意为爱，*anthrop-* 意为人
      philanthropist|a fortune for schools and hospitals;millions against disease;a library named after a giver|a philanthropist gives away money; a volunteer gives time|philanthropist 是慈善家；volunteer 是志愿者|fundraiser=a fundraiser collects money from others or is an event to do so, not someone who gives away a fortune=fundraiser 是募捐活动、募捐者;cooperative=a cooperative is a business owned by its members, not one generous person=cooperative 是合作社|a wealthy philanthropist · a famous philanthropist|*philanthropist* is fih · LAN · thruh · pist|*philanthropist* 读 fih · LAN · thruh · pist
      charitable|children's hospitals;kind words about singing;helping homeless people|charitable means giving to those in need; generous means giving freely in general|charitable 是慈善的；generous 是慷慨的|united=united means joined together, not giving help to people in need=united 是团结的;cooperative=cooperative means willing to work with others, not giving to those in need or kind in judgment=cooperative 是合作的|charitable causes · charitable work|*charity* drops its y and adds *-able*|*charity* 去 y 加 *-able*
      fundraiser|a new playground;a bake sale;an animal shelter|a fundraiser collects money for a cause; a donor gives it|fundraiser 是募捐活动、募捐者；donor 是捐赠者|festivity=a festivity is a celebration for fun, not an event to raise money=festivity 是庆祝活动;philanthropy=philanthropy is giving your own money, not collecting it from others=philanthropy 是慈善事业|hold a fundraiser · a fundraiser for|*fund* + *raiser*, one word|*fund* 加 *raiser*，写成一个词
      festivity|music and fireworks until midnight;New Year;lanterns, songs and dancing|festivities are the events of a celebration; a festival is a whole planned event|festivity 是庆祝活动；festival 是节日|goodwill=goodwill is kind feeling toward others, not celebrating with music and lights=goodwill 是善意;adoption=adoption is taking a child or a plan as your own, not a celebration=adoption 是收养、采纳|the festivities · an air of festivity|*festivity* becomes *festivities*|*festivity* 复数为 *festivities*
      townspeople|a mayor in the square;a team welcomed home;a vote on a market|townspeople live in a town; villagers live in a village|townspeople 是镇民；villagers 是村民|festivity/festivities=festivities are celebrations, and they can't gather, vote or welcome anyone=festivity 是庆祝活动;adoption/adoptions=adoptions are acts of taking a child or a plan as your own, not people of a town=adoption 是收养、采纳|the local townspeople · all the townspeople|*town* + *s* + *people*, one word|*town* 加 *s* 加 *people*，写成一个词
      goodwill|a free drink for customers;two countries;neighbors after a fire|goodwill is friendly feeling; charity is giving help|goodwill 是善意；charity 是慈善|festivity=festivity is joyful celebration, not a friendly attitude between people=festivity 是庆祝活动;adoption=adoption is taking someone or something as your own, not friendly feeling=adoption 是收养、采纳|a gesture of goodwill · build goodwill|*good* + *will*, one word|*good* 加 *will*，写成一个词
    `,
  },
});

/** topics are the word topics of public life. */
export const topics: readonly TopicDef[] = [society, together].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [society, together].map((v) => v.batch);
