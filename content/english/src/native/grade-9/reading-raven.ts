// Grade 9: Edgar Allan Poe's "The Raven" (1845), in the public domain, read whole in three parts of six stanzas each:
// a work of the grade's own band of complexity (RL.9-10.10) whose sound and repetition build its mood (RL.9-10.4).

import { type ReadingUnitDef, t } from "@ga/content";
import { ask, passage } from "../grade-5/reading-kit.ts";

const wordChoice = { topic: "the-cumulative-impact-of-word-choice", weight: 0.3 } as const;
const gloom = { topic: "words-of-gloom-and-horror", weight: 0.2 } as const;
const craft = { topic: "words-of-narrative-craft", weight: 0.1 } as const;

const names = ["Lenore", "Pallas", "Plutonian", "Gilead", "Aidenn", "Seraphim", "Raven", "Nevermore"];

/** theRaven is a reading unit of grade 9: the whole of Poe's poem, read in order in three parts. */
export const theRaven: ReadingUnitDef = {
  id: "the-raven",
  title: t("The Raven", "乌鸦"),
  work: { author: t("Edgar Allan Poe", "埃德加·爱伦·坡"), published: t("1845", "1845 年") },
  passages: [
    passage(
      "the-raven-a-tapping-at-the-door",
      t("A Tapping at the Door", "敲门声"),
      `Once upon a midnight dreary, while I pondered, weak and weary,
Over many a quaint and curious volume of forgotten lore—
While I nodded, nearly napping, suddenly there came a tapping,
As of some one gently rapping, rapping at my chamber door.
"'Tis some visitor," I muttered, "tapping at my chamber door—
Only this and nothing more."

Ah, distinctly I remember it was in the bleak December;
And each separate dying ember wrought its ghost upon the floor.
Eagerly I wished the morrow;—vainly I had sought to borrow
From my books surcease of sorrow—sorrow for the lost Lenore—
For the rare and radiant maiden whom the angels name Lenore—
Nameless here for evermore.

And the silken, sad, uncertain rustling of each purple curtain
Thrilled me—filled me with fantastic terrors never felt before;
So that now, to still the beating of my heart, I stood repeating
"'Tis some visitor entreating entrance at my chamber door—
Some late visitor entreating entrance at my chamber door;—
This it is and nothing more."

Presently my soul grew stronger; hesitating then no longer,
"Sir," said I, "or Madam, truly your forgiveness I implore;
But the fact is I was napping, and so gently you came rapping,
And so faintly you came tapping, tapping at my chamber door,
That I scarce was sure I heard you"—here I opened wide the door;—
Darkness there and nothing more.

Deep into that darkness peering, long I stood there wondering, fearing,
Doubting, dreaming dreams no mortal ever dared to dream before;
But the silence was unbroken, and the stillness gave no token,
And the only word there spoken was the whispered word, "Lenore?"
This I whispered, and an echo murmured back the word, "Lenore!"—
Merely this and nothing more.

Back into the chamber turning, all my soul within me burning,
Soon again I heard a tapping somewhat louder than before.
"Surely," said I, "surely that is something at my window lattice;
Let me see, then, what thereat is, and this mystery explore—
Let my heart be still a moment and this mystery explore;—
'Tis the wind and nothing more!"`,
      [wordChoice, gloom, craft],
      [
        ask(
          t("Why is the speaker reading old books so late at night?", "说话人为什么深夜还在读旧书？"),
          t("He hopes they will ease his sorrow for the lost Lenore", "他希望书能减轻他失去丽诺尔的悲伤"),
          [
            t("He is studying for a test the next morning", "他在为第二天早上的考试复习"),
            t("A visitor asked him to look something up", "一位来客请他查一样东西"),
            t("He is searching the books for a word the Raven speaks", "他在书中查找乌鸦说的一个词"),
          ],
          t(
            'The second stanza says he "sought to borrow / From my books surcease of sorrow—sorrow for the lost Lenore": he reads to find an end to his grief.',
            "第二节说他想从书中求得 surcease of sorrow（悲伤的止息），即为失去丽诺尔而悲伤：他读书是为了让悲伤停下来。",
          ),
          [
            t("No test is mentioned; the poem gives grief as his reason.", "诗中没有提到考试，给出的原因是悲伤。"),
            t("The visitor never arrives; he only imagines one.", "来客根本没有出现，只是他的想象。"),
            t("The Raven has not yet appeared in these stanzas.", "这几节里乌鸦还没有出现。"),
          ],
        ),
        ask(
          t('What does "surcease of sorrow" mean?', "surcease of sorrow 是什么意思？"),
          t("An end to sorrow", "悲伤的止息"),
          [t("A deeper sorrow", "更深的悲伤"), t("A song of sorrow", "悲伤的歌"), t("The cause of sorrow", "悲伤的起因")],
          t(
            '*Surcease* is an old word for a stopping: he wished the books could bring his sorrow to an end, but he sought it "vainly," in vain.',
            "*Surcease* 是表示停止的古词：他希望书能让悲伤停止，但他是 vainly（徒然地）去求的。",
          ),
        ),
        ask(
          t("What does the speaker find when he opens the door?", "说话人开门时看到了什么？"),
          t("Only darkness", "只有黑暗"),
          [t("The Raven", "乌鸦"), t("A traveler in a cloak", "一个披斗篷的旅人"), t("Lenore", "丽诺尔")],
          t(
            'The fourth stanza ends: "here I opened wide the door;— / Darkness there and nothing more."',
            "第四节结尾说他把门大开，门外只有黑暗，别无他物。",
          ),
        ),
        ask(
          t(
            'What does the repeated "nothing more" at the end of the stanzas do to the mood?',
            "每节末尾反复出现的 nothing more 对气氛有什么作用？",
          ),
          t("It tries to calm his fear while the fear keeps growing, building suspense", "它想压住恐惧，而恐惧却不断增长，营造出悬念"),
          [
            t("It shows that he is bored and nothing will happen", "它表明他很无聊，什么也不会发生"),
            t("It makes the poem cheerful and light", "它让诗显得欢快轻松"),
            t("It tells the reader that the tapping has stopped for good", "它告诉读者敲门声已经永远停了"),
          ],
          t(
            'He keeps telling himself it is "nothing more," yet each stanza brings louder tapping, "fantastic terrors" and whispers in the dark: the refrain reassures while the poem grows more frightening.',
            "他不断告诉自己“不过如此”，可每一节都带来更响的敲门声、fantastic terrors（奇异的恐惧）和黑暗中的低语：叠句在安慰，诗却越来越可怕。",
          ),
        ),
      ],
      names,
    ),
    passage(
      "the-raven-the-bird-speaks",
      t("The Bird Speaks", "鸟儿开口"),
      `Open here I flung the shutter, when, with many a flirt and flutter,
In there stepped a stately Raven of the saintly days of yore;
Not the least obeisance made he; not a minute stopped or stayed he;
But, with mien of lord or lady, perched above my chamber door—
Perched upon a bust of Pallas just above my chamber door—
Perched, and sat, and nothing more.

Then this ebony bird beguiling my sad fancy into smiling,
By the grave and stern decorum of the countenance it wore,
"Though thy crest be shorn and shaven, thou," I said, "art sure no craven,
Ghastly grim and ancient Raven wandering from the Nightly shore—
Tell me what thy lordly name is on the Night's Plutonian shore!"
Quoth the Raven "Nevermore."

Much I marvelled this ungainly fowl to hear discourse so plainly,
Though its answer little meaning—little relevancy bore;
For we cannot help agreeing that no living human being
Ever yet was blessed with seeing bird above his chamber door—
Bird or beast upon the sculptured bust above his chamber door,
With such name as "Nevermore."

But the Raven, sitting lonely on the placid bust, spoke only
That one word, as if his soul in that one word he did outpour.
Nothing farther then he uttered—not a feather then he fluttered—
Till I scarcely more than muttered "Other friends have flown before—
On the morrow he will leave me, as my Hopes have flown before."
Then the bird said "Nevermore."

Startled at the stillness broken by reply so aptly spoken,
"Doubtless," said I, "what it utters is its only stock and store
Caught from some unhappy master whom unmerciful Disaster
Followed fast and followed faster till his songs one burden bore—
Till the dirges of his Hope that melancholy burden bore
Of 'Never—nevermore'."

But the Raven still beguiling all my fancy into smiling,
Straight I wheeled a cushioned seat in front of bird, and bust and door;
Then, upon the velvet sinking, I betook myself to linking
Fancy unto fancy, thinking what this ominous bird of yore—
What this grim, ungainly, ghastly, gaunt, and ominous bird of yore
Meant in croaking "Nevermore."`,
      [wordChoice, gloom, craft],
      [
        ask(
          t("Where does the Raven perch?", "乌鸦落在哪里？"),
          t("On a bust of Pallas above the chamber door", "房门上方的帕拉斯半身像上"),
          [
            t("On the lattice of the window", "窗格上"),
            t("On the arm of the speaker's chair", "说话人椅子的扶手上"),
            t("On the lamp beside his books", "他书旁的灯上"),
          ],
          t(
            'The first stanza of this part says it "perched upon a bust of Pallas just above my chamber door."',
            "这一部分第一节说它落在房门正上方的帕拉斯半身像上。",
          ),
        ),
        ask(
          t("How does the speaker first react to the Raven?", "说话人最初对乌鸦有什么反应？"),
          t("Its solemn manner amuses him and draws a smile", "它庄重的样子逗乐了他，让他露出微笑"),
          [
            t("He is terrified and runs from the room", "他吓坏了，逃出房间"),
            t("He is angry and orders it out at once", "他很生气，立刻把它赶出去"),
            t("He ignores it and goes back to his books", "他不理它，接着读书"),
          ],
          t(
            'The bird is "beguiling my sad fancy into smiling, / By the grave and stern decorum of the countenance it wore": its serious look makes him smile.',
            "这只鸟 beguiling my sad fancy into smiling（把我悲伤的心思诱成微笑），凭的是它脸上庄重严肃的神气：它一本正经的样子让他笑了。",
          ),
        ),
        ask(
          t('How does the speaker explain the word "Nevermore"?', "说话人怎样解释 Nevermore 这个词？"),
          t("It is the only word the bird learned from an unhappy master", "这是鸟从一位不幸的主人那里学来的唯一一个词"),
          [
            t("It is a message sent to him by Lenore", "这是丽诺尔捎给他的口信"),
            t("It is the name of the bird's homeland", "这是鸟的家乡的名字"),
            t("It is a word he once taught the bird himself", "这是他自己曾教给鸟的词"),
          ],
          t(
            'He reasons that "what it utters is its only stock and store / Caught from some unhappy master" whose songs all ended in "Never—nevermore."',
            "他推想，它说的话是它仅有的存货，学自某位不幸的主人，那人的歌都以 Never—nevermore 收尾。",
          ),
        ),
        ask(
          t(
            'What does the speaker expect when he mutters "Other friends have flown before"?',
            "说话人低声说 Other friends have flown before 时，他预料会怎样？",
          ),
          t("That the bird will leave him tomorrow, as his hopes have", "鸟明天就会离开他，就像他的希望一样"),
          [
            t("That his friends will come to visit him", "他的朋友们会来看他"),
            t("That the bird will stay with him forever", "鸟会永远陪着他"),
            t("That Lenore will return in the morning", "丽诺尔早上会回来"),
          ],
          t(
            'He says, "On the morrow he will leave me, as my Hopes have flown before," and the bird answers "Nevermore," that it will never leave.',
            "他说：明天它就会离开我，就像我的希望早已飞走。鸟回答 Nevermore，意思是它永远不会离开。",
          ),
        ),
      ],
      names,
    ),
    passage(
      "the-raven-nevermore",
      t("Nevermore", "永不复焉"),
      `This I sat engaged in guessing, but no syllable expressing
To the fowl whose fiery eyes now burned into my bosom's core;
This and more I sat divining, with my head at ease reclining
On the cushion's velvet lining that the lamp-light gloated o'er,
But whose velvet-violet lining with the lamp-light gloating o'er,
She shall press, ah, nevermore!

Then, methought, the air grew denser, perfumed from an unseen censer
Swung by Seraphim whose foot-falls tinkled on the tufted floor.
"Wretch," I cried, "thy God hath lent thee—by these angels he hath sent thee
Respite—respite and nepenthe from thy memories of Lenore;
Quaff, oh quaff this kind nepenthe and forget this lost Lenore!"
Quoth the Raven "Nevermore."

"Prophet!" said I, "thing of evil!—prophet still, if bird or devil!—
Whether Tempter sent, or whether tempest tossed thee here ashore,
Desolate yet all undaunted, on this desert land enchanted—
On this home by Horror haunted—tell me truly, I implore—
Is there—is there balm in Gilead?—tell me—tell me, I implore!"
Quoth the Raven "Nevermore."

"Prophet!" said I, "thing of evil!—prophet still, if bird or devil!
By that Heaven that bends above us—by that God we both adore—
Tell this soul with sorrow laden if, within the distant Aidenn,
It shall clasp a sainted maiden whom the angels name Lenore—
Clasp a rare and radiant maiden whom the angels name Lenore."
Quoth the Raven "Nevermore."

"Be that word our sign of parting, bird or fiend!" I shrieked, upstarting—
"Get thee back into the tempest and the Night's Plutonian shore!
Leave no black plume as a token of that lie thy soul hath spoken!
Leave my loneliness unbroken!—quit the bust above my door!
Take thy beak from out my heart, and take thy form from off my door!"
Quoth the Raven "Nevermore."

And the Raven, never flitting, still is sitting, still is sitting
On the pallid bust of Pallas just above my chamber door;
And his eyes have all the seeming of a demon's that is dreaming,
And the lamp-light o'er him streaming throws his shadow on the floor;
And my soul from out that shadow that lies floating on the floor
Shall be lifted—nevermore!`,
      [wordChoice, gloom, craft],
      [
        ask(
          t('What is the speaker asking in "Is there balm in Gilead?"', "说话人问 Is there balm in Gilead? 是在问什么？"),
          t("Whether there is any healing for his grief", "他的悲伤有没有药可医"),
          [
            t("Whether the bird came from a far country", "鸟是不是从远方来的"),
            t("Whether he should buy medicine for an illness", "他是否该为一种病买药"),
            t("Whether a storm is coming", "是不是要来暴风雨了"),
          ],
          t(
            "Balm is a soothing medicine, and the balm of Gilead is a healing remedy named in the Bible: he begs to know whether his sorrow can ever be eased, and the bird says it never can.",
            "Balm 是镇痛的药膏，基列的乳香是圣经中提到的疗伤良药：他恳求知道自己的悲伤能否得到缓解，而鸟说永远不能。",
          ),
        ),
        ask(
          t("What does the speaker ask the Raven in the fourth stanza of this part?", "在这一部分的第四节，说话人问了乌鸦什么？"),
          t("Whether his soul will be with Lenore in heaven", "他的灵魂能否在天堂与丽诺尔相会"),
          [
            t("Whether Lenore is still alive somewhere", "丽诺尔是否还活在某处"),
            t("Whether the bird will carry a message to Lenore", "鸟能否给丽诺尔带个口信"),
            t("Whether he will forget Lenore in time", "他是否终将忘掉丽诺尔"),
          ],
          t(
            'He asks if, "within the distant Aidenn," a word for paradise, his soul "shall clasp a sainted maiden whom the angels name Lenore."',
            "他问：在遥远的 Aidenn（天堂）里，他的灵魂能否拥抱那位天使们称作丽诺尔的圣洁少女。",
          ),
        ),
        ask(
          t("How has the speaker changed from the start of the poem to its end?", "从诗的开头到结尾，说话人有了什么变化？"),
          t("From trying to calm his fears to lasting despair", "从努力压住恐惧变成了永久的绝望"),
          [
            t("From grief to peace, as he forgets Lenore", "从悲伤变得平静，因为他忘了丽诺尔"),
            t("From fear of the bird to friendship with it", "从害怕鸟变成与它为友"),
            t("From despair to hope of seeing Lenore again", "从绝望变成有望再见丽诺尔"),
          ],
          t(
            'At the start he tells himself the tapping is "nothing more"; by the end his soul lies in the Raven\'s shadow and "Shall be lifted—nevermore!"',
            "开头他告诉自己敲门声“不过如此”；到结尾，他的灵魂躺在乌鸦的阴影里，永远不会被托起。",
          ),
        ),
        ask(
          t("What does the last stanza suggest about the Raven?", "最后一节暗示了乌鸦是什么？"),
          t("It stays forever, as the grief that will never leave him", "它永远留下，就像永不离开他的悲伤"),
          [
            t("It flies away at dawn, ending his sorrow", "它在黎明时飞走，结束了他的悲伤"),
            t("It was only a dream that ends when he wakes", "它只是一场梦，醒来就结束了"),
            t("It is Lenore returned in the shape of a bird", "它是化作鸟回来的丽诺尔"),
          ],
          t(
            'The bird is "never flitting, still is sitting," and its shadow holds his soul: like his grief, it will never go.',
            "这只鸟 never flitting, still is sitting（从不飞离，仍然坐着），它的阴影罩住了他的灵魂：就像他的悲伤，它永远不会离开。",
          ),
        ),
      ],
      names,
    ),
  ],
};
