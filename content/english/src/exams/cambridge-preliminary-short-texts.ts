// Cambridge B1 Preliminary Reading Part 1: five short texts, each with three sentences of which one says what the text
// means. Here every item is one text: a notice or a sign, or a message, a post or a short email. The texts are longer
// than those of A2 Key and say more by implication. Every text is written for this course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { type ShortText, shortTextQuestion, solvedShortText } from "./cambridge-key-short-texts.ts";
import { examTopic, solvedChoiceGenerator } from "./kit.ts";

const notices: readonly ShortText[] = [
  [
    "**COLLEGE LIBRARY**\n\nDuring the exam period, the library will stay open until 10 p.m. Group study rooms must be booked at least a day in advance.",
    "Students who want to study together need to plan ahead.",
    ["The library closes earlier than usual during exams.", "Students can book a study room on the day they need it."],
    "*Must be booked at least a day in advance* means you cannot book on the same day, so groups have to plan. The library stays open later, not earlier.",
    "*Must be booked at least a day in advance* 表示不能当天预订，所以小组要提前安排。图书馆是延长开放，不是提早关门。",
  ],
  [
    "**SWIMMING CLUB**\n\nFrom next month, members will need to show their card at reception. Lost cards can be replaced for £5.",
    "Members will have to pay if they need a new card.",
    ["Members must buy a new card next month.", "The club will stop asking for cards next month."],
    "*Lost cards can be replaced for £5* means a new card costs money only if you lose yours; members with a card simply show it.",
    "*Lost cards can be replaced for £5* 表示只有丢了卡才需要花钱补办；有卡的会员出示即可。",
  ],
  [
    "**STATION CAR PARK**\n\nParking is free for up to 30 minutes. After that, you must pay at the machine before returning to your car.",
    "Drivers who stay a short time do not need to pay.",
    ["Drivers must pay when they arrive in the car park.", "The car park is free for the whole morning."],
    "*Free for up to 30 minutes* means a short stay costs nothing, and payment is needed only after that, before you go back to the car.",
    "*Free for up to 30 minutes* 表示短时间停车不收费，超过之后才要在回车前付费。",
  ],
  [
    "**SCIENCE MUSEUM**\n\nThe space gallery is closed for repairs until 1 June. All other galleries are open as normal.",
    "Visitors can still see most of the museum.",
    ["The museum will be closed until June.", "The space gallery has been moved to another building."],
    "Only *the space gallery* is closed, and *all other galleries are open as normal*.",
    "只有太空展厅关闭，*all other galleries are open as normal* 表示其他展厅照常开放。",
  ],
  [
    "**CAMPSITE**\n\nPlease keep noise to a minimum after 10 p.m. Fires are allowed only in the areas marked on the map.",
    "Campers may light fires in certain places.",
    ["Campers must not make any noise during the day.", "Fires are not allowed anywhere on the campsite."],
    "Fires are *allowed only in the areas marked on the map*, which means in some places. The rule about noise is only for late evening.",
    "火 *allowed only in the areas marked on the map*，也就是只能在某些地方生火。关于噪音的规定只在晚上十点以后。",
  ],
  [
    "**GYM**\n\nAll new members must have a free introduction session with a trainer before using the machines on their own.",
    "New members are shown how to use the equipment first.",
    ["New members have to pay for a session with a trainer.", "New members can only use the machines with a trainer."],
    "The session is *free*, and it comes *before using the machines on their own*, so afterwards they can use them alone.",
    "这次课程是免费的，而且是在“独自使用器械之前”，所以之后就可以自己用了。",
  ],
  [
    "**THEATRE**\n\nLate arrivals will be allowed in at a suitable break in the performance. We cannot give refunds for missed parts of the show.",
    "If you are late, you will not get money back for what you miss.",
    ["People who arrive late cannot see the show at all.", "The theatre will start the show again for late arrivals."],
    "Late arrivals can go in *at a suitable break*, but *we cannot give refunds* for the parts they miss.",
    "迟到的观众可以在合适的间歇入场，但错过的部分不能退款。",
  ],
  [
    "**FLAT TO RENT**\n\nTwo bedrooms, close to the university. Suitable for students. No pets. Available from September.",
    "Someone with a dog would not be able to live here.",
    ["Only university students may rent this flat.", "The flat is available now and until September."],
    "*No pets* means animals are not allowed. *Suitable for students* says who it is good for; it does not say only students.",
    "*No pets* 表示不能养宠物。*Suitable for students* 只是说适合学生，并没有说只租给学生。",
  ],
  [
    "**SCHOOL CANTEEN**\n\nFrom Monday, students can pay with their phones. Cash will still be accepted until the end of term.",
    "For a short time, students will be able to pay in two ways.",
    ["Students must pay with their phones from Monday.", "The canteen will stop selling food at the end of term."],
    "From Monday phones can be used, and *cash will still be accepted until the end of term*, so both work for a while.",
    "从星期一起可以用手机支付，而现金在学期结束前仍然可以用，所以一段时间内两种方式都行。",
  ],
  [
    "**CYCLE PATH**\n\nThis path is shared with walkers. Cyclists should ring their bell when coming up behind people.",
    "Cyclists should let walkers know they are near.",
    ["Walkers are not allowed on this path.", "Cyclists must get off their bikes on this path."],
    "*Ring their bell when coming up behind people* warns walkers that a bike is near. The path is *shared*, so both may use it.",
    "*Ring their bell when coming up behind people* 是提醒行人有车靠近。这条路是共用的，行人和骑车人都可以走。",
  ],
  [
    "**ART COMPETITION**\n\nOpen to students aged 12 to 16. Each student may enter one painting only. Closing date: 15 March.",
    "Students cannot send more than one picture.",
    ["Students of all ages can enter the competition.", "The winners will be announced on 15 March."],
    "*Each student may enter one painting only* limits the number, and 15 March is the *closing date*, the last day to enter.",
    "*Each student may enter one painting only* 限制了数量，3 月 15 日是截止日期，即参赛的最后一天。",
  ],
  [
    "**HOTEL RECEPTION**\n\nGuests who wish to leave before breakfast can ask for a packed breakfast the evening before.",
    "Guests leaving early can still have something to eat.",
    ["Breakfast is served earlier for all guests.", "Guests must leave before breakfast on their last day."],
    "A *packed breakfast* is food to take with you, for guests *who wish to leave before breakfast*; it is a choice, not a rule.",
    "*packed breakfast* 是可以带走的早餐，给那些想在早餐前离开的客人；这是可选的，不是规定。",
  ],
  [
    "**BUS COMPANY**\n\nBecause of road works, the number 12 will not stop at the hospital this week. Please use the stop in Park Street.",
    "Passengers going to the hospital need to get off somewhere else.",
    ["The number 12 bus will not run this week.", "The hospital is moving to Park Street."],
    "The bus still runs, but it *will not stop at the hospital*, so passengers should use another stop.",
    "公交车照常运行，只是不在医院停站，乘客要在别的站下车。",
  ],
  [
    "**MUSIC SHOP**\n\nWe buy and sell used instruments. All instruments are checked by our team before they go on sale.",
    "The shop makes sure second-hand instruments work before selling them.",
    ["The shop only sells new instruments.", "Customers must check instruments themselves before buying."],
    "*Used instruments* have had an owner before, and *all instruments are checked by our team* means the shop tests them.",
    "*used instruments* 指二手乐器，*all instruments are checked by our team* 表示由店里的人检查。",
  ],
  [
    "**SPORTS CENTRE**\n\nThe tennis courts will be used for a competition on Saturday. Members wishing to play should book for Sunday.",
    "Members cannot play tennis there for one day.",
    ["Members must enter the competition on Saturday.", "The tennis courts are closed for the whole weekend."],
    "The courts are busy *on Saturday* only, and members can *book for Sunday*.",
    "球场只在星期六被比赛占用，会员可以预订星期天。",
  ],
  [
    "**PHARMACY**\n\nPrescriptions handed in before 2 p.m. will be ready the same day. Those handed in later will be ready the next morning.",
    "How soon you get your medicine depends on when you bring the paper.",
    ["All medicine is ready the next morning.", "The pharmacy closes at 2 p.m."],
    "The time you hand in the prescription decides when it is ready: before 2 p.m. means the same day, later means the next morning.",
    "交处方的时间决定取药时间：下午两点前交当天可取，之后交则第二天早上取。",
  ],
  [
    "**YOUTH CLUB**\n\nWe need volunteers to help at the summer fair. No experience necessary. Speak to Ana in the office.",
    "You can help at the event even if you have never done it before.",
    ["Only people with experience can help at the fair.", "Ana is organising a fair in the office."],
    "*No experience necessary* means anyone can help, and Ana is the person to speak to, not the place of the fair.",
    "*No experience necessary* 表示没有经验也可以帮忙，安娜是要找的联系人，集市不在办公室举办。",
  ],
  [
    "**BOOKSHOP**\n\nIf the book you want is not in stock, we can order it for you. It usually takes three to five days.",
    "The shop can get books that it does not have at the moment.",
    ["The shop only sells books it has in stock.", "Ordered books always arrive the next day."],
    "*Not in stock* means the shop does not have it now, and *we can order it for you* means it can get it in a few days.",
    "*not in stock* 是店里暂时没有，*we can order it for you* 表示可以几天内帮你订到。",
  ],
  [
    "**FITNESS CLASS**\n\nThe evening yoga class is now full. Places are still available in the morning class at 7.30.",
    "People who want to do yoga can still join at another time.",
    ["The yoga class has been cancelled.", "The morning class is also full."],
    "The evening class is *full*, but *places are still available in the morning class*.",
    "晚上的瑜伽课已满，但早上的课还有名额。",
  ],
  [
    "**PARK CAFÉ**\n\nDogs are welcome on our terrace, but only guide dogs are allowed inside.",
    "Most dogs can come to the café if they stay outside.",
    ["No dogs are allowed at the café.", "All dogs may come inside the café."],
    "Dogs are *welcome on our terrace*, the area outside, but *only guide dogs* may go in.",
    "狗可以待在露台上，也就是室外，只有导盲犬可以进入室内。",
  ],
];

