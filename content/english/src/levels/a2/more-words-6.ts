// More words of A2, sixth part: continents, countries and the words for their people and languages, from the senior
// high school base list of 2017 (curriculum §16.5), placed beside the A2 topic of countries and directions.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const continents = vocabularyTopic({
  id: "a2-words-continents-and-oceans",
  title: t("Continents and Oceans", "大洲和大洋"),
  summary: t(
    "Africa, Asia, Europe and America, and the words for their people; the Pacific Ocean.",
    "非洲、亚洲、欧洲和美洲，以及表示那里的人的词；太平洋。",
  ),
  intro: t(
    "China is in **Asia**, and Kenya is in **Africa**. Across the **Pacific** Ocean is **America**, and to the west is **Europe**. A person from Asia is **Asian**, and a person from Europe is **European**. These words help you talk about the big lands and oceans of the world.",
    "中国在 **Asia**（亚洲），肯尼亚在 **Africa**（非洲）。越过 **Pacific**（太平洋）是 **America**（美洲），往西是 **Europe**（欧洲）。来自亚洲的人是 **Asian**，来自欧洲的人是 **European**。这些词帮你谈论世界上的大洲和大洋。",
  ),
  prerequisites: ["a2-words-countries-and-directions"],
  words: [
    word(
      "Africa",
      "the very large area of land south of Europe, where Egypt and Kenya are",
      "非洲",
      "Lions and giraffes live in the wild in {Africa}.|Europe Asia | Egypt is in the north of {Africa}.|Europe America | Kenya and Nigeria are countries in {Africa}.|Europe Asia",
      "Europe Asia",
    ),
    word(
      "African Africans",
      "from Africa; a person from Africa",
      "非洲的；非洲人",
      "In South Africa, Mandela was a great {African} leader.|Africa Asian | The {African} elephant is bigger than the Asian one.|Africa European | She loves {African} music and dancing.|Africa Asia",
      "Africa Asian",
    ),
    word(
      "Asia",
      "the largest area of land in the world, where China, India and Japan are",
      "亚洲",
      "China, India and Japan are all in {Asia}.|Africa Europe | More people live in {Asia} than anywhere else in the world.|Africa Europe | Mount Everest, the highest mountain in the world, is in {Asia}.|Africa America",
      "Africa Europe",
    ),
    word(
      "Asian Asians",
      "from Asia; a person from Asia",
      "亚洲的；亚洲人",
      "Rice is an important food in many {Asian} countries.|Asia African | The {Asian} elephant has smaller ears than the African one.|Asia European | Chinese and Japanese are {Asian} languages.|Asia European",
      "Asia African",
    ),
    word(
      "Europe",
      "the area of land north of Africa and west of Asia, where France and Germany are",
      "欧洲",
      "France, Germany and Spain are in {Europe}.|Asia Africa | Many tourists fly from China to {Europe} to see its old castles.|Africa Australia | London and Paris are big cities in {Europe}.|Asia America",
      "Asia Africa",
    ),
    word(
      "European Europeans",
      "from Europe; a person from Europe",
      "欧洲的；欧洲人",
      "Germany and France are {European} countries.|Europe Asian | Many {European} cities have old buildings and narrow streets.|Europe African | She speaks three {European} languages: English, French and Spanish.|Europe Asian",
      "Europe Asian",
    ),
    word(
      "America",
      "the land of North and South America; often the United States",
      "美洲；美国",
      "New York is the biggest city in {America}.|Europe Asia | Long ago, many people from Europe went to live in {America}.|Europe Asia | Brazil is in South {America}.|Europe Asia",
      "Europe Asia",
    ),
    word(
      "American Americans",
      "from America, often from the United States; a person from America",
      "美国的；美国人",
      "He is {American}: he was born in New York.|America European | Basketball is a very popular {American} sport.|America Asian | Hamburgers are a famous {American} food.|America Asian",
      "America Asian",
    ),
    word(
      "Pacific",
      "the biggest ocean in the world, between Asia and America",
      "太平洋",
      "The {Pacific} Ocean lies between Asia and America. | The {Pacific} is the biggest and deepest ocean in the world. | Japan has many islands in the {Pacific}.",
      "Africa Europe",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Use the place name after *in* or *to*: *in Asia*, *to Europe*. Before a noun, or after *is* to say where someone is from, use the word with -n: *an Asian country*, *He is American*.",
        "*in*、*to* 后用地名：*in Asia*、*to Europe*。放在名词前，或在 *is* 后说某人来自哪里，用加 -n 的词：*an Asian country*、*He is American*。",
      ),
      meaning: t(
        "*Africa* is south of Europe, *Asia* is where China is, and *America* is across the ocean; *America* often means the United States. The *Pacific* is the biggest ocean.",
        "*Africa* 在欧洲以南，*Asia* 是中国所在的地方，*America* 在大洋彼岸，也常指美国。*Pacific* 是最大的大洋。",
      ),
      spell: t(
        "These names always start with a capital letter, and so do *African*, *Asian*, *European* and *American*. Add -n to *Africa*, *Asia* and *America*.",
        "这些名字总是大写开头，*African*、*Asian*、*European*、*American* 也一样。*Africa*、*Asia*、*America* 后加 -n。",
      ),
    },
    notes: `
      Africa|lions and giraffes in the wild;Egypt in the north;Kenya and Nigeria|Africa is the land south of Europe; Asia is where China is|Africa 是非洲；Asia 是亚洲|Europe=Europe is north of Africa, and Egypt, Kenya and Nigeria are not in it=Europe 是欧洲;Asia=Asia is where China and India are, not Kenya or wild giraffes=Asia 是亚洲;America=America is across the ocean, and Egypt is not in it=America 是美洲|in Africa · North Africa|*Africa* starts with a capital A: AF · ri · ca|*Africa* 首字母大写
      African|Mandela;a big elephant;music and dancing|African means from Africa; Africa is the place itself|African 是非洲的、非洲人；Africa 是非洲|Africa=Africa is the name of the place, and before a word like *leader* or *music* we need *African*=Africa 是地名，修饰名词要用 African;Asian=Asian means from Asia, and Mandela was not Asian=Asian 是亚洲的;European=European means from Europe, not the big elephant=European 是欧洲的;Asia=Asia is a place name, not a word for music=Asia 是地名|African music · an African country|*African* is *Africa* + -n|*African* 是 *Africa* 加 -n
      Asia|China, India and Japan;more people than anywhere else;Mount Everest|Asia is the land where China is; Europe is where France is|Asia 是亚洲；Europe 是欧洲|Africa=Africa is where Egypt and Kenya are, not China or Everest=Africa 是非洲;Europe=Europe is where France and Germany are, not China or India=Europe 是欧洲;America=America is across the Pacific, and Everest is not there=America 是美洲|in Asia · East Asia|*Asia* has s said like the s in *usual*: AY · sia|*Asia* 的 s 读音同 *usual* 里的 s
      Asian|rice in many countries;an elephant with smaller ears;Chinese and Japanese|Asian means from Asia; Asia is the place|Asian 是亚洲的；Asia 是亚洲|Asia=Asia is the place, and before *countries*, *elephant* or *languages* we need *Asian*=修饰名词用 Asian;African=African means from Africa, and the African elephant has bigger ears=African 是非洲的;European=European means from Europe, and Chinese is not European=European 是欧洲的|Asian countries · an Asian language|*Asian* is *Asia* + -n|*Asian* 是 *Asia* 加 -n
      Europe|France, Germany and Spain;old castles;London and Paris|Europe is the land where France and Germany are; Asia is where China is|Europe 是欧洲；Asia 是亚洲|Asia=Asia is where China and Japan are, not France or Paris=Asia 是亚洲;Africa=Africa is where Kenya is, not Germany or Spain=Africa 是非洲;Australia=Australia is a country far in the south, with no old castles=Australia 是澳大利亚;America=America is far to the west, not where London and Paris are=America 是美洲|in Europe · across Europe|*Europe* starts with eu said like *you*: YOOR · up|*Europe* 的 eu 读 *you*
      European|Germany and France;old buildings and narrow streets;English, French and Spanish|European means from Europe; Europe is the place|European 是欧洲的；Europe 是欧洲|Europe=Europe is the place, and before *countries*, *cities* or *languages* we need *European*=修饰名词用 European;Asian=Asian means from Asia, not France or Spanish=Asian 是亚洲的;African=African means from Africa, not the old cities of Europe=African 是非洲的|European countries · a European city|*European* has the stress on *pe*: eu · ro · PE · an|*European* 重音在 pe
      America|New York;people from Europe long ago;Brazil in the south|America is the land of North and South America, or the USA; Europe is where France is|America 是美洲或美国；Europe 是欧洲|Europe=Europe is where France and Germany are, not New York or Brazil, and people left it to go to America=Europe 是欧洲;Asia=Asia is where China is, not New York or Brazil=Asia 是亚洲|in America · South America|*America* starts with a said like the a in *about*|*America* 的首字母 A 读 *about* 的 a
      American|born in New York;basketball;hamburgers|American means from America; America is the place|American 是美国的、美国人；America 是美国|America=America is the place, and after *He is* or before *sport* or *food* we need *American*=表示“美国的、美国人”用 American;European=European means from Europe, but New York is in America=European 是欧洲的;Asian=Asian means from Asia, and basketball and hamburgers are not Asian=Asian 是亚洲的|an American city · He is American.|*American* is *America* + -n|*American* 是 *America* 加 -n
      Pacific|between Asia and America;the biggest and deepest ocean;Japan's islands|the Pacific is the biggest ocean; Africa and Europe are lands, not oceans|Pacific 是太平洋；Africa、Europe 是大洲，不是大洋|Africa=Africa is a large land with many countries, not an ocean=Africa 是有很多国家的大陆，不是大洋;Europe=Europe is the land where France is, with no water between Asia and America=Europe 是法国所在的大陆，不在亚洲和美洲之间|the Pacific Ocean · across the Pacific|*Pacific* means peaceful: pa · CI · fic|*Pacific* 原意是“平静的”
    `,
  },
});

