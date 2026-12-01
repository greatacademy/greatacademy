// Grade 1: the reading of stories and texts of facts that CCSS asks of grade 1 beyond who, where and what happens: the
// message a story teaches, words for feelings and senses, who tells a story, how two characters' adventures compare;
// and in texts of facts, how two things are connected, finding a part by its heading or the contents, what a picture
// shows that the words do not, the reasons an author gives, and how two texts on one topic agree or differ.

import type { TopicDef } from "@ga/content";
import { choose, type Label, label, topic } from "../grade-6/kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

const centralMessage = topic("reading", {
  id: "central-message-of-a-story",
  title: ["The Message of a Story", "故事的道理"],
  summary: ["Tell the lesson a short story teaches.", "说出一个短故事讲的道理。"],
  intro: [
    "Leo reads about a little ant that saves food all summer while a cricket plays. When winter comes, the ant has food and the cricket does not. Leo says, *So it is good to get ready before you need something!* That idea, which the whole story teaches, is its **message**.",
    "利奥读了一个故事：小蚂蚁整个夏天都在存粮食，蟋蟀却一直在玩。冬天到了，蚂蚁有吃的，蟋蟀没有。利奥说：*所以，要在需要之前先做好准备！* 整个故事教给我们的这个道理，就是它的**中心思想**。",
  ],
  after: ["what-happens-first-next-and-last"],
  xp: 10,
  points: [
    choose(
      "the-lesson-it-teaches",
      ["The Lesson It Teaches", "故事教的道理"],
      [
        "A story's **message** is what it teaches about how to act. Look at what a character does and what happens because of it. In *Tim would not share his ball. Soon no one played with him.*, not sharing leaves Tim alone, so the message is **sharing helps you keep friends**.\n\n> **Watch out.** The message is not one thing that happens, such as *Tim had a ball*; it is the lesson the whole story points to.",
        "故事的**道理**就是它教我们该怎样做。看看人物做了什么，结果怎样。在 *Tim would not share his ball. Soon no one played with him.* 里，不肯分享让 Tim 没人陪，所以道理是**分享能让你留住朋友**。\n\n> **注意。** 道理不是故事里发生的某一件事，比如 *Tim had a ball*；它是整个故事指向的那个教训。",
      ],
      ["What is the message of this story?", "这个故事讲的道理是什么？"],
      `
      Tim would not share his ball. Soon no one played with him. The next day he shared, and everyone came to play.|Sharing helps you keep friends.|Tim had a ball.|Balls are fun to kick.
      A rabbit ran fast but stopped to nap. A slow turtle kept going and won the race.|Keep going and do not give up.|The rabbit took a nap.|Rabbits have long ears.
      Mia broke a cup. She told Mom the truth. Mom hugged her and said, "Thank you for telling me."|It is good to tell the truth.|Mia broke a cup.|Cups can break.
      Sam tried to ride his bike and fell. He got up and tried again. At last he could ride all the way home.|If you keep trying, you can learn.|Sam fell off his bike.|Bikes have two wheels.
      A little mouse helped a big lion get out of a net. The lion said, "Small friends can be a big help!"|Even someone small can help.|The lion was in a net.|Mice like cheese.
      Zoe laughed at a new girl's hat. The girl looked sad. Zoe said sorry, and they became friends.|Be kind to others.|The girl had a hat.|Hats keep you warm.
      Ben ate all his candy at once. Then his tummy hurt. Next time he ate just one piece.|Too much of a good thing can be bad.|Ben had candy.|Candy is sweet.
      Two goats met on a thin bridge. Each pushed to go first, and both fell in the river.|Taking turns is better than fighting.|The goats fell in.|Goats can climb.
      Leo was scared to swim. Dad held his hand. Bit by bit, Leo swam by himself.|Being brave a little at a time works.|Leo went to the pool.|Water is wet.
      Kim hid her toys so her brother could not play. She played alone and was bored.|Playing together is more fun than keeping things to yourself.|Kim had toys.|Brothers can be loud.
      A crow wanted water from a tall jar. She dropped in stones until the water came up, and she drank.|Thinking hard can solve a problem.|The crow was thirsty.|Jars hold water.
      Max said he could build the tower alone. It fell. With his friends, the tower stood tall.|Working together can get more done.|Max made a tower.|Towers are tall.
      Amara forgot to water her plant. It got dry. She watered it every day after that, and it grew.|Things you care for need care every day.|Amara had a plant.|Plants are green.
      A boy cried "Wolf!" for fun. When a wolf really came, no one believed him.|If you tell lies, people stop believing you.|A wolf came.|Wolves howl at night.
      Pam wanted to win the game, so she cheated. Her friends would not play with her again.|Play fair if you want friends to play with you.|Pam played a game.|Games have rules.
      Grandpa Wei planted a tiny tree. "It will take years to grow," he said, "but your children will sit in its shade."|Good work today can help others later.|Grandpa Wei had a tree.|Trees give shade.
      Ana saw a boy fall. She helped him up. Later, when Ana dropped her books, the boy helped her.|If you help others, they will help you.|Ana saw a boy.|Books are heavy.
      Ken did not listen when Mom said, "Wear a coat." He got very cold at the park.|Listen to good advice.|Ken went to the park.|Coats have pockets.
      A bird built her nest bit by bit. One stick at a time, it was done.|Big jobs get done one small step at a time.|The bird had a nest.|Birds have wings.
      Rosa wanted the biggest cake. She took it, but it was too much to eat, and she felt sick.|Do not be greedy.|Rosa had cake.|Cake is sweet.
      Jack was afraid the new boy would not like him. He said hello, and they had fun all day.|Be brave and make new friends.|Jack met a boy.|Boys like to play.
      `,
      (right) => [
        `The message is: **${right}**\n\n**Check.** Find what the character does and how it turns out. The ending shows why that is a good or bad way to act, and that lesson is **${right.toLowerCase()}**`,
        `道理是：**${right}**\n\n**检验。** 找到人物做了什么、结果怎样。结尾说明了那样做好还是不好，这个教训正是 **${right}**`,
      ],
      [
        [
          "*{wrong}* is one thing that happens in the story, not the lesson the whole story teaches.",
          "*{wrong}* 只是故事里发生的一件事，不是整个故事教的道理。",
        ],
        [
          "*{wrong}* may be true, but the story does not teach it; look at what the character learns.",
          "*{wrong}* 也许是真的，但故事要教的不是这个；看看人物学到了什么。",
        ],
      ],
    ),
  ],
});

