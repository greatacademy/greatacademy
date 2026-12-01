// Grade 5: the reading and language that CCSS asks of grade 5 beyond the first topics of the course
// (docs/english-curriculum.md §16.6): the theme of a story or poem from how characters respond or a speaker reflects
// (RL.5.2), figurative language read in its context (RL.5.4, L.5.5a), how a narrator's point of view shapes what is
// told (RL.5.6), what pictures, sound and other media add to a story (RL.5.7), and the dialects and registers of the
// people in stories (L.5.3b).

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { choose, field, type Label, label, rows, topic } from "../grade-6/kit.ts";
import { type } from "./kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

const theme = topic("reading", {
  id: "theme-of-a-story-or-poem",
  title: ["The Theme of a Story or Poem", "故事或诗歌的主题"],
  summary: [
    "Find the theme of a story from how a character responds to a challenge, and of a poem from what its speaker reflects on.",
    "从角色怎样应对挑战找出故事的主题，从说话人思考什么找出诗歌的主题。",
  ],
  intro: [
    "A girl loses the race she trained for all year. She cries, then walks over and shakes the winner's hand. What she **does** with her loss says something about life: *how you lose matters as much as whether you win.* That is a **theme**. In a poem, look at what the speaker **thinks about**: an old man watching leaves fall who says *each one had its summer* is telling you that every life has its season.",
    "一个女孩输掉了她练了一整年的比赛。她哭了，然后走过去和获胜者握手。她**怎样**面对失败，道出了人生的一个道理：*怎样输和是否赢一样重要。*这就是**主题**。读诗时，要看说话人**思考**什么：一位看着落叶的老人说 *each one had its summer*（每一片都有过它的夏天），是在告诉你每个生命都有自己的季节。",
  ],
  after: ["theme", "how-characters-face-challenges", "the-speaker-of-a-poem"],
  points: [
    choose(
      "theme-from-a-response",
      ["Theme from a Character's Response", "从角色的应对看主题"],
      [
        "A story's challenge tests a character. Notice what the character **does** when things go wrong, and what comes of it. Then ask what that says about life in general, without names: *Asking for help is a strength*, not *Maya asks her brother for help.*\n\n> **Watch out.** A theme is a message about life, not a summary of the plot.",
        "故事里的挑战考验着角色。注意角色在事情出岔子时**怎么做**，以及结果怎样。然后问一问：这对人生一般说明了什么？不要带人名：要说 *Asking for help is a strength*（求助是一种力量），不说 *Maya asks her brother for help*（玛雅向哥哥求助）。\n\n> **注意。** 主题是关于人生的道理，不是情节的概括。",
      ],
      ["What theme does the character's response suggest?", "角色的应对体现了什么主题？"],
      `
      Ella loses the race she trained for all year. She cries, then walks over and shakes the winner's hand, and the two become friends.|How we handle losing can matter more than winning.|Ella loses a race and shakes hands with the winner.|Training hard always leads to winning.
      Raj cannot build the robot alone. After three failures, he asks his sister for help, and together they finish it.|Asking for help is a strength, not a weakness.|Raj builds a robot with his sister.|It is better to work alone than with family.
      Lin's family loses their farm in a flood. Instead of giving up, they plant again on higher ground, and the next harvest is good.|Hope and hard work can carry people through disaster.|A flood destroys Lin's family farm.|Floods happen every year on farms.
      Tom finds a wallet full of money. He is tempted, but he returns it, and the owner turns out to be his new teacher.|Honesty is right even when no one is watching.|Tom finds a wallet and returns it to his teacher.|Finding money is a lucky thing.
      Sara is teased for her old coat. She stops hiding it and tells the class her grandmother sewed it, and the teasing ends.|Being proud of who you are can take away others' power to hurt you.|Sara wears an old coat that her grandmother sewed.|Old clothes should be thrown away.
      The new boy speaks no English. Mia learns a few words of his language each day, and soon they are best friends.|Reaching out across differences can build friendship.|Mia learns words of another language.|It is hard to learn a new language.
      Ben breaks his leg before the big game. He spends the season helping the coach, and learns more about the game than ever.|A setback can open a new way to grow.|Ben breaks his leg and helps the coach.|Sports are too dangerous to play.
      Two villages fight over a well for years. When drought comes, they share the water, and both survive.|Working together is stronger than fighting.|Two villages share a well during a drought.|Wells often run dry in a drought.
      Kenji is chosen captain but the team ignores him. Instead of shouting, he listens to each player, and by the end they follow him.|A true leader listens before giving orders.|Kenji is chosen as team captain.|Captains should shout to be heard.
      Ana breaks her mother's vase and hides the pieces. That night she cannot sleep, so she tells the truth and feels lighter.|Telling the truth frees us from guilt.|Ana breaks a vase and hides it.|Vases are easy to break.
      Omar's best friend moves away. At first he stays inside, but then he joins the chess club and makes new friends.|Change can open the door to new friendships.|Omar's best friend moves away.|Chess clubs meet after school.
      Lucy is afraid of the deep end. Every day she swims one more meter, and by summer's end she dives in.|Small, steady steps can conquer fear.|Lucy swims a little more each day.|Deep water is always dangerous.
      A rich boy laughs at a poor girl's lunch. When he forgets his own, she shares hers without a word.|Kindness can answer cruelty.|A girl shares her lunch with a boy.|Rich children always have lunch.
      Felix fails his first baking contest. He studies what went wrong, practices for months, and wins the next year.|Failure can teach us how to succeed.|Felix enters baking contests.|Baking contests are hard to win.
      Grandma loses her sight. Instead of giving up her garden, she learns each plant by its smell and touch.|People can adapt and keep doing what they love.|Grandma's garden has many plants.|Old people should stop gardening.
      Two brothers both want the last ticket to the concert. The older one gives it to the younger, who has never been.|Generosity can matter more than getting what we want.|Two brothers want one ticket.|Concert tickets are expensive.
      Maya is told girls cannot fix engines. She reads every manual in the library and fixes the town's broken pump.|Determination can prove others wrong.|Maya fixes a pump.|Engines need manuals.
      Leo blames his friend for a broken window. Later he admits he threw the ball and apologizes.|Taking responsibility repairs trust.|A window is broken.|Friends should never play ball.
      A shy girl hears a classmate being bullied. Her voice shakes, but she tells the bully to stop, and others join her.|One brave voice can give others courage.|A girl speaks to a bully.|Bullies are always bigger.
      Sam's family has little money for the holidays. They make gifts by hand and laugh more than any other year.|Love and time matter more than money.|Sam's family makes gifts.|Holidays cost a lot of money.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Find what the character does in *${shown.slice(0, 40)}…*, then say what it teaches about life without using any names.`,
        `${right}\n\n**检验。** 找出角色做了什么，再不带人名地说出它教给我们的人生道理。`,
      ],
      [
        ["*{wrong}* only retells the plot; a theme is a message about life.", "*{wrong}* 只是复述了情节；主题是关于人生的道理。"],
        ["*{wrong}* is not what the character's response shows.", "*{wrong}* 不是角色的应对所表明的。"],
      ],
    ),
    choose(
      "theme-from-a-speakers-reflection",
      ["Theme from a Speaker's Reflection", "从说话人的思考看主题"],
      [
        "A poem's **speaker** often looks at something small and thinks about something large. Notice what the speaker sees and what they say about it, especially in the last lines, where the thought often turns. The theme is the large idea.\n\n> **Watch out.** The poem's subject (*leaves*, *the sea*) is not its theme; the theme is what the speaker comes to think about it.",
        "诗中的**说话人**常常看着一件小事，想到一个大道理。注意说话人看见了什么、对它说了什么，尤其是最后几行，想法常在那里转折。主题就是那个大道理。\n\n> **注意。** 诗写的对象（*落叶*、*大海*）不是主题；主题是说话人对它的感悟。",
      ],
      ["What theme does the speaker's reflection suggest?", "说话人的思考体现了什么主题？"],
      `
      An old man watches the leaves fall. *Each one,* he says, *had its summer, and each lets go without a fight.*|Every life has its season, and letting go can be peaceful.|Leaves fall from the trees in autumn.|Summer is the best season of the year.
      A girl stands by the sea at night. *The waves were here before me,* she thinks, *and will be here when I am gone.*|Nature is far older and larger than any one person.|The sea has many waves at night.|The beach is dangerous at night.
      A boy plants a tiny seed and waters it daily. In the last line, he stands in the shade of the tree it became.|Small, patient efforts can grow into great things.|A boy plants a seed and waters it.|Trees give shade on hot days.
      The speaker looks at her grandmother's worn hands. *These hands,* she writes, *held every one of us.*|Love shows itself in years of quiet work and care.|A grandmother has worn hands.|Hands get old as people age.
      A city child hears one bird singing between the buildings. *Even here,* the speaker says, *something sings.*|Beauty and hope can be found even in hard places.|A bird sings in the city.|Cities are too noisy for birds.
      The speaker counts the stars, gives up, and lies back laughing. *Some things,* he says, *are meant to be enjoyed, not counted.*|Some wonders are better enjoyed than measured.|There are many stars in the sky.|Counting is a useful skill.
      An empty swing moves in the wind. The speaker remembers the friend who moved away and smiles.|Memories keep the people we love close to us.|A swing moves in the wind.|Swings are fun to play on.
      The speaker watches a river cut through rock. *Not by force,* she writes, *but by never stopping.*|Patience and steady effort can overcome great obstacles.|A river runs through rock.|Rivers are strong and dangerous.
      The speaker finds her baby shoes in a box. *How small I was,* she thinks, *and how far these feet have carried me.*|We grow and change more than we notice.|The speaker finds baby shoes.|Baby shoes are very small.
      A soldier comes home to a quiet field. *The birds sing,* he says, *as if nothing ever happened here.*|Nature goes on and heals after human pain.|Birds sing in a field.|Soldiers like to listen to birds.
      The speaker watches ants carry crumbs many times their size. *No one told them it was impossible,* she smiles.|Believing in ourselves lets us do hard things.|Ants carry crumbs.|Ants are very small insects.
      A boy holds his newborn sister for the first time. *I promise,* he whispers, *you will never be alone.*|Love brings a sense of duty to protect others.|A boy holds his baby sister.|Babies sleep a lot.
      The speaker sees an old wall covered in ivy. *Even the hardest stone,* she writes, *can learn to hold something green.*|Even harsh things can soften with time.|Ivy grows on a wall.|Stone walls are hard.
      A girl watches the last train leave her village. *My grandmother rode the first one,* she thinks, *and now no one rides at all.*|Places and ways of life change across generations.|A train leaves a village.|Trains are a fast way to travel.
      The speaker lights a candle in a storm. *It is small,* he says, *but it is enough to see by.*|A little hope can carry us through dark times.|The speaker lights a candle.|Storms can knock out the power.
      An old fisherman mends his net each night. *Every hole,* he says, *is a story of a fish that got away.*|Our losses become part of the story of our lives.|A fisherman mends his net.|Fishing nets get holes.
      The speaker climbs a hill and looks back at her town. *From here,* she writes, *all our quarrels look so small.*|Stepping back helps us see what really matters.|The speaker climbs a hill.|Towns look small from hills.
      A child plants a tree for her grandfather who has died. *He will not see it grow,* she says, *but it will grow because of him.*|The people we lose live on in what they leave us.|A child plants a tree.|Trees take years to grow.
      The speaker hears rain on the roof after a long, dry summer. *Every drop,* he says, *is a thank-you.*|Gratitude grows when we have waited for something.|Rain falls on a roof.|Summers can be long and dry.
      A boy's kite string breaks, and he watches it fly away. *Go on,* he laughs, *see the world for me.*|Letting go can be a kind of freedom.|A kite flies away.|Kite strings can break.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Find what the speaker says in *${shown.slice(0, 40)}…*: the large idea behind it is the theme.`,
        `${right}\n\n**检验。** 找出说话人说了什么：它背后的大道理就是主题。`,
      ],
      [
        ["*{wrong}* names what the poem is about, not the theme.", "*{wrong}* 说的是诗写的对象，不是主题。"],
        ["*{wrong}* is not what the speaker comes to think.", "*{wrong}* 不是说话人最后的感悟。"],
      ],
    ),
  ],
});