const countries = vocabularyTopic({
  id: "a2-words-countries-and-nationalities",
  title: t("Countries and Nationalities", "国家和国籍"),
  summary: t(
    "Australia, Canada, India, Russia and Japan, and the words for their people and languages.",
    "澳大利亚、加拿大、印度、俄罗斯和日本，以及表示那里的人和语言的词。",
  ),
  intro: t(
    "My friend Yuki is **Japanese**: she comes from **Japan** and speaks **Japanese**. Her cousin lives in **Canada**, so he is **Canadian** now. These words help you say which country people come from and which language they speak.",
    "我的朋友 Yuki 是 **Japanese**（日本人）：她来自 **Japan**（日本），说 **Japanese**（日语）。她表哥住在 **Canada**（加拿大），所以现在是 **Canadian**（加拿大人）。这些词帮你说人们来自哪个国家、说什么语言。",
  ),
  prerequisites: ["a2-words-continents-and-oceans"],
  words: [
    word(
      "Australia",
      "the country that is also a huge island in the south, where Sydney is",
      "澳大利亚",
      "Sydney is the biggest city in {Australia}.|Canada Russia | {Australia} is a country and also a huge island in the south.|Canada Russia | In {Australia}, Christmas comes in summer.|Canada Russia",
      "Canada Russia",
    ),
    word(
      "Australian Australians",
      "from Australia; a person from Australia",
      "澳大利亚的；澳大利亚人",
      "My friend is {Australian}: she comes from Sydney.|Australia Canadian | Many {Australian} families spend Christmas on the beach.|Australia Russian | The {Australian} dollar is worth less than the American dollar.|Australia Indian",
      "Australia Canadian",
    ),
    word(
      "Canada",
      "the big country north of the United States, where Toronto is",
      "加拿大",
      "Toronto and Vancouver are big cities in {Canada}.|India Japan | {Canada} is just north of the United States.|India Japan | Winters in {Canada} are long and very cold.|India Australia",
      "India Japan",
    ),
    word(
      "Canadian Canadians",
      "from Canada; a person from Canada",
      "加拿大的；加拿大人",
      "He is {Canadian}: he was born in Toronto.|Canada Indian | Many {Canadian} people speak both English and French.|Canada Japanese | The {Canadian} flag has a red leaf on it.|Canada Russian",
      "Canada Indian",
    ),
    word(
      "India",
      "the large country in South Asia, where New Delhi is",
      "印度",
      "New Delhi is the capital of {India}.|Canada Russia | {India} has more people than any other country.|Canada Russia | The Taj Mahal is a famous building in {India}.|Japan Russia",
      "Canada Russia",
    ),
    word(
      "Indian Indians",
      "from India; a person from India",
      "印度的；印度人",
      "{Indian} food is often hot and spicy.|India Canadian | Many {Indian} films have lots of singing and dancing.|India Russian | He is {Indian}: he was born in New Delhi.|India Japanese",
      "India Canadian",
    ),
    word(
      "Russia",
      "the biggest country in the world, in Europe and Asia, where Moscow is",
      "俄罗斯",
      "Moscow is the capital of {Russia}.|Japan India | {Russia} is the biggest country in the world.|Japan India | Winters in {Russia} can be very long and cold.|India Australia",
      "Japan India",
    ),
    word(
      "Russian Russians",
      "from Russia; a person from Russia; the language of Russia",
      "俄罗斯的；俄罗斯人；俄语",
      "Tolstoy was a famous {Russian} writer.|Russia Indian | She is learning {Russian} because she wants to work in Moscow.|Russia Japanese | The {Russian} winter is long and very cold.|Russia Indian",
      "Russia Indian",
    ),
    word(
      "Japan",
      "the island country in East Asia, where Tokyo is",
      "日本",
      "Tokyo is the capital of {Japan}.|Russia India | {Japan} is made up of many islands.|Russia India | Mount Fuji is the highest mountain in {Japan}.|Russia Canada",
      "Russia India",
    ),
    word(
      "Japanese",
      "from Japan; a person from Japan; the language of Japan",
      "日本的；日本人；日语",
      "Sushi is a famous {Japanese} food.|Japan Indian | She can speak {Japanese} because she lived in Tokyo for five years.|Japan Russia | He is {Japanese}: he was born in Tokyo.|Japan Canadian",
      "Japan Indian",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Use the country after *in*, *to* or *from*: *She comes from Japan*. Use the other word after *is* or before a noun, and for a language: *She is Japanese*, *Indian food*, *speak Russian*.",
        "*in*、*to*、*from* 后用国名：*She comes from Japan*。在 *is* 后、名词前或表示语言时用另一个词：*She is Japanese*、*Indian food*、*speak Russian*。",
      ),
      meaning: t(
        "*Russia* is the biggest country, *India* has the most people, and *Japan* is made of islands. *Australia* is in the south, and *Canada* is north of the United States.",
        "*Russia* 面积最大，*India* 人口最多，*Japan* 由岛屿组成。*Australia* 在南方，*Canada* 在美国北边。",
      ),
      spell: t(
        "Most of these words add -n: *Australian*, *Indian*, *Russian*. *Canadian* adds -ian, and *Japanese* ends in -ese, like *Chinese*.",
        "大多数词加 -n：*Australian*、*Indian*、*Russian*。*Canadian* 加 -ian，*Japanese* 和 *Chinese* 一样以 -ese 结尾。",
      ),
    },
    notes: `
      Australia|Sydney;a country that is also a huge island;Christmas in summer|Australia is a country far in the south; Canada is a big cold country north of the USA|Australia 是澳大利亚；Canada 是加拿大|Canada=Canada is north of the USA, with cold winters at Christmas=Canada 是加拿大，圣诞节在冬天;Russia=Russia is a huge cold country in the north, not an island in the south=Russia 是俄罗斯，在北方|in Australia · from Australia|*Australia* starts with au said like o: os · TRAY · lia|*Australia* 的 au 读 o
      Australian|a friend from Sydney;Christmas on the beach;a dollar|Australian means from Australia; Australia is the place|Australian 是澳大利亚的；Australia 是澳大利亚|Australia=Australia is the place, and after *is* or before *families* or *dollar* we need *Australian*=修饰名词或说某人是哪国人用 Australian;Canadian=Canadian means from Canada, but Sydney is not in Canada=Canadian 是加拿大的;Russian=Russian means from Russia, where Christmas is cold and snowy=Russian 是俄罗斯的;Indian=Indian means from India, and India does not use dollars=Indian 是印度的|an Australian city · She is Australian.|*Australian* is *Australia* + -n|*Australian* 是 *Australia* 加 -n
      Canada|Toronto and Vancouver;just north of the United States;long cold winters|Canada is the big country north of the USA; India is in Asia|Canada 是加拿大；India 是印度|India=India is in Asia, far from the United States, and its winters are warm=India 是印度;Japan=Japan is an island country in Asia, not north of the United States=Japan 是日本;Australia=Australia is in the south, and its winters are not very cold=Australia 是澳大利亚|in Canada · from Canada|*Canada* has three a's: CAN · a · da|*Canada* 有三个 a
      Canadian|born in Toronto;English and French;a flag with a red leaf|Canadian means from Canada; Canada is the place|Canadian 是加拿大的；Canada 是加拿大|Canada=Canada is the place, and after *is* or before *people* or *flag* we need *Canadian*=修饰名词或说某人是哪国人用 Canadian;Indian=Indian means from India, but Toronto is in Canada=Indian 是印度的;Japanese=Japanese people speak Japanese, not English and French=Japanese 是日本的;Russian=Russian means from Russia, and its flag has no leaf=Russian 是俄罗斯的|a Canadian city · He is Canadian.|*Canadian* changes the last a of *Canada*: ca · NA · di · an|*Canadian* 的重音移到 na
      India|New Delhi;more people than any other country;the Taj Mahal|India is the large country in South Asia; Russia is the biggest country|India 是印度；Russia 是俄罗斯|Canada=Canada is north of the United States, and its capital is not New Delhi=Canada 是加拿大;Russia=Russia is the biggest country, but it does not have the most people=Russia 是俄罗斯;Japan=Japan is an island country, and the Taj Mahal is not there=Japan 是日本|in India · from India|*India* starts with a capital I: IN · di · a|*India* 首字母大写
      Indian|hot and spicy food;films with singing and dancing;born in New Delhi|Indian means from India; India is the place|Indian 是印度的；India 是印度|India=India is the place, and before *food* or *films* or after *is* we need *Indian*=修饰名词或说某人是哪国人用 Indian;Canadian=Canadian means from Canada, and Canadian food is not known as spicy=Canadian 是加拿大的;Russian=Russian means from Russia, not films from New Delhi=Russian 是俄罗斯的;Japanese=Japanese means from Japan, but New Delhi is in India=Japanese 是日本的|Indian food · an Indian city|*Indian* is *India* + -n|*Indian* 是 *India* 加 -n
      Russia|Moscow;the biggest country in the world;long cold winters|Russia is the biggest country, in the north; Japan is an island country|Russia 是俄罗斯；Japan 是日本|Japan=Japan is a small island country, and its capital is Tokyo=Japan 是日本;India=India has the most people but is not the biggest, and its capital is New Delhi=India 是印度;Australia=Australia is in the south, with warm winters=Australia 是澳大利亚|in Russia · from Russia|*Russia* has a double s said like sh: RUSH · a|*Russia* 的 ss 读 sh
      Russian|Tolstoy;working in Moscow;a long cold winter|Russian means from Russia or its language; Russia is the place|Russian 是俄罗斯的、俄语；Russia 是俄罗斯|Russia=Russia is the place, and before *writer* or *winter*, or for the language, we need *Russian*=修饰名词或指语言用 Russian;Indian=Indian means from India, where winters are warm=Indian 是印度的;Japanese=Japanese is the language of Japan, not of Moscow=Japanese 是日语|the Russian language · a Russian writer|*Russian* is *Russia* + -n|*Russian* 是 *Russia* 加 -n
      Japan|Tokyo;many islands;Mount Fuji|Japan is an island country in East Asia; Russia is the biggest country|Japan 是日本；Russia 是俄罗斯|Russia=Russia is huge, and its capital is Moscow, not Tokyo=Russia 是俄罗斯;India=India's capital is New Delhi, and it is not made of islands=India 是印度;Canada=Canada is in America, and Mount Fuji is not there=Canada 是加拿大|in Japan · from Japan|*Japan* has the stress on *pan*: ja · PAN|*Japan* 重音在 pan
      Japanese|sushi;five years in Tokyo;born in Tokyo|Japanese means from Japan or its language; Japan is the place|Japanese 是日本的、日语；Japan 是日本|Japan=Japan is the place, and before *food*, after *is*, or for the language we need *Japanese*=修饰名词、说某人是哪国人或指语言用 Japanese;Indian=Indian means from India, and sushi is not Indian=Indian 是印度的;Russia=Russia is a place, not a language you speak=Russia 是地名;Canadian=Canadian means from Canada, but Tokyo is in Japan=Canadian 是加拿大的|Japanese food · speak Japanese|*Japanese* ends in -ese, like *Chinese*|*Japanese* 和 *Chinese* 一样以 -ese 结尾
    `,
  },
});

