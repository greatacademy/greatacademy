// Grade 6: the reading and language that CCSS asks of grade 6 beyond the first topics of the course (docs/english-
// curriculum.md §16.6): how one scene, chapter or stanza fits the structure of the whole (RL.6.5); what hearing or
// watching a story gives that reading it does not (RL.6.7); what each medium shows of a topic (RI.6.7); standard and
// nonstandard English (L.6.1e); checking a guessed meaning in a dictionary (L.6.4c, L.6.4d); and the relationships of
// words that show what an unknown word means (L.6.5b).

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../grade-5/kit.ts";
import { choose, field, rows, topic } from "./kit.ts";

const sceneFits = topic("reading", {
  id: "how-a-scene-or-stanza-fits",
  title: ["How a Scene or Stanza Fits", "一场戏或一节诗怎样融入整体"],
  summary: [
    "Tell what one scene, chapter or stanza does for the whole work: sets it up, builds the conflict, turns it, or settles it.",
    "说出一场戏、一章或一节诗对整部作品起什么作用：铺垫、推进冲突、带来转折，还是收束。",
  ],
  intro: [
    "In a story about a girl who is afraid of the sea, one short scene shows her, at six, being knocked over by a wave. Cut that scene and her fear makes no sense. Every **scene**, **chapter** or **stanza** has a job in the **structure** of the whole: it sets up the characters and their problem, builds the conflict, turns it at the climax, or settles what happens after.",
    "在一个讲女孩怕海的故事里，有一场很短的戏写她六岁时被浪打倒。删掉这一场，她的害怕就说不通了。每一场**戏**、每一**章**或每一**节诗**在整体的**结构**里都有自己的任务：介绍人物和问题，推进冲突，在高潮处带来转折，或者交代之后的结局。",
  ],
  after: ["plot-and-conflict", "theme"],
  points: [
    choose(
      "the-job-of-the-part",
      ["The Job of the Part", "这一部分的任务"],
      [
        "To find what a part does, place it in the plot. A part near the start that shows who the characters are and what they want **sets up** the story. A part that adds a new obstacle or raises the stakes **builds the conflict**. The part where the character makes the big choice or the truth comes out **turns** the story at its climax. A part after that, showing how things end up, **settles** it. In a poem, a stanza can do the same: the last stanza often turns a picture into an idea.\n\n> **Watch out.** Say what the part does for the whole, not what happens in it: *she finds a key* is an event, *it gives her the way to solve the mystery* is its job.",
        "要找出一部分的作用，就把它放回情节里。开头附近交代人物是谁、想要什么的部分，是在**铺垫**。加进新障碍、让事情更要紧的部分，是在**推进冲突**。人物做出重大选择或真相揭开的部分，是高潮处的**转折**。在那之后交代事情结果的部分，是**收束**。诗也一样：最后一节常常把一幅画面转成一个道理。\n\n> **注意。** 要说这一部分为整体做了什么，而不是这一部分里发生了什么：*她找到一把钥匙* 是事件，*这给了她解开谜团的办法* 才是它的作用。",
      ],
      ["Read about the work, then choose what the marked part does in it.", "读对作品的介绍，选出标出的部分在其中起什么作用。"],
      `
      A novel follows Maya, who wants to win the town's bike race. MARKED CHAPTER: Chapter 1 shows Maya fixing an old bike in her garage and staring at the poster for the race. Later chapters show her training, crashing and racing.|It sets up the main character and what she wants.|It is the turning point where she makes her biggest choice.|It shows Maya fixing an old bike in her garage.
      A story follows Ken, who has lied to his best friend about breaking her phone. MARKED SCENE: Near the end, Ken knocks on her door and tells her the truth, knowing she may never forgive him. The last scene shows them weeks later, friends again.|It is the climax, where Ken makes the choice the story has built toward.|It introduces Ken and his problem at the start.|It describes Ken knocking on a door.
      A novel follows a family moving across a desert in a wagon. MARKED CHAPTER: In Chapter 6, their last water barrel cracks and leaks dry, with three days still to go. Before it, the trip was hard but steady.|It builds the conflict by adding a new danger.|It settles how the trip ends for the family.|It tells that a water barrel cracks.
      A story follows Lena, who is afraid to sing in front of people. MARKED SCENE: The last scene shows Lena, a year later, teaching a little girl to sing without being afraid.|It settles the story by showing how Lena has changed.|It builds the conflict by adding a new fear.|It shows Lena teaching a little girl to sing.
      A poem has three stanzas. The first two describe an old oak tree losing its leaves and then its branches in storms. MARKED STANZA: The third says that the oak still stands, and that people, too, can lose much and stay standing.|It turns the picture of the tree into the poem's idea about people.|It sets the scene by describing the tree for the first time.|It says that the oak still stands.
      A mystery follows a detective looking for a stolen painting. MARKED CHAPTER: In Chapter 2, the detective learns that the museum guard was asleep and that a window was left open. Later chapters follow these clues.|It builds the conflict by giving the first clues to follow.|It is the ending, where the thief is caught.|It says that a window was left open.
      A story follows twins who argue about who should keep their grandfather's watch. MARKED SCENE: A flashback in the middle shows their grandfather giving each twin half of a broken watch years before and saying they must fix it together.|It reveals the past that explains what the watch means and how the conflict may end.|It sets up the twins' names and ages at the very start.|It shows the grandfather giving them a broken watch.
      A novel follows a boy training a wild horse. MARKED CHAPTER: In the middle, the horse throws the boy and runs off into a storm, and the boy's father says the horse must be sold.|It raises the stakes, so that the boy might lose the horse for good.|It settles the story by showing the horse tamed.|It describes the horse running into a storm.
      A poem has four stanzas. MARKED STANZA: The first stanza describes a quiet harbor at dawn, with boats tied up and gulls asleep. The later stanzas describe a storm coming in and the boats going out to rescue a ship.|It sets the calm scene that the storm will break.|It is the turn, where the rescue succeeds.|It describes boats tied up in a harbor.
      A story follows Sam, who wants to quit the school band. MARKED SCENE: Halfway through, Sam hears an old recording of his mother playing the same trumpet he wants to give up.|It complicates his choice by giving him a reason to stay.|It is the ending, where Sam leaves the band.|It shows Sam hearing an old recording.
      A play follows two neighbors fighting over a fence. MARKED SCENE: The final scene shows the fence gone and the two neighbors planting one garden across both yards.|It resolves the conflict by showing peace between the neighbors.|It begins the fight over the fence.|It shows two neighbors planting a garden.
      A novel follows Ana, whose village is threatened by a flood. MARKED CHAPTER: In Chapter 9, Ana opens the old dam gate herself, though she knows the water may sweep her away. After it, the waters go down.|It is the climax, where Ana's choice decides what happens to the village.|It introduces the village and the danger at the start.|It says that Ana opens a dam gate.
      A story follows Leo, a new student who sits alone at lunch. MARKED SCENE: The first scene shows Leo eating alone on his first day while the others laugh at a joke he does not understand.|It sets up Leo's problem of feeling like an outsider.|It is the turning point where Leo makes a friend.|It shows Leo eating lunch alone.
      A poem has three stanzas about a girl's grandmother. MARKED STANZA: The middle stanza remembers the grandmother's hands kneading bread every Sunday, strong and floury.|It gives the memory that the last stanza's feeling of loss rests on.|It closes the poem with its main idea.|It describes hands kneading bread.
      A novel follows Priya, who hides her talent for painting from her strict father. MARKED CHAPTER: In the last chapter, her father sees her painting in a show and quietly buys it.|It resolves the conflict by showing her father accepting her talent.|It sets up Priya's secret at the start.|It shows a father buying a painting.
      A story follows two brothers stranded on a mountain. MARKED SCENE: The first scene shows them arguing at the trailhead about whether to take the short, dangerous path.|It sets up the brothers' conflict and the risky choice.|It is the climax, where they reach safety.|It shows two brothers at a trailhead.
      A mystery follows a girl searching for her missing dog. MARKED CHAPTER: In Chapter 7, she finds a collar by the river and a set of strange footprints.|It builds the conflict with a new clue and a new worry.|It ends the story with the dog found.|It describes a collar and footprints.
      A poem has three stanzas. The first two describe a city's noise, traffic and rush. MARKED STANZA: The third shows a child stopping to watch one snowflake land.|It turns from the city's rush to a moment of stillness that carries the poem's idea.|It sets the scene with the city's noise.|It describes a snowflake landing.
      A story follows Omar, who has stolen a classmate's idea for the science fair. MARKED SCENE: A flashback shows Omar's older brother being praised for winning the same fair years before.|It reveals the pressure that explains why Omar cheated.|It is the ending, where Omar wins the fair.|It shows Omar's brother being praised.
      A novel follows a crew trying to sail around the world. MARKED CHAPTER: Halfway through, the mast snaps in a storm and the radio goes silent.|It raises the stakes by making the crew's return uncertain.|It resolves the story with the crew home safely.|It describes a mast snapping.
      A play follows a girl who wants to leave her small town for the city. MARKED SCENE: Near the end, she stands at the bus stop with her ticket, and her little sister runs up crying.|It is the climax, where she must decide whether to go.|It introduces the girl and her town.|It shows a girl at a bus stop.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Place the marked part in the order of events of *${shown.slice(0, shown.indexOf("MARKED") - 1)}*: what comes before and after it shows the job it does for the whole.`,
        `${right}\n\n**检验。** 把标出的部分放回作品的事件顺序里：它前后发生了什么，就能看出它为整体完成了什么任务。`,
      ],
      [
        ["*{wrong}* is the job of another part of the work, not this one.", "*{wrong}* 是作品里另一部分的任务，不是这一部分的。"],
        [
          "*{wrong}* only says what happens in the part; the question asks what it does for the whole.",
          "*{wrong}* 只说了这一部分发生了什么；题目问的是它对整体起什么作用。",
        ],
      ],
    ),
  ],
});

