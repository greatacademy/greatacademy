// Grade 7: the reading and writing that CCSS asks of grade 7 beyond the first topics of the course (docs/english-
// curriculum.md §16.6): citing several pieces of evidence for an inference (RL.7.1, RI.7.1), how the form of a sonnet
// or a soliloquy shapes its meaning (RL.7.5), what a film does with a story by its own techniques (RL.7.7), and a basic
// citation in a standard format (W.7.8). The sonnets and plays quoted are in the public domain; the films are
// described in words until recordings we may use exist.

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../grade-5/kit.ts";
import { choose, field, rows, topic } from "../grade-6/kit.ts";

const several = topic("reading", {
  id: "citing-several-pieces-of-evidence",
  title: ["Citing Several Pieces of Evidence", "引用几条证据"],
  summary: [
    "Support an inference with several pieces of evidence from the text, each of which bears on it, rather than one.",
    "用文本中几条都与推断相关的证据来支持它，而不是只用一条。",
  ],
  intro: [
    "Reading a story, you infer that Theo is afraid of the dog. One line, *Theo crossed the street*, could mean many things. But add *his hands were shaking* and *he would not look at the gate*, and the inference is hard to doubt. **Several pieces of evidence** that each point the same way make an inference strong; one alone may be a coincidence.",
    "读一个故事时，你推断西奥怕那条狗。只有一句 *Theo crossed the street*（西奥穿过了马路），可以有很多解释。再加上 *his hands were shaking*（他的手在发抖）和 *he would not look at the gate*（他不肯看那扇门），这个推断就很难怀疑了。每条都指向同一方向的**几条证据**让推断站得住；只有一条，可能只是巧合。",
  ],
  after: ["citing-textual-evidence"],
  points: [
    choose(
      "evidence-that-points-the-same-way",
      ["Evidence That Points the Same Way", "指向同一方向的证据"],
      [
        "Test each sentence of the text against the inference: does it make the inference more likely? Keep the sentences that do, and set aside those that are about something else, or that point the other way. Two sentences that both bear on the inference support it far better than one, and better than a pair in which only one does the work.\n\n> **Watch out.** A sentence on the same subject is not yet evidence: *the dog was brown* is about the dog, but it says nothing of whether Theo is afraid.",
        "拿文本的每一句去检验推断：它是否让推断更可能成立？留下这样的句子，把讲别的事或者指向相反方向的句子放到一边。两句都与推断相关的话，比一句更有力，也比只有一句起作用的两句更有力。\n\n> **注意。** 讲同一个对象的句子还不一定是证据：*the dog was brown*（狗是棕色的）说的是狗，却丝毫没有说明西奥是否害怕。",
      ],
      ["Which two sentences both support the inference?", "哪两句都支持这个推断？"],
      `
      TEXT: (1) Maya checked the clock for the fifth time. (2) She laughed easily at her friend's joke. (3) The classroom walls were painted green. (4) When her name was called, she jumped. INFERENCE: Maya is nervous about something.|Sentences 1 and 4|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) Fresh flowers stood in the front window. (2) Mr. Park's car had been gone for weeks. (3) Mail spilled out of the box by the door. (4) A neighbor said he had once won a prize for roses. INFERENCE: No one has been living in the house lately.|Sentences 2 and 3|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) Lena often skipped warm-ups to chat with friends. (2) She was the first to arrive at each practice. (3) Her coach wore a red cap. (4) She stayed after practice to shoot extra baskets. INFERENCE: Lena is determined to improve.|Sentences 2 and 4|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) The river had risen a meter overnight. (2) Brown water covered the lowest road. (3) The town hall was built in 1890. (4) The mayor called the river's level normal for spring. INFERENCE: The town is facing a flood.|Sentences 1 and 2|Sentences 2 and 3|Sentences 1 and 4
      TEXT: (1) Omar had read every book about Egypt in the library. (2) He said history was his least favorite subject. (3) His sister liked soccer. (4) He asked his parents for a trip to Cairo every birthday. INFERENCE: Omar is fascinated by ancient Egypt.|Sentences 1 and 4|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) The scientist's notes showed the same result in ten trials. (2) Two other labs got the same numbers. (3) The lab was on the fourth floor. (4) A rival scientist once called her work rushed. INFERENCE: The scientist's result is reliable.|Sentences 1 and 2|Sentences 2 and 3|Sentences 1 and 4
      TEXT: (1) Grandpa threw away most of his old army letters. (2) He kept his uniform pressed in the closet. (3) He liked his coffee black. (4) He never missed the town's parade for veterans. INFERENCE: Grandpa's years as a soldier still matter deeply to him.|Sentences 2 and 4|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) The new phone sold out in two hours. (2) People waited in line overnight to buy it. (3) It comes in four colors. (4) Most shoppers in a survey said they would not buy one. INFERENCE: The new phone is very popular.|Sentences 1 and 2|Sentences 2 and 3|Sentences 1 and 4
      TEXT: (1) Ava smiled and said she was happy for her friend. (2) Later, she tore up the contest poster. (3) The contest was held in the gym. (4) She would not speak to anyone on the bus home. INFERENCE: Ava is upset that her friend won.|Sentences 2 and 4|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) The colony's food stores were nearly empty by March. (2) One settler wrote home that all was well. (3) The ship had been built in Bristol. (4) A letter from that spring begged for supplies. INFERENCE: The colony was struggling to survive.|Sentences 1 and 4|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) The puppy chewed through two pairs of shoes. (2) It dug up the tulips in an afternoon. (3) Its fur was soft and gray. (4) It sat quietly whenever it was told to. INFERENCE: The puppy is hard to manage.|Sentences 1 and 2|Sentences 2 and 3|Sentences 2 and 4
      TEXT: (1) Ruiz rewrote his speech six times. (2) He practiced it in front of the mirror every night. (3) The speech was about school lunches. (4) He told his friends the speech did not matter to him. INFERENCE: Ruiz cares a great deal about giving the speech well.|Sentences 1 and 2|Sentences 2 and 3|Sentences 2 and 4
      TEXT: (1) The bakery's shelves were empty by nine every morning. (2) A line of customers stretched around the corner. (3) The bakery's door was painted blue. (4) The owner said business had been slow lately. INFERENCE: The bakery is very popular.|Sentences 1 and 2|Sentences 2 and 3|Sentences 1 and 4
      TEXT: (1) Jin checked the weather report three times. (2) He packed an extra sweater and a rain jacket. (3) His tent was green. (4) He said he never worried about the weather. INFERENCE: Jin expects bad weather on the trip.|Sentences 1 and 2|Sentences 2 and 3|Sentences 2 and 4
      TEXT: (1) The plants on the left side of the garden were tall and green. (2) The ones on the right, in shade all day, were thin and pale. (3) The gardener wore a straw hat. (4) The right side had the richest soil. INFERENCE: The plants need sunlight to grow well.|Sentences 1 and 2|Sentences 2 and 3|Sentences 1 and 4
      TEXT: (1) Nora kept every ticket stub from the concerts she attended. (2) She said music was just background noise. (3) She owned a red car. (4) She spent her savings on a guitar. INFERENCE: Music matters a great deal to Nora.|Sentences 1 and 4|Sentences 3 and 4|Sentences 1 and 2
      TEXT: (1) The ice on the lake was cracking near the shore. (2) Signs warned skaters to stay off. (3) The lake was named after a governor. (4) A boy said the ice looked thick to him. INFERENCE: It is unsafe to skate on the lake.|Sentences 1 and 2|Sentences 2 and 3|Sentences 1 and 4
      TEXT: (1) The factory had laid off half its workers. (2) Shops on Main Street were closing one by one. (3) The town's clock tower was a hundred years old. (4) The mayor said the town was booming. INFERENCE: The town is going through hard times.|Sentences 1 and 2|Sentences 2 and 3|Sentences 2 and 4
      TEXT: (1) Leo's notebook was full of sketches of birds. (2) He woke at dawn to watch the feeder. (3) He wore glasses. (4) He told his teacher he found animals boring. INFERENCE: Leo is deeply interested in birds.|Sentences 1 and 2|Sentences 2 and 3|Sentences 2 and 4
      TEXT: (1) The dog growled whenever the mail carrier came. (2) It hid under the bed during storms. (3) Its collar was blue. (4) It wagged its tail at every stranger. INFERENCE: The dog is easily frightened or made anxious.|Sentences 1 and 2|Sentences 2 and 3|Sentences 1 and 4
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Read ${right.toLowerCase()} of *${shown.slice(6, shown.indexOf(" INFERENCE:"))}* one at a time and ask of each: does this alone make the inference more likely? Both must answer yes.`,
        `${right}\n\n**检验。** 把这两句逐一读一遍，分别问：单凭这一句，推断是否更可能成立？两句的回答都必须是肯定的。`,
      ],
      [
        [
          "*{wrong}*: one of these sentences is about the same scene but says nothing that bears on the inference.",
          "*{wrong}*：其中一句虽然写的是同一场景，却与推断毫无关系。",
        ],
        [
          "*{wrong}*: one of these sentences points away from the inference, so the pair does not hold together.",
          "*{wrong}*：其中一句指向与推断相反的方向，这两句合不到一起。",
        ],
      ],
    ),
  ],
});