const messages: readonly ShortText[] = [
  [
    "Hi Jess, I've got two tickets for the match on Saturday, but my brother has just said he can't come. Do you fancy it? Let me know by tomorrow, or I'll ask someone else. Dan",
    "Dan needs a quick answer from Jess.",
    ["Dan's brother has given Jess his ticket.", "Dan is asking Jess to buy a ticket for the match."],
    "*Let me know by tomorrow, or I'll ask someone else* shows Dan wants an answer soon. The ticket is free to offer because his brother cannot come.",
    "*Let me know by tomorrow, or I'll ask someone else* 说明丹希望尽快得到答复。多出的票是因为他弟弟去不了。",
  ],
  [
    "Mum, I've left my laptop charger at Sophie's. She's bringing it to school tomorrow, so don't worry about buying a new one. Ella",
    "Ella will get her charger back soon.",
    ["Ella needs her mum to buy a new charger.", "Sophie is going to bring Ella's laptop to their house."],
    "Sophie *is bringing it to school tomorrow*, and Ella says *don't worry about buying a new one*.",
    "索菲明天会把它带到学校，埃拉还说“不用费心买新的”。",
  ],
  [
    "To all team members: training this Thursday will start half an hour later than usual because the pitch is being used for a school event. Please arrive at 6.30.",
    "The team will train at a different time this week.",
    ["Training is cancelled this Thursday.", "The team will train at a different pitch this week."],
    "Training *will start half an hour later than usual*, at 6.30, on the same pitch.",
    "训练比平时晚半小时开始，6 点半，场地不变。",
  ],
  [
    "Hi Ben, thanks for the photos from the trip. Can you send me the one of us on the bridge? It didn't download properly. Max",
    "Max is asking Ben to send a photo again.",
    ["Max wants to see the photos of a trip he missed.", "Max has sent Ben a photo of the bridge."],
    "*It didn't download properly* means Max did not get one photo, so he asks Ben to send it again.",
    "*It didn't download properly* 表示有一张照片没下载好，所以麦克斯请本再发一次。",
  ],
  [
    "Dear Mr Patel, I'm afraid I won't be able to hand in my history project on Friday as I've been ill all week. Would it be possible to have until Wednesday? Lucy Grant",
    "Lucy is asking for more time to finish her work.",
    ["Lucy has finished her project early.", "Lucy wants to give her project to Mr Patel on Friday."],
    "*Would it be possible to have until Wednesday?* asks for a later date because she *won't be able to hand in* the project on Friday.",
    "*Would it be possible to have until Wednesday?* 是请求推迟到周三，因为她周五交不了。",
  ],
  [
    "Hi everyone, the film club is moving from Room 4 to the main hall next week, because so many new people have joined. Same time as usual! Kate",
    "The club needs more space for its members.",
    ["The film club will meet at a different time.", "Fewer people are coming to the film club."],
    "They are moving *because so many new people have joined*, so they need a bigger room. The time is the same.",
    "他们换场地是因为新加入的人太多，需要更大的房间，时间不变。",
  ],
  [
    "Sam, your grandmother called. She'd like you to help her with her new phone on Saturday. Can you go round after your football practice? Dad",
    "Sam's grandmother wants help with something.",
    ["Sam's grandmother is coming to watch his football practice.", "Dad is going to help Sam's grandmother on Saturday."],
    "*She'd like you to help her with her new phone* is a request for Sam, after football, not for Dad.",
    "*She'd like you to help her with her new phone* 是请山姆在足球训练后去帮忙，不是请爸爸去。",
  ],
  [
    "Hi Mia, I'm really sorry, but I lost the book you lent me on the bus. I've already ordered a new copy, which should arrive next week. Zoe",
    "Zoe is going to replace something she lost.",
    ["Zoe found Mia's book on the bus.", "Zoe wants Mia to order a new book."],
    "*I've already ordered a new copy* means Zoe is buying another one to give Mia.",
    "*I've already ordered a new copy* 表示佐伊已经订了一本新的赔给米娅。",
  ],
  [
    "Hello Mrs Ford, this is a reminder that your dental appointment has been moved from Tuesday to Thursday at the same time. Please call us if this is a problem.",
    "Mrs Ford only needs to call if she cannot come on Thursday.",
    ["Mrs Ford must call to agree to the new day.", "The appointment is now at a different time on Tuesday."],
    "*Please call us if this is a problem* means a call is needed only if Thursday does not suit her.",
    "*Please call us if this is a problem* 表示只有周四不方便时才需要打电话。",
  ],
  [
    "Leo, I've taken the car to the garage, so I can't pick you up from swimming. Could you get the bus home? There's money for the ticket on the kitchen table. Mum",
    "Leo will have to make his own way home.",
    ["Mum will pick Leo up from the garage.", "Leo needs to buy a bus ticket for his mum."],
    "Mum *can't pick you up* and asks Leo to *get the bus home*, leaving money for the ticket.",
    "妈妈不能去接他，让利奥自己坐公交回家，还留了车票钱。",
  ],
  [
    "Hi Tom, the concert was amazing! You'd have loved it. They played all their old songs, and the new ones sound even better live. Next time you must come. Raj",
    "Raj thinks Tom should go to the band's next concert.",
    ["Tom and Raj went to the concert together.", "Raj preferred the band's old songs."],
    "*Next time you must come* shows Raj wants Tom to go. *You'd have loved it* tells us Tom was not there.",
    "*Next time you must come* 说明拉杰希望汤姆下次一起去，*You'd have loved it* 说明汤姆这次没去。",
  ],
  [
    "Dear parents, the school trip to the castle will now cost £15 instead of £12, as the price of the coach has gone up. Please pay by Friday. Thank you.",
    "The trip is more expensive than parents were first told.",
    ["The castle has raised its entrance price.", "Parents will get £3 back after the trip."],
    "The price goes from £12 to £15 because *the price of the coach has gone up*, not the castle.",
    "价格从 12 英镑涨到 15 英镑，是因为大巴的费用涨了，不是城堡门票涨价。",
  ],
  [
    "Hi Anna, I can't find the address of the restaurant for Friday. Could you send it again? Also, is it OK if my sister comes too? Lily",
    "Lily wants to bring someone with her.",
    ["Lily is inviting Anna to dinner on Friday.", "Lily has booked a table at the restaurant."],
    "*Is it OK if my sister comes too?* asks to bring another person. Lily is asking for the address, so she did not arrange it.",
    "*Is it OK if my sister comes too?* 是请求带别人一起来。莉莉连地址都要问，说明不是她安排的。",
  ],
  [
    "Jack, the printer in the office isn't working, so I couldn't print your tickets. I've emailed them to you instead. You can show them on your phone. Amy",
    "Jack can use his phone to show his tickets.",
    ["Amy has fixed the printer in the office.", "Jack needs to print his tickets at home."],
    "Amy *emailed them to you instead*, and Jack *can show them on your phone*, so no printing is needed.",
    "埃米改为把票发邮件给杰克，他可以在手机上出示，不用打印。",
  ],
  [
    "Hi Nick, I've just heard the swimming pool is closed for cleaning all next week. Shall we go running in the park instead? Same time? Ollie",
    "Ollie is suggesting a different activity.",
    ["Ollie wants to change the time they meet.", "The park will be closed next week."],
    "*Shall we go running in the park instead?* suggests running in place of swimming, at the *same time*.",
    "*Shall we go running in the park instead?* 是提议改为跑步代替游泳，时间不变。",
  ],
  [
    "Dear Customer, your order has been sent and should arrive within two working days. If you are not at home, the driver will leave it with a neighbour.",
    "The parcel can be delivered even if the customer is out.",
    ["The customer must be at home to receive the parcel.", "The order will be sent in two days."],
    "*The driver will leave it with a neighbour* if no one is at home, so the customer does not need to be in. It has already been sent.",
    "如果家里没人，司机会把包裹交给邻居，所以顾客不必在家。包裹已经寄出了。",
  ],
  [
    "Hi Kim, I'm going to be about twenty minutes late for the meeting. Could you start without me? I'll bring the notes you asked for. Sara",
    "Sara wants the meeting to begin on time.",
    ["Sara wants Kim to bring the notes.", "Sara can't come to the meeting at all."],
    "*Could you start without me?* asks Kim not to wait, and Sara is the one bringing the notes.",
    "*Could you start without me?* 是请金不要等她，带笔记的是萨拉自己。",
  ],
  [
    "Josh, I've signed us both up for the cooking course on Tuesday evenings. It starts next month. I hope that's OK — you said you were interested! Dad",
    "Dad has already arranged something for both of them.",
    ["Dad wants Josh to decide which course to take.", "The cooking course has already started."],
    "*I've signed us both up* means Dad has already put both names down. The course *starts next month*.",
    "*I've signed us both up* 表示爸爸已经给两人都报了名，课程下个月开始。",
  ],
  [
    "Hi Rosa, the shop says the jacket you wanted will be back in stock on Friday, but only in black. Do you still want me to get it for you? Beth",
    "Beth will only buy the jacket if Rosa agrees.",
    ["The jacket is in the shop now in every colour.", "Beth has already bought the jacket for Rosa."],
    "*Do you still want me to get it for you?* asks Rosa first, since the jacket is available *only in black* and only from Friday.",
    "*Do you still want me to get it for you?* 是先问罗莎的意见，因为外套周五才到货，而且只有黑色。",
  ],
  [
    "To all residents: the lift will be out of order on Monday morning while it is checked. We are sorry for any problems this may cause.",
    "People in the building will have to use the stairs for a short time.",
    ["The lift has been broken for a long time.", "The lift will be replaced with a new one on Monday."],
    "The lift *will be out of order on Monday morning* while it is *checked*, so it is for a short time only.",
    "电梯只在星期一上午检修期间停用，时间很短。",
  ],
];

