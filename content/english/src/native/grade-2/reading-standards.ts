// Grade 2: the reading of stories, poems and texts of facts that CCSS asks of grade 2 beyond the first ones: the sounds
// that give a poem its rhythm, characters who see the same thing differently; and in texts of facts, what each
// paragraph is about, why the author wrote the text, what a diagram shows, and which reason supports which point.

import type { TopicDef } from "@ga/content";
import { choose, type Label, label, topic } from "../grade-6/kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

const sounds: Readonly<Record<string, Label>> = {
  "rhyming words": L(
    "押韵的词",
    "The lines end with words that sound alike at the end.",
    "几行的末尾是结尾读音相同的词。",
    "The last words of the lines do not sound alike at the end.",
    "几行末尾的词结尾读音并不相同。",
  ),
  "words that start with the same sound": L(
    "开头读音相同的词",
    "Most words in the line begin with the same sound.",
    "这一行的大多数词开头读音相同。",
    "The words do not begin with one sound again and again.",
    "这些词并不是一个接一个用同一个音开头。",
  ),
  "a line that repeats": L(
    "重复的一行",
    "The same whole line comes back, like a chorus.",
    "整整一行又出现了一次，像歌里的副歌。",
    "No whole line comes back a second time.",
    "没有哪一整行出现第二次。",
  ),
};

const soundAndRhythm = topic("reading", {
  id: "sound-and-rhythm-in-poems",
  title: ["Sound and Rhythm in Poems", "诗歌的声音和节奏"],
  summary: [
    "Hear how rhymes, words that start with the same sound, and lines that repeat give a poem its beat.",
    "听出押韵、开头读音相同的词和重复的诗行怎样给诗带来节奏。",
  ],
  intro: [
    "Amara reads a poem aloud and starts to tap her foot: *Five funny frogs flip in the fog.* Every word starts with the same **f** sound, and it bounces like a drum. Poets use sounds like this, along with **rhymes** and **lines that repeat**, so a poem is fun to say and easy to remember.",
    "阿玛拉大声读一首诗，脚不由得打起拍子：*Five funny frogs flip in the fog.* 每个词都以同一个 **f** 音开头，像鼓点一样跳动。诗人用这样的声音，再加上**押韵**和**重复的诗行**，让诗读起来有趣、容易记住。",
  ],
  after: ["rhyming-words"],
  xp: 10,
  points: [
    label(
      "what-makes-the-beat",
      ["What Makes the Beat", "是什么带来节奏"],
      [
        "Read the lines aloud and listen. If the ends of the lines sound alike (*hat*, *mat*), they **rhyme**. If word after word begins with one sound (*big brown bears*), the words **start with the same sound**. If a whole line comes back again, it is **a line that repeats**. The lines of a poem are split here by **/**.\n\n> **Watch out.** Look at the ends of lines for rhymes and the starts of words for the same sound; a line that comes back word for word is a repeat, not a rhyme.",
        "把诗句读出来听一听。如果几行末尾的读音相同（*hat*、*mat*），它们就**押韵**。如果一个接一个的词都用同一个音开头（*big brown bears*），这些词就是**开头读音相同的词**。如果整整一行又出现了，那就是**重复的一行**。这里用 **/** 隔开诗的每一行。\n\n> **注意。** 押韵看每行的末尾，开头读音相同看每个词的开头；一字不差又出现的一行是重复，不是押韵。",
      ],
      ["What gives these lines their sound?", "这几行诗的声音来自什么？"],
      `
      The cat sat down upon the mat. / It wore a tiny purple hat.|rhyming words
      I saw a bee up in a tree. / It hummed a song just for me.|rhyming words
      The rain came down upon the town. / It made the river big and brown.|rhyming words
      My kite went up so very high. / It danced and floated in the sky.|rhyming words
      The bug was snug inside the rug. / It gave its friend a little hug.|rhyming words
      The snow is white and falling light. / It covers every tree tonight.|rhyming words
      Silly Sally sells seven seashells.|words that start with the same sound
      Big brown bears bounce blue balls.|words that start with the same sound
      Five funny frogs flip in the fog.|words that start with the same sound
      Ten tiny turtles take a trip.|words that start with the same sound
      Pink pigs play in purple puddles.|words that start with the same sound
      Many mice munch on muffins.|words that start with the same sound
      Hop, little rabbit, hop. / Find the carrots in the field. / Hop, little rabbit, hop.|a line that repeats
      Swing high, swing low. / The wind is in my hair. / Swing high, swing low.|a line that repeats
      Tick, tock, goes the clock. / Time to get up for school. / Tick, tock, goes the clock.|a line that repeats
      Clap your hands with me. / Then we stamp our feet. / Clap your hands with me.|a line that repeats
      Up the hill we go. / We carry a basket of lunch. / Up the hill we go.|a line that repeats
      Sleep, little one, sleep. / The stars are out tonight. / Sleep, little one, sleep.|a line that repeats
      The fish could wish for a dish. / It swam away with a swish.|rhyming words
      Lucky Luke likes lemon lollipops.|words that start with the same sound
      Row the boat, row. / The river is long and wide. / Row the boat, row.|a line that repeats
      `,
      sounds,
      (right, shown, entry) => [
        `The sound comes from **${right}**. ${entry.why[0]}\n\n**Check.** Say *${shown}* aloud and listen: ${right === "rhyming words" ? "the last words of the lines end the same way." : right === "a line that repeats" ? "the first line comes back word for word at the end." : "almost every word begins with the same sound."}`,
        `声音来自**${entry.zh}**。${entry.why[1]}\n\n**检验。** 大声读 *${shown}*，听一听：${right === "rhyming words" ? "几行最后的词结尾读音一样。" : right === "a line that repeats" ? "第一行在最后一字不差地又出现了。" : "几乎每个词都用同一个音开头。"}`,
      ],
    ),
  ],
});