// The turn of a sonnet: what comes before|the lines|the turning word|wrong|wrong
const turnLines = rows(`
  Shakespeare's Sonnet 18 has compared the beloved to a summer that always fades.|But thy eternal summer shall not fade|But|summer|fade
  Shakespeare's Sonnet 29 has described the speaker as an outcast who envies other men.|Yet in these thoughts myself almost despising, / Haply I think on thee|Yet|thoughts|Haply
  Shakespeare's Sonnet 30 has mourned lost friends and old sorrows for twelve lines.|But if the while I think on thee, dear friend, / All losses are restored and sorrows end.|But|if|All
  Shakespeare's Sonnet 130 has said for twelve lines that his mistress is nothing like the usual praise.|And yet, by heaven, I think my love as rare / As any she belied with false compare.|yet|And|heaven
  Shakespeare's Sonnet 33 has compared the beloved's coldness to clouds hiding the sun.|Yet him for this my love no whit disdaineth|Yet|him|no
  Milton's sonnet has asked how a blind man can serve God, and fears he will be blamed.|But Patience, to prevent / That murmur, soon replies|But|Patience|soon
  Shakespeare's Sonnet 19 has listed the damage that Time does to everything.|Yet, do thy worst, old Time: despite thy wrong, / My love shall in my verse ever live young.|Yet|despite|worst
  Shakespeare's Sonnet 60 has shown time wearing down youth and beauty like waves on a shore.|And yet to times in hope my verse shall stand|yet|And|hope
  Shakespeare's Sonnet 12 has counted the clock, the fading violet and the bare trees of autumn.|Then of thy beauty do I question make, / That thou among the wastes of time must go|Then|beauty|question
  Shakespeare's Sonnet 15 has said that everything that grows holds its perfection only a little moment.|Then the conceit of this inconstant stay / Sets you most rich in youth before my sight|Then|conceit|rich
  Shakespeare's Sonnet 34 has blamed the beloved for a hurt that no apology can heal.|Ah! but those tears are pearl which thy love sheds, / And they are rich and ransom all ill deeds.|but|tears|rich
  Shakespeare's Sonnet 97 has said that time apart from the beloved felt like winter, though it was summer.|Yet this abundant issue seem'd to me / But hope of orphans and unfather'd fruit|Yet|abundant|issue
  Shakespeare's Sonnet 98 has described a spring full of flowers that the speaker could not enjoy.|Yet seem'd it winter still, and, you away, / As with your shadow I with these did play.|Yet|winter|shadow
  Shakespeare's Sonnet 91 has listed what other people take pride in: birth, skill, wealth, fine clothes, hawks and horses.|But these particulars are not my measure; / All these I better in one general best.|But|particulars|measure
  Shakespeare's Sonnet 104 has said that the beloved seems no older after three years.|Ah! yet doth beauty, like a dial-hand, / Steal from his figure, and no pace perceived|yet|beauty|Steal
  Shakespeare's Sonnet 106 has said that old poets who praised beauty were only foretelling the beloved.|For we, which now behold these present days, / Have eyes to wonder, but lack tongues to praise.|but|eyes|wonder
  Shakespeare's Sonnet 146 has asked the soul why it spends so much on the body, which will feed the worms.|Then, soul, live thou upon thy servant's loss, / And let that pine to aggravate thy store|Then|soul|loss
  Shakespeare's Sonnet 65 has asked how beauty can survive when even brass and stone decay.|O, none, unless this miracle have might, / That in black ink my love may still shine bright.|unless|miracle|ink
  Shakespeare's Sonnet 71 has told the beloved not to mourn when the speaker is dead.|Nay, if you read this line, remember not / The hand that writ it|Nay|line|hand
  Keats's sonnet has listed his fears that he may die before he has written all he hopes to write.|then on the shore / Of the wide world I stand alone, and think / Till love and fame to nothingness do sink|then|shore|alone
`);