/** petShortTexts is the Cambridge B1 Preliminary topic of short notices and messages. */
export const petShortTexts: TopicDef = examTopic({
  id: "pet-short-texts",
  title: t("Notices, Posts and Messages", "通知、帖子和留言"),
  summary: t(
    "Choose the sentence that says what a notice, a sign, a message or a short email means, as in Part 1 of B1 Preliminary Reading.",
    "按照 B1 Preliminary 阅读第 1 部分的形式，选出能说明一则通知、标志、留言或短邮件意思的句子。",
  ),
  intro: t(
    "A notice says *Group study rooms must be booked at least a day in advance*, and the answer says *Students who want to study together need to plan ahead*. Part 1 of B1 Preliminary gives longer real texts than A2 Key, and the right sentence often says what the text means without repeating its words.",
    "通知写着 *Group study rooms must be booked at least a day in advance*，答案却是 *Students who want to study together need to plan ahead*。B1 Preliminary 第 1 部分的短文比 A2 Key 更长，正确的句子常常不重复原词，而是说出原文的言外之意。",
  ),
  strand: "reading",
  prerequisites: ["key-short-texts", "making-inferences"],
  encompasses: [
    { topic: "key-short-texts", weight: 0.3 },
    { topic: "making-inferences", weight: 0.2 },
  ],
  points: [
    point(
      "pet-notices",
      t("Notices and signs", "通知和标志"),
      t(
        "A notice at B1 often has two parts: a rule or a change, and a condition or an exception. Find both: *free for up to 30 minutes* and *after that, you must pay*; *closed for repairs* and *all other galleries are open*. Then ask what the notice means for the reader, because the right sentence usually says that: *drivers who stay a short time do not need to pay*.\n\n> **Watch out.** Words such as *only*, *until*, *at least*, *still* and *instead* change the meaning: a wrong sentence often drops one of them, so a limit becomes a ban or a choice becomes a rule.",
        "B1 的通知常有两部分：一条规定或变化，加上一个条件或例外。两部分都要找出来：*free for up to 30 minutes* 和 *after that, you must pay*；*closed for repairs* 和 *all other galleries are open*。然后想一想通知对读者意味着什么，因为正确的句子通常说的就是这个：*drivers who stay a short time do not need to pay*。\n\n> **注意。** *only*、*until*、*at least*、*still*、*instead* 这样的词会改变意思：错误的句子常常漏掉其中一个，把限制说成禁止，把选择说成规定。",
      ),
      solvedChoiceGenerator(shortTextQuestion, notices.map(solvedShortText)),
    ),
    point(
      "pet-messages",
      t("Messages and short emails", "留言和短邮件"),
      t(
        "A message at B1 often asks, offers, apologises or changes a plan, and it may do two things at once. Decide the main purpose: *Could you start without me?* asks the reader not to wait; *Do you still want me to get it?* asks for a decision before anything happens. Check who does each action and when: the writer, the reader or someone else, now or later.\n\n> **Watch out.** A sentence may use a detail from the message but give it to the wrong person or time: the one bringing the notes, or the day the order arrives.",
        "B1 的留言常常是请求、提议、道歉或改变计划，而且可能同时做两件事。先判断主要目的：*Could you start without me?* 是请读者不要等；*Do you still want me to get it?* 是在行动之前请对方做决定。再核对每个动作是谁做的、什么时候做：写信人、读信人还是别人，现在还是以后。\n\n> **注意。** 错误的句子可能用了留言中的细节，却把它安在了错误的人或时间上：比如是谁带笔记，或者包裹哪天到。",
      ),
      solvedChoiceGenerator(shortTextQuestion, messages.map(solvedShortText)),
    ),
  ],
});