const differently = topic("reading", {
  id: "characters-see-it-differently",
  title: ["Characters See It Differently", "人物看法不同"],
  summary: [
    "Tell how two characters think or feel differently about the same thing, and read each one's words in their own voice.",
    "说出两个人物对同一件事的想法或感受有什么不同，并用各自的语气读出他们的话。",
  ],
  intro: [
    "Leo and Mia look at the same big wave. Leo shouts, *Let's jump in!* Mia steps back: *It's too big for me.* The wave is the same, but they **see it differently**. When you read their words aloud, Leo's voice is loud and happy, and Mia's is quiet and worried.",
    "利奥和米娅看着同一个大浪。利奥喊：*Let's jump in!* 米娅却往后退：*It's too big for me.* 浪是同一个，他们的**看法却不同**。大声读他们的话时，利奥的声音响亮又开心，米娅的声音轻轻的、有点担心。",
  ],
  after: ["how-characters-feel", "who-is-telling-the-story"],
  xp: 10,
  points: [
    choose(
      "each-ones-view",
      ["Each One's View", "每个人的看法"],
      [
        'When two characters meet the same thing, each may think or feel something different. Read what **each** one says and does. In *Ben grinned at the snow. "Let\'s sled!" Kim shivered. "I want to stay inside."*, Ben is excited about the snow, while Kim does not want to go out in it.\n\n> **Watch out.** The question asks about one character; the other character\'s feeling is in the story too, so check whose words you are reading.',
        '两个人物遇到同一件事时，想法或感受可能不同。分别读**每个人**说了什么、做了什么。在 *Ben grinned at the snow. "Let\'s sled!" Kim shivered. "I want to stay inside."* 里，本看到雪很兴奋，金却不想出门。\n\n> **注意。** 问题问的是其中一个人物；另一个人物的感受也写在故事里，所以要看清你读的是谁的话。',
      ],
      ["Read the story and answer the question at the end.", "读故事，回答最后的问题。"],
      `
      At the beach, Leo shouted, "The waves are huge! Let's jump in!" Mia stepped back. "They are too big for me." How does Mia feel about the waves?|They are too big and scary for her.|They are fun to jump in.|She is hungry for lunch.
      Ben grinned at the snow. "Let's go sledding!" Kim shivered. "It's too cold. I want to stay inside." How does Ben feel about the snow?|He is excited to play in it.|It is too cold to go out.|He wants to read a book.
      Zoe held up the new puppy. "Isn't he cute?" Her brother Sam frowned. "He chewed my shoe!" How does Sam feel about the puppy?|He is upset with it.|He thinks it is cute.|He is scared of cats.
      The class had a spelling test. Amara smiled. "I love spelling!" Max put his head down. "Spelling is so hard." How does Max feel about spelling?|He finds it hard.|He loves it.|He is excited about recess.
      Mom said, "We are moving to a new town." Lily cheered. "A new house!" Leo cried. "I will miss my friends." How does Lily feel about moving?|She is happy about it.|She will miss her friends.|She is tired.
      The fox looked at the grapes. "Those look sweet," he said. The crow on the vine laughed. "They are sour! I already tried one." What does the crow think of the grapes?|They are sour.|They look sweet.|They are too high.
      At the zoo, Ben ran to the snakes. "Cool!" Gran stayed far back. "I do not like snakes one bit." How does Gran feel about the snakes?|She does not like them.|She thinks they are cool.|She wants to feed them.
      Thunder boomed. The puppy hid under the bed. Grandpa Wei sat by the window. "I like to watch the storm," he said. How does Grandpa Wei feel about the storm?|He enjoys watching it.|He is scared and hides.|He is sleepy.
      "Broccoli again?" groaned Pam. Her sister Mia took a big bite. "Yum, my favorite!" How does Mia feel about broccoli?|She loves it.|She is tired of it.|She wants pizza.
      The team lost the game. Sam kicked the dirt. "We stink." Coach smiled. "We learned a lot today." How does Coach feel about the game?|He thinks the team learned a lot.|He thinks the team is bad.|He is late for dinner.
      A spider was in the bath. Kim screamed. Her dad picked it up gently. "It is just a little helper. It eats bugs." How does Dad feel about the spider?|He thinks it is a helpful animal.|He is scared of it.|He wants a bath.
      The bus was late. Leo stomped. "Now I will miss art!" Zoe sat on the bench. "Good, more time to finish my book." How does Zoe feel about the late bus?|She is glad to have time to read.|She is angry about missing art.|She wants to walk home.
      The wolf looked at the brick house. "This will be easy to blow down," he said. The third pig smiled inside. "My house is strong and safe." What does the third pig think of the house?|It is strong and safe.|It will be easy to blow down.|It needs a new door.
      The play was tonight. Amara hopped up and down. "I can't wait to be on the stage!" Max hid behind the curtain. "What if I forget my lines?" How does Max feel about the play?|He is worried he will forget his lines.|He can't wait to be on the stage.|He wants to go home to eat.
      The class got a new fish. Ben pressed his nose to the tank. "It is so pretty!" Kim wrinkled her nose. "Fish are boring. They just swim." How does Kim feel about the fish?|She thinks it is boring.|She thinks it is pretty.|She is scared of the tank.
      It was Sam's turn to sing alone. He shook. "Everyone will look at me!" Mia whispered, "You sound great when you practice." How does Sam feel about singing alone?|He is nervous.|He is sure he will sound great.|He is bored.
      Dad held up a map. "Let's hike to the top today!" Leo flopped on the couch. "My legs are still tired from yesterday." How does Leo feel about the hike?|He is too tired to go.|He is excited to go.|He wants to read the map.
      The pond froze over. Amara spun on her skates. "This is the best day!" Her little brother held the wall. "I keep falling down." How does her brother feel about skating?|He finds it hard.|He thinks it is the best.|He wants to swim.
      The new teacher said, "No homework this week!" The class cheered. Lily frowned. "But I like homework. It helps me practice." How does Lily feel about homework?|She likes it.|She is glad to have none.|She wants recess.
      The bear sniffed the honey. "Mmm, a treat!" The bees buzzed around the hive. "Go away! That honey is ours!" How do the bees feel about the bear?|They want it to go away.|They think it deserves a treat.|They are sleepy.
      Rain fell all day. Pam stared out the window. "Now we can't go to the park." Her mom smiled. "The garden needed this rain." How does Mom feel about the rain?|She is glad the garden gets water.|She is sad they can't go out.|She is cold.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Find the character the question names in *${shown.replace(/ (How|What) [^?]*\?$/u, "")}*, and read only that character's words and actions: they show this view, while the other character sees it the other way.`,
        `${right}\n\n**检验。** 在故事里找到问题问的那个人物，只读这个人物说的话和做的事：它们表现的正是这种看法，而另一个人物的看法正好相反。`,
      ],
      [
        [
          "*{wrong}* is how the other character sees it, not the one the question asks about.",
          "*{wrong}* 是另一个人物的看法，不是问题问的那个人物的。",
        ],
        ["*{wrong}* is not in the story; no one says or shows it.", "*{wrong}* 故事里没有写；没有人说过或表现出来。"],
      ],
    ),
  ],
});

