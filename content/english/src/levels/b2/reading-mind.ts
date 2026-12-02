// The reading unit of the B2 theme Mind and Behavior: habits, decisions, feelings and the science of why people act as they do.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-psychology",
  "b2-words-strong-feelings",
  "b2-words-decisions",
  "b2-words-behavior",
  "b2-words-memory-and-sleep",
  "b2-words-bonds",
  "b2-words-motivation",
  "b2-words-body-language",
  "b2-words-wellbeing",
  "b2-words-personality-types",
  "b2-words-academic-adjectives",
  "inversion-after-negative-adverbs",
  "parallel-structure",
]);

/** readingMind is the reading unit of the theme Mind and Behavior. */
export const readingMind: ReadingUnitDef = {
  id: "b2-reading-mind",
  title: t("Mind and Behavior", "心理与行为"),
  passages: [
    passage({
      id: "b2-mind-why-we-put-things-off",
      title: ["Why We Put Things Off", "我们为什么拖延"],
      body: `Almost everyone procrastinates sometimes. A student has a week to write an essay and starts it the night before. A worker needs to make a difficult phone call and cleans the kitchen instead. Later, both feel tired, guilty and a little ashamed. Why do we keep doing something that so clearly makes our lives worse?

For a long time, procrastination was seen as a problem of poor planning or of being lazy. If people only planned better or worked harder, it was thought, they would stop. Psychologists now believe that this view misses something fundamental. Procrastination, they argue, is less about time than about feelings.

When a task makes us anxious, bored or doubtful about ourselves, we feel an impulse to get away from that feeling. Putting the task off makes us feel better at once, and that good feeling reinforces the behavior: the next time, the temptation to delay is even stronger. In this way, procrastination works like a bad habit. The person is not avoiding the work itself so much as the bad feelings that come with it.

This explains why perfectionists often procrastinate. If a piece of work must be free of mistakes, every start looks like a way to fail. It also explains why willpower alone does not often solve the problem. Telling yourself to try harder does nothing about the fear under it.

What does help? First, making the start very small: not "write the essay" but "write two sentences." Starting is the hardest part, and once we have started, we tend to keep going. Second, being kind to ourselves. Studies have found that students who forgave themselves for putting off one exam procrastinated less before the next one. Being hard on ourselves, it seems, only adds to the bad feelings that cause the delay. Third, taking away temptations, for example by leaving the phone in another room.

Not until we see procrastination as a way of dealing with feelings can we deal with it well. The goal is not to become a person who never delays, but to notice the feeling, name it, and begin anyway.`,
      grammar: ["inversion-after-negative-adverbs"],
      questions: [
        [
          ["What do psychologists now say procrastination is mainly about?", "心理学家认为，拖延主要与什么有关？"],
          ["Escaping unpleasant feelings", "逃避不愉快的感受"],
          [
            ["Not having enough time", "时间不够"],
            ["Being lazy", "懒惰"],
          ],
          ['"Procrastination, they argue, is less about time than about feelings."', "他们认为，拖延与其说关乎时间，不如说关乎感受。"],
        ],
        [
          ["Why do perfectionists often procrastinate?", "完美主义者为什么常常拖延？"],
          ["Every start looks like a way to fail", "每一个开头都可能是一次失败"],
          [
            ["They have too much work to do", "他们要做的工作太多"],
            ["They do not care about their work", "他们不在乎自己的工作"],
          ],
          [
            '"If a piece of work must be free of mistakes, every start looks like a way to fail."',
            "如果一件作品必须完美，那么每迈出第一步都可能是一次失败。",
          ],
        ],
        [
          ["What did students who forgave themselves do before the next exam?", "原谅了自己的学生在下一次考试前怎样？"],
          ["They procrastinated less", "他们拖延得更少了"],
          [
            ["They procrastinated more", "他们拖延得更多了"],
            ["They stopped studying", "他们不再学习了"],
          ],
          [
            "Students who forgave themselves for one exam procrastinated less before the next one.",
            "为一次考试原谅了自己的学生，在下一次考试前拖延得更少。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-the-science-of-first-impressions",
      title: ["The Science of First Impressions", "第一印象的科学"],
      body: `We like to think that we judge other people carefully, after getting to know them. In fact, we form an impression of a stranger in less than a second. In one famous experiment, people were shown photos of faces for just a tenth of a second and asked whether each person looked trustworthy, skilled or friendly. Their judgments were almost the same as those of people who looked at the photos for as long as they liked.

These quick judgments are largely instinctive. Long before our ancestors had words, they needed to decide at once whether someone was a friend or a threat. The brain still does this, using signals such as facial expression, posture, tone of voice and the way a person moves. Much of this happens below the level of conscious thought: we often feel that we like or do not trust someone without being able to say why.

First impressions are also very hard to change. Once we have decided that someone is cold or warm, clever or slow, we tend to notice the evidence that agrees with our first view and to forget the evidence that does not. A teacher who believes on the first day that a pupil is lazy may see every late homework as evidence, and every good piece of work as luck.

Are these impressions accurate? Sometimes they are. People are often good at judging how outgoing or nervous a stranger is. But they are much worse at judging how honest or intelligent someone is, and their judgments are influenced by stereotypes about age, accent and looks. A person with a "baby face," for example, is often seen as more honest, and less skilled, than they really are.

What can we do with this knowledge? At a job interview, it is worth paying attention to the first minute: a firm greeting, a relaxed posture and a warm tone can matter more than we would like. When we are the ones judging, the lesson is the opposite. Hardly ever is our first impression the whole truth, and it is fair to give people a second look.`,
      grammar: ["inversion-after-negative-adverbs"],
      questions: [
        [
          ["How long did people see each face in the experiment?", "在实验中，人们看每张脸看了多久？"],
          ["A tenth of a second", "十分之一秒"],
          [
            ["As long as they liked", "想看多久就看多久"],
            ["Ten seconds", "十秒"],
          ],
          ['"People were shown photos of faces for just a tenth of a second."', "人们看到的每张人脸照片只有十分之一秒。"],
        ],
        [
          ["Why are first impressions hard to change?", "第一印象为什么难以改变？"],
          ["We notice the evidence that agrees with our first view", "我们会留意与最初看法一致的证据"],
          [
            ["We never meet the same person twice", "我们从不会两次见到同一个人"],
            ["Our memory of faces is very poor", "我们对面孔的记忆很差"],
          ],
          [
            '"We tend to notice the evidence that agrees with our first view and to forget the evidence that does not."',
            "我们往往留意与最初看法一致的证据，而忘掉不一致的证据。",
          ],
        ],
        [
          ["What are people much worse at judging from a first impression?", "仅凭第一印象，人们在判断什么方面要差得多？"],
          ["How honest or intelligent someone is", "一个人有多诚实或多聪明"],
          [
            ["How outgoing a stranger is", "陌生人有多外向"],
            ["How nervous a stranger is", "陌生人有多紧张"],
          ],
          ['"They are much worse at judging how honest or intelligent someone is."', "他们在判断诚实或智力方面要差得多。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-how-habits-are-formed",
      title: ["How Habits Are Formed", "习惯是如何养成的"],
      body: `Much of what we do each day, we do without thinking. We brush our teeth, check our phones and take the same way to work while we are thinking of other things. Psychologists estimate that a large part of our behavior each day is habit, not decision. This is not a bad thing. If we had to deliberate about every small action, we would be exhausted before breakfast.

A habit forms through a simple cycle of three parts. First comes a cue: a time, a place, a feeling or another action. Then comes the routine, the behavior itself. Finally comes a reward, something that feels good. Each time the cycle is repeated, the link between the cue and the routine is reinforced, until the cue starts the behavior almost by itself. A worker who feels tired at three o'clock, walks to the coffee shop and enjoys a sweet cake will soon find herself standing up at three o'clock without having decided anything.

How long does it take? A popular belief says twenty-one days, but a study that followed people trying to build a new habit, such as drinking water with lunch or going for a walk after dinner, found that it took sixty-six days on average, and much longer for some people. Missing a single day did not matter much; what mattered was repeating the action in the same situation.

Understanding the cycle also helps us change bad habits. Willpower alone is not very reliable, because temptation tends to be strongest when we are tired or worried. A better approach is to keep the cue and the reward but change the routine. The worker at three o'clock could take a short walk outside instead, which also gives her a break and a change of scene. Another approach is to change the situation itself: people who want to eat less sugar are wise not to keep it at home.

Habits are not good or bad in themselves. They are a tool, and like any tool, they can build a life or damage it.`,
      grammar: ["parallel-structure"],
      glossed: ["cue"],
      questions: [
        [
          ["What are the three parts of the habit cycle?", "习惯循环的三个部分是什么？"],
          ["A cue, a routine and a reward", "提示、惯常行为和奖励"],
          [
            ["A plan, an effort and a result", "计划、努力和结果"],
            ["A feeling, a decision and a punishment", "感受、决定和惩罚"],
          ],
          ["First comes a cue, then the routine, and finally a reward.", "先是提示，然后是惯常行为，最后是奖励。"],
        ],
        [
          ["How long did it take on average to form a new habit in the study?", "在那项研究中，养成一个新习惯平均需要多久？"],
          ["Sixty-six days", "六十六天"],
          [
            ["Twenty-one days", "二十一天"],
            ["One week", "一周"],
          ],
          ['"It took sixty-six days on average, and much longer for some people."', "平均需要六十六天，有些人还要久得多。"],
        ],
        [
          ["What is a better approach to a bad habit than willpower alone?", "对付坏习惯，比单靠意志力更好的方法是什么？"],
          ["Keeping the cue and the reward but changing the routine", "保留提示和奖励，但改变惯常行为"],
          [
            ["Punishing yourself every time", "每次都惩罚自己"],
            ["Waiting until you are less tired", "等到自己不那么累的时候"],
          ],
          ['"A better approach is to keep the cue and the reward but change the routine."', "更好的方法是保留提示和奖励，但改变惯常行为。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-what-dreams-might-be-for",
      title: ["What Dreams Might Be For", "梦可能有什么用"],
      body: `Every night, most of us spend about two hours dreaming, whether we remember it or not. In our dreams we fly, fall, run from threats, meet people who died long ago and return to schools we left years before. Some dreams are happy; others are nightmares that wake us with our hearts beating fast. But why do we dream at all? Scientists still do not agree, although there are several serious theories.

The oldest modern theory came from Sigmund Freud, who believed that dreams express wishes from the subconscious that we cannot admit during the day. Few psychologists today accept his ideas as he stated them, but many agree that dreams are often connected with our strongest feelings and worries.

A second theory says that dreams help memory. While we sleep, the brain seems to play again and organize the experiences of the day, keeping some and letting others go. In experiments, people who learned a task and then slept, and especially those who dreamed about the task, often did it better the next day than people who did not sleep.

A third theory sees dreams as a kind of therapy at night. During dreaming sleep, the brain chemicals connected with stress are at their lowest. This may allow us to experience sad memories again in a safe state, so that they feel less sharp in the morning. People who have lived through something terrible often dream about it, and some scientists believe this is part of how they recover.

A fourth theory suggests that dreams are practice. By imagining threats, such as being chased or failing an exam, the brain may be preparing us to deal with real ones. This might explain why so many dreams are about threats and so few are about calm, ordinary days.

These theories do not have to be alternatives; dreams may do several jobs at once. What is clear is that sleep matters. People who sleep badly for a long time often become forgetful, irritated and less able to control their feelings.`,
      grammar: ["parallel-structure"],
      names: ["Sigmund", "Freud"],
      questions: [
        [
          ["What did Freud believe dreams express?", "弗洛伊德认为梦表达了什么？"],
          ["Wishes from the subconscious", "来自潜意识的愿望"],
          [
            ["Memories of the past day only", "只有前一天的记忆"],
            ["Messages about the future", "关于未来的信息"],
          ],
          [
            "Freud believed that dreams express wishes from the subconscious that we cannot admit during the day.",
            "弗洛伊德认为，梦表达的是我们醒着时无法承认的来自潜意识的愿望。",
          ],
        ],
        [
          ["Who often did a task better the next day?", "谁第二天往往把任务做得更好？"],
          ["People who slept and dreamed about the task", "睡了觉并梦到这项任务的人"],
          [
            ["People who stayed awake all night", "整夜没睡的人"],
            ["People who did not learn the task", "没有学过这项任务的人"],
          ],
          [
            "People who learned a task and then slept, especially those who dreamed about it, often did it better.",
            "学了任务后去睡觉的人，尤其是梦到这项任务的人，往往做得更好。",
          ],
        ],
        [
          ["Why might so many dreams be about danger?", "为什么那么多梦都与危险有关？"],
          ["The brain may be practicing how to deal with real threats", "大脑可能在练习如何应对真正的威胁"],
          [
            ["Most people live dangerous lives", "大多数人过着危险的生活"],
            ["Calm days are impossible to remember", "平静的日子根本记不住"],
          ],
          [
            '"By imagining threats... the brain may be preparing us to deal with real ones."',
            "通过想象威胁，大脑可能在为我们应对真正的威胁做准备。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-introverts-in-a-loud-world",
      title: ["Introverts in a Loud World", "喧闹世界中的内向者"],
      body: `In many schools and offices, the person everyone admires seems to be the extrovert: someone who speaks up in class, enjoys parties, makes friends easily and thinks out loud. Children who prefer to read alone are told to join in more. Workers who stay quiet when the team talks are seen as less committed. Yet perhaps a third to a half of all people are introverts.

Introversion is often confused with shyness, but the two are different. A shy person fears being judged by others. An introvert may not be afraid at all; they just get their energy from time alone, while extroverts get theirs from company. After a long party, an extrovert may feel refreshed and an introvert exhausted, even if both enjoyed it.

Introverts tend to think before they speak, to prefer serious conversations with a few close friends to small talk with many people, and to work well on their own for a long time. These qualities have real value. Many scientists, writers and artists have described themselves as introverts, and studies suggest that introverted leaders can be especially good at managing teams of active, self-motivated people, because they listen to ideas instead of pushing their own.

The problem is that many places are designed for extroverts. Open offices, group projects and a culture of constant group talks can leave introverts drained before they have done their best work. In class, a teacher who rewards only the students who answer first may never hear the most thoughtful answer in the room.

Small changes can help. Teachers can give students a minute to think, or to write down an answer, before anyone speaks. Offices can offer quiet rooms as well as shared places. Introverts themselves can plan time to recharge after busy events, and can remember that being quiet is not the same as having nothing to say.

This does not mean that one temperament is better than the other. Most people are a mix of both, and a good team needs those who speak, those who listen, and those who do a bit of each.`,
      grammar: ["parallel-structure"],
      glossed: ["introversion", "shyness", "drained", "recharge"],
      questions: [
        [
          ["How is an introvert different from a shy person?", "内向的人与害羞的人有什么不同？"],
          ["An introvert gets energy from time alone but may not be afraid", "内向的人从独处中获得能量，但未必害怕"],
          [
            ["An introvert is always afraid of other people", "内向的人总是害怕别人"],
            ["An introvert never enjoys parties", "内向的人从不喜欢聚会"],
          ],
          [
            '"An introvert may not be afraid at all; they just get their energy from time alone."',
            "内向的人可能一点也不害怕；他们只是从独处中获得能量。",
          ],
        ],
        [
          ["Why can introverted leaders be good with self-motivated teams?", "内向的领导者为什么善于带领自我驱动的团队？"],
          ["They listen to ideas instead of pushing their own", "他们倾听别人的想法，而不是推销自己的想法"],
          [
            ["They make all the decisions alone", "他们独自作出所有决定"],
            ["They hold more meetings", "他们召开更多会议"],
          ],
          ['"They listen to ideas instead of pushing their own."', "他们倾听别人的想法，而不是强推自己的想法。"],
        ],
        [
          ["What can teachers do to help introverts in class?", "老师可以怎样在课堂上帮助内向的学生？"],
          ["Give students a minute to think before anyone speaks", "在任何人发言前给学生一分钟思考"],
          [
            ["Reward only the first answer", "只奖励第一个回答"],
            ["Make them speak first every time", "每次都让他们先发言"],
          ],
          [
            '"Teachers can give students a minute to think, or to write down an answer, before anyone speaks."',
            "老师可以在任何人发言前给学生一分钟思考或写下答案。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-the-power-of-saying-thank-you",
      title: ["The Power of Saying Thank You", "说声谢谢的力量"],
      body: `As children, we are taught to say thank you. As adults, we often forget why it matters. In recent years, psychologists have studied gratitude carefully, and their results suggest that this small habit has a very large effect on wellbeing.

In one famous study, people were divided into three groups. Every week for ten weeks, the first group wrote down five things they were grateful for, the second wrote down five things that had annoyed them, and the third just wrote down five events of the week. At the end, the grateful group felt more optimistic about the future, felt better about their lives and even reported doing more exercise than the other two groups.

Other studies have found similar results. People who regularly notice what they are grateful for tend to sleep better, to feel less envious of others and to recover more quickly from difficult times. Gratitude seems to shift attention from what we lack to what we have, which reduces the constant comparing of ourselves with others that so often leaves us dissatisfied.

Gratitude also makes bonds between people stronger. When we thank someone, we show that we have noticed their effort. In one experiment, students who were thanked for helping with a task were much more likely to help again. In couples, partners who feel appreciated report greater satisfaction and loyalty. Thanking someone, in other words, is not only polite; it builds the mutual trust on which friendships depend.

Many of us underestimate this. When people were asked to write a letter of thanks to someone who had helped them, they expected the person to feel only slightly pleased and perhaps a little embarrassed. In fact, those who received the letters were far more delighted than the writers had imagined.

This does not need money or much time. A short note, a message or a few honest words in person can be enough. Hardly ever does an action so small do so much good, both for the person who receives the thanks and for the person who gives it.`,
      grammar: ["inversion-after-negative-adverbs"],
      glossed: ["appreciated", "underestimate"],
      questions: [
        [
          ["What did the first group in the study write down each week?", "研究中第一组人每周写下了什么？"],
          ["Five things they were grateful for", "五件他们感激的事"],
          [
            ["Five things that had annoyed them", "五件让他们烦恼的事"],
            ["Five events of the week", "这一周的五件事"],
          ],
          ['"The first group wrote down five things they were grateful for."', "第一组写下了五件他们感激的事。"],
        ],
        [
          ["How does gratitude seem to work, according to the passage?", "根据文章，感恩似乎是如何起作用的？"],
          ["It shifts attention from what we lack to what we have", "它把注意力从我们缺少的转向我们拥有的"],
          [
            ["It makes us compare ourselves with others more", "它让我们更多地与别人比较"],
            ["It makes us need less sleep", "它让我们需要更少的睡眠"],
          ],
          [
            '"Gratitude seems to shift attention from what we lack to what we have."',
            "感恩似乎能把注意力从我们缺少的东西转向我们拥有的东西。",
          ],
        ],
        [
          ["How did people who received letters of thanks feel?", "收到感谢信的人感觉如何？"],
          ["Far more delighted than the writers had imagined", "比写信人想象的要高兴得多"],
          [
            ["Only slightly pleased", "只是有点高兴"],
            ["Awkward and annoyed", "尴尬而恼火"],
          ],
          ['"Those who received the letters were far more delighted than the writers had imagined."', "收到信的人比写信人想象的高兴得多。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-body-language-across-cultures",
      title: ["Body Language Across Cultures", "不同文化中的肢体语言"],
      body: `We communicate not only with words but with our faces, hands and bodies. A smile, a raised eyebrow or a move back can convey more than a whole sentence. It is tempting to believe that this nonverbal language is the same everywhere. Some of it is: people in very different cultures recognize the facial expressions of joy, fear and anger. But much of it is learned, and what is polite in one place can be rude in another.

Take eye contact. In many countries of Europe and North America, looking someone in the eye shows that you are honest and confident, and a person who looks away may be seen as hiding something. In parts of East Asia and Africa, however, looking straight at an older person or a boss can seem disrespectful, and looking down is a sign of good manners. A teacher from one culture may misinterpret a pupil from another as rude or as not honest when the child is only being polite.

Gestures cause even more problems. The sign made by joining the thumb and first finger in a ring means "OK" in the United States, money in Japan and something very rude in parts of South America. Moving the head from side to side means "no" in most countries but something close to "yes" in parts of India. Even counting on the fingers is different: some people start with the thumb, others with the first finger.

Personal space is different too. In some cultures, friends stand close, touch each other on the arm and kiss when they meet. In others, people prefer to keep more distance, and touching a stranger is not welcome. A person who stands too close can seem rude, while one who stands too far away can seem cold.

This does not mean we should stop using our bodies to communicate. It means we should be careful about what we first think a gesture means. When a gesture or a look seems strange, it is worth asking for clarification before deciding what it means. A good visitor, like a person who listens well, pays attention to the whole person, not only to their words.`,
      grammar: ["parallel-structure"],
      names: ["Japan", "India", "OK", "Asia", "Africa", "America", "Europe", "United"],
      glossed: ["eyebrow", "disrespectful", "thumb"],
      questions: [
        [
          ["What does lowering the eyes show in parts of East Asia and Africa?", "在东亚和非洲部分地区，垂下目光表示什么？"],
          ["Good manners", "有礼貌"],
          [
            ["Dishonesty", "不诚实"],
            ["Anger", "愤怒"],
          ],
          ['"Looking down is a sign of good manners."', "垂下目光是有礼貌的表现。"],
        ],
        [
          ["What does moving the head from side to side mean in parts of India?", "在印度部分地区，左右摇头是什么意思？"],
          ["Something close to yes", "接近于“是”的意思"],
          [
            ["A clear no", "明确的“不”"],
            ["Money", "钱"],
          ],
          [
            "In parts of India, moving the head from side to side means something close to yes.",
            "在印度部分地区，左右摇头的意思接近于“是”。",
          ],
        ],
        [
          ["What does the writer advise when a gesture seems strange?", "当一个手势看起来奇怪时，作者有什么建议？"],
          ["Ask for clarification before deciding what it means", "在判断它的意思前先请对方说明"],
          [
            ["Stop using gestures at all", "完全不再使用手势"],
            ["Trust your first interpretation", "相信你的第一印象"],
          ],
          ['"It is worth asking for clarification before deciding what it means."', "在判断它的意思之前，值得先请对方说明。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-making-better-decisions",
      title: ["Making Better Decisions", "作出更好的决定"],
      body: `Every day we make hundreds of decisions, from what to eat for breakfast to which job to accept. Most are small, and we make them quickly and without much thought. But even important decisions are less rational than we like to believe. Psychologists have shown that our judgments are influenced by tendencies that most of us never notice.

One of these is the way a question is described. In a famous experiment, people were told about a disease that would cause six hundred people to die and asked to pick between two plans. When the plans were described in terms of lives saved, most people picked the safe one. When exactly the same plans were described in terms of lives lost, most picked the dangerous one. The facts were exactly the same; only the words had changed.

Another tendency is to give too much weight to the first number we hear. When people were asked to guess a price after seeing a number that had nothing to do with the price, their guesses were higher if the number was high, even though they knew it meant nothing. Shops and negotiators use this effect all the time.

We are also bad at stopping. Having spent money or time on a plan, we keep going even when it is clearly failing, because we do not want to waste what we have already put in. A person may sit through a terrible movie to the end just because they paid for the ticket.

So what can we do? First, slow down for important decisions, and do not decide when you are tired, hungry or furious. Second, write down the alternatives and the trade-offs of each, which makes it harder to be swayed by words alone. Third, imagine that the decision has failed a year from now and ask why; this reveals risks that hope tends to hide. Finally, do not throw away intuition. For people with long experience in an area, such as nurses or firefighters, a quick feeling often comes from real knowledge.

Not only does making good decisions need clear thinking; it also needs us to be honest about how far our own thinking can go.`,
      grammar: ["inversion-after-negative-adverbs"],
      glossed: ["negotiators", "swayed"],
      questions: [
        [
          ["What changed between the two descriptions of the plans in the experiment?", "在实验中，两种对方案的描述之间有什么变化？"],
          ["Only the words", "只有措辞"],
          [
            ["The number of people", "人数"],
            ["The facts of the plans", "方案的事实"],
          ],
          ['"The facts were exactly the same; only the words had changed."', "事实完全一样，只是措辞变了。"],
        ],
        [
          ["Why do people keep going with a plan that is failing?", "人们为什么会坚持一个正在失败的计划？"],
          ["They hate to waste what they have already put in", "他们不愿浪费已经投入的东西"],
          [
            ["They do not notice that it is failing", "他们没注意到它在失败"],
            ["They want to save money", "他们想省钱"],
          ],
          [
            '"We keep going even when it is clearly failing, because we do not want to waste what we have already put in."',
            "即使计划明显在失败，我们也会坚持，因为我们不愿浪费已经投入的东西。",
          ],
        ],
        [
          ["Whose intuition often comes from real knowledge?", "谁的直觉往往建立在真实的知识之上？"],
          ["People with long experience in an area", "在某个领域有长期经验的人"],
          [
            ["People who are tired or hungry", "疲惫或饥饿的人"],
            ["People who decide very slowly", "决定得很慢的人"],
          ],
          [
            '"For people with long experience in an area, such as nurses or firefighters, a quick feeling often comes from real knowledge."',
            "对于在某个领域经验丰富的人，比如护士或消防员，快速的感觉往往建立在真实的知识之上。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-the-benefits-of-boredom",
      title: ["In Praise of Boredom", "为无聊正名"],
      body: `When was the last time you were really bored? For many people, the answer is harder than you might think. Waiting for a bus, standing in a queue or sitting in the waiting room of a doctor used to involve long stretches of doing nothing in particular. Today, most of us fill every empty moment by reaching for our phones. Boredom, it seems, has almost disappeared. Some psychologists believe this may be a loss.

Boredom is usually seen as not pleasant, and in its worst forms it certainly is. People who are chronically bored are more likely to suffer from depression and to engage in dangerous behaviour. In one remarkable experiment, participants were left alone in an empty room for fifteen minutes with nothing to do except press a button that gave them a mild electric shock. A significant number, particularly men, chose to shock themselves rather than sit quietly and think.

Yet many researchers now argue that ordinary, everyday boredom serves a useful purpose. It acts as a signal, telling us that what we are currently doing is not satisfying and motivating us to look for something with more meaning. Without that feeling, we might never change direction.

Boredom may also encourage creativity. When the mind has nothing external to focus on, it begins to wander, making unexpected connections between ideas. In a frequently cited study, one group of participants was first asked to complete a dull task on purpose: copying numbers from a telephone directory. Afterwards, they were asked to think of as many uses as possible for a pair of plastic cups. The bored group produced more ideas, and more original ones, than a group that had not done the dull task. Many writers and scientists have described ideas that came to them not at their desks, but in the shower or on a long walk.

The concern is that smartphones offer an instant escape from boredom, so we never stay with it long enough for these benefits to appear. Each time we check a feed, we receive a small, sudden reward, and our tolerance for quiet moments decreases. Some parents and teachers worry that children who are always entertained never learn to create their own fun.

None of this means that we should seek out tedious experiences. But it may be worth sometimes resisting the urge to fill every gap. Leave your phone in your pocket on the train, take a walk without headphones or simply look out of the window. You may feel restless at first. Then, if the researchers are right, your mind may begin to surprise you.`,
      glossed: ["boredom", "chronically", "participants", "directory", "tedious", "restless"],
      questions: [
        [
          ["What happened in the experiment with the empty room?", "空房间实验中发生了什么？"],
          ["Many people chose to give themselves an electric shock", "许多人选择电击自己"],
          [
            ["Everyone fell asleep within fifteen minutes", "所有人十五分钟内都睡着了"],
            ["Most people left the room early", "大多数人提前离开了房间"],
          ],
          [
            '"A significant number, particularly men, chose to shock themselves rather than sit quietly and think."',
            "相当一部分人，尤其是男性，宁愿电击自己也不愿安静地独自思考。",
          ],
        ],
        [
          ["What useful purpose does ordinary boredom serve?", "普通的无聊有什么用处？"],
          ["It signals that we should look for something more meaningful", "它提示我们去寻找更有意义的事情"],
          [
            ["It helps us sleep better at night", "它帮助我们晚上睡得更好"],
            ["It makes us remember facts more easily", "它让我们更容易记住事实"],
          ],
          [
            '"It acts as a signal, telling us that what we are currently doing is not satisfying and motivating us to look for something with more meaning."',
            "它是一种信号，告诉我们眼下做的事不能令人满足，促使我们去找更有意义的事。",
          ],
        ],
        [
          ["What did the bored group do better in the study?", "研究中无聊的那组在什么方面表现更好？"],
          ["Thinking of uses for plastic cups", "想出塑料杯的用途"],
          [
            ["Copying numbers from a directory", "从电话簿上抄号码"],
            ["Sitting quietly in an empty room", "安静地坐在空房间里"],
          ],
          [
            '"The bored group produced more ideas, and more original ones, than a group that had not done the dull task."',
            "无聊的那组比没做枯燥任务的那组想出了更多、更有创意的点子。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-memories-we-never-had",
      title: ["Memories We Never Had", "从未发生过的记忆"],
      body: `Most of us think of memory as a kind of video recording. Something happens, the brain stores it, and later we press play. If we remember an event clearly and with confidence, we assume that it happened more or less as we recall it. Decades of research suggest that this assumption is badly wrong. Memory is not a recording but a reconstruction, built again each time we remember, and it can be changed, distorted and even invented.

The psychologist Elizabeth Loftus has spent her career demonstrating this. In a classic study from 1974, people watched a film of a car accident and were then asked how fast the cars were going when they "hit" each other. Others were asked the same question, but with the word "smashed" instead of "hit". Those who heard "smashed" gave higher estimates of speed, and a week later they were more than twice as likely to report having seen broken glass, although there had been none in the film. A single word had changed their memory.

In later experiments, Loftus and her colleagues went further. They convinced a significant minority of adults in their study that, as children, they had been lost in a shopping centre and rescued by an elderly stranger, an event that had never happened. Some of them added vivid details of their own, describing the clothes of the stranger or their own fear.

These results have serious consequences, especially in the legal system. Eyewitness testimony is extremely persuasive to juries; a confident witness who points at the defendant and says "That's him" can be decisive. Yet when witnesses pick the wrong person, it is one of the leading causes of wrongful convictions. In the United States, in most of the cases where DNA evidence later released a person who had been found guilty by mistake, at least one eyewitness had identified the wrong person. Witnesses were not lying; they really believed what they remembered, often after police procedures or media reports had changed their memories without meaning to.

As a result, many police forces have changed their methods. Officers who conduct identity parades should not know which person is the suspect, so that they cannot give signals without knowing it, and witnesses' confidence should be recorded immediately, before it grows with time.

None of this means that memory is of no use. Most of the time, it serves us well enough for everyday purposes. But it is wise to treat our own memories, and those of others, with a little humility. The fact that we remember something clearly does not guarantee that it happened that way, or that it happened at all.`,
      names: ["Elizabeth", "Loftus", "United", "States", "DNA"],
      glossed: ["reconstruction", "distorted", "smashed", "implanted", "eyewitness", "testimony", "convictions", "humility"],
      questions: [
        [
          ["What does the writer say memory is like?", "作者认为记忆像什么？"],
          ["A reconstruction built again each time we remember", "每次回忆时都会重建的东西"],
          [
            ["A perfect video recording", "一段完美的录像"],
            ["A book that never changes", "一本永远不变的书"],
          ],
          [
            '"Memory is not a recording but a reconstruction, built again each time we remember."',
            "记忆不是录像，而是每次回忆时都会重建的东西。",
          ],
        ],
        [
          ['What did people who heard the word "smashed" later report?', '听到"撞碎"这个词的人后来报告了什么？'],
          ["Seeing broken glass that was not in the film", "看到了影片里并没有的碎玻璃"],
          [
            ["That the cars were driving slowly", "车开得很慢"],
            ["That nobody was hurt", "没有人受伤"],
          ],
          [
            '"They were more than twice as likely to report having seen broken glass, although there had been none in the film."',
            "他们报告看到碎玻璃的可能性是别人的两倍多，而影片里根本没有碎玻璃。",
          ],
        ],
        [
          ["Why should officers at identity parades not know who the suspect is?", "为什么主持列队辨认的警察不应知道谁是嫌疑人？"],
          ["So that they cannot give signals without knowing it", "以免他们无意中给出暗示"],
          [
            ["So that the suspect does not feel nervous", "以免嫌疑人紧张"],
            ["So that the witness can take more time", "以便证人有更多时间"],
          ],
          [
            '"Officers who conduct identity parades should not know which person is the suspect, so that they cannot give signals without knowing it."',
            "主持列队辨认的警察不应知道谁是嫌疑人，以免无意中给出暗示。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-the-myth-of-multitasking",
      title: ["The Myth of Multitasking", "多任务的神话"],
      body: `You are writing an essay with your phone beside you. Every few minutes, a message arrives, and you reply quickly before returning to your work. A video plays in another window. You feel busy and efficient, as though you are doing several things at once. According to decades of research in psychology, you are almost certainly wrong.

For most tasks that require attention, the human brain cannot really do two things at the same time. What feels like multitasking is in fact rapid switching between tasks. Each switch has a cost. The brain has to stop one set of rules, remember where it was in the other task, and load a new set of rules. This takes time, often less than a second, but these moments add up. Studies have found that people who switch between tasks take much longer to finish them, and make more mistakes, than people who complete them one after another.

There is also a cost that continues after the switch. When you return to your essay after replying to a message, part of your mind is still thinking about the conversation. Researchers call this "attention residue". The more often you switch, the more residue builds up, and the harder it becomes to think hard about anything.

In fact, people who multitask the most may be the worst at it. In a famous study at Stanford University, students who described themselves as heavy media multitaskers performed worse on tests of attention and memory than students who rarely multitasked. They were more easily pulled away by irrelevant information and slower to switch between tasks, the very skill they might be expected to be good at. Later research has produced mixed results, but there is little evidence that multitasking often makes people better at it.

There are some cases where it works. People can combine tasks when one of them is automatic, such as walking while talking, or folding clothes while listening to music. But even here there are limits: when a conversation becomes difficult, people often slow down or stop walking. Driving is a dangerous example. Talking on a phone while driving, even with a hands-free device, increases the risk of an accident a great deal, because the conversation draws attention away from the road.

The practical lesson is simple, though not always easy. When you need to concentrate, do one thing at a time. Turn off notifications, close the windows you do not need and put your phone in another room. You may feel less busy. But you will probably finish earlier, and do better work.`,
      names: ["Stanford", "University"],
      glossed: ["multitasking", "multitask", "multitaskers", "residue", "hands-free", "notifications"],
      questions: [
        [
          ['What is "multitasking" really, according to research?', '研究表明，"多任务"实际上是什么？'],
          ["Rapid switching between tasks", "在任务之间快速切换"],
          [
            ["Doing two things at exactly the same time", "真正同时做两件事"],
            ["Doing one task very slowly", "非常缓慢地做一件事"],
          ],
          ['"What feels like multitasking is in fact rapid switching between tasks."', "感觉像是多任务，其实是在任务之间快速切换。"],
        ],
        [
          ["What did the Stanford study find about heavy multitaskers?", "斯坦福的研究对经常多任务的人有什么发现？"],
          ["They did worse on tests of attention and memory", "他们在注意力和记忆测试中表现更差"],
          [
            ["They were the best at switching between tasks", "他们最擅长在任务间切换"],
            ["They remembered more than other students", "他们比其他学生记得更多"],
          ],
          [
            '"Students who described themselves as heavy media multitaskers performed worse on tests of attention and memory."',
            "自称经常同时使用多种媒体的学生在注意力和记忆测试中表现更差。",
          ],
        ],
        [
          ["Why is talking on a phone while driving dangerous?", "为什么开车打电话很危险？"],
          ["The conversation draws attention away from the road", "谈话分散了对道路的注意力"],
          [
            ["Holding the phone is against the law everywhere", "拿着手机在任何地方都违法"],
            ["The phone makes the car go faster", "手机让车开得更快"],
          ],
          ['"The conversation draws attention away from the road."', "谈话把注意力从道路上引开了。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-what-sleep-does-for-memory",
      title: ["What sleep does for memory", "睡眠对记忆的作用"],
      body: `Students preparing for an exam sometimes stay up all night, believing that every extra hour of study will help. Research on sleep and memory suggests that this may be one of the worst strategies they could choose. Sleep is not simply a time when the brain switches off. It is a time when the brain is busy organising what it has learned during the day.

Scientists have long known that people remember things better after sleeping. In a classic experiment in 1924, two American psychologists asked students to learn lists of nonsense syllables and checked them after periods of sleep or of being awake. The students forgot much less when they had slept.

During the day, new memories are kept for a short time in a region of the brain called the hippocampus. During deep sleep, the hippocampus appears to "replay" the experiences of the day, sending them to the outside layer of the brain, the cortex, where they can be kept for the long term. Experiments with rats have shown this clearly: patterns of brain activity recorded as a rat ran through a maze during the day were repeated, at higher speed, while it slept. In humans, experiments have found that playing a sound or a smell during sleep that was present during learning can strengthen the memory of what was learned.

Different stages of sleep seem to help with different kinds of memory. Deep sleep, which is more common early in the night, appears especially important for facts and events. Dream sleep, which is more common in the early morning, seems to help with skills, such as playing the piano, and with finding connections between ideas. In one famous study, people who slept were more than twice as likely as those who stayed awake to discover a hidden shortcut in a task with numbers.

Lack of sleep, by contrast, damages learning in two ways. It makes it harder to form new memories the next day, as the hippocampus becomes less able to take in new information. It also means that what was learned the day before is not kept well. A student who stays up all night may feel that they have covered more material, but they are likely to remember less of it.

The practical advice is simple. Spread study over several days rather than cramming it into one night. Sleep after learning, and sleep well on the night before an exam. As one sleep researcher put it, sleep is not the enemy of hard work; it is the part of hard work that happens while we are not looking.`,
      names: ["American"],
      glossed: [
        "nonsense",
        "replay",
        "rat",
        "syllables",
        "interference",
        "temporarily",
        "hippocampus",
        "cortex",
        "rats",
        "maze",
        "shortcut",
        "cramming",
        "nap",
      ],
      questions: [
        [
          ["What does the brain do during deep sleep?", "深度睡眠时大脑在做什么？"],
          ["It replays the day and moves memories to long-term storage", "它重放白天的经历，把记忆转入长期储存"],
          [
            ["It completely switches off", "它完全关闭"],
            ["It forgets everything learned that day", "它忘掉当天学的一切"],
          ],
          [
            "\"During deep sleep, the hippocampus appears to 'replay' the experiences of the day, sending them to ... the cortex.\"",
            "深度睡眠时，海马体似乎会重放白天的经历，把它们送往大脑皮层。",
          ],
        ],
        [
          ["What did the study with the task with numbers find?", "数学任务的研究发现了什么？"],
          ["People who slept were more likely to find a hidden shortcut", "睡过觉的人更可能发现隐藏的捷径"],
          [
            ["People who stayed awake did better", "熬夜的人做得更好"],
            ["Nobody found the shortcut", "没人发现捷径"],
          ],
          [
            '"People who slept were more than twice as likely as those who stayed awake to discover a hidden shortcut."',
            "睡过觉的人发现隐藏捷径的可能性是熬夜者的两倍多。",
          ],
        ],
        [
          ["What is the best advice for studying, according to the text?", "根据本文，学习的最好建议是什么？"],
          ["Spread study over several days and sleep after learning", "把学习分散到几天里，学完要睡觉"],
          [
            ["Study all night before the exam", "考试前通宵学习"],
            ["Never take a nap", "从不午睡"],
          ],
          [
            '"Spread study over several days rather than cramming it into one night. Sleep after learning."',
            "把学习分散到几天，而不是挤在一个晚上。学完之后要睡觉。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-faces-in-everything",
      title: ["Faces in everything", "处处都是脸"],
      body: `Look at the front of a car, and you may see a face: two headlights for eyes and a grille for a mouth, sometimes smiling, sometimes angry. People see faces in clouds, in the moon, in electric sockets, in the milk on their coffee and in burned toast. This experience is so common that it has a name: face pareidolia.

Why does it happen? The human brain is extremely good at detecting faces. Faces carry vital information about who someone is, how they feel and where they are looking. Within days of birth, babies prefer to look at simple patterns like faces rather than other shapes. In adults, a region of the brain sometimes called the fusiform face area responds strongly when we see faces. Brain scans show that this region also becomes active, very quickly, when people look at objects in which they see faces.

From an evolutionary point of view, it may make sense to be oversensitive. For our ancestors, failing to notice a face, perhaps a predator or an enemy hiding in the bushes, could be fatal, while seeing a face that was not there cost very little. A system that produces some false alarms is safer than one that misses real dangers. As a result, the brain seems to be set to find faces wherever there is even a hint of the basic pattern: two dark spots above a line.

In fact, we do not just see faces in objects; we read emotions in them too. Research has shown that people agree to a great degree about whether a face seen in an object looks happy, sad or surprised. A study in 2022 found that most people also tend to see these faces as male rather than female, which the researchers could not explain completely.

Pareidolia is not limited to faces. People hear words in random noise and in songs played backwards, and see animals and figures in clouds and rocks. Artists have used this tendency for centuries; Leonardo da Vinci advised painters to look at stains on walls to find ideas for landscapes and battles.

Designers use it as well. Many cars are designed with "friendly" or "aggressive" faces, and toys and robots are often given simple faces to make people feel more comfortable with them. Even the simple smiling symbol in a text message works because our brains are ready to see a face in just a few marks. Seeing faces in everything is not a sign that something is wrong. It is a sign of how social our brains are.`,
      names: ["Leonardo", "da", "Vinci"],
      glossed: [
        "headlights",
        "grille",
        "sockets",
        "toast",
        "pareidolia",
        "fusiform",
        "scans",
        "evolutionary",
        "oversensitive",
        "ancestors",
        "predator",
        "fatal",
        "hint",
        "stains",
        "aggressive",
      ],
      questions: [
        [
          ["Why do babies matter in this text?", "本文为什么提到婴儿？"],
          ["They prefer patterns like faces soon after birth", "他们出生后不久就偏爱类似人脸的图案"],
          [
            ["They cannot see faces at all", "他们根本看不见脸"],
            ["They see faces only in clouds", "他们只在云里看到脸"],
          ],
          [
            '"Within days of birth, babies prefer to look at simple patterns like faces rather than other shapes."',
            "出生几天内，婴儿就更喜欢看简单的类似人脸的图案，而不是其他形状。",
          ],
        ],
        [
          ["Why might it have been useful for our ancestors to see too many faces?", "为什么对祖先来说，多看出脸可能有用？"],
          ["Missing a real face could be fatal, while a false alarm cost little", "漏看真的脸可能致命，误报代价很小"],
          [
            ["Faces helped them find food", "人脸帮他们找到食物"],
            ["They wanted to make friends with animals", "他们想和动物交朋友"],
          ],
          [
            '"Failing to notice a face ... could be fatal, while seeing a face that was not there cost very little."',
            "没注意到一张脸可能致命，而看到不存在的脸代价很小。",
          ],
        ],
        [
          ["What did Leonardo da Vinci advise painters to do?", "达·芬奇建议画家做什么？"],
          ["Look at stains on walls to find ideas", "看墙上的污渍寻找灵感"],
          [
            ["Paint only real faces", "只画真实的人脸"],
            ["Never look at clouds", "永远不要看云"],
          ],
          [
            '"Leonardo da Vinci advised painters to look at stains on walls to find ideas for landscapes and battles."',
            "达·芬奇建议画家看墙上的污渍，为风景画和战争画寻找灵感。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-afraid-of-the-wrong-things",
      title: ["Afraid of the wrong things", "害怕错的东西"],
      body: `Many people are afraid of flying. They hold on to their seats as the plane takes off and feel relief when the plane lands. Yet the same people may drive to the airport without a second thought, even though, mile for mile, driving is far more dangerous than flying. Humans are often afraid of the wrong things, and psychologists have spent decades trying to understand why.

One reason is that we judge risk not by statistics but by how easily examples come to mind. Psychologists call this the "availability heuristic". A plane crash is rare, but when it happens, it is reported around the world, with dramatic pictures. Car accidents, which kill more than a million people worldwide every year, are so common that they rarely make the news. Because examples of plane crashes are vivid and memorable, we overestimate their likelihood. In the same way, people tend to overestimate the risk of shark attacks and terrorism and underestimate the risk of common diseases.

A second reason is control. People feel safer when they believe they are in control, as when driving, than when they must trust someone else, as when flying. We also fear risks that are new or strange to us more than familiar ones. A new technology, such as nuclear power or a new food additive, often worries people more than older dangers that cause far more harm, such as smoking or air pollution.

The way a risk affects people also matters. Disasters that kill many people at once, such as plane crashes or earthquakes, scare us more than risks that kill the same number of people one by one, such as falls in the home. Risks that seem unfair, imposed on us by others rather than chosen, also produce strong reactions.

After the attacks of 11 September 2001 in the United States, many Americans avoided flying and drove instead. One researcher, Gerd Gigerenzer, estimated that around sixteen hundred extra people died on American roads in the following year as a result. Fear of a dramatic risk had led people toward a more ordinary but more dangerous one.

Understanding these biases can help us make better decisions. Experts suggest asking a few simple questions when we feel afraid: How often does this actually happen? What is the risk compared with everyday activities? Am I afraid because the danger is real, or because it is vivid, new or out of my control? Fear evolved to protect us, and it is often useful. But in a world full of information, it pays to check whether our fears point in the right direction.`,
      names: ["United", "States", "Americans", "Gerd", "Gigerenzer", "American"],
      glossed: [
        "statistics",
        "availability",
        "heuristic",
        "memorable",
        "overestimate",
        "likelihood",
        "shark",
        "terrorism",
        "underestimate",
        "additive",
        "imposed",
        "biases",
      ],
      questions: [
        [
          ["Why do people overestimate the risk of plane crashes?", "人们为什么高估飞机失事的风险？"],
          ["Crashes are reported widely and are easy to remember", "空难被广泛报道，容易被记住"],
          [
            ["Planes crash more often than cars", "飞机比汽车更常出事"],
            ["Pilots are not well trained", "飞行员训练不足"],
          ],
          [
            '"Because examples of plane crashes are vivid and memorable, we overestimate their likelihood."',
            "因为空难的例子生动难忘，我们就高估了它的可能性。",
          ],
        ],
        [
          ["Why do people often feel safer driving than flying?", "为什么人们常常觉得开车比坐飞机安全？"],
          ["They feel in control when they drive", "开车时他们感到能掌控"],
          [
            ["Cars are newer than planes", "汽车比飞机新"],
            ["Roads are never busy", "道路从不拥挤"],
          ],
          [
            '"People feel safer when they believe they are in control, as when driving, than when they must trust someone else."',
            "人们相信自己能掌控时（比如开车）比必须信任别人时感到更安全。",
          ],
        ],
        [
          ["What happened after the attacks of 11 September 2001?", "2001 年 9 月 11 日袭击之后发生了什么？"],
          ["More people drove, and more died on the roads", "更多人开车，死于道路的人也更多了"],
          [
            ["Fewer people used cars", "开车的人变少了"],
            ["Flying became more dangerous than driving", "坐飞机变得比开车更危险"],
          ],
          [
            '"Around sixteen hundred extra people died on American roads in the following year as a result."',
            "结果第二年美国道路上多死了大约一千六百人。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-why-yawns-spread",
      title: ["Why yawns spread", "哈欠为什么会传染"],
      body: `Try reading about yawning without yawning yourself. For many people, it is harder than you might think. Simply seeing someone yawn, hearing a yawn, or even thinking about yawning can be enough to trigger one. Scientists have tried for decades to explain this strange phenomenon, known as contagious yawning.

Yawning itself is ancient and widespread. Almost all vertebrates, from fish to birds to humans, yawn. A yawn usually takes around six seconds and involves opening the mouth wide, breathing in a lot of air, stretching the jaw and often the whole body, and then breathing out more quickly. Yet its purpose remains uncertain.

For a long time, many people believed that we yawn because we need more oxygen. However, experiments in which people breathed air with extra oxygen or extra carbon dioxide found that it made no difference to how often they yawned. A more recent theory suggests that yawning helps to cool the brain. Taking in a large amount of air and stretching the jaw increases blood flow to the head, which may help to lower its temperature. Supporting this idea, studies have found that people yawn less when they hold a cold pack to their forehead, and that yawning varies with the temperature outside.

Contagious yawning is even harder to explain. It is found mainly in humans and some other social animals, including chimpanzees, and dogs may even catch yawns from their owners. In fact, children do not usually begin to catch yawns until the age of about four or five, the same age at which they begin to understand clearly that other people have their own ideas and feelings.

This has led some researchers to link contagious yawning to empathy, the ability to share the feelings of others. Several studies have found that people are more likely to catch a yawn from a family member or close friend than from a stranger. However, the evidence is mixed. A large study in 2014 found that age was the strongest factor: older people caught yawns less often. Measures of empathy explained very little. Some researchers now think contagious yawning may be a simpler form of copying, connected with the way groups of animals coordinate their behaviour, for example by becoming sleepy or alert at the same time.

What is clear is that yawning is not simply a sign of being bored, even if it can be awkward in a meeting or a classroom. The humble yawn, it seems, still has secrets to reveal. And if you have yawned while reading this, you are in good company.`,
      glossed: [
        "yawn",
        "yawns",
        "yawning",
        "yawned",
        "phenomenon",
        "contagious",
        "vertebrates",
        "jaw",
        "carbon",
        "dioxide",
        "forehead",
        "alertness",
        "alert",
        "chimpanzees",
        "empathy",
        "coordinate",
        "parachute",
      ],
      questions: [
        [
          ["What did experiments with extra oxygen show?", "增加氧气的实验说明了什么？"],
          ["It made no difference to how often people yawned", "对人们打哈欠的次数没有影响"],
          [
            ["People yawned much more", "人们打哈欠多得多"],
            ["People stopped yawning completely", "人们完全不再打哈欠"],
          ],
          ['"It made no difference to how often they yawned."', "这对他们打哈欠的频率没有影响。"],
        ],
        [
          ["When do children usually begin to catch yawns?", "孩子通常什么时候开始被哈欠传染？"],
          ["At about four or five years old", "大约四五岁"],
          [
            ["Before they are born", "出生之前"],
            ["Only when they become adults", "只有长大成人后"],
          ],
          [
            '"Children do not usually begin to catch yawns until the age of about four or five."',
            "孩子通常要到四五岁左右才开始被哈欠传染。",
          ],
        ],
        [
          ["What did the large study in 2014 find?", "2014 年的大型研究发现了什么？"],
          ["Age was the strongest factor", "年龄是最重要的因素"],
          [
            ["Empathy explained everything", "共情解释了一切"],
            ["Only children catch yawns", "只有孩子会被传染"],
          ],
          ['"Age was the strongest factor: older people caught yawns less often."', "年龄是最重要的因素：年纪大的人被哈欠传染得更少。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-the-song-that-will-not-leave",
      title: ["The song that will not leave", "挥之不去的歌"],
      body: `You hear a few seconds of a song in a shop, and for the rest of the day it plays again and again in your head. You try to think of something else, but the tune keeps coming back. This experience is so common that it has a name: an earworm. Surveys suggest that more than ninety percent of people experience earworms at least once a week, and some experience them every day.

Earworms are usually short fragments of a song, often the chorus, rather than the whole piece. They usually last from a few minutes to a few hours. Most people find them a little annoying or even pleasant, but for a small number, they can be distressing.

A study published in 2016 by researchers in London analysed the songs that thousands of people reported as earworms. They found that the most "sticky" songs tended to share certain features. They were usually fast and had a melody with a common overall shape, rising and falling in a way that is easy to sing. At the same time, they contained some unusual intervals or repetitions that made them distinctive. Songs that were popular and played frequently on the radio were also more likely to become earworms, which suggests that repetition plays a part.

Circumstances matter too. Earworms are more likely when we have heard a song recently or many times, when we are tired or worried, and when our minds are not busy, for example when walking, showering or doing routine tasks. Memory triggers can also bring them back: seeing a person, hearing a word or visiting a place connected with a song. Some researchers believe earworms may be connected to the tendency of the brain to complete patterns. If we hear only part of a song, the mind may keep replaying it, as if trying to finish it.

How can you stop one? Trying hard not to think about a song often makes it come back more strongly. Instead, research suggests several strategies. Listening to the whole song may help the mind feel that it is finished. Doing a task that requires attention, such as a puzzle or a difficult crossword, can occupy the parts of the brain involved. One study found that chewing gum reduced earworms, perhaps because moving the jaw interferes with the "inner voice" that repeats the song.

Earworms remind us how strongly music is tied to memory. The same features that make some songs impossible to forget may also explain why songs have been used for thousands of years to pass on stories, lessons and knowledge from one generation to the next.`,
      names: ["London"],
      glossed: [
        "sticky",
        "interferes",
        "tune",
        "earworm",
        "earworms",
        "fragments",
        "chorus",
        "distressing",
        "melody",
        "intervals",
        "repetitions",
        "repetition",
        "distinctive",
        "showering",
        "triggers",
        "replaying",
        "crossword",
        "chewing",
        "gum",
        "jaw",
      ],
      questions: [
        [
          ["How common are earworms?", "耳虫现象有多常见？"],
          ["More than ninety percent of people have them at least once a week", "九成以上的人每周至少出现一次"],
          [
            ["Only musicians experience them", "只有音乐家会遇到"],
            ["They happen once in a lifetime", "一生只出现一次"],
          ],
          ['"More than ninety percent of people experience earworms at least once a week."', "九成以上的人每周至少会有一次耳虫现象。"],
        ],
        [
          ["What kind of songs tend to become earworms?", "什么样的歌容易成为耳虫？"],
          ["Fast songs with an easy melody and something unusual", "节奏快、旋律易唱又有特别之处的歌"],
          [
            ["Very slow songs with no words", "非常慢、没有歌词的歌"],
            ["Songs that nobody has heard before", "没人听过的歌"],
          ],
          [
            '"They were usually fast and had a melody with a common overall shape ... At the same time, they contained some unusual intervals or repetitions."',
            "它们通常节奏快，旋律走向常见，同时又有一些不寻常的音程或重复。",
          ],
        ],
        [
          ["Why might chewing gum help?", "嚼口香糖为什么可能有帮助？"],
          ["Moving the jaw may interfere with the inner voice", "动下巴可能干扰内心的声音"],
          [
            ["It makes you forget all music", "它让你忘掉所有音乐"],
            ["It makes the song louder", "它让歌声更大"],
          ],
          [
            "\"Chewing gum reduced earworms, perhaps because moving the jaw interferes with the 'inner voice' that repeats the song.\"",
            '嚼口香糖能减少耳虫，也许是因为动下巴会干扰重复那首歌的"内心声音"。',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-why-we-laugh",
      title: ["Why we laugh", "我们为什么笑"],
      body: `Laughter is one of the most familiar human sounds, yet it is very hard to explain. We laugh at jokes, but we also laugh when we are nervous, embarrassed, relieved or simply happy to see a friend. Why do we do it?

The American psychologist Robert Provine spent years studying laughter by listening to people in ordinary places such as shopping centres and university campuses. He found that most laughter has little to do with jokes. In what he recorded, people usually laughed after quite ordinary remarks, such as "See you later" or "I know". Only around ten to twenty percent of the laughter came after anything that could be called funny. Laughter, he concluded, is mainly a social signal rather than a response to humour.

Provine also found that people are about thirty times more likely to laugh when they are with others than when they are alone. When we are alone, we may smile at something funny, but we rarely laugh out loud. Speakers laugh more than listeners, and laughter almost always comes at the end of a sentence, not in the middle, as if it were a kind of punctuation for speech.

Laughter is not only human. Researchers have recorded play sounds similar to laughter in chimpanzees and other apes, especially during play and tickling. This suggests that laughter developed long ago as a signal that play is friendly and not a real attack.

Why can't you tickle yourself? The answer lies in the ability of the brain to predict. When you move, a part of the brain called the cerebellum predicts the sensations that your movement will cause. Because it knows what is coming, the sensation is reduced. When someone else tickles you, the touch cannot be predicted, so it feels much stronger.

Laughter seems to bring real benefits. It can reduce stress, and laughing together helps people feel close. Some studies suggest that laughing with others increases our tolerance of pain, perhaps because it releases natural chemicals in the brain. Groups that laugh together often work together better. However, claims that laughter can cure serious illness are not supported by strong evidence.

Laughter is also contagious. Hearing others laugh makes us more likely to laugh, which is why television comedies have long used recorded laughter. In 1962, an outbreak of laughter at a girls' school in Tanganyika, now Tanzania, spread to other villages and caused schools to close for months.

Laughter, then, is less about jokes than about relationships. It is one of the ways we show others that we are friends, that we are safe and that we share the same view of the world.`,
      names: ["American", "Robert", "Provine", "Tanganyika", "Tanzania"],
      glossed: [
        "listeners",
        "tickles",
        "laughter",
        "embarrassed",
        "relieved",
        "campuses",
        "remarks",
        "humour",
        "punctuation",
        "chimpanzees",
        "apes",
        "tickling",
        "tickle",
        "tickled",
        "rats",
        "cerebellum",
        "sensations",
        "sensation",
        "tolerance",
        "contagious",
        "comedies",
        "outbreak",
      ],
      questions: [
        [
          ["What did Provine find about most laughter?", "普罗文发现大多数笑声有什么特点？"],
          ["It comes after ordinary remarks, not jokes", "它出现在普通话语之后，而不是笑话之后"],
          [
            ["It always comes after a joke", "它总是出现在笑话之后"],
            ["It happens mostly when people are alone", "它多发生在人独处时"],
          ],
          [
            '"Only around ten to twenty percent of the laughter came after anything that could be called funny."',
            "只有大约一到两成的笑声出现在可以称得上好笑的话之后。",
          ],
        ],
        [
          ["Why can't you tickle yourself?", "为什么你挠不了自己的痒痒？"],
          ["The brain predicts the touch, so it feels weaker", "大脑预知了触碰，所以感觉变弱"],
          [
            ["Your fingers are too weak", "你的手指太没力"],
            ["Your skin does not feel your own touch", "皮肤感觉不到自己的触碰"],
          ],
          ['"Because it knows what is coming, the sensation is reduced."', "因为大脑知道接下来会发生什么，感觉就减弱了。"],
        ],
        [
          ["What does the writer say about laughter and serious illness?", "作者对笑与重病有何看法？"],
          ["Claims that it can cure serious illness lack strong evidence", "说笑能治愈重病缺乏有力证据"],
          [
            ["Laughter cures most serious illnesses", "笑能治愈大多数重病"],
            ["Laughter makes illness worse", "笑会让病情加重"],
          ],
          [
            '"Claims that laughter can cure serious illness are not supported by strong evidence."',
            "说笑能治愈重病的说法没有有力证据支持。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-why-time-flies",
      title: ["Why time flies", "为什么时光飞逝"],
      body: `A clock measures time in the same way for everyone, but our experience of time is very different. An hour waiting at the doctor can feel endless, while an hour with friends passes in a moment. Many people also feel that the years pass faster as they get older. Psychologists have studied these experiences and found that our sense of time is affected by attention, emotion and memory.

One important factor is attention. When we are bored and waiting, we pay attention to time itself, checking the clock and noticing every minute. This makes time seem to pass slowly. When we are busy or enjoying ourselves, our attention is on the activity, and time seems to fly. This is why the same period can feel long or short depending on what we are doing.

Emotion also matters, especially fear. People who have been in car accidents or other dangerous situations often report that events seemed to happen in slow motion. To test this, the neuroscientist David Eagleman asked volunteers to fall backwards from a tall tower into a net, a fall of about three seconds. Afterwards, they estimated that their own fall had taken around a third longer than the falls of others they had watched. But when they watched a special display during the fall, they could not read numbers that flashed too fast to read in ordinary conditions. Eagleman concluded that the brain does not actually see more during fear. Instead, it records memories in more detail, so the event seems longer when we remember it.

This connection with memory helps explain a strange contradiction, sometimes called the "holiday paradox". A week of holiday in a new place seems to pass quickly while we are there. But when we look back, it seems long, because it is full of new memories. A week of routine at home may feel slow while it is happening but almost disappears from memory afterwards, because nothing in it stands out.

The same idea may explain why the years seem to speed up with age. Childhood is full of first experiences: the first day at school, the first trip to the sea, the first friend. These create rich memories. Adults often follow routines, and one week can be much like another. When we look back on a year with few new experiences, it seems short.

This suggests a way to make life feel longer. Trying new activities, visiting new places and meeting new people create new memories, which make the past seem fuller and longer. Time may pass at the same speed for everyone, but how long our lives feel depends, in part, on how we fill them.`,
      names: ["David", "Eagleman"],
      glossed: [
        "endless",
        "emotion",
        "motion",
        "neuroscientist",
        "backwards",
        "estimated",
        "flashed",
        "contradiction",
        "paradox",
        "routine",
        "routines",
        "childhood",
      ],
      questions: [
        [
          ["Why does time seem slow when we are waiting?", "为什么等待时觉得时间过得慢？"],
          ["We pay attention to time itself", "我们把注意力放在时间本身上"],
          [
            ["Clocks run slower in waiting rooms", "候诊室的钟走得慢"],
            ["We are enjoying ourselves", "我们玩得很开心"],
          ],
          [
            '"When we are bored and waiting, we pay attention to time itself, checking the clock and noticing every minute."',
            "无聊等待时，我们关注时间本身，看钟，留意每一分钟。",
          ],
        ],
        [
          ["What did Eagleman conclude about fear?", "伊格曼对恐惧得出了什么结论？"],
          ["The brain records memories in more detail, so events seem longer", "大脑记录了更多细节，所以事件显得更长"],
          [
            ["The brain sees more during fear", "恐惧时大脑看到更多"],
            ["Fear makes time stop", "恐惧让时间停止"],
          ],
          [
            '"It records memories in more detail, so the event seems longer when we remember it."',
            "它把记忆记录得更详细，所以回忆时事件显得更长。",
          ],
        ],
        [
          ["How can we make life feel longer, according to the passage?", "根据文章，怎样让生活感觉更长？"],
          ["By trying new activities and creating new memories", "尝试新活动，创造新记忆"],
          [
            ["By watching the clock more often", "多看钟表"],
            ["By staying at home every day", "每天待在家里"],
          ],
          [
            '"Trying new activities, visiting new places and meeting new people create new memories, which make the past seem fuller and longer."',
            "尝试新活动、去新地方、认识新朋友会创造新记忆，让过去显得更充实、更长。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-the-marshmallow-test",
      title: ["The marshmallow test", "棉花糖实验"],
      body: `Around 1970, psychologists at Stanford University in California carried out a simple experiment with young children. A child was taken into a room and offered a treat, such as a marshmallow or a biscuit. The researcher explained that they had to leave the room for a while. If the child waited until the researcher returned, they would receive two treats. If they could not wait, they could ring a bell, and the researcher would come back, but they would get only one.

The experiments, led by Walter Mischel, were designed to study how children manage to delay gratification, that is, to wait for a larger reward instead of taking a smaller one at once. Some children ate the treat almost immediately. Others waited the full fifteen minutes or so. The researchers were especially interested in the strategies the successful children used. Many covered their eyes, turned away, sang, talked to themselves or played with their hands and feet.

The test became famous because of what happened later. Years afterwards, the researchers contacted some of the children who had taken part. Those who had waited longer at the age of four or five tended, as teenagers, to have higher test scores and were described by their parents as more able to cope with stress and concentrate. The results were often reported as showing that self control in early childhood predicts success in life, and the "marshmallow test" became one of the best known experiments in psychology.

However, later research has made the picture more complicated. The original follow-up studies involved quite small numbers of children, mostly from families connected with Stanford. In 2018, researchers led by Tyler Watts repeated the study with more than nine hundred children from more varied backgrounds. They found a weaker link between waiting and later achievement, and much of that link disappeared once they took into account family background and early abilities.

Other research has shown that whether children wait depends in part on whether they trust the adult. In one study, children who had experienced a researcher breaking a promise just before the test waited much less than those who had experienced a researcher keeping one. For a child whose life is uncertain, taking the treat now may be a sensible decision, not a lack of self control.

The marshmallow test still teaches useful lessons. Self control matters, and it can be supported by strategies such as distraction. But behaviour also depends on circumstances. A single test at the age of four does not decide the future of any child, and the environment in which children grow up shapes the choices that make sense for them.`,
      names: ["Stanford", "University", "California", "Walter", "Mischel", "Tyler", "Watts"],
      glossed: [
        "self",
        "marshmallow",
        "treat",
        "treats",
        "biscuit",
        "gratification",
        "reward",
        "teenagers",
        "concentrate",
        "childhood",
        "predicts",
        "psychology",
        "follow-up",
        "uncertain",
        "sensible",
        "distraction",
      ],
      questions: [
        [
          ["What did children have to do to get two treats?", "孩子们怎样才能得到两份零食？"],
          ["Wait until the researcher returned", "等研究人员回来"],
          [
            ["Ring the bell at once", "马上摇铃"],
            ["Eat the first treat quickly", "赶快吃掉第一份"],
          ],
          [
            '"If the child waited until the researcher returned, they would receive two treats."',
            "如果孩子等到研究人员回来，就能得到两份零食。",
          ],
        ],
        [
          ["What did the 2018 study by Tyler Watts find?", "2018 年泰勒·沃茨的研究发现了什么？"],
          ["A weaker link, much of it explained by family background", "联系较弱，其中很多可以用家庭背景解释"],
          [
            ["An even stronger link than before", "比以前更强的联系"],
            ["That no children could wait", "没有孩子能等"],
          ],
          [
            '"They found a weaker link between waiting and later achievement, and much of that link disappeared once they took into account family background."',
            "他们发现等待与日后成就的联系较弱，考虑家庭背景后，这种联系大多消失了。",
          ],
        ],
        [
          ["Why might a child sensibly take the treat at once?", "为什么孩子马上吃掉零食可能是明智的？"],
          ["Their life is uncertain and they do not trust the adult", "他们的生活不确定，也不信任大人"],
          [
            ["They are not hungry", "他们不饿"],
            ["They do not like marshmallows", "他们不喜欢棉花糖"],
          ],
          [
            '"For a child whose life is uncertain, taking the treat now may be a sensible decision."',
            "对生活不确定的孩子来说，现在就吃掉零食可能是明智的决定。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-why-people-do-not-help",
      title: ["Why people do not help", "人们为什么不伸出援手"],
      body: `Imagine that you see someone fall down in a busy street. Would you help? Most people believe they would. But a famous line of research suggests that the presence of other people can make each of us less likely to act. This is known as the bystander effect.

The research was inspired by a crime in New York in 1964. A young woman called Kitty Genovese was attacked and killed outside her apartment building late at night. A newspaper reported that thirty-eight neighbours had watched or heard the attack without calling the police. Later investigations showed that the report was exaggerated: not as many people saw the attack, some did not realise what was happening, and at least one person did call the police. But the story led two psychologists, John Darley and Bibb Latané, to ask why people sometimes fail to help.

In one experiment in 1968, students sat alone in a room and talked through an intercom to what they believed were other students. Suddenly, one of the voices appeared to have a seizure. When students believed they were the only person listening, most went for help quickly. When they believed four other people were also listening, a much smaller number acted, and those who did took longer.

Darley and Latané suggested two main explanations. The first is "diffusion of responsibility": when many people are present, each person feels less personally responsible, assuming that someone else will act. The second is that in uncertain situations, people look to others to decide what is happening. If everyone else seems calm, each person concludes that there is no emergency, even though everyone is privately not sure.

More recent research has added something important. In 2019, an international team studied real conflicts in public places, recorded by security cameras in three cities in different countries. They found that in about nine out of ten cases, at least one bystander intervened, and that the more people were present, the more likely it was that someone would help.

Knowing about the bystander effect can itself make people more likely to help. Research suggests some simple steps. If you see an emergency, do not assume others have acted. If you need help, point to a specific person and give a clear instruction, such as "You in the blue coat, call an ambulance", which removes the uncertainty about who is responsible.

The lesson is not that people are cold or selfish. It is that social situations shape our behaviour in ways we often do not notice, and that understanding them can help us do what we already believe is right.`,
      names: ["New", "York", "Kitty", "Genovese", "John", "Darley", "Bibb", "Latané"],
      glossed: [
        "presence",
        "bystander",
        "apartment",
        "investigations",
        "exaggerated",
        "intercom",
        "seizure",
        "questionnaires",
        "ignore",
        "diffusion",
        "personally",
        "privately",
        "security",
        "intervened",
        "individual",
        "specific",
        "instruction",
        "ambulance",
        "uncertainty",
        "selfish",
      ],
      questions: [
        [
          ["What happened when students believed four others were also listening?", "学生以为另有四人在听时发生了什么？"],
          ["Many fewer acted, and those who did took longer", "采取行动的人少得多，行动的人也更慢"],
          [
            ["Everyone went for help at once", "所有人立刻去求助"],
            ["They all left the building", "他们都离开了大楼"],
          ],
          [
            '"When they believed four other people were also listening, a much smaller number acted, and those who did took longer."',
            "当他们以为另外四人也在听时，采取行动的人少得多，行动的人也花了更长时间。",
          ],
        ],
        [
          ['What is "diffusion of responsibility"?', '什么是"责任分散"？'],
          ["Each person feels less responsible when many people are present", "人多时每个人感到的责任减少"],
          [
            ["Everyone feels more responsible in a crowd", "人群中每个人都觉得责任更大"],
            ["Only the police are responsible", "只有警察负责"],
          ],
          [
            '"When many people are present, each person feels less personally responsible, assuming that someone else will act."',
            "人多时，每个人觉得自己的责任减少，以为别人会行动。",
          ],
        ],
        [
          ["What did the 2019 study of security cameras find?", "2019 年对监控录像的研究发现了什么？"],
          ["In about nine out of ten cases, someone helped", "大约十分之九的情况下有人出手相助"],
          [
            ["Nobody ever helped", "从来没人帮忙"],
            ["Only police officers helped", "只有警察帮忙"],
          ],
          ['"In about nine out of ten cases, at least one bystander intervened."', "大约十分之九的情况下，至少有一名旁观者出手干预。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-why-we-expect-the-best",
      title: ["Why we expect the best", "我们为什么总往好处想"],
      body: `Ask a group of couples who have just married how likely it is that their marriage will end in divorce, and most will say that the chance is close to zero, even though they know that a large share of marriages do end that way. This tendency to believe that good things are more likely, and bad things less likely, to happen to us than to other people is known as optimism bias.

The neuroscientist Tali Sharot, who has studied optimism bias for many years, estimates that about eighty percent of people show it. In her experiments, people were asked to estimate their chances of having various bad events, such as being robbed or getting cancer. They were then told the real average chance. When the real figure was better than they had expected, people changed their estimates a lot. When it was worse, they changed them only a little. In other words, people learn more from good news than from bad news about their own future.

Optimism bias has clear benefits. People who expect good outcomes tend to be less stressed, more motivated and often healthier. Believing that success is possible makes people more likely to try, to keep going after failure and to take on challenges. People with depression, by contrast, often show little or no optimism bias; their estimates may be more realistic, but they suffer from a lack of hope.

But optimism bias can also be costly. People may fail to save enough money for retirement, skip medical checks or take on debts they cannot repay. A connected error is the planning fallacy, first described by the psychologists Daniel Kahneman and Amos Tversky: the tendency to underestimate how long tasks will take and how much they will cost. Large building projects often go far over budget and schedule. The Sydney Opera House, for example, was planned to open in 1963 at a cost of seven million Australian dollars. It opened in 1973 and cost one hundred and two million.

How can we keep the benefits of optimism while avoiding its dangers? One method is to look at what happened in similar cases rather than imagining our own special case. Before starting a project, ask how long similar projects actually took. Another is to plan for problems: imagine that the project has failed and ask why, then prepare for those risks.

Optimism bias reminds us that the mind does not simply record reality. It shapes our view of the future in ways that help us keep going. The goal is not to remove hope, but to combine it with a clear look at the evidence.`,
      names: ["Tali", "Sharot", "Daniel", "Kahneman", "Amos", "Tversky", "Sydney", "Opera", "House", "Australian"],
      glossed: [
        "couples",
        "divorce",
        "smokers",
        "lung",
        "tendency",
        "optimism",
        "bias",
        "neuroscientist",
        "estimates",
        "estimate",
        "robbed",
        "cancer",
        "outcomes",
        "stressed",
        "motivated",
        "ancestors",
        "depression",
        "realistic",
        "costly",
        "retirement",
        "skip",
        "debts",
        "repay",
        "fallacy",
        "underestimate",
        "essays",
        "budget",
        "schedule",
        "insurance",
        "reality",
      ],
      questions: [
        [
          ["What is optimism bias?", "什么是乐观偏差？"],
          ["Believing good things are more likely to happen to us than to others", "认为好事更可能发生在自己身上"],
          [
            ["Always expecting the worst", "总是做最坏的打算"],
            ["Being happy all the time", "一直很快乐"],
          ],
          [
            '"This tendency to believe that good things are more likely, and bad things less likely, to happen to us than to other people is known as optimism bias."',
            "认为好事更可能、坏事更不可能发生在自己身上的倾向被称为乐观偏差。",
          ],
        ],
        [
          ["What did Sharot find about how people update their estimates?", "沙罗特发现人们怎样更新自己的估计？"],
          ["They learn more from good news than from bad news", "他们从好消息中学得比坏消息多"],
          [
            ["They learn more from bad news", "他们从坏消息中学得更多"],
            ["They never change their estimates", "他们从不改变估计"],
          ],
          [
            '"People learn more from good news than from bad news about their own future."',
            "关于自己的未来，人们从好消息中学到的比从坏消息中学到的多。",
          ],
        ],
        [
          ["What is the planning fallacy?", "什么是计划谬误？"],
          ["Underestimating how long tasks will take and how much they will cost", "低估任务所需的时间和花费"],
          [
            ["Planning too far ahead", "计划得太远"],
            ["Refusing to make any plans", "拒绝做任何计划"],
          ],
          ['"The tendency to underestimate how long tasks will take and how much they will cost."', "低估任务所需时间和成本的倾向。"],
        ],
      ],
    }),
    passage({
      id: "b2-mind-first-and-last",
      title: ["First and last", "开头和结尾"],
      body: `Try this experiment. Ask a friend to listen to a list of fifteen ordinary words, read aloud at a steady pace, and then to write down as many as they can remember, in any order. Most people will remember the first few words and the last few words well, but forget many in the middle. This pattern is called the serial position effect, and it is one of the most reliable results in the psychology of memory.

The effect has two parts. The advantage for the first items is called the primacy effect. The advantage for the last items is called the recency effect. When the results of many people are plotted on a graph, with the position of each word on one axis and the share of people who remembered it on the other, the line forms a U shape: high at the beginning, low in the middle, and high again at the end.

Psychologists explain the two effects in different ways. The primacy effect is thought to occur because the first items receive more attention and rehearsal. When you hear the first word, you can repeat it to yourself several times. As more words arrive, there is less time to rehearse each one, so the early words are more likely to enter long term memory. The recency effect, by contrast, is thought to reflect short term memory. The last few words are still fresh in your mind when you start writing, so you can recall them easily.

Experiments support these explanations. If people are asked to do a short task, such as counting backwards, for half a minute before writing their list, the recency effect disappears, because the last words fade from short term memory, while the primacy effect remains.

The serial position effect matters outside the laboratory. In job interviews, the first and last candidates may be remembered more clearly than those in the middle. In competitions such as singing contests, some studies have found that performers who appear later tend to receive higher scores.

Teachers and students can also use the effect. Important information is best put at the beginning and end of a lesson. A long period of study may work better if it is broken into shorter sessions, since each session creates a new beginning and end.

Memory, it seems, is not a simple recording of everything we experience. Our minds give special weight to the start and the end of things, which is perhaps why we remember the first day at a new school and the last day of a holiday so clearly.`,
      names: ["U"],
      glossed: [
        "pace",
        "serial",
        "reliable",
        "psychology",
        "primacy",
        "recency",
        "plotted",
        "graph",
        "axis",
        "rehearsal",
        "rehearse",
        "recall",
        "backwards",
        "fade",
        "laboratory",
        "interviews",
        "candidates",
        "contests",
        "performers",
        "impact",
        "juries",
      ],
      questions: [
        [
          ["Which words do most people remember from a list?", "大多数人记得列表中的哪些词？"],
          ["The first few and the last few", "最前面几个和最后几个"],
          [
            ["Only the words in the middle", "只记得中间的词"],
            ["Every word equally", "每个词都一样"],
          ],
          [
            '"Most people will remember the first few words and the last few words well, but forget many in the middle."',
            "大多数人能记住最前面和最后面几个词，却忘掉中间的许多词。",
          ],
        ],
        [
          ["Why does the recency effect disappear after counting backwards?", "为什么倒着数数后近因效应消失了？"],
          ["The last words fade from short term memory", "最后几个词从短期记忆中消退了"],
          [
            ["Counting makes people tired", "数数让人疲惫"],
            ["The first words are forgotten", "前面的词被忘掉了"],
          ],
          [
            '"The recency effect disappears, because the last words fade from short term memory."',
            "近因效应消失了，因为最后几个词从短期记忆中消退了。",
          ],
        ],
        [
          ["How can students use the serial position effect?", "学生可以怎样利用系列位置效应？"],
          ["Break long study into shorter sessions", "把长时间的学习分成几段"],
          [
            ["Study only the middle of a text", "只学课文的中间部分"],
            ["Never review anything", "从不复习"],
          ],
          [
            '"A long period of study may work better if it is broken into shorter sessions, since each session creates a new beginning and end."',
            "长时间学习若分成几段可能更有效，因为每一段都有新的开头和结尾。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-going-along-with-the-group",
      title: ["Going along with the group", "随大流"],
      body: `Imagine you are taking part in a simple experiment. You sit at a table with seven other people. The researcher shows a card with a single line on it, and then another card with three lines of different lengths. Your task is to say which of the three lines is the same length as the first. The answer is obvious. But one by one, the others give the same wrong answer. When your turn comes, what do you say?

This was the situation created by the American psychologist Solomon Asch in a famous series of experiments around 1951. In fact, the other people at the table were actors working with the researcher, and only one person was a real participant. On most rounds, the actors gave the correct answer, but on twelve of the eighteen rounds, they all gave the same wrong one.

The results surprised Asch. On these critical rounds, participants went along with the group and gave the wrong answer about a third of the time. Around three quarters of participants conformed at least once, although about a quarter never did. When participants did the same task alone, they made almost no mistakes.

Why did people give answers they could see were wrong? In interviews afterwards, some said they had doubted their own eyes and assumed the group must be right. Others knew the group was wrong but did not want to look strange or stand out. Psychologists describe these two reasons as informational influence, when we use others as a source of information, and normative influence, when we want to be accepted by the group.

Asch also discovered what makes people more or less likely to conform. When just one other person in the group gave the correct answer, conformity fell dramatically. Having a single ally made it much easier to resist.

Later studies have repeated the experiment in many countries, with varying results. Some research suggests that conformity is higher in cultures that value group harmony, and that it has declined in the United States since the original studies.

Conformity is not always bad. Following group norms helps societies function, and in situations where others know more than we do, copying them can be wise. But conformity can also lead people to accept false information, stay silent about wrongdoing or join in harmful behaviour.

The experiments suggest a practical lesson. If you disagree with a group, saying so may help others who privately agree with you to speak up. And if you are the leader of a group, inviting different opinions, or asking people to write their views before discussing them, can lead to better decisions.`,
      names: ["American", "Solomon", "Asch", "United", "States"],
      glossed: [
        "rounds",
        "obvious",
        "psychologist",
        "psychologists",
        "participant",
        "participants",
        "correct",
        "critical",
        "conformed",
        "conform",
        "conformity",
        "interviews",
        "afterwards",
        "doubted",
        "assumed",
        "informational",
        "normative",
        "dramatically",
        "ally",
        "resist",
        "privately",
        "varying",
        "harmony",
        "declined",
        "critics",
        "independence",
        "norms",
        "function",
        "wrongdoing",
        "harmful",
        "behaviour",
        "practical",
      ],
      questions: [
        [
          ["Who were the other people at the table?", "桌边的其他人是谁？"],
          ["Actors working with the researcher", "与研究者合作的演员"],
          [
            ["Other real participants", "其他真正的被试"],
            ["Asch and his students", "阿希和他的学生"],
          ],
          [
            '"In fact, the other people at the table were actors working with the researcher, and only one person was a real participant."',
            "事实上，桌边的其他人都是与研究者合作的演员，只有一个人是真正的被试。",
          ],
        ],
        [
          ["What made people much less likely to conform?", "什么让人大大减少从众？"],
          ["One other person giving the correct answer", "另有一个人给出正确答案"],
          [
            ["A larger group", "更大的群体"],
            ["A harder question", "更难的问题"],
          ],
          [
            '"When just one other person in the group gave the correct answer, conformity fell dramatically."',
            "只要群体中另有一人给出正确答案，从众就大幅减少。",
          ],
        ],
        [
          ["What can a group leader do to get better decisions?", "群体领导者可以怎样做出更好的决定？"],
          ["Invite different opinions or ask people to write views first", "征求不同意见，或让大家先写下看法"],
          [
            ["Ask everyone to agree quickly", "要求大家快速达成一致"],
            ["Speak first and loudly", "先发言并大声说"],
          ],
          [
            '"Inviting different opinions, or asking people to write their views before discussing them, can lead to better decisions."',
            "征求不同意见，或让大家讨论前先写下看法，能带来更好的决定。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-mind-what-teachers-expect",
      title: ["What teachers expect", "老师的期望"],
      body: `Can the expectations of a teacher change how well a student learns? Around 1965, the psychologist Robert Rosenthal and the school principal Lenore Jacobson carried out a famous study to find out.

At an elementary school in California, they gave all the students a test, which they told teachers could identify children who were about to make rapid intellectual progress. In fact, it was an ordinary test of intelligence. The researchers then chose around a fifth of the students at random and told their teachers that these children were "bloomers", likely to improve quickly during the year. There was nothing special about them except the label.

At the end of the year, the students took the test again. On average, the "bloomers" in the youngest grades showed greater gains than their classmates. Rosenthal and Jacobson concluded that the expectations of teachers had become a self fulfilling prophecy: because teachers believed these students would improve, they treated them in a different way, and the students did improve. The researchers called this the Pygmalion effect, after a figure in Greek legend, a sculptor who fell in love with a statue he had made, which then came to life.

How might expectations work? Later research suggested several ways. Teachers may give students they expect more from more attention, warmer facial expressions and more opportunities to answer. They may wait longer for an answer, give more detailed feedback and set more challenging work. Students notice these signals and may respond with greater effort and confidence.

The study, published in 1968, attracted enormous attention, but it also received strong criticism. Some researchers argued that its methods were weak, and attempts to repeat the results produced mixed findings. Later reviews have concluded that teacher expectations do affect student achievement, but the effects are usually small on average. They seem to be larger for younger children, for students from disadvantaged groups and when teachers form expectations early in the year.

The opposite can also happen. When teachers expect little from a student, perhaps because of background, appearance or an older brother or sister, they may unknowingly give less support, and the student may come to expect little of themselves. This is sometimes called the Golem effect.

The lesson for teachers is not that expectations alone can work miracles. Rather, it is worth checking whether we treat people in different ways because of what we expect from them. Holding high expectations for every student, and giving each the support needed to meet them, may be one of the simplest and most powerful things a teacher can do.`,
      names: ["Robert", "Rosenthal", "Lenore", "Jacobson", "California", "Pygmalion", "Greek", "Golem"],
      glossed: [
        "expectations",
        "psychologist",
        "principal",
        "elementary",
        "identify",
        "rapid",
        "intellectual",
        "intelligence",
        "random",
        "bloomers",
        "label",
        "gains",
        "concluded",
        "fulfilling",
        "prophecy",
        "legend",
        "sculptor",
        "statue",
        "facial",
        "expressions",
        "opportunities",
        "detailed",
        "feedback",
        "challenging",
        "signals",
        "enormous",
        "criticism",
        "attempts",
        "findings",
        "achievement",
        "disadvantaged",
        "appearance",
        "unknowingly",
        "workplaces",
        "managers",
        "coaches",
        "miracles",
        "powerful",
        "self",
      ],
      questions: [
        [
          ['How were the "bloomers" chosen?', '"大器晚成者"是怎样选出来的？'],
          ["At random", "随机选出"],
          [
            ["By their test results", "根据测试成绩"],
            ["By their teachers", "由老师挑选"],
          ],
          ['"The researchers then chose around a fifth of the students at random."', "研究者随后随机选出约五分之一的学生。"],
        ],
        [
          ["What might teachers do for students they expect more from?", "老师对期望更高的学生可能会怎么做？"],
          ["Give more attention and wait longer for answers", "给予更多关注，等待回答的时间更长"],
          [
            ["Give them less work", "给他们更少的作业"],
            ["Ignore them", "忽视他们"],
          ],
          [
            '"Teachers may give students they expect more from more attention ... They may wait longer for an answer."',
            "老师可能给予期望更高的学生更多关注，也会更耐心地等他们回答。",
          ],
        ],
        [
          ["What is the Golem effect?", "什么是魔像效应？"],
          ["Low expectations leading to less support and poorer results", "低期望导致支持减少、表现变差"],
          [
            ["A statue coming to life", "雕像复活"],
            ["Students teaching teachers", "学生教老师"],
          ],
          [
            '"When teachers expect little from a student ... they may unknowingly give less support, and the student may come to expect little of themselves."',
            "当老师对学生期望很低时，可能会不知不觉减少支持，学生也可能对自己期望很低。",
          ],
        ],
      ],
    }),
  ],
};
