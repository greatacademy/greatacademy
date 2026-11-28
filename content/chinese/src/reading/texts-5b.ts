// The texts of the last reading topics of grade 5 (docs/chinese-curriculum.md §18.9): texts with tables and lists,
// passages whose words are read by their context and colour, and passages read for their order and ways of writing,
// all written for this subject. The format is that of parsePieces in topic-kit.ts.

/** NON_CONTINUOUS_5 are the texts of reading-5-non-continuous: tables, lists and notices, read for facts and conclusions. */
export const NON_CONTINUOUS_5 = `
# 五年级一班课外读书调查
全班共40人。下面是上个月读过各本书的人数：
《西游记》：32人
《安徒生童话》：25人
《鲁滨逊漂流记》：18人
《昆虫记》：12人
《水浒传》：8人
说明：一个人可以读过好几本。
?1 读过《鲁滨逊漂流记》的有多少人？ | How many read Robinson Crusoe?
= 18人 | 《鲁滨逊漂流记》：18人
- 12人 ~figure
- 25人 ~figure
?1 全班一共有多少人？ | How many are in the class?
= 40人 | 全班共40人
- 32人 ~figure
- 95人 ~figure
?1 这张表调查的是什么时候读的书？ | When were the books read?
= 上个月 | 下面是上个月读过各本书的人数
- 这个学期 ~changed
- 去年暑假 ~changed
?2 哪本书读过的人最多？ | Which book did most read?
= 《西游记》 | 《西游记》：32人
- 《安徒生童话》 ~figure
- 《水浒传》 ~figure
?2 把各本书的人数加起来，比全班人数多，这是为什么？ | Why do the numbers add up to more than the class?
≈ 一个人可以读过好几本 | 说明：一个人可以读过好几本 | 全班共40人 | 《西游记》：32人
- 有的同学数错了 ~unsaid
- 别的班的同学也参加了 ~unsaid
?2 根据这张表，下面哪种说法是对的？ | Which statement does the table bear out?
≈ 读过《昆虫记》的人比读过《水浒传》的多 | 《昆虫记》：12人 | 《水浒传》：8人
% 表上，读过《昆虫记》的是12人，读过《水浒传》的是8人，12比8多。所以“读过《昆虫记》的人比读过《水浒传》的多”是对的。 | The table gives 12 for The Insect World and 8 for The Water Margin, and 12 is more than 8. So more have read the first than the second.
- 全班每个人都读过《西游记》 ~figure
- 读《水浒传》的人最多，比读其他几本书的人都要多得多 ~figure

# 下周天气预报
星期一：晴，18℃到26℃
星期二：多云，17℃到24℃
星期三：小雨，15℃到20℃
星期四：中雨，13℃到17℃
星期五：阴，14℃到19℃
星期六：晴，16℃到25℃
星期日：晴，18℃到27℃
?1 星期三的天气怎样？ | What is the weather on Wednesday?
= 小雨，15℃到20℃ | 星期三：小雨，15℃到20℃
- 中雨，13℃到17℃ ~figure
- 多云，17℃到24℃ ~figure
?1 星期五最高气温是多少？ | What is Friday's highest temperature?
= 19℃ | 星期五：阴，14℃到19℃
- 14℃ ~figure
- 25℃ ~figure
?1 这一周有几天是晴天？ | How many sunny days are there?
≈ 三天 | 星期一：晴，18℃到26℃ | 星期六：晴，16℃到25℃ | 星期日：晴，18℃到27℃
% 一天一天地看：写着“晴”的有星期一、星期六和星期日，其他几天是多云、小雨、中雨和阴。数一数，晴天一共三天。 | Go day by day: “sunny” stands against Monday, Saturday and Sunday; the rest are cloudy, light rain, moderate rain and overcast. Count them: three sunny days.
- 两天 ~figure
- 四天 ~figure
?2 下周哪一天最冷？ | Which day is coldest?
≈ 星期四 | 星期四：中雨，13℃到17℃ | 星期三：小雨，15℃到20℃
% 比一比每天的气温：星期四最低13℃、最高17℃，两个数都是这一周里最低的，所以星期四最冷。 | Compare the temperatures: Thursday's low of 13℃ and high of 17℃ are both the lowest of the week, so Thursday is the coldest.
- 星期三 ~figure
- 星期一 ~figure
?2 学校想选一个晴天去郊游，又不想太晚，最早可以选哪一天？ | The earliest sunny day for an outing?
≈ 星期一 | 星期一：晴，18℃到26℃ | 星期六：晴，16℃到25℃
% 晴天有星期一、星期六和星期日三天，要选最早的一天，就是排在最前面的星期一。 | The sunny days are Monday, Saturday and Sunday; the earliest of them is Monday, first in the week.
- 星期六 ~figure
- 星期二 ~figure
?2 从这张预报看，这一周的天气怎样变化？ | How does the week's weather change?
≈ 先晴后雨，再转晴，周末又暖和起来 | 星期日：晴，18℃到27℃ | 星期一：晴，18℃到26℃ | 星期三：小雨，15℃到20℃ | 星期四：中雨，13℃到17℃ | 星期六：晴，16℃到25℃
% 按顺序看：星期一、二晴或多云；星期三、四下雨，气温也降到最低；星期五转阴；星期六、日又晴了，最高气温回到25℃、27℃。连起来就是先晴后雨，再转晴，周末又暖和起来。 | In order: Monday and Tuesday are sunny or cloudy; Wednesday and Thursday rain, and the temperature falls lowest; Friday turns overcast; Saturday and Sunday are sunny again, with highs back at 25℃ and 27℃. Put together: fine, then rain, fine again, and warmer at the weekend.
- 一直下雨，一天比一天冷，到了周末还在下雨降温 ~figure
- 每天都一样 ~figure

# 城际列车时刻表（从东城到西城）
车次　开车时间　到达时间　票价
G101　7:00　8:10　60元
G103　8:30　9:20　60元
D205　9:15　11:05　35元
G107　12:40　13:50　60元
D209　15:00　16:55　35元
?1 G103次列车几点到达西城？ | When does G103 reach Xicheng?
= 9:20 | G103　8:30　9:20　60元
- 8:30 ~figure
- 11:05 ~figure
?1 D字头的列车票价是多少？ | What does a D train cost?
= 35元 | D205　9:15　11:05　35元
- 60元 ~figure
- 95元 ~figure
?1 这张表一共列了几趟列车？ | How many trains are listed?
≈ 五趟 | D209　15:00　16:55　35元 | G101　7:00　8:10　60元
% 表头下面每一行是一趟车，从G101数到D209，一共五行，所以表上列了五趟车。 | Under the headings each row is a train; from G101 to D209 there are five rows, so the table lists five trains.
- 三趟 ~figure
- 四趟 ~figure
?2 哪趟车路上用的时间最短？ | Which train is fastest?
≈ G103，只用50分钟 | G103　8:30　9:20　60元 | G101　7:00　8:10　60元 | D205　9:15　11:05　35元
% 用到达时间减开车时间：G101用1小时10分，G103用50分钟，D205用1小时50分，G107用1小时10分，D209用1小时55分。最短的是G103，只用50分钟。 | Take departure from arrival: G101 takes 1 h 10 min, G103 50 min, D205 1 h 50 min, G107 1 h 10 min, D209 1 h 55 min. The shortest is G103, at 50 minutes.
- G101，用了70分钟 ~figure
- D205，用了110分钟 ~figure
?2 小明要在10点以前到西城，又想少花钱，他该坐哪一趟？ | Before ten, and cheapest?
≈ G101或G103，只有它们能在10点前到 | G101　7:00　8:10　60元 | G103　8:30　9:20　60元 | D205　9:15　11:05　35元
% 先看到达时间：10点以前到的只有G101（8:10）和G103（9:20）；便宜的D205要11:05才到，赶不上。两趟能赶上的车票价都是60元，所以只能坐G101或G103。 | First the arrivals: only G101 (8:10) and G103 (9:20) arrive before ten; the cheaper D205 arrives at 11:05, too late. Both that arrive in time cost 60 yuan, so it must be G101 or G103.
- D205，因为它的票价最便宜，又能在10点以前到达西城 ~figure
- G107，因为它最快 ~figure
?2 从表上看，G字头的车和D字头的车比，有什么不同？ | How do G trains differ from D trains?
≈ G字头的车快，但票价贵 | D209　15:00　16:55　35元 | G101　7:00　8:10　60元 | D205　9:15　11:05　35元
% G字头的车路上都只用1小时左右，票价60元；D字头的车要用将近2小时，票价35元。比下来，G字头的车快，但票价贵。 | The G trains take about an hour and cost 60 yuan; the D trains take nearly two hours and cost 35. Compared, the G trains are faster but dearer.
- G字头的车慢，票价便宜 ~figure
- 两种车一样快 ~figure

# 学校食堂本周午餐
星期一：米饭、红烧鸡块、炒青菜、紫菜汤
星期二：米饭、番茄炒蛋、土豆丝、冬瓜汤
星期三：面条、牛肉、黄瓜、绿豆汤
星期四：米饭、清蒸鱼、炒豆角、萝卜汤
星期五：饺子、凉拌木耳、小米粥
提示：对鸡蛋过敏的同学，请提前告诉老师，可以换菜。
?1 星期三的主食是什么？ | What is Wednesday's staple?
= 面条 | 星期三：面条、牛肉、黄瓜、绿豆汤
- 米饭 ~figure
- 饺子 ~figure
?1 哪一天有清蒸鱼？ | Which day has steamed fish?
= 星期四 | 星期四：米饭、清蒸鱼、炒豆角、萝卜汤
- 星期二 ~figure
- 星期五 ~figure
?1 对鸡蛋过敏的同学应该怎么做？ | What should pupils allergic to egg do?
= 提前告诉老师，可以换菜 | 请提前告诉老师，可以换菜
- 那天干脆不来上学，在家里休息一天 ~unsaid
- 自己带饭 ~unsaid
?2 对鸡蛋过敏的同学，要特别留心哪一天的菜？ | Which day should the egg-allergic watch?
≈ 星期二 | 星期二：米饭、番茄炒蛋、土豆丝、冬瓜汤 | 对鸡蛋过敏的同学
% 一天一天地找有鸡蛋的菜：只有星期二的“番茄炒蛋”里有鸡蛋，所以对鸡蛋过敏的同学要特别留心星期二。 | Look day by day for a dish with egg: only Tuesday's “tomato and egg” has it, so those allergic to egg must watch Tuesday.
- 星期一 ~figure
- 星期四 ~figure
?2 这一周的主食，哪一种出现得最多？ | Which staple comes most often?
≈ 米饭 | 星期四：米饭、清蒸鱼、炒豆角、萝卜汤 | 星期一：米饭、红烧鸡块、炒青菜、紫菜汤 | 星期二：米饭、番茄炒蛋、土豆丝、冬瓜汤
% 数每天的主食：星期一、二、四是米饭，星期三是面条，星期五是饺子。米饭出现了三次，最多。 | Count each day's staple: rice on Monday, Tuesday and Thursday, noodles on Wednesday, dumplings on Friday. Rice comes three times, the most.
- 面条 ~figure
- 饺子 ~figure
?2 哪一天的午餐里没有汤？ | Which day has no soup?
≈ 星期五 | 星期五：饺子、凉拌木耳、小米粥 | 星期四：米饭、清蒸鱼、炒豆角、萝卜汤
% 星期一到星期四，最后一样都是汤：紫菜汤、冬瓜汤、绿豆汤、萝卜汤；星期五最后是小米粥，没有汤。 | Monday to Thursday each ends with a soup: laver, wax gourd, mung bean and radish; Friday ends with millet porridge and has none.
- 星期三 ~figure
- 星期一 ~figure

# 一年中各月的降雨量（南方某城市）
1月：50毫米　2月：80毫米　3月：120毫米
4月：180毫米　5月：260毫米　6月：310毫米
7月：220毫米　8月：200毫米　9月：150毫米
10月：80毫米　11月：60毫米　12月：40毫米
?1 5月的降雨量是多少？ | What is May's rainfall?
= 260毫米 | 5月：260毫米
- 310毫米 ~figure
- 180毫米 ~figure
?1 哪两个月的降雨量一样多？ | Which two months have the same rainfall?
≈ 2月和10月 | 10月：80毫米 | 1月：50毫米　2月：80毫米　3月：120毫米
% 一个月一个月地比：2月是80毫米，10月也是80毫米，别的月份都不一样，所以一样多的是2月和10月。 | Compare month by month: February has 80 mm and so does October; no other two match, so it is February and October.
- 1月和12月 ~figure
- 7月和8月 ~figure
?1 这张表记的是什么？ | What does the table record?
= 一个南方城市每个月的降雨量 | 一年中各月的降雨量 | 南方某城市
- 这个城市一年里每个月的最高气温和最低气温 ~unsaid
- 每个月下雨的天数 ~unsaid
?2 这个城市一年中雨最多的是哪个月？ | Which month is wettest?
≈ 6月 | 6月：310毫米 | 5月：260毫米
% 十二个月里，6月的310毫米是最大的数，所以6月雨最多。 | Of the twelve months, June's 310 mm is the largest figure, so June is the wettest.
- 5月 ~figure
- 7月 ~figure
?2 从表上看，这个城市的雨主要集中在什么时候？ | When does most rain fall?
≈ 春末到夏天 | 5月：260毫米　6月：310毫米 | 4月：180毫米 | 7月：220毫米　8月：200毫米
% 4月到8月的降雨量都在180毫米以上，其中5月、6月最多；冬天几个月只有四五十毫米。所以雨主要集中在春末到夏天。 | From April to August the rainfall is over 180 mm each month, with May and June the most; the winter months have only forty or fifty. So the rain falls mostly from late spring to summer.
- 冬天，十二月到第二年二月 ~figure
- 秋天 ~figure
?2 如果想在雨少的时候去这个城市旅游，最好选哪个月？ | The best month for a dry trip?
≈ 12月 | 12月：40毫米 | 1月：50毫米
% 雨最少的月份降雨量最小。十二个月里，12月只有40毫米，比哪个月都少，所以最好选12月。 | The driest month has the least rain. December's 40 mm is less than any other, so December is best.
- 6月 ~figure
- 4月，春天 ~figure

# 校运动会五年级跳绳比赛成绩（一分钟）
王小雨：168下
李明：152下
张佳佳：175下
陈浩：149下
赵乐：168下
规则：成绩相同的，名次并列。
?1 李明跳了多少下？ | How many did Li Ming jump?
= 152下 | 李明：152下
- 149下 ~figure
- 168下 ~figure
?1 这是什么比赛的成绩？ | What contest is this?
= 五年级一分钟跳绳 | 校运动会五年级跳绳比赛成绩（一分钟）
- 五年级跑步 ~unsaid
- 六年级女生一分钟跳绳比赛 ~changed
?1 成绩相同的怎么排名次？ | How are equal results ranked?
= 名次并列 | 成绩相同的，名次并列
- 再比一次 ~unsaid
- 按名字排 ~unsaid
?2 谁得了第一名？ | Who came first?
≈ 张佳佳 | 张佳佳：175下 | 王小雨：168下
% 比一比五个人的成绩：张佳佳175下，比王小雨、赵乐的168下都多，是最多的，所以第一名是张佳佳。 | Compare the five: Zhang Jiajia's 175 beats Wang Xiaoyu's and Zhao Le's 168 and is the most, so she is first.
- 王小雨 ~figure
- 赵乐 ~figure
?2 王小雨和赵乐的名次是怎样的？ | How are Wang Xiaoyu and Zhao Le ranked?
≈ 并列第二名 | 赵乐：168下 | 王小雨：168下 | 规则：成绩相同的，名次并列
% 王小雨和赵乐都是168下，成绩相同；按规则，相同的名次并列。比她们多的只有张佳佳的175下，所以两个人并列第二名。 | Wang Xiaoyu and Zhao Le both scored 168, the same; by the rule, equal scores share a place. Only Zhang Jiajia's 175 is higher, so the two share second place.
- 王小雨第二，赵乐第三 ~unsaid
- 并列第一名 ~figure
?2 第一名比最后一名多跳了多少下？ | How many more did the first jump than the last?
≈ 26下 | 陈浩：149下 | 张佳佳：175下
% 第一名张佳佳跳了175下，最后一名陈浩跳了149下，175减149得26，所以多跳了26下。 | First, Zhang Jiajia, jumped 175; last, Chen Hao, jumped 149; 175 minus 149 is 26.
- 23下 ~figure
- 7下 ~figure

# 自然博物馆参观须知
开放时间：星期二到星期日，9:00—17:00（16:00停止入馆）；星期一闭馆。
门票：成人20元；学生凭学生证10元；1.2米以下儿童和70岁以上老人免费。
注意：馆内不能吃东西；拍照时请不要用闪光灯。
?1 博物馆星期几不开门？ | On which day is the museum shut?
= 星期一 | 星期一闭馆
- 星期日 ~changed
- 星期二 ~changed
?1 学生的门票多少钱？ | What does a pupil pay?
= 凭学生证10元 | 学生凭学生证10元
- 学生和大人一样，都是20元 ~figure
- 免费 ~figure
?1 在馆里拍照要注意什么？ | What must one mind taking photos?
= 不要用闪光灯 | 拍照时请不要用闪光灯
- 馆里一律不能拍照，也不能录像 ~changed
- 要先买票 ~unsaid
?2 星期六下午四点半去，能进馆吗？ | Can one go in at half past four on Saturday?
≈ 不能，16:00就停止入馆了 | 9:00—17:00（16:00停止入馆） | 开放时间：星期二到星期日
% 星期六在开放的日子里，可是16:00就停止入馆了。下午四点半是16:30，比16:00晚，所以进不去。 | Saturday is an opening day, but entry stops at 16:00. Half past four is 16:30, later than 16:00, so there is no getting in.
- 能，17:00才关门 ~part
- 能，星期六全天开放，晚上才关门 ~figure
?2 一家人去参观：爸爸、妈妈、上五年级带着学生证的小明、72岁的奶奶，一共要买多少钱的票？ | What do Father, Mother, Xiaoming with his card and Granny of 72 pay?
≈ 50元 | 1.2米以下儿童和70岁以上老人免费 | 门票：成人20元；学生凭学生证10元
% 爸爸、妈妈是成人，每人20元，共40元；小明带着学生证，10元；奶奶72岁，在70岁以上，免费。加起来是40加10，一共50元。 | Father and mother are adults at 20 yuan each, 40 in all; Xiaoming has his student card, 10; grandmother is 72, over seventy, and free. Together 40 and 10 make 50 yuan.
- 70元 ~figure
- 60元 ~figure
?2 根据须知，下面哪种做法是对的？ | Which is allowed?
≈ 星期三上午十点去参观 | 星期二到星期日，9:00—17:00 | 星期一闭馆 | 馆内不能吃东西
% 拿每种做法对照须知：星期一闭馆，馆里不能吃东西，拍照不能用闪光灯。星期三在开放的日子里，上午十点在9:00到16:00入馆的时间里，所以星期三上午十点去参观是对的。 | Check each against the notice: closed on Mondays, no food inside, no flash. Wednesday is an opening day and ten in the morning falls between 9:00 and the 16:00 last entry, so going then is right.
- 在展厅里一边吃面包一边参观 ~opposite
- 星期一带着学生证去 ~figure

# 我们班同学上学方式调查
全班40人，调查结果如下：
步行：14人
骑自行车：6人
坐公交车：10人
家长开车送：8人
坐地铁：2人
?1 坐公交车上学的有多少人？ | How many come by bus?
= 10人 | 坐公交车：10人
- 8人 ~figure
- 14人 ~figure
?1 这次调查了多少人？ | How many were surveyed?
= 40人 | 全班40人
- 14人 ~figure
- 30人 ~figure
?1 调查里有几种上学方式？ | How many ways are listed?
≈ 五种 | 坐地铁：2人 | 步行：14人
% 调查结果一行写一种方式：步行、骑自行车、坐公交车、家长开车送、坐地铁，数一数一共五种。 | The results give one way to a line: walking, cycling, bus, driven by parents, underground; count them, five.
- 四种 ~figure
- 三种 ~figure
?2 哪种上学方式的人最多？ | Which way is most common?
≈ 步行 | 步行：14人 | 坐公交车：10人
% 比一比各种方式的人数：步行14人，比坐公交车的10人、家长开车送的8人都多，是最多的。 | Compare the numbers: walking's 14 is more than the bus's 10 and the car's 8, the most.
- 坐公交车 ~figure
- 家长开车送 ~figure
?2 不靠车、自己走路或骑车上学的一共有多少人？ | How many come on their own feet or bikes?
≈ 20人 | 骑自行车：6人 | 步行：14人
% 不靠车、自己走路或骑车的，是步行和骑自行车两种：14人加6人，一共20人。 | Those who go on their own feet or by bike are the walkers and the cyclists: 14 and 6, 20 in all.
- 14人 ~part
- 24人 ~figure
?2 根据调查，下面哪个说法是对的？ | Which statement is true?
≈ 一半的同学是步行或骑车上学的 | 步行：14人 | 骑自行车：6人 | 全班40人
% 步行的14人加上骑车的6人是20人，全班40人，20正好是40的一半。所以“一半的同学是步行或骑车上学的”是对的。 | Walkers, 14, and cyclists, 6, make 20; the class has 40, and 20 is exactly half. So half the class walk or cycle.
- 坐地铁的人最多 ~figure
- 家长开车送的比坐公交车的多，人数排第一 ~figure

# 豆苗生长记录
3月1日：种下豆子，浇透水。
3月4日：土里钻出白色的小芽，高约1厘米。
3月7日：长出两片绿叶，高约4厘米。
3月10日：高约9厘米，叶子变大了。
3月13日：高约15厘米，开始长出卷须。
3月16日：高约20厘米，用竹棍搭了架子。
?1 豆芽是哪一天钻出土的？ | When did the shoot come up?
= 3月4日 | 3月4日：土里钻出白色的小芽，高约1厘米
- 3月1日 ~figure
- 3月7日 ~figure
?1 3月10日豆苗有多高？ | How tall was it on 10 March?
= 约9厘米 | 3月10日：高约9厘米，叶子变大了
- 约4厘米 ~figure
- 约15厘米 ~figure
?1 为什么3月16日要搭架子？ | Why a frame on 16 March?
≈ 豆苗长高了，又长出了卷须 | 3月16日：高约20厘米，用竹棍搭了架子 | 开始长出卷须
% 记录没有直接写搭架子的原因。可是3月13日豆苗“开始长出卷须”，到3月16日已经长到约20厘米高。苗长高了，卷须要有东西可以缠，所以要用竹棍搭架子。 | The record does not say why the frame went up. But on 13 March the seedling “began to put out tendrils”, and by 16 March it stood about 20 cm. Grown tall, its tendrils need something to wind round, so a frame of sticks went up.
- 怕豆苗被小鸟啄吃掉，要用网罩起来 ~unsaid
- 豆苗停止生长了 ~opposite
?2 从3月10日到3月13日，豆苗长高了多少？ | How much did it grow from the 10th to the 13th?
≈ 约6厘米 | 3月13日：高约15厘米，开始长出卷须 | 3月10日：高约9厘米，叶子变大了
% 3月10日约9厘米，3月13日约15厘米，15减9得6，所以长高了约6厘米。 | About 9 cm on 10 March and about 15 cm on 13 March; 15 minus 9 is 6, so it grew about 6 cm.
- 约9厘米 ~figure
- 约15厘米 ~figure
?2 这份记录每隔几天记一次？ | How often was it recorded?
≈ 每隔三天 | 3月7日：长出两片绿叶，高约4厘米 | 3月4日：土里钻出白色的小芽，高约1厘米 | 3月10日：高约9厘米，叶子变大了
% 看记录的日期：3月1日、4日、7日、10日、13日、16日，每两次之间都差三天，所以每隔三天记一次。 | Look at the dates: 1, 4, 7, 10, 13 and 16 March, three days apart each time, so it is written every three days.
- 每天 ~figure
- 每隔一周 ~figure
?2 从记录看，豆苗长得怎样？ | What does the record show of its growth?
≈ 越长越快，后来每三天长五六厘米 | 3月13日：高约15厘米 | 3月7日：长出两片绿叶，高约4厘米 | 3月10日：高约9厘米 | 3月16日：高约20厘米
% 算每三天长高多少：从1厘米到4厘米长3厘米，到9厘米长5厘米，到15厘米长6厘米，到20厘米长5厘米。一开始长得慢，后来每三天长五六厘米，越长越快。 | Work out each three days' growth: 1 to 4 cm is 3, to 9 is 5, to 15 is 6, to 20 is 5. Slow at first, then five or six centimetres every three days, faster as it grows.
- 越长越慢，后来几乎一点也不长了，叶子也黄了 ~figure
- 每次都长得一样多 ~figure

# 社区周末活动安排
星期六上午9:00—11:00：旧书交换，地点：社区图书室。每人最多换5本。
星期六下午2:00—4:00：少儿剪纸课，地点：二楼活动室。限20人，请提前到服务台报名。
星期日上午8:00—10:00：河边捡垃圾，地点：东门集合。请自带手套。
?1 剪纸课在哪里上？ | Where is the paper-cutting class?
= 二楼活动室 | 地点：二楼活动室
- 社区图书室 ~figure
- 东门 ~figure
?1 去捡垃圾要带什么？ | What should one bring to the clean-up?
= 手套 | 请自带手套
- 垃圾袋 ~unsaid
- 旧书 ~other
?1 旧书交换每人最多能换几本？ | How many books may one swap?
= 5本 | 每人最多换5本
- 20本 ~figure
- 不限 ~opposite
?2 小红想参加剪纸课，她首先要做什么？ | What must Xiaohong do first for the class?
= 提前到服务台报名 | 请提前到服务台报名
- 星期六下午直接去活动室 ~part
- 带上手套 ~other
?2 小亮星期六上午要上钢琴课，他还能参加哪两个活动？ | Piano on Saturday morning: which two can Xiaoliang join?
≈ 剪纸课和捡垃圾 | 星期日上午8:00—10:00：河边捡垃圾 | 星期六上午9:00—11:00：旧书交换 | 星期六下午2:00—4:00：少儿剪纸课
% 星期六上午有钢琴课，和那时的旧书交换撞上了；剩下的是星期六下午的剪纸课和星期日上午的捡垃圾，时间都不冲突，所以他还能参加这两个活动。 | His piano lesson on Saturday morning clashes with the book swap then; what is left, Saturday afternoon's paper-cutting and Sunday morning's litter-picking, clash with nothing, so he can still do those two.
- 旧书交换和剪纸课 ~figure
- 旧书交换和捡垃圾 ~figure
?2 哪个活动人数有限制？ | Which activity has a limit?
= 剪纸课 | 限20人 | 星期六下午2:00—4:00：少儿剪纸课
- 旧书交换 ~figure
- 捡垃圾 ~figure

# 少年图书馆开放时间
星期一：闭馆
星期二到星期五：下午2:00到晚上8:00
星期六、星期日：上午9:00到下午5:00
说明：节日开放时间另行通知。每人每次最多借5本书，借期两个星期。
?1 星期一图书馆开放吗？ | Is the library open on Monday?
= 不开放，闭馆 | 星期一：闭馆
- 上午9:00开门 ~figure
- 下午2:00开门 ~figure
?1 每人每次最多能借几本书？ | How many books may one borrow?
= 5本 | 每人每次最多借5本书
- 2本 ~figure
- 9本 ~figure
?1 节日的开放时间怎么知道？ | How will holiday hours be known?
= 另行通知 | 节日开放时间另行通知
- 和星期六一样 ~unsaid
- 节日不开放 ~unsaid
?2 小明星期三上午10点去图书馆，能进去吗？为什么？ | Can Xiaoming get in at ten on Wednesday morning?
≈ 不能，星期三下午2:00才开门 | 星期二到星期五：下午2:00到晚上8:00
% 星期三在“星期二到星期五”里面，这几天是下午2:00才开门，上午10点还没有开门，所以进不去。 | Wednesday falls within Tuesday to Friday, which open at two in the afternoon, so at ten in the morning it is still shut.
- 能，上午9:00就开门了 ~part
- 不能，星期三闭馆 ~figure
?2 星期六图书馆一天开放几个小时？ | How many hours is it open on Saturday?
≈ 8个小时 | 星期六、星期日：上午9:00到下午5:00
% 从上午9点到中午12点是3个小时，从中午12点到下午5点是5个小时，一共8个小时。 | Nine to noon is three hours and noon to five is five more: eight in all.
- 5个小时 ~figure
- 6个小时 ~figure
?2 10月1日借的书，最晚应该什么时候还？ | A book borrowed on 1 October is due back by when?
≈ 10月15日左右，借期两个星期 | 借期两个星期
% 借期是两个星期，也就是14天，从10月1日往后数14天，是10月15日。 | The loan is two weeks, fourteen days; fourteen days after 1 October is 15 October.
- 10月5日 ~figure
- 什么时候还都可以 ~unsaid

# 公园门票价格
成人票：每张20元
儿童票（身高1.2米到1.5米）：每张10元
身高1.2米以下的儿童：免票
70岁以上老人：凭身份证免票
说明：每张门票当天有效。
?1 成人票每张多少钱？ | How much is an adult ticket?
= 20元 | 成人票：每张20元
- 10元 ~figure
- 免票 ~figure
?1 70岁以上的老人进公园要买票吗？ | Must those over seventy pay?
= 不要，凭身份证免票 | 70岁以上老人：凭身份证免票
- 要买成人票 ~unsaid
- 要买儿童票 ~unsaid
?1 门票的有效时间是多久？ | How long is a ticket good for?
= 当天 | 每张门票当天有效
- 一个星期 ~changed
- 一个月 ~changed
?2 身高1.3米的小红要买什么票？ | What ticket does 1.3-metre Xiaohong need?
≈ 儿童票，10元 | 儿童票（身高1.2米到1.5米）：每张10元
% 1.3米在1.2米和1.5米之间，所以要买每张10元的儿童票。 | 1.3 metres lies between 1.2 and 1.5, so she needs a ten-yuan child ticket.
- 免票 ~figure
- 成人票，20元 ~figure
?2 爸爸、妈妈和身高1.1米的弟弟一起去公园，要花多少钱？ | What do Dad, Mum and a 1.1-metre brother pay?
≈ 40元 | 成人票：每张20元 | 身高1.2米以下的儿童：免票
- 50元 ~figure
- 60元 ~figure
?2 根据这张价格表，下面哪种说法是对的？ | Which statement does the list bear out?
≈ 小孩子不一定都要买票 | 身高1.2米以下的儿童：免票 | 儿童票（身高1.2米到1.5米）：每张10元
- 所有的儿童都免票 ~part
- 所有的老人都要买票 ~figure

# 五年级同学视力调查
五年级共有200名同学参加了视力检查。结果如下：
视力正常：120人
轻度近视：60人
中度近视：16人
高度近视：4人
医生建议：每天到户外活动两个小时；看书写字时，眼睛离书本要有一尺远。
?1 一共有多少名同学参加了检查？ | How many pupils were tested?
= 200名 | 五年级共有200名同学参加了视力检查
- 120名 ~figure
- 80名 ~figure
?1 轻度近视的有多少人？ | How many are mildly short-sighted?
= 60人 | 轻度近视：60人
- 16人 ~figure
- 4人 ~figure
?1 医生建议每天到户外活动多长时间？ | How long outdoors does the doctor advise?
= 两个小时 | 每天到户外活动两个小时
- 一个小时 ~figure
- 一尺 ~figure
?2 一共有多少名同学近视？ | How many are short-sighted in all?
≈ 80名 | 轻度近视：60人 | 中度近视：16人 | 高度近视：4人
- 60名 ~part
- 120名 ~figure
?2 视力正常的同学占了几分之几？ | What fraction have normal sight?
≈ 五分之三 | 视力正常：120人 | 五年级共有200名同学参加了视力检查
- 一半 ~figure
- 五分之二 ~figure
?2 根据医生的建议，下面哪种做法是对的？ | Which habit follows the advice?
≈ 课间多到操场上活动，看书时眼睛离书本远一些 | 每天到户外活动两个小时 | 眼睛离书本要有一尺远
- 趴在桌子上看书 ~unsaid
- 放学后一直在家里看电视 ~unsaid

# 一周零花钱记录
小亮这个星期的零花钱是30元。下面是他的记录：
星期一：买铅笔 2元
星期二：买饮料 4元
星期三：没有花
星期四：买故事书 15元
星期五：买饮料 4元
星期六：没有花
星期日：没有花
?1 小亮这个星期的零花钱是多少？ | What is his weekly pocket money?
= 30元 | 小亮这个星期的零花钱是30元
- 15元 ~figure
- 25元 ~figure
?1 小亮哪一天花的钱最多？ | On which day did he spend most?
= 星期四 | 星期四：买故事书 15元
- 星期二 ~figure
- 星期一 ~figure
?1 小亮有几天没有花钱？ | On how many days did he spend nothing?
≈ 三天 | 星期三：没有花 | 星期六：没有花 | 星期日：没有花
- 两天 ~figure
- 四天 ~figure
?2 小亮这个星期一共花了多少钱？ | What did he spend in all?
≈ 25元 | 星期一：买铅笔 2元 | 星期二：买饮料 4元 | 星期四：买故事书 15元 | 星期五：买饮料 4元
- 21元 ~part
- 30元 ~figure
?2 这个星期小亮还剩多少钱？ | What is left this week?
≈ 5元 | 小亮这个星期的零花钱是30元 | 星期四：买故事书 15元 | 星期五：买饮料 4元
- 15元 ~figure
- 没有剩 ~figure
?2 小亮买饮料一共花了多少钱？ | What did drinks cost in all?
≈ 8元 | 星期二：买饮料 4元 | 星期五：买饮料 4元
- 4元 ~part
- 15元 ~figure

# 植树节各班种树情况
五（1）班：种杨树 12棵
五（2）班：种柳树 15棵
五（3）班：种松树 8棵
五（4）班：种杨树 10棵
说明：每棵树都挂上了写着班级名字的小牌子，由这个班的同学浇水。
?1 五（2）班种了什么树？ | What did Class 2 plant?
= 柳树 | 五（2）班：种柳树 15棵
- 杨树 ~figure
- 松树 ~figure
?1 种树最少的是哪个班？ | Which class planted fewest?
= 五（3）班 | 五（3）班：种松树 8棵
- 五（4）班 ~figure
- 五（1）班 ~figure
?1 种下的树由谁来浇水？ | Who waters the trees?
= 种树的这个班的同学 | 由这个班的同学浇水
- 学校的工人 ~unsaid
- 老师 ~unsaid
?2 四个班一共种了多少棵树？ | How many were planted in all?
≈ 45棵 | 五（1）班：种杨树 12棵 | 五（2）班：种柳树 15棵 | 五（3）班：种松树 8棵 | 五（4）班：种杨树 10棵
- 35棵 ~part
- 40棵 ~figure
?2 一共种了多少棵杨树？ | How many poplars in all?
≈ 22棵 | 五（1）班：种杨树 12棵 | 五（4）班：种杨树 10棵
- 12棵 ~part
- 10棵 ~part
?2 每棵树上挂小牌子有什么用？ | What are the little signs for?
≈ 让人知道这棵树归哪个班照顾 | 每棵树都挂上了写着班级名字的小牌子，由这个班的同学浇水
% 牌子上写着班级的名字，树又由这个班的同学浇水，看了牌子就知道这棵树该谁来照顾。 | The sign names the class and that class waters the tree, so the sign tells who looks after it.
- 让树长得更快 ~unsaid
- 为了好看 ~unsaid

# 小华家上半年的用电量
一月：320度
二月：300度
三月：210度
四月：180度
五月：200度
六月：350度
说明：冬天开电暖气，夏天开空调，用电比较多。
?1 哪个月用电最多？ | Which month used most?
= 六月 | 六月：350度
- 一月 ~figure
- 二月 ~figure
?1 哪个月用电最少？ | Which month used least?
= 四月 | 四月：180度
- 三月 ~figure
- 五月 ~figure
?1 这张表记录的是哪几个月的用电？ | Which months does the table cover?
= 一月到六月 | 一月：320度 | 六月：350度
- 七月到十二月 ~changed
- 一整年 ~changed
?2 为什么一月和六月用电比较多？ | Why are January and June high?
≈ 一月冬天开电暖气，六月夏天开空调 | 冬天开电暖气，夏天开空调，用电比较多 | 一月：320度 | 六月：350度
- 家里来了客人 ~unsaid
- 电费变便宜了 ~unsaid
?2 六月比四月多用了多少度电？ | How much more in June than April?
≈ 170度 | 六月：350度 | 四月：180度
- 150度 ~figure
- 350度 ~part
?2 根据这张表，下面哪种说法是对的？ | Which statement does the table bear out?
≈ 春天用电比冬天和夏天少 | 三月：210度 | 四月：180度 | 一月：320度 | 六月：350度
- 每个月用电都一样多 ~figure
- 二月用电最多 ~figure

# 游泳班报名表
游泳班招收8到12岁的少年儿童。
初级班：不会游泳的，每周二、四下午4:00上课，共10次，学费300元。
中级班：能游25米以上的，每周六上午9:00上课，共8次，学费320元。
报名时间：7月1日到7月5日。
报名地点：体育馆一楼服务台。
?1 游泳班招收多大的孩子？ | What ages are taken?
= 8到12岁 | 游泳班招收8到12岁的少年儿童
- 6到10岁 ~figure
- 12岁以上 ~figure
?1 到哪里报名？ | Where does one sign up?
= 体育馆一楼服务台 | 报名地点：体育馆一楼服务台
- 学校门口 ~unsaid
- 体育馆二楼 ~changed
?1 初级班什么时候上课？ | When does the beginners' class meet?
= 每周二、四下午4:00 | 每周二、四下午4:00上课
- 每周六上午9:00 ~figure
- 每天下午 ~unsaid
?2 10岁的小军会游30米，他应该报哪个班？ | Which class suits ten-year-old Xiaojun who can swim 30 metres?
≈ 中级班 | 中级班：能游25米以上的 | 游泳班招收8到12岁的少年儿童
- 初级班 ~figure
- 两个班都不能报 ~figure
?2 初级班每次课大约多少钱？ | Roughly what does each beginners' lesson cost?
≈ 30元 | 共10次，学费300元
% 初级班一共10次课，学费300元，300除以10，每次是30元。 | Ten lessons for 300 yuan: 300 divided by 10 is 30 a lesson.
- 300元 ~part
- 40元 ~figure
?2 7月8日去报名，还能报上吗？ | Can one still sign up on 8 July?
≈ 不能，报名时间已经过了 | 报名时间：7月1日到7月5日
% 报名是7月1日到7月5日，7月8日已经在7月5日以后了，所以报不上。 | Sign-up runs 1 to 5 July; 8 July is after the 5th, so it is too late.
- 能，什么时候都能报 ~unsaid
- 能，7月8日正好开始报名 ~figure

# 班级图书角借书登记
书名：《草房子》 借书人：李明 借出：3月2日 还书：3月10日
书名：《小王子》 借书人：张丽 借出：3月5日 还书：未还
书名：《昆虫记》 借书人：王强 借出：3月6日 还书：3月9日
书名：《草房子》 借书人：陈红 借出：3月11日 还书：未还
说明：每本书最多借两个星期。
?1 《小王子》是谁借的？ | Who borrowed The Little Prince?
= 张丽 | 书名：《小王子》 借书人：张丽
- 李明 ~figure
- 王强 ~figure
?1 王强哪一天还的书？ | When did Wang Qiang return his book?
= 3月9日 | 借书人：王强 借出：3月6日 还书：3月9日
- 3月6日 ~figure
- 3月10日 ~figure
?1 每本书最多能借多久？ | How long may a book be kept?
= 两个星期 | 每本书最多借两个星期
- 一个月 ~changed
- 三天 ~changed
?2 哪本书被借过两次？ | Which book was lent twice?
≈ 《草房子》 | 书名：《草房子》 借书人：李明 | 书名：《草房子》 借书人：陈红
- 《小王子》 ~figure
- 《昆虫记》 ~figure
?2 现在还有几本书没有还？ | How many are still out?
≈ 两本 | 还书：未还
% 表上写着“未还”的有张丽借的《小王子》和陈红借的《草房子》，一共两本。 | Two lines say not returned: Zhang Li's Little Prince and Chen Hong's Straw House.
- 一本 ~part
- 四本 ~figure
?2 王强借《昆虫记》借了几天？ | How many days did Wang Qiang keep it?
≈ 3天 | 借出：3月6日 还书：3月9日
% 从3月6日借出，到3月9日还书，9减6，是3天。 | Out on 6 March, back on 9 March: nine less six is three days.
- 6天 ~figure
- 两个星期 ~unsaid

# 家庭一周垃圾分类记录
可回收物（纸、塑料瓶）：5千克
厨余垃圾（菜叶、果皮）：8千克
有害垃圾（电池、过期药）：0.2千克
其他垃圾：3千克
说明：有害垃圾要放进红色的桶里，不能和其他垃圾混在一起。
?1 哪一类垃圾最多？ | Which kind is heaviest?
= 厨余垃圾 | 厨余垃圾（菜叶、果皮）：8千克
- 可回收物 ~figure
- 其他垃圾 ~figure
?1 电池属于哪一类垃圾？ | What kind is a battery?
= 有害垃圾 | 有害垃圾（电池、过期药）
- 可回收物 ~figure
- 厨余垃圾 ~figure
?1 有害垃圾要放进什么颜色的桶里？ | What colour bin takes harmful waste?
= 红色 | 有害垃圾要放进红色的桶里
- 绿色 ~changed
- 蓝色 ~changed
?2 果皮应该放进哪一类？ | Where do fruit peels go?
= 厨余垃圾 | 厨余垃圾（菜叶、果皮）
- 有害垃圾 ~figure
- 可回收物 ~figure
?2 这一周可回收物比其他垃圾多多少？ | How much more recyclable than other waste?
≈ 2千克 | 可回收物（纸、塑料瓶）：5千克 | 其他垃圾：3千克
- 5千克 ~part
- 8千克 ~figure
?2 为什么有害垃圾不能和其他垃圾混在一起？ | Why keep harmful waste apart?
≈ 电池、过期药有害，要单独处理 | 有害垃圾（电池、过期药） | 不能和其他垃圾混在一起
- 有害垃圾最重 ~figure
- 红色的桶最好看 ~unsaid

# 五年级兴趣小组报名人数
美术小组：28人 活动地点：美术教室
合唱小组：35人 活动地点：音乐教室
足球小组：40人 活动地点：大操场
科技小组：22人 活动地点：科学教室
说明：每个小组最多收30人，人数多的小组要分成两个班。每人只能报一个小组。
?1 科技小组在哪里活动？ | Where does the science club meet?
= 科学教室 | 科技小组：22人 活动地点：科学教室
- 美术教室 ~figure
- 大操场 ~figure
?1 报名人数最多的是哪个小组？ | Which club has most sign-ups?
= 足球小组 | 足球小组：40人
- 合唱小组 ~figure
- 美术小组 ~figure
?1 每人最多能报几个小组？ | How many clubs may one join?
= 一个 | 每人只能报一个小组
- 两个 ~figure
- 随便报几个 ~unsaid
?2 哪几个小组要分成两个班？ | Which clubs must split in two?
≈ 合唱小组和足球小组 | 每个小组最多收30人 | 合唱小组：35人 | 足球小组：40人
- 只有足球小组 ~part
- 美术小组和科技小组 ~figure
?2 五年级一共有多少人报了兴趣小组？ | How many signed up in all?
≈ 125人 | 美术小组：28人 | 合唱小组：35人 | 足球小组：40人 | 科技小组：22人
- 103人 ~part
- 120人 ~figure
?2 科技小组还能再收几个人？ | How many more can the science club take?
≈ 8人 | 每个小组最多收30人 | 科技小组：22人
- 22人 ~part
- 30人 ~figure
`;