// A sentence and its figure: shown|figure|wrong|wrong
const figureLines = rows(`
  She was as busy as a bee all week.|simile|metaphor|hyperbole
  His smile was like the sun breaking through clouds.|simile|metaphor|personification
  The ice on the pond was as smooth as glass.|simile|metaphor|hyperbole
  After recess, the classroom was a zoo.|metaphor|simile|hyperbole
  During the test, the room was a tomb.|metaphor|simile|personification
  Her words were ice.|metaphor|simile|personification
  The wind whispered through the pines.|personification|metaphor|simile
  The old car groaned up the hill, begging for a rest.|personification|hyperbole|metaphor
  The stars winked at us from the sky.|personification|metaphor|simile
  I have told you a million times!|hyperbole|metaphor|personification
  My backpack weighs a ton.|hyperbole|metaphor|simile
  I was so hungry I could eat a horse.|hyperbole|simile|personification
  The baby's cheeks were as red as apples.|simile|metaphor|hyperbole
  He ran like the wind to catch the bus.|simile|personification|metaphor
  The snow fell like feathers from a torn pillow.|simile|metaphor|hyperbole
  My little brother is a tornado in the kitchen.|metaphor|simile|personification
  The library was a treasure chest of stories.|metaphor|simile|hyperbole
  The sun smiled down on the picnic.|personification|simile|hyperbole
  The leaves danced across the playground.|personification|metaphor|simile
  This bag weighs a million pounds!|hyperbole|simile|personification
  We waited in line forever.|hyperbole|metaphor|personification
`);