const feelingsAndSenses = topic("reading", {
  id: "words-for-feelings-and-senses",
  title: ["Words for Feelings and Senses", "表示感受和感官的词"],
  summary: [
    "Find the words in a story or poem that tell how someone feels or what they see, hear, smell, taste or touch.",
    "在故事或诗里找出说明人物感受，或看到、听到、闻到、尝到、摸到什么的词。",
  ],
  intro: [
    "Amara reads: *The soup smelled warm and spicy. Grandpa Wei smiled, happy to see her.* Two little words do a lot here: **smelled** tells a sense, and **happy** tells a feeling. Writers pick words like these so we can feel the story too.",
    "阿玛拉读到：*The soup smelled warm and spicy. Grandpa Wei smiled, happy to see her.* 这里有两个小词作用很大：**smelled** 说的是感官，**happy** 说的是感受。作者挑这样的词，让我们也能感受到故事。",
  ],
  after: ["who-and-where-in-a-story"],
  xp: 10,
  points: [
    choose(
      "the-word-that-tells",
      ["The Word That Tells", "说明感受或感官的词"],
      [
        "Feeling words tell what is inside someone: *glad*, *sad*, *scared*, *proud*. Sense words tell what someone sees, hears, smells, tastes or touches: *bright*, *loud*, *sweet*, *soft*. In *The kitten felt soft and warm.*, **soft** is how it feels to touch.\n\n> **Watch out.** A word for a thing, such as *kitten*, is not a feeling or a sense; ask *how does it feel, look, sound, smell or taste?*",
        "表示感受的词说明人心里怎样：*glad*、*sad*、*scared*、*proud*。表示感官的词说明看到、听到、闻到、尝到或摸到什么：*bright*、*loud*、*sweet*、*soft*。在 *The kitten felt soft and warm.* 里，**soft** 是摸上去的感觉。\n\n> **注意。** 表示东西的词，比如 *kitten*，不是感受也不是感官；要问*它摸起来、看起来、听起来、闻起来或尝起来怎样？*",
      ],
      ["Which word tells a feeling or a sense?", "哪个词说明了感受或感官？"],
      `
      The kitten felt soft and warm in my arms.|soft|kitten|arms
      Leo was scared when the lights went out.|scared|lights|went
      The lemon tasted sour on my tongue.|sour|lemon|tongue
      The drum was so loud that the baby cried.|loud|drum|baby
      Mia felt proud of her painting.|proud|painting|her
      The cookies smelled sweet in the kitchen.|sweet|cookies|kitchen
      The sun was bright on the snow.|bright|sun|snow
      Sam was sad when his friend moved away.|sad|friend|moved
      The ice felt cold on my hand.|cold|ice|hand
      Zoe was excited to see the circus.|excited|circus|see
      The bell made a soft ding.|soft|bell|made
      The old bread smelled stinky.|stinky|bread|old
      The rock felt rough and bumpy.|rough|rock|felt
      Grandpa Wei was glad to see us at the door.|glad|door|see
      The puppy was lonely in the empty house.|lonely|puppy|house
      The soup tasted salty.|salty|soup|tasted
      The bear was angry when the bees took its honey.|angry|bear|bees
      The grass felt wet under my feet.|wet|grass|feet
      Mia was happy at her birthday party.|happy|party|birthday
      The fire was hot near my hands.|hot|fire|near
      The owl made a scary hoot in the dark.|scary|owl|dark
      `,
      (right, shown) => [
        `**${right}** tells a feeling or a sense in *${shown}*\n\n**Check.** Ask *how did it feel, look, sound, smell or taste?* The answer is **${right}**.`,
        `在 *${shown}* 里，**${right}** 说明了感受或感官。\n\n**检验。** 问一问*它感觉、看起来、听起来、闻起来或尝起来怎样？* 答案就是 **${right}**。`,
      ],
      [
        ["*{wrong}* names a thing or person; it does not tell how anything feels.", "*{wrong}* 是东西或人的名称，没有说明任何感受。"],
        [
          "*{wrong}* is a small word that helps the sentence, not a feeling or a sense.",
          "*{wrong}* 是句子里帮忙的小词，不是感受也不是感官。",
        ],
      ],
    ),
  ],
});

const tellers: Readonly<Record<string, Label>> = {
  "a character in the story": L(
    "故事里的人物",
    "The teller says *I*, *me* or *we* and is part of what happens.",
    "讲述者说 *I*、*me* 或 *we*，自己就在故事里。",
    "The teller never says *I*; they tell about others from outside.",
    "讲述者没有说 *I*，是从外面讲别人的事。",
  ),
  "someone outside the story": L(
    "故事外的人",
    "The teller uses names, *he*, *she* and *they*, and is not in the story.",
    "讲述者用名字、*he*、*she*、*they*，自己不在故事里。",
    "The teller says *I*, so they are in the story.",
    "讲述者说了 *I*，所以就在故事里。",
  ),
};

