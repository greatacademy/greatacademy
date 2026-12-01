// Grade 3: the reading and language that CCSS asks of grade 3 beyond the first topics of the course
// (docs/english-curriculum.md §16.6): telling one's own view from a narrator's or a character's (RL.3.6) and from an
// author's (RI.3.6), comparing stories of one series (RL.3.9), what a story's pictures add (RL.3.7), and how spoken
// English differs from written English (L.3.3b).

import type { TopicDef } from "@ga/content";
import { choose, type Label, label, topic } from "../grade-6/kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

const narrators = topic("reading", {
  id: "my-view-and-the-narrators",
  title: ["My View and the Narrator's", "我的看法和叙述者的看法"],
  summary: [
    "Tell what the narrator or a character of a story thinks, and say how your own view is different, with a reason from the story.",
    "说出故事的叙述者或某个角色怎么想，再说出你自己的看法有什么不同，并用故事里的内容作理由。",
  ],
  intro: [
    "Leo tells the story: *My little brother is the most annoying person in the world. He follows me everywhere.* That is **Leo's** view. But you read on and see the brother copying Leo because he wants to be just like him, and you think: *He is not annoying; he looks up to Leo.* That is **your** view. A good reader can tell the two apart.",
    "故事由利奥讲述：*My little brother is the most annoying person in the world. He follows me everywhere.*（我弟弟是世界上最烦人的人。他走到哪儿都跟着我。）这是**利奥**的看法。可你接着读，发现弟弟模仿利奥，是因为他想成为利奥那样的人，于是你想：*他不烦人，他是崇拜利奥。*这是**你**的看法。好的读者能把两者分清。",
  ],
  after: ["point-of-view"],
  xp: 10,
  points: [
    choose(
      "what-the-narrator-thinks",
      ["What the Narrator Thinks", "叙述者怎么想"],
      [
        "When a character tells the story with *I*, the story gives you that character's **view**: what they think and feel. Look for words that judge, such as *best*, *unfair*, *boring* or *scary*, and for what the narrator says they want or fear. Their view is not always the only way to see what happens.\n\n> **Watch out.** The question asks what the **narrator** thinks, not what you think or what is true: answer from the narrator's words.",
        "当故事由一个角色用 *I*（我）来讲时，故事给你的是这个角色的**看法**：他想什么、感受到什么。找一找表示评判的词，比如 *best*（最好）、*unfair*（不公平）、*boring*（无聊）或 *scary*（吓人），还有叙述者说自己想要什么、害怕什么。他的看法不一定是看待这件事的唯一方式。\n\n> **注意。** 问题问的是**叙述者**怎么想，不是你怎么想，也不是什么是真的：要根据叙述者的话来回答。",
      ],
      ["What does the narrator think?", "叙述者是怎么想的？"],
      `
      My little brother is the most annoying person in the world. He follows me everywhere and copies everything I do.|The narrator thinks the brother is a pest.|The narrator thinks the brother looks up to him.|The narrator thinks the brother is shy.
      Rain again! Now the picnic is ruined, and the whole Saturday is wasted.|The narrator thinks the rain has spoiled the day.|The narrator thinks rain is good for the garden.|The narrator thinks the picnic will be fun.
      I have to share a room with my sister now. It is so unfair. I will never have any space of my own.|The narrator thinks sharing a room is unfair.|The narrator thinks sharing a room will be fun.|The narrator thinks her sister is lonely.
      Grandma made her famous soup again. I hate soup. Why can't we ever have pizza?|The narrator does not want the soup.|The narrator thinks Grandma's soup is the best.|The narrator thinks Grandma is tired of cooking.
      The new kid sat alone at lunch. I thought he must be stuck-up, because he never said hello.|The narrator thinks the new kid is unfriendly.|The narrator thinks the new kid is shy and nervous.|The narrator thinks the new kid is funny.
      Moving to the city is the worst thing that ever happened to me. There are no trees and no friends.|The narrator is unhappy about the move.|The narrator is excited about the city.|The narrator thinks the city has many trees.
      I lost the spelling bee on the very first word. I will never, ever enter a contest again.|The narrator feels the loss means she should give up.|The narrator thinks one loss is a chance to practice.|The narrator thinks spelling bees are easy.
      Our old dog sleeps all day. He is boring now. He used to chase balls and swim in the lake.|The narrator thinks the dog has become boring.|The narrator thinks the old dog needs rest and care.|The narrator thinks the dog is still young.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Find the words in *${shown.slice(0, 40)}…* that show how the narrator feels.`,
        `${right}\n\n**检验。** 找出这段话中表明叙述者感受的词。`,
      ],
      [
        ["*{wrong}* is a view a reader might have, not the narrator's.", "*{wrong}* 是读者可能有的看法，不是叙述者的。"],
        ["*{wrong}* is not what the narrator says.", "*{wrong}* 不是叙述者说的。"],
      ],
    ),
    choose(
      "a-view-of-my-own",
      ["A View of My Own", "我自己的看法"],
      [
        "You may see what happens differently from the narrator. A view of your own says **what you think** and gives **a reason from the story**: *I think the brother looks up to Leo, because he copies everything Leo does.* It is different from the narrator's view, and it rests on something you read.\n\n> **Watch out.** Repeating the narrator's words is not a view of your own, and a view with no reason from the story is only a guess.",
        "你对发生的事可能和叙述者看法不同。你自己的看法要说出**你怎么想**，并给出**故事里的理由**：*I think the brother looks up to Leo, because he copies everything Leo does.*（我认为弟弟崇拜利奥，因为他模仿利奥做的每一件事。）它与叙述者的看法不同，而且以你读到的内容为根据。\n\n> **注意。** 重复叙述者的话不是你自己的看法；没有故事里的理由的看法只是猜测。",
      ],
      [
        "Which sentence gives a reader's own view, different from the narrator's, with a reason from the story?",
        "哪句话给出了读者自己的看法，与叙述者不同，并有故事里的理由？",
      ],
      `
      Leo says: "My little brother is the most annoying person in the world. He follows me everywhere and copies everything I do."|I think the brother looks up to Leo, because he copies everything Leo does.|I agree that the brother is the most annoying person in the world.|I think the brother is a very good swimmer.
      Mia says: "Grandma made her famous soup again. I hate soup." Later, Mia sees Grandma rubbing her sore hands after chopping for an hour.|I think Mia should be thankful, because Grandma worked hard on the soup.|I think Mia is right that soup is terrible.|I think Grandma should buy a dog.
      Sam says: "The new kid is stuck-up. He never says hello." Later, Sam sees the new kid's hands shaking when the teacher calls his name.|I think the new kid is nervous, not stuck-up, because his hands shake.|I agree with Sam that the new kid is stuck-up.|I think the new kid likes pizza best.
      Ana says: "Moving to the city is the worst thing ever." On her first day, a girl next door invites her to play.|I think the move may turn out well, because a neighbor is already friendly.|I agree that moving is the worst thing ever.|I think Ana should learn to play the piano.
      Ben says: "Our old dog is boring now." The story says the dog is twelve and his legs are stiff.|I think the dog is not boring but old, because his legs are stiff.|I agree that the old dog is boring.|I think the dog should have a new collar.
      Jo says: "I lost the spelling bee, so I will never enter a contest again." Her teacher says she spelled twenty words right in practice.|I think Jo should try again, because she spelled twenty words right in practice.|I agree that Jo should never enter a contest again.|I think Jo's teacher is very tall.
      Kai says: "Sharing a room with my sister is so unfair." That night, his sister reads him a story when he cannot sleep.|I think sharing a room has good sides, because his sister helps him sleep.|I agree that sharing a room is unfair.|I think Kai's room should be painted blue.
      Lily says: "Rain again! The whole Saturday is wasted." That afternoon she and her dad build a blanket fort and laugh for hours.|I think the day was not wasted, because they had fun in the fort.|I agree that the rainy Saturday was wasted.|I think rain comes from clouds.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** The sentence disagrees with what the narrator says in *${shown.slice(0, 30)}…* and gives a reason the story supplies.`,
        `${right}\n\n**检验。** 这句话与叙述者的说法不同，并给出了故事提供的理由。`,
      ],
      [
        ["*{wrong}* repeats the narrator's view instead of giving your own.", "*{wrong}* 重复了叙述者的看法，没有给出你自己的。"],
        ["*{wrong}* has nothing to do with the story.", "*{wrong}* 和故事没有关系。"],
      ],
    ),
  ],
});