const sonnet = topic("reading", {
  id: "how-a-sonnet-or-soliloquy-works",
  title: ["How a Sonnet or Soliloquy Works", "十四行诗与独白怎样起作用"],
  summary: [
    "Tell how the form of a sonnet, with its turn and closing lines, or of a soliloquy, spoken alone, shapes what it means.",
    "说出十四行诗的形式（转折和结尾几行）或独白的形式（独自说出）怎样塑造了它的意思。",
  ],
  intro: [
    "A **sonnet** has fourteen lines, and its shape carries meaning: often it raises a problem, then **turns** at a word such as *yet* or *but* and answers it, and a Shakespearean sonnet ends with a **couplet**, two rhyming lines that clinch the idea. A **soliloquy** is a speech a character makes alone on stage, so the audience hears thoughts no other character knows. Knowing the form tells you where to look for the meaning.",
    "**十四行诗**有十四行，它的结构本身就承载意义：常常先提出一个问题，再在 *yet* 或 *but* 这样的词上**转折**，作出回答；莎士比亚式十四行诗以一组**对句**结尾，两行押韵，点明主旨。**独白**是人物独自在舞台上说的话，所以观众能听到其他人物都不知道的想法。了解形式，就知道该在哪里找意义。",
  ],
  after: ["sound-devices", "tone-and-mood"],
  points: [
    choose(
      "what-the-form-does",
      ["What the Form Does", "形式的作用"],
      [
        "Find where the part sits in the form. In a sonnet, the first eight lines usually set out a picture or a problem; the **turn**, often at line 9, changes direction; the closing lines, in Shakespeare a **couplet**, give the answer or the twist. In a play, a **soliloquy** is spoken alone, so it shows what a character truly thinks, and anything another character overhears becomes part of the plot. Then say what that part does that the rest does not.\n\n> **Watch out.** A sonnet's couplet seldom just repeats the lines before it: look for what it turns, answers or overturns.",
        "先找出这一部分在形式中的位置。十四行诗的前八行通常展开一幅画面或一个问题；**转折**常在第 9 行，改变方向；最后几行（莎士比亚的是一组**对句**）给出答案或出人意料的一转。剧本中的**独白**是独自说出的，所以它显示人物真正的想法；如果被别的人物偷听到，就成了情节的一部分。然后说出这一部分做了什么，是其他部分没做的。\n\n> **注意。** 十四行诗的对句很少只是重复前面的诗行：要找它转了什么、回答了什么或推翻了什么。",
      ],
      ["What does this part of the poem's or play's form do?", "诗或剧本形式中的这一部分起什么作用？"],
      `
      Shakespeare's Sonnet 18 spends twelve lines showing how summer fades. Its closing couplet: "So long as men can breathe or eyes can see, / So long lives this, and this gives life to thee."|The couplet turns from what fades to what lasts: the poem itself keeps the beloved alive.|It gives one more picture of summer fading away.|It admits that the beloved will be forgotten.
      In Shakespeare's Sonnet 29, the first eight lines show the speaker feeling an outcast and envying other men. Line 9 begins: "Yet in these thoughts myself almost despising, / Haply I think on thee."|The word "Yet" marks the turn from despair to joy at the thought of the beloved.|It lists more things the speaker envies in others.|It shows the speaker deciding to leave the beloved.
      In Shakespeare's Sonnet 73, the three quatrains show autumn trees, then the last of the twilight, then a fire burning down to ash.|Each image is of a shorter span, so the speaker's end seems nearer and nearer.|They tell the beloved to love the speaker more strongly.|They describe a happy evening by the fire.
      Shakespeare's Sonnet 130 spends twelve lines saying his mistress's eyes are nothing like the sun and her lips not red as coral. The couplet: "And yet, by heaven, I think my love as rare / As any she belied with false compare."|The couplet turns the joke around: real love needs no false praise.|It lists more ways she falls short of the usual praise.|It admits that the speaker does not love her.
      In Shelley's sonnet "Ozymandias," a statue's base boasts, "Look on my works, ye Mighty, and despair!" The last lines: "Nothing beside remains. Round the decay / Of that colossal wreck, boundless and bare / The lone and level sands stretch far away."|The empty desert answers the boast: nothing the king built has lasted.|It quotes the words carved on the statue's base.|It shows that the king's empire is still great.
      In Milton's sonnet on his blindness, the first eight lines ask how he can serve God now that he cannot see. Then Patience replies that God does not need man's work, ending: "They also serve who only stand and wait."|The last six lines answer the question the first eight asked.|They ask how a blind man can still do useful work.|They show the speaker angry and turning from God.
      Hamlet, alone on stage, says: "To be, or not to be, that is the question." No other character hears this speech.|As a soliloquy, it lets the audience hear private doubts he hides from everyone else.|It lets the other characters learn his plans.|It shows that Hamlet has decided to act at once.
      Macbeth, alone after hearing that his wife is dead, says: "Tomorrow, and tomorrow, and tomorrow, / Creeps in this petty pace from day to day."|The slow repetition makes time drag, showing his despair that life has no meaning.|It tells the other characters his plan for tomorrow's battle.|It shows Macbeth eager for the days ahead.
      Juliet, alone at her window, says: "O Romeo, Romeo, wherefore art thou Romeo? ... 'Tis but thy name that is my enemy." She does not know that Romeo is below, listening.|It reveals her true feelings, and since Romeo overhears, he learns them too.|It is a conversation in which the two trade promises.|It shows Juliet asking where Romeo is hiding.
      Wordsworth's sonnet "Composed upon Westminster Bridge" describes London quiet at dawn. Its last line: "And all that mighty heart is lying still!"|The last line gathers the description into one image: the city as a sleeping heart.|It opens the poem with its boldest claim.|It describes the city waking up in noise.
      In Emma Lazarus's sonnet "The New Colossus," the first eight lines describe the Statue of Liberty as a "mighty woman with a torch." In the last six, the statue speaks: "Give me your tired, your poor, / Your huddled masses yearning to breathe free."|The turn lets the statue speak, so the poem ends in her welcome to immigrants.|It compares the statue with the giant of ancient Greece.|It shows the statue warning newcomers away.
      In Keats's sonnet "On First Looking into Chapman's Homer," the first eight lines say he had read many books but never felt Homer's power until he read Chapman's translation. The last six compare him to an astronomer finding a new planet and an explorer first seeing the Pacific.|The comparisons of the last six lines show the wonder of his discovery.|They tell how widely the speaker had read before.|They describe a real voyage the poet made to the Pacific.
      Shakespeare's Sonnet 116 says for twelve lines what true love is and is not. Its couplet: "If this be error and upon me proved, / I never writ, nor no man ever loved."|The couplet stakes everything on the claim, daring anyone to prove it wrong.|It gives one more example of what love is not.|It admits that the speaker has never been in love.
      In Shakespeare's Sonnet 29, the closing couplet reads: "For thy sweet love remembered such wealth brings / That then I scorn to change my state with kings."|The couplet sums up the change: remembering love makes him richer than a king.|It describes his envy of other men.|It shows him wishing to become a king.
      Romeo, alone in the Capulet orchard, sees Juliet at her window and says: "But, soft! what light through yonder window breaks? / It is the east, and Juliet is the sun."|As a soliloquy, it lets us hear his feelings before Juliet knows he is there.|It is a speech Romeo gives to his friends.|It shows Romeo planning to leave Verona.
      Shakespeare's Sonnet 73 ends: "This thou perceiv'st, which makes thy love more strong, / To love that well which thou must leave ere long."|The couplet turns the images of decline into a reason to love more deeply now.|It adds a fourth image of autumn.|It tells the beloved to stop loving.
      In Shakespeare's Sonnet 55, the first lines say that marble and gilded monuments will not outlive the poem. The couplet: "So, till the judgment that yourself arise, / You live in this, and dwell in lovers' eyes."|The couplet concludes that the poem keeps the beloved alive until the end of time.|It describes a monument being built.|It admits that the poem will soon be forgotten.
      Lady Macbeth, alone with a letter from her husband, says: "Yet do I fear thy nature; / It is too full o' the milk of human kindness."|As a soliloquy, it reveals her private doubts about her husband before she speaks to him.|It is a speech she gives to the king.|It shows her refusing to help Macbeth.
      Brutus, alone in his orchard in Julius Caesar, reasons that Caesar might become a tyrant: "And therefore think him as a serpent's egg."|The soliloquy lets us follow his private reasoning toward the decision to act.|It tells the crowd why Caesar was killed.|It shows Brutus loyal to Caesar to the end.
      Shakespeare's Sonnet 60 has three quatrains on time wearing everything away. Its couplet: "And yet to times in hope my verse shall stand, / Praising thy worth, despite his cruel hand."|The couplet turns against time: the poem will survive and keep praising the beloved.|It adds one more image of destruction.|It admits that time will destroy the poem too.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Place the part in its form, ${/alone|soliloquy|No other/u.test(shown) ? "a speech no one else on stage hears" : "the turn or the closing lines of a sonnet"}, and read the rest without it: what is lost is the job it does.`,
        `${right}\n\n**检验。** 把这一部分放回它的形式里（${/alone|soliloquy|No other/u.test(shown) ? "舞台上没有别人听见的一段话" : "十四行诗的转折或结尾几行"}），再去掉它读其余部分：少了的东西，就是它的作用。`,
      ],
      [
        [
          "*{wrong}* is the job of another part of the poem, or of another kind of speech, not this one.",
          "*{wrong}* 是诗的另一部分或另一种说话方式的作用，不是这一部分的。",
        ],
        ["*{wrong}* misreads the lines: their words do not say this.", "*{wrong}* 读错了诗行：它们的字面并没有这个意思。"],
      ],
    ),
    type(
      "finding-the-turn",
      ["Finding the Turn", "找出转折"],
      [
        "The turn of a sonnet is often marked by one small word that changes direction: *but*, *yet* or *and yet*. Read what the poem has said so far, then the lines that follow, and find the word where the poem stops going one way and starts going the other. In *But thy eternal summer shall not fade*, *But* turns from the summer that fades to the one that will not.\n\n> **Watch out.** The turning word is the one that sets the new direction against the old, not the most striking word of the line: in *And yet, by heaven*, it is *yet*, not *heaven*.",
        "十四行诗的转折常由一个改变方向的小词标出：*but*、*yet* 或 *and yet*。先读诗前面说了什么，再读接下来的诗行，找出诗在哪个词上不再朝一个方向走，开始转向另一个方向。在 *But thy eternal summer shall not fade* 中，*But* 从会凋谢的夏天转到不会凋谢的夏天。\n\n> **注意。** 转折词是让新方向与旧方向相对的那个词，而不是这一行最醒目的词：在 *And yet, by heaven* 中，是 *yet*，不是 *heaven*。",
      ],
      ["Type the one word that turns the poem in these lines.", "键入这几行中让诗转向的那一个词。"],
      turnLines.map((r) => typed(field(r, 1), field(r, 2), [field(r, 3), field(r, 4)], undefined, t(field(r, 0), field(r, 0)))),
      (right, shown) => [
        `${right}\n\n**Check.** Read *${shown}* with *${right}* left out: the lines no longer set themselves against what the poem said before.`,
        `${right}\n\n**检验。** 去掉 *${right}* 再读这几行：它们就不再与诗前面说的内容形成对照了。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* belongs to the lines, but it does not turn them; *${right}* sets them against what the poem said before.`,
          `*${wrong}* 是诗行里的词，但它没有让诗转向；是 *${right}* 让这几行与诗前面的内容相对照。`,
        ),
    ),
  ],
});