const whoTells = topic("reading", {
  id: "who-is-telling-the-story",
  title: ["Who Is Telling the Story", "谁在讲故事"],
  summary: [
    "Tell whether a character or someone outside tells a story, and who says each line.",
    "分辨故事是人物讲的还是故事外的人讲的，以及每句话是谁说的。",
  ],
  intro: [
    "Zoe reads two stories. One starts: *I found a frog in my boot!* The other starts: *Sam found a frog in his boot.* In the first, Zoe can tell that a character is telling the story, because of the word **I**. In the second, someone outside the story is telling about Sam.",
    "佐伊读了两个故事。一个开头是：*I found a frog in my boot!* 另一个开头是：*Sam found a frog in his boot.* 第一个故事里有 **I**，佐伊知道是故事里的人物在讲；第二个是故事外的人在讲 Sam 的事。",
  ],
  after: ["who-and-where-in-a-story"],
  xp: 10,
  points: [
    label(
      "a-character-or-someone-outside",
      ["A Character or Someone Outside", "人物还是故事外的人"],
      [
        "Look for **I**, **me**, **my** and **we** outside the quotation marks. If the teller says *I went to the park*, a character is telling. If the teller says *Ben went to the park*, someone outside is telling.\n\n> **Watch out.** An *I* inside quotation marks is a character speaking, not the teller; read the words outside them.",
        "看引号外面有没有 **I**、**me**、**my**、**we**。讲述者说 *I went to the park*，就是人物在讲；讲述者说 *Ben went to the park*，就是故事外的人在讲。\n\n> **注意。** 引号里面的 *I* 是人物在说话，不是讲述者；要看引号外面的话。",
      ],
      ["Who is telling this story?", "谁在讲这个故事？"],
      `
      I woke up early and ran to the window. Snow was everywhere!|a character in the story
      Ben woke up early and ran to the window. Snow was everywhere!|someone outside the story
      My dog Rex ate my sock. Then he wagged his tail at me.|a character in the story
      Rex ate Kim's sock. Then he wagged his tail at her.|someone outside the story
      We planted beans in a cup. Mine grew the tallest.|a character in the story
      The class planted beans in cups. Lily's grew the tallest.|someone outside the story
      Mia said, "I want a red kite." Her dad bought her one.|someone outside the story
      I told Dad, "I want a red kite." He bought me one.|a character in the story
      The fox looked at the grapes. "I can reach them," he said.|someone outside the story
      I looked up at the grapes. I could not reach them.|a character in the story
      Grandpa Wei and I made dumplings. I folded ten!|a character in the story
      Grandpa Wei and Amara made dumplings. She folded ten!|someone outside the story
      Leo lost his tooth at lunch. He put it in a napkin.|someone outside the story
      I lost my tooth at lunch. I put it in a napkin.|a character in the story
      "We won!" the team shouted. They ran around the field.|someone outside the story
      We won the game! My team ran around the field.|a character in the story
      We went to the farm and fed the goats.|a character in the story
      Mia and her dad went to the farm and fed the goats.|someone outside the story
      I dropped my ice cream. I was so sad!|a character in the story
      Sam dropped his ice cream. He was so sad!|someone outside the story
      The cat hid under the bed. It did not want a bath.|someone outside the story
      `,
      tellers,
      (right, shown, entry) => [
        `It is told by **${right}**. ${entry.why[0]}\n\n**Check.** Cover what is inside quotation marks and read the rest of *${shown}*: ${right === "a character in the story" ? "it still says *I*, *me*, *my* or *we*." : "the teller only uses names, *he*, *she* or *they*."}`,
        `是**${entry.zh}**在讲。${entry.why[1]}\n\n**检验。** 遮住引号里的话，再读 *${shown}* 的其余部分：${right === "a character in the story" ? "仍然有 *I*、*me*、*my* 或 *we*。" : "讲述者只用名字、*he*、*she* 或 *they*。"}`,
      ],
    ),
    choose(
      "who-says-it",
      ["Who Says It", "这句话是谁说的"],
      [
        'In a story, the words in quotation marks are what a character says. The name next to them, with *said* or *asked*, tells who. In *"Look out!" yelled Mom.*, **Mom** says *Look out!*\n\n> **Watch out.** The name may come before or after the words in quotation marks; find *said*, *asked* or *yelled* and the name beside it.',
        '故事里，引号中的话是人物说的。旁边带 *said* 或 *asked* 的名字告诉我们是谁说的。在 *"Look out!" yelled Mom.* 里，说 *Look out!* 的是 **Mom**。\n\n> **注意。** 名字可能在引号前面，也可能在后面；找到 *said*、*asked* 或 *yelled* 和它旁边的名字。',
      ],
      ["Who says the words in quotation marks at the end?", "最后引号里的话是谁说的？"],
      `
      Sam and Mia saw a bug. "It has six legs," said Mia.|Mia|Sam|the bug
      Dad looked at Leo. Leo asked, "Can we go to the park?"|Leo|Dad|the park
      The hen found a seed. "Who will help me plant it?" asked the hen.|the hen|the seed|the dog
      Gran gave Ben a hat. "Thank you!" said Ben.|Ben|Gran|the hat
      Kim saw her friend Zoe. Zoe called, "Come and play!"|Zoe|Kim|her mom
      The cat and the dog sat by the door. "Let me out," barked the dog.|the dog|the cat|the door
      Mom and Amara baked bread. Amara said, "It smells so good!"|Amara|Mom|the bread
      The bear saw a bee. "Is there honey in your tree?" asked the bear.|the bear|the bee|the tree
      Leo dropped his cup. "Oh no!" cried Leo.|Leo|the cup|Mom
      Grandpa Wei read to Zoe. "Read it again!" said Zoe.|Zoe|Grandpa Wei|the book
      The teacher held up a shell. "What do you think lives in here?" she asked.|the teacher|the shell|the class
      Max and Pam made a fort. "We need a flag," said Pam.|Pam|Max|the fort
      The frog sat on a log. "This is my log," croaked the frog.|the frog|the log|the fish
      Ann saw the rain. "Where are my boots?" asked Ann.|Ann|the rain|Dad
      Mom smiled at Zoe. "You did a great job," said Mom.|Mom|Zoe|the job
      The fox saw the grapes. "They look sweet," said the fox.|the fox|the grapes|the tree
      Ben and Kim sat down. Kim said, "I like your hat."|Kim|Ben|the hat
      The teacher held up a book. "Who wants to read?" she asked.|the teacher|the book|the class
      Grandpa Wei opened the door. "Come in out of the rain!" he called to Amara.|Grandpa Wei|Amara|the rain
      The little pig built a house. "Now the wolf cannot get in," said the pig.|the pig|the wolf|the house
      Leo looked at the sky. "It is going to snow," Dad told him.|Dad|Leo|the sky
      `,
      (right, shown) => [
        `**${right}** says those words.\n\n**Check.** In *${shown}*, find *said*, *asked*, *cried* or the like next to the last quotation marks: the name beside it is **${right}**.`,
        `这句话是 **${right}** 说的。\n\n**检验。** 在 *${shown}* 里，找到最后引号旁边的 *said*、*asked*、*cried* 等词：它旁边的名字就是 **${right}**。`,
      ],
      [
        [
          "*{wrong}* is in the story, but the word *said* or *asked* is not next to that name.",
          "*{wrong}* 在故事里，但 *said* 或 *asked* 旁边不是这个名字。",
        ],
        ["*{wrong}* does not speak in the story at all.", "*{wrong}* 在故事里根本没有说话。"],
      ],
    ),
  ],
});

