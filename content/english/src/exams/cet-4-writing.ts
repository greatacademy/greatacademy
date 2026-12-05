// CET-4 writing, judged by a model: an essay of 120 to 180 words in 30 minutes on a subject of campus life, study or
// society, often set by a short prompt or a saying. Every task and model essay is written for this course.

import { type TopicDef, t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { judgedExamTopic } from "./kit.ts";

const essay = (prompt: string, model: string): WritingItem => ({
  task: `${prompt} You should write at least 120 words but no more than 180 words.`,
  model,
});

const bank: readonly WritingItem[] = [
  essay(
    "Write an essay on the importance of reading. You can cite examples to illustrate your views.",
    "Reading is one of the most valuable habits a person can develop, especially at university.\n\nFirst, reading widens our knowledge. Through books we can learn about history, science and the lives of people in other countries without leaving our rooms. A student of engineering who reads history, for example, may understand better how technology has changed society.\n\nSecond, reading improves our thinking and language. When we follow a long argument or story, we learn to concentrate, to judge ideas and to express ourselves more clearly. Many good writers say they learned to write by reading.\n\nFinally, reading is a source of comfort and pleasure. After a stressful day, a good novel can help us relax and see our problems from a new angle.\n\nIn short, reading feeds both the mind and the heart. We should set aside time every day for it, even if only half an hour before sleep.",
  ),
  essay(
    "Write an essay on whether college students should take part-time jobs.",
    "More and more college students now take part-time jobs, and people hold different views about it.\n\nIn my opinion, a part-time job can do students a lot of good, as long as it does not take too much time. To begin with, it helps students pay part of their living costs and so reduces the burden on their families. More importantly, it gives them experience of the real world. By working in a shop or tutoring children, students learn to communicate, to work in a team and to manage their time, skills that will help them find jobs after graduation.\n\nHowever, students must keep their main task in mind, which is study. If they work too many hours, they may feel tired in class and fall behind.\n\nTherefore, I believe students should choose jobs of a few hours a week, preferably ones related to their future careers. In this way they can gain experience without harming their studies.",
  ),
  essay(
    "Write an essay on how to deal with stress at college.",
    "Stress has become a common problem among college students. Exams, competition for good grades and worries about future jobs can all leave students feeling anxious. How should we deal with it?\n\nFirst of all, we should plan our time well. Much stress comes from leaving work until the last minute. If we make a weekly plan and finish tasks step by step, we will feel more in control.\n\nSecondly, regular exercise is a great way to relax. A short run or a game of basketball can clear the mind and improve sleep, which in turn makes us better able to face problems.\n\nThirdly, we should not keep our worries to ourselves. Talking to friends, family or a teacher often makes a problem seem smaller, and most universities have counsellors who can help.\n\nIn conclusion, stress is a normal part of life, but with good planning, exercise and support, we can keep it under control.",
  ),
  essay(
    'Write an essay on the topic "Online Learning: Opportunities and Challenges".',
    "With the development of the internet, online learning has become part of many students' lives. It brings both opportunities and challenges.\n\nOn the one hand, online learning offers great freedom. Students can study at any time and any place, and they can watch a difficult lecture again and again until they understand it. It also allows people in remote areas to attend courses given by top teachers, which makes education fairer.\n\nOn the other hand, online learning requires strong self-discipline. Without a teacher in the room, many students are easily distracted by games and social media. Besides, they have fewer chances to discuss problems face to face with teachers and classmates.\n\nTo make the most of online learning, students should set clear goals, keep a regular timetable and take part actively in online discussions. Only in this way can we enjoy its advantages while overcoming its difficulties.",
  ),
  essay(
    'Write an essay on the saying "Practice makes perfect."',
    'The saying "Practice makes perfect" tells us that no one is born an expert; skill comes from doing something again and again.\n\nThere are countless examples of this. Great pianists practise for hours every day, even after they become famous. Lang Lang, the well-known Chinese pianist, began practising as a small child and has never stopped. The same is true of athletes, writers and scientists.\n\nThe saying also applies to our studies. When I started learning English, I was afraid to speak because I made so many mistakes. But I kept practising with classmates and in an English club, and gradually I became more fluent and confident.\n\nOf course, practice must be done in the right way. Repeating the same mistakes will not help; we should practise with purpose and learn from our errors.\n\nIn a word, whatever we want to achieve, we must be willing to practise patiently. Success belongs to those who keep trying.',
  ),
  essay(
    "Write an essay on the role of volunteering in college students' lives.",
    "Volunteering has become popular among college students. They help in community centres, teach children in rural schools and serve at sports events. In my view, volunteering plays an important role in their lives.\n\nFirst, volunteering allows students to give something back to society. By helping the elderly or children in need, they make a real difference to other people's lives.\n\nSecond, volunteering helps students grow. They meet people from different backgrounds, learn to solve practical problems and develop a sense of responsibility. Many students say that volunteering made them more patient and more grateful for what they have.\n\nThird, volunteer experience can be useful in the future. Employers often value candidates who have shown they can work in a team and care about others.\n\nTherefore, I encourage every college student to try volunteering. Even a few hours a month can bring benefits to both others and ourselves.",
  ),
  essay(
    "Write an essay on the importance of keeping a good relationship with your roommates.",
    "For most college students, roommates are the people they spend the most time with. Keeping a good relationship with them is therefore very important.\n\nA good relationship makes daily life pleasant. When roommates respect each other, the dormitory becomes a place where everyone can rest and study in peace. On the contrary, constant arguments about noise or cleaning can make life miserable and even affect one's studies.\n\nHow can we get along well with roommates? First, we should respect their habits and privacy, for example by keeping quiet when others are sleeping. Second, we should share the housework fairly and keep the room tidy. Third, when problems arise, we should talk about them openly and calmly instead of complaining behind others' backs.\n\nIn short, a good relationship with roommates does not come by chance. It requires respect, understanding and good communication, and it will make our college years much happier.",
  ),
  essay(
    "Write an essay on whether it is necessary for college students to learn a second foreign language.",
    "Nowadays many universities offer courses in a second foreign language, such as French, Japanese or Spanish. Is it necessary for college students to learn one?\n\nI think it is worthwhile for students who have the time and interest. First, a second foreign language opens the door to another culture. Reading books and watching films in their original language gives us a deeper understanding of how other people think and live.\n\nSecond, it can improve our career prospects. As China's trade with the world grows, companies need staff who can communicate with partners from many countries. A graduate who speaks English and another foreign language will stand out.\n\nHowever, learning a language takes a great deal of effort, and students should not neglect their major or their English.\n\nTherefore, students should decide according to their own goals. For those planning to work abroad or in international business, a second foreign language is a wise investment.",
  ),
  essay(
    "Write an essay on how to make good use of your time at college.",
    "College is a precious period of life, but many students waste much of it on games and aimless chatting. How can we make good use of our time?\n\nFirst, we should set clear goals. Knowing what we want to achieve, whether it is a good degree, a skill or a place in graduate school, helps us decide what is worth our time.\n\nSecond, we should make a plan and stick to it. A simple daily list of tasks, done in order of importance, prevents us from putting things off. Using small pieces of time, such as the minutes waiting for a bus, to review new words can also add up to a lot.\n\nThird, we should balance study and rest. Joining clubs, doing sports and making friends are also valuable parts of college life, and they help us work more efficiently.\n\nIn conclusion, time is limited, and once lost it never returns. Let us use our college years wisely.",
  ),
  essay(
    'Write an essay on the topic "The Influence of Smartphones on College Students".',
    "Smartphones have become an essential part of college students' lives. Their influence is both positive and negative.\n\nOn the positive side, smartphones make study and life more convenient. Students can look up information, download course materials and learn languages through apps. They can also stay in touch with family and friends wherever they are.\n\nOn the negative side, many students spend too much time on their phones. Some play games or watch short videos late into the night and feel tired the next day. Others check their phones constantly during class and miss important points. Too much screen time may also harm their eyes and reduce face-to-face communication.\n\nIn my view, the smartphone itself is neither good nor bad; what matters is how we use it. We should set limits on our screen time, turn off unnecessary notifications and put our phones away when studying. In this way, the smartphone can be a useful tool instead of a distraction.",
  ),
  essay(
    "Write an essay on the importance of physical exercise for college students.",
    "Many college students spend most of their day sitting in classrooms, libraries and dormitories. As a result, they get little physical exercise, which I believe is a serious problem.\n\nExercise is important first of all for our health. Regular activity strengthens the heart and muscles, helps control weight and reduces the risk of many illnesses. A healthy body is the basis for everything else we want to do.\n\nExercise also benefits the mind. Studies show that people who exercise regularly sleep better, feel less stressed and concentrate more easily. A walk or a game of badminton after hours of study can refresh us and make our work more efficient.\n\nIn addition, team sports help us make friends and learn cooperation.\n\nTherefore, students should make exercise part of their daily routine. Even thirty minutes a day, such as jogging, swimming or cycling to class, can make a great difference to our health and happiness.",
  ),
  essay(
    'Write an essay on the topic "Saving Food Starts with Me".',
    "Food waste is a common problem in our society. In school dining halls and restaurants, it is not unusual to see plates of half-eaten food thrown away. Saving food should start with each of us.\n\nWasting food is wrong for several reasons. Growing food takes a great deal of land, water and labour, and when we throw it away, all these resources are wasted too. Moreover, while we waste food, many people in the world still do not have enough to eat.\n\nThere are simple things we can all do. In the dining hall, we should take only as much as we can eat. When eating out with friends, we should order sensibly and take leftovers home. At home, we can plan our shopping so that food does not go bad in the fridge.\n\nSaving food is not only about money but also about respect for the hard work of farmers and for the earth. If everyone does a little, together we can make a big difference.",
  ),
  essay(
    "Write an essay on how to be a good team member.",
    "In college and at work, we often have to work in teams. Being a good team member is therefore an important skill.\n\nFirst, a good team member is responsible. He or she finishes the tasks given on time and does not leave the work to others. When everyone does their share, the whole team succeeds.\n\nSecond, a good team member communicates well. This means listening carefully to others' ideas, expressing one's own views clearly and politely, and keeping others informed about progress. Many team problems come from misunderstandings that good communication could prevent.\n\nThird, a good team member is willing to help and to compromise. When a teammate is having difficulty, offering help strengthens the team. When opinions differ, being open to other ideas leads to better solutions.\n\nIn short, responsibility, communication and cooperation make a good team member. With these qualities, we can achieve far more together than we could alone.",
  ),
  essay(
    'Write an essay on the topic "Should College Students Start Their Own Businesses?"',
    "In recent years, more and more college students have started their own businesses, encouraged by government support and the success stories of young entrepreneurs. Is this a good choice?\n\nStarting a business has clear advantages. It allows students to turn their ideas into reality and to develop skills such as leadership, planning and problem-solving. Even if the business fails, the experience can be valuable for their future careers.\n\nHowever, the risks should not be ignored. Most students lack money, experience and knowledge of the market, and many new businesses fail within a few years. A student who spends too much time on a business may also neglect his or her studies.\n\nIn my opinion, students should not rush into starting a business. They should first learn as much as possible, gain some work experience and test their ideas on a small scale. With careful preparation, their chances of success will be much greater.",
  ),
  essay(
    "Write an essay on the importance of honesty.",
    "Honesty is one of the most important qualities a person can have. It is the basis of trust between people and of a healthy society.\n\nIn personal relationships, honesty builds trust. If we always tell the truth, our friends and family know they can rely on us. Once we are caught in a lie, however, it can take a long time to win back their trust.\n\nIn study and work, honesty is equally important. Cheating in an exam may bring a higher mark, but it does not bring real knowledge, and if discovered it can ruin a student's record. Companies, too, value honest employees and prefer to do business with honest partners.\n\nBeing honest is not always easy. Sometimes telling the truth means admitting a mistake or facing criticism. But in the long run, honesty brings respect and peace of mind.\n\nTherefore, we should all try to be honest in what we say and do, even when no one is watching.",
  ),
  essay(
    "Write an essay on how to protect the environment in daily life.",
    "Environmental problems such as air pollution and plastic waste have become serious in many places. Protecting the environment is not only the government's job; each of us can help in daily life.\n\nFirst, we can save energy and water. Turning off lights and computers when we leave a room, taking shorter showers and fixing dripping taps all reduce waste.\n\nSecond, we can reduce rubbish. Carrying a cloth bag and a water bottle helps us avoid plastic bags and bottles. We should also sort our rubbish properly so that more of it can be recycled.\n\nThird, we can choose greener ways to travel. Walking, cycling and taking public transport instead of driving reduce air pollution and are good for our health too.\n\nThese actions may seem small, but if millions of people take them every day, the effect on the environment will be enormous. Let us start with ourselves and make our world cleaner and greener.",
  ),
  essay(
    "Write an essay on the value of traditional Chinese culture to young people today.",
    "Living in a modern world of smartphones and fast food, some young people think traditional Chinese culture is old-fashioned. In my opinion, it still has great value for us today.\n\nFirst, traditional culture gives us a sense of identity. Festivals such as the Spring Festival and the Mid-Autumn Festival remind us of the importance of family, and classical poems and stories connect us with the long history of our nation.\n\nSecond, traditional culture contains wisdom that is still useful. Ideas such as respect for parents, honesty and living in harmony with nature can guide our behaviour in modern society.\n\nThird, traditional arts such as calligraphy, Peking Opera and paper cutting can enrich our lives and help us relax in a busy world.\n\nTherefore, young people should learn about and pass on traditional culture. We can read classical works, take part in traditional festivals and even introduce Chinese culture to friends from other countries.",
  ),
  essay(
    'Write an essay on the topic "Learning from Failure".',
    "Nobody likes to fail, but failure is a part of life that everyone experiences. What matters is not whether we fail but what we learn from it.\n\nFailure can be a good teacher. When something goes wrong, we are forced to think about why. A student who fails an exam may discover that his study methods are poor and change them. In this way, failure shows us where we need to improve.\n\nFailure also builds strength of character. Many successful people failed many times before they succeeded. Thomas Edison, for example, tried thousands of materials before he made a practical light bulb. Each failure taught him something and made him more determined.\n\nOf course, learning from failure requires the right attitude. Instead of blaming others or giving up, we should face our mistakes honestly and try again.\n\nIn conclusion, failure is not the end but a step on the road to success. As the saying goes, failure is the mother of success.",
  ),
  essay(
    "Write an essay on whether students should choose a major according to their interests or job prospects.",
    "When choosing a major, many students face a difficult question: should they follow their interests or choose a subject with good job prospects?\n\nSome people believe job prospects should come first. They argue that a major in a popular field, such as computer science or finance, makes it easier to find a well-paid job after graduation.\n\nHowever, I believe interest should be the main consideration. Students who study a subject they love are more motivated, work harder and usually do better. Four years of studying a subject one dislikes can be painful, and a student without interest may never do well in that field.\n\nMoreover, the job market changes quickly. A field that is popular today may be crowded by the time students graduate, while new kinds of jobs keep appearing.\n\nOf course, students should also consider practical matters. The ideal choice is a major that matches their interests and abilities and also offers reasonable career opportunities.",
  ),
  essay(
    "Write an essay on how to improve your English.",
    "English is important for college students, but many find it hard to improve after years of study. Here are some ways that have worked for me.\n\nFirst, read and listen as much as possible. Reading English news, short novels and articles on subjects we enjoy builds our vocabulary naturally. Listening to podcasts and watching English films with English subtitles improves our listening and pronunciation.\n\nSecond, use English actively. Many students can understand English but cannot speak or write it well because they rarely use it. Joining an English club, talking with classmates in English and keeping a short English diary all help.\n\nThird, review regularly. New words are easily forgotten, so we should review them a few days later and again a week later. Learning words in sentences rather than in lists also makes them easier to remember.\n\nFinally, be patient. Progress in a language is slow but steady. If we practise a little every day, we will see real improvement over time.",
  ),
];

/** cet4Writing is the writing part of CET-4. */
export const cet4Writing: TopicDef = judgedExamTopic({
  id: "cet-4-writing",
  title: t("CET-4 Writing", "四级写作"),
  summary: t(
    "Write an essay of 120 to 180 words in 30 minutes on a subject of campus life, study or society, as CET-4 asks.",
    "按照大学英语四级的要求，在 30 分钟内就校园生活、学习或社会话题写一篇 120 到 180 词的短文。",
  ),
  intro: t(
    "A CET-4 essay is short, so it needs a clear plan: an opening that states your view, two or three points each with an example or a reason, and a closing that sums up or gives advice.",
    "四级作文篇幅短，需要清楚的结构：开头表明观点，中间写两三个要点，每个要点有例子或理由，结尾总结或提出建议。",
  ),
  prerequisites: ["writing-a-for-and-against-essay"],
  encompasses: [
    { topic: "writing-an-opinion-essay", weight: 0.3 },
    { topic: "writing-a-for-and-against-essay", weight: 0.2 },
  ],
  criteria: ["cet-essay-task", "cet-essay-language"],
  point: {
    id: "cet-4-writing",
    title: t("A short essay", "短文写作"),
    explanation: t(
      "Spend five minutes planning. Write an opening of one or two sentences that introduces the subject and gives your view. Then write two or three body paragraphs, each beginning with its point, *First*, *More importantly*, *On the other hand*, and supported by an example, a reason or a short story of your own. End with a sentence or two that sums up or suggests what to do. Leave three minutes to check verbs, articles and spelling.\n\n> **Watch out.** An essay under 120 words loses marks however good it is: count the lines as you write, about ten words a line.",
      "花五分钟构思。开头用一两句话引出话题并表明观点。然后写两三个主体段，每段以要点开头，如 *First*、*More importantly*、*On the other hand*，并用例子、理由或自己的小故事来支持。最后用一两句话总结或提出建议。留出三分钟检查动词、冠词和拼写。\n\n> **注意。** 不足 120 词的作文无论写得多好都会被扣分：边写边数行数，每行大约十个词。",
    ),
  },
  question: t("Write the essay the task asks for.", "按要求写出这篇短文。"),
  bank,
  limits: { minWords: 100, maxChars: 1400 },
  xp: 15,
  what: t("essay", "短文"),
  check: t(
    "Confirm that the essay has 120 to 180 words, states a clear view, supports each point with an example or a reason, and ends with a conclusion.",
    "核对短文在 120 到 180 词之间，观点清楚，每个要点都有例子或理由支持，并有结尾。",
  ),
});
