// Grade 7, SL.7.4: present claims and findings, emphasizing salient points in a focused, coherent manner with pertinent
// descriptions, facts, details and examples. The learner delivers a short persuasive speech from notes of facts and ends
// with a call to action.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Give a persuasive speech: our school should set up water refill stations instead of selling bottled water.",
    source:
      "Facts you may use:\n- a refill station fills a reusable bottle in seconds\n- plastic bottles can take hundreds of years to break down\n- many plastic bottles are never recycled\n- tap water in most towns is tested for safety",
    model:
      "Every day, students at our school buy water in plastic bottles, drink it in five minutes and throw the bottle away. I believe our school should install water refill stations and stop selling bottled water. The most important reason is waste. Plastic bottles can take hundreds of years to break down, and many of them are never recycled. They end up in landfills, rivers and the sea. A refill station fills a reusable bottle in seconds, and the water costs nothing. Some people worry about quality, but tap water in most towns is tested for safety. So here is what I ask. Sign the petition at the front office, and bring a reusable bottle on Monday. Let us make plastic bottles a thing of the past.",
  },
  {
    task: "Give a persuasive speech: students should volunteer in their community.",
    source:
      "Facts you may use:\n- local food banks and animal shelters need helpers\n- volunteering builds skills such as teamwork and planning\n- many volunteers say helping makes them happier\n- some schools count volunteer hours toward awards",
    model:
      "Right now, a food bank a few streets from here needs people to sort cans, and an animal shelter needs people to walk dogs. My message today is simple: every student should volunteer in our community. The main point is that our help is truly needed. These places run on volunteers, and when nobody comes, work goes undone. Volunteering also gives back to us. It builds real skills, like teamwork and planning, that we cannot learn from a textbook. And many volunteers say that helping makes them happier. You do not need much time. Even two hours a month makes a difference. So this week, pick one place and sign up. The sign-up sheet is on the board outside the library. Our town needs us, so let us show up.",
  },
  {
    task: "Give a persuasive speech: people should adopt pets from shelters.",
    source:
      "Facts you may use:\n- shelters care for millions of dogs and cats every year\n- shelter pets are often already vaccinated\n- adoption fees are usually lower than the price of a pet from a breeder\n- many shelter pets are healthy adults that are already trained",
    model:
      "If your family is thinking about getting a dog or a cat, I want to convince you to adopt one from a shelter. Here is the most important fact. Shelters care for millions of dogs and cats every year, and every one of them is waiting for a home. When you adopt, you give one of those animals a family. Adoption also makes sense for you. Shelter pets are often already vaccinated, and adoption fees are usually lower than the price of a pet from a breeder. Many shelter pets are healthy adults that are already trained, so you skip the hardest part. Before you buy, visit your local shelter. Meet the animals, ask questions, and give one of them a chance. Adopt, and you will save a life.",
  },
  {
    task: "Give a persuasive speech: everyone should learn first aid.",
    source:
      "Facts you may use:\n- most emergencies happen at home or near home\n- in a cardiac arrest, starting CPR right away can double or triple the chance of survival\n- basic first aid courses take only a few hours\n- children can learn simple steps such as calling for help",
    model:
      "Imagine someone in your family suddenly collapses. Would you know what to do? I believe everyone in this room should learn first aid. The most important point is this: when someone's heart stops, starting CPR right away can double or even triple their chance of survival. The ambulance may take minutes to arrive, and those minutes matter. Most emergencies happen at home or close to home, so the person who helps is likely to be you. Learning is not hard. A basic first aid course takes only a few hours, and even young children can learn simple steps, like how to call for help. The community center offers a free course next month. Sign up, and bring a friend. One afternoon could save a life.",
  },
  {
    task: "Give a persuasive speech: our town should build more bike lanes.",
    source:
      "Facts you may use:\n- bike lanes separate cyclists from cars\n- separated lanes make crashes less likely\n- biking produces no exhaust\n- many trips in town are shorter than five kilometers",
    model:
      "Many students in this room would ride to school if they felt safe. That is why I believe our town should build more bike lanes. My first and most important point is safety. Bike lanes separate cyclists from cars, and separated lanes make crashes less likely. Right now, riding on Main Street means sharing the road with trucks. My second point is that biking is practical here. Many trips in our town are shorter than five kilometers, an easy ride for most people. My last point is clean air. Bikes produce no exhaust at all. The town council meets on the first Tuesday of every month. Come with me to the next meeting, and tell them we want bike lanes. Safer streets start with our voices.",
  },
  {
    task: "Give a persuasive speech: students should keep a reading habit over the summer.",
    source:
      "Facts you may use:\n- students who do not read over the summer can lose some reading skill, sometimes called the summer slide\n- public libraries lend books for free\n- many libraries run summer reading programs\n- reading 20 minutes a day adds up to over 30 hours in a summer",
    model:
      "Summer is almost here, and I have one request: keep reading. My main point is that reading keeps your skills strong. Students who stop reading over the summer can lose some of what they learned, and teachers call this the summer slide. Then September starts with catching up. The good news is that it is easy to avoid. Just 20 minutes a day adds up to more than 30 hours over a summer. You do not need to spend any money, because public libraries lend books for free, and many run summer reading programs with prizes. Read what you enjoy, whether that is comics, mysteries or books about sports. Before school ends, get a library card and choose your first three books. Do not slide this summer.",
  },
  {
    task: "Give a persuasive speech: we should protect bees.",
    source:
      "Facts you may use:\n- bees pollinate many fruits, vegetables and nuts\n- bee numbers have fallen in many places\n- causes include loss of wild flowers, some pesticides and disease\n- planting flowers gives bees food",
    model:
      "Think about the last apple you ate. You can thank a bee for it. I want to persuade you that we must protect bees. The most important reason is food. Bees pollinate many of the fruits, vegetables and nuts we eat, carrying pollen from flower to flower so plants can make seeds and fruit. But in many places, bee numbers have fallen. Scientists point to several causes, including the loss of wild flowers, some pesticides and disease. We cannot solve everything, but we can do one thing well: give bees food. Bees feed on flowers, and every flower bed helps. So here is my request. Plant flowers at home, on a balcony or in our school garden this spring. Help the bees, and they will keep helping us.",
  },
  {
    task: "Give a persuasive speech: students should have a voice in school rules.",
    source:
      "Facts you may use:\n- many schools have a student council that meets with teachers\n- rules are easier to follow when people understand the reasons\n- students notice problems that adults may miss\n- practicing debate and voting prepares students to be citizens",
    model:
      "The rules of this school shape every day of our lives here, yet students rarely help make them. I believe students should have a real voice in school rules. My key point is that rules work better when people understand them. When students help write a rule, they know the reason behind it, and they are more likely to follow it. Students also notice problems adults may miss, like a crowded hallway at lunch. Many schools already have a student council that meets with teachers to talk about rules. Practicing debate and voting this way also prepares us to be citizens. So I ask our principal to let the student council review one rule each term, and I ask every student to vote in the council election. Let us be heard.",
  },
  {
    task: "Give a persuasive speech: we should turn off lights and devices we are not using.",
    source:
      "Facts you may use:\n- much of the world's electricity is made by burning fuels\n- devices on standby still use some power\n- LED bulbs use much less energy than old bulbs\n- saving energy lowers electricity bills",
    model:
      "Look around this room. How many lights are on that nobody needs? My message today is that we should turn off the lights and devices we are not using. The most important reason is the planet. Much of the world's electricity is still made by burning fuels, which adds to air pollution and warms the climate. Every light we switch off means less fuel burned. There is a second reason your family will like: saving energy lowers the electricity bill. And small things add up. Devices left on standby still use some power, so unplug chargers when you are done. If you replace an old bulb, choose an LED, which uses much less energy. Starting today, be the person who turns off the light when leaving a room. It takes one second.",
  },
  {
    task: "Give a persuasive speech: our school should add more time for recess.",
    source:
      "Facts you may use:\n- breaks help students focus when they return to class\n- recess gives time to play and be active\n- free play helps students practice getting along\n- some schools have only a short recess or none",
    model:
      "I want to argue for something every student in this room will like: more time for recess. But my reason is not just fun. My most important point is that breaks help us learn. After time to move and rest, students come back to class able to focus. A tired brain does not take in much, no matter how good the lesson is. Recess also gives us time to be active, which our bodies need after hours of sitting. And free play is where we practice getting along, solving arguments and making friends. Some schools have only a short recess, or none at all, and that is a mistake. I am asking our teachers and principal to add ten minutes to recess. Students, write a short note explaining why, and put it in the suggestion box.",
  },
  {
    task: "Give a persuasive speech: people should eat more fruits and vegetables.",
    source:
      "Facts you may use:\n- fruits and vegetables give vitamins, minerals and fiber\n- health experts suggest filling half the plate with fruits and vegetables\n- many people eat fewer than they should\n- frozen vegetables are often as healthy as fresh ones",
    model:
      "What did you eat for lunch today? I want to persuade you to add more fruits and vegetables to every meal. My central point is that they keep your body working well. Fruits and vegetables give you vitamins, minerals and fiber, which help you grow and stay healthy. That is why health experts suggest filling half of your plate with them. Yet many people eat far fewer than they should. Some say fresh vegetables are expensive or go bad quickly, but frozen vegetables are often just as healthy, and they last for weeks. Start small. Add one fruit to your breakfast, and one vegetable to your dinner. Next time you fill your plate, make half of it colorful. Your body will thank you.",
  },
  {
    task: "Give a persuasive speech: students should be kind online and stand up to cyberbullying.",
    source:
      "Facts you may use:\n- cyberbullying can happen at any hour and reach many people quickly\n- people who are bullied may feel anxious or alone\n- posts can stay online for a long time\n- bystanders who speak up or report can help stop bullying",
    model:
      "A message written in ten seconds can hurt someone for months. Today I want to ask all of us to be kind online and to stand up to cyberbullying. My main point is that cyberbullying is different from an argument in the hallway. It can happen at any hour, it can reach many people quickly, and posts can stay online for a long time. People who are bullied may feel anxious and alone. But here is the hopeful part: bystanders have real power. When people who see bullying speak up or report it, they can help stop it. So I have two requests. Before you post, ask whether you would say it to the person's face. And if you see someone being bullied, report it and reach out to them. Do not stay silent.",
  },
  {
    task: "Give a persuasive speech: families should eat dinner together more often.",
    source:
      "Facts you may use:\n- shared meals give time to talk about the day\n- meals cooked at home are often healthier than fast food\n- busy schedules make shared meals harder\n- even a few shared meals a week can help",
    model:
      "In many homes, everyone eats at a different time, in front of a different screen. I believe families should eat dinner together more often. The most important reason is talk. A shared meal is often the only time in the day when a family sits down in one place. It is a chance to hear about each other's day, to laugh and to notice when something is wrong. Shared meals cooked at home are also often healthier than fast food. I know schedules are busy, with practice, homework and work. But this does not have to happen every night. Even a few shared meals a week can help. Tonight, ask your family to choose two dinners this week to eat together, with no phones at the table.",
  },
  {
    task: "Give a persuasive speech: our town should keep its public library open on weekends.",
    source:
      "Facts you may use:\n- the library lends books, films and computers for free\n- many people can only visit on weekends because of work and school\n- libraries offer quiet places to study\n- some towns have cut library hours to save money",
    model:
      "Our town is thinking about closing the public library on weekends to save money. I am here to ask you to help keep it open. My most important point is about who uses the library on weekends. Many people work or go to school all week, so Saturday is the only time they can visit. Closing it on weekends would close it to them. The library lends books, films and computers for free, and for some families it is the only place to get online. It is also a quiet place to study, which many students do not have at home. Saving money matters, but not this way. Please sign our letter to the town council, and come to the meeting next Thursday. Keep our library open for everyone.",
  },
  {
    task: "Give a persuasive speech: students should learn to cook.",
    source:
      "Facts you may use:\n- cooking at home is often cheaper than eating out\n- people who cook can choose healthier ingredients\n- cooking uses math, such as measuring and doubling recipes\n- simple meals can be made in under 30 minutes",
    model:
      "Here is a skill you will use every day for the rest of your life, and many of us never learn it: cooking. I want to persuade every student here to learn to cook. My main point is that cooking gives you control. When you cook, you choose what goes into your food, so you can choose healthier ingredients. It also saves money, because cooking at home is often cheaper than eating out. And cooking is a lesson in itself. Measuring and doubling a recipe is real math. It does not have to take long. Many simple meals can be made in under thirty minutes. So this week, ask someone at home to teach you one recipe, and cook it for your family by yourself next weekend. Start with one dish, and keep going.",
  },
  {
    task: "Give a persuasive speech: we should keep our local park clean.",
    source:
      "Facts you may use:\n- litter can harm birds and other animals that eat it or get caught in it\n- plastic litter can wash into rivers\n- clean parks are used by more families\n- volunteer clean-up days remove large amounts of trash",
    model:
      "Last Saturday I walked through Riverside Park and counted forty pieces of trash in ten minutes. I am asking all of us to help keep our park clean. The most important reason is the animals. Birds and other animals can eat litter or get caught in it, and some of them die. Plastic litter does not stay put, either. Rain washes it into the river, and from there it travels on. A clean park is also better for us. Families use parks more when they are clean and safe, and that makes our neighborhood a better place to live. Volunteer clean-up days remove large amounts of trash. There is one on the first Saturday of next month. Bring gloves, bring a friend, and help give our park back to everyone.",
  },
  {
    task: "Give a persuasive speech: students should get more sleep and stop studying late at night.",
    source:
      "Facts you may use:\n- teenagers need about 8 to 10 hours of sleep\n- the brain stores new learning during sleep\n- tired students make more mistakes and feel more stressed\n- a regular bedtime makes it easier to fall asleep",
    model:
      "Many of us think staying up late to study is the way to get good grades. I am here to argue the opposite: we should get more sleep and stop studying late at night. My most important point is that sleep is part of learning. While you sleep, your brain stores what you learned that day. Cut your sleep short, and you cut that step short too. Tired students also make more mistakes and feel more stressed, so the late night costs more than it gives. Teenagers need about eight to ten hours of sleep, and most of us get far less. Here is my challenge for the next two weeks. Pick a regular bedtime, and keep it. Finish your work earlier. Then see whether your grades go up.",
  },
  {
    task: "Give a persuasive speech: our school should start a recycling program in every classroom.",
    source:
      "Facts you may use:\n- schools throw away large amounts of paper\n- recycling paper saves trees, water and energy\n- clearly labeled bins make recycling easier\n- students can take turns emptying the bins",
    model:
      "Every day, this school throws away stacks of paper: old worksheets, notes, drawings and boxes. I believe every classroom should have a recycling bin. My main point is that this is easy to fix. Recycling paper saves trees, water and energy, and most of the paper we throw away could be recycled. The reason we do not do it is simple. There is no bin in the room, so the paper goes in the trash. If every classroom had a clearly labeled recycling bin, recycling would be as easy as throwing away. Students could take turns emptying the bins, so no extra work falls on teachers. I am asking the student council to start this program next month, and I am asking each of you to sign up for one week of bin duty.",
  },
  {
    task: "Give a persuasive speech: we should spend more time outdoors.",
    source:
      "Facts you may use:\n- daylight helps set the body's clock for sleep\n- outdoor play is often more active than indoor play\n- many young people spend several hours a day on screens\n- time in green spaces is linked with lower stress",
    model:
      "When did you last spend a whole afternoon outside? For many of us, it has been too long. My message today is that we should spend more time outdoors. The most important reason is how we feel. Time in parks and other green spaces is linked with lower stress, and many of us feel stressed by school. Outdoor play also tends to be more active than indoor play, so it is good for our bodies. And daylight helps set the body's clock, which helps us sleep at night. Many young people now spend several hours a day on screens, often indoors. I am not asking you to give up your phone. I am asking you to trade one hour of screen time a day for one hour outside. Try it this week.",
  },
  {
    task: "Give a persuasive speech: students should learn about the history of their own town.",
    source:
      "Facts you may use:\n- local museums and historical societies keep old photos, maps and records\n- older residents can share memories\n- knowing local history helps people understand why their town looks the way it does\n- research projects build skills in asking questions and checking sources",
    model:
      "Why is our main street so wide? Why is there an old mill by the river? I believe every student should learn the history of our own town. My key point is that local history explains the world right outside our door. When you know your town's past, you understand why it looks the way it does, and you stop walking past history without seeing it. It is also easy to study. Our local museum and historical society keep old photos, maps and records, and older residents can share memories that are not written anywhere. Researching your town builds real skills, like asking good questions and checking sources. I am asking our teachers to add a local history project to this year's social studies class. And this weekend, ask an older neighbor what our town used to be like.",
  },
];