const twoCharacters = topic("reading", {
  id: "comparing-two-characters-experiences",
  title: ["How Two Characters' Adventures Compare", "比较两个人物的经历"],
  summary: [
    "Read two short stories and tell what is the same and what is different about what the characters do.",
    "读两个短故事，说出两个人物的经历有什么相同、有什么不同。",
  ],
  intro: [
    "Mia reads about a duck who gets lost in the rain, and then about a puppy who gets lost in the snow. *They both got lost!* she says. *But one was in rain and one was in snow.* Mia is comparing: she finds what is **the same** and what is **different**.",
    "米娅读了一只小鸭在雨里迷路的故事，又读了一只小狗在雪里迷路的故事。她说：*它们都迷路了！可一个是在雨里，一个是在雪里。* 米娅在比较：她找出了**相同**的地方和**不同**的地方。",
  ],
  after: ["who-and-where-in-a-story"],
  xp: 10,
  points: [
    choose(
      "the-same-or-different",
      ["What Is the Same or Different", "什么相同，什么不同"],
      [
        "Read each story and ask *who*, *where* and *what happens*. Then put the two side by side. If a duck gets lost in rain and a puppy gets lost in snow, **both get lost** is the same, and **rain or snow** is different.\n\n> **Watch out.** A sentence that is true of only one story is not *the same*; check that it fits both characters.",
        "每个故事都问一问*谁*、*在哪里*、*发生了什么*，再把两个放在一起比。小鸭在雨里迷路，小狗在雪里迷路，**都迷路了**是相同的，**雨还是雪**是不同的。\n\n> **注意。** 只符合一个故事的话不能算*相同*；要检查它对两个人物都成立。",
      ],
      ["Which sentence is true of both characters?", "哪句话对两个人物都成立？"],
      `
      Story 1: A duck got lost in the rain. Story 2: A puppy got lost in the snow.|Both got lost.|Both were in the rain.|Both were puppies.
      Story 1: Sam baked a cake for Mom. Story 2: Kim made a card for Dad.|Both made a gift.|Both baked a cake.|Both gave it to Mom.
      Story 1: A cat climbed a tree and could not get down. Story 2: A boy climbed a fence and could not get down.|Both got stuck up high.|Both climbed a tree.|Both were cats.
      Story 1: Leo found a shell at the beach. Story 2: Zoe found a coin in the park.|Both found something.|Both went to the beach.|Both found a coin.
      Story 1: A bear could not sleep because of the noise. Story 2: A girl could not sleep because of the storm.|Both could not sleep.|Both heard a storm.|Both were bears.
      Story 1: Mia lost her tooth and was happy. Story 2: Ben lost his hat and was sad.|Both lost something.|Both were happy.|Both lost a tooth.
      Story 1: A frog wanted to fly like a bird. Story 2: A fish wanted to walk like a dog.|Both wanted to be like another animal.|Both wanted to fly.|Both were frogs.
      Story 1: Amara helped Grandpa Wei carry bags. Story 2: Max helped his sister tie her shoes.|Both helped someone.|Both carried bags.|Both helped a sister.
      Story 1: A hen planted wheat by herself. Story 2: A boy cleaned his room by himself.|Both worked alone.|Both planted wheat.|Both were hens.
      Story 1: Pam was scared on her first day of school. Story 2: A little owl was scared on its first night flying.|Both were scared of something new.|Both went to school.|Both flew at night.
      Story 1: A mouse found cheese in a trap. Story 2: A crow found a ring in the grass.|Both found something.|Both found cheese.|Both were mice.
      Story 1: Zoe won a race at school. Story 2: A turtle won a race in the woods.|Both won a race.|Both were at school.|Both were turtles.
      Story 1: Ben missed the bus and walked. Story 2: Lily missed the train and took a taxi.|Both missed a ride.|Both walked.|Both took a taxi.
      Story 1: A dog dug up a bone. Story 2: A girl dug up a carrot.|Both dug something up.|Both found a bone.|Both were girls.
      Story 1: A bear woke up hungry and found berries. Story 2: A fox woke up hungry and found a fish.|Both woke up hungry.|Both found berries.|Both were foxes.
      Story 1: Leo lost his hat at the park. Story 2: Zoe lost her shoe at the beach.|Both lost something.|Both lost a hat.|Both were at the beach.
      Story 1: A girl planted a seed and it grew tall. Story 2: A boy planted a bean and it grew tall.|Both planted something that grew.|Both planted a bean.|Both were boys.
      Story 1: Sam was scared of the dark, then got a night light. Story 2: Amara was scared of dogs, then met a kind puppy.|Both stopped being scared.|Both were scared of the dark.|Both got a puppy.
      Story 1: Two friends built a fort in the snow. Story 2: Two friends built a castle in the sand.|Both built something together.|Both built a fort.|Both were in the snow.
      Story 1: A duck could not swim at first. Story 2: A bird could not fly at first.|Both learned to do something new.|Both learned to swim.|Both were ducks.
      Story 1: A hen found a lost egg and kept it warm. Story 2: A dog found a lost kitten and kept it warm.|Both looked after someone lost.|Both found an egg.|Both were dogs.
      `,
      (right) => [
        `**${right}**\n\n**Check.** Hold the sentence up to each story in turn: it fits Story 1, and it fits Story 2. The other sentences fit only one story, or neither.`,
        `**${right}**\n\n**检验。** 把这句话分别和两个故事对照：它符合故事 1，也符合故事 2。另外两句只符合一个故事，或者都不符合。`,
      ],
      [
        ["*{wrong}* is true of only one of the two stories.", "*{wrong}* 只符合两个故事中的一个。"],
        ["*{wrong}* does not fit the second character; read Story 2 again.", "*{wrong}* 不符合第二个人物；再读一遍故事 2。"],
      ],
    ),
  ],
});

