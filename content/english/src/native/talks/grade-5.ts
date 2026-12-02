// Grade 5, SL.5.4: present an opinion, sequencing ideas logically and using facts and details that support it. The
// learner chooses a side and supports it from notes of facts that can serve either side.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Present your opinion: should our school start a vegetable garden?",
    source:
      "Facts you may use:\n- plants need water every day, also in summer\n- students can watch seeds grow and learn science\n- vegetables from a garden can be used in the cafeteria or taken home\n- a garden needs a sunny space",
    model:
      "I believe our school should start a vegetable garden. My first reason is that a garden is a science lesson we can touch. Students could plant seeds and watch them grow, week by week, instead of only reading about it. My second reason is that a garden gives us real food. For example, the vegetables could be used in the cafeteria or taken home to our families. Some people worry that plants need water every day, even in summer. However, families could take turns caring for it. In conclusion, a school garden would help us learn and eat well, so we should start one.",
  },
  {
    task: "Present your opinion: should every student learn a second language?",
    source:
      "Facts you may use:\n- a second language lets you talk with more people\n- learning a language takes years of practice\n- many jobs look for people who speak more than one language\n- the sounds of a new language are easier to learn when you are young",
    model:
      "In my opinion, every student should learn a second language. First of all, a second language lets you talk with many more people. You could make friends when you travel or help a new student who does not speak English yet. In addition, a second language is useful later in life, because many jobs look for people who speak more than one language. It is true that learning a language takes years of practice. That is exactly why we should start young, when the sounds of a new language are easier to learn. For these reasons, every student should learn a second language.",
  },
  {
    task: "Present your opinion: should recess be longer?",
    source:
      "Facts you may use:\n- running and playing help bodies grow strong\n- a short break can help people focus afterward\n- longer recess could mean less class time\n- recess is a time to make friends",
    model:
      "I think recess should be longer. To begin with, running and playing help our bodies grow strong. Many kids sit at desks most of the day, so they need time to move. Another reason is that a break helps us learn. After a short break, people can focus better, so a longer recess could actually make class time more useful. Also, recess is when we make friends and learn to get along. Some people say longer recess means less class time, but ten more minutes would not take much away. That is why I believe recess should be longer.",
  },
  {
    task: "Present your opinion: is a dog or a cat the better pet for a family?",
    source:
      "Facts you may use:\n- dogs need to be walked every day\n- cats can stay alone longer and use a litter box\n- dogs can be trained to do tricks and to help people\n- cats are usually quieter",
    model:
      "In my opinion, a dog is the better pet for a family. My first reason is that dogs get everyone moving. A dog needs a walk every day, so the whole family spends more time outside together. My second reason is that dogs can learn so much. For example, they can be trained to do tricks, and some dogs even help people who cannot see. It is true that cats are quieter and can stay alone longer. Still, a dog gives a family more fun and more exercise. For these reasons, I believe a dog is the best pet for a family.",
  },
  {
    task: "Present your opinion: should students wear school uniforms?",
    source:
      "Facts you may use:\n- uniforms save time choosing clothes each morning\n- families must buy the uniforms\n- some people say uniforms help everyone feel equal\n- with uniforms, students cannot show their own style",
    model:
      "I believe students should not have to wear school uniforms. The most important reason is that clothes are a way to show who you are. With uniforms, students cannot show their own style, and everyone looks the same. Another reason is cost. Families must buy uniforms, even if they already have plenty of clothes at home. Some people say uniforms help everyone feel equal and save time in the morning. However, kindness makes people feel equal, not matching shirts. In conclusion, students should be free to choose their own clothes for school.",
  },
  {
    task: "Present your opinion: is it better to read a book or to watch the movie of it?",
    source:
      "Facts you may use:\n- books can tell what characters are thinking\n- a movie tells a story in about two hours\n- reading helps build vocabulary\n- a family can watch a movie together",
    model:
      "I think reading the book is better than watching the movie. First, a book lets you inside the characters' heads. It can tell you what they are thinking and feeling, which a movie can only show from the outside. Second, reading makes you a stronger reader. When you read, you meet new words and build your vocabulary. Movies are faster, since they tell a story in about two hours, and a family can enjoy one together. But a book gives you more of the story. For these reasons, I always read the book first.",
  },
  {
    task: "Present your opinion: should every classroom have a class pet?",
    source:
      "Facts you may use:\n- pets must be fed every day, also on weekends and holidays\n- caring for a pet teaches responsibility\n- some students are allergic to animal fur\n- watching an animal can teach science",
    model:
      "In my opinion, classrooms should not have class pets. My first reason is that a pet needs care every single day. Someone must feed it on weekends and during holidays, when school is closed, and that is hard to plan. My second reason is that some students are allergic to animal fur. A furry pet could make them sick in their own classroom. It is true that caring for a pet teaches responsibility and science. However, students can learn those things from a garden or a class trip instead. So, I believe classrooms are not the right home for pets.",
  },
  {
    task: "Present your opinion: should kids play on a sports team?",
    source:
      "Facts you may use:\n- team sports build fitness\n- players learn to work with others\n- practices take time after school\n- players learn to win and lose well",
    model:
      "I believe every kid should try playing on a sports team. To start with, team sports keep you fit. Running, jumping and throwing make your heart and muscles stronger. Next, being on a team teaches you to work with others. For example, in soccer you have to pass the ball and trust your teammates. Finally, sports teach you to win and lose well, which is a lesson for the rest of your life. Practices do take time after school, but they are worth it. In conclusion, joining a team is good for your body and your character.",
  },
  {
    task: "Present your opinion: is it better to live in a city or in the countryside?",
    source:
      "Facts you may use:\n- cities have museums, buses and many shops\n- the countryside has open space and quiet\n- city air can have more pollution\n- in the countryside, the nearest store may be far away",
    model:
      "In my opinion, it is better to live in the countryside. My first reason is space. In the countryside there are open fields and woods, so kids have room to run, explore and build forts. My second reason is that the countryside is healthier. City air can have more pollution from cars and factories, while country air is cleaner and the nights are quiet. Cities do have museums, buses and many shops, and in the country the nearest store may be far away. However, I would rather drive to a store than give up all that space. That is why I would choose the countryside.",
  },
  {
    task: "Present your opinion: should our town build a new library or a new skate park?",
    source:
      "Facts you may use:\n- a library lends books for free and offers computers\n- a skate park gives young people a place to exercise\n- libraries have programs for people of all ages\n- a town may only have money for one project",
    model:
      "I believe our town should build a new library. First, a library is for everyone. It has programs for babies, kids, teenagers and grandparents, while a skate park is mostly for young people. Second, a library gives things away for free. Anyone can borrow books and use the computers, even people who cannot afford to buy them. A skate park would give young people a great place to exercise, and that matters too. But if our town only has money for one project, it should choose the one that helps the most people. For these reasons, I vote for a new library.",
  },
  {
    task: "Present your opinion: should every class go on a field trip each year?",
    source:
      "Facts you may use:\n- field trips show things you cannot see in a classroom\n- buses and tickets cost money\n- students often remember what they see in person\n- a trip takes a whole day away from lessons",
    model:
      "In my opinion, every class should go on a field trip each year. The first reason is that trips show us things we cannot see in a classroom. You can read about whales, but seeing a real whale skeleton at a museum is different. The second reason is that we remember what we see in person. Years later, students still talk about the trip, but they may forget a worksheet. Trips do cost money for buses and tickets, and they take a day away from lessons. Even so, one day of real learning is worth it. That is why every class should take a field trip.",
  },
  {
    task: "Present your opinion: should kids have a set bedtime on school nights?",
    source:
      "Facts you may use:\n- children from 6 to 12 need about 9 to 12 hours of sleep\n- tired students find it hard to pay attention\n- a routine can make it easier to fall asleep\n- weekends can be different from school nights",
    model:
      "I believe kids should have a set bedtime on school nights. My first reason is that kids need a lot of sleep. Doctors say children from 6 to 12 need about 9 to 12 hours every night. Without a bedtime, it is easy to stay up too late. My second reason is that tired students find it hard to pay attention in class. They might miss important lessons. Also, going to bed at the same time each night makes it easier to fall asleep. Weekends can be different, but school nights need a plan. So, every kid should have a set bedtime.",
  },
  {
    task: "Present your opinion: should students learn to cook at school?",
    source:
      "Facts you may use:\n- cooking uses math, like measuring and timing\n- knowing how to cook helps people eat healthy food\n- a kitchen must be safe and watched by adults\n- cooking is a skill people use all their lives",
    model:
      "In my opinion, students should learn to cook at school. First, cooking is a great way to practice math. When you double a recipe or measure half a cup of flour, you are using fractions. Second, cooking helps people stay healthy. If you know how to make a simple meal, you do not have to eat fast food. Third, cooking is a skill you will use all your life. A school kitchen must be safe and watched by adults, but schools already do this for science labs. For these reasons, cooking should be part of school.",
  },
  {
    task: "Present your opinion: should schools use tablets instead of paper textbooks?",
    source:
      "Facts you may use:\n- one tablet can hold many books\n- tablets need charging and can break\n- paper books need no batteries\n- tablets can show videos and can be updated",
    model:
      "I believe schools should switch to tablets instead of paper textbooks. My first reason is weight. One tablet can hold all of a student's books, so backpacks would be much lighter. My second reason is that tablets can do more than paper. For example, they can show a video of a volcano erupting, and the books on them can be updated when facts change. It is true that tablets need charging and can break, while paper books need no batteries. However, schools could keep chargers in every classroom. In conclusion, tablets would make learning lighter and more up to date.",
  },
  {
    task: "Present your opinion: should kids get a weekly allowance?",
    source:
      "Facts you may use:\n- an allowance can teach how to save and how to spend\n- every family has a different budget\n- kids can plan ahead for something they want\n- some families give an allowance for doing chores",
    model:
      "In my opinion, kids should get a weekly allowance. To begin with, an allowance teaches how to handle money. When you only have a little, you learn to choose carefully between spending and saving. In addition, an allowance helps kids plan ahead. For example, if you want a new soccer ball, you can save a little each week until you have enough. Every family has a different budget, so the amount does not have to be big. Some families even give it for doing chores. For these reasons, I think an allowance is a smart idea.",
  },
  {
    task: "Present your opinion: should schools serve a free breakfast to every student?",
    source:
      "Facts you may use:\n- breakfast gives energy for the morning\n- some students do not have time to eat at home\n- serving breakfast costs money\n- eating together can help students make friends",
    model:
      "I believe schools should serve a free breakfast to every student. My first reason is that breakfast gives us energy. It is hard to think about math when your stomach is growling. My second reason is that not everyone has time to eat at home. Some families leave very early for work, so a school breakfast makes sure no one starts the day hungry. Also, eating together is a nice way to make friends before class. Serving breakfast does cost money, but healthy, focused students are worth it. So, every school should offer breakfast.",
  },
  {
    task: "Present your opinion: should zoos keep wild animals?",
    source:
      "Facts you may use:\n- zoos help protect animals that are in danger of dying out\n- animals in zoos have less space than in the wild\n- zoos teach visitors about animals\n- some animals born in zoos have been returned to the wild, such as the California condor",
    model:
      "In my opinion, zoos should keep wild animals, as long as they treat them well. My first reason is that zoos help save animals in danger. For example, California condors almost died out, but some born in zoos have been returned to the wild. My second reason is that zoos teach people. When children see a real tiger, they care more about protecting tigers. It is true that animals in zoos have less space than in the wild. That is why zoos should keep making their homes bigger. In conclusion, good zoos help animals survive, so we should keep them.",
  },
  {
    task: "Present your opinion: should more people ride bikes instead of driving?",
    source:
      "Facts you may use:\n- bikes make no exhaust\n- riding a bike is exercise\n- bikes are slower for long trips\n- safe bike lanes make riding safer",
    model:
      "I believe more people should ride bikes instead of driving for short trips. First, bikes are good for the air. A bike makes no exhaust, so every trip by bike means cleaner air for everyone. Second, riding is great exercise. You can get to school or the store and stay healthy at the same time. Bikes are slower for long trips, so cars still make sense for those. But for a ride across town, a bike is perfect, and safe bike lanes would make it even better. For these reasons, more people should choose bikes.",
  },
  {
    task: "Present your opinion: should students choose some of their own books for class?",
    source:
      "Facts you may use:\n- many students read more when they choose books they like\n- a class book lets everyone discuss the same story\n- choosing helps students find favorite authors\n- teachers can suggest good books to choose from",
    model:
      "In my opinion, students should choose some of their own books for class. My first reason is that students read more when they like the book. If you love dragons, a dragon story will keep you turning pages. My second reason is that choosing helps you find your favorite authors, and that can make you a reader for life. Of course, a class book lets everyone talk about the same story, so we should still read some books together. Teachers can also suggest good choices. For these reasons, I believe every class should mix shared books with books students choose.",
  },
  {
    task: "Present your opinion: should students have homework on weekends?",
    source:
      "Facts you may use:\n- practice helps students remember what they learned\n- weekends are time for family, rest and play\n- some weekend activities, like sports, also teach skills\n- too much homework can make students tired",
    model:
      "I believe students should not have homework on weekends. The first reason is that weekends are for family and rest. Students work hard all week, and they need time to play, visit relatives and recharge. The second reason is that weekends teach skills too. For example, sports, music lessons and helping at home all teach things that school cannot. It is true that practice helps students remember what they learned. However, they can practice during the week. In conclusion, homework-free weekends would leave students rested and ready to learn on Monday.",
  },
];