const hearing = topic("reading", {
  id: "reading-and-hearing-a-story",
  title: ["Reading and Hearing a Story", "读故事与听故事"],
  summary: [
    "Compare reading a story with hearing it read aloud or watching it acted: what the voice, sound or picture shows that the words left to you.",
    "比较读故事和听人朗读或看人表演：声音、音效或画面表现出了什么，而文字原本留给你去想象。",
  ],
  intro: [
    'On the page, a character says, *"Fine."* You decide how she says it. In the audiobook, the actor says it through clenched teeth, and you know at once that she is not fine at all. **Reading** leaves the voice, the faces and the sounds to you; **hearing** or **watching** a story gives you someone\'s choices about them, which can make a feeling clear, or change it.',
    '书上，一个人物说：*"Fine."*（好吧。）她怎么说，由你来决定。有声书里，演员咬着牙说出这个词，你立刻明白她一点也不好。**读**故事时，声音、表情和响动都留给你想象；**听**或**看**故事时，你得到的是别人对这些的选择，它能让一种感情变清楚，也可能改变它。',
  ],
  after: ["tone-and-mood", "narrative-point-of-view"],
  points: [
    choose(
      "what-the-performance-shows",
      ["What the Performance Shows", "表演表现了什么"],
      [
        "Read the words first and notice what they leave open: how a line is said, how fast, what can be heard or seen. Then read what the audio or film does with that line. Ask what it makes clear that the words alone did not, such as a feeling in the voice, a pause before an answer, a sound that builds fear, or a face that shows a lie.\n\n> **Watch out.** The answer is what the performance **adds or changes**; a fact that the written words already state was there before anyone read it aloud.",
        "先读文字，留意它没有说定的地方：一句话怎么说、多快、能听到或看到什么。再读有声版或影视版怎样处理这句话。问一问：它让什么变清楚了，而单靠文字做不到？比如声音里的情绪、回答前的停顿、营造恐惧的声响，或者暴露谎言的表情。\n\n> **注意。** 答案是表演**增加或改变**的东西；文字本来就写明的事实，在有人朗读之前就已经在那里了。",
      ],
      [
        "Read the text and how it is performed, then choose what the performance makes clear.",
        "读文字和对它的表演，选出表演让什么变清楚了。",
      ],
      `
      TEXT: "Fine," Mara said. "Go to the party without me." AUDIO: The actor says "Fine" slowly, through clenched teeth, and her voice cracks on "without me."|Mara is hurt and angry, not fine.|Mara tells someone to go to a party.|Mara is happy to stay home alone.
      TEXT: The old house was quiet when Jonah stepped inside. AUDIO: The reader pauses, and we hear a floorboard creak and a door slowly swing shut behind him.|The house feels tense and threatening.|Jonah steps inside an old house.|The house is warm and welcoming.
      TEXT: "I didn't take the money," Ben said. FILM: Ben says the line while looking at the floor and twisting his cap in his hands.|Ben is probably lying.|Ben says that he did not take the money.|Ben is calm and proud.
      TEXT: Grandpa told the story of the fishing trip again. AUDIO: The reader gives Grandpa a deep, slow voice that speeds up and laughs as the fish gets bigger with each telling.|Grandpa enjoys exaggerating the story.|Grandpa tells a story about fishing.|Grandpa is bored by his own story.
      TEXT: The crowd watched as Tara stepped up to the line for the last shot. FILM: The sound of the crowd fades away until we hear only Tara's breathing and the ball bouncing once.|Tara is shutting everything out to focus.|Tara steps up for the last shot.|The crowd has left the gym.
      TEXT: "Welcome to our home," said Mrs. Pike. AUDIO: The actor says it in a flat, cold voice, with a long pause before "home."|Mrs. Pike does not really want the guests there.|Mrs. Pike welcomes guests to her home.|Mrs. Pike is excited to have guests.
      TEXT: The storm hit the ship at midnight. FILM: The camera rocks from side to side, water crashes over the deck, and the sailors' shouts are lost in the wind.|The storm is violent and the danger is overwhelming.|A storm hits a ship at midnight.|The storm is gentle and soon passes.
      TEXT: "Will you be back?" asked Lily. "Of course," said her father. AUDIO: The father answers after a long silence, and his voice is very soft.|The father is not sure he will come back.|The father says that he will be back.|The father is cheerful and certain.
      TEXT: The dragon lowered its head toward the knight. FILM: The dragon's huge eye blinks slowly, and it makes a low, almost gentle hum.|The dragon may not mean to attack.|The dragon lowers its head toward the knight.|The dragon is about to breathe fire in fury.
      TEXT: Amy read the letter from the college. AUDIO: The reader is silent for a moment, then we hear Amy gasp and start laughing and crying at once.|Amy has received wonderful news.|Amy reads a letter from a college.|Amy is disappointed by the letter.
      TEXT: "Nice shot," said Marcus as Dev's ball missed the hoop. AUDIO: Marcus says the line with a snort and a drawn-out "niiice."|Marcus is mocking Dev.|Marcus speaks after Dev's ball misses.|Marcus is honestly praising Dev.
      TEXT: Nadia walked through the empty school after everyone had gone home. FILM: Her footsteps echo loudly, and the long hallway seems to stretch on and on.|Nadia feels small and alone.|Nadia walks through an empty school.|Nadia is in a crowd of friends.
      TEXT: "We'll be fine," the captain told the crew. FILM: The captain smiles at the crew, but when he turns away, the camera shows his hands shaking.|The captain is hiding his fear from the crew.|The captain tells the crew they will be fine.|The captain feels completely confident.
      TEXT: The baby bird finally flew from the branch. AUDIO: Soft music rises as the reader's voice grows lighter and quicker.|The moment feels joyful and free.|A baby bird flies from a branch.|The moment feels sad and frightening.
      TEXT: "I'm not scared," said Owen. AUDIO: Owen's voice rises to a squeak on "scared," and we hear his teeth chatter.|Owen is scared but will not admit it.|Owen says he is not scared.|Owen is brave and calm.
      TEXT: The family sat down to dinner. FILM: No one speaks; we hear only forks scraping plates and a clock ticking.|There is tension or something unsaid at the table.|The family eats dinner.|The family is chatting happily.
      TEXT: "Thank you for the gift," said Aunt Rose. AUDIO: She says it brightly, then mutters "another scarf" under her breath.|Aunt Rose does not really like the gift.|Aunt Rose thanks someone for a gift.|Aunt Rose loves the scarf.
      TEXT: The soldier came home from the war. FILM: He stands at the door for a long time before knocking, and his hand trembles.|The soldier is nervous or troubled about coming home.|A soldier comes home.|The soldier is relaxed and cheerful.
      TEXT: The runner crossed the finish line. AUDIO: The crowd roars, and the reader's voice breaks with joy.|The finish is a triumphant, emotional moment.|A runner finishes a race.|The finish is dull and quiet.
      TEXT: "Of course I remember you," said the old woman. FILM: She smiles politely, but her eyes search the man's face with a puzzled look.|She does not really remember him.|The old woman says she remembers someone.|She recognizes him at once.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Read the TEXT part of *${shown.slice(0, shown.search(/ (AUDIO|FILM):/u))}* alone: it leaves this open. The voice, sound or picture of the performance is what settles it.`,
        `${right}\n\n**检验。** 只读其中的文字部分：它并没有说定这一点。是表演中的声音、音效或画面把它确定下来。`,
      ],
      [
        [
          "*{wrong}* is already stated in the written words; the performance did not need to add it.",
          "*{wrong}* 文字里已经写明了；不需要表演来增加。",
        ],
        ["*{wrong}* goes against what the voice, sound or picture shows.", "*{wrong}* 与声音、音效或画面表现出来的正相反。"],
      ],
    ),
  ],
});