const connected = topic("reading", {
  id: "how-two-things-are-connected",
  title: ["How Two Things Are Connected", "两件事物怎样联系"],
  summary: [
    "Tell how two things in a text of facts go together: one causes the other, one is part of the other, or one comes after the other.",
    "说出知识短文里两件事物怎样联系：一个引起另一个，一个是另一个的一部分，或者一个在另一个之后。",
  ],
  intro: [
    "Leo reads: *The sun came out. The snowman melted.* He asks, *Why did it melt?* Because the sun warmed it! The sun and the melting are **connected**: one made the other happen. Texts of facts are full of links like this.",
    "利奥读到：*The sun came out. The snowman melted.* 他问：*雪人为什么化了？* 因为太阳晒暖了它！太阳和融化是**联系**在一起的：一个让另一个发生。知识短文里到处都是这样的联系。",
  ],
  after: ["finding-facts-in-a-text"],
  xp: 10,
  points: [
    choose(
      "the-link",
      ["The Link", "联系"],
      [
        "Ask how the two things go together. One may **make the other happen** (*rain → puddles*), one may be **part of** the other (*a wheel is part of a bike*), or one may **come after** the other (*an egg, then a chick*). Words such as *because*, *so*, *then* and *part of* help.\n\n> **Watch out.** Two things in the same text are not always cause and effect; check that one really makes the other happen.",
        "问一问两件事物怎样联系在一起。可能是一个**引起**另一个（*下雨 → 水坑*），一个是另一个的**一部分**（*轮子是自行车的一部分*），或者一个在另一个**之后**（*先有蛋，再有小鸡*）。*because*、*so*、*then*、*part of* 这些词能帮忙。\n\n> **注意。** 同一篇短文里的两件事不一定是因果；要确认一个真的引起了另一个。",
      ],
      ["How are the two things in bold connected?", "加粗的两件事物有什么联系？"],
      `
      It rained all night. In the morning, there were **puddles** on the road. How are the **rain** and the **puddles** connected?|The rain made the puddles.|The puddles made the rain.|They are not connected.
      A bike has two **wheels**, a seat and handles. How are the **wheels** and the **bike** connected?|The wheels are part of the bike.|The wheels come after the bike.|The wheels make the bike go away.
      A hen lays an **egg**. After some days, a **chick** comes out. How are the **egg** and the **chick** connected?|The chick comes out of the egg.|The egg comes out of the chick.|They are both hens.
      The sun warmed the ice. The **ice** turned into **water**. How are the **sun** and the **water** connected?|The sun melted the ice into water.|The water made the sun hot.|The water is part of the sun.
      A **seed** gets water and sun. It grows into a **plant**. How are the **seed** and the **plant** connected?|The plant grows from the seed.|The seed grows from the plant first.|The seed is part of the sun.
      A tree has **roots**, a trunk and leaves. How are the **roots** and the **tree** connected?|The roots are part of the tree.|The roots grow after the tree dies.|The roots make the tree fall.
      The wind blew hard. The **kite** went up high. How are the **wind** and the **kite** connected?|The wind made the kite go up.|The kite made the wind blow.|The wind is part of the kite.
      A **caterpillar** eats and eats. Then it becomes a **butterfly**. How are they connected?|The caterpillar becomes the butterfly.|The butterfly becomes the caterpillar.|They live in the sea.
      Dad forgot to water the **flowers**. The flowers **dried up**. How are the forgetting and the drying connected?|No water made the flowers dry up.|The dry flowers made Dad forget.|They are part of a pot.
      A **house** has walls, a roof and **windows**. How are the windows and the house connected?|The windows are part of the house.|The windows make the house grow.|The house comes out of a window.
      **Tadpoles** live in a pond. They grow legs and become **frogs**. How are they connected?|Tadpoles grow into frogs.|Frogs grow into tadpoles.|Tadpoles make frogs swim.
      It got very **cold**. The **pond** froze. How are the cold and the frozen pond connected?|The cold made the pond freeze.|The pond made it cold.|The pond is part of the cold.
      A **car** has an **engine**, wheels and seats. How are the engine and the car connected?|The engine is part of the car.|The engine comes out of the car's egg.|The engine makes the car rain.
      Bees visit **flowers**. They make **honey** from them. How are the flowers and the honey connected?|Bees make honey from the flowers.|Honey makes flowers.|Flowers are part of a bee.
      The sun came out. The **snowman** got smaller and smaller. How are the **sun** and the **snowman** connected?|The sun made the snowman melt.|The snowman made the sun come out.|They are not connected.
      A tree has a trunk, branches and **leaves**. How are the **leaves** and the **tree** connected?|The leaves are part of the tree.|The leaves come before the tree.|The leaves make the tree go away.
      A seed is planted. After some weeks, a **flower** grows. How are the **seed** and the **flower** connected?|The flower grows from the seed.|The seed grows from the flower the same day.|They are both trees.
      The wind blew hard. The **kite** flew up high. How are the **wind** and the **kite** connected?|The wind made the kite fly.|The kite made the wind blow.|They are not connected.
      A car has a wheel, doors and an **engine**. How are the **engine** and the **car** connected?|The engine is part of the car.|The engine comes after the car.|The engine makes the car go away.
      First a **caterpillar** eats leaves. Then it makes a case. Later a **butterfly** comes out. How are they connected?|The caterpillar turns into the butterfly.|The butterfly turns into the caterpillar.|They are both birds.
      Mia did not water her plant. The **plant** got dry and brown. How are the **water** and the **plant** connected?|The plant needed water to stay green.|The plant made the water go away.|They are not connected.
      `,
      (right) => [
        `**${right}**\n\n**Check.** Read the facts again, before the question: they tell that ${right.charAt(0).toLowerCase()}${right.slice(1)}`,
        `**${right}**\n\n**检验。** 再读一遍短文里的事实：它们正说明了这一点——${right}`,
      ],
      [
        [
          "*{wrong}* gets the link wrong; check which one happens first, or which is part of which.",
          "*{wrong}* 把联系弄错了；看看哪个先发生，或者哪个是哪个的一部分。",
        ],
        ["*{wrong}* does not match the facts in the text.", "*{wrong}* 和短文里的事实对不上。"],
      ],
    ),
  ],
});

