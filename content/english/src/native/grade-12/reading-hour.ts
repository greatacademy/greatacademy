// Grade 12: Kate Chopin's "The Story of an Hour" (1894), in the public domain, read whole in two parts: a story
// whose twist ending reshapes everything before it (RL.11-12.5) and whose themes of freedom and marriage interact
// (RL.11-12.2).

import { type ReadingUnitDef, t } from "@ga/content";
import { ask, passage } from "../grade-5/reading-kit.ts";

const ending = { topic: "how-an-ending-shapes-a-work", weight: 0.3 } as const;
const themes = { topic: "themes-that-interact", weight: 0.2 } as const;

const names = ["Mallard", "Mrs", "Josephine", "Richards", "Brently", "Louise", "Victory"];

/** theStoryOfAnHour is a reading unit of grade 12: the whole of Chopin's "The Story of an Hour", in two parts. */
export const theStoryOfAnHour: ReadingUnitDef = {
  id: "the-story-of-an-hour",
  title: t('"The Story of an Hour"', "《一小时的故事》"),
  work: { author: t("Kate Chopin", "凯特·肖邦"), published: t("1894", "1894 年") },
  passages: [
    passage(
      "the-story-of-an-hour-the-open-window",
      t("The Open Window", "敞开的窗"),
      `Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband's death.

It was her sister Josephine who told her, in broken sentences; veiled hints that revealed in half concealing. Her husband's friend Richards was there, too, near her. It was he who had been in the newspaper office when intelligence of the railroad disaster was received, with Brently Mallard's name leading the list of "killed." He had only taken the time to assure himself of its truth by a second telegram, and had hastened to forestall any less careful, less tender friend in bearing the sad message.

She did not hear the story as many women have heard the same, with a paralyzed inability to accept its significance. She wept at once, with sudden, wild abandonment, in her sister's arms. When the storm of grief had spent itself she went away to her room alone. She would have no one follow her.

There stood, facing the open window, a comfortable, roomy armchair. Into this she sank, pressed down by a physical exhaustion that haunted her body and seemed to reach into her soul.

She could see in the open square before her house the tops of trees that were all aquiver with the new spring life. The delicious breath of rain was in the air. In the street below a peddler was crying his wares. The notes of a distant song which some one was singing reached her faintly, and countless sparrows were twittering in the eaves.

There were patches of blue sky showing here and there through the clouds that had met and piled one above the other in the west facing her window.

She sat with her head thrown back upon the cushion of the chair, quite motionless, except when a sob came up into her throat and shook her, as a child who has cried itself to sleep continues to sob in its dreams.

She was young, with a fair, calm face, whose lines bespoke repression and even a certain strength. But now there was a dull stare in her eyes, whose gaze was fixed away off yonder on one of those patches of blue sky. It was not a glance of reflection, but rather indicated a suspension of intelligent thought.

There was something coming to her and she was waiting for it, fearfully. What was it? She did not know; it was too subtle and elusive to name. But she felt it, creeping out of the sky, reaching toward her through the sounds, the scents, the color that filled the air.

Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been.`,
      [ending, themes],
      [
        ask(
          t("Why is great care taken in telling Mrs. Mallard the news?", "为什么告诉马拉德夫人这个消息时要格外小心？"),
          t("She has a heart trouble, and a shock might harm her", "她有心脏病，受到惊吓可能会伤害她"),
          [
            t("No one is sure yet that her husband is dead", "还没有人确定她丈夫已经死了"),
            t("She is known to have a violent temper", "大家都知道她脾气暴躁"),
            t("Her sister wants to keep the news a secret", "她姐姐想对这个消息保密"),
          ],
          t(
            'The first sentence says she "was afflicted with a heart trouble," so the news had to be broken "as gently as possible." The detail matters again at the end.',
            "第一句就说她“患有心脏病”，所以消息必须“尽可能温和地”告诉她。这个细节在结尾会再次起作用。",
          ),
        ),
        ask(
          t(
            "What does the scene outside the window, with spring trees, rain and singing sparrows, suggest?",
            "窗外的景象，春天的树、雨的气息和啁啾的麻雀，暗示了什么？",
          ),
          t("New life and possibility, at odds with the news of death", "新的生命和可能，与死亡的消息形成反差"),
          [
            t("That a storm is about to destroy the town", "一场风暴即将摧毁小镇"),
            t("That the whole town is mourning her husband", "全镇都在为她丈夫哀悼"),
            t("That winter is coming and life is ending", "冬天就要来了，生命正在结束"),
          ],
          t(
            'The trees are "all aquiver with the new spring life," and there are "patches of blue sky": the world outside points not to death but to a beginning.',
            "树木“因春天的新生命而颤动”，天上有“一片片蓝天”：窗外的世界指向的不是死亡，而是开始。",
          ),
        ),
        ask(
          t(
            'What do the "lines" of her face, which "bespoke repression and even a certain strength," hint about her life?',
            "她脸上那些“透出压抑甚至某种力量”的“纹路”，暗示了她过着怎样的生活？",
          ),
          t("She has long held back her own feelings and wishes", "她长期压抑着自己的感受和愿望"),
          [
            t("She has lived a life of complete freedom", "她一直过着完全自由的生活"),
            t("She is much older than she looks", "她比看上去老得多"),
            t("She has been ill since she was a child", "她从小就一直生病"),
          ],
          t(
            '"Repression" means holding something down. Chopin gives the reader a clue to her marriage before the story says a word about it.',
            "“repression”的意思是把某种东西压下去。在故事谈到她的婚姻之前，肖邦就给了读者一条线索。",
          ),
        ),
        ask(
          t("Why does she try to beat back the thing that is approaching her?", "她为什么要竭力把正在逼近的那个东西挡回去？"),
          t("She senses a feeling she believes a grieving wife should not have", "她感到了一种她认为悲伤的妻子不该有的感情"),
          [
            t("She is afraid that a thief is climbing in the window", "她害怕有小偷从窗户爬进来"),
            t("She wants to go and see her husband's body", "她想去看丈夫的遗体"),
            t("She is trying to stop herself from fainting", "她想让自己不要晕过去"),
          ],
          t(
            'She waits for it "fearfully" and strives "to beat it back with her will." The story builds suspense before naming the feeling.',
            "她“恐惧地”等着它，竭力“用意志把它挡回去”。故事在说出这种感情之前先营造了悬念。",
          ),
        ),
      ],
      names,
    ),
    passage(
      "the-story-of-an-hour-joy-that-kills",
      t("Joy That Kills", "致命的喜悦"),
      `When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: "free, free, free!" The vacant stare and the look of terror that had followed it went from her eyes. They stayed keen and bright. Her pulses beat fast, and the coursing blood warmed and relaxed every inch of her body.

She did not stop to ask if it were or were not a monstrous joy that held her. A clear and exalted perception enabled her to dismiss the suggestion as trivial.

She knew that she would weep again when she saw the kind, tender hands folded in death; the face that had never looked save with love upon her, fixed and gray and dead. But she saw beyond that bitter moment a long procession of years to come that would belong to her absolutely. And she opened and spread her arms out to them in welcome.

There would be no one to live for during those coming years; she would live for herself. There would be no powerful will bending hers in that blind persistence with which men and women believe they have a right to impose a private will upon a fellow-creature. A kind intention or a cruel intention made the act seem no less a crime as she looked upon it in that brief moment of illumination.

And yet she had loved him—sometimes. Often she had not. What did it matter! What could love, the unsolved mystery, count for in the face of this possession of self-assertion which she suddenly recognized as the strongest impulse of her being!

"Free! Body and soul free!" she kept whispering.

Josephine was kneeling before the closed door with her lips to the keyhole, imploring for admission. "Louise, open the door! I beg; open the door—you will make yourself ill. What are you doing, Louise? For heaven's sake open the door."

"Go away. I am not making myself ill." No; she was drinking in a very elixir of life through that open window.

Her fancy was running riot along those days ahead of her. Spring days, and summer days, and all sorts of days that would be her own. She breathed a quick prayer that life might be long. It was only yesterday she had thought with a shudder that life might be long.

She arose at length and opened the door to her sister's importunities. There was a feverish triumph in her eyes, and she carried herself unwittingly like a goddess of Victory. She clasped her sister's waist, and together they descended the stairs. Richards stood waiting for them at the bottom.

Some one was opening the front door with a latchkey. It was Brently Mallard who entered, a little travel-stained, composedly carrying his grip-sack and umbrella. He had been far from the scene of the accident, and did not even know there had been one. He stood amazed at Josephine's piercing cry; at Richards' quick motion to screen him from the view of his wife.

But Richards was too late.

When the doctors came they said she had died of heart disease—of joy that kills.`,
      [ending, themes],
      [
        ask(
          t('What is the "thing" that comes to her, named at last in this passage?', "这一段终于说出的、来到她身上的那个“东西”是什么？"),
          t("A sense of freedom now that she will live for herself", "一种自由感：从此她将为自己而活"),
          [
            t("Deep grief that she can never recover from", "她永远无法平复的深深悲痛"),
            t("Fear that she cannot live without money", "害怕没钱活不下去"),
            t("Anger at the railroad for the accident", "对铁路公司造成事故的愤怒"),
          ],
          t(
            'She whispers "free, free, free!" and sees "a long procession of years to come that would belong to her absolutely."',
            "她低声说“自由，自由，自由！”，看见“将来漫长的岁月，完完全全属于她自己”。",
          ),
        ),
        ask(
          t("Does the story say that her husband was cruel to her?", "故事有没有说她丈夫对她很残忍？"),
          t(
            "No: he was kind and loving, but any will imposed on another seems a crime to her",
            "没有：他和善而有爱心，但在她看来，把意志强加于他人本身就是罪过",
          ),
          [
            t("Yes: he beat her and kept her locked in the house", "是的：他打她，把她锁在家里"),
            t("Yes: he wasted all their money on gambling", "是的：他把钱都赌光了"),
            t("No: he was a stranger she had never met", "没有：他是一个她从未见过的陌生人"),
          ],
          t(
            'His hands were "kind, tender," his face "had never looked save with love upon her"; yet "A kind intention or a cruel intention made the act seem no less a crime."',
            "他的手“和善、温柔”，他的脸“看她时总是充满爱意”；然而“无论出于善意还是恶意，这种行为在她看来都同样是罪过”。",
          ),
        ),
        ask(
          t('Why is it ironic that she prays "that life might be long"?', "她祈祷“生命能长一些”，这为什么具有讽刺意味？"),
          t(
            "Only yesterday she dreaded a long life, and within minutes her life will end",
            "就在昨天她还害怕生命漫长，而几分钟后她的生命就要结束",
          ),
          [
            t("She has always wanted to die young", "她一直想年纪轻轻就死去"),
            t("Her doctors have told her she will live to be a hundred", "医生告诉过她，她能活到一百岁"),
            t("Her sister is praying for the opposite", "她姐姐的祈祷恰恰相反"),
          ],
          t(
            '"It was only yesterday she had thought with a shudder that life might be long." The reader, who knows how short the story is, feels the coming end.',
            "“就在昨天，她想到生命可能很漫长时还不寒而栗。”读者知道这个故事有多短，能感觉到结局正在逼近。",
          ),
        ),
        ask(
          t(
            'How does the doctors\' verdict, "of joy that kills," shape the meaning of the whole story?',
            "医生的结论“死于致命的喜悦”怎样塑造了整个故事的意义？",
          ),
          t(
            "They think joy at seeing him killed her, but the reader knows she died of losing her freedom",
            "他们以为是见到丈夫的喜悦害死了她，但读者知道，她死于失去自由",
          ),
          [
            t("It proves that she loved her husband more than anything", "它证明她爱丈夫胜过一切"),
            t("It shows that the doctors understood her perfectly", "它说明医生完全理解她"),
            t("It reveals that her husband had planned her death", "它揭示出她丈夫早就策划了她的死"),
          ],
          t(
            "The twist ending is ironic: only the reader, who has spent the hour with her at the window, knows that the joy was freedom and that its loss killed her.",
            "这个反转结尾充满讽刺：只有在窗前陪她度过这一小时的读者才知道，那份喜悦是自由，而失去它要了她的命。",
          ),
        ),
      ],
      names,
    ),
  ],
};