const authors = topic("reading", {
  id: "my-view-and-the-authors",
  title: ["My View and the Author's", "我的看法和作者的看法"],
  summary: [
    "Tell what the author of a text of facts thinks about the topic, and say whether you agree, with a reason of your own.",
    "说出一篇说明文的作者对话题怎么看，再说出你是否同意，并给出自己的理由。",
  ],
  intro: [
    "An article about zoos ends: *Zoos are the best way to protect animals in danger.* That is the **author's view**. You might agree, or you might think: *Some animals need to stay in the wild to be safe.* That is **your view**. Telling them apart helps you read a text without simply believing everything in it.",
    "一篇关于动物园的文章结尾说：*Zoos are the best way to protect animals in danger.*（动物园是保护濒危动物的最好方式。）这是**作者的看法**。你也许同意，也许会想：*有些动物要留在野外才安全。*这是**你的看法**。把两者分清，能帮你读文章时不全盘相信。",
  ],
  after: ["authors-purpose"],
  xp: 10,
  points: [
    choose(
      "what-the-author-thinks",
      ["What the Author Thinks", "作者怎么想"],
      [
        "Authors of texts of facts often show their **view**. Look for words such as *should*, *best*, *important* or *I believe*, and for the point the text keeps coming back to. The facts are there to support that view.\n\n> **Watch out.** A fact in the text, such as *Bees make honey*, is not the author's view; the view is what the author thinks about the topic.",
        "说明文的作者常常会表露自己的**看法**。找一找 *should*（应该）、*best*（最好）、*important*（重要）或 *I believe*（我相信）这类词，以及文章反复回到的观点。文中的事实是用来支持这个看法的。\n\n> **注意。** 文中的事实，比如 *Bees make honey*（蜜蜂酿蜜），不是作者的看法；看法是作者对话题怎么想。",
      ],
      ["What does the author think?", "作者是怎么想的？"],
      `
      Bees make honey and carry pollen from flower to flower. Without bees, many fruits would not grow. Everyone should plant flowers to help bees.|People should help bees by planting flowers.|Bees make honey.|Bees are dangerous and should be kept away.
      Recess gives children time to run and play. Studies show that children learn better after they move. Every school should have a long recess.|Schools should give children a long recess.|Children like to run and play.|Recess should be shorter so there is more time to learn.
      Plastic bags can blow into rivers and the sea, where animals eat them. Cloth bags can be used again and again. Shoppers should bring cloth bags.|Shoppers should use cloth bags instead of plastic ones.|Plastic bags can blow into rivers.|Plastic bags are the best bags to use.
      Libraries lend books for free. They also have computers and story time. I believe a library is the most important building in a town.|A library is the most important building in a town.|Libraries have computers.|Towns do not need libraries anymore.
      Walking to school is good exercise. It also means fewer cars and cleaner air. Families who live close should walk to school.|Families who live close to school should walk.|Walking is a kind of exercise.|Every child should take the bus to school.
      Dogs need walks, food and care every day. A dog is a lot of work. Families should think carefully before getting a dog.|Families should think hard before getting a dog.|Dogs need food every day.|Every family should get a dog right away.
      Fruit has vitamins and gives you energy. Candy has a lot of sugar. Fruit is the best snack for children.|Fruit is the best snack for children.|Candy has a lot of sugar.|Candy is a better snack than fruit.
      Old trees give shade and homes to birds. They take many years to grow. Towns should protect their oldest trees.|Towns should protect their old trees.|Old trees give shade.|Old trees should be cut down to make room.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Find the sentence in *${shown.slice(0, 40)}…* with a word such as *should*, *best* or *I believe*.`,
        `${right}\n\n**检验。** 找出含有 *should*、*best* 或 *I believe* 这类词的句子。`,
      ],
      [
        ["*{wrong}* is a fact from the text, not the author's view.", "*{wrong}* 是文中的一个事实，不是作者的看法。"],
        ["*{wrong}* is the opposite of what the author thinks.", "*{wrong}* 与作者的看法相反。"],
      ],
    ),
    label(
      "agree-or-disagree",
      ["Agree or Disagree", "同意还是不同意"],
      [
        "After you find the author's view, decide your own. A reader who **agrees** says so and adds a reason. A reader who **disagrees** says what they think instead and adds a reason. Either is fine if the reason makes sense.\n\n> **Watch out.** *I disagree* needs a reason too: *I disagree, because …*",
        "找到作者的看法之后，决定你自己的看法。**同意**的读者说出同意，再加一个理由。**不同意**的读者说出自己的想法，也加一个理由。只要理由说得通，哪种都可以。\n\n> **注意。** *I disagree* 也需要理由：*I disagree, because …*",
      ],
      ["Does this reader agree or disagree with the author?", "这位读者同意还是不同意作者的看法？"],
      `
      Author: Everyone should plant flowers to help bees. Reader: Yes, and flowers make the yard pretty too.|agrees
      Author: Every school should have a long recess. Reader: I think so, because I can sit still better after I play.|agrees
      Author: Shoppers should bring cloth bags. Reader: That is a good idea, because cloth bags do not hurt animals.|agrees
      Author: A library is the most important building in a town. Reader: I think a hospital is more important, because it saves lives.|disagrees
      Author: Families who live close should walk to school. Reader: Walking is not safe on my street, because there is no sidewalk.|disagrees
      Author: Fruit is the best snack for children. Reader: I like nuts better, because they keep me full longer.|disagrees
      Author: Towns should protect their oldest trees. Reader: I agree, because birds need places to build nests.|agrees
      Author: Families should think hard before getting a dog. Reader: I am not sure that is true; our dog was easy, because he was already trained.|disagrees
      `,
      {
        agrees: L(
          "同意",
          "The reader says the author is right and adds a reason.",
          "读者说作者说得对，并加上了理由。",
          "The reader does not take the author's side here.",
          "读者在这里没有站在作者一边。",
        ),
        disagrees: L(
          "不同意",
          "The reader thinks something different and gives a reason.",
          "读者有不同的想法，并给出了理由。",
          "The reader goes along with the author here.",
          "读者在这里同意了作者。",
        ),
      },
      (right, shown, entry) => [
        `The reader **${right}**. ${entry.why[0]}\n\n**Check.** Compare the two views in *${shown.split(" Reader:")[0]}*: ${right === "agrees" ? "the reader goes along with the author" : "the reader says something else is true or better"}.`,
        `读者**${entry.zh}**。${entry.why[1]}\n\n**检验。** 比较作者和读者的看法：${right === "agrees" ? "读者赞成作者" : "读者说的是另一种看法"}。`,
      ],
    ),
  ],
});