/** talkGrade5 is the talk of grade 5: presenting an opinion. */
export const talkGrade5: TalkSpec = {
  id: "presenting-an-opinion",
  title: t("Presenting an Opinion", "发表看法"),
  summary: t(
    "Present an opinion aloud: state it, give two reasons in a logical order, each backed by a fact, and conclude.",
    "开口发表看法：说出看法，按合理的顺序给出两个理由，每个都有事实支持，最后总结。",
  ),
  intro: t(
    "Nora presents: *I believe our town needs more bike lanes. First, bikes make no exhaust, so the air would be cleaner. In addition, riding is exercise, and safe lanes would let more kids ride to school. Some people say lanes take space from cars, but short trips do not need a car. For these reasons, our town should build more bike lanes.* She **states her opinion**, gives **two reasons in order**, links them with **first** and **in addition**, backs each with a **fact**, answers a worry, and **concludes**. Now you will present an opinion.",
    "诺拉发言：*I believe our town needs more bike lanes. First, bikes make no exhaust, so the air would be cleaner. In addition, riding is exercise, and safe lanes would let more kids ride to school. Some people say lanes take space from cars, but short trips do not need a car. For these reasons, our town should build more bike lanes.* 她**说出看法**，**按顺序给出两个理由**，用 **first** 和 **in addition** 把它们连起来，每个都有**事实**支持，回应了一个顾虑，最后**总结**。现在你来发表看法。",
  ),
  prerequisites: ["linking-words-for-reasons-and-contrast", "ordering-reasons-logically"],
  criteria: ["talk-g5-opinion", "talk-g5-reasons", "talk-g5-sequence", "talk-g5-conclusion"],
  kp: {
    id: "opinion-with-reasons",
    title: t("An Opinion with Reasons", "有理由的看法"),
    explanation: t(
      "Choose a side and say it in your first sentence: *I believe recess should be longer.* Pick the two facts that support your side best, and turn each into a reason: *Running and playing help our bodies grow strong.* Link the reasons so a listener hears the order: **first**, **another reason**, **in addition**, **for example**. If a fact points the other way, you may answer it: *It is true that..., but...* End by stating your opinion again: *That is why recess should be longer.*\n\n> **Watch out.** A reason must say why, not just repeat the opinion. *Recess should be longer because it should not be short* gives no reason at all.",
      "选好立场，在第一句就说出来：*I believe recess should be longer.* 挑出最能支持你的两个事实，把每个都变成理由：*Running and playing help our bodies grow strong.* 用连接词让听众听出顺序：**first**、**another reason**、**in addition**、**for example**。如果有事实指向另一边，可以回应它：*It is true that..., but...* 最后再说一遍你的看法：*That is why recess should be longer.*\n\n> **注意。** 理由要说出“为什么”，而不是把看法再说一遍。*Recess should be longer because it should not be short* 根本没有给出理由。",
    ),
  },
  question: t(
    "Present your opinion aloud in English: state it, give two reasons in order, each with a fact from the notes, and conclude.",
    "用英语开口发表看法：说出看法，按顺序给出两个理由，每个都用笔记里的事实支持，最后总结。",
  ),
  bank,
  limits: talkLimits(70, 90),
  check: [
    "Did you state your opinion first, give two different reasons linked in order, back each with a fact, and end by stating your opinion again?",
    "你一开始就说出看法了吗？给出两个不同的理由并按顺序连起来了吗？每个理由都有事实支持吗？最后又说了一遍看法吗？",
  ],
  anchor: "linking-words-for-reasons-and-contrast",
};
