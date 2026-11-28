// The dialogues, talks and passages of HSK 1 with their questions (docs/chinese-curriculum.md §8.5), written for this package in the characters of the levels it tests; none is taken from a test.

import type { ComprehensionData } from "../comprehension.ts";

/** comprehension are the dialogues and passages of HSK 1. */
export const comprehension: ComprehensionData = {
  dialogues: {
    short: `
女：你明天几点去学校？
男：我明天早上八点去。
问：男的什么时候去学校？
据：男的说“我明天早上八点去”。 | The man says he will go at eight tomorrow morning.
答：明天早上八点
错：今天早上八点 | 他说的是明天，不是今天。 | He says tomorrow, not today.
错：明天下午八点 | 他说的是早上，不是下午。 | He says morning, not afternoon.

女：你想喝茶还是喝水？
男：我不喝茶，给我一杯水吧。
问：男的想喝什么？
据：男的说“我不喝茶，给我一杯水吧”。 | The man says he does not drink tea and asks for water.
答：水
错：茶 | 他说“我不喝茶”。 | He says he does not drink tea.
错：牛奶 | 对话没有说到牛奶。 | Milk is never mentioned.

女：这件衣服多少钱？
男：三百块，一点儿也不贵。
问：这件衣服多少钱？
据：男的说“三百块”。 | The man says three hundred kuai.
答：三百块
错：三十块 | 他说的是三百，不是三十。 | He says three hundred, not thirty.
错：三千块 | 他说的是三百，不是三千。 | He says three hundred, not three thousand.

女：你爸爸在家吗？
男：不在，他去医院了。
问：男的爸爸现在在哪儿？
据：男的说“不在，他去医院了”。 | The man says he is out; he has gone to the hospital.
答：医院
错：家里 | 女的问在不在家，男的说“不在”。 | Asked if he is home, the man says no.
错：学校 | 他说的是医院，不是学校。 | He says the hospital, not school.

女：请问你是哪国人？
男：我是中国人，我住在北京。
问：男的住在哪儿？
据：男的说“我住在北京”。 | The man says he lives in Beijing.
答：北京
错：南京 | 他说的是北京，不是南京。 | He says Beijing, not Nanjing.
错：东京 | 他说的是北京，不是东京。 | He says Beijing, not Tokyo.

女：你今天怎么没去上课？
男：我头疼，在家休息了。
问：男的为什么没去上课？
据：男的说“我头疼，在家休息了”。 | The man says he had a headache and rested at home.
答：他头疼
错：他很忙 | 他说的是头疼，不是忙。 | He says headache, not busy.
错：他去玩了 | 他在家休息，没有去玩。 | He rested at home, not out playing.

女：明天会下雨吗？
男：不会，明天是晴天。
问：明天天气怎么样？
据：男的说“不会，明天是晴天”。 | The man says no rain; tomorrow will be sunny.
答：是晴天
错：会下雨 | 女的问会不会下雨，男的说“不会”。 | Asked about rain, he says no.
错：会下雪 | 对话没有说到雪。 | Snow is never mentioned.

女：你的汉语老师是哪里人？
男：她是北京人，说话很慢。
问：男的汉语老师是哪里人？
据：男的说“她是北京人”。 | The man says she is from Beijing.
答：北京人
错：南京人 | 他说的是北京，不是南京。 | He says Beijing, not Nanjing.
错：外国人 | 她是北京人，是中国人，不是外国人。 | From Beijing, she is Chinese, not foreign.

女：你家里有几个人？
男：四个，爸爸、妈妈、妹妹和我。
问：男的家里有几个人？
据：男的说“四个，爸爸、妈妈、妹妹和我”。 | The man says four: Dad, Mum, his sister and himself.
答：四个
错：三个 | 三个是漏了他自己：爸爸、妈妈、妹妹，再加上他是四个。 | Three leaves him out; with him it is four.
错：五个 | 他说的是四个，数出来也是四个。 | He says four and names four.

女：你在哪儿工作？
男：我在一家医院工作。
问：男的在哪儿工作？
据：男的说“我在一家医院工作”。 | The man says he works at a hospital.
答：医院
错：学校 | 他说的是医院，不是学校。 | He says a hospital, not a school.
错：商店 | 他说的是医院，不是商店。 | He says a hospital, not a shop.

女：我们坐飞机去还是坐火车去？
男：坐火车吧，飞机票太贵了。
问：他们可能怎么去？
据：男的说“坐火车吧，飞机票太贵了”。 | The man says take the train; plane tickets are too dear.
答：坐火车
错：坐飞机 | 飞机票太贵，所以不坐飞机。 | Flights are too dear, so not by plane.
错：坐船 | 对话没有说到船。 | A boat is never mentioned.

女：你昨天几点睡觉的？
男：十二点，所以今天很累。
问：男的昨天几点睡觉？
据：男的说“十二点，所以今天很累”。 | The man says twelve, which is why he is tired today.
答：十二点
错：十点 | 他说的是十二点，不是十点。 | He says twelve, not ten.
错：两点 | 他说的是十二点，不是两点。 | He says twelve, shí'èr, not two.

女：你喜欢看电影吗？
男：喜欢，可是我没时间看。
问：男的是什么意思？
据：男的说“喜欢，可是我没时间看”。没时间就是很忙。 | The man says he likes films but has no time: he is busy.
答：他很忙
错：他不喜欢电影 | 他说“喜欢”。 | He says he likes them.
错：他每天看电影 | 他说没时间看，不是每天看。 | He says he has no time, not that he watches daily.

女：请问，火车站怎么走？
男：往前走，就在右边。
问：火车站在哪儿？
据：男的说“往前走，就在右边”。 | The man says walk on; it is on the right.
答：往前走，在右边
错：往前走，在左边 | 他说的是右边，不是左边。 | He says right, not left.
错：往后走，在右边 | 他说的是往前走，不是往后走。 | He says go forward, not back.

女：我的手机呢？你看见了吗？
男：在你的书包里。
问：女的手机在哪儿？
据：男的说“在你的书包里”。 | The man says it is in her schoolbag.
答：书包里
错：书里 | 他说的是书包，不是书。 | He says the schoolbag, not a book.
错：车里 | 对话没有说到车。 | No car is mentioned.

女：你妹妹今年多大了？
男：她今年七岁，是小学生。
问：男的妹妹几岁？
据：男的说“她今年七岁，是小学生”。 | The man says she is seven and at primary school.
答：七岁
错：一岁 | 他说的是七岁，不是一岁。 | He says seven, not one.
错：十七岁 | 十七岁前面多了“十”，她是小学生，七岁。 | Seventeen adds a 十; she is a primary pupil of seven.

女：对不起，我来晚了。
男：没关系，电影八点开，现在七点半。
问：他们要做什么？
据：男的说“电影八点开，现在七点半”。他们是等着看电影。 | The man says the film starts at eight and it is now half past seven: they are going to a film.
答：看电影
错：吃饭 | 对话没有说吃饭。 | Eating is never mentioned.
错：上课 | 男的说的是电影，不是上课。 | He speaks of a film, not a class.

女：你会说汉语吗？
男：会一点儿，我学了半年。
问：男的学了多长时间汉语？
据：男的说“我学了半年”。 | The man says he has studied for half a year.
答：半年
错：一年 | 他说的是半年，不是一年。 | He says half a year, not a year.
错：两年 | 他说的是半年，不是两年。 | He says half a year, not two.

女：这些水果怎么卖？
男：五块钱一个，很便宜。
问：水果多少钱一个？
据：男的说“五块钱一个”。 | The man says five kuai each.
答：五块
错：十五块 | 他说的是五块，不是十五块。 | He says five, not fifteen.
错：五十块 | 他说的是五块，不是五十块。 | He says five, not fifty.

女：你下午想做什么？
男：我想去公园打球。
问：男的下午想去哪儿？
据：男的说“我想去公园打球”。 | The man says he wants to play ball in the park.
答：公园
错：商店 | 他说的是公园，不是商店。 | He says the park, not a shop.
错：医院 | 他说的是公园，不是医院。 | He says the park, not the hospital.

女：你哥哥是做什么的？
男：他是医生，工作很忙。
问：男的哥哥做什么工作？
据：男的说“他是医生”。 | The man says his brother is a doctor.
答：医生
错：老师 | 他说的是医生，不是老师。 | He says a doctor, not a teacher.
错：学生 | 他说哥哥“工作很忙”，不是学生。 | He says his brother works, not studies.

女：我饿了，我们去吃饭吧。
男：好，去学校东边那家饭店。
问：他们要去哪儿吃饭？
据：男的说“去学校东边那家饭店”。 | The man says the restaurant east of the school.
答：学校东边的饭店
错：学校西边的饭店 | 他说的是东边，不是西边。 | He says east, not west.
错：学校里的饭店 | 他说的是学校东边，不是学校里。 | He says east of the school, not inside it.

女：今天是星期几？
男：星期三，明天我们有考试。
问：考试是星期几？
据：男的说“星期三，明天我们有考试”。今天星期三，明天就是星期四。 | The man says today is Wednesday and the exam is tomorrow, so Thursday.
答：星期四
错：星期三 | 星期三是今天，考试是明天。 | Wednesday is today; the exam is tomorrow.
错：星期二 | 星期二是昨天。 | Tuesday was yesterday.

女：你看见我妈妈了吗？
男：看见了，她在商店买东西。
问：女的妈妈在做什么？
据：男的说“她在商店买东西”。 | The man says she is shopping in a shop.
答：买东西
错：卖东西 | 他说的是买，不是卖。 | He says buying, not selling.
错：做饭 | 她在商店，没有在做饭。 | She is in a shop, not cooking.

女：外边很冷，多穿一件衣服。
男：好的，我穿那件黑的。
问：男的要穿哪件衣服？
据：男的说“我穿那件黑的”。 | The man says he will wear the black one.
答：黑的
错：白的 | 他说的是黑的，不是白的。 | He says black, not white.
错：红的 | 他说的是黑的，不是红的。 | He says black, not red.

女：你认识那个男孩吗？
男：认识，他是我同学的弟弟。
问：那个男孩是谁？
据：男的说“他是我同学的弟弟”。 | The man says he is his classmate's younger brother.
答：男的同学的弟弟
错：男的弟弟 | 是他同学的弟弟，不是他自己的弟弟。 | He is the classmate's brother, not the man's.
错：男的同学 | 是同学的弟弟，不是同学本人。 | He is the classmate's brother, not the classmate.

女：你每天怎么去学校？
男：我住得很近，每天走路去。
问：男的怎么去学校？
据：男的说“我住得很近，每天走路去”。 | The man says he lives close and walks every day.
答：走路
错：坐车 | 他说的是走路，不是坐车。 | He says he walks, not rides.
错：坐地铁 | 他说的是走路，不是地铁。 | He says he walks, not takes the underground.

女：明天是你的生日吧？
男：不是明天，是后天。
问：男的生日是哪天？
据：男的说“不是明天，是后天”。 | The man says not tomorrow, the day after.
答：后天
错：明天 | 女的问明天，男的说“不是明天”。 | Asked if it is tomorrow, he says no.
错：今天 | 对话没有说今天。 | Today is never said.

女：你喜欢打球吗？
男：喜欢，我每个星期打三次。
问：男的一个星期打几次球？
据：男的说“我每个星期打三次”。 | The man says three times a week.
答：三次
错：两次 | 他说的是三次，不是两次。 | He says three, not two.
错：四次 | 他说的是三次，不是四次。 | He says three, not four.

女：医生，这个药我要吃几天？
男：吃三天，每天吃两次。
问：女的要吃几天药？
据：医生说“吃三天，每天吃两次”。 | The doctor says three days, twice a day.
答：三天
错：两天 | 两次是每天吃的次数，不是天数。 | Two is the times per day, not the days.
错：六天 | 六是三天乘两次的总次数，不是天数。 | Six is the total doses, not the days.

女：你昨天去哪儿了？
男：我和爸爸去看奶奶了。
问：男的昨天去看谁了？
据：男的说“我和爸爸去看奶奶了”。 | The man says he and his father went to see Grandma.
答：奶奶
错：爸爸 | 爸爸是和他一起去的。 | Dad went with him.
错：爷爷 | 他说的是奶奶，不是爷爷。 | He says Grandma, not Grandpa.

女：这个字怎么读？
男：我也不知道，你问老师吧。
问：男的让女的做什么？
据：男的说“我也不知道，你问老师吧”。 | The man says he does not know and she should ask the teacher.
答：问老师
错：读书 | 他让她问老师，不是读书。 | He says ask the teacher, not read.
错：写字 | 她问的是怎么读，不是写字。 | She asks how to read it, not to write.

女：你的房间在几楼？
男：在六楼，左边第一个。
问：男的房间在几楼？
据：男的说“在六楼”。 | The man says the sixth floor.
答：六楼
错：一楼 | “左边第一个”是房间的位置，不是一楼。 | "First on the left" is the room's place, not the first floor.
错：九楼 | 他说的是六楼，不是九楼。 | He says six, liù, not nine, jiǔ.
`,
    long: `
女：你好，我想买一个杯子。
男：这个白的怎么样？三十块。
女：太贵了，有便宜一点儿的吗？
男：有，这个红的二十块。
问：女的想买什么？
据：女的说“我想买一个杯子”。 | The woman says she wants a cup.
答：杯子
错：衣服 | 她说的是杯子，不是衣服。 | She says a cup, not clothes.
错：书包 | 她说的是杯子，不是书包。 | She says a cup, not a schoolbag.
问：白的杯子多少钱？
据：男的说“这个白的怎么样？三十块”。 | The man says the white one is thirty.
答：三十块
错：二十块 | 二十块是红的杯子。 | Twenty is the red cup.
错：十三块 | 他说的是三十，不是十三。 | He says thirty, sānshí, not thirteen.
问：女的觉得白的杯子怎么样？
据：女的说“太贵了，有便宜一点儿的吗”。 | The woman says it is too dear and asks for a cheaper one.
答：太贵了
错：太小了 | 她说的是贵，没有说大小。 | She says dear, not small.
错：很便宜 | 她说太贵了，不是便宜。 | She says too dear, not cheap.

女：你明天上午有时间吗？
男：上午我要去医院看爷爷。
女：那下午呢？我们去看电影吧。
男：好，下午两点我去你家找你。
问：男的明天上午要做什么？
据：男的说“上午我要去医院看爷爷”。 | The man says in the morning he will visit Grandpa in hospital.
答：去医院看爷爷
错：看电影 | 看电影是下午。 | The film is in the afternoon.
错：去女的家 | 去女的家是下午两点。 | Going to her home is at two in the afternoon.
问：他们明天下午做什么？
据：女的说“那下午呢？我们去看电影吧”，男的说“好”。 | The woman suggests a film in the afternoon, and the man agrees.
答：看电影
错：去医院 | 去医院是上午。 | The hospital is in the morning.
错：上课 | 对话没有说上课。 | Classes are never mentioned.
问：男的下午几点去找女的？
据：男的说“下午两点我去你家找你”。 | The man says he will come to her home at two.
答：两点
错：十二点 | 他说的是两点，不是十二点。 | He says two, not twelve.
错：三点 | 他说的是两点，不是三点。 | He says two, not three.

男：你今天怎么这么开心？
女：我的汉语考试考了一百分。
男：真好！你学了多长时间汉语？
女：一年多了，我每天都听、说、读、写。
问：女的为什么开心？
据：女的说“我的汉语考试考了一百分”。 | The woman says she got a hundred in her Chinese exam.
答：她考得很好
错：今天是她的生日 | 对话没有说生日。 | No birthday is mentioned.
错：她认识了新朋友 | 对话没有说新朋友。 | New friends are never mentioned.
问：女的学汉语多长时间了？
据：女的说“一年多了”。 | The woman says over a year.
答：一年多
错：半年 | 她说的是一年多，不是半年。 | She says over a year, not half.
错：两年多 | 她说的是一年多，不是两年多。 | She says over one year, not two.

女：你家在学校北边吗？
男：不是，在南边，坐地铁要半个小时。
女：你每天几点出门？
男：七点，七点半就到学校了。
问：男的家在学校的哪边？
据：男的说“不是，在南边”。 | The man says no, it is to the south.
答：南边
错：北边 | 女的问北边，男的说“不是”。 | Asked about the north, he says no.
错：东边 | 他说的是南边，不是东边。 | He says south, not east.
问：男的怎么去学校？
据：男的说“坐地铁要半个小时”。 | The man says it takes half an hour by underground.
答：坐地铁
错：走路 | 他坐地铁要半个小时，不是走路。 | He takes the underground, not walks.
错：坐火车 | 他说的是地铁，不是火车。 | He says the underground, not a train.
问：男的每天几点到学校？
据：男的说“七点，七点半就到学校了”。七点出门，七点半到。 | The man says he leaves at seven and arrives at half past.
答：七点半
错：七点 | 七点是出门的时间。 | Seven is when he leaves.
错：八点 | 他说的是七点半到，不是八点。 | He says half past seven, not eight.

男：你现在在做什么？
女：我在家里做饭，我爸妈晚上来。
男：要我帮你买些东西吗？
女：好，你帮我买些水果和牛奶吧。
问：女的现在在做什么？
据：女的说“我在家里做饭”。 | The woman says she is cooking at home.
答：做饭
错：买东西 | 买东西是她让男的做的。 | Shopping is what she asks the man to do.
错：看电视 | 对话没有说电视。 | Television is never mentioned.
问：谁晚上要来女的家？
据：女的说“我爸妈晚上来”。 | The woman says her parents are coming tonight.
答：她的爸爸妈妈
错：她的朋友 | 她说的是爸妈，不是朋友。 | She says her parents, not friends.
错：她的哥哥 | 她说的是爸妈，不是哥哥。 | She says her parents, not her brother.
问：女的让男的买什么？
据：女的说“你帮我买些水果和牛奶吧”。 | The woman asks him to buy fruit and milk.
答：水果和牛奶
错：鸡蛋和牛奶 | 她说的是水果，不是鸡蛋。 | She says fruit, not eggs.
错：水果和米 | 她说的是牛奶，不是米。 | She says milk, not rice.

女：先生，您想吃什么？
男：我要一个鸡肉米饭，一杯茶。
女：对不起，今天没有鸡肉了，有鱼。
男：那我要鱼吧，再给我一杯热水。
问：他们可能在哪儿？
据：女的叫男的“先生”，问“您想吃什么”，男的点了米饭和茶。点菜吃饭是在饭店。 | The woman asks what he would like to eat and he orders rice and tea: ordering food happens in a restaurant.
答：饭店
错：商店 | 商店里不问吃什么，也不点饭。 | A shop takes no food orders.
错：医院 | 医院里不点饭菜。 | A hospital takes no orders.
问：男的为什么没吃鸡肉？
据：女的说“对不起，今天没有鸡肉了”。 | The woman says there is no chicken today.
答：今天没有鸡肉了
错：鸡肉太贵了 | 对话没有说价钱。 | Price is never mentioned.
错：他不喜欢鸡肉 | 他先点的就是鸡肉，是喜欢的。 | Chicken was his first order, so he likes it.
问：男的最后要了什么？
据：男的先要了一杯茶，后来说“那我要鱼吧，再给我一杯热水”。合起来是鱼、茶和热水。 | He first asks for tea, then says fish, and a glass of hot water: fish, tea and hot water.
答：鱼、茶和热水
错：鸡肉和茶 | 今天没有鸡肉了，他改成了鱼。 | There is no chicken, so he switched to fish.
错：鱼和牛奶 | 他要的是茶和热水，没有牛奶。 | He wants tea and hot water, not milk.

男：你看，外边下雪了！
女：真的？这是今年的第一场雪。
男：我们出去玩吧！
女：好，可是外边很冷，你多穿点儿衣服。
问：现在天气怎么样？
据：男的说“你看，外边下雪了”。 | The man says, "Look, it's snowing."
答：在下雪
错：在下雨 | 他说的是雪，不是雨。 | He says snow, not rain.
错：是晴天 | 在下雪，不是晴天。 | It is snowing, so not sunny.
问：男的想做什么？
据：男的说“我们出去玩吧”。 | The man says, "Let's go out and play."
答：出去玩
错：在家睡觉 | 他要出去，不是在家睡觉。 | He wants to go out, not sleep.
错：去买衣服 | 买衣服没有说，女的让他多穿衣服。 | Buying clothes is not said; she tells him to wear more.
问：女的让男的做什么？
据：女的说“外边很冷，你多穿点儿衣服”。 | The woman says it is cold, so he should wear more.
答：多穿衣服
错：在家休息 | 她答应出去玩，没有让他在家休息。 | She agrees to go out.
错：去商店 | 对话没有说商店。 | No shop is mentioned.

女：你认识新来的同学吗？
男：认识，他叫小天，是从南京来的。
女：他会说汉语吗？
男：会，说得很好，他爸爸是中国人。
问：新同学是从哪儿来的？
据：男的说“他叫小天，是从南京来的”。 | The man says he is Xiaotian, from Nanjing.
答：南京
错：北京 | 他说的是南京，不是北京。 | He says Nanjing, not Beijing.
错：东京 | 他说的是南京，不是东京。 | He says Nanjing, not Tokyo.
问：新同学的汉语怎么样？
据：男的说“会，说得很好”。 | The man says he speaks it very well.
答：说得很好
错：说得不好 | 他说说得很好，不是不好。 | He says very well, not badly.
错：不会说 | 他说“会”。 | He says he can.
问：新同学的汉语为什么很好？
据：男的说“他爸爸是中国人”。 | The man says his father is Chinese.
答：他爸爸是中国人
错：他在北京学习 | 他是从南京来的，没有说在北京学习。 | He is from Nanjing; no Beijing study is mentioned.
错：他每天看中国电影 | 对话没有说电影。 | Films are never mentioned.

男：今天下午我们有什么课？
女：两点有汉语课，四点有考试。
男：什么考试？我怎么不知道？
女：老师昨天说了，你没来上课。
问：今天下午几点考试？
据：女的说“两点有汉语课，四点有考试”。 | The woman says Chinese class at two, the exam at four.
答：四点
错：两点 | 两点是汉语课。 | Two is the Chinese class.
错：十点 | 她说的是四点，不是十点。 | She says four, not ten.
问：男的为什么不知道有考试？
据：女的说“老师昨天说了，你没来上课”。 | The woman says the teacher said so yesterday, when he missed class.
答：他昨天没来上课
错：老师没说 | 女的说“老师昨天说了”。 | She says the teacher did say.
错：他今天来晚了 | 他不知道是因为昨天没来，不是今天来晚。 | He missed yesterday, not came late today.

女：这是你的新手机吗？
男：是，昨天在商店买的。
女：这个手机多少钱？
男：两千块，很贵，可是很好用。
问：手机是什么时候买的？
据：男的说“是，昨天在商店买的”。 | The man says he bought it yesterday in a shop.
答：昨天
错：今天 | 他说的是昨天，不是今天。 | He says yesterday, not today.
错：前天 | 他说的是昨天，不是前天。 | He says yesterday, not the day before.
问：手机多少钱？
据：男的说“两千块”。 | The man says two thousand.
答：两千块
错：两百块 | 他说的是两千，不是两百。 | He says two thousand, not two hundred.
错：两万块 | 他说的是两千，不是两万。 | He says two thousand, not twenty thousand.
问：男的觉得手机怎么样？
据：男的说“很贵，可是很好用”。 | The man says it is dear but works well.
答：贵，可是很好用
错：很便宜 | 他说很贵。 | He says it is dear.
错：不好用 | 他说很好用。 | He says it works well.

男：你好，我想要一个房间，住两天。
女：好的，一天三百块，可以吗？
男：可以。房间里有电视吗？
女：有，您的房间在八楼八零六。
问：男的要住几天？
据：男的说“我想要一个房间，住两天”。 | The man says he wants a room for two nights.
答：两天
错：三天 | 三是一天的价钱三百，不是天数。 | Three is from the price, three hundred, not the nights.
错：八天 | 八是房间的楼层，不是天数。 | Eight is the floor, not the nights.
问：住一天多少钱？
据：女的说“一天三百块”。 | The woman says three hundred a night.
答：三百块
错：两百块 | 她说的是三百，不是两百。 | She says three hundred, not two.
错：八百块 | 八是楼层，不是价钱。 | Eight is the floor, not the price.
问：男的房间在几楼？
据：女的说“您的房间在八楼八零六”。 | The woman says his room is 806 on the eighth floor.
答：八楼
错：六楼 | 六是房间号的最后一位，楼层是八。 | Six is the last digit of the room number; the floor is eight.
错：三楼 | 三是价钱三百里的，不是楼层。 | Three is in the price, not the floor.

女：你怎么了？病了吗？
男：没有，我昨天晚上没睡觉，很累。
女：为什么没睡觉？
男：我在看书，明天有考试。
问：男的现在怎么样？
据：男的说“我昨天晚上没睡觉，很累”。 | The man says he did not sleep last night and is tired.
答：很累
错：病了 | 女的问病了吗，男的说“没有”。 | Asked if he is ill, he says no.
错：很饿 | 他说的是累，不是饿。 | He says tired, not hungry.
问：男的昨天晚上做什么了？
据：男的说“我在看书，明天有考试”。 | The man says he was reading because of tomorrow's exam.
答：看书
错：睡觉 | 他说“没睡觉”。 | He says he did not sleep.
错：考试 | 考试是明天，昨天晚上在看书。 | The exam is tomorrow; last night he read.
问：男的什么时候考试？
据：男的说“明天有考试”。 | The man says the exam is tomorrow.
答：明天
错：今天 | 他说的是明天，不是今天。 | He says tomorrow, not today.
错：昨天 | 昨天晚上他在看书准备考试。 | Last night he was preparing.
`,
  },
  passages: {
    short: `
文：我叫小雨，今年十岁。我有一个哥哥，他今年十五岁。
问：哥哥比小雨大几岁？
答：五岁
错：十岁
错：十五岁

文：今天是星期天，我不上课。上午我在家看书，下午和朋友去公园玩。
问：他下午做什么？
答：去公园玩
错：在家看书
错：去上课

文：我爸爸是医生，他在北京的一家医院工作，每天都很忙。
问：爸爸在哪儿工作？
答：医院
错：学校
错：商店

文：这家商店的东西很便宜，衣服一百块一件，我买了两件。
问：他买衣服用了多少钱？
答：两百块
错：一百块
错：三百块

文：昨天下雨了，很冷。今天是晴天，不冷也不热。
问：今天天气怎么样？
答：晴天，不冷也不热
错：下雨，很冷
错：晴天，很热

文：我每天早上六点半起来，七点吃早饭，七点半去学校。
问：他几点吃早饭？
答：七点
错：六点半
错：七点半

文：我的中国朋友叫明明，她会说汉语，也会说一点儿日本话。
问：明明会说什么话？
答：汉语和一点儿日本话
错：汉语，不会日本话
错：日本话，不会汉语

文：我在学校的第一个星期认识了很多新同学，他们对我都很好。
问：他觉得新同学怎么样？
答：对他很好
错：对他不太好
错：他不认识他们

文：妈妈今天很忙，没时间做饭，我们一家人去外边的饭店吃了晚饭。
问：他们今天在哪儿吃的晚饭？
答：外边的饭店
错：家里
错：学校

文：火车票很难买，我和朋友坐飞机去南京。飞机票不贵，八百块。
问：他们怎么去南京？
答：坐飞机
错：坐火车
错：坐船

文：我的房间不大，左边有很多书，右边有一个电视。
问：房间的右边有什么？
答：电视
错：书
错：电话

文：我喜欢夏天，因为夏天可以吃很多水果，晚上还可以出去玩。
问：他为什么喜欢夏天？
答：可以吃很多水果
错：夏天不热
错：夏天不上课

文：小明今天没来上课，他病了，在家里休息。老师说明天去看他。
问：小明为什么没来上课？
答：他病了
错：他去玩了
错：他不喜欢上课

文：我们学校里有一个大公园，下午很多学生在那里打球、唱歌。
问：下午学生们在公园做什么？
答：打球、唱歌
错：看书
错：上课

文：今天是我的生日，朋友们送了我很多东西，我最喜欢那本汉语书。
问：他最喜欢什么？
答：一本汉语书
错：一件衣服
错：一个杯子

文：我女儿今年五岁，她不爱吃米饭，很爱吃面包和鸡蛋。
问：女儿爱吃什么？
答：面包和鸡蛋
错：米饭
错：米饭和鸡蛋

文：从我家到医院很近，我每次都走路去，不坐车。
问：他怎么去医院？
答：走路
错：坐车
错：坐地铁

文：星期六上午我在商店工作，下午回家睡觉，晚上和家人看电视。
问：他星期六什么时候工作？
答：上午
错：下午
错：晚上

文：我爷爷今年八十岁了，身体很好，每天早上都去公园走一走。
问：爷爷每天早上做什么？
答：去公园走一走
错：在家睡觉
错：去医院

文：这个汉字很难写，我写了十次，现在会写了。
问：他是什么意思？
答：他现在会写这个字了
错：他不会写这个字
错：这个字很好写

文：北京的冬天很冷，有时候下雪。我不喜欢冬天，我最喜欢春天。
问：他最喜欢一年里的什么时候？
答：春天
错：冬天
错：夏天

文：今天晚上七点有一个好看的电影，我和妹妹六点半就到了。
问：他们几点到的？
答：六点半
错：七点
错：七点半

文：我的同学大明很爱唱歌，他每天下午都在学校唱歌。
问：大明爱做什么？
答：唱歌
错：看书
错：打球

文：先生，您好！您的飞机票是明天上午十点的，请您九点前到机场。
问：飞机是几点的？
答：明天上午十点
错：明天上午九点
错：今天上午十点

文：这个杯子是我妈妈的，她每天都用这个杯子喝茶。
问：妈妈用这个杯子做什么？
答：喝茶
错：喝牛奶
错：喝酒

文：我今天没吃早饭，中午很饿，吃了两个包子和一个鸡蛋。
问：他中午吃了什么？
答：两个包子和一个鸡蛋
错：一个包子和两个鸡蛋
错：两个包子和一杯牛奶

文：我和姐姐都是学生。姐姐上大学，我上中学。
问：谁上大学？
答：姐姐
错：说话的人
错：他们两个人

文：请问，这里有人坐吗？没有人坐的话，我想坐在这里等朋友。
问：说话的人想做什么？
答：坐在这里等朋友
错：去找朋友
错：和朋友说话

文：明天我们去北京，坐早上八点的火车，下午一点到。
问：火车几点到北京？
答：下午一点
错：早上八点
错：下午八点

文：这本书是我昨天买的，二十五块钱。书很好看，我想给朋友也买一本。
问：这本书多少钱？
答：二十五块
错：二十块
错：五十二块

文：我们班有二十个学生，十二个男生，八个女生。
问：班里有几个女生？
答：八个
错：十二个
错：二十个

文：哥哥住在学校里，他每个星期五晚上回家，星期天下午回学校。
问：哥哥星期几回家？
答：星期五
错：星期六
错：星期天

文：天太热了，我不想出去，我想在家里看电视、睡觉。
问：他为什么不想出去？
答：天太热了
错：天太冷了
错：他很忙
`,
    long: `
文：我叫大明，是中国人，今年二十岁，在北京上大学。我家在南京，爸爸是老师，妈妈是医生。我有一个妹妹，她今年十二岁，上小学。我很想家，每个星期都给家里打电话。
问：大明在哪儿上大学？
答：北京
错：南京
错：东京
问：大明的妈妈做什么工作？
答：医生
错：老师
错：学生
问：大明的妹妹多大？
答：十二岁
错：二十岁
错：十岁

文：今天是星期六，天气很好。上午我和妈妈去商店买东西，妈妈买了两件衣服，我买了一本书。中午我们在外边吃饭，吃了米饭和鱼。下午我在家看书，妈妈睡觉。晚上爸爸回来了，我们一起看电影。
问：上午他们去哪儿了？
答：商店
错：公园
错：医院
问：他买了什么？
答：一本书
错：两件衣服
错：一个杯子
问：晚上谁回来了？
答：爸爸
错：妈妈
错：哥哥

文：我有一个好朋友，她叫小月。我们是同学，也住在一个楼里，她家在三楼，我家在五楼。我们每天一起去学校，下午一起回家。小月很爱学习，每次考试都考得很好。我有不会的题，就去问她。
问：小月家在几楼？
答：三楼
错：五楼
错：八楼
问：小月学习怎么样？
答：很好
错：不太好
错：不知道
问：他有不会的题，会怎么做？
答：去问小月
错：去问老师
错：不做了

文：我在一家饭店工作，每天上午十点上班，晚上九点回家。饭店的菜很好吃，也不贵，所以来吃饭的人很多。星期一饭店人少，我可以休息一天。我很喜欢这个工作，可是有时候很累。
问：他每天几点上班？
答：上午十点
错：晚上九点
错：上午九点
问：为什么来这家饭店吃饭的人很多？
答：菜好吃，也不贵
错：饭店很大
错：饭店在学校里
问：他星期几休息？
答：星期一
错：星期天
错：星期六

文：我是去年九月来中国学习汉语的。我的老师是北京人，她说话很慢，我都能听明白。我在学校认识了很多朋友，有中国人，也有外国人。现在我会说很多汉语了，也会写三百多个汉字。
问：他是什么时候来中国的？
答：去年九月
错：今年九月
错：去年十月
问：他的老师说话怎么样？
答：很慢
错：很快
错：不好听
问：他现在会写多少个汉字？
答：三百多个
错：三十多个
错：一百多个

文：明天是爷爷的生日，他七十岁了。我们一家人都要去爷爷奶奶家。妈妈说爷爷爱喝茶，我们给他买了很好的茶。我还想给爷爷唱一个生日歌。爷爷奶奶家很远，我们要坐两个小时的车。
问：爷爷明天多大了？
答：七十岁
错：六十岁
错：八十岁
问：他们给爷爷买了什么？
答：茶
错：酒
错：水果
问：去爷爷奶奶家要多长时间？
答：坐两个小时的车
错：走路两个小时
错：坐一个小时的车

文：下个星期我们要考试了。这个星期我每天晚上都在家里学习，不看电视，也不出去玩。昨天晚上我学习到十二点，今天上课的时候很想睡觉。老师说：“学习很好，可是也要休息。”
问：他为什么每天晚上在家学习？
答：下个星期要考试
错：他不喜欢看电视
错：他不能出去玩
问：今天上课的时候他怎么样？
答：很想睡觉
错：很开心
错：很饿
问：老师是什么意思？
答：学习的时候也要休息
错：要多看电视
错：不要学习了

文：我们家有四个人：爸爸、妈妈、弟弟和我。爸爸在火车站工作，妈妈在商店卖衣服。弟弟今年六岁，还没上学，每天和奶奶在家。我是中学生，我想以后做一个医生。
问：妈妈在哪儿工作？
答：商店
错：火车站
错：医院
问：弟弟每天和谁在家？
答：奶奶
错：妈妈
错：爷爷
问：说话的人以后想做什么？
答：医生
错：老师
错：在商店卖衣服

文：北京有很多好玩的地方。春天和秋天天气很好，不冷也不热，来北京的人很多。夏天很热，有时候下大雨。冬天很冷，可是下雪的时候，北京很好看。我最喜欢北京的秋天。
问：什么时候来北京的人很多？
答：春天和秋天
错：夏天
错：冬天
问：北京的夏天怎么样？
答：很热，有时候下大雨
错：不冷也不热
错：很冷，有时候下雪
问：说话的人最喜欢北京的什么时候？
答：秋天
错：春天
错：冬天

文：我的朋友小雪下个月要回国了。她在中国住了三年，汉语说得很好。她说她很喜欢中国菜，回国以后会很想中国菜。我们想在她回国前请她吃一次饭，再送她一本中国书。
问：小雪在中国住了多长时间？
答：三年
错：三个月
错：一年
问：小雪什么时候回国？
答：下个月
错：下个星期
错：明年
问：他们想送小雪什么？
答：一本中国书
错：中国菜
错：一件衣服

文：我今天去医院看病了。早上起来，我头疼，也不想吃东西。医生说我没什么大病，是太累了，要多喝热水，多睡觉。医生给了我一些药，让我一天吃三次。下午我没去工作，在家休息了。
问：他今天早上怎么了？
答：头疼，不想吃东西
错：很饿
错：脚疼
问：医生说他为什么病了？
答：太累了
错：太冷了
错：吃得太多了
问：药一天吃几次？
答：三次
错：两次
错：一次

文：我家前边有一个小商店，开店的是一个老人，我们都叫他高爷爷。店里有水果，有茶，也有面包和牛奶。高爷爷的东西不贵，人也很好。有时候我没带钱，他就说：“没关系，明天再给我。”所以我们都很喜欢去他的店里买东西。
问：开商店的人是谁？
答：高爷爷
错：高老师
错：高医生
问：高爷爷的店里没有什么？
答：衣服
错：水果
错：牛奶
问：他没带钱的时候，高爷爷怎么说？
答：明天再给我
错：今天不能买
错：下次别来了

文：我每天坐地铁去学校。地铁站就在我家前边，坐地铁要半个多小时。早上坐地铁的人很多，没有地方坐，我就站在车门边看书。下午回家的时候人少一些，我能坐下来睡一会儿。我觉得坐地铁去学校很方便。
问：他每天怎么去学校？
答：坐地铁
错：开车
错：走路
问：坐地铁要多长时间？
答：半个多小时
错：一个多小时
错：两个小时
问：早上人多的时候他做什么？
答：站在车门边看书
错：坐下来睡觉
错：和朋友说话

文：昨天下大雨，我没有出去。上午我在家里学习汉语，写了很多汉字。中午妈妈做了鸡蛋面，很好吃。下午我给朋友打了一个电话，我们说了一个多小时。晚上雨小了，爸爸回来了，我们一起吃饭、看电视。
问：昨天天气怎么样？
答：下大雨
错：天气很好
错：很热
问：中午他吃了什么？
答：鸡蛋面
错：米饭
错：面包
问：下午他做了什么？
答：给朋友打电话
错：去朋友家
错：去商店

文：我的汉语老师姓白，她是北京人。白老师上课的时候说话很慢，我们都能听明白。她的字写得很好看。下课以后，有的同学去问她问题，她都会一个一个地说给他们听。我们班的同学都很喜欢白老师。
问：白老师是哪儿的人？
答：北京
错：南京
错：东京
问：白老师上课的时候说话怎么样？
答：很慢
错：很快
错：很少
问：同学们去问问题，白老师怎么做？
答：一个一个地说给他们听
错：让他们明天再来
错：不想说话

文：我现在住在学校里。我的房间不大，里面有很多书，还有一个小电视。我的房间在六楼，从房间里能看见学校前边的大路和公园。我的同学也住在这个楼里，我们每天一起去吃饭。我很喜欢我的房间，因为这里人很少，我能好好学习。
问：他的房间在几楼？
答：六楼
错：三楼
错：九楼
问：他的房间里有什么？
答：书和电视
错：衣服和杯子
错：水果和茶
问：他为什么喜欢他的房间？
答：这里人很少
错：房间很大
错：房间在医院前边

文：上个星期天，我去朋友小明的家。他家在我家北边，不远，走路不到半个小时就到了。小明的妈妈做了很多菜，有鱼，有米饭，还有很多我没吃过的菜。吃了饭，我们一起喝茶、看电影。下午五点，我回家了。
问：他上个星期天去哪儿了？
答：小明家
错：医院
错：学校
问：从他家到小明家走路要多长时间？
答：不到半个小时
错：一个多小时
错：两个小时
问：他几点回家？
答：下午五点
错：中午十二点
错：晚上九点

文：我有一个哥哥，他比我大五岁，今年二十五岁。他在一家医院工作，是医生。他每天工作很忙，回家很晚。可是星期六他会和我一起去打球，还会给我买好吃的东西。我觉得我的哥哥很好。
问：哥哥今年多大？
答：二十五岁
错：二十岁
错：三十岁
问：哥哥做什么工作？
答：医生
错：老师
错：学生
问：星期六哥哥会和他做什么？
答：一起去打球
错：一起去上班
错：一起去看病

文：早上我六点半起来，先喝一杯水，再出去跑一会儿。回来以后，我吃早饭，有时候吃面包，有时候吃米饭。七点半我出门去工作。我八点前要到，可是我每天都早去一会儿，因为我不想晚到。
问：他几点起来？
答：六点半
错：七点半
错：八点
问：起来以后他先做什么？
答：喝一杯水
错：出去跑一会儿
错：吃早饭
问：他为什么每天早去一会儿？
答：不想晚到
错：想早回家
错：家里没有饭

文：我爸爸很喜欢喝茶，每天早上都要喝一大杯。他说，喝茶对身体好。我以前不喜欢喝茶，我喜欢喝牛奶。去年冬天，天很冷，爸爸给我做了一杯热茶，我喝了以后觉得很好。现在我也每天喝茶了。
问：爸爸每天早上喝什么？
答：茶
错：牛奶
错：水
问：他以前喜欢喝什么？
答：牛奶
错：茶
错：酒
问：他什么时候觉得茶很好？
答：去年冬天
错：去年夏天
错：今年春天
`,
  },
};
