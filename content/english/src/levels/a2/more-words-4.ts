// More words of A2, fourth part: words of the Ministry of Education's level 3 (curriculum §16.5) that no level taught
// yet, in topics placed in the A2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const times = vocabularyTopic({
  id: "a2-words-times-and-days",
  title: t("Times and Days", "时间和日子"),
  summary: t(
    "a.m., p.m., noon and tonight; weekdays; daily, everyday and usual; periods; ahead; continuing and remaining.",
    "上午、下午、中午和今晚；工作日；每天的、日常的和平常的；一段时间和课时；在前面；继续和保持。",
  ),
  intro: t(
    "On **weekdays**, school starts at 8 **a.m.**, we have lunch at **noon**, and the last **period** ends at 4 **p.m.** It's my **usual** **daily** life. These words help you talk about times and days.",
    "在 **weekdays**（工作日），学校早上 8 点（**a.m.**）开始，**noon**（中午）吃午饭，最后一节 **period**（课）下午 4 点（**p.m.**）结束。这是我 **usual**（平常的）**daily**（每天的）生活。这些词帮你谈论时间和日子。",
  ),
  prerequisites: ["a2-words-past-time"],
  words: [
    word(
      "a.m.",
      "in the morning, before 12 o'clock in the middle of the day",
      "上午",
      "School starts at 8 {a.m.} every day.|p.m. noon | I get up at 6:30 {a.m.}, when it's still dark in winter.|p.m. tonight | The shop opens at 9 {a.m.} and closes at 6 in the evening.|p.m. noon",
      "p.m. noon",
    ),
    word(
      "p.m.",
      "in the afternoon or evening, after 12 o'clock in the middle of the day",
      "下午；晚上",
      "I go to bed at 10 {p.m.} on school nights. | The film starts at 7:30 {p.m.}, after dinner. | Lessons finish at 4 {p.m.}, and then we go home.",
      "a.m. noon",
    ),
    word(
      "noon",
      "12 o'clock in the middle of the day",
      "中午；正午",
      "We have lunch at {noon}. | The sun is high in the sky at {noon}. | The meeting is from ten until {noon}: two hours.",
      "tonight weekday",
    ),
    word(
      "tonight",
      "this evening or this night",
      "今晚",
      "What are you doing {tonight}? Do you want to see a film? | It's very cold, so it may snow {tonight}. | I can't go out {tonight}: I have homework to do.",
      "noon weekday",
    ),
    word(
      "weekday weekdays",
      "any day from Monday to Friday",
      "工作日",
      "On a {weekday}, I get up at seven for school. | The museum is quiet on {weekdays} but busy at the weekend.|noons periods | The bus comes every ten minutes on {weekdays}.|noons periods",
      "period noon",
    ),
    word(
      "daily",
      "happening every day",
      "每日的；每天",
      "Brushing your teeth is part of my {daily} life. | The newspaper comes out {daily}, every morning. | Take this medicine twice {daily}, in the morning and at night.",
      "usual ahead",
    ),
    word(
      "everyday",
      "normal and happening every day, not special",
      "日常的；普通的",
      "Jeans are good {everyday} clothes. | Cooking and cleaning are {everyday} jobs at home. | This book teaches {everyday} English for shops and buses.",
      "ahead remain",
    ),
    word(
      "usual",
      "normal, happening most often",
      "通常的；平常的",
      "I got up at the {usual} time, seven o'clock. | It's hotter than {usual} today. | She sat in her {usual} seat by the window.",
      "daily ahead",
    ),
    word(
      "period periods",
      "a length of time; one lesson at school",
      "一段时间；一节课",
      "We have English in the first {period}, at eight. | It rained for a short {period}, then the sun came out. | There are seven {periods} in a school day.|weekdays noons",
      "weekday noon",
    ),
    word(
      "ahead",
      "in front; before, in the future",
      "在前面；提前",
      "Look {ahead}: there's a bus coming! | The shop is just {ahead}, on the left. | Plan {ahead} and pack your bag the night before.",
      "usual daily",
    ),
    word(
      "continue continues continued continuing",
      "to keep doing something without stopping",
      "继续",
      "It {continued} to rain all day, from morning to night.|remained finished | After a short rest, we {continued} our walk.|remained stayed | Don't stop! {Continue} reading the story, please.|Remain Stay",
      "remain stay",
    ),
    word(
      "remain remains remained remaining",
      "to stay in the same place or the same way",
      "保持；留下",
      "Please {remain} in your seats until the bus stops. | Only a few apples {remain} on the tree. | The weather will {remain} cold all week.",
      "continue ahead",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*a.m.* and *p.m.* come after a number: *7 a.m.* Say *at noon*, but *tonight* with no word before it. *Continue* is followed by a doing word: *continue reading*.",
        "*a.m.* 和 *p.m.* 放在数字后：*7 a.m.*。说 *at noon*，而 *tonight* 前面不加词。*continue* 后接动作：*continue reading*。",
      ),
      meaning: t(
        "*Daily* means every day, *everyday* means normal and not special, and *usual* means what happens most often. To *continue* is to keep doing; to *remain* is to stay the same or in the same place.",
        "*daily* 是每天的，*everyday* 是日常的、不特别的，*usual* 是通常的。*continue* 是继续做；*remain* 是保持不变或留在原处。",
      ),
      spell: t(
        "*Everyday* is one word before a noun (*everyday clothes*), but *every day* is two words for how often. *Ahead* is *a* + *head*.",
        "名词前是一个词 *everyday*（*everyday clothes*），表示频率是两个词 *every day*。*ahead* 是 *a* 加 *head*。",
      ),
    },
    notes: `
      a.m.|school at eight;getting up in the dark;a shop opening|a.m. is before 12 o'clock in the day; p.m. is after it|a.m. 是上午；p.m. 是下午和晚上|p.m.=p.m. is after the middle of the day, not the morning when school starts=p.m. 是中午以后，不是上学的早晨;noon=noon is 12 o'clock in the middle of the day, and no number comes before it=noon 就是中午十二点，前面不加数字;tonight=tonight is this evening, and no number comes before it=tonight 是今晚，前面不加数字|8 a.m. · from 9 a.m.|*a.m.* comes after the number: *7 a.m.*, not *a.m. 7*|*a.m.* 放在数字后：*7 a.m.*，不是 *a.m. 7*
      p.m.|going to bed;a film after dinner;lessons ending|p.m. is after 12 o'clock in the day; a.m. is before it|p.m. 是下午和晚上；a.m. 是上午|a.m.=a.m. is in the morning, but people go to bed and watch films at night=a.m. 是上午，可睡觉、看电影是在晚上;noon=noon already means 12 o'clock, so no other number comes before it=noon 就是中午十二点，前面不再加数字|10 p.m. · at 4 p.m.|*p.m.* comes from Latin *post meridiem*, after the middle of the day|*p.m.* 来自拉丁语 *post meridiem*，“中午以后”
      noon|lunch;the sun high in the sky;ten until twelve|noon is 12 o'clock in the day; tonight is this evening|noon 是中午；tonight 是今晚|tonight=tonight is this evening, but lunch and a high sun come in the middle of the day=tonight 是今晚，可午饭和高高的太阳都在中午;weekday=a weekday is a whole day from Monday to Friday, not a time of day=weekday 是工作日，不是一天中的时刻|at noon · until noon|*noon* has double o: n-o-o-n|*noon* 有两个 o
      tonight|a film this evening;snow later today;homework this evening|tonight is this evening; noon is 12 o'clock in the day|tonight 是今晚；noon 是中午|noon=noon is a time you say with at, not alone after a verb=noon 要说 at noon，不单独跟在动词后;weekday=a weekday is any day from Monday to Friday, and it needs on or a before it=weekday 是工作日，前面要加 on 或 a|go out tonight · tonight's news|*tonight* is one word: *to* + *night*|*tonight* 是一个词：*to* 加 *night*
      weekday|school days;quiet but busy at the weekend;buses every ten minutes|a weekday is Monday to Friday; the weekend is Saturday and Sunday|weekday 是工作日；weekend 是周末|period/periods=a period is a length of time or one lesson, not one of the five school days=period 是一段时间或一节课，不是周一到周五中的一天;noon/noons=noon is one moment at 12 o'clock, not a whole day of the week=noon 是中午十二点那一刻，不是一周中的一天|on weekdays · a weekday morning|*weekday* is *week* + *day*|*weekday* 是 *week* 加 *day*
      daily|brushing your teeth;a newspaper every morning;medicine twice a day|daily means every day; usual means normal|daily 是每天的；usual 是平常的|usual=usual means normal, and you cannot say comes out usual or twice usual=usual 是平常的，不能说 twice usual;ahead=ahead means in front, not every day=ahead 是在前面，不是每天|daily life · twice daily|*daily* changes y to i: *day* → *daily*|*daily* 把 y 变成 i：*day* → *daily*
      everyday|jeans;cooking and cleaning;English for shops and buses|everyday means normal, not special; ahead means in front|everyday 是日常的；ahead 是在前面|ahead=ahead means in front, and it cannot go before clothes or jobs=ahead 是在前面，不能放在 clothes 或 jobs 前;remain=remain is a verb meaning stay, and it cannot go before a noun like English=remain 是动词“保持”，不能放在名词前|everyday life · everyday English|*everyday* is one word before a noun; *every day* is two words for how often: *I run every day*|名词前是一个词 *everyday*；表示频率是两个词 *every day*：*I run every day*
      usual|seven o'clock as always;hotter than normal;the same seat by the window|usual means normal; daily means every day|usual 是平常的；daily 是每天的|daily=daily means every day, and you cannot say hotter than daily=daily 是每天的，不能说 hotter than daily;ahead=ahead means in front, not normal or the same as always=ahead 是在前面，不是平常的|as usual · than usual|*usual* has one s and one l: u-s-u-a-l|*usual* 只有一个 s、一个 l
      period|English at eight;rain for a short time;seven in a school day|a period is a length of time or one lesson; a weekday is a day from Monday to Friday|period 是一段时间或一节课；weekday 是工作日|weekday/weekdays=a weekday is a whole day, and a school day has seven lessons, not seven weekdays=weekday 是一整天，一天里有七节课，不是七个工作日;noon/noons=noon is the moment at 12 o'clock, not a length of time like a short rain=noon 是十二点那一刻，不是一段时间|a short period · the first period|*period* ends in -iod: pe · ri · od|*period* 以 -iod 结尾
      ahead|a bus coming;a shop on the left;packing the night before|ahead means in front or before; usual means normal|ahead 是在前面、提前；usual 是平常的|usual=usual means normal, and it does not say where something is=usual 是平常的，不说地点;daily=daily means every day, not in front of you=daily 是每天，不是在你前面|go ahead · plan ahead|*ahead* is *a* + *head*|*ahead* 是 *a* 加 *head*
      continue|rain all day;a walk after a rest;reading the story|to continue is to keep going; to remain is to stay the same|continue 是继续；remain 是保持、留下|remain/remained/Remain=to remain is to stay in a place or the same way, and no walk or reading comes after it=remain 是留下或保持，后面不接 walk 或 reading;stay/stayed/Stay=to stay is not to leave, and you cannot stay a walk or stay reading=stay 是待着不走，不能说 stay a walk;finished=to finish is to stop, the opposite of raining all day=finish 是结束，和下了一整天雨相反|continue to do · continue reading|*continue* drops its e before -ing: *continuing*|*continue* 加 -ing 去 e：*continuing*
      remain|seats until the bus stops;a few apples on the tree;cold all week|to remain is to stay the same or in the same place; to continue is to keep doing|remain 是保持、留下；continue 是继续做|continue=continue needs a doing word after it, not a place or cold=continue 后接动作，不接地点或 cold;ahead=ahead means in front, and it is not a verb=ahead 是在前面，不是动词|remain in your seat · remain cold|*remain* has ai: re · main|*remain* 里是 ai：re · main
    `,
  },
});

