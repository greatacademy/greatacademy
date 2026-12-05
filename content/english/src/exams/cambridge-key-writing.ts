// Cambridge A2 Key Writing, judged by a model: Part 6, a short email or note of 25 words or more on three points, and
// Part 7, a story of 35 words or more about three pictures. The test prints the pictures; here each picture is
// described in a sentence, and the learner writes the story they tell. Every task and model answer is written for this
// course in the words of A2.

import { type TopicDef, t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { judgedExamTopic } from "./kit.ts";

/** message builds a Part 6 task from its situation, the reader and the three points. */
function message(situation: string, reader: string, points: readonly [string, string, string], model: string): WritingItem {
  return {
    task: `${situation}\n\nWrite an email to ${reader}. In your email:\n\n- ${points.join("\n- ")}\n\nWrite 25 words or more.`,
    model,
  };
}

/** story builds a Part 7 task from what the three pictures show. */
function story(pictures: readonly [string, string, string], model: string): WritingItem {
  return {
    task: `Look at the three pictures. Write the story shown in the pictures.\n\n${pictures.map((p, i) => `**Picture ${i + 1}.** ${p}`).join("\n\n")}\n\nWrite 35 words or more.`,
    model,
  };
}

const messages: readonly WritingItem[] = [
  message(
    "You are going to the cinema with your English friend Alex on Saturday.",
    "Alex",
    ["say which film you want to see", "tell Alex where to meet", "say what time to meet"],
    "Hi Alex,\n\nLet's see the new space film on Saturday. Everyone says it's exciting. Shall we meet outside the cinema, next to the café? Can you be there at half past two?\n\nSee you,\nLi",
  ),
  message(
    "You borrowed a book from your English friend Jo, and you want to give it back.",
    "Jo",
    ["thank Jo for the book", "say what you liked about it", "say when you can give it back"],
    "Hi Jo,\n\nThank you for lending me your book. I really liked the story, especially the part about the dog who finds his way home. Can I bring it to school on Monday?\n\nBye,\nMing",
  ),
  message(
    "Your English friend Sam has invited you to a birthday party, but you can't go.",
    "Sam",
    ["say sorry that you can't come", "explain why", "suggest another day to meet"],
    "Dear Sam,\n\nI'm really sorry, but I can't come to your party on Saturday. My grandparents are visiting and we're having a family dinner. Shall we go for a pizza next Friday instead?\n\nLove,\nAnna",
  ),
  message(
    "You want to join a sports club at your school. Write to your PE teacher, Mr Wood.",
    "Mr Wood",
    ["say which club you want to join", "say why you want to join it", "ask what you need to bring"],
    "Dear Mr Wood,\n\nI would like to join the swimming club. I can swim quite well, and I want to get faster and fitter. What do I need to bring to the first lesson?\n\nThank you,\nWang Lei",
  ),
  message(
    "Your English friend Chris is coming to stay at your home next week.",
    "Chris",
    ["say what the weather will be like", "tell Chris what to bring", "say what you will do together"],
    "Hi Chris,\n\nIt will be quite cold next week, maybe with some rain. Please bring a warm coat and good walking shoes. We can visit the old town and go to my favourite noodle restaurant.\n\nSee you soon,\nHao",
  ),
  message(
    "You lost your bag at the sports centre yesterday. Write to the sports centre.",
    "the sports centre",
    ["say when you lost it", "describe the bag", "say what is inside it"],
    "Dear Sir or Madam,\n\nI lost my bag at the sports centre yesterday afternoon, after my tennis lesson. It's a small black bag with a red pocket. Inside there are my glasses and a water bottle.\n\nThank you,\nMei Chen",
  ),
  message(
    "Your English friend Kim wants to visit your town.",
    "Kim",
    ["say the best time of year to come", "tell Kim one place to visit", "explain why Kim will like it"],
    "Hi Kim,\n\nThe best time to come is spring, when it's warm but not too hot. You should visit the lake in the park. You love taking photos, and the flowers there are beautiful.\n\nBest wishes,\nYun",
  ),
  message(
    "You can't go to your English lesson tomorrow. Write to your teacher, Ms Taylor.",
    "Ms Taylor",
    ["say that you can't come", "explain why", "ask about the homework"],
    "Dear Ms Taylor,\n\nI'm sorry, but I can't come to the English lesson tomorrow. I have to go to the dentist in the morning. Could you tell me what the homework is, please?\n\nThank you,\nJun",
  ),
  message(
    "You have just bought something new.",
    "your English friend Pat",
    ["say what you bought", "say where you bought it", "say why you like it"],
    "Hi Pat,\n\nI've just bought a new bike! I got it from the shop near the station, and it wasn't very expensive. I like it because it's light and fast, and it's my favourite colour, green.\n\nBye,\nTao",
  ),
  message(
    "You want to go to the beach with your English friend Ella next weekend.",
    "Ella",
    ["invite Ella", "say how you can get there", "tell Ella what to bring"],
    "Hi Ella,\n\nWould you like to come to the beach with me next Sunday? We can take the train, which only takes forty minutes. Bring your swimming things, a hat and some sandwiches.\n\nSee you,\nXin",
  ),
  message(
    "You had a great day out last weekend.",
    "your English friend Joe",
    ["say where you went", "say who you went with", "say what you enjoyed most"],
    "Hi Joe,\n\nLast Saturday I went to the zoo with my cousin and my aunt. We saw lions, monkeys and a baby elephant. I enjoyed watching the penguins most because they were so funny.\n\nBye for now,\nLin",
  ),
  message(
    "Your English friend Tom is ill and can't go to school.",
    "Tom",
    ["say you are sorry he is ill", "tell him what happened at school today", "offer to help him"],
    "Hi Tom,\n\nI'm sorry you're ill. I hope you feel better soon! Today in science we did an experiment with plants, and it was really interesting. I can bring you my notes tomorrow if you like.\n\nTake care,\nRui",
  ),
  message(
    "You want to start a new hobby.",
    "your English friend Lucy",
    ["say what hobby you want to start", "explain why", "ask Lucy to join you"],
    "Hi Lucy,\n\nI want to start learning to cook. I'd like to make dinner for my family sometimes, and it looks fun. There's a cooking class on Wednesday evenings. Would you like to come with me?\n\nLove,\nQing",
  ),
  message(
    "Your class is going on a school trip next week. Write to your English friend Ben.",
    "Ben",
    ["say where your class is going", "say how you will travel", "say what you are going to do there"],
    "Hi Ben,\n\nNext Tuesday my class is going to the science museum. We're going by coach, and it takes about an hour. We're going to see a show about the stars and try some experiments.\n\nBye,\nHui",
  ),
  message(
    "You want to buy a present for your mum's birthday and you need help.",
    "your English friend Rosa",
    ["say when your mum's birthday is", "say what your mum likes", "ask Rosa to go shopping with you"],
    "Hi Rosa,\n\nIt's my mum's birthday next Thursday. She loves flowers and reading books, but I don't know what to buy her. Could you come shopping with me on Saturday morning? You always have good ideas!\n\nThanks,\nFang",
  ),
  message(
    "You have moved to a new house.",
    "your English friend Dan",
    ["say where your new house is", "describe your new bedroom", "invite Dan to visit"],
    "Hi Dan,\n\nWe've moved to a new house near the river. My new bedroom is bigger than the old one, and it has a big window with a view of the water. Please come and visit next weekend!\n\nBest,\nKai",
  ),
  message(
    "You forgot to bring your English friend Mia's dictionary to school today.",
    "Mia",
    ["say sorry", "explain what happened", "say when you will bring it"],
    "Hi Mia,\n\nI'm so sorry I didn't bring your dictionary today. I put it on the kitchen table to remember it, but then I left in a hurry. I'll bring it tomorrow morning, I promise.\n\nSorry again,\nLu",
  ),
  message(
    "You want to watch a football match at your English friend Max's house.",
    "Max",
    ["ask if you can come", "say what food you can bring", "ask what time the match starts"],
    "Hi Max,\n\nCan I come to your house to watch the football match on Sunday? I can bring some crisps and fruit for everyone. What time does the match start? I don't want to miss the beginning!\n\nThanks,\nYang",
  ),
  message(
    "There is a new student in your class.",
    "your English friend Ruth",
    ["say who the new student is", "say where they come from", "say what you did together"],
    "Hi Ruth,\n\nThere's a new girl in my class called Sara. She comes from Italy, and her Chinese is already quite good. Yesterday we had lunch together and I showed her the library.\n\nTalk soon,\nJing",
  ),
  message(
    "You want to learn to play an instrument, and your English friend Leo plays the guitar.",
    "Leo",
    ["say which instrument you want to learn", "ask Leo for advice", "ask when he can help you"],
    "Hi Leo,\n\nI want to learn the guitar like you! How did you start? Should I buy a cheap guitar first or take lessons? Could you help me after school on Friday?\n\nThanks a lot,\nBo",
  ),
];

const stories: readonly WritingItem[] = [
  story(
    [
      "A girl is walking her dog in the park, and the dog runs after a ball.",
      "The dog jumps into the lake to get the ball.",
      "The girl and the wet dog walk home, and the girl is laughing.",
    ],
    "Mia took her dog, Max, for a walk in the park. A boy threw a ball, and Max ran after it. The ball fell into the lake, so Max jumped in to get it! When he came out, he was very wet. Mia laughed all the way home.",
  ),
  story(
    [
      "A boy is waiting at a bus stop in the rain without an umbrella.",
      "An old woman next to him opens a big umbrella and shares it with him.",
      "The next day the boy gives the woman some flowers at the bus stop.",
    ],
    'One morning Leo was waiting for the bus, and it started to rain. He didn\'t have an umbrella. An old woman opened her big umbrella and said, "Come under here." Leo said thank you. The next day he gave her some flowers to say thank you again.',
  ),
  story(
    [
      "A family is having a picnic on the grass next to a river.",
      "Dark clouds come, and it starts to rain heavily.",
      "The family is eating the picnic inside their car and smiling.",
    ],
    "Last Sunday the Wang family went for a picnic by the river. The weather was sunny at first, and they sat on the grass. Then dark clouds came and it started to rain heavily. They ran to the car and ate their sandwiches inside. It was still fun!",
  ),
  story(
    [
      "A girl sees a poster for a singing competition at school.",
      "She practises singing at home every evening.",
      "She is on the stage holding a prize, and people are clapping.",
    ],
    "Lily saw a poster for a singing competition at her school. She decided to enter it. Every evening after her homework, she practised her song at home. On the day of the competition she was nervous, but she sang very well. She won first prize, and everyone clapped.",
  ),
  story(
    [
      "A boy finds a wallet on the street.",
      "He takes the wallet to a police officer.",
      "A man shakes the boy's hand and gives him a small present.",
    ],
    "On his way home from school, Tom found a wallet on the street. There was a lot of money in it. Tom took it to a police officer near the shop. Later the owner came to his house. He thanked Tom and gave him a box of chocolates.",
  ),
  story(
    [
      "Two friends are making a cake in the kitchen.",
      "The cake comes out of the oven, and it is black and burnt.",
      "The friends are eating pizza and laughing.",
    ],
    "Anna and Kate wanted to make a cake for Anna's mum. They mixed the eggs, sugar and flour and put the cake in the oven. Then they started watching a film and forgot about it! The cake was black. In the end they ordered a pizza and laughed about it.",
  ),
  story(
    [
      "A boy is playing football near a house, and he kicks the ball very hard.",
      "The ball breaks a window of the house.",
      "The boy is saying sorry to the owner and helping to fix the window.",
    ],
    "Sam was playing football with his friends near his neighbour's house. He kicked the ball very hard, and it broke a window! Sam felt terrible. He knocked on the door and said sorry to Mr Jones. On Saturday he helped Mr Jones to put in a new window.",
  ),
  story(
    [
      "A girl is looking for her cat everywhere in the house.",
      "She makes posters and puts them on trees in the street.",
      "The cat is sleeping in a box of clothes in her bedroom.",
    ],
    "One day Emma couldn't find her cat, Snow. She looked in every room, but Snow wasn't there. Emma was very worried, so she made posters and put them on trees in her street. When she went back to her bedroom, she found Snow asleep in a box of clothes!",
  ),
  story(
    [
      "A family is at the train station, and the father is looking at his watch.",
      "The train is leaving, and the family is running on the platform.",
      "The family is sitting on the train and they are happy.",
    ],
    'The Li family were going to visit their grandparents by train. They arrived at the station late, and Dad looked at his watch. "Hurry!" he said. They ran along the platform as fast as they could. They got on the train just in time and sat down, happy and tired.',
  ),
  story(
    [
      "A boy is sitting alone in the school playground, looking sad.",
      "A girl walks over and asks him to play basketball.",
      "The two children are playing basketball with other students and smiling.",
    ],
    "It was Ben's first day at a new school, and he sat alone in the playground. He felt sad because he didn't know anyone. Then a girl called Rosa came over and asked, \"Do you want to play basketball?\" Ben played with Rosa and her friends, and soon he was smiling.",
  ),
  story(
    [
      "An old man is trying to carry heavy shopping bags up some stairs.",
      "A girl stops and carries the bags for him.",
      "The old man is giving the girl a glass of juice in his kitchen.",
    ],
    'Mr Brown was carrying some heavy shopping bags up the stairs to his flat. A girl called Jing saw him and stopped. "Can I help you?" she asked, and she carried the bags for him. Mr Brown was very happy. He gave her a glass of orange juice in his kitchen.',
  ),
  story(
    [
      "A girl is planting seeds in small pots by a window.",
      "She waters the pots every day.",
      "The pots are full of red flowers, and she gives one to her mother.",
    ],
    "In spring, Lucy planted some seeds in small pots and put them by the window. She watered them every day and waited. At first nothing happened, but after a few weeks green plants appeared. In summer the pots were full of red flowers. Lucy gave the best one to her mum.",
  ),
  story(
    [
      "A boy is walking in the forest with his father, and they are looking at a map.",
      "It is getting dark, and they cannot find the path.",
      "They see the lights of a village and walk towards it.",
    ],
    "Jack and his dad went for a walk in the forest. They had a map, but they took the wrong path. Soon it started to get dark, and Jack was afraid. Then his dad saw some lights between the trees. They walked towards them and found a small village. They were safe!",
  ),
  story(
    [
      "A girl is reading in bed late at night.",
      "In the morning she is asleep at her desk in the classroom.",
      "That evening she puts her book away and goes to sleep early.",
    ],
    "Amy was reading an exciting book, and she read in bed until very late. The next morning she was so tired that she fell asleep in her maths lesson! Her teacher wasn't happy. That evening Amy put her book away at nine o'clock and went to sleep early.",
  ),
  story(
    [
      "Two boys are building a sandcastle on the beach.",
      "A big wave comes and destroys the sandcastle.",
      "The boys are building a new, bigger sandcastle further from the sea.",
    ],
    "Ken and his brother were on holiday at the beach. They spent the morning building a big sandcastle. Suddenly a huge wave came and the sandcastle was gone! The boys were sad at first, but then they had an idea. They built a bigger one far from the sea.",
  ),
  story(
    [
      "A girl's bike has a flat tyre on the way to school.",
      "A man from a bike shop helps her fix the tyre.",
      "The girl arrives at school just before the bell.",
    ],
    "Hana was cycling to school when her bike got a flat tyre. She was worried because she didn't want to be late. Luckily there was a bike shop nearby, and the man there fixed the tyre in five minutes. Hana cycled quickly and arrived just before the bell rang.",
  ),
  story(
    [
      "A boy sees smoke coming from a neighbour's kitchen window.",
      "He calls the fire service on his phone.",
      "Firefighters are at the house, and the neighbour is thanking the boy.",
    ],
    'One afternoon Ali saw smoke coming from his neighbour\'s kitchen window. Nobody was at home, so he called the fire service. The firefighters came quickly and stopped the fire. When his neighbour came home, she thanked Ali. "You were very brave and sensible," she said.',
  ),
  story(
    [
      "A family is at a market, and the youngest boy is looking at some toys.",
      "The boy looks around and cannot see his family.",
      "A shop worker uses a microphone, and the boy's mother runs to him.",
    ],
    "The Chen family went to a big market on Saturday. Little Hao stopped to look at some toy cars. When he looked up, his family wasn't there! He started to cry. A kind shop worker asked his name and spoke into a microphone. A minute later, his mum ran over and hugged him.",
  ),
  story(
    [
      "A girl is practising a dance in her bedroom with music.",
      "On the night of the school show, she falls over on the stage.",
      "She stands up and finishes the dance, and the audience claps.",
    ],
    "Sara practised her dance in her bedroom every day for a month. On the night of the school show, she was very nervous. In the middle of the dance she fell over! For a moment she wanted to run away. But she stood up and finished, and everyone clapped loudly.",
  ),
  story(
    [
      "A boy is buying a ticket for a football match.",
      "At the stadium, he can't find his ticket in his pockets.",
      "His sister is holding the ticket and smiling; it was in her bag.",
    ],
    'Max bought a ticket for the big football match and was very excited. At the stadium, he looked in all his pockets, but the ticket wasn\'t there. He felt terrible. Then his sister smiled and took it out of her bag. "You gave it to me this morning!" she said.',
  ),
];

/** keyMessage is Part 6 of A2 Key Writing: a short email or note. */
export const keyMessage: TopicDef = judgedExamTopic({
  id: "key-writing-message",
  title: t("A Short Email", "短邮件"),
  summary: t(
    "Write a short email or note of 25 words or more that deals with three points, as in Part 6 of A2 Key Reading and Writing.",
    "按照 A2 Key 阅读与写作第 6 部分的形式，写一封 25 词以上的短邮件或便条，写到题目给出的三个要点。",
  ),
  intro: t(
    "A friend, a teacher or an office needs three things from your message: what you want, why, and when or where. Part 6 of A2 Key gives the three points, and a good answer covers each one in a clear sentence or two.",
    "朋友、老师或某个部门要从你的留言里知道三件事：你想要什么、为什么、什么时候或在哪里。A2 Key 第 6 部分会给出三个要点，好的答案用一两句清楚的话写到每一个。",
  ),
  prerequisites: ["writing-an-email-to-a-friend", "writing-a-message-to-a-shop"],
  encompasses: [
    { topic: "writing-an-email-to-a-friend", weight: 0.3 },
    { topic: "writing-a-message-to-a-shop", weight: 0.2 },
  ],
  criteria: ["key-message-points", "key-clear"],
  point: {
    id: "key-writing-message",
    title: t("A short email", "短邮件"),
    explanation: t(
      "Read the three points and write at least one sentence for each, in the same order. Begin with a greeting such as *Hi Alex,* or *Dear Mr Wood,* and end with a closing and your name. Use the words the point needs: *Would you like to ...?* to invite, *I'm sorry, but ...* to say no, *Could you ...?* to ask for help, *because* to explain why. Twenty-five words is the least; about thirty to forty words is enough for three clear points.\n\n> **Watch out.** A point left out matters more than a small mistake: before you finish, check that the reader knows all three things.",
      "读三个要点，按顺序每个至少写一句。开头写称呼，如 *Hi Alex,* 或 *Dear Mr Wood,*，结尾写结束语和你的名字。用要点需要的句式：邀请用 *Would you like to ...?*，拒绝用 *I'm sorry, but ...*，请求帮忙用 *Could you ...?*，解释原因用 *because*。最少 25 词；写三十到四十词就足够把三个要点写清楚。\n\n> **注意。** 漏掉一个要点比犯一个小错误更严重：结束前检查读者是否知道了全部三件事。",
    ),
  },
  question: t("Write the email the task asks for.", "按要求写出这封邮件。"),
  bank: messages,
  limits: { minWords: 25, maxChars: 500 },
  xp: 8,
  what: t("email", "邮件"),
  check: t(
    "Confirm you wrote 25 words or more, answered all three points, and began and ended the email as the reader expects.",
    "核对是否写了 25 词以上、三个要点都写到了，并且邮件的开头和结尾符合读者的身份。",
  ),
});

/** keyStory is Part 7 of A2 Key Writing: a story about three pictures. */
export const keyStory: TopicDef = judgedExamTopic({
  id: "key-writing-story",
  title: t("A Picture Story", "看图写故事"),
  summary: t(
    "Write a story of 35 words or more about what happens in three pictures, as in Part 7 of A2 Key Reading and Writing; here each picture is described in a sentence.",
    "按照 A2 Key 阅读与写作第 7 部分的形式，根据三幅图写一个 35 词以上的故事；这里每幅图都用一句话描述。",
  ),
  intro: t(
    "Three pictures show a dog, a ball and a lake, and the story joins them: the dog ran after the ball, jumped into the lake and came out wet. Part 7 of A2 Key asks for one short story in the past that tells all three pictures in order.",
    "三幅图上有一只狗、一个球和一个湖，故事把它们连起来：狗追着球跑，跳进湖里，出来时浑身湿透。A2 Key 第 7 部分要求用过去时写一个短故事，按顺序讲出全部三幅图的内容。",
  ),
  prerequisites: ["writing-about-a-past-event"],
  encompasses: [{ topic: "writing-about-a-past-event", weight: 0.3 }],
  criteria: ["key-story-pictures", "key-clear"],
  point: {
    id: "key-writing-story",
    title: t("A picture story", "看图写故事"),
    explanation: t(
      "Write one or two sentences for each picture, in order, and join them into one story. Give the people names, use the past simple (*went*, *saw*, *ran*), and link the events with words such as *first*, *then*, *suddenly*, *so* and *in the end*. Say how someone felt or what they said, because that makes the pictures a story. Thirty-five words is the least; about forty to fifty words tells three pictures well.\n\n> **Watch out.** Do not describe each picture on its own (*In picture 1 there is a girl*): tell what happened, as one story.",
      "每幅图按顺序写一两句，把它们连成一个故事。给人物起名字，用一般过去时（*went*、*saw*、*ran*），用 *first*、*then*、*suddenly*、*so*、*in the end* 等词把事件连起来。写出人物的感受或说的话，这样几幅图才成为一个故事。最少 35 词；写四五十词就能把三幅图讲好。\n\n> **注意。** 不要一幅一幅地描写图片（*In picture 1 there is a girl*），要把发生的事当作一个故事来讲。",
    ),
  },
  question: t("Write the story the pictures tell.", "写出图片讲述的故事。"),
  bank: stories,
  limits: { minWords: 35, maxChars: 600 },
  xp: 8,
  what: t("story", "故事"),
  check: t(
    "Confirm you wrote 35 words or more, told what happens in all three pictures in order, and used the past tense.",
    "核对是否写了 35 词以上、按顺序写出了三幅图的内容，并且用了过去时。",
  ),
});