const figurative = topic("reading", {
  id: "figurative-language-in-context",
  title: ["Figurative Language in Context", "语境中的修辞语言"],
  summary: [
    "Work out what a simile, a metaphor, personification or hyperbole means in the sentence where it appears, and name the figure.",
    "弄清明喻、隐喻、拟人或夸张在所在句子中的意思，并说出是哪种修辞。",
  ],
  intro: [
    "*The classroom was a zoo.* Nobody thinks there were lions at the desks: the sentence means the room was wild and noisy. Figurative language says one thing to mean another, and the sentence around it tells you which meaning fits. *After the test, the classroom was a zoo* means something different from *During the test, the classroom was a tomb.*",
    "*The classroom was a zoo.*（教室成了动物园。）没有人会以为课桌旁坐着狮子：这句话的意思是教室里乱哄哄的。修辞语言说的是一件事，指的是另一件事，周围的句子会告诉你哪种意思合适。*After the test, the classroom was a zoo*（考完试，教室成了动物园）和 *During the test, the classroom was a tomb*（考试时，教室像坟墓一样）意思大不一样。",
  ],
  after: ["figurative-or-literal"],
  points: [
    choose(
      "what-the-figure-means-here",
      ["What the Figure Means Here", "这个修辞在这里是什么意思"],
      [
        "Ask what the two things being compared **share**, then check the sentence around the figure to choose the meaning that fits. *Her words were ice* could mean cold and unkind; the rest of the sentence tells you if that is right.\n\n> **Watch out.** Do not read a figure word for word: *a heart of gold* is not made of metal.",
        "问一问：被比较的两样东西有什么**共同点**？再看修辞周围的句子，选出合适的意思。*Her words were ice*（她的话是冰）可能表示冷淡、不友善；句子其余部分会告诉你对不对。\n\n> **注意。** 不要逐字理解修辞：*a heart of gold*（金子般的心）不是金属做的。",
      ],
      ["What does the figurative language mean in this sentence?", "这句话里的修辞语言是什么意思？"],
      `
      After the bell rang for recess, the classroom was a zoo, with children shouting and chairs scraping.|The classroom was wild and noisy.|The classroom had animals in it.|The classroom was quiet and calm.
      When Grandpa told us he was proud of us, his smile was the sun breaking through clouds.|His smile was warm and brightened the mood.|His smile was hot and hurt to look at.|His smile was hidden and sad.
      The old car coughed and groaned up the hill, begging for a rest.|The car was struggling and making rough noises.|The car was sick with a cold.|The car was new and powerful.
      I have told you a million times to hang up your coat!|I have told you many, many times.|I have told you exactly one million times.|I have never told you before.
      During the test, the room was a tomb; not even a pencil dropped.|The room was completely silent.|The room was full of dead people.|The room was loud and busy.
      The wind whispered through the pines as we fell asleep.|The wind made a soft, gentle sound.|The wind spoke secret words to us.|The wind roared and broke the trees.
      She was as busy as a bee all week, planning the party.|She was very busy and hard-working.|She was buzzing and flying around.|She was lazy and slow.
      My backpack weighs a ton after the library visit.|My backpack is very heavy.|My backpack weighs exactly a ton.|My backpack is empty and light.
      When the lights went out, the hallway was as black as ink, and I could not see my hand.|The hallway was completely dark.|The hallway was painted with ink.|The hallway was bright and sunny.
      After the long hike, my legs were made of jelly, and I sat down on the trail.|My legs were weak and wobbly.|My legs were sweet and soft to eat.|My legs were strong and ready to run.
      The news spread like wildfire through the school, and by lunch everyone knew.|The news spread very quickly.|The news set the school on fire.|The news spread slowly and quietly.
      My little sister is a chatterbox; she talks from breakfast to bedtime.|My sister talks a lot.|My sister is a box that makes noise.|My sister hardly ever speaks.
      The thunder grumbled angrily across the valley before the rain came.|The thunder made a low, rumbling sound.|The thunder was mad at someone.|The thunder was soft and pleasant.
      I have a mountain of homework to finish tonight before bed.|I have a very large amount of homework.|My homework is shaped like a mountain.|I have only a little homework.
      The kitten's fur was as soft as a cloud when I picked it up.|The kitten's fur was very soft.|The kitten's fur was made of clouds.|The kitten's fur was rough and dirty.
      When Dad saw the broken window, he was a volcano about to erupt.|Dad was very angry and about to shout.|Dad was hot and full of lava.|Dad was calm and happy.
      The flowers nodded their heads in the morning breeze.|The flowers moved gently in the wind.|The flowers agreed with someone.|The flowers were cut down.
      This suitcase is so heavy that it must be full of bricks.|The suitcase is very heavy.|The suitcase really holds bricks.|The suitcase is empty.
      After the test, my brain was mush; I could not think of one more word.|I was very tired and could not think clearly.|My brain had turned to soft food.|I was full of fresh ideas.
      The rain drummed on the roof all night, keeping me awake.|The rain made a loud, steady sound on the roof.|Someone was playing a drum on the roof.|The rain was silent.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Read the whole sentence, *${shown}*: the details around the figure point to this meaning.`,
        `${right}\n\n**检验。** 读整句话：修辞周围的细节指向这个意思。`,
      ],
      [
        ["*{wrong}* reads the figure word for word.", "*{wrong}* 是逐字理解修辞。"],
        ["*{wrong}* does not fit the rest of the sentence.", "*{wrong}* 和句子的其余部分不符。"],
      ],
    ),
    type(
      "naming-the-figure-in-context",
      ["Naming the Figure", "说出是哪种修辞"],
      [
        "A **simile** compares with *like* or *as*: *as busy as a bee*. A **metaphor** says one thing *is* another: *the classroom was a zoo*. **Personification** gives a thing human actions or feelings: *the wind whispered*. **Hyperbole** exaggerates far beyond the truth: *a million times*.\n\n> **Watch out.** A comparison with *like* or *as* is a simile even when it also exaggerates.",
        "**simile**（明喻）用 *like* 或 *as* 作比较：*as busy as a bee*。**metaphor**（隐喻）说一样东西*就是*另一样：*the classroom was a zoo*。**personification**（拟人）赋予事物人的动作或情感：*the wind whispered*。**hyperbole**（夸张）远远超出事实地放大：*a million times*。\n\n> **注意。** 用 *like* 或 *as* 的比较即使也带夸张，仍然是明喻。",
      ],
      [
        "Type the kind of figurative language: simile, metaphor, personification or hyperbole.",
        "键入修辞的种类：simile、metaphor、personification 或 hyperbole。",
      ],
      figureLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** In *${shown}*, ${right === "simile" ? "find *like* or *as*" : right === "metaphor" ? "find the word *is* or *was* joining two unlike things" : right === "personification" ? "find the human action done by a thing" : "ask whether it could really be true: it could not"}.`,
        `${right}\n\n**检验。** ${right === "simile" ? "找出 *like* 或 *as*" : right === "metaphor" ? "找出把两样不同的东西连起来的 *is* 或 *was*" : right === "personification" ? "找出事物做出的人的动作" : "问问这可能是真的吗：不可能"}。`,
      ],
      (wrong, right) => t(`This is not ${wrong} but ${right}.`, `这不是 ${wrong}，而是 ${right}。`),
    ),
  ],
});

const narrator = topic("reading", {
  id: "how-the-narrator-shapes-events",
  title: ["How the Narrator Shapes Events", "叙述者怎样影响所讲的事"],
  summary: [
    "Describe how a narrator's point of view shapes what a story tells: what the narrator knows, cannot know, and how another narrator would tell it.",
    "说明叙述者的视角怎样影响故事讲述的内容：叙述者知道什么、不可能知道什么，换一个叙述者又会怎样讲。",
  ],
  intro: [
    "*I saw Max take the last cookie, so I told Mom.* The narrator is sure Max is guilty. But a narrator who tells the story with *I* can only know what they see, hear and think. If Max told the story, we might learn that he took the cookie to give to his sad little sister. **Who** tells a story changes **what** we learn and **how** we feel about it.",
    "*I saw Max take the last cookie, so I told Mom.*（我看见马克斯拿了最后一块饼干，就告诉了妈妈。）叙述者确信马克斯有错。但用 *I*（我）讲故事的叙述者只能知道自己看到、听到和想到的。如果由马克斯来讲，我们也许会知道，他拿饼干是为了送给难过的小妹妹。**谁**讲故事，会改变我们了解到**什么**，以及我们对它**有什么感受**。",
  ],
  after: ["my-view-and-the-narrators"],
  points: [
    choose(
      "what-the-narrator-cannot-know",
      ["What the Narrator Cannot Know", "叙述者不可能知道的事"],
      [
        "A **first-person** narrator, telling the story with *I*, knows only what they see, hear, think and are told. They cannot know another character's thoughts or what happens where they are not. So a first-person story leaves gaps, and the narrator may guess wrong.\n\n> **Watch out.** A narrator can *guess* what someone feels, but cannot *know* it.",
        "**第一人称**叙述者用 *I*（我）讲故事，只知道自己看到、听到、想到和被告知的事。他不可能知道别的角色心里想什么，也不知道自己不在场的地方发生了什么。所以第一人称故事会留下空白，叙述者也可能猜错。\n\n> **注意。** 叙述者可以*猜*别人的感受，但不可能*知道*。",
      ],
      [
        "The narrator tells the story with *I*. Which of these could the narrator NOT know?",
        "叙述者用 *I* 讲故事。下面哪件事是叙述者不可能知道的？",
      ],
      `
      I saw Max take the last cookie from the jar and run upstairs.|Why Max really took the cookie.|That Max took a cookie.|That Max ran upstairs.
      I waited at the bus stop, but Lena never came. I walked to school alone.|What kept Lena from coming.|That Lena did not come to the bus stop.|That the narrator walked to school alone.
      The new teacher frowned at my essay and set it aside without a word.|What the teacher thought of the essay.|That the teacher frowned.|That the teacher set the essay aside.
      Dad came home late and went straight to bed. I heard him sigh through the wall.|What had happened at Dad's work that day.|That Dad came home late.|That Dad sighed.
      My best friend laughed with the other girls and did not look at me.|Whether the friend was really angry with the narrator.|That the friend laughed with other girls.|That the friend did not look at the narrator.
      I hid behind the tree while the stranger knocked on our neighbor's door.|What the stranger wanted.|That the stranger knocked on the door.|That the narrator hid behind a tree.
      Grandma read the letter and quickly folded it into her apron pocket.|What the letter said.|That Grandma read a letter.|That Grandma folded the letter into her pocket.
      In the final minute, our goalkeeper dropped to the ground and covered his face.|How the goalkeeper felt inside.|That the goalkeeper dropped to the ground.|That the goalkeeper covered his face.
      The coach read the list, looked at me for a long moment, and then called another name.|Why the coach chose another player.|That the coach read a list.|That the coach called another name.
      My sister came home, slammed her door and turned her music up loud.|What upset the sister.|That the sister slammed her door.|That the sister turned up her music.
      The old man on the bench fed the pigeons every morning at seven.|Why the old man fed the pigeons.|That the old man fed pigeons.|That he came every morning at seven.
      Mom hung up the phone and stared out the window for a long time.|Who Mom had been talking to.|That Mom hung up the phone.|That Mom stared out the window.
      The new boy kept a small photograph in his pocket and looked at it during lunch.|Who was in the photograph.|That the new boy had a photograph.|That he looked at it during lunch.
      Our neighbor packed boxes into his car late at night and drove away.|Where the neighbor was going.|That the neighbor packed boxes.|That he drove away at night.
      The shopkeeper smiled at me but counted my coins twice.|Whether the shopkeeper trusted the narrator.|That the shopkeeper smiled.|That the shopkeeper counted the coins twice.
      My uncle opened the old trunk, took out a medal and closed the lid again.|What the medal meant to the uncle.|That the uncle opened a trunk.|That he took out a medal.
      The girl at the next table wrote something, crossed it out and tore up the page.|What the girl had written.|That the girl wrote something.|That she tore up the page.
      Grandpa stopped telling the story halfway and changed the subject.|Why Grandpa stopped the story.|That Grandpa told part of a story.|That Grandpa changed the subject.
      My friend said she was fine, but she did not touch her lunch.|Whether the friend was really fine.|That the friend said she was fine.|That she did not eat her lunch.
      The teacher read the note from the office and left the room in a hurry.|What the note said.|That the teacher read a note.|That the teacher left in a hurry.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** The narrator of *${shown.slice(0, 40)}…* sees and hears what happens, but this happens inside someone else or somewhere else.`,
        `${right}\n\n**检验。** 叙述者看到、听到了发生的事，但这件事发生在别人心里或别的地方。`,
      ],
      [
        ["*{wrong}* is something the narrator saw or heard.", "*{wrong}* 是叙述者看到或听到的。"],
        ["*{wrong}* is something the narrator did or saw.", "*{wrong}* 是叙述者做过或看到的。"],
      ],
    ),
    choose(
      "the-same-events-another-way",
      ["The Same Events Told Another Way", "换个人讲同样的事"],
      [
        "Imagine the same events told by **another character**. They would know different things, care about different things, and may feel the opposite. Ask: *What would this person know that the narrator does not? How would they feel about what happened?*\n\n> **Watch out.** A new narrator does not change what happened; it changes what we learn and how it feels.",
        "想象由**另一个角色**来讲同样的事。他知道的事不同，在意的事不同，感受也可能完全相反。问一问：*这个人知道哪些叙述者不知道的事？他对发生的事会有什么感受？*\n\n> **注意。** 换一个叙述者不会改变发生了什么；改变的是我们了解到什么、感受如何。",
      ],
      ["How might the story change if the other character told it?", "如果由另一个角色来讲，故事可能会有什么变化？"],
      `
      Told by Ana: "Max took the last cookie, so I told Mom. He is so selfish." If Max told it instead:|We might learn he took it for his sad little sister.|We would learn that Ana ate the cookie.|The story would say that there were no cookies.
      Told by the cat: "The dog barks all day and chases me for no reason." If the dog told it instead:|We might learn the dog thinks he is playing, not attacking.|We would learn that the cat barks too.|The story would say that the dog has no home.
      Told by the new girl: "Everyone stared at me and nobody said hello." If a classmate told it instead:|We might learn the class was too shy to speak first.|We would learn that the new girl was not new.|The story would say that the class was empty.
      Told by the farmer: "The fox stole my best hen. It is a thief." If the fox told it instead:|We might learn the fox was feeding hungry cubs.|We would learn that the farmer stole the hen.|The story would say that foxes eat only grass.
      Told by the younger brother: "My big sister never lets me play with her friends." If the sister told it instead:|We might learn she wants a little time of her own.|We would learn that the brother has no sister.|The story would say that the sister has no friends.
      Told by the referee: "I made the right call; the ball was out." If the losing player told it instead:|We might feel how unfair the call seemed to her.|We would learn that the game was never played.|The story would say that there was no ball.
      Told by the tree: "The children carve their names into my bark." If a child told it instead:|We might learn the child wanted to be remembered.|We would learn that trees can write.|The story would say that no children came.
      Told by the king: "My people love me; they cheer whenever I pass." If a servant told it instead:|We might learn the people cheer because they are afraid.|We would learn that the servant is the king.|The story would say that the king never leaves the castle.
      Told by the hare: "The tortoise only won because I took a nap." If the tortoise told it instead:|We might learn how hard he worked to keep going.|We would learn that the hare never ran.|The story would say that there was no race.
      Told by the teacher: "Jamal never pays attention in class." If Jamal told it instead:|We might learn he cannot see the board from his seat.|We would learn that Jamal is the teacher.|The story would say that there was no class.
      Told by the older sister: "My brother broke my toy on purpose." If the brother told it instead:|We might learn it fell when he tried to fix it.|We would learn that the sister broke the toy.|The story would say that there was no toy.
      Told by the wolf: "The pigs built weak houses, so it is their fault." If the third pig told it instead:|We might feel how frightening the wolf's visit was.|We would learn that the pigs built no houses.|The story would say that the wolf was a pig.
      Told by the bus driver: "The children are always noisy and rude." If a child told it instead:|We might learn they were excited about the school trip.|We would learn that the children drove the bus.|The story would say that there was no bus.
      Told by the shopkeeper: "That boy stood by the candy too long; he must be a thief." If the boy told it instead:|We might learn he was counting his coins to see what he could buy.|We would learn that the shopkeeper took the candy.|The story would say that the shop sold no candy.
      Told by the queen: "My stepdaughter is lazy and spoiled." If the stepdaughter told it instead:|We might learn how hard she works every day.|We would learn that the queen is the stepdaughter.|The story would say that there was no queen.
      Told by the goalie: "I let the goal in because the sun was in my eyes." If the coach told it instead:|We might learn the goalie had stopped practicing.|We would learn that the coach scored the goal.|The story would say that the game had no goalie.
      Told by Mom: "We are moving for a better job." If the youngest child told it instead:|We might feel how sad it is to leave friends behind.|We would learn that Mom stayed home.|The story would say that the family never moved.
      Told by the old dog: "The new puppy steals my bed and my food." If the puppy told it instead:|We might learn the puppy only wants to be close to the old dog.|We would learn that the old dog is the puppy.|The story would say that there is no bed.
      Told by the winner: "The race was easy." If the runner in last place told it instead:|We might learn how much courage it took just to finish.|We would learn that the winner came last.|The story would say that nobody ran.
      Told by the landlord: "The family is late with the rent again." If the father told it instead:|We might learn he lost his job and is working nights to pay.|We would learn that the landlord pays the rent.|The story would say that the family owns the house.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** In *${shown.slice(0, 40)}…*, the other character knows things the narrator does not, so the same events feel different.`,
        `${right}\n\n**检验。** 另一个角色知道叙述者不知道的事，所以同样的事给人的感受不同。`,
      ],
      [
        ["*{wrong}* changes what happened instead of how it is seen.", "*{wrong}* 改变了发生的事，而不是看待它的角度。"],
        ["*{wrong}* does not fit the events of the story.", "*{wrong}* 不符合故事里发生的事。"],
      ],
    ),
  ],
});

const media = topic("reading", {
  id: "pictures-and-media-in-a-story",
  title: ["Pictures and Media in a Story", "故事中的图画与媒介"],
  summary: [
    "Explain what pictures, sound and other media add to the meaning, tone or beauty of a story, as in a graphic novel, a picture book, an audiobook or a film.",
    "说明图画、声音和其他媒介为故事的意义、语气或美感增添了什么，比如在图像小说、绘本、有声书或电影中。",
  ],
  intro: [
    "In the book, *the storm hit the ship*. In the graphic novel of the same story, a full page shows a tiny ship under a huge black wave. In the audiobook, you hear the wind howl and the reader's voice drop to a whisper. Each **medium** adds something the plain words do not: size, sound, silence or speed.",
    "书里写着 *the storm hit the ship*（风暴袭击了船）。同一个故事的图像小说里，整整一页画着一艘小船在巨大的黑色浪头下。有声书里，你听见风在呼啸，朗读者的声音低成了耳语。每种**媒介**都增添了单纯的文字没有的东西：大小、声音、寂静或速度。",
  ],
  after: ["what-the-pictures-add"],
  points: [
    choose(
      "what-the-medium-adds",
      ["What the Medium Adds", "媒介增添了什么"],
      [
        "Compare the words with the version in another medium. A **picture** can show size, color, faces and places. **Sound** can add music, voices and silence. **Film** adds movement and timing. Ask what you understand or feel in that version that the words alone did not give you.\n\n> **Watch out.** Something the words already say is not added by the medium.",
        "把文字和另一种媒介的版本作比较。**图画**能表现大小、颜色、表情和地点。**声音**能加入音乐、人声和寂静。**电影**加入动作和节奏。问一问：在那个版本里，你理解或感受到了什么单靠文字得不到的东西？\n\n> **注意。** 文字已经说了的东西，不算媒介增添的。",
      ],
      ["What does this version add to the words?", "这个版本为文字增添了什么？"],
      `
      Words: The storm hit the ship. Graphic novel: a full page shows a tiny ship under a huge black wave.|It shows how small and helpless the ship is against the storm.|It tells us that a storm hit the ship.|It shows that the sea was calm.
      Words: Grandma told the story of her childhood. Audiobook: the reader's voice grows soft and slow, with quiet piano music.|It makes the moment feel gentle and full of memory.|It tells us that Grandma told a story.|It makes the moment feel exciting and fast.
      Words: The boy ran from the dog. Film: the camera shakes and the music pounds faster and faster.|It makes the chase feel scary and urgent.|It tells us that the boy ran from a dog.|It makes the chase feel funny and slow.
      Words: The girl was alone in the city. Picture book: she is drawn small and grey among bright, crowded buildings.|It shows how lonely and out of place she feels.|It tells us the girl was in a city.|It shows that she has many friends there.
      Words: The wizard spoke. Audiobook: the reader gives the wizard a deep, crackling voice that echoes.|It makes the wizard sound old, powerful and mysterious.|It tells us the wizard spoke.|It makes the wizard sound young and silly.
      Words: Spring came to the valley. Film: the scene changes from grey snow to bright green fields as birds begin to sing.|It makes the change of season feel joyful and alive.|It tells us that spring came.|It makes spring feel cold and gloomy.
      Words: The two friends said goodbye at the station. Graphic novel: the last panel is wordless, showing only their two hands letting go.|The silence makes the parting feel sad and important.|It tells us the friends said goodbye.|It shows that the friends are angry.
      Words: The mouse tricked the lion. Picture book: the lion's face is drawn huge, with a tiny, grinning mouse on his nose.|It makes the trick feel funny by showing how small the mouse is.|It tells us the mouse tricked the lion.|It makes the lion look kind and gentle.
      Words: The giant woke up. Picture book: the giant's eye fills a whole page, and the tiny boy is reflected in it.|It shows how huge the giant is and how small the boy feels.|It tells us the giant woke up.|It shows that the giant is small.
      Words: The ghost spoke. Audiobook: the reader's voice becomes a thin, shaky whisper with an echo.|It makes the ghost sound eerie and far away.|It tells us the ghost spoke.|It makes the ghost sound cheerful and loud.
      Words: The car raced through the city. Film: quick cuts from street to street, with the engine roaring louder each time.|It makes the chase feel fast and exciting.|It tells us a car raced through the city.|It makes the chase feel calm and slow.
      Words: The family sat down to dinner after the war. Graphic novel: a wide panel shows one empty chair at the table.|It shows that someone did not come home, without saying it.|It tells us the family ate dinner.|It shows that the family was complete.
      Words: The princess sang. Film: the camera circles her slowly as the music swells.|It makes the moment feel grand and magical.|It tells us the princess sang.|It makes the moment feel rushed and noisy.
      Words: The boy was nervous before his speech. Graphic novel: sweat drops and shaky lines are drawn around him.|It shows how nervous he feels inside.|It tells us the boy gave a speech.|It shows that the boy was relaxed.
      Words: The old clock struck midnight. Audiobook: twelve slow, deep chimes play before the reader goes on.|It builds suspense and makes the moment feel important.|It tells us the clock struck midnight.|It makes the moment feel unimportant.
      Words: The bird flew free. Film: the camera follows the bird high over the hills as the music lifts.|It makes the freedom feel joyful and wide open.|It tells us the bird flew.|It makes the bird feel trapped.
      Words: The town slept. Picture book: soft blue colors, glowing windows and a big round moon.|It makes the town feel peaceful and safe.|It tells us the town slept.|It makes the town feel dangerous.
      Words: The twins argued. Graphic novel: their speech bubbles grow bigger and spikier as they shout.|It shows the argument getting louder and angrier.|It tells us the twins argued.|It shows the twins agreeing quietly.
      Words: The dragon flew over the castle. Film: the screen goes dark as its shadow passes, and everyone looks up.|It shows how huge and frightening the dragon is.|It tells us a dragon flew over.|It makes the dragon seem tiny.
      Words: Grandpa told a funny story. Audiobook: the reader laughs between the lines and changes voices for each person.|It makes the story feel warm, lively and funny.|It tells us Grandpa told a story.|It makes the story sound serious and sad.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Read only the words of *${shown.split(". ")[0]}.*: they do not give you this.`,
        `${right}\n\n**检验。** 只读文字部分：它没有给你这一点。`,
      ],
      [
        ["*{wrong}* is already said by the words.", "*{wrong}* 文字已经说了。"],
        ["*{wrong}* is the opposite of the effect of this version.", "*{wrong}* 与这个版本的效果相反。"],
      ],
    ),
    label(
      "picture-sound-or-motion",
      ["Picture, Sound or Motion", "画面、声音还是动态"],
      [
        "Each medium works with its own tools. A **picture**, in a picture book or graphic novel, uses size, color and what is drawn. **Sound**, in an audiobook or film, uses voices, music, sound effects and silence. **Motion**, in a film or animation, uses movement, speed and the camera.\n\n> **Watch out.** Ask which tool makes the effect: a sad song is sound even when it plays in a film.",
        "每种媒介都有自己的工具。**画面**（绘本或图像小说）用大小、颜色和画了什么。**声音**（有声书或电影）用人声、音乐、音效和寂静。**动态**（电影或动画）用动作、速度和镜头。\n\n> **注意。** 要看是哪种工具产生了效果：悲伤的歌即使在电影里播放，也属于声音。",
      ],
      ["Which tool of the medium makes this effect?", "这个效果是媒介的哪种工具产生的？"],
      `
      The hero is drawn twice as tall as everyone else on the page.|a picture
      The sad chapter is drawn only in grey and blue.|a picture
      The last panel shows the empty house with no words at all.|a picture
      The villain's lines are read in a low, hissing whisper.|sound
      A lonely violin plays as the girl walks home.|sound
      Everything goes silent just before the bridge breaks.|sound
      The camera slowly zooms in on the key in the boy's hand.|motion
      The scene speeds up as the horses race toward the cliff.|motion
      The camera rises high above the city, showing how tiny the car is.|motion
      The giant's eye fills a whole page.|a picture
      The happy ending is drawn in bright yellow and orange.|a picture
      A tiny mouse is drawn sitting on the lion's nose.|a picture
      The ghost's voice is read with a thin echo.|sound
      Twelve slow chimes play before the next line.|sound
      Thunder rumbles under the reader's voice as the storm begins.|sound
      Quick cuts jump from street to street during the chase.|motion
      The camera circles the dancer slowly.|motion
      The scene slows down as the glass falls to the floor.|motion
      The camera follows the bird high over the hills.|motion
      A wide panel shows one empty chair at the table.|a picture
      The music stops just as the door creaks open.|sound
      `,
      {
        "a picture": L(
          "画面",
          "The effect comes from what is drawn and how.",
          "效果来自画了什么、怎样画的。",
          "The effect does not come from a drawing.",
          "效果不是来自图画。",
        ),
        sound: L(
          "声音",
          "The effect comes from voices, music or silence.",
          "效果来自人声、音乐或寂静。",
          "The effect does not come from anything heard.",
          "效果不是来自听到的东西。",
        ),
        motion: L(
          "动态",
          "The effect comes from movement, speed or the camera.",
          "效果来自动作、速度或镜头。",
          "Nothing moves to make this effect.",
          "这个效果不是靠动起来产生的。",
        ),
      },
      (right, shown, entry) => [
        `It is **${right}**. ${entry.why[0]}\n\n**Check.** In *${shown}*, ask: ${right === "a picture" ? "would you see it on a still page? Yes" : right === "sound" ? "would you hear it with your eyes closed? Yes" : "would it be lost in a still picture? Yes"}.`,
        `是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 问一问：${right === "a picture" ? "在静止的书页上能看到吗？能" : right === "sound" ? "闭上眼睛能听到吗？能" : "换成一张静止的图就没有了吗？是的"}。`,
      ],
    ),
  ],
});

const dialects = topic("grammar", {
  id: "dialects-and-registers-in-stories",
  title: ["Dialects and Registers in Stories", "故事中的方言和语体"],
  summary: [
    "Compare the dialects and registers that people use in stories, dramas and poems, and say what they show about the speakers and the situation.",
    "比较故事、戏剧和诗歌中人物使用的方言和语体，说出它们表现了说话人和场合的什么。",
  ],
  intro: [
    "In one story, a farmer says, *Y'all come back now, ya hear?* A queen says, *You may now leave the hall.* A boy says to his friend, *See ya later!* The farmer speaks a **dialect**, the English of one place or group. The queen and the boy choose a **register**, formal or informal, to suit the moment. Writers use both to show who people are.",
    "在一个故事里，农夫说 *Y'all come back now, ya hear?*（你们可要再来啊，听见没？）女王说 *You may now leave the hall.*（你们现在可以退下了。）男孩对朋友说 *See ya later!*（回头见！）农夫说的是**方言**，即某个地方或群体的英语。女王和男孩选择了**语体**，正式的或非正式的，以适合当时的场合。作家用这两者来表现人物是谁。",
  ],
  after: ["spoken-and-written-english"],
  points: [
    choose(
      "what-the-speech-shows",
      ["What the Speech Shows", "说话方式表现了什么"],
      [
        "How a character talks tells you about them. A **dialect** can show **where** a character comes from or what group they belong to. A **register** shows the **situation**: formal speech for important or polite moments, informal speech among friends and family.\n\n> **Watch out.** A dialect is not *wrong* English; it is the English of a place or a group, and writers use it with respect.",
        "角色怎样说话能告诉你他是什么样的人。**方言**能表明角色**来自哪里**、属于哪个群体。**语体**表明**场合**：重要或需要礼貌的时候用正式语言，和朋友家人在一起时用非正式语言。\n\n> **注意。** 方言不是*错误*的英语；它是某个地方或群体的英语，作家使用它时怀着尊重。",
      ],
      ["What does the way this character speaks show?", "这个角色说话的方式表现了什么？"],
      `
      The old cowboy said, "Reckon we'll be fixin' to ride out come sunup."|He comes from a ranching region with its own way of speaking.|He is speaking formally to a king.|He does not know any English.
      The fisherman said, "Aye, the sea's been wild these three days, lad."|He comes from a place with its own sea-faring dialect.|He is giving a formal school report.|He is speaking to a robot.
      The judge said, "The court will now hear the next case."|The situation is formal and serious.|The judge is chatting with a close friend.|The judge comes from a farm.
      At the sleepover, Jen said, "No way! That's so cool!"|She is relaxed and informal with friends.|She is giving a speech to a crowd.|She is speaking in a dialect of long ago.
      The prince bowed and said, "I humbly thank Your Majesty for this honor."|He is speaking formally to show respect.|He is joking with his little brother.|He is angry and shouting.
      On the phone with her best friend, the queen laughed, "Oh, stop it, you're too funny!"|Even a queen speaks informally with a close friend.|The queen is giving an order to her army.|The queen is speaking in a foreign language.
      Grandpa, who grew up in Scotland, said, "It's a braw bricht moonlicht nicht the nicht."|He speaks a Scottish dialect from where he grew up.|He is speaking formally at a meeting.|He is making a mistake in his English.
      The new student told the principal, "Good morning, Ms. Diaz. Thank you for showing me around."|She is speaking politely in a formal situation.|She is chatting with her sister at home.|She comes from a far-off planet.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Look at who speaks in *${shown.slice(0, 40)}…*, to whom, and what words they choose.`,
        `${right}\n\n**检验。** 看一看谁在说话、对谁说、用了什么词。`,
      ],
      [
        [
          "*{wrong}* mixes up the place a speaker is from with the formality of the moment.",
          "*{wrong}* 把说话人的来处和场合的正式程度弄混了。",
        ],
        ["*{wrong}* is not shown by the way the character speaks.", "*{wrong}* 不是角色说话方式所表现的。"],
      ],
    ),
    label(
      "dialect-or-register",
      ["Dialect or Register", "方言还是语体"],
      [
        "Decide what the way of speaking mainly shows. A **dialect** belongs to a **place or a group**: special words, sounds or grammar that a whole community shares, such as *y'all* or *wee*. A **register** belongs to a **situation**: the same person may speak formally to a judge and informally to a friend.\n\n> **Watch out.** Ask whether the speaker would talk this way everywhere (a dialect) or only in this moment (a register).",
        "判断这种说话方式主要表现了什么。**方言**属于**一个地方或群体**：整个群体共有的特殊词汇、发音或语法，比如 *y'all* 或 *wee*。**语体**属于**场合**：同一个人可能对法官说正式的话，对朋友说随意的话。\n\n> **注意。** 问一问：说话人是到哪儿都这样说（方言），还是只在此刻这样说（语体）？",
      ],
      ["Does this way of speaking mainly show a dialect or a register?", "这种说话方式主要表现的是方言还是语体？"],
      `
      "Y'all come back now, ya hear?" said the woman from the southern farm.|a dialect
      "Och, she's a wee bonnie lass," said the Scottish shepherd.|a dialect
      "I'm fixin' to go to the store," said the Texan rancher.|a dialect
      "Me mum's gone down the shops," said the boy from London.|a dialect
      "Ladies and gentlemen, please rise for the national anthem."|a register
      "Dear Sir, I am writing to request information about your museum."|a register
      "Hey, wanna grab a snack?" Sam asked his brother.|a register
      "The meeting is now called to order," said the mayor.|a register
      `,
      {
        "a dialect": L(
          "方言",
          "The words belong to the speech of a place or a group.",
          "这些词属于某个地方或群体的说话方式。",
          "Nothing here belongs to one place or group; it suits a situation.",
          "这里没有属于某个地方或群体的说法；它是为了适合场合。",
        ),
        "a register": L(
          "语体",
          "The speech is chosen to suit a formal or informal situation.",
          "这种说法是为了适合正式或非正式的场合而选的。",
          "The words belong to a place or group, not just this moment.",
          "这些词属于某个地方或群体，而不只是此刻的场合。",
        ),
      },
      (right, shown, entry) => [
        `It is **${right}**. ${entry.why[0]}\n\n**Check.** In ${shown}, ask whether this speaker would talk this way everywhere: ${right === "a dialect" ? "yes, it is how their community speaks" : "no, they chose these words for this moment"}.`,
        `是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 问一问说话人是不是到哪儿都这样说：${right === "a dialect" ? "是的，这是他们群体的说话方式" : "不是，他们为此刻选择了这些词"}。`,
      ],
    ),
  ],
});

/** standards5 are the topics of the reading and language standards of grade 5 beyond the first ones. */
export const standards5: readonly TopicDef[] = [theme, figurative, narrator, media, dialects];
