// Grade 8: the reading and language that CCSS asks of grade 8 beyond the first topics of the course (docs/english-
// curriculum.md §16.6): how the different structures of two texts shape what each means (RL.8.5, RI.8.5), how a
// theme develops through plot and character (RL.8.2), what an analogy or allusion adds to meaning and tone (RL.8.4,
// RI.8.4), the advantages and drawbacks of a medium (RI.8.7), connotations among words of one denotation (L.8.5c),
// and stories of the Bible read in their public-domain form, the King James Version, and what modern stories make
// new of them (RL.8.9).

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../grade-5/kit.ts";
import { choose, field, rows, topic } from "../grade-6/kit.ts";

// A short text and how it is ordered: text|order|wrong|wrong
const orderLines = rows(`
  In 1903 the brothers flew at Kitty Hawk. Five years later they flew before crowds in France. By 1910 they were selling planes to armies.|time|cause|compare
  Because the river was dammed, the salmon could no longer swim upstream. As a result, the bears that fed on them moved away.|cause|time|problem
  Rats were spreading through the city's alleys. The council placed sealed bins on every street, and within a year the rats had dwindled.|problem|cause|time
  Frogs spend part of their lives in water, while toads live mostly on land. Frogs have smooth, wet skin; toads have dry, bumpy skin.|compare|problem|cause
  The old bridge was too narrow for the traffic of the growing town. Engineers added a second deck, and the jams ended.|problem|compare|cause
  Since the summer was so dry, the wheat crop failed. The price of bread rose, and many families went hungry.|cause|time|compare
  Athens was ruled by its citizens, who voted in an assembly. Sparta, by contrast, was ruled by two kings and a council of elders.|compare|cause|time
  Born in 1820, she left the farm at twelve. At twenty she was teaching, and at thirty she opened a school of her own.|time|problem|compare
  The first telephone call was made in 1876. Within ten years, cities had exchanges, and by 1900 there were over a million phones.|time|cause|problem
  Because the factory dumped waste into the lake, the fish died. As a result, the fishing village lost its living.|cause|compare|time
  The school's buses were always late because of one crowded road. The district changed the routes to side streets, and the buses arrived on time.|problem|cause|compare
  Alligators have wide, rounded snouts, while crocodiles have long, pointed ones. Alligators live in fresh water; many crocodiles live in salt water.|compare|time|problem
  In the morning the volcano rumbled. By noon ash was falling, and by evening the town had been emptied.|time|compare|problem
  Heavy rain soaked the hillside for a week. Consequently, the soil gave way and a mudslide closed the road.|cause|problem|compare
  The village had no clean water. Engineers dug a deep well and built a filter, and illness fell by half.|problem|time|compare
  Cats are independent and need little attention, whereas dogs need walks and company every day. Both can make loving pets.|compare|cause|problem
  The young queen took the throne at eighteen. Ten years later she had built a navy, and at forty she ruled half the coast.|time|problem|cause
  Since bees pollinate many crops, the loss of bees has driven up the price of fruit and nuts.|cause|compare|time
  Litter was choking the town's river. Volunteers set up nets and recycling points, and the water ran clear by summer.|problem|cause|time
  Paper books need no batteries and rest the eyes, but e-books can hold a whole library in one small device.|compare|problem|time
`);

