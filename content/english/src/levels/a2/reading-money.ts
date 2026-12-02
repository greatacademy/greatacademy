// The reading unit of the A2 theme Shopping and Money: saving, spending, bargains and shops, with too and enough.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-money",
  "a2-words-shops",
  "a2-words-things-we-buy",
  "a2-words-materials",
  "too-and-enough",
  "one-and-ones",
]);

/** readingMoney is the reading unit of the theme Shopping and Money. */
export const readingMoney: ReadingUnitDef = {
  id: "a2-reading-money",
  title: t("Shopping and Money", "购物和钱"),
  passages: [
    passage({
      id: "a2-money-saving-for-a-bike",
      title: ["Saving for a Bike", "攒钱买自行车"],
      body: `Last spring Ben saw a beautiful blue bike in the window of a shop. It cost three hundred dollars. "Can I have it for my birthday?" he asked his parents. "It's too expensive," said Dad. "But you can save for it."

Ben had only forty dollars in his wallet, so he made a plan. Every week his parents gave him five dollars, and he decided to save all of it. He also found small jobs. He washed the cars of the neighbors, walked their dogs and helped Mrs. Green in her garden. Every job paid five or ten dollars.

It wasn't easy. His friends bought candy and comics after school, but Ben didn't. Sometimes he wanted to spend his money, but he looked at a photo of the bike on his wall and said no.

After five months Ben had three hundred and ten dollars. He went back to the shop. The blue bike was still there, and it was on sale for two hundred and fifty! Ben bought it and a new lamp for it. "It's the best thing I have ever bought," he says, "because I paid for it myself."`,
      grammar: ["too-and-enough", "past-simple-irregular"],
      names: ["Ben", "Mrs", "Green"],
      questions: [
        [
          ["How much did the bike cost at first?", "这辆自行车原价多少钱？"],
          ["Three hundred dollars", "三百美元"],
          [
            ["Two hundred and fifty dollars", "二百五十美元"],
            ["Forty dollars", "四十美元"],
          ],
          ['The passage says: "It cost three hundred dollars."', "原价三百美元；二百五十美元是打折后的价格，四十美元是本一开始有的钱。"],
        ],
        [
          ["How did Ben get more money?", "本是怎样挣到更多钱的？"],
          ["He did small jobs for his neighbors", "给邻居做些小活"],
          [
            ["He sold his toys", "卖掉自己的玩具"],
            ["His grandparents gave it to him", "爷爷奶奶给他的"],
          ],
          [
            'The passage says: "He washed the cars of the neighbors, walked their dogs and helped Mrs. Green in her garden."',
            "他给邻居洗车、遛狗、帮忙打理花园，每次能挣五到十美元。",
          ],
        ],
        [
          ["Why was the bike cheaper when Ben went back?", "本回去时自行车为什么便宜了？"],
          ["It was on sale", "正在打折"],
          [
            ["It was broken", "它坏了"],
            ["It was very old", "它很旧了"],
          ],
          ['The passage says: "it was on sale for two hundred and fifty!"', "on sale 表示打折出售。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-coin-collector",
      title: ["The Coin Collector", "收藏硬币的人"],
      body: `My grandpa has collected coins for fifty years. He has more than three thousand coins from a hundred and twenty countries. He keeps them in thick books, and every coin has its own little place.

When I visit him, we look at his coins together. Some are very old. His oldest coin is from China, and it is more than two thousand years old. It is small and brown, and it has Chinese words on it. Some coins are big and heavy, and some are tiny and thin. A few are gold or silver, but most are made of metal that is not expensive.

Grandpa doesn't collect coins because they cost a lot. Most of his coins are cheap. He collects them because every coin tells a story. "Look at this one," he says. "It is from a country that is gone now. You can't find its name on a map."

Last year he gave me my first coins: ten coins from ten different countries. Now I collect coins too. When my friends travel abroad, they bring me coins. I have forty-two now. Grandpa says that is a good start.`,
      grammar: ["present-perfect-with-ever-and-never", "one-and-ones", "comparatives-and-superlatives"],
      names: ["China"],
      questions: [
        [
          ["How long has Grandpa collected coins?", "爷爷收藏硬币多久了？"],
          ["Fifty years", "五十年"],
          [
            ["Ten years", "十年"],
            ["Two thousand years", "两千年"],
          ],
          [
            'The first sentence says: "My grandpa has collected coins for fifty years."',
            "爷爷收藏了五十年；两千年是他最老的那枚硬币的年龄。",
          ],
        ],
        [
          ["Why does Grandpa collect coins?", "爷爷为什么收藏硬币？"],
          ["Every coin tells a story", "每枚硬币都有一个故事"],
          [
            ["They cost a lot", "它们很值钱"],
            ["He wants to be rich", "他想变得富有"],
          ],
          ['The passage says: "He collects them because every coin tells a story."', "他的硬币大多很便宜，他收藏是因为每枚硬币都有故事。"],
        ],
        [
          ["How many coins does the writer have now?", "作者现在有多少枚硬币？"],
          ["Forty-two", "四十二枚"],
          [
            ["Ten", "十枚"],
            ["Three thousand", "三千枚"],
          ],
          ['The writer says: "I have forty-two now."', "爷爷给了作者十枚，现在作者有四十二枚；三千多枚是爷爷的。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-a-bargain-at-the-market",
      title: ["A Bargain at the Market", "在市场捡了个便宜"],
      body: `Every Sunday there is a big market in the old town. You can buy almost anything there: fruit, clothes, old books, old chairs and tables, and even old cameras.

Last Sunday my mother wanted a bag for her work. At the first table she saw a nice brown leather bag. "How much is it?" she asked. "Eighty dollars," said the man. "That's too expensive," said Mom. "I can pay forty." The man laughed. "Seventy," he said. "Fifty," said Mom. In the end she bought it for sixty.

I was surprised. "You can't do that in a shop!" I said. "No," said Mom, "but at a market you can. No one pays the first price here."

Then I found an old camera for twenty dollars. I tried to get a bargain too. "Ten dollars?" I asked quietly. The old woman smiled. "Fifteen, because you're polite."

At home Dad looked at the camera. "This is a very good camera," he said. "In the shops it costs two hundred dollars!" It was the best bargain of the day.`,
      grammar: ["too-and-enough", "past-simple-irregular"],
      questions: [
        [
          ["How much did Mom pay for the bag?", "妈妈花多少钱买了那个包？"],
          ["Sixty dollars", "六十美元"],
          [
            ["Eighty dollars", "八十美元"],
            ["Forty dollars", "四十美元"],
          ],
          ['The passage says: "In the end she bought it for sixty."', "卖家开价八十，妈妈还价四十，最后六十成交。"],
        ],
        [
          ["Why did the old woman give a lower price?", "老太太为什么给了更低的价格？"],
          ["The writer was polite", "作者很有礼貌"],
          [
            ["The camera was broken", "相机坏了"],
            ["Mom asked her", "妈妈请她便宜点"],
          ],
          ['The old woman says: "Fifteen, because you\'re polite."', "因为作者很有礼貌，她以十五美元卖了相机。"],
        ],
        [
          ["What did Dad say about the camera?", "爸爸怎么说这台相机？"],
          ["It costs two hundred dollars in the shops", "在商店里要卖两百美元"],
          [
            ["It is broken", "它坏了"],
            ["It is too old", "它太旧了"],
          ],
          [
            'Dad says: "In the shops it costs two hundred dollars!"',
            "爸爸说这是一台很好的相机，商店里要两百美元，所以是当天最划算的买卖。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-cash-or-card",
      title: ["Cash or Card?", "现金还是卡？"],
      body: `Thirty years ago most people paid for everything with cash. Today more and more people pay with a card or with their phone. Which is better?

Cards and phones are fast and easy. You don't have to carry a heavy wallet full of coins, and you don't have to wait for your change. When you shop online, you have to pay with a card. And if you lose your card, the bank can stop it, but if you lose cash, it is gone.

But cash has good points too. When you pay with cash, you can see your money, and you know how much you have left. Many people spend more when they use a card, because it doesn't feel like real money. Also, some small shops and markets only take cash.

In some countries, like Sweden, almost no one uses cash now. In other countries cash is still very important, most of all for older people.

What about you? Do you use cash, a card or your phone? Many people use all three: a card for big things and cash for small ones.`,
      grammar: ["one-and-ones", "have-to", "comparatives-and-superlatives"],
      names: ["Sweden"],
      questions: [
        [
          ["Why can a card be safer than cash?", "为什么卡可能比现金更安全？"],
          ["The bank can stop a lost card", "丢了卡银行可以冻结"],
          [
            ["Cards are free", "卡是免费的"],
            ["Shops like cards more", "商店更喜欢卡"],
          ],
          [
            'The passage says: "if you lose your card, the bank can stop it, but if you lose cash, it is gone."',
            "卡丢了银行可以停用，现金丢了就没了。",
          ],
        ],
        [
          ["Why do many people spend more with a card?", "为什么很多人用卡花得更多？"],
          ["It doesn't feel like real money", "感觉不像真钱"],
          [
            ["Things are cheaper with a card", "用卡买东西更便宜"],
            ["Banks give them extra money", "银行会多给他们钱"],
          ],
          [
            'The passage says: "Many people spend more when they use a card, because it doesn\'t feel like real money."',
            "because 后面说明原因：用卡付钱感觉不像在花真钱。",
          ],
        ],
        [
          ["How do many people use all three?", "很多人怎样同时使用这三种方式？"],
          ["A card for big things and cash for small ones", "大额用卡，小额用现金"],
          [
            ["Cash online and a card in shops", "网上用现金，商店里用卡"],
            ["Only their phone at home", "在家只用手机"],
          ],
          ['The last sentence says: "a card for big things and cash for small ones."', "small ones 里的 ones 代替 things。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-scarf-that-was-too-short",
      title: ["The Scarf That Was Too Short", "太短的围巾"],
      body: `Last month Anna ordered a red wool scarf from a website. It looked long and warm in the photo, and it was on sale. She was very pleased.

A week later the scarf arrived. Anna opened the envelope and put on the scarf. It was too short! It went around her neck only once. It was also too thin, and the color wasn't red. It was pink.

Anna wrote to the shop:

Hello,
I ordered a red scarf from your website on the third of March. It arrived yesterday, but there is a problem. It is too short and too thin, and it is pink, not red. Can I send it back and get my money back, or can you send me a longer one? I have the receipt.
Thank you,
Anna Ross

Two days later the shop replied. "We're very sorry. We sent you a scarf for a child! We will send you the right one today, and you can keep the small one."

Anna gave the pink scarf to her little sister. It was long enough for her!`,
      grammar: ["too-and-enough", "one-and-ones", "writing-a-message-to-a-shop"],
      names: ["Anna", "Ross"],
      questions: [
        [
          ["What was wrong with the scarf?", "围巾有什么问题？"],
          ["It was too short, too thin and pink", "太短、太薄，而且是粉色的"],
          [
            ["It was too long and too heavy", "太长、太重"],
            ["It was broken", "它坏了"],
          ],
          ['Anna writes: "It is too short and too thin, and it is pink, not red."', "too short、too thin 表示“太短”“太薄”，颜色也不对。"],
        ],
        [
          ["What did the shop say?", "商店怎么说？"],
          ["They sent her a scarf for a child", "他们寄错了，寄了一条儿童围巾"],
          [
            ["Anna was wrong about the color", "安娜把颜色弄错了"],
            ["She couldn't get her money back", "她不能退款"],
          ],
          ['The shop replied: "We sent you a scarf for a child!"', "商店道歉说寄成了儿童围巾，会寄一条对的，小的那条她可以留着。"],
        ],
        [
          ["What did Anna do with the pink scarf?", "安娜怎么处理那条粉色围巾？"],
          ["She gave it to her little sister", "送给了妹妹"],
          [
            ["She sent it back", "寄回去了"],
            ["She wore it to school", "戴着去上学"],
          ],
          [
            'The passage says: "Anna gave the pink scarf to her little sister. It was long enough for her!"',
            "long enough 表示“足够长”：对妹妹来说正合适。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-why-gold-costs-so-much",
      title: ["Why Gold Costs So Much", "黄金为什么这么贵"],
      body: `For thousands of years people have loved gold. Rich people wore gold rings and necklaces, and countries kept gold to show that they were rich. Even today, a small gold ring can cost more than a new phone. Why?

First, there is not much gold in the world. If you put all the gold that people have ever found together, it would fit in a few big houses.

Second, gold is beautiful, and it doesn't change. Many metals become brown and ugly when they are wet, but gold stays yellow and clean for thousands of years. Gold coins from two thousand years ago still look new.

Third, gold is useful. It is soft, so it is easy to make into rings and other things. It is also used in phones and computers.

Finally, people think that gold is safe. When money becomes cheaper, people buy gold. So when times are difficult, the price of gold often goes up.`,
      grammar: ["present-perfect-with-ever-and-never", "comparatives-and-superlatives"],
      questions: [
        [
          ["What is one reason that gold is expensive?", "黄金昂贵的一个原因是什么？"],
          ["There is not much gold in the world", "世界上的黄金不多"],
          [
            ["It is very heavy", "它很重"],
            ["It is easy to find", "它很容易找到"],
          ],
          ['The passage says: "First, there is not much gold in the world."', "文中给出的原因有：数量少、美丽不变、有用、让人觉得安全。"],
        ],
        [
          ["What happens to many metals when they are wet?", "很多金属受潮后会怎样？"],
          ["They become brown and ugly", "变成褐色，很难看"],
          [
            ["They turn into gold", "变成金子"],
            ["They become soft", "变软"],
          ],
          [
            'The passage says: "Many metals become brown and ugly when they are wet, but gold stays yellow and clean."',
            "很多金属受潮会变褐变丑，金子却能保持金黄干净。",
          ],
        ],
        [
          ["When does the price of gold often go up?", "金价常常在什么时候上涨？"],
          ["When times are difficult", "在困难时期"],
          [
            ["In the summer", "在夏天"],
            ["When people find more gold", "人们找到更多金子时"],
          ],
          [
            'The passage says: "So when times are difficult, the price of gold often goes up."',
            "人们认为黄金安全，困难时期会买黄金，所以金价常常上涨。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-lending-money-to-a-friend",
      title: ["Lending Money to a Friend", "借钱给朋友"],
      body: `Last month my friend Leo asked me to lend him fifty dollars. "I need it for a concert ticket," he said. "I'll pay you back next week. I promise."

I wasn't sure. Fifty dollars was a lot of money for me, and I was saving for a new phone. But Leo is my best friend, so I lent it to him.

A week later he didn't say anything about the money. Two weeks later he went to the movies and bought new jeans. I was upset, but I didn't want to argue with him.

My sister said, "You should talk to him. Be calm and polite, but tell him what you feel." So the next day I said, "Leo, do you remember the fifty dollars? I need it for my phone."

Leo went red. "I'm so sorry," he said. "I forgot! I'm not good with money." He gave me twenty dollars that day and the rest a week later.

We are still friends. But now I have a rule: I only lend money that I don't need.`,
      grammar: ["past-simple-irregular", "should-and-must", "verbs-followed-by-to"],
      names: ["Leo"],
      questions: [
        [
          ["Why did Leo want the money?", "利奥为什么要借钱？"],
          ["For a concert ticket", "买音乐会的票"],
          [
            ["For new jeans", "买新牛仔裤"],
            ["For a new phone", "买新手机"],
          ],
          ['Leo says: "I need it for a concert ticket."', "利奥说要买音乐会门票；新手机是作者自己要攒钱买的。"],
        ],
        [
          ["What did the writer's sister say?", "作者的姐姐说了什么？"],
          ["Talk to him calmly and politely", "冷静、有礼貌地跟他谈"],
          [
            ["Forget about the money", "忘了那笔钱吧"],
            ["Tell your parents", "告诉父母"],
          ],
          [
            'The sister says: "You should talk to him. Be calm and polite, but tell him what you feel."',
            "姐姐建议作者冷静而礼貌地说出自己的感受。",
          ],
        ],
        [
          ["What is the writer's rule now?", "作者现在的规矩是什么？"],
          ["Only lend money you don't need", "只借出自己不需要的钱"],
          [
            ["Never lend money to anyone", "从不借钱给任何人"],
            ["Lend money only to your best friend", "只借给最好的朋友"],
          ],
          ['The last sentence says: "I only lend money that I don\'t need."', "作者的规矩是只借出自己用不着的钱。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-shopping-online",
      title: ["Shopping Online", "网上购物"],
      body: `Today you can buy almost anything without leaving your home. You find what you want on a website or an app, click a button and pay with a card, and a few days later someone delivers it to your door.

Shopping online has a lot of good points. It is fast and easy, and you can do it at any time, even at midnight. You can look at the prices in many shops in a few minutes and choose the cheapest one. And there are often discounts and sales online.

But there are problems too. You can't hold the things you buy or try clothes on, so sometimes they are the wrong size or color. Then you have to send them back, and that takes time. Some people buy too much because it is so easy. And some websites take your money and send nothing.

Here is some advice. Buy from websites you know. Read what other customers say. Check the size before you order. And before you click "buy", ask yourself: Do I really need this?`,
      grammar: ["too-and-enough", "one-and-ones", "should-and-must"],
      questions: [
        [
          ["When can you shop online?", "什么时候可以网上购物？"],
          ["At any time", "任何时候"],
          [
            ["Only in the day", "只在白天"],
            ["Only on weekends", "只在周末"],
          ],
          ['The passage says: "you can do it at any time, even at midnight."', "网上购物任何时候都可以，连半夜也行。"],
        ],
        [
          ["Why are things you buy online sometimes wrong?", "为什么网上买的东西有时不合适？"],
          ["You can't hold them or try them on", "你不能拿在手里看，也不能试穿"],
          [
            ["The shops are too slow", "商店太慢"],
            ["They are too cheap", "它们太便宜"],
          ],
          [
            'The passage says: "You can\'t hold the things you buy or try clothes on, so sometimes they are the wrong size or color."',
            "so 前面说明原因：不能拿在手里看、不能试穿。",
          ],
        ],
        [
          ["What is one piece of advice in the passage?", "文中给出的一条建议是什么？"],
          ["Buy from websites you know", "在你熟悉的网站上买"],
          [
            ["Always buy the cheapest one", "总是买最便宜的"],
            ["Buy a lot when there is a sale", "打折时多买点"],
          ],
          [
            'The passage says: "Buy from websites you know."',
            "建议有：在熟悉的网站买、看其他顾客的评价、下单前核对尺码、问自己是否真的需要。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-wrong-change",
      title: ["The Wrong Change", "找错的零钱"],
      body: `Last Sunday, Ben went to the shop on the corner to buy bread and milk for his mother. The total was four dollars and fifty cents. He gave the cashier twenty dollars. She was a young woman who looked very busy. There was a long line of customers behind Ben.

She gave him his change quickly, and he put it in his pocket without looking. On the way home, he counted it. There were twenty-five dollars and fifty cents! She had given him ten dollars too much.

Ben stopped in the street. Ten dollars was a lot of money for him. He could buy a new comic with it, and nobody would know. But then he thought about the cashier. "At the end of the day, she will count the money," he thought. "Maybe she will have to pay for it herself."

He walked back to the shop. When the line was gone, he showed her the money. "I think you gave me too much," he said. The woman looked surprised. Then she checked and smiled. "Thank you so much," she said. "Not everyone would come back."

At home, Ben told his mom the story. She did not say much, but she gave him a big hug. That evening, she cooked his favorite dinner.`,
      names: ["Ben"],
      questions: [
        [
          ["How much change should Ben have received?", "本应该找回多少钱？"],
          ["Fifteen dollars and fifty cents", "十五美元五十美分"],
          [
            ["Twenty-five dollars and fifty cents", "二十五美元五十美分"],
            ["Four dollars and fifty cents", "四美元五十美分"],
          ],
          [
            'He paid twenty dollars for things that cost four dollars and fifty cents, and "she had given him ten dollars too much."',
            "他付二十美元买四美元五十美分的东西，收银员多找了十美元。",
          ],
        ],
        [
          ["What made Ben decide to return the money?", "是什么让本决定把钱还回去？"],
          ["He thought the cashier might have to pay for it herself", "他想到收银员可能得自己赔这笔钱"],
          [
            ["His mother told him to take it back", "他妈妈让他还回去"],
            ["He did not want to buy a comic", "他不想买漫画书"],
          ],
          ['"Maybe she will have to pay for it herself."', "也许她得自己赔这笔钱。"],
        ],
        [
          ["Why did Ben wait before he showed the cashier the money?", "本为什么等了一会儿才把钱给收银员看？"],
          ["He waited until there were no customers in line", "他等到排队的顾客都走了"],
          [
            ["He waited for his mother to come", "他等妈妈来"],
            ["He waited until the shop closed", "他一直等到商店关门"],
          ],
          ['"When the line was gone, he showed her the money."', "等队伍散了，他才把钱拿给她看。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-first-paper-money",
      title: ["The First Paper Money", "最早的纸币"],
      body: `Today, most countries use paper money. But a long time ago, there was no paper money anywhere in the world. People used coins made of metal, or they traded things such as rice or silk.

The first paper money in the world came from China about one thousand years ago, during the Song period. It started in an area in the west of China. People there used heavy metal coins that were not worth very much. To buy something expensive, a person had to carry a huge bag of coins.

So some business people had an idea. A person could leave his coins in a shop, and the shop gave him a paper note. The note said how many coins he had there. It was not heavy, and he could use it to buy things. These notes were called jiaozi. Later, the government started to print the notes itself.

Paper money was very useful, but there was a problem. It is easy to print too much of it. When the government printed too much, the money was worth less and less, and prices went up.

Today, a paper note itself is still not worth much. Its value comes from the trust that people have in it.`,
      names: ["Song"],
      glossed: ["jiaozi"],
      questions: [
        [
          ["Why did people in the west of China need paper money?", "中国西部的人为什么需要纸币？"],
          ["Their metal coins were heavy and not worth much", "他们的金属钱币又重又不值钱"],
          [
            ["They had no metal to make coins", "他们没有金属做钱币"],
            ["The government told them to stop using coins", "政府让他们不再用钱币"],
          ],
          ['"People there used heavy metal coins that were not worth very much."', "那里的人用的是又重又不太值钱的金属钱币。"],
        ],
        [
          ["What did a paper note show at first?", "最早的纸币上写着什么？"],
          ["How many coins a person had left in the shop", "一个人在店里存了多少钱币"],
          [
            ["A picture of the king", "国王的画像"],
            ["The price of rice and silk", "米和丝绸的价格"],
          ],
          ['"The note said how many coins he had there."', "纸上写着他在那里存了多少钱币。"],
        ],
        [
          ["What happened when the government printed too much money?", "政府印钞太多时发生了什么？"],
          ["The money was worth less and prices went up", "钱越来越不值钱，物价上涨"],
          [
            ["People became richer", "人们变得更富有"],
            ["Prices went down", "物价下降"],
          ],
          [
            '"When the government printed too much, the money was worth less and less, and prices went up."',
            "政府印得太多时，钱就越来越不值钱，物价也上涨了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-three-boxes-for-money",
      title: ["Three Boxes for Money", "三个钱盒子"],
      body: `Sam is twelve. Every Saturday, his parents give him ten dollars. He spent it all on the same day. By Monday, his pocket was always empty.

Then he wanted to buy a football. It cost forty dollars. "How can I ever have forty dollars?" he asked his dad.

His dad showed him how to make a budget. A budget is a plan for your money. "Before you spend anything," his dad said, "decide where every dollar will go."

They took three small boxes and wrote a word on each one: Spend, Save and Share. Every Saturday, Sam put five dollars in the Spend box, four dollars in the Save box and one dollar in the Share box. He could use the Spend money for anything he liked. The Save money was for the football. The Share money was for helping other people.

At first it was hard. Sometimes he wanted to take money from the Save box for a snack. But he wrote "football" on a piece of paper and put it on the box. That helped.

After ten weeks, he had forty dollars in the Save box, and he bought the football. He also gave the ten dollars in the Share box to a charity that helps sick children.`,
      names: ["Sam"],
      questions: [
        [
          ["What is a budget, according to the story?", "根据故事，什么是预算？"],
          ["A plan for your money", "对钱的计划"],
          [
            ["A box to keep your money in", "存钱的盒子"],
            ["Money that you give to a charity", "捐给慈善机构的钱"],
          ],
          ['"A budget is a plan for your money."', "预算就是对你的钱的计划。"],
        ],
        [
          ["How much money did Sam put in the Save box every week?", "萨姆每周往储蓄盒里放多少钱？"],
          ["Four dollars", "四美元"],
          [
            ["Five dollars", "五美元"],
            ["Ten dollars", "十美元"],
          ],
          [
            '"Sam put five dollars in the Spend box, four dollars in the Save box and one dollar in the Share box."',
            "萨姆往花钱盒放五美元，储蓄盒放四美元，分享盒放一美元。",
          ],
        ],
        [
          ["What helped Sam when he wanted to take money from the Save box?", "萨姆想从储蓄盒拿钱时，什么帮了他？"],
          ['A paper with the word "football" on the box', "盒子上写着“足球”的纸条"],
          [
            ["His dad took the box away", "爸爸把盒子拿走了"],
            ["He spent the Share money instead", "他改用分享盒里的钱"],
          ],
          ["\"He wrote 'football' on a piece of paper and put it on the box. That helped.\"", "他在纸上写了“足球”贴在盒子上，这很管用。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-selling-old-toys",
      title: ["Selling Old Toys", "卖旧玩具"],
      body: `Last month, Lucy looked around her bedroom and saw lots of toys that she never played with. There were dolls, puzzles, board games and a pink bike that was now too small for her. "I could sell these," she thought.

Her mom liked the idea, and a neighbor told them about a market for children. It happened on the first Sunday of every month in the school playground. Children could sell their old things there, and adults could only help.

Lucy spent a whole evening getting ready. She cleaned every toy and put a price on each one with a small piece of paper. Her mom helped her decide the prices. "Not too high," she said. "People come here for bargains."

On Sunday morning, Lucy put her toys on a small table. She was shy at first, but soon she started to talk to people. A little boy bought her puzzles for two dollars each. A father bought the pink bike for his daughter.

By noon, Lucy had sold almost everything and made thirty-five dollars. She used some of the money to buy two books from another child, and she saved the rest.

"The best part was not the money," she told her mom. "It was seeing that girl with my old bike."`,
      names: ["Lucy"],
      questions: [
        [
          ["Who could sell things at the market?", "谁可以在这个集市上卖东西？"],
          ["Only children, with adults helping", "只有孩子，大人只能帮忙"],
          [
            ["Only adults", "只有大人"],
            ["Only teachers from the school", "只有学校的老师"],
          ],
          ['"Children could sell their old things there, and adults could only help."', "孩子们可以在那里卖旧东西，大人只能帮忙。"],
        ],
        [
          ["What advice did Mom give about the prices?", "妈妈对定价给了什么建议？"],
          ["Do not make them too high", "不要定得太高"],
          [
            ["Make them as high as possible", "尽量定高"],
            ["Give everything away for free", "全部免费送人"],
          ],
          ['"Not too high," she said. "People come here for bargains."', '她说："别太高，大家来这儿是为了淘便宜货。"'],
        ],
        [
          ["What did Lucy say was the best part?", "露西说最开心的是什么？"],
          ["Seeing the girl with her old bike", "看到那个女孩骑上她的旧自行车"],
          [
            ["Making thirty-five dollars", "挣了三十五美元"],
            ["Buying two new books", "买了两本新书"],
          ],
          [
            '"The best part was not the money ... It was seeing that girl with my old bike."',
            "最开心的不是钱，而是看到那个女孩骑上我的旧自行车。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-a-cake-sale-for-books",
      title: ["A Cake Sale for Books", "为买书办的蛋糕义卖"],
      body: `In March, our teacher, Miss Brown, told us about a small school in the mountains. The school had no library, and the children there had very few books. "Can we help them?" she asked.

We decided to have a cake sale. Everyone in our class would make or bring something to sell. Then we would use the money to buy books for the school.

The week before the sale was busy. We made signs and put them up around our school. On Thursday evening, many of us baked at home with our parents. I made chocolate cookies with my dad. My friend Amy made lemon cakes, and Tom made rice cakes with his grandma.

The sale was on Friday at lunch. We put everything on three long tables in the hall. At first only a few students came, but soon there was a long line. Teachers came too. The head teacher bought six lemon cakes! By the end of lunch, there was nothing left on the tables.

When we counted the money, we had three hundred and twenty dollars. A bookstore gave us a discount, so we bought more than eighty books.

A month later, we got a letter from the school in the mountains, with photos of the children reading our books.`,
      names: ["Brown", "Amy", "Tom"],
      questions: [
        [
          ["Why did the class have a cake sale?", "这个班为什么办蛋糕义卖？"],
          ["To buy books for a school with no library", "为一所没有图书馆的学校买书"],
          [
            ["To pay for a class trip to the mountains", "为去山里的班级旅行筹钱"],
            ["To buy a present for Miss Brown", "给布朗老师买礼物"],
          ],
          [
            '"The school had no library ... Then we would use the money to buy books for the school."',
            "那所学校没有图书馆……我们会用这笔钱给那所学校买书。",
          ],
        ],
        [
          ["Who bought six lemon cakes?", "谁买了六个柠檬蛋糕？"],
          ["The head teacher", "校长"],
          [
            ["Amy", "艾米"],
            ["Miss Brown", "布朗老师"],
          ],
          ['"The head teacher bought six lemon cakes!"', "校长买了六个柠檬蛋糕！"],
        ],
        [
          ["How could they buy more than eighty books?", "他们怎么能买到八十多本书？"],
          ["A bookstore gave them a discount", "一家书店给了他们折扣"],
          [
            ["The school in the mountains sent them money", "山里的学校给他们寄了钱"],
            ["Each student brought a book from home", "每个学生从家里带了一本书"],
          ],
          ['"A bookstore gave us a discount, so we bought more than eighty books."', "一家书店给了我们折扣，所以我们买了八十多本书。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-my-first-bank-account",
      title: ["My First Bank Account", "我的第一个银行账户"],
      body: `When I turned ten, my parents took me to the bank to open my first bank account. I was a little nervous. I thought banks were only for adults.

A friendly woman at the bank helped us. She asked my name and my birthday, and my mom showed some papers. Then she gave me a small bank card with my name on it. "Now you have your own account," she said. "You can put money in, and the bank will keep it safe for you."

I asked her a question that I had wondered about for a long time. "What does the bank do with my money?" She smiled. "We lend it to other people and businesses," she said. "They pay us for using it, and then we pay you a little too. This is called interest. So if you leave your money in the bank for a year, you will have a little more than you put in."

I put in two hundred dollars from my birthday. After one year, the bank gave me two dollars. It was not much, but it was free money!

Now I check my account online with my parents every month. Every time I save money, I watch the number get bigger. It makes me want to save more.`,
      questions: [
        [
          ["How did the writer feel at the bank at first?", "作者一开始在银行有什么感受？"],
          ["A little nervous", "有点紧张"],
          [
            ["Very bored", "非常无聊"],
            ["Angry", "生气"],
          ],
          ['"I was a little nervous. I thought banks were only for adults."', "我有点紧张，我以为银行只是给大人用的。"],
        ],
        [
          ["What does the bank do with the money people put in?", "银行用人们存进来的钱做什么？"],
          ["It lends the money to other people and businesses", "把钱借给别人和企业"],
          [
            ["It keeps all the money in a box", "把所有钱放在箱子里"],
            ["It gives the money to charities", "把钱捐给慈善机构"],
          ],
          ['"We lend it to other people and businesses," she said.', '她说："我们把它借给别人和企业。"'],
        ],
        [
          ["How much interest did the writer get after one year?", "一年后作者得到了多少利息？"],
          ["Two dollars", "两美元"],
          [
            ["Two hundred dollars", "两百美元"],
            ["Twenty dollars", "二十美元"],
          ],
          ['"After one year, the bank gave me two dollars."', "一年后，银行给了我两美元。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-needs-and-wants",
      title: ["Needs and Wants", "需要和想要"],
      body: `Lily is eleven. Last month, she wanted to buy the new shoes that all her friends were wearing. They cost ninety dollars. Her old shoes were fine, but they were not in fashion. Her mom said, "Let's talk about needs and wants."

A need is something that you must have to live a safe and healthy life. Food, water, a home, clothes for the weather and medicine when you are ill are all needs. A want is something that is nice to have, but you can live without it. Toys, candy, video games and expensive shoes are wants.

Sometimes the same thing can be both. You need shoes, but you do not need the most expensive ones.

Families have to pay for their needs first. Only then can they use the money that is left for wants. If people spend too much on wants, they may not have enough money for important things later.

Lily thought about it. She decided to keep her old shoes and to save part of her pocket money. "If I still want those shoes in three months," she said, "I will buy them with my own money."

Three months later, the shoes were not in fashion any more. Lily was glad that she had waited.`,
      names: ["Lily"],
      questions: [
        [
          ["What is a need, according to the text?", "根据文章，什么是“需要”？"],
          ["Something you must have to live a safe and healthy life", "为了安全健康地生活而必须有的东西"],
          [
            ["Something all your friends have", "你所有朋友都有的东西"],
            ["Something that is very expensive", "非常贵的东西"],
          ],
          ['"A need is something that you must have to live a safe and healthy life."', "“需要”是为了安全健康地生活而必须有的东西。"],
        ],
        [
          ["Which of these is a want?", "下面哪一个属于“想要”？"],
          ["A video game", "一款电子游戏"],
          [
            ["Medicine when you are ill", "生病时的药"],
            ["Water", "水"],
          ],
          ['"Toys, candy, video games and expensive shoes are wants."', "玩具、糖果、电子游戏和昂贵的鞋子都是“想要”。"],
        ],
        [
          ["Why was Lily glad that she had waited?", "为什么莉莉很庆幸自己等了等？"],
          ["The shoes were not in fashion any more", "那双鞋已经不流行了"],
          [
            ["The shoes became much cheaper", "那双鞋便宜多了"],
            ["Her mom bought the shoes for her", "妈妈给她买了那双鞋"],
          ],
          [
            '"Three months later, the shoes were not in fashion any more. Lily was glad that she had waited."',
            "三个月后，那双鞋不再流行了，莉莉很庆幸自己等了等。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-why-prices-change",
      title: ["Why Prices Change", "价格为什么会变"],
      body: `In January, Mia went to the market with her dad. She wanted strawberries, but a small box cost eight dollars. In June, they went back. Now a big box cost only three dollars. "Why is the price so different?" Mia asked.

Her dad explained. "In June, it is strawberry season. Many farms are picking strawberries at the same time, so there are lots of them at the market. The shops want to sell them before they go bad, so the price goes down.

"In January, it is cold. Strawberries must grow in warm houses made of glass or plastic, or they must come from far away by plane or truck. That costs more money. There are not many strawberries, but people still want them. So the price goes up."

This is one of the most important rules of money. When there is a lot of something and not many people want it, the price usually goes down. When there is not much of something and many people want it, the price usually goes up.

Mia saw this everywhere. Hotel rooms are more expensive during holidays, when many people want to travel. And umbrellas cost more on rainy days.

"So the best time to buy something," Mia said, "is when nobody else wants it!"`,
      names: ["Mia"],
      questions: [
        [
          ["Why are strawberries cheap in June?", "为什么草莓六月便宜？"],
          ["Many farms pick them at the same time, so there are lots of them", "许多农场同时采摘，草莓很多"],
          [
            ["Nobody wants to eat strawberries in June", "六月没人想吃草莓"],
            ["They come from far away by plane", "它们是坐飞机从远方运来的"],
          ],
          [
            '"Many farms are picking strawberries at the same time, so there are lots of them at the market."',
            "许多农场同时在摘草莓，所以市场上草莓很多。",
          ],
        ],
        [
          ["What usually happens when there is not much of something and many people want it?", "某样东西少而想要的人多时，通常会怎样？"],
          ["The price goes up", "价格上涨"],
          [
            ["The price goes down", "价格下降"],
            ["The shops stop selling it", "商店不再卖它"],
          ],
          [
            '"When there is not much of something and many people want it, the price usually goes up."',
            "东西少而想要的人多时，价格通常会上涨。",
          ],
        ],
        [
          ["Why are hotel rooms more expensive during holidays?", "为什么假期时酒店房间更贵？"],
          ["Many people want to travel then", "那时很多人想去旅行"],
          [
            ["Hotels are cleaner during holidays", "假期时酒店更干净"],
            ["Hotels have more rooms during holidays", "假期时酒店房间更多"],
          ],
          ['"Hotel rooms are more expensive during holidays, when many people want to travel."', "假期时很多人想旅行，所以酒店房间更贵。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-a-present-for-fifty-yuan",
      title: ["A Present for Fifty Yuan", "五十元的礼物"],
      body: `The birthday of Grandma was next Saturday, and Hu Bin wanted to buy her a present. He had fifty yuan from his pocket money.

First, he went to the shopping center. He saw a beautiful scarf, but it cost two hundred yuan. A small box of chocolates cost eighty. Even a pretty cup cost sixty-five. Hu Bin felt sad. "Fifty yuan is not enough for anything," he told his mother.

"Think about what Grandma really likes," his mother said. "A present does not have to be expensive."

Grandma loved flowers. She loved old photos. And she always said she wanted to spend more time with her grandson.

So he made a plan. He spent twenty yuan on a small plant with yellow flowers at the market. Then he spent fifteen yuan on printing ten old family photos and five yuan on a simple notebook. He put the photos in the notebook and wrote a short story under each one. With the last ten yuan, he bought two bus tickets.

On Saturday, he gave Grandma the plant and the photo book. "These are for us," he said. "Let us go to the park together, just you and me."

Grandma almost cried. "This is the best present I have ever had," she said.`,
      names: ["Hu", "Bin"],
      glossed: ["yuan"],
      questions: [
        [
          ["How much money did Hu Bin have?", "胡斌有多少钱？"],
          ["Fifty yuan", "五十元"],
          [
            ["Eighty yuan", "八十元"],
            ["Two hundred yuan", "两百元"],
          ],
          ['"He had fifty yuan from his pocket money."', "他的零花钱有五十元。"],
        ],
        [
          ["What advice did his mother give him?", "妈妈给了他什么建议？"],
          ["Think about what Grandma really likes", "想想奶奶真正喜欢什么"],
          [
            ["Buy the cheapest thing in the shop", "买店里最便宜的东西"],
            ["Save more money first", "先多攒点钱"],
          ],
          ['"Think about what Grandma really likes," his mother said.', "妈妈说：“想想奶奶真正喜欢什么。”"],
        ],
        [
          ["What did Hu Bin buy with the last ten yuan?", "胡斌用最后十元买了什么？"],
          ["Two bus tickets", "两张公交车票"],
          [
            ["A box of chocolates", "一盒巧克力"],
            ["A cup", "一个杯子"],
          ],
          ['"With the last ten yuan, he bought two bus tickets."', "他用最后十元买了两张公交车票。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-walking-dogs-for-money",
      title: ["Walking Dogs for Money", "遛狗赚钱"],
      body: `Emma is fifteen, and she wanted to save money for a summer music camp. The camp cost three hundred dollars. Her parents said they could pay half, but she had to find the other half.

Emma loves animals, so she had an idea. Many people in her street work all day, and their dogs stay at home alone. So she made a small poster: "Dog walking after school. Five dollars for thirty minutes." She put it on the board at the supermarket.

At first, nobody called. Then, after a week, Mrs. Hill called. She had a big, friendly dog called Max. Emma walked Max every day after school. Mrs. Hill was happy, and she told her friends. Soon Emma was walking four dogs a week.

The job was not always easy. One day it rained hard, and Emma came home wet. Another day, a small dog ran after a cat, and Emma had to run fast too.

Emma wrote everything in a notebook: which dog, which day and how much money. Every Sunday, she put her money in the bank.

After three months, she had one hundred and sixty dollars. It was more than she needed. She paid for the camp and still had some money left.`,
      names: ["Emma", "Hill", "Max"],
      glossed: ["poster"],
      questions: [
        [
          ["How much money did Emma need to find herself?", "艾玛自己需要挣多少钱？"],
          ["Half of three hundred dollars", "三百美元的一半"],
          [
            ["Three hundred dollars", "三百美元"],
            ["Five dollars", "五美元"],
          ],
          ['"Her parents said they could pay half, but she had to find the other half."', "她父母说可以付一半，但另一半她得自己想办法。"],
        ],
        [
          ["How did more people learn about her job?", "更多的人是怎样知道她这份工作的？"],
          ["Mrs. Hill told her friends", "希尔太太告诉了她的朋友"],
          [
            ["Emma called every house", "艾玛给每户人家打电话"],
            ["Max ran to other houses", "麦克斯跑到别人家去了"],
          ],
          ['"Mrs. Hill was happy, and she told her friends."', "希尔太太很满意，就告诉了她的朋友们。"],
        ],
        [
          ["What did Emma write in her notebook?", "艾玛在笔记本上记了什么？"],
          ["Which dog, which day and how much money", "哪只狗、哪天、多少钱"],
          [
            ["The names of her teachers", "老师们的名字"],
            ["The songs for the music camp", "音乐营的歌"],
          ],
          [
            '"Emma wrote everything in a notebook: which dog, which day and how much money."',
            "艾玛把一切都记在笔记本上：哪只狗、哪天、挣了多少钱。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-second-hand-shop",
      title: ["The Second-Hand Shop", "二手商店"],
      body: `Lily needed a jacket for the winter. In the shopping center, the jackets she liked cost more than eight hundred yuan. She only had two hundred.

"Let us try the second-hand shop," her aunt said. Lily was not sure. "Clothes that other people wore? That sounds dirty." But her aunt smiled and took her there anyway.

The shop was bigger than Lily expected, and it was clean and bright. The clothes were washed and hung neatly by size and color.

After half an hour, Lily found a dark blue jacket. It was warm and almost new, and it was from a good brand. The price was one hundred and twenty yuan. In a normal shop, it cost six times more.

The woman at the counter told them about the shop. People give things they do not need any more, and the shop sells them. Some of the money goes to help poor families.

Lily learned that buying second-hand is also good for the planet. Making new clothes uses a lot of water and energy. When we use old things again, we make less rubbish.

With the money she saved, Lily bought two books and a scarf. Now, before she buys anything new, she checks the second-hand shop first.`,
      names: ["Lily"],
      glossed: ["second-hand", "yuan", "neatly", "brand", "counter"],
      questions: [
        [
          ["How much money did Lily have?", "莉莉有多少钱？"],
          ["Two hundred yuan", "两百元"],
          [
            ["Eight hundred yuan", "八百元"],
            ["One hundred and twenty yuan", "一百二十元"],
          ],
          ['"She only had two hundred."', "她只有两百元。"],
        ],
        [
          ["What did Lily think of second-hand clothes at first?", "莉莉一开始怎样看待二手衣服？"],
          ["She thought they sounded dirty", "她觉得听起来很脏"],
          [
            ["She loved them", "她很喜欢"],
            ["She thought they were too expensive", "她觉得太贵"],
          ],
          ['"Clothes that other people wore? That sounds dirty."', "别人穿过的衣服？听起来很脏。"],
        ],
        [
          ["Why is buying second-hand good for the planet?", "为什么买二手东西对地球有好处？"],
          ["We make less rubbish and save water and energy", "我们产生更少垃圾，节约水和能源"],
          [
            ["Second-hand shops use no electricity", "二手店不用电"],
            ["Old clothes are warmer", "旧衣服更暖和"],
          ],
          [
            '"Making new clothes uses a lot of water and energy. When we use old things again, we make less rubbish."',
            "做新衣服要用大量的水和能源，旧物再利用就能减少垃圾。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-when-grandpa-was-young",
      title: ["When Grandpa Was Young", "爷爷年轻的时候"],
      body: `Last week, I asked my grandpa about money when he was young. He told me many surprising things.

Grandpa was born in 1955 in a small town. When he was a boy, his family did not have much money, but things were also very cheap. A big bowl of noodles cost about one jiao, which is one tenth of a yuan. His father earned about forty yuan a month, and that was a normal pay.

But money was not enough to buy everything. To buy rice, flour, oil or cloth, people also needed special tickets from the government. Each family got a certain number every month. If you had money but no tickets, you could not buy rice. People used these tickets in China until about 1993.

Grandpa got his first watch when he was twenty-two. It cost more than one hundred yuan, about three months of pay. "It was the most valuable thing I had," he said.

Today, prices are much higher, but people also earn much more. And now, Grandpa pays for almost everything with his phone. "When I was young, I could not even imagine this," he laughed.

He gave me a one jiao note from 1980. I keep it in my diary.`,
      glossed: ["jiao", "yuan", "earned", "flour", "cloth", "government", "certain", "valuable", "imagine", "surprising"],
      questions: [
        [
          ["How much did a big bowl of noodles cost when Grandpa was a boy?", "爷爷小时候一大碗面多少钱？"],
          ["About one jiao", "大约一角"],
          [
            ["About ten yuan", "大约十元"],
            ["About forty yuan", "大约四十元"],
          ],
          ['"A big bowl of noodles cost about one jiao, which is one tenth of a yuan."', "一大碗面大约一角钱，也就是一元的十分之一。"],
        ],
        [
          ["What else did people need to buy rice?", "人们买米还需要什么？"],
          ["Special tickets from the government", "政府发的专用票证"],
          [
            ["A letter from the school", "学校的信"],
            ["A passport", "护照"],
          ],
          [
            '"To buy rice, flour, oil or cloth, people also needed special tickets from the government."',
            "买米、面、油或布，人们还需要政府发的专用票证。",
          ],
        ],
        [
          ["How long did it take Grandpa to pay for his first watch?", "爷爷的第一块手表相当于他多久的工资？"],
          ["About three months of pay", "大约三个月的工资"],
          [
            ["One week of pay", "一周的工资"],
            ["One year of pay", "一年的工资"],
          ],
          ['"It cost more than one hundred yuan, about three months of pay."', "它花了一百多元，相当于大约三个月的工资。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-surprise-phone-bill",
      title: ["The Surprise Phone Bill", "意外的手机账单"],
      body: `Last month, Mr. Huang opened the family phone bill and almost dropped his cup of tea. The bill was not one hundred yuan as usual. It was more than two thousand yuan!

He looked at the list. There were dozens of small payments: six yuan, thirty yuan, sixty-eight yuan. They were all for the same game. His son, Xiao Ming, was eleven.

Xiao Ming went red. He loved a game on his tablet. The game was free to download. But inside the game, players could buy special clothes, stronger heroes and more lives. Each time, he just touched a button. It did not feel like real money. It felt like part of the game.

"Did you know you were spending money?" his father asked. "A little," Xiao Ming said quietly. "But I did not think it was so much."

Mr. Huang called the game company and explained. They gave back part of the money, but not all of it.

The family made new rules. Now, the tablet asks for a password before anyone can buy anything, and only the parents know it. Xiao Ming also agreed to pay back three hundred yuan from his pocket money.

"Free games are not always free," his father said. "Always ask yourself: is it worth real money?"`,
      names: ["Huang", "Xiao", "Ming"],
      glossed: ["yuan", "dozens", "payments", "tablet", "download", "heroes", "worth"],
      questions: [
        [
          ["Why was the phone bill so high?", "手机账单为什么这么高？"],
          ["Xiao Ming spent money in a game", "小明在游戏里花了钱"],
          [
            ["Mr. Huang called another country", "黄先生给国外打了电话"],
            ["The company made a mistake", "公司搞错了"],
          ],
          ['"There were dozens of small payments ... They were all for the same game."', "有几十笔小额付款……都是同一个游戏的。"],
        ],
        [
          ["Why did spending in the game not feel like real money?", "为什么在游戏里花钱感觉不像真钱？"],
          ["He just touched a button, and it felt like part of the game", "他只是点一下按钮，感觉像游戏的一部分"],
          [
            ["The game used paper money", "游戏用纸币"],
            ["His father said it was free", "他爸爸说那是免费的"],
          ],
          ['"Each time, he just touched a button. It did not feel like real money."', "每次他只是点一下按钮，感觉不像是真钱。"],
        ],
        [
          ["What is one new rule?", "有什么新规定？"],
          ["The tablet asks for a password before buying", "买东西前平板电脑要输入密码"],
          [
            ["Xiao Ming can never play games", "小明再也不能玩游戏"],
            ["The family will not pay phone bills", "家里不再交电话费"],
          ],
          [
            '"Now, the tablet asks for a password before anyone can buy anything, and only the parents know it."',
            "现在平板电脑在买东西前要输密码，只有父母知道密码。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-money-around-the-world",
      title: ["Money Around the World", "世界各地的钱"],
      body: `Every country needs money, but not every country uses the same money. There are about 180 types of money in the world today.

In China, people use the yuan. In America, they use the dollar. Canada and Australia also use dollars. But each dollar is different. Japan uses the yen, and England uses the pound.

In Europe, twenty countries share the same money, the euro. Before 2002, France had the franc, Germany had the mark and Italy had the lira. Now, if you travel from France to Germany, you do not need to change your money.

In another country, you often need to change your money. The exchange rate tells you how much of one money you get for another. For example, one yuan may buy about twenty yen. But exchange rates change every day.

The notes of each country show different pictures. They often show famous people, places or animals. Many notes now have special marks. People who cannot see well can feel them.

Today, many people pay with bank cards or phones. But it is still good to have some cash in your pocket when you arrive. Then you can buy a drink or take a bus at once.`,
      names: ["Canada", "Australia", "Japan", "Europe", "France", "Germany", "Italy"],
      glossed: ["yuan", "yen", "euro", "franc", "lira", "exchange", "rate", "rates", "cash"],
      questions: [
        [
          ["What money do twenty countries in Europe share?", "欧洲二十个国家共用什么货币？"],
          ["The euro", "欧元"],
          [
            ["The dollar", "美元"],
            ["The pound", "英镑"],
          ],
          ['"In Europe, twenty countries share the same money, the euro."', "在欧洲，二十个国家共用一种货币：欧元。"],
        ],
        [
          ["What does the exchange rate tell you?", "汇率告诉你什么？"],
          ["How much of one money you get for another", "一种货币能换多少另一种货币"],
          [
            ["How rich a country is", "一个国家有多富"],
            ["The price of a plane ticket", "机票的价格"],
          ],
          ['"The exchange rate tells you how much of one money you get for another."', "汇率告诉你一种货币能换多少另一种货币。"],
        ],
        [
          ["Why do many notes have special marks?", "为什么许多纸币上有特殊的记号？"],
          ["People who cannot see well can feel them", "视力不好的人可以摸出来"],
          [
            ["They make the notes look old", "让纸币看起来旧"],
            ["They show the date", "显示日期"],
          ],
          [
            '"Many notes now have special marks. People who cannot see well can feel them."',
            "现在许多纸币上有特殊的记号，视力不好的人可以摸出来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-who-pays-for-dinner",
      title: ["Who Pays for Dinner?", "晚饭谁买单？"],
      body: `Last Saturday, five friends went out for dinner to celebrate the end of their exams: Amy, Ben, Chloe, David and Emma. They went to a pizza restaurant and had a great time.

When the bill came, it was one hundred and twenty dollars. "Easy," said Ben. "Five people, so twenty-four dollars each."

But Chloe was not happy. "I only had a small salad and water," she said. "That cost twelve dollars. Ben, you had a large pizza, two drinks and a dessert!"

He went a little red. "OK," he said. "That is fair."

So they looked at the bill carefully. Each person paid for what they ate and drank. Chloe paid twelve dollars. Ben paid thirty-five. The others paid between twenty and thirty. Then they shared the tip.

There are different ways to pay a bill with friends. Some people like to share it equally, because it is quick and simple. Others prefer that everyone pays for their own food. In some countries, like China, one person often pays for everyone, and next time someone else pays.

There is no right or wrong way. The important thing is to agree before you order, so nobody feels bad.

Next month, the five friends plan to eat together again. This time, they will decide first!`,
      names: ["Amy", "Ben", "Chloe", "David", "Emma"],
      glossed: ["celebrate", "salad", "dessert", "fair", "tip", "equally", "prefer"],
      questions: [
        [
          ["Why was Chloe not happy with the plan of Ben?", "克洛伊为什么不满意本的方案？"],
          ["She ate much less than Ben", "她吃得比本少得多"],
          [
            ["She had no money", "她没带钱"],
            ["She did not like pizza", "她不喜欢披萨"],
          ],
          [
            '"I only had a small salad and water," she said. "That cost twelve dollars."',
            "她说：“我只吃了一份小沙拉，喝了水，那只要十二美元。”",
          ],
        ],
        [
          ["How much did Ben pay in the end?", "本最后付了多少钱？"],
          ["Thirty-five dollars", "三十五美元"],
          [
            ["Twelve dollars", "十二美元"],
            ["Twenty-four dollars", "二十四美元"],
          ],
          ['"Chloe paid twelve dollars. Ben paid thirty-five."', "克洛伊付了十二美元，本付了三十五美元。"],
        ],
        [
          ["What is the important thing when you pay a bill with friends?", "和朋友一起付账，什么最重要？"],
          ["Agree before you order", "点菜前先商量好"],
          [
            ["Always share it equally", "总是平摊"],
            ["Let the oldest person pay", "让年纪最大的付"],
          ],
          ['"The important thing is to agree before you order, so nobody feels bad."', "重要的是点菜前先商量好，这样谁都不会不开心。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-power-bill-challenge",
      title: ["The Power Bill Challenge", "电费挑战"],
      body: `In January, the power bill for the Ma family was very high: six hundred yuan for one month. Mr. Ma was shocked. "We need to use less power," he said. "If the bill is lower next month, I will give the money we save to you children."

His children, Ma Jun and Ma Li, were excited. They made a plan and looked for ways to save power.

First, they turned off lights when they left a room. Ma Li made small signs for every door: "Lights off!" Second, they turned off the TV, the computer and the game box at the wall at night, not only with the button. Machines still use power when they are on standby. Third, they put on warmer clothes at home and set the heating two degrees lower.

They also stopped leaving the fridge door open, took shorter hot showers and only used the washing machine when it was full.

In February, the bill came. It was four hundred and fifty yuan. They had saved one hundred and fifty yuan! Mr. Ma kept his promise and gave the money to the children.

"Using less power is good for our money," said Ma Jun. "And it is good for the planet too."`,
      names: ["Ma", "Jun", "Li"],
      glossed: ["yuan", "shocked", "standby", "heating", "showers"],
      questions: [
        [
          ["What did Mr. Ma promise the children?", "马先生答应了孩子们什么？"],
          ["To give them the money they saved", "把省下的钱给他们"],
          [
            ["To buy them a new TV", "给他们买新电视"],
            ["To take them on holiday", "带他们去度假"],
          ],
          [
            '"If the bill is lower next month, I will give the money we save to you children."',
            "如果下个月电费降低了，我就把省下的钱给你们。",
          ],
        ],
        [
          ["Why should you turn off machines at the wall?", "为什么要在插座处关掉电器？"],
          ["They still use power on standby", "待机时它们仍在用电"],
          [
            ["The button is broken", "按钮坏了"],
            ["The wall gets too hot", "墙会变得太热"],
          ],
          ['"Machines still use power when they are on standby."', "电器待机时仍在用电。"],
        ],
        [
          ["How much did the family save?", "这家人省了多少钱？"],
          ["One hundred and fifty yuan", "一百五十元"],
          [
            ["Six hundred yuan", "六百元"],
            ["Four hundred and fifty yuan", "四百五十元"],
          ],
          ['"They had saved one hundred and fifty yuan!"', "他们省下了一百五十元！"],
        ],
      ],
    }),
    passage({
      id: "a2-money-how-savings-grow",
      title: ["How Savings Grow", "存款怎样增长"],
      body: `When Leo was ten, his grandfather gave him one thousand yuan for his birthday. "Do not spend it," said Grandpa. "Put it in the bank, and watch it grow."

"How can money grow? It is not a plant!"

So Grandpa explained. When you put money in a bank, the bank uses it. It lends the money to other people, for example to buy a house or start a business. Those people pay the bank extra for using the money. The bank then pays you a small part of that extra. This is called interest.

"Let us say the bank pays three percent a year," said Grandpa. "After one year, you have one thousand and thirty yuan. The next year, you get three percent of one thousand and thirty, not just of one thousand. So your interest also earns interest. That makes your money grow faster and faster over time."

Grandpa showed Leo on paper. If he kept the money in the bank for twenty years at three percent, it would become about one thousand eight hundred yuan, without him doing anything.

"The secret is time," said Grandpa. "The earlier you start saving, the more your money can grow."

Leo decided to put half of his pocket money in the bank every month too.`,
      names: ["Leo"],
      glossed: ["yuan", "lends", "business", "extra", "interest", "percent", "earns", "secret"],
      questions: [
        [
          ["What did Grandpa tell Leo to do with the money?", "爷爷让利奥怎样处理这笔钱？"],
          ["Put it in the bank", "存进银行"],
          [
            ["Spend it on toys", "买玩具"],
            ["Give it to his friends", "送给朋友"],
          ],
          ['"Put it in the bank, and watch it grow."', "把它存进银行，看着它增长。"],
        ],
        [
          ["What is interest?", "什么是利息？"],
          ["The money the bank pays you for using your money", "银行因使用你的钱而付给你的钱"],
          [
            ["Money you pay for a house", "你买房付的钱"],
            ["A kind of plant", "一种植物"],
          ],
          [
            '"The bank then pays you a small part of that extra. This is called interest."',
            "然后银行把其中一小部分额外的钱付给你，这就叫利息。",
          ],
        ],
        [
          ["What is the secret of saving, according to Grandpa?", "爷爷说存钱的秘诀是什么？"],
          ["Time", "时间"],
          [
            ["Luck", "运气"],
            ["A big bank", "一家大银行"],
          ],
          ['"The secret is time," said Grandpa.', "爷爷说：“秘诀是时间。”"],
        ],
      ],
    }),
    passage({
      id: "a2-money-should-children-get-pocket-money",
      title: ["Should Children Get Pocket Money?", "孩子该有零花钱吗？"],
      body: `Many children get pocket money from their parents every week or every month. But is it a good idea? People have different opinions.

Many people say yes. They believe pocket money helps children learn how to use money. When children have their own money, they must make choices. If they spend it all on sweet snacks on Monday, they will have nothing left on Friday. They learn from their mistakes while the amounts are still small. They can also learn to save for something bigger, like a new book or a game.

Some parents give pocket money only for jobs at home, like washing the dishes or cleaning the bedroom. They say this teaches children that money comes from work.

Other people disagree. They say children should help at home because they are part of the family, not because they get paid. Some also worry that children will spend their money on things that are bad for them, like too many sweets or games.

How much should children get? There is no single answer. It depends on the age of the child and what the family can afford.

The most important thing may be to talk. Parents can help children make a plan for their money.`,
      glossed: ["opinions", "choices", "amounts", "disagree", "paid", "sweets", "afford", "experts", "suggest", "yuan"],
      questions: [
        [
          ["Why do many people think pocket money is good?", "为什么很多人认为零花钱有好处？"],
          ["It helps children learn how to use money", "它帮助孩子学会用钱"],
          [
            ["It makes children rich", "它让孩子变富"],
            ["It means parents do not need to buy food", "父母就不用买食物了"],
          ],
          ['"They believe pocket money helps children learn how to use money."', "他们相信零花钱能帮助孩子学会用钱。"],
        ],
        [
          ["What do some parents give pocket money for?", "有些父母给零花钱是为了什么？"],
          ["Jobs at home, like washing the dishes", "做家务，比如洗碗"],
          [
            ["Good weather", "好天气"],
            ["Watching TV", "看电视"],
          ],
          [
            '"Some parents give pocket money only for jobs at home, like washing the dishes or cleaning the bedroom."',
            "有些父母只在孩子做家务时给零花钱，比如洗碗或打扫卧室。",
          ],
        ],
        [
          ["What do the people who disagree say?", "持反对意见的人怎么说？"],
          ["Children should help at home because they are part of the family", "孩子应该帮忙做家务，因为他们是家庭的一员"],
          [
            ["Children should get more money", "孩子应该得到更多钱"],
            ["Children should not go to school", "孩子不应该上学"],
          ],
          [
            '"They say children should help at home because they are part of the family, not because they get paid."',
            "他们说孩子应该帮忙做家务，因为他们是家庭的一员，而不是因为有报酬。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-making-a-budget",
      title: ["Making a Budget", "做预算"],
      body: `Leo is fifteen. Every month, his parents give him three hundred yuan. For a long time, the money was always gone after two weeks, and he never knew where it went.

Then his older sister, Anna, showed him how to make a budget. "A budget is just a plan for your money," she said. "You decide where it goes before you spend it."

First, Leo wrote down everything he bought for one month. He was surprised. He spent ninety yuan on drinks and snacks after school, and sixty yuan on games on his phone.

Next, they made a plan with four parts. Leo put one hundred yuan for lunch and the bus, fifty for snacks, fifty for fun and one hundred for saving. He wanted to save for new headphones.

"What if I want something that is not in the plan?" Leo asked.

"Then you take the money from another part," Anna said. "If you buy more snacks, you have less for fun."

The first month was hard. Leo wanted a new game, but he waited. By the third month, it was easy. He knew exactly how much he had left at any time.

After seven months, Leo bought his headphones. "They sound better," he said, "because I paid for them myself."`,
      names: ["Leo", "Anna"],
      glossed: ["budget", "yuan", "headphones", "saving"],
      questions: [
        [
          ["What is a budget?", "预算是什么？"],
          ["A plan for your money", "花钱的计划"],
          [
            ["A kind of bank", "一种银行"],
            ["A shop for students", "学生商店"],
          ],
          ['"A budget is just a plan for your money," she said.', "她说：“预算就是一个花钱的计划。”"],
        ],
        [
          ["How much did Leo spend on drinks and snacks in one month?", "莱奥一个月在饮料和零食上花了多少钱？"],
          ["Ninety yuan", "九十元"],
          [
            ["Sixty yuan", "六十元"],
            ["Three hundred yuan", "三百元"],
          ],
          ['"He spent ninety yuan on drinks and snacks after school."', "他放学后在饮料和零食上花了九十元。"],
        ],
        [
          ["What was Leo saving for?", "莱奥在为什么攒钱？"],
          ["New headphones", "新耳机"],
          [
            ["A new phone", "新手机"],
            ["A bike", "自行车"],
          ],
          ['"He wanted to save for new headphones."', "他想攒钱买新耳机。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-big-sale",
      title: ["Is It Really a Good Deal?", "真的划算吗？"],
      body: `Last week, a big sign in the window of a clothes shop said "SALE! 50% OFF!" Sara went in at once.

She saw a jacket. The label said: "Was 600 yuan. Now 300 yuan." It felt like a great deal, so she almost bought it. Then she remembered something her teacher had said. "A sale is only a good deal if you really need the thing."

Sara thought about it. She already had two jackets at home. She did not really need a third one.

Shops know that the word "sale" makes people excited. When we think we are saving money, we often buy things we do not need. Some shops even make the old price higher before a sale, so the new price looks better.

Here are some questions to ask before you buy something on sale:

Would I buy it at the normal price? If not, maybe I do not really want it.

Do I have something like it already?

Is the price really lower than in other shops?

Will I use it often?

In the end, Sara did not buy the jacket. She left the shop with her three hundred yuan in her pocket. "That was the best deal," she told her friend. "I saved all of it."`,
      names: ["Sara"],
      glossed: ["deal", "label", "yuan", "normal", "saving"],
      questions: [
        [
          ["How much was the jacket on sale?", "打折后夹克多少钱？"],
          ["300 yuan", "300元"],
          [
            ["600 yuan", "600元"],
            ["50 yuan", "50元"],
          ],
          ['"Was 600 yuan. Now 300 yuan."', "原价600元，现价300元。"],
        ],
        [
          ["Why did Sara not need the jacket?", "萨拉为什么不需要这件夹克？"],
          ["She already had two jackets", "她已经有两件夹克了"],
          [
            ["It was too big", "太大了"],
            ["She did not like the color", "她不喜欢颜色"],
          ],
          ['"She already had two jackets at home."', "她家里已经有两件夹克了。"],
        ],
        [
          ["What do some shops do before a sale?", "有些商店在打折前做什么？"],
          ["They make the old price higher", "先把原价提高"],
          [
            ["They close for a week", "关门一周"],
            ["They give away free food", "免费送食物"],
          ],
          [
            '"Some shops even make the old price higher before a sale, so the new price looks better."',
            "有些商店甚至在打折前先提高原价，让新价格看起来更划算。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-tipping-around-the-world",
      title: ["A Little Extra for the Waiter", "给服务员的小费"],
      body: `In some countries, you pay the bill after a meal. Then you give the waiter a little more money. This money is called a tip.

In the United States, tips are very important. Many waiters get only a little pay from the restaurant. Most of their money comes from tips. So people usually add fifteen to twenty percent to the bill. If your meal costs fifty dollars, you leave about eight or ten dollars more. People also tip taxi drivers and hairdressers.

In Britain, people often leave about ten percent in restaurants. But they do not have to. Sometimes the tip is already on the bill.

In Japan, things are very different. People do not tip at all. Good service is part of the job. A tip can even seem rude. If you leave money on the table, the waiter may run after you to give it back.

In China, most people do not tip either. Some people tip in big hotels or on tours.

So before you travel, find out about tips in that country. Then you will know what to do. And wherever you are, a big smile and a "thank you" are always welcome.`,
      names: ["United", "States", "Britain", "Japan", "China"],
      glossed: ["tip", "tips", "percent", "dollars", "hairdressers", "service", "rude", "wherever"],
      questions: [
        [
          ["How much do people in the United States usually add to the bill?", "在美国，人们通常在账单上加多少？"],
          ["Fifteen to twenty percent", "百分之十五到二十"],
          [
            ["Nothing", "不加"],
            ["Fifty percent", "百分之五十"],
          ],
          ['"So people usually add fifteen to twenty percent to the bill."', "所以人们通常会在账单上加百分之十五到二十。"],
        ],
        [
          ["What may happen if you leave a tip in Japan?", "在日本留小费可能会怎样？"],
          ["The waiter may run after you to give it back", "服务员可能追出来还给你"],
          [
            ["The waiter will ask for more", "服务员会要更多"],
            ["You will get free food", "你会得到免费食物"],
          ],
          [
            '"If you leave money on the table, the waiter may run after you to give it back."',
            "如果你把钱留在桌上，服务员可能会追出来还给你。",
          ],
        ],
        [
          ["What is always welcome?", "什么总是受欢迎的？"],
          ['A big smile and a "thank you"', "灿烂的笑容和一句“谢谢”"],
          [
            ["A big tip", "一大笔小费"],
            ["A short meal", "一顿短饭"],
          ],
          [
            '"And wherever you are, a big smile and a "thank you" are always welcome."',
            "无论你在哪里，灿烂的笑容和一句“谢谢”总是受欢迎的。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-is-this-note-real",
      title: ["Is This Note Real?", "这张钞票是真的吗？"],
      body: `Every year, some people make fake money and try to use it in shops. Fake notes are against the law, and if you get one, you lose that money.

To stop this, countries make their paper money very hard to copy. Here are some of the tricks they use.

First, hold the note up to the light. In a real note, you can see a hidden picture, often a face, in a white part of the paper. You cannot see it when the note is flat on the table.

Second, look for a thin line inside the paper. In many notes, there is a thin line of metal or plastic that goes from the top to the bottom.

Third, touch the note. Real paper money does not feel like normal paper. Some of the printing feels raised and rough under your finger.

Fourth, turn the note in your hand. On many notes, a number or a picture changes color when you move it, for example from gold to green.

Shop workers check big notes many times a day. Many shops also use special machines and lights.

If you think a note is fake, do not try to use it. Take it to a bank or tell the police.`,
      glossed: [
        "fake",
        "notes",
        "note",
        "law",
        "copy",
        "tricks",
        "hidden",
        "flat",
        "metal",
        "plastic",
        "normal",
        "printing",
        "raised",
        "rough",
      ],
      questions: [
        [
          ["What happens if you get a fake note?", "如果你拿到假钞会怎样？"],
          ["You lose that money", "你就损失了这笔钱"],
          [
            ["The bank gives you a new one", "银行给你一张新的"],
            ["You can use it in any shop", "可以在任何商店用"],
          ],
          ['"Fake notes are against the law, and if you get one, you lose that money."', "假钞是违法的，如果你拿到一张，就损失了这笔钱。"],
        ],
        [
          ["What can you see when you hold a real note up to the light?", "把真钞对着光能看到什么？"],
          ["A hidden picture", "隐藏的图案"],
          [
            ["Your own face", "你自己的脸"],
            ["Nothing", "什么都看不到"],
          ],
          [
            '"In a real note, you can see a hidden picture, often a face, in a white part of the paper."',
            "在真钞的白色部分，你能看到一个隐藏的图案，通常是一张脸。",
          ],
        ],
        [
          ["What should you do with a fake note?", "拿到假钞该怎么办？"],
          ["Take it to a bank or tell the police", "交给银行或报警"],
          [
            ["Use it quickly", "赶快花掉"],
            ["Give it to a friend", "给朋友"],
          ],
          ['"Take it to a bank or tell the police."', "把它交给银行或告诉警察。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-red-envelope",
      title: ["The Red Envelope", "红包"],
      body: `At Spring Festival, children in China look forward to one special present: red envelopes. Inside each one, there is money.

The red envelope is an old custom. Older family members, like grandparents, parents, aunts and uncles, give them to children and young people who do not work yet. Married people often give them to unmarried relatives too. Red is the color of luck and happiness in China, so the envelope is always red, often with gold words that wish good luck.

There are some rules. The money should be new, clean notes. People like numbers like six and eight, because they sound like good things in Chinese. But nobody puts four in an envelope, because "four" sounds like "death".

Children should take the envelope with both hands and say thank you. In many families, it is not polite to open it in front of the giver.

Today, many people send red envelopes on their phones too. Friends send small ones in group chats, and everyone races to catch them.

What do children do with the money? In many families, parents keep it for them or put it in the bank. Some children use it to buy books or toys. Others save it for the future.`,
      names: ["Spring", "Festival", "China", "Chinese"],
      glossed: [
        "envelopes",
        "envelope",
        "custom",
        "married",
        "unmarried",
        "relatives",
        "luck",
        "happiness",
        "rules",
        "notes",
        "death",
        "polite",
        "giver",
        "races",
      ],
      questions: [
        [
          ["Why is the envelope always red?", "红包为什么总是红色的？"],
          ["Red is the color of luck and happiness", "红色代表好运和幸福"],
          [
            ["Red paper is cheap", "红纸便宜"],
            ["Children like red", "孩子们喜欢红色"],
          ],
          [
            '"Red is the color of luck and happiness in China, so the envelope is always red."',
            "在中国，红色代表好运和幸福，所以红包总是红色的。",
          ],
        ],
        [
          ["Why does nobody put four in an envelope?", "为什么没人在红包里放四？"],
          ['"Four" sounds like "death"', "“四”听起来像“死”"],
          [
            ["Four is too small", "四太少了"],
            ["Four is an old number", "四是个老数字"],
          ],
          ['"But nobody puts four in an envelope, because "four" sounds like "death"."', "但没人在红包里放四，因为“四”听起来像“死”。"],
        ],
        [
          ["How should children take the envelope?", "孩子应该怎样接红包？"],
          ["With both hands", "用双手"],
          [
            ["With one hand", "用一只手"],
            ["With their eyes closed", "闭着眼睛"],
          ],
          ['"Children should take the envelope with both hands and say thank you."', "孩子应该用双手接红包，并说谢谢。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-what-a-dog-really-costs",
      title: ["What a Dog Really Costs", "养一只狗到底要花多少钱"],
      body: `Ming wanted a dog more than anything. Finally, his father said, "Let's sit down and find out what a dog really costs."

First, there is the price of the dog. Some people pay a lot of money for a puppy from a breeder. But you can also adopt a dog from an animal shelter. This often costs much less.

Then come the things you buy at the start: a bed, bowls, a lead, a collar and some toys. That is a few hundred yuan.

But the biggest costs come every month. A medium dog eats food that costs about three hundred yuan a month. The dog also needs to see a vet for checks and vaccines. If it gets ill or hurt, the vet can cost thousands.

When the family goes on holiday, someone must look after the dog, and that costs money too.

They added it all up. A dog could cost more than five thousand yuan a year. And a dog lives for ten to fifteen years.

Ming was quiet for a minute. Then he said, "I will help to pay. I will save my pocket money." Two months later, they adopted Lucky.`,
      names: ["Ming", "Lucky"],
      glossed: ["puppy", "breeder", "adopt", "adopted", "shelter", "bowls", "lead", "collar", "yuan", "costs", "medium", "vet", "vaccines"],
      questions: [
        [
          ["Where can you adopt a dog?", "在哪里可以领养狗？"],
          ["From an animal shelter", "从动物收容所"],
          [
            ["From a supermarket", "从超市"],
            ["From a bank", "从银行"],
          ],
          ['"But you can also adopt a dog from an animal shelter."', "但你也可以从动物收容所领养一只狗。"],
        ],
        [
          ["How much does food for a medium dog cost each month?", "一只中型狗每月的狗粮要多少钱？"],
          ["About three hundred yuan", "大约三百元"],
          [
            ["About thirty yuan", "大约三十元"],
            ["About five thousand yuan", "大约五千元"],
          ],
          ['"A medium dog eats food that costs about three hundred yuan a month."', "一只中型狗每月吃的狗粮大约三百元。"],
        ],
        [
          ["How did Ming want to help?", "明想怎么帮忙？"],
          ["He would save his pocket money", "他要攒零花钱"],
          [
            ["He would get a job", "他要去打工"],
            ["He would sell his toys", "他要卖掉玩具"],
          ],
          ['"I will help to pay. I will save my pocket money."', "“我会帮忙付钱，我会攒我的零花钱。”"],
        ],
      ],
    }),
    passage({
      id: "a2-money-giving-to-others",
      title: ["Giving to Others", "帮助别人"],
      body: `Every year, millions of people give money to charities. A charity is a group that helps people, animals or the world around us, and it does not try to make money for itself.

There are thousands of charities. Some help children go to school. Some give food to poor families. Some look after animals or help people after floods.

Why do people give? Many people say that it feels good to help. Others believe that everyone should share what they have.

You do not need to be rich to give. A small amount from many people becomes a big amount. Some students give a little of their pocket money every month. Others sell cakes or old toys and give the money to a charity.

You can also give your time. Many charities need volunteers to sort clothes, read to children or walk dogs at an animal shelter.

But be careful. Some people pretend to be a charity to get your money. Before you give, check the name of the charity on the internet, and ask an adult. A good charity tells you clearly what it does with the money.

Giving is not only about money. It is about caring for others.`,
      glossed: [
        "charities",
        "charity",
        "floods",
        "amount",
        "volunteers",
        "sort",
        "shelter",
        "pretend",
        "internet",
        "adult",
        "clearly",
        "caring",
      ],
      questions: [
        [
          ["What is a charity?", "什么是慈善机构？"],
          ["A group that helps and does not try to make money for itself", "帮助别人、不为自己赚钱的团体"],
          [
            ["A kind of bank", "一种银行"],
            ["A shop that sells toys", "卖玩具的商店"],
          ],
          [
            '"A charity is a group that helps people, animals or the world around us, and it does not try to make money for itself."',
            "慈善机构是帮助人、动物或我们周围世界的团体，它不为自己赚钱。",
          ],
        ],
        [
          ["How can you give without money?", "不花钱怎样帮助别人？"],
          ["Give your time as a volunteer", "当志愿者，付出时间"],
          [
            ["Sell your phone", "卖掉手机"],
            ["Ask your parents for money", "向父母要钱"],
          ],
          ['"You can also give your time."', "你也可以付出时间。"],
        ],
        [
          ["What should you do before you give?", "捐款前应该做什么？"],
          ["Check the name of the charity and ask an adult", "查一下机构名称，问问大人"],
          [
            ["Give all your money at once", "一次捐出所有钱"],
            ["Tell nobody", "谁也不告诉"],
          ],
          [
            '"Before you give, check the name of the charity on the internet, and ask an adult."',
            "捐款前，在网上查一下慈善机构的名字，并问问大人。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-free-for-seven-days",
      title: ["Free for Seven Days", "免费七天"],
      body: `Last month, Jake saw an advertisement on his phone for a music app. "Try it free for seven days!" it said. Jake loved music, so he clicked yes. His mother gave the number of her card. "It is free," Jake said. "We can stop it before the seven days end."

The app was great. Jake listened to music every day. Then he forgot.

A month later, his mother looked at her bank account. The music app had taken money from her card: one payment after the seventh day, and now a second one. Jake had not stopped the trial in time, so it had become a monthly subscription.

This is how many free trials work. The company hopes you will forget.

Here are some tips before you start a free trial.

Read the small words. How much will it cost after the trial? Will it take money automatically?

Put a reminder in your phone or calendar one or two days before the trial ends.

Ask yourself: would I pay for this? If not, maybe do not start the trial.

Check your bank account every month.

Jake paid his mother back from his pocket money. Now he always sets a reminder.`,
      names: ["Jake"],
      glossed: [
        "advertisement",
        "app",
        "clicked",
        "card",
        "account",
        "payment",
        "seventh",
        "trial",
        "trials",
        "monthly",
        "subscription",
        "tips",
        "automatically",
        "reminder",
        "calendar",
      ],
      questions: [
        [
          ["How long was the free trial?", "免费试用期有多久？"],
          ["Seven days", "七天"],
          [
            ["One month", "一个月"],
            ["One year", "一年"],
          ],
          ['"Try it free for seven days!" it said.', "上面写着：“免费试用七天！”"],
        ],
        [
          ["Why did the app take money from the card?", "应用为什么从卡里扣钱？"],
          ["Jake did not stop the trial in time", "杰克没有及时取消试用"],
          [
            ["Jake bought a song", "杰克买了一首歌"],
            ["The bank made a mistake", "银行出错了"],
          ],
          [
            '"Jake had not stopped the trial in time, so it had become a monthly subscription."',
            "杰克没有及时取消试用，所以它变成了按月付费的订阅。",
          ],
        ],
        [
          ["What does Jake always do now?", "杰克现在总是怎么做？"],
          ["He sets a reminder", "设置提醒"],
          [
            ["He never uses apps", "从不用应用"],
            ["He uses his own card", "用自己的卡"],
          ],
          ['"Now he always sets a reminder."', "现在他总是设置提醒。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-my-first-summer-job",
      title: ["My First Summer Job", "我的第一份暑期工"],
      body: `Last summer, when I was sixteen, I got my first job. I worked in a small ice cream shop near the beach, four afternoons a week.

I wanted to buy a new laptop for school, and I wanted to know what it was like to work.

The first week was hard. I had to learn twenty flavors, the prices and how to use the till. One day, a boy dropped his ice cream and cried, and I gave him a new one for free. My manager said that was the right thing to do.

At the end of each month, I got my pay. But I was surprised. It was less than I expected. My manager explained that some money goes to the government as tax.

I made a plan for my money. I saved most of it for the laptop, I gave some to my mother for the bus, and I kept a little for fun.

By the end of the summer, I had enough. When I bought the laptop, it felt different from other presents. I had worked for every part of it.

I also learned that money takes time to earn, but very little time to spend.`,
      glossed: ["laptop", "flavors", "till", "manager", "expected", "explained", "government", "tax", "earn"],
      questions: [
        [
          ["Where did the writer work?", "作者在哪里工作？"],
          ["In an ice cream shop near the beach", "海边的冰淇淋店"],
          [
            ["In a bookshop", "在书店"],
            ["In a hospital", "在医院"],
          ],
          ['"I worked in a small ice cream shop near the beach, four afternoons a week."', "我在海边的一家小冰淇淋店工作，每周四个下午。"],
        ],
        [
          ["Why was the pay less than the writer expected?", "为什么工资比作者预想的少？"],
          ["Some money goes to the government as tax", "一部分钱作为税交给了政府"],
          [
            ["The manager kept it", "经理拿走了"],
            ["The writer lost it", "作者弄丢了"],
          ],
          ['"My manager explained that some money goes to the government as tax."', "经理解释说，一部分钱要作为税交给政府。"],
        ],
        [
          ["What did the writer buy at the end of the summer?", "暑假结束时作者买了什么？"],
          ["A laptop", "一台笔记本电脑"],
          [
            ["A bike", "一辆自行车"],
            ["A phone", "一部手机"],
          ],
          ['"When I bought the laptop, it felt different from other presents."', "我买下电脑时，感觉和别的礼物都不一样。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-lemonade-stand",
      title: ["The Lemonade Stand", "柠檬水摊"],
      body: `Last summer, my sister Mia and I wanted to buy a new football. It cost two hundred yuan, and we only had fifty. "Let's sell lemonade," Mia said.

First, we made a plan. We needed lemons, sugar, water, ice and cups. Mom said she would lend us the money for these things, but we had to pay her back. We spent eighty yuan at the market.

On Saturday morning, we put a small table in front of our building. Mia made a sign: "Cold Lemonade, 5 Yuan." It was a hot day, but for the first hour, only two people stopped. We were worried.

Then I had an idea. I said to people, "Try a little for free!" When people tasted it, many of them bought a cup. Our neighbor, Mr Chen, bought three cups for his family. By the afternoon, we had sold sixty cups.

We counted the money: three hundred yuan. We paid Mom back her eighty yuan, so we had two hundred and twenty yuan left. With our fifty yuan, we had more than enough for the football.

We learned something important. Making money is not only about selling. You have to think about your costs, too.`,
      names: ["Mia", "Mr", "Chen"],
      glossed: ["yuan", "lemonade", "lemons", "stand"],
      questions: [
        [
          ["How much did they spend at the market?", "他们在市场上花了多少钱？"],
          ["Eighty yuan", "八十元"],
          [
            ["Fifty yuan", "五十元"],
            ["Two hundred yuan", "两百元"],
          ],
          ['"We spent eighty yuan at the market."', "我们在市场上花了八十元。"],
        ],
        [
          ["What idea helped them sell more?", "什么主意帮他们卖得更多？"],
          ["Letting people try a little for free", "让人们免费尝一点"],
          [
            ["Making the price higher", "提高价格"],
            ["Moving to another street", "换到另一条街"],
          ],
          [
            "\"I said to people, 'Try a little for free!' When people tasted it, many of them bought a cup.\"",
            '我对人们说："免费尝一点吧！"尝过的人很多都买了一杯。',
          ],
        ],
        [
          ["What did they learn?", "他们学到了什么？"],
          ["You have to think about your costs", "你得考虑成本"],
          [
            ["Lemonade is bad for you", "柠檬水对身体不好"],
            ["Footballs are too expensive", "足球太贵了"],
          ],
          ['"Making money is not only about selling. You have to think about your costs, too."', "赚钱不只是卖东西，你还得考虑成本。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-what-adverts-want",
      title: ["What Adverts Want", "广告想要什么"],
      body: `Every day, we see hundreds of adverts. They are on TV, on buses, on websites, in games and in videos. Companies spend huge amounts of money on them. They do this for one reason: they want us to buy.

Adverts use many clever tricks. It helps to know them.

First, they show happy people. The family eating the cereal is always smiling. The person with the new phone has lots of friends. The message is: buy this, and you will be happy too.

Second, they use famous people. When a famous footballer wears some shoes, many young people want the same ones. But the footballer is paid to wear them.

Third, they say "only today" or "only a few left". This makes us feel we must buy quickly, before we have time to think.

Fourth, some adverts do not look like adverts. A video maker may say that a toy is great, but the toy company may have paid for the video. In many countries, the video must tell you this, but the message can be very small.

Adverts are not all bad. They can tell us about new things. But before you buy, ask yourself: Do I really need this? Or does the advert just make me feel that I do?`,
      glossed: ["adverts", "advert", "websites", "amounts", "tricks", "cereal", "message", "footballer", "maker"],
      questions: [
        [
          ["Why do companies make adverts?", "公司为什么做广告？"],
          ["They want us to buy", "想让我们买东西"],
          [
            ["They want to make art", "想创作艺术"],
            ["They want to help us sleep", "想帮我们睡觉"],
          ],
          ['"They do this for one reason: they want us to buy."', "他们这样做只有一个原因：想让我们买东西。"],
        ],
        [
          ["Why does a famous footballer wear some shoes in an advert?", "有名的足球运动员为什么在广告里穿某款鞋？"],
          ["He is paid to wear them", "他是拿了钱才穿的"],
          [
            ["They are his favorite", "那是他最喜欢的"],
            ["He made them", "是他做的"],
          ],
          ['"But the footballer is paid to wear them."', "但这位足球运动员是拿了钱才穿的。"],
        ],
        [
          ["What should you ask yourself before you buy?", "买东西前应该问自己什么？"],
          ["Do I really need this?", "我真的需要这个吗？"],
          [
            ["Is it on TV?", "电视上有吗？"],
            ["Is it red?", "它是红色的吗？"],
          ],
          ['"But before you buy, ask yourself: Do I really need this?"', "但买之前问问自己：我真的需要它吗？"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-price-of-a-mistake",
      title: ["The Price of a Mistake", "一个错误的代价"],
      body: `Last month, I wanted a new game for my computer. The game cost one hundred and fifty yuan in the shop, but I found a website that sold it for only thirty yuan.

"That's very cheap," my mom said. "Be careful. If something looks too good to be true, it usually is."

I didn't listen. I typed the card number of my mom into the website. I waited for the game, but nothing came. Two days later, my mom got a message from the bank. Someone had used her card to buy things in another country, more than one thousand yuan!

My mom called the bank at once. The bank stopped the card and sent her a new one. Luckily, the bank gave the money back, because she called quickly. But I felt terrible.

My dad sat down with me and explained some rules. Only buy from shops and websites that you know. Look for reviews from other buyers. Never give card numbers or passwords to a website that you do not trust. And always ask a parent before you pay for anything online.

In the end, I bought the game in the real shop with my own money. It cost more, but I learned something that was worth much more than one hundred and fifty yuan.`,
      glossed: ["yuan", "savings", "website", "websites", "luckily", "reviews", "buyers", "passwords"],
      questions: [
        [
          ["What did Mom say about the cheap website?", "妈妈对那个便宜的网站说了什么？"],
          ["If something looks too good to be true, it usually is", "好得难以置信的东西，通常就是假的"],
          [
            ["It was a very good website", "那是个很好的网站"],
            ["The game was free", "游戏是免费的"],
          ],
          ['"If something looks too good to be true, it usually is."', "看起来好得难以置信的东西，通常就是假的。"],
        ],
        [
          ["Why did the bank give the money back?", "银行为什么把钱退了回来？"],
          ["Because Mom called quickly", "因为妈妈很快打了电话"],
          [
            ["Because the game was good", "因为游戏很好"],
            ["Because the writer asked", "因为作者要求"],
          ],
          ['"Luckily, the bank gave the money back, because she called quickly."', "幸好妈妈很快打了电话，银行把钱退了回来。"],
        ],
        [
          ["What is one of Dad's rules?", "爸爸的规则之一是什么？"],
          ["Ask a parent before you pay for anything online", "网上付钱前先问父母"],
          [
            ["Always buy the cheapest game", "总是买最便宜的游戏"],
            ["Never use a computer", "永远别用电脑"],
          ],
          ['"Always ask a parent before you pay for anything online."', "网上付钱前一定要先问父母。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-when-shells-were-money",
      title: ["When Shells Were Money", "贝壳当钱的时候"],
      body: `Before there were coins and paper money, people used many different things to buy and sell. One of the most common was a small, shiny shell called a cowrie.

Cowrie shells come from the warm seas of the Indian Ocean. For thousands of years, people used them as money in China, India and many parts of Africa. They were small and light, so people could carry them easily. They were hard and did not break. And they were difficult to copy, because you could not make them. You had to find them in the sea.

In China, shells were so important that you can still see them in the Chinese language. The old character for "shell" is part of many characters about money. You can find it in "buy", "sell" and "expensive".

People also used other things as money: salt, cows, rice and even large stones. But these were not always easy. You cannot cut a cow in half to buy something small!

Slowly, people started to use metal coins instead. Metal was strong, and coins could be made in exact sizes. Later came paper money, and today many people pay with their phones.

In some places, people still wear cowrie shells. They remind us of a time when shells were money.`,
      names: ["Indian", "Ocean", "China", "India", "Africa", "Chinese"],
      glossed: ["shell", "shells", "shiny", "cowrie", "copy", "character", "characters", "metal", "exact", "remind"],
      questions: [
        [
          ["Where do cowrie shells come from?", "货贝来自哪里？"],
          ["The warm seas of the Indian Ocean", "印度洋温暖的海域"],
          [
            ["Rivers in China", "中国的河流"],
            ["Cold seas in the north", "北方寒冷的海"],
          ],
          ['"Cowrie shells come from the warm seas of the Indian Ocean."', "货贝来自印度洋温暖的海域。"],
        ],
        [
          ["Why were shells difficult to copy?", "为什么贝壳很难仿造？"],
          ["You could not make them; you had to find them", "人造不出来，只能在海里找"],
          [
            ["They were too big", "太大了"],
            ["They were too expensive", "太贵了"],
          ],
          ['"And they were difficult to copy, because you could not make them."', "而且它们很难仿造，因为人造不出来。"],
        ],
        [
          ["Where can you still see shells in China today?", "今天在中国哪里还能看到贝壳的影子？"],
          ["In the Chinese characters about money", "在和钱有关的汉字里"],
          [
            ["On every coin", "在每枚硬币上"],
            ["In every bank", "在每家银行里"],
          ],
          [
            '"In China, shells were so important that you can still see them in the Chinese language."',
            "在中国，贝壳非常重要，今天在汉语里还能看到它们。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-why-a-piggy-bank",
      title: ["Why a Piggy Bank?", "为什么是小猪存钱罐？"],
      body: `Many children have a piggy bank: a small box in the shape of a pig, with a hole in the top for coins. But why is it a pig? Why not a cat or a dog?

No one knows for sure, but there is a popular story. Hundreds of years ago in England, people made pots and dishes from a cheap orange clay called "pygg". People often kept their spare coins in a pygg jar in the kitchen. Over time, the word "pygg" began to sound like "pig". Later, people who made pots began to make the jars in the shape of a pig, as a joke. Some experts are not sure that this story is true, but it is a good one.

Pigs were also important in many countries as a sign of good luck and wealth. In parts of Asia and Europe, a fat pig meant that a family had enough to eat.

Many old piggy banks had no hole at the bottom. To get the money out, you had to break the pig. This was a good way to stop people from spending their savings too quickly.

Today, most piggy banks have a small door at the bottom. But the idea is still the same: put a little money in every week, and watch your savings grow.`,
      names: ["England", "Asia", "Europe", "Indonesia", "Germany"],
      glossed: ["piggy", "coins", "clay", "pygg", "spare", "jar", "jars", "experts", "wealth", "savings"],
      questions: [
        [
          ['What was "pygg"?', '"pygg"是什么？'],
          ["A cheap orange clay", "一种便宜的橙色黏土"],
          [
            ["A kind of pig", "一种猪"],
            ["A kind of coin", "一种硬币"],
          ],
          ["\"People made pots and dishes from a cheap orange clay called 'pygg'.\"", '人们用一种叫"pygg"的便宜橙色黏土做锅碗。'],
        ],
        [
          ["What did a fat pig mean in parts of Asia and Europe?", "在亚洲和欧洲的一些地方，肥猪意味着什么？"],
          ["A family had enough to eat", "一家人吃得饱"],
          [
            ["A family was poor", "一家人很穷"],
            ["It was going to rain", "要下雨了"],
          ],
          [
            '"In parts of Asia and Europe, a fat pig meant that a family had enough to eat."',
            "在亚洲和欧洲的一些地方，肥猪意味着一家人吃得饱。",
          ],
        ],
        [
          ["Why did many old piggy banks have no hole at the bottom?", "为什么很多老式存钱罐底部没有洞？"],
          ["To stop people from spending their savings too quickly", "防止人们太快花掉积蓄"],
          [
            ["Because pot makers forgot", "因为做罐子的人忘了"],
            ["To make them cheaper", "为了更便宜"],
          ],
          ['"This was a good way to stop people from spending their savings too quickly."', "这是防止人们太快花掉积蓄的好办法。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-tricks-to-steal-your-money",
      title: ["Tricks to Steal Your Money", "骗钱的花招"],
      body: `Every day, people lose money to tricks on the internet and on the phone. These tricks are called scams. The people who do them are clever, and anyone can be fooled, young or old. But if you know the common tricks, you can stay safe.

"You have won a prize!" A message says you have won a phone or money. You only need to pay a small fee, or click a link. But there is no prize. If you never entered a competition, you cannot win it.

"Hi, it is me." A message seems to come from a friend or family member. They say they have lost their phone and need money quickly. Always call them on their old number to check.

"Your account has a problem." A message looks like it comes from a bank or a game. It asks for your password or a special code. A real bank will never ask for these.

"Very cheap!" A website sells new phones or shoes for half the price. You pay, but nothing arrives.

Remember these rules. Never share passwords or codes. Do not click links in strange messages. Take your time, because scammers want you to hurry. And if something sounds too good to be true, it probably is. Always ask an adult.`,
      glossed: [
        "tricks",
        "internet",
        "scams",
        "fooled",
        "prize",
        "fee",
        "click",
        "link",
        "competition",
        "member",
        "account",
        "password",
        "code",
        "website",
        "rules",
        "passwords",
        "codes",
        "links",
        "scammers",
        "hurry",
        "probably",
        "adult",
      ],
      questions: [
        [
          ['What does a "prize" message ask you to do?', "“中奖”消息让你做什么？"],
          ["Pay a small fee or click a link", "付一笔小费用或点一个链接"],
          [
            ["Go to the bank", "去银行"],
            ["Call the police", "报警"],
          ],
          ['"You only need to pay a small fee, or click a link."', "你只需要付一笔小费用，或者点一个链接。"],
        ],
        [
          ["What will a real bank never ask for?", "真正的银行绝不会要什么？"],
          ["Your password or a special code", "你的密码或验证码"],
          [
            ["Your name", "你的名字"],
            ["Your money in a shop", "你在商店里的钱"],
          ],
          ['"A real bank will never ask for these."', "真正的银行绝不会要这些。"],
        ],
        [
          ["What do scammers want you to do?", "骗子想让你做什么？"],
          ["Hurry", "赶快行动"],
          [
            ["Take your time", "慢慢来"],
            ["Ask an adult", "问大人"],
          ],
          ['"Take your time, because scammers want you to hurry."', "不要着急，因为骗子就是想让你赶快。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-why-tickets-cost-more-later",
      title: ["Why Tickets Cost More Later", "为什么票越晚买越贵"],
      body: `In March, my family wanted to fly to Hainan for the summer holiday. My dad looked at tickets online. A ticket cost eight hundred yuan. "That's a bit expensive," he said. "Let's wait and see."

We waited. In May, he looked again. Now the same ticket cost one thousand two hundred yuan! In June, it cost one thousand six hundred. Dad was not happy. "Why do prices go up like this?" I asked.

My aunt works for an airline, so I asked her. She explained that airlines change their prices all the time. A plane has a fixed number of seats. When there are many empty seats, the airline sells them cheaply to fill them. As the seats are sold and the flight gets nearer, there are not many seats left, and the price goes up. Also, many people want to travel during the holidays, so prices are higher then.

"So the best time to buy is early," my aunt said. "But sometimes, if a flight is not full, there are cheap tickets at the last minute. It is a bit like a game."

Hotels, trains and concerts often work in the same way. Now my dad buys tickets as soon as we know our plans. Next year, we will book in March!`,
      names: ["March", "Hainan", "May", "June"],
      glossed: ["yuan", "airline", "airlines", "fixed", "cheaply", "flight", "concerts", "book"],
      questions: [
        [
          ["What happened to the ticket price from March to June?", "从三月到六月票价怎样了？"],
          ["It went up from 800 to 1,600 yuan", "从八百元涨到一千六百元"],
          [
            ["It went down", "降了"],
            ["It stayed the same", "没变"],
          ],
          ['"In June, it cost one thousand six hundred."', "六月时，票价涨到一千六百元。"],
        ],
        [
          ["Why do airlines sell seats cheaply at first?", "航空公司为什么一开始便宜卖座位？"],
          ["To fill the many empty seats", "为了填满许多空座"],
          [
            ["Because the planes are old", "因为飞机旧了"],
            ["Because nobody likes flying", "因为没人喜欢坐飞机"],
          ],
          ['"When there are many empty seats, the airline sells them cheaply to fill them."', "空座很多时，航空公司就便宜卖票来坐满。"],
        ],
        [
          ["What does the family do now?", "这家人现在怎么做？"],
          ["Buy tickets as soon as they know their plans", "一确定计划就买票"],
          [
            ["Always wait until the last minute", "总是等到最后一刻"],
            ["Never fly again", "再也不坐飞机"],
          ],
          ['"Now my dad buys tickets as soon as we know our plans."', "现在我们一确定计划，爸爸就买票。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-first-coins",
      title: ["The First Coins", "最早的硬币"],
      body: `Today, we use coins every day, or we pay with our phones. But long ago, there were no coins at all. How did people buy things?

At first, people traded. A farmer could give a bag of rice for a pair of shoes. But this was not always easy. What if the shoemaker did not want rice? Later, people used other things as money, such as shells, salt, cows and pieces of metal. In ancient China, people used small shells called cowries as money. That is why many Chinese characters about money have the shell character in them.

The first coins in the world were probably made in Lydia, a small kingdom in what is now Turkey, more than two thousand six hundred years ago. They were made from a mix of gold and silver, and they had a picture of a lion on them. The picture showed that the king promised the coin was real and had the right weight.

At around the same time, people in China began to use metal money too, but it did not look like round coins. Some pieces were shaped like small knives or spades. Later, Chinese coins were round with a square hole in the middle, so people could carry many of them on a string.`,
      names: ["Lydia", "Turkey", "China", "Chinese"],
      glossed: [
        "coins",
        "coin",
        "traded",
        "shoemaker",
        "shells",
        "shell",
        "metal",
        "ancient",
        "cowries",
        "characters",
        "character",
        "kingdom",
        "silver",
        "lion",
        "weight",
        "shaped",
        "knives",
        "spades",
        "square",
        "string",
      ],
      questions: [
        [
          ["What was a problem with trading?", "以物易物有什么问题？"],
          ["The other person might not want what you had", "对方可能不想要你的东西"],
          [
            ["Rice was too cheap", "米太便宜"],
            ["There were no farmers", "没有农民"],
          ],
          ['"What if the shoemaker did not want rice?"', "如果鞋匠不想要米怎么办？"],
        ],
        [
          ["Where were the first coins probably made?", "最早的硬币可能是在哪里制造的？"],
          ["In Lydia, in what is now Turkey", "在吕底亚，即今天的土耳其"],
          [
            ["In China", "在中国"],
            ["In Spain", "在西班牙"],
          ],
          [
            '"The first coins in the world were probably made in Lydia, a small kingdom in what is now Turkey."',
            "世界上最早的硬币可能是在吕底亚制造的，那是今天土耳其境内的一个小王国。",
          ],
        ],
        [
          ["Why did later Chinese coins have a square hole?", "后来的中国硬币为什么有方孔？"],
          ["So people could carry many of them on a string", "方便用绳子串起来携带"],
          [
            ["To make them lighter", "让它们更轻"],
            ["Because the king liked squares", "因为国王喜欢方形"],
          ],
          [
            '"Chinese coins were round with a square hole in the middle, so people could carry many of them on a string."',
            "中国硬币是圆形的，中间有方孔，方便用绳子串起来携带。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-where-the-bank-puts-your-money",
      title: ["Where the Bank Puts Your Money", "银行把你的钱放在哪里"],
      body: `When you put money in a bank, many children imagine that it sits in a box with your name on it. But that is not true. Most of the money does not stay in the bank at all.

A bank is a kind of shop for money. Many people put their savings in it. The bank keeps a small part of this money ready, in case people want to take some out. It lends the rest to other people.

Who borrows it? A family that wants to buy a home. A young woman who wants to open a cafe. A farmer who needs a new machine. These people must pay the money back slowly, often over many years. They also pay the bank extra money for using it. This extra money is called interest.

The bank uses part of the interest to pay its workers. It also gives a smaller part to the people who saved their money there. That is why your savings grow a little every year.

So your money is not asleep. It is helping someone build a house or start a business. And when you want your money back, the bank gives it to you. It has the money ready.`,
      glossed: ["imagine", "savings", "lends", "borrows", "cafe", "machine", "extra", "interest", "asleep", "business"],
      questions: [
        [
          ["What does the bank do with most of the money?", "银行用大部分钱做什么？"],
          ["It lends it to other people", "借给别人"],
          [
            ["It keeps it in a box", "放在一个盒子里"],
            ["It gives it to its workers", "发给员工"],
          ],
          ['"It lends the rest to other people."', "它把其余的钱借给别人。"],
        ],
        [
          ["What is interest?", "利息是什么？"],
          ["Extra money paid for using money", "为使用钱多付的钱"],
          [
            ["The name of a bank", "一家银行的名字"],
            ["Money that you find", "捡到的钱"],
          ],
          ['"This extra money is called interest."', "这笔多付的钱叫作利息。"],
        ],
        [
          ["Why do savings grow a little every year?", "存款为什么每年会增加一点？"],
          ["The bank gives savers part of the interest", "银行把一部分利息给存钱的人"],
          [
            ["The coins get bigger", "硬币变大了"],
            ["The government adds money", "政府往里加钱"],
          ],
          ['"It also gives a smaller part to the people who saved their money there."', "它还把一小部分给在那里存钱的人。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-why-we-pay-taxes",
      title: ["Why We Pay Taxes", "我们为什么纳税"],
      body: `When adults get paid for their work, they do not keep all of their money. Part of it goes to the government. When people buy things in shops, part of the price often goes to the government too. This money is called tax.

Nobody likes to give money away. So why do we pay taxes?

Think about your day. You walk to school on a road with street lights. At school, a teacher helps you learn. In the afternoon, you play in a public park. If there is a fire, firefighters come. If you are badly hurt, an ambulance takes you to hospital. Who pays for all of these things? Mostly, taxes do.

Taxes pay for roads, schools, hospitals, the police and much more. They also help people who are old, ill or without work. No family could pay for a road or a hospital alone. But when millions of people each pay a part, a country can build them together.

People do not all pay the same amount. In many countries, people who earn more pay more.

People often argue about taxes. How much should we pay? What should the money be spent on? These are big questions. Everyone can have an opinion, and in many countries people vote on them.`,
      glossed: [
        "adults",
        "government",
        "tax",
        "taxes",
        "public",
        "firefighters",
        "ambulance",
        "mostly",
        "amount",
        "earn",
        "argue",
        "spent",
        "opinion",
        "vote",
      ],
      questions: [
        [
          ["What is tax?", "税是什么？"],
          ["Money that goes to the government", "交给政府的钱"],
          [
            ["Money you find on the road", "路上捡的钱"],
            ["Money for a birthday", "生日的钱"],
          ],
          ['"This money is called tax."', "这笔钱叫作税。"],
        ],
        [
          ["What do taxes pay for?", "税用来支付什么？"],
          ["Roads, schools and hospitals", "道路、学校和医院"],
          [
            ["Toys for children", "孩子的玩具"],
            ["Holidays for families", "家庭度假"],
          ],
          ['"Taxes pay for roads, schools, hospitals, the police and much more."', "税用来支付道路、学校、医院、警察等等。"],
        ],
        [
          ["Who pays more tax in many countries?", "在很多国家谁交的税更多？"],
          ["People who earn more", "挣得多的人"],
          [
            ["Children", "孩子"],
            ["People who are ill", "生病的人"],
          ],
          ['"In many countries, people who earn more pay more."', "在很多国家，挣得多的人交得多。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-which-box-is-cheaper",
      title: ["Which Box Is Cheaper?", "哪一盒更便宜？"],
      body: `In the supermarket, Lily wanted to buy rice. There were two bags of the same rice. The small bag cost twelve yuan for two kilos. The big bag cost twenty-five yuan for five kilos.

"The small bag is cheaper," said her brother Sam.

"Is it?" said Lily. "Let us check."

She did a simple sum. The small bag cost twelve yuan for two kilos, so one kilo cost six yuan. The big bag cost twenty-five yuan for five kilos, so one kilo cost five yuan. The big bag was cheaper for each kilo!

This is called the unit price. It is the price for one kilo, one liter or one piece. Many supermarkets show it on a small label on the shelf. It helps you compare products of different sizes.

But a bigger pack is not always the best choice. Lily asked herself some questions. Will we use all of it before it goes bad? Do we have space to keep it? Do we have enough money today? Rice lasts a long time, so the big bag was a good choice. But a big bag of bread or fruit could go bad first, and then you waste money.

They bought the big bag. Sam carried it home.`,
      names: ["Lily", "Sam"],
      glossed: [
        "supermarket",
        "yuan",
        "kilos",
        "kilo",
        "sum",
        "unit",
        "liter",
        "supermarkets",
        "label",
        "shelf",
        "compare",
        "products",
        "pack",
        "choice",
        "space",
        "lasts",
        "waste",
      ],
      questions: [
        [
          ["How much did one kilo cost in the small bag?", "小袋米每公斤多少钱？"],
          ["Six yuan", "六元"],
          [
            ["Five yuan", "五元"],
            ["Twelve yuan", "十二元"],
          ],
          ['"The small bag cost twelve yuan for two kilos, so one kilo cost six yuan."', "小袋两公斤十二元，所以每公斤六元。"],
        ],
        [
          ["What is the unit price?", "单价是什么？"],
          ["The price for one kilo, one liter or one piece", "每公斤、每升或每件的价格"],
          [
            ["The price of the biggest bag", "最大一袋的价格"],
            ["The price after a sale", "打折后的价格"],
          ],
          ['"It is the price for one kilo, one liter or one piece."', "它是一公斤、一升或一件的价格。"],
        ],
        [
          ["Why was the big bag a good choice for rice?", "为什么大袋米是个好选择？"],
          ["Rice lasts a long time", "米可以放很久"],
          [
            ["It was lighter", "它更轻"],
            ["Sam liked the color", "萨姆喜欢它的颜色"],
          ],
          ['"Rice lasts a long time, so the big bag was a good choice."', "米能放很久，所以大袋是个好选择。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-charity-run",
      title: ["The Charity Run", "慈善跑"],
      body: `Last spring, our school organized a charity run. The money was for a school in a mountain village that needed new books and computers.

The idea was simple. Each student had to run around the school field as many times as possible in one hour. Before the run, we asked our family and friends to sponsor us. A sponsor promises to give some money for each lap you run. For example, my aunt promised two yuan for every lap. My grandparents promised five yuan for every lap!

I practiced every evening for three weeks. On the day of the run, the weather was hot. The first ten laps were easy. Then my legs began to hurt. My friends and I ran together and helped each other. Our teachers stood at the side and cheered. Some parents gave us water.

In one hour, I ran twenty-two laps. That was almost nine kilometers! Then I visited all my sponsors. I collected one hundred and ninety-eight yuan. The whole school collected more than thirty thousand yuan.

Two months later, we got a video from the village school. The children were holding their new books and smiling. They said, "Thank you!" It was the best moment of all. I felt that my tired legs were worth it.`,
      glossed: ["charity", "organized", "sponsor", "sponsors", "lap", "laps", "yuan", "collected"],
      questions: [
        [
          ["What was the money for?", "这笔钱是做什么用的？"],
          ["A mountain village school that needed books and computers", "一所需要书和电脑的山村学校"],
          [
            ["A new sports field", "一个新运动场"],
            ["A school trip", "一次学校旅行"],
          ],
          [
            '"The money was for a school in a mountain village that needed new books and computers."',
            "这笔钱是给一所需要新书和电脑的山村学校的。",
          ],
        ],
        [
          ["What does a sponsor do?", "赞助人做什么？"],
          ["Promises to give money for each lap you run", "承诺你每跑一圈就捐一些钱"],
          [
            ["Runs with you", "和你一起跑"],
            ["Gives you water", "给你水"],
          ],
          ['"A sponsor promises to give some money for each lap you run."', "赞助人承诺你每跑一圈就捐一些钱。"],
        ],
        [
          ["How much did the writer collect?", "作者筹到了多少钱？"],
          ["198 yuan", "一百九十八元"],
          [
            ["Thirty thousand yuan", "三万元"],
            ["Twenty-two yuan", "二十二元"],
          ],
          ['"I collected one hundred and ninety-eight yuan."', "我筹到了一百九十八元。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-sharing-the-risk",
      title: ["Sharing the Risk", "分担风险"],
      body: `Imagine that one hundred families live in a village. Every year, one house in the village catches fire. Nobody knows which house it will be. A new house costs one hundred thousand yuan. For one family, that is a terrible loss.

But what if every family pays one thousand yuan into a shared box each year? Then the box has one hundred thousand yuan. When a house burns, the family gets the money and builds a new one. Every family pays a little, and nobody loses everything.

This is the idea of insurance. People pay a little money to an insurance company every month or year. This money is called a premium. If something bad happens to them, the company pays for the damage. Most people never have a fire, so their money helps the few who do.

You can buy insurance for many things. There is insurance for cars, homes and health. Travelers buy insurance in case they get ill abroad or lose their bags. In many countries, drivers must have car insurance by law.

Insurance does not stop bad things. But it means that one bad day does not destroy a family.

Before you buy it, read what it pays for. Also read what it does not pay for.`,
      glossed: ["yuan", "imagine", "terrible", "loss", "burns", "insurance", "premium", "damage", "travelers", "abroad", "law", "destroy"],
      questions: [
        [
          ["What happens to the money in the shared box?", "共用箱子里的钱怎么用？"],
          ["It goes to the family whose house burns", "给房子着火的那家人"],
          [
            ["It is shared by everyone at the end", "最后大家分"],
            ["It goes to the village leader", "给村长"],
          ],
          ['"When a house burns, the family gets the money and builds a new one."', "当一座房子着火，那家人拿到钱，盖一座新房。"],
        ],
        [
          ["What is a premium?", "保费是什么？"],
          ["Money you pay to an insurance company", "你付给保险公司的钱"],
          [
            ["Money the company gives you", "公司给你的钱"],
            ["A kind of house", "一种房子"],
          ],
          ['"This money is called a premium."', "这笔钱叫作保费。"],
        ],
        [
          ["Why do travelers buy insurance?", "旅行者为什么买保险？"],
          ["In case they get ill or lose their bags", "以防生病或丢包"],
          [
            ["To get cheaper tickets", "为了买更便宜的票"],
            ["To travel faster", "为了走得更快"],
          ],
          ['"Travelers buy insurance in case they get ill abroad or lose their bags."', "旅行者买保险，以防在国外生病或丢包。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-keep-the-receipt",
      title: ["Keep the Receipt", "留好小票"],
      body: `A receipt is a small piece of paper that you get when you buy something. It shows what you bought, the price, the date and the name of the shop. Many people throw it away at once. But my mom always says, "Keep the receipt!" Last month, I learned why.

I bought a pair of sports shoes for three hundred yuan. After only two weeks, the bottom of one shoe started to come off. I was angry. I wanted to take them back to the shop, but I could not remember where I put the receipt.

I looked everywhere: in my bag, in my desk and in my coat. At last, I found it in the pocket of my jeans. It was a little wet from the washing machine, but I could still read it.

At the shop, the assistant looked at the shoes and the receipt. "These were bought only two weeks ago," she said. "You can have new shoes or your money back." I chose new shoes.

My mom also checks receipts carefully. Once at the supermarket, she found that the cashier had charged her twice for the same bottle of oil. She showed the receipt, and they gave her the money back.

Now I keep every receipt in a small box, at least for a few weeks.`,
      glossed: ["receipt", "receipts", "yuan", "jeans", "assistant", "carefully", "supermarket", "cashier", "charged"],
      questions: [
        [
          ["What does a receipt show?", "小票上有什么？"],
          ["What you bought, the price, the date and the shop", "买了什么、价格、日期和店名"],
          [
            ["Your name and address", "你的名字和地址"],
            ["Only the price", "只有价格"],
          ],
          ['"It shows what you bought, the price, the date and the name of the shop."', "它显示你买了什么、价格、日期和店名。"],
        ],
        [
          ["Where did the writer find the receipt?", "作者在哪里找到了小票？"],
          ["In the pocket of the jeans", "在牛仔裤口袋里"],
          [
            ["In the desk", "在书桌里"],
            ["In the shoe box", "在鞋盒里"],
          ],
          ['"At last, I found it in the pocket of my jeans."', "最后我在牛仔裤口袋里找到了它。"],
        ],
        [
          ["What mistake did Mom find at the supermarket?", "妈妈在超市发现了什么错误？"],
          ["She was charged twice for one bottle of oil", "一瓶油收了她两次钱"],
          [
            ["The oil was too old", "油过期了"],
            ["She got too much money back", "找给她的钱太多"],
          ],
          ['"She found that the cashier had charged her twice for the same bottle of oil."', "她发现收银员把同一瓶油收了她两次钱。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-buy-one-get-one-free",
      title: ["Buy One, Get One Free", "买一送一"],
      body: `Shops know many ways to make us spend more money. One of the most common is the special offer. You have seen them: "Buy one, get one free!" "Three for the price of two!" "Fifty percent off!"

Some offers are really good. If you need two bottles of shampoo, and you can get the second one free, you save money.

But often, offers make us buy things that we do not need. Leo went to the shop to buy one bag of crisps. He saw a sign: "Buy two, get one free." He bought three bags. He did not need three bags, and he spent more money than he planned. Then he ate all three bags in two days.

Here is a simple question to ask: "Would I buy this if there was no offer?" If the answer is no, the offer is not saving you money. It is making you spend money.

Also check the price carefully. Sometimes, the "sale" price is the same as the normal price in another shop. And some shops raise the price before a sale, then make it lower again.

Another trick is the time limit: "Only today!" Shops want you to hurry, so you do not think. Take your time. A good deal will still be good tomorrow.`,
      names: ["Leo"],
      glossed: [
        "spend",
        "offer",
        "offers",
        "percent",
        "shampoo",
        "crisps",
        "sign",
        "spent",
        "simple",
        "normal",
        "raise",
        "trick",
        "limit",
        "hurry",
        "deal",
      ],
      questions: [
        [
          ["What did Leo go to buy?", "利奥去买什么？"],
          ["One bag of crisps", "一袋薯片"],
          [
            ["Three bottles of shampoo", "三瓶洗发水"],
            ["Two bags of rice", "两袋米"],
          ],
          ['"Leo went to the shop to buy one bag of crisps."', "利奥去商店买一袋薯片。"],
        ],
        [
          ["What question should you ask about an offer?", "遇到优惠时应该问什么问题？"],
          ["Would I buy this with no offer?", "没有优惠我还会买吗？"],
          [
            ["Is the shop big?", "商店大吗？"],
            ["Is it my favorite color?", "是我喜欢的颜色吗？"],
          ],
          [
            '"Here is a simple question to ask: "Would I buy this if there was no offer?""',
            "有一个简单的问题可以问：“如果没有优惠，我还会买吗？”",
          ],
        ],
        [
          ['Why do shops say "Only today"?', "商店为什么说“仅限今天”？"],
          ["They want you to hurry", "他们想让你赶快买"],
          [
            ["They close tomorrow", "他们明天关门"],
            ["The food goes bad", "食物会坏"],
          ],
          ['"Shops want you to hurry, so you do not think."', "商店想让你赶快，这样你就不会多想。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-pay-later-pay-more",
      title: ["Pay Later, Pay More", "晚付，多付"],
      body: `Many shops and apps today let you buy something now and pay for it later. Credit cards work in a similar way. It feels easy. You get the new phone or the new shoes today, and you worry about the money next month.

But there is a catch. When you borrow money, you usually pay interest. That means you pay back more than you borrowed. And if you are late, you often pay extra fees too.

Let us look at an example. Mia bought a phone for three thousand yuan with a credit card. She could only pay back two hundred yuan a month. Because of the interest, she paid for more than a year and a half. In the end, the phone cost her more than three thousand five hundred yuan. By then, it was already old.

Borrowing is not always bad. Most people borrow to buy a house, and some borrow to study. These things can make life better for many years. But borrowing for things that you want, not things that you need, can be a trap.

Before you buy something on credit, ask yourself: "Can I wait and save for it?" Often, the answer is yes. And when you finally buy it with your own money, it feels much better.`,
      names: ["Mia"],
      glossed: [
        "apps",
        "credit",
        "similar",
        "catch",
        "borrow",
        "interest",
        "borrowed",
        "extra",
        "fees",
        "yuan",
        "borrowing",
        "trap",
        "finally",
      ],
      questions: [
        [
          ["What does interest mean?", "利息是什么意思？"],
          ["You pay back more than you borrowed", "你还的比借的多"],
          [
            ["You pay back less", "你还得更少"],
            ["You get a free gift", "你得到免费礼物"],
          ],
          ['"That means you pay back more than you borrowed."', "这意味着你还的钱比借的多。"],
        ],
        [
          ["How much did the phone cost Mia in the end?", "最后这部手机花了米娅多少钱？"],
          ["More than three thousand five hundred yuan", "三千五百多元"],
          [
            ["Three thousand yuan", "三千元"],
            ["Two hundred yuan", "两百元"],
          ],
          ['"In the end, the phone cost her more than three thousand five hundred yuan."', "最后，这部手机花了她三千五百多元。"],
        ],
        [
          ["What should you ask before you buy on credit?", "用信用卡买东西前应该问什么？"],
          ["Can I wait and save for it?", "我能等一等，存钱再买吗？"],
          [
            ["Is it the newest one?", "它是最新款吗？"],
            ["Do my friends have one?", "我的朋友有吗？"],
          ],
          [
            '"Before you buy something on credit, ask yourself: "Can I wait and save for it?""',
            "用信用卡买东西之前，问问自己：“我能等一等，存钱再买吗？”",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-renting-instead-of-buying",
      title: ["Rent It or Buy It?", "租还是买？"],
      body: `When you need something, you usually buy it. But sometimes it is better to rent it. When you rent something, you pay to use it for a short time, and then you give it back.

Last winter, my family went skiing for the first time. We needed skis, boots, poles and helmets for four people. New ones would cost thousands of yuan. My dad said, "We don't know if we will like skiing. Let's rent them." At the ski center, we paid about one hundred yuan each for a day. We were happy with that choice, because my mom did not enjoy skiing at all!

Renting is a good idea for things you only use a few times. People rent costumes for parties, tools for fixing the house and suits for weddings. Students sometimes rent books for a term. In many cities, people rent bikes for a short ride.

But renting is not always cheaper. My cousin rented a guitar for a year. He paid sixty yuan every month, so he paid seven hundred and twenty yuan in all. A new guitar costs about six hundred yuan! "I should have bought one," he said.

So before you decide, ask yourself two questions: How often will I use it? And how long will I need it?`,
      glossed: [
        "rent",
        "rented",
        "renting",
        "skiing",
        "skis",
        "ski",
        "boots",
        "poles",
        "helmets",
        "yuan",
        "costumes",
        "suits",
        "weddings",
        "term",
        "cousin",
        "guitar",
      ],
      questions: [
        [
          ["What does it mean to rent something?", "租东西是什么意思？"],
          ["Pay to use it for a short time, then give it back", "付钱用一段时间，然后归还"],
          [
            ["Get it for free", "免费得到"],
            ["Buy it and sell it again", "买来再卖掉"],
          ],
          [
            '"When you rent something, you pay to use it for a short time, and then you give it back."',
            "租东西就是付钱用一段时间，然后归还。",
          ],
        ],
        [
          ["Why did the family rent ski things?", "这家人为什么租滑雪用具？"],
          ["They did not know if they would like skiing", "他们不知道会不会喜欢滑雪"],
          [
            ["The shop had no skis to sell", "商店没有滑雪板卖"],
            ["Their old skis were broken", "他们的旧滑雪板坏了"],
          ],
          ["\"We don't know if we will like skiing. Let's rent them.\"", "我们不知道会不会喜欢滑雪，还是租吧。"],
        ],
        [
          ["Why was renting the guitar a bad idea?", "为什么租吉他不划算？"],
          ["He paid more than the price of a new guitar", "他付的钱比新吉他还贵"],
          [
            ["The guitar was broken", "吉他坏了"],
            ["He did not like music", "他不喜欢音乐"],
          ],
          [
            '"He paid sixty yuan every month, so he paid seven hundred and twenty yuan in all. A new guitar costs about six hundred yuan!"',
            "他每月付六十元，一共付了七百二十元，而一把新吉他才六百元左右！",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-shopping-list",
      title: ["The Power of a Shopping List", "购物清单的力量"],
      body: `Do you ever go to the supermarket for milk and come home with ten things? You are not alone. Supermarkets are designed to make us buy more.

Think about where the milk and bread are. They are usually at the back of the shop. To get them, you must walk past many other things. Sweets and snacks are often near the checkout, where children wait with their parents. Expensive products are put at eye level, and cheaper ones are often on the bottom shelf. Even the music and the smell of fresh bread can make us buy more.

The best way to fight back is simple: a shopping list.

Before you go, check what you already have at home. Look in the fridge and the cupboards. Then write down what you really need. In the shop, buy only the things on your list.

A few more tips can help. Do not go shopping when you are hungry. Hungry people buy more snacks. Look at the bottom shelf. Compare the prices of different brands. And if you can, leave the children at home!

The Wang family tried this for one month. They wrote a list every week and did not buy anything else. At the end of the month, they had saved four hundred yuan.`,
      names: ["Wang"],
      glossed: [
        "supermarket",
        "designed",
        "sweets",
        "snacks",
        "checkout",
        "products",
        "level",
        "cheaper",
        "shelf",
        "smell",
        "fridge",
        "cupboards",
        "tips",
        "compare",
        "brands",
        "yuan",
      ],
      questions: [
        [
          ["Why are milk and bread at the back of the shop?", "牛奶和面包为什么放在商店后面？"],
          ["So you walk past many other things", "让你经过很多其他东西"],
          [
            ["Because they are cold", "因为它们是冷的"],
            ["Because they are cheap", "因为它们便宜"],
          ],
          ['"To get them, you must walk past many other things."', "为了拿到它们，你必须经过很多其他东西。"],
        ],
        [
          ["Why should you not go shopping when you are hungry?", "为什么饿的时候不要去购物？"],
          ["Hungry people buy more snacks", "饿的人会买更多零食"],
          [
            ["The shop is closed", "商店关门了"],
            ["You walk slowly", "你走得慢"],
          ],
          ['"Hungry people buy more snacks."', "饿的人会买更多零食。"],
        ],
        [
          ["How much did the Wang family save?", "王家省了多少钱？"],
          ["Four hundred yuan", "四百元"],
          [
            ["Forty yuan", "四十元"],
            ["Four thousand yuan", "四千元"],
          ],
          ['"At the end of the month, they had saved four hundred yuan."', "到月底，他们省了四百元。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-school-auction",
      title: ["The School Auction", "学校拍卖会"],
      body: `Every December, our school has an auction to collect money for the school library. At an auction, things are not sold for a fixed price. Instead, people offer money, and the person who offers the most gets the thing.

Before the auction, students and parents give things to sell. This year, there were paintings by students, a cake in the shape of the school, a football signed by a famous player and a weekend at a hotel by the sea. There was even "Be the headteacher for a day"!

The auction was in the school hall. Our music teacher, Mr Gao, was the auctioneer. He stood at the front with a small wooden hammer. "Next, a painting of the school garden, by Lucy in Class Four. Who will start at fifty yuan?" A father put up his hand. "Sixty?" Another hand went up. "Seventy? Eighty?" In the end, it was sold for two hundred and twenty yuan. Mr Gao hit the table with his hammer and said, "Sold!" Lucy was very proud.

The most exciting moment was the football. Two fathers kept offering more and more. Everyone was watching. In the end, it was sold for three thousand yuan!

In total, the auction collected more than forty thousand yuan. The library will buy over a thousand new books.`,
      names: ["December", "Mr", "Gao", "Lucy", "Class"],
      glossed: [
        "auction",
        "auctioneer",
        "collect",
        "collected",
        "fixed",
        "instead",
        "offer",
        "offers",
        "offering",
        "paintings",
        "painting",
        "signed",
        "headteacher",
        "hammer",
        "yuan",
        "proud",
        "total",
      ],
      questions: [
        [
          ["How is an auction different from a normal shop?", "拍卖和普通商店有什么不同？"],
          ["The person who offers the most money gets the thing", "出价最高的人得到东西"],
          [
            ["Everything is free", "所有东西都免费"],
            ["You can only pay by card", "只能刷卡"],
          ],
          ['"Instead, people offer money, and the person who offers the most gets the thing."', "人们出价，出价最高的人得到东西。"],
        ],
        [
          ["How much was the painting by Lucy sold for?", "露西的画卖了多少钱？"],
          ["Two hundred and twenty yuan", "二百二十元"],
          [
            ["Fifty yuan", "五十元"],
            ["Three thousand yuan", "三千元"],
          ],
          ['"In the end, it was sold for two hundred and twenty yuan."', "最后它以二百二十元成交。"],
        ],
        [
          ["What will the money be used for?", "这笔钱用来做什么？"],
          ["To buy new books for the library", "为图书馆买新书"],
          [
            ["To build a new hall", "建新礼堂"],
            ["To pay the teachers", "给老师发工资"],
          ],
          ['"The library will buy over a thousand new books."', "图书馆将买一千多本新书。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-changing-money-for-a-trip",
      title: ["Changing Money for a Trip", "出国换钱"],
      body: `When you travel to another country, you usually need its money. In Japan, people use yen. In Britain, they use pounds. In many countries in Europe, they use the euro. To get this money, you need to change your money.

The exchange rate tells you how much of one money you get for another. For example, the rate might say that one hundred yuan gets you about two thousand yen. Exchange rates change a little every day, and sometimes a lot.

There are many places to change money: banks, special exchange shops, airports and machines. But the price is not always the same. Exchange shops at airports often give a poor rate, and they may also take a fee. You can lose a lot of money without noticing. Before you change money, compare the rates in a few places.

Today, many travelers do not carry much cash. They pay with a card or a phone. This is easy, but check if your bank takes a fee for payments in another country.

It is still a good idea to have a little cash for small shops, taxis and markets.

Here is one more tip. Learn the rate before you go. Then you can quickly see if something is cheap or expensive.`,
      names: ["Japan", "Britain", "Europe"],
      glossed: [
        "yen",
        "pounds",
        "euro",
        "exchange",
        "rate",
        "rates",
        "yuan",
        "airports",
        "machines",
        "fee",
        "noticing",
        "compare",
        "travelers",
        "cash",
        "payments",
        "taxis",
        "tip",
      ],
      questions: [
        [
          ["What money do people use in Japan?", "日本人用什么货币？"],
          ["Yen", "日元"],
          [
            ["Pounds", "英镑"],
            ["Euros", "欧元"],
          ],
          ['"In Japan, people use yen."', "在日本，人们用日元。"],
        ],
        [
          ["Why should you be careful at airport exchange shops?", "在机场兑换店为什么要小心？"],
          ["They often give a poor rate", "它们的汇率常常不好"],
          [
            ["They are always closed", "它们总是关门"],
            ["They only take cards", "它们只收卡"],
          ],
          [
            '"Exchange shops at airports often give a poor rate, and they may also take a fee."',
            "机场的兑换店常常汇率不好，还可能收手续费。",
          ],
        ],
        [
          ["Why is it good to learn the rate before you go?", "为什么出发前要了解汇率？"],
          ["To see quickly if something is cheap", "能很快看出东西便宜还是贵"],
          [
            ["To get a free ticket", "为了得到免费票"],
            ["To speak the language", "为了会说当地语言"],
          ],
          ['"Then you can quickly see if something is cheap or expensive."', "这样你就能很快看出东西是便宜还是贵。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-lines-on-the-edge",
      title: ["The Lines on the Edge", "硬币边上的纹路"],
      body: `Look at the edge of some coins. You will see many small lines going around them. Why are they there? The answer goes back hundreds of years.

In the past, coins were made of real gold and silver. A coin was worth the metal inside it. So some dishonest people found a way to steal. They cut or filed a very thin piece of metal from the edge of each coin. Then they used the coin as normal. But when they had cut small pieces from many coins, they could melt the pieces and sell the metal.

This was called clipping, and it was a serious crime. The punishment was very hard.

To stop it, people started to make coins with lines or patterns on the edge. If someone cut the edge, the lines would be gone, and everyone could see it. In England, the famous scientist Isaac Newton was in charge of making coins for some years. He worked hard to stop clipping and making fake coins.

Today, coins are not made of gold or silver. Their metal is worth much less than the coin. So nobody clips them. But many coins still have lines on the edge. They also help blind people tell coins apart by touch.`,
      names: ["England", "Isaac", "Newton"],
      glossed: [
        "edge",
        "silver",
        "worth",
        "metal",
        "dishonest",
        "steal",
        "filed",
        "normal",
        "melt",
        "clipping",
        "serious",
        "crime",
        "punishment",
        "patterns",
        "scientist",
        "charge",
        "fake",
        "clips",
        "blind",
        "apart",
      ],
      questions: [
        [
          ["Why did some people cut the edges of coins?", "为什么有人切硬币的边？"],
          ["To sell the metal", "为了卖金属"],
          [
            ["To make them look nice", "为了让它们好看"],
            ["To make them lighter to carry", "为了让它们更好带"],
          ],
          [
            '"But when they had cut small pieces from many coins, they could melt the pieces and sell the metal."',
            "当他们从很多硬币上切下小块后，就能把这些碎块熔化，卖掉金属。",
          ],
        ],
        [
          ["How did lines on the edge stop clipping?", "边上的纹路怎样阻止剪边？"],
          ["Everyone could see if the edge was cut", "边被剪过大家都能看出来"],
          [
            ["The lines made coins harder", "纹路让硬币更硬"],
            ["The lines made coins bigger", "纹路让硬币更大"],
          ],
          [
            '"If someone cut the edge, the lines would be gone, and everyone could see it."',
            "如果有人剪了边，纹路就没了，大家都能看出来。",
          ],
        ],
        [
          ["How do the lines help blind people today?", "纹路今天怎样帮助盲人？"],
          ["They help them tell coins apart by touch", "帮他们靠触摸分辨硬币"],
          [
            ["They help them read", "帮他们读书"],
            ["They help them cross roads", "帮他们过马路"],
          ],
          ['"They also help blind people tell coins apart by touch."', "它们还能帮盲人靠触摸分辨硬币。"],
        ],
      ],
    }),
    passage({
      id: "a2-money-the-gift-card-in-the-drawer",
      title: ["The Gift Card in the Drawer", "抽屉里的礼品卡"],
      body: `For her birthday, Nina got a gift card for a book shop. It was worth two hundred yuan. She was very happy. She put it in her drawer and thought, "I will use it later."

A year later, she found it again while she was cleaning her room. She took it to the shop. But the shop assistant shook her head. "I am sorry," she said. "This card ended last month." Nina had lost two hundred yuan.

This happens to many people. Every year, gift cards worth huge amounts of money are never used. Some end before people use them. Others have a small amount left on them, and people do not bother to use it. When this happens, the shop keeps the money.

Gift cards are a nice present. But if you get one, here are some tips. First, check the end date. Write it in your diary or on your phone. Second, use it soon. Third, keep it in your wallet, not in a drawer. And if there is a little money left on the card, use it next time you buy something.

If you are giving a present, think about it too. Is a gift card really the best choice? Sometimes a book or a small gift is easier.`,
      names: ["Nina"],
      glossed: ["gift", "drawer", "worth", "yuan", "assistant", "amounts", "amount", "bother", "tips", "date", "diary", "wallet", "choice"],
      questions: [
        [
          ["How much was the gift card worth?", "礼品卡价值多少？"],
          ["Two hundred yuan", "两百元"],
          [
            ["Twenty yuan", "二十元"],
            ["Two thousand yuan", "两千元"],
          ],
          ['"It was worth two hundred yuan."', "它价值两百元。"],
        ],
        [
          ["Why could Nina not use the card?", "尼娜为什么用不了这张卡？"],
          ["It had ended", "它已经过期了"],
          [
            ["The shop was closed", "商店关门了"],
            ["The card was broken", "卡坏了"],
          ],
          ['""This card ended last month.""', "“这张卡上个月就过期了。”"],
        ],
        [
          ["Where should you keep a gift card?", "礼品卡应该放在哪里？"],
          ["In your wallet", "钱包里"],
          [
            ["In a drawer", "抽屉里"],
            ["Under your bed", "床底下"],
          ],
          ['"Third, keep it in your wallet, not in a drawer."', "第三，把它放在钱包里，不要放在抽屉里。"],
        ],
      ],
    }),
  ],
};
