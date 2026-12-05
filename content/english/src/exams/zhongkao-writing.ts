// Zhongkao English writing, judged by a model: a short text of about 80 words on a subject of school and daily life,
// following points given in the task. Every task and model answer is written for this course in the words of A2.

import { type TopicDef, t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { judgedExamTopic } from "./kit.ts";

/** task builds a writing task from its situation and the points it must cover. */
function task(situation: string, points: readonly string[], model: string): WritingItem {
  return {
    task: `${situation}\n\n${points.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\nWrite about 80 words.`,
    model,
  };
}

const bank: readonly WritingItem[] = [
  task(
    "Your school English club is asking students to write about their favorite teacher. Write a short passage about:",
    ["who the teacher is", "what he or she is like", "why you like him or her"],
    "My favorite teacher is Ms. Wang, our English teacher. She is kind and patient, and she always smiles in class.\n\nI like her because she makes English interesting. She often tells us stories and lets us act them out in groups. Last term I was afraid to speak in class, so she asked me to read short poems to her after school. Now I am much more confident. I hope I can be a teacher like her one day.",
  ),
  task(
    "Write a short passage for your school English newspaper about how you spent last weekend. Write about:",
    ["where you went and who you went with", "what you did", "how you felt"],
    "Last weekend my family and I went to the countryside to visit my grandparents.\n\nOn Saturday morning, I helped my grandpa pick apples in his garden. In the afternoon, my grandma taught me how to make dumplings, and we cooked dinner together. On Sunday, my cousin and I went fishing by the river, but we didn't catch anything!\n\nI was a little tired, but I felt very happy. The air was fresh, and I learned a lot. I want to go again soon.",
  ),
  task(
    "Your class is talking about healthy habits. Write a short passage about how to stay healthy. Include:",
    ["what you eat", "what exercise you do", "one more piece of advice"],
    "It is important for students to stay healthy, and here is how I do it.\n\nFirst, I eat a good breakfast every day, and I have plenty of fruit and vegetables. I don't eat much fast food, and I drink water instead of sweet drinks.\n\nSecond, I take exercise for an hour every day. I play basketball with my friends after school, and I often go running on weekends.\n\nFinally, I go to bed before ten, because enough sleep helps me study well.",
  ),
  task(
    "Your English teacher asks you to write about a person who has helped you. Write about:",
    ["who the person is", "how he or she helped you", "what you learned"],
    "The person who has helped me most is my neighbor, Mr. Li. He is a retired doctor.\n\nLast year I was very weak at maths, and I often felt worried before tests. Mr. Li noticed this and offered to help me. Every Saturday afternoon he explained my mistakes and gave me extra practice. He never got angry, even when I made the same mistake again.\n\nBy the end of the term, my marks had improved a lot. From him I learned that patience and hard work can change things.",
  ),
  task(
    "Your school is collecting ideas for making the school greener. Write a short passage. Include:",
    ["one problem you see at school", "your ideas to solve it", "why it is important"],
    "At our school, many students leave the lights and fans on when they leave the classroom. This wastes a lot of electricity.\n\nI have two ideas. First, each class can choose a student to check the lights before everyone goes home. Second, we can put small signs by the doors to remind people to turn things off.\n\nIt is important because saving energy protects our environment. If everyone does a little, our school can become greener, and we can set a good example.",
  ),
  task(
    "Write an email to your pen friend, Mike, about your plans for the summer holiday. Write about:",
    ["where you are going", "what you are going to do", "invite him to join you"],
    "Dear Mike,\n\nHow are you? The summer holiday is coming, and I want to tell you about my plans.\n\nI'm going to Qingdao with my parents in July. We are going to stay there for a week. I'm going to swim in the sea, climb a mountain near the city and try the seafood. I also plan to take a lot of photos.\n\nWould you like to come with us? I'm sure we will have a great time together. Please write back soon.\n\nYours,\nLi Hua",
  ),
  task(
    "Your class is having a talk about using mobile phones. Write a short passage about your opinion. Include:",
    ["one good thing about mobile phones", "one problem", "your advice for students"],
    "Mobile phones are very useful in our lives. We can call our parents when we need help, and we can look up new words or information quickly.\n\nHowever, some students spend too much time on their phones. They play games late at night and don't get enough sleep, and some even forget their homework.\n\nIn my opinion, students should use phones only for a short time each day. We should put them away when we study, and spend more time reading and playing sports.",
  ),
  task(
    "Your school English newspaper is asking students about their hobbies. Write a short passage about:",
    ["what your hobby is", "when and how you started it", "what it brings you"],
    "My hobby is drawing. I started it when I was eight years old. My aunt gave me a box of colored pencils for my birthday, and I began to draw the flowers in our garden.\n\nNow I draw almost every day after I finish my homework. I like drawing animals and people best. On weekends I sometimes take a drawing class at the culture center.\n\nDrawing makes me relaxed and happy. It also helps me notice small things around me. I hope to draw pictures for children's books one day.",
  ),
  task(
    "Write a short passage about a festival you enjoy. Write about:",
    ["which festival it is", "what people do", "why you like it"],
    "My favorite festival is the Spring Festival, the most important festival in China.\n\nBefore the festival, people clean their houses and put up red decorations. On the evening before New Year's Day, families get together and have a big dinner. We make dumplings and watch the Spring Festival Gala on TV. Children get red envelopes with lucky money from their parents and grandparents.\n\nI like it because I can see all my relatives and enjoy delicious food. The festival is full of love and happiness.",
  ),
  task(
    'Your school is choosing a "Helpful Student of the Month". Write a short passage to recommend one of your classmates. Include:',
    ["who the classmate is", "what he or she has done", "why he or she should be chosen"],
    "I would like to recommend my classmate Zhang Lei as Helpful Student of the Month.\n\nZhang Lei is always ready to help others. When our classmate Lin Tao broke his leg last month, Zhang Lei carried his bag every day and helped him with his lessons. He also cleans the classroom without being asked, and he explains difficult maths problems to anyone who needs help.\n\nHe should be chosen because he is kind and never asks for anything back. He makes our class a better place.",
  ),
  task(
    "Write a short passage about a time you made a mistake and learned from it. Write about:",
    ["what happened", "how you felt", "what you learned"],
    "Last spring I made a mistake that I still remember. My friend lent me her favorite book, and I promised to take good care of it. But I left it in the rain, and the pages got wet.\n\nI felt terrible. At first I wanted to hide it, but in the end I told her the truth and said sorry. I also bought her a new copy with my pocket money.\n\nShe was not angry. From this, I learned that telling the truth is always the best choice.",
  ),
  task(
    "Your class is planning a trip. Write a short passage to suggest a place to visit. Include:",
    ["the place you suggest", "what students can do there", "how to get there"],
    "I suggest that our class visit the Science Museum in the city center.\n\nThere is a lot to do there. We can learn about space, robots and the human body, and we can try many experiments ourselves. There is also a big film hall where we can watch films about the ocean.\n\nIt is easy to get there. We can take the No. 5 bus from the school gate, and the trip takes only about thirty minutes. I'm sure everyone will learn something and have fun.",
  ),
  task(
    "Write a short passage about how you help at home. Write about:",
    ["what housework you do", "how often you do it", "why it is good for students to help at home"],
    "I help my parents with housework every week.\n\nEvery day after dinner, I wash the dishes and take out the rubbish. On Saturday mornings I clean my own room and water the plants on our balcony. Sometimes I also help my mother cook simple dishes, such as tomato and egg soup.\n\nI think it is good for students to help at home. Our parents work hard, so we should share the work. Doing housework also teaches us useful skills and makes us more independent.",
  ),
  task(
    "Your English teacher asks you to write about a book you have read. Write about:",
    ["the name of the book and what it is about", "your favorite part", "why you recommend it"],
    "Recently I read a book called Charlotte's Web. It is about a pig named Wilbur and a clever spider named Charlotte, who becomes his friend.\n\nMy favorite part is when Charlotte writes words in her web to save Wilbur's life. Everyone on the farm is surprised, and Wilbur becomes famous.\n\nI recommend this book because it is about true friendship. It made me laugh and also made me a little sad at the end. It shows that a real friend helps you when you need it most.",
  ),
  task(
    'Your school is holding a "Reading Week". Write a short passage about why reading is important. Include:',
    ["what reading brings us", "how much you read", "your suggestion for classmates"],
    "Reading is very important for students.\n\nFirst, books bring us knowledge. We can learn about history, science and people in other countries without leaving home. Second, reading helps us improve our language. The more we read, the better we write.\n\nI read for about thirty minutes every evening before bed, and I usually finish two books a month.\n\nI suggest that my classmates choose books they are interested in and read a little every day. During Reading Week, we can also share our favorite books with each other.",
  ),
  task(
    "Write a short passage about your plans for the future. Write about:",
    ["what job you want to do", "why you want to do it", "what you will do to make it come true"],
    "When I grow up, I want to be a doctor.\n\nWhen my grandmother was ill two years ago, the doctors at the hospital took good care of her, and she soon got better. Since then I have wanted to help sick people too.\n\nTo make my dream come true, I will study hard, especially biology and chemistry. I will also keep healthy and learn first aid. I know it is not easy to become a doctor, but I believe that if I work hard, I will succeed.",
  ),
  task(
    "Write an email to your new e-pal, Jenny, from Canada, to introduce your school. Write about:",
    ["what your school is like", "your favorite subject", "after-school activities"],
    "Dear Jenny,\n\nI'm very happy to be your e-pal. Let me tell you about my school.\n\nMy school is big and beautiful. There are three teaching buildings, a library and a large playground with a running track. There are about one thousand students.\n\nMy favorite subject is science, because we do many interesting experiments. After school, students can join clubs. I'm in the chess club, and my best friend is in the dance club.\n\nWhat is your school like? Please write back soon.\n\nYours,\nLi Hua",
  ),
  task(
    "Your class is talking about friendship. Write a short passage about a good friend. Include:",
    ["who your friend is and how you met", "what you often do together", "what makes a good friend"],
    "My good friend is Chen Yu. We met on the first day of junior high school, when she lent me a pen because I had forgotten mine.\n\nWe often do our homework together and help each other with difficult questions. On weekends we like to ride our bikes in the park or watch films.\n\nI think a good friend is someone who listens to you and tells you the truth, even when it is hard. Chen Yu is that kind of friend, and I am lucky to have her.",
  ),
  task(
    "Your school is talking about safety. Write a short passage to give advice on staying safe on the way to school. Include:",
    ["traffic safety", "one more safety tip", "why safety is important"],
    "Safety on the way to school is very important.\n\nFirst, we must obey the traffic rules. We should cross the road only when the light is green and walk on the pavement. When we ride bikes, we should not ride too fast or carry friends on the back.\n\nSecond, we should not talk to strangers or take things from them. If we feel unsafe, we should go to a shop or a police officer for help.\n\nLife is precious, so we must always be careful.",
  ),
  task(
    "Your class is preparing for graduation. Write a short passage about your three years at junior high school. Include:",
    ["one thing you will always remember", "how you have changed", "your wishes for the future"],
    "Time flies. My three years at junior high school are coming to an end.\n\nI will always remember our school sports meeting in Grade 8. Our class won the relay race, and everyone shouted and hugged each other.\n\nIn these years I have changed a lot. I used to be shy, but now I am brave enough to speak in front of the class. I have also learned to plan my time.\n\nI hope all my classmates will enjoy senior high school and make their dreams come true.",
  ),
];

/** zhongkaoWriting is the writing of the Zhongkao paper. */
export const zhongkaoWriting: TopicDef = judgedExamTopic({
  id: "zhongkao-writing",
  title: t("Zhongkao Writing", "中考书面表达"),
  summary: t(
    "Write a short text of about 80 words on a subject of school and daily life that covers every point a task gives, as Zhongkao papers ask.",
    "按照中考书面表达的要求，就学校和日常生活中的话题写一篇约 80 词的短文，写到题目给出的每个要点。",
  ),
  intro: t(
    "A Zhongkao writing task gives a subject and a few points. A good answer covers each point with a detail or a reason, in short paragraphs that link, and sounds like a student writing to real readers.",
    "中考书面表达会给出话题和几个要点。好的作文要用细节或理由写清每个要点，段落简短、衔接自然，读起来像学生写给真实读者的文字。",
  ),
  prerequisites: ["writing-an-email-to-a-friend", "writing-about-a-past-event"],
  encompasses: [
    { topic: "writing-an-email-to-a-friend", weight: 0.3 },
    { topic: "writing-about-a-past-event", weight: 0.3 },
  ],
  criteria: ["zhongkao-points", "zhongkao-clear"],
  point: {
    id: "zhongkao-writing",
    title: t("A short text", "短文写作"),
    explanation: t(
      "Read the task and number its points. Plan one or two sentences for each, with a detail or a reason: *I like her because ...*, *For example, ...*. Begin with a sentence that tells the reader your subject, give the points in order with linking words such as *First*, *Also*, *However* and *Finally*, and end with a sentence of your own feeling or hope. Use the tense the subject needs: the past for last weekend, *be going to* for plans. An email has a greeting and a closing with the name the task gives.\n\n> **Watch out.** A point you leave out costs more than a small mistake: tick off each numbered point before you finish.",
      "读题并给要点编号。每个要点计划写一两句，并给出细节或理由：*I like her because ...*、*For example, ...*。开头一句告诉读者你写什么，用 *First*、*Also*、*However*、*Finally* 等连接词按顺序写出各个要点，最后用一句话写出自己的感受或希望。时态要符合话题：写上周末用过去时，写计划用 *be going to*。邮件要有称呼，以及署有题目所给姓名的结束语。\n\n> **注意。** 漏掉一个要点比犯一个小错误损失更大：结束前逐一核对每个编号要点。",
    ),
  },
  question: t("Write the text the task asks for.", "按要求写出这篇短文。"),
  bank,
  limits: { minWords: 60, maxChars: 1100 },
  xp: 12,
  what: t("answer", "范文"),
  check: t(
    "Confirm you wrote about 80 words, covered every numbered point with a detail or a reason, used the right tense and linked your sentences.",
    "核对篇幅约 80 词、每个编号要点都写到并有细节或理由、时态正确、句子之间有衔接。",
  ),
});