const structure = topic("reading", {
  id: "comparing-the-structure-of-two-texts",
  title: ["Comparing the Structure of Two Texts", "比较两篇文本的结构"],
  summary: [
    "Compare how two texts on one subject are built, and say how each structure shapes the meaning and style of its text.",
    "比较同一题材的两篇文本是怎样组织的，说出各自的结构怎样塑造了文本的意思和风格。",
  ],
  intro: [
    "A news report on a flood puts the number of homes lost in its first sentence. A story about the same flood follows one family hour by hour and ends as the water reaches their door. The facts are alike; the **structures** are not, and so the texts do different things: one informs at once, the other builds suspense. Comparing structures shows you why each writer built the text that way.",
    "一篇关于洪水的新闻报道在第一句就写出被毁房屋的数目。一个关于同一场洪水的故事则逐小时跟随一家人，直到水漫到他们门口才结束。事实相似，**结构**却不同，所以两篇文本做的事也不同：一篇立刻告知，另一篇制造悬念。比较结构，就能看出每位作者为什么这样组织文本。",
  ],
  after: ["how-a-paragraph-is-built", "how-a-scene-or-stanza-fits"],
  points: [
    choose(
      "what-each-structure-does",
      ["What Each Structure Does", "各自的结构起什么作用"],
      [
        "First name how each text is built: in **time order**, from **cause to effect**, from a **problem to its solution**, by **comparing** two things, with the most important facts first, with a **flashback**, in stanzas or in dialogue. Then ask what each structure does for its text: time order lets a story build to a climax; the most important facts first serve a reader in a hurry; a flashback makes a memory carry the present; dialogue alone leaves us to judge characters by what they say and do.\n\n> **Watch out.** Keep each structure with its own text: the commonest slip is to give one text the other's shape.",
        "先说出每篇文本是怎样组织的：按**时间顺序**，从**原因到结果**，从**问题到解决办法**，通过**比较**两样东西，把最重要的事实放在最前面，用**倒叙**，分诗节，或者全用对话。再问每种结构为它的文本做了什么：时间顺序让故事一步步推向高潮；把最重要的事实放在前面方便匆忙的读者；倒叙让一段回忆承载现在；只用对话，让我们只能凭人物的言行去判断他们。\n\n> **注意。** 每种结构要配对自己的文本：最常见的错误是把一篇文本的结构安到另一篇上。",
      ],
      ["How do the two texts' structures differ, and what does each do?", "两篇文本的结构有什么不同，各起什么作用？"],
      `
      TEXT A: A news report on a storm begins with the damage and the number of homes flooded, then explains the storm's causes. TEXT B: A story about the same storm follows one family hour by hour and ends as the water reaches their door.|A puts the key facts first so readers learn them at once; B's hour-by-hour order builds suspense toward the climax.|A builds suspense hour by hour, while B gives the key facts at once.|A compares two storms, and B lists the storm's causes and effects.
      TEXT A: A biography of Marie Curie begins with her childhood in Warsaw and moves year by year to her two Nobel Prizes. TEXT B: An article opens with the problem of radiation sickness and shows how her discoveries both caused it and led to treatments for cancer.|A's time order shows a life unfolding; B's problem-and-solution order makes her work bear on a question that still matters.|A opens with a problem, while B tells her life year by year.|A compares Curie with other scientists, and B lists her prizes in order.
      TEXT A: A poem about a grandfather has three stanzas: his youth, his middle age and his old age. TEXT B: A short story about a grandfather begins at his funeral and flashes back to one summer day with his grandson.|The poem's stanzas mark the stages of a whole life; the story's flashback makes one remembered day carry the weight of the loss.|The poem begins at the funeral, while the story moves through the stages of his life.|Both texts tell his life in order from youth to old age, so they have the same effect.
      TEXT A: An editorial against a new highway states its claim, then gives three reasons, each in its own paragraph. TEXT B: A feature story on the highway alternates paragraphs between a farmer who will lose her land and the engineer who designed the road.|The editorial's claim-and-reasons order builds a case; the feature's alternating paragraphs let readers weigh two sides of the same road.|The editorial alternates between two people, while the feature states one claim with reasons.|Both texts tell the history of the highway in time order.
      TEXT A: A story about a murder is told by the murderer himself, all in one long confession. TEXT B: A newspaper account of a similar crime gives the police report, then the witness statements, then the trial.|The single confession traps us inside the narrator's mind; the account's sections build an outside, step-by-step view of the facts.|The story moves through report, witnesses and trial, while the account is one confession.|Both texts compare the murderer with the witnesses point by point.
      TEXT A: A science textbook explains the water cycle in numbered steps: evaporation, condensation, precipitation, collection. TEXT B: A poem about rain begins with a puddle drying in the sun and ends with the same puddle filling again in a storm.|The textbook's steps make the process easy to follow and remember; the poem's return to the puddle makes the cycle felt as a circle.|The textbook circles back to a puddle, while the poem lists numbered steps.|Both texts explain the cycle by comparing rain with snow.
      TEXT A: A short story about a race tells the last lap in very short sentences and one-line paragraphs. TEXT B: A sports report on the same race gives the results first, then a paragraph on each runner's time.|The story's short paragraphs speed up the pace to match the race; the report's results-first order serves readers who want the outcome.|The story gives the results first, while the report speeds up with short paragraphs.|Both texts hold back the winner until the last line.
      TEXT A: An essay on school uniforms sets the arguments for and against them side by side, point by point. TEXT B: A diary-style story follows a girl through her first week wearing a uniform.|The point-by-point comparison helps a reader judge the question; the diary's day-by-day order shows how one person's feelings change.|The essay goes day by day, while the story compares arguments point by point.|Both texts argue for uniforms, giving their reasons from most to least important.
      TEXT A: A sonnet about time builds its case for twelve lines and answers it in a closing couplet. TEXT B: A free-verse poem about time has no rhyme and lines of every length, and it breaks off in the middle of a thought.|The sonnet's couplet gives a neat, final answer; the free verse's broken lines make time feel uncertain and unfinished.|The sonnet breaks off mid-thought, while the free verse ends with a neat couplet.|Both poems are told as a flashback to the poet's childhood.
      TEXT A: A mystery novel reveals the thief only in its last chapter. TEXT B: A true-crime article on the same theft names the thief in its first sentence and spends the rest explaining how the police caught him.|The novel withholds the answer to keep suspense; the article gives it first, so the interest lies in how the case was solved.|The novel names the thief first, while the article withholds the answer.|Both texts are built as a problem followed by several possible solutions.
      TEXT A: A myth explains the seasons as a story: a goddess grieves each year while her daughter is in the underworld. TEXT B: A science article explains the seasons from cause to effect: the tilt of the Earth changes how directly sunlight strikes it.|The myth's story makes the seasons a pattern of loss and return; the article's cause and effect gives an explanation that can be tested.|The myth traces cause and effect, while the article tells a story of loss.|Both texts are built as a comparison of summer and winter.
      TEXT A: A play shows a family argument entirely through dialogue and stage directions. TEXT B: A short story tells the same argument through a narrator who reports what each person is thinking.|The play lets readers judge each character only by words and actions; the narrator takes readers into thoughts the characters never say.|The play reports each character's thoughts, while the story uses only dialogue.|Both texts tell the argument in time order, so they show exactly the same things.
      TEXT A: A biography of Gandhi begins with the Salt March and then goes back to his childhood. TEXT B: An encyclopedia entry on Gandhi moves from his birth to his death in order.|A opens with his most dramatic moment to grip the reader, then explains how he came to it; B's time order gives a clear, complete record.|A tells his life strictly in order, while B opens with the Salt March.|Both begin with his birth, so they have the same effect.
      TEXT A: A report on plastic waste states the problem, then lists three solutions with their costs. TEXT B: A story follows one plastic bottle from a shop to the stomach of a whale.|A's problem-and-solution order helps readers weigh choices; B's journey makes the harm vivid and personal.|A follows one bottle on its journey, while B lists solutions and costs.|Both list solutions, so they have the same effect.
      TEXT A: A letter of complaint gives its demand in the first line, then the facts that support it. TEXT B: A story about the same complaint begins with the small annoyances that build up to the final anger.|A puts the demand first so the reader knows at once what is wanted; B's build-up lets the reader feel the frustration grow.|A builds up slowly to the anger, while B gives the demand first.|Both state the demand in the last line, so they have the same effect.
      TEXT A: A travel guide to Rome is organized by neighborhood. TEXT B: A travel memoir of Rome follows the writer day by day.|A's sections by place make it easy to look up what to see; B's daily order shares the writer's experience as it unfolded.|A follows the writer day by day, while B is organized by neighborhood.|Both are organized by place, so they have the same effect.
      TEXT A: A ballad tells a shipwreck in rhymed stanzas with a repeated refrain. TEXT B: A ship's log records the same wreck hour by hour in short notes.|The ballad's refrain turns the wreck into a lament to be remembered and sung; the log's notes give a plain, exact record.|The log uses a refrain, while the ballad gives exact times.|Both are plain records, so they have the same effect.
      TEXT A: An article on the moon landing compares the Soviet and American space programs point by point. TEXT B: A story about the landing is told from inside the cockpit in the final minutes.|A's point-by-point comparison helps readers judge the race; B's close, timed view makes the landing tense and immediate.|A is told from inside the cockpit, while B compares two programs.|Both compare two programs, so they have the same effect.
      TEXT A: A fable ends with a stated moral in one sentence. TEXT B: A modern short story with the same events ends without saying what it means.|The fable's stated moral makes the lesson unmistakable; the open ending of the story leaves readers to draw the meaning themselves.|The story states its moral, while the fable leaves it open.|Both state the moral, so they have the same effect.
      TEXT A: A recipe lists ingredients first and then numbered steps. TEXT B: A food memoir describes the same dish through a grandmother's kitchen on one winter night.|A's lists let cooks follow it exactly; B's scene makes the dish a memory full of feeling.|A describes a winter night, while B lists ingredients and steps.|Both are numbered lists, so they have the same effect.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Name the structure of TEXT A of *${shown.slice(8, 60)}…* and then of TEXT B, and ask of each: what would be lost if it were built the other way?`,
        `${right}\n\n**检验。** 先说出文本 A 的结构，再说出文本 B 的结构，分别问：如果换成另一种组织方式，会失去什么？`,
      ],
      [
        ["*{wrong}* gives each text the other's structure.", "*{wrong}* 把两篇文本的结构弄反了。"],
        ["*{wrong}* misnames how the texts are built.", "*{wrong}* 说错了文本的组织方式。"],
      ],
    ),
    type(
      "naming-the-order",
      ["Naming the Order", "说出组织顺序"],
      [
        "Four orders cover most short informational texts: **time** (dates and *then*, *later*, *at twenty*), **cause** and effect (*because*, *since*, *as a result*), **problem** and solution (a difficulty, then what was done about it) and **compare** (*while*, *by contrast*, two things side by side).\n\n> **Watch out.** Cause and effect and problem and solution both tell why something happened; only problem and solution adds what people did to fix it.",
        "大多数简短的说明性文本用四种顺序之一：**time**（时间：日期，以及 *then*、*later*、*at twenty* 等），**cause**（因果：*because*、*since*、*as a result*），**problem**（问题与解决：先有困难，再说怎样解决），**compare**（比较：*while*、*by contrast*，两样东西并列）。\n\n> **注意。** 因果和问题与解决都讲事情为什么发生；只有问题与解决还说出人们为解决它做了什么。",
      ],
      [
        "Type how this text is ordered, with one of the words time, cause, problem or compare.",
        "键入这段文本的组织顺序，用 time、cause、problem 或 compare 中的一个词。",
      ],
      orderLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** Find the words in *${shown}* that join its sentences: they show the ${right} order.`,
        `${right}\n\n**检验。** 找出这段文本中连接各句的词语：它们显示出 ${right} 的顺序。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* does not fit: the sentences are joined by ${right}, not by ${wrong}.`,
          `*${wrong}* 不对：各句是按 ${right} 连接的，而不是按 ${wrong}。`,
        ),
    ),
  ],
});

const theme = topic("reading", {
  id: "theme-in-plot-and-character",
  title: ["Theme in Plot and Character", "情节与人物中的主题"],
  summary: [
    "Trace how a theme develops over a story through what happens and how a character changes, rather than only naming its subject.",
    "追踪主题怎样通过发生的事和人物的变化在故事中逐步展开，而不只是说出故事的题材。",
  ],
  intro: [
    "*A story about a science fair* names a subject. *Accepting help can make us stronger* names a theme. A story does not state its theme; it **develops** it: a character fails alone at the start, works with others in the middle, and wins at the end, and the change from one to the other carries the message. To trace a theme, follow what the character does and learns from event to event.",
    "*一个关于科学展的故事*说出的是题材，*接受帮助能让我们更强大*说出的才是主题。故事不会直接说出主题，而是**发展**它：人物开头独自失败，中间与人合作，最后获胜，从前者到后者的变化承载了寓意。要追踪主题，就跟着人物从一件事到下一件事，看他做了什么、懂得了什么。",
  ],
  after: ["theme", "how-incidents-propel-the-action"],
  points: [
    choose(
      "how-the-theme-grows",
      ["How the Theme Grows", "主题怎样展开"],
      [
        "Read the story for its turning points: where the character starts, what happens to change things, and where the character ends. Then join them to the theme: the start shows the problem, the events push the character, and the end shows the lesson learned or the price of not learning it. A good statement of how a theme develops names the events **and** says what they show.\n\n> **Watch out.** A sentence that names the subject (*a story about a trip*) or retells the events without saying what they show has not yet traced the theme.",
        "找出故事的转折点：人物从哪里开始，发生了什么改变了局面，人物最后到了哪里。再把它们和主题联系起来：开头显示问题，事件推动人物，结尾显示学到的道理，或不肯学的代价。说明主题怎样展开，好的说法既要说出事件，**也**要说出它们显示了什么。\n\n> **注意。** 只说出题材（*一个关于旅行的故事*），或者只复述事件却不说它们显示了什么，都还没有追踪主题。",
      ],
      ["Which sentence best traces how the plot and the character develop the theme?", "哪一句最好地说明了情节和人物怎样发展主题？"],
      `
      STORY: Mara mocks a new student's accent. On a trip abroad, she gets lost and is laughed at when she tries the language, and a stranger helps her patiently. Back home, she sits with the new student at lunch. THEME: Facing what others face teaches us empathy.|Mara's mockery, her own embarrassment abroad and the stranger's patience lead her to change, so the plot shows empathy learned through experience.|The story is about a trip abroad and the difficulty of learning a language.|Mara goes abroad, gets lost, and a stranger helps her find her way back to the hotel.
      STORY: A king hoards grain during a famine while his people starve. They rise up, and the palace burns, and the king dies alone among his full storerooms. THEME: Greed destroys the greedy.|The king's hoarding drives the people to revolt, and his death among full storerooms shows that what he hoarded could not save him.|The story is about a king, a famine and a palace.|There is a famine, the people revolt, and the palace burns down with the king inside.
      STORY: Jun refuses all help with his science project and fails. For the next project he works with two classmates, who catch his mistakes, and they win the fair. THEME: Accepting help can make us stronger.|Jun's failure alone and his success with others are set side by side, so his change from refusing help to accepting it carries the theme.|The story is about a school science fair and its prizes.|Jun does one project alone and another with two classmates, and the second one wins.
      STORY: In a desert town where water is rationed, an old woman secretly waters a garden. Her neighbors resent her, until the drought ends and her saved seeds replant the whole valley. THEME: Hope means preparing for a future others cannot yet see.|The neighbors' resentment and the seeds that replant the valley show her quiet hope proving wiser than their despair.|The story is about a desert town and its water.|An old woman waters a garden, her neighbors are angry, and then the drought ends.
      STORY: Leo lies to cover up a broken window. Each lie needs another, until his best friend is blamed. Leo confesses, loses a month of pocket money, and feels free. THEME: Dishonesty grows until the truth is the only way out.|Each lie forces another until a friend suffers, and Leo's relief after confessing shows that only the truth could end it.|The story is about a broken window and pocket money.|Leo breaks a window, tells several lies, and then admits what he did.
      STORY: A soldier comes home from war to a village that cheers him, but he cannot sleep. Only when he begins to plant an orchard does he find peace. THEME: Healing comes from making something new, not from praise.|The cheering fails to help him while planting the orchard does, so the contrast shows where healing really comes from.|The story is about a soldier and his village.|A soldier returns home, the village cheers, and he plants an orchard.
      STORY: Two brothers quarrel over their father's farm and divide it with a stone wall. Years later, a flood threatens both halves, and they tear down the wall to build a dike together. THEME: A shared danger can heal old divisions.|The wall shows the brothers' division, and tearing it down to fight the flood shows a common danger bringing them back together.|The story is about a farm, a wall and a flood.|Two brothers build a wall, a flood comes, and they build a dike.
      STORY: A girl wins a singing contest by copying a famous singer's style, but feels empty. The next year she sings in her own voice and loses, yet she is happy. THEME: Being true to yourself matters more than winning.|Her empty win and her happy loss reverse what we expect, so the plot shows that her own voice matters more to her than the prize.|The story is about a singing contest and a famous singer.|A girl wins one contest, then loses the next one the following year.
      STORY: A scientist warns that the town's dam is cracking. The mayor dismisses her so as not to spoil the summer festival, and during the festival the dam breaks. THEME: Ignoring an unwelcome truth leads to disaster.|The mayor's refusal to hear the warning and the flood that follows show that ignoring the truth only delays the disaster.|The story is about a dam, a mayor and a summer festival.|A scientist warns the mayor about the dam, and later the dam breaks.
      STORY: A rich merchant's son shares his lunch every day with a hungry boy. Years later, the merchant loses everything, and the hungry boy, now a successful baker, takes the family in. THEME: Kindness given freely is often returned.|The son's daily kindness and the baker's welcome years later are linked, so the ending shows the kindness coming back.|The story is about a merchant, his son and a bakery.|A boy shares his lunch, the merchant becomes poor, and a baker takes the family in.
      STORY: A shy boy who writes down stories he overhears is mocked for it. Later, his stories win the town's prize, and the boys who mocked him ask to be in his book. THEME: Quiet attention to others is a strength.|The mockery at the start and the prize at the end show his quiet listening turning out to be his gift.|The story is about a notebook and a town prize.|A boy writes stories, some boys mock him, and he wins a prize.
      STORY: A climber leaves her slower partner behind to reach the summit first. At the top, alone, she feels nothing, and on the way down she turns back to help him. THEME: Success means little when it is gained by abandoning others.|Her empty moment at the summit and her choice to turn back show her learning that the win was worth nothing alone.|The story is about two climbers and a mountain.|A climber reaches the summit alone and then climbs back down to her partner.
      STORY: A boy boasts that he needs no one and refuses to join the village's harvest. When a storm flattens his field, the villagers bring in his crop with theirs, and next year he is the first to help. THEME: No one stands entirely alone.|His boast, his loss and the villagers' help lead him to change, so the plot shows him learning that he depends on others.|The story is about a village, a harvest and a storm.|A boy refuses to help with the harvest, a storm flattens his field, and the villagers help him.
      STORY: A girl hides her grandmother's foreign recipes from her friends. When her friends taste the dishes at a school fair, they ask for more, and she begins cooking them proudly. THEME: Pride in where we come from can replace shame.|Her hiding, the friends' delight and her new pride are set in order, so her change carries the theme.|The story is about food at a school fair.|A girl hides recipes, her friends taste the food and she cooks it again.
      STORY: A town cuts down its old forest to build a mall. Within ten years, floods wash through the bare hills, and the townspeople begin planting trees again. THEME: Harming nature brings harm back to us.|The cutting, the floods and the replanting form a chain of cause and result that shows the theme.|The story is about a forest, a mall and floods.|A town cuts trees, floods come and the people plant trees.
      STORY: A champion runner mocks a younger rival. In the final race she trips, and the rival stops to help her up, losing the race. The champion gives the rival her medal. THEME: Kindness is a greater victory than winning.|The mockery, the rival's sacrifice and the gift of the medal reverse who seems the real winner, carrying the theme.|The story is about a race and a medal.|A runner mocks a rival, trips, is helped and gives away her medal.
      STORY: A poor fisherman finds a pearl and refuses to sell it, dreaming of riches. Thieves hunt him, his boat is burned, and at last he throws the pearl back into the sea. THEME: Greed for wealth can destroy what we already have.|Each step of his clinging to the pearl costs him more, until he gives it up, so the plot builds the theme.|The story is about a fisherman, a pearl and thieves.|A fisherman finds a pearl, thieves chase him and he throws it away.
      STORY: Twin sisters compete for their mother's praise. When the mother falls ill, they must nurse her together, and they discover they work best side by side. THEME: Shared trouble can turn rivals into partners.|Their rivalry, the illness and their teamwork show the change from competing to cooperating.|The story is about twin sisters and their mother.|Two sisters compete, their mother falls ill and they care for her.
      STORY: An old teacher is forced to retire. Lonely, he starts tutoring neighborhood children for free, and his small kitchen fills with students. THEME: A purpose can be found at any age.|His forced retirement, his loneliness and his new work are set in order, so his discovery carries the theme.|The story is about an old teacher and his kitchen.|A teacher retires, feels lonely and tutors children.
      STORY: A prince disguises himself as a beggar to learn about his kingdom. He is turned away by the rich and fed by the poor, and as king he lowers the taxes on the poor. THEME: Seeing life from below teaches justice.|His disguise, the way he is treated and his later law link experience to just action, carrying the theme.|The story is about a prince, beggars and taxes.|A prince disguises himself, is fed by the poor and lowers their taxes.
      `,
      (right) => [
        `${right}\n\n**Check.** The answer names where the character starts, what happens and where the character ends, and says what that change shows about the theme.`,
        `${right}\n\n**检验。** 这个答案说出了人物从哪里开始、发生了什么、最后到了哪里，并说出这种变化显示了主题的什么。`,
      ],
      [
        [
          "*{wrong}* names the subject but not how the story develops a message about it.",
          "*{wrong}* 只说出了题材，没有说出故事怎样展开关于它的寓意。",
        ],
        [
          "*{wrong}* retells the events without saying what they show about the theme.",
          "*{wrong}* 只复述了事件，没有说出它们显示了主题的什么。",
        ],
      ],
    ),
  ],
});

const analogy = topic("reading", {
  id: "analogies-and-allusions-in-word-choice",
  title: ["Analogies and Allusions in Word Choice", "用词中的类比与典故"],
  summary: [
    "Tell what a writer's analogy or allusion adds to the meaning and the tone of a sentence.",
    "说出作者使用的类比或典故给句子的意思和语气增添了什么。",
  ],
  intro: [
    "*The new mall was a Trojan horse.* In five words, the writer warns that a welcome gift hid a danger, and sounds bitter about it. An **analogy** explains one thing through a likeness to another; an **allusion** borrows a famous story. Either way, the writer's choice carries both a **meaning** and a **tone**, an attitude you can hear.",
    "*The new mall was a Trojan horse.*（新商场是一匹特洛伊木马。）作者只用了五个词，就警告说一份受欢迎的礼物里藏着危险，而且语气带着苦涩。**类比**借与另一事物的相似来解释一件事；**典故**借用一个著名的故事。无论哪种，作者的选择都同时带着**意思**和**语气**，也就是你能听出的态度。",
  ],
  after: ["allusion", "tone-and-mood"],
  points: [
    choose(
      "what-the-comparison-adds",
      ["What the Comparison Adds", "比较带来了什么"],
      [
        "For an **allusion**, recall the story it names and ask which part fits: the Trojan horse is a gift with enemies inside; David is the small fighter who beats a giant. For an **analogy**, find what the two things share: a memory like a sieve lets things through. Then hear the tone: is the writer warning, admiring, mocking, anxious or simply explaining?\n\n> **Watch out.** Never read the comparison literally: a *Pandora's box* in a speech is not a box, and a memory like a sieve has no holes.",
        "遇到**典故**，回想它提到的故事，问哪一部分与此相合：特洛伊木马是藏着敌人的礼物；大卫是打败巨人的弱小战士。遇到**类比**，找出两样东西的共同点：像筛子一样的记忆会漏掉东西。然后听出语气：作者是在警告、赞美、嘲讽、焦虑，还是只是在解释？\n\n> **注意。** 绝不按字面理解比较：演讲中的 *Pandora's box* 不是盒子，像筛子的记忆也没有洞。",
      ],
      ["What does the analogy or allusion add to the sentence's meaning and tone?", "这个类比或典故给句子的意思和语气增添了什么？"],
      `
      "The new mall was a Trojan horse: it arrived with free concerts and left the old main street empty."|It warns that a welcome gift hid a danger, giving the sentence a bitter, warning tone.|It praises the mall as a victory for the town, in a proud, cheerful tone.|It means that the mall was built of wood and pulled into town.
      "Building the new school on a budget this small is like trying to fill a bathtub with a teaspoon."|It makes the task seem hopelessly slow, giving a frustrated, mocking tone.|It shows that the job will be quick and easy, in a confident tone.|It says that the builders will carry water in teaspoons.
      "When the coach benched her best player before the final, she had crossed the Rubicon."|It recalls Caesar's step that could not be taken back, marking a bold decision in a tense, serious tone.|It suggests the decision could easily be undone, in a relaxed tone.|It means that the coach walked across a river.
      "The senator's speech opened Pandora's box: once he raised the old scandal, a dozen new ones flew out."|It recalls troubles let loose that cannot be put back, in an alarmed tone.|It shows that the speech settled every scandal, in a relieved tone.|It means that the senator opened a box during his speech.
      "The tiny startup took on the giant tech firm, a David facing Goliath."|It casts the startup as the small hero who beats a giant, so readers root for it.|It casts the startup as the bully, so readers turn against it.|It means that the company's founders fought with a sling.
      "His memory is a sieve; names pour through it before he can catch them."|It shows how little he keeps hold of, in a light, teasing tone.|It praises how much he remembers, in an admiring tone.|It says that his head is full of holes.
      "The negotiator was an Odysseus, finding a clever way around every obstacle."|It recalls the cunning hero of Homer, praising his cleverness in an admiring tone.|It mocks the negotiator as slow and clumsy.|It means that he sailed home from a long war.
      "Waiting for the test results felt like the sword of Damocles hanging over our heads."|It recalls a danger that could fall at any moment, giving an anxious, tense tone.|It shows that everyone felt safe and relaxed while they waited.|It says that a sword was hung above the waiting room.
      "A cell is like a city: the nucleus is city hall, giving orders, and the mitochondria are the power plants."|It makes an unfamiliar thing clear through a familiar one, in a plain, teaching tone.|It makes the cell seem frightening and impossible to understand.|It says that cells contain real buildings and power plants.
      "After the scandal, the mayor's good name, like Humpty Dumpty, could not be put together again."|It shows his reputation broken beyond repair, in a rueful, mocking tone.|It suggests his good name would soon be good as new, in a hopeful tone.|It means that the mayor fell off a wall.
      "She had the Midas touch: every shop she opened turned a profit."|It recalls the king whose touch made gold, praising her success in an admiring tone.|It suggests that everything she touched was ruined, in a mournful tone.|It means that the shops she touched turned into gold.
      "Opening the old trunk was like opening a time capsule from our grandmother's girlhood."|It shows the trunk keeping a moment of the past, in a warm, wondering tone.|It makes the trunk seem dull and empty, in a bored tone.|It says that the trunk had been buried to be dug up on a set date.
      "The council's promise of lower taxes was a mirage: the closer we got, the more it vanished."|It shows the promise as an illusion that disappears, giving a disappointed, skeptical tone.|It praises the promise as real and near, in a hopeful tone.|It means that the council met in a desert.
      "The old factory was the heart of the town, and when it closed, the streets went quiet."|It shows how much the town's life depended on the factory, in a sad, reflective tone.|It suggests the factory did not matter, in a careless tone.|It means that the factory pumped blood.
      "Learning the new software was a marathon, not a sprint."|It shows that the task needs steady effort over a long time, in a patient, encouraging tone.|It shows the task will be over in seconds, in an excited tone.|It means that workers ran a race to learn it.
      "His excuse was an Achilles' heel in an otherwise strong argument."|It recalls the hero's one weak spot, showing a single flaw in a strong case, in a critical tone.|It praises the excuse as the strongest part, in an admiring tone.|It means that his argument hurt his foot.
      "The library is a lighthouse in a sea of misinformation."|It shows the library guiding people safely to truth, in an admiring, hopeful tone.|It warns that the library spreads false ideas, in an angry tone.|It means that the library stands by the sea.
      "The negotiations became a game of chicken, each side waiting for the other to swerve."|It shows a dangerous standoff where neither side will back down, in a tense tone.|It shows the talks as relaxed and friendly, in a cheerful tone.|It means that the negotiators played a farm game.
      "Her first novel was a phoenix, rising from the ashes of three rejected drafts."|It recalls the bird reborn from fire, showing success born from failure, in a triumphant tone.|It shows the novel burning and failing, in a gloomy tone.|It means that the novel was about a bird.
      "The rumor spread like a virus through the school, infecting every conversation."|It shows the rumor spreading fast and harmfully, in an uneasy, critical tone.|It shows the rumor fading quickly, in a calm tone.|It means that students caught a cold.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Read ${shown} again with the comparison replaced by its plain meaning: the sentence still makes sense, but the feeling the comparison carried is gone.`,
        `${right}\n\n**检验。** 把比较换成它的字面意思再读一遍：句子仍然讲得通，但比较带来的感情不见了。`,
      ],
      [
        ["*{wrong}* turns the feeling of the comparison around.", "*{wrong}* 把比较所带的感情弄反了。"],
        ["*{wrong}* reads the comparison literally.", "*{wrong}* 按字面理解了比较。"],
      ],
    ),
  ],
});

const media = topic("reading", {
  id: "print-or-video-or-audio",
  title: ["Print or Video or Audio", "印刷、视频还是音频"],
  summary: [
    "Weigh the advantages and drawbacks of presenting a topic in print, in video, in audio or in multimedia.",
    "权衡用印刷文字、视频、音频或多媒体呈现一个题目的长处和短处。",
  ],
  intro: [
    "How the heart pumps blood is hard to see in a paragraph and easy to see in an animation, but a viewer cannot easily stop the video to study one label. Every **medium** has strengths and drawbacks: print can be reread and studied, video shows movement, audio carries a voice, and multimedia combines them at the risk of distracting. Choosing well means asking what this topic needs.",
    "心脏怎样泵血，用一段文字很难看清，用动画却一目了然；但观众很难把视频停下来仔细看一个标注。每种**媒介**都有长处和短处：印刷文字可以反复读、仔细研究，视频能呈现运动，音频能传达声音，多媒体把它们结合起来，却可能让人分心。选得好，就要问这个题目需要什么。",
  ],
  after: ["information-in-several-media"],
  points: [
    choose(
      "advantage-and-drawback",
      ["Advantage and Drawback", "长处与短处"],
      [
        "Ask what the topic needs to be understood: **movement** or a process (video and animation), **exact words** to study and quote (print), a **voice** and its feeling (audio), **numbers** to explore (an interactive chart), or several kinds of evidence together (multimedia). The advantage is what the medium gives the topic; the drawback is what the topic needs that the medium cannot give, or what the medium adds that gets in the way.\n\n> **Watch out.** Judge this medium for this topic: an option may name a real strength, but one that belongs to a different medium.",
        "先问这个题目需要什么才能被理解：**运动**或过程（视频和动画），可以研究和引用的**原话**（印刷文字），**声音**和其中的感情（音频），可以探索的**数字**（交互图表），或者几种证据放在一起（多媒体）。长处是这种媒介给了题目什么；短处是题目需要而这种媒介给不了的，或者媒介带来的干扰。\n\n> **注意。** 要就这个题目评判这种媒介：有的选项说的长处确实存在，却属于另一种媒介。",
      ],
      ["What is an advantage of this medium for this topic, and what is a drawback?", "就这个题目而言，这种媒介有什么长处，有什么短处？"],
      `
      How the heart pumps blood, shown as an animated video.|Advantage: the motion of the valves and the blood can be seen; drawback: viewers cannot easily stop to study one label or reread a step.|Advantage: readers can study each word at their own pace; drawback: it cannot show any movement.|Advantage: it costs nothing to make; drawback: it shows nothing a still diagram could not show.
      A detailed case for a new city budget, presented as a printed report.|Advantage: readers can study the figures and reread the argument at their own pace; drawback: many people will never read a long document.|Advantage: viewers can watch the money move; drawback: the report cannot be reread.|Advantage: the report is short and quick; drawback: it cannot contain numbers.
      A grandmother's memories of the war, recorded as an audio interview.|Advantage: her voice, her pauses and her feelings come through; drawback: there are no pictures, and one fact is hard to find again.|Advantage: readers can skim it for one fact at once; drawback: her voice is lost.|Advantage: it shows maps of every place she names; drawback: it is too short to hold her story.
      News of a storm as it happens, on a website updated every few minutes.|Advantage: it can add new reports and maps minute by minute; drawback: early reports may be wrong and later corrected.|Advantage: it is printed once and never changes; drawback: it cannot be read on a phone.|Advantage: every report is checked for days before it appears; drawback: it has no maps.
      How to tie climbing knots, taught in a booklet of step-by-step photos.|Advantage: learners can hold each step in view and copy it at their own pace; drawback: still photos may not show how the rope moves between steps.|Advantage: it shows the rope moving in real time; drawback: learners cannot look back at a step.|Advantage: it needs no pictures at all; drawback: it is too long to carry.
      A famous civil-rights speech, published as a printed transcript.|Advantage: readers can examine the exact words and quote them; drawback: the speaker's voice and the crowd's response are lost.|Advantage: listeners hear every rise and pause of the voice; drawback: the exact words cannot be checked.|Advantage: it shows the crowd's faces; drawback: it leaves out most of the words.
      A campaign to save a forest, presented as a web page with photos, maps and video.|Advantage: it combines several kinds of evidence in one place; drawback: so many pieces can distract, and readers need a device and a connection.|Advantage: it is plain text with nothing to distract; drawback: it has no pictures of the forest.|Advantage: it can be read anywhere without power; drawback: it holds only one kind of evidence.
      The moves of a chess opening, explained in a podcast.|Advantage: listeners can learn while walking or riding; drawback: without a board or a diagram, the moves are hard to follow.|Advantage: the diagrams show every move clearly; drawback: listeners cannot hear the explanation.|Advantage: it shows the pieces moving on a board; drawback: it is too short to cover the opening.
      A short story, performed as a radio drama.|Advantage: actors' voices and sound effects build the mood; drawback: listeners lose the narrator's descriptions and their own pace of reading.|Advantage: listeners can reread any sentence they missed; drawback: there are no voices.|Advantage: it shows the setting in pictures; drawback: it leaves out the dialogue.
      A century of data on rising sea levels, shown as an interactive chart online.|Advantage: readers can explore the numbers year by year and place by place; drawback: readers who do not know how to read it may misread it without an explanation.|Advantage: it tells a moving personal story; drawback: it contains no numbers.|Advantage: it cannot be changed or explored, so it is always clear; drawback: it shows only one year.
      First aid for burns, presented as a poster on a kitchen wall.|Advantage: the key steps can be seen at a glance in an emergency; drawback: there is little room for detail or exceptions.|Advantage: it explains every exception in full; drawback: it takes a long time to read in an emergency.|Advantage: it plays a recorded voice; drawback: it cannot be seen from across the room.
      A debate between two candidates, broadcast as live video.|Advantage: viewers can judge how each candidate answers under pressure; drawback: looks and delivery may sway viewers more than the arguments do.|Advantage: readers can study every word at their own pace; drawback: no one can see the candidates.|Advantage: it is edited to show only the best answers; drawback: it is not live.
      The life cycle of a frog, shown as a time-lapse video.|Advantage: weeks of change can be watched in a minute; drawback: viewers cannot pause on the names of each stage as easily as in a labeled diagram.|Advantage: readers can study every label at their own pace; drawback: it shows nothing changing.|Advantage: it is cheap to print; drawback: it cannot show frogs at all.
      A recipe for bread, given as a printed card with numbered steps.|Advantage: cooks can follow each step at their own pace and check amounts; drawback: it cannot show how the dough should look and feel.|Advantage: viewers can watch the dough rise; drawback: the steps cannot be reread.|Advantage: it plays music while you cook; drawback: it lists no amounts.
      A scientist's explanation of black holes, given as a public lecture with slides.|Advantage: the speaker can explain with pictures and answer questions live; drawback: listeners cannot slow down or reread a hard point.|Advantage: readers can go back over each sentence; drawback: it has no pictures.|Advantage: it is short and needs no speaker; drawback: it contains no ideas.
      A soldier's letters home from the front, collected in a printed book.|Advantage: readers can reread his exact words and follow his thoughts over time; drawback: his voice and the sounds of the war are absent.|Advantage: listeners hear his voice and the guns; drawback: the words cannot be reread.|Advantage: it shows maps of every battle; drawback: it has no letters.
      The rules of a new board game, explained in a short video.|Advantage: players can see a turn played out; drawback: they must scroll back to check a single rule.|Advantage: players can find any rule instantly on the page; drawback: it shows no play.|Advantage: it needs no screen; drawback: it is too long to watch.
      A city's history, told as a guided walking tour.|Advantage: visitors stand where events happened and can ask questions; drawback: they cannot revisit a detail later or go at their own pace.|Advantage: readers can study it at home at any pace; drawback: it shows no places.|Advantage: it is written down; drawback: the guide cannot speak.
      A poem, recorded as a reading by its author.|Advantage: listeners hear the author's own rhythm and emphasis; drawback: they cannot see the line breaks and the shape on the page.|Advantage: readers see every line break; drawback: the author's voice is lost.|Advantage: it shows pictures of the poem's subject; drawback: it has no words.
      Results of a school survey on lunch, shown as a single pie chart.|Advantage: the share of each answer is clear at a glance; drawback: it cannot show reasons or changes over time.|Advantage: it explains each student's reasons in detail; drawback: no numbers appear.|Advantage: it shows how the answers changed every year; drawback: it is hard to see.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Ask what *${shown}* needs a reader or viewer to grasp, then what this medium gives it and what it leaves out.`,
        `${right}\n\n**检验。** 问一问这个题目需要读者或观众掌握什么，再看这种媒介给了它什么、漏掉了什么。`,
      ],
      [
        ["*{wrong}* gives this medium the strengths and weaknesses of another.", "*{wrong}* 把另一种媒介的长处和短处安到了这种媒介上。"],
        ["*{wrong}* misjudges what this medium does for this topic.", "*{wrong}* 错误地判断了这种媒介对这个题目的作用。"],
      ],
    ),
  ],
});