const film = topic("reading", {
  id: "a-story-and-its-film",
  title: ["A Story and Its Film", "小说与电影"],
  summary: [
    "Compare a written story with a film of it: what the film does with lighting, color, sound and the camera in place of the narrator's words.",
    "比较一篇书面故事和它改编的电影：电影用光线、色彩、声音和镜头做了什么，来代替叙述者的文字。",
  ],
  intro: [
    "In *A Christmas Carol*, the narrator tells you that Scrooge was *as solitary as an oyster*. A film cannot say that. Instead it can sit Scrooge in a dark office lit by one candle while the street outside glows. A film has its own tools, **lighting**, **color**, **sound** and **the camera's angle and distance**, and an adaptation uses them to show what the story's words tell.",
    "在《圣诞颂歌》里，叙述者告诉你，斯克鲁奇 *as solitary as an oyster*（孤僻得像一只牡蛎）。电影没法这样说。它可以让斯克鲁奇坐在只点着一支蜡烛的昏暗账房里，而窗外的街道灯火通明。电影有自己的工具：**光线**、**色彩**、**声音**以及**镜头的角度和远近**，改编作品就用它们来展现故事文字讲出的东西。",
  ],
  after: ["reading-and-hearing-a-story"],
  points: [
    choose(
      "what-the-camera-does",
      ["What the Camera Does", "镜头的作用"],
      [
        "Read what the story's words say, then the film's technique that takes their place, and name its effect. Dim **light** or cold **colors** set a gloomy or lonely mood; warm light, a safe one. A **low camera** looking up makes a figure big and powerful; a **high camera** looking down makes it small. A **close-up** shows a feeling on a face; a **wide shot** shows a person against a vast place. **Sound** and silence build tension, and keeping something **out of sight** leaves it to our fear.\n\n> **Watch out.** Answer with what this film does: an option may name a real technique, but one the film described does not use.",
        "先读故事文字写了什么，再读电影用来代替它的手法，说出效果。昏暗的**光线**或冷**色调**营造阴郁或孤独的气氛，暖光营造安全的气氛。**低机位**仰拍让人物显得高大有力，**高机位**俯拍让人物显得渺小。**特写**呈现脸上的情绪，**远景**呈现人与广阔环境的对比。**声音**和寂静制造紧张，把某样东西**留在画外**则把它交给我们的恐惧。\n\n> **注意。** 要回答这部电影做了什么：有的选项说的手法确实存在，但所描述的电影并没有用。",
      ],
      ["What does the film's technique do in place of the story's words?", "电影的手法代替故事文字做了什么？"],
      `
      STORY: The narrator says Scrooge was "as solitary as an oyster." FILM: Scrooge sits in a dim office lit by one candle, while the street outside glows with warm light.|The lighting shows his loneliness: he sits in the dark, cut off from the warm world outside.|The lighting shows him at the center of a warm, busy world.|A voice-over reads the narrator's words aloud.
      STORY: In "The Tell-Tale Heart," the narrator insists that he is calm and sane. FILM: The camera tilts at a slant, closes in on his twitching eye, and a heartbeat grows louder and louder.|The tilted shots and the pounding heartbeat show that he is not calm, whatever he says.|Steady shots and silence show he is as calm as he claims.|Subtitles show the narrator's exact words.
      STORY: In "The Legend of Sleepy Hollow," Ichabod rides home at night, afraid of the Headless Horseman. FILM: The camera stays on Ichabod's face; we hear hoofbeats behind him but never see the rider until the end.|Keeping the rider out of sight while we hear him builds suspense: we fear what we cannot see.|Keeping the camera on Ichabod makes the scene calm and safe.|A narrator explains that the Horseman is only a trick.
      STORY: In The Call of the Wild, the narrator tells us Buck's thoughts in the frozen North. FILM: There is no voice; long wide shots show Buck, small, against miles of snow, and wolves howl far away.|The wide shots make Buck small against the wild, showing how vast and harsh his new world is.|Close-ups make the wild seem small and cozy.|Buck's thoughts are spoken in a voice-over.
      STORY: In Alice's Adventures in Wonderland, Alice shrinks until she is ten inches high. FILM: The camera sits low on the floor, and a door handle towers far above her.|The low camera and the towering handle make us feel how tiny Alice has become.|A high camera makes Alice look huge and powerful.|The narrator tells us her height in inches.
      STORY: In Treasure Island, Jim hides in an apple barrel and overhears Long John Silver plotting. FILM: The camera is inside the barrel, looking out through a crack; Silver's voice is muffled, and Jim's breathing is loud.|Shooting from inside the barrel puts us where Jim is, sharing his fear of being found.|Shooting from far away makes us calm watchers who know Jim is safe.|Cheerful music shows the pirates are friendly.
      STORY: In Frankenstein, the creature tells in long speeches how lonely he is. FILM: He watches a family through a lit window; the shot holds on his face in shadow outside while they laugh inside, and there is no sound.|The lit window between them shows he is shut out from the warmth he longs for.|The light shows he is welcomed into the family.|A voice-over gives his speeches word for word.
      STORY: In "To Build a Fire," the narrator says the man did not think about the danger of the cold. FILM: The colors are drained to gray and blue, the wind howls, and his breath freezes in the air.|The cold colors and the wind make us feel the danger the man ignores.|Warm golden colors make the cold seem mild.|Subtitles tell us the temperature.
      STORY: In "The Gift of the Magi," the narrator tells at the end that Della sold her hair and Jim sold his watch. FILM: The film cuts back and forth between Della at the hair shop and Jim at the pawnshop at the same moment.|Cutting between them shows both sacrifices at once, so we sense the twist before they do.|Showing only Della keeps Jim's sacrifice a complete surprise.|A narrator tells us the ending at the start.
      STORY: In "Rip Van Winkle," Rip sleeps for twenty years. FILM: Rip asleep under a tree slowly dissolves into the same shot with a long white beard, as leaves fall and snow comes and goes.|The dissolve and the passing seasons show twenty years going by in a moment.|The dissolve shows only one night passing.|A title card states the year.
      STORY: In The Adventures of Tom Sawyer, Tom and Becky are lost in the cave. FILM: Their candle flickers, and the frame grows darker as it burns down.|The shrinking light shows their hope and their time running out.|Growing light shows rescue coming soon.|Upbeat music shows the children enjoying the cave.
      STORY: In "The Monkey's Paw," there is a knock at the door at night. FILM: The camera never shows what is outside, only the door shaking as the mother runs to it and the father searches for the paw.|Never showing what knocks leaves the horror to our imagination.|Showing the visitor clearly makes him more frightening than we imagined.|Bright daylight makes the scene feel safe.
      STORY: In "The Most Dangerous Game," Rainsford hides in a tree while General Zaroff searches below. FILM: The camera looks down from Rainsford's branch at Zaroff, who stops right beneath and slowly raises his head.|Looking down from the branch puts us in Rainsford's hiding place, so we share his terror of being seen.|A wide, distant shot makes the hunt feel calm and safe.|Bright music shows that Zaroff is friendly.
      STORY: In The Secret Garden, Mary finds the hidden garden gray and overgrown, and later it blooms. FILM: The first garden scenes are in faded browns; as the children tend it, the colors grow brighter and greener.|The colors brightening show the garden, and the children, coming back to life.|The colors stay the same to show nothing changes.|A narrator lists the names of the flowers.
      STORY: In "The Necklace," Mathilde works for ten years to repay a debt. FILM: A series of quick shots shows her hands growing rough as she scrubs floors, carries water and haggles at the market.|The quick shots of her hands show years of hard labor passing in a moment.|The shots show a single afternoon of easy work.|A title card explains what a debt is.
      STORY: In Peter Pan, Peter and Wendy fly over London at night. FILM: The camera swoops with them past the clock tower, and the music soars.|The swooping camera and soaring music let us feel the thrill of flying.|A still camera on the ground makes the flight seem dull.|Silence makes the flight feel frightening.
      STORY: In Jane Eyre, Jane hears strange laughter in Thornfield's dark halls. FILM: The camera follows Jane closely down a long corridor in candlelight, and the laughter echoes from somewhere unseen.|Following her closely in the dark makes us share her fear and uncertainty.|Bright light shows that the hall is safe.|Showing the laughing woman at once removes the mystery.
      STORY: In "The Open Window," a girl tells a nervous guest a ghost story about the window. FILM: The camera slowly pushes in on the open window as the guest stares at it, and the room goes quiet.|Pushing in on the window makes us share the guest's growing dread.|A fast cut away shows that the window does not matter.|Cheerful music shows the guest is relaxed.
      STORY: In Black Beauty, the horse tells of being worked too hard in the cold. FILM: Low shots from beside the horse show the cart towering behind him and the driver's whip above.|Low shots at the horse's level make us feel his burden and helplessness.|High shots make the horse look powerful and free.|A title card lists his owners.
      STORY: In "The Lady, or the Tiger?" the young man must choose between two doors. FILM: The camera cuts between the two doors and the princess's face, and the film ends before a door opens.|Cutting between the doors and ending early leaves us, like the reader, without the answer.|Showing what is behind each door settles the question.|A narrator explains which door he chose.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Find the technique in the FILM part of *${shown.slice(0, shown.indexOf(" FILM:"))}*, and ask what a viewer feels or learns from it that the words of the story told instead.`,
        `${right}\n\n**检验。** 在电影部分找出所用的手法，问一问：观众从中感受到或得知了什么，而这原本是故事文字讲出来的。`,
      ],
      [
        [
          "*{wrong}* turns the technique around: what the film shows has the opposite effect.",
          "*{wrong}* 把手法的效果弄反了：电影呈现的东西效果正相反。",
        ],
        ["*{wrong}* names a technique this film does not use.", "*{wrong}* 说的手法这部电影并没有用。"],
      ],
    ),
  ],
});