const series = topic("reading", {
  id: "stories-in-a-series",
  title: ["Stories in a Series", "系列故事"],
  summary: [
    "Compare two stories of one series, with the same characters, and say what stays the same and what is new in their settings, plots and lessons.",
    "比较同一系列中有相同角色的两个故事，说出它们的背景、情节和道理哪些不变、哪些是新的。",
  ],
  intro: [
    "In the first book, Nora the inventor builds a robot that cleans her room, and it cleans up her homework too. In the second, she builds a robot dog, and it chases the mail carrier. The **characters** are the same and so is the lesson, *think before you build*, but the **plot** and the **setting** change. Books in a **series** are fun to compare for just this reason.",
    "在第一本书里，发明家诺拉造了一个帮她打扫房间的机器人，结果它把她的作业也扫掉了。在第二本里，她造了一只机器狗，它却去追邮递员。**角色**没变，道理也没变，*造之前要先想清楚*，但**情节**和**背景**变了。**系列**书读起来有趣，正是因为可以这样比较。",
  ],
  after: ["characters", "comparing-two-stories"],
  xp: 10,
  points: [
    choose(
      "what-the-books-share",
      ["What the Books Share", "两本书的共同之处"],
      [
        "Books in a series share their **main characters**, and often a kind of **problem** or a **lesson** that comes back. Read both summaries and ask: *Who is in both? What kind of trouble happens in both? What does the main character learn each time?*\n\n> **Watch out.** Something that happens in only one book is not shared, even if it is the most exciting part.",
        "系列书有共同的**主要角色**，往往还有反复出现的某类**问题**或**道理**。读两段梗概，问一问：*两本书里都有谁？两本书里都出了什么样的麻烦？主角每次学到了什么？*\n\n> **注意。** 只在一本书里发生的事不是共同之处，哪怕它是最精彩的部分。",
      ],
      ["What do both books of the series share?", "这个系列的两本书有什么共同之处？"],
      `
      Book 1: Nora builds a robot to clean her room, but it throws away her homework. Book 2: Nora builds a robot dog, but it chases the mail carrier.|Nora's inventions cause trouble she did not plan for.|A robot throws away homework.|Nora gives up inventing forever.
      Book 1: Detective Duck finds who took the pond's last lily pad. Book 2: Detective Duck finds who ate the farmer's corn.|Detective Duck solves a mystery on the farm.|Someone takes a lily pad.|Detective Duck moves to the city.
      Book 1: Max is scared to sleep at camp, until his friend Ravi shares a flashlight. Book 2: Max is scared to swim in the lake, until Ravi swims beside him.|Max is afraid of something, and his friend Ravi helps him.|Max sleeps at camp.|Ravi is afraid of the dark.
      Book 1: The Pepper twins argue about a game and lose the school race. Book 2: The Pepper twins argue about a map and get lost on a hike.|When the twins argue, things go wrong.|The twins lose a race.|The twins never argue.
      Book 1: Little Owl wants to fly before she is ready and falls into a bush. Book 2: Little Owl wants to hunt alone before she is ready and gets lost.|Little Owl tries things before she is ready and learns to wait.|Little Owl falls into a bush.|Little Owl lives in the desert.
      Book 1: Grandpa Joe tells Lena about growing up on a farm in China. Book 2: Grandpa Joe tells Lena about his first job at a bakery.|Grandpa Joe tells Lena stories about his life.|Grandpa Joe works in a bakery.|Lena tells Grandpa Joe about her school.
      Book 1: Pip the puppy hides his owner's shoe and gets lost in the garden. Book 2: Pip the puppy chases a ball and gets lost in the park.|Pip wanders off and gets lost.|Pip hides a shoe.|Pip is a kitten.
      Book 1: Captain Rosa sails to an island and finds a map. Book 2: Captain Rosa sails through a storm and saves a whale.|Captain Rosa goes on an adventure at sea.|Captain Rosa finds a map.|Captain Rosa stays at home.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Look for it in both books of *${shown.slice(0, 30)}…*: it must be in Book 1 and in Book 2.`,
        `${right}\n\n**检验。** 在两本书里都找一找：它必须既在第一本里，也在第二本里。`,
      ],
      [
        ["*{wrong}* happens in only one of the books.", "*{wrong}* 只发生在其中一本书里。"],
        ["*{wrong}* happens in neither book.", "*{wrong}* 两本书里都没有发生。"],
      ],
    ),
    label(
      "what-changes",
      ["What Changes from Book to Book", "每本书里变化的是什么"],
      [
        "Each new book in a series changes something. The **setting** is where and when it happens. The **plot** is what happens. The **lesson** is what the character learns. Compare the two books and find what is different.\n\n> **Watch out.** The characters stay the same in a series; look for the part of the story that changed.",
        "系列中的每本新书都会改变一些东西。**背景**是故事发生的地点和时间。**情节**是发生了什么事。**道理**是角色学到了什么。比较两本书，找出不同的地方。\n\n> **注意。** 系列中的角色是不变的；要找故事中改变了的部分。",
      ],
      ["In these two books of a series, what is different?", "在这个系列的两本书中，有什么不同？"],
      `
      Book 1: Detective Duck solves a mystery on the farm. Book 2: Detective Duck solves a mystery at the seaside.|the setting
      Book 1: Max and Ravi go camping in the mountains. Book 2: Max and Ravi spend a week in a big city.|the setting
      Book 1: Little Owl's adventures happen in the forest in summer. Book 2: Little Owl's adventures happen in the forest in winter, under deep snow.|the setting
      Book 1: Nora's robot throws away her homework. Book 2: Nora's robot paints the cat green.|the plot
      Book 1: The Pepper twins lose a race. Book 2: The Pepper twins win a baking contest.|the plot
      Book 1: Grandpa Joe's farm floods. Book 2: Grandpa Joe's bakery catches fire.|the plot
      Book 1: Max learns to ask friends for help. Book 2: Max learns to keep a promise.|the lesson
      Book 1: Little Owl learns to be patient. Book 2: Little Owl learns to tell the truth.|the lesson
      Book 1: The twins learn to work together. Book 2: The twins learn to say sorry.|the lesson
      `,
      {
        "the setting": L(
          "背景",
          "Where or when the story happens has changed.",
          "故事发生的地点或时间变了。",
          "Where and when the story happens stays about the same.",
          "故事发生的地点和时间基本没变。",
        ),
        "the plot": L(
          "情节",
          "What happens in the story has changed.",
          "故事里发生的事变了。",
          "The difference here is not in what happens.",
          "这里的不同不在于发生了什么事。",
        ),
        "the lesson": L(
          "道理",
          "What the character learns has changed.",
          "角色学到的东西变了。",
          "The difference here is not in what the character learns.",
          "这里的不同不在于角色学到了什么。",
        ),
      },
      (right, shown, entry) => [
        `What changes is **${right}**. ${entry.why[0]}\n\n**Check.** Set Book 1 beside Book 2 in *${shown.split(" Book 2")[0]}…*: ${right === "the setting" ? "ask where and when" : right === "the plot" ? "ask what happens" : "ask what the character learns"}, and the answers differ.`,
        `变化的是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 把两本书放在一起比较：${right === "the setting" ? "问一问在哪里、在什么时候" : right === "the plot" ? "问一问发生了什么" : "问一问角色学到了什么"}，答案不一样。`,
      ],
    ),
  ],
});