const media = topic("reading", {
  id: "information-in-several-media",
  title: ["Information in Several Media", "多种媒介中的信息"],
  summary: [
    "Tell what a map, chart, photo, video or text shows best about a topic, and put the information of each together.",
    "说出地图、图表、照片、视频或文字最能表现一个话题的哪些方面，并把各自的信息整合起来。",
  ],
  intro: [
    "A report on a volcano has a paragraph, a map and a video. The **paragraph** explains why the volcano erupted. The **map** shows which towns lie in the path of its lava. The **video** shows how fast the ash cloud rose. Each **medium** shows something the others cannot show as well, and a reader who puts them together understands the whole topic.",
    "一篇关于火山的报道有一段文字、一张地图和一段视频。**文字**解释火山为什么喷发，**地图**显示哪些城镇在熔岩流经的路上，**视频**展示火山灰云升得有多快。每种**媒介**都能表现别的媒介表现不好的东西，把它们合起来的读者才能理解整个话题。",
  ],
  after: ["text-features-in-science"],
  points: [
    choose(
      "what-each-shows-best",
      ["What Each Medium Shows Best", "每种媒介最擅长表现什么"],
      [
        "Each medium suits one kind of information. A **map** shows where things are and how far apart. A **chart or graph** shows numbers and how they compare or change. A **timeline** shows the order of events and how far apart in time they are. A **photo** shows what something looks like at one moment, and a **video** shows movement and change as it happens. **Written text** explains causes, reasons and ideas.\n\n> **Watch out.** Choose by the kind of information, not by which medium is the most exciting: a video of a city does not show the city's population over a hundred years.",
        "每种媒介适合一类信息。**地图**显示事物在哪里、相隔多远。**图表**显示数字以及它们怎样比较或变化。**时间线**显示事件的先后以及时间上相隔多久。**照片**显示事物在某一刻的样子，**视频**显示正在发生的动作和变化。**文字**解释原因、理由和思想。\n\n> **注意。** 按信息的种类来选，而不是看哪种媒介最吸引人：一段城市的视频显示不了这座城市一百年来的人口。",
      ],
      ["Which medium would show this information best?", "哪种媒介最能表现这条信息？"],
      `
      How the number of wolves in a park rose and fell from 1995 to 2020|a line graph|a photo of a wolf|a map of the park
      Which countries the Nile River flows through|a map|a line graph|a paragraph about Egyptian farming
      How a hummingbird's wings move as it hovers|a slow-motion video|a timeline|a bar chart
      Why the Roman Empire grew weaker over time|a written explanation|a photo of a Roman coin|a map of Rome
      The order of the main events of the American Revolution and how many years apart they were|a timeline|a photo of a battlefield|a pie chart
      How the rainfall of five cities compares in one year|a bar chart|a video of rain|a written poem
      What a newly discovered deep-sea fish looks like|a photo|a timeline|a line graph
      Where the earthquakes of the last year happened around the Pacific Ocean|a map|a photo of a crack in a road|a timeline
      How a caterpillar turns into a butterfly over several weeks|a video sped up over time|a single photo|a bar chart
      What share of a town's trash is food, paper, plastic and metal|a pie chart|a map of the town|a video of a garbage truck
      The reasons scientists give for protecting coral reefs|a written explanation|a bar chart of water temperatures|a map
      The route a famous explorer followed across Africa|a map|a pie chart|a photo of the explorer
      How the speed of a falling ball changes second by second|a line graph|a photo of the ball|a paragraph about gravity's history
      What a busy market sounded and looked like on a festival day|a video|a timeline|a pie chart
      How the price of bread changed every year from 1990 to 2020|a line graph|a photo of a loaf|a map of bakeries
      Where the world's largest deserts are|a map|a pie chart|a video of sand
      How a glassblower shapes a vase from melted glass|a video|a bar chart|a timeline
      Why the author believes cities should plant more trees|a written explanation|a photo of a tree|a pie chart
      What share of a family's budget goes to food, rent and travel|a pie chart|a photo of a family|a map of the town
      How the heights of the five tallest buildings compare|a bar chart|a video of a city|a written poem
      The dates of the main voyages of Zheng He and how far apart they were|a timeline|a photo of a ship|a pie chart
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Name the kind of information in *${shown}*: where, how many, in what order, what it looks like, how it moves, or why. ${right[0]?.toUpperCase()}${right.slice(1)} is the medium made for that kind.`,
        `${right}\n\n**检验。** 说出这条信息属于哪一类：在哪里、有多少、先后顺序、长什么样、怎样运动，还是为什么。所选的媒介正是为这一类信息而设的。`,
      ],
      [
        ["*{wrong}* shows another part of the topic, not this kind of information.", "*{wrong}* 表现的是话题的另一方面，不是这一类信息。"],
        ["*{wrong}* cannot show this information at all.", "*{wrong}* 根本表现不了这条信息。"],
      ],
    ),
    choose(
      "putting-them-together",
      ["Putting Them Together", "把它们合起来"],
      [
        "When a topic comes in several media, each one answers a different question, and together they give the whole picture. Read what each medium shows, then join the pieces: the text may give the cause, the map the place, the graph the size. A good answer uses **what both show**, not one of them alone.\n\n> **Watch out.** A conclusion drawn from one medium only leaves out what the other one adds; check that the answer needs both.",
        "一个话题用几种媒介呈现时，每种回答一个不同的问题，合起来才是全貌。先读每种媒介表现了什么，再把信息拼起来：文字可能给出原因，地图给出地点，图表给出规模。好的答案用的是**两者共同表现的东西**，而不是只用其中一个。\n\n> **注意。** 只根据一种媒介得出的结论，漏掉了另一种媒介补充的信息；要检查答案是否同时需要两者。",
      ],
      ["What do the two sources show together?", "两个来源合起来说明了什么？"],
      `
      TEXT: Bees pollinate almond trees, and almond farms rent hives each spring. GRAPH: Almond farmland in California doubled from 2000 to 2020.|Farms needed many more bees as almond farmland doubled.|Bees pollinate almond trees.|Almond farmland doubled from 2000 to 2020.
      MAP: The town of Riverton sits in a low valley beside the river. TEXT: Heavy spring rains make the river rise over its banks.|Riverton is at risk of flooding in spring.|Riverton sits in a low valley.|Heavy rains make rivers rise.
      VIDEO: A glacier's edge cracks and huge blocks of ice fall into the sea. GRAPH: The glacier has shrunk by two kilometers since 1980.|The glacier is losing ice, and the falling blocks are part of that loss.|Ice falls into the sea from a glacier.|The glacier shrank by two kilometers.
      TEXT: Sea turtles return to the beach where they hatched to lay eggs. MAP: New hotels now line most of that beach.|The turtles' nesting place is being crowded by building.|Sea turtles return to lay eggs.|Hotels line the beach.
      PHOTO: A street full of bicycles in Amsterdam at rush hour. CHART: 60 percent of trips in the city center are made by bike.|Biking is the main way people get around central Amsterdam.|There are bicycles on a street.|60 percent of trips are by bike.
      TEXT: The Dust Bowl drove families from their farms in the 1930s. MAP: Arrows show families moving from Oklahoma to California.|Families fled the Dust Bowl westward to California.|The Dust Bowl drove families from farms.|Arrows point from Oklahoma to California.
      GRAPH: The school's library lends twice as many books in winter as in summer. TEXT: The library is closed for most of the summer holiday.|The library lends fewer books in summer partly because it is closed.|The library lends more books in winter.|The library is closed in summer.
      VIDEO: A cheetah sprints after a gazelle and gives up after a short chase. TEXT: A cheetah can run at top speed for only about 30 seconds before it overheats.|The cheetah stops because it cannot keep its top speed for long.|A cheetah chases a gazelle.|A cheetah overheats after 30 seconds.
      MAP: The Silk Road linked China, Persia and the Mediterranean. TEXT: Paper-making spread from China to the Middle East in the 700s.|Paper-making probably spread west along the Silk Road.|The Silk Road linked China and the Mediterranean.|Paper-making spread in the 700s.
      CHART: The village's well water has three times the safe level of salt. TEXT: Rising seas push salt water into wells near the coast.|The village is near the coast, where rising seas have made its wells salty.|The well water has too much salt.|Rising seas push salt water inland.
      PHOTO: A forest of dead, gray trees beside a lake. TEXT: Beavers built a dam that raised the lake and flooded the forest's roots.|The beaver dam flooded the trees and killed them.|Gray trees stand beside a lake.|Beavers build dams.
      TIMELINE: The printing press appeared in Europe in 1450; by 1500 there were millions of books. TEXT: Before printing, each book was copied by hand over many months.|Printing made books far faster to produce than copying by hand.|The printing press appeared in 1450.|Books were copied by hand.
      TEXT: Monarch butterflies feed only on milkweed as caterpillars. GRAPH: Milkweed in Midwestern fields fell by more than half from 1999 to 2014.|Losing milkweed means less food for young monarchs.|Monarch caterpillars eat milkweed.|Milkweed fell by more than half.
      MAP: The city's two hospitals are both on its east side. TEXT: Ambulances from the west side take twenty minutes longer to reach a hospital.|West-side patients wait longer because both hospitals are far to the east.|The hospitals are on the east side.|Ambulances take twenty minutes.
      PHOTO: Rows of solar panels covering a school roof. CHART: The school's electricity bill fell by 40 percent last year.|The solar panels probably helped cut the school's electricity bill.|There are solar panels on a roof.|The bill fell by 40 percent.
      TEXT: Salmon swim upriver to the streams where they were born to lay eggs. PHOTO: A tall concrete dam stretches across the river.|The dam may block salmon from reaching their home streams.|Salmon swim upriver.|A dam crosses the river.
      GRAPH: Visits to the city's museums doubled after 2015. TEXT: In 2015 the city made museum entry free for everyone under eighteen.|Free entry for young people likely drew many more visitors.|Museum visits doubled.|Entry became free for young people.
      VIDEO: A volcano erupts and gray ash falls on nearby fields. TEXT: Volcanic ash breaks down into soil rich in minerals over many years.|The same ash that harms the fields now may make them richer later.|A volcano erupts.|Ash breaks down into soil.
      TIMELINE: The Great Wall was built and rebuilt over two thousand years. MAP: Its sections stretch along China's northern border.|China kept building walls along its northern border for many centuries.|The Great Wall took a long time to build.|The wall is in the north.
      CHART: Most of the town's car accidents happen between 7 and 9 a.m. TEXT: The main road becomes crowded as people drive to work and school.|Accidents rise when the road is crowded in the morning rush.|Most accidents happen in the morning.|The road is crowded in the morning.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Cover one source of *${shown}* and see that the answer can no longer be reached: each source gives one half of it.`,
        `${right}\n\n**检验。** 遮住其中一个来源，就会发现得不出这个答案：每个来源各给了一半信息。`,
      ],
      [
        ["*{wrong}* comes from only one of the two sources.", "*{wrong}* 只来自两个来源中的一个。"],
        ["*{wrong}* comes from only the other source, and misses the first.", "*{wrong}* 只来自另一个来源，漏掉了第一个。"],
      ],
    ),
  ],
});