/** WORDS_5 are the passages of reading-5-word-colour: words read by their context, and the colour they carry. */
export const WORDS_5 = `
# 小河
小河从村子中间流过。夏天，孩子们在河里摸鱼、打水仗，河面上飘着一片笑声。后来，上游建了一家小工厂，河水变得又黑又臭，再也没有孩子来玩了。村里的老人们常常坐在河边叹气。去年，工厂搬走了，大家一起清理河道。今年夏天，河水又清了，孩子们的笑声又回来了。
?1 “河面上飘着一片笑声”中的“飘”是什么意思？ | What does 飘 mean here?
= 笑声在河面上传开，到处都听得到 | 河面上飘着一片笑声
- 河面上有很多东西在水上漂来漂去 ~literal
- 风很大 ~unsaid
?1 “老人们常常坐在河边叹气”，说明了什么？ | What does the old people's sighing show?
= 他们为小河被污染感到难过 | 村里的老人们常常坐在河边叹气
- 他们走累了，坐在河边歇一歇脚 ~unsaid
- 他们在河边钓鱼 ~unsaid
?1 “孩子们的笑声又回来了”是什么意思？ | What does “the laughter came back” mean?
= 孩子们又来河里玩了 | 孩子们的笑声又回来了
- 笑声被录了下来 ~literal
- 孩子们一家一家又搬回了村子 ~unsaid
?2 文中“又黑又臭”带有什么感情色彩？ | What colour has 又黑又臭?
≈ 贬义，表达厌恶 | 河水变得又黑又臭
% 在“河水变得又黑又臭”里，“又黑又臭”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。在这里，它表达厌恶。 | In “河水变得又黑又臭”, “又黑又臭” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory. Here: “表达厌恶”.
- 褒义，表达喜爱 ~praise
- 中性，看不出态度 ~neutral
?2 “清理河道”中的“清理”是什么感情色彩？ | What colour has 清理?
≈ 中性 | 大家一起清理河道
% 在“大家一起清理河道”里，“清理”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “大家一起清理河道”, “清理” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative
?2 文中哪个词语表达了作者对小河变化的欣喜？ | Which words show the writer's joy at the change?
≈ 又清了 | 今年夏天，河水又清了 | 孩子们的笑声又回来了 | 河水变得又黑又臭
- 搬走了 ~neutral
- 叹气 ~pejorative

# 两只猫
邻居家有两只猫。大黄胖乎乎的，整天懒洋洋地躺在太阳底下，连老鼠从身边跑过都懒得抬头。小花却机灵得很，耳朵一动，就知道哪里有动静，一个箭步扑过去，从来不落空。主人常常夸小花“能干”，说大黄“好吃懒做”。可是到了晚上，大黄总会悄悄地钻进小主人的被窝，陪她睡觉。
?1 “一个箭步扑过去”是什么意思？ | What does 一个箭步 mean?
= 像射出的箭一样，一步就跨过去 | 一个箭步扑过去
- 手里拿着弓箭，一步一步地跑过去 ~literal
- 慢慢地走过去 ~opposite
?1 “从来不落空”是什么意思？ | What does 从来不落空 mean?
= 每次都能抓到 | 从来不落空
- 从来不跳到空中 ~literal
- 从来不出门 ~unsaid
?1 文章最后写大黄陪小主人睡觉，想说明什么？ | What does the last sentence suggest of Dahuang?
= 大黄虽然懒，也有让人喜欢的地方 | 大黄总会悄悄地钻进小主人的被窝，陪她睡觉
- 大黄其实也很会抓老鼠，一点也不懒 ~unsaid
- 小主人不喜欢大黄 ~opposite
?2 “好吃懒做”带有什么感情色彩？ | What colour has 好吃懒做?
≈ 贬义 | 说大黄“好吃懒做”
% 在“说大黄‘好吃懒做’”里，“好吃懒做”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “说大黄“好吃懒做””, “好吃懒做” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “机灵”带有什么感情色彩？ | What colour has 机灵?
≈ 褒义 | 小花却机灵得很
% 在“小花却机灵得很”里，“机灵”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “小花却机灵得很”, “机灵” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 主人夸小花“能干”，这个词表达了主人怎样的态度？ | What view does 能干 show?
≈ 称赞 | 主人常常夸小花“能干” | 一个箭步扑过去，从来不落空
- 批评 ~pejorative
- 不在乎 ~neutral

# 球场上
比赛还剩最后一分钟，我们落后一分。小刚抢到球，没有传给空着的队友，而是自己往篮下冲，结果被对方断了球。下场后，有人说小刚“逞能”，也有人说他“勇敢”。教练没有批评他，只是问：“你当时看到左边的小李了吗？”小刚低下了头。第二天训练，他传球比谁都积极。
?1 “被对方断了球”中的“断”是什么意思？ | What does 断 mean in “the ball was 断”?
= 球被对方抢走了 | 结果被对方断了球
- 球被对方踢破了，不能再用了 ~literal
- 比赛停止了 ~unsaid
?1 “小刚低下了头”，说明了什么？ | What does Xiaogang lowering his head show?
= 他明白自己错了，感到惭愧 | 小刚低下了头
- 他在低头找刚才掉在地上的东西 ~literal
- 他很生气 ~mismatch
?1 “他传球比谁都积极”，说明小刚有了什么变化？ | What change in Xiaogang?
= 懂得了要和队友配合 | 他传球比谁都积极
- 不想再打球了 ~opposite
- 变得更爱自己投篮了 ~opposite
?2 “逞能”带有什么感情色彩？ | What colour has 逞能?
≈ 贬义，说他爱出风头 | 有人说小刚“逞能”
% 在“有人说小刚‘逞能’”里，“逞能”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。在这里，它说他爱出风头。 | In “有人说小刚“逞能””, “逞能” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory. Here: “说他爱出风头”.
- 褒义，夸他有本领 ~praise
- 中性，只说他投了篮 ~neutral
?2 同一件事，有人说“逞能”，有人说“勇敢”，说明了什么？ | What do the two words for one deed show?
≈ 不同的人对这件事看法不同 | 也有人说他“勇敢” | 有人说小刚“逞能”
- “逞能”和“勇敢”两个词的意思一样 ~sense
- 小刚做了两件事 ~unsaid
?2 “勇敢”带有什么感情色彩？ | What colour has 勇敢?
≈ 褒义 | 也有人说他“勇敢”
% 在“也有人说他‘勇敢’”里，“勇敢”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “也有人说他“勇敢””, “勇敢” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral

# 老街
城东有一条老街，青石板路被人们的脚磨得发亮。街两边是低矮的木房子，屋檐下挂着红灯笼。有人说老街“破旧”，应该拆了盖高楼；也有人说老街“古朴”，是城市的记忆。后来，老街没有拆，而是修整了一番，成了人们周末最爱去的地方。
?1 “青石板路被人们的脚磨得发亮”说明了什么？ | What do the worn stones tell?
= 老街很古老，走过的人很多 | 青石板路被人们的脚磨得发亮
- 青石板是新铺的 ~opposite
- 有人每天都拿着布来擦这些石板 ~unsaid
?1 “是城市的记忆”是什么意思？ | What does “the city's memory” mean?
= 老街留着城市过去的样子和故事 | 是城市的记忆
- 老街会记住每一个人 ~literal
- 老街会记住每一个走过它的人的名字和样子 ~unsaid
?1 老街最后怎样了？ | What became of the old street?
= 修整后成了人们周末爱去的地方 | 成了人们周末最爱去的地方
- 被拆掉了，原来的地方盖起了一座座高楼 ~opposite
- 没有人再去了 ~opposite
?2 “破旧”带有什么感情色彩？ | What colour has 破旧?
≈ 贬义 | 有人说老街“破旧”
% 在“有人说老街‘破旧’”里，“破旧”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “有人说老街“破旧””, “破旧” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “古朴”带有什么感情色彩？ | What colour has 古朴?
≈ 褒义 | 也有人说老街“古朴”
% 在“也有人说老街‘古朴’”里，“古朴”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “也有人说老街“古朴””, “古朴” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “修整”带有什么感情色彩？ | What colour has 修整?
≈ 中性 | 而是修整了一番
% 在“而是修整了一番”里，“修整”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “而是修整了一番”, “修整” only states a fact, neither praising nor blaming, so it is neutral.
- 贬义 ~pejorative
- 褒义 ~praise

# 蚂蚁搬家
天要下雨了，一群蚂蚁正忙着搬家。它们排成一条长队，有的扛着米粒，有的拖着虫子，匆匆地往高处赶。一只小蚂蚁扛着比自己大几倍的面包屑，摔倒了，爬起来，又摔倒了，又爬起来。旁边两只蚂蚁赶过来，一起把面包屑抬走了。我蹲在地上看了很久，觉得这些小东西真了不起。
?1 “匆匆地往高处赶”中的“匆匆”是什么意思？ | What does 匆匆 mean?
= 急急忙忙 | 匆匆地往高处赶
- 慢慢悠悠 ~opposite
- 高高兴兴 ~unsaid
?1 蚂蚁为什么往高处搬？ | Why do the ants move uphill?
= 天要下雨了 | 天要下雨了，一群蚂蚁正忙着搬家
- 高处的食物多 ~unsaid
- 低处太热了 ~unsaid
?1 “摔倒了，爬起来，又摔倒了，又爬起来”，写出了小蚂蚁怎样？ | What does falling and rising again show?
= 不怕困难，坚持不放弃 | 摔倒了，爬起来，又摔倒了，又爬起来
- 走路不小心，总是看不清脚下的路 ~sense
- 不想搬家 ~opposite
?2 “这些小东西真了不起”中的“小东西”，带有什么感情？ | What feeling is in 小东西 here?
≈ 喜爱 | 觉得这些小东西真了不起 | 我蹲在地上看了很久
- 看不起 ~pejorative
- 没有感情 ~neutral
?2 “了不起”带有什么感情色彩？ | What colour has 了不起?
≈ 褒义 | 觉得这些小东西真了不起
% 在“觉得这些小东西真了不起”里，“了不起”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “觉得这些小东西真了不起”, “了不起” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “搬家”这个词带有什么感情色彩？ | What colour has 搬家?
≈ 中性 | 一群蚂蚁正忙着搬家
% 在“一群蚂蚁正忙着搬家”里，“搬家”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “一群蚂蚁正忙着搬家”, “搬家” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 新同学
班上来了一个新同学，叫阿杰。他说话带着很重的口音，有几个同学在背后学他，偷偷地笑。阿杰脸红了，下课就一个人待在座位上。班长看见了，走过去说：“你的家乡话真好听，能教我说几句吗？”阿杰愣了一下，笑了。从那以后，下课时阿杰身边常常围着一圈人，大家都跟他学家乡话。
?1 “在背后学他”是什么意思？ | What does 在背后学他 mean?
= 不当着他的面，模仿他说话取笑他 | 有几个同学在背后学他，偷偷地笑
- 站在他的身后，跟着他一起学习功课，向他请教问题 ~literal
- 向他学习功课 ~literal
?1 “阿杰愣了一下”，说明了什么？ | What does his start show?
= 他没想到班长会这样说 | 阿杰愣了一下，笑了
- 他没听清班长说的话，以为听错了 ~unsaid
- 他生气了 ~mismatch
?1 “身边常常围着一圈人”，说明了什么？ | What do the people round him show?
= 阿杰有了很多朋友 | 下课时阿杰身边常常围着一圈人
- 阿杰做错了事 ~unsaid
- 大家围在一起看热闹 ~sense
?2 “偷偷地笑”在这里带有什么感情色彩？ | What colour has 偷偷地笑 here?
≈ 贬义，是在取笑别人 | 偷偷地笑 | 有几个同学在背后学他 | 阿杰脸红了
- 褒义，是在鼓励别人 ~praise
- 中性，只是笑一笑 ~neutral
?2 班长说“你的家乡话真好听”，表达了什么态度？ | What attitude is in the monitor's words?
≈ 友好、尊重 | 你的家乡话真好听 | 能教我说几句吗
- 取笑，嘲讽 ~pejorative
- 冷淡 ~neutral
?2 文中哪个词最能表现阿杰被取笑时的难堪？ | Which words show his embarrassment best?
= 脸红了 | 阿杰脸红了
- 笑了 ~sense
- 新同学 ~neutral

# 一棵老柳树
村口有一棵老柳树，树干要三个人才能抱过来。它的树皮又粗又硬，裂开了一道道深沟，像老人脸上的皱纹。夏天，它撑开一把巨大的绿伞，村里人吃过饭，都爱到树下乘凉、聊天。有一年，有人想把它砍了卖钱，全村人都不答应。老柳树就这样一年一年地站在村口，守望着这个村子。
?1 “树干要三个人才能抱过来”说明了什么？ | What does “three people to embrace it” show?
= 树干非常粗 | 树干要三个人才能抱过来
- 村里人很喜欢抱树 ~literal
- 树很矮 ~unsaid
?1 “撑开一把巨大的绿伞”是什么意思？ | What does “opens a huge green umbrella” mean?
= 老柳树的枝叶又多又密，遮出一大片阴凉 | 它撑开一把巨大的绿伞
- 有人在大树下面撑开了一把很大的绿色雨伞 ~literal
- 树上挂着一把伞 ~literal
?1 “全村人都不答应”说明了什么？ | What does the whole village refusing show?
= 村里人都很爱护老柳树 | 全村人都不答应
- 村里人想自己把老柳树砍了卖钱 ~opposite
- 树长得不好 ~unsaid
?2 “守望着这个村子”中的“守望”带有什么感情？ | What feeling is in 守望?
≈ 把老柳树当作守护村子的亲人，充满感情 | 守望着这个村子 | 全村人都不答应 | 都爱到树下乘凉、聊天
- 讨厌老柳树挡路 ~pejorative
- 只是说老柳树一直长在那里，没有带什么感情 ~neutral
?2 把树皮比作“老人脸上的皱纹”，带有什么感情色彩？ | What colour has likening the bark to an old man's wrinkles?
≈ 亲切，把老柳树当作老人来写 | 像老人脸上的皱纹 | 守望着这个村子
- 嫌它难看 ~pejorative
- 只是说树皮的颜色和样子，没有带什么感情 ~neutral
?2 “砍了卖钱”这几个字，写出了作者对这件事的什么态度？ | What attitude do the words “cut it down to sell” show?
≈ 不赞成，只看到钱 | 有人想把它砍了卖钱 | 全村人都不答应
- 赞成，觉得很聪明 ~praise
- 看不出态度 ~neutral

# 雨中的交通警察
傍晚，大雨倾盆。十字路口的红绿灯坏了，车辆一下子乱成一团，喇叭声此起彼伏。这时，一位交通警察冒着大雨走到路中间，举起手臂，有条不紊地指挥着。不一会儿，车辆又一辆接一辆地开走了。雨水顺着他的帽檐往下流，他却一动不动地站着，像一棵挺拔的白杨。
?1 “大雨倾盆”是什么意思？ | What does 大雨倾盆 mean?
= 雨大得像用盆往下倒 | 傍晚，大雨倾盆
- 有人把盆里的水倒出来 ~literal
- 下着小雨 ~opposite
?1 “此起彼伏”在这里是什么意思？ | What does 此起彼伏 mean here?
= 这里响了那里又响，一直不停 | 喇叭声此起彼伏
- 喇叭声一下子停了 ~opposite
- 车子在路上一会儿往上一会儿往下 ~literal
?1 “有条不紊”是什么意思？ | What does 有条不紊 mean?
= 有条理，一点也不乱 | 有条不紊地指挥着
- 手里拿着一条绳子 ~literal
- 很着急，乱指一气，越指越乱 ~opposite
?2 “乱成一团”带有什么感情色彩？ | What colour has 乱成一团?
≈ 贬义，写出交通的混乱 | 车辆一下子乱成一团
% 在“车辆一下子乱成一团”里，“乱成一团”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。在这里，它写出交通的混乱。 | In “车辆一下子乱成一团”, “乱成一团” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory. Here: “写出交通的混乱”.
- 褒义，写出路上的热闹 ~praise
- 中性，看不出好坏 ~neutral
?2 “挺拔”带有什么感情色彩？ | What colour has 挺拔?
≈ 褒义 | 像一棵挺拔的白杨
% 在“像一棵挺拔的白杨”里，“挺拔”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “像一棵挺拔的白杨”, “挺拔” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 作者把交通警察比作白杨，表达了怎样的感情？ | What feeling does likening him to a poplar show?
≈ 敬佩 | 他却一动不动地站着，像一棵挺拔的白杨 | 一位交通警察冒着大雨走到路中间
- 同情他太傻 ~pejorative
- 只是说他很高 ~neutral

# 爸爸的“唠叨”
爸爸是个出了名的“唠叨”人。出门前，他要问三遍：“钥匙带了吗？水杯带了吗？作业带了吗？”吃饭时，他总说：“慢点吃，别烫着。”我嫌他烦，常常捂着耳朵跑开。这学期，我去外地参加夏令营，一个星期没听见爸爸的声音。晚上躺在床上，我竟然想起他的唠叨来，心里酸酸的。
?1 “出了名的”是什么意思？ | What does 出了名的 mean?
= 大家都知道的 | 爸爸是个出了名的“唠叨”人
- 在电视上出名的 ~literal
- 名字很好听的 ~literal
?1 “心里酸酸的”是什么意思？ | What does 心里酸酸的 mean?
= 想念爸爸，心里有点难过 | 心里酸酸的
- 吃了很酸的东西，嘴里难受 ~literal
- 心里很高兴 ~opposite
?1 我“捂着耳朵跑开”，说明当时我对爸爸的唠叨怎样？ | What does covering my ears show?
= 觉得很烦 | 我嫌他烦，常常捂着耳朵跑开
- 很喜欢听 ~opposite
- 听不清楚 ~unsaid
?2 题目中的“唠叨”加上了引号，表达了什么？ | What do the quotation marks round 唠叨 show?
≈ 嘴上说唠叨，心里明白那是爸爸的关心 | 我竟然想起他的唠叨来 | 心里酸酸的 | 爸爸是个出了名的“唠叨”人
- 爸爸真的非常讨厌，说个没完，我一点也不想听 ~pejorative
- 只是一个普通的词 ~neutral
?2 “唠叨”这个词本身带有什么感情色彩？ | What colour has 唠叨 by itself?
≈ 贬义，说人话多、让人烦 | 我嫌他烦 | 常常捂着耳朵跑开
- 褒义，夸人说话说得好、说得清楚明白 ~praise
- 中性 ~neutral
?2 “竟然”这个词，表现了我怎样的心情？ | What does 竟然 show of my feeling?
≈ 没想到自己会想念爸爸的唠叨 | 我竟然想起他的唠叨来 | 我嫌他烦，常常捂着耳朵跑开
- 早就知道自己一定会想念他，一点也不奇怪 ~opposite
- 很生气 ~mismatch

# 一盆桂花
奶奶养了一盆桂花。它不像牡丹那样富丽堂皇，也不像月季那样鲜艳夺目，只开着一朵朵米粒大的小黄花。可是一到秋天的晚上，满屋都是它淡淡的清香。奶奶说，做人也要像桂花，不张扬，默默地把香气留给别人。
?1 “富丽堂皇”是用来形容什么的？ | What does 富丽堂皇 describe?
= 牡丹花朵又大又艳，十分华丽 | 它不像牡丹那样富丽堂皇
- 桂花又小又黄，香气很淡，不容易被人发现 ~other
- 奶奶的衣服很贵 ~unsaid
?1 “不张扬”是什么意思？ | What does 不张扬 mean?
= 不炫耀自己 | 不张扬，默默地把香气留给别人
- 不说话，不出声 ~literal
- 不开花 ~unsaid
?1 奶奶从桂花身上想到了什么？ | What lesson does Granny take from it?
= 做人要不张扬，默默地为别人付出 | 做人也要像桂花
- 要多种桂花花 ~unsaid
- 做人要像牡丹一样大大方方，引人注目 ~opposite
?2 “鲜艳夺目”带有什么感情色彩？ | What colour has 鲜艳夺目?
≈ 褒义 | 也不像月季那样鲜艳夺目
% 在“也不像月季那样鲜艳夺目”里，“鲜艳夺目”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “也不像月季那样鲜艳夺目”, “鲜艳夺目” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 作者写牡丹和月季，是为了表达对桂花怎样的感情？ | Why bring in the peony and the Chinese rose?
≈ 用对比衬托出对桂花朴素清香的喜爱 | 只开着一朵朵米粒大的小黄花 | 它不像牡丹那样富丽堂皇，也不像月季那样鲜艳夺目 | 满屋都是它淡淡的清香
- 说明桂花不如牡丹和月季好看，作者不喜欢桂花 ~pejorative
- 只是介绍三种花 ~neutral
?2 “淡淡的清香”带有什么感情色彩？ | What colour has 淡淡的清香?
≈ 褒义，带着喜爱 | 满屋都是它淡淡的清香 | 做人也要像桂花
- 贬义，嫌香味太淡 ~pejorative
- 中性 ~neutral

# 菜市场的早晨
天刚亮，菜市场就热闹起来了。卖菜的大爷把青菜摆得整整齐齐，叶子上还挂着水珠。卖鱼的阿姨嗓门特别大，一边大声叫卖，一边麻利地给客人杀鱼。有个人想趁大家不注意，偷偷往自己的袋子里多装几个土豆，被卖菜的大爷看见了。大爷没有骂他，只是笑着说：“想吃就说一声，我送你两个。”那人红着脸，把土豆放了回去。
?1 “叶子上还挂着水珠”说明了什么？ | What do the drops on the leaves show?
= 青菜很新鲜 | 叶子上还挂着水珠
- 刚下过大雨 ~unsaid
- 菜没有洗干净 ~opposite
?1 “那人红着脸”说明他心里怎么样？ | What does his red face show?
= 感到很不好意思 | 那人红着脸，把土豆放了回去
- 他太热了 ~literal
- 他很生气 ~opposite
?1 大爷说“我送你两个”，说明大爷是一个怎样的人？ | What does Grandpa's offer show of him?
= 宽厚，给人留面子 | 大爷没有骂他，只是笑着说
- 很有钱，不在乎西红柿 ~unsaid
- 怕那个人 ~unsaid
?2 “麻利”带有什么感情色彩？ | What colour has 麻利?
≈ 褒义 | 一边大声叫卖，一边麻利地给客人杀鱼
% 在“一边大声叫卖，一边麻利地给客人杀鱼”里，“麻利”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “一边大声叫卖，一边麻利地给客人杀鱼”, “麻利” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “偷偷”带有什么感情色彩？ | What colour has 偷偷?
≈ 贬义 | 偷偷往自己的袋子里多装几个土豆
% 在“偷偷往自己的袋子里多装几个土豆”里，“偷偷”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “偷偷往自己的袋子里多装几个土豆”, “偷偷” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “摆”带有什么感情色彩？ | What colour has 摆?
≈ 中性 | 卖菜的大爷把青菜摆得整整齐齐
% 在“卖菜的大爷把青菜摆得整整齐齐”里，“摆”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “卖菜的大爷把青菜摆得整整齐齐”, “摆” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 隔壁的小胖
隔壁的小胖今年八岁，长得圆滚滚的，大家都叫他“小胖墩”。他爱吃零食，书包里总装着饼干和糖。可是小胖心眼特别好。有一次，楼下的王奶奶提着一袋米上楼，累得直喘气，小胖看见了，二话不说，抢过袋子就往楼上跑，跑到五楼，脸红得像个苹果。王奶奶逢人就夸：“这孩子，热心肠！”
?1 “二话不说”是什么意思？ | What does 二话不说 mean?
= 一点也不犹豫，马上就做 | 二话不说，抢过袋子就往楼上跑
- 小胖只会说一句话 ~literal
- 小胖不爱说话 ~sense
?1 “脸红得像个苹果”说明了什么？ | What does a face red as an apple show?
= 小胖跑得很累，用了很大力气 | 跑到五楼，脸红得像个苹果
- 小胖不好意思了 ~unsaid
- 小胖吃了苹果 ~literal
?1 王奶奶“逢人就夸”是什么意思？ | What does 逢人就夸 mean?
= 见到人就夸小胖 | 王奶奶逢人就夸
- 只夸了一次 ~opposite
- 王奶奶很爱说话 ~unsaid
?2 “热心肠”带有什么感情色彩？ | What colour has 热心肠?
≈ 褒义 | 这孩子，热心肠
% 在“这孩子，热心肠”里，“热心肠”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “这孩子，热心肠”, “热心肠” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “喘气”带有什么感情色彩？ | What colour has 喘气?
≈ 中性 | 累得直喘气
% 在“累得直喘气”里，“喘气”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “累得直喘气”, “喘气” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative
?2 “装”带有什么感情色彩？ | What colour has 装?
≈ 中性 | 书包里总装着饼干和糖
% 在“书包里总装着饼干和糖”里，“装”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “书包里总装着饼干和糖”, “装” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 雨后的小路
一场大雨过后，通往学校的小路变得坑坑洼洼的，到处是泥水。一辆小汽车飞快地开过去，甩了路边的同学一身泥，连停也不停。大家气得直叫。第二天，我们发现路上的坑已经被填平了。原来，是看门的张爷爷一大早拉着小车，一车一车地运来沙土，默默地把坑填好了。
?1 “坑坑洼洼”写出了小路的什么样子？ | What does 坑坑洼洼 show of the path?
= 路上有很多坑，高低不平 | 小路变得坑坑洼洼的，到处是泥水
- 路很平 ~opposite
- 路边种着很多花 ~unsaid
?1 “气得直叫”说明了同学们怎样的心情？ | What does crying out show?
= 非常生气 | 大家气得直叫
- 嗓子疼了 ~literal
- 很高兴 ~opposite
?1 是谁把路上的坑填平的？ | Who filled the holes?
= 看门的张爷爷 | 是看门的张爷爷一大早拉着小车
- 开车的人 ~unsaid
- 同学们 ~unsaid
?2 “默默”带有什么感情色彩？ | What colour has 默默?
≈ 褒义 | 默默地把坑填好了
% 在“默默地把坑填好了”里，“默默”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “默默地把坑填好了”, “默默” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “连停也不停”带有什么感情色彩？ | What colour has 连停也不停?
≈ 贬义 | 甩了路边的同学一身泥，连停也不停
% 在“甩了路边的同学一身泥，连停也不停”里，“连停也不停”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “甩了路边的同学一身泥，连停也不停”, “连停也不停” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “运”带有什么感情色彩？ | What colour has 运?
≈ 中性 | 一车一车地运来沙土
% 在“一车一车地运来沙土”里，“运”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “一车一车地运来沙土”, “运” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 我的小书架
我的书架不大，只有三层，却是我最喜欢的地方。最上面一层放着故事书，中间一层是科学书，最下面一层摆着我小时候的图画书。每天写完作业，我都要从书架上拿一本书，津津有味地读起来。妹妹常常趁我不在，把书翻得乱七八糟。我虽然有点生气，但还是一本一本地把书放好，再给她讲一个故事。
?1 “津津有味”是什么意思？ | What does 津津有味 mean?
= 读得很有兴趣 | 津津有味地读起来
- 书的味道很好 ~literal
- 读得很快 ~sense
?1 书架最上面一层放的是什么书？ | What is on the top shelf?
= 故事书 | 最上面一层放着故事书
- 科学书 ~mismatch
- 图画书 ~mismatch
?1 “我”为什么还给妹妹讲故事？ | Why does "I" still tell my sister a story?
= “我”虽然生气，还是爱护妹妹 | 我虽然有点生气，但还是一本一本地把书放好，再给她讲一个故事
- 妹妹把书放好了 ~unsaid
- 妈妈让“我”讲的 ~unsaid
?2 “乱七八糟”带有什么感情色彩？ | What colour has 乱七八糟?
≈ 贬义 | 把书翻得乱七八糟
% 在“把书翻得乱七八糟”里，“乱七八糟”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “把书翻得乱七八糟”, “乱七八糟” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “放”带有什么感情色彩？ | What colour has 放?
≈ 中性 | 最上面一层放着故事书
% 在“最上面一层放着故事书”里，“放”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “最上面一层放着故事书”, “放” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative
?2 “最喜欢”带有什么感情色彩？ | What colour has 最喜欢?
≈ 褒义 | 却是我最喜欢的地方
% 在“却是我最喜欢的地方”里，“最喜欢”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “却是我最喜欢的地方”, “最喜欢” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral

# 卖气球的老人
公园门口有一位卖气球的老人。他的气球五颜六色，红的像火，黄的像金子，在风里一晃一晃的，像一群想飞的小鸟。一个小女孩站在旁边看了很久，可是她没有钱。老人看出来了，挑了一个最大的红气球，系在她的手上。小女孩高兴得又蹦又跳，老人也乐呵呵地笑了。旁边有个人小声说：“这老头真傻，白送钱。”
?1 “像一群想飞的小鸟”写出了气球的什么样子？ | What does "like birds wanting to fly" show?
= 气球在风里一晃一晃，好像要飞起来 | 在风里一晃一晃的，像一群想飞的小鸟
- 气球是用鸟毛做的 ~literal
- 气球一动也不动 ~opposite
?1 老人为什么送小女孩气球？ | Why does the old man give her one?
= 看出她很想要，可是没有钱 | 可是她没有钱。老人看出来了
- 小女孩是他的孙女 ~unsaid
- 气球卖不出去了 ~unsaid
?1 “又蹦又跳”说明了小女孩怎样的心情？ | What does 又蹦又跳 show?
= 非常高兴 | 小女孩高兴得又蹦又跳
- 她在跳舞 ~literal
- 她很着急 ~mismatch
?2 “傻”带有什么感情色彩？ | What colour has 傻?
≈ 贬义 | 这老头真傻，白送钱
% 在“这老头真傻，白送钱”里，“傻”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “这老头真傻，白送钱”, “傻” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “乐呵呵”带有什么感情色彩？ | What colour has 乐呵呵?
≈ 褒义 | 老人也乐呵呵地笑了
% 在“老人也乐呵呵地笑了”里，“乐呵呵”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “老人也乐呵呵地笑了”, “乐呵呵” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “挑”带有什么感情色彩？ | What colour has 挑?
≈ 中性 | 挑了一个最大的红气球
% 在“挑了一个最大的红气球”里，“挑”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “挑了一个最大的红气球”, “挑” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 学跳绳
我以前一点也不会跳绳，一跳就被绳子挂住脚，同学们都笑我笨手笨脚。我心里很不服气，每天放学都在院子里练。一开始，一分钟只能跳十几下，腿也摔破了。妈妈说：“别着急，慢慢来。”一个月以后，我一分钟能跳一百多下了。上课的时候，我跳完以后，同学们都给我鼓起掌来，老师夸我有毅力。
?1 “很不服气”是什么意思？ | What does 很不服气 mean?
= 不甘心被人笑，想要证明自己 | 我心里很不服气，每天放学都在院子里练
- 心里很佩服同学 ~opposite
- 不想再跳绳了 ~opposite
?1 一个月后“我”一分钟能跳多少下？ | How many skips a minute after a month?
= 一百多下 | 一个月以后，我一分钟能跳一百多下了
- 十几下 ~mismatch
- 一百下整 ~mismatch
?1 同学们为什么给“我”鼓掌？ | Why do classmates clap?
= “我”跳绳进步很大 | 同学们都给我鼓起掌来 | 我一分钟能跳一百多下了
- “我”摔倒了 ~unsaid
- 老师让大家鼓掌 ~unsaid
?2 “毅力”带有什么感情色彩？ | What colour has 毅力?
≈ 褒义 | 老师夸我有毅力
% 在“老师夸我有毅力”里，“毅力”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “老师夸我有毅力”, “毅力” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “笨手笨脚”带有什么感情色彩？ | What colour has 笨手笨脚?
≈ 贬义 | 同学们都笑我笨手笨脚
% 在“同学们都笑我笨手笨脚”里，“笨手笨脚”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “同学们都笑我笨手笨脚”, “笨手笨脚” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “练”带有什么感情色彩？ | What colour has 练?
≈ 中性 | 每天放学都在院子里练
% 在“每天放学都在院子里练”里，“练”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “每天放学都在院子里练”, “练” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 楼道里的那盏灯
我们楼的楼道灯坏了好几天，晚上上下楼黑乎乎的，大家都抱怨，可谁也没去修。住在三楼的李叔叔是电工，他下班回来，看到黑黑的楼道，就自己买了灯泡，搬来梯子，把灯装好了。楼道又亮了。可是没过多久，有人嫌麻烦，把垃圾随手扔在灯下面，弄得臭烘烘的。李叔叔看见了，又拿起扫把扫干净了。
?1 “谁也没去修”说明了什么？ | What does "nobody went to fix it" show?
= 大家只会抱怨，没有人动手 | 大家都抱怨，可谁也没去修
- 灯修不好 ~unsaid
- 大家都去修了 ~opposite
?1 李叔叔为什么能修好灯？ | Why could Uncle Li fix the lamp?
= 他是电工 | 住在三楼的李叔叔是电工
- 他力气大 ~unsaid
- 他家住一楼 ~mismatch
?1 “楼道又亮了”中的“又”说明了什么？ | What does 又 in "lit again" show?
= 楼道以前亮过，坏了以后重新亮了 | 楼道又亮了 | 我们楼的楼道灯坏了好几天
- 楼道一直很亮 ~opposite
- 楼道亮了两次 ~literal
?2 “随手扔”带有什么感情色彩？ | What colour has 随手扔?
≈ 贬义 | 有人嫌麻烦，把垃圾随手扔在灯下面
% 在“有人嫌麻烦，把垃圾随手扔在灯下面”里，“随手扔”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “有人嫌麻烦，把垃圾随手扔在灯下面”, “随手扔” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “臭烘烘”带有什么感情色彩？ | What colour has 臭烘烘?
≈ 贬义 | 弄得臭烘烘的
% 在“弄得臭烘烘的”里，“臭烘烘”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “弄得臭烘烘的”, “臭烘烘” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “搬”带有什么感情色彩？ | What colour has 搬?
≈ 中性 | 搬来梯子
% 在“搬来梯子”里，“搬”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “搬来梯子”, “搬” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 小狗旺旺
奶奶家养了一只小狗，叫旺旺。它浑身雪白，只有耳朵是黑的，跑起来像一团滚动的棉花。旺旺很聪明，听到奶奶叫它的名字，就摇着尾巴跑过来。可它也很调皮，常常把奶奶的拖鞋叼走，藏在床底下。奶奶一边找鞋，一边假装生气地说：“你这个小坏蛋！”说完，自己先笑了。
?1 “像一团滚动的棉花”写出了旺旺的什么特点？ | What does "like a rolling ball of cotton" show?
= 又白又软，跑得圆滚滚的 | 它浑身雪白 | 跑起来像一团滚动的棉花
- 旺旺是用棉花做的 ~literal
- 旺旺跑得很慢 ~unsaid
?1 奶奶为什么“假装生气”？ | Why does Grandma pretend to be cross?
= 她其实很喜欢旺旺，并不真的生气 | 一边假装生气地说 | 说完，自己先笑了
- 她真的很生气 ~opposite
- 她不喜欢狗 ~opposite
?1 旺旺把拖鞋藏在哪里？ | Where does Wangwang hide the slippers?
= 床底下 | 藏在床底下
- 门后面 ~unsaid
- 院子里 ~unsaid
?2 “聪明”带有什么感情色彩？ | What colour has 聪明?
≈ 褒义 | 旺旺很聪明
% 在“旺旺很聪明”里，“聪明”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “旺旺很聪明”, “聪明” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “叼”带有什么感情色彩？ | What colour has 叼?
≈ 中性 | 常常把奶奶的拖鞋叼走
% 在“常常把奶奶的拖鞋叼走”里，“叼”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “常常把奶奶的拖鞋叼走”, “叼” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative
?2 “小坏蛋”带有什么感情色彩？ | What colour has 小坏蛋?
≈ 褒义 | 你这个小坏蛋
% 在“你这个小坏蛋”里，“小坏蛋”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “你这个小坏蛋”, “小坏蛋” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral

# 两个卖瓜的
街口有两个卖西瓜的。一个总是说：“我的瓜最甜，不甜不要钱！”可他把秤做了手脚，十斤的瓜只有九斤，没过多久，买他瓜的人就越来越少了。另一个卖瓜的不爱说话，每个瓜都切开一个小口给人看，秤也给得足足的。大家都说他实在，宁可多走几步，也要去他那里买。
?1 “把秤做了手脚”是什么意思？ | What does 做了手脚 mean?
= 偷偷改了秤，让瓜看起来更重 | 可他把秤做了手脚，十斤的瓜只有九斤
- 用手和脚做秤 ~literal
- 秤坏了 ~sense
?1 为什么买第一个人瓜的人越来越少？ | Why did fewer buy from the first?
= 他的秤不准，骗人 | 十斤的瓜只有九斤，没过多久，买他瓜的人就越来越少了
- 他的瓜不甜 ~unsaid
- 他不爱说话 ~mismatch
?1 “宁可多走几步”说明了什么？ | What does "would rather walk a few more steps" show?
= 大家信任第二个卖瓜的人 | 大家都说他实在，宁可多走几步，也要去他那里买
- 大家喜欢走路 ~literal
- 第二个人的瓜最便宜 ~unsaid
?2 “实在”带有什么感情色彩？ | What colour has 实在?
≈ 褒义 | 大家都说他实在
% 在“大家都说他实在”里，“实在”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “大家都说他实在”, “实在” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
?2 “做了手脚”带有什么感情色彩？ | What colour has 做了手脚?
≈ 贬义 | 可他把秤做了手脚
% 在“可他把秤做了手脚”里，“做了手脚”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “可他把秤做了手脚”, “做了手脚” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “切开”带有什么感情色彩？ | What colour has 切开?
≈ 中性 | 每个瓜都切开一个小口给人看
% 在“每个瓜都切开一个小口给人看”里，“切开”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “每个瓜都切开一个小口给人看”, “切开” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative

# 秋天的稻田
秋天到了，田野里的稻子熟了。金黄的稻穗重重地低着头，风一吹，稻田就像一片金色的海洋，一起一伏。农民伯伯拿着刀，弯着腰割稻子，脸上的汗水一滴一滴往下掉，可他们笑得合不拢嘴。几只麻雀偷偷飞下来，想偷吃稻谷，被稻草人吓得一下子飞走了。
?1 “重重地低着头”说明了什么？ | What does "heavy and bowing" show?
= 稻穗结满了稻谷，很重 | 金黄的稻穗重重地低着头
- 稻子很难过 ~literal
- 稻子长得很矮 ~sense
?1 “笑得合不拢嘴”说明农民伯伯心情怎样？ | What does an unclosing grin show?
= 丰收了，非常高兴 | 可他们笑得合不拢嘴 | 田野里的稻子熟了
- 嘴巴累了 ~literal
- 很辛苦，很难过 ~opposite
?1 麻雀为什么飞走了？ | Why did the sparrows fly off?
= 被稻草人吓走了 | 被稻草人吓得一下子飞走了
- 吃饱了 ~unsaid
- 被农民赶走了 ~unsaid
?2 “偷吃”带有什么感情色彩？ | What colour has 偷吃?
≈ 贬义 | 想偷吃稻谷
% 在“想偷吃稻谷”里，“偷吃”是批评、厌恶的说法，用它的人对所说的人或事是否定的，所以带有贬义色彩。 | In “想偷吃稻谷”, “偷吃” is a word of blame and dislike: whoever uses it disapproves, so it is derogatory.
- 褒义 ~praise
- 中性 ~neutral
?2 “割”带有什么感情色彩？ | What colour has 割?
≈ 中性 | 弯着腰割稻子
% 在“弯着腰割稻子”里，“割”只是说出一件事，既不夸，也不贬，所以是中性的。 | In “弯着腰割稻子”, “割” only states a fact, neither praising nor blaming, so it is neutral.
- 褒义 ~praise
- 贬义 ~pejorative
?2 “金色的海洋”带有什么感情色彩？ | What colour has 金色的海洋?
≈ 褒义 | 稻田就像一片金色的海洋
% 在“稻田就像一片金色的海洋”里，“金色的海洋”是称赞、喜爱的说法，用它的人对所说的人或事是肯定的，所以带有褒义色彩。 | In “稻田就像一片金色的海洋”, “金色的海洋” is a word of praise and liking: whoever uses it approves, so it is commendatory.
- 贬义 ~pejorative
- 中性 ~neutral
`;