const food = vocabularyTopic({
  id: "a2-words-meat-fruit-and-vegetables",
  title: t("Meat, Fruit and Vegetables", "肉、水果和蔬菜"),
  summary: t(
    "Beef, pork and mutton; cabbages and cucumbers; pears, strawberries and watermelons; tofu and yogurt.",
    "牛肉、猪肉和羊肉；卷心菜和黄瓜；梨、草莓和西瓜；豆腐和酸奶。",
  ),
  intro: t(
    "At the market, we bought **beef**, **pork** and a big **cabbage** for dinner, and **strawberries** and a **watermelon** for after. My sister doesn't eat meat, so we got **tofu** for her too. These words help you talk about meat, fruit and vegetables.",
    "在市场上，我们买了 **beef**（牛肉）、**pork**（猪肉）和一棵大 **cabbage**（白菜）做晚饭，又买了 **strawberries**（草莓）和一个 **watermelon**（西瓜）饭后吃。妹妹不吃肉，所以我们还给她买了 **tofu**（豆腐）。这些词帮你谈论肉、水果和蔬菜。",
  ),
  prerequisites: ["a2-words-ingredients"],
  words: [
    word(
      "beef",
      "meat from a cow",
      "牛肉",
      "Hamburgers are made with {beef}, meat from cows. | We had {beef} noodles for lunch.|pear yogurt | Some people don't eat {beef} because they love cows.",
      "pork mutton",
    ),
    word(
      "pork",
      "meat from a pig",
      "猪肉",
      "{Pork} comes from pigs, and beef comes from cows.|Mutton Tofu | My grandma keeps pigs on her farm and sells the {pork}. | We made dumplings with {pork} and cabbage.|pear yogurt",
      "beef mutton",
    ),
    word(
      "mutton",
      "meat from a sheep",
      "羊肉",
      "In winter, people in the north eat hot {mutton} soup. | {Mutton} comes from sheep.|Pork Beef | We cooked {mutton} on sticks over the fire.",
      "pear yogurt",
    ),
    word(
      "cabbage cabbages",
      "a big round vegetable with many green or white leaves",
      "卷心菜；白菜",
      "Rabbits love to eat {cabbage} leaves.|pork tofu | Chinese {cabbage} is long, with white and green leaves.|beef tofu | We cooked the {cabbage} with pork and noodles.|yogurt strawberry",
      "tofu yogurt",
    ),
    word(
      "cucumber cucumbers",
      "a long thin green vegetable, often eaten without cooking",
      "黄瓜",
      "I put {cucumber} and tomato in the salad.|pork beef | A {cucumber} is long and green, with small seeds inside.|cabbage pear | Cut the {cucumber} into thin pieces.|yogurt milk",
      "pork beef",
    ),
    word(
      "pear pears",
      "a sweet fruit, round at the bottom and thinner at the top",
      "梨",
      "A {pear} is round at the bottom and thin at the top.|cabbage tofu | I ate a sweet green {pear} after lunch. | {Pears} and apples grow on trees.|Cabbages Cucumbers",
      "cabbage beef",
    ),
    word(
      "strawberry strawberries",
      "a small red fruit with tiny seeds on the outside",
      "草莓",
      "{Strawberries} are small and red, with seeds on the outside.|Pears Watermelons | I like {strawberry} ice cream. | We picked {strawberries} on a farm in spring.|pork tofu",
      "beef cabbage",
    ),
    word(
      "watermelon watermelons",
      "a very big round fruit, green outside and red inside",
      "西瓜",
      "A {watermelon} is green outside and red inside. | In summer, we eat cold {watermelon} to keep cool.|beef pork | The {watermelon} was so big that I couldn't carry it.",
      "strawberry pear",
    ),
    word(
      "tofu",
      "a soft white food made from beans",
      "豆腐",
      "{Tofu} is soft and white, and it is made from beans.|Pork Beef | Mapo {tofu} is a hot Sichuan dish.|beef yogurt | My sister doesn't eat meat, so she eats {tofu} instead.|pork mutton",
      "pork beef",
    ),
    word(
      "yogurt yoghurt",
      "a thick food made from milk, often eaten cold",
      "酸奶",
      "I have {yogurt} with fruit for breakfast. | {Yogurt} is made from milk.|Tofu Beef | Strawberry {yogurt} is thick, cold and sweet.",
      "beef pork",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Ask where the food comes from: *beef* from cows, *pork* from pigs, *mutton* from sheep, *tofu* from beans and *yogurt* from milk. Look for the animal or the plant in the sentence.",
        "想想食物来自哪里：*beef* 来自牛，*pork* 来自猪，*mutton* 来自羊，*tofu* 来自豆子，*yogurt* 来自奶。在句子里找动物或植物。",
      ),
      meaning: t(
        "A *cabbage* is round with many leaves, and a *cucumber* is long, thin and green. A *strawberry* is small and red, and a *watermelon* is very big, green outside and red inside.",
        "*cabbage* 是圆的、有很多叶子，*cucumber* 又长又细、是绿色的。*strawberry* 小而红，*watermelon* 很大，外面绿、里面红。",
      ),
      spell: t(
        "*Cabbage* has a double b, *mutton* a double t, and *strawberry* changes y to i: *strawberries*.",
        "*cabbage* 有两个 b，*mutton* 有两个 t，*strawberry* 复数把 y 变成 i：*strawberries*。",
      ),
    },
    notes: `
      beef|meat from cows;noodles for lunch;people who love cows|beef is meat from a cow; pork is meat from a pig|beef 是牛肉；pork 是猪肉|pork=pork is meat from a pig, not from cows=pork 是猪肉，不是牛肉;mutton=mutton is meat from a sheep, not from cows=mutton 是羊肉，不是牛肉;pear=a pear is a fruit, and you do not put it in noodle soup=pear 是水果，不放进面条里;yogurt=yogurt is made from milk, not the meat in noodles=yogurt 是酸奶，不是面里的肉|beef noodles · roast beef|*beef* has double e|*beef* 有两个 e
      pork|from pigs;grandma's pigs;dumplings with cabbage|pork is meat from a pig; mutton is meat from a sheep|pork 是猪肉；mutton 是羊肉|mutton/Mutton=mutton is meat from sheep, not from pigs=mutton 是羊肉，不是猪肉;tofu/Tofu=tofu is made from beans, not from pigs=tofu 是豆子做的，不来自猪;beef=beef comes from cows, but grandma keeps pigs=beef 来自牛，可奶奶养的是猪;pear=a pear is a sweet fruit, not a filling for dumplings with cabbage=pear 是水果，不做白菜饺子馅;yogurt=yogurt is a milk food, not a filling for dumplings=yogurt 是酸奶，不做饺子馅|pork dumplings · sweet and sour pork|*pork* is spelled o-r-k, like *fork*|*pork* 和 *fork* 一样拼 o-r-k
      mutton|hot soup in the northern winter;from sheep;cooked on sticks over a fire|mutton is meat from a sheep; beef is meat from a cow|mutton 是羊肉；beef 是牛肉|pork/Pork=pork comes from pigs, not from sheep=pork 来自猪，不来自羊;beef/Beef=beef comes from cows, not from sheep=beef 来自牛，不来自羊;pear=a pear is a fruit, not meat for soup or a fire=pear 是水果，不是炖汤烤火的肉;yogurt=yogurt is a cold milk food, not meat=yogurt 是冷的奶制品，不是肉|mutton soup · roast mutton|*mutton* has double t|*mutton* 有两个 t
      cabbage|rabbits eating leaves;long with white and green leaves;cooked with pork|cabbage is a vegetable with many leaves; a cucumber is long and green with seeds inside|cabbage 是卷心菜、白菜；cucumber 是黄瓜|pork=pork is meat, and it has no leaves=pork 是肉，没有叶子;tofu=tofu is a soft white food made from beans, and it has no leaves=tofu 是豆腐，没有叶子;beef=beef is meat, and it is not white and green=beef 是肉，不是白绿色的;yogurt=yogurt is a milk food, not cooked with noodles=yogurt 是酸奶，不和面条一起煮;strawberry=a strawberry is a small sweet fruit, not cooked with pork=strawberry 是甜水果，不和猪肉一起炒|Chinese cabbage · cabbage leaves|*cabbage* has double b and ends in -age|*cabbage* 有两个 b，以 -age 结尾
      cucumber|a salad with tomato;long and green with seeds;cut into thin pieces|a cucumber is a long green vegetable; a cabbage is round with many leaves|cucumber 是黄瓜；cabbage 是卷心菜|pork=pork is meat, not something cold in a salad with tomato=pork 是肉，不和番茄拌沙拉;beef=beef is meat from cows, not a green vegetable=beef 是牛肉，不是绿色蔬菜;cabbage=a cabbage is round with leaves, not long with seeds inside=cabbage 是圆的、有叶子，不是长的、有籽;pear=a pear is a sweet fruit, not long and green=pear 是甜水果，不是长长的绿色;yogurt=yogurt is a soft milk food, and you cannot cut it into pieces=yogurt 是酸奶，切不成片;milk=milk is a drink, and you cannot cut it=milk 是饮料，切不了|cucumber salad · a long cucumber|*cucumber* ends in -ber: cu · cum · ber|*cucumber* 以 -ber 结尾
      pear|round at the bottom;sweet and green after lunch;growing on trees with apples|a pear is a sweet fruit from a tree; a cabbage is a vegetable with leaves|pear 是梨；cabbage 是卷心菜|cabbage/Cabbages=a cabbage grows in the ground and is not sweet, and it does not grow on trees=cabbage 长在地里，不甜，也不长在树上;tofu=tofu is made from beans and has no shape like this=tofu 是豆腐，没有这种形状;beef=beef is meat, not a sweet fruit=beef 是肉，不是甜水果;Cucumbers=cucumbers grow on plants on the ground, not on trees with apples=cucumber 长在地上的藤上，不和苹果一样长在树上|a sweet pear · pears and apples|*pear* sounds like *pair*, but means the fruit|*pear* 和 *pair* 同音，指水果
      strawberry|small and red with seeds outside;ice cream;picking on a farm in spring|a strawberry is a small red fruit; a watermelon is a very big fruit|strawberry 是草莓；watermelon 是西瓜|Pears=pears are green or yellow, not small and red=pear 是绿色或黄色的，不是小红果;Watermelons=watermelons are very big and green outside, not small and red=watermelon 很大、外面是绿的;beef=beef is meat, and there is no beef ice cream=beef 是肉，没有牛肉冰淇淋;cabbage=cabbage is a vegetable, not an ice cream taste=cabbage 是蔬菜，不做冰淇淋口味;pork=pork is meat from pigs, and you do not pick it on a farm=pork 是猪肉，不能在农场上采摘;tofu=tofu is made in a kitchen, not picked from plants=tofu 是做出来的，不是摘下来的|strawberry ice cream · pick strawberries|*strawberry* is *straw* + *berry*; the plural is *strawberries*|*strawberry* 是 *straw* 加 *berry*，复数是 *strawberries*
      watermelon|green outside and red inside;cold in summer;too big to carry|a watermelon is a very big fruit; a strawberry is small|watermelon 是西瓜；strawberry 是草莓|strawberry=a strawberry is small and red outside, easy to carry=strawberry 小、外面红，很好拿;pear=a pear is small and not red inside=pear 小，里面也不是红的;beef=beef is meat, not a cold fruit for summer=beef 是肉，不是夏天的冷水果;pork=pork is meat, not something you eat cold to keep cool=pork 是肉，不是消暑的水果|cold watermelon · a big watermelon|*watermelon* is *water* + *melon*|*watermelon* 是 *water* 加 *melon*
      tofu|soft, white, from beans;a hot Sichuan dish;instead of meat|tofu is made from beans; pork is meat|tofu 是豆腐；pork 是猪肉|pork/Pork=pork is meat from pigs, not made from beans=pork 是猪肉，不是豆子做的;beef/Beef=beef is meat, not soft and white food from beans=beef 是牛肉，不是豆子做的;yogurt=yogurt is a cold milk food, not a hot Sichuan dish=yogurt 是冷的酸奶，不是川菜;mutton=mutton is meat, and she does not eat meat=mutton 是肉，她不吃肉|mapo tofu · eat tofu|*tofu* comes from Chinese *doufu*|*tofu* 来自汉语“豆腐”
      yogurt|breakfast with fruit;made from milk;thick, cold and sweet|yogurt is made from milk; tofu is made from beans|yogurt 是酸奶；tofu 是豆腐|beef/Beef=beef is meat from cows, not a sweet food made from milk=beef 是牛肉，不是奶做的;pork=pork is meat, not eaten cold and sweet with fruit=pork 是肉，不和水果当凉甜早餐;tofu/Tofu=tofu is made from beans, not from milk=tofu 是豆子做的，不是奶做的|strawberry yogurt · a cup of yogurt|*yogurt* is also spelled *yoghurt* in British English|英式英语也拼作 *yoghurt*
    `,
  },
});