// Nonstandard forms said aloud, and the one standard word for each: sentence|nonstandard|standard|wrong|wrong
const standardLines = rows(`
  We ___ the eclipse from the roof.|seen|saw|seen|seed
  My cousin ___ his guitar to the party.|brung|brought|brang|brung
  They ___ late because the bus broke down.|was|were|was|where
  He ___ know the answer to the riddle.|don't|doesn't|don't|dosen't
  I should ___ studied for the test.|of|have|of|off
  ___ shoes are too small for my brother.|Them|Those|Them|These ones
  She ___ coming to practice today.|ain't|isn't|ain't|aren't
  We ___ going to the lake, but it rained.|was|were|was|wear
  The dog ___ my sandwich.|done ate|ate|done ate|eated
  I don't have ___ homework tonight.|no|any|no|none
  ___ and I finished the project together.|Her|She|Her|Shee
  Grandpa ___ the fence all by himself last week.|builded|built|builded|build
`);

const standardEnglish = topic("grammar", {
  id: "nonstandard-and-standard-english",
  title: ["Nonstandard and Standard English", "非标准英语与标准英语"],
  summary: [
    "Notice where a sentence differs from standard English, as people often say it, and put it in the standard form that school and formal writing expect.",
    "发现句子在哪里与标准英语不同（人们说话时常这样说），并改成学校和正式写作要求的标准形式。",
  ],
  intro: [
    'Ali says to his friend, *"Me and him was at the game."* His friend understands him perfectly. But in a report for school, the same sentence would read as a mistake: standard English says *"He and I were at the game."* Many communities speak English in ways that differ from the **standard**; they are not wrong where they are spoken. Formal writing, though, expects the standard form, and a careful writer can switch.',
    '阿里对朋友说：*"Me and him was at the game."* 朋友完全听得懂。可是写进学校的报告里，同一句话就成了错误：标准英语说 *"He and I were at the game."* 许多群体说的英语与**标准英语**不同，在他们说话的场合并没有错。但正式写作要求标准形式，细心的写作者会切换。',
  ],
  after: ["formal-and-informal-english", "pronoun-case"],
  points: [
    choose(
      "the-standard-form",
      ["The Standard Form", "标准形式"],
      [
        "Read the sentence and find the words that differ from standard English. Common ones: a pronoun in the wrong case (*me and him went*), a verb that does not agree (*they was*), a double negative (*don't have no*), a nonstandard past (*I seen it*, *she brung it*), *ain't*, and *them* used as *those* (*them shoes*). The standard form changes only those words and keeps the meaning.\n\n> **Watch out.** Fix every nonstandard word in the sentence; an option that corrects one and keeps another is still not standard.",
        "读句子，找出与标准英语不同的词。常见的有：代词格用错（*me and him went*），动词不一致（*they was*），双重否定（*don't have no*），过去式不标准（*I seen it*、*she brung it*），*ain't*，以及把 *them* 当 *those* 用（*them shoes*）。标准形式只改这些词，意思不变。\n\n> **注意。** 句子里每个不标准的词都要改；只改了一处、留下另一处的选项仍然不标准。",
      ],
      ["Which is this sentence in standard English?", "这个句子用标准英语该怎么说？"],
      `
      Me and him was at the game last night.|He and I were at the game last night.|Him and I were at the game last night.|He and I was at the game last night.
      I don't have no homework tonight.|I don't have any homework tonight.|I don't have no homework tonight, really.|I have no homework none tonight.
      We seen the eclipse from the roof.|We saw the eclipse from the roof.|We seen the eclipse up from the roof.|We have saw the eclipse from the roof.
      She ain't coming to practice today.|She isn't coming to practice today.|She ain't not coming to practice today.|She aren't coming to practice today.
      Them shoes are too small for my brother.|Those shoes are too small for my brother.|Them shoes is too small for my brother.|These ones shoes are too small for my brother.
      They was late because the bus broke down.|They were late because the bus broke down.|They was being late because the bus broke down.|Them were late because the bus broke down.
      My cousin brung his guitar to the party.|My cousin brought his guitar to the party.|My cousin brang his guitar to the party.|My cousin has brung his guitar to the party.
      He don't know the answer to the riddle.|He doesn't know the answer to the riddle.|He don't knows the answer to the riddle.|He do not knows the answer to the riddle.
      Can't nobody fix the old clock.|Nobody can fix the old clock.|Can't anybody fix no old clock.|Nobody can't fix the old clock.
      Her and me finished the project together.|She and I finished the project together.|Her and I finished the project together.|She and me finished the project together.
      I should of studied for the test.|I should have studied for the test.|I should of have studied for the test.|I should've of studied for the test.
      The dog done ate my sandwich.|The dog ate my sandwich.|The dog done eaten my sandwich.|The dog has ate my sandwich.
      We was going to the lake, but it rained.|We were going to the lake, but it rained.|We was going to go the lake, but it rained.|Us were going to the lake, but it rained.
      There's three reasons I like this book.|There are three reasons I like this book.|There's three reason I like this book.|There is three reasons I like this book.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Compare word by word with *${shown}*: every nonstandard form is replaced, and nothing else about the meaning changes.`,
        `${right}\n\n**检验。** 与原句逐词对比：每个不标准的形式都换掉了，意思没有任何别的变化。`,
      ],
      [
        ["*{wrong}* fixes part of the sentence but keeps a nonstandard form.", "*{wrong}* 改了一部分，但还留着一个不标准的形式。"],
        [
          "*{wrong}* trades one nonstandard form for another, or adds a new one.",
          "*{wrong}* 把一个不标准的形式换成了另一个，或者又添了一个。",
        ],
      ],
    ),
    type(
      "typing-the-standard-word",
      ["Typing the Standard Word", "输入标准的词"],
      [
        "Each sentence has a blank where a nonstandard word was spoken. Say the sentence with the standard form: the past of *see* is *saw* (*seen* needs *have*), the past of *bring* is *brought*, *they* and *we* take *were*, *he* and *she* take *doesn't*, and after *should* comes *have*, never *of*. Then type that one word.\n\n> **Watch out.** Keep the time of the sentence: *We saw it yesterday* stays in the past, so the standard word is a past form too.",
        "每个句子里有一个空，那里原本说的是一个不标准的词。用标准形式把句子说一遍：*see* 的过去式是 *saw*（*seen* 要和 *have* 连用），*bring* 的过去式是 *brought*，*they* 和 *we* 用 *were*，*he* 和 *she* 用 *doesn't*，*should* 后面接 *have*，绝不是 *of*。然后输入这一个词。\n\n> **注意。** 保持句子的时间：*We saw it yesterday* 说的是过去，所以标准的词也要用过去的形式。",
      ],
      ["Type the standard word for the blank.", "在空格处输入标准的词。"],
      standardLines.map((r) =>
        typed(
          field(r, 0),
          field(r, 2),
          [field(r, 3), field(r, 4)],
          undefined,
          t(`Said aloud, the blank was *${field(r, 1)}*.`, `口语里，这个空说成 *${field(r, 1)}*。`),
        ),
      ),
      (right, shown) => [
        `${right}\n\n**Check.** Read *${shown.replace("___", right)}* aloud: it is the sentence a report for school would print.`,
        `${right}\n\n**检验。** 把填好的句子读出来：这就是学校报告里会印出来的句子。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* is the form people often say, or a misspelling; standard English writes *${right}*.`,
          `*${wrong}* 是人们常说的形式，或者拼错了；标准英语写作 *${right}*。`,
        ),
    ),
  ],
});

