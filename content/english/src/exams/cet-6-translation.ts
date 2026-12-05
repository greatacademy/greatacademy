// CET-6 translation, judged by a model: a passage of 180 to 200 Chinese characters on Chinese culture, history, the
// economy or society, put into English in 30 minutes. Every passage and model translation is written for this course.

import { type TopicDef, t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { judgedExamTopic } from "./kit.ts";

const task = (zh: string, model: string): WritingItem => ({ task: zh, model });

const bank: readonly WritingItem[] = [
  task(
    "造纸术是中国古代的四大发明之一。早在两千多年前，中国人就已经开始用植物纤维造纸。东汉时期，蔡伦改进了造纸方法，用树皮、麻头和破布等廉价材料造出了质量更好的纸。这种纸轻便耐用，而且成本低廉，很快就在全国推广开来。此后，造纸术先后传到朝鲜、日本、阿拉伯地区和欧洲。纸的普及使书籍的制作变得更加容易，大大促进了知识的传播和文化的交流，对人类文明的发展产生了深远的影响。",
    "Papermaking was one of the four great inventions of ancient China. As early as more than 2,000 years ago, the Chinese had begun making paper from plant fibres. In the Eastern Han Dynasty, Cai Lun improved the method, using cheap materials such as tree bark, hemp and old rags to produce paper of better quality. This paper was light, durable and inexpensive, and it soon spread throughout the country. Papermaking later travelled to Korea, Japan, the Arab world and Europe. As paper became widely available, books became much easier to produce, which greatly promoted the spread of knowledge and exchange between cultures and had a profound influence on the development of human civilisation.",
  ),
  task(
    "故宫位于北京市中心，是明清两代的皇宫，至今已有六百多年的历史。它占地七十多万平方米，拥有大小宫殿七十多座，是世界上现存规模最大、保存最完整的木质结构古建筑群。故宫的建筑布局严谨，体现了中国古代建筑的高超水平。1925年，故宫博物院正式成立，收藏了一百八十多万件珍贵文物。近年来，故宫通过举办展览、开发文化创意产品和利用数字技术等方式，吸引了大量年轻游客，让古老的文化焕发出新的活力。",
    "The Palace Museum, also known as the Forbidden City, stands in the centre of Beijing. It was the imperial palace of the Ming and Qing dynasties and has a history of more than 600 years. Covering an area of over 720,000 square metres, with more than 70 palaces large and small, it is the largest and best-preserved group of ancient wooden buildings in the world. Its carefully planned layout shows the great skill of ancient Chinese architecture. The Palace Museum was founded in 1925, and its collection now holds more than 1.8 million precious objects. In recent years, by holding exhibitions, creating cultural products and making use of digital technology, it has attracted large numbers of young visitors and brought new life to an ancient culture.",
  ),
  task(
    "敦煌莫高窟位于甘肃省敦煌市，始建于公元四世纪，是世界上现存规模最大、内容最丰富的佛教艺术宝库之一。在一千多年的时间里，历代工匠在这里开凿了数百个洞窟，留下了四万五千多平方米的壁画和两千多尊彩塑。这些艺术作品不仅展示了古代中国高超的艺术水平，也反映了丝绸之路上不同文化之间的交流。1987年，莫高窟被列入世界文化遗产名录。为了保护文物，研究人员利用数字技术为洞窟建立了档案，让人们在网上欣赏壁画。",
    "The Mogao Caves, in Dunhuang in Gansu Province, were begun in the fourth century and are one of the largest and richest treasure houses of Buddhist art in the world. Over more than a thousand years, craftsmen of many dynasties cut hundreds of caves here, leaving behind more than 45,000 square metres of wall paintings and over 2,000 painted statues. These works not only show the high level of art in ancient China but also reflect the exchange between cultures along the Silk Road. In 1987, the Mogao Caves were added to the World Heritage List. To protect these precious works, researchers have used digital technology to build records of the caves, so that people can enjoy the wall paintings online.",
  ),
  task(
    "黄河是中国第二长河，全长约五千四百公里，被称为中华民族的“母亲河”。黄河流域是中华文明的重要发源地之一，早在几千年前，人们就在这里种植庄稼、建立城市。由于河水中含有大量泥沙，黄河呈现出黄色，它也因此得名。历史上，黄河曾多次发生洪水，给沿岸人民带来了巨大的灾难。新中国成立以来，政府采取了植树造林、修建水利工程等措施，有效减少了水土流失。如今，黄河两岸的生态环境明显改善，人们的生活也越来越好。",
    "The Yellow River, about 5,400 kilometres long, is the second longest river in China and is called the \"mother river\" of the Chinese nation. Its basin is one of the most important birthplaces of Chinese civilisation: thousands of years ago, people were already growing crops and building cities there. Because its water carries a great deal of mud and sand, the river looks yellow, which is how it got its name. In the past, the Yellow River flooded many times, bringing terrible disasters to the people living along its banks. Since the founding of the People's Republic, the government has planted trees and built water projects, which have greatly reduced the loss of soil. Today, the environment on both banks has clearly improved, and people's lives are getting better and better.",
  ),
  task(
    "二十四节气是中国古人根据太阳在一年中的位置变化而总结出来的，用来指导农业生产。它把一年分为二十四个时段，每个节气大约十五天，比如立春、清明、夏至和冬至。每个节气都反映了气候和物候的变化，农民根据节气安排播种和收获。除了指导农业，许多节气还与传统习俗有关，比如清明节扫墓、冬至吃饺子。2016年，二十四节气被列入联合国教科文组织人类非物质文化遗产代表作名录。如今，它仍然影响着中国人的日常生活。",
    "The twenty-four solar terms were worked out by the ancient Chinese from the changing position of the sun over the year, and were used to guide farming. They divide the year into twenty-four periods of about fifteen days each, such as the Beginning of Spring, Qingming, the Summer Solstice and the Winter Solstice. Each term reflects changes in the weather and in nature, and farmers decided when to sow and when to harvest according to them. Besides guiding farming, many of the terms are linked with traditional customs, such as visiting family graves at Qingming and eating dumplings at the Winter Solstice. In 2016, the twenty-four solar terms were added to UNESCO's list of the Intangible Cultural Heritage of Humanity. Today, they still influence the daily lives of Chinese people.",
  ),
  task(
    "中医是中国传统医学，已有几千年的历史。中医认为人体是一个有机的整体，人的健康与自然环境和生活方式密切相关。在诊断疾病时，中医医生通常采用望、闻、问、切四种方法，了解病人的整体情况。中医的治疗方法包括中药、针灸、推拿等，强调预防疾病和调理身体。近年来，中医越来越受到世界各国的关注，许多国家建立了中医诊所。与此同时，研究人员正在用现代科学方法研究中医，使其更好地为人类健康服务。",
    "Traditional Chinese medicine has a history of thousands of years. It holds that the human body is a living whole and that a person's health is closely linked with the natural environment and the way they live. To diagnose an illness, doctors of Chinese medicine usually use four methods: looking, listening and smelling, asking, and feeling the pulse, so as to understand the patient's condition as a whole. Its treatments include herbal medicine, acupuncture and massage, and it stresses preventing illness and keeping the body in balance. In recent years, Chinese medicine has drawn growing attention around the world, and many countries have set up clinics of Chinese medicine. At the same time, researchers are studying it with the methods of modern science so that it can serve human health better.",
  ),
  task(
    "瓷器是中国古代的伟大发明，英文中“瓷器”一词与中国的名字相同。早在三千多年前，中国就出现了原始瓷器，到了宋代，制瓷技术达到了很高的水平。江西景德镇被称为“瓷都”，那里生产的青花瓷尤其有名，白底蓝花，清新典雅。明清时期，大量中国瓷器通过海上贸易运往欧洲，受到王公贵族的喜爱，并影响了欧洲的生活方式和艺术风格。今天，瓷器不仅是日常用品，也是珍贵的艺术品，是中外文化交流的重要见证。",
    'Porcelain was a great invention of ancient China, and in English the word for it is the same as the name of the country. Early forms of porcelain appeared in China more than 3,000 years ago, and by the Song Dynasty the skill of making it had reached a very high level. Jingdezhen in Jiangxi is known as the "porcelain capital", and its blue-and-white porcelain, with blue patterns on a white background, is especially famous for its fresh and elegant look. In the Ming and Qing dynasties, large quantities of Chinese porcelain were shipped to Europe by sea, where it was loved by kings and nobles and influenced European ways of life and styles of art. Today, porcelain is not only something people use every day but also a precious work of art and an important witness to cultural exchange between China and the world.',
  ),
  task(
    "秦始皇兵马俑位于陕西省西安市附近，是秦始皇陵的一部分。1974年，几位农民在打井时偶然发现了它们。经过考古学家的发掘，人们发现了八千多个与真人大小相似的陶俑，还有大量的陶马、战车和兵器。这些兵马俑排列整齐，神态各异，几乎没有两个是完全相同的。它们为研究秦朝的军事、艺术和科技提供了宝贵的资料。兵马俑被称为“世界第八大奇迹”，每年吸引着数百万来自世界各地的游客。",
    'The Terracotta Army lies near Xi\'an in Shaanxi Province and is part of the tomb of Qin Shi Huang, the first emperor of China. It was found by chance in 1974, when some farmers were digging a well. Through the work of archaeologists, more than 8,000 clay soldiers of about life size were found, together with large numbers of clay horses, chariots and weapons. The soldiers stand in neat rows, each with its own expression, and hardly any two are exactly alike. They provide valuable material for the study of the army, the art and the technology of the Qin Dynasty. Known as the "eighth wonder of the world", the Terracotta Army attracts millions of visitors from around the world every year.',
  ),
  task(
    "近年来，共享单车在中国的城市里迅速普及。用户只需用手机扫描车上的二维码就能开锁骑车，到达目的地后把车停在指定区域即可。共享单车解决了人们出行“最后一公里”的问题，既方便又环保，减少了汽车的使用和空气污染。然而，共享单车的发展也带来了一些问题，比如乱停乱放占用人行道、车辆损坏等。为此，各地政府出台了管理规定，企业也利用技术手段规范停车。只有政府、企业和用户共同努力，共享单车才能健康发展。",
    'In recent years, shared bicycles have quickly become common in Chinese cities. Users only need to scan the QR code on a bike with their phones to unlock it and ride, and when they arrive they leave it in a marked parking area. Shared bikes solve the problem of the "last kilometre" of a journey; they are convenient and good for the environment, reducing car use and air pollution. However, their growth has also brought problems, such as bikes left carelessly on pavements and bikes being damaged. In response, local governments have issued rules to manage them, and companies use technology to make sure they are parked properly. Only if governments, companies and users work together can shared bikes develop in a healthy way.',
  ),
  task(
    "随着互联网的发展，网上购物已经成为中国人生活中不可缺少的一部分。人们足不出户，就能买到来自全国甚至世界各地的商品，从日用品、衣服到家用电器，应有尽有。快递服务的发展使商品通常在一两天内就能送到消费者手中。网购不仅给消费者带来了便利，也为许多小企业和农村地区提供了新的发展机会，一些农民通过网络直播把当地的农产品卖到了全国各地。不过，网购也存在产品质量问题和个人信息泄露的风险，需要加强监管。",
    "With the growth of the internet, shopping online has become an essential part of life in China. Without leaving home, people can buy goods from all over the country and even the world, everything from daily necessities and clothes to household appliances. Thanks to the growth of delivery services, goods usually reach customers within a day or two. Online shopping not only makes life more convenient for consumers but also gives many small businesses and rural areas new chances to develop; some farmers sell local produce to buyers all over the country through live streaming. However, online shopping also carries risks of poor-quality products and leaks of personal information, so it needs to be better regulated.",
  ),
  task(
    "新能源汽车是指使用电力等非传统燃料的汽车。为了减少空气污染和对石油的依赖，中国政府大力支持新能源汽车的发展，出台了购车补贴等一系列政策。经过十多年的发展，中国已经成为世界上最大的新能源汽车生产国和销售国。如今，在中国的大城市里，越来越多的人选择购买电动汽车，路边的充电桩也越来越多。中国的新能源汽车企业还积极开拓海外市场，产品出口到了欧洲、东南亚等许多国家和地区，在全球市场上的影响力不断提高。",
    "New energy vehicles are cars that run on electricity or other fuels instead of petrol or diesel. To reduce air pollution and the country's dependence on oil, the Chinese government has strongly supported their development, introducing a series of policies such as payments towards the price of a car. After more than ten years of growth, China has become the world's largest producer and seller of new energy vehicles. Today, more and more people in China's big cities are choosing to buy electric cars, and there are more and more charging points by the roadside. Chinese makers of new energy vehicles are also actively entering overseas markets, exporting to Europe, Southeast Asia and many other countries and regions, and their influence in the global market keeps growing.",
  ),
  task(
    "中国的航天事业起步于二十世纪五十年代。1970年，中国成功发射了第一颗人造地球卫星“东方红一号”。2003年，杨利伟乘坐“神舟五号”飞船进入太空，中国成为世界上第三个能够独立将人送入太空的国家。此后，中国又实现了月球探测、火星探测等一系列重大突破，并建成了自己的空间站“天宫”。中国航天事业的发展不仅提升了国家的科技水平，也激发了青少年对科学的兴趣。中国还愿意与其他国家开展合作，和平利用太空。",
    "China's space programme began in the 1950s. In 1970, China successfully launched its first man-made satellite, Dongfanghong-1. In 2003, Yang Liwei travelled into space aboard the spacecraft Shenzhou-5, making China the third country in the world able to send a person into space on its own. Since then, China has achieved a series of major breakthroughs, including the exploration of the moon and Mars, and has built its own space station, Tiangong. The growth of China's space programme has not only raised the country's level of science and technology but also inspired young people's interest in science. China is also willing to work with other countries to use space for peaceful purposes.",
  ),
  task(
    "青藏铁路东起青海省西宁市，西至西藏自治区拉萨市，全长一千九百多公里，是世界上海拔最高、线路最长的高原铁路。修建青藏铁路面临着高寒缺氧、冻土和生态环境脆弱等世界性难题。为了保护高原上的野生动物，工程师们专门修建了许多动物通道。2006年，青藏铁路全线通车，结束了西藏不通铁路的历史。它不仅方便了当地人民和游客的出行，也促进了西藏的经济发展和对外交流，被称为“天路”。",
    'The Qinghai-Tibet Railway runs from Xining in Qinghai Province in the east to Lhasa in the Tibet Autonomous Region in the west. More than 1,900 kilometres long, it is the highest and longest railway on a plateau anywhere in the world. Building it meant solving problems that the world had found hard: bitter cold, thin air, frozen ground and a fragile environment. To protect the wild animals of the plateau, engineers built many special crossings for them. In 2006, the whole line opened to traffic, and Tibet was linked to the railway network for the first time. The railway has not only made travel easier for local people and visitors but also promoted Tibet\'s economic growth and its contact with the outside world, and it is known as the "road to heaven".',
  ),
  task(
    "普通话是中国的通用语言，以北京语音为标准音。中国地域辽阔，各地有许多不同的方言，有时说不同方言的人很难互相理解。为了方便交流，国家大力推广普通话，学校的课堂教学和广播电视节目一般都使用普通话。如今，全国大多数人都能说普通话，这对促进经济发展和社会交流起到了重要作用。与此同时，方言作为地方文化的重要组成部分，也受到了保护。一些地方开设了方言课程，录制方言资料，让年轻人了解家乡的语言和文化。",
    "Putonghua, or Mandarin, is the common language of China, and its standard pronunciation is based on that of Beijing. China is a vast country with many different dialects, and people who speak different dialects sometimes find it hard to understand each other. To make communication easier, the state has worked hard to promote Putonghua, and it is generally used in school lessons and on radio and television. Today, most people in the country can speak it, which has played an important role in promoting economic growth and contact across society. At the same time, dialects are protected as an important part of local culture. Some places have started dialect classes and made recordings of dialects, so that young people can learn about the language and culture of their home town.",
  ),
  task(
    "苏州园林是中国古典园林的代表，有“江南园林甲天下，苏州园林甲江南”的说法。这些园林大多是明清时期的私家园林，面积不大，却巧妙地把山、水、花草、树木和建筑结合在一起，在有限的空间里创造出无限的美景。游人在园中漫步，每走一步都能看到不同的景色，这就是所谓的“移步换景”。园林中的门窗、长廊和假山设计精巧，体现了中国人追求人与自然和谐相处的思想。1997年，苏州古典园林被列入世界文化遗产名录。",
    'The gardens of Suzhou are the finest examples of classical Chinese gardens; as a saying goes, the gardens south of the Yangtze are the best under heaven, and those of Suzhou are the best south of the Yangtze. Most were private gardens built in the Ming and Qing dynasties. They are not large, but they skilfully combine hills, water, flowers, trees and buildings, creating endless beauty in a limited space. As visitors walk through a garden, every step brings a different view, which is known as "the scene changes with each step". The doors and windows, long covered walkways and rockeries are cleverly designed and reflect the Chinese ideal of people living in harmony with nature. In 1997, the classical gardens of Suzhou were added to the World Heritage List.',
  ),
  task(
    "汉字是世界上最古老的文字之一，已有三千多年的历史。最早的成熟汉字是刻在龟甲和兽骨上的甲骨文。在漫长的发展过程中，汉字的字形不断变化，经历了金文、篆书、隶书、楷书等多个阶段。与拼音文字不同，许多汉字是由表示意义和表示读音的部分组成的。汉字不仅记录了中国悠久的历史和灿烂的文化，也对日本、韩国等周边国家的文字产生了影响。今天，随着中国国际影响力的提高，越来越多的外国人开始学习汉字。",
    "Chinese characters are one of the oldest writing systems in the world, with a history of more than 3,000 years. The earliest fully developed characters are the oracle bone inscriptions, carved on tortoise shells and animal bones. Over their long development, the forms of the characters kept changing, passing through several stages, including bronze inscriptions, seal script, clerical script and regular script. Unlike alphabetic writing, many Chinese characters are made of a part that shows the meaning and a part that shows the sound. Chinese characters have not only recorded China's long history and splendid culture but also influenced the writing of neighbouring countries such as Japan and Korea. Today, as China's international influence grows, more and more foreigners are starting to learn them.",
  ),
  task(
    "都江堰位于四川省成都市附近，是两千多年前秦国的李冰父子主持修建的大型水利工程。在都江堰修建之前，岷江经常发生洪水，给成都平原带来严重的灾害。都江堰巧妙地利用当地的地形和水流，把江水分成两部分，既能防止洪水，又能灌溉农田，而且不需要修建大坝。两千多年来，它一直发挥着作用，使成都平原成为“天府之国”。都江堰是世界上历史最悠久、至今仍在使用的水利工程之一，2000年被列入世界文化遗产名录。",
    'Dujiangyan, near Chengdu in Sichuan Province, is a large water project built more than 2,000 years ago under the direction of Li Bing and his son in the State of Qin. Before it was built, the Min River often flooded, causing serious damage on the Chengdu Plain. Dujiangyan makes clever use of the local landscape and the flow of the water to divide the river into two parts, which both prevents floods and waters the farmland, and it does this without a dam. It has been working for more than 2,000 years and has made the Chengdu Plain a "land of plenty". Dujiangyan is one of the oldest water projects in the world still in use, and it was added to the World Heritage List in 2000.',
  ),
  task(
    "过去几十年里，中国在减少贫困方面取得了巨大成就。改革开放以来，数亿人摆脱了贫困，生活水平显著提高。政府采取了多种措施帮助贫困地区发展，比如修建道路、通电通网、发展特色产业、改善教育和医疗条件等。许多偏远山村的孩子能够在宽敞明亮的教室里上课，村民们也通过种植水果、发展乡村旅游增加了收入。2020年底，中国现行标准下的农村贫困人口全部脱贫。中国的减贫经验也为其他发展中国家提供了有益的借鉴。",
    "Over the past few decades, China has made great achievements in reducing poverty. Since the start of reform and opening up, hundreds of millions of people have escaped poverty, and living standards have risen markedly. The government has taken many measures to help poor areas develop, such as building roads, bringing in electricity and the internet, developing local industries, and improving education and health care. Children in many remote mountain villages can now study in large, bright classrooms, and villagers have raised their incomes by growing fruit and developing rural tourism. By the end of 2020, all of the rural population living below China's current poverty line had been lifted out of poverty. China's experience in reducing poverty also offers useful lessons for other developing countries.",
  ),
  task(
    "随着生活节奏的加快，越来越多的中国人开始重视健康的生活方式。每天早晨和傍晚，公园里都有许多人跑步、打太极拳或跳广场舞。健身房、游泳馆等运动场所也越来越受欢迎。许多年轻人利用手机应用记录自己每天走的步数和消耗的热量，并在网上和朋友分享。除了锻炼身体，人们也更加注意饮食，少吃油腻的食物，多吃蔬菜和水果。政府也积极推动全民健身，修建了大量公共体育设施，鼓励人们走出家门，参加体育运动。",
    "As the pace of life quickens, more and more Chinese people are paying attention to living healthily. Every morning and evening, parks are full of people running, practising tai chi or dancing in squares. Gyms, swimming pools and other places to exercise are also becoming more popular. Many young people use phone apps to record how many steps they walk and how much energy they burn each day, and share the results with friends online. Besides exercising, people are also more careful about what they eat, eating less fatty food and more vegetables and fruit. The government is also actively promoting fitness for everyone, building large numbers of public sports facilities and encouraging people to go out and take part in sport.",
  ),
  task(
    "中国是世界上人口最多的国家之一，也是老龄化速度较快的国家之一。随着人们寿命的延长和出生率的下降，老年人在总人口中所占的比例不断提高。如何照顾好越来越多的老年人，成为社会关注的重要问题。在中国，孝敬父母是一种传统美德，很多老人和子女住在一起或住得很近。为了满足老年人的需要，各地建立了社区养老服务中心，提供用餐、医疗和文化娱乐等服务。同时，许多老年人积极参加老年大学，学习书法、绘画和使用智能手机。",
    "China is one of the most populous countries in the world, and also one of the countries whose population is ageing fastest. As people live longer and fewer babies are born, older people make up a growing share of the population. How to care well for the growing number of older people has become an important question for society. In China, respecting and caring for one's parents is a traditional virtue, and many older people live with their children or close to them. To meet older people's needs, many places have set up community care centres, which offer meals, medical care and cultural activities. At the same time, many older people take an active part in universities for the elderly, where they learn calligraphy, painting and how to use smartphones.",
  ),
];

/** cet6Translation is the translation of CET-6: a longer Chinese passage put into English. */
export const cet6Translation: TopicDef = judgedExamTopic({
  id: "cet-6-translation",
  title: t("CET-6 Translation", "六级翻译"),
  summary: t(
    "Translate a passage of 180 to 200 Chinese characters on Chinese culture, history, the economy or society into English, as CET-6 asks.",
    "按照大学英语六级的要求，把一段 180 到 200 字的关于中国文化、历史、经济或社会的汉语短文译成英语。",
  ),
  intro: t(
    "CET-6 passages are longer than those of CET-4 and pack more into each sentence: a list of four measures, a date, a place and a result may share one Chinese sentence. The skill is the same, saying what the text means in clear English, but the planning matters more.",
    "六级的短文比四级长，每句话包含的内容也更多：四项措施、一个日期、一个地点和一个结果可能都在同一个汉语句子里。技能是一样的，用清楚的英语说出原文的意思，但事先的安排更加重要。",
  ),
  prerequisites: ["cet-4-translation"],
  encompasses: [{ topic: "cet-4-translation", weight: 0.3 }],
  criteria: ["cet-translation-meaning", "cet-translation-language"],
  point: {
    id: "cet-6-translation",
    title: t("Translating a longer passage", "较长段落的翻译"),
    explanation: t(
      "Before writing, mark where each Chinese sentence changes topic and decide how many English sentences it needs. Put the main fact in the main clause and the rest in a phrase or a *which* clause: *Covering an area of over 720,000 square metres, it is the largest …*. Four-character phrases such as *足不出户* or *应有尽有* carry a plain meaning: write that meaning, *without leaving home*, *everything you could want*, not an image.\n\n> **Watch out.** A long list in Chinese, *修建道路、通电通网、发展特色产业*, needs parallel English: give every item the same form, *building roads, bringing in electricity and developing local industries*.",
      "动笔前，标出每个汉语句子在哪里换了话题，决定它需要译成几个英语句子。把主要事实放在主句中，其余放进短语或 *which* 从句：*Covering an area of over 720,000 square metres, it is the largest …*。*足不出户*、*应有尽有* 这样的四字词语表达的是一个平实的意思：写出这个意思，*without leaving home*、*everything you could want*，而不是照搬意象。\n\n> **注意。** 汉语中一长串并列成分，如 *修建道路、通电通网、发展特色产业*，在英语中要用平行结构：每项用同样的形式，*building roads, bringing in electricity and developing local industries*。",
    ),
  },
  question: t("Translate the passage into English.", "把这段话译成英语。"),
  bank,
  limits: { minWords: 90, maxChars: 1800 },
  xp: 18,
  what: t("translation", "译文"),
  check: t(
    "Confirm that every sentence of the passage is translated, the items of each list share one form, and four-character phrases are given their plain meaning.",
    "核对原文每句都已译出，每组并列成分形式一致，四字词语都译出了平实的意思。",
  ),
});