const britain = vocabularyTopic({
  id: "a2-words-britain-and-europe",
  title: t("Britain and Europe", "英国和欧洲"),
  summary: t(
    "Britain, England, the UK and London; France and Germany, and the words for their people and languages.",
    "英国、英格兰、联合王国和伦敦；法国和德国，以及表示那里的人和语言的词。",
  ),
  intro: t(
    "**London** is the capital of **England** and of the **UK**. Across the sea is **France**, where people speak **French**, and next to it is **Germany**, where they speak **German**. These words help you talk about Britain and its neighbors in Europe.",
    "**London**（伦敦）是 **England**（英格兰）和 **UK**（英国）的首都。隔海相望的是 **France**（法国），人们说 **French**（法语）；旁边是 **Germany**（德国），人们说 **German**（德语）。这些词帮你谈论英国和它在欧洲的邻国。",
  ),
  prerequisites: ["a2-words-countries-and-nationalities"],
  words: [
    word(
      "Britain",
      "the country of England, Scotland and Wales; Great Britain",
      "英国；不列颠",
      "England, Scotland and Wales are on the island of Great {Britain}.|France Germany | {Britain} is an island country near France.|Germany London | People in {Britain} drive on the left.|France Germany",
      "France Germany",
    ),
    word(
      "British",
      "from Britain or the UK",
      "英国的；英国人的",
      "The {British} queen lived in a palace in London.|Britain French | Many {British} people drink tea with milk.|Britain German | She speaks {British} English, not American English.|Britain French",
      "Britain French",
    ),
    word(
      "England",
      "the biggest part of the United Kingdom, where London is",
      "英格兰",
      "London is the capital of {England}.|France Germany | {England} and Scotland are both part of the UK.|France Germany | Shakespeare was born in {England} in 1564.|France Germany",
      "France Germany",
    ),
    word(
      "UK",
      "the United Kingdom: England, Scotland, Wales and Northern Ireland",
      "英国（联合王国）",
      "The {UK} is made up of England, Scotland, Wales and Northern Ireland.|France Germany | London is the capital of the {UK}.|France Germany | She moved from China to the {UK} to study.|London England",
      "France Germany",
    ),
    word(
      "London",
      "the capital city of England and the UK",
      "伦敦",
      "{London} is the capital of the UK.|France England | Big Ben is a famous clock tower in {London}.|France Germany | The River Thames runs through {London}.|France Germany",
      "France Germany",
    ),
    word(
      "France",
      "the country in Europe where Paris is",
      "法国",
      "Paris is the capital of {France}.|Germany England | The Eiffel Tower is in {France}.|Germany Britain | People in {France} speak French.|Germany England",
      "Germany England",
    ),
    word(
      "French",
      "from France; the language of France",
      "法国的；法语",
      "People in France speak {French}.|France German | She loves {French} bread and cheese.|France England | The Eiffel Tower is a famous {French} building.|France British",
      "France German",
    ),
    word(
      "Germany",
      "the country in Europe where Berlin is",
      "德国",
      "Berlin is the capital of {Germany}.|France England | Many good cars are made in {Germany}.|France Britain | People in {Germany} speak German.|France England",
      "France England",
    ),
    word(
      "German Germans",
      "from Germany; a person from Germany; the language of Germany",
      "德国的；德国人；德语",
      "People in Germany speak {German}.|Germany French | Beethoven was a great {German} writer of music.|Germany French | My {German} friend lives in Berlin.|Germany British",
      "Germany French",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Say *the UK*, but *England*, *Britain* and *London* with no *the*. Use *France* and *Germany* after *in* or *from*, and *French* and *German* for the language or before a noun: *French bread*.",
        "说 *the UK*，但 *England*、*Britain*、*London* 前不加 *the*。*in*、*from* 后用 *France*、*Germany*，表示语言或放在名词前用 *French*、*German*：*French bread*。",
      ),
      meaning: t(
        "*England* is one part of the *UK*, with Scotland, Wales and Northern Ireland. *Britain* is the big island of England, Scotland and Wales, and *British* means from there. *London* is a city, not a country.",
        "*England* 是 *UK* 的一部分，另外还有苏格兰、威尔士和北爱尔兰。*Britain* 是英格兰、苏格兰和威尔士所在的大岛，*British* 是英国的。*London* 是城市，不是国家。",
      ),
      spell: t(
        "*Britain* ends in -ain, *British* in -ish, and *Germany* and *German* start with g said like j.",
        "*Britain* 以 -ain 结尾，*British* 以 -ish 结尾，*Germany*、*German* 的 g 读 j。",
      ),
    },
    notes: `
      Britain|England, Scotland and Wales;an island near France;driving on the left|Britain is the island country of England, Scotland and Wales; France is across the sea from it|Britain 是英国；France 是法国|France=France is across the sea from Britain, and people there drive on the right=France 是法国;Germany=Germany is not an island, and people there drive on the right=Germany 是德国;London=London is a city, not a country=London 是城市|in Britain · Great Britain|*Britain* ends in -ain: BRIT · n|*Britain* 以 -ain 结尾
      British|a queen in London;tea with milk;English that is not American|British means from Britain; Britain is the place|British 是英国的；Britain 是英国|Britain=Britain is the place, and before *queen*, *people* or *English* we need *British*=修饰名词用 British;French=French means from France, and the queen in London was not French=French 是法国的;German=German means from Germany, not the tea drinkers of London=German 是德国的|British people · British English|*British* ends in -ish, like *English*|*British* 和 *English* 一样以 -ish 结尾
      England|London;part of the UK with Scotland;Shakespeare|England is the biggest part of the UK; France is a country across the sea|England 是英格兰；France 是法国|France=France is a country across the sea, with Paris as its capital, and it is not part of the UK=France 是法国;Germany=Germany has Berlin as its capital, and it is not part of the UK=Germany 是德国|in England · from England|*England* starts with E said like i: ING · glnd|*England* 的 E 读 i
      UK|England, Scotland, Wales and Northern Ireland;London as capital;moving from China to study|the UK is England, Scotland, Wales and Northern Ireland together; England is one part of it|UK 是英国（联合王国）；England 是其中的英格兰|France=France is a different country, with Paris as its capital=France 是法国;Germany=Germany is a different country, with Berlin as its capital=Germany 是德国;London=London is a city, and we don't say *the London*=London 是城市，前面不加 the;England=England is one part, and we don't say *the England*=England 前面不加 the|the UK · in the UK|*UK* is said as two letters, U · K, and takes *the*|*UK* 读作两个字母，前面加 *the*
      London|the capital of the UK;Big Ben;the River Thames|London is a city, the capital of the UK; France is a country|London 是伦敦；France 是法国|France=France is a country, not the capital of the UK, and Big Ben is not there=France 是国家，不是首都;England=England is the country whose capital is London, not the city itself=England 是英格兰，伦敦是它的首都;Germany=Germany is a country, and the Thames does not run through it=Germany 是德国|in London · London's buses|*London* has two o's said like u: LUN · dn|*London* 的两个 o 读 u
      France|Paris;the Eiffel Tower;people speaking French|France is the country of Paris; Germany is the country of Berlin|France 是法国；Germany 是德国|Germany=Germany's capital is Berlin, and people there speak German=Germany 是德国;England=England's capital is London, and people there speak English=England 是英格兰;Britain=Britain is an island, and the Eiffel Tower is not there=Britain 是英国|in France · from France|*France* ends in -ce|*France* 以 -ce 结尾
      French|the language of France;bread and cheese;the Eiffel Tower|French means from France or its language; France is the place|French 是法国的、法语；France 是法国|France=France is the place, and for the language or before *bread* or *building* we need *French*=修饰名词或指语言用 French;German=German is the language of Germany, not France=German 是德语;England=England is a place, not a word for bread=England 是地名;British=British means from Britain, and the Eiffel Tower is not British=British 是英国的|speak French · French food|*French* is said with e, and ends in -ch|*French* 以 -ch 结尾
      Germany|Berlin;good cars;people speaking German|Germany is the country of Berlin; France is the country of Paris|Germany 是德国；France 是法国|France=France's capital is Paris, and people there speak French=France 是法国;England=England's capital is London, and people there speak English=England 是英格兰;Britain=Britain is also known for cars, but people there speak English=Britain 是英国|in Germany · from Germany|*Germany* starts with g said like j: JER · ma · ny|*Germany* 的 g 读 j
      German|the language of Germany;Beethoven;a friend in Berlin|German means from Germany or its language; Germany is the place|German 是德国的、德语；Germany 是德国|Germany=Germany is the place, and for the language or before *writer* or *friend* we need *German*=修饰名词或指语言用 German;French=French is the language of France, not of Berlin=French 是法语;British=British means from Britain, but Berlin is in Germany=British 是英国的|speak German · a German car|*German* starts with g said like j: JER · man|*German* 的 g 读 j
    `,
  },
});

/** topics are the word topics this file adds to A2. */
export const topics: readonly TopicDef[] = [continents, countries, britain].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [continents, countries, britain].map((v) => v.batch);