const dictionary = topic("vocabulary", {
  id: "checking-a-word-in-a-dictionary",
  title: ["Checking a Word in a Dictionary", "在词典里核对词义"],
  summary: [
    "Guess a word's meaning from its sentence, then check the guess against the dictionary entry and choose the sense that fits.",
    "先根据句子猜词义，再对照词典条目核对猜测，选出合适的义项。",
  ],
  intro: [
    "Ayo reads, *The general decided to **retreat** before nightfall.* From the battle around it, she guesses that *retreat* means *move back*. Then she checks a dictionary: sense 1 is *to move back from danger*, and sense 2 is *a quiet place to rest*. Her guess matches **sense 1**. A good reader **guesses from context and then checks**, because a dictionary lists several meanings, and only one fits the sentence.",
    "阿约读到：*The general decided to **retreat** before nightfall.* 根据周围写的战斗，她猜 *retreat* 是“后撤”的意思。然后她查词典：义项 1 是“从危险中后撤”，义项 2 是“供休息的安静去处”。她的猜测与**义项 1** 相符。好的读者**先根据上下文猜，再去核对**，因为词典列出好几个意思，而只有一个适合这个句子。",
  ],
  after: ["multiple-meaning-words"],
  points: [
    choose(
      "the-sense-that-fits",
      ["The Sense That Fits", "合适的义项"],
      [
        "A dictionary entry may list several numbered senses, sometimes with different parts of speech. Decide first how the word works in the sentence: is it a thing (noun), an action (verb) or a description (adjective)? Then try each sense of that part of speech in place of the word, and keep the one that makes the sentence say something sensible.\n\n> **Watch out.** The first sense listed is not always the one that fits; read the sentence with each sense in it before you choose.",
        "一个词典条目可能列出几个带编号的义项，有时词性也不同。先确定这个词在句中起什么作用：是事物（名词）、动作（动词）还是描述（形容词）？再把这个词性下的每个义项代入句子，留下能让句子说得通的那个。\n\n> **注意。** 排在第一的义项不一定合适；每个义项都代进去读一读再选。",
      ],
      ["Read the sentence and the dictionary entry. Which sense fits the word in bold?", "读句子和词典条目。粗体词用的是哪个义项？"],
      `
      The sailors **bore** the heavy chest up the beach. ENTRY: bore (v.) 1. to make someone tired by being dull; 2. past tense of bear: carried; 3. to make a hole by drilling|sense 2: carried|sense 1: to make someone tired by being dull|sense 3: to make a hole by drilling
      The lecture was so long that it began to **bore** the students. ENTRY: bore (v.) 1. to make someone tired by being dull; 2. past tense of bear: carried; 3. to make a hole by drilling|sense 1: to make someone tired by being dull|sense 2: carried|sense 3: to make a hole by drilling
      The judge will **sentence** the thief next week. ENTRY: sentence (n.) 1. a group of words that expresses a complete thought; (v.) 2. to give a punishment in court|sense 2: to give a punishment in court|sense 1: a group of words that expresses a complete thought|neither sense
      The hikers stopped at a mountain **spring** to fill their bottles. ENTRY: spring (n.) 1. the season after winter; 2. a place where water flows up from the ground; 3. a coiled piece of metal|sense 2: a place where water flows up from the ground|sense 1: the season after winter|sense 3: a coiled piece of metal
      The crowd began to **file** out of the stadium. ENTRY: file (n.) 1. a folder for keeping papers; 2. a tool for smoothing metal; (v.) 3. to walk in a line, one after another|sense 3: to walk in a line, one after another|sense 1: a folder for keeping papers|sense 2: a tool for smoothing metal
      Grandma keeps her letters in a **file** in her desk. ENTRY: file (n.) 1. a folder for keeping papers; 2. a tool for smoothing metal; (v.) 3. to walk in a line, one after another|sense 1: a folder for keeping papers|sense 3: to walk in a line, one after another|sense 2: a tool for smoothing metal
      The company plans to **launch** a new phone in May. ENTRY: launch (v.) 1. to send a rocket or boat off; 2. to start or introduce something new; (n.) 3. a small motorboat|sense 2: to start or introduce something new|sense 1: to send a rocket or boat off|sense 3: a small motorboat
      The doctor will **dress** the cut on Mia's knee. ENTRY: dress (n.) 1. a piece of clothing; (v.) 2. to put clothes on; 3. to clean and cover a wound|sense 3: to clean and cover a wound|sense 2: to put clothes on|sense 1: a piece of clothing
      There was a **draft** coming through the broken window. ENTRY: draft (n.) 1. an early version of a piece of writing; 2. a current of cool air in a room; (v.) 3. to choose someone for a team|sense 2: a current of cool air in a room|sense 1: an early version of a piece of writing|sense 3: to choose someone for a team
      Leo wrote three **drafts** of his speech before it sounded right. ENTRY: draft (n.) 1. an early version of a piece of writing; 2. a current of cool air in a room; (v.) 3. to choose someone for a team|sense 1: an early version of a piece of writing|sense 2: a current of cool air in a room|sense 3: to choose someone for a team
      The river's **current** pulled the raft toward the rocks. ENTRY: current (adj.) 1. happening now; (n.) 2. a flow of water or air in one direction; 3. a flow of electricity|sense 2: a flow of water or air in one direction|sense 1: happening now|sense 3: a flow of electricity
      The team needed a **novel** idea to win the contest. ENTRY: novel (n.) 1. a long written story; (adj.) 2. new and unusual|sense 2: new and unusual|sense 1: a long written story|neither sense
      The farmers had to **harvest** the wheat before the rain. ENTRY: harvest (n.) 1. the crops gathered in one season; (v.) 2. to gather ripe crops|sense 2: to gather ripe crops|sense 1: the crops gathered in one season|neither sense
      She had a **fine** view of the parade from the balcony. ENTRY: fine (adj.) 1. very good; 2. very thin or small; (n.) 3. money paid as a punishment|sense 1: very good|sense 3: money paid as a punishment|sense 2: very thin or small
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Put the meaning of ${right.slice(0, right.indexOf(":"))} in place of the word in *${shown.slice(0, shown.indexOf(" ENTRY:"))}*: the sentence makes sense, and it uses the word as that part of speech.`,
        `${right}\n\n**检验。** 把所选义项的意思代入句子：句子说得通，而且这个词在句中的词性也与义项一致。`,
      ],
      [
        [
          "*{wrong}* is a real meaning of the word, but not the one this sentence uses.",
          "*{wrong}* 确实是这个词的意思，但不是这句话用的那个。",
        ],
        [
          "*{wrong}* does not fit: in its place the sentence says something that makes no sense.",
          "*{wrong}* 不合适：代进去以后句子说不通。",
        ],
      ],
    ),
    choose(
      "was-the-guess-right",
      ["Was the Guess Right?", "猜得对吗？"],
      [
        "After guessing from context, check the guess against the dictionary sense that fits. The guess is **confirmed** if it says the same thing in other words, even if it is less exact. It needs **correcting** if it gets the meaning wrong, often because the reader followed a word that looks or sounds similar, or took a clue too far.\n\n> **Watch out.** A guess does not have to match the dictionary's wording; ask whether it means the same, not whether it uses the same words.",
        "根据上下文猜过以后，用合适的词典义项来核对。猜测与义项换个说法讲的是同一回事，即使不那么精确，也算**得到证实**。如果把意思猜错了，就**需要纠正**；这往往是因为读者跟着一个形状或读音相近的词走了，或者把线索推得太远。\n\n> **注意。** 猜测不必与词典的措辞一样；要问的是意思相不相同，而不是用词相不相同。",
      ],
      [
        "Read the sentence, a reader's guess and the dictionary sense that fits. What should the reader decide?",
        "读句子、一位读者的猜测和合适的词典义项。读者应该得出什么结论？",
      ],
      `
      The hikers had to **ascend** the steep trail. GUESS: go up. DICTIONARY: to climb or move upward.|The guess is right: going up is climbing upward.|The guess is wrong: ascend means to go down.|The guess is wrong: ascend means to send a message.
      The **meager** meal left everyone hungry. GUESS: very large. DICTIONARY: small in amount; not enough.|The guess is wrong: meager means too little, not very large.|The guess is right: a meager meal is very large.|The guess is right: meager means delicious.
      The cat looked **content** on the warm windowsill. GUESS: happy and satisfied. DICTIONARY: pleased with what one has.|The guess is right: content means pleased and satisfied.|The guess is wrong: content means the things inside a book.|The guess is wrong: content means angry.
      The **fragile** vase broke when it was bumped. GUESS: very heavy. DICTIONARY: easily broken or damaged.|The guess is wrong: fragile means easily broken.|The guess is right: fragile means very heavy.|The guess is right: fragile means expensive.
      The teacher asked us to **revise** our essays. GUESS: change and improve. DICTIONARY: to change something to make it better.|The guess is right: revising is changing to improve.|The guess is wrong: revise means to read aloud.|The guess is wrong: revise means to throw away.
      The scientist made an important **discovery**. GUESS: something found for the first time. DICTIONARY: the act of finding something new.|The guess is right: a discovery is something newly found.|The guess is wrong: a discovery is a kind of tool.|The guess is wrong: a discovery is a mistake.
      The puppy was **timid** around the big dogs. GUESS: brave. DICTIONARY: shy and easily frightened.|The guess is wrong: timid means shy and easily scared.|The guess is right: timid means brave.|The guess is right: timid means hungry.
      The **arid** land had not seen rain in months. GUESS: very dry. DICTIONARY: having little or no rain; very dry.|The guess is right: arid means very dry.|The guess is wrong: arid means wet and green.|The guess is wrong: arid means flat.
      The king's **decree** was read in every town. GUESS: a kind of crown. DICTIONARY: an official order from a ruler.|The guess is wrong: a decree is an official order.|The guess is right: a decree is a crown.|The guess is right: a decree is a song.
      Maria was **reluctant** to jump into the cold lake. GUESS: not wanting to. DICTIONARY: unwilling; hesitant.|The guess is right: reluctant means unwilling.|The guess is wrong: reluctant means eager.|The guess is wrong: reluctant means unable to swim.
      The old bridge was **sturdy** enough for trucks. GUESS: shaky. DICTIONARY: strong and solidly built.|The guess is wrong: sturdy means strong and solid.|The guess is right: sturdy means shaky.|The guess is right: sturdy means narrow.
      The detective found a **vital** clue. GUESS: very important. DICTIONARY: necessary; extremely important.|The guess is right: vital means extremely important.|The guess is wrong: vital means small and useless.|The guess is wrong: vital means hidden.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Set the GUESS beside the DICTIONARY sense in *${shown}* and ask whether the two say the same thing about the word, whatever their wording.`,
        `${right}\n\n**检验。** 把猜测和词典义项放在一起，问一问：不管措辞如何，两者说的是不是同一个意思。`,
      ],
      [
        [
          "*{wrong}* misjudges the guess: compare its meaning with the dictionary sense again.",
          "*{wrong}* 对猜测的判断错了：再把它的意思和词典义项比一比。",
        ],
        ["*{wrong}* gives a meaning that neither the sentence nor the dictionary supports.", "*{wrong}* 给出的意思，句子和词典都不支持。"],
      ],
    ),
  ],
});

