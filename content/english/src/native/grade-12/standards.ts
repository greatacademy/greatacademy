// Grade 12: the reading and language that CCSS asks of grades 11 and 12 beyond the first topics of the course
// (docs/english-curriculum.md §16.6): productions of one play that interpret it differently (RL.11-12.7), how the
// way a work ends shapes its meaning (RL.11-12.5), themes that interact and build on one another (RL.11-12.2), and
// figures of speech and their role in a text (L.11-12.5a). Every work quoted is in the public domain or quoted
// briefly.

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../grade-5/kit.ts";
import { choose, field, rows, topic } from "../grade-6/kit.ts";

// A choice in a production and the element it changes: shown|element|wrong|wrong
const elementLines = rows(`
  The director removes the whole scene of the gravediggers.|cut|costume|lighting
  The witches are dressed as nurses in a modern hospital.|costume|cut|casting
  The stage is bare except for a single wooden chair.|set|music|casting
  An actor of thirteen plays Juliet, who in the play is not yet fourteen.|casting|set|cut
  Every scene with the ghost is lit a deep, cold blue.|lighting|costume|casting
  A lone violin plays whenever Ophelia enters.|music|set|cut
  The battle is only heard offstage, as guns and helicopters, never seen.|sound|costume|casting
  The palace becomes a glass office tower full of screens.|set|lighting|music
  Hamlet is played by a woman in a man's black suit.|casting|costume|set
  The porter's comic speech in Macbeth is left out entirely.|cut|sound|lighting
  Romeo and Juliet are dressed in jeans and T-shirts.|costume|casting|set
  The storm in King Lear is a roar of thunder and wind that drowns out the king's words.|sound|music|lighting
  A slow piano melody returns each time Lear speaks of Cordelia.|music|sound|costume
  Macbeth's banquet hall is a long table on an empty stage under a single bulb.|set|casting|cut
  Lady Macbeth's sleepwalking scene is lit only by the candle she carries.|lighting|set|music
  Prospero's island is a junkyard of broken machines.|set|costume|sound
  The role of the ghost is given to the same actor who plays Claudius.|casting|cut|lighting
  Fortinbras and the whole ending with the Norwegian army are cut.|cut|casting|music
  Ophelia wears a white nightdress throughout her mad scene.|costume|lighting|cut
  A red light floods the stage the moment Caesar is stabbed.|lighting|sound|costume
  The witches' lines are sung to a drumbeat.|music|set|casting
  The ringing of a church bell is heard far off as Juliet wakes in the tomb.|sound|lighting|cut
`);