const pictures = topic("reading", {
  id: "what-the-pictures-add",
  title: ["What the Pictures Add", "插图增添了什么"],
  summary: [
    "Explain what a story's pictures add to its words: the mood, what a character is like, or what the setting looks like.",
    "说明故事的插图为文字增添了什么：气氛、角色是什么样的人，或者背景看起来什么样。",
  ],
  intro: [
    "The words say: *Tom walked into the old house.* The picture shows dark rooms, a cobweb in every corner and Tom holding his breath. The words tell what happened; the picture makes it **feel** spooky. Pictures in a story do not just repeat the words: they can set the **mood**, show what a **character** is like, or show the **setting**.",
    "文字写着：*Tom walked into the old house.*（汤姆走进了那座老房子。）插图里是昏暗的房间，每个角落都有蜘蛛网，汤姆屏住了呼吸。文字讲了发生的事；插图让它**感觉**阴森。故事的插图不只是重复文字：它可以营造**气氛**，表现**角色**是什么样的人，或者展示**背景**。",
  ],
  after: ["pictures-or-words", "characters"],
  xp: 10,
  points: [
    label(
      "mood-character-or-setting",
      ["Mood, Character or Setting", "气氛、角色还是背景"],
      [
        "Ask what the picture shows that the words do not. If it shows how the scene **feels**, such as cheerful, scary or sad, it adds to the **mood**. If it shows what a person is **like**, such as kind, nervous or proud, it adds to a **character**. If it shows **where or when**, such as the weather, the place or the time, it adds to the **setting**.\n\n> **Watch out.** Colors and light often set the mood; faces and actions often show a character.",
        "问一问：插图表现了什么文字没说的东西？如果它表现了场景给人的**感觉**，比如欢快、吓人或悲伤，它增添的是**气氛**。如果它表现了一个人是**什么样的人**，比如善良、紧张或骄傲，它增添的是**角色**。如果它表现了**地点或时间**，比如天气、地方或时候，它增添的是**背景**。\n\n> **注意。** 颜色和光线常常营造气氛；表情和动作常常表现角色。",
      ],
      ["What does the picture add to the words?", "插图为文字增添了什么？"],
      `
      Words: Tom walked into the old house. Picture: dark rooms, cobwebs in the corners and a single flickering candle.|the mood
      Words: The family ate dinner. Picture: everyone laughing, with bright yellow light and balloons on the table.|the mood
      Words: The dog waited by the door. Picture: grey rain on the window and the dog's head resting sadly on its paws.|the mood
      Words: Mia gave a speech. Picture: Mia's knees shaking and her hands gripping her notes tightly.|a character
      Words: The king came into the hall. Picture: the king with his nose in the air, not looking at the servants who bow.|a character
      Words: Grandpa fixed the bike. Picture: Grandpa smiling and showing the girl how to hold the wrench.|a character
      Words: The children set off on their trip. Picture: a snowy mountain road with pine trees and a frozen lake.|the setting
      Words: Ana opened her eyes. Picture: a busy market in a city, with stalls of fruit and tall old buildings.|the setting
      Words: The friends met after school. Picture: an old stone bridge over a river, with the sun going down behind it.|the setting
      `,
      {
        "the mood": L(
          "气氛",
          "The picture shows how the scene feels.",
          "插图表现了场景给人的感觉。",
          "The picture here shows more than how the scene feels.",
          "这幅插图表现的不只是场景的感觉。",
        ),
        "a character": L(
          "角色",
          "The picture shows what a person is like.",
          "插图表现了一个人是什么样的人。",
          "The picture here does not show what a person is like.",
          "这幅插图没有表现一个人是什么样的人。",
        ),
        "the setting": L(
          "背景",
          "The picture shows where or when the story happens.",
          "插图表现了故事发生的地点或时间。",
          "The picture here is not mainly about where or when.",
          "这幅插图主要不是关于地点或时间的。",
        ),
      },
      (right, shown, entry) => [
        `The picture adds to **${right}**. ${entry.why[0]}\n\n**Check.** Read only the words of *${shown.split(" Picture")[0]}*, then ask what the picture shows: ${right === "the mood" ? "colors and light that set a feeling" : right === "a character" ? "a face or an action that shows what someone is like" : "a place, a season or a time of day"}.`,
        `插图增添的是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 只读文字部分，再问插图表现了什么：${right === "the mood" ? "营造感觉的颜色和光线" : right === "a character" ? "表现人物性格的表情或动作" : "地点、季节或一天中的时间"}。`,
      ],
    ),
    choose(
      "what-the-words-leave-out",
      ["What the Words Leave Out", "文字没说的"],
      [
        "A good picture **adds**: it shows something the words leave out, and that something changes how you read the page. Read the words first, then ask: *What do I know now that the words did not tell me?*\n\n> **Watch out.** Something the words already say is not added by the picture.",
        "好的插图会**增添**内容：它表现文字没说的东西，而这些东西会改变你读这一页的感受。先读文字，再问：*现在我知道了什么文字没告诉我的事？*\n\n> **注意。** 文字已经说了的东西，不算插图增添的。",
      ],
      ["What do you learn from the picture that the words do not tell?", "你从插图中知道了什么文字没说的事？"],
      `
      Words: Mia gave a speech to the class. Picture: Mia's knees shaking and her hands gripping her notes.|Mia was nervous while she spoke.|Mia gave a speech to the class.|Mia was bored by the speech.
      Words: Tom walked into the old house. Picture: dark rooms, cobwebs and a flickering candle.|The house feels spooky.|Tom walked into a house.|The house is new and bright.
      Words: The dog waited by the door. Picture: rain on the window and the dog resting its head sadly on its paws.|The dog feels lonely while it waits.|The dog waited by the door.|The dog is playing with a ball.
      Words: The king came into the hall. Picture: the king with his nose in the air as servants bow.|The king is proud.|The king came into a hall.|The king is shy and kind.
      Words: The children set off on their trip. Picture: a snowy mountain road with a frozen lake.|The trip is in the cold mountains in winter.|The children went on a trip.|The trip is to a hot beach.
      Words: Grandpa fixed the bike. Picture: Grandpa smiling as he shows the girl how to hold the wrench.|Grandpa is patient and enjoys teaching.|Grandpa fixed a bike.|Grandpa is angry about the broken bike.
      Words: Ana opened her eyes. Picture: a busy city market with stalls of fruit and tall old buildings.|Ana wakes up in a busy city.|Ana opened her eyes.|Ana is on a quiet farm.
      Words: The family ate dinner. Picture: everyone laughing, with bright light and balloons on the table.|The dinner is a happy party.|The family ate dinner.|The dinner is sad and quiet.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Read only the words of *${shown.split(" Picture")[0]}*: they do not tell you this.`,
        `${right}\n\n**检验。** 只读文字部分：它没有告诉你这一点。`,
      ],
      [
        ["*{wrong}* is already said by the words.", "*{wrong}* 文字已经说了。"],
        ["*{wrong}* is not what the picture shows.", "*{wrong}* 不是插图所表现的。"],
      ],
    ),
  ],
});