const kitchen = vocabularyTopic({
  id: "a2-words-snacks-and-the-kitchen",
  title: t("Snacks and the Kitchen", "点心和厨房"),
  summary: t(
    "Biscuits, pancakes, pies and porridge; hamburgers and chips; fridges, pots, packets and baskets; dining.",
    "饼干、薄饼、馅饼和粥；汉堡包和薯条；冰箱、锅、小包装和篮子；用餐。",
  ),
  intro: t(
    "For breakfast I have rice **porridge** or **pancakes**; for a snack, a **packet** of **biscuits**. The milk is in the **fridge**, the soup is in the **pot**, and we eat in the **dining** room. These words help you talk about snacks and the kitchen.",
    "早饭我吃米 **porridge**（粥）或 **pancakes**（薄饼）；零食是一 **packet**（包）**biscuits**（饼干）。牛奶在 **fridge**（冰箱）里，汤在 **pot**（锅）里，我们在 **dining**（用餐）室吃饭。这些词帮你谈论点心和厨房。",
  ),
  prerequisites: ["a2-words-meat-fruit-and-vegetables"],
  words: [
    word(
      "biscuit biscuits",
      "a small thin dry cake, often sweet",
      "饼干",
      "I had a cup of tea and two {biscuits}.|pies pots | Chocolate {biscuits} are my favorite snack.|pots baskets | The {biscuit} broke into pieces when I dropped it.|porridge fridge",
      "pie pot",
    ),
    word(
      "pancake pancakes",
      "a thin flat round cake cooked in a pan",
      "煎饼；薄饼",
      "We made {pancakes} for breakfast and put fruit on them.|pots baskets | Chinese {pancakes} with egg are sold on the street in the morning.|pots fridges | Turn the {pancake} over when one side is brown.",
      "pot basket",
    ),
    word(
      "pie pies",
      "a food with fruit or meat inside, cooked in an oven",
      "馅饼；派",
      "Mom made an apple {pie}, and we ate it after dinner. | The {pie} is hot inside, so be careful.|fridge basket | We bought a meat {pie} for lunch.|pot fridge",
      "pot basket",
    ),
    word(
      "porridge",
      "a soft hot food made by cooking rice in lots of water",
      "粥；稀饭",
      "In China, many people eat rice {porridge} for breakfast. | When I was ill, Mom gave me hot {porridge}. | Cook the rice in lots of water to make {porridge}.|pie pancake",
      "fridge basket",
    ),
    word(
      "hamburger hamburgers",
      "hot beef between two round pieces of bread",
      "汉堡包",
      "I'd like a {hamburger} and an orange juice, please. | A {hamburger} has meat between two pieces of bread.|pie pancake | He ate two {hamburgers} and lots of chips.|pots baskets",
      "basket fridge",
    ),
    word(
      "chip chips",
      "a long thin piece of fried potato; a very small part inside a computer",
      "炸薯条；芯片",
      "We had fish and {chips} by the sea.|pots fridges | Phones and computers have tiny {chips} inside them.|baskets pies | Don't eat too many {chips}: they are full of oil.",
      "pots baskets",
    ),
    word(
      "fridge fridges",
      "a cold box in the kitchen that keeps food fresh",
      "冰箱",
      "Put the milk in the {fridge} to keep it cold. | There's no food in the {fridge}: let's go shopping.|basket packet | Open the {fridge} and take out a cold drink.",
      "basket pot",
    ),
    word(
      "pot pots",
      "a deep round container for cooking or for tea",
      "锅；壶",
      "Boil the water in a big {pot}. | We cooked soup in the {pot} for an hour. | Can you make a {pot} of tea?",
      "basket fridge",
    ),
    word(
      "packet packets",
      "a small paper or plastic bag or box that things are sold in",
      "小包；小袋",
      "I bought a {packet} of biscuits. | Read the {packet}: it says how long to cook the noodles.|pot basket | This {packet} of flower seeds cost two yuan.",
      "pot fridge",
    ),
    word(
      "basket baskets",
      "a container made of thin pieces of wood or plastic, used for carrying things",
      "篮子；筐",
      "She carried the apples home in a {basket}. | The shop gives you a {basket} to put things in while you shop.|pot fridge | We had a picnic and put all the food in a big {basket}.",
      "fridge chip",
    ),
    word(
      "dining",
      "eating a meal; used for eating meals",
      "用餐",
      "We eat dinner in the {dining} room. | The school {dining} hall is full at noon.|fridge pot | There's a {dining} car on the train where you can eat.",
      "basket packet",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Ask whether the gap is something you eat or something you use: you eat *biscuits*, *pies* and *porridge*, but you cook in a *pot*, keep food in a *fridge* and carry things in a *basket*.",
        "想想空格是吃的东西还是用的东西：*biscuits*、*pies*、*porridge* 是吃的；*pot* 用来煮，*fridge* 用来存放，*basket* 用来装东西。",
      ),
      meaning: t(
        "A *pie* has fruit or meat inside, a *pancake* is thin and flat, and a *biscuit* is small and dry. A *packet* is a small bag things are sold in, and a *chip* is a piece of fried potato or a tiny part of a computer.",
        "*pie* 里有水果或肉馅，*pancake* 又薄又平，*biscuit* 又小又干。*packet* 是商品的小包装，*chip* 是一根炸薯条，也指电脑里的芯片。",
      ),
      spell: t(
        "*Biscuit* has a silent u, *porridge* ends in -dge, and *pancake* is *pan* + *cake*.",
        "*biscuit* 里的 u 不发音，*porridge* 以 -dge 结尾，*pancake* 是 *pan* 加 *cake*。",
      ),
    },
    notes: `
      biscuit|tea and two of them;a chocolate snack;breaking into pieces|a biscuit is small, thin and dry; a pie is cooked with fruit or meat inside|biscuit 是饼干；pie 是馅饼|pie/pies=a pie is a big round food with something inside, not two small things with tea=pie 是有馅的大饼，不是配茶的两小块;pot/pots=a pot is something you cook in, not a snack=pot 是锅，不是零食;baskets=a basket is for carrying things, and nobody eats it as a snack=basket 是篮子，不能当零食;porridge=porridge is soft and wet, and it cannot break into pieces=porridge 是软软的粥，碎不成块;fridge=a fridge is a big cold box, too big to drop like a snack=fridge 是冰箱，不会像零食一样掉地上|chocolate biscuits · tea and biscuits|*biscuit* has a silent u: BIS · kit|*biscuit* 里的 u 不发音
      pancake|breakfast with fruit on top;with egg on the street;turning over when brown|a pancake is thin and flat, cooked in a pan; a pie has something inside|pancake 是薄饼；pie 是馅饼|pot/pots=a pot is for cooking in, not food you put fruit on=pot 是锅，不是上面放水果的食物;basket/baskets=a basket is for carrying things, and you cannot cook it=basket 是篮子，不能煎;fridges=a fridge keeps food cold, and nobody sells one on the street in the morning=fridge 是冰箱，早上街头不卖|make pancakes · Chinese pancakes|*pancake* is *pan* + *cake*|*pancake* 是 *pan* 加 *cake*
      pie|apple after dinner;hot inside;meat for lunch|a pie is food with fruit or meat inside; a biscuit is small and dry|pie 是馅饼；biscuit 是饼干|basket=a basket is for carrying things, not something you eat after dinner=basket 是篮子，饭后不能吃;pot=a pot is for cooking, not food with meat inside=pot 是锅，不是有肉馅的食物;fridge=a fridge is cold inside, not hot=fridge 里面是冷的，不是热的|apple pie · meat pie|*pie* rhymes with *tie* and *lie*|*pie* 和 *tie*、*lie* 押韵
      porridge|rice for breakfast;something hot when ill;rice in lots of water|porridge is soft rice cooked in water; a pancake is thin and flat|porridge 是粥；pancake 是薄饼|fridge=a fridge is a cold box, not food for breakfast=fridge 是冰箱，不是早餐;basket=a basket is for carrying things, and an ill person cannot eat it=basket 是篮子，病人不能吃;pie=a pie is baked with something inside, not rice cooked in water=pie 是烤的馅饼，不是水煮的米;pancake=a pancake is cooked flat in a pan, not in lots of water=pancake 是在锅里煎的，不是用大量水煮的|rice porridge · a bowl of porridge|*porridge* has double r and ends in -dge|*porridge* 有两个 r，以 -dge 结尾
      hamburger|ordering with orange juice;meat between bread;two with chips|a hamburger is meat between bread; a pie has a cover all around|hamburger 是汉堡包；pie 是馅饼|basket/baskets=a basket is for carrying, not food you order or eat=basket 是篮子，不能点来吃;fridge=a fridge keeps food cold, and you cannot order one with juice=fridge 是冰箱，不能和果汁一起点;pie=a pie has its food inside a cover, not between two pieces of bread=pie 的馅包在皮里，不夹在两片面包中;pancake=a pancake is thin and flat with nothing inside=pancake 是扁平的薄饼，中间不夹东西;pots=pots are for cooking, and nobody eats two of them=pot 是锅，不能吃|a hamburger and chips · order a hamburger|*hamburger* comes from Hamburg, a city in Germany|*hamburger* 得名于德国城市汉堡
      chip|fish by the sea;tiny parts of phones;full of oil|a chip is a piece of fried potato or a tiny part of a computer; a biscuit is a small sweet cake|chip 是薯条或芯片；biscuit 是饼干|pots=pots are big things you cook in, not food or tiny parts=pot 是锅，不是食物也不是零件;fridges=a fridge is a big cold box, not food by the sea=fridge 是冰箱，不是海边的小吃;baskets=baskets carry things, and they are not inside phones or full of oil=basket 是篮子，不在手机里;pies=pies are food, not tiny parts inside computers=pie 是食物，不是电脑零件|fish and chips · a computer chip|*chips* are *French fries* in American English|美式英语把薯条叫 *French fries*
      fridge|keeping milk cold;no food in it;a cold drink|a fridge keeps food cold; a pot is for cooking food hot|fridge 是冰箱；pot 是锅|basket=a basket is for carrying things, and it cannot keep milk or drinks cold=basket 是篮子，不能冷藏;pot=a pot gets hot on the fire, and it does not keep drinks cold=pot 是放在火上加热的锅，不冷藏饮料;packet=a packet is a small bag, and food is not kept in it at home like this=packet 是小包装袋，不是家里存食物的地方|in the fridge · open the fridge|*fridge* is short for *refrigerator*|*fridge* 是 *refrigerator* 的简称
      pot|boiling water;soup for an hour;tea|a pot is a deep container for cooking or tea; a basket is for carrying things|pot 是锅或壶；basket 是篮子|basket=a basket has holes, so you cannot boil water or soup in it=basket 有缝，不能烧水煮汤;fridge=a fridge makes things cold, not hot=fridge 让东西变冷，不是变热|a pot of tea · a big pot|*pot* ends in t; the plural is *pots*|*pot* 以 t 结尾，复数是 *pots*
      packet|biscuits bought;cooking time written on it;seeds for two yuan|a packet is a small paper or plastic bag that things are sold in; a basket is for carrying things|packet 是小包装；basket 是篮子|pot=a pot is for cooking, and biscuits are not sold in pots=pot 是锅，饼干不装在锅里卖;fridge=a fridge is big and costs much more than two yuan=fridge 是冰箱，远不止两块钱;basket=a basket has no cooking time written on it=basket 上不写煮面时间|a packet of biscuits · open the packet|*packet* is *pack* + -et|*packet* 是 *pack* 加 -et
      basket|apples carried home;putting things in while you shop;a picnic|a basket is for carrying things; a fridge keeps food cold|basket 是篮子；fridge 是冰箱|fridge=a fridge is a big heavy box, too big to carry home or to a picnic=fridge 是又大又重的冰箱，拿不去野餐;chip=a chip is a piece of potato or a tiny computer part, too small to carry food in=chip 是薯条或芯片，装不下食物;pot=a shop does not give you a pot to put your shopping in=商店不会给你锅来装东西|a basket of fruit · a shopping basket|*basket* is said BAS · kit|*basket* 读作 BAS · kit
      dining|a room for dinner;a school hall full at noon;a car on the train for eating|dining means eating a meal; a basket is for carrying things|dining 是用餐；basket 是篮子|basket=a basket room is not a room for eating=basket 是篮子，不是吃饭的房间;packet=a packet is a small bag, not a kind of room or car=packet 是小包装，不是房间或车厢;fridge=a fridge hall is not where students eat=fridge 是冰箱，不是吃饭的大厅;pot=a pot is for cooking, not a hall=pot 是锅，不是大厅|dining room · dining hall|*dining* drops the e of *dine*|*dining* 去掉 *dine* 的 e
    `,
  },
});

