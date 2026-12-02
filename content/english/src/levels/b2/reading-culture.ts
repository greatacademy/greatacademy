// The reading unit of the B2 theme Culture, Identity and Globalization: languages, customs, food and identity in a connected world.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-identity",
  "b2-words-globalization",
  "b2-words-language",
  "b2-words-traditions",
  "b2-words-heritage",
  "b2-words-belief",
  "b2-words-stereotypes",
  "b2-words-tourism",
  "b2-words-food-2",
  "b2-words-personality-3",
  "b2-words-diplomacy",
  "cleft-sentences",
]);

/** readingCulture is the reading unit of the theme Culture, Identity and Globalization. */
export const readingCulture: ReadingUnitDef = {
  id: "b2-reading-culture",
  title: t("Culture, Identity and Globalization", "文化、身份与全球化"),
  passages: [
    passage({
      id: "b2-culture-growing-up-between-two-cultures",
      title: ["Growing Up Between Two Cultures", "在两种文化之间长大"],
      body: `Mei was four when her parents moved from a small city in the south of China to Manchester, in the north of England. Her father had found work as a chef, and her mother opened a shop that sold vegetables and spices to the growing Chinese community. At home, the family spoke Cantonese, ate rice with every meal and celebrated the Moon Festival every year. At school, Mei spoke English, ate sandwiches and learned about bonfires in November.

For years, she moved between these two worlds without thinking about it. It was only as a teenager that she began to feel the pressure of choosing. Her school friends could not understand why she had to be home early, or why her parents expected her to study medicine. Her parents, in turn, worried that she was becoming too English: she preferred her friends to family dinners, and her Cantonese was getting worse. "At school I was the Chinese girl," she says. "When we visited my grandparents in China, I was the English one. I didn't really belong in either place."

This feeling is common in the children of immigrants, and scientists have studied it for decades. Some young people respond by rejecting the culture of their parents and trying to assimilate completely. Others hold on hard to their heritage and keep their distance from the majority. Many, however, eventually find a third way: a mixed identity in which both cultures have a place. Studies suggest that this third group often does best, both at school and in terms of wellbeing.

For Mei, the turning point came at university, where she met other students with similar stories, from Nigeria, Poland and Pakistan. What surprised her was how much they had in common. Talking with them, she realised that being between two cultures was not a lack of identity but an identity of its own.

Now over thirty, she works as an interpreter and is bringing up her own daughter in two languages. She takes her to the Moon Festival and to bonfire night. "What I want her to know," she says, "is that she doesn't have to choose. She can be both, and that's a gift."`,
      grammar: ["cleft-sentences"],
      names: ["Mei", "China", "Manchester", "England", "Chinese", "Cantonese", "English", "Nigeria", "Poland", "Pakistan"],
      glossed: ["bonfires", "bonfire"],
      questions: [
        [
          ["When did Mei begin to feel the pressure of choosing between two cultures?", "梅从什么时候开始感到在两种文化之间选择的压力？"],
          ["As a teenager", "在十几岁的时候"],
          [
            ["When she first started school", "她刚上学的时候"],
            ["When she became a mother", "她当了母亲以后"],
          ],
          [
            '"It was only as a teenager that she began to feel the pressure of choosing." Before that, she moved between the two worlds without thinking about it.',
            "直到十几岁她才开始感到选择的压力，在那之前她在两个世界之间来去自如。",
          ],
        ],
        [
          ["Which group of young people often does best, according to studies?", "研究表明，哪一类年轻人往往过得最好？"],
          ["Those who develop a mixed identity", "形成混合身份的人"],
          [
            ["Those who assimilate completely", "完全同化的人"],
            ["Those who keep apart from the majority", "与主流群体保持距离的人"],
          ],
          [
            'Many find "a third way: a mixed identity in which both cultures have a place", and this group often does best.',
            "许多人找到了第三条路：让两种文化都有一席之地的混合身份，这类人往往过得最好。",
          ],
        ],
        [
          ["What does Mei want her daughter to understand?", "梅希望女儿明白什么？"],
          ["She does not have to choose one culture", "她不必只选择一种文化"],
          [
            ["She should speak only Cantonese at home", "她在家只应该说粤语"],
            ["English culture is more important for her", "英国文化对她更重要"],
          ],
          [
            "\"What I want her to know is that she doesn't have to choose. She can be both, and that's a gift.\"",
            '"我希望她明白，她不必选择，她可以两者兼有，这是一种优势。"',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-is-the-world-becoming-the-same",
      title: ["Is the World Becoming the Same?", "世界正在变得千篇一律吗？"],
      body: `Walk through the center of almost any large city today, and you will see the same things: the same coffee shops, the same clothes stores, the same phones in the hands of the same kind of young people listening to the same songs. To many people who study culture, this is the clearest sign of globalization, and a worrying one. The world, they fear, is becoming homogeneous, as a few dominant cultures, above all that of the United States, replace thousands of local traditions.

There is some truth in this view. Global brands can be found in nearly every country, and a small number of companies produce most of the movies and music that people consume. Young people in Lagos, Seoul and São Paulo often know the same celebrities. Languages are disappearing at a worrying rate, and with each one, a way of seeing the world is lost.

However, the picture is less simple than it first seems. To begin with, culture does not only travel in one direction. Japanese food, Korean television and music from Nigeria have become popular worldwide. Yoga, which comes from India, is practiced in almost every city on Earth.

Moreover, people do not just accept what arrives from outside; they change it. A global company that sells fast food offers rice dishes in Indonesia and vegetarian dishes in India, because local customers expect it. Hip-hop, which began in New York, has been adopted by young people from Senegal to China, who sing in their own languages about their own lives. Scientists have a word for this mixing of the global and the local: "glocalization".

Finally, globalization can even make local identity stronger. When people feel that their culture is under threat, they often value it more. Interest in traditional crafts, local food and minority languages has grown in many countries in recent years, in part in response to the spread of global culture.

It may be more accurate, then, to say that the world is becoming more connected, not more similar. What is disappearing is not cultural difference itself, but the isolation in which many cultures once developed. Whether that is a loss or a benefit depends, in the end, on how communities choose to use the new connections.`,
      grammar: ["cleft-sentences"],
      names: [
        "United",
        "States",
        "Lagos",
        "Seoul",
        "São",
        "Paulo",
        "Japanese",
        "Korean",
        "Nigeria",
        "Yoga",
        "India",
        "Indonesia",
        "Hip-hop",
        "New",
        "York",
        "Senegal",
        "China",
      ],
      glossed: ["glocalization"],
      questions: [
        [
          ["What do many observers fear about globalization?", "许多观察者对全球化有什么担忧？"],
          ["A few dominant cultures will replace local traditions", "少数强势文化会取代地方传统"],
          [
            ["Cities will stop building coffee shops", "城市将不再开咖啡店"],
            ["Young people will stop listening to music", "年轻人将不再听音乐"],
          ],
          [
            'They fear that the world is becoming homogeneous, "as a few dominant cultures... replace thousands of local traditions."',
            "他们担心世界正变得同质化，少数强势文化会取代成千上万的地方传统。",
          ],
        ],
        [
          ["Why does a global fast-food company sell rice dishes in Indonesia?", "为什么一家全球快餐公司在印度尼西亚卖米饭？"],
          ["Local customers expect it", "当地顾客期望如此"],
          [
            ["Burgers are not allowed there", "那里不允许卖汉堡"],
            ["Rice is cheaper than bread", "米饭比面包便宜"],
          ],
          [
            'People change what arrives from outside: the company offers rice dishes in Indonesia "because local customers expect it."',
            "人们会改造外来的事物：这家连锁店在印度尼西亚卖米饭，因为当地顾客期望如此。",
          ],
        ],
        [
          ["What does the writer conclude?", "作者得出了什么结论？"],
          ["The world is becoming more connected, not more similar", "世界正变得更加相连，而不是更加相同"],
          [
            ["Local cultures will soon disappear", "地方文化很快就会消失"],
            ["Globalization has had no effect on culture", "全球化对文化没有任何影响"],
          ],
          [
            '"It may be more accurate, then, to say that the world is becoming more connected, not more similar."',
            "更准确的说法或许是：世界正变得更加相连，而不是更加相同。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-language-that-was-nearly-lost",
      title: ["The Language That Was Nearly Lost", "险些消失的语言"],
      body: `In the middle of the twentieth century, the Māori language of New Zealand seemed to be dying. For decades, children had been hit at school for speaking it, and many parents, hoping to give their children a better future, spoke only English at home. Fifty years ago, less than one in five Māori people could speak their ancestral language with fluency, and most of those were old. Experts predicted that it would disappear within a generation.

It did not. What saved it was not a law or a government plan, at least at first, but the work of ordinary people. In 1982, a group of Māori families opened the first kōhanga reo, or "language nest": a preschool where young children spent the whole day with old people who spoke only Māori. The idea spread very fast. Within a few years, there were hundreds of language nests across the country, followed by schools for older children that taught every subject in Māori.

Activists also worked hard to have the language made official. In 1987, Māori became an official language of New Zealand, together with English. A Māori television channel and radio stations followed. Gradually, Māori words became part of the English of every day as well, and today it is normal for a news reporter to greet viewers in Māori, or for a minister to open a talk with a Māori proverb.

The revival is far from complete. Fluent speakers are still a minority, and many young people who learned the language at school use it little at home. Experts point out that a language survives only if parents speak it to their children, and that is still not common.

Nevertheless, the story of Māori has inspired communities around the world, from Wales to Hawaii, where languages were in a similar situation. Its lesson is that a language is not only a way to communicate. It carries the history of a people, its jokes, its songs and its way of seeing the land. "When we lost our language," one old man said, "we lost part of ourselves. When our grandchildren speak it, we get that part back."`,
      grammar: ["cleft-sentences"],
      names: ["Māori", "New", "Zealand", "English", "Wales", "Hawaii"],
      glossed: ["kōhanga", "reo", "preschool", "revival"],
      questions: [
        [
          ["Why did many Māori parents speak only English to their children?", "为什么许多毛利父母只对孩子说英语？"],
          ["They hoped it would give their children a better future", "他们希望这能给孩子更好的未来"],
          [
            ["The government paid them to do so", "政府付钱让他们这样做"],
            ["They had forgotten the Māori language", "他们已经忘了毛利语"],
          ],
          [
            '"Many parents, hoping to give their children a better future, spoke only English at home."',
            "许多父母希望给孩子更好的未来，所以在家只说英语。",
          ],
        ],
        [
          ['What was a "language nest"?', '"语言巢"是什么？'],
          [
            "A preschool where children spent the day with old people who spoke only Māori",
            "一种学前机构，孩子整天和只说毛利语的长者在一起",
          ],
          [
            ["A television channel for children in Māori", "一个面向儿童的毛利语电视频道"],
            ["A law that made Māori an official language", "一项使毛利语成为官方语言的法律"],
          ],
          [
            'It was "a preschool where young children spent the whole day with old people who spoke only Māori."',
            "它是一种学前机构，小孩子整天和只说毛利语的长者待在一起。",
          ],
        ],
        [
          ["Why is the revival of Māori still far from complete?", "为什么毛利语的复兴还远未完成？"],
          ["Few parents speak it to their children at home", "很少有父母在家对孩子说毛利语"],
          [
            ["It is no longer taught in any school", "已经没有学校教这门语言了"],
            ["The government has banned it on television", "政府禁止在电视上使用它"],
          ],
          [
            'A language survives only if parents speak it to their children, "and that is still not common."',
            "一种语言只有在父母对孩子说它时才能延续，而这种情况仍属少数。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-why-superstitions-survive",
      title: ["Why Superstitions Survive", "迷信为何经久不衰"],
      body: `Many hotels have no thirteenth floor. In China and Japan, many towers skip the number four, which sounds like the word for death. Some football players always put on their left boot before their right, and tennis players hit the ball on the ground the same number of times before every serve. Even people who say they are not superstitious will often touch wood after saying something they hope for.

Why do such habits survive in an age of science? One answer is that superstitions grow out of a very useful ability: the brain is designed to find order in the world. Our ancestors survived by noticing that one thing usually followed another, such as dark clouds and rain. However, the same ability also makes us see connections that are not there. If a player wins after wearing a certain pair of socks, it is hard not to wear them again.

A second answer is that superstitions give a feeling of control. Scientists have found that people are most superstitious in situations that are both important and uncertain: before exams, during illness, at sea or in sport. When we cannot control the result, a small ritual makes us feel that we are doing something. In some experiments, people who were given a "lucky" ball even performed slightly better at a sport, probably because they felt more confident.

Third, superstitions are passed on as part of culture. Children learn them from parents and grandparents, often as part of folklore and celebrations. Breaking a glass, opening an umbrella inside the house or seeing a black cat may mean bad luck in one country and nothing at all in another. In this way, superstitions are a little like a shared language: following them is a way of belonging to a group.

Are superstitions harmful? Usually not. Most are small and cost nothing, and if a ritual helps us relax before an exam, it may even help. Problems happen only when superstition replaces careful thinking, for example when people choose a strange cure instead of treatment by a doctor, or when someone is blamed for bad luck because of an old taboo.

For most of us, the healthiest attitude may be the one many people already have: we do not really believe that touching wood works, but we do it anyway, just to be safe.`,
      grammar: ["cleft-sentences"],
      names: ["China", "Japan"],
      questions: [
        [
          ["Why do many towers in China and Japan skip the number four?", "为什么中国和日本的许多高楼会跳过数字四？"],
          ["It sounds like the word for death", '它听起来像"死"字'],
          [
            ["It is the number of an old king", "它是一位古代国王的数字"],
            ["Towers with four floors are against the law", "四层的楼是违法的"],
          ],
          ['Many towers "skip the number four, which sounds like the word for death."', '建筑常常跳过数字四，因为它听起来像"死"字。'],
        ],
        [
          ["When are people most superstitious, according to psychologists?", "心理学家发现，人们在什么情况下最迷信？"],
          ["When a situation is both important and uncertain", "当情况既重要又不确定时"],
          [
            ["When they are with their grandparents", "当他们和祖父母在一起时"],
            ["When they are relaxed and on holiday", "当他们放松度假时"],
          ],
          [
            'People are most superstitious "in situations that are both important and uncertain: before exams, during illness, at sea or in sport."',
            "人们在既重要又不确定的情况下最迷信，比如考试前、生病时、出海或比赛时。",
          ],
        ],
        [
          ["When does superstition become a problem?", "迷信什么时候会成为问题？"],
          ["When it replaces careful thinking, or treatment by a doctor", "当它取代审慎的思考或医生的治疗时"],
          [
            ["Whenever people touch wood", "每当人们摸木头时"],
            ["When a ritual helps people relax", "当某种仪式帮人放松时"],
          ],
          [
            '"Problems happen only when superstition replaces careful thinking, for example when people choose a strange cure instead of treatment by a doctor."',
            "只有当迷信取代审慎思考时才会出问题，比如人们选择魔法疗法而不去就医。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-who-owns-a-recipe",
      title: ["Who Owns a Recipe?", "食谱归谁所有？"],
      body: `A few years ago, a famous chef in a large Western city opened a restaurant that served dishes from a small region of Mexico. The reviews were very good, the prices were high, and the tables were full. Then a food writer from that region wrote an angry article. The chef, she wrote, had spent two weeks in the region, learned the recipes from local women, and was now earning a fortune from them. The women, meanwhile, still sold the same dishes at a market for a few coins, and nobody had ever heard of them.

The debate that followed raised a difficult question: who, if anyone, owns a recipe? In law, the answer is quite clear. A list of ingredients cannot usually be protected, so anyone may cook a dish they have tasted in another place. Food has always traveled in this way. Tomatoes came to Italy from the Americas; noodles may have come to the West from China. Almost every national cuisine is the result of centuries of borrowing.

However, many people argue that the problem is not borrowing itself but the way it is done. They distinguish between appreciation and appropriation. Appreciation means learning about a culinary tradition with respect, giving credit to the people it comes from and, where possible, sharing the benefits. Appropriation means taking it without acknowledgment, changing it for profit and sometimes describing it as your own invention. When the people who take are richer and stronger than those they take from, the second can feel like history repeating itself.

Others find this argument narrow-minded. Cooking, they say, is about creativity and exchange, and a rule that only people from a culture may cook its food would be impossible to enforce and harmful to everyone. Many immigrant cooks, after all, have adapted their dishes to local tastes.

Some chefs have found a middle way. They name the cooks who taught them, invite them to work in their kitchens, or send part of their income to the communities whose dishes they serve. After the article, the chef in our story did something similar: he traveled back to the region and brought two of the women to cook with him for a month, and their names are now on the menu.`,
      grammar: ["cleft-sentences"],
      names: ["Western", "Mexico", "Italy", "Americas", "China"],
      glossed: ["appreciation", "appropriation", "acknowledgment"],
      questions: [
        [
          ["Why was the food writer angry with the chef?", "为什么那位美食作家对厨师感到愤怒？"],
          ["He earned a fortune from recipes while the women who taught him did not", "他靠这些食谱发了财，而教他的妇女却没有"],
          [
            ["His dishes were not like the real ones", "他做的菜与正宗的不一样"],
            ["He refused to let her into the restaurant", "他拒绝让她进餐厅"],
          ],
          [
            'The chef was "earning a fortune" from the recipes, while the women "still sold the same dishes at a market for a few coins."',
            "厨师靠这些食谱赚了大钱，而那些妇女仍在市场上以几枚硬币的价格卖同样的菜。",
          ],
        ],
        [
          ["What does the law usually say about recipes?", "法律对食谱通常是怎么规定的？"],
          ["A list of ingredients cannot usually be protected", "配料清单通常无法受到保护"],
          [
            ["Only people from a culture may cook its food", "只有本文化的人才能做本文化的菜"],
            ["A chef must pay to use a recipe", "厨师使用食谱必须付费"],
          ],
          [
            '"A list of ingredients cannot usually be protected, so anyone may cook a dish they have tasted in another place."',
            "配料清单通常不受保护，所以任何人都可以做他在别处尝过的菜。",
          ],
        ],
        [
          ["What did the chef do after the article?", "文章发表后厨师做了什么？"],
          ["He brought two of the women to cook with him", "他请了其中两位妇女来和他一起做菜"],
          [
            ["He closed his restaurant", "他关掉了自己的餐厅"],
            ["He stopped serving dishes from Mexico", "他不再供应墨西哥菜"],
          ],
          [
            '"He traveled back to the region and brought two of the women to cook with him for a month, and their names are now on the menu."',
            "他回到那个地区，请了两位妇女来和他一起做一个月的菜，菜单上现在也写着她们的名字。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-tourists-who-love-a-place-to-death",
      title: ["Tourists Who Love a Place to Death", "爱之深、害之切的游客"],
      body: `Venice has about fifty thousand residents in its historic center. Every year, it receives more than twenty million visitors. On a busy summer day, the small streets are so crowded that residents cannot walk to work, and huge cruise ships once passed the ancient palaces several times a day. Many families have left, because they could not pay the rents, which have risen as apartments are turned into holiday homes. Venice is often given as the clearest example of overtourism: a place so popular that tourism begins to damage the very things that bring visitors there.

It is not the only one. In Barcelona, residents have protested against tourists with signs saying "Tourists go home". In Amsterdam, the city has banned new souvenir shops in the center. On Everest, long lines of people wait near the top, and the mountain is full of waste. Some beaches in Thailand have been closed for months to allow the coral and the sea life to recover.

The problem is in part a result of success. Cheap flights, rising incomes in many countries and social media have made travel possible for hundreds of millions of people who could never afford it before. A single photo on social media can turn a quiet village into a destination for thousands of visitors within a few months.

Tourism also brings real benefits. It creates jobs, supports local crafts and pays for the preservation of monuments. For many poorer regions, it is the main source of income. The challenge, therefore, is not to stop tourism but to manage it.

Cities and countries are trying several approaches. Venice now charges day visitors a fee on the busiest days and has banned large cruise ships from the center. Other places control the number of visitors each day or require them to book early. Some promote less famous attractions to spread visitors across more places. Those who believe in ecotourism encourage tourists to stay longer, spend money with local businesses and respect local etiquette.

Tourists, too, can make a difference. Visiting outside the busiest season, staying in local guesthouses and learning a few words of the language are small things that help. As one resident of Venice put it: "We are happy to have guests. We just want them to remember that people live here. It is a home, not a park for having fun."`,
      grammar: ["cleft-sentences"],
      names: ["Venice", "Barcelona", "Amsterdam", "Everest", "Thailand"],
      glossed: ["guesthouses"],
      questions: [
        [
          ["Why have many families left Venice?", "为什么许多家庭离开了威尼斯？"],
          ["They can no longer pay the rising rents", "他们付不起上涨的房租"],
          [
            ["The cruise ships made too much noise", "游轮噪音太大"],
            ["There are no jobs in tourism", "旅游业没有工作机会"],
          ],
          [
            'Families have left "because they could not pay the rents, which have risen as apartments are turned into holiday homes."',
            "许多家庭因付不起房租而离开，因为公寓被改成了度假屋，房租随之上涨。",
          ],
        ],
        [
          ["Why, according to the writer, is the challenge not to stop tourism?", "作者为什么说挑战不在于阻止旅游业？"],
          ["Tourism brings real benefits, such as jobs and income", "旅游业带来实实在在的好处，比如工作和收入"],
          [
            ["Tourists refuse to stay at home", "游客拒绝待在家里"],
            ["Stopping tourism is against the law", "阻止旅游业是违法的"],
          ],
          [
            'Tourism "creates jobs, supports local crafts and pays for the preservation of monuments." So the challenge is to manage it.',
            "旅游业提供就业、支持本地手工艺并为古迹保护出资，因此挑战在于管理它。",
          ],
        ],
        [
          ["What has Venice done about overtourism?", "威尼斯采取了什么措施应对过度旅游？"],
          ["It charges day visitors a fee and has banned large cruise ships", "向一日游游客收费，并禁止大型游轮进入"],
          [
            ["It has closed the city to all visitors", "对所有游客关闭了城市"],
            ["It has banned new souvenir shops", "禁止开设新的纪念品店"],
          ],
          [
            '"Venice now charges day visitors a fee on the busiest days and has banned large cruise ships from the center." Amsterdam banned new souvenir shops.',
            "威尼斯在最繁忙的日子向一日游游客收费，并禁止大型游轮进入市中心；禁开纪念品店的是阿姆斯特丹。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-stereotypes-and-humor",
      title: ["Stereotypes and Humor", "刻板印象与幽默"],
      body: `An Englishman, a Frenchman and a German walk into a restaurant. You probably already know how the joke will go: the Englishman will be polite, the Frenchman will complain about the food, and the German will arrive exactly on time. Jokes like this are told in almost every country, about neighbors, regions and nations, and they depend completely on stereotypes.

A stereotype is a simple, fixed idea about a whole group of people. Some stereotypes have a little truth in them: in some cultures, people really do arrive at a meeting earlier than in others. But stereotypes turn an average into a rule and forget the enormous differences within every group. Not every German is punctual, and not every Englishman is polite.

Why, then, are such jokes so popular? Part of the answer is that jokes often depend on surprise and exaggeration, and stereotypes give a quick picture that everyone recognizes. A person telling a joke does not have time to explain a character; a stereotype does the work in a single word. Jokes about our own group can also be a way of laughing at ourselves, and of showing that we belong.

However, humorous stories built on stereotypes can also do real harm. When the group being laughed at is a minority, or one that has suffered prejudice, a joke can make ignorance stronger and make discrimination seem normal. What is harmless fun in one context can be very cruel in another. A great deal depends on who is telling the joke, to whom, and why.

Some of the best comic actors, however, use stereotypes in order to challenge them. An actor from an immigrant family may play with the misconceptions that people have about her community, inviting the audience to laugh and then showing them how wrong those ideas are. Here, the joke is not on the group but on the stereotype itself, and on the narrow-minded people who believe it.

So should we stop telling such jokes? Not always. But a useful question to ask before telling one is this: would I tell it in front of the people it is about? If the answer is no, it is probably not as funny as it seems.`,
      grammar: ["cleft-sentences"],
      names: ["Englishman", "Frenchman", "German"],

      questions: [
        [
          ["What is the main problem with stereotypes, according to the passage?", "根据文章，刻板印象的主要问题是什么？"],
          ["They turn an average into a rule and forget differences", "它们把平均情况当成规律，忽视个体差异"],
          [
            ["They are never based on any truth at all", "它们完全没有任何事实依据"],
            ["They are only used in jokes about nations", "它们只用于关于国家的笑话"],
          ],
          [
            '"Stereotypes turn an average into a rule and forget the enormous differences within every group." Some have a little truth in them.',
            "刻板印象把平均情况变成规律，忽视每个群体内部的巨大差异；有些确实带有一点真实成分。",
          ],
        ],
        [
          ["When can a joke based on a stereotype do real harm?", "基于刻板印象的笑话什么时候会造成真正的伤害？"],
          ["When it is about a minority that has suffered prejudice", "当它针对一个遭受过偏见的少数群体时"],
          [
            ["When it is told about one's own group", "当它是关于自己群体的笑话时"],
            ["When the audience laughs too loudly", "当观众笑得太大声时"],
          ],
          [
            '"When the group being laughed at is a minority, or one that has suffered prejudice, a joke can make ignorance stronger."',
            "当被嘲笑的群体是少数群体或曾遭受偏见时，笑话会加深无知。",
          ],
        ],
        [
          ["How do some of the best comic actors use stereotypes?", "一些最优秀的喜剧演员是怎样使用刻板印象的？"],
          ["To show how wrong those ideas are", "用来展示这些观念有多错误"],
          [
            ["To make fun of minorities", "用来取笑少数群体"],
            ["To avoid explaining their characters", "用来避免解释人物"],
          ],
          [
            'They "use stereotypes in order to challenge them": the joke is on the stereotype itself, not on the group.',
            "他们利用刻板印象来挑战刻板印象：笑点在刻板印象本身，而不在那个群体。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-diplomacy-over-dinner",
      title: ["Diplomacy over Dinner", "餐桌上的外交"],
      body: `In 1972, when the American president Richard Nixon visited China, the two countries had not spoken to each other for more than twenty years. The talks were difficult, and much of the most important work was done not at the negotiating table but at dinner. At a great banquet in Beijing, Nixon used chopsticks, raised his glass of strong Chinese alcohol to his hosts and, by many accounts, drank more than his experts would have liked. The pictures were shown around the world, and they told a story that no official words could: the two countries were ready to talk.

Diplomats have always known that food matters. Sharing a meal is one of the oldest signs of trust in almost every culture, and a dinner allows leaders to talk more easily than they can in an official meeting. Many difficult agreements have been made over dessert.

Every part of an official dinner is therefore planned with care. Hosts choose dishes that show off their national cuisine while respecting the guests' religious and cultural rules. A diplomat must know that some guests do not eat meat from pigs, that alcohol is not allowed for others, and that in some countries it is polite to leave a little food on the plate, while in others it suggests that the meal was not good. A mistake in etiquette can leave everyone embarrassed, and now and then cause a diplomatic argument.

The food itself can also carry a message. When the leaders of two countries that had once been at war met, the menu mixed dishes from both sides, a sign of peace. At other times, a host has served a dish from a disputed region, which guests understood as a planned message about territory.

Some countries have made food an official part of their foreign policy. Thailand, for example, has supported thousands of Thai restaurants abroad, hoping to raise the profile of its culture, and South Korea has promoted its cuisine worldwide. Experts call this "gastrodiplomacy".

Of course, a good dinner cannot solve every conflict. But as one ambassador remarked, it is hard to shout at someone who has just passed you the bread.`,
      grammar: ["cleft-sentences"],
      names: ["American", "Richard", "Nixon", "China", "Beijing", "Chinese", "Thailand", "Thai", "Korea"],
      glossed: ["banquet", "gastrodiplomacy"],
      questions: [
        [
          ["What did the pictures of the dinner in Beijing tell the world?", "北京宴会的画面向世界传达了什么？"],
          ["That the two countries were ready to talk", "两国已经准备好对话"],
          [
            ["That Nixon disliked Chinese food", "尼克松不喜欢中国菜"],
            ["That the talks had completely failed", "会谈彻底失败了"],
          ],
          [
            'The pictures "told a story that no official words could: the two countries were ready to talk."',
            "这些画面讲述了官方声明无法讲述的故事：两国已经准备好对话。",
          ],
        ],
        [
          ["Why must a diplomat know the rules about food of other cultures?", "为什么外交官必须了解其他文化的饮食规矩？"],
          ["A mistake in etiquette can cause embarrassment or an argument", "礼仪上的失误可能造成尴尬甚至外交争执"],
          [
            ["Guests always bring their own food", "客人总是自带食物"],
            ["The law of every country requires it", "每个国家的法律都有此要求"],
          ],
          [
            '"A mistake in etiquette can leave everyone embarrassed, and now and then cause a diplomatic argument."',
            "礼仪上的失误会造成真正的尴尬，偶尔还会引发外交事件。",
          ],
        ],
        [
          ['What is "gastrodiplomacy"?', '什么是"美食外交"？'],
          ["Using food as part of foreign policy", "把饮食作为外交政策的一部分"],
          [
            ["Holding every meeting during a meal", "所有会议都在用餐时举行"],
            ["Banning foreign restaurants", "禁止外国餐馆"],
          ],
          [
            'Some countries "have made food an official part of their foreign policy", such as Thailand with its restaurants abroad.',
            "一些国家把饮食作为外交政策的正式组成部分，比如泰国在海外推广泰国餐馆。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-leaf-that-conquered-the-world",
      title: ["The Leaf That Conquered the World", "征服世界的叶子"],
      body: `After water, tea is the most consumed drink on Earth. Every day, people drink billions of cups of it, from the green tea of Hangzhou to the sweet tea with fresh leaves of Morocco and the spicy chai of India, made with milk. Yet all of these drinks come from the leaves of a single plant, Camellia sinensis, and their story begins in the south west of China.

According to legend, tea was discovered almost five thousand years ago by the emperor Shennong, when a few leaves blew into a pot of water he was boiling. The evidence from history is more modest but still impressive: tea was certainly being drunk in China more than two thousand years ago, at first mainly as a medicine. By the Tang dynasty, it had become part of everyday life and of high culture. In the eighth century, the writer Lu Yu wrote "The Classic of Tea", a careful guide to growing, preparing and appreciating it, which is still read today.

From China, tea travelled along trade routes in several directions. Buddhist monks brought it to Japan, where it developed into an elaborate ceremony. Caravans carried hard bricks of tea across the mountains to Tibet and Central Asia, where it was often mixed with butter or milk. The word for tea in many languages also reveals how it arrived. Countries that received it by land tend to use a word similar to "cha", the pronunciation used in much of China, while those that first received it by sea from the port of Xiamen, where the local pronunciation was "te", tend to say "tea", "thé" or "Tee".

European ships brought tea to Europe in the seventeenth century, and it quickly became popular in Britain. The British appetite for tea had enormous consequences. To pay for it, British companies sold opium in China, which led to the Opium Wars of the nineteenth century. Later, determined to break the control China had over production, the British established vast plantations in India and Sri Lanka, transforming the landscapes and economies of those regions, often at great human cost to the workers.

Today, tea is a global industry, but it has also returned to its roots in craft and culture. Specialist shops sell rare teas from single gardens at high prices, while in China a new generation is discovering traditional tea culture again alongside modern milk tea shops. A single leaf, it turns out, can carry thousands of years of history.`,
      names: [
        "Hangzhou",
        "Morocco",
        "India",
        "Camellia",
        "sinensis",
        "China",
        "Shennong",
        "Tang",
        "Lu",
        "Yu",
        "Buddhist",
        "Japan",
        "Tibet",
        "Central",
        "Asia",
        "Xiamen",
        "European",
        "Europe",
        "Britain",
        "British",
        "Opium",
        "Wars",
        "Sri",
        "Lanka",
        "Tee",
        "thé",
        "Classic",
        "Tea",
      ],
      glossed: ["cha", "te", "chai", "monks", "caravans", "opium", "plantations"],
      questions: [
        [
          ["Why was tea first drunk in China, according to the evidence?", "根据证据，中国人起初喝茶是为了什么？"],
          ["Mainly as a medicine", "主要作为药物"],
          [
            ["Mainly as a drink for soldiers", "主要作为士兵的饮料"],
            ["Mainly as a gift to foreign visitors", "主要作为送给外国客人的礼物"],
          ],
          [
            '"Tea was certainly being drunk in China more than two thousand years ago, at first mainly as a medicine."',
            "两千多年前中国人肯定已经喝茶了，起初主要是当作药物。",
          ],
        ],
        [
          ["What does the word for tea in a language often reveal?", '一种语言中"茶"的说法常常揭示什么？'],
          ["Whether tea arrived by land or by sea", "茶是从陆路还是从海路传入的"],
          [
            ["How expensive tea was in that country", "茶在那个国家有多贵"],
            ["Which emperor first drank tea", "哪位皇帝最先喝茶"],
          ],
          [
            "\"Countries that received it by land tend to use a word similar to 'cha' ... while those that first received it by sea ... tend to say 'tea'.\"",
            '从陆路传入的国家多用类似"cha"的词，从海路传入的多说"tea"。',
          ],
        ],
        [
          ["What did the British do to break China's control of tea production?", "英国为了打破中国对茶叶生产的控制做了什么？"],
          ["Established large plantations in India and Sri Lanka", "在印度和斯里兰卡建立大型种植园"],
          [
            ["Stopped drinking tea for many years", "多年不喝茶"],
            ["Bought all the tea gardens in Hangzhou", "买下了杭州所有的茶园"],
          ],
          ['"The British established vast plantations in India and Sri Lanka."', "英国人在印度和斯里兰卡建立了大片种植园。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-many-new-years",
      title: ["Many New Years", "许多个新年"],
      body: `On the night of 31 December, crowds gather in cities around the world to count down the final seconds of the year. Fireworks explode over ports and towers, and people kiss, cheer and make resolutions. Yet for billions of people, this is not the most important new year of all. Human cultures have celebrated the beginning of the year at many different times, and the variety tells us a great deal about how societies have organised time.

The date of 1 January comes from the Roman calendar, reformed by Julius Caesar in 46 BC. It was adopted across Europe only gradually; England, for example, began the year on 25 March by law until 1752. Through European trade and colonisation, this calendar spread around the world and became the international standard for business and government.

Many cultures, however, kept their own calendars for religious and traditional purposes. The Chinese calendar is lunisolar, combining the cycles of the moon and the sun, so the Spring Festival falls on a different date each year, between late January and the middle of February. It is the most important holiday of the year for Chinese communities everywhere, and it is also celebrated, in various forms, in Korea, Vietnam and other parts of Asia. Families travel long distances to be together, clean their homes to sweep away bad luck, give red envelopes containing money and set off firecrackers to scare away bad luck.

In Iran and many countries near it, the new year, Nowruz, begins at the spring equinox, the moment when day and night are equal in length, usually on 20 or 21 March. Its traditions, which go back about three thousand years, include jumping over small fires, visiting relatives and setting a table with seven symbolic items whose names begin with the same letter. In Ethiopia, the new year falls in September, at the end of the rainy season, when the countryside is covered in yellow flowers. The Islamic new year is based only on the moon, so it moves about eleven days earlier each year through the seasons.

What these celebrations share is more remarkable than how they differ. Almost all involve cleaning or throwing out the old, gathering with family, eating special food and expressing hopes for the future. The turning of the year seems to give people everywhere a chance to start again, to forgive and to imagine a better future. In an increasingly global world, many people now celebrate more than one new year, and enjoy the chance to begin twice.`,
      names: [
        "Roman",
        "Julius",
        "Caesar",
        "BC",
        "Europe",
        "England",
        "European",
        "Chinese",
        "Spring",
        "Festival",
        "Korea",
        "Vietnam",
        "Asia",
        "Iran",
        "Nowruz",
        "Ethiopia",
        "Islamic",
      ],
      glossed: ["resolutions", "colonisation", "lunisolar", "firecrackers", "equinox", "symbolic"],
      questions: [
        [
          ["Where does the date of 1 January come from?", "1 月 1 日这个日期从哪里来？"],
          ["The Roman calendar reformed by Julius Caesar", "尤利乌斯·恺撒改革的罗马历"],
          [
            ["The Chinese lunisolar calendar", "中国的阴阳历"],
            ["An agreement between modern governments", "现代各国政府之间的协议"],
          ],
          [
            '"The date of 1 January comes from the Roman calendar, reformed by Julius Caesar in 46 BC."',
            "1 月 1 日来自公元前 46 年尤利乌斯·恺撒改革的罗马历。",
          ],
        ],
        [
          ["When does Nowruz begin?", "诺鲁孜节什么时候开始？"],
          ["At the spring equinox, when day and night are equal", "在春分，昼夜等长的时候"],
          [
            ["At the end of the rainy season in September", "在九月雨季结束时"],
            ["On the first full moon of the year", "在一年中第一个满月时"],
          ],
          [
            '"The new year, Nowruz, begins at the spring equinox, the moment when day and night are equal in length."',
            "新年诺鲁孜节始于春分，也就是昼夜等长的时刻。",
          ],
        ],
        [
          ["What do almost all new year celebrations share?", "几乎所有新年庆祝活动有什么共同点？"],
          ["Cleaning out the old, gathering with family and hoping for the future", "除旧、家人团聚、寄望未来"],
          [
            ["Fireworks at exactly midnight", "午夜准时燃放烟花"],
            ["The same date in every country", "每个国家日期相同"],
          ],
          [
            '"Almost all involve cleaning or throwing out the old, gathering with family, eating special food and expressing hopes for the future."',
            "几乎都包括除旧、家人团聚、吃特别的食物和表达对未来的希望。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-languages-of-the-hands",
      title: ["Languages of the Hands", "手的语言"],
      body: `Many people assume that sign language is simply a way of spelling out spoken words with the hands, or that there is one sign language used by deaf people everywhere. Both ideas are wrong. There are more than three hundred sign languages in the world, and they are complete, natural languages with their own grammar, vocabulary, local accents and even jokes and poetry.

Sign languages are not based on the spoken languages around them. British Sign Language and American Sign Language, for example, are very different from each other, even though people in both countries speak English; a deaf American and a deaf Briton may have more difficulty understanding each other than a deaf American and a deaf French person, because American Sign Language developed in part from French Sign Language in the nineteenth century.

The grammar of sign languages makes use of space and movement in ways that spoken languages cannot. A signer can place people or objects at different points in the space in front of them and then point back to them later. The direction of a movement can show who is doing something to whom. Facial expressions are not just a way of showing feeling; raised eyebrows or a particular movement of the mouth can turn a sentence into a question or change the meaning of a sign.

One of the most remarkable discoveries about sign language came from Nicaragua. Before about 1980, deaf children there were mostly isolated, communicating with their families through simple gestures they had made up at home. When new schools for deaf children opened, the children were brought together for the first time. Their teachers tried to teach them lip-reading and Spanish, with little success. But on the playground and the school buses, the children began to create a shared system of signs. Each new group of younger children used it more easily and added more complex grammar. Within a few decades, a full language, Nicaraguan Sign Language, had emerged. Linguists were able to watch, almost in real time, the birth of a new language.

For a long time, many deaf children around the world were told not to sign, or even punished for signing, in the belief that they should learn to speak and lip-read instead. Today, most experts agree that early access to a sign language is essential for the development of a deaf child, and that it does not prevent them from learning to read and write a spoken language. Several countries now give their national sign languages legal status, and in many places hearing people are taking classes, discovering that a language can be seen as well as heard.`,
      names: ["British", "Sign", "Language", "American", "Briton", "French", "Chinese", "China", "Nicaragua", "Spanish", "Nicaraguan"],
      glossed: ["deaf", "signers", "signer", "signing", "eyebrows", "gestures", "lip-reading", "lip-read", "linguists"],
      questions: [
        [
          [
            "Why might a deaf American and a deaf French person understand each other better than a deaf Briton?",
            "为什么美国聋人和法国聋人可能比和英国聋人更容易沟通？",
          ],
          ["American Sign Language partly developed from French Sign Language", "美国手语部分源于法国手语"],
          [
            ["All three countries use the same sign language", "三个国家使用同一种手语"],
            ["French people learn English at school", "法国人在学校学英语"],
          ],
          [
            '"American Sign Language developed in part from French Sign Language in the nineteenth century."',
            "美国手语在十九世纪部分源于法国手语。",
          ],
        ],
        [
          ["What can facial expressions do in sign language?", "面部表情在手语中能起什么作用？"],
          ["Turn a statement into a question or change a meaning", "把陈述变成疑问，或改变意思"],
          [
            ["Nothing, because only the hands matter", "没有作用，因为只有手才重要"],
            ["Show only how the signer feels", "只表达打手语者的感受"],
          ],
          [
            '"Raised eyebrows or a particular movement of the mouth can turn a sentence into a question or change the meaning of a sign."',
            "扬起眉毛或嘴的某种动作可以把陈述变成疑问，或改变一个手势的意思。",
          ],
        ],
        [
          ["How did Nicaraguan Sign Language begin?", "尼加拉瓜手语是怎样产生的？"],
          ["Deaf children brought together in schools created it themselves", "聚集到学校里的聋童自己创造了它"],
          [
            ["Teachers from Spain designed it", "西班牙的老师设计了它"],
            ["It was copied from American Sign Language", "它照搬了美国手语"],
          ],
          [
            '"On the playground and the school buses, the children began to create a shared system of signs."',
            "在操场和校车上，孩子们开始创造一套共同的手势系统。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-roads-of-silk",
      title: ["The roads of silk", "丝绸之路"],
      body: `For more than fifteen hundred years, a network of trade routes connected China with Central Asia, India, Persia, the Middle East and the Mediterranean. Camels carried silk, tea and porcelain west across deserts and mountains, while horses, glass, silver, spices and new crops travelled east. In 1877, a German geographer gave these routes a name that has stuck ever since: the Silk Road.

The name can give the wrong idea. There was never a single road, but rather many routes on land and sea that changed over time, depending on wars, politics and the weather. Few merchants travelled the whole distance. Instead, goods passed from hand to hand through many markets, increasing in price at each step. A piece of Chinese silk might be bought and sold a dozen times before reaching a wealthy family in Rome.

The routes are often said to have opened in the second century BC, when the Han emperor sent a diplomat called Zhang Qian to Central Asia to find allies against enemies in the north. Zhang was caught and held for more than ten years, but he returned with knowledge of kingdoms and groups of people that the Chinese court had never heard of, including horses that the emperor wanted very much. Trade and diplomatic contact grew in the following centuries, reaching a peak under the Tang dynasty, when the capital, Chang'an, was home to merchants, monks and musicians from across Asia.

The most important things carried along the Silk Road were not always goods. Buddhism travelled from India to China along these routes, and later spread to Korea and Japan. Islam and Christianity also moved along them. Knowledge spread too: Chinese inventions such as papermaking eventually reached the Middle East and Europe, while astronomy and medicine travelled in several directions. Music, styles of art and foods, from grapes to noodles, crossed from one culture to another. Diseases, too, travelled along the routes. The Black Death, which killed a large part of the population of Europe in the fourteenth century, is believed to have spread in part along trade routes from Central Asia.

The land routes declined after the fifteenth century, as sea travel became faster and cheaper and the empires along the way broke apart. But the idea of the Silk Road has never disappeared. Many experts on history now see it as an early example of globalisation, showing that the world was connected long before modern times. Today, the ruins of its cities, its cave temples and its caravan inns attract visitors from around the world, and several sections of the routes are World Heritage sites.`,
      names: [
        "China",
        "Central",
        "Asia",
        "India",
        "Persia",
        "Middle",
        "East",
        "Mediterranean",
        "German",
        "Silk",
        "Road",
        "Chinese",
        "Rome",
        "Roman",
        "BC",
        "Han",
        "Zhang",
        "Qian",
        "Tang",
        "Chang'an",
        "Buddhism",
        "Korea",
        "Japan",
        "Islam",
        "Christianity",
        "Europe",
        "Black",
        "Death",
        "World",
        "Heritage",
      ],
      glossed: [
        "camels",
        "porcelain",
        "spices",
        "crops",
        "geographer",
        "diplomat",
        "diplomatic",
        "allies",
        "dynasty",
        "merchants",
        "monks",
        "papermaking",
        "astronomy",
        "globalisation",
        "caravan",
        "inns",
      ],
      questions: [
        [
          ['Why can the name "Silk Road" give the wrong idea?', '为什么"丝绸之路"这个名字有点误导？'],
          ["There were many routes, not a single road", "那里有许多路线，而不是一条路"],
          [
            ["No silk was ever carried on it", "上面从没运过丝绸"],
            ["It was built only in the nineteenth century", "它直到十九世纪才修建"],
          ],
          [
            '"There was never a single road, but rather many routes on land and sea that changed over time."',
            "从来没有一条单一的路，而是许多随时间变化的陆路和海路。",
          ],
        ],
        [
          ["Why did Zhang Qian travel to Central Asia?", "张骞为什么去中亚？"],
          ["To find allies against enemies in the north", "寻找对抗北方敌人的盟友"],
          [
            ["To sell silk in Rome", "去罗马卖丝绸"],
            ["To study Buddhism", "去学习佛教"],
          ],
          [
            '"The Han emperor sent a diplomat called Zhang Qian to Central Asia to find allies against enemies in the north."',
            "汉朝皇帝派使者张骞前往中亚，寻找对抗北方敌人的盟友。",
          ],
        ],
        [
          ["What else besides goods travelled along the Silk Road?", "除了货物，还有什么沿丝绸之路传播？"],
          ["Religions, knowledge and diseases", "宗教、知识和疾病"],
          [
            ["Only soldiers", "只有士兵"],
            ["Only letters between kings", "只有国王之间的书信"],
          ],
          [
            '"Buddhism travelled from India to China along these routes ... Knowledge spread too ... Diseases, too, travelled along the routes."',
            "佛教沿这些路线从印度传入中国，知识也随之传播，不幸的是，疾病也传开了。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-one-story-many-versions",
      title: ["One story, many versions", "一个故事，许多版本"],
      body: `A poor girl is treated badly by her stepmother. With the help of magic, she attends a grand event, where she meets a prince. She leaves in a hurry and loses a shoe, and the prince searches the land for the woman who can wear it. Most people in the West know this as the story of Cinderella. But the same basic tale has been told in hundreds of versions around the world, and one of the oldest written versions comes from China.

In the ninth century, a Tang dynasty writer called Duan Chengshi recorded the story of Ye Xian, a girl from the south of China. After her father dies, she is treated badly by her stepmother, and her only friend is a magic fish, which her stepmother kills and eats. Ye Xian finds the bones of the fish, which grant her wishes. She goes to a festival wearing fine clothes and shoes of gold, loses one of the shoes, and is eventually found by a king who searches for its owner. The tale was written down centuries before the famous European versions by Charles Perrault in 1697 and the Brothers Grimm in 1812.

Scholars have collected and classified thousands of folk tales from around the world. They have found that many basic plots appear again and again in different cultures: the clever youngest child, the hero who must complete three impossible tasks. Some researchers have used methods borrowed from biology, which show how species are connected, to study how tales spread. One study in 2016 suggested that some stories, such as a tale about a smith who makes a deal with a dark power, may be several thousand years old.

Why do certain stories travel so well? One explanation is that they deal with universal human experiences: unfair treatment within families, the hope of rescue, the fear of what we do not know, the reward for being kind. Another is that they are easy to remember. Repetition, clear patterns such as events that happen three times, and vivid images help stories survive when they are passed on by voice from one generation to the next.

Yet each culture also shapes the story to fit its own values. In some versions of Cinderella, the heroine is patient and passive; in others, she is clever and acts for herself. The punishments given to the stepsisters range from being forgiven to cruel violence.

Studying these tales tells us something about both what humans share and how they differ. The fish bones of Ye Xian and the fairy godmother of Perrault are different answers to the same old question: who will help us when we are treated badly?`,
      names: [
        "West",
        "Cinderella",
        "China",
        "Tang",
        "Duan",
        "Chengshi",
        "Ye",
        "Xian",
        "European",
        "Charles",
        "Perrault",
        "Brothers",
        "Grimm",
      ],
      glossed: [
        "stepmother",
        "stepsisters",
        "dynasty",
        "scholars",
        "classified",
        "folk",
        "plots",
        "species",
        "smith",
        "universal",
        "repetition",
        "heroine",
        "passive",
        "godmother",
        "fairy",
      ],
      questions: [
        [
          ["Who wrote down the story of Ye Xian?", "谁记录了叶限的故事？"],
          ["A Tang dynasty writer in the ninth century", "九世纪唐朝的一位作家"],
          [
            ["Charles Perrault in 1697", "1697 年的夏尔·佩罗"],
            ["The Brothers Grimm in 1812", "1812 年的格林兄弟"],
          ],
          [
            '"In the ninth century, a Tang dynasty writer called Duan Chengshi recorded the story of Ye Xian."',
            "九世纪，唐代作家段成式记录了叶限的故事。",
          ],
        ],
        [
          ["Why do some stories travel well between cultures?", "为什么有些故事能在不同文化间流传？"],
          ["They deal with universal experiences and are easy to remember", "它们讲的是人类共同的经历，而且好记"],
          [
            ["They are always very short", "它们总是很短"],
            ["They are written by famous writers", "它们是名作家写的"],
          ],
          [
            '"They deal with universal human experiences ... Another is that they are easy to remember."',
            "它们讲述人类共同的经历，另一个原因是容易记住。",
          ],
        ],
        [
          ["How do different versions of Cinderella differ?", "不同版本的灰姑娘有什么差别？"],
          ["Each culture shapes the story to fit its own values", "每种文化都按自己的价值观塑造故事"],
          [
            ["They all end in the same way", "它们的结局都一样"],
            ["Only the names are different", "只有名字不同"],
          ],
          ['"Each culture also shapes the story to fit its own values."', "每种文化也会按照自己的价值观塑造这个故事。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-what-colours-mean",
      title: ["What colours mean", "颜色的含义"],
      body: `At a traditional Chinese wedding, the bride wears red, the colour of joy and good fortune. At a traditional Western wedding, she wears white. Yet in China, white has long been the colour of mourning, worn at funerals. The same colour can carry a completely different meaning in different cultures, and this meaning can change over time.

Red is a good example of how strong colour symbolism can be. In China, red is everywhere during the Spring Festival: on lanterns, on the paper that decorates doors and on the envelopes in which money is given to children. It is believed to bring luck and to scare away bad luck. In many Western countries, red is connected with love, but also with danger, anger and debt; to be "in the red" means to owe money. On stock markets in China, rising prices are shown in red, while in the United States and Europe, red means falling prices.

White wedding dresses in the West are a more recent tradition than many people think. For centuries, brides wore their best dress, whatever its colour. The fashion for white usually goes back to Queen Victoria of Britain, who wore a white dress at her wedding in 1840. Pictures of her dress spread far, and white gradually became the expected colour. Today, many brides in China wear both: a white dress for pictures and part of the ceremony, and a red dress for the traditional rituals.

Some colour associations seem to be shared across many cultures. Studies comparing dozens of countries have found that red is often associated with strong emotions such as love and anger, and that bright colours are often connected with being happy. Researchers suggest that some associations may have natural origins: red is the colour of blood and of a face flushed with anger, while dark colours are like night, when humans were most vulnerable.

Even the number of colour words varies between languages. Some languages have only a few basic colour terms; others, like Russian, have separate basic words for light blue and dark blue. Classical Chinese used the word qing for a range of colours that English speakers would call green, blue and even black. Researchers have found that having separate words can make people slightly faster at distinguishing shades, suggesting that language affects, in small ways, how we perceive the world.

For businesses, these differences matter. A company that chooses the wrong colour for a product or logo in a foreign market risks sending the wrong message. Understanding what colours mean is one small but revealing part of understanding another culture.`,
      names: [
        "Chinese",
        "Western",
        "China",
        "Spring",
        "Festival",
        "Valentine",
        "United",
        "States",
        "Europe",
        "West",
        "Queen",
        "Victoria",
        "Britain",
        "Russian",
        "Classical",
        "English",
      ],
      glossed: [
        "bride",
        "brides",
        "mourning",
        "funerals",
        "symbolism",
        "lanterns",
        "envelopes",
        "investor",
        "ceremony",
        "rituals",
        "associations",
        "associated",
        "flushed",
        "qing",
        "distinguishing",
        "shades",
        "perceive",
        "logo",
        "purple",
        "royalty",
      ],
      questions: [
        [
          ["What does white traditionally mean in China?", "在中国，白色传统上代表什么？"],
          ["Mourning", "哀悼"],
          [
            ["Good fortune", "好运"],
            ["Love", "爱情"],
          ],
          ['"In China, white has long been the colour of mourning, worn at funerals."', "在中国，白色长期以来是哀悼的颜色，在葬礼上穿。"],
        ],
        [
          ["Who made white wedding dresses fashionable in the West?", "谁让白色婚纱在西方流行起来？"],
          ["Queen Victoria of Britain", "英国维多利亚女王"],
          [
            ["Chinese brides", "中国新娘"],
            ["International investors", "国际投资者"],
          ],
          [
            '"The fashion for white usually goes back to Queen Victoria of Britain, who wore a white dress at her wedding in 1840."',
            "穿白色的风尚通常追溯到英国维多利亚女王，她在 1840 年的婚礼上穿了白色礼服。",
          ],
        ],
        [
          ["What did researchers find about separate colour words?", "研究人员对分开的颜色词有什么发现？"],
          ["They can make people slightly faster at telling shades apart", "它们能让人稍快地分辨深浅"],
          [
            ["They make people see fewer colours", "它们让人看到的颜色更少"],
            ["They have no effect at all", "它们没有任何作用"],
          ],
          ['"Having separate words can make people slightly faster at distinguishing shades."', "有分开的词能让人稍快地分辨颜色深浅。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-meaning-of-a-gift",
      title: ["The meaning of a gift", "礼物的含义"],
      body: `Every culture gives gifts, but the rules for giving them differ a great deal. A clock, a common present in many Western countries, is considered a gift that brings bad luck in China, because the phrase "to give a clock" sounds like the phrase for attending a funeral. In Japan, gifts are often wrapped with great care, and the wrapping can matter as much as what is inside. In parts of the Middle East, praising something that belongs to someone too much may lead the owner to offer it to you as a gift, which can be awkward for a visitor who did not intend to ask.

Anthropologists have long been interested in gifts because they reveal how relationships work. In 1925, the French scholar Marcel Mauss published a famous essay, The Gift, in which he argued that gifts are never really free. A gift creates an obligation: the person who receives it is expected to accept it and, later, to give something in return. Through this cycle of giving, receiving and returning, people build and maintain relationships. Refusing a gift, or failing to return one, can damage a relationship or even be taken as an insult.

In China, these ideas are reflected in the concept of renqing, a network of favours and obligations that connects family members, friends and colleagues. Gifts at weddings, during the Spring Festival and on visits to relatives are carefully considered, and many families keep records of who gave what, so that they can return an appropriate amount later.

Some experts have argued that gifts are wasteful. In a famous paper, Joel Waldfogel estimated that people value the presents they receive at much less than the price paid for them, because the person giving does not know exactly what the person receiving wants. Money, he suggested, would be more efficient. But most people feel that giving cash can seem cold, which is why gift cards and carefully chosen presents remain popular. A gift, it seems, matters not only for what it is but for the thought and effort it shows.

Customs also change. Online shopping has made it easier to send gifts across great distances, and digital red envelopes, sent through phone apps, have become very popular in China, especially during the Spring Festival.

For visitors to a new country, learning the rules of gift-giving is a small but important part of understanding the culture. A gift chosen with care, given and received in the expected way, can say a great deal without a single word.`,
      names: [
        "Western",
        "China",
        "Japan",
        "Middle",
        "East",
        "French",
        "Marcel",
        "Mauss",
        "Gift",
        "Spring",
        "Festival",
        "New",
        "Year",
        "Joel",
        "Waldfogel",
      ],
      glossed: [
        "anthropologists",
        "scholar",
        "obligation",
        "obligations",
        "insult",
        "renqing",
        "favours",
        "colleagues",
        "envelopes",
        "gift-giving",
        "digital",
      ],
      questions: [
        [
          ["Why is a clock an unlucky gift in China?", "为什么在中国钟是不吉利的礼物？"],
          ['"To give a clock" sounds like attending a funeral', '"送钟"听起来像"送终"'],
          [
            ["Clocks are too expensive", "钟太贵了"],
            ["Clocks are made in other countries", "钟是外国制造的"],
          ],
          ["\"The phrase 'to give a clock' sounds like the phrase for attending a funeral.\"", '"送钟"这个说法听起来像参加葬礼的"送终"。'],
        ],
        [
          ["What did Marcel Mauss argue about gifts?", "马塞尔·莫斯对礼物有什么观点？"],
          ["A gift creates an obligation to give something back", "礼物会产生回礼的义务"],
          [
            ["Gifts should always be money", "礼物应该总是钱"],
            ["Gifts are only for children", "礼物只给孩子"],
          ],
          [
            '"A gift creates an obligation: the person who receives it is expected to accept it and, later, to give something in return."',
            "礼物会产生义务：收礼的人应该接受，并在以后回赠。",
          ],
        ],
        [
          ["Why do people still prefer chosen presents to cash?", "为什么人们仍然更喜欢精心挑选的礼物而不是现金？"],
          ["A gift shows thought and effort", "礼物体现了心意和努力"],
          [
            ["Cash is not allowed as a gift", "现金不能当礼物"],
            ["Presents are always cheaper", "礼物总是更便宜"],
          ],
          [
            '"A gift, it seems, matters not only for what it is but for the thought and effort it shows."',
            "看来，礼物的价值不仅在于它本身，还在于它所体现的心意和努力。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-first-writing",
      title: ["The first writing", "最早的文字"],
      body: `Humans have been speaking for many thousands of years, but writing is a much more recent invention. As far as we know, it was invented in only a few places: in Mesopotamia, in what is now Iraq, around 3200 BC; in Egypt at about the same time; in China by around 1200 BC; and in Central America by around 600 BC. Every writing system used in the world today is descended from one of these.

The earliest writing in Mesopotamia was not used for poetry or history. It was used for accounting. Leaders in the growing cities needed to record how much grain, beer and livestock had been received and given out. At first they used small clay tokens to represent goods; later they made marks in clay tablets with a reed. Over centuries, these marks developed into a script called cuneiform, from the Latin word for "wedge", because of the shape of its marks.

The earliest Chinese writing that survives is found on oracle bones from the late Shang dynasty. Kings asked questions of their ancestors about harvests, weather, wars and illness, and diviners carved the questions onto the shoulder bones of cattle or the shells of turtles. They then applied heat until the bone cracked, and read the answer in the cracks. Many of the characters on these bones can still be recognised as the ancestors of modern Chinese characters, which makes Chinese one of the oldest writing systems still in use.

Early writing systems had to solve a basic problem: how to represent spoken language with marks. Most began with pictures of objects. But pictures alone cannot easily express abstract ideas, grammar or names. Writers solved this by using the "rebus" principle, in which a picture stands for the sound of a word rather than its meaning. Over time, many systems combined signs for meaning with signs for sound. Chinese characters still often contain both a part that suggests the meaning and a part that suggests the pronunciation.

The alphabet, in which each sign represents a single sound, developed later, around 1800 BC, among people who spoke a Semitic language and had contact with Egyptian writing. Through the Phoenicians, a trading people of the eastern Mediterranean, it spread to the Greeks, who added letters for vowels, and then to the Romans. The letters you are reading now are its descendants.

Writing changed human history. It allowed laws to be fixed, knowledge to be kept and passed on across generations, and empires to be governed across great distances. It is no exaggeration to say that history itself, as opposed to prehistory, begins with writing.`,
      names: [
        "Mesopotamia",
        "Iraq",
        "BC",
        "Egypt",
        "China",
        "Central",
        "America",
        "Latin",
        "Epic",
        "Gilgamesh",
        "Chinese",
        "Shang",
        "Semitic",
        "Egyptian",
        "Phoenicians",
        "Mediterranean",
        "Greeks",
        "Romans",
      ],
      glossed: [
        "shells",
        "cracked",
        "cracks",
        "descended",
        "accounting",
        "livestock",
        "clay",
        "tokens",
        "tablets",
        "reed",
        "script",
        "cuneiform",
        "wedge",
        "oracle",
        "dynasty",
        "ancestors",
        "harvests",
        "diviners",
        "cattle",
        "turtles",
        "abstract",
        "rebus",
        "pronunciation",
        "alphabet",
        "vowels",
        "descendants",
        "exaggeration",
        "prehistory",
      ],
      questions: [
        [
          ["What was the earliest writing in Mesopotamia used for?", "美索不达米亚最早的文字用来做什么？"],
          ["Recording goods such as grain and livestock", "记录粮食、牲畜等物品"],
          [
            ["Writing poems", "写诗"],
            ["Telling stories to children", "给孩子讲故事"],
          ],
          [
            '"It was used for accounting. Leaders ... needed to record how much grain, beer and livestock had been received and given out."',
            "它用于记账，官员需要记录收到和发出了多少粮食、啤酒和牲畜。",
          ],
        ],
        [
          ["How were oracle bones used?", "甲骨是怎样使用的？"],
          ["Questions were carved on them and heated until they cracked", "把问题刻在上面，加热直到裂开"],
          [
            ["They were used as money", "它们被当作钱用"],
            ["They were buried with kings as food", "它们作为食物和国王一起埋葬"],
          ],
          [
            '"Diviners carved the questions onto the shoulder bones of cattle ... They then applied heat until the bone cracked, and read the answer in the cracks."',
            "占卜者把问题刻在牛肩胛骨上，然后加热直到骨头裂开，从裂纹中读出答案。",
          ],
        ],
        [
          ["What did the Greeks add to the alphabet?", "希腊人给字母表增加了什么？"],
          ["Letters for vowels", "元音字母"],
          [
            ["Pictures of animals", "动物图画"],
            ["Chinese characters", "汉字"],
          ],
          ['"It spread to the Greeks, who added letters for vowels."', "它传到希腊人那里，希腊人增加了元音字母。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-games-of-olympia",
      title: ["The games of Olympia", "奥林匹亚的运动会"],
      body: `Every four years, athletes from more than two hundred countries meet at the Olympic Games. The modern Games are just over a century old, but their name and their idea come from a festival that took place in ancient Greece for more than a thousand years.

According to tradition, the first Olympic Games were held in 776 BC at Olympia, a religious site in the south of Greece dedicated to Zeus, the king of the Greek gods. At first, there was only one event: a running race of about one hundred and ninety metres, the length of the stadium. Over time, other events were added, including longer races, wrestling, boxing, horse and chariot races, and the pentathlon, which combined running, jumping, wrestling and throwing the discus and the javelin.

The ancient Games were very different from the modern ones. Only free men who spoke Greek could compete, and they competed naked. Married women were not allowed to watch. Winners did not receive gold medals; they were given a crown made of olive leaves. But they returned home as heroes. Their cities might build statues of them, write poems in their honour and give them free meals for the rest of their lives.

The Games were also a religious festival. Animals were sacrificed to Zeus, and the great temple at Olympia contained a huge statue of the god, made of gold and ivory, which was considered one of the Seven Wonders of the Ancient World. During the Games, a sacred truce was announced, so that athletes and visitors could travel in safety to Olympia even when Greek cities were at war with one another.

The ancient Games continued after Greece came under Roman control, but they eventually ended, probably at the end of the fourth century AD, when the Roman emperor Theodosius the First banned pagan festivals.

Interest in the Games returned in the nineteenth century, when archaeologists began to dig at Olympia. A French educator, Pierre de Coubertin, was inspired by the ancient example and by the role of sport in British schools. He believed that international sport could promote peace and understanding between nations. Largely through his efforts, the first modern Olympic Games were held in Athens in 1896, with athletes from fourteen countries.

Some traditions of the modern Games are newer than people think. The Olympic flame was first lit at the Games in Amsterdam in 1928, and the torch relay from Olympia began in 1936. Yet the central idea, that people from rival communities can come together to compete peacefully, connects the athletes of today with those who ran in the stadium at Olympia nearly three thousand years ago.`,
      names: [
        "Olympic",
        "Olympia",
        "Greece",
        "BC",
        "Zeus",
        "Greek",
        "Seven",
        "Wonders",
        "Ancient",
        "World",
        "Roman",
        "AD",
        "Theodosius",
        "First",
        "French",
        "Pierre",
        "de",
        "Coubertin",
        "British",
        "Athens",
        "Amsterdam",
      ],
      glossed: [
        "flame",
        "lit",
        "athletes",
        "ancient",
        "dedicated",
        "stadium",
        "wrestling",
        "boxing",
        "chariot",
        "pentathlon",
        "discus",
        "javelin",
        "naked",
        "medals",
        "crown",
        "olive",
        "statues",
        "statue",
        "honour",
        "sacrificed",
        "temple",
        "ivory",
        "sacred",
        "truce",
        "emperor",
        "pagan",
        "archaeologists",
        "educator",
        "promote",
        "torch",
        "relay",
        "rival",
        "peacefully",
      ],
      questions: [
        [
          ["What was the only event at the first Olympic Games?", "第一届奥运会唯一的项目是什么？"],
          ["A running race the length of the stadium", "一场跑完体育场全长的赛跑"],
          [
            ["Wrestling", "摔跤"],
            ["Chariot racing", "战车比赛"],
          ],
          [
            '"At first, there was only one event: a running race of about one hundred and ninety metres, the length of the stadium."',
            "起初只有一个项目：约一百九十米的赛跑，也就是体育场的长度。",
          ],
        ],
        [
          ["What did winners of the ancient Games receive?", "古代奥运会的获胜者得到什么？"],
          ["A crown of olive leaves", "一顶橄榄叶编成的花冠"],
          [
            ["A gold medal", "一枚金牌"],
            ["A large amount of money", "一大笔钱"],
          ],
          [
            '"Winners did not receive gold medals; they were given a crown made of olive leaves."',
            "获胜者没有金牌，而是得到一顶橄榄叶编成的花冠。",
          ],
        ],
        [
          ["What did Pierre de Coubertin believe?", "皮埃尔·德·顾拜旦相信什么？"],
          ["International sport could promote peace between nations", "国际体育能促进各国之间的和平"],
          [
            ["Only Greeks should compete", "只有希腊人应该参赛"],
            ["Sport should be banned in schools", "学校应该禁止体育"],
          ],
          [
            '"He believed that international sport could promote peace and understanding between nations."',
            "他相信国际体育能够促进各国之间的和平与理解。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-eating-with-sticks",
      title: ["Eating with sticks", "用筷子吃饭"],
      body: `About a fifth of the people of the world eat with chopsticks every day. In China, Japan, Korea and Vietnam, these two simple sticks are much more than tools. They carry history, customs and ideas about how people should behave at the table.

Chopsticks were first used in China at least three thousand years ago. The oldest known examples, made of bronze, were found at the ruins of Yin, a capital of the Shang dynasty. At first they were probably used for cooking, to reach into pots of boiling water or oil, rather than for eating. Over many centuries, they became the main tool for eating, especially as rice and noodles became important foods and as food was increasingly cut into small pieces before cooking, which saved fuel.

From China, chopsticks spread to neighbouring countries, and each culture developed its own style. Chinese chopsticks are usually long, with blunt ends, suited to reaching dishes in the middle of a shared table. Japanese chopsticks are shorter and often pointed, which makes them good for removing bones from fish. In Korea, chopsticks are often made of metal and are flat, and they are used together with a spoon, which is used for rice and soup. In Vietnam, long chopsticks are used for cooking as well as eating.

Each country also has its rules of good manners. In several of these cultures, it is considered rude to stick chopsticks upright into a bowl of rice, because this resembles the incense sticks offered to the dead at funerals. Passing food from one pair of chopsticks to another is also avoided in Japan, because it recalls a funeral ceremony in which family members pass the bones of the dead. It is also bad manners to point at people with chopsticks, wave them in the air or use them to pull dishes nearer.

Chopsticks have also become part of discussions about the environment. Disposable wooden chopsticks are convenient and hygienic, but billions are used and thrown away every year, using large amounts of wood. Some governments and other groups have encouraged people to carry their own reusable pairs.

Using chopsticks well takes practice. Children usually learn at home, often with special training chopsticks joined at the top. For visitors, learning to use them is often one of the first steps in learning about a culture, and making an effort is usually appreciated, even if the food falls back into the bowl.

Like many everyday objects, chopsticks show how practical tools become part of identity. A pair of sticks, carefully used, connects a family meal today with thousands of years of tradition.`,
      names: ["China", "Japan", "Korea", "Vietnam", "Yin", "Shang", "Chinese", "Japanese"],
      glossed: [
        "chopsticks",
        "bronze",
        "ruins",
        "dynasty",
        "noodles",
        "increasingly",
        "fuel",
        "neighbouring",
        "blunt",
        "pointed",
        "upright",
        "resembles",
        "incense",
        "funerals",
        "funeral",
        "ceremony",
        "disposable",
        "hygienic",
        "reusable",
        "appreciated",
      ],
      questions: [
        [
          ["What were chopsticks probably used for at first?", "筷子起初可能用来做什么？"],
          ["For cooking, to reach into pots", "用来做饭，伸进锅里取东西"],
          [
            ["For writing", "用来写字"],
            ["For playing music", "用来演奏音乐"],
          ],
          [
            '"At first they were probably used for cooking, to reach into pots of boiling water or oil, rather than for eating."',
            "起初它们可能用于烹饪，伸进滚水或油锅中，而不是用来吃饭。",
          ],
        ],
        [
          ["Why is it rude to stick chopsticks upright into rice?", "为什么把筷子竖插在米饭里不礼貌？"],
          ["It looks like incense offered to the dead", "它看起来像供奉死者的香"],
          [
            ["It breaks the chopsticks", "会把筷子弄断"],
            ["It makes the rice cold", "会让米饭变凉"],
          ],
          ['"This resembles the incense sticks offered to the dead at funerals."', "这像葬礼上供奉死者的香。"],
        ],
        [
          ["What problem do disposable chopsticks cause?", "一次性筷子带来什么问题？"],
          ["Billions are thrown away, using large amounts of wood", "数十亿双被扔掉，耗费大量木材"],
          [
            ["They make food taste bad", "让食物变难吃"],
            ["They are too expensive", "它们太贵"],
          ],
          ['"Billions are used and thrown away every year, using large amounts of wood."', "每年有数十亿双被使用后扔掉，耗费大量木材。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-calendar-we-use",
      title: ["The calendar we use", "我们使用的历法"],
      body: `Most of the world today uses the same calendar to count days, months and years. But every calendar is a human invention, a compromise between the movements of the sun and the moon and the needs of religion, government and daily life. The calendar most people use today has a long and interesting history.

The basic problem is that nature does not divide neatly. A year, the time the Earth takes to go around the sun, is about 365 days and six hours. A month based on the moon is about twenty-nine and a half days. Twelve lunar months make about 354 days, eleven days short of a year. Calendars based only on the moon, such as the Islamic calendar, therefore move through the seasons over time. Many other calendars, including the traditional Chinese calendar, combine the two: they follow the moon but add an extra month about every three years to keep up with the sun.

The calendar used in most countries today began in ancient Rome. By the first century BC, the Roman calendar had become confused, and the months had moved months away from their seasons. In 46 BC, Julius Caesar introduced a new calendar, based on advice from astronomers, with 365 days and an extra day every fourth year. This Julian calendar was a great improvement, but it was still slightly too long, by about eleven minutes a year. Over the centuries, these minutes added up. By the sixteenth century, the calendar was ten days out of step with the sun, which affected the date of Easter.

In 1582, Pope Gregory the Thirteenth introduced a reform. To correct the error, ten days were simply removed: in Catholic countries, Thursday, 4 October 1582 was followed by Friday, 15 October. To prevent the problem from returning, the rule for leap years was changed: years that end in hundreds would be leap years only if they could be divided by four hundred.

Not everyone accepted the change at once. Many Protestant countries refused at first to follow a reform made by the Pope. Britain and its colonies did not change until 1752, when eleven days were removed. Russia changed only after the revolution of 1917, which is why the "October Revolution" took place in November by the new calendar. China officially adopted the Gregorian calendar in 1912, though the traditional calendar is still used for festivals such as the Spring Festival.

Today, the Gregorian calendar is used for international business, travel and science, while many communities continue to use religious and traditional calendars alongside it. Each calendar is a record of how a culture has tried to bring order to time.`,
      names: [
        "Earth",
        "Islamic",
        "Chinese",
        "Rome",
        "BC",
        "Roman",
        "Julius",
        "Caesar",
        "Julian",
        "Easter",
        "Pope",
        "Gregory",
        "Thirteenth",
        "Catholic",
        "Thursday",
        "October",
        "Friday",
        "Protestant",
        "Britain",
        "Russia",
        "November",
        "China",
        "Gregorian",
        "Spring",
        "Festival",
      ],
      glossed: [
        "calendar",
        "calendars",
        "sunrise",
        "compromise",
        "neatly",
        "lunar",
        "seasons",
        "ancient",
        "astronomers",
        "reform",
        "leap",
        "colonies",
        "reportedly",
        "protested",
        "shortened",
        "revolution",
        "officially",
        "adopted",
        "festivals",
        "alongside",
      ],
      questions: [
        [
          ["Why do calendars based only on the moon move through the seasons?", "为什么纯阴历会在季节中移动？"],
          ["Twelve lunar months are about eleven days shorter than a year", "十二个阴历月比一年短约十一天"],
          [
            ["The moon moves faster in winter", "月亮冬天走得更快"],
            ["They have too many months", "它们的月份太多"],
          ],
          ['"Twelve lunar months make about 354 days, eleven days short of a year."', "十二个阴历月约 354 天，比一年少十一天。"],
        ],
        [
          ["What was wrong with the Julian calendar?", "儒略历有什么问题？"],
          ["It was about eleven minutes a year too long", "它每年长了约十一分钟"],
          [
            ["It had no leap years", "它没有闰年"],
            ["It was based only on the moon", "它只以月亮为依据"],
          ],
          ['"It was still slightly too long, by about eleven minutes a year."', "它还是稍微长了一点，每年长约十一分钟。"],
        ],
        [
          ["Why did the October Revolution take place in November?", "为什么十月革命发生在十一月？"],
          ["Russia still used the old calendar in 1917", "1917 年俄国仍使用旧历"],
          [
            ["The revolution lasted two months", "革命持续了两个月"],
            ["November was called October in Russia", "俄国把十一月叫作十月"],
          ],
          [
            "\"Russia changed only after the revolution of 1917, which is why the 'October Revolution' took place in November by the new calendar.\"",
            '俄国在 1917 年革命后才改历，所以按新历"十月革命"发生在十一月。',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-festivals-of-light",
      title: ["Festivals of light", "光的节日"],
      body: `In many cultures, the darkest time of the year, or an important moment in the religious calendar, is celebrated with a festival of light. Lamps, candles, lanterns and fireworks fill the night, and families gather to eat, give gifts and celebrate. Although these festivals come from very different traditions, they share a strong image: light overcoming darkness.

Diwali, celebrated by hundreds of millions of Hindus, Sikhs and Jains in India and around the world, is one of the largest. It usually falls in October or November and goes on for several days. For many Hindus, it celebrates the return of the god Rama to his kingdom after defeating the demon king Ravana, and people lit lamps to welcome him home. Today, families clean and decorate their homes, place small clay oil lamps called diyas in windows and doorways, make patterns of colourful powder on the ground, share sweets and set off fireworks.

Hanukkah, the Jewish festival of lights, continues for eight days in December. It remembers the rededication of the Temple in Jerusalem in the second century BC. According to tradition, there was only enough pure oil to keep the temple lamp burning for one day, but it burned for eight. Families light a special candleholder, adding one candle each night until all eight are burning, and eat foods fried in oil, such as potato pancakes and doughnuts.

In China, the Lantern Festival takes place on the fifteenth day of the first month of the lunar calendar, at the end of the Spring Festival celebrations. People hang colourful lanterns, many with riddles written on them for visitors to solve, and eat sweet rice balls called yuanxiao or tangyuan, whose round shape represents family unity.

In Thailand, during the festival of Loy Krathong, people float small decorated baskets with candles on rivers and lakes, to thank the water goddess and let go of bad luck. In Sweden, on 13 December, the festival of Saint Lucia is celebrated with processions of children in white, led by a girl wearing a crown of candles, bringing light to the darkest part of the Scandinavian winter.

Why are festivals of light so widespread? Before electricity, the long nights of winter were dark, cold and sometimes dangerous, and fire was precious. Light became a symbol of life, hope, knowledge and goodness. Lighting lamps together is also a simple way to bring a community together.

Today, many cities celebrate the festivals of other communities, and people of different backgrounds join in. A festival of light can be a reminder that, whatever our beliefs, we share the same hope that the darkness will pass.`,
      names: [
        "Diwali",
        "Hindus",
        "Sikhs",
        "Jains",
        "India",
        "October",
        "November",
        "Rama",
        "Ravana",
        "Indian",
        "Hanukkah",
        "Jewish",
        "December",
        "Temple",
        "Jerusalem",
        "BC",
        "China",
        "Lantern",
        "Festival",
        "Spring",
        "Thailand",
        "Loy",
        "Krathong",
        "Sweden",
        "Saint",
        "Lucia",
        "Scandinavian",
      ],
      glossed: [
        "darkness",
        "lit",
        "lighting",
        "sweets",
        "float",
        "goodness",
        "candles",
        "lanterns",
        "fireworks",
        "overcoming",
        "demon",
        "clay",
        "diyas",
        "doorways",
        "powder",
        "pollution",
        "restrictions",
        "rededication",
        "temple",
        "candleholder",
        "fried",
        "pancakes",
        "doughnuts",
        "lunar",
        "calendar",
        "riddles",
        "yuanxiao",
        "tangyuan",
        "unity",
        "goddess",
        "processions",
        "crown",
        "widespread",
        "precious",
        "symbol",
      ],
      questions: [
        [
          ["What does Diwali celebrate for many Hindus?", "对许多印度教徒来说，排灯节庆祝什么？"],
          ["The return of the god Rama to his kingdom", "罗摩神回到他的王国"],
          [
            ["The end of the harvest", "收获季的结束"],
            ["The new year in China", "中国的新年"],
          ],
          [
            '"It celebrates the return of the god Rama to his kingdom after defeating the demon king Ravana."',
            "它庆祝罗摩神打败魔王罗波那后回到自己的王国。",
          ],
        ],
        [
          ["Why does Hanukkah last eight days?", "光明节为什么持续八天？"],
          ["Oil for one day burned for eight days", "只够一天的油烧了八天"],
          [
            ["The temple took eight days to build", "神殿用了八天建成"],
            ["There are eight Jewish gods", "犹太人有八位神"],
          ],
          [
            '"There was only enough pure oil to keep the temple lamp burning for one day, but it burned for eight."',
            "纯油只够神殿的灯烧一天，却烧了八天。",
          ],
        ],
        [
          ["Why did light become a symbol of hope?", "光为什么成为希望的象征？"],
          ["Before electricity, winter nights were dark and dangerous", "在有电之前，冬夜黑暗而危险"],
          [
            ["Lamps were very cheap", "灯很便宜"],
            ["People were afraid of the sun", "人们害怕太阳"],
          ],
          [
            '"Before electricity, the long nights of winter were dark, cold and sometimes dangerous, and fire was precious."',
            "在有电之前，冬天漫长的夜晚黑暗、寒冷，有时还很危险，火很珍贵。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-culture-how-we-say-hello",
      title: ["How we say hello", "我们怎样打招呼"],
      body: `Every culture has ways of greeting people, and most of them involve more than words. A handshake, a bow, a kiss on the cheek or a hand on the heart can say a great deal about respect, how close people are and social position. For visitors and people who work across cultures, understanding these customs can prevent embarrassing mistakes.

The handshake is common in many parts of the world today, especially in business. Its origins are uncertain. One popular explanation is that it began as a way of showing that neither person was holding a weapon, but there is little evidence for this. Images of people shaking hands appear in ancient Greek art, where they often symbolise agreement or friendship. How people shake hands also varies. In some countries, a firm handshake is seen as a sign of confidence; in others, a gentle handshake is more polite, and a strong grip may seem aggressive.

In Japan, bowing is the traditional greeting. The depth of the bow shows the level of respect: a slight bow for a colleague or friend, a deeper bow for a senior person or to apologise. People who bow to each other often adjust their bows to match. In Thailand, people greet each other with the wai, putting the palms together near the chest or face and bowing the head slightly; the higher the hands, the greater the respect. In India and Nepal, a similar gesture is used with the word namaste.

In much of southern Europe and Latin America, friends and family often greet each other with kisses on the cheek. The number varies by country and even by region. In parts of France, people exchange two kisses, in other parts three or even four. In Britain and the United States, kissing on the cheek is less common and usually reserved for close friends.

Some greetings reflect particular beliefs. In many Muslim communities, men and women who are not family may avoid touching, so a hand on the heart can replace a handshake. Among the Maori of New Zealand, the hongi, in which two people press their noses and foreheads together, represents the sharing of the breath of life.

Greetings also change over time. During the Covid pandemic, many people stopped shaking hands to avoid spreading the virus and instead touched elbows or waved.

When in doubt, a good rule is to watch what others do and follow their lead. Most people are forgiving when visitors make an effort, even if they get the details wrong. What matters most is the message that every greeting carries: I see you, and I respect you.`,
      names: [
        "Greek",
        "Japan",
        "Thailand",
        "India",
        "Nepal",
        "Europe",
        "Latin",
        "America",
        "France",
        "Netherlands",
        "Britain",
        "United",
        "States",
        "Muslim",
        "Maori",
        "New",
        "Zealand",
        "Covid",
      ],
      glossed: [
        "greeting",
        "greetings",
        "handshake",
        "bow",
        "bows",
        "bowing",
        "cheek",
        "embarrassing",
        "origins",
        "weapon",
        "ancient",
        "symbolise",
        "firm",
        "gentle",
        "grip",
        "aggressive",
        "slight",
        "senior",
        "apologise",
        "adjust",
        "wai",
        "palms",
        "chest",
        "gesture",
        "namaste",
        "reserved",
        "hongi",
        "noses",
        "foreheads",
        "breath",
        "pandemic",
        "virus",
        "elbows",
        "forgiving",
      ],
      questions: [
        [
          ["What does the depth of a bow show in Japan?", "在日本，鞠躬的深浅表示什么？"],
          ["The level of respect", "尊敬的程度"],
          [
            ["How old the person is", "对方的年龄"],
            ["How tired the person is", "对方有多累"],
          ],
          ['"The depth of the bow shows the level of respect."', "鞠躬的深浅表示尊敬的程度。"],
        ],
        [
          ["Why might a hand on the heart replace a handshake in some Muslim communities?", "在一些穆斯林社区，为什么手放胸前会代替握手？"],
          ["Men and women who are not family may avoid touching", "非亲属的男女可能避免身体接触"],
          [
            ["Handshakes are against the law", "握手是违法的"],
            ["Their hands are always busy", "他们的手总是没空"],
          ],
          [
            '"Men and women who are not family may avoid touching, so a hand on the heart can replace a handshake."',
            "非亲属的男女可能避免接触，所以手放胸前可以代替握手。",
          ],
        ],
        [
          ["What does the writer advise when you are not sure how to greet someone?", "不确定怎样打招呼时，作者建议怎么做？"],
          ["Watch what others do and follow their lead", "看别人怎么做，跟着做"],
          [
            ["Always shake hands firmly", "总是用力握手"],
            ["Avoid greeting anyone", "不和任何人打招呼"],
          ],
          ['"A good rule is to watch what others do and follow their lead."', "一个好办法是看别人怎么做，跟着做。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-instrument-that-plays-soft-and-loud",
      title: ["The instrument that plays soft and loud", "能弹奏强弱的乐器"],
      body: `The piano is one of the most popular musical instruments in the world. It is used in classical concerts, jazz clubs, pop songs and school music rooms. China alone has many millions of piano students. Yet the piano is a relatively recent invention, and its name tells the story of what made it special.

Before the piano, the main keyboard instruments were the organ, the harpsichord and the clavichord. The harpsichord, popular in the sixteenth to eighteenth centuries, produced sound by plucking its strings with small points. It had a bright, clear sound, but it had a serious limitation: a player could not make a note louder or softer by hitting the key harder or more gently. Every note was played at the same volume.

Around 1700, Bartolomeo Cristofori, who made instruments for the rich Medici family in Florence, solved this problem. Instead of plucking the strings, his instrument hit them with small hammers covered in leather. A clever mechanism allowed the hammer to fall back immediately after hitting the string, so that it could vibrate freely. The harder the player hit a key, the louder the note. Cristofori called his invention "gravicembalo col piano e forte", meaning "harpsichord with soft and loud". The name later became "pianoforte" and then simply "piano".

At first, the new instrument developed slowly. But by the late eighteenth century, composers such as Mozart were writing music specially for it, and the piano had begun to replace the harpsichord. In the nineteenth century, the piano became much larger and stronger. Iron frames allowed thicker strings under higher tension, producing a stronger sound that could fill large concert halls. Composers and performers such as Beethoven, Chopin and Liszt wrote music that explored its full range, from the softest whisper to thunderous chords.

The piano also became a symbol of middle class life. In Europe and North America, owning a piano showed that a family had money and culture, and many young people, especially girls, were expected to learn to play. Before radio and recordings, the piano was the main way to hear music at home, and sheet music for popular songs sold in huge numbers.

In the twentieth century, the piano was central to new forms of music, including jazz, blues and rock and roll. Today, cheaper digital pianos are common. Yet traditional acoustic pianos, with their thousands of moving parts, are still prized by professional musicians.

More than three hundred years after Cristofori, the basic idea of his invention remains the same: a player can express feeling through touch, making the music soft or loud.`,
      names: [
        "China",
        "Bartolomeo",
        "Cristofori",
        "Medici",
        "Florence",
        "Mozart",
        "Beethoven",
        "Chopin",
        "Liszt",
        "Europe",
        "North",
        "America",
        "United",
        "States",
        "Germany",
        "Japan",
      ],
      glossed: [
        "musical",
        "pop",
        "classical",
        "concerts",
        "jazz",
        "relatively",
        "keyboard",
        "organ",
        "harpsichord",
        "clavichord",
        "plucking",
        "strings",
        "limitation",
        "gently",
        "volume",
        "employed",
        "hammers",
        "hammer",
        "leather",
        "mechanism",
        "vibrate",
        "freely",
        "gravicembalo",
        "col",
        "piano",
        "e",
        "forte",
        "pianoforte",
        "composers",
        "specially",
        "iron",
        "frames",
        "tension",
        "performers",
        "whisper",
        "thunderous",
        "chords",
        "symbol",
        "recordings",
        "sheet",
        "quantities",
        "blues",
        "digital",
        "electronically",
        "acoustic",
        "prized",
        "professional",
        "musicians",
      ],
      questions: [
        [
          ["What was the main limitation of the harpsichord?", "羽管键琴的主要局限是什么？"],
          ["A player could not make notes louder or softer", "演奏者无法让音变强或变弱"],
          [
            ["It was too loud", "它太响了"],
            ["It had no keys", "它没有琴键"],
          ],
          [
            '"A player could not make a note louder or softer by hitting the key harder or more gently."',
            "演奏者无法通过用力或轻按琴键让音变强或变弱。",
          ],
        ],
        [
          ["How did Cristofori's instrument produce sound?", "克里斯托弗里的乐器怎样发声？"],
          ["Small hammers struck the strings", "小锤敲击琴弦"],
          [
            ["Points plucked the strings", "尖片拨动琴弦"],
            ["Air was blown through pipes", "空气吹过管子"],
          ],
          [
            '"Instead of plucking the strings, his instrument hit them with small hammers covered in leather."',
            "他的乐器不是拨弦，而是用包着皮革的小锤击弦。",
          ],
        ],
        [
          ["What did owning a piano show in the nineteenth century?", "在十九世纪，拥有钢琴说明什么？"],
          ["That a family had money and culture", "家庭有钱又有文化"],
          [
            ["That a family was poor", "家庭很穷"],
            ["That a family worked in a factory", "家庭在工厂工作"],
          ],
          ['"Owning a piano showed that a family had money and culture."', "拥有钢琴说明这个家庭有钱有文化。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-game-of-kings",
      title: ["The game of kings", "王者的游戏"],
      body: `Chess is played by hundreds of millions of people around the world, in parks, cafés, schools and online. It has been called "the game of kings", and for centuries it has been seen as a test of intelligence. Its history stretches across many cultures and more than fifteen hundred years.

Chess almost certainly began in India, around the sixth century. The early game was called chaturanga, a word that described the four parts of an ancient Indian army: infantry, cavalry, elephants and chariots. These became the ancestors of the modern pawns, knights, bishops and rooks. The game spread to Persia, where it was called shatranj, and after the Arab conquest of Persia in the seventh century, it spread across the Islamic world. Arab and Persian players wrote the first books on chess strategy. Similar games developed in East Asia, including xiangqi in China and shogi in Japan.

Chess reached Europe through Spain and Italy around the tenth century. European players gradually changed the pieces to reflect their own society. The elephant became the bishop, and the vizier, an adviser to the king, became the queen. In the early game, the queen was one of the weakest pieces, moving only one square diagonally. Around 1475, probably in Spain, the rules changed dramatically: the queen could now move any distance in any direction, becoming the strongest piece on the board. The bishop also gained more range. The game became much faster and more exciting, and this version, sometimes called "mad queen chess", became the modern game.

Over the following centuries, chess became a serious intellectual pursuit. The first modern international tournament was held in London in 1851. The first official world championship took place in 1886, won by Wilhelm Steinitz. In the twentieth century, chess became a symbol of the competition between the United States and the Soviet Union. In 1972, the American Bobby Fischer defeated the Soviet champion Boris Spassky in Reykjavik.

Chess also became a key challenge for computer scientists, who saw it as a way to test machine intelligence. In 1997, the IBM computer Deep Blue defeated the world champion Garry Kasparov in a match, a moment that shocked many people. Today, chess programs on an ordinary phone can beat any human player. Yet instead of killing the game, computers have helped it grow. Players use them to study and prepare, and online platforms allow anyone to find an opponent at any time.

Many schools teach chess, hoping it will improve concentration and problem solving, although research on these benefits is mixed. Whatever the case, the old game of kings continues to fascinate players of all ages.`,
      names: [
        "India",
        "Indian",
        "Persia",
        "Arab",
        "Persian",
        "Islamic",
        "East",
        "Asia",
        "China",
        "Japan",
        "Europe",
        "Spain",
        "Italy",
        "European",
        "London",
        "Wilhelm",
        "Steinitz",
        "United",
        "States",
        "Soviet",
        "Union",
        "American",
        "Bobby",
        "Fischer",
        "Boris",
        "Spassky",
        "Reykjavik",
        "IBM",
        "Deep",
        "Blue",
        "Garry",
        "Kasparov",
      ],
      glossed: [
        "chess",
        "intelligence",
        "chaturanga",
        "ancient",
        "infantry",
        "cavalry",
        "elephants",
        "elephant",
        "chariots",
        "ancestors",
        "pawns",
        "knights",
        "bishops",
        "bishop",
        "rooks",
        "shatranj",
        "conquest",
        "strategy",
        "xiangqi",
        "shogi",
        "vizier",
        "adviser",
        "diagonally",
        "dramatically",
        "intellectual",
        "pursuit",
        "openings",
        "tournament",
        "official",
        "championship",
        "symbol",
        "champion",
        "platforms",
        "opponent",
        "sharply",
        "pandemic",
        "streaming",
        "drama",
        "concentration",
        "fascinate",
      ],
      questions: [
        [
          ["Where did chess almost certainly begin?", "国际象棋几乎可以肯定起源于哪里？"],
          ["In India", "印度"],
          [
            ["In Spain", "西班牙"],
            ["In China", "中国"],
          ],
          ['"Chess almost certainly began in India, around the sixth century."', "国际象棋几乎可以肯定在六世纪左右起源于印度。"],
        ],
        [
          ["What change around 1475 made the game faster?", "1475 年左右的什么变化让棋局更快？"],
          ["The queen could move any distance in any direction", "王后可以向任何方向走任意距离"],
          [
            ["The king was removed", "国王被拿掉了"],
            ["The board became smaller", "棋盘变小了"],
          ],
          [
            '"The queen could now move any distance in any direction, becoming the strongest piece on the board."',
            "王后从此可以向任何方向走任意距离，成为棋盘上最强的棋子。",
          ],
        ],
        [
          ["How have computers affected chess?", "计算机对国际象棋有什么影响？"],
          ["They have helped the game grow", "它们帮助这项运动发展壮大"],
          [
            ["They have killed the game", "它们毁了这项运动"],
            ["They are not allowed to play", "它们不准下棋"],
          ],
          ['"Yet instead of killing the game, computers have helped it grow."', "然而计算机非但没有毁掉这项运动，反而帮助它发展。"],
        ],
      ],
    }),
    passage({
      id: "b2-culture-the-food-of-the-gods",
      title: ["The food of the gods", "众神的食物"],
      body: `Chocolate is one of the most loved foods in the world. Every year, people eat millions of tons of it, in bars, cakes and drinks. Yet for most of its long history, chocolate was not eaten at all. It was drunk, and it was bitter.

Chocolate comes from the seeds of the cacao tree, which grows in hot, wet regions near the equator. The tree is native to Central and South America. Archaeologists have found traces of cacao in pots in Ecuador more than five thousand years old. The Olmec, Maya and later the Aztec peoples of Mexico and Central America prepared a drink from roasted and ground cacao seeds, mixed with water, chilli and other spices. Among the Aztecs, cacao seeds were so valuable that they were used as money. The scientific name of the tree, Theobroma, means "food of the gods" in Greek.

Spanish explorers encountered chocolate in the early sixteenth century. At first, many found the bitter drink unpleasant, but once it was sweetened with sugar and flavoured with cinnamon or vanilla, it became fashionable among the Spanish upper classes. During the seventeenth century, it spread to France, Italy and England, where chocolate houses became popular meeting places for the wealthy.

For a long time, chocolate remained a luxury. That changed with a series of inventions in the nineteenth century. In 1828, the Dutch chemist Coenraad van Houten developed a press that removed much of the fat, called cocoa butter, from the roasted seeds, leaving a powder that was easier to mix with water. In 1847, the British company Fry produced one of the first solid chocolate bars, by mixing cocoa powder and sugar with melted cocoa butter. In Switzerland, Daniel Peter added milk to create milk chocolate in 1875, and Rodolphe Lindt invented a process called conching, which made chocolate smooth and creamy. Factories made chocolate cheap enough for ordinary people.

Today, most of the cacao in the world is grown not in the Americas but in West Africa, especially Ivory Coast and Ghana, which together produce more than half of the global supply. Many farmers earn very little, and investigations have found children working in dangerous conditions on cacao farms. Cutting down forests for new farms has also caused deforestation. Companies and governments have promised to improve conditions, and some chocolate is now sold with labels showing that farmers received a fair price, but progress has been slow.

The next time you eat a piece of chocolate, remember its long journey: from the drinks of ancient America, through the courts of Europe, to the factories of the modern world and the small farms where it still begins.`,
      names: [
        "Ivory",
        "Coast",
        "Central",
        "South",
        "America",
        "Ecuador",
        "Olmec",
        "Maya",
        "Aztec",
        "Aztecs",
        "Mexico",
        "Theobroma",
        "Greek",
        "Spanish",
        "France",
        "Italy",
        "England",
        "Dutch",
        "Coenraad",
        "van",
        "Houten",
        "British",
        "Fry",
        "Switzerland",
        "Daniel",
        "Peter",
        "Rodolphe",
        "Lindt",
        "Americas",
        "West",
        "Africa",
        "Côte",
        "Ivoire",
        "Ghana",
        "Europe",
      ],
      glossed: [
        "chocolate",
        "tons",
        "bitter",
        "seeds",
        "cacao",
        "equator",
        "native",
        "archaeologists",
        "traces",
        "peoples",
        "roasted",
        "ground",
        "chilli",
        "spices",
        "whipped",
        "foam",
        "ceremonies",
        "valuable",
        "scientific",
        "explorers",
        "encountered",
        "unpleasant",
        "sweetened",
        "flavoured",
        "cinnamon",
        "vanilla",
        "fashionable",
        "wealthy",
        "luxury",
        "chemist",
        "cocoa",
        "powder",
        "solid",
        "melted",
        "conching",
        "creamy",
        "global",
        "investigations",
        "deforestation",
        "labels",
        "threaten",
        "ancient",
        "d",
      ],
      questions: [
        [
          ["How was chocolate used among the Aztecs?", "阿兹特克人怎样使用可可？"],
          ["Cacao seeds were so valuable they were used as money", "可可豆非常珍贵，被当作货币使用"],
          [
            ["It was given only to children", "只给孩子吃"],
            ["It was thrown away", "被扔掉"],
          ],
          [
            '"Among the Aztecs, cacao seeds were so valuable that they were used as money."',
            "在阿兹特克人中，可可豆珍贵到被当作货币使用。",
          ],
        ],
        [
          ["What made chocolate popular in Spain?", "是什么让巧克力在西班牙流行起来？"],
          ["Adding sugar and flavours such as cinnamon", "加入糖和肉桂等调味"],
          [
            ["Adding more chilli", "加更多辣椒"],
            ["Drinking it cold", "冷着喝"],
          ],
          [
            '"Once it was sweetened with sugar and flavoured with cinnamon or vanilla, it became fashionable."',
            "一旦加糖并用肉桂或香草调味，它就流行起来了。",
          ],
        ],
        [
          ["Where is most cacao grown today?", "如今大部分可可在哪里种植？"],
          ["In West Africa", "在西非"],
          [
            ["In Switzerland", "在瑞士"],
            ["In Mexico", "在墨西哥"],
          ],
          [
            '"Today, most of the cacao in the world is grown not in the Americas but in West Africa."',
            "如今世界上大部分可可不是在美洲种植，而是在西非。",
          ],
        ],
      ],
    }),
  ],
};