// A source and its works-cited entry in MLA style: what is known|right|out of order|missing a part
const citationLines = `
  A book by Jane Lee called Ocean Giants, published by Blue Harbor Press in 2019|Lee, Jane. *Ocean Giants*. Blue Harbor Press, 2019.|Jane Lee. *Ocean Giants*. 2019, Blue Harbor Press.|Lee, Jane. *Ocean Giants*. 2019.
  A book by Marcus Hall called The Silk Road, published by North Star Books in 2016|Hall, Marcus. *The Silk Road*. North Star Books, 2016.|*The Silk Road*. Hall, Marcus. North Star Books, 2016.|Hall, Marcus. North Star Books, 2016.
  A book by Priya Shah called Bees at Work, published by Green Leaf Press in 2021|Shah, Priya. *Bees at Work*. Green Leaf Press, 2021.|Priya Shah, *Bees at Work*, 2021, Green Leaf Press.|*Bees at Work*. Green Leaf Press, 2021.
  A book by Tom Reyes called Flight, published by Sky Press in 2018|Reyes, Tom. *Flight*. Sky Press, 2018.|Reyes, Tom. Sky Press. *Flight*, 2018.|Reyes, Tom. *Flight*. Sky Press.
  An article by Dan Kim called "How Volcanoes Form," on the website Earth Today, posted 12 Mar. 2021|Kim, Dan. "How Volcanoes Form." *Earth Today*, 12 Mar. 2021.|"How Volcanoes Form." Kim, Dan. *Earth Today*, 12 Mar. 2021.|Kim, Dan. "How Volcanoes Form." 12 Mar. 2021.
  An article by Sara Cole called "Saving the Reefs," in the magazine Ocean Life, May 2020|Cole, Sara. "Saving the Reefs." *Ocean Life*, May 2020.|Sara Cole. *Ocean Life*. "Saving the Reefs," May 2020.|Cole, Sara. "Saving the Reefs." *Ocean Life*.
  An article by Ben Ortiz called "The First Vaccines," on the website History Now, posted 3 Jan. 2022|Ortiz, Ben. "The First Vaccines." *History Now*, 3 Jan. 2022.|Ortiz, Ben. *History Now*. "The First Vaccines," 3 Jan. 2022.|"The First Vaccines." *History Now*, 3 Jan. 2022.
  A book by Lin Wei called Paper and Ink, published by Bright Path Press in 2015|Wei, Lin. *Paper and Ink*. Bright Path Press, 2015.|Lin Wei. 2015. *Paper and Ink*. Bright Path Press.|Wei, Lin. *Paper and Ink*. 2015.
  An article by Ruth Adams called "Wolves Return," in the magazine Wild Places, Oct. 2019|Adams, Ruth. "Wolves Return." *Wild Places*, Oct. 2019.|"Wolves Return." Adams, Ruth. *Wild Places*, Oct. 2019.|Adams, Ruth. *Wild Places*, Oct. 2019.
  A book by Omar Haddad called Desert Stars, published by Moon Gate Books in 2020|Haddad, Omar. *Desert Stars*. Moon Gate Books, 2020.|Omar Haddad. Moon Gate Books. *Desert Stars*, 2020.|Haddad, Omar. Moon Gate Books, 2020.
  An article by Nina Ford called "Why Cities Grow," on the website Big Questions, posted 9 July 2023|Ford, Nina. "Why Cities Grow." *Big Questions*, 9 July 2023.|*Big Questions*. Ford, Nina. "Why Cities Grow," 9 July 2023.|Ford, Nina. "Why Cities Grow." *Big Questions*.
  A book by Grace Liu called The Great Wall, published by River Stone Press in 2017|Liu, Grace. *The Great Wall*. River Stone Press, 2017.|Liu, Grace. 2017. River Stone Press. *The Great Wall*.|Liu, Grace. *The Great Wall*. River Stone Press.
`;