const body = vocabularyTopic({
  id: "a2-words-body-and-health",
  title: t("Body and Health", "身体和健康"),
  summary: t(
    "Aches, wounds and cancer; blind and deaf; pale, slim and asleep; height and weighing; aid and treating.",
    "疼痛、伤口和癌症；盲的和聋的；苍白的、苗条的和睡着的；身高和称重；援助和治疗。",
  ),
  intro: t(
    "At the check-up, the nurse measured my **height** and **weighed** me. I told the doctor my back **aches**, and she **treated** it. My grandma is a little **deaf**, so we speak loudly to her. These words help you talk about the body and health.",
    "体检时，护士量了我的 **height**（身高），给我 **weighed**（称重）。我告诉医生我背 **aches**（疼），她给我 **treated**（治疗）了。奶奶有点 **deaf**（耳背），所以我们对她大声说话。这些词帮你谈论身体和健康。",
  ),
  prerequisites: ["a2-words-causes-and-effects"],
  words: [
    word(
      "ache aches ached aching",
      "a pain that goes on for some time; to hurt",
      "疼痛；疼",
      "My back {aches} after a long day at my desk.|weighs treats | I ate too much, and now I have a stomach {ache}. | My legs {ached} after the long walk.|weighed treated",
      "aid height",
    ),
    word(
      "blind",
      "not able to see",
      "瞎的；盲的",
      "My grandfather is {blind}, so he can't read the newspaper. | A {blind} man walked with a white stick.|deaf slim | Some {blind} people read with their fingers.",
      "deaf pale",
    ),
    word(
      "deaf",
      "not able to hear",
      "聋的",
      "My grandma is a little {deaf}, so please speak loudly. | He can't hear the phone because he is {deaf}.|blind slim | {Deaf} people often talk with their hands.|Blind Pale",
      "blind pale",
    ),
    word(
      "cancer",
      "a very serious illness that makes parts of the body grow in a wrong way",
      "癌症",
      "Smoking can cause {cancer}. | Doctors are working hard to find new medicine for {cancer}. | Her uncle had {cancer}, but now he is well again.",
      "height aid",
    ),
    word(
      "wound wounds wounded",
      "a cut or hole in the skin from an accident or a fight; to hurt someone",
      "伤口；使受伤",
      "Wash the {wound} with clean water. | The soldier had a {wound} in his leg. | Two people were {wounded} in the accident.|weighed ached",
      "height aid",
    ),
    word(
      "pale paler palest",
      "with less color than usual in the face; light in color",
      "苍白的；浅色的",
      "You look {pale}. Are you ill? | Her face went {pale} when she heard the bad news. | She wore a {pale} blue dress, nearly white.",
      "deaf blind",
    ),
    word(
      "slim slimmer slimmest",
      "thin in a nice way",
      "苗条的",
      "She runs every day to stay {slim}.|deaf pale | He was fat, but now he is much {slimmer}.|paler deafer | These jeans fit only very {slim} people.",
      "deaf blind",
    ),
    word(
      "height heights",
      "how tall someone or something is",
      "高度；身高",
      "The nurse checked my {height}: I'm 1.5 meters tall.|weight aid | The {height} of the tree is about ten meters. | What is your {height}? I'm 160 centimeters.",
      "aid ache",
    ),
    word(
      "weigh weighs weighed weighing",
      "to have a certain heaviness; to find how heavy something is",
      "称重；重（多少）",
      "The baby {weighs} three kilos.|treats aches | The nurse {weighed} the baby to see how heavy he was.|treated ached | How much do you {weigh}?",
      "treat ache",
    ),
    word(
      "asleep",
      "sleeping",
      "睡着的",
      "The baby is {asleep}, so please be quiet. | I fell {asleep} in front of the TV.|pale blind | Are you {asleep}? Your eyes are closed.|pale deaf",
      "pale slim",
    ),
    word(
      "aid",
      "help, such as money, food or medicine",
      "援助；帮助",
      "Every family should know some first {aid}.|height wound | The country sent food {aid} after the flood. | She learned first {aid} so she can help people who get hurt.",
      "height ache",
    ),
    word(
      "treat treats treated treating",
      "to give medical care to someone; to act toward someone in a certain way",
      "治疗；对待",
      "The doctor {treated} his cut, and it soon got better.|weighed ached | Please {treat} the animals kindly. | This new medicine can {treat} many illnesses.",
      "weigh ache",
    ),
    word(
      "sleepy sleepier sleepiest",
      "tired and wanting to sleep",
      "困倦的",
      "After a big lunch, I always feel {sleepy}. | The baby is {sleepy}, so put her to bed. | I was so {sleepy} that I fell asleep on the bus.|awake slim",
      "awake pale",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Blind* is about seeing and *deaf* about hearing; *pale* is about the color of the face and *slim* about being thin. Look for eyes, ears, color or size around the gap.",
        "*blind* 说的是看，*deaf* 说的是听；*pale* 说脸色，*slim* 说胖瘦。在空格周围找眼睛、耳朵、颜色或身材的线索。",
      ),
      meaning: t(
        "An *ache* is a pain that goes on, and a *wound* is a cut in the skin. *Height* is how tall you are; to *weigh* is to be or find how heavy. *Aid* is help, and *first aid* is the first help you give someone who is hurt.",
        "*ache* 是持续的疼痛，*wound* 是皮肤上的伤口。*height* 是身高；*weigh* 是重多少或称重量。*aid* 是帮助，*first aid* 是急救。",
      ),
      spell: t(
        "*Ache* says k for ch, *height* ends in -ght, and *weigh* has a silent gh, like *eight*.",
        "*ache* 的 ch 读 k，*height* 以 -ght 结尾，*weigh* 的 gh 不发音，和 *eight* 一样。",
      ),
    },
    notes: `
      ache|a back after a long day;eating too much;legs after a long walk|an ache is a pain that goes on; a wound is a cut in the skin|ache 是疼痛；wound 是伤口|weighs/weighed=to weigh is to find how heavy something is, not to hurt=weigh 是称重，不是疼;treats/treated=to treat is to give medicine or care, not to hurt=treat 是治疗，不是疼;height=height is how tall you are, not a pain=height 是身高，不是疼;aid=aid is help, not a pain from eating too much=aid 是帮助，不是吃多了的疼|a stomach ache · my back aches|*ache* has ch said like k: AKE|*ache* 的 ch 读 k
      blind|unable to read a paper;a white stick;reading with fingers|blind means not able to see; deaf means not able to hear|blind 是看不见的；deaf 是听不见的|deaf=a deaf person cannot hear but can see and read=deaf 是听不见，看得见也能读;pale=pale means with little color in the face, not unable to see=pale 是脸色苍白，不是看不见;slim=slim means thin, and it does not explain a white stick=slim 是苗条，和白手杖无关|go blind · a blind man|*blind* rhymes with *mind* and *find*|*blind* 和 *mind*、*find* 押韵
      deaf|speaking loudly to grandma;not hearing the phone;talking with hands|deaf means not able to hear; blind means not able to see|deaf 是听不见的；blind 是看不见的|blind/Blind=a blind person cannot see but can hear the phone=blind 是看不见，听得到电话;pale/Pale=pale means white in the face, not unable to hear=pale 是脸色苍白，不是听不见;slim=slim means thin, not unable to hear the phone=slim 是苗条，和听电话无关|a little deaf · deaf people|*deaf* is said DEF, not DEEF|*deaf* 读 DEF，不是 DEEF
      cancer|smoking;new medicine;an uncle well again|cancer is a very serious illness; an ache is a pain|cancer 是癌症；ache 是疼痛|height=height is how tall you are, and smoking does not cause it=height 是身高，不是吸烟引起的;aid=aid is help, not an illness that needs medicine=aid 是帮助，不是疾病|lung cancer · have cancer|*cancer* has two c's said differently: KAN · ser|*cancer* 的两个 c 读音不同：KAN · ser
      wound|washing with clean water;a soldier's leg;an accident|a wound is a cut in the skin; an ache is a pain inside|wound 是伤口；ache 是疼痛|height=height is how tall you are, not something you wash=height 是身高，不能洗;aid=aid is help, and a soldier does not have help in his leg=aid 是帮助，不长在腿上;weighed=to be weighed is to have how heavy you are found, not to be hurt in an accident=weighed 是被称重;ached=ache is not used as be ached=ache 不用 be ached 这种说法|a deep wound · be wounded|*wound* is said WOOND here|这里 *wound* 读 WOOND
      pale|looking ill;bad news;blue nearly white|pale means with little color; slim means thin|pale 是苍白的、浅的；slim 是苗条的|deaf=deaf means not able to hear, and you cannot see it in a face=deaf 是聋，脸上看不出来;blind=blind means not able to see, not a light color=blind 是瞎，不是浅色|look pale · pale blue|*pale* sounds like *pail*, a bucket|*pale* 和 *pail*（桶）同音
      slim|running to stay so;no longer fat;jeans for thin people|slim means thin in a nice way; pale means with little color|slim 是苗条的；pale 是苍白的|deaf/deafer=deaf is about hearing, not about being fat or thin=deaf 是听力，和胖瘦无关;pale/paler=pale is about color, not being fat or thin=pale 说颜色，和胖瘦无关;blind=blind is about seeing, not about fitting into jeans=blind 是视力，和穿牛仔裤无关|stay slim · slim legs|*slim* doubles the m: *slimmer*, *slimmest*|*slim* 双写 m：*slimmer*、*slimmest*
      height|1.5 meters tall;a tree ten meters;160 centimeters|height is how tall something is; weight is how heavy it is|height 是高度；weight 是重量|weight=weight is how heavy you are, counted in kilos, not meters=weight 是体重，用公斤不用米;aid=aid is help, not a number of meters=aid 是帮助，不是米数;ache=an ache is a pain, not how tall a tree is=ache 是疼，不是树有多高|my height · the height of|*height* ends in -ght but is said HITE|*height* 以 -ght 结尾，读作 HITE
      weigh|a baby of three kilos;seeing how heavy;how much you are|to weigh is to be or find how heavy something is; to treat is to care for someone who is ill|weigh 是称重；treat 是治疗|treat/treats/treated=to treat is to give care or medicine, not to find how heavy=treat 是治疗，不是称重;ache/aches/ached=to ache is to hurt, not to be three kilos=ache 是疼，不是重几公斤|weigh three kilos · weigh yourself|*weigh* has a silent gh, like *eight*|*weigh* 的 gh 不发音，和 *eight* 一样
      asleep|a baby and quiet;falling in front of the TV;eyes closed|asleep means sleeping; awake means not sleeping|asleep 是睡着的；awake 是醒着的|pale=pale is a color of the face, not sleeping=pale 是脸色，不是睡着;slim=slim means thin, and being thin does not need quiet=slim 是苗条，和安静无关;blind=you go blind, not fall blind in front of the TV=blind 是失明，不说 fall blind;deaf=deaf is about not hearing, not closed eyes=deaf 是听不见，和闭眼无关|fall asleep · fast asleep|*asleep* comes after a verb: *the baby is asleep*, not *an asleep baby*|*asleep* 放在动词后：*the baby is asleep*
      aid|first help at home;food after a flood;helping hurt people|aid is help; height is how tall something is|aid 是援助；height 是高度|height=height is how tall you are, not help after a flood=height 是身高，不是灾后援助;ache=an ache is a pain, not food sent to help=ache 是疼痛，不是援助;wound=a wound is a cut, not something every family should know=wound 是伤口，不是知识|first aid · food aid|*aid* is close to *help*, and is said like *aide*|*aid* 和 *help* 意思相近
      treat|a cut that soon got better;animals kindly;new medicine|to treat is to care for someone or act toward them; to weigh is to find how heavy|treat 是治疗、对待；weigh 是称重|weigh/weighed=to weigh is to find how heavy something is, and it does not make a cut better=weigh 是称重，治不好伤;ache/ached=to ache is to hurt, and medicine does not ache an illness=ache 是疼，药不会“疼”病|treat a patient · treat someone kindly|*treat* has ea said like *ee*|*treat* 的 ea 读 ee
      sleepy|feeling this after a big lunch;a baby put to bed;falling asleep on the bus|sleepy means wanting to sleep; awake means not sleeping|sleepy 是困倦的；awake 是醒着的|awake=awake means not sleeping, but a baby going to bed or someone falling asleep is not awake=awake 是醒着，和想睡相反;pale=pale means having a white face, not wanting to sleep=pale 是脸色苍白，不是困;slim=slim means thin, not tired=slim 是苗条，不是困|feel sleepy · a sleepy baby|*sleepy* is *sleep* + -y|*sleepy* 是 *sleep* 加 -y
    `,
  },
});