const relationships = topic("vocabulary", {
  id: "word-relationships",
  title: ["Word Relationships", "词与词的关系"],
  summary: [
    "Use how an unfamiliar word relates to a familiar one, as cause and effect, part and whole, or item and category, to tell what it means.",
    "利用生词与熟词之间的关系，如因果、部分与整体、个体与类别，推断生词的意思。",
  ],
  intro: [
    "Kai reads, *The **mandolin**, like the guitar and the violin, is a stringed instrument.* He has never seen the word *mandolin*, but the sentence places it in a **category**: stringed instruments. So he knows it is played by plucking or bowing strings. Writers often relate a new word to known ones: as **an item of a category**, **a part of a whole**, or **a cause or an effect**. Seeing the relationship tells you what the word must be.",
    "凯读到：*The **mandolin**, like the guitar and the violin, is a stringed instrument.* 他从没见过 *mandolin* 这个词，但句子把它归进了一个**类别**：弦乐器。所以他知道这是一种拨弦或拉弦演奏的乐器。作者常把一个新词与熟悉的词联系起来：作为**某一类别中的一个**、**整体中的一部分**，或者**原因与结果**。看出这种关系，就知道这个词大概是什么意思。",
  ],
  after: ["word-analogies"],
  points: [
    choose(
      "what-the-relationship-shows",
      ["What the Relationship Shows", "关系透露了什么"],
      [
        "Find the familiar word the sentence ties the bold word to, and the signal that ties them. *Like other ..., is a kind of, such as* place an **item in a category**. *Part of, inside, one of the ... of* place a **part in a whole**. *Because, so, caused, led to, as a result* link a **cause and an effect**. Then reason: if a *gourami* is a kind of tropical fish, it swims and lives in warm water.\n\n> **Watch out.** Use what the relationship tells, not what the bold word looks like: *mandolin* is not a fruit because it sounds like *mandarin*.",
        "找出句子把粗体词和哪个熟词联系在一起，以及联系它们的信号词。*like other ..., is a kind of, such as* 把它归为**类别中的一个**。*part of, inside, one of the ... of* 把它放进**整体中的一部分**。*because, so, caused, led to, as a result* 连起**原因和结果**。然后推理：如果 *gourami* 是一种热带鱼，它就会游泳，生活在温暖的水里。\n\n> **注意。** 要用关系告诉你的东西，而不是看粗体词长得像什么：*mandolin* 听起来像 *mandarin*（柑橘），但它不是水果。",
      ],
      ["What must the word in bold mean?", "粗体词一定是什么意思？"],
      `
      The **mandolin**, like the guitar and the violin, is a stringed instrument.|a musical instrument with strings|a kind of small orange|a tool for cutting wood
      The **ventricle** is one of the four chambers inside the heart.|a space that is part of the heart|an illness of the heart|a doctor who treats hearts
      The long **drought** caused the crops to wither and die.|a long time without rain that harms plants|a heavy flood|a kind of farm machine
      **Basalt**, like granite and marble, is a type of rock.|a kind of rock|a kind of salt for cooking|a hot drink
      The **stamen** is the part of a flower that makes pollen.|a part of a flower|a kind of bee|a garden tool
      The icy road led to a **collision** between two cars.|a crash caused by the ice|a kind of ice skate|a race between two cars
      The **lynx**, like the tiger and the house cat, belongs to the cat family.|a wild animal of the cat family|a chain of metal links|a kind of bird
      The **keel** is the long beam along the bottom of a ship.|a part of a ship's bottom|a sailor who steers|a storm at sea
      Because he forgot to water it for weeks, the plant began to **wilt**.|to droop and weaken from lack of water|to grow tall and strong|to flower brightly
      **Cumin** and other spices such as pepper and cinnamon fill the kitchen with smells.|a spice used in cooking|a kind of cloth|a cooking pot
      The **retina** is the layer at the back of the eye that senses light.|a part of the eye|a pair of glasses|an eye disease from too much light
      The loud music gave her a **migraine**, so she went to lie down in the dark.|a bad headache caused by the noise|a song with a loud beat|a dark room
      The **cello**, a member of the string family, is played with a bow.|a stringed instrument played with a bow|a kind of jelly|a person who sells things
      The **thorax** is the middle section of an insect's body, between the head and the abdomen.|the middle part of an insect's body|an insect that eats leaves|the tail of an insect
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Find the signal in *${shown}* that ties the bold word to a familiar one, then say the link as a sentence: the meaning follows from it.`,
        `${right}\n\n**检验。** 在句子里找到把粗体词和熟词连起来的信号词，再把这种关系说成一句话：意思就由此而来。`,
      ],
      [
        [
          "*{wrong}* follows how the word looks or sounds, not the relationship the sentence gives.",
          "*{wrong}* 跟着这个词的拼写或读音走，而不是句子给出的关系。",
        ],
        ["*{wrong}* turns the relationship around or ignores it.", "*{wrong}* 把关系弄反了，或者根本没管这层关系。"],
      ],
    ),
  ],
});

/** standards6 are the topics of grade 6's reading and language standards that the course lacked. */
export const standards6: readonly TopicDef[] = [sceneFits, hearing, media, standardEnglish, dictionary, relationships];