const spoken = topic("grammar", {
  id: "spoken-and-written-english",
  title: ["Spoken and Written English", "口语和书面语"],
  summary: [
    "Notice how people talk differently from how they write, and turn spoken English into complete written sentences.",
    "注意人们说话和写字有什么不同，把口语改写成完整的书面句子。",
  ],
  intro: [
    "Friends say: *Gonna go to the park. Wanna come?* That is fine when you talk, because your friend hears your voice and sees you. In writing, the reader has only the words, so we write: *I am going to the park. Do you want to come?* **Spoken** English is short and loose; **written** English uses complete sentences and full words.",
    "朋友之间会说：*Gonna go to the park. Wanna come?*（要去公园。想来吗？）说话时这样没问题，因为朋友听得到你的声音，也看得到你。写下来时，读者只有文字，所以我们写：*I am going to the park. Do you want to come?* **口语**简短随意；**书面语**用完整的句子和完整的词。",
  ],
  after: ["complete-sentences-and-fragments", "formal-and-informal-english"],
  xp: 10,
  points: [
    choose(
      "writing-it-down",
      ["Writing It Down", "把话写下来"],
      [
        "To turn speech into writing, make every sentence **complete**, with a subject and a verb; write words in **full** (*going to*, not *gonna*; *want to*, not *wanna*; *yes*, not *yeah*); and leave out sounds such as *um*, *like* and *you know*.\n\n> **Watch out.** Contractions such as *don't* and *I'm* are fine in writing; *gonna*, *wanna* and *gotta* are not.",
        "把说的话变成书面语时，每个句子都要**完整**，有主语和动词；词要写**完整**（写 *going to*，不写 *gonna*；写 *want to*，不写 *wanna*；写 *yes*，不写 *yeah*）；去掉 *um*、*like* 和 *you know* 这类口头语。\n\n> **注意。** *don't*、*I'm* 这样的缩写在书面语中可以用；*gonna*、*wanna*、*gotta* 不行。",
      ],
      ["Which is the best way to write what was said?", "把这句话写下来，哪种写法最好？"],
      `
      Gonna go to the park. Wanna come?|I am going to the park. Do you want to come?|Gonna go to the park. Want to come?|I'm gonna go to the park. Wanna come?
      Yeah, I got it.|Yes, I understand.|Yeah, I understand.|Yes, I got it, like, you know.
      Um, the frog, like, jumped really far.|The frog jumped very far.|Um, the frog jumped really far.|The frog, like, jumped very far.
      Gotta finish my homework first.|I have to finish my homework first.|Gotta finish my homework first, I have to.|I gotta finish my homework first.
      Dunno where my shoes are.|I do not know where my shoes are.|Dunno where my shoes are, I think.|I dunno where my shoes are.
      Kinda cold today, huh?|It is a little cold today.|Kinda cold today.|It is kinda cold today, huh?
      Me and Sam, we went to the zoo.|Sam and I went to the zoo.|Me and Sam went to the zoo.|Me and Sam, we went to the zoo yesterday.
      The movie? So good!|The movie was very good.|The movie? It was so good!|So good, the movie.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Every sentence is complete and every word is written in full, unlike *${shown}*.`,
        `${right}\n\n**检验。** 每个句子都完整，每个词都写全了，不像原来那句话。`,
      ],
      [
        ["*{wrong}* still keeps a spoken short form or an unfinished sentence.", "*{wrong}* 仍保留着口语的简写或不完整的句子。"],
        ["*{wrong}* keeps a filler or a spoken form that writing leaves out.", "*{wrong}* 保留了书面语会去掉的口头语或口语形式。"],
      ],
    ),
    label(
      "fine-for-talking-or-for-writing",
      ["Fine for Talking or for Writing", "适合说还是适合写"],
      [
        "Some English is fine when you **talk** with friends but not when you **write** a report or a letter: short forms such as *gonna*, fillers such as *um*, and half sentences. English for **writing** uses complete sentences and full words, and it works when talking too.\n\n> **Watch out.** A sentence fine for writing is not wrong in speech; a sentence fine only for talking does not belong in a school report.",
        "有些英语和朋友**说话**时没问题，但**写**报告或信时就不合适：像 *gonna* 这样的简写，像 *um* 这样的口头语，还有半截句子。适合**书写**的英语用完整的句子和完整的词，说话时也能用。\n\n> **注意。** 适合书写的句子说出来也没错；只适合说话的句子不该出现在学校的报告里。",
      ],
      ["Is this English fine only for talking, or fine for writing too?", "这句英语只适合说，还是也适合写？"],
      `
      Wanna play after school?|only for talking
      Um, so, like, the volcano erupted.|only for talking
      Gotta go!|only for talking
      Yeah, totally.|only for talking
      Dunno.|only for talking
      Do you want to play after school?|for writing too
      The volcano erupted in the year 79.|for writing too
      I have to leave now.|for writing too
      Yes, I agree with you.|for writing too
      I do not know the answer.|for writing too
      `,
      {
        "only for talking": L(
          "只适合说",
          "It uses a spoken short form, a filler or a half sentence.",
          "它用了口语简写、口头语或半截句子。",
          "It is a complete sentence with full words, so it works in writing too.",
          "它是用完整的词写成的完整句子，所以也适合写。",
        ),
        "for writing too": L(
          "也适合写",
          "It is a complete sentence with full words.",
          "它是用完整的词写成的完整句子。",
          "It has a spoken short form, a filler or a half sentence.",
          "它含有口语简写、口头语或半截句子。",
        ),
      },
      (right, shown, entry) => [
        `It is fine **${right}**. ${entry.why[0]}\n\n**Check.** Look at each word of *${shown}*: ${right === "only for talking" ? "find the short form, the filler or the missing part" : "every word is in full and the sentence has a subject and a verb"}.`,
        `它**${entry.zh}**。${entry.why[1]}\n\n**检验。** 看一看这句话的每个词：${right === "only for talking" ? "找出简写、口头语或缺少的部分" : "每个词都是完整的，句子有主语和动词"}。`,
      ],
    ),
  ],
});

/** standards3 are the topics of the reading and language standards of grade 3 beyond the first ones. */
export const standards3: readonly TopicDef[] = [narrators, authors, series, pictures, spoken];