const focus = topic("reading", {
  id: "the-focus-of-each-paragraph",
  title: ["What Each Paragraph Is About", "每段讲什么"],
  summary: [
    "Tell the main topic of a text of facts and what each of its paragraphs is mostly about.",
    "说出一篇讲事实的短文的主题，以及其中每段主要讲什么。",
  ],
  intro: [
    "Zoe reads a page about frogs. The first paragraph tells **where frogs live**. The second tells **what frogs eat**. The whole text is about frogs, but each paragraph has its own **focus**, one part of the topic. Knowing the focus helps you find a fact fast.",
    "佐伊读了一页讲青蛙的短文。第一段讲**青蛙住在哪里**，第二段讲**青蛙吃什么**。整篇都讲青蛙，但每段都有自己的**重点**，也就是话题的一部分。知道每段的重点，能帮你很快找到要找的事实。",
  ],
  after: ["the-main-topic-of-a-text"],
  xp: 10,
  points: [
    choose(
      "the-second-paragraph",
      ["The Second Paragraph", "第二段"],
      [
        "Each paragraph of a text of facts is about one part of the topic. To find what a paragraph is **mostly about**, ask what all of its sentences tell about together. If every sentence in Paragraph 2 tells about food, its focus is **what the animal eats**.\n\n> **Watch out.** One fact from the paragraph is too small to be its focus; the focus covers every sentence in it.",
        "讲事实的短文里，每段讲话题的一部分。要找出一段**主要讲什么**，就问问这一段的所有句子合起来讲了什么。如果第 2 段每句都讲食物，它的重点就是**这种动物吃什么**。\n\n> **注意。** 段里的某一个事实太小，不能算这段的重点；重点要能概括这段的每一句话。",
      ],
      ["What is Paragraph 2 mostly about?", "第 2 段主要讲什么？"],
      `
      (1) Frogs live near ponds and streams. Some live in trees. (2) Frogs eat bugs. They catch flies with long, sticky tongues.|what frogs eat|where frogs live|sticky tongues
      (1) Bees live in hives. Thousands of bees share one hive. (2) Bees make honey. They drink nectar from flowers and turn it into honey.|how bees make honey|where bees live|flowers
      (1) Owls have big eyes that help them see at night. (2) Owls hunt mice and bugs. They swoop down without a sound.|how owls hunt|owls' big eyes|mice
      (1) A tree has roots under the ground. The roots drink water. (2) In fall, many trees lose their leaves. The leaves turn red, gold and brown.|what trees do in fall|tree roots|the color red
      (1) Firefighters work at a fire station. They sleep there on some nights. (2) Firefighters use tools to put out fires. They have hoses, ladders and axes.|the tools firefighters use|where firefighters work|ladders
      (1) Penguins are birds, but they cannot fly. (2) Penguins swim very well. They use their wings like flippers to go fast.|how penguins swim|that penguins cannot fly|flippers
      (1) Butterflies start as eggs on a leaf. A caterpillar hatches out. (2) A grown butterfly drinks nectar. It flies from flower to flower to find food.|what grown butterflies eat|how butterflies start|leaves
      (1) The moon goes around Earth. (2) The moon seems to change shape. Sometimes it looks round, and sometimes it looks like a thin smile.|how the moon seems to change shape|that the moon goes around Earth|a smile
      (1) Dogs come in many sizes. Some are tiny, and some are huge. (2) Dogs need care. They need food, water, walks and love every day.|the care dogs need|the sizes of dogs|walks
      (1) Rain falls from clouds. (2) Rain helps living things. Plants drink it, and animals drink from the puddles and rivers it fills.|how rain helps living things|where rain comes from|puddles
      (1) Long ago, people wrote letters with feather pens. (2) Today people send notes on phones and computers. A message can reach a friend in a second.|how people send notes today|how people wrote long ago|computers
      (1) Spiders have eight legs. (2) Many spiders spin webs. They use the sticky silk to catch insects to eat.|how spiders use webs|how many legs spiders have|insects
      (1) Desert days are hot and dry. (2) Camels can live in the desert. They can go a long time without water.|how camels live in the desert|desert weather|water
      (1) Teeth help us bite and chew. (2) To keep teeth healthy, brush them twice a day and visit the dentist.|how to keep teeth healthy|what teeth do|the dentist
      (1) Turtles have hard shells on their backs. (2) Turtles lay eggs in the sand. The babies hatch and crawl to the water.|how baby turtles are born|turtles' shells|sand
      (1) Horses are big and strong. (2) Horses eat grass and hay. They also like apples and carrots as treats.|what horses eat|how big horses are|carrots
      (1) Snow forms in cold clouds. (2) People have fun in the snow. They build snowmen, ride sleds and throw snowballs.|what people do in the snow|how snow forms|sleds
      (1) Ducks have feet like paddles. (2) Ducks keep dry in the water. Their feathers have oil that makes water roll off.|how ducks stay dry|ducks' feet|oil
      (1) Doctors help sick people. (2) To become a doctor, a person studies for many years at school.|how people become doctors|what doctors do|school
      (1) The sun is a star. (2) The sun gives Earth light and heat. Without it, nothing could grow.|what the sun gives Earth|that the sun is a star|plants
      `,
      (right) => [
        `Paragraph 2 is mostly about **${right}**.\n\n**Check.** Read each sentence of Paragraph 2 and ask what it tells about: every one of them is about ${right}, while Paragraph 1 is about something else.`,
        `第 2 段主要讲 **${right}**。\n\n**检验。** 读第 2 段的每一句，问问它讲的是什么：每一句都和 ${right} 有关，而第 1 段讲的是别的内容。`,
      ],
      [
        ["*{wrong}* is the focus of Paragraph 1, not Paragraph 2.", "*{wrong}* 是第 1 段的重点，不是第 2 段的。"],
        [
          "*{wrong}* is one small thing in Paragraph 2, not what all of its sentences tell about.",
          "*{wrong}* 只是第 2 段里的一个小细节，不能概括这段所有的句子。",
        ],
      ],
    ),
  ],
});

