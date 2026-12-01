// Grade 11: the Declaration of Independence (1776), in the public domain, read whole in three parts in the spelling
// of the engrossed copy: a founding document of the United States read in full (RI.11-12.9), whose principle,
// evidence and conclusion make one argument (RI.11-12.5, RI.11-12.6).

import { type ReadingUnitDef, t } from "@ga/content";
import { ask, passage } from "../grade-5/reading-kit.ts";

const founding = { topic: "reading-a-founding-document-in-full", weight: 0.3 } as const;
const documents = { topic: "analyzing-historical-documents", weight: 0.2 } as const;
const academic = [
  { topic: "academic-words-3", weight: 0.05 },
  { topic: "academic-words-2", weight: 0.05 },
] as const;

const names = ["Nature's", "God", "Creator", "Britain", "British", "Brittish", "Indian", "America", "Congress", "Providence", "English"];

/** theDeclarationOfIndependence is a reading unit of grade 11: the whole Declaration, read in order in three parts. */
export const theDeclarationOfIndependence: ReadingUnitDef = {
  id: "the-declaration-of-independence",
  title: t("The Declaration of Independence", "独立宣言"),
  work: {
    author: t("Thomas Jefferson and the Second Continental Congress", "托马斯·杰斐逊与第二届大陆会议"),
    published: t("1776", "1776 年"),
  },
  passages: [
    passage(
      "the-declaration-of-independence-self-evident-truths",
      t("Self-Evident Truths", "不言而喻的真理"),
      `When in the Course of human events, it becomes necessary for one people to dissolve the political bands which have connected them with another, and to assume among the powers of the earth, the separate and equal station to which the Laws of Nature and of Nature's God entitle them, a decent respect to the opinions of mankind requires that they should declare the causes which impel them to the separation.

We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.—That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed,—That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it, and to institute new Government, laying its foundation on such principles and organizing its powers in such form, as to them shall seem most likely to effect their Safety and Happiness. Prudence, indeed, will dictate that Governments long established should not be changed for light and transient causes; and accordingly all experience hath shewn, that mankind are more disposed to suffer, while evils are sufferable, than to right themselves by abolishing the forms to which they are accustomed. But when a long train of abuses and usurpations, pursuing invariably the same Object evinces a design to reduce them under absolute Despotism, it is their right, it is their duty, to throw off such Government, and to provide new Guards for their future security.—Such has been the patient sufferance of these Colonies; and such is now the necessity which constrains them to alter their former Systems of Government. The history of the present King of Great Britain is a history of repeated injuries and usurpations, all having in direct object the establishment of an absolute Tyranny over these States. To prove this, let Facts be submitted to a candid world.`,
      [founding, documents, ...academic],
      [
        ask(
          t("Why does the first paragraph say the colonies must explain themselves?", "第一段为什么说殖民地必须作出解释？"),
          t("A decent respect for the opinions of mankind requires that they declare their reasons", "对人类舆论的尊重要求他们说明理由"),
          [
            t("The king has demanded a written explanation", "国王要求他们作出书面解释"),
            t("The law of Great Britain requires it", "英国法律要求这样做"),
            t("They hope to persuade the king to change his mind", "他们希望说服国王改变主意"),
          ],
          t(
            'The colonies write because "a decent respect to the opinions of mankind requires that they should declare the causes which impel them to the separation."',
            "殖民地这样写，是因为“对人类舆论的尊重要求他们宣布促使他们分离的原因”。",
          ),
        ),
        ask(
          t("According to the second paragraph, why are governments instituted?", "按第二段的说法，政府为什么而设立？"),
          t(
            "To secure the people's rights, with powers that come from the consent of the governed",
            "为了保障人民的权利，其权力来自被统治者的同意",
          ),
          [
            t("To serve the will of the king", "为了服从国王的意志"),
            t("To collect taxes for the defense of the empire", "为了替帝国的防务征税"),
            t("To decide which religion the people must follow", "为了决定人民必须信仰哪种宗教"),
          ],
          t(
            '"That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed."',
            "“为了保障这些权利，人们才在他们之间建立政府，而政府的正当权力来自被统治者的同意。”",
          ),
        ),
        ask(
          t("Why does the Declaration say that people do not change governments lightly?", "《独立宣言》为什么说人们不会轻易更换政府？"),
          t(
            "To show that the colonies are acting only after a long train of abuses, not for light causes",
            "为了表明殖民地是在长期遭受滥权之后才行动的，而不是出于轻微的原因",
          ),
          [
            t("To warn the colonists not to break from Britain", "为了警告殖民者不要脱离英国"),
            t("To praise the king for his patience", "为了称赞国王的耐心"),
            t("To argue that governments should never be changed", "为了论证政府永远不该更换"),
          ],
          t(
            'It grants that "Prudence ... will dictate that Governments long established should not be changed for light and transient causes," then says that a "long train of abuses" makes it a right and a duty.',
            "它承认“审慎的态度要求，建立已久的政府不应因轻微和短暂的原因而更换”，接着说“一连串的滥权”使推翻政府成为权利和义务。",
          ),
        ),
        ask(
          t(
            'What does the last sentence, "To prove this, let Facts be submitted to a candid world," prepare the reader for?',
            "最后一句 “To prove this, let Facts be submitted to a candid world” 让读者准备看到什么？",
          ),
          t("A list of the king's acts as evidence that he seeks tyranny", "一串国王的行为，作为他谋求暴政的证据"),
          [
            t("The declaration of independence itself", "独立宣言本身"),
            t("A peace treaty with Great Britain", "与英国的和平条约"),
            t("A list of the colonies' own mistakes", "一串殖民地自己的过错"),
          ],
          t(
            'Having claimed that the king aims at "an absolute Tyranny," the Declaration promises facts to prove it: the grievances that follow are its evidence.',
            "既然宣称国王的目的是建立“绝对的暴政”，《独立宣言》就承诺用事实来证明：接下来的控诉就是证据。",
          ),
        ),
      ],
      names,
    ),
    passage(
      "the-declaration-of-independence-he-has-refused",
      t("He Has Refused His Assent", "他拒绝批准"),
      `He has refused his Assent to Laws, the most wholesome and necessary for the public good.

He has forbidden his Governors to pass Laws of immediate and pressing importance, unless suspended in their operation till his Assent should be obtained; and when so suspended, he has utterly neglected to attend to them.

He has refused to pass other Laws for the accommodation of large districts of people, unless those people would relinquish the right of Representation in the Legislature, a right inestimable to them and formidable to tyrants only.

He has called together legislative bodies at places unusual, uncomfortable, and distant from the depository of their public Records, for the sole purpose of fatiguing them into compliance with his measures.

He has dissolved Representative Houses repeatedly, for opposing with manly firmness his invasions on the rights of the people.

He has refused for a long time, after such dissolutions, to cause others to be elected; whereby the Legislative powers, incapable of Annihilation, have returned to the People at large for their exercise; the State remaining in the mean time exposed to all the dangers of invasion from without, and convulsions within.

He has endeavoured to prevent the population of these States; for that purpose obstructing the Laws for Naturalization of Foreigners; refusing to pass others to encourage their migrations hither, and raising the conditions of new Appropriations of Lands.

He has obstructed the Administration of Justice, by refusing his Assent to Laws for establishing Judiciary powers.

He has made Judges dependent on his Will alone, for the tenure of their offices, and the amount and payment of their salaries.

He has erected a multitude of New Offices, and sent hither swarms of Officers to harrass our people, and eat out their substance.

He has kept among us, in times of peace, Standing Armies without the Consent of our legislatures.

He has affected to render the Military independent of and superior to the Civil power.

He has combined with others to subject us to a jurisdiction foreign to our constitution, and unacknowledged by our laws; giving his Assent to their Acts of pretended Legislation:

For Quartering large bodies of armed troops among us:

For protecting them, by a mock Trial, from punishment for any Murders which they should commit on the Inhabitants of these States:

For cutting off our Trade with all parts of the world:

For imposing Taxes on us without our Consent:

For depriving us in many cases, of the benefits of Trial by Jury:`,
      [founding, documents, ...academic],
      [
        ask(
          t('Why does nearly every paragraph begin with "He has"?', "为什么几乎每一段都以 “He has” 开头？"),
          t(
            "The repetition piles up the king's acts, so that together they look like a deliberate design of tyranny",
            "这种重复把国王的行为一件件堆叠起来，合在一起就像一个蓄意实行暴政的计划",
          ),
          [
            t("The writers could not think of other ways to begin", "作者想不出别的开头方式"),
            t("Each paragraph is about a different king", "每一段讲的是一位不同的国王"),
            t("It shows that the king is a good and active ruler", "它表明国王是一位勤勉的好统治者"),
          ],
          t(
            'Each "He has" adds one more injury; by the end the reader sees "a long train of abuses" with one object, just as the opening promised.',
            "每个 He has 都增加一项伤害；读到最后，读者看到的正是开头所说的“一连串的滥权”，而且目标一致。",
          ),
        ),
        ask(
          t(
            "Why, according to the Declaration, did the king call legislatures to meet in distant, uncomfortable places?",
            "按《独立宣言》的说法，国王为什么把议会召集到遥远又不舒适的地方开会？",
          ),
          t("To tire the representatives until they gave in to his measures", "为了让代表们疲惫不堪，直到他们屈从他的措施"),
          [
            t("To protect them from enemy armies", "为了保护他们免受敌军攻击"),
            t("To let them see more of the colonies", "为了让他们多看看各殖民地"),
            t("To bring them closer to their public records", "为了让他们离公共档案更近"),
          ],
          t(
            'He did so "for the sole purpose of fatiguing them into compliance with his measures."',
            "他这样做“唯一的目的是使他们疲于奔命，从而顺从他的措施”。",
          ),
        ),
        ask(
          t(
            "Which grievance in this passage is closest to the famous cry of the colonists against Parliament's taxes?",
            "这一部分中，哪一项控诉最接近殖民者反对议会征税的那句著名口号？",
          ),
          t("Imposing taxes on them without their consent", "未经他们同意就向他们征税"),
          [
            t("Refusing to let foreigners become citizens", "拒绝让外国人入籍"),
            t("Making judges depend on the king for their pay", "让法官的薪俸依赖国王"),
            t("Dissolving the representative houses", "解散代议机构"),
          ],
          t(
            '"For imposing Taxes on us without our Consent" echoes the colonists\' demand: no taxation without representation.',
            "For imposing Taxes on us without our Consent（未经我们同意就向我们征税）呼应了殖民者的要求：无代表，不纳税。",
          ),
        ),
        ask(
          t(
            'Who are the "others" with whom the king "has combined," as the list beginning "For" shows?',
            "从以 “For” 开头的那串条目来看，国王与之“勾结”的 “others” 指的是谁？",
          ),
          t('Parliament, whose acts of "pretended Legislation" he approved', "议会，国王批准了它那些“伪立法”"),
          [
            t("The governors of the colonies", "各殖民地的总督"),
            t("The French army", "法国军队"),
            t("The colonial legislatures", "各殖民地的议会"),
          ],
          t(
            'The king gave "his Assent to their Acts of pretended Legislation," such as quartering troops and imposing taxes: the acts of Parliament, which the colonies did not accept as their legislature.',
            "国王“批准了他们的伪立法”，比如让军队驻扎、强行征税：这些都是议会的法令，而殖民地并不承认议会是他们的立法机构。",
          ),
        ),
      ],
      names,
    ),
    passage(
      "the-declaration-of-independence-free-and-independent-states",
      t("Free and Independent States", "自由独立的合众国"),
      `For transporting us beyond Seas to be tried for pretended offences

For abolishing the free System of English Laws in a neighbouring Province, establishing therein an Arbitrary government, and enlarging its Boundaries so as to render it at once an example and fit instrument for introducing the same absolute rule into these Colonies:

For taking away our Charters, abolishing our most valuable Laws, and altering fundamentally the Forms of our Governments:

For suspending our own Legislatures, and declaring themselves invested with power to legislate for us in all cases whatsoever.

He has abdicated Government here, by declaring us out of his Protection and waging War against us.

He has plundered our seas, ravaged our Coasts, burnt our towns, and destroyed the lives of our people.

He is at this time transporting large Armies of foreign Mercenaries to compleat the works of death, desolation and tyranny, already begun with circumstances of Cruelty & perfidy scarcely paralleled in the most barbarous ages, and totally unworthy the Head of a civilized nation.

He has constrained our fellow Citizens taken Captive on the high Seas to bear Arms against their Country, to become the executioners of their friends and Brethren, or to fall themselves by their Hands.

He has excited domestic insurrections amongst us, and has endeavoured to bring on the inhabitants of our frontiers, the merciless Indian Savages, whose known rule of warfare, is an undistinguished destruction of all ages, sexes and conditions.

In every stage of these Oppressions We have Petitioned for Redress in the most humble terms: Our repeated Petitions have been answered only by repeated injury. A Prince whose character is thus marked by every act which may define a Tyrant, is unfit to be the ruler of a free people.

Nor have We been wanting in attentions to our Brittish brethren. We have warned them from time to time of attempts by their legislature to extend an unwarrantable jurisdiction over us. We have reminded them of the circumstances of our emigration and settlement here. We have appealed to their native justice and magnanimity, and we have conjured them by the ties of our common kindred to disavow these usurpations, which, would inevitably interrupt our connections and correspondence. They too have been deaf to the voice of justice and of consanguinity. We must, therefore, acquiesce in the necessity, which denounces our Separation, and hold them, as we hold the rest of mankind, Enemies in War, in Peace Friends.

We, therefore, the Representatives of the united States of America, in General Congress, Assembled, appealing to the Supreme Judge of the world for the rectitude of our intentions, do, in the Name, and by Authority of the good People of these Colonies, solemnly publish and declare, That these United Colonies are, and of Right ought to be Free and Independent States; that they are Absolved from all Allegiance to the British Crown, and that all political connection between them and the State of Great Britain, is and ought to be totally dissolved; and that as Free and Independent States, they have full Power to levy War, conclude Peace, contract Alliances, establish Commerce, and to do all other Acts and Things which Independent States may of right do. And for the support of this Declaration, with a firm reliance on the protection of divine Providence, we mutually pledge to each other our Lives, our Fortunes and our sacred Honor.`,
      [founding, documents, ...academic],
      [
        ask(
          t(
            'What do the two paragraphs beginning "In every stage" and "Nor have We" add to the argument?',
            "以 “In every stage” 和 “Nor have We” 开头的两段给论证增添了什么？",
          ),
          t(
            "They show that the colonies tried peaceful appeals to the king and the British people, and failed",
            "它们表明殖民地曾向国王和英国人民和平请愿，但都失败了",
          ),
          [
            t("They list more taxes that the colonies refused to pay", "它们列出了更多殖民地拒绝缴纳的税"),
            t("They declare war on the British people", "它们向英国人民宣战"),
            t("They take back the charges against the king", "它们收回了对国王的指控"),
          ],
          t(
            '"Our repeated Petitions have been answered only by repeated injury," and the British people "too have been deaf to the voice of justice": separation is the last resort.',
            "“我们一再请愿，得到的回答却只是一再的伤害”，英国人民“也对正义的呼声充耳不闻”：分离是最后的办法。",
          ),
        ),
        ask(
          t("How does the last paragraph follow from the rest of the Declaration?", "最后一段怎样由《独立宣言》的其余部分推出？"),
          t(
            "It applies the opening principle to the facts: since the king destroys their rights, the colonies declare themselves free",
            "它把开头的原则适用到事实上：既然国王破坏了他们的权利，殖民地就宣布自己自由",
          ),
          [
            t("It starts a new argument unconnected to the grievances", "它开始了一个与控诉无关的新论证"),
            t("It asks the king for one more chance", "它请求国王再给一次机会"),
            t("It repeats the list of grievances in a shorter form", "它把控诉清单简短地重复一遍"),
          ],
          t(
            'The principle said people may "throw off such Government"; the facts showed a tyrant; so "these United Colonies are, and of Right ought to be Free and Independent States."',
            "原则说人民可以“推翻这样的政府”；事实表明国王是暴君；所以“这些联合起来的殖民地是，而且按照权利也应当是，自由独立的合众国”。",
          ),
        ),
        ask(
          t(
            'The Declaration calls Native Americans "merciless Indian Savages." What does this show a careful reader today?',
            "《独立宣言》称美洲原住民为 “merciless Indian Savages”。这让今天细心的读者看到了什么？",
          ),
          t(
            'That the document\'s promise that "all men are created equal" was not extended to everyone by its writers',
            "其作者并没有把“人人生而平等”的承诺给予所有人",
          ),
          [
            t("That the writers treated every people as equal", "作者平等对待了每个民族"),
            t("That this grievance was later removed from the Declaration", "这项控诉后来从《独立宣言》中删去了"),
            t("That the king had no allies in the war", "国王在战争中没有盟友"),
          ],
          t(
            "The insult sits beside the claim that all men are created equal. Reading a founding document in full means seeing its limits as well as its ideals.",
            "这个侮辱性的说法就放在“人人生而平等”的宣言旁边。完整阅读一份建国文献，就要既看到它的理想，也看到它的局限。",
          ),
        ),
        ask(
          t("What do the signers pledge in the last sentence?", "签署者在最后一句中保证了什么？"),
          t("Their lives, their fortunes and their sacred honor", "他们的生命、他们的财产和他们神圣的荣誉"),
          [
            t("Their loyalty to the British Crown", "他们对英国王室的忠诚"),
            t("A payment of taxes to Parliament", "向议会缴纳税款"),
            t("Their obedience to the king's governors", "他们对国王总督的服从"),
          ],
          t(
            '"...we mutually pledge to each other our Lives, our Fortunes and our sacred Honor": the signers risk everything, since independence was treason to the Crown.',
            "“我们以我们的生命、我们的财产和我们神圣的荣誉，彼此宣誓”：签署者押上了一切，因为独立对王室来说就是叛国。",
          ),
        ),
      ],
      names,
    ),
  ],
};