const people = vocabularyTopic({
  id: "a2-words-people-we-meet",
  title: t("People We Meet", "我们遇到的人"),
  summary: t(
    "Sir and madam; gentlemen and ladies; elders and juniors; firemen, policemen and postmen; fools; nodding.",
    "先生和女士的尊称；绅士和女士；长辈和低年级的人；消防员、警察和邮递员；傻瓜；点头。",
  ),
  intro: t(
    "'Good morning, **sir**,' said the **postman** to the old **gentleman** next door, and he **nodded** and smiled. On our street, a **policeman** keeps us safe and the **firemen** are always ready. These words help you talk about the people we meet.",
    "“早上好，**sir**（先生），”**postman**（邮递员）对隔壁的老 **gentleman**（先生）说，老人 **nodded**（点头）笑了。我们这条街上，**policeman**（警察）保护大家的安全，**firemen**（消防员）随时待命。这些词帮你谈论我们遇到的人。",
  ),
  prerequisites: ["a2-words-people-around"],
  words: [
    word(
      "sir",
      "a polite word for a man, used when you speak to him",
      "先生（尊称）",
      "'Good morning, {sir}. Can I help you?' the waiter asked the old man. | 'Yes, {sir}!' said the boy to his teacher, Mr. Brown. | Dear {Sir} or Madam, I am writing about the job.|Madam Lady",
      "madam lady",
    ),
    word(
      "madam",
      "a polite word for a woman, used when you speak to her",
      "女士；夫人（尊称）",
      "'Can I carry your bags, {madam}?' the young man asked the old woman. | 'This way, {madam},' said the waiter to Mrs. Lee. | Dear Sir or {Madam}, thank you for your letter.|Sir Gentleman",
      "sir gentleman",
    ),
    word(
      "gentleman gentlemen",
      "a polite word for a man; a man who is kind and polite",
      "绅士；先生",
      "Ladies and {gentlemen}, welcome to the show!|ladies sirs | He always opens the door for others: he's a real {gentleman}. | An old {gentleman} with a gray beard asked me the way.|lady madam",
      "fool lady",
    ),
    word(
      "lady ladies",
      "a polite word for a woman",
      "女士；夫人",
      "The old {lady} next door lives with her three cats. | {Ladies} and gentlemen, please sit down.|Gentlemen Sirs | That {lady} in the red dress is my aunt.",
      "gentleman sir",
    ),
    word(
      "elder elders",
      "older, of two people in a family; older people",
      "年龄较大的；长辈",
      "My {elder} sister is 16, and I'm 12. | His {elder} brother works in Beijing, and his younger brother is still at school. | We should listen to our {elders}: they know a lot.|juniors fools",
      "junior younger",
    ),
    word(
      "junior",
      "for younger students; lower in a job",
      "低年级的；资历较浅的",
      "My brother is in {junior} high school. | She is a {junior} doctor, so she works with older doctors. | The {junior} team is for children under 12.",
      "elder lady",
    ),
    word(
      "fireman firemen",
      "a man whose job is to stop fires",
      "消防员",
      "The {firemen} put out the fire in the old house.|postmen policemen | The {fireman} ran into the burning building to save the child. | Call the {firemen}! The kitchen is on fire!|postmen policemen",
      "postman policeman",
    ),
    word(
      "policeman policemen policewoman policewomen",
      "a man or woman who works for the police",
      "警察",
      "A {policeman} caught the thief. | Ask a {policewoman} if you get lost: she will help you. | Two {policemen} stood outside the bank to keep it safe.|firemen postmen",
      "fireman postman",
    ),
    word(
      "postman postmen",
      "a man who brings letters to your house",
      "邮递员",
      "The {postman} brought me a letter from my pen friend. | The {postman} comes at ten every morning with the letters.|fireman fool | Two {postmen} bring the letters to our village on bikes.|firemen policemen",
      "fireman policeman",
    ),
    word(
      "fool fools fooled fooling",
      "a silly person; to trick someone",
      "傻瓜；愚弄",
      "Don't be a {fool}: you can't swim across the river in winter! | He felt like a {fool} when he got on the wrong bus. | You can't {fool} me: I know you ate the cake!|nod greet",
      "lady gentleman",
    ),
    word(
      "nod nods nodded nodding",
      "to move your head up and down to say yes or hello",
      "点头",
      "She {nodded} to say yes. | He {nodded} at me and smiled when I came in. | If you agree, {nod} your head.|fool greet",
      "fooled greeted",
    ),
    word(
      "fisherman fishermen",
      "a person who catches fish as a job",
      "渔民",
      "The {fisherman} went out in his boat early in the morning. | The {fishermen} sold their fish at the market by the sea.|postmen policemen | My grandfather was a {fisherman} and caught fish all his life.|postman fireman",
      "postman policeman",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Say *sir* to a man and *madam* to a woman; *gentlemen* and *ladies* are the polite words for men and women. Look for *he*, *she*, *Mr.* or *Mrs.* around the gap.",
        "对男士说 *sir*，对女士说 *madam*；*gentlemen* 和 *ladies* 是对男士和女士的礼貌说法。在空格周围找 *he*、*she*、*Mr.* 或 *Mrs.*。",
      ),
      meaning: t(
        "*Elder* means older in a family (*my elder sister*), and *junior* means for younger students or lower in a job. A *fool* is a silly person, and to *fool* someone is to trick them.",
        "*elder* 指家里年长的（*my elder sister*），*junior* 指低年级的或资历浅的。*fool* 是傻瓜，*fool* someone 是愚弄某人。",
      ),
      spell: t(
        "*Gentleman*, *fireman*, *policeman* and *postman* change -man to -men for more than one. *Lady* changes y to i: *ladies*.",
        "*gentleman*、*fireman*、*policeman*、*postman* 的复数把 -man 变成 -men。*lady* 的复数把 y 变成 i：*ladies*。",
      ),
    },
    notes: `
      sir|a waiter and an old man;a boy and Mr. Brown;starting a letter|sir is a polite word for a man; madam is a polite word for a woman|sir 是对男士的尊称；madam 是对女士的尊称|madam/Madam=madam is for a woman, but the person spoken to is a man=madam 用于女士，可对方是男士;lady/Lady=lady is a word about a woman, and it is not used alone like this to speak to a man=lady 指女士，不这样单独称呼男士|yes, sir · Dear Sir or Madam|*sir* is short, with ir as in *bird*|*sir* 的 ir 和 *bird* 里一样
      madam|carrying an old woman's bags;a waiter and Mrs. Lee;starting a letter|madam is a polite word for a woman; sir is for a man|madam 是对女士的尊称；sir 是对男士的尊称|sir/Sir=sir is for a man, but the person here is a woman=sir 用于男士，可这里是女士;gentleman/Gentleman=gentleman is a polite word for a man, not for Mrs. Lee=gentleman 指男士，不指 Lee 太太|yes, madam · Dear Sir or Madam|*madam* reads the same backward: m-a-d-a-m|*madam* 倒着拼也一样
      gentleman|Ladies and ...;opening doors for others;a gray beard|a gentleman is a polite man; a lady is a polite woman|gentleman 是绅士；lady 是女士|ladies=ladies are women, and the greeting needs the men too=lady 是女士，这里要说先生们;sirs=sirs is not said after Ladies and in a greeting=问候语不说 ladies and sirs;fool=a fool does silly things, not someone who is kind and polite=fool 是傻瓜，不是彬彬有礼的人;lady=a lady is a woman, and women do not have gray beards=lady 是女士，不长胡子;madam=madam is said to a woman, not used to describe a man with a beard=madam 是称呼女士的|ladies and gentlemen · a real gentleman|*gentleman* changes to *gentlemen* for more than one|复数是 *gentlemen*
      lady|living with her cats;Ladies and gentlemen;an aunt in a red dress|a lady is a woman; a gentleman is a man|lady 是女士；gentleman 是男士|gentleman/Gentlemen=a gentleman is a man, but the sentences talk about her and an aunt=gentleman 是男士，可句子说的是女性;sir/Sirs=sir is a word you say to a man, not a word for a woman=sir 用来称呼男士|an old lady · ladies and gentlemen|*lady* changes y to i: *ladies*|*lady* 的复数 y 变 i：*ladies*
      elder|a sister of 16;a brother in Beijing;people who know a lot|elder means older in a family; junior means younger or lower|elder 是年长的；junior 是年轻的、低年级的|junior/juniors=junior is for school or work, like junior high school, not for a brother or sister in the family=junior 用于学校或职位，不用于兄弟姐妹;younger=younger means less old, but she is 16 and I'm 12=younger 是更年轻，可她 16 岁我 12 岁;fools=fools do silly things, and we do not listen to them=fool 是傻瓜，不该听他们的|elder sister · our elders|*elder* goes before a noun; say *older than*, not *elder than*|*elder* 放在名词前；比较时说 *older than*，不说 *elder than*
      junior|high school;a doctor who works with older ones;a team for under 12|junior means for younger people or lower in a job; elder means older in a family|junior 是低年级的、资历浅的；elder 是年长的|elder=elder is for older family members, not a school or a team for children=elder 指家里年长的人，不用于学校或少儿队;lady=a lady is a woman, not a kind of school, doctor or team=lady 是女士，不是学校或队伍|junior high school · a junior doctor|*junior* ends in -ior, like *senior*|*junior* 和 *senior* 一样以 -ior 结尾
      fireman|putting out a fire;running into a burning building;a kitchen on fire|a fireman stops fires; a policeman stops people breaking the law|fireman 是消防员；policeman 是警察|postman/postmen=postmen bring letters, not put out fires=postman 送信，不救火;policeman/policemen=policemen catch thieves, and firemen fight fires=policeman 抓小偷，fireman 救火|put out a fire · a brave fireman|*fireman* changes to *firemen*; many people now say *firefighter*|复数是 *firemen*；现在常说 *firefighter*
      policeman|catching a thief;help when lost;standing outside a bank|a policeman or policewoman works for the police; a fireman fights fires|policeman 是警察；fireman 是消防员|fireman/firemen=firemen fight fires, not catch thieves or keep banks safe=fireman 是消防员，不抓小偷;postman/postmen=postmen bring letters, and a postman is a man, not she=postman 送信，也不用 she 指代|a policeman and a policewoman · call the police|*policeman* is *police* + *man*; a woman is a *policewoman*|*policeman* 是 *police* 加 *man*；女警是 *policewoman*
      postman|a letter from a pen friend;letters at ten;bikes and letters for a village|a postman brings letters; a policeman keeps people safe|postman 是邮递员；policeman 是警察|fireman/firemen=firemen fight fires, not bring letters=fireman 救火，不送信;policeman/policemen=policemen catch thieves, not bring letters=policeman 抓小偷，不送信;fool=a fool does silly things, not bring letters every morning=fool 是傻瓜，不每天送信|the postman comes · postmen on bikes|*postman* changes to *postmen*; Americans also say *mail carrier*|复数是 *postmen*；美国人也说 *mail carrier*
      fool|swimming a winter river;getting on the wrong bus;eating the cake and saying no|a fool is a silly person, and to fool someone is to trick them; a gentleman is polite and kind|fool 是傻瓜、愚弄；gentleman 是绅士|lady=a lady is a woman, not someone who does something silly=lady 是女士，不是做傻事的人;gentleman=a gentleman is polite, not silly=gentleman 是彬彬有礼的人，不是傻瓜;nod=to nod is to move your head up and down, not to trick someone=nod 是点头，不是骗人;greet=to greet is to say hello, not to trick=greet 是打招呼，不是骗人|don't be a fool · fool someone|*fool* has double o, like *food* and *cool*|*fool* 有两个 o
      nod|saying yes;smiling when I came in;agreeing|to nod is to move your head up and down; to greet is to say hello|nod 是点头；greet 是打招呼|fooled/fool=to fool is to trick, and it cannot say yes=fool 是愚弄，不能表示同意;greeted/greet=you greet a person, not greet your head or greet to say yes=greet 后接人，不接 head|nod your head · nod and smile|*nod* doubles the d: *nodded*, *nodding*|*nod* 双写 d：*nodded*、*nodding*
      fisherman|going out in a boat;selling fish at the market;catching fish all his life|a fisherman catches fish as a job; a postman brings letters|fisherman 是渔民；postman 是邮递员|postman/postmen=a postman brings letters, he doesn't go out in a boat or sell fish=postman 送信，不出海捕鱼;policeman/policemen=a policeman keeps people safe, he doesn't catch or sell fish=policeman 是警察，不捕鱼卖鱼;fireman=a fireman fights fires, he doesn't catch fish=fireman 是消防员，不捕鱼|a fisherman's boat · two fishermen|*fisherman* is *fisher* + *man*, and two are *fishermen*|*fisherman* 复数是 *fishermen*
    `,
  },
});