const purpose = topic("reading", {
  id: "why-the-author-wrote-it",
  title: ["Why the Author Wrote It", "作者为什么写它"],
  summary: [
    "Tell the main purpose of a text: what the author wants to answer, explain or describe.",
    "说出一篇短文的主要目的：作者想回答、解释或描述什么。",
  ],
  intro: [
    "Ben finds a page titled *How Do Birds Fly?* Every sentence tells about wings, feathers and air. Ben says, *The author wrote this to **explain** how birds fly.* Authors write for a **purpose**: to answer a question, to explain how something works or how to do it, or to describe what something is like.",
    "本找到一页短文，标题是 *How Do Birds Fly?* 每一句都在讲翅膀、羽毛和空气。本说：*作者写这篇是为了**解释**鸟怎样飞。* 作者写作都有**目的**：回答一个问题，解释某样东西怎样运作或某件事怎样做，或者描述某样东西是什么样子。",
  ],
  after: ["the-main-topic-of-a-text"],
  xp: 10,
  points: [
    choose(
      "the-authors-purpose",
      ["The Author's Purpose", "作者的目的"],
      [
        "Ask what the whole text does. Does it **answer a question**, such as *Why do leaves fall?* Does it **explain** how to do something or how something works? Does it **describe** what something is like? The title and the first sentence often tell you.\n\n> **Watch out.** A purpose covers the whole text; telling one fact from it, such as *seeds are small*, is not why the author wrote it.",
        "问问整篇短文在做什么。它是在**回答一个问题**，比如 *Why do leaves fall?* 吗？是在**解释**怎样做一件事、某样东西怎样运作吗？还是在**描述**某样东西是什么样子？标题和第一句常常会告诉你。\n\n> **注意。** 目的要概括整篇短文；说出其中一个事实，比如*种子很小*，不是作者写它的原因。",
      ],
      ["Why did the author most likely write this?", "作者最可能为什么写这篇短文？"],
      `
      How a Seed Grows: A seed needs water and warm soil. First a root grows down. Then a shoot pushes up. Soon leaves open in the sun.|to explain how a seed grows into a plant|to tell that seeds are small|to tell a funny story about a seed
      Why Do Leaves Change Color? In fall, days get shorter. Trees stop making green food in their leaves, so the green fades. Then the red and gold show.|to answer why leaves change color in fall|to tell that days are short|to teach you to rake leaves
      How to Wash a Dog: Fill a tub with warm water. Wet the dog. Rub in dog soap. Rinse well and dry the dog with a towel.|to explain how to wash a dog|to tell that towels are soft|to describe a dog show
      The Desert at Night: The sand is cool. Stars fill the dark sky. Owls call, and foxes come out to hunt.|to describe what the desert is like at night|to tell that sand is cool|to explain how to camp in the desert
      Why Do We Need Sleep? Sleep gives the body time to rest and grow. It helps the brain remember what we learned. Kids need about ten hours.|to answer why people need sleep|to tell that kids sleep in beds|to tell a bedtime story
      How a Bike Works: When you push the pedals, they turn a chain. The chain turns the back wheel, and the bike rolls forward.|to explain how a bike moves|to tell that bikes have wheels|to tell where to buy a bike
      A Coral Reef: A reef is full of color. Orange fish dart past pink coral. Sea turtles glide by, and crabs hide in holes.|to describe what a coral reef is like|to tell that crabs hide|to explain how to swim
      How Do Bats Find Food in the Dark? Bats make tiny squeaks. The sound bounces off bugs and comes back. Bats follow the sound to their food.|to answer how bats find food in the dark|to tell that bats squeak|to tell a scary story about bats
      How to Make a Paper Hat: Fold a sheet of paper in half. Fold the top corners down. Fold up the bottom edges. Open it and put it on.|to explain how to make a paper hat|to tell that paper can fold|to describe a hat shop
      Our Town Market: On Saturday the market is busy. Tables hold red apples and fresh bread. People talk and laugh, and music plays.|to describe what the town market is like|to tell that apples are red|to explain how to bake bread
      Why Is the Sea Salty? Rivers carry tiny bits of salt from rocks into the sea. The sun dries up some sea water, but the salt stays behind.|to answer why the sea is salty|to tell that rocks are hard|to describe a day at the beach
      How Plants Drink: A plant's roots take water from the soil. The water moves up the stem to the leaves.|to explain how plants get water|to tell that stems are green|to tell a story about a garden
      The Ice Cave: The walls are bright blue. Water drips from long icicles. Every sound echoes in the cold air.|to describe what the ice cave is like|to tell that icicles drip|to explain how ice is made
      How to Plant a Tree: Dig a deep hole. Set the young tree in it. Fill the hole with soil and water the tree well.|to explain how to plant a tree|to tell that holes are deep|to describe a forest
      How to Brush a Dog's Teeth: Put a little dog toothpaste on a soft brush. Lift the dog's lip. Brush the teeth in small circles.|to explain how to brush a dog's teeth|to tell that dogs have lips|to tell a funny story about a dog
      Why Do Cats Purr? Cats purr when they feel safe and happy. Some cats also purr when they are hurt, to help calm themselves.|to answer why cats purr|to tell that cats are pets|to describe a cat show
      The Rain Forest at Dawn: Mist hangs in the tall trees. Monkeys call, and bright birds flash between the leaves.|to describe what the rain forest is like at dawn|to tell that monkeys call|to explain how to grow a tree
      How to Make Lemonade: Squeeze three lemons into a jug. Add water and a little sugar. Stir well and add ice.|to explain how to make lemonade|to tell that lemons are yellow|to describe a picnic
      Why Do We See Rainbows? When the sun shines through raindrops, the light splits into colors. That is why a rainbow often comes after rain.|to answer why we see rainbows|to tell that rain is wet|to tell a story about a rainbow
      The Snowy Farm: White snow covers the barn roof. Cows stand close together, and their breath makes little clouds.|to describe what the farm is like in snow|to tell that cows breathe|to explain how to milk a cow
      `,
      (right) => [
        `The author wrote it **${right}**.\n\n**Check.** Read the title and every sentence: together they ${right.startsWith("to answer") ? "answer the question in the title" : right.startsWith("to explain") ? "explain how it works or how to do it, step by step" : "describe what the place is like, with what you would see and hear"}, so that is the purpose of the whole text.`,
        `作者写它的目的是：**${right}**。\n\n**检验。** 读标题和每一句：它们合在一起${right.startsWith("to answer") ? "回答了标题里的问题" : right.startsWith("to explain") ? "一步步解释了它怎样运作或怎样做" : "描述了那个地方是什么样子，你会看到、听到什么"}，这就是整篇短文的目的。`,
      ],
      [
        [
          "*{wrong}* is only one small fact in the text, not why the whole text was written.",
          "*{wrong}* 只是短文里的一个小事实，不是写整篇短文的原因。",
        ],
        [
          "The text does not do that: *{wrong}* is not what any of its sentences are for.",
          "短文没有这样做：*{wrong}* 不是它任何一句话的用意。",
        ],
      ],
    ),
  ],
});