const contents = topic("reading", {
  id: "headings-and-table-of-contents",
  title: ["Headings and a Table of Contents", "小标题和目录"],
  summary: ["Use a heading or a table of contents to find where a fact is in a book.", "用小标题或目录找到书里某个事实在哪里。"],
  intro: [
    "Zoe wants to know what owls eat. Her owl book has a **table of contents** at the front: *What Owls Look Like, page 2 · What Owls Eat, page 6 · Where Owls Live, page 10.* She turns straight to page 6! A table of contents and **headings** tell you where to look.",
    "佐伊想知道猫头鹰吃什么。她的猫头鹰书前面有**目录**：*What Owls Look Like, page 2 · What Owls Eat, page 6 · Where Owls Live, page 10.* 她直接翻到了第 6 页！目录和**小标题**告诉你该到哪里找。",
  ],
  after: ["finding-facts-in-a-text"],
  xp: 10,
  points: [
    choose(
      "where-to-look",
      ["Where to Look", "到哪里找"],
      [
        "A **table of contents** lists the parts of a book and their pages. A **heading** is the name of a part, in big or bold letters above it. Match the words of your question with a heading: *What do owls eat?* → **What Owls Eat**.\n\n> **Watch out.** Pick the heading that matches what you want to know, not just one that has the same animal in it; every heading of an owl book says *owls*.",
        "**目录**列出书的各个部分和页码。**小标题**是某一部分的名字，用大字或粗体写在它上面。把问题里的词和小标题对上：*What do owls eat?* → **What Owls Eat**。\n\n> **注意。** 要选和你想知道的内容对上的小标题，不能只看动物名；猫头鹰书的每个小标题里都有 *owls*。",
      ],
      ["Which part of the book should you read?", "应该读书的哪一部分？"],
      `
      Contents: What Owls Look Like · What Owls Eat · Where Owls Live. You want to know: What do owls eat?|What Owls Eat|What Owls Look Like|Where Owls Live
      Contents: Baby Frogs · How Frogs Jump · Frog Homes. You want to know: How far can a frog jump?|How Frogs Jump|Baby Frogs|Frog Homes
      Contents: Kinds of Trucks · Fire Trucks · Trucks on Farms. You want to know: What does a fire truck carry?|Fire Trucks|Kinds of Trucks|Trucks on Farms
      Contents: Bees at Work · The Hive · Making Honey. You want to know: How do bees make honey?|Making Honey|The Hive|Bees at Work
      Contents: Rain · Snow · Wind. You want to know: What makes snow?|Snow|Rain|Wind
      Contents: Dog Food · Walking a Dog · Dog Baths. You want to know: How often should you wash a dog?|Dog Baths|Dog Food|Walking a Dog
      Contents: The Sun · The Moon · The Stars. You want to know: Why does the moon change shape?|The Moon|The Sun|The Stars
      Contents: Seeds · Roots · Leaves. You want to know: What do roots do?|Roots|Seeds|Leaves
      Contents: Lions at Home · Lion Cubs · What Lions Hunt. You want to know: How big are baby lions?|Lion Cubs|Lions at Home|What Lions Hunt
      Contents: Old Toys · Toys Today · Making a Toy. You want to know: What toys did children play with long ago?|Old Toys|Toys Today|Making a Toy
      Contents: Our Teeth · Brushing · Visiting the Dentist. You want to know: How should you brush your teeth?|Brushing|Our Teeth|Visiting the Dentist
      Contents: Fish That Swim Fast · Fish in Cold Water · Fish Food. You want to know: Which fish live in icy seas?|Fish in Cold Water|Fish That Swim Fast|Fish Food
      Contents: Trains Long Ago · Fast Trains · Train Stations. You want to know: How fast can a train go?|Fast Trains|Trains Long Ago|Train Stations
      Contents: Ant Hills · Ant Food · Ant Jobs. You want to know: What jobs do ants do?|Ant Jobs|Ant Hills|Ant Food
      Contents: Big Cats · What Lions Eat · Lion Cubs. You want to know: What do baby lions do?|Lion Cubs|Big Cats|What Lions Eat
      Contents: Seeds · Roots · Flowers. You want to know: What do roots do for a plant?|Roots|Seeds|Flowers
      Contents: Kinds of Boats · How Boats Float · Boat Jobs. You want to know: Why does a boat not sink?|How Boats Float|Kinds of Boats|Boat Jobs
      Contents: Dog Food · Dog Games · Dog Baths. You want to know: How do you wash a dog?|Dog Baths|Dog Food|Dog Games
      Contents: Snow · Rain · Wind. You want to know: How does snow form?|Snow|Rain|Wind
      Contents: Bee Homes · What Bees Do · Bee Babies. You want to know: Where do bees live?|Bee Homes|What Bees Do|Bee Babies
      Contents: Planting · Watering · Picking. You want to know: When are tomatoes ready to eat?|Picking|Planting|Watering
      `,
      (right, shown) => [
        `Read the part called **${right}**.\n\n**Check.** Find the key words of the question *${shown.split("You want to know: ")[1] ?? ""}* and match them with a heading: **${right}** is the one that names what you want to know.`,
        `读名为 **${right}** 的那一部分。\n\n**检验。** 找出问题里的关键词，再和小标题对一对：**${right}** 正是说出你想知道的内容的那一个。`,
      ],
      [
        [
          "*{wrong}* is about the same animal or thing, but not about what the question asks.",
          "*{wrong}* 讲的是同一种动物或东西，但不是问题问的内容。",
        ],
        [
          "*{wrong}* tells something else; match the words of the question with the heading.",
          "*{wrong}* 讲的是别的内容；把问题里的词和小标题对一对。",
        ],
      ],
    ),
  ],
});

const sources: Readonly<Record<string, Label>> = {
  "the picture": L(
    "图片",
    "The picture shows it; the words do not say it.",
    "图片里能看到，文字里没有说。",
    "The words already say this, so you do not need the picture for it.",
    "文字已经说了这一点，不需要看图片。",
  ),
  "the words": L(
    "文字",
    "The words say it; you could not see it in the picture.",
    "文字里说了，图片里看不出来。",
    "The words never say this; you can only see it in the picture.",
    "文字里没有说这一点，只能在图片里看到。",
  ),
};

const picturesOrWords = topic("reading", {
  id: "pictures-or-words",
  title: ["From the Picture or the Words", "从图片还是从文字知道的"],
  summary: ["Tell whether a fact comes from a text's picture or from its words.", "分辨一个事实是从图片里知道的，还是从文字里知道的。"],
  intro: [
    "Amara's book says: *Zebras live in groups.* The picture shows zebras with black and white stripes drinking at a river. The **words** told her zebras live in groups. The **picture** showed her their stripes. Both teach, in different ways.",
    "阿玛拉的书上写着：*Zebras live in groups.* 图片里是几匹黑白条纹的斑马在河边喝水。**文字**告诉她斑马成群生活，**图片**让她看到了它们的条纹。两者都在教，只是方式不同。",
  ],
  after: ["finding-facts-in-a-text"],
  xp: 10,
  points: [
    label(
      "where-the-fact-comes-from",
      ["Where the Fact Comes From", "事实从哪里来"],
      [
        "Read the words, then look at what the picture shows. Ask about the fact: *Do the words say it?* If yes, it comes from **the words**. If you can only see it, such as a color or what is in the background, it comes from **the picture**.\n\n> **Watch out.** Do not count something as said by the words because it is true; look for it in the sentence itself.",
        "先读文字，再看图片画了什么。问一问这个事实：*文字里说了吗？* 说了，它就来自**文字**。如果只能看到，比如颜色或背景里的东西，它就来自**图片**。\n\n> **注意。** 不要因为一件事是真的，就以为文字说了它；要在句子里找到它。",
      ],
      ["Where do you learn this fact: from the picture or from the words?", "这个事实是从图片还是从文字里知道的？"],
      `
      Words: *Zebras live in groups.* Picture: zebras with black and white stripes at a river. Fact: zebras have stripes.|the picture
      Words: *Zebras live in groups.* Picture: zebras with black and white stripes at a river. Fact: zebras live in groups.|the words
      Words: *A frog can jump far.* Picture: a green frog on a lily pad. Fact: the frog is green.|the picture
      Words: *A frog can jump far.* Picture: a green frog on a lily pad. Fact: frogs can jump far.|the words
      Words: *Owls hunt at night.* Picture: a brown owl in a tree under the moon. Fact: owls hunt at night.|the words
      Words: *Owls hunt at night.* Picture: a brown owl in a tree under the moon. Fact: this owl is brown.|the picture
      Words: *A fire truck carries a long ladder.* Picture: a red truck with a ladder and a hose. Fact: the truck has a hose.|the picture
      Words: *A fire truck carries a long ladder.* Picture: a red truck with a ladder and a hose. Fact: the truck carries a ladder.|the words
      Words: *Bees make honey.* Picture: bees around a hive hanging from a branch. Fact: this hive hangs from a branch.|the picture
      Words: *Bees make honey.* Picture: bees around a hive hanging from a branch. Fact: bees make honey.|the words
      Words: *Penguins cannot fly, but they swim fast.* Picture: penguins on ice. Fact: penguins swim fast.|the words
      Words: *Penguins cannot fly, but they swim fast.* Picture: penguins on ice. Fact: these penguins stand on ice.|the picture
      Words: *Apples grow on trees.* Picture: a tree with red apples and a ladder by it. Fact: there is a ladder by the tree.|the picture
      Words: *Apples grow on trees.* Picture: a tree with red apples and a ladder by it. Fact: apples grow on trees.|the words
      Words: *Ducks can swim.* Picture: a white duck with an orange beak on a pond. Fact: the duck has an orange beak.|the picture
      Words: *Ducks can swim.* Picture: a white duck with an orange beak on a pond. Fact: ducks can swim.|the words
      Words: *Bees make honey.* Picture: a bee on a purple flower. Fact: the flower is purple.|the picture
      Words: *Bees make honey.* Picture: a bee on a purple flower. Fact: bees make honey.|the words
      Words: *A tractor helps on the farm.* Picture: a red tractor in a field. Fact: the tractor is red.|the picture
      Words: *A tractor helps on the farm.* Picture: a red tractor in a field. Fact: a tractor helps on the farm.|the words
      Words: *Giraffes eat leaves.* Picture: a giraffe with brown spots by a tall tree. Fact: the giraffe has brown spots.|the picture
      `,
      sources,
      (right, shown, entry) => [
        `From **${right}**. ${entry.why[0]}\n\n**Check.** Read the words of *${shown.split(" Picture")[0]}* once more: ${right === "the words" ? "the fact is there in the sentence." : "the fact is not in the sentence, so it must come from what the picture shows."}`,
        `来自**${entry.zh}**。${entry.why[1]}\n\n**检验。** 再读一遍文字：${right === "the words" ? "句子里正写着这个事实。" : "句子里没有这个事实，所以它一定来自图片。"}`,
      ],
    ),
  ],
});