const house = vocabularyTopic({
  id: "a2-words-around-the-house",
  title: t("Around the House", "家里家外"),
  summary: t(
    "Mirrors, baths and taps; housework, mess and rubbish; locks, keys and knocking; shutting; yards and alarms; separating.",
    "镜子、浴缸和水龙头；家务、凌乱和垃圾；锁、钥匙和敲门；关上；院子和警报；分开。",
  ),
  intro: t(
    "Saturday is for **housework**: I take out the **rubbish**, clean the **mirror** and the **bath**, and tidy the **mess** in my room. Then I **lock** the door, put the **key** in my bag, and play in the **yard**. These words help you talk about things around the house.",
    "星期六是做 **housework**（家务）的日子：我倒 **rubbish**（垃圾），擦 **mirror**（镜子）和 **bath**（浴缸），收拾房间里的 **mess**（乱七八糟）。然后我 **lock**（锁）上门，把 **key**（钥匙）放进包里，去 **yard**（院子）里玩。这些词帮你谈论家里家外的东西。",
  ),
  prerequisites: ["a2-words-describing-places"],
  words: [
    word(
      "mirror mirrors",
      "a piece of glass where you can see yourself",
      "镜子",
      "She looked at herself in the {mirror}. | The {mirror} in the bathroom is broken.|rubbish yard | I can see the car behind me in the {mirror}.",
      "tap yard",
    ),
    word(
      "bath baths",
      "a long container you sit in to wash your body; a wash in it",
      "浴缸；洗澡",
      "I have a hot {bath} every evening. | Fill the {bath} with warm water.|key mirror | The baby loves playing in the {bath}.",
      "tap key",
    ),
    word(
      "tap taps tapped tapping",
      "a thing you turn to let water come out; to touch lightly",
      "水龙头；轻拍",
      "Turn off the {tap}: don't waste water. | Water came out of the {tap}, so I washed my hands. | Someone {tapped} me on the shoulder.|locked shut",
      "mirror yard",
    ),
    word(
      "housework",
      "work you do to keep a home clean and tidy",
      "家务",
      "I help my mom with the {housework}, like washing and cleaning. | Cooking and cleaning are both {housework}.|mess alarm | My brother never does any {housework}: his room is a mess.|rubbish alarm",
      "homework rubbish",
    ),
    word(
      "mess",
      "a dirty or untidy state",
      "凌乱；脏乱",
      "Your room is a {mess}: clean it up! | The children made a big {mess} in the kitchen.|key lock | Sorry about the {mess}: we're painting the house.",
      "yard alarm",
    ),
    word(
      "rubbish",
      "things you throw away",
      "垃圾",
      "Put the {rubbish} in the bin. | Don't throw {rubbish} in the river. | We take out the {rubbish} every evening.|alarm mirror",
      "housework alarm",
    ),
    word(
      "lock locks locked locking",
      "a thing on a door that you open with a key; to close it with a key",
      "锁；锁上",
      "Don't forget to {lock} the door when you go out. | The thief broke the {lock} and got in.|bath yard | I {locked} my bike to a tree.|knocked tapped",
      "knock tap",
    ),
    word(
      "key keys",
      "a small metal thing that opens a lock; the most important part",
      "钥匙；关键",
      "I can't open the door: I lost my {key}. | Practice is the {key} to good English.|mess alarm | Put your {keys} in your bag so you don't lose them.|taps messes",
      "mirror tap",
    ),
    word(
      "knock knocks knocked knocking",
      "to hit a door with your hand so people inside hear; to hit and make fall",
      "敲；撞",
      "Someone is {knocking} at the door.|locking shutting | Please {knock} before you come into my room. | He {knocked} over a glass of milk.|locked shut",
      "lock shut",
    ),
    word(
      "shut shuts shutting",
      "to close",
      "关上",
      "Please {shut} the window: it's cold. | The shops {shut} at six on Sundays. | Keep your eyes {shut} and count to ten.|knocked locked",
      "knock tap",
    ),
    word(
      "yard yards",
      "a piece of ground next to a house",
      "院子",
      "The children are playing in the {yard}. | We grow vegetables in our back {yard}.|bath mirror | The dog sleeps in the {yard} behind the house.",
      "mirror key",
    ),
    word(
      "alarm alarms",
      "a bell or sound that warns you or wakes you",
      "闹钟；警报",
      "My {alarm} rings at 6:30 every morning. | When the fire {alarm} rang, we all went out.|key mirror | The {alarm} went off when the thief opened the door.|mirror yard",
      "key tap",
    ),
    word(
      "separate separates separated separating",
      "to put apart; not joined, different",
      "分开（的）；单独的",
      "{Separate} the rubbish: put paper in one bin and bottles in another.|Shut Lock | The two boys were fighting, so the teacher {separated} them.|locked knocked | We sleep in {separate} rooms.|mess rubbish",
      "shut lock",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *knock* to come in, *lock* a door with a *key* and *shut* a window or your eyes. Look at what the action does: ask to come in, keep people out, or simply close.",
        "要进门时 *knock*，用 *key* 把门 *lock* 上，*shut* 窗户或眼睛。看动作的目的：请求进来、不让人进，还是只是关上。",
      ),
      meaning: t(
        "*Housework* is work that keeps a home clean; *homework* is school work. A *mess* is an untidy state, and *rubbish* is things you throw away. To *separate* is to put things apart.",
        "*housework* 是家务；*homework* 是家庭作业。*mess* 是乱七八糟的样子，*rubbish* 是扔掉的东西。*separate* 是把东西分开。",
      ),
      spell: t(
        "*Knock* has a silent k, *mirror* has a double r, and *separate* has -par- in the middle.",
        "*knock* 的 k 不发音，*mirror* 有两个 r，*separate* 中间是 -par-。",
      ),
    },
    notes: `
      mirror|seeing yourself;broken in the bathroom;the car behind you|a mirror shows you yourself; a tap gives water|mirror 是镜子；tap 是水龙头|tap=a tap gives water, and you cannot see yourself in it=tap 出水，照不出人;yard=a yard is ground outside a house, not glass in a bathroom=yard 是院子，不是浴室里的玻璃;rubbish=rubbish is things you throw away, and it cannot be broken like glass=rubbish 是垃圾，谈不上摔碎|look in the mirror · a bathroom mirror|*mirror* has double r: m-i-r-r-o-r|*mirror* 有两个 r
      bath|hot every evening;filling with warm water;a baby playing|a bath is for washing your body; a tap is where water comes out|bath 是浴缸、洗澡；tap 是水龙头|tap=a tap is where water comes out, too small to sit in=tap 是水龙头，坐不进去;key=a key opens a door, not something you fill with water=key 是钥匙，不能装水;mirror=a mirror is glass, and you cannot fill it with water=mirror 是玻璃，不能装水|have a bath · take a bath|*bath* is a noun; the verb is *bathe*|*bath* 是名词，动词是 *bathe*
      tap|turning off and not wasting water;washing hands;a light touch on the shoulder|a tap gives water, and to tap is to touch lightly; a key opens a lock|tap 是水龙头、轻拍；key 是钥匙|mirror=a mirror shows you yourself, and water does not come out of it=mirror 是镜子，不出水;yard=a yard is ground outside, not something you turn off=yard 是院子，关不了;locked=to lock is to close with a key, not to touch someone=lock 是锁上，不是拍人;shut=to shut is to close a door, not to touch a shoulder=shut 是关上，不是拍肩|turn on the tap · tap on the door|*tap* doubles the p: *tapped*|*tap* 双写 p：*tapped*
      housework|washing and cleaning;cooking and cleaning;a messy room|housework is work to keep a home clean; homework is school work you do at home|housework 是家务；homework 是家庭作业|homework=homework is school work, not washing and cleaning=homework 是学校作业，不是洗洗涮涮;mess=a mess is an untidy place, not jobs like cooking=mess 是一团糟，不是活儿;rubbish=rubbish is things you throw away, not work you help with=rubbish 是垃圾，不是要帮忙做的活;alarm=an alarm is a bell that warns you, not work=alarm 是警铃，不是活儿|do the housework · help with housework|*housework* has no plural: not *houseworks*|*housework* 没有复数
      mess|a room to clean up;children in the kitchen;painting the house|a mess is an untidy or dirty state; rubbish is things you throw away|mess 是一团糟；rubbish 是垃圾|yard=a yard is ground outside, not an untidy room=yard 是院子，不是乱糟糟;alarm=an alarm warns you, and painting a house does not make one=alarm 是警报，不是弄乱;key=a key opens doors, and children do not make a big one by playing=key 是钥匙;lock=a lock keeps a door shut, not something children make in a kitchen=lock 是锁|make a mess · in a mess|*mess* has double s|*mess* 有两个 s
      rubbish|in the bin;not in the river;taking out every evening|rubbish is things you throw away; housework is work in a home|rubbish 是垃圾；housework 是家务|housework=housework is jobs, not things you put in a bin=housework 是家务，不能扔进垃圾桶;alarm=an alarm is a bell, not things to throw away=alarm 是警铃，不是垃圾;mirror=a mirror is glass for seeing yourself, not things you take out every evening=mirror 是镜子，不是每晚倒的东西|throw away rubbish · take out the rubbish|*rubbish* is British; Americans say *trash* or *garbage*|*rubbish* 是英式说法，美式说 *trash* 或 *garbage*
      lock|the door when you go out;broken by a thief;a bike and a tree|to lock is to close with a key; to knock is to hit a door to ask to come in|lock 是锁；knock 是敲|knock/knocked=you knock to come in, not to keep people out when you go=knock 是敲门进去，不是出门锁门;tap/tapped=to tap is to touch lightly, and it does not keep a bike safe=tap 是轻敲，不能锁车;bath=a bath is for washing, not something a thief breaks to get in=bath 是浴缸，小偷不靠砸它进门;yard=a yard is ground, not something on a door=yard 是院子，不在门上|lock the door · lock your bike|*lock* ends in -ck|*lock* 以 -ck 结尾
      key|a door you cannot open;practice and good English;putting in your bag|a key opens a lock, and the key to something is the most important part; a lock keeps a door shut|key 是钥匙、关键；lock 是锁|mirror=a mirror shows your face, and it cannot open a door=mirror 是镜子，开不了门;tap/taps=a tap gives water, and you do not lose taps from your bag=tap 出水，也不放进包里;mess/messes=a mess is an untidy state, not the most important part or something in a bag=mess 是一团糟，不是关键;alarm=an alarm is a warning, not the way to good English=alarm 是警报，不是关键|the key to · lose your keys|*key* is said KEE|*key* 读 KEE
      knock|someone at the door;before coming in;a glass of milk over|to knock is to hit a door or hit something over; to lock is to close with a key|knock 是敲、撞；lock 是锁|lock/locking/locked=to lock is to close with a key, and you cannot lock over a glass=lock 是锁上，不能 lock over 杯子;shut/shutting=to shut is to close, and nobody shuts at a door before coming in=shut 是关，不说 shut at the door|knock at the door · knock over|*knock* has a silent k: NOCK|*knock* 的 k 不发音
      shut|a window when it's cold;shops at six;eyes while counting|to shut is to close; to knock is to hit a door|shut 是关闭；knock 是敲|knock/knocked=to knock is to hit, and it does not close a window or a shop=knock 是敲，不能关窗;tap=to tap is to touch lightly, not to close=tap 是轻敲，不是关上;locked=you shut your eyes, but you lock doors, not eyes=眼睛只能 shut，不能 lock|shut the door · keep your eyes shut|*shut* stays *shut* in the past|*shut* 过去式不变
      yard|children playing outside;vegetables at the back;a dog behind the house|a yard is ground next to a house; a bath is for washing|yard 是院子；bath 是浴缸|mirror=a mirror is glass, and children cannot play or grow vegetables in it=mirror 是镜子，不能在里面玩或种菜;key=a key is too small to play or sleep in=key 是钥匙，太小;bath=you cannot grow vegetables in a bath=浴缸里种不了菜|in the yard · a back yard|*yard* is also a length, about 91 centimeters|*yard* 也是长度单位，约 91 厘米
      alarm|ringing at 6:30;a fire and everyone going out;a thief opening a door|an alarm is a sound that warns or wakes you; a lock keeps a door shut|alarm 是闹钟、警报；lock 是锁|key=a key opens doors, and it does not ring=key 是钥匙，不会响;tap=a tap gives water, and it does not ring=tap 出水，不会响;mirror=a mirror cannot ring when there is a fire=mirror 不会响;yard=a yard is ground, not a sound that goes off=yard 是院子，不是声音|alarm clock · fire alarm|*alarm* comes from Italian *all'arme*, to arms|*alarm* 源自意大利语 *all'arme*（拿起武器）
      separate|paper and bottles in different bins;two fighting boys;not the same room|to separate is to put apart; to shut is to close|separate 是分开；shut 是关上|shut/Shut=to shut is to close, and you cannot shut rubbish into paper and bottles=shut 是关上，不能把垃圾分类;lock/Lock/locked=to lock is to close with a key, and locking two boys does not put them apart=lock 是上锁，不是分开;knocked=knocking the boys is hitting them, not putting them apart=knock 是打，不是拉开;mess=a mess is an untidy state, not a word for different rooms=mess 是一团糟，不放在 rooms 前;rubbish=rubbish rooms are not two different rooms=rubbish 是垃圾，不是“分开的”|separate the rubbish · separate rooms|*separate* has -par- in the middle: se · PAR · ate|*separate* 中间是 -par-
    `,
  },
});