const diagram = topic("reading", {
  id: "reading-a-diagram",
  title: ["Reading a Diagram", "看图解"],
  summary: ["Use the labels of a diagram to understand a text and answer a question.", "用图解上的标注来理解短文、回答问题。"],
  intro: [
    "Mia's book about bikes has a picture with lines pointing to its parts: *seat*, *pedals*, *chain*, *brakes*. Each line has a **label** that names the part and tells what it does. A picture like this is a **diagram**, and it shows how something works in a way words alone cannot.",
    "米娅那本讲自行车的书里有一幅图，几条线指着车的各个部分：*seat*、*pedals*、*chain*、*brakes*。每条线都有一个**标注**，说出这个部分的名称和作用。这样的图叫**图解**，它能用文字单独做不到的方式，展示一样东西是怎样工作的。",
  ],
  after: ["pictures-or-words", "text-features"],
  xp: 10,
  points: [
    choose(
      "what-the-labels-tell",
      ["What the Labels Tell", "标注告诉我们什么"],
      [
        "A diagram names each part and often tells what it does. To answer a question, read **every** label and find the one whose words match the question. Here each diagram's labels are written out after its name: *Diagram of a plant: roots (take in water) ...*\n\n> **Watch out.** Every choice is a real part of the diagram; only the one whose label matches the question is right, so read what each label says, not just its name.",
        "图解会说出每个部分的名称，常常还说明它的作用。回答问题时，要读**每一个**标注，找到说明和问题对得上的那一个。这里把每幅图解的标注都写在图名后面：*Diagram of a plant: roots (take in water) ...*\n\n> **注意。** 每个选项都是图解里真有的部分；只有标注和问题对得上的才是对的，所以要读每个标注写了什么，而不只看名称。",
      ],
      ["Use the diagram's labels to answer the question at the end.", "用图解的标注回答最后的问题。"],
      `
      Diagram of a plant: roots (take in water from the soil); stem (holds the plant up); leaves (make food from sunlight); flower (makes seeds). Which part makes seeds?|flower|leaves|roots
      Diagram of a plant: roots (take in water from the soil); stem (holds the plant up); leaves (make food from sunlight); flower (makes seeds). Which part takes in water?|roots|stem|flower
      Diagram of a bike: seat (where you sit); pedals (your feet push them); chain (turns the back wheel); brakes (slow the bike down). Which part slows the bike down?|brakes|chain|pedals
      Diagram of a bike: seat (where you sit); pedals (your feet push them); chain (turns the back wheel); brakes (slow the bike down). Which part turns the back wheel?|chain|seat|brakes
      Diagram of a fish: gills (take air from the water); fins (help it steer); tail (pushes it forward); scales (protect its body). Which part helps a fish breathe?|gills|scales|fins
      Diagram of a fish: gills (take air from the water); fins (help it steer); tail (pushes it forward); scales (protect its body). Which part pushes the fish forward?|tail|gills|scales
      Diagram of a bird: beak (picks up food); wings (lift it into the air); feathers (keep it warm); claws (grip branches). Which part keeps a bird warm?|feathers|claws|beak
      Diagram of a bird: beak (picks up food); wings (lift it into the air); feathers (keep it warm); claws (grip branches). Which part helps a bird hold on to a branch?|claws|wings|feathers
      Diagram of a tooth: crown (the part you can see); root (holds the tooth in the gum); enamel (hard outer coat). Which part holds the tooth in place?|root|crown|enamel
      Diagram of an ant: head (has eyes and feelers); thorax (where the six legs join); abdomen (the large back part). Where do an ant's legs join its body?|thorax|abdomen|head
      Diagram of a house: roof (keeps rain out); walls (hold up the roof); windows (let light in); door (lets people in and out). Which part lets light in?|windows|door|walls
      Diagram of a volcano: crater (the opening at the top); magma (melted rock underground); lava (melted rock that flows out); ash (dust that rises into the sky). What is the melted rock that flows out called?|lava|magma|ash
      Diagram of a butterfly's life: egg (laid on a leaf); caterpillar (eats leaves and grows); chrysalis (a hard case where it changes); butterfly (flies and lays eggs). In which stage does it eat leaves and grow?|caterpillar|chrysalis|egg
      Diagram of the water cycle: evaporation (the sun warms water and it rises); clouds (tiny drops gather high up); rain (drops fall back down); river (carries water to the sea). What happens when the sun warms water?|evaporation|rain|clouds
      Diagram of a tooth: crown (the part you can see); root (holds the tooth in the gum); enamel (hard outer coat). Which part is the hard outer coat?|enamel|root|crown
      Diagram of an ant: head (has eyes and feelers); thorax (where the six legs join); abdomen (the large back part). Which part has the feelers?|head|thorax|abdomen
      Diagram of a house: roof (keeps rain out); walls (hold up the roof); windows (let light in); door (lets people in and out). Which part keeps rain out?|roof|windows|door
      Diagram of a volcano: crater (the opening at the top); magma (melted rock underground); lava (melted rock that flows out); ash (dust that rises into the sky). What is the opening at the top called?|crater|lava|magma
      Diagram of a butterfly's life: egg (laid on a leaf); caterpillar (eats leaves and grows); chrysalis (a hard case where it changes); butterfly (flies and lays eggs). In which stage is it inside a hard case?|chrysalis|egg|butterfly
      Diagram of the water cycle: evaporation (the sun warms water and it rises); clouds (tiny drops gather high up); rain (drops fall back down); river (carries water to the sea). What carries water to the sea?|river|clouds|evaporation
      `,
      (right, shown) => [
        `The answer is **${right}**.\n\n**Check.** Find **${right}** in *${shown.replace(/ [A-Z][^.;]*\?$/u, "")}* and read its label in brackets: it says just what the question asks.`,
        `答案是 **${right}**。\n\n**检验。** 在图解里找到 **${right}**，读它括号里的标注：说的正是问题问的内容。`,
      ],
      [
        [
          "*{wrong}* is a part of the diagram, but its label tells a different job.",
          "*{wrong}* 是图解里的一部分，但它的标注说的是另一个作用。",
        ],
        [
          "Read the label of *{wrong}* again: it does not match what the question asks.",
          "再读一遍 *{wrong}* 的标注：它和问题问的内容对不上。",
        ],
      ],
    ),
  ],
});