const productions = topic("reading", {
  id: "two-productions-of-a-play",
  title: ["Two Productions of a Play", "同一部剧的两种演绎"],
  summary: [
    "Compare productions of one play, live or recorded, and judge how each choice of casting, cutting, setting, lighting or sound interprets the words of the script.",
    "比较同一部剧的不同演出，无论是现场还是录像，判断选角、删节、布景、灯光或音响上的每个选择怎样诠释剧本的文字。",
  ],
  intro: [
    "Shakespeare never says how Claudius should smile or whether the ghost should be seen. Every production must decide, and each decision is a reading of the play. One *Macbeth* shows three witches stirring a cauldron; another lets their words come only as whispers in Macbeth's head, and the same lines now speak of his own ambition rather than of fate. Comparing two productions means asking what each **makes of the text**.",
    "莎士比亚从没说过克劳狄斯该怎样微笑，也没说鬼魂该不该现身。每次演出都必须做出决定，而每个决定都是对剧本的一种解读。一版《麦克白》让三个女巫围着大锅搅动；另一版只让她们的话作为低语出现在麦克白脑海中，同样的台词于是说的是他自己的野心，而不是命运。比较两种演出，就是要问每一版**把文本解读成了什么**。",
  ],
  after: ["comparing-a-play-and-its-production", "reading-a-whole-play"],
  points: [
    choose(
      "what-a-production-makes-of-the-text",
      ["What a Production Makes of the Text", "演出怎样解读文本"],
      [
        "A script gives the words; a production supplies everything else, and each choice **interprets** the words. Ask of every choice what it makes the audience believe or feel about a character, a scene or the whole play, and whether the words of the script support it. A choice can **sharpen** what the text says, **leave open** what the text leaves open, or **shift** the meaning toward something the text only hints at.\n\n> **Watch out.** Judge a production against the words: a choice that the lines contradict, such as a gentle Lady Macbeth who still says *unsex me here*, has to earn its place.",
        "剧本给出台词；演出补上其余的一切，而每个选择都在**诠释**台词。对每个选择都要问：它让观众对一个人物、一场戏或整部剧相信什么、感受到什么，剧本的文字是否支持它。一个选择可以**强化**文本所说的，**保留**文本留下的悬念，也可以把意义**转向**文本只是暗示的方向。\n\n> **注意。** 要拿台词来检验演出：如果某个选择与台词相矛盾，比如一个温柔的麦克白夫人仍然说出 *unsex me here*（除去我的女性柔情），它就必须有充分的理由。",
      ],
      ["What does this choice of a production make of the play?", "演出的这个选择把剧本解读成了什么？"],
      `
      In one Hamlet, Claudius is warm and charming, loved by his court, so that Hamlet's hatred at first looks like jealousy.|It makes the court's trust believable and leaves the audience, like Hamlet, unsure of Claudius at first.|It shows that Claudius did not murder the old king.|It turns the play into a comedy about a jealous nephew.
      A production of Macbeth shows no witches on stage; their lines come as whispers inside Macbeth's head.|It reads the prophecies as Macbeth's own ambition rather than as fate coming from outside him.|It proves that the witches are real and control Macbeth.|It cuts the prophecies out of the play.
      In one Hamlet, the ghost in the queen's room, whom Gertrude cannot see, is played only as a voice in Hamlet's ear.|It supports Gertrude's belief that Hamlet is imagining it, leaving his sanity in question.|It proves that the ghost was never real in any scene.|It shows that Gertrude is lying about what she sees.
      In one Romeo and Juliet, the families are two gangs in a modern city, and the guns are stamped with the word Sword.|It keeps Shakespeare's words but sets the feud where young people's violence feels current.|It changes the ending so that the lovers survive.|It shows that the feud is only a misunderstanding.
      A Macbeth places Lady Macbeth's sleepwalking under one cold white light, in silence but for her voice.|It isolates her guilt, leaving her alone with the blood she cannot wash away.|It shows that she is proud of what she has done.|It turns the scene into a public trial before the court.
      In one Othello, Iago speaks his soliloquies straight to the audience, smiling, as if they were his partners.|It draws the audience into his plot and makes them uneasy at sharing it.|It shows that Iago is an honest man.|It hides Iago's plans from the audience until the end.
      A Midsummer Night's Dream has the same actors play Theseus and Oberon, Hippolyta and Titania.|It suggests that the fairy world is a dream of the court, with the same quarrels in it.|It shows that the fairies are the real rulers of Athens.|It makes the two couples rivals for each other's love.
      A Doll's House ends with the sound of Nora's door slamming, echoing in the dark long after she has gone.|It makes her leaving the loudest moment of the play, a break heard far beyond the house.|It shows that Nora will come back the next morning.|It shows Torvald following her out into the night.
      In one Tempest, Prospero is played by a woman, Prospera, the mother of Miranda.|It adds a mother's protectiveness to the ruler's power and changes how her control over others is read.|It removes the magic from the play.|It makes Miranda the ruler of the island.
      One Julius Caesar dresses Caesar and his guards in the uniforms of a modern dictator.|It makes the conspirators' fear of tyranny concrete, and their murder easier to understand.|It shows that Caesar was a kind and gentle ruler.|It cuts Mark Antony's speech to the crowd.
      In one King Lear, the Fool and Cordelia are played by the same actress.|It links the two who tell Lear the truth, so that losing one echoes losing the other.|It shows that Cordelia is a fool.|It cuts the Fool out of the play.
      A Hamlet cuts Fortinbras, ending with Horatio alone among the bodies.|It ends the play in private grief rather than in the order a new ruler brings.|It shows that Denmark is saved by Norway.|It makes the ending a comic one.
      In one Merchant of Venice, Shylock is played with dignity and real pain at the loss of his daughter.|It draws sympathy to a figure the court mocks, sharpening the play's questions about prejudice.|It makes Shylock a simple comic villain.|It shows that the court treats Shylock fairly.
      A Macbeth sets the play in a cold, gray military camp in a modern war.|It makes Macbeth's ambition the ambition of a soldier among soldiers, and the violence familiar.|It turns the play into a story of peace.|It removes the murders from the plot.
      In one Twelfth Night, Malvolio's final line, "I'll be revenged on the whole pack of you," is spoken in tears, not rage.|It makes the comedy's cruelty to him painful, darkening the happy ending.|It shows that Malvolio enjoyed the joke.|It makes Malvolio the hero who marries Olivia.
      One Othello casts a white actor as Othello among a company of Black actors.|It reverses the play's racial lines to make the audience see the prejudice from a new side.|It removes race from the play entirely.|It shows that Iago is Othello's brother.
      A Tempest ends with Caliban alone on the island, watching the ships sail away.|It turns the ending toward the colonized islander, left with the land that was taken from him.|It shows that Caliban sails home with Prospero.|It makes Prospero stay forever on the island.
      In one Death of a Salesman, the walls of Willy's house are see-through, so the past walks in through them.|It shows how Willy's memories break into his present, and how little shelter his home gives.|It shows that the house is new and solid.|It cuts every scene from the past.
      A King Lear plays the storm scene in total silence, the actors miming wind and rain.|It moves the storm inside Lear, making it a storm of the mind.|It shows that the weather was calm that night.|It cuts the storm scene from the play.
      In one Julius Caesar, Brutus delivers "Not that I loved Caesar less, but that I loved Rome more" while washing blood from his hands.|It undercuts his noble words with the image of the deed he must justify.|It shows that Brutus was not at the murder.|It makes Brutus the play's villain from the start.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** For *${shown.slice(0, 50)}…*, ask what the audience now believes about the play that the bare script left open.`,
        `${right}\n\n**检验。** 问一问：这个选择让观众相信了什么，而光看剧本时那一点原本是悬而未决的。`,
      ],
      [
        ["*{wrong}* goes beyond what the choice shows.", "*{wrong}* 超出了这个选择所表现的。"],
        ["*{wrong}* is the opposite of what the choice suggests.", "*{wrong}* 与这个选择的暗示相反。"],
      ],
    ),
    type(
      "naming-the-element",
      ["Naming the Element", "说出演出要素"],
      [
        "A production interprets through its **elements**: **casting**, who plays a part; the **cut**, what is left out; the **set**, where the action seems to happen; **costume**; **lighting**; **music**; and **sound**, the noises of the world offstage. Naming the element is the first step in saying what a choice does.\n\n> **Watch out.** Music is something played or sung; sound is the noise of the action, such as guns or rain.",
        "演出通过各种**要素**来诠释剧本：**casting**（选角），由谁来演一个角色；**cut**（删节），删去了什么；**set**（布景），故事似乎发生在哪里；**costume**（服装）；**lighting**（灯光）；**music**（音乐）；以及 **sound**（音响），即台下世界的声音。说出是哪种要素，是说明一个选择起什么作用的第一步。\n\n> **注意。** music 是演奏或演唱出来的；sound 是情节中的声响，比如枪声或雨声。",
      ],
      [
        "Type the element of the production that this choice changes: casting, cut, set, costume, lighting, music or sound.",
        "键入这个选择改变的演出要素：casting、cut、set、costume、lighting、music 或 sound。",
      ],
      elementLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** *${shown.slice(0, 60)}…* is a choice of ${right}.`,
        `${right}\n\n**检验。** 这是一个关于 ${right} 的选择。`,
      ],
      (wrong, right) => t(`This choice is not one of ${wrong} but of ${right}.`, `这个选择不属于 ${wrong}，而属于 ${right}。`),
    ),
  ],
});

// An ending and its kind: shown|kind|wrong|wrong
const endingLines = rows(`
  The hero and the heroine marry, and the old quarrel between their families is forgiven.|comic|tragic|open
  The old king, having lost his kingdom, dies over the body of his youngest daughter.|tragic|comic|twist
  The story stops before we learn which door the young man opened.|open|twist|tragic
  In the last line, the necklace the heroine spent ten years replacing turns out to have been fake.|twist|tragic|circular
  The novel ends on the same road, at the same inn, where its first chapter began.|circular|open|comic
  The prince, his mother, the king and the prince's rival all die in the final scene.|tragic|twist|comic
  The story ends as the character sets out on a journey whose outcome is never told.|open|circular|comic
  The play ends with three weddings and a dance.|comic|circular|open
  The poem's last stanza repeats its first, word for word.|circular|twist|tragic
  The husband everyone believed dead walks through the door in the final paragraph.|twist|open|comic
  Brutus and Cassius both die by their own hands as Antony's army wins.|tragic|comic|circular
  The twins are reunited, the lovers paired, and the duke announces a feast.|comic|tragic|twist
  We never learn whether the woman in the last scene says yes to the proposal.|open|comic|tragic
  The kindly old guardian who has helped the hero all along is revealed as the villain.|twist|circular|comic
  The film ends with the boy again standing at the gate, as he did in the first shot, now an old man.|circular|twist|open
  Othello kills Desdemona, learns she was faithful, and kills himself.|tragic|twist|open
  The last chapter ends just as the trial is about to begin, the verdict never given.|open|tragic|comic
  The quarreling lords are made friends, the lost daughter found, and all go in to dinner.|comic|open|twist
  The story's final sentence reveals that the narrator has been dead the whole time.|twist|tragic|circular
  The novel ends with the family sitting down to the same Sunday dinner with which it began.|circular|comic|open
`);

const ending = topic("reading", {
  id: "how-an-ending-shapes-a-work",
  title: ["How an Ending Shapes a Work", "结尾怎样塑造作品"],
  summary: [
    "Analyze how an author's choice of where and how to end a work, tragic or comic, open or closed, a twist or a return, shapes its structure, its meaning and its effect on the reader.",
    "分析作者在何处、以何种方式结束一部作品，是悲剧还是喜剧、开放还是封闭、反转还是回到开头，怎样塑造作品的结构、意义和对读者的效果。",
  ],
  intro: [
    "The last line of a story can change every line before it. When the heroine of *The Necklace* learns, after ten years of labor, that the jewel she lost was paste, the whole story becomes a story of waste. An author decides **where** to stop and **how**: in deaths or weddings, with a surprise, with a question left open, or back where the story began. Each choice shapes what the work means.",
    "故事的最后一句话可以改变之前的每一句。当《项链》的女主人公在辛苦了十年之后得知，她丢掉的那串首饰原来是假的，整个故事就变成了一个关于白白浪费的故事。作者决定在**哪里**停下、**怎样**停下：以死亡或婚礼收场，以一个意外收场，留下一个问题，或者回到故事开始的地方。每一种选择都塑造着作品的意义。",
  ],
  after: ["manipulating-time-in-a-story"],
  points: [
    choose(
      "what-the-ending-does",
      ["What the Ending Does", "结尾起什么作用"],
      [
        "A **tragic** ending brings the main character to ruin or death and makes the audience feel the cost of a flaw or a conflict. A **comic** ending restores order, often with marriages. A **twist** reveals something that makes the reader reread the whole. An **open** ending leaves the central question to the reader. A **circular** ending returns to the beginning, so that the reader measures what has changed. Ask what the ending **adds** to the meaning, and what the work would mean if it ended a page earlier.\n\n> **Watch out.** A surprise is not a twist unless the work has prepared for it: the clues should be there on a second reading.",
        "**悲剧**结尾让主人公走向毁灭或死亡，让观众感受到一个缺陷或一场冲突的代价。**喜剧**结尾恢复秩序，常常以婚礼收场。**反转**结尾揭示出某件事，让读者重新理解整部作品。**开放**结尾把核心问题留给读者。**环形**结尾回到开头，让读者衡量有什么改变了。要问结尾为意义**增添**了什么，如果作品提前一页结束，它的意义又会怎样。\n\n> **注意。** 意外不一定就是反转，除非作品事先有所铺垫：重读时应当能找到线索。",
      ],
      ["What does this ending do for the work?", "这个结尾为作品起了什么作用？"],
      `
      Chopin, "The Story of an Hour": the husband believed dead walks in, and the doctors say his wife died "of joy that kills."|The twist exposes the gap between the joy the doctors assume and the freedom she had felt, so the last line carries the story's irony.|It shows that she was overjoyed to see her husband alive.|It leaves open whether her husband was ever in danger.
      O. Henry, "The Gift of the Magi": each sells a treasure to buy a gift for the other's treasure, and the narrator calls them the wisest of givers.|The surprise turns two useless gifts into proof of love, changing what the whole story meant.|It shows that the couple were foolish to marry.|It leaves the reader unsure whether they exchanged gifts.
      Maupassant, "The Necklace": after ten years of labor to replace a lost necklace, Mathilde learns that it was paste.|The last revelation makes her years of sacrifice a waste, sharpening the story's judgment of vanity.|It rewards Mathilde for her years of hard work.|It reveals that the necklace had been stolen.
      Stockton, "The Lady, or the Tiger?": the story stops before the door opens and asks the reader to decide.|By refusing to resolve, it hands the reader the question of whether love or jealousy is stronger.|It shows that the princess chose the tiger.|It shows that the young man escaped through neither door.
      Romeo and Juliet: the lovers die, and their families make peace over their bodies.|The tragic ending makes the lovers' deaths the price of ending the feud.|It shows that the feud will go on forever.|It suggests that the lovers survive in secret.
      Much Ado About Nothing ends with weddings and a dance.|The comic ending restores order and pairs the lovers, closing the confusions of the plot.|It ends with the deaths of the main characters.|It leaves the lovers apart and unhappy.
      Dickens, A Tale of Two Cities: Carton goes to the guillotine thinking, "It is a far, far better thing that I do, than I have ever done."|It turns his death into the redemption of a wasted life, completing the novel's theme of sacrifice and rebirth.|It shows Carton escaping from France.|It mocks Carton's sacrifice as foolish.
      Twain, Huckleberry Finn: Huck plans to "light out for the Territory" rather than be "sivilized."|It rejects the society the novel has judged, leaving Huck free but outside it.|It shows Huck settling down happily with Aunt Sally.|It reveals that the journey was a dream.
      Shelley, Frankenstein: the creature drifts away on an ice raft, "lost in darkness and distance."|It ends without a clear resolution, leaving the creature's fate and the reader's sympathy unsettled.|It shows the creature captured and punished.|It brings Victor back to life.
      Fitzgerald, The Great Gatsby: "So we beat on, boats against the current, borne back ceaselessly into the past."|The closing image widens Gatsby's failure into everyone's struggle against time.|It shows Nick buying Gatsby's house.|It reveals that Gatsby is still alive.
      Shakespeare, King Lear: Lear dies over the body of Cordelia, asking the others to look at her lips.|The tragic ending makes the cost of Lear's early blindness unbearable, since the daughter he wronged dies just as he knows her.|It shows Cordelia restored to life and crowned queen.|It leaves open whether Lear and Cordelia ever met again.
      Shakespeare, Twelfth Night: the twins are reunited, the lovers paired, and only Malvolio storms off.|The comic ending restores order, but Malvolio's anger leaves a shadow over the happiness.|It ends with the deaths of the twins.|It leaves the twins forever apart.
      Jackson, "The Lottery": the winner of the town's lottery is stoned by her neighbors.|The final twist turns an ordinary village custom into horror, exposing blind tradition.|It shows that the winner receives a prize of money.|It leaves the reader unsure whether the lottery was held.
      Ibsen, A Doll's House: Nora walks out, and the door slams behind her.|It refuses the expected reconciliation and leaves the audience with the question of what she and marriage will become.|It shows Nora returning to Torvald at once.|It reveals that Nora has died.
      Bierce, "An Occurrence at Owl Creek Bridge": the long escape turns out to have been imagined in the instant before the hanging.|The twist makes the whole escape the dying man's last dream, sharpening the cruelty of war.|It shows that the man truly escaped and reached home.|It leaves the reader unsure whether there was a war.
      Sophocles, Oedipus the King: Oedipus blinds himself and leaves Thebes.|The tragic ending makes the man who sought the truth pay for finding it, so his blindness answers his earlier blindness to himself.|It shows Oedipus ruling happily ever after.|It reveals that the prophecy was false.
      Shakespeare, A Midsummer Night's Dream: Puck asks the audience to think they have only dreamed the play.|It closes the comedy by blurring play and dream, sending the audience out gently.|It reveals that the lovers are dead.|It leaves the lovers unpaired and unhappy.
      Hemingway, The Old Man and the Sea: Santiago drags home only the skeleton of the great fish, and sleeps dreaming of lions.|It makes his victory and loss the same, leaving him defeated but unbroken.|It shows Santiago selling the fish for a fortune.|It reveals that the fish was never caught.
      Steinbeck, Of Mice and Men: George shoots Lennie to spare him a worse death, ending their dream of a farm.|The tragic ending shows the dream destroyed by the very weakness it was meant to shelter.|It shows the two friends buying their farm.|It leaves open whether Lennie survives.
      Dickinson, "Because I could not stop for Death": the speaker, centuries later, still feels the day was shorter than a day.|It leaves the speaker in eternity, making the calm carriage ride a journey that never ends.|It returns the speaker safely home.|It reveals that the carriage ride was a dream.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Imagine *${shown.slice(0, 40)}…* ending a page earlier: what meaning would be lost?`,
        `${right}\n\n**检验。** 设想作品提前一页结束：会失去什么意义？`,
      ],
      [
        ["*{wrong}* is not what happens at the end of the work.", "*{wrong}* 不是作品结尾发生的事。"],
        ["*{wrong}* misses what the ending adds to the meaning.", "*{wrong}* 没有抓住结尾为意义增添的东西。"],
      ],
    ),
    type(
      "naming-the-kind-of-ending",
      ["Naming the Kind of Ending", "说出结尾的类型"],
      [
        "Five kinds of ending are common: **tragic**, in ruin or death; **comic**, in restored order and often marriage; **twist**, in a revelation that changes the whole; **open**, with the central question unanswered; and **circular**, back where the work began.\n\n> **Watch out.** Comic means that the ending resolves happily, not that it is funny.",
        "常见的结尾有五种：**tragic**（悲剧），以毁灭或死亡结束；**comic**（喜剧），以秩序恢复、常常以婚姻结束；**twist**（反转），以一个改变全局的揭示结束；**open**（开放），核心问题没有答案；**circular**（环形），回到作品开始的地方。\n\n> **注意。** comic 指结尾圆满收场，不是指它好笑。",
      ],
      ["Type the kind of ending: tragic, comic, twist, open or circular.", "键入结尾的类型：tragic、comic、twist、open 或 circular。"],
      endingLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** *${shown.slice(0, 60)}…* is a ${right} ending.`,
        `${right}\n\n**检验。** 这是 ${right} 式的结尾。`,
      ],
      (wrong, right) => t(`This is not a ${wrong} ending but a ${right} one.`, `这不是 ${wrong} 式的结尾，而是 ${right} 式的。`),
    ),
  ],
});