const make = vocabularyTopic({
  id: "a2-words-fixing-and-making",
  title: t("Fixing and Making", "修修做做"),
  summary: t(
    "Ropes, glue, scissors and tape; covering, hanging, sticking and tying; holes; setting; blowing.",
    "绳子、胶水、剪刀和胶带；盖、挂、粘和系；洞；摆放和设定；吹。",
  ),
  intro: t(
    "We made a poster for the class party: we cut the paper with **scissors**, used **glue** to **stick** the photos on, and **hung** it on the wall with **tape**. Then we **blew** up balloons and **tied** them with string. These words help you talk about fixing and making things.",
    "我们为班级聚会做了一张海报：用 **scissors**（剪刀）剪纸，用 **glue**（胶水）把照片 **stick**（粘）上，再用 **tape**（胶带）把它 **hung**（挂）到墙上。然后我们 **blew**（吹）起气球，用绳子 **tied**（系）好。这些词帮你谈论修理和制作东西。",
  ),
  prerequisites: ["a2-words-materials"],
  words: [
    word(
      "rope ropes",
      "a thick strong string",
      "绳子",
      "We tied the boat to the tree with a {rope}.|glue hole | The children jumped over the {rope}. | Hold on to the {rope} and climb up.|glue tape",
      "glue hole",
    ),
    word(
      "glue glues glued gluing",
      "a sticky thing, wet at first, that joins things together; to join with it",
      "胶水；粘",
      "Use {glue} to stick the photo in your book. | I broke the cup, but Dad {glued} it back together.|tied hung | Don't touch the {glue}: it's still wet.|rope hole",
      "rope scissors",
    ),
    word(
      "scissors",
      "a tool with two sharp parts for cutting paper",
      "剪刀",
      "Cut the paper with {scissors}. | Be careful: the {scissors} are sharp!|glue rope | Can I borrow your {scissors}? I need to cut this string.",
      "glue tape",
    ),
    word(
      "tape tapes taped",
      "a long thin strip that is sticky on one side; a strip that keeps music",
      "胶带；磁带",
      "Put some {tape} on the box to close it. | I {taped} the picture to the wall.|cut covered | My father still has old music {tapes} from the 1980s.|ropes holes",
      "scissors hole",
    ),
    word(
      "cover covers covered covering",
      "to put something over something; a thing that goes over it",
      "覆盖；封面",
      "{Cover} the pot so the soup stays hot.|Hang Tie | Snow {covered} the ground.|hung tied | The book has a red {cover}.|rope hole",
      "hang tie",
    ),
    word(
      "hang hangs hung hanging",
      "to put something up so it is held from above",
      "挂；悬挂",
      "{Hang} your coat behind the door.|Tie Set | We {hung} the picture on the wall.|tied set | Clothes are {hanging} outside to dry.|setting tying",
      "tie set",
    ),
    word(
      "stick sticks sticking",
      "a thin piece of wood; to join with glue",
      "棍子；粘贴",
      "The old man walks with a {stick}. | {Stick} a stamp on the letter.|Hang Tie | The dog ran after the {stick} I threw.|hole tape",
      "rope tape",
    ),
    word(
      "tie ties tied tying",
      "a long thin cloth men wear around the neck; to fasten with string",
      "领带；系",
      "Dad wears a {tie} to work. | Can you {tie} your shoes yet?|hang cover | She {tied} the box with string.|hung stuck",
      "rope hole",
    ),
    word(
      "hole holes",
      "an empty space in something",
      "洞；孔",
      "There's a {hole} in my sock. | The dog dug a {hole} in the garden.|rope tie | Look through the {hole} in the wall.",
      "rope tape",
    ),
    word(
      "set sets",
      "to put something in its place; to make ready; a group of things that go together",
      "放置；设置；一套",
      "Can you {set} the table for dinner? | I {set} my alarm for six o'clock.|hung tied | We bought a new {set} of cups.|hole rope",
      "hang tie",
    ),
    word(
      "blow blows blew blown blowing",
      "to push air out of your mouth; (of wind) to move",
      "吹",
      "{Blow} out the candles and make a wish!|Hang Tie | The wind {blew} my hat off.|hung tied | He {blew} on his hot soup to cool it.|hung tied",
      "hang tie",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Hang* puts something up so it is held from above, *tie* fastens with string, and *stick* joins with glue. Look for *wall*, *string* or *glue* around the gap.",
        "*hang* 是挂起来，*tie* 是用绳子系，*stick* 是用胶粘。在空格周围找 *wall*、*string* 或 *glue*。",
      ),
      meaning: t(
        "A *stick* is a thin piece of wood, and to *stick* is to join with glue. A *tie* is cloth men wear at the neck, and to *tie* is to fasten. To *set* a table is to put plates on it; a *set* is a group of things that go together.",
        "*stick* 是棍子，也是粘贴。*tie* 是领带，也是系。*set* a table 是摆餐具；*set* 也指一套东西。",
      ),
      spell: t(
        "*Hang*, *stick* and *blow* change in the past: *hung*, *stuck*, *blew*. *Set* stays *set*, and *scissors* always ends in -s.",
        "*hang*、*stick*、*blow* 的过去式是 *hung*、*stuck*、*blew*。*set* 过去式不变，*scissors* 总是以 -s 结尾。",
      ),
    },
    notes: `
      rope|tying a boat to a tree;jumping over it;holding on to climb|a rope is a thick strong string; tape is a thin sticky strip|rope 是绳子；tape 是胶带|glue=glue is wet and sticky, and you cannot tie a boat or jump over it=glue 是胶水，不能拴船;hole=a hole is an empty space, and you cannot tie or hold it=hole 是洞，抓不住;tape=tape is too weak to climb up=tape 太弱，不能拽着往上爬|a long rope · jump rope|*rope* has o-e, like *hope*|*rope* 和 *hope* 一样是 o-e
      glue|a photo in a book;a broken cup back together;still wet|glue is sticky and joins things; scissors cut things|glue 是胶水；scissors 是剪刀|rope=a rope is for tying, not for sticking a photo=rope 是绳子，不能粘照片;scissors=scissors cut things apart, not join them=scissors 是剪开，不是粘上;tied=you cannot tie a broken cup back together=碎杯子不能绑好;hung=to hang a cup is to put it up, not to mend it=hang 是挂，不是修;hole=a hole is a space, and it cannot be wet=洞不会湿|glue it back · a bottle of glue|*glue* drops its e before -ing: *gluing*|*glue* 加 -ing 去 e：*gluing*
      scissors|cutting paper;sharp;cutting string|scissors cut things; glue joins them|scissors 是剪刀；glue 是胶水|glue=glue joins things and cannot cut paper=glue 粘东西，剪不了纸;tape=tape sticks things together, it does not cut=tape 粘东西，不剪;rope=a rope is not sharp=rope 不锋利|a pair of scissors · cut with scissors|*scissors* has sc said like s and is always plural: *the scissors are*|*scissors* 的 sc 读 s，总是复数
      tape|closing a box;a picture on the wall;old music|tape is a sticky strip, or a strip that keeps music; glue is wet and sticky|tape 是胶带、磁带；glue 是胶水|scissors=scissors cut things, they do not close a box=scissors 是剪刀，不能封箱;hole/holes=a hole opens a box, and holes do not keep music=洞让箱子开着，也不存音乐;cut=to cut is to make parts, not to stick a picture up=cut 是剪开;covered=to cover is to put something over, not to stick onto a wall=cover 是盖住;ropes=ropes do not keep music=绳子不存音乐|sticky tape · a music tape|*tape* has a-e: t-a-p-e|*tape* 拼作 t-a-p-e
      cover|keeping soup hot;snow on the ground;a book's red front|to cover is to put something over; to hang is to put up high|cover 是盖住；hang 是挂|hang/Hang/hung=to hang is to put up on a wall or from above, not over a pot or the ground=hang 是挂起;tie/Tie/tied=to tie is to join with string, not put over=tie 是系、绑;rope=a book does not have a red rope on its front=书的封面不是红绳;hole=a hole is a space, not the front of a book=hole 是洞|cover the pot · a book cover|*cover* has o said like u: KUV · er|*cover* 的 o 读 u
      hang|a coat behind the door;a picture on the wall;clothes outside to dry|to hang is to put up so it is held from above; to stick is to join with glue|hang 是挂；stick 是粘|tie/Tie/tied/tying=to tie is to make a knot, and a coat or picture needs to be put up=tie 是打结;set/Set/setting=to set is to put down in its place, not up to dry=set 是放置|hang up · hang a picture|*hang* is *hung* in the past|*hang* 过去式是 *hung*
      stick|walking for an old man;a stamp on a letter;what a dog runs after|a stick is a thin piece of wood, and to stick is to join with glue; a rope is soft and long|stick 是棍子、粘；rope 是绳子|rope=a rope is soft, and an old man cannot walk with it=rope 是软绳，不能拄;tape=tape is a sticky strip, not wood to walk with or throw=tape 是胶带;Hang=you hang things up, not stamps on letters=hang 是挂;Tie=you tie with string, not stamps=tie 是系;hole=you cannot throw a hole for a dog=扔不出洞|walk with a stick · stick on|*stick* is *stuck* in the past|*stick* 过去式是 *stuck*
      tie|Dad at work;shoes;a box and string|a tie is cloth around the neck, and to tie is to fasten with string; a rope is long and thick|tie 是领带、系；rope 是粗绳|rope=Dad does not wear a rope to work=爸爸上班不系绳子;hole=a hole cannot be worn=洞不能戴;hang=you hang a coat, not your shoes=hang 是挂;cover=to cover shoes is to put something over them, not fasten them=cover 是盖住;hung=to hang a box with string is to put it up, not close it=hang 是挂起;stuck=to stick is to use glue, not string=stick 用胶，不用绳|wear a tie · tie your shoes|*tie* changes ie to y before -ing: *tying*|*tie* 加 -ing 变 *tying*
      hole|a sock;a dog in the garden;looking through a wall|a hole is an empty space; a rope is a long thick string|hole 是洞；rope 是绳子|rope=a rope is a thing, not a space you can look through=rope 是绳子，不能透过它看;tape=tape covers holes, and it is not a space in a sock=tape 是胶带，补洞用;tie=a dog cannot dig a tie=狗挖不出领带|a hole in · dig a hole|*hole* sounds like *whole*|*hole* 和 *whole* 同音
      set|the table for dinner;an alarm for six;cups that go together|to set is to put in place or to make ready, and a set is a group; to hang is to put up high|set 是摆放、设定、一套；hang 是挂|hang/hung=to hang is to put up from above, not to put plates on a table or make an alarm ready=hang 是挂起;tie/tied=to tie is to fasten with string, not to put out plates or make an alarm ready=tie 是系;hole=a hole of cups is not a group of cups=hole 是洞;rope=a rope of cups is not a group of cups=rope 是绳子|set the table · a set of|*set* stays *set* in the past|*set* 过去式不变
      blow|candles and a wish;wind and a hat;hot soup|to blow is to push air out or for wind to move; to hang is to put up|blow 是吹；hang 是挂|hang/Hang/hung=you cannot hang out candles or hang on soup to cool it=hang 是挂;tie/Tie/tied=to tie is to fasten, and the wind does not tie a hat off=tie 是系|blow out · the wind blows|*blow* is *blew* in the past and *blown* after *have*|*blow* 过去式 *blew*，过去分词 *blown*
    `,
  },
});

const sizes = vocabularyTopic({
  id: "a2-words-clothes-sizes-and-weights",
  title: t("Clothes, Sizes and Weights", "衣服、尺寸和重量"),
  summary: t(
    "Blouses, suits and silk; smooth; medium; wide and narrow; pounds and tons.",
    "女衬衫、套装和丝绸；光滑的；中号的；宽的和窄的；英镑、磅和吨。",
  ),
  intro: t(
    "Mom bought a **silk** **blouse** in London for forty **pounds**. It's soft and **smooth**, and the size is **medium**. Dad bought a dark **suit** for work. These words help you talk about clothes, sizes and weights.",
    "妈妈在伦敦花四十 **pounds**（英镑）买了一件 **silk**（丝绸）**blouse**（女衬衫）。它又软又 **smooth**（光滑），尺码是 **medium**（中号）。爸爸买了一套深色 **suit**（西装）上班穿。这些词帮你谈论衣服、尺寸和重量。",
  ),
  prerequisites: ["a2-words-things-we-buy"],
  words: [
    word(
      "blouse blouses",
      "a shirt for women",
      "女式衬衫",
      "She wore a white {blouse} and a black skirt. | My mom bought a silk {blouse} for work. | That pink {blouse} has small buttons.",
      "pound ton",
    ),
    word(
      "silk",
      "a soft, shiny and expensive cloth first made in China",
      "丝绸",
      "China is famous for {silk}. | Her dress is made of soft {silk}. | The {Silk} Road went from China to Europe long ago.|Pound Ton",
      "ton pound",
    ),
    word(
      "suit suits suited",
      "a jacket with trousers or a skirt of the same cloth; to be right or look nice for someone",
      "套装；适合",
      "Dad wears a dark {suit} to the office. | Does Friday {suit} you, or is Monday better?|weigh cover | That color really {suits} you!|weighs covers",
      "blouse pound",
    ),
    word(
      "smooth smoother smoothest",
      "flat and even, with nothing that sticks up",
      "光滑的；平稳的",
      "The baby's skin is soft and {smooth}. | The new road is {smooth}, so the car ride is easy.|narrow medium | Silk feels {smooth} and cool.",
      "wide narrow",
    ),
    word(
      "medium",
      "in the middle, not big and not small",
      "中等的；中号的",
      "I'm not big or small: I wear {medium}. | Is the T-shirt small, {medium} or large? | He is of {medium} height, not tall or short.",
      "wide narrow",
    ),
    word(
      "pound pounds",
      "money used in Britain; a weight of about 450 grams",
      "英镑；磅",
      "This book costs ten {pounds} in London.|tons suits | Money in Britain is the {pound}. | The baby weighs seven {pounds}, a little over three kilos.|tons suits",
      "ton suit",
    ),
    word(
      "ton tons",
      "a weight of 1,000 kilos",
      "吨",
      "An elephant weighs about five {tons}.|pounds suits | The truck carries ten {tons} of rice.|pounds suits | A {ton} is a thousand kilos.",
      "pound suit",
    ),
    word(
      "wide wider widest",
      "big from one side to the other",
      "宽的",
      "The river is too {wide} to swim across.|narrow smooth | Open your mouth {wide} and say 'ah'. | The street is {wide} enough for two buses.",
      "narrow medium",
    ),
    word(
      "narrow narrower narrowest",
      "small from one side to the other",
      "窄的",
      "The street is so {narrow} that cars can't go through. | The path is {narrow}: only one person can walk on it at a time.|wide medium | This bridge is too {narrow} for the truck.",
      "wide smooth",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Wide* and *narrow* are opposites: look for clues like *two buses* or *one person at a time*. A *ton* is very heavy and a *pound* is light, so look at what is being weighed.",
        "*wide* 和 *narrow* 意思相反：找 *two buses* 或 *one person at a time* 这样的线索。*ton* 很重，*pound* 很轻，看称的是什么。",
      ),
      meaning: t(
        "A *pound* is British money or a weight of about 450 grams, and a *ton* is 1,000 kilos. *Medium* means in the middle, between small and large. A *suit* is a jacket with trousers or a skirt, and to *suit* someone is to be right for them.",
        "*pound* 是英镑，也是约 450 克的重量单位；*ton* 是 1000 公斤。*medium* 是中等的，介于小和大之间。*suit* 是套装，*suit* someone 是适合某人。",
      ),
      spell: t(
        "*Blouse* has ou said like *ow*, *smooth* has a double o, and *narrow* has a double r.",
        "*blouse* 的 ou 读 ow，*smooth* 有两个 o，*narrow* 有两个 r。",
      ),
    },
    notes: `
      blouse|with a black skirt;silk for work;pink with small buttons|a blouse is a shirt for women; a suit is a jacket with trousers or a skirt|blouse 是女式衬衫；suit 是一套西装|pound=a pound is money or a weight, not something you wear=pound 是英镑、磅，不能穿;ton=a ton is a big weight, not clothes=ton 是吨，不是衣服|a white blouse · a silk blouse|*blouse* has ou said like *ow*, and se said like z|*blouse* 的 ou 读 ow，se 读 z
      silk|what China is famous for;a soft dress;the road from China to Europe|silk is a soft shiny cloth; cotton is a cloth from a plant|silk 是丝绸；cotton 是棉|ton/Ton=a ton is a weight, not a cloth=ton 是重量单位，不是布;pound/Pound=a pound is money or a weight, not a cloth=pound 是英镑或磅，不是布|silk dress · the Silk Road|*silk* has no e at the end: s-i-l-k|*silk* 结尾没有 e
      suit|Dad at the office;whether Friday is good;a color that looks nice on you|a suit is a jacket with trousers or a skirt, and to suit is to be right for someone; a blouse is a woman's shirt|suit 是套装、适合；blouse 是女衬衫|blouse=a blouse is a shirt for women, not what Dad wears=blouse 是女式衬衫，不是爸爸穿的;pound=a pound is money, not clothes=pound 是钱;weigh/weighs=to weigh is to find how heavy, not to be right for someone=weigh 是称重;cover/covers=to cover is to put over, not to look nice on someone=cover 是盖住|a dark suit · suit you|*suit* is said SOOT, with ui like *fruit*|*suit* 读 SOOT，ui 和 *fruit* 一样
      smooth|a baby's skin;a new road and an easy ride;how silk feels|smooth means flat and even; narrow means not wide|smooth 是光滑的；narrow 是窄的|wide=wide is about how far from side to side, not how skin or silk feels=wide 说宽度，不说手感;narrow=a narrow road does not make the ride easy, and skin is not narrow=窄路不让车开得轻松;medium=medium is a middle size, not how a road feels=medium 是中号|smooth skin · a smooth road|*smooth* has th as in *the*|*smooth* 的 th 读浊音，和 *the* 一样
      medium|not big or small;between small and large;not tall or short|medium means in the middle; wide means big from side to side|medium 是中等的；wide 是宽的|wide=wide is about side to side, not a size between small and large=wide 是宽的，不是中号;narrow=narrow means not wide, not a middle size=narrow 是窄的|medium size · medium height|*medium* ends in -ium: me · di · um|*medium* 以 -ium 结尾
      pound|a book in London;money in Britain;a baby's weight|a pound is British money or a weight; a ton is a very big weight|pound 是英镑、磅；ton 是吨|ton/tons=a ton is a thousand kilos, far too heavy for a baby or a book's price=ton 是一千公斤;suit/suits=a suit is clothes, not money or weight=suit 是套装，不是钱|ten pounds · a pound of|*pound* has ou as in *round*|*pound* 的 ou 和 *round* 一样
      ton|an elephant;a truck of rice;a thousand kilos|a ton is a thousand kilos; a pound is under half a kilo|ton 是吨；pound 是磅|pound/pounds=a pound is under half a kilo, much too light for an elephant or a truck of rice=pound 不到半公斤，大象远不止;suit/suits=a suit is clothes, not a weight=suit 是衣服|five tons · tons of|*ton* rhymes with *sun* and *fun*|*ton* 和 *sun*、*fun* 押韵
      wide|a river too far to swim across;a mouth for the doctor;room for two buses|wide means big from side to side; narrow means small from side to side|wide 是宽的；narrow 是窄的|narrow=a narrow river is easy to swim across, and a narrow street has no room for two buses=窄的河好游，窄的街容不下两辆车;smooth=smooth is about how something feels, not how far across=smooth 说手感;medium=medium is a middle size, and you do not open a mouth medium=medium 是中号|too wide · wide open|*wide* has i-e: w-i-d-e; the noun is *width*|*wide* 的名词是 *width*
      narrow|cars can't go through;one person at a time;too small for a truck|narrow means small from side to side; wide means big from side to side|narrow 是窄的；wide 是宽的|wide=a wide street lets cars through, and a wide path takes many people=宽的街能过车，宽的路能走好多人;smooth=smooth is about how flat it feels, not how far across=smooth 是光滑;medium=medium is a middle size, and it does not stop people walking together=medium 是中号|a narrow street · too narrow|*narrow* has double r and ends in -ow|*narrow* 有两个 r，以 -ow 结尾
    `,
  },
});