const reasons = topic("reading", {
  id: "reasons-an-author-gives",
  title: ["The Reasons an Author Gives", "作者给出的理由"],
  summary: ["Find the reason an author gives for a point in a text of facts.", "在知识短文里找出作者为一个观点给出的理由。"],
  intro: [
    "Grandpa Wei reads Mia a page: *Cats make good pets. They are clean, and they like to cuddle.* *Why does the book say cats are good pets?* Mia asks. Grandpa Wei points to the second sentence: those are the author's **reasons**.",
    "魏爷爷给米娅读了一页：*Cats make good pets. They are clean, and they like to cuddle.* 米娅问：*书上为什么说猫是好宠物？* 魏爷爷指着第二句：那就是作者给出的**理由**。",
  ],
  after: ["finding-facts-in-a-text"],
  xp: 10,
  points: [
    choose(
      "the-reason-for-the-point",
      ["The Reason for the Point", "观点的理由"],
      [
        "The **point** is what the author wants you to think, such as *Bikes are good for you.* A **reason** tells **why**: *Riding makes your legs strong.* Ask *why does the author say that?* and find the sentence that answers.\n\n> **Watch out.** A sentence about the same topic is not a reason unless it tells why the point is true.",
        "**观点**是作者想让你相信的东西，比如 *Bikes are good for you.* **理由**说明**为什么**：*Riding makes your legs strong.* 问一问*作者为什么这么说？* 再找出回答它的那句话。\n\n> **注意。** 和话题有关的句子不一定是理由，要看它是否说明了观点为什么成立。",
      ],
      ["Which sentence gives a reason for the author's point?", "哪句话是作者观点的理由？"],
      `
      Point: Bikes are good for you.|Riding a bike makes your legs strong.|Some bikes are red.|My bike is in the garage.
      Point: Everyone should wash their hands.|Washing gets rid of germs that make you sick.|Soap comes in many colors.|The sink is in the bathroom.
      Point: Dogs make good helpers.|Dogs can lead people who cannot see.|Dogs have four legs.|My dog is named Rex.
      Point: We should plant more trees.|Trees give us shade and clean air.|Trees can be tall.|There is a tree by my house.
      Point: Breakfast is an important meal.|It gives you energy for the morning.|Some people eat eggs.|Breakfast is at eight.
      Point: Libraries are great places.|You can read lots of books for free.|Libraries have doors.|The library is on Main Street.
      Point: It is good to wear a helmet.|A helmet keeps your head safe if you fall.|Helmets come in many sizes.|My helmet is blue.
      Point: Bees are important.|Bees help flowers and fruit grow.|Bees are yellow and black.|A bee flew by me.
      Point: Kids should get lots of sleep.|Sleep helps your body grow and rest.|Beds can be soft.|I sleep in a bunk bed.
      Point: Recycling is a good idea.|It means less trash goes into the ground.|Cans are made of metal.|The bin is green.
      Point: Walking to school is good.|Walking keeps your body strong.|School starts at nine.|My shoes are new.
      Point: Water is the best drink.|Your body needs water to work well.|Water is in the sea.|My cup is full.
      Point: Reading every day helps you.|You learn new words when you read.|Books have pages.|I read in bed.
      Point: Gardens are good for kids.|Kids learn how food grows in a garden.|Gardens have dirt.|Our garden has a gate.
      Point: Children should eat fruit.|Fruit has things that help your body grow.|Apples can be red or green.|The fruit is on the table.
      Point: Trees help us.|Trees give us shade on hot days.|Some trees are very tall.|There is a tree in my yard.
      Point: We should sleep enough.|Sleep helps your body rest and grow.|My bed has a blue blanket.|Some people sleep with a teddy bear.
      Point: Wearing a helmet is smart.|A helmet keeps your head safe if you fall.|Helmets come in many colors.|My helmet has a sticker.
      Point: Cats make good pets.|Cats are easy to care for.|Cats have whiskers.|My cat sleeps on the chair.
      Point: Walking to school is a good idea.|Walking keeps your body strong.|Some schools have a red door.|My school is near a shop.
      Point: We should turn off the lights.|Turning them off saves energy.|Lights can be bright.|The lamp is in my room.
      `,
      (right, shown) => [
        `**${right}**\n\n**Check.** Put *because* between them: *${shown.replace("Point: ", "").replace(/\.$/u, "")} because ${right.charAt(0).toLowerCase()}${right.slice(1)}* It makes sense, so it is a reason.`,
        `**${right}**\n\n**检验。** 在两句之间加上 *because*，读起来说得通，所以这是理由。`,
      ],
      [
        [
          "*{wrong}* is about the same topic, but it does not tell why the point is true.",
          "*{wrong}* 说的是同一个话题，但没有说明观点为什么成立。",
        ],
        [
          "*{wrong}* is just a detail about one person or place; it does not support the point.",
          "*{wrong}* 只是关于某个人或地方的细节，不能支持观点。",
        ],
      ],
    ),
  ],
});