// A quotation and its in-text citation: the source and page|the citation|wrong|wrong
const inTextLines = rows(`
  page 42 of Ocean Giants, by Jane Lee|(Lee 42)|(Jane Lee 42)|(Lee, page 42)
  page 108 of The Silk Road, by Marcus Hall|(Hall 108)|(Marcus Hall 108)|(Hall, p. 108)
  page 7 of Bees at Work, by Priya Shah|(Shah 7)|(Priya Shah 7)|(Shah, 2021)
  page 63 of Flight, by Tom Reyes|(Reyes 63)|(Flight 63)|(Reyes, page 63)
  page 15 of Paper and Ink, by Lin Wei|(Wei 15)|(Lin 15)|(Wei, p. 15)
  page 91 of Desert Stars, by Omar Haddad|(Haddad 91)|(Omar 91)|(Haddad, 2020)
  page 220 of The Great Wall, by Grace Liu|(Liu 220)|(Grace Liu 220)|(Liu, page 220)
  page 34 of Ocean Giants, by Jane Lee|(Lee 34)|(Ocean Giants 34)|(Lee, p. 34)
`);

const citation = topic("writing", {
  id: "a-basic-citation",
  title: ["A Basic Citation", "基本的引用格式"],
  summary: [
    "Credit a source in a standard format, MLA: a works-cited entry with author, title, publisher or website and date, and an in-text citation with the author and page.",
    "用标准格式（MLA）注明资料来源：参考文献条目写出作者、标题、出版社或网站以及日期，文中引注写出作者和页码。",
  ],
  intro: [
    "Your report quotes a fact about blue whales from a book. A reader who wants to check it needs to find that book: who wrote it, what it is called, who published it and when. A **citation** gives exactly that, in a **standard format** that every reader knows how to read. In MLA style, a short **in-text citation** such as *(Lee 42)* points to a full entry in the **works cited** list at the end.",
    "你的报告引用了一本书里关于蓝鲸的事实。想核对的读者需要找到这本书：谁写的、书名是什么、谁出版、什么时候出版。**引用**给出的正是这些信息，而且用每个读者都会读的**标准格式**。在 MLA 格式里，文中简短的**引注**如 *(Lee 42)* 指向文末**参考文献**列表中的完整条目。",
  ],
  after: ["paraphrasing-a-source", "primary-and-secondary-sources"],
  points: [
    choose(
      "the-works-cited-entry",
      ["The Works-Cited Entry", "参考文献条目"],
      [
        'An MLA works-cited entry gives its parts in a fixed order, each closed by a period: the author, **last name first** (*Lee, Jane.*); the title, in *italics* for a whole book or website and in "quotation marks" for an article inside one; then the publisher or the website or magazine in italics; then the date. A book: *Lee, Jane. Ocean Giants. Blue Harbor Press, 2019.* An article: *Kim, Dan. "How Volcanoes Form." Earth Today, 12 Mar. 2021.*\n\n> **Watch out.** Every part must be there and in its place: an entry without its publisher or date, or with the title first, sends the reader looking in the wrong place.',
        'MLA 参考文献条目按固定顺序列出各部分，每部分以句点结束：作者，**姓在前**（*Lee, Jane.*）；标题，整本书或整个网站用*斜体*，其中的一篇文章用"引号"；然后是出版社，或用斜体写网站名、杂志名；然后是日期。书：*Lee, Jane. Ocean Giants. Blue Harbor Press, 2019.* 文章：*Kim, Dan. "How Volcanoes Form." Earth Today, 12 Mar. 2021.*\n\n> **注意。** 每部分都必须有，而且在自己的位置上：缺了出版社或日期，或者把标题放在最前面的条目，会让读者到错误的地方去找。',
      ],
      ["Which is the correct MLA works-cited entry for this source?", "这份资料正确的 MLA 参考文献条目是哪一个？"],
      citationLines,
      (right, shown) => [
        `${right}\n\n**Check.** Find each part of *${shown}* in the entry in turn: author last name first, title, publisher or website, date, each in its place and closed by a period.`,
        `${right}\n\n**检验。** 依次在条目中找到资料的每一部分：姓在前的作者、标题、出版社或网站、日期，各在其位，各以句点结束。`,
      ],
      [
        ["*{wrong}* has the parts out of their order, or the name first-name first.", "*{wrong}* 各部分顺序错了，或者名在前、姓在后。"],
        ["*{wrong}* leaves out a part of the entry.", "*{wrong}* 漏掉了条目的一部分。"],
      ],
    ),
    type(
      "the-in-text-citation",
      ["The In-Text Citation", "文中引注"],
      [
        "After a quotation or a fact from a source, MLA puts the author's **last name** and the **page number** in parentheses, with no comma and no *p.* between them: *(Lee 42)*. The period of the sentence comes after the parentheses. The reader finds *Lee* in the works-cited list and turns to page 42.\n\n> **Watch out.** Use the last name only, not the title and not the year: *(Lee 42)*, never *(Jane Lee 42)* or *(Lee, 2019)*.",
        "引用资料中的话或事实后，MLA 在括号里写作者的**姓**和**页码**，两者之间不加逗号，也不写 *p.*：*(Lee 42)*。句子的句点放在括号后面。读者在参考文献列表中找到 *Lee*，翻到第 42 页。\n\n> **注意。** 只写姓，不写书名，也不写年份：写 *(Lee 42)*，不能写 *(Jane Lee 42)* 或 *(Lee, 2019)*。",
      ],
      [
        "Type the MLA in-text citation, with its parentheses, for a quotation from this page.",
        "为引自这一页的话键入 MLA 文中引注，带括号。",
      ],
      inTextLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** Read *${shown}* again: ${right} holds the author's last name and the page, and nothing else.`,
        `${right}\n\n**检验。** 再读一遍资料信息：${right} 里只有作者的姓和页码，别的都没有。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* is not the MLA form: it is the author's last name and the page, ${right}, with no first name, title, comma, *p.* or year.`,
          `*${wrong}* 不是 MLA 格式：应写作者的姓和页码 ${right}，不写名字、书名、逗号、*p.* 或年份。`,
        ),
    ),
  ],
});

/** standards7 are the topics of grade 7's reading and writing standards that the course lacked. */
export const standards7: readonly TopicDef[] = [several, sonnet, film, citation];