/** STRUCTURE_5 are the passages of reading-5-structure: the order in which they are told, and their ways of writing. */
export const STRUCTURE_5 = `
# 游植物园
早上八点，我们来到了植物园的大门口。一进门，是一片开阔的草坪，草坪中间有一个圆形的喷泉。往左走，是热带植物馆，里面又闷又热，高大的椰子树一直顶到屋顶。从热带植物馆出来，往北走，就到了荷花池，粉红的荷花开得正好。荷花池的东边，是一片竹林，风一吹，沙沙作响。太阳快落山了，我们才依依不舍地离开。植物园真是一个绿色的宝库！
?1 文章主要是按什么顺序写游植物园的？ | In what order is the visit told?
≈ 按游览的地点变换 | 从热带植物馆出来，往北走，就到了荷花池 | 一进门 | 往左走 | 荷花池的东边
- 按春夏秋冬的季节 ~wrongorder
- 先写结果再写经过 ~wrongorder
?1 下面哪组词最能看出文章的顺序？ | Which words mark the order best?
= 一进门、往左走、往北走、东边 | 一进门 | 往左走 | 往北走 | 荷花池的东边
- 粉红、高大、沙沙、绿油油、亮晶晶、软软的 ~sense
- 早上、快落山 ~part
?1 作者游览的第三个地方是哪里？ | What is the third place visited?
= 荷花池 | 往北走，就到了荷花池
- 竹林 ~figure
- 热带植物馆 ~figure
?2 “植物园真是一个绿色的宝库！”用的是什么表达方法？ | What way of writing is the last sentence?
≈ 抒情 | 植物园真是一个绿色的宝库！
% “植物园真是一个绿色的宝库！”直接说出了作者心里的感情，这种表达方法叫抒情。 | “植物园真是一个绿色的宝库！” speaks the writer's feeling outright: that way of writing is expressing feeling.
- 说明 ~notnarrate
- 叙述经过 ~notnarrate
?2 “里面又闷又热，高大的椰子树一直顶到屋顶”，用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 高大的椰子树一直顶到屋顶
% “高大的椰子树一直顶到屋顶”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “高大的椰子树一直顶到屋顶” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 文章结尾一句和全文是什么关系？ | What does the last sentence do for the whole?
≈ 总结全文，抒发感受 | 植物园真是一个绿色的宝库 | 太阳快落山了，我们才依依不舍地离开
- 开始写一个新的地方 ~sense
- 和全文没有关系 ~sense

# 学做蛋炒饭
星期天，我决定学做蛋炒饭。先把两个鸡蛋打进碗里，用筷子搅匀。接着，在锅里倒油，等油热了，把蛋液倒进去，“滋啦”一声，金黄的鸡蛋一下子鼓了起来。然后，把米饭倒进锅里，用铲子压散，和鸡蛋一起翻炒。最后，撒上一点盐和葱花，一盘香喷喷的蛋炒饭就做好了。妈妈尝了一口，说：“不错！”我心里比吃了蜜还甜。
?1 文章是按什么顺序写做蛋炒饭的？ | In what order is the cooking told?
≈ 按做事的先后 | 先把两个鸡蛋打进碗里 | 接着，在锅里倒油 | 然后，把米饭倒进锅里 | 最后，撒上一点盐和葱花
- 按地点的变换 ~wrongorder
- 按从整体到部分 ~wrongorder
?1 哪组词表示了做事的先后？ | Which words mark the steps?
= 先、接着、然后、最后 | 先把两个鸡蛋打进碗里 | 接着，在锅里倒油 | 然后，把米饭倒进锅里 | 最后，撒上一点盐和葱花
- 金黄、香喷喷、亮晶晶 ~sense
- 星期天、不错 ~sense
?1 倒进米饭之前，要做的一步是什么？ | What step comes before the rice?
= 把蛋液倒进热油里炒 | 把蛋液倒进去 | 然后，把米饭倒进锅里
- 先撒上盐和葱花再翻炒 ~wrongorder
- 请妈妈尝一尝 ~wrongorder
?2 “‘滋啦’一声，金黄的鸡蛋一下子鼓了起来”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 金黄的鸡蛋一下子鼓了起来
% “金黄的鸡蛋一下子鼓了起来”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “金黄的鸡蛋一下子鼓了起来” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “我心里比吃了蜜还甜”表达了什么？ | What does the last sentence express?
≈ 得到妈妈称赞后的高兴 | 我心里比吃了蜜还甜 | 妈妈尝了一口，说：“不错！”
- 蛋炒饭里放了很多蜂蜜，特别甜 ~literal
- 我不喜欢蛋炒饭 ~opposite
?2 写妈妈尝了一口说“不错”，在文中有什么作用？ | What does Mother's “not bad” do?
≈ 写出做饭的结果，引出我的心情 | 妈妈尝了一口，说：“不错！” | 一盘香喷喷的蛋炒饭就做好了 | 我心里比吃了蜜还甜
- 说明妈妈不会做饭 ~unsaid
- 开始写做蛋炒饭的第一步，准备材料 ~wrongorder

# 那次迷路
现在想起来，我还会出一身冷汗。那是我七岁的时候，跟着妈妈去逛庙会。
庙会上人山人海，我被一个吹糖人的摊子吸引住了，等我回过神来，妈妈不见了。我急得大哭，到处乱跑。一位卖气球的阿姨把我拉到一边，问清了妈妈的电话，帮我打了过去。半个小时后，妈妈满头大汗地跑来，一把抱住了我。
从那以后，出门在外，我都会记住家人的电话，也会紧紧跟着大人。
?1 文章第一句写的是什么时候的感受？ | When is the feeling of the first sentence felt?
= 现在回想起来的感受 | 现在想起来，我还会出一身冷汗 | 那是我七岁的时候
- 七岁那年在庙会上的感受 ~wrongorder
- 妈妈找到我时的感受 ~wrongorder
?1 文章先写现在的感受，再回忆过去的事，这是什么顺序？ | What order is a present feeling, then the past?
≈ 倒叙 | 那是我七岁的时候 | 现在想起来，我还会出一身冷汗
% 文章第一句写“现在想起来”，是现在的感受；第二句“那是我七岁的时候”，才回到过去，从头讲那件事。先写结果或现在，再回头讲过去发生的事，这种顺序叫倒叙。 | The first sentence, “even now, thinking of it”, is the present; only the second, “I was seven then”, goes back and tells the event from its start. Telling the present or the outcome first and then going back is called a flashback.
- 按地点的变换 ~wrongorder
- 按事物的几个方面 ~wrongorder
?1 我是怎样和妈妈走散的？ | How did I lose Mother?
= 被吹糖人的摊子吸引住了 | 我被一个吹糖人的摊子吸引住了
- 妈妈去买气球了，让我站在原地等她 ~unsaid
- 我去找朋友了 ~unsaid
?2 “妈妈满头大汗地跑来，一把抱住了我”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写人物的动作和样子 | 妈妈满头大汗地跑来，一把抱住了我
% “妈妈满头大汗地跑来，一把抱住了我”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。它描写的是人物的动作和样子。 | “妈妈满头大汗地跑来，一把抱住了我” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description. What it describes: “人物的动作和样子”.
- 议论，发表自己的看法 ~notargue
- 说明 ~notnarrate
?2 最后一段在文中有什么作用？ | What does the last paragraph do?
≈ 写出这件事给我的教训 | 我都会记住家人的电话 | 从那以后，出门在外 | 也会紧紧跟着大人
- 接着往下写庙会上发生的事 ~sense
- 介绍庙会的样子 ~sense
?2 开头写“还会出一身冷汗”，有什么作用？ | What does the opening sweat do?
≈ 写出那次迷路有多可怕，引起读者的兴趣 | 我还会出一身冷汗 | 我急得大哭，到处乱跑
- 说明那天天气很热，我在庙会上走来走去出了一身汗 ~literal
- 说明我生病了 ~unsaid

# 秋天的果园
秋天的果园是一幅美丽的画。苹果树上挂满了红彤彤的苹果，像一个个小灯笼。梨树上的梨黄澄澄的，压弯了枝头。葡萄架下，一串串紫葡萄像一串串珍珠。果农们一边摘果子，一边说说笑笑。秋天的果园，到处都是丰收的喜悦。
?1 这段话是怎样组织的？ | How is the passage built?
≈ 先总写，再分写，最后总结 | 秋天的果园，到处都是丰收的喜悦 | 秋天的果园是一幅美丽的画 | 苹果树上挂满了红彤彤的苹果 | 梨树上的梨黄澄澄的
% 第一句“秋天的果园是一幅美丽的画”，是总的说；中间几句分别写苹果、梨、葡萄和果农，是分开写；最后一句“到处都是丰收的喜悦”，又总起来说。所以是先总写，再分写，最后总结。 | The first sentence, “the orchard in autumn is a lovely picture”, speaks of the whole; the middle ones take apples, pears, grapes and the growers one at a time; the last, “joy of harvest everywhere”, sums up again. So: whole, then parts, then a summing up.
- 按时间的先后顺序一件一件地写 ~wrongorder
- 按事情的发展写 ~wrongorder
?1 第一句话在文中有什么作用？ | What does the first sentence do?
≈ 总起全段 | 秋天的果园是一幅美丽的画 | 苹果树上挂满了红彤彤的苹果
- 写苹果的样子 ~narrow
- 写果农在劳动 ~narrow
?1 作者写了哪几种果子？ | Which fruits are told?
= 苹果、梨、葡萄 | 苹果树上挂满了红彤彤的苹果 | 梨树上的梨黄澄澄的 | 葡萄架下，一串串紫葡萄像一串串珍珠
- 苹果、桃子、橘子 ~changed
- 只有苹果 ~part
?2 “苹果树上挂满了红彤彤的苹果，像一个个小灯笼”用的是什么表达方法？ | What way of writing is this?
≈ 描写 | 像一个个小灯笼
% “像一个个小灯笼”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “像一个个小灯笼” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 叙述 ~notnarrate
- 议论 ~notargue
?2 写果农“说说笑笑”，有什么作用？ | What do the laughing growers add?
≈ 由景写到人，写出丰收的喜悦 | 果农们一边摘果子，一边说说笑笑 | 秋天的果园，到处都是丰收的喜悦
- 说明果农只顾说笑，不认真劳动 ~opposite
- 介绍果农的名字 ~unsaid
?2 “压弯了枝头”写出了什么？ | What does “bending the branches” show?
≈ 梨结得又多又大 | 压弯了枝头 | 梨树上的梨黄澄澄的
- 梨树生病了，枝头垂下来 ~unsaid
- 风很大 ~unsaid

# 等车
公交车站的长椅上坐着一位老奶奶，她怀里抱着一个布包，眼睛一直望着路的那头。车来了一辆，又走了一辆，她都没有上。太阳慢慢偏西，她还在那里坐着。我忍不住走过去问她。原来，她是在等放学的孙子，孙子每天都坐这路车回来。正说着，一辆车停下了，一个背书包的男孩跳下来，喊了一声“奶奶”。老奶奶站起来，脸上的皱纹一下子都舒展开了。我想，世上最长的等待，大概就是亲人的等待吧。
?1 这段话主要是按什么顺序写的？ | In what order is it told?
≈ 按事情的发展 | 正说着，一辆车停下了 | 车来了一辆，又走了一辆 | 太阳慢慢偏西 | 我忍不住走过去问她
- 按地点的变换 ~wrongorder
- 按从整体到部分 ~wrongorder
?1 老奶奶为什么一直不上车？ | Why does Granny take no bus?
= 她在等放学的孙子 | 她是在等放学的孙子 | 车来了一辆，又走了一辆，她都没有上
- 她没有带钱，坐不了车 ~unsaid
- 车上人太多了 ~unsaid
?1 “太阳慢慢偏西”说明了什么？ | What does the sun sinking show?
≈ 老奶奶等了很久 | 太阳慢慢偏西，她还在那里坐着 | 车来了一辆，又走了一辆
- 天气变冷了 ~unsaid
- 老奶奶要回家了 ~opposite
?2 “脸上的皱纹一下子都舒展开了”用的是什么表达方法？ | What way of writing is this?
≈ 描写人物的神态 | 脸上的皱纹一下子都舒展开了
% “脸上的皱纹一下子都舒展开了”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。它描写的是人物的神态。 | “脸上的皱纹一下子都舒展开了” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description. What it describes: “人物的神态”.
- 议论，说出自己的看法 ~notargue
- 抒情 ~notlyric
?2 最后一句用的是什么表达方法？ | What way of writing is the last sentence?
≈ 议论和抒情 | 世上最长的等待，大概就是亲人的等待吧 | 我想
% 最后一句以“我想”开头，说出“我”对这件事的看法：世上最长的等待是亲人的等待，这是议论；这句话又带着“我”被打动的感情，所以也是抒情。 | The last sentence begins “I think” and gives my view of what happened, that the longest wait is a family's: that is comment; and it carries how I was moved: that is feeling. So it is both.
- 描写，写人物的样子 ~notdescribe
- 叙述 ~notnarrate
?2 “车来了一辆，又走了一辆，她都没有上”，有什么作用？ | What does the coming and going of buses do?
≈ 写出老奶奶等得久，引起“我”的好奇 | 我忍不住走过去问她 | 车来了一辆，又走了一辆，她都没有上 | 太阳慢慢偏西
- 说明这个车站的车很少，要等很久才来一辆 ~opposite
- 说明老奶奶不会坐车 ~unsaid

# 我的书桌
我的书桌靠着窗户，是爸爸亲手做的。桌面上，左边放着一个笔筒，里面插满了各种颜色的笔；右边是一盏小台灯，晚上我就在它的光下写作业。桌子中间铺着一块玻璃，玻璃下面压着我的课程表和几张照片。抽屉里放着我的宝贝：一个旧口琴和一叠明信片。这张书桌陪了我五年，我爱它。
?1 作者介绍书桌上的东西，是按什么顺序写的？ | In what order are the things on the desk told?
= 按左、右、中间的位置 | 左边放着一个笔筒 | 右边是一盏小台灯 | 桌子中间铺着一块玻璃
- 按时间的先后，一件一件写 ~wrongorder
- 按事情的发展 ~wrongorder
?1 玻璃下面压着什么？ | What lies under the glass?
= 课程表和几张照片 | 玻璃下面压着我的课程表和几张照片
- 旧口琴和明信片 ~other
- 笔筒、台灯和一个旧闹钟 ~other
?1 这张书桌是谁做的？ | Who made the desk?
= 爸爸 | 是爸爸亲手做的
- 爷爷 ~changed
- 我自己 ~changed
?2 最后一句“这张书桌陪了我五年，我爱它”用的是什么表达方法？ | What way of writing is the last sentence?
≈ 抒情 | 这张书桌陪了我五年，我爱它
% “这张书桌陪了我五年，我爱它”直接说出了作者心里的感情，这种表达方法叫抒情。 | “这张书桌陪了我五年，我爱它” speaks the writer's feeling outright: that way of writing is expressing feeling.
- 描写 ~notdescribe
- 议论 ~notargue
?2 “里面插满了各种颜色的笔”用的是什么表达方法？ | What way of writing is this?
≈ 描写 | 里面插满了各种颜色的笔
% “里面插满了各种颜色的笔”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “里面插满了各种颜色的笔” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 抒情 ~notlyric
- 议论 ~notargue
?2 开头写书桌“是爸爸亲手做的”，和结尾的“我爱它”有什么联系？ | How does “made by Father” tie to “I love it”?
≈ 书桌是爸爸亲手做的，所以我格外珍爱 | 是爸爸亲手做的 | 这张书桌陪了我五年，我爱它
- 没有联系 ~sense
- 说明爸爸是一个木匠，很会做书桌、椅子和各种家具 ~unsaid

# 一天的大海
清晨，大海是安静的，淡淡的雾笼罩着海面，几只海鸥在雾里飞来飞去。中午，太阳高高地挂在天上，海水蓝得发亮，浪花一层一层地涌上沙滩。傍晚，夕阳把海面染成了金红色，渔船一只只地回来了。夜里，海风轻轻地吹，海浪哗哗地唱着歌，好像在哄人们入睡。
?1 这段话是按什么顺序写大海的？ | In what order is the sea told?
= 按一天中时间的先后 | 清晨，大海是安静的 | 中午，太阳高高地挂在天上 | 傍晚，夕阳把海面染成了金红色 | 夜里，海风轻轻地吹
- 按地点的变换，从海边写到海上 ~wrongorder
- 先总写，后分写 ~wrongorder
?1 哪组词表示了时间的变化？ | Which words mark the times?
= 清晨、中午、傍晚、夜里 | 清晨 | 中午 | 傍晚 | 夜里
- 淡淡、蓝蓝、金红、亮闪闪 ~sense
- 海鸥、渔船、海风 ~sense
?1 傍晚的大海是什么样子的？ | What is the sea like at dusk?
= 海面被夕阳染成金红色，渔船回来了 | 傍晚，夕阳把海面染成了金红色 | 渔船一只只地回来了
- 雾笼罩着海面，白茫茫的一片，什么都看不清楚 ~other
- 海水蓝得发亮 ~other
?2 “海浪哗哗地唱着歌，好像在哄人们入睡”用了什么表达方法？ | What way of writing is this?
≈ 描写，把海浪当作人来写 | 海浪哗哗地唱着歌，好像在哄人们入睡
% “海浪哗哗地唱着歌，好像在哄人们入睡”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。这句话还把海浪当作人来写。 | “海浪哗哗地唱着歌，好像在哄人们入睡” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description. It also: “把海浪当作人来写”.
- 议论，说出自己对大海的看法 ~notargue
- 叙述事情经过 ~notnarrate
?2 这段话主要用了哪种表达方法？ | What way of writing is used most?
≈ 描写 | 海水蓝得发亮 | 淡淡的雾笼罩着海面 | 夕阳把海面染成了金红色 | 海浪哗哗地唱着歌
% 四句话写的都是大海在不同时候的样子：雾、海鸥、蓝得发亮的海水、金红色的海面、唱歌的海浪，一句一句都在把看到听到的写出来，没有讲道理，也很少直接说心情，所以主要用的是描写。 | All four sentences show the sea at different hours: the mist, the gulls, the shining blue, the red-gold surface, the singing waves. Each sets down what is seen and heard, with no argument and hardly a word of feeling, so the passage is mainly description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 写清晨时提到海鸥在雾里飞，有什么作用？ | What do the gulls in the mist add?
≈ 静中有动，写出清晨大海的宁静 | 几只海鸥在雾里飞来飞去 | 清晨，大海是安静的
- 说明清晨的海上很热闹，到处都是海鸥 ~opposite
- 介绍海鸥吃什么 ~unsaid

# 失败也是一种收获
上学期的作文比赛，我没有得奖。拿到退回来的作文，我看到老师在后面写着：“写得太空了，没有一件具体的事。”我很难过，一个人坐了很久。
后来，我把这句评语抄在本子上，每次写作文都想一想：我写的事具体吗？这学期，我的作文第一次被老师当作范文读给全班听。
我明白了：失败并不可怕，只要找到原因，失败也是一种收获。
?1 文章是按什么顺序写的？ | In what order is it told?
≈ 按事情的发展，先写失败，再写改进，最后写体会 | 我明白了 | 上学期的作文比赛，我没有得奖 | 我把这句评语抄在本子上 | 我的作文第一次被老师当作范文读给全班听
- 按地点的变换 ~wrongorder
- 先写体会，再写失败，最后写参加比赛的经过和得奖的结果 ~wrongorder
?1 老师说我的作文有什么问题？ | What did the teacher fault?
= 写得太空，没有具体的事 | 写得太空了，没有一件具体的事
- 字写得不好，太潦草了，老师看不清 ~unsaid
- 写得太长了 ~unsaid
?1 我是怎样改进的？ | How did I improve?
= 把评语抄下来，每次写作文都想一想 | 我把这句评语抄在本子上 | 每次写作文都想一想
- 请别人帮我写，自己再照着抄一遍交上去 ~unsaid
- 不再参加比赛 ~unsaid
?2 最后一段用的是什么表达方法？ | What way of writing is the last paragraph?
≈ 议论 | 失败并不可怕，只要找到原因，失败也是一种收获
% “失败并不可怕，只要找到原因，失败也是一种收获”说出了作者对事情的看法和道理，这种表达方法叫议论。 | “失败并不可怕，只要找到原因，失败也是一种收获” gives the writer's view and the lesson drawn: that way of writing is argument.
- 描写 ~notdescribe
- 叙述 ~notnarrate
?2 题目“失败也是一种收获”和最后一句有什么关系？ | How is the title tied to the last sentence?
≈ 首尾呼应，点明中心 | 我明白了：失败并不可怕，只要找到原因，失败也是一种收获
% 题目是“失败也是一种收获”，最后一句又写“失败也是一种收获”，结尾回到了题目，前后照应，这是首尾呼应；这句话又是作者从这件事里明白的道理，点明了文章的中心。 | The title is “failure is a gain too”, and the last sentence says it again: the ending returns to the title, the two answering each other. That sentence is also what the writer learned from the event, so it states the centre of the piece.
- 毫无关系 ~sense
- 最后一句写了一件新的事 ~sense
?2 “我很难过，一个人坐了很久”用的是什么表达方法？ | What way of writing is this?
≈ 叙述，写出当时的心情 | 我很难过，一个人坐了很久
% “我很难过，一个人坐了很久”交代了发生了什么事，这种表达方法叫叙述。这句话还写出当时的心情。 | “我很难过，一个人坐了很久” tells what happened: that way of writing is narration. It also: “写出当时的心情”.
- 议论，说出自己的道理 ~notargue
- 说明 ~sense

# 爷爷的老照片
爷爷有一张老照片，照片上是一个穿军装的年轻人，站在一座大桥前，笑得很灿烂。我问爷爷：“这是谁？”爷爷笑着说：“这是我呀。”
接着，爷爷给我讲起了那座大桥的故事。那时候，他和战友们在江边修桥，冬天江风刺骨，他们的手冻裂了，缠上布条接着干。整整三年，大桥终于修好了。那天，他们在桥前拍了这张照片。
现在，那座大桥还在，每天有成千上万的车从桥上开过。爷爷说，每次看到它，就像看到了自己的青春。
?1 文章是怎样一步步写下来的？ | How does the text unfold?
≈ 从一张照片写起，引出修桥的往事，再回到现在 | 现在，那座大桥还在 | 爷爷有一张老照片 | 爷爷给我讲起了那座大桥的故事
- 按一年四季写 ~wrongorder
- 按桥的各个部分，从桥头写到桥中间，再一直写到桥尾 ~wrongorder
?1 爷爷他们修桥用了多长时间？ | How long did the bridge take?
= 整整三年 | 整整三年，大桥终于修好了
- 一个冬天 ~changed
- 三个月 ~changed
?1 第二段主要写了什么？ | What does the second paragraph tell?
≈ 爷爷和战友们艰苦修桥的往事 | 爷爷给我讲起了那座大桥的故事 | 他们的手冻裂了，缠上布条接着干 | 整整三年，大桥终于修好了
- 照片上的人是谁 ~elsewhere
- 现在的大桥是什么样子，有多长多宽 ~elsewhere
?2 “他们的手冻裂了，缠上布条接着干”用的是什么表达方法？ | What way of writing is this?
≈ 描写人物的动作 | 缠上布条接着干
% “缠上布条接着干”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。它描写的是人物的动作。 | “缠上布条接着干” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description. What it describes: “人物的动作”.
- 议论，说出对修桥的看法 ~notargue
- 抒情 ~notlyric
?2 “每次看到它，就像看到了自己的青春”表达了爷爷怎样的感情？ | What feeling is in “like seeing my youth”?
≈ 对那段岁月的怀念和自豪 | 就像看到了自己的青春 | 每天有成千上万的车从桥上开过
- 后悔当年去修桥，太辛苦了 ~mismatch
- 讨厌那座桥 ~mismatch
?2 开头写照片上的人“笑得很灿烂”，有什么作用？ | What does the bright smile do?
≈ 引出下文，也写出修好大桥的喜悦 | 笑得很灿烂 | 爷爷给我讲起了那座大桥的故事 | 大桥终于修好了
- 说明爷爷很喜欢拍照，常常对着镜头笑 ~unsaid
- 说明照片很新 ~unsaid

# 小区的早晨
天刚亮，小区就醒了。花坛边，几位老人在打太极拳，动作慢慢的，像在水里游。篮球场上，几个年轻人在跑步，脚步声“咚咚”地响。门口的早点铺冒着热气，油条在锅里翻滚着，香味飘得老远。背着书包的孩子们三三两两地走出来，跟门卫爷爷说一声“早上好”。小区的早晨，热闹又温暖。
?1 这段话写小区的早晨，是按什么顺序写的？ | In what order is the morning told?
≈ 按地点的变换，一处一处地写 | 篮球场上，几个年轻人在跑步 | 花坛边 | 门口的早点铺冒着热气
- 按时间从早到晚 ~wrongorder
- 按事情的起因、经过和结果一步一步地写 ~wrongorder
?1 这段话写了小区里哪几处地方？ | Which places are told?
= 花坛边、篮球场、门口的早点铺 | 花坛边 | 篮球场上 | 门口的早点铺冒着热气
- 学校、公园、商店和菜市场，还有一家电影院 ~never
- 只有篮球场 ~part
?1 最后一句在这段话中起什么作用？ | What does the last sentence do?
≈ 总结全段 | 小区的早晨，热闹又温暖 | 天刚亮，小区就醒了
- 开始写一个新地方 ~sense
- 写孩子们上学 ~narrow
?2 “动作慢慢的，像在水里游”用的是什么表达方法？ | What way of writing is this?
≈ 描写 | 动作慢慢的，像在水里游
% “动作慢慢的，像在水里游”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “动作慢慢的，像在水里游” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 这段话把老人、年轻人、孩子都写进来，这种写法叫什么？ | What is it to set several groups in one scene?
≈ 点面结合，写出整个小区的热闹 | 背着书包的孩子们三三两两地走出来 | 几位老人在打太极拳 | 几个年轻人在跑步 | 小区的早晨，热闹又温暖
- 只写一个人 ~sense
- 先写结果再写原因，最后再写经过 ~wrongorder
?2 “油条在锅里翻滚着，香味飘得老远”调动了哪些感觉？ | Which senses does this call on?
≈ 看到的和闻到的 | 香味飘得老远 | 门口的早点铺冒着热气，油条在锅里翻滚着
- 听到的和摸到的 ~unsaid
- 只有看到的 ~part

# 我们的校园
我们的校园很美。走进大门，是一条长长的路，路两边种着高高的大树，夏天走在下面，一点也不热。路的尽头是教学楼，一共有五层，红色的墙，白色的窗，看起来很漂亮。教学楼后面是大操场，下课的时候，同学们在这里跑步、跳绳、踢球，热闹极了。操场的西边，是一个小花园，里面开满了花。我爱我们美丽的校园！
?1 文章是按什么顺序介绍校园的？ | In what order is the school shown?
≈ 按地点的变换 | 走进大门 | 路的尽头是教学楼 | 教学楼后面是大操场 | 操场的西边
- 按时间的先后 ~wrongorder
- 按事情的发展 ~wrongorder
?1 第一句“我们的校园很美”和后面的内容是什么关系？ | How does the first sentence relate to the rest?
≈ 先总的说，后面再分开写 | 我们的校园很美 | 走进大门，是一条长长的路
- 后面写的是另外一件事 ~sense
- 第一句只写了大门 ~narrow
?1 作者介绍的第三个地方是哪里？ | What is the third place?
= 大操场 | 教学楼后面是大操场
- 小花园 ~figure
- 教学楼 ~figure
?2 “红色的墙，白色的窗”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 红色的墙，白色的窗
% “红色的墙，白色的窗”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “红色的墙，白色的窗” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “我爱我们美丽的校园！”用的是什么表达方法？ | What way of writing is this sentence?
≈ 抒情 | 我爱我们美丽的校园！
% “我爱我们美丽的校园！”直接说出了作者心里的感情，这种表达方法叫抒情。 | “我爱我们美丽的校园！” speaks the writer's feeling outright: that way of writing is expressing feeling.
- 描写 ~notdescribe
- 议论 ~notargue
?2 最后一句和开头一句有什么关系？ | How does the last sentence answer the first?
≈ 首尾呼应，都写校园美 | 我们的校园很美 | 我爱我们美丽的校园
- 两句话说的意思相反 ~sense
- 最后一句开始写新的地方 ~sense

# 一次拔河比赛
下午第二节课，我们五年级举行了拔河比赛。比赛开始前，老师说：“只要大家一条心，就一定能赢！”哨声一响，两边的同学都用力往后拉，绳子中间的红布一会儿往左，一会儿往右。我咬紧牙，脸都憋红了。场外的同学大声喊：“加油！加油！”最后，我们班终于赢了。大家抱在一起，又叫又跳。我明白了，一个人的力气小，大家的力气合在一起就大了。
?1 文章是按什么顺序写拔河比赛的？ | In what order is the tug-of-war told?
≈ 按事情的先后：比赛前、比赛中、比赛后 | 比赛开始前 | 哨声一响 | 最后，我们班终于赢了
- 按地点的变换 ~wrongorder
- 先写结果，再写经过 ~wrongorder
?1 下面哪组词最能看出事情的先后？ | Which words best mark the sequence?
= 比赛开始前、哨声一响、最后 | 比赛开始前 | 哨声一响 | 最后，我们班终于赢了
- 往左、往右 ~sense
- 加油、加油 ~sense
?1 比赛的结果怎样？ | How did it end?
= 我们班赢了 | 最后，我们班终于赢了
- 我们班输了 ~changed
- 两个班打平了 ~unsaid
?2 “我咬紧牙，脸都憋红了”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 我咬紧牙，脸都憋红了
% “我咬紧牙，脸都憋红了”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “我咬紧牙，脸都憋红了” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “一个人的力气小，大家的力气合在一起就大了”用的是什么表达方法？ | What way of writing is this sentence?
≈ 议论 | 一个人的力气小，大家的力气合在一起就大了
% “一个人的力气小，大家的力气合在一起就大了”说出了作者对事情的看法和道理，这种表达方法叫议论。 | “一个人的力气小，大家的力气合在一起就大了” states the writer's view and the lesson drawn: that way of writing is argument.
- 描写 ~notdescribe
- 叙述经过 ~notnarrate
?2 开头写老师的话，和结尾有什么关系？ | How does the teacher's remark tie to the end?
≈ 前后照应，比赛的结果说明了老师的话 | 只要大家一条心，就一定能赢 | 大家的力气合在一起就大了
- 老师的话和比赛没有关系 ~sense
- 结尾说老师说错了 ~sense

# 家乡的小河
我的家乡有一条小河。春天，河边的柳树发芽了，长长的柳枝垂到水面上，小鱼在水里游来游去。夏天，孩子们在河里游泳、捉虾，笑声传得很远。秋天，河水变得很清，可以看见水底的小石子。冬天，河面结了冰，我们在冰上滑来滑去。一年四季，小河都那么美。我爱家乡的小河。
?1 文章是按什么顺序写小河的？ | In what order is the river shown?
≈ 按季节的变换 | 春天 | 夏天，孩子们在河里游泳 | 秋天，河水变得很清 | 冬天，河面结了冰
- 按地点的变换 ~wrongorder
- 按事情的发展 ~wrongorder
?1 “一年四季，小河都那么美”在文中有什么作用？ | What does the sentence on all four seasons do?
≈ 总结前面写的四个季节 | 一年四季，小河都那么美 | 春天 | 冬天，河面结了冰
- 开始写一个新的季节 ~sense
- 只说了冬天的小河 ~narrow
?1 秋天的小河有什么特点？ | What is the river like in autumn?
= 河水很清，能看见水底的小石子 | 秋天，河水变得很清，可以看见水底的小石子
- 河面结了冰 ~elsewhere
- 柳枝垂到水面上 ~elsewhere
?2 “长长的柳枝垂到水面上”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 长长的柳枝垂到水面上
% “长长的柳枝垂到水面上”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “长长的柳枝垂到水面上” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “我爱家乡的小河。”用的是什么表达方法？ | What way of writing is this sentence?
≈ 抒情 | 我爱家乡的小河。
% “我爱家乡的小河。”直接说出了作者心里的感情，这种表达方法叫抒情。 | “我爱家乡的小河。” speaks the writer's feeling outright: that way of writing is expressing feeling.
- 描写 ~notdescribe
- 议论 ~notargue
?2 这篇文章主要用了哪种表达方法？ | What way of writing is used most?
≈ 描写 | 长长的柳枝垂到水面上 | 可以看见水底的小石子 | 河面结了冰
- 议论 ~notargue
- 说明道理 ~notargue

# 那一次我哭了
直到现在，我还记得那一次哭的事。那是二年级的时候，我把妈妈最喜欢的花瓶打碎了。我很害怕，把碎片藏在床底下，说是小猫打碎的。晚上，妈妈找到了碎片，她没有骂我，只是看着我说：“妈妈不在乎花瓶，妈妈在乎的是你说真话。”我一下子哭了出来。从那以后，我再也没有说过谎。
?1 文章开头一句起什么作用？ | What does the opening sentence do?
≈ 先写现在还记得，再回头讲过去的事 | 直到现在，我还记得那一次哭的事 | 那是二年级的时候
- 写的是现在发生的事 ~sense
- 和下文没有关系 ~sense
?1 “我”为什么哭了？ | Why did "I" cry?
≈ 妈妈没有骂“我”，“我”为自己说谎感到难过 | 她没有骂我 | 妈妈在乎的是你说真话 | 我一下子哭了出来
- 花瓶打碎了，“我”很心疼 ~unsaid
- 妈妈打了“我” ~unsaid
?1 “我”把碎片藏在哪里？ | Where did "I" hide the pieces?
= 床底下 | 把碎片藏在床底下
- 门后面 ~unsaid
- 书包里 ~unsaid
?2 “我把妈妈最喜欢的花瓶打碎了”用的是什么表达方法？ | What way of writing is this sentence?
≈ 叙述 | 我把妈妈最喜欢的花瓶打碎了
% “我把妈妈最喜欢的花瓶打碎了”交代了发生了什么事，这种表达方法叫叙述。 | “我把妈妈最喜欢的花瓶打碎了” tells what happened: that way of writing is narration.
- 抒情 ~notlyric
- 议论 ~notargue
?2 “她没有骂我，只是看着我说”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 她没有骂我，只是看着我说
% “她没有骂我，只是看着我说”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “她没有骂我，只是看着我说” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 最后一句“从那以后，我再也没有说过谎”有什么作用？ | What does the last sentence do?
≈ 写出这件事对“我”的影响 | 从那以后，我再也没有说过谎 | 妈妈在乎的是你说真话
- 开始写另一件事 ~sense
- 说明妈妈不在乎花瓶 ~unsaid

# 我的好朋友小林
小林是我的好朋友。她个子不高，圆圆的脸上有一双大眼睛。小林学习很认真，上课的时候，她总是坐得直直的，眼睛看着黑板，一句话也不说。小林还很爱帮助别人。有一次我生病了，她每天放学都来我家，给我讲老师上课讲的内容。我觉得，有这样一个朋友，真好！
?1 文章先写了小林的什么，后写了什么？ | What does the text give first, then next?
≈ 先写样子，再写学习认真，最后写爱帮助别人 | 她个子不高，圆圆的脸上有一双大眼睛 | 小林学习很认真 | 小林还很爱帮助别人
- 先写爱帮助别人，后写样子 ~wrongorder
- 只写了小林的样子 ~part
?1 作者用哪件事来说明小林爱帮助别人？ | What instance shows she is helpful?
= “我”生病时，她每天来给“我”讲课 | 有一次我生病了，她每天放学都来我家，给我讲老师上课讲的内容
- 她上课坐得很直 ~elsewhere
- 她有一双大眼睛 ~elsewhere
?1 第一句“小林是我的好朋友”在文中有什么作用？ | What does the first sentence do?
≈ 开门见山，点明要写的人 | 小林是我的好朋友 | 她个子不高
- 写小林学习认真 ~elsewhere
- 写“我”生病了 ~elsewhere
?2 “圆圆的脸上有一双大眼睛”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 圆圆的脸上有一双大眼睛
% “圆圆的脸上有一双大眼睛”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “圆圆的脸上有一双大眼睛” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “有这样一个朋友，真好！”用的是什么表达方法？ | What way of writing is this sentence?
≈ 抒情 | 有这样一个朋友，真好！
% “有这样一个朋友，真好！”直接说出了作者心里的感情，这种表达方法叫抒情。 | “有这样一个朋友，真好！” speaks the writer's feeling outright: that way of writing is expressing feeling.
- 描写 ~notdescribe
- 议论 ~notargue
?2 “她总是坐得直直的，眼睛看着黑板，一句话也不说”是对小林哪方面的描写？ | What does this sentence picture of her?
≈ 描写人物的动作和样子 | 她总是坐得直直的，眼睛看着黑板，一句话也不说
% “坐得直直的”“眼睛看着黑板”写的是小林上课时的动作和样子，具体写出了她学习认真，这是描写。 | Sitting straight and eyes on the board are her actions and bearing in class: a description showing her diligence.
- 议论 ~notargue
- 抒情 ~notlyric

# 一天的天空
早上，太阳从东边升起来，天空变成了红色，一朵朵白云也被染红了。中午，太阳高高地挂在天上，天空蓝得发亮，一点云也没有。傍晚，太阳慢慢地落下去，西边的天空一会儿红，一会儿黄，一会儿紫，美极了。到了晚上，天空黑了下来，星星一颗一颗地亮了，月亮也出来了。
?1 文章是按什么顺序写天空的？ | In what order is the sky shown?
≈ 按一天的时间先后 | 早上，太阳从东边升起来 | 中午，太阳高高地挂在天上 | 傍晚，太阳慢慢地落下去 | 到了晚上
- 按地点的变换 ~wrongorder
- 按一年的季节 ~wrongorder
?1 中午的天空是什么样子？ | What is the noon sky like?
= 蓝得发亮，一点云也没有 | 天空蓝得发亮，一点云也没有
- 一会儿红，一会儿黄 ~elsewhere
- 星星一颗一颗地亮了 ~elsewhere
?1 文中写了几个时候的天空？ | How many times of day are shown?
≈ 四个 | 早上 | 中午 | 傍晚 | 到了晚上
- 三个 ~figure
- 两个 ~figure
?2 “西边的天空一会儿红，一会儿黄，一会儿紫”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 西边的天空一会儿红，一会儿黄，一会儿紫
% “西边的天空一会儿红，一会儿黄，一会儿紫”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “西边的天空一会儿红，一会儿黄，一会儿紫” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 这篇文章主要用了哪种表达方法？ | What way of writing is used most?
≈ 描写 | 天空蓝得发亮 | 星星一颗一颗地亮了 | 一朵朵白云也被染红了
- 议论 ~notargue
- 叙述一件事的经过 ~notnarrate
?2 “美极了”在文中表达了什么？ | What does 美极了 express?
≈ 作者对傍晚天空的喜爱 | 美极了 | 一会儿红，一会儿黄，一会儿紫
- 天空的颜色太多，看不清 ~sense
- 作者不喜欢傍晚 ~sense

# 学包饺子
过年的时候，奶奶教我包饺子。先拿一张饺子皮放在手上，再用筷子把馅放在皮的中间。然后，把皮对折起来，用两只手的大拇指和食指一捏，一个饺子就包好了。我包的第一个饺子，一下锅就破了，馅都跑了出来。奶奶笑着说：“馅不要放太多，边要捏紧。”我又包了一个，这一回没有破。我高兴地想：做什么事都要有耐心。
?1 文章是按什么顺序写包饺子的？ | In what order is the dumpling-making told?
≈ 按做事的先后 | 先拿一张饺子皮放在手上 | 再用筷子把馅放在皮的中间 | 然后，把皮对折起来
- 按地点的变换 ~wrongorder
- 按从整体到部分 ~wrongorder
?1 “我”包的第一个饺子为什么破了？ | Why did the first one burst?
≈ 馅放得太多，边没有捏紧 | 馅不要放太多，边要捏紧 | 一下锅就破了
- 锅里的水太少 ~unsaid
- 饺子皮太厚 ~unsaid
?1 放馅以前要做什么？ | What comes before the filling?
= 拿一张饺子皮放在手上 | 先拿一张饺子皮放在手上，再用筷子把馅放在皮的中间
- 把皮对折起来 ~wrongorder
- 把饺子下锅 ~wrongorder
?2 “做什么事都要有耐心”用的是什么表达方法？ | What way of writing is this sentence?
≈ 议论 | 做什么事都要有耐心
% “做什么事都要有耐心”说出了作者对事情的看法和道理，这种表达方法叫议论。 | “做什么事都要有耐心” states the writer's view and the lesson drawn: that way of writing is argument.
- 描写 ~notdescribe
- 叙述经过 ~notnarrate
?2 “我包的第一个饺子，一下锅就破了”用的是什么表达方法？ | What way of writing is this sentence?
≈ 叙述 | 我包的第一个饺子，一下锅就破了
% “我包的第一个饺子，一下锅就破了”交代了发生了什么事，这种表达方法叫叙述。 | “我包的第一个饺子，一下锅就破了” tells what happened: that way of writing is narration.
- 抒情 ~notlyric
- 议论 ~notargue
?2 写第一个饺子破了，在文中有什么作用？ | What does the burst dumpling add?
≈ 和后面包好的饺子对比，引出最后的道理 | 我包的第一个饺子，一下锅就破了 | 这一回没有破 | 做什么事都要有耐心
- 说明奶奶包得不好 ~unsaid
- 和全文没有关系 ~sense

# 雨中的公交站
放学的时候，下起了大雨。我站在公交站等车，看见一个小男孩没有带伞，站在站牌下，身上淋得湿湿的。一位阿姨走过来，把自己的伞举到小男孩头上，自己的半个身子都在雨里。车来了，阿姨把小男孩送上了车，自己却还站在雨里等下一辆。雨还在下，可我觉得心里暖暖的。
?1 文章是按什么顺序写的？ | In what order is the text told?
≈ 按事情的发展顺序 | 放学的时候，下起了大雨 | 一位阿姨走过来 | 车来了，阿姨把小男孩送上了车
- 按地点的变换 ~wrongorder
- 先写结果，后写经过 ~wrongorder
?1 阿姨为什么还站在雨里？ | Why is the woman still in the rain?
= 她把小男孩送上车，自己等下一辆 | 自己却还站在雨里等下一辆
- 她不想上车 ~unsaid
- 她喜欢淋雨 ~unsaid
?1 文中主要写了谁？ | Who is the text mainly about?
= 给小男孩打伞的阿姨 | 一位阿姨走过来，把自己的伞举到小男孩头上
- 司机 ~unsaid
- “我” ~narrow
?2 “自己的半个身子都在雨里”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 自己的半个身子都在雨里
% “自己的半个身子都在雨里”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “自己的半个身子都在雨里” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “雨还在下，可我觉得心里暖暖的”用的是什么表达方法？ | What way of writing is the last sentence?
≈ 抒情 | 可我觉得心里暖暖的
% “可我觉得心里暖暖的”直接说出了作者心里的感情，这种表达方法叫抒情。 | “可我觉得心里暖暖的” speaks the writer's feeling outright: that way of writing is expressing feeling.
- 描写 ~notdescribe
- 议论 ~notargue
?2 “雨还在下”和“心里暖暖的”放在一起，有什么作用？ | What does setting the rain beside the warmth do?
≈ 外面冷，心里暖，更显出阿姨的好 | 雨还在下，可我觉得心里暖暖的 | 自己的半个身子都在雨里
- 说明雨停了 ~sense
- 说明天气很热 ~sense

# 我家的小菜园
我家的小菜园不大，却种着很多菜。东边是一排西红柿，红红的果子挂在枝上，像一个个小灯笼。西边是黄瓜架，长长的黄瓜从叶子下面垂下来。中间种着白菜，一棵棵又大又绿。爸爸每天早上都去菜园浇水、拔草。我觉得，自己种的菜，吃起来特别香。
?1 文章是按什么顺序介绍菜园的？ | In what order is the garden shown?
≈ 按方位：东边、西边、中间 | 东边是一排西红柿 | 西边是黄瓜架 | 中间种着白菜
- 按时间的先后 ~wrongorder
- 按事情的发展 ~wrongorder
?1 菜园的西边种着什么？ | What grows on the west side?
= 黄瓜 | 西边是黄瓜架
- 西红柿 ~figure
- 白菜 ~figure
?1 第一句在文中有什么作用？ | What does the first sentence do?
≈ 总的说菜园不大却种着很多菜，后面再分开写 | 我家的小菜园不大，却种着很多菜 | 东边是一排西红柿
- 写的是爸爸浇水 ~elsewhere
- 只写了西红柿 ~narrow
?2 “长长的黄瓜从叶子下面垂下来”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 长长的黄瓜从叶子下面垂下来
% “长长的黄瓜从叶子下面垂下来”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “长长的黄瓜从叶子下面垂下来” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “自己种的菜，吃起来特别香”用的是什么表达方法？ | What way of writing is this sentence?
≈ 抒情 | 自己种的菜，吃起来特别香
% “自己种的菜，吃起来特别香”直接说出了作者心里的感情，这种表达方法叫抒情。 | “自己种的菜，吃起来特别香” speaks the writer's feeling outright: that way of writing is expressing feeling.
- 描写 ~notdescribe
- 议论 ~notargue
?2 写爸爸每天浇水、拔草，有什么作用？ | What does Dad's daily work add?
≈ 说明菜长得好是因为有人用心照顾 | 爸爸每天早上都去菜园浇水、拔草 | 一棵棵又大又绿
- 说明爸爸不爱上班 ~unsaid
- 和菜园没有关系 ~sense

# 第一次登台
学校要开文艺会，老师让我上台讲故事。我一听就害怕了，心里像揣着一只小兔子。回家以后，我对着镜子一遍一遍地讲，妈妈当我的观众。到了那天，我走上台，看到下面那么多人，腿都在发抖。可是一开口，我想起了在家里练的样子，就越讲越好了。讲完以后，台下响起了热烈的掌声。我明白了，只要多练，就不用怕。
?1 文章是按什么顺序写的？ | In what order is the text told?
≈ 按事情的先后：上台前、上台时、讲完后 | 回家以后，我对着镜子一遍一遍地讲 | 到了那天，我走上台 | 讲完以后，台下响起了热烈的掌声
- 按地点的变换 ~wrongorder
- 先写讲完，再写练习 ~wrongorder
?1 “我”在家里是怎样准备的？ | How did "I" prepare at home?
= 对着镜子一遍一遍地讲，妈妈当观众 | 我对着镜子一遍一遍地讲，妈妈当我的观众
- 请老师来家里听 ~unsaid
- 一点也没有准备 ~unsaid
?1 “我”后来为什么越讲越好？ | Why did "I" get better as I went?
= 想起了在家里练的样子 | 我想起了在家里练的样子，就越讲越好了
- 台下的人都走了 ~unsaid
- 老师在旁边帮“我” ~unsaid
?2 “心里像揣着一只小兔子”用的是什么表达方法？ | What way of writing is this sentence?
≈ 描写 | 心里像揣着一只小兔子
% “心里像揣着一只小兔子”把看到、听到的样子具体地写了出来，让人像亲眼看见一样，这种表达方法叫描写。 | “心里像揣着一只小兔子” sets down in detail what is seen and heard, as if before our eyes: that way of writing is description.
- 议论 ~notargue
- 抒情 ~notlyric
?2 “只要多练，就不用怕”用的是什么表达方法？ | What way of writing is this sentence?
≈ 议论 | 只要多练，就不用怕
% “只要多练，就不用怕”说出了作者对事情的看法和道理，这种表达方法叫议论。 | “只要多练，就不用怕” states the writer's view and the lesson drawn: that way of writing is argument.
- 描写 ~notdescribe
- 叙述经过 ~notnarrate
?2 写“腿都在发抖”，在文中有什么作用？ | What does trembling legs add?
≈ 写出上台时的紧张，和后面越讲越好形成对比 | 腿都在发抖 | 就越讲越好了
- 说明“我”生病了 ~unsaid
- 说明台上很冷 ~unsaid
`;