const themes = topic("reading", {
  id: "themes-that-interact",
  title: ["Themes That Interact", "相互作用的主题"],
  summary: [
    "Find two or more themes in a work and analyze how they interact and build on one another over its course.",
    "找出一部作品中的两个或更多主题，分析它们在作品进程中怎样相互作用、彼此推进。",
  ],
  intro: [
    "*Macbeth* is a play about ambition, and it is a play about guilt; but the two are not separate. Each murder that ambition demands breeds a guilt that eats away at what ambition won. A rich work rarely has one theme. Its themes **interact**: one causes another, feeds it, tests it or turns against it, and following that interaction is how a reader sees the work as a whole.",
    "《麦克白》是一部关于野心的剧，也是一部关于罪疚的剧；但两者并不是分开的。野心要求的每一桩谋杀，都滋生出罪疚，蚕食着野心赢得的东西。丰富的作品很少只有一个主题。它的几个主题会**相互作用**：一个引发另一个、助长它、考验它或者反过来对抗它；追踪这种相互作用，读者才能把作品看作一个整体。",
  ],
  after: ["how-a-theme-develops"],
  points: [
    choose(
      "how-two-themes-interact",
      ["How Two Themes Interact", "两个主题怎样相互作用"],
      [
        "Name each theme as an idea, then ask how they are **joined**: does one **cause** the other, as ambition causes guilt in *Macbeth*? Does one **feed** the other, as Darcy's pride feeds Elizabeth's prejudice? Do they **clash**, as the law of the state clashes with the law of the gods in *Antigone*? The interaction often drives the plot and decides the ending.\n\n> **Watch out.** Two themes listed side by side are not yet an analysis: say what one does to the other.",
        "把每个主题说成一个观念，然后问它们怎样**联系**：一个是否**引发**另一个，就像《麦克白》中野心引发罪疚？一个是否**助长**另一个，就像达西的傲慢助长了伊丽莎白的偏见？它们是否**冲突**，就像《安提戈涅》中城邦的法律与神的法律相冲突？这种相互作用常常推动情节，决定结局。\n\n> **注意。** 把两个主题并排列出还不算分析：要说出一个对另一个起了什么作用。",
      ],
      ["How do these two themes interact in the work?", "这两个主题在作品中怎样相互作用？"],
      `
      Macbeth: ambition and guilt|Ambition drives the murders, and each murder breeds guilt that destroys what ambition won.|The two themes never touch each other in the play.|Guilt makes Macbeth more ambitious and finally happy.
      Frankenstein: ambition and responsibility|Victor's ambition to create life is matched by his refusal to care for what he made, and that failure becomes the tragedy.|Victor's ambition makes him a devoted, responsible father.|A sense of responsibility stops Victor before he creates anything.
      Pride and Prejudice: pride and prejudice|Darcy's pride feeds Elizabeth's prejudice, and each must overcome a fault before they understand each other.|Pride belongs only to Elizabeth and prejudice only to Darcy, and neither changes.|The novel praises both pride and prejudice as virtues.
      Romeo and Juliet: love and hate|The families' hatred forces the love into secrecy and haste, and the love's end finally ends the hate.|Love causes the hatred between the families.|Hate makes the lovers stop loving each other.
      Huckleberry Finn: freedom and conscience|Huck's taught conscience tells him to betray Jim's freedom, and he frees himself by defying it.|Conscience and freedom always agree in the novel.|Huck obeys his conscience and returns Jim to slavery.
      "Young Goodman Brown": faith and suspicion|Brown's loss of faith turns into suspicion of everyone, and the suspicion destroys what faith he had left.|Suspicion makes Brown's faith stronger than ever.|Suspicion plays no part in the story.
      A Doll's House: marriage and selfhood|Nora's marriage depends on her playing a part, so finding a self means leaving the marriage.|Nora's marriage is where she discovers who she is.|The play treats marriage only as a matter of money.
      The Scarlet Letter: sin and hypocrisy|Hester's open sin is punished while Dimmesdale's hidden sin destroys him, so hypocrisy proves worse than confessed guilt.|Sin and hypocrisy are rewarded equally in the novel.|Dimmesdale confesses at once and is forgiven.
      Antigone: the law of the state and the law of the gods|Creon's law forbids the burial the gods' law demands, and the clash destroys Antigone and Creon's own family.|Creon and Antigone agree that the state's law comes first.|The two laws never come into conflict in the play.
      "The Story of an Hour": freedom and marriage|Her sense of freedom grows out of the end of her marriage, and the marriage's sudden return ends her life.|Her marriage is what gives her freedom.|Freedom and marriage never meet in the story.
      King Lear: sight and blindness|Gloucester sees the truth about his sons only after he is blinded, as Lear sees Cordelia's love only after he has lost everything.|Blindness makes Lear and Gloucester even more foolish.|Sight and blindness never matter to the plot.
      Hamlet: revenge and doubt|Hamlet's duty to avenge his father is checked again and again by his doubt, and the delay costs nearly everyone their lives.|Doubt makes Hamlet take revenge at once.|Revenge and doubt never touch each other.
      The Great Gatsby: dreams and class|Gatsby's dream of Daisy is a dream of rising into her class, and the class he cannot enter destroys the dream.|Class makes Gatsby's dream come true.|Dreams and class never touch in the novel.
      Othello: jealousy and trust|Iago turns Othello's trust in him into jealousy of Desdemona, so misplaced trust destroys true love.|Jealousy makes Othello trust Desdemona more.|Trust plays no part in the tragedy.
      Death of a Salesman: success and self-deception|Willy's dream of success depends on lying to himself, and when the lies fail, so does he.|Self-deception makes Willy truly successful.|Willy never thinks about success.
      Julius Caesar: honor and ambition|Brutus kills Caesar in the name of honor to stop Caesar's ambition, and is used by Cassius's ambition in turn.|Ambition and honor are the same in Brutus and Cassius.|Honor plays no part in Brutus's choices.
      The Crucible: fear and power|Fear of witchcraft gives the accusers power, and the power keeps the fear alive.|Fear makes the accusers powerless.|Power and fear never meet in the play.
      Jane Eyre: love and independence|Jane will not marry Rochester while it would cost her independence, and returns only when she can love him as an equal.|Independence makes Jane refuse love forever.|Love and independence never conflict in the novel.
      The Old Man and the Sea: pride and endurance|Santiago's pride carries him out too far, and his endurance lets him bear the loss that pride brought.|Pride makes Santiago give up at once.|Endurance plays no part in the story.
      Oedipus the King: knowledge and fate|Oedipus's search for knowledge reveals the fate he tried to escape, so knowing becomes his ruin.|Knowledge lets Oedipus escape his fate.|Fate and knowledge never meet in the play.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** In *${shown}*, say what the first theme does to the second.`,
        `${right}\n\n**检验。** 说出第一个主题对第二个主题起了什么作用。`,
      ],
      [
        ["*{wrong}* is not what happens in the work.", "*{wrong}* 不是作品中发生的事。"],
        ["*{wrong}* treats the themes as if they did not touch.", "*{wrong}* 把两个主题当成互不相干的。"],
      ],
    ),
    choose(
      "where-the-themes-meet",
      ["Where the Themes Meet", "主题交汇之处"],
      [
        "Themes meet in particular **moments**: a scene, a line or an image in which both are at work at once. Lady Macbeth's sleepwalking holds ambition and guilt together; Huck's torn letter holds conscience and freedom. Finding such a moment gives an essay its strongest evidence.\n\n> **Watch out.** A famous moment is not always the right one: ask whether both themes are in it.",
        "主题在特定的**时刻**交汇：一场戏、一句台词或一个意象，两个主题同时在其中起作用。麦克白夫人梦游时，野心和罪疚交织在一起；哈克撕掉的那封信同时容纳了良知和自由。找到这样的时刻，文章就有了最有力的证据。\n\n> **注意。** 著名的片段不一定是对的那个：要问两个主题是否都在其中。",
      ],
      ["Which moment brings both themes together?", "哪个时刻把两个主题结合在一起？"],
      `
      Macbeth: ambition and guilt|Lady Macbeth sleepwalks, trying to wash away blood that is no longer there.|The witches dance around their cauldron.|Duncan praises the pleasant air of the castle.
      Frankenstein: ambition and responsibility|Victor flees from the creature the moment it opens its eyes.|Victor studies chemistry at the university.|Victor's friend Clerval travels with him to England.
      Pride and Prejudice: pride and prejudice|Darcy's first proposal, which insults Elizabeth's family, and her angry refusal|A ball at which the characters first dance|Mr. Collins's visit to the Bennet family
      Romeo and Juliet: love and hate|Juliet learns who Romeo is and says, "My only love sprung from my only hate!"|The Nurse tells a story about Juliet as a baby.|Mercutio describes Queen Mab and her tiny chariot.
      Huckleberry Finn: freedom and conscience|Huck tears up his letter to Miss Watson: "All right, then, I'll go to hell."|Huck and Tom play at being robbers.|The king and the duke stage a play for a town.
      A Doll's House: marriage and selfhood|Nora tells Torvald that she has been his doll-wife, as she was her father's doll-child.|Nora eats macaroons in secret.|Dr. Rank visits the house in the evening.
      The Scarlet Letter: sin and hypocrisy|Dimmesdale stands at night on the scaffold where Hester stood by day.|Pearl plays beside a brook in the forest.|Hester sews fine clothing for the town.
      The Great Gatsby: dreams and class|The green light at the end of Daisy's dock, across the bay from Gatsby's new mansion|Gatsby's car is painted a bright cream color.|Nick works in the city selling bonds.
      Antigone: the state's law and the gods' law|Antigone tells Creon that his decree cannot override the unwritten, unfailing laws of the gods.|The chorus sings of the power of love.|Creon's son arrives to speak with his father.
      Douglass's Narrative: literacy and freedom|Mr. Auld forbids his wife to teach the boy, saying learning would unfit him to be a slave.|Douglass describes the songs sung on the way to the Great House Farm.|Douglass remembers his grandmother's cabin.
      King Lear: sight and blindness|Blinded Gloucester says, "I stumbled when I saw."|Lear divides the map of his kingdom.|Edgar disguises himself as Poor Tom.
      Hamlet: revenge and doubt|Hamlet finds Claudius praying and puts away his sword, unsure the moment is right.|The gravedigger tosses up Yorick's skull.|Polonius gives advice to his son Laertes.
      Othello: jealousy and trust|Othello asks "honest Iago" for proof of Desdemona's guilt.|Othello tells the senate how he won Desdemona with his stories.|Cassio drinks too much at the celebration.
      Death of a Salesman: success and self-deception|Willy tells Biff that being "well liked" is the secret of success, though no one buys from him.|Willy plants seeds in the backyard at night.|Linda mends her stockings.
      Julius Caesar: honor and ambition|Brutus tells the crowd, "Not that I loved Caesar less, but that I loved Rome more."|Caesar refuses to stay home despite his wife's dream.|Brutus quarrels with Cassius about money.
      The Crucible: fear and power|Abigail and the girls scream that they see a yellow bird, and the court believes them.|Proctor plows his field on a Sunday.|Rebecca Nurse calms a sick child.
      Jane Eyre: love and independence|Jane tells Rochester she is not a bird but "a free human being with an independent will."|Jane is locked in the red room as a child.|Jane teaches Adèle her lessons.
      The Old Man and the Sea: pride and endurance|Santiago says, "A man can be destroyed but not defeated."|The boy brings Santiago coffee in the morning.|Santiago reads about baseball in the newspaper.
      Oedipus the King: knowledge and fate|Oedipus swears to find the murderer of Laius, not knowing it is himself.|The chorus prays to the gods for relief from the plague.|Creon returns from the oracle at Delphi.
      Jane Eyre: love and conscience|Jane leaves Thornfield at dawn, though she loves Rochester, rather than live with him as his mistress.|Jane paints pictures for Rochester.|Jane meets Helen Burns at school.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** In this moment of *${shown.slice(0, 30)}…*, point to the first theme, then to the second.`,
        `${right}\n\n**检验。** 在这个时刻里，先指出第一个主题，再指出第二个。`,
      ],
      [
        ["*{wrong}* shows at most one of the themes.", "*{wrong}* 最多只体现了其中一个主题。"],
        ["*{wrong}* is a minor moment that neither theme turns on.", "*{wrong}* 是一个次要片段，两个主题都不以它为转折。"],
      ],
    ),
  ],
});