const twoTexts = topic("reading", {
  id: "two-texts-same-or-different",
  title: ["Two Texts on One Topic", "同一话题的两篇短文"],
  summary: [
    "Read two short texts about one topic and tell what they both say or what only one says.",
    "读同一话题的两篇短文，说出它们都说了什么，或者只有一篇说了什么。",
  ],
  intro: [
    "Leo reads two pages about sharks. One says: *Sharks have many teeth. They swim fast.* The other says: *Sharks have many teeth. Some sharks are as small as your hand.* Both pages tell about **teeth**, but only the second tells that some sharks are **small**.",
    "利奥读了两页讲鲨鱼的短文。一页说：*Sharks have many teeth. They swim fast.* 另一页说：*Sharks have many teeth. Some sharks are as small as your hand.* 两页都讲到了**牙齿**，但只有第二页说有些鲨鱼很**小**。",
  ],
  after: ["finding-facts-in-a-text"],
  xp: 10,
  points: [
    choose(
      "what-both-say",
      ["What Both Say", "两篇都说了什么"],
      [
        "Read Text A and find its facts. Then read Text B and find its facts. A fact that is in **both** is the same; a fact that is in only one is different. *Owls hunt at night* in A and B is the same.\n\n> **Watch out.** Before you say both texts tell a fact, find it in A and then find it again in B.",
        "读短文 A，找出它的事实；再读短文 B，找出它的事实。**两篇都有**的事实是相同的；只有一篇有的事实是不同的。A 和 B 都说 *Owls hunt at night*，这就是相同的。\n\n> **注意。** 说两篇都讲了某个事实之前，先在 A 里找到它，再在 B 里找到它。",
      ],
      ["Which fact do both texts tell?", "哪个事实两篇短文都讲了？"],
      `
      A: Sharks have many teeth. They swim fast. B: Sharks have many teeth. Some sharks are very small.|Sharks have many teeth.|Sharks swim fast.|Some sharks are very small.
      A: Owls hunt at night. They have big eyes. B: Owls hunt at night. They eat mice.|Owls hunt at night.|Owls have big eyes.|Owls eat mice.
      A: Bees live in hives. They make honey. B: Bees make honey. They can sting.|Bees make honey.|Bees live in hives.|Bees can sting.
      A: Frogs start as tadpoles. Frogs can jump. B: Frogs eat bugs. Frogs start as tadpoles.|Frogs start as tadpoles.|Frogs can jump.|Frogs eat bugs.
      A: Snow is cold. Snow is made of ice. B: Snow is made of ice. You can make a snowman.|Snow is made of ice.|Snow is cold.|You can make a snowman.
      A: Cows give milk. Cows eat grass. B: Cows eat grass. Cows live on farms.|Cows eat grass.|Cows give milk.|Cows live on farms.
      A: The moon goes around the Earth. It has no light of its own. B: The moon has no light of its own. People have walked on it.|The moon has no light of its own.|The moon goes around the Earth.|People have walked on the moon.
      A: Penguins cannot fly. They swim well. B: Penguins swim well. They live where it is cold.|Penguins swim well.|Penguins cannot fly.|Penguins live where it is cold.
      A: Trees have roots. Trees make seeds. B: Trees make seeds. Some trees lose their leaves.|Trees make seeds.|Trees have roots.|Some trees lose their leaves.
      A: Elephants are very big. They have trunks. B: Elephants have trunks. They like water.|Elephants have trunks.|Elephants are very big.|Elephants like water.
      A: Ants live in groups. Ants are strong. B: Ants are strong. Ants dig tunnels.|Ants are strong.|Ants live in groups.|Ants dig tunnels.
      A: Rain falls from clouds. Rain helps plants. B: Rain helps plants. Too much rain can flood a street.|Rain helps plants.|Rain falls from clouds.|Too much rain can flood a street.
      A: Teeth help us chew. We have baby teeth first. B: We have baby teeth first. Brushing keeps teeth clean.|We have baby teeth first.|Teeth help us chew.|Brushing keeps teeth clean.
      A: Butterflies have wings. They drink from flowers. B: Butterflies drink from flowers. They start as caterpillars.|Butterflies drink from flowers.|Butterflies have wings.|Butterflies start as caterpillars.
      A: Frogs can jump far. They lay eggs in water. B: Frogs lay eggs in water. Some frogs are green.|Frogs lay eggs in water.|Frogs can jump far.|Some frogs are green.
      A: Cows eat grass. They give milk. B: Cows give milk. They live on farms.|Cows give milk.|Cows eat grass.|Cows live on farms.
      A: Ants live in groups. They carry food. B: Ants carry food. They are very strong for their size.|Ants carry food.|Ants live in groups.|Ants are very strong for their size.
      A: Snakes have no legs. They smell with their tongues. B: Snakes smell with their tongues. Some snakes are very long.|Snakes smell with their tongues.|Snakes have no legs.|Some snakes are very long.
      A: Rain comes from clouds. It helps plants grow. B: Rain helps plants grow. It fills rivers.|Rain helps plants grow.|Rain comes from clouds.|Rain fills rivers.
      A: Whales live in the sea. They breathe air. B: Whales breathe air. They sing songs.|Whales breathe air.|Whales live in the sea.|Whales sing songs.
      A: Apples grow on trees. They can be red. B: Apples can be red. People make pies with them.|Apples can be red.|Apples grow on trees.|People make pies with apples.
      `,
      (right) => [
        `Both texts say: **${right}**\n\n**Check.** Find *${right.replace(/\.$/u, "")}* in Text A, then find it again in Text B. It is in both, while each other fact is in only one text.`,
        `两篇短文都说：**${right}**\n\n**检验。** 在短文 A 里找到这句话，再在短文 B 里找到它。它两篇都有，而其他事实只出现在一篇里。`,
      ],
      [
        ["*{wrong}* is only in Text A; Text B does not say it.", "*{wrong}* 只在短文 A 里，短文 B 没有说。"],
        ["*{wrong}* is only in Text B; Text A does not say it.", "*{wrong}* 只在短文 B 里，短文 A 没有说。"],
      ],
    ),
  ],
});

/** readingStandards1 are the grade 1 topics of reading stories and texts of facts that CCSS asks beyond the first ones. */
export const readingStandards1: readonly TopicDef[] = [
  centralMessage,
  feelingsAndSenses,
  whoTells,
  twoCharacters,
  connected,
  contents,
  picturesOrWords,
  reasons,
  twoTexts,
];
