// Cambridge A2 Key Reading Part 1: six short texts, each with three sentences of which one says what the text means.
// Here every item is one text: a notice, a sign or a label, or a message, a note or a short email. Every text is
// written for this course.

import { joinText, type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, type SolvedChoice, solvedChoiceGenerator } from "./kit.ts";

/** ShortText is a text, the sentence that says what it means, two that do not, and why, in English and Chinese. */
export type ShortText = readonly [text: string, right: string, wrong: readonly [string, string], en: string, zh: string];

const notices: readonly ShortText[] = [
  [
    "**SWIMMING POOL**\n\nChildren under 8 must have an adult with them in the water.",
    "Young children may swim only if an adult is in the pool too.",
    ["Children under 8 cannot use this pool.", "Adults must not swim when children are in the pool."],
    "*Must have an adult with them in the water* means an adult has to be in the pool with them. Young children can swim, so the first wrong sentence goes too far.",
    "*Must have an adult with them in the water* 意思是必须有大人和他们一起在水里。小孩是可以游泳的，所以“8 岁以下不能用泳池”说过头了。",
  ],
  [
    "**LIBRARY**\n\nBooks must be returned within three weeks. You can borrow them again online.",
    "You can keep a book for longer if you go online.",
    ["You can only borrow three books at a time.", "You must come to the library to return books online."],
    "*Borrow them again online* means you can have the book for another period without going to the library. *Three* is about weeks, not about the number of books.",
    "*Borrow them again online* 是说可以在网上续借，不用去图书馆。*three* 说的是三周，不是书的数量。",
  ],
  [
    "**CAFÉ**\n\nSorry, we only take cards today. Our cash machine is broken.",
    "You cannot pay with money in notes and coins today.",
    ["The café is closed today because a machine is broken.", "You can get money from a machine in the café."],
    "*We only take cards* means cash is not possible. The café is open, and the broken machine is the one for cash, so you cannot get money from it.",
    "*We only take cards* 表示不能用现金。咖啡馆照常营业，坏的是收现金的机器，所以也不能从那里取钱。",
  ],
  [
    "**SCHOOL OFFICE**\n\nLost something? Ask here between 12.30 and 1.30 on weekdays.",
    "Students can look for lost things at lunchtime from Monday to Friday.",
    ["The office is closed at lunchtime.", "You should bring things you find here at the weekend."],
    "*Between 12.30 and 1.30* is lunchtime, and *weekdays* are Monday to Friday. The notice does not talk about the weekend.",
    "*12.30 到 1.30* 是午饭时间，*weekdays* 指周一到周五。通知没有提到周末。",
  ],
  [
    "**PARK**\n\nPlease keep dogs on a lead near the children's play area.",
    "Your dog must stay close to you in one part of the park.",
    ["Dogs are not allowed in the park.", "Children must not play with dogs in the park."],
    "A dog *on a lead* is tied to its owner, and the rule is only *near the children's play area*. Dogs can come into the park.",
    "狗 *on a lead* 就是用绳子牵着，而且这条规定只适用于儿童游乐区附近。狗是可以进公园的。",
  ],
  [
    "**MUSEUM SHOP**\n\nAll books half price this week only.",
    "Books cost less than usual for a short time.",
    ["The shop sells only half of its books this week.", "The shop will close in a week."],
    "*Half price* means you pay half of the usual price, and *this week only* means the offer will soon end. It says nothing about closing.",
    "*Half price* 是半价，*this week only* 表示优惠很快结束。通知没说商店要关门。",
  ],
  [
    "**TRAIN STATION**\n\nThe 10.15 to Oxford will leave from platform 4, not platform 2.",
    "The train is going from a different place in the station.",
    ["The train to Oxford will leave later today.", "There is no train to Oxford this morning."],
    "Only the *platform* changes. The time, 10.15, stays the same, and the train still goes.",
    "变的只是站台，10 点 15 分的时间没有变，火车也照常开。",
  ],
  [
    "**SPORTS CENTRE**\n\nNew tennis classes for beginners start on Monday. No need to bring a racket.",
    "You can join these classes if you have never played tennis.",
    ["You must buy a racket before Monday.", "The classes are for good players only."],
    "*Beginners* are people who are starting, and *no need to bring a racket* means you do not need your own one.",
    "*Beginners* 就是初学者；*no need to bring a racket* 表示不用自带球拍。",
  ],
  [
    "**FOR SALE**\n\nBlue bike, two years old, in good condition. Phone Sam after 6 p.m.",
    "Sam wants to sell a bike that is not new but still works well.",
    ["Sam bought a new bike two years ago and wants another.", "You can call Sam at any time of day."],
    "*In good condition* means it works well, and *two years old* means it is not new. You should phone *after 6 p.m.*, not at any time.",
    "*In good condition* 是状况良好，*two years old* 说明不是新车。要在晚上 6 点以后打电话，不是随时都行。",
  ],
  [
    "**CINEMA**\n\nTickets for Saturday's film are sold out. Some tickets are left for Sunday.",
    "You can still see the film if you go on Sunday.",
    ["The cinema will not show the film on Saturday.", "You can buy Saturday tickets at the door."],
    "*Sold out* means there are no more tickets for Saturday, but the film is still shown. There are tickets for Sunday.",
    "*Sold out* 是票已卖完，但周六照样放映。周日还有票。",
  ],
  [
    "**MEDICINE**\n\nTake one tablet twice a day after meals. Do not give to children under 12.",
    "This medicine is only for people aged 12 or more.",
    ["You should take two tablets after every meal.", "Children should take half a tablet."],
    "*Do not give to children under 12* means it is for people of 12 and older. *Twice a day* means one tablet two times a day.",
    "*Do not give to children under 12* 表示只供 12 岁及以上的人服用。*twice a day* 是一天两次，每次一片。",
  ],
  [
    "**CLASSROOM 5**\n\nThe Art Club will meet in the library this week while the room is painted.",
    "This week the club is meeting somewhere else.",
    ["The Art Club is going to paint the library.", "There is no Art Club meeting this week."],
    "The club meets as usual, but *in the library* because Classroom 5 *is painted*, which means workers are painting it.",
    "美术社照常活动，只是改在图书馆，因为 5 号教室在粉刷。",
  ],
  [
    "**HOTEL**\n\nBreakfast is served from 7 to 10. Please leave your room by 11 on the day you go.",
    "Guests must be out of their rooms before lunchtime when they leave.",
    ["Breakfast is not served after 7 o'clock.", "Guests can stay in their rooms until 11 in the evening."],
    "*Leave your room by 11* means before 11 in the morning on the last day. Breakfast starts at 7 and finishes at 10.",
    "*Leave your room by 11* 是离店当天上午 11 点前退房。早餐从 7 点开始，10 点结束。",
  ],
  [
    "**SUPERMARKET**\n\nShopping bags are 10p each. Please bring your own.",
    "The shop hopes you will not need to buy a bag.",
    ["Bags are free if you spend more than 10 pounds.", "You must bring your own bag or you cannot shop here."],
    "*Please bring your own* asks you kindly; it is not a rule. You can still buy a bag for 10p.",
    "*Please bring your own* 只是礼貌地请求，并不是硬性规定，你仍然可以花 10 便士买一个袋子。",
  ],
  [
    "**BUS STOP**\n\nOn Sundays, buses come every 30 minutes, not every 15.",
    "There are fewer buses on one day of the week.",
    ["There are no buses on Sundays.", "Buses are 15 minutes late on Sundays."],
    "*Every 30 minutes, not every 15* means the buses come less often on Sundays, but they still come.",
    "*Every 30 minutes, not every 15* 表示周日的车次少了一半，但仍然有车。",
  ],
  [
    "**ZOO**\n\nPlease do not give food to the animals. It can make them ill.",
    "Visitors should not feed the animals.",
    ["The animals are ill and cannot be seen today.", "You can buy food for the animals here."],
    "*Do not give food to the animals* means visitors must not feed them, and the notice gives the reason: it can make them ill.",
    "*Do not give food to the animals* 是说游客不能喂动物，通知还给出了原因：会让它们生病。",
  ],
  [
    "**CLOTHES SHOP**\n\nYou can bring back anything you buy within 30 days. Keep your receipt.",
    "You can return things if you have the paper from the shop.",
    ["Everything in the shop costs 30 pounds.", "The shop will be closed for 30 days."],
    "*Bring back anything ... within 30 days* means you can return it, and the *receipt* is the paper that shows you bought it.",
    "*Bring back anything ... within 30 days* 表示 30 天内可以退货，*receipt* 就是购物小票。",
  ],
  [
    "**SCHOOL GATE**\n\nParents: please do not park here between 8 and 9 a.m.",
    "Parents should not leave their cars here in the early morning.",
    ["Parents may not come into the school after 9 a.m.", "The school gate opens at 8 a.m."],
    "The rule is about *parking* cars, and only *between 8 and 9 a.m.*, when students arrive.",
    "这条规定说的是 *停车*，而且只在早上 8 点到 9 点学生到校的时候。",
  ],
  [
    "**BEACH**\n\nNo swimming today. The sea is dangerous.",
    "It is not safe to go in the water today.",
    ["The beach is closed every day.", "You can swim if you stay near the beach."],
    "*No swimming today* is only for today, and *the sea is dangerous* gives the reason.",
    "*No swimming today* 只是今天不能游泳，*the sea is dangerous* 说明了原因。",
  ],
  [
    "**COMPUTER ROOM**\n\nStudents can use the computers after school if a teacher is in the room.",
    "Students need a teacher with them to use the computers after lessons.",
    ["Only teachers can use the computers after school.", "The computer room is closed after school."],
    "Students *can use* them, but only *if a teacher is in the room*.",
    "学生 *可以用*，但必须 *有老师在教室里*。",
  ],
];