/** talkGrade7 is the talk of grade 7: delivering a persuasive speech. */
export const talkGrade7: TalkSpec = {
  id: "delivering-a-persuasive-speech",
  title: t("Delivering a Persuasive Speech", "发表说服性演讲"),
  summary: t(
    "Deliver a short persuasive speech: state a claim, emphasize the most important point with pertinent facts and examples, stay focused, and end with a call to action.",
    "发表一段简短的说服性演讲：说出观点，用切题的事实和例子突出最重要的一点，不跑题，最后发出行动号召。",
  ),
  intro: t(
    "Priya speaks to her class: *Our cafeteria throws away food every day. I believe we should start a share table. The biggest reason is waste: unopened milk and fruit go straight into the trash. A share table lets anyone take what someone else does not want. Tomorrow, put your unopened food on the table by the door.* She states a **claim**, puts her **most important point** first and supports it with a **pertinent example**, never wanders off her subject, and ends with a **call to action**. Now you will deliver a persuasive speech.",
    "普丽娅对全班说：*Our cafeteria throws away food every day. I believe we should start a share table. The biggest reason is waste: unopened milk and fruit go straight into the trash. A share table lets anyone take what someone else does not want. Tomorrow, put your unopened food on the table by the door.* 她说出**观点**，把**最重要的一点**放在前面，并用一个**切题的例子**支持它，始终不离题，最后发出**行动号召**。现在你来发表一段说服性演讲。",
  ),
  prerequisites: ["writing-a-call-to-action"],
  criteria: ["talk-g7-claim", "talk-g7-salient", "talk-g7-focused", "talk-g7-conclusion"],
  kp: {
    id: "make-the-key-point-stand-out",
    title: t("Make the Key Point Stand Out", "让关键的一点突出"),
    explanation: t(
      "Listeners cannot reread a speech, so tell them what matters most. State your claim early: *I believe our school should install water refill stations.* Then name your most important point and say that it is the most important: *The main reason is waste.* Support it with a pertinent fact or example, one that bears directly on the claim. Add any other points briefly, and keep every sentence on the subject. End with a call to action, a clear, specific thing the audience can do: *Sign the petition at the front office.*\n\n> **Watch out.** A list of many points said with equal weight is hard to remember. Choose the point that matters most, and give it the most time.",
      "听众没法回头重读演讲，所以要告诉他们什么最重要。尽早说出观点：*I believe our school should install water refill stations.* 然后说出最重要的一点，并点明它最重要：*The main reason is waste.* 用一个切题的事实或例子支持它，也就是和观点直接相关的。其他几点简要带过，每一句都不离题。最后发出行动号召，即听众能做的一件明确、具体的事：*Sign the petition at the front office.*\n\n> **注意。** 一连串分量相同的要点很难记住。选出最重要的一点，给它最多的时间。",
    ),
  },
  question: t(
    "Deliver your persuasive speech aloud in English: state your claim, make your most important point stand out, stay on the subject, and end with a call to action.",
    "用英语开口发表你的说服性演讲：说出观点，突出最重要的一点，不跑题，最后发出行动号召。",
  ),
  bank,
  limits: talkLimits(100, 120),
  check: [
    "Did you state your claim, make the most important point stand out with a pertinent fact or example, keep every part on the subject, and end with a clear call to action?",
    "你说出观点了吗？最重要的一点有切题的事实或例子支持、足够突出吗？每一部分都不离题吗？最后有明确的行动号召吗？",
  ],
  anchor: "writing-a-call-to-action",
};