const supportingReasons = topic("reading", {
  id: "reasons-that-support-a-point",
  title: ["Reasons That Support a Point", "支持观点的理由"],
  summary: ["When a text makes two points, tell which reason supports which point.", "一篇短文提出两个观点时，说出哪个理由支持哪个观点。"],
  intro: [
    "Amara reads: *Bikes are good for you, because riding makes your legs strong. Bikes are good for the town too, because they do not make smoke.* The author makes **two points**, and each has **its own reason**. The reason about strong legs goes with *good for you*, not with *good for the town*.",
    "阿玛拉读到：*Bikes are good for you, because riding makes your legs strong. Bikes are good for the town too, because they do not make smoke.* 作者提出了**两个观点**，每个观点都有**自己的理由**。腿变结实这个理由属于 *good for you*，不属于 *good for the town*。",
  ],
  after: ["reasons-an-author-gives"],
  xp: 10,
  points: [
    choose(
      "which-reason-goes-with-it",
      ["Which Reason Goes with It", "哪个理由和它配对"],
      [
        "A **point** is what the author wants you to believe. A **reason** tells why. When a text has two points, match each reason to its point by asking: *Does this tell why **that** point is true?* In *Dogs are fun, because they play fetch. Dogs keep you safe, because they bark at strangers.*, barking supports **keeping you safe**.\n\n> **Watch out.** A reason can be true and still belong to the other point; ask whether it explains the very point named in the question.",
        "**观点**是作者希望你相信的事，**理由**说明为什么。一篇短文有两个观点时，要把每个理由和它的观点配对，问一问：*这能说明**那个**观点为什么对吗？* 在 *Dogs are fun, because they play fetch. Dogs keep you safe, because they bark at strangers.* 里，叫唤支持的是**保护你的安全**。\n\n> **注意。** 一个理由可能是真的，却属于另一个观点；要看它能不能说明问题里提到的那个观点。",
      ],
      ["Which reason supports the point named at the end?", "哪个理由支持最后提到的观点？"],
      `
      Bikes are good for you, because riding makes your legs strong. Bikes are good for the town too, because they do not make smoke. Point: bikes are good for the town.|They do not make smoke.|Riding makes your legs strong.|Bikes have two wheels.
      Dogs are fun, because they play fetch. Dogs keep you safe, because they bark at strangers. Point: dogs keep you safe.|They bark at strangers.|They play fetch.|Dogs have tails.
      Libraries help kids learn, because they have books on every topic. Libraries are good places to rest, because they are quiet. Point: libraries help kids learn.|They have books on every topic.|They are quiet.|Libraries open at nine.
      Trees give us clean air, because their leaves take in bad air. Trees keep us cool, because they make shade. Point: trees keep us cool.|They make shade.|Their leaves take in bad air.|Trees can be very old.
      Recess helps kids stay healthy, because they run and jump. Recess helps kids make friends, because they play games together. Point: recess helps kids make friends.|Kids play games together.|Kids run and jump.|Recess is after lunch.
      Gardens give us food, because we can grow beans and carrots. Gardens help bees, because flowers give them nectar. Point: gardens help bees.|Flowers give them nectar.|We can grow beans and carrots.|Gardens need rain.
      Walking to school is healthy, because it gets your body moving. Walking is good for the air, because it does not use gas. Point: walking is healthy.|It gets your body moving.|It does not use gas.|Some kids walk with friends.
      Reading at night helps you sleep, because it calms your mind. Reading also teaches new words, because books use words we do not say much. Point: reading teaches new words.|Books use words we do not say much.|It calms your mind.|Some books have pictures.
      Cats make good pets for small homes, because they do not need much room. Cats are easy to care for, because they clean themselves. Point: cats are easy to care for.|They clean themselves.|They do not need much room.|Cats like to nap.
      Swimming keeps you safe, because you know what to do in the water. Swimming makes you strong, because it works your arms and legs. Point: swimming keeps you safe.|You know what to do in the water.|It works your arms and legs.|Pools have lifeguards.
      Fruit is a good snack, because it gives you energy. Fruit is easy to pack, because apples and bananas need no box. Point: fruit is easy to pack.|Apples and bananas need no box.|It gives you energy.|Bananas are yellow.
      Kites are fun, because they dance in the wind. Kites teach us about weather, because they show which way the wind blows. Point: kites teach us about weather.|They show which way the wind blows.|They dance in the wind.|Kites have strings.
      Helping at home is fair, because everyone lives there. Helping at home teaches skills, because you learn to cook and clean. Point: helping at home teaches skills.|You learn to cook and clean.|Everyone lives there.|Homes have kitchens.
      Museums are fun, because you can touch some of the things. Museums teach history, because they keep old tools and clothes. Point: museums teach history.|They keep old tools and clothes.|You can touch some of the things.|Museums have gift shops.
      Music class is fun, because we sing songs. Music class helps us learn, because we count the beats. Point: music class helps us learn.|We count the beats.|We sing songs.|The music room has a piano.
      Snow days are fun, because we can build snowmen. Snow days are restful, because we sleep late. Point: snow days are restful.|We sleep late.|We can build snowmen.|Snow is white.
      Buses help the town, because many people ride in one. Buses are safe, because the drivers are trained. Point: buses are safe.|The drivers are trained.|Many people ride in one.|Buses are yellow.
      Board games are fun, because you can win. Board games teach you, because you count and plan. Point: board games teach you.|You count and plan.|You can win.|Games come in boxes.
      Rain is good for farms, because crops need water. Rain is good for rivers, because it fills them up. Point: rain is good for rivers.|It fills them up.|Crops need water.|Rain falls from clouds.
      Art helps kids share ideas, because they can draw what they think. Art is calming, because you can work slowly. Point: art is calming.|You can work slowly.|They can draw what they think.|Paint comes in jars.
      `,
      (right, shown) => [
        `The reason is: **${right}**\n\n**Check.** In *${shown.replace(/ Point: .*$/u, "")}*, find the sentence that names the point; the reason joined to it by *because* is **${right.replace(/\.$/u, "")}**.`,
        `理由是：**${right}**\n\n**检验。** 在短文里找到提到这个观点的句子；用 *because* 和它连在一起的理由正是 **${right.replace(/\.$/u, "")}**。`,
      ],
      [
        ["*{wrong}* is a reason, but it supports the other point in the text.", "*{wrong}* 是一个理由，但它支持的是短文里的另一个观点。"],
        ["*{wrong}* may be true, but it does not tell why the point is right.", "*{wrong}* 也许是真的，但它没有说明这个观点为什么对。"],
      ],
    ),
  ],
});

/** readingStandards2 are the grade 2 topics of reading poems, stories and texts of facts that CCSS asks beyond the first ones. */
export const readingStandards2: readonly TopicDef[] = [soundAndRhythm, differently, focus, purpose, diagram, supportingReasons];