const messages: readonly ShortText[] = [
  [
    "Hi Mum, the bus is late, so I'll miss the start of dinner. Please don't wait for me. Leo",
    "Leo thinks his family should start eating without him.",
    ["Leo wants his mum to drive him home.", "Leo has already had his dinner."],
    "*Don't wait for me* means the family can begin dinner before he arrives.",
    "*Don't wait for me* 意思是家人可以先吃，不用等他。",
  ],
  [
    "Anna, I've left your keys with the woman next door. She's in all afternoon. Jo",
    "Anna can get her keys from a neighbour.",
    ["Jo is going to bring Anna's keys this afternoon.", "Anna's neighbour will be out this afternoon."],
    "*The woman next door* is a neighbour, and *she's in all afternoon* means she is at home, so Anna can go there.",
    "*The woman next door* 是邻居，*she's in all afternoon* 表示她整个下午都在家，所以安娜可以去她家拿。",
  ],
  [
    "Dear students, the school trip on Friday is now on Thursday. Please bring your permission form tomorrow. Mr Hill",
    "The day of the trip has changed.",
    ["Students must bring the form on Friday.", "The trip has been stopped."],
    "*Is now on Thursday* tells us the trip moved to another day. The form is needed *tomorrow*.",
    "*Is now on Thursday* 说明出游改了日期，表格要 *明天* 交。",
  ],
  [
    "Tom, can you buy some milk on your way home? We've got plenty of bread. Dad",
    "Dad needs Tom to get one thing from the shop.",
    ["Dad wants Tom to buy milk and bread.", "Dad is going to the shop on his way home."],
    "*We've got plenty of bread* means they do not need bread. Tom should buy only milk.",
    "*We've got plenty of bread* 表示面包够了，汤姆只需要买牛奶。",
  ],
  [
    "Hi Mia, I can't come to the cinema tonight because I've got a cold. How about next Saturday? Kate",
    "Kate wants to go to the cinema on another day.",
    ["Kate went to the cinema without Mia.", "Kate wants Mia to visit her tonight."],
    "*How about next Saturday?* suggests another day. She cannot come tonight because she is ill.",
    "*How about next Saturday?* 是提议改天去。她今晚生病来不了。",
  ],
  [
    "Sara, the swimming lesson starts at 5 today, not 4. Don't forget your towel! Ben",
    "The lesson is an hour later than Sara thinks.",
    ["Sara must buy a new towel today.", "Ben will take Sara to the lesson at 4."],
    "*At 5 today, not 4* means it is one hour later than usual. Ben only reminds her to bring her towel.",
    "*At 5 today, not 4* 表示比平时晚一小时。本只是提醒她带毛巾。",
  ],
  [
    "Hello Mr Brown, my son Ali has a stomach ache and won't be at school today. He'll bring his homework tomorrow. Mrs Khan",
    "Ali is ill and will hand in his homework later.",
    ["Ali has finished his homework and will bring it today.", "Mrs Khan wants to meet Mr Brown tomorrow."],
    "*Won't be at school today* because he is ill, and *he'll bring his homework tomorrow* means he will give it later.",
    "阿里生病今天不上学，*he'll bring his homework tomorrow* 表示作业明天再交。",
  ],
  [
    "Jack, I'm at the library until 6. Your dinner is in the fridge. Just warm it up. Love, Mum",
    "Jack's mum has made dinner for him already.",
    ["Jack should cook his own dinner.", "Mum wants Jack to meet her at the library."],
    "*Your dinner is in the fridge* means it is ready; he only needs to *warm it up*.",
    "*Your dinner is in the fridge* 说明饭已经做好，他只要热一下。",
  ],
  [
    "Hi everyone, the football match is cancelled because the field is too wet. We'll play next week instead. Coach",
    "The game will not happen this week.",
    ["The players will play on another field.", "The match will start later today."],
    "*Cancelled* means it will not take place, and *next week instead* gives the new time.",
    "*Cancelled* 表示比赛取消了，*next week instead* 说明改到下周。",
  ],
  [
    "Lucy, thanks for lending me your dictionary. I'll give it back on Monday. Emma",
    "Emma is going to return something she borrowed.",
    ["Emma wants to borrow Lucy's dictionary.", "Emma gave Lucy a present on Monday."],
    "*Thanks for lending me* shows Emma already has the dictionary, and *I'll give it back* means she will return it.",
    "*Thanks for lending me* 说明词典已经借给艾玛了，*I'll give it back* 表示她会归还。",
  ],
  [
    "Grandma, we arrive at the airport at 3 o'clock. There's no need to meet us. We'll take a taxi. Lin",
    "Lin's family will get to Grandma's without her help.",
    ["Grandma should be at the airport at 3.", "Lin's family will take the bus from the airport."],
    "*There's no need to meet us* and *we'll take a taxi* mean they will travel on their own.",
    "*There's no need to meet us* 和 *we'll take a taxi* 表示他们会自己过去。",
  ],
  [
    "Max, the shop called. Your new glasses are ready, but they close at 5.30 today. Dad",
    "Max should go to the shop before it closes to get his glasses.",
    ["Max's glasses will be ready after 5.30.", "Dad has already got Max's glasses."],
    "*Your new glasses are ready* means he can collect them now, *but they close at 5.30*, so he must be quick.",
    "*Your new glasses are ready* 表示可以去取了，但商店 5 点半关门，所以要抓紧。",
  ],
  [
    "Hi Ella, I've found a cheaper hotel for our holiday, and it's near the beach. Shall I book it? Rosa",
    "Rosa is asking Ella before she makes a decision.",
    ["Rosa has already paid for the hotel.", "The new hotel costs more but is nearer the beach."],
    "*Shall I book it?* is a question, so nothing is booked yet. The hotel is *cheaper*, not more expensive.",
    "*Shall I book it?* 是在征求意见，还没有预订。这家酒店更便宜，不是更贵。",
  ],
  [
    "Paul, the English test is on page 40 to 52, not the whole book. Good luck! Ms Lee",
    "Paul only needs to study part of the book.",
    ["Paul must read the whole book before the test.", "The test is on page 40 only."],
    "*Not the whole book* tells Paul to study from page 40 to 52, which is part of it.",
    "*Not the whole book* 告诉保罗只需复习第 40 到 52 页，也就是书的一部分。",
  ],
  [
    "Hi Nina, I've finished the book you lent me. It was great! Can I bring it to your house on Saturday? Pat",
    "Pat wants to return the book at the weekend.",
    ["Pat wants to borrow another book from Nina.", "Pat didn't like the book very much."],
    "*Can I bring it to your house on Saturday?* is about giving the book back, and *It was great!* shows Pat liked it.",
    "*Can I bring it to your house on Saturday?* 是说要还书，*It was great!* 说明帕特很喜欢这本书。",
  ],
  [
    "Sam, your football boots are in the car, not in your bag. I'll be home at 4 if you need them. Mum",
    "Sam's mum is telling him where his boots are.",
    ["Sam's mum has put the boots in his bag.", "Sam's mum needs the car at 4."],
    "*Your football boots are in the car, not in your bag* tells Sam where they are now.",
    "*Your football boots are in the car, not in your bag* 告诉山姆靴子现在在哪里。",
  ],
  [
    "Dear Mrs Green, I'm sorry I can't come to the meeting on Tuesday. Could we meet on Wednesday instead? Mark",
    "Mark is asking for a different day for the meeting.",
    ["Mark will be late for the meeting on Tuesday.", "Mrs Green has changed the meeting to Wednesday."],
    "*Could we meet on Wednesday instead?* asks for another day; it is Mark, not Mrs Green, who wants the change.",
    "*Could we meet on Wednesday instead?* 是请求改天；想改日期的是马克，不是格林夫人。",
  ],
  [
    "Ali, I've got two tickets for the concert on Friday. My brother can't go. Would you like to come? Tim",
    "Tim is inviting Ali to the concert.",
    ["Tim wants Ali to buy a ticket for his brother.", "Tim and his brother are going to the concert."],
    "*Would you like to come?* is an invitation, and there is a free ticket because Tim's *brother can't go*.",
    "*Would you like to come?* 是邀请，多出一张票是因为蒂姆的哥哥去不了。",
  ],
  [
    "Hi Amy, the art shop has the paint you wanted, but only in small tins. Shall I get two? Jess",
    "Jess will buy the paint if Amy says yes.",
    ["The art shop has no paint left.", "Jess has bought two big tins of paint."],
    "*Shall I get two?* asks Amy first, so Jess has not bought anything yet. The tins are *small*, not big.",
    "*Shall I get two?* 是先问艾米，所以杰丝还没有买。罐子是小的，不是大的。",
  ],
  [
    "Dad, I'm at Lucy's house. Her mum says I can stay for dinner. I'll be home by 8. Rob",
    "Rob is going to eat at his friend's house.",
    ["Rob wants his dad to pick him up at 8.", "Lucy is coming to Rob's house for dinner."],
    "*Her mum says I can stay for dinner* means Rob will eat at Lucy's, and he will come home *by 8* on his own.",
    "*Her mum says I can stay for dinner* 表示罗布在露西家吃饭，8 点前自己回家。",
  ],
];