// A figure of speech and its name: shown|figure|wrong|wrong
const figureLines = rows(`
  "Parting is such sweet sorrow."|oxymoron|paradox|hyperbole
  "The child is father of the Man."|paradox|oxymoron|metonymy
  "All hands on deck!"|synecdoche|metonymy|hyperbole
  "The pen is mightier than the sword."|metonymy|synecdoche|antithesis
  "It was the best of times, it was the worst of times."|antithesis|paradox|chiasmus
  "Will all great Neptune's ocean wash this blood / Clean from my hand?"|hyperbole|apostrophe|oxymoron
  "O Romeo, Romeo, wherefore art thou Romeo?"|apostrophe|hyperbole|synecdoche
  "Ask not what your country can do for you; ask what you can do for your country."|chiasmus|antithesis|paradox
  "The White House announced a new policy this morning."|metonymy|synecdoche|apostrophe
  "I must be cruel only to be kind."|paradox|oxymoron|chiasmus
  "O Death, where is thy sting?"|apostrophe|paradox|hyperbole
  "I have a thousand reasons to stay home."|hyperbole|metonymy|antithesis
  "a deafening silence"|oxymoron|paradox|chiasmus
  "Less is more."|paradox|oxymoron|antithesis
  "The farm hired three new hands for the harvest."|synecdoche|metonymy|apostrophe
  "Washington and Moscow signed the treaty."|metonymy|synecdoche|hyperbole
  "Fair is foul, and foul is fair."|chiasmus|oxymoron|apostrophe
  "We must learn to live together as brothers or perish together as fools."|antithesis|chiasmus|paradox
  "Busy old fool, unruly Sun, / Why dost thou thus ... call on us?"|apostrophe|metonymy|hyperbole
  "Not a single sail was seen on the horizon."|synecdoche|hyperbole|oxymoron
  "the living dead"|oxymoron|apostrophe|antithesis
`);

