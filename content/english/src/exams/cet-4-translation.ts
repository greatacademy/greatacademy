// CET-4 translation, judged by a model: a passage of 140 to 160 Chinese characters on Chinese culture, history, the
// economy or society, put into English in 30 minutes. Every passage and model translation is written for this course.

import { type TopicDef, t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { judgedExamTopic } from "./kit.ts";

const task = (zh: string, model: string): WritingItem => ({ task: zh, model });

const bank: readonly WritingItem[] = [
  task(
    "春节是中国最重要的传统节日，一般在一月下旬或二月中旬。节日前，人们会打扫房屋，贴上红色的春联，为新年做准备。除夕晚上，全家人聚在一起吃年夜饭，很多家庭还会包饺子。春节期间，人们走亲访友，互相拜年，孩子们还会收到装着压岁钱的红包。如今，春节也受到越来越多外国人的喜爱。春节期间，城市和乡村处处充满了节日气氛。",
    "The Spring Festival is the most important traditional festival in China. It usually falls in late January or mid-February. Before the festival, people clean their houses and put up red couplets to prepare for the new year. On New Year's Eve, the whole family gathers for a reunion dinner, and many families also make dumplings. During the festival, people visit relatives and friends and exchange New Year greetings, and children receive red envelopes with lucky money. Today, the Spring Festival is also loved by more and more people from other countries. During the festival, cities and villages alike are full of a festive atmosphere.",
  ),
  task(
    "中秋节在农历八月十五，这一天的月亮被认为是一年中最圆最亮的。圆月象征着团圆，所以中秋节是家人团聚的日子。人们一边赏月，一边吃月饼。月饼有各种各样的馅，比如豆沙、莲蓉和蛋黄。关于中秋节还有很多美丽的传说，其中最有名的是嫦娥奔月的故事。即使不能回家，人们也会通过电话或视频向家人表达思念。如今，中秋节也是中国的法定假日。",
    "The Mid-Autumn Festival falls on the fifteenth day of the eighth month of the lunar calendar, when the moon is thought to be the roundest and brightest of the year. A full moon is a symbol of reunion, so the festival is a time for families to get together. People admire the moon while eating mooncakes, which have many kinds of fillings, such as red bean paste, lotus seed paste and egg yolk. There are many beautiful legends about the festival, the most famous being the story of Chang'e flying to the moon. Even when they cannot go home, people express how much they miss their families by phone or video call. Today, the Mid-Autumn Festival is also a public holiday in China.",
  ),
  task(
    "长城是世界上最长的建筑之一，总长度超过两万公里。它最早修建于两千多年前，目的是保护国家不受北方的攻击。后来，许多朝代都对长城进行了修建和加固。今天我们看到的长城大部分是明朝时期修建的。长城不仅是中国古代人民智慧的象征，也是世界文化遗产。每年都有数百万中外游客前来参观。人们常说：“不到长城非好汉。”",
    'The Great Wall is one of the longest structures in the world, with a total length of more than 20,000 kilometres. It was first built over 2,000 years ago to protect the country from attacks from the north. Later, many dynasties rebuilt and strengthened it. Most of the Great Wall we see today was built during the Ming Dynasty. The Great Wall is not only a symbol of the wisdom of the ancient Chinese people but also a World Heritage Site. Every year, millions of visitors from China and abroad come to see it. People often say, "He who has not climbed the Great Wall is not a true hero."',
  ),
  task(
    "中国是茶的故乡，中国人喝茶已有几千年的历史。茶不仅是一种饮料，也是中国文化的重要组成部分。中国的茶有很多种类，比如绿茶、红茶和乌龙茶，不同地区的人喜欢不同的茶。在中国，客人来访时，主人通常会先泡一杯茶表示欢迎。后来，茶经过丝绸之路等途径传到了世界各地，如今已成为全球最受欢迎的饮料之一。",
    "China is the home of tea, and the Chinese have been drinking it for thousands of years. Tea is not just a drink but also an important part of Chinese culture. There are many kinds of Chinese tea, such as green tea, black tea and oolong tea, and people in different regions prefer different teas. In China, when guests come to visit, the host usually makes a cup of tea first as a sign of welcome. Later, tea spread to all parts of the world along the Silk Road and other routes, and today it is one of the most popular drinks on earth.",
  ),
  task(
    "丝绸之路是古代连接中国和西方的一条贸易路线，开始于两千多年前的汉朝。商人们通过这条路线把中国的丝绸、茶叶和瓷器运往中亚和欧洲，同时也把那里的水果、香料和技术带回中国。丝绸之路不仅促进了贸易，也推动了不同文化之间的交流。宗教、艺术和科学知识都沿着这条路线传播开来，对世界历史产生了深远影响。",
    "The Silk Road was an ancient trade route linking China and the West, which began more than 2,000 years ago in the Han Dynasty. Along it, merchants carried Chinese silk, tea and porcelain to Central Asia and Europe, and brought fruit, spices and technology from there back to China. The Silk Road not only encouraged trade but also promoted exchange between different cultures. Religion, art and scientific knowledge all spread along the route, which had a deep influence on world history.",
  ),
  task(
    "近年来，中国的高铁发展十分迅速，目前已经拥有世界上最长的高铁网络。高铁的速度很快，最高时速可以达到每小时三百多公里。它大大缩短了城市之间的旅行时间，比如从北京到上海只需要四个多小时。高铁不仅舒适、准时，而且票价合理，因此成为很多人出行的首选。高铁的发展也带动了沿线城市的经济增长。",
    "In recent years, high-speed rail in China has developed very fast, and the country now has the longest high-speed rail network in the world. The trains are very fast, with top speeds of over 300 kilometres per hour. They have greatly shortened travel times between cities; for example, a trip from Beijing to Shanghai takes only a little over four hours. High-speed trains are comfortable and punctual, and their fares are reasonable, so they have become many people's first choice for travel. The development of high-speed rail has also boosted economic growth in the cities along the lines.",
  ),
  task(
    "移动支付在中国已经非常普遍。无论是在大商场还是在街边的小店，人们只需用手机扫一下二维码就可以付款。很多人出门时已经不再带现金或银行卡。移动支付不仅方便快捷，还可以用来交水电费、买火车票和预约医生。不过，一些老年人还不太会使用手机支付，因此许多年轻人主动帮助他们学习如何使用。这体现了社会对老年人的关心。",
    "Mobile payment has become very common in China. Whether in a large shopping centre or a small shop on the street, people only need to scan a QR code with their phones to pay. Many people no longer carry cash or bank cards when they go out. Mobile payment is not only convenient and fast but can also be used to pay water and electricity bills, buy train tickets and make doctor's appointments. However, some older people are not yet good at paying by phone, so many young people take the initiative to help them learn how to use it. This shows the care that society has for older people.",
  ),
  task(
    "大熊猫是中国特有的动物，主要生活在四川、陕西和甘肃的山区。它们身体胖胖的，有黑白两种颜色，看上去十分可爱。大熊猫主要以竹子为食，每天要花十几个小时吃东西。由于栖息地减少，大熊猫一度面临灭绝的危险。经过多年的保护，大熊猫的数量逐渐增加。如今，大熊猫已成为中国的象征，也是中外友谊的使者。",
    "The giant panda is an animal found only in China, living mainly in the mountains of Sichuan, Shaanxi and Gansu. With their round bodies and black-and-white coats, they look very lovely. Giant pandas live mainly on bamboo and spend more than ten hours a day eating. Because their habitat was shrinking, giant pandas were once in danger of dying out. After years of protection, their numbers have gradually increased. Today, the giant panda has become a symbol of China and a messenger of friendship between China and other countries.",
  ),
  task(
    "京剧是中国最有代表性的传统戏剧之一，已有两百多年的历史。它把唱、念、做、打结合在一起，用来讲述历史故事和民间传说。京剧演员的服装色彩鲜艳，脸上画着不同颜色的脸谱，不同的颜色代表不同的性格。比如，红色通常代表忠诚，白色常常代表奸诈。如今，为了吸引年轻观众，一些京剧团体开始尝试新的表演形式。",
    "Peking Opera is one of the most representative forms of traditional Chinese theatre, with a history of over 200 years. It combines singing, speaking, acting and fighting to tell historical stories and folk legends. Peking Opera performers wear brightly colored costumes and paint their faces in different colors, each color standing for a different character. For example, red usually stands for loyalty, while white often stands for a cunning person. Today, to attract young audiences, some Peking Opera companies have begun to try new forms of performance.",
  ),
  task(
    "书法是中国传统艺术之一，指的是用毛笔书写汉字的艺术。中国书法有几千年的历史，出现了许多著名的书法家。练习书法需要耐心和专注，因此很多人认为它能让人心情平静。在过去，书法是读书人必须掌握的技能。现在，虽然人们大多用电脑和手机写字，但仍有很多学校开设书法课，帮助学生了解这门传统艺术。",
    "Calligraphy is one of China's traditional arts: the art of writing Chinese characters with a brush. Chinese calligraphy has a history of several thousand years, and there have been many famous calligraphers. Practising calligraphy requires patience and concentration, so many people believe it can calm the mind. In the past, calligraphy was a skill that every scholar had to master. Today, although most people write on computers and phones, many schools still offer calligraphy classes to help students understand this traditional art.",
  ),
  task(
    "剪纸是中国一种古老的民间艺术，已有一千五百多年的历史。人们用剪刀或刻刀在纸上剪出各种图案，比如花、鸟、动物和人物。剪纸通常用红纸制作，因为红色在中国象征着好运和幸福。每到春节，很多家庭会把剪纸贴在窗户上，叫作窗花。剪纸不仅可以美化环境，也表达了人们对美好生活的向往。中国剪纸现已被列入人类非物质文化遗产名录。",
    "Paper cutting is an ancient Chinese folk art with a history of more than 1,500 years. People use scissors or knives to cut all kinds of patterns out of paper, such as flowers, birds, animals and people. Paper cuttings are usually made of red paper, because red is a symbol of good luck and happiness in China. Every Spring Festival, many families put paper cuttings on their windows, which are called window flowers. Paper cutting not only makes surroundings beautiful but also expresses people's hopes for a good life. Chinese paper cutting is now on the list of the Intangible Cultural Heritage of Humanity.",
  ),
  task(
    "太极拳是一种中国传统武术，动作缓慢而柔和。它不仅是一种防身的方法，更是一种锻炼身体的好方式。经常练习太极拳可以增强体质，改善平衡能力，还能让人放松心情。每天早上，在中国的公园里都能看到很多人在练太极拳，其中大多数是中老年人。如今，太极拳已传播到世界许多国家，吸引了越来越多的外国爱好者。",
    "Tai chi is a traditional Chinese martial art whose movements are slow and gentle. It is not only a way to defend oneself but also, and more importantly, a good form of exercise. Practising tai chi regularly can make the body stronger, improve balance and help people relax. Every morning, many people can be seen practising tai chi in China's parks, most of them middle-aged or elderly. Today, tai chi has spread to many countries around the world and attracts more and more fans from abroad.",
  ),
  task(
    "筷子是中国人吃饭时使用的主要餐具，已有三千多年的历史。筷子一般用竹子或木头制成，也有用金属或塑料做的。使用筷子需要一定的技巧，很多外国人刚开始时觉得很难。在中国，使用筷子有一些礼仪，比如不能把筷子插在米饭里。除了中国，日本、韩国和越南等国家的人也使用筷子。如今，在世界各地的中餐馆里都可以看到筷子。",
    "Chopsticks are the main tableware the Chinese use for eating, and they have a history of more than 3,000 years. They are usually made of bamboo or wood, though some are made of metal or plastic. Using chopsticks takes some skill, and many foreigners find it difficult at first. In China, there are rules of good manners for using chopsticks; for example, you should not stand them upright in a bowl of rice. Besides China, people in countries such as Japan, South Korea and Vietnam also use chopsticks. Today, chopsticks can be seen in Chinese restaurants all over the world.",
  ),
  task(
    "京杭大运河是世界上最长的人工河，北起北京，南到杭州，全长约一千八百公里。它最早开凿于两千五百多年前，在隋朝时期连成一条完整的运河。在古代，大运河是南北交通的重要通道，大量的粮食和货物通过它运往北方。大运河的修建促进了沿岸城市的发展。二〇一四年，大运河被列入世界文化遗产名录。如今，它的部分河段仍在使用。",
    "The Beijing–Hangzhou Grand Canal is the longest man-made river in the world. It runs from Beijing in the north to Hangzhou in the south, about 1,800 kilometres in all. Its first sections were dug more than 2,500 years ago, and in the Sui Dynasty they were joined into one complete canal. In ancient times, the Grand Canal was an important route between north and south, and large amounts of grain and goods were carried north along it. Its construction helped the cities along its banks to develop. In 2014, the Grand Canal was added to the list of World Heritage Sites. Today, parts of it are still in use.",
  ),
  task(
    "孔子是中国古代伟大的思想家和教育家，生活在两千五百多年前。他认为每个人都应该有受教育的机会，因此收了很多学生，据说有三千人。孔子重视仁爱、礼貌和孝顺，他的思想对中国社会产生了深远的影响。孔子去世后，他的学生把他的言行记录下来，编成了《论语》。今天，《论语》仍然被许多人阅读和学习。",
    "Confucius was a great thinker and educator of ancient China who lived more than 2,500 years ago. He believed that everyone should have the chance to be educated, so he took on many students, said to number 3,000. Confucius valued kindness, good manners and respect for one's parents, and his ideas had a deep influence on Chinese society. After his death, his students recorded his words and deeds and put them together in The Analects. Today, The Analects is still read and studied by many people.",
  ),
  task(
    "端午节在农历五月初五，已有两千多年的历史。人们普遍认为，这个节日是为了纪念古代诗人屈原。端午节最重要的活动是赛龙舟和吃粽子。粽子是用竹叶把糯米包起来做成的，里面可以放肉、红枣或豆沙。赛龙舟时，队员们随着鼓声一起划船，场面十分热闹。二〇〇九年，端午节被列入人类非物质文化遗产名录。",
    "The Dragon Boat Festival falls on the fifth day of the fifth lunar month and has a history of more than 2,000 years. It is widely believed that the festival is held in memory of the ancient poet Qu Yuan. The most important activities of the festival are dragon boat racing and eating zongzi. Zongzi are made by wrapping sticky rice in bamboo leaves, with fillings such as meat, red dates or bean paste. In a dragon boat race, the team members row together to the beat of a drum, and the scene is very lively. In 2009, the Dragon Boat Festival was added to the list of the Intangible Cultural Heritage of Humanity.",
  ),
  task(
    "灯笼是中国传统文化的象征之一。在古代，人们用灯笼来照明，后来它逐渐成为节日装饰的重要部分。灯笼的形状各种各样，有圆的、方的，还有做成动物样子的。红灯笼象征着喜庆和团圆，所以春节和元宵节时，大街小巷都挂满了红灯笼。元宵节晚上，人们还会一起赏花灯、猜灯谜，享受节日的快乐。灯笼寄托着人们对未来的美好祝愿。",
    "Lanterns are one of the symbols of traditional Chinese culture. In ancient times people used lanterns for light, and later they gradually became an important part of festival decorations. Lanterns come in all kinds of shapes: round, square and even in the shape of animals. Red lanterns stand for celebration and reunion, so during the Spring Festival and the Lantern Festival, red lanterns hang in streets and lanes everywhere. On the evening of the Lantern Festival, people also enjoy lantern displays together and guess lantern riddles, sharing the joy of the festival. Lanterns carry people's good wishes for the future.",
  ),
  task(
    "近年来，越来越多的中国年轻人选择到农村创业。他们利用互联网把当地的农产品卖到全国各地，帮助农民增加收入。有的年轻人开办了农家乐，吸引城市游客来体验乡村生活；有的则利用所学的知识改进种植技术。他们的努力不仅改变了自己的生活，也给农村带来了新的活力。政府也出台了一些政策，鼓励年轻人回乡发展。",
    "In recent years, more and more young Chinese people have chosen to start businesses in the countryside. They use the internet to sell local farm products all over the country, helping farmers earn more. Some young people have opened farm guesthouses that attract city visitors to experience country life, while others use what they have learned to improve ways of growing crops. Their efforts have not only changed their own lives but also brought new energy to the countryside. The government has also introduced policies to encourage young people to return to their hometowns to develop their careers.",
  ),
  task(
    "随着生活水平的提高，越来越多的中国人喜欢在假期外出旅游。过去，人们旅游主要是去有名的景点看看；现在，很多人更喜欢深度游，比如在一个地方住上几天，体验当地的生活和文化。网络让旅游变得更加方便，人们可以在网上预订车票、酒店和门票。旅游的发展不仅丰富了人们的生活，也带动了当地经济的发展。",
    "As living standards have risen, more and more Chinese people like to travel during their holidays. In the past, people travelled mainly to see famous sights; now many prefer in-depth travel, such as staying in one place for several days to experience the local life and culture. The internet has made travel more convenient, as people can book tickets, hotels and entrance tickets online. The growth of tourism has not only enriched people's lives but also boosted local economies.",
  ),
  task(
    "饺子是中国北方的传统食物，已有一千八百多年的历史。饺子的做法是用面皮包上肉和蔬菜做成的馅，然后煮熟。饺子的形状像古代的元宝，所以人们认为吃饺子能带来好运。在北方，春节吃饺子是一个重要的传统。全家人一起包饺子，一边包一边聊天，十分热闹。如今，饺子已经成为深受世界各地人们喜爱的中国食物。",
    "Dumplings are a traditional food of northern China with a history of more than 1,800 years. To make them, a filling of meat and vegetables is wrapped in a thin piece of dough, and then the dumplings are boiled. Their shape is like that of the gold ingots used as money in ancient times, so people believe that eating dumplings brings good luck. In the north, eating dumplings at the Spring Festival is an important tradition. The whole family makes them together, chatting as they work, which is great fun. Today, dumplings have become a Chinese food loved by people all over the world.",
  ),
];

/** cet4Translation is the translation part of CET-4. */
export const cet4Translation: TopicDef = judgedExamTopic({
  id: "cet-4-translation",
  title: t("CET-4 Translation", "四级翻译"),
  summary: t(
    "Translate a passage of 140 to 160 Chinese characters on Chinese culture, history or society into English, as CET-4 asks.",
    "按照大学英语四级的要求，把一段 140 到 160 字的关于中国文化、历史或社会的汉语短文译成英语。",
  ),
  intro: t(
    "The translation tests whether you can say in clear English what a Chinese text means, not whether you can match it word for word. Long Chinese sentences joined by commas usually become two or three English sentences, and Chinese words with no English partner are explained in a few plain words.",
    "翻译考查的是能否用清楚的英语表达汉语原文的意思，而不是逐字对应。用逗号连成的汉语长句通常要译成两三个英语句子；在英语里没有对应词的汉语词语，用几个简单的词解释出来即可。",
  ),
  prerequisites: ["english-and-chinese-grammar-compared", "active-and-passive-voice", "relative-clauses"],
  encompasses: [
    { topic: "active-and-passive-voice", weight: 0.2 },
    { topic: "relative-clauses", weight: 0.2 },
  ],
  criteria: ["cet-translation-meaning", "cet-translation-language"],
  point: {
    id: "cet-4-translation",
    title: t("Translating a passage", "段落翻译"),
    explanation: t(
      "Read the whole passage first and find the subject of each sentence: a Chinese sentence may have none, and English then needs one, *people*, *it* or a passive. Split a long sentence where its ideas change, and join short ones with *and*, *which* or *so*. Keep the tense of the facts: the present for what is true today, the past for history. For a word such as *春联* or *粽子*, write a short English description, or the pinyin with one.\n\n> **Watch out.** A sentence left out costs more than a plain word: translate every sentence, and when you do not know a word, say its meaning in simpler words.",
      "先通读全文，找出每句的主语：汉语句子可以没有主语，英语却需要，可以用 *people*、*it* 或被动语态。在意思转换的地方把长句拆开，用 *and*、*which*、*so* 把短句连起来。注意事实的时态：现在的情况用现在时，历史用过去时。对于 *春联*、*粽子* 这样的词，写一个简短的英语说明，或者用拼音加说明。\n\n> **注意。** 漏译一句比用词简单损失更大：每句都要译出，不会的词就用更简单的词说出它的意思。",
    ),
  },
  question: t("Translate the passage into English.", "把这段话译成英语。"),
  bank,
  limits: { minWords: 70, maxChars: 1500 },
  xp: 15,
  what: t("translation", "译文"),
  check: t(
    "Confirm that every sentence of the passage is translated, each English sentence has a subject and a verb in the right tense, and terms with no English partner are explained.",
    "核对原文每句都已译出，每个英语句子都有主语和正确时态的谓语，没有对应英语词的术语都有解释。",
  ),
});