// Three words of one denotation, and the one that praises: shown|right|wrong|wrong
const favorableLines = rows(`
  cheap, stingy, thrifty|thrifty|cheap|stingy
  nosy, curious, prying|curious|nosy|prying
  arrogant, cocky, confident|confident|arrogant|cocky
  skinny, slender, scrawny|slender|skinny|scrawny
  odor, stench, aroma|aroma|odor|stench
  stubborn, determined, pigheaded|determined|stubborn|pigheaded
  childish, juvenile, youthful|youthful|childish|juvenile
  notorious, famous, infamous|famous|notorious|infamous
`);

const connotation = topic("vocabulary", {
  id: "connotation-and-denotation",
  title: ["Connotation and Denotation", "内涵义与外延义"],
  summary: [
    "Tell apart words that share a denotation, their dictionary meaning, by their connotations, the feelings they carry.",
    "区分外延义（词典意义）相同的词在内涵义上的差别，即它们所带的感情。",
  ],
  intro: [
    "*Thrifty*, *cheap* and *stingy* share a **denotation**: each describes someone who spends little. But their **connotations**, the feelings around them, differ: *thrifty* praises, *cheap* hints at poor quality or meanness, and *stingy* condemns. A writer who picks one has chosen an attitude, and a careful reader hears it.",
    "*Thrifty*、*cheap* 和 *stingy* 的**外延义**相同：都形容花钱少的人。但它们的**内涵义**，也就是词周围的感情，各不相同：*thrifty* 是称赞，*cheap* 暗示质量差或小气，*stingy* 是谴责。作者选了哪一个，就选了一种态度；细心的读者能听出来。",
  ],
  after: ["connotation-and-precise-words"],
  points: [
    choose(
      "the-feeling-the-word-carries",
      ["The Feeling the Word Carries", "词所带的感情"],
      [
        "Find what the writer's word shares with its near-synonyms, the denotation, and then what sets it apart, the connotation: favorable, unfavorable or neutral, and how strongly. *Aroma*, *smell* and *stench* all name something the nose notices; *aroma* invites, *smell* is neutral and *stench* repels.\n\n> **Watch out.** Saying only what the words share misses the point: the writer chose this word for the feeling it adds.",
        "先找出作者用的词与近义词共有的东西，即外延义；再找出让它不同的东西，即内涵义：褒义、贬义还是中性，程度有多强。*Aroma*、*smell* 和 *stench* 都指鼻子闻到的东西；*aroma* 吸引人，*smell* 是中性的，*stench* 令人厌恶。\n\n> **注意。** 只说出这些词的共同之处就抓不住要点：作者选这个词，是为了它增添的感情。",
      ],
      ["What does the writer's word suggest that its near-synonyms would not?", "作者用的词暗示了什么，是它的近义词不会暗示的？"],
      `
      The *aroma* drifted from the kitchen. (Near-synonyms: smell, stench)|A pleasant smell that draws the reader in.|An offensive smell that drives people away.|Only that there was some smell, with no feeling either way.
      A *scrawny* dog waited by the gate. (Near-synonyms: thin, slender)|That the dog is unhealthily thin and pitiful.|That the dog is gracefully thin and elegant.|Only that the dog weighs little, with no feeling either way.
      A *mob* gathered outside the courthouse. (Near-synonyms: crowd, gathering)|That the people are disorderly and threatening.|That the people are friendly and peaceful.|Only that many people were there, with no feeling either way.
      The *confident* captain spoke to the team. (Near-synonyms: proud, arrogant)|That her belief in herself is healthy and admirable.|That she scornfully thinks herself better than others.|Only that she believed in herself, neither good nor bad.
      He bought a *cheap* coat for the winter. (Near-synonyms: inexpensive, economical)|That the coat is poorly made as well as low in price.|That the coat was a sensible bargain.|Only that the coat cost little, with no feeling either way.
      Our *youthful* grandmother still hikes every week. (Near-synonyms: childish, young)|That she has a lively, fresh energy.|That she behaves in a silly, immature way.|Only that she is not old, with no feeling either way.
      The town was *notorious* for its traffic jams. (Near-synonyms: famous, well-known)|That the town is known for something bad.|That the town is admired for something good.|Only that many people know of the town.
      The police *interrogated* the witness for hours. (Near-synonyms: questioned, asked)|That the questioning was harsh and aggressive.|That the questioning was gentle and friendly.|Only that questions were asked, with no feeling either way.
      After the long trip, they were glad to be *home*. (Near-synonyms: house, residence)|Warmth and a sense of belonging.|A cold, official building.|Only the building where they live, with no feeling either way.
      My *nosy* neighbor asked about my new job. (Near-synonyms: curious, inquisitive)|That the neighbor is rudely prying into my business.|That the neighbor is eager to learn, in an admirable way.|Only that the neighbor wanted to know something.
      The dancer was *slender* and strong. (Near-synonyms: skinny, bony)|That she is attractively thin.|That she is unhealthily thin.|Only that she is thin, with no feeling either way.
      The *regime* closed the newspapers. (Near-synonyms: government, administration)|That the rulers are harsh and unjust.|That the rulers were fairly chosen and well liked.|Only the people who govern, with no feeling either way.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Put each near-synonym in place of the word in *${shown.slice(0, shown.indexOf(" (Near"))}*: the facts stay the same, but the feeling changes.`,
        `${right}\n\n**检验。** 用每个近义词替换句中的这个词：事实不变，感情却变了。`,
      ],
      [
        ["*{wrong}* gives the opposite feeling, that of a near-synonym.", "*{wrong}* 给出了相反的感情，那是近义词的感情。"],
        [
          "*{wrong}* gives only the shared denotation and misses the feeling the word adds.",
          "*{wrong}* 只给出了共同的外延义，漏掉了这个词增添的感情。",
        ],
      ],
    ),
    type(
      "the-favorable-word",
      ["The Favorable Word", "褒义的词"],
      [
        "Three words with one denotation can range from praise to blame: *thrifty*, *cheap*, *stingy*; *curious*, *nosy*, *prying*. To praise a person, a writer picks the word with the favorable connotation.\n\n> **Watch out.** A neutral-sounding word may still lean unfavorable: *skinny* is less harsh than *scrawny* but less kind than *slender*.",
        "外延义相同的三个词可以从称赞排到责备：*thrifty*、*cheap*、*stingy*；*curious*、*nosy*、*prying*。要称赞一个人，作者就选带褒义内涵的词。\n\n> **注意。** 听起来中性的词也可能偏向贬义：*skinny* 没有 *scrawny* 那么刺耳，但也不如 *slender* 友善。",
      ],
      ["Type the one word of these three that praises.", "键入这三个词中表示称赞的那一个。"],
      favorableLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** Use each of *${shown}* to describe a friend: only *${right}* would please the friend.`,
        `${right}\n\n**检验。** 用这三个词分别形容一位朋友：只有 *${right}* 会让朋友高兴。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* means the same thing, but it blames or belittles; *${right}* is the one that praises.`,
          `*${wrong}* 意思相同，但带有责备或轻视；表示称赞的是 *${right}*。`,
        ),
    ),
  ],
});

// A modern story and the person of the Bible story behind it: shown|name|wrong|wrong
const bibleNames = rows(`
  A father openly favors his youngest son, and the jealous older brothers trick the boy into leaving home. Years later he returns powerful and forgives them.|Joseph|Jacob|Benjamin
  A man lets his brother's business fail rather than help, and when asked where his brother is, says it is not his job to watch him.|Cain|Abel|Adam
  A small high school team beats the state champions with a single trick play.|David|Goliath|Saul
  A reporter runs from a story she is sent to cover, is swallowed up by a scandal for three months, and then returns to write it.|Jonah|Noah|Job
  An engineer builds a great ship to save seeds and animals before a predicted flood, while his neighbors laugh at him.|Noah|Moses|Jonah
  A journalist is jailed for refusing to stop her reports, survives the prison unharmed, and is set free.|Daniel|David|Samson
  A mother in a war zone sends her baby away on the last boat; the child is raised by a powerful family and later leads his people to freedom.|Moses|Joseph|Aaron
  A champion swimmer tells a reporter the secret of her strength; the reporter sells it to her rival, and she loses.|Samson|Samuel|Delilah
  A young chef is the favorite of the restaurant's owner; jealous senior cooks get him fired, but he rises to run a famous kitchen and later hires them.|Joseph|Benjamin|Jacob
  A child prodigy at chess, small for his age, defeats the towering world champion in a single game.|David|Goliath|Saul
  A singer who ran from her hometown choir tours the world, loses everything in a storm at sea and comes home to sing in the church.|Jonah|Job|Noah
  A woman fills her house with food and animals before a hurricane that no one else believes is coming.|Noah|Moses|Daniel
  An honest official is thrown in jail by rivals for keeping her principles and walks out untouched after a night of riots.|Daniel|David|Samuel
  A boy rescued as a baby from a flood is raised in the governor's mansion and grows up to free the workers of his birth town.|Moses|Aaron|Joseph
  A wrestler famous for never losing is drugged by a teammate he trusted and loses his title.|Samson|Saul|Samuel
  Two sisters run a farm; the jealous one lets the other's crops die and says she is not her sister's keeper.|Cain|Abel|Seth
  A scrawny shepherd boy in a village wins a fight against the town bully with one lucky throw.|David|Saul|Goliath
  A sailor who refused his captain's order is thrown overboard in a storm, survives, and goes back to finish the job.|Jonah|Noah|Paul
  The youngest of twelve siblings is sold off to work abroad by the others; years later he feeds them all in a famine.|Joseph|Benjamin|Reuben
  A guide leads a group of escaped workers across a desert for years toward a promised new home.|Moses|Joshua|Aaron
`);

const bible = topic("reading", {
  id: "stories-of-the-bible-made-new",
  title: ["Stories of the Bible Made New", "推陈出新的圣经故事"],
  summary: [
    "Read stories of the Bible in the King James Version and tell what a modern story keeps of them and what it makes new.",
    "阅读钦定版圣经中的故事，说出现代故事保留了它们的什么，又有哪些创新。",
  ],
  intro: [
    "*Now Israel loved Joseph more than all his children ... and he made him a coat of many colours.* This line from the **King James Version** of the Bible, published in 1611 and long in the public domain, begins a story of a favored son and jealous brothers that writers have retold ever since. As with myths, reading the original in its own words lets you see exactly which pattern a modern story keeps, and what it **renders new**: the setting, the hero, the means, or the ending.",
    "*Now Israel loved Joseph more than all his children ... and he made him a coat of many colours.*（以色列爱约瑟胜过爱他的众子……给他做了一件彩衣。）这句出自 1611 年出版、早已进入公有领域的**钦定版**圣经，它开启了一个关于受宠的儿子和嫉妒的兄长们的故事，作家们一直在重讲它。和神话一样，读原文的原话，就能确切看出现代故事保留了哪种模式，又**推陈出新**了什么：背景、主人公、手段，或者结局。",
  ],
  after: ["how-modern-stories-use-old-tales"],
  points: [
    choose(
      "what-is-kept-and-what-is-new",
      ["What Is Kept and What Is New", "保留了什么，创新了什么"],
      [
        "Read the King James lines closely for the pattern: who acts, what they do, and what follows. Then read the modern story and find the same pattern under its new surface. Name what is kept, the pattern of events or the type of character, and what is new, usually the setting, the means and the kind of harm or reward.\n\n> **Watch out.** Read the old words exactly: *slang it* means *slung it*, and a detail such as who gave the coat or how long Jonah was in the fish is in the text, not to be guessed.",
        "仔细读钦定版的句子，找出模式：谁在行动，做了什么，接着发生了什么。再读现代故事，在它的新外表下找出同样的模式。说出保留了什么（事件的模式或人物的类型），创新了什么（通常是背景、手段，以及伤害或回报的种类）。\n\n> **注意。** 要准确读懂古老的字句：*slang it* 的意思是 *slung it*（用投石器甩出）；谁给了彩衣、约拿在鱼腹中多久之类的细节都写在原文里，不能猜。",
      ],
      [
        "What does the modern story keep from the King James text, and what does it make new?",
        "现代故事保留了钦定版原文的什么，又创新了什么？",
      ],
      `
      ORIGINAL (Genesis 37:3): "Now Israel loved Joseph more than all his children, because he was the son of his old age: and he made him a coat of many colours." MODERN: A father showers his youngest son with gifts, and the jealous older brothers trick the boy into a job overseas.|It keeps the father's open favor and the brothers' jealousy, but gives the son a modern family and new gifts in place of the coat.|It keeps the coat of many colours and the land of Israel exactly as they were.|It keeps the brothers' gift of a coat to Joseph, the son of their old age.
      ORIGINAL (Genesis 4:9): "And the LORD said unto Cain, Where is Abel thy brother? And he said, I know not: Am I my brother's keeper?" MODERN: A man lets his brother's business fail rather than help, and when asked where his brother is, says it is not his job to watch him.|It keeps the brother who denies any duty to his brother, but makes the harm a failed business rather than a killing.|It keeps the killing in a field exactly as it happens in Genesis.|It keeps Cain's answer that he had watched over Abel all along.
      ORIGINAL (1 Samuel 17:49): "And David put his hand in his bag, and took thence a stone, and slang it, and smote the Philistine in his forehead ... and he fell upon his face to the earth." MODERN: A small high school team beats the state champions with a single trick play.|It keeps the small side felling a giant with one well-aimed blow, but turns the battle into a game.|It keeps the battle between two armies and the stone from the bag.|It keeps David's long sword fight with the giant.
      ORIGINAL (Luke 15:24): "For this my son was dead, and is alive again; he was lost, and is found. And they began to be merry." MODERN: A daughter spends her inheritance in the city, comes home with nothing, and her mother throws her a party.|It keeps the joyful welcome of a lost child who returns, but makes the child a daughter and the parent a mother.|It keeps the father, the son and the far country of the parable unchanged.|It keeps the father's anger and his refusal to welcome his son back.
      ORIGINAL (Genesis 19:26): "But his wife looked back from behind him, and she became a pillar of salt." MODERN: A poem tells of a refugee who keeps turning to look at her burning hometown until she cannot move on.|It keeps the woman who looks back at a lost home and is frozen, but makes the freezing her grief, not salt.|It keeps the pillar of salt as an event that really happens in the poem.|It keeps the wife walking ahead of her husband without once turning around.
      ORIGINAL (Genesis 6:14): "Make thee an ark of gopher wood; rooms shalt thou make in the ark, and shalt pitch it within and without with pitch." MODERN: An engineer builds a great ship to carry seeds and animals through a predicted flood, while his neighbors laugh at him.|It keeps one builder making a vessel to save life before a disaster, but makes the warning a scientist's prediction.|It keeps the ark of gopher wood and its rooms exactly as Genesis gives them.|It keeps the command to build a great city and its tower.
      ORIGINAL (Jonah 1:17): "Now the LORD had prepared a great fish to swallow up Jonah. And Jonah was in the belly of the fish three days and three nights." MODERN: A reporter runs from a story she is sent to cover, is swallowed up by a scandal, and then returns to write it.|It keeps the one who runs from a task, is swallowed up for a time and returns, but makes the great fish a scandal.|It keeps the great fish that swallows the reporter at sea.|It keeps Jonah's forty days and forty nights in the belly of the fish.
      ORIGINAL (Luke 10:33): "But a certain Samaritan, as he journeyed, came where he was: and when he saw him, he had compassion on him." MODERN: A driver from a rival town is the only one who stops on the highway to help an injured man.|It keeps the outsider who shows compassion where others passed by, but moves the road to a modern highway.|It keeps the road from Jerusalem to Jericho and the inn exactly as Luke tells them.|It keeps the Samaritan, who sees the man and passes by on the other side.
      ORIGINAL (Genesis 11:4): "Go to, let us build us a city and a tower, whose top may reach unto heaven; and let us make us a name." MODERN: A tech company builds the world's tallest tower to make its name, and its teams stop understanding one another's code.|It keeps the pride of building to the sky to make a name and the confusion that follows, but makes the lost language computer code.|It keeps the bricks of the city and the tower on the plain exactly as Genesis tells them.|It keeps the builders' wish to stay humble and unknown.
      ORIGINAL (Daniel 6:22): "My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me." MODERN: A journalist is jailed for refusing to stop her reports, survives the prison unharmed, and is set free.|It keeps the faithful one punished for refusing to give in and kept from harm, but makes the den a prison.|It keeps the den of lions as the place where the journalist is held.|It keeps the lions wounding Daniel before he is saved.
      ORIGINAL (Exodus 2:3): "And when she could not longer hide him, she took for him an ark of bulrushes, and daubed it with slime and with pitch, and put the child therein; and she laid it in the flags by the river's brink." MODERN: A mother in a war zone sends her baby away on the last boat; he is raised by a powerful family and later leads his people.|It keeps the mother who saves her baby by sending him away on the water, but makes the basket a boat out of a war zone.|It keeps the basket of bulrushes among the reeds of the Nile.|It keeps the mother hiding the child safely at home until he is grown.
      ORIGINAL (Judges 16:17): "if I be shaven, then my strength will go from me, and I shall become weak, and be like any other man." MODERN: A champion swimmer tells a reporter the secret of her strength; the reporter sells it to her rival, and she loses.|It keeps the hero betrayed after telling the secret of her strength, but makes the secret her training, not her hair.|It keeps the cutting of the hero's hair as the cause of her loss.|It keeps Samson's claim that being shaven would make him stronger.
      ORIGINAL (Ruth 1:16): "whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God." MODERN: A widowed young woman moves across the world with her late husband's mother rather than leave her alone.|It keeps the daughter-in-law's loyalty and her choice to follow, but sets the journey in a modern move abroad.|It keeps the fields of Bethlehem and the harvest exactly as Ruth tells them.|It keeps Ruth's decision to return to her own people.
      ORIGINAL (Genesis 25:33): "And Jacob said, Swear to me this day; and he sware unto him: and he sold his birthright unto Jacob." MODERN: A hungry older brother signs away his share of the family business to his younger brother for a meal.|It keeps the older brother who trades his inheritance for an instant need, but makes the birthright a business.|It keeps the bowl of red pottage and the tents of Isaac.|It keeps Jacob giving his birthright to Esau.
      ORIGINAL (1 Kings 3:25): "And the king said, Divide the living child in two, and give half to the one, and half to the other." MODERN: A judge proposes to split a disputed family farm in half, and the true owner gives it up rather than see it ruined.|It keeps the wise test that reveals the true claimant by her love, but makes the child a farm.|It keeps King Solomon's throne and the two women before him.|It keeps the judge actually dividing the farm in two.
      ORIGINAL (Matthew 25:25): "And I was afraid, and went and hid thy talent in the earth: lo, there thou hast that is thine." MODERN: An employee given money to invest buries it in a safe out of fear and earns nothing, while others grow theirs.|It keeps the servant who hides what he was given out of fear, but makes the talents an investment fund.|It keeps the talent buried in the earth exactly as Matthew tells it.|It keeps the servant doubling the talent he was given.
      ORIGINAL (Luke 15:4): "What man of you, having an hundred sheep, if he lose one of them, doth not leave the ninety and nine in the wilderness, and go after that which is lost, until he find it?" MODERN: A teacher leaves the class with an assistant to search the city for one missing student.|It keeps the leader who leaves the many to find the one lost, but makes the sheep a class of students.|It keeps the hundred sheep and the wilderness exactly as Luke tells them.|It keeps the shepherd deciding the one lost sheep is not worth finding.
      ORIGINAL (Exodus 32:4): "These be thy gods, O Israel, which brought thee up out of the land of Egypt." MODERN: A town abandons its founders' values and starts worshiping a golden statue of a celebrity at the mall.|It keeps a people turning to worship a golden idol they made, but makes the idol a celebrity's statue.|It keeps the golden calf and the foot of Mount Sinai exactly as Exodus tells them.|It keeps the people refusing to make any idol.
      ORIGINAL (Matthew 7:26): "every one that heareth these sayings of mine, and doeth them not, shall be likened unto a foolish man, which built his house upon the sand." MODERN: A developer ignores the engineers' warnings and builds a hotel on a sandbar, which the first storm washes away.|It keeps the builder who ignores wise words and builds on a weak base that fails, but makes the house a hotel.|It keeps the house upon the rock that stands firm in the storm.|It keeps the foolish builder heeding every warning.
      ORIGINAL (Job 1:21): "the LORD gave, and the LORD hath taken away; blessed be the name of the LORD." MODERN: A farmer loses his herd, his house and his savings in one year, yet keeps his faith and refuses to curse his fate.|It keeps the man who loses everything and still holds to his faith, but makes his losses a farm's.|It keeps the land of Uz and Job's three friends exactly as the book tells them.|It keeps the farmer cursing God after his losses.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Lay the MODERN story beside the King James lines of *${shown.slice(10, shown.indexOf(")"))}*: the pattern of events matches, while the surface has changed.`,
        `${right}\n\n**检验。** 把现代故事和钦定版原文放在一起：事件的模式相合，外表却变了。`,
      ],
      [
        [
          "*{wrong}* holds the modern story to the old details; it keeps the pattern, not these.",
          "*{wrong}* 用古老的细节去套现代故事；它保留的是模式，而不是这些细节。",
        ],
        ["*{wrong}* misreads the original: the King James text says otherwise.", "*{wrong}* 读错了原文：钦定版的说法正相反。"],
      ],
    ),
    type(
      "the-person-behind-the-story",
      ["The Person Behind the Story", "故事背后的人物"],
      [
        "Each modern story here keeps the pattern of one story of the Bible: a favored son and jealous brothers (Joseph), a brother who denies his duty (Cain), the small one who fells a giant (David), the one who runs from a task and is swallowed up (Jonah), the builder of a vessel before a flood (Noah), the faithful one kept safe in a place of danger (Daniel), the baby sent away on the water (Moses), and the strong one betrayed by a secret (Samson).\n\n> **Watch out.** Type the person whose story it is, not another person in it: David's story has Goliath in it, but it is David's.",
        "这里的每个现代故事都保留了一个圣经故事的模式：受宠的儿子和嫉妒的兄长们（约瑟 Joseph），否认对兄弟负有责任的人（该隐 Cain），打倒巨人的弱小者（大卫 David），逃避使命而被吞下的人（约拿 Jonah），在洪水前造船的人（挪亚 Noah），在险地中得保平安的忠信之人（但以理 Daniel），被放在水上送走的婴儿（摩西 Moses），以及因秘密被出卖的大力士（参孙 Samson）。\n\n> **注意。** 键入这个故事的主人公，而不是故事里的另一个人：大卫的故事里有歌利亚，但它是大卫的故事。",
      ],
      ["Type the name of the person whose Bible story this modern story draws on.", "键入这个现代故事所借用的圣经故事的主人公的名字。"],
      bibleNames.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right) => [
        `${right}\n\n**Check.** Recall the King James lines of ${right}'s story and find their pattern in the modern one.`,
        `${right}\n\n**检验。** 回想钦定版中 ${right} 的故事，在现代故事里找出它的模式。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* is not the one whose story this follows: the pattern is that of ${right}.`,
          `这个故事沿用的不是 *${wrong}* 的故事，而是 ${right} 的故事的模式。`,
        ),
    ),
  ],
});

/** standards8 are the topics of grade 8's reading and language standards that the course lacked. */
export const standards8: readonly TopicDef[] = [structure, theme, analogy, media, connotation, bible];