const figures = topic("reading", {
  id: "figures-of-speech-and-their-role",
  title: ["Figures of Speech and Their Role", "修辞格及其作用"],
  summary: [
    "Interpret figures of speech, hyperbole, paradox, oxymoron, metonymy, synecdoche, apostrophe, antithesis and chiasmus, in context, and analyze the role each plays in the text.",
    "在语境中理解各种修辞格，如夸张、悖论、矛盾修饰、借代、提喻、呼语、对照和交错配列，分析每一种在文本中起的作用。",
  ],
  intro: [
    "*It was the best of times, it was the worst of times*: Dickens opens *A Tale of Two Cities* with a figure, two opposite clauses balanced against each other, and the whole novel of two cities and two extremes follows from it. A **figure of speech** bends words away from their plain sense to do something plain words cannot. At this level, naming the figure is only the start; the question is what **role** it plays where it stands.",
    "*It was the best of times, it was the worst of times*（那是最好的时代，那是最坏的时代）：狄更斯用一个修辞格开始《双城记》，两个相反的分句彼此平衡，整部关于两座城市、两个极端的小说都由此展开。**修辞格**让词语偏离字面意思，去做平实的话做不到的事。到了这一阶段，说出修辞格的名称只是开始；真正的问题是它在所处的位置上起什么**作用**。",
  ],
  after: ["paradox-and-oxymoron", "extended-metaphor"],
  points: [
    type(
      "naming-the-figure",
      ["Naming the Figure", "说出修辞格"],
      [
        "**Hyperbole** exaggerates. A **paradox** is a statement that seems to contradict itself but holds a truth; an **oxymoron** packs the contradiction into two words. **Metonymy** names a thing by something closely tied to it (*the crown* for the king); **synecdoche** names it by a part (*hands* for workers). **Apostrophe** addresses someone absent or something that cannot answer. **Antithesis** sets opposite ideas in balanced phrases; **chiasmus** repeats words or ideas in reverse order.\n\n> **Watch out.** *Ask not what your country can do for you* is antithesis too, but its reversal of the same words makes it chiasmus.",
        "**hyperbole**（夸张）是夸大。**paradox**（悖论）是看似自相矛盾却含有真理的陈述；**oxymoron**（矛盾修饰）把矛盾压缩在两个词里。**metonymy**（借代）用与事物紧密相关的东西来称呼它（用 *the crown* 指国王）；**synecdoche**（提喻）用一部分来称呼整体（用 *hands* 指工人）。**apostrophe**（呼语）是向不在场的人或不能回答的东西说话。**antithesis**（对照）用平衡的短语摆出相反的意思；**chiasmus**（交错配列）把词语或意思按相反的顺序重复。\n\n> **注意。** *Ask not what your country can do for you* 也是对照，但它把同样的词颠倒过来，所以是交错配列。",
      ],
      [
        "Type the figure of speech: hyperbole, paradox, oxymoron, metonymy, synecdoche, apostrophe, antithesis or chiasmus.",
        "键入修辞格：hyperbole、paradox、oxymoron、metonymy、synecdoche、apostrophe、antithesis 或 chiasmus。",
      ],
      figureLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [`${right}\n\n**Check.** *${shown}* uses ${right}.`, `${right}\n\n**检验。** 这句话用的是 ${right}。`],
      (wrong, right) => t(`This is not ${wrong} but ${right}.`, `这不是 ${wrong}，而是 ${right}。`),
    ),
    choose(
      "the-role-of-the-figure",
      ["The Role of the Figure", "修辞格的作用"],
      [
        "Ask what the figure **does** where it stands: what it lets the speaker say, feel or persuade that plain words would not. Macbeth's hyperbole about Neptune's ocean measures his guilt; Juliet's *sweet sorrow* holds two feelings in one breath. Tie the figure to the character, the moment and the purpose of the text.\n\n> **Watch out.** *It exaggerates* names the figure but does not give its role: say what the exaggeration shows.",
        "要问修辞格在所处的位置上**做了什么**：它让说话人说出、感受到或说服了什么，是平实的话做不到的。麦克白关于海神之洋的夸张衡量了他的罪疚；朱丽叶的 *sweet sorrow*（甜蜜的忧伤）在一口气里容纳了两种感情。要把修辞格与人物、时刻和文本的目的联系起来。\n\n> **注意。** “它在夸张”只说出了修辞格的名称，没有说出它的作用：要说出夸张表现了什么。",
      ],
      ["What role does the figure play here?", "这里的修辞格起什么作用？"],
      `
      Macbeth, just after the murder: "Will all great Neptune's ocean wash this blood / Clean from my hand?"|The hyperbole shows a guilt so great that no amount of water could wash it away.|It describes a real plan to wash in the sea.|It shows that Macbeth is proud of the deed.
      Juliet, saying good night to Romeo: "Parting is such sweet sorrow."|The oxymoron holds the pain of leaving and the sweetness of love in one breath.|It shows that Juliet is glad to see Romeo go.|It shows that she feels nothing at all.
      Dickens opens A Tale of Two Cities: "It was the best of times, it was the worst of times."|The antithesis sets up a novel of opposites, of two cities in an age of extremes.|It shows that the narrator cannot remember the year.|It says that the times were ordinary.
      Hamlet, after his harsh words to his mother: "I must be cruel only to be kind."|The paradox defends his harshness as a cure meant to save her.|It shows that he enjoys hurting her.|It promises that he will be kind to Claudius.
      Wordsworth: "The child is father of the Man."|The paradox claims that the adult grows out of the child he was.|It says that children should raise their parents.|It describes a confusing family tree.
      Kennedy: "Ask not what your country can do for you; ask what you can do for your country."|The chiasmus reverses the expected order to turn listeners from receiving to giving.|It asks citizens to demand more from their government.|It shows that the speaker is unsure of his point.
      Mark Antony to the crowd: "Friends, Romans, countrymen, lend me your ears."|The synecdoche asks vividly for the crowd's attention, not their ears.|It asks the crowd to lend him money.|It insults the crowd as foolish.
      Donne, ending a sonnet to Death: "Death, thou shalt die."|The paradox claims that eternal life will defeat death itself.|It threatens to kill a man named Death.|It shows that the speaker is terrified of dying.
      Emerson on the battle at Concord: "the shot heard round the world"|The hyperbole makes a small fight the start of a revolution felt everywhere.|It reports that the gunshot was truly very loud.|It mocks the farmers who fought there.
      "The pen is mightier than the sword."|The metonymy sets writing against force and claims that ideas outlast violence.|It compares two tools for drawing.|It says that soldiers should carry pens.
      The witches in Macbeth: "Fair is foul, and foul is fair."|The chiasmus announces a world where values are turned upside down, where nothing is what it seems.|It describes the weather on the heath.|It says that the witches are kind.
      Paul, of the dead rising: "O Death, where is thy sting?"|The apostrophe defies death as if it were a defeated enemy.|It asks a doctor about a bee sting.|It shows the speaker is afraid of death.
      Donne to the morning: "Busy old fool, unruly Sun, / Why dost thou thus ... call on us?"|The apostrophe scolds the sun, making the lovers' world more important than the day's.|It complains that the room is too hot.|It praises the sun for its punctuality.
      King, 1964: "We must learn to live together as brothers or perish together as fools."|The antithesis sets the two choices side by side, making the stakes stark.|It says that brothers are often fools.|It shows that he expects everyone to perish.
      Romeo: "O brawling love! O loving hate!"|The oxymorons show his confusion, torn between love and the feud around him.|They show that he feels calm and settled.|They describe a fight he has just won.
      Milton's Satan: "Better to reign in Hell, than serve in Heaven."|The antithesis reveals his pride, choosing power over goodness.|It shows Satan's wish to return to Heaven.|It describes the weather in Hell.
      Shakespeare: "Cowards die many times before their deaths."|The paradox shows how fear makes a coward live through death again and again in his mind.|It says that cowards cannot really die.|It praises cowards for their caution.
      Lincoln at Gettysburg: "government of the people, by the people, for the people"|The repeated phrases with changing prepositions stress that the people are the source, means and end of government.|It lists three separate governments.|It says that only some people may govern.
      Marlowe's Faustus, of Helen: "Was this the face that launched a thousand ships?"|The synecdoche and hyperbole make her beauty the cause of a whole war.|It says that Helen built ships.|It describes a real count of a thousand ships.
      Wordsworth to Milton: "Milton! thou shouldst be living at this hour."|The apostrophe calls on the dead poet to shame a present that needs his moral voice.|It reports that Milton is still alive.|It invites Milton to dinner.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Put *${shown.slice(0, 50)}…* in plain words, and see what is lost.`,
        `${right}\n\n**检验。** 把这句话改成平实的说法，看看失去了什么。`,
      ],
      [
        ["*{wrong}* reads the figure as if it were meant literally.", "*{wrong}* 把修辞格当成了字面意思。"],
        ["*{wrong}* is the opposite of what the figure conveys.", "*{wrong}* 与修辞格传达的意思相反。"],
      ],
    ),
  ],
});

/** standards12 are the topics of the reading and language standards of grades 11 and 12 placed in the grade 12 course. */
export const standards12: readonly TopicDef[] = [productions, ending, themes, figures];
