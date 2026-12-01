// Grade 10: Abraham Lincoln's second inaugural address (1865), in the public domain, read whole in two parts: a
// seminal U.S. speech (RI.9-10.9) whose turn from blame to healing is carried by its rhetoric (RI.9-10.6).

import { type ReadingUnitDef, t } from "@ga/content";
import { ask, passage } from "../grade-5/reading-kit.ts";

const speech = { topic: "reading-a-seminal-us-speech", weight: 0.3 } as const;
const devices = { topic: "rhetorical-devices", weight: 0.2 } as const;
const academic = { topic: "academic-words-2", weight: 0.1 } as const;

const names = ["Lincoln", "Almighty", "Bible", "God", "God's", "His", "He", "Union", "Presidential", "North", "South"];

/** lincolnsSecondInaugural is a reading unit of grade 10: the whole of Lincoln's second inaugural address, in two parts. */
export const lincolnsSecondInaugural: ReadingUnitDef = {
  id: "lincolns-second-inaugural",
  title: t("Lincoln's Second Inaugural Address", "林肯第二次就职演说"),
  work: { author: t("Abraham Lincoln", "亚伯拉罕·林肯"), published: t("1865", "1865 年") },
  passages: [
    passage(
      "lincolns-second-inaugural-and-the-war-came",
      t("And the War Came", "于是战争来了"),
      `Fellow-Countrymen: At this second appearing to take the oath of the Presidential office there is less occasion for an extended address than there was at the first. Then a statement somewhat in detail of a course to be pursued seemed fitting and proper. Now, at the expiration of four years, during which public declarations have been constantly called forth on every point and phase of the great contest which still absorbs the attention and engrosses the energies of the nation, little that is new could be presented. The progress of our arms, upon which all else chiefly depends, is as well known to the public as to myself, and it is, I trust, reasonably satisfactory and encouraging to all. With high hope for the future, no prediction in regard to it is ventured.

On the occasion corresponding to this four years ago all thoughts were anxiously directed to an impending civil war. All dreaded it, all sought to avert it. While the inaugural address was being delivered from this place, devoted altogether to saving the Union without war, insurgent agents were in the city seeking to destroy it without war—seeking to dissolve the Union and divide effects by negotiation. Both parties deprecated war, but one of them would make war rather than let the nation survive, and the other would accept war rather than let it perish, and the war came.

One-eighth of the whole population were colored slaves, not distributed generally over the Union, but localized in the southern part of it. These slaves constituted a peculiar and powerful interest. All knew that this interest was somehow the cause of the war. To strengthen, perpetuate, and extend this interest was the object for which the insurgents would rend the Union even by war, while the Government claimed no right to do more than to restrict the territorial enlargement of it. Neither party expected for the war the magnitude or the duration which it has already attained. Neither anticipated that the cause of the conflict might cease with or even before the conflict itself should cease. Each looked for an easier triumph, and a result less fundamental and astounding.`,
      [speech, devices, academic],
      [
        ask(
          t("Why does Lincoln say there is little need for a long address?", "林肯为什么说没有必要发表长篇演说？"),
          t("The war has been discussed for four years, and its progress is already known", "这场战争已经讨论了四年，战况大家都已知道"),
          [
            t("He is too ill to speak for long", "他病得太重，不能长时间讲话"),
            t("The war is over, so there is nothing left to say", "战争已经结束，没什么可说的了"),
            t("He plans to give his full speech to Congress later", "他打算以后再向国会发表完整的演说"),
          ],
          t(
            'He says that public declarations have been "constantly called forth" for four years and that the progress of the armies "is as well known to the public as to myself."',
            "他说四年来公开声明“不断发表”，军队的进展“公众和我一样清楚”。",
          ),
        ),
        ask(
          t(
            'What does the sentence ending "and the war came" suggest about how the war began?',
            "以 “and the war came” 结尾的那句话暗示了战争是怎样开始的？",
          ),
          t(
            "Both sides hated war, but one would make it and the other would accept it, so it arrived almost like a force no one controlled",
            "双方都厌恶战争，但一方要发动它，另一方愿意接受它，于是它几乎像一股没人能控制的力量那样降临",
          ),
          [
            t("The North started the war on purpose to end slavery at once", "北方故意挑起战争，好立刻废除奴隶制"),
            t("Both sides wanted the war and planned it for years", "双方都想打仗，并为此筹划了多年"),
            t("The war began by accident when an agent fired a shot", "战争是因为一名特工开了一枪而意外开始的"),
          ],
          t(
            'The parallel clauses "one of them would make war ... and the other would accept war" lead to the short, flat ending "and the war came," as if no one could stop it.',
            "平行的分句 one of them would make war … and the other would accept war 引出简短平淡的结尾 and the war came，仿佛谁也挡不住它。",
          ),
        ),
        ask(
          t("What does Lincoln name as the cause of the war?", "林肯说战争的起因是什么？"),
          t("Slavery, the interest that the South sought to extend", "奴隶制，也就是南方想要扩张的那种利益"),
          [
            t("A quarrel over taxes on trade", "一场关于贸易税的争执"),
            t("The election of a new president", "新总统的当选"),
            t("A dispute over the borders of the states", "一场关于州界的纠纷"),
          ],
          t(
            'He says the slaves "constituted a peculiar and powerful interest" and "All knew that this interest was somehow the cause of the war."',
            "他说奴隶构成了“一种特殊而强大的利益”，“人人都知道这种利益不知怎的就是战争的起因”。",
          ),
        ),
        ask(
          t('Why does Lincoln repeat "Neither" and "Each" at the end of the passage?', "林肯为什么在这段末尾反复用 “Neither” 和 “Each”？"),
          t("To show that both sides misjudged the war in the same way", "为了说明双方以同样的方式误判了这场战争"),
          [
            t("To blame the South alone for a long war", "为了把战争拖长的责任只归于南方"),
            t("To praise the North for expecting a hard war", "为了称赞北方早料到这是一场艰难的战争"),
            t("To say that the war has ended in a draw", "为了说明战争以平局结束"),
          ],
          t(
            '"Neither party expected," "Neither anticipated," "Each looked for an easier triumph": the repetition puts both sides on the same footing.',
            "“Neither party expected”“Neither anticipated”“Each looked for an easier triumph”：这种重复把双方放在同一位置上。",
          ),
        ),
      ],
      names,
    ),
    passage(
      "lincolns-second-inaugural-with-malice-toward-none",
      t("With Malice Toward None", "不对任何人怀有恶意"),
      `Both read the same Bible and pray to the same God, and each invokes His aid against the other. It may seem strange that any men should dare to ask a just God's assistance in wringing their bread from the sweat of other men's faces, but let us judge not, that we be not judged. The prayers of both could not be answered. That of neither has been answered fully. The Almighty has His own purposes. "Woe unto the world because of offenses; for it must needs be that offenses come, but woe to that man by whom the offense cometh."

If we shall suppose that American slavery is one of those offenses which, in the providence of God, must needs come, but which, having continued through His appointed time, He now wills to remove, and that He gives to both North and South this terrible war as the woe due to those by whom the offense came, shall we discern therein any departure from those divine attributes which the believers in a living God always ascribe to Him? Fondly do we hope, fervently do we pray, that this mighty scourge of war may speedily pass away. Yet, if God wills that it continue until all the wealth piled by the bondsman's two hundred and fifty years of unrequited toil shall be sunk, and until every drop of blood drawn with the lash shall be paid by another drawn with the sword, as was said three thousand years ago, so still it must be said "the judgments of the Lord are true and righteous altogether."

With malice toward none, with charity for all, with firmness in the right as God gives us to see the right, let us strive on to finish the work we are in, to bind up the nation's wounds, to care for him who shall have borne the battle and for his widow and his orphan, to do all which may achieve and cherish a just and lasting peace among ourselves and with all nations.`,
      [speech, devices, academic],
      [
        ask(
          t(
            'Why does Lincoln say "let us judge not, that we be not judged" right after calling slavery wrong?',
            "林肯为什么在说奴隶制不对之后，紧接着说 “let us judge not, that we be not judged”？",
          ),
          t(
            "He condemns slavery but warns the North not to set itself up as the South's judge",
            "他谴责奴隶制，却告诫北方不要自居为南方的审判者",
          ),
          [
            t("He takes back his claim that slavery is wrong", "他收回了奴隶制不对的说法"),
            t("He asks the courts to judge the leaders of the South", "他请法院审判南方的领导人"),
            t("He says that God will not judge anyone", "他说上帝不会审判任何人"),
          ],
          t(
            'He calls it "strange" to ask God\'s help in "wringing their bread from the sweat of other men\'s faces," then quotes the Bible\'s warning against judging others.',
            "他说求上帝帮忙“从别人脸上的汗水里榨取面包”是件“怪事”，随即引用《圣经》中不要论断别人的告诫。",
          ),
        ),
        ask(
          t(
            "According to the second paragraph, why might God have given the war to both North and South?",
            "按第二段的说法，上帝为什么可能把这场战争降给南北双方？",
          ),
          t("As the punishment both owe for the offense of slavery", "作为双方都应为奴隶制这一罪过承受的惩罚"),
          [
            t("As a reward to the North for its faith", "作为对北方信仰的奖赏"),
            t("As a test of which army was braver", "作为对哪一方军队更勇敢的考验"),
            t("As a punishment for the South alone", "作为只对南方的惩罚"),
          ],
          t(
            'He supposes that God "gives to both North and South this terrible war as the woe due to those by whom the offense came."',
            "他设想上帝 gives to both North and South this terrible war as the woe due to those by whom the offense came（把这场可怕的战争降给南北双方，作为罪过者应受的灾祸）。",
          ),
        ),
        ask(
          t(
            'What does the balance of "every drop of blood drawn with the lash" and "another drawn with the sword" suggest?',
            "“every drop of blood drawn with the lash” 和 “another drawn with the sword” 的对称暗示了什么？",
          ),
          t(
            "The bloodshed of the war may be repaying, drop for drop, the cruelty of slavery",
            "战争的流血也许正在一滴一滴地偿还奴隶制的残忍",
          ),
          [
            t("The war has been less cruel than slavery was", "战争没有奴隶制那么残忍"),
            t("Soldiers should be whipped for deserting", "逃兵应该受鞭刑"),
            t("Slavery will return once the war ends", "战争结束后奴隶制会卷土重来"),
          ],
          t(
            "The two matched phrases, the lash against the sword, make the war a payment for two hundred and fifty years of unpaid toil.",
            "两个对称的短语，鞭子对刀剑，把战争变成了对两百五十年无偿劳作的偿还。",
          ),
        ),
        ask(
          t("What does the last paragraph ask the nation to do?", "最后一段请求国家做什么？"),
          t(
            "Finish the war, then heal its wounds and care for its victims, without revenge",
            "打完这场战争，然后治愈创伤、照顾受难者，不要报复",
          ),
          [
            t("Punish the South so that it can never rebel again", "惩罚南方，让它再也不能反叛"),
            t("Stop fighting at once and let the South leave the Union", "立刻停战，让南方脱离联邦"),
            t("Celebrate the North's victory over its enemies", "庆祝北方战胜敌人"),
          ],
          t(
            '"With malice toward none, with charity for all," he asks the nation "to bind up the nation\'s wounds" and to care for the soldier, "his widow and his orphan."',
            "他说 With malice toward none, with charity for all（不对任何人怀有恶意，对所有人心存仁爱），请国家“包扎国家的伤口”，照顾士兵和“他的遗孀与孤儿”。",
          ),
        ),
      ],
      names,
    ),
  ],
};