/** solvedShortText turns a short text into a choice item with its solution. */
export const solvedShortText = ([text, right, wrong, en, zh]: ShortText): SolvedChoice => ({
  shown: text,
  right,
  wrong,
  whyNot: wrong.map(() =>
    t(
      `The text does not say this: it changes a detail or adds something. ${en}`,
      `原文没有这样说：这个句子改动了细节或加了原文没有的内容。${zh}`,
    ),
  ),
  solution: joinText([
    t(`**${right}** ${en}`, `**${right}** ${zh}`),
    t(
      "**Check.** Put each sentence next to the text and ask whether the text really says it: the right one says the same thing in other words, and the others change a detail or say something the text does not.",
      "**检验。** 把每个句子和原文对照，看原文是否真的这么说：正确的句子换了说法但意思相同，其他句子要么改了细节，要么说了原文没说的内容。",
    ),
  ]),
});

/** shortTextQuestion asks which sentence says what a short text means. */
export const shortTextQuestion: Text = t("Read the text. Which sentence says what it means?", "阅读短文。哪个句子说的是它的意思？");

/** keyShortTexts is the Cambridge A2 Key topic of short notices and messages. */
export const keyShortTexts: TopicDef = examTopic({
  id: "key-short-texts",
  title: t("Notices and Messages", "通知和留言"),
  summary: t(
    "Choose the sentence that says what a notice, a sign, a note or a short message means, as in Part 1 of A2 Key Reading and Writing.",
    "按照 A2 Key 阅读与写作第 1 部分的形式，选出能说明一则通知、标志、便条或短信意思的句子。",
  ),
  intro: t(
    "A sign says *Sold out* and an answer says *You can't buy a ticket*: Part 1 of A2 Key gives short real-life texts and asks for the same meaning in other words. The wrong sentences use words from the text but change a time, a person or a rule.",
    "标志上写着 *Sold out*，答案却写成 *You can't buy a ticket*：A2 Key 第 1 部分给出生活中的短文，要求找出换了说法但意思相同的句子。错误选项会用原文中的词，却改动了时间、人物或规则。",
  ),
  strand: "reading",
  prerequisites: ["supporting-details"],
  encompasses: [{ topic: "supporting-details", weight: 0.3 }],
  xp: 8,
  points: [
    point(
      "key-notices",
      t("Notices, signs and labels", "通知、标志和标签"),
      t(
        "A notice is short, so every word counts. Find who it is for, what they must or can do, and when: *children under 8*, *must have an adult*, *on weekdays*. Then read each sentence and match it with the notice part by part. Words such as *must*, *only*, *not* and *please* tell you whether it is a rule, a limit or a polite request.\n\n> **Watch out.** A sentence that repeats a word of the notice is often wrong: *three weeks* in the notice and *three books* in the sentence share a word but not a meaning.",
        "通知很短，每个词都重要。先找出它是给谁的、他们必须或可以做什么、在什么时候：*children under 8*、*must have an adult*、*on weekdays*。然后逐句与通知逐部分对照。*must*、*only*、*not*、*please* 这样的词告诉你这是规定、限制还是礼貌的请求。\n\n> **注意。** 重复了通知中某个词的句子往往是错的：通知里的 *three weeks* 和句子里的 *three books* 用了同一个词，意思却不同。",
      ),
      solvedChoiceGenerator(shortTextQuestion, notices.map(solvedShortText)),
    ),
    point(
      "key-messages",
      t("Notes, messages and short emails", "便条、短信和短邮件"),
      t(
        "A message is from one person to another, so ask why it was written: to change a plan, to ask for something, to say thanks or to give news. Look for the words that carry it: *instead*, *how about*, *don't forget*, *shall I*, *there's no need*. A question such as *Shall I book it?* means nothing has happened yet, and *don't wait for me* means the others can go ahead.\n\n> **Watch out.** Check who does what: a sentence may give the right action to the wrong person, as when the writer will do something but the sentence says the reader will.",
        "留言是一个人写给另一个人的，所以先问为什么写：改变计划、请求帮忙、表示感谢还是告诉消息。找出表达这些意思的词：*instead*、*how about*、*don't forget*、*shall I*、*there's no need*。*Shall I book it?* 这样的问句说明事情还没发生，*don't wait for me* 表示别人可以先开始。\n\n> **注意。** 核对是谁做什么：错误选项可能把正确的动作安在错误的人身上，比如写信人要做的事，句子却说成是读信人做。",
      ),
      solvedChoiceGenerator(shortTextQuestion, messages.map(solvedShortText)),
    ),
  ],
});