const country = vocabularyTopic({
  id: "a2-words-town-and-country",
  title: t("Town and Country", "城市和乡村"),
  summary: t(
    "The countryside, landscapes and soil; railways, trucks and the underground; central, flat and direct; reaching and entering; anywhere and somewhere.",
    "乡村、风景和土壤；铁路、卡车和地铁；中心的、平的和直达的；到达和进入；任何地方和某处。",
  ),
  intro: t(
    "We took the **underground** to the **central** station and a **direct** train into the **countryside**. The **landscape** was green and **flat**, and the **soil** was good for rice. We **reached** my grandparents' village at noon. These words help you talk about town and country.",
    "我们坐 **underground**（地铁）到 **central**（中心）车站，再坐 **direct**（直达）火车去 **countryside**（乡下）。**landscape**（风景）一片绿色，地势 **flat**（平坦），**soil**（土壤）很适合种水稻。中午我们 **reached**（到达）了爷爷奶奶的村子。这些词帮你谈论城市和乡村。",
  ),
  prerequisites: ["a2-words-countries-and-directions"],
  words: [
    word(
      "countryside",
      "land away from towns, with fields and farms",
      "乡村",
      "We left the city and drove into the {countryside}. | My grandparents live in the {countryside}, far from any town. | The {countryside} is green and quiet in spring.|underground soil",
      "railway underground",
    ),
    word(
      "landscape landscapes",
      "everything you can see in a large area of land",
      "风景；景色",
      "The mountain {landscape} in Guilin is famous. | She painted the beautiful {landscape} outside her window.|soil truck | The desert {landscape} is yellow and dry.|railway truck",
      "railway soil",
    ),
    word(
      "soil",
      "the earth that plants grow in",
      "土壤",
      "Plants need good {soil} to grow. | Put some {soil} in the pot and plant the seeds. | The {soil} here is too dry for rice.",
      "landscape railway",
    ),
    word(
      "railway railways",
      "a track for trains",
      "铁路",
      "The new {railway} goes from Beijing to Shanghai. | The {railway} station is in the city center. | They built a {railway} over the mountains.|soil truck",
      "soil landscape",
    ),
    word(
      "truck trucks",
      "a big car for carrying heavy things",
      "卡车",
      "A {truck} brought the new sofa to our house. | The {truck} driver works long hours on the road.|soil landscape | Big {trucks} carry vegetables from the farms to the city.|soils landscapes",
      "railway landscape",
    ),
    word(
      "underground",
      "under the ground; trains that run under a city",
      "地下的；地铁",
      "We took the {underground} to the museum. | Some animals live {underground}.|central direct | There's an {underground} shop under the station.|railway soil",
      "countryside landscape",
    ),
    word(
      "central",
      "in the middle",
      "中心的；中央的",
      "Our hotel is in {central} London, near everything. | The {central} park is in the middle of the city. | The bus stop is very {central}: right in the middle of town.",
      "direct narrow",
    ),
    word(
      "flat flats flatter flattest",
      "level, with no hills; a home on one floor of a building",
      "平的；公寓",
      "The land here is {flat}: there are no hills. | My aunt lives in a small {flat} on the fifth floor.|truck soil | My bike tire is {flat}: it has no air in it.",
      "central direct",
    ),
    word(
      "direct",
      "going straight from one place to another without stopping",
      "直接的；直达的",
      "We took a {direct} flight to Paris, with no stops. | Is there a {direct} bus to the airport? | This road is the most {direct} way to the school.",
      "central flat",
    ),
    word(
      "reach reaches reached reaching",
      "to arrive at a place; to put out your hand to touch something",
      "到达；够到",
      "We {reached} the top of the mountain at noon.|entered hung | I can't {reach} the top shelf: can you get the box for me? | Call me when you {reach} the hotel.|direct hang",
      "enter hang",
    ),
    word(
      "enter enters entered entering",
      "to go into a place; to take part in a race or a game",
      "进入；参加",
      "Please knock before you {enter} the room. | The thief {entered} the house through a window.|covered hung | Do you want to {enter} the race on Sunday?|reach cover",
      "cover hang",
    ),
    word(
      "anywhere",
      "in, at or to any place",
      "任何地方",
      "I can't find my keys {anywhere}. | You can sit {anywhere}: all the seats are free.|central direct | We didn't go {anywhere} last weekend; we stayed home.",
      "somewhere central",
    ),
    word(
      "somewhere",
      "in or to a place you do not know or do not name",
      "某处",
      "I left my bag {somewhere}, but I can't remember where. | Let's go {somewhere} warm for the holiday.|central direct | He lives {somewhere} near the park.",
      "anywhere central",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Use *anywhere* after *not* and in questions, and *somewhere* when there is one place you do not name. You *enter* a room but *reach* the top of a mountain. Look for *not* and for the place.",
        "*not* 后面和疑问句用 *anywhere*；指某个没说出名字的地方用 *somewhere*。进房间用 *enter*，到山顶用 *reach*。找 *not* 和地点。",
      ),
      meaning: t(
        "The *countryside* is land with fields and farms, and a *landscape* is all you can see of it. *Central* means in the middle, and *direct* means straight with no stops. A *flat* is also a home on one floor of a building.",
        "*countryside* 是有田地和农场的乡村，*landscape* 是眼前的风景。*central* 是中心的，*direct* 是直达的。*flat* 也指楼里的一套公寓。",
      ),
      spell: t(
        "*Countryside*, *underground*, *railway*, *anywhere* and *somewhere* are each one word made of two.",
        "*countryside*、*underground*、*railway*、*anywhere*、*somewhere* 都是两个词合成的一个词。",
      ),
    },
    notes: `
      countryside|leaving the city;far from any town;green and quiet in spring|the countryside is land with fields and farms; the underground is trains under a city|countryside 是乡村；underground 是地铁|railway=a railway is a train line, not land where people live=railway 是铁路;underground=the underground is under the city, not green land far from towns=underground 是城市地下的地铁;soil=soil is the earth plants grow in, not a place far from towns=soil 是土壤|in the countryside · the green countryside|*countryside* is *country* + *side*|*countryside* 是 *country* 加 *side*
      landscape|mountains in Guilin;a painting of the view;a yellow dry desert|a landscape is all you see of a large piece of land; soil is the earth plants grow in|landscape 是风景；soil 是土壤|railway=a railway is a train line, not all you can see=railway 是铁路;soil=soil is earth under your feet, not a whole view to paint=soil 是土;truck=a truck is a big car, not land=truck 是卡车|a beautiful landscape · mountain landscape|*landscape* is *land* + *scape*|*landscape* 是 *land* 加 *scape*
      soil|plants growing;in a pot with seeds;too dry for rice|soil is the earth plants grow in; a landscape is all you see|soil 是土壤；landscape 是风景|landscape=a landscape is a view, and you cannot put it in a pot=landscape 是风景，放不进花盆;railway=a railway is a train line, not earth for seeds=railway 是铁路|good soil · dry soil|*soil* has oi as in *oil*|*soil* 的 oi 和 *oil* 一样
      railway|Beijing to Shanghai;a station;over the mountains|a railway is a line for trains; a road is for cars|railway 是铁路；road 是公路|soil=soil is earth, and it does not go from one city to another=soil 是土;landscape=a landscape is a view, not a train line=landscape 是风景;truck=a truck is a big car, not something built over mountains=truck 是卡车|a railway station · a railway line|*railway* is *rail* + *way*; Americans say *railroad*|美国人说 *railroad*
      truck|bringing a sofa;a driver on the road;vegetables from farms|a truck is a big car for carrying things; a railway is a line for trains|truck 是卡车；railway 是铁路|railway=a railway is a line for trains, and it cannot drive to your house=railway 不能开到你家门口;landscape/landscapes=a landscape is a view, and it cannot carry anything=landscape 是风景，不能运东西;soil/soils=soil is earth, and it has no driver=soil 是土|a truck driver · a big truck|*truck* is American; British English also says *lorry*|英式英语也说 *lorry*
      underground|taking it to a museum;animals living there;a shop under the station|underground means under the ground, or trains under a city; the countryside is land far from towns|underground 是地下、地铁；countryside 是乡村|countryside=the countryside is far from towns, and you do not take it to a museum=countryside 是乡村，不能乘坐;landscape=a landscape is a view, not a train=landscape 是风景;central=central means in the middle, not under the earth where animals live=central 是中心的，不是地下;direct=direct means straight, not under the earth=direct 是直接的，不是地下;railway=a railway is a train line, and the words an railway are wrong=railway 是铁路，也不能说 an railway;soil=soil is earth, not a kind of shop=soil 是土，不是商店|take the underground · live underground|*underground* is *under* + *ground*; Americans say *subway* for the trains|美国人把地铁叫 *subway*
      central|London near everything;a park in the middle;a stop in the middle of town|central means in the middle; direct means going straight|central 是中心的；direct 是直接的|direct=direct means straight with no stops, not in the middle=direct 是直达;narrow=narrow means not wide, and it does not say where a place is=narrow 是窄|central London · the central park|*central* comes from *center*: cen · tral|*central* 来自 *center*
      flat|no hills;a home on the fifth floor;a bike tire with no air|flat means level with no hills, and a flat is a home; central means in the middle|flat 是平的、公寓；central 是中心的|central=central means in the middle, and it does not say there are no hills=central 是中心的;direct=direct means straight, and land with no hills is not direct=direct 是直接的;truck=a truck is a big car, not a home on a floor=truck 是卡车;soil=soil is earth, not a home=soil 是土|flat land · a flat on the fifth floor|British *flat* is American *apartment*|英式 *flat* 就是美式 *apartment*
      direct|a flight with no stops;a bus straight to the airport;the shortest way to school|direct means straight with no stops; central means in the middle|direct 是直接的；central 是中心的|central=central means in the middle, not without stops=central 是中心的;flat=flat means level, not straight with no stops=flat 是平的|a direct flight · direct way|*direct* is said di · RECT|*direct* 读作 di · RECT
      reach|the top of a mountain;a high shelf;arriving at the hotel|to reach is to get to a place or touch with your hand; to enter is to go into|reach 是到达、够到；enter 是进入|enter/entered=you enter a room, but you reach the top of a mountain or a high shelf=enter 是进入，山顶和高架子要用 reach;hang/hung=to hang is to put up from above, not to get to a place=hang 是挂;direct=direct is a word for describing, not a verb for arriving=direct 是形容词，不表示到达|reach the top · can't reach|*reach* has ea said like *ee*|*reach* 的 ea 读 ee
      enter|knocking first;a thief through a window;a race on Sunday|to enter is to go into or take part in; to reach is to get to|enter 是进入、参加；reach 是到达|cover/covered=to cover is to put something over, not to go in=cover 是盖住;hang/hung=to hang is to put up, not to go into a room=hang 是挂;reach=to reach a race is not to take part in it=reach 不表示参加|enter a room · enter a race|*enter* has no *into* after it: *enter the room*, not *enter into the room*|*enter* 后不加 *into*
      anywhere|keys you can't find;any seat;not going out|anywhere means in any place, and goes with not and questions; somewhere means in one place|anywhere 是任何地方；somewhere 是某处|somewhere=after not, use anywhere: I can't find it anywhere, not somewhere=否定句用 anywhere，不用 somewhere;central=central describes a place, and you cannot sit central or go central=central 是形容词;direct=direct means straight, not any seat you like=direct 是直接的|not anywhere · anywhere you like|*anywhere* is one word: *any* + *where*|*anywhere* 是一个词
      somewhere|a bag you can't find;a warm place for the holiday;near the park|somewhere means in one place you do not name; anywhere means in any place|somewhere 是某处；anywhere 是任何地方|anywhere=anywhere goes with not and questions, not a place where you really left your bag=anywhere 用于否定和疑问;central=central means in the middle, and it cannot come before warm or near=central 是形容词;direct=direct means straight, not a place to go on holiday=direct 是直接的|somewhere warm · somewhere near|*somewhere* is one word: *some* + *where*|*somewhere* 是一个词
    `,
  },
});

/** topics are the word topics this file adds to A2. */
export const topics: readonly TopicDef[] = [times, food, kitchen, body, people, house, make, sizes, country].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [times, food, kitchen, body, people, house, make, sizes, country].map((v) => v.batch);
