// Grade 11: the reading and language that CCSS asks of grades 11 and 12 beyond the first topics of the course
// (docs/english-curriculum.md §16.6): founding documents of the United States read in full and what each part does
// (RI.11-12.9), the arguments of The Federalist (RI.11-12.9), the reasoning of Supreme Court majority opinions and
// dissents (RI.11-12.8), foundational American literature and how works of one period treat a theme (RL.11-12.9),
// what is meant rather than said in understatement and sarcasm (RL.11-12.6), and the conventions of hyphenation
// (L.11-12.2a). Every document and work quoted is in the public domain.

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../grade-5/kit.ts";
import { choose, field, rows, topic } from "../grade-6/kit.ts";

// A line of the Bill of Rights and its amendment: shown|number|wrong|wrong
const amendmentLines = rows(`
  "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press..."|1|4|5
  "A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed."|2|1|3
  "No Soldier shall, in time of peace be quartered in any house, without the consent of the Owner..."|3|2|4
  "The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated..."|4|5|6
  "...nor shall be compelled in any criminal case to be a witness against himself..."|5|4|6
  "In all criminal prosecutions, the accused shall enjoy the right to a speedy and public trial, by an impartial jury..."|6|7|5
  "Excessive bail shall not be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted."|8|6|5
  "The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people."|10|9|1
  "...or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances."|1|9|4
  "...nor in time of war, but in a manner to be prescribed by law."|3|2|7
  "...and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized."|4|6|8
  "No person shall be held to answer for a capital, or otherwise infamous crime, unless on a presentment or indictment of a Grand Jury..."|5|6|7
  "...nor shall any person be subject for the same offence to be twice put in jeopardy of life or limb..."|5|8|6
  "...nor be deprived of life, liberty, or property, without due process of law..."|5|4|10
  "...nor shall private property be taken for public use, without just compensation."|5|4|10
  "...to be confronted with the witnesses against him; to have compulsory process for obtaining witnesses in his favor, and to have the Assistance of Counsel for his defence."|6|5|7
  "...and to be informed of the nature and cause of the accusation..."|6|7|5
  "In Suits at common law, where the value in controversy shall exceed twenty dollars, the right of trial by jury shall be preserved..."|7|6|5
  "...and no fact tried by a jury, shall be otherwise re-examined in any Court of the United States, than according to the rules of the common law."|7|6|4
  "The enumeration in the Constitution, of certain rights, shall not be construed to deny or disparage others retained by the people."|9|10|1
`);

const founding = topic("reading", {
  id: "reading-a-founding-document-in-full",
  title: ["Reading a Founding Document in Full", "完整阅读一份建国文献"],
  summary: [
    "Read the founding documents of the United States whole, the Declaration of Independence, the Constitution and the Bill of Rights, and say what each part does in the argument or the plan of the whole.",
    "完整阅读美国的建国文献，即《独立宣言》《宪法》和《权利法案》，说出每一部分在整篇论证或整个框架中起什么作用。",
  ],
  intro: [
    "Most people know one sentence of the Declaration of Independence: *all men are created equal*. Read whole, it is an argument with a plan: a principle about why governments exist, a long list of facts against the king, and a conclusion that follows from both. The Constitution and the Bill of Rights have plans of their own. Reading a founding document in full means seeing what each part **does** for the whole.",
    "大多数人知道《独立宣言》的一句话：*all men are created equal*（人人生而平等）。读完全文就会发现，它是一篇有结构的论证：先讲政府为何存在的原则，再列出一长串控诉国王的事实，最后得出由两者推出的结论。《宪法》和《权利法案》也各有自己的结构。完整阅读一份建国文献，就是要看清每一部分为整体**做了什么**。",
  ],
  after: ["analyzing-historical-documents", "reading-a-seminal-us-speech"],
  points: [
    choose(
      "what-this-part-does",
      ["What This Part Does", "这一部分起什么作用"],
      [
        "The Declaration of Independence is built as an argument: an **introduction** says why the colonies owe the world their reasons; a **statement of principle** says governments exist to secure rights and may be thrown off when they destroy them; a list of **grievances** offers the facts that the king has done so; a passage on **appeals** shows that peaceful means were tried; and the **conclusion** declares independence. The Constitution opens with a **Preamble** of purposes, then divides power among Congress, the President and the courts. The **Bill of Rights** limits what the new government may do.\n\n> **Watch out.** Ask what a part does, not only what it says: the grievances are not a complaint for its own sake but the evidence the argument needs.",
        "《独立宣言》是按论证的结构写成的：**引言**说明殖民地为什么要向世界陈述理由；**原则陈述**说政府是为保障权利而设立的，当政府破坏这些权利时，人民可以推翻它；一长串**控诉**提供国王正是这样做了的事实；关于**请愿**的段落说明和平手段已经试过；**结论**宣布独立。《宪法》以说明宗旨的**序言**开篇，接着把权力分给国会、总统和法院。《权利法案》则限制新政府可以做什么。\n\n> **注意。** 要问一部分起什么作用，而不只是它说了什么：那些控诉并不是为抱怨而抱怨，而是论证所需要的证据。",
      ],
      ["What does this part of the founding document do?", "建国文献的这一部分起什么作用？"],
      `
      The Declaration's first sentence: "...a decent respect to the opinions of mankind requires that they should declare the causes which impel them to the separation."|It explains why the colonies must give the world their reasons, introducing the argument to follow.|It lists the crimes of the king against the colonies.|It declares the colonies free and independent states.
      The Declaration: "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights..."|It states the principle the whole argument rests on: governments exist to secure rights.|It gives the facts that prove the king a tyrant.|It thanks the British people for their help.
      The Declaration: "...whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it..."|It sets out the right to replace a government, the premise the conclusion will apply.|It declares that the war with Britain has begun.|It promises that the colonies will never change their government.
      The Declaration: "To prove this, let Facts be submitted to a candid world." Then come many sentences beginning "He has..."|It turns from principle to evidence: the list of grievances proves that the king seeks tyranny.|It ends the argument and declares independence.|It asks the king to reply to each complaint.
      The Declaration: "In every stage of these Oppressions We have Petitioned for Redress in the most humble terms: Our repeated Petitions have been answered only by repeated injury."|It shows that peaceful means were tried and failed, so separation is the last resort.|It apologizes to the king for the colonies' protests.|It states the principle that all men are created equal.
      The Declaration's last paragraph: "...these United Colonies are, and of Right ought to be Free and Independent States..."|It draws the conclusion that the principle and the evidence lead to: independence.|It lists further grievances against Parliament.|It explains why a decent respect for mankind requires reasons.
      The Constitution's Preamble: "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility..."|It names who makes the Constitution and the purposes it serves, before any power is granted.|It lists the powers of Congress one by one.|It declares independence from Great Britain.
      The Constitution: "All legislative Powers herein granted shall be vested in a Congress of the United States..." then later articles give the executive power to a President and the judicial power to courts.|It divides the powers of government among three branches so that no one holds them all.|It gives all power to Congress alone.|It protects the rights of individuals against the government.
      The First Amendment: "Congress shall make no law respecting an establishment of religion... or abridging the freedom of speech, or of the press..."|It limits the new government, naming freedoms it may not take away.|It grants Congress the power to make laws about religion and the press.|It sets out the purposes of the Constitution.
      The Tenth Amendment: "The powers not delegated to the United States by the Constitution... are reserved to the States respectively, or to the people."|It says the national government has only the powers it was given, leaving the rest to the states or the people.|It gives the national government every power not denied to it.|It describes how a President is elected.
      The Declaration: "Prudence, indeed, will dictate that Governments long established should not be changed for light and transient causes..."|It answers an objection in advance, showing that the colonies do not break away lightly.|It argues that governments should be changed often.|It declares the colonies independent.
      The Declaration: "He has refused his Assent to Laws, the most wholesome and necessary for the public good."|It gives one of the facts in the list of grievances, part of the evidence that the king seeks tyranny.|It states the principle that all men are created equal.|It draws the conclusion that the colonies are free.
      The Declaration: "He has kept among us, in times of peace, Standing Armies without the Consent of our legislatures."|It adds another grievance to the evidence, showing the king ruling by force rather than consent.|It thanks the king for protecting the colonies.|It explains why the colonies owe the world their reasons.
      The Declaration: "Nor have We been wanting in attentions to our Brittish brethren..."|It shows that appeals to the British people, too, were tried and ignored.|It praises the British people for supporting independence.|It lists the rights that governments must secure.
      The Declaration's last line: "...we mutually pledge to each other our Lives, our Fortunes and our sacred Honor."|It closes by binding the signers to the cause at the cost of everything they have.|It promises the king that the colonies will stay loyal.|It states the principle that government rests on consent.
      The Constitution, Article III: "The judicial Power of the United States, shall be vested in one supreme Court, and in such inferior Courts as the Congress may ... establish."|It creates the third branch, the courts, completing the division of power.|It gives the President the power to make laws.|It limits what the government may do to the press.
      The Constitution, Article I: Congress may "make all Laws which shall be necessary and proper for carrying into Execution the foregoing Powers..."|It gives Congress the means to carry out the powers listed before it.|It forbids Congress from making any new laws.|It declares the purposes of the Constitution.
      The Constitution, Article I: "Every Bill ... shall, before it become a Law, be presented to the President..." who may sign it or return it with objections.|It sets a check of one branch on another, letting the President veto what Congress passes.|It gives Congress all the power to make laws alone.|It lists the rights of people accused of crimes.
      The Constitution, Article V: two thirds of both Houses may "propose Amendments to this Constitution," to be ratified by three fourths of the states.|It provides a way to change the Constitution, hard enough that changes need wide agreement.|It forbids any change to the Constitution forever.|It lets the President change the Constitution alone.
      The Constitution, Article VI: "This Constitution, and the Laws of the United States ... shall be the supreme Law of the Land..."|It makes the Constitution and federal law higher than any state law that conflicts with them.|It makes each state's law higher than the Constitution.|It describes how judges are chosen.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Ask where *${shown.slice(0, 50)}…* stands in the whole document, and what the document would lack without it.`,
        `${right}\n\n**检验。** 问一问这部分在整份文献中处于什么位置，没有它，文献会缺少什么。`,
      ],
      [
        ["*{wrong}* is what another part of the document does.", "*{wrong}* 是文献另一部分的作用。"],
        ["*{wrong}* is not what the words of this part say.", "*{wrong}* 不是这一部分的字面所说。"],
      ],
    ),
    type(
      "which-amendment",
      ["Which Amendment", "第几条修正案"],
      [
        "The first ten amendments, the **Bill of Rights**, were added in 1791. The **First** protects religion, speech, the press, assembly and petition; the **Second** the bearing of arms; the **Third** forbids quartering soldiers in homes; the **Fourth** forbids unreasonable searches; the **Fifth** protects against being a witness against oneself and guarantees due process; the **Sixth** gives a speedy, public trial by jury and a lawyer; the **Seventh** a jury in civil cases; the **Eighth** forbids cruel and unusual punishment; the **Ninth** keeps rights not listed; the **Tenth** reserves powers to the states or the people.\n\n> **Watch out.** The Fifth and the Sixth both concern trials: the Fifth protects the accused from being forced to testify; the Sixth gives the trial itself.",
        "前十条修正案，即**权利法案**，于 1791 年加入。**第一条**保护宗教、言论、出版、集会和请愿自由；**第二条**保护持有武器；**第三条**禁止让士兵驻扎民宅；**第四条**禁止不合理的搜查；**第五条**保护人不被迫自证其罪，并保障正当程序；**第六条**保障迅速、公开的陪审团审判和律师；**第七条**保障民事案件的陪审团；**第八条**禁止残酷和异常的刑罚；**第九条**保留未列出的权利；**第十条**把权力保留给各州或人民。\n\n> **注意。** 第五条和第六条都与审判有关：第五条保护被告不被迫作证，第六条保障审判本身。",
      ],
      ["Type the number of the amendment these words come from, in digits.", "用数字键入这些话出自第几条修正案。"],
      amendmentLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** *${shown.slice(0, 60)}…* names the right that amendment ${right} protects.`,
        `${right}\n\n**检验。** 这句话说的正是第 ${right} 条修正案保护的权利。`,
      ],
      (wrong, right) =>
        t(
          `Amendment ${wrong} protects another right: these words are from amendment ${right}.`,
          `第 ${wrong} 条修正案保护的是另一项权利：这些话出自第 ${right} 条。`,
        ),
    ),
  ],
});

// A line of The Federalist and its author: shown|author|wrong|wrong
const federalistLines = rows(`
  No. 10: "Liberty is to faction what air is to fire..."|Madison|Hamilton|Jay
  No. 51: "Ambition must be made to counteract ambition."|Madison|Hamilton|Jay
  No. 51: "If men were angels, no government would be necessary."|Madison|Jay|Hamilton
  No. 47: "The accumulation of all powers, legislative, executive, and judiciary, in the same hands ... may justly be pronounced the very definition of tyranny."|Madison|Hamilton|Jay
  No. 70: "Energy in the executive is a leading character in the definition of good government."|Hamilton|Madison|Jay
  No. 78: the judiciary "will always be the least dangerous" branch, having "neither FORCE nor WILL, but merely judgment."|Hamilton|Madison|Jay
  No. 1: whether societies can establish "good government from reflection and choice, or whether they are forever destined to depend ... on accident and force."|Hamilton|Jay|Madison
  No. 2: "Providence has been pleased to give this one connected country to one united people..."|Jay|Madison|Hamilton
  No. 3: "...that of providing for their SAFETY seems to be the first."|Jay|Hamilton|Madison
  No. 4: "...nations in general will make war whenever they have a prospect of getting anything by it..."|Jay|Madison|Hamilton
  No. 64: "The power of making treaties is an important one, especially as it relates to war, peace, and commerce..."|Jay|Hamilton|Madison
  No. 9: "A FIRM Union will be of the utmost moment to the peace and liberty of the States, as a barrier against domestic faction and insurrection."|Hamilton|Madison|Jay
  No. 15: "Why has government been instituted at all? Because the passions of men will not conform to the dictates of reason and justice, without constraint."|Hamilton|Madison|Jay
  No. 22: "The fabric of American empire ought to rest on the solid basis of THE CONSENT OF THE PEOPLE."|Hamilton|Jay|Madison
  No. 68: the office of President "will never fall to the lot of any man who is not in an eminent degree endowed with the requisite qualifications."|Hamilton|Madison|Jay
  No. 84: "...the Constitution is itself, in every rational sense, and to every useful purpose, A BILL OF RIGHTS."|Hamilton|Madison|Jay
  No. 37: "...no skill in the science of government has yet been able to discriminate and define, with sufficient certainty, its three great provinces the legislative, executive, and judiciary..."|Madison|Hamilton|Jay
  No. 39: a republic is "a government which derives all its powers directly or indirectly from the great body of the people..."|Madison|Jay|Hamilton
  No. 45: "The powers delegated by the proposed Constitution to the federal government are few and defined."|Madison|Hamilton|Jay
  No. 48: "...a mere demarcation on parchment of the constitutional limits of the several departments, is not a sufficient guard..."|Madison|Hamilton|Jay
`);

const federalist = topic("reading", {
  id: "reading-the-federalist",
  title: ["Reading The Federalist", "阅读《联邦党人文集》"],
  summary: [
    "Follow the arguments of The Federalist, the essays of 1787 and 1788 that urged New York to ratify the Constitution: the problem each essay names and the remedy it argues for.",
    "跟随《联邦党人文集》的论证。这些写于 1787 年和 1788 年的文章敦促纽约批准宪法：每篇文章提出了什么问题，主张用什么办法解决。",
  ],
  intro: [
    "In 1787 the new Constitution needed the votes of the states, and in New York its opponents were loud. Three men, Alexander Hamilton, James Madison and John Jay, answered in 85 newspaper essays signed *Publius*. Each names a danger, such as factions, tyranny or a weak government, and argues that the Constitution is the cure. Reading them means following the **problem** and the **remedy**.",
    "1787 年，新宪法需要各州投票批准，而在纽约，反对者的声音很大。亚历山大·汉密尔顿、詹姆斯·麦迪逊和约翰·杰伊三人以 *Publius*（普布利乌斯）的署名，在报纸上发表了 85 篇文章作答。每篇都指出一种危险，比如派系、暴政或软弱的政府，并论证宪法正是解药。读这些文章，就要跟随其中的**问题**和**对策**。",
  ],
  after: ["reading-a-founding-document-in-full"],
  points: [
    choose(
      "the-problem-and-the-remedy",
      ["The Problem and the Remedy", "问题与对策"],
      [
        "Each Federalist essay argues like a doctor: it names a **problem** and argues for a **remedy** in the Constitution. In No. 10, Madison's problem is **faction**, groups united against the rights of others; his remedy is a large republic, where so many interests compete that no one faction can rule. In No. 51 the problem is that power tempts those who hold it; the remedy is **checks and balances**, so that *ambition must be made to counteract ambition*. In No. 78 Hamilton answers the fear of strong courts: the judiciary has neither the sword nor the purse.\n\n> **Watch out.** Madison does not hope to remove the causes of faction, which would destroy liberty; he hopes to control its effects.",
        "《联邦党人文集》的每篇文章都像医生那样论证：先指出一个**问题**，再论证宪法中的**对策**。在第 10 篇中，麦迪逊的问题是**派系**，即联合起来侵害他人权利的团体；他的对策是一个大共和国，那里利益众多、相互竞争，没有哪个派系能够独揽大权。第 51 篇的问题是权力诱惑掌权的人；对策是**制衡**，*ambition must be made to counteract ambition*（必须用野心来对抗野心）。第 78 篇中，汉密尔顿回应了对强大法院的担忧：司法部门既没有刀剑，也没有钱袋。\n\n> **注意。** 麦迪逊并不想消除派系的根源，因为那会毁掉自由；他想控制派系的后果。",
      ],
      ["What does this passage of The Federalist argue?", "《联邦党人文集》的这段话论证了什么？"],
      `
      No. 10: "Liberty is to faction what air is to fire, an aliment without which it instantly expires." Yet it would be folly to abolish liberty to end faction.|Faction cannot be removed without destroying liberty, so its effects must be controlled instead.|Liberty should be limited so that factions die out.|Factions are harmless and need no remedy.
      No. 10: "Extend the sphere, and you take in a greater variety of parties and interests..."|A large republic makes it hard for any one faction to become a majority that oppresses the rest.|A small republic is safer from faction than a large one.|The states should split into many small nations.
      No. 51: "Ambition must be made to counteract ambition."|Each branch must have the means and the motive to resist the others, so that power checks power.|Ambitious men should be kept out of government.|One branch should hold all power to end the struggle among them.
      No. 51: "If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary."|Because people are not angels, government must control the governed and also be obliged to control itself.|People are good by nature, so government can be very weak.|Only angels should be allowed to govern.
      No. 47: "The accumulation of all powers, legislative, executive, and judiciary, in the same hands ... may justly be pronounced the very definition of tyranny."|The separation of powers is needed because power gathered in one place is tyranny.|Tyranny comes only from kings, not from elected bodies.|All three powers should be given to the legislature.
      No. 70: "Energy in the executive is a leading character in the definition of good government."|A single, vigorous President is needed for a government that can act well.|The executive should be a council of several equal members.|The executive should have as little power as possible.
      No. 78: the judiciary has "no influence over either the sword or the purse" and "neither FORCE nor WILL, but merely judgment."|The courts are the weakest branch, so giving them independence is no danger to liberty.|The courts should control the army and the treasury.|The courts are the most dangerous branch and must be watched.
      No. 84: a bill of rights is "not only unnecessary in the proposed Constitution, but would even be dangerous."|Listing rights might suggest the government has powers it was never given.|The Constitution should have a long list of rights.|Rights are not important in a republic.
      No. 1: whether societies can establish "good government from reflection and choice, or whether they are forever destined to depend ... on accident and force."|Ratifying the Constitution will test whether people can choose their government by reason.|Good government has always come from accident and force.|The Constitution was written by accident.
      No. 2: "Providence has been pleased to give this one connected country to one united people..."|The people already share one land and one heritage, so they should share one strong union.|The states are too different to unite.|Each state should have its own army.
      No. 3: of all the objects of a free people, "that of providing for their SAFETY seems to be the first."|A union is needed first of all to keep the people safe from foreign danger.|Each state is safest standing alone.|Safety matters less than trade.
      No. 4: "...nations in general will make war whenever they have a prospect of getting anything by it..."|A strong union deters other nations, who would prey on weak, divided states.|Other nations never go to war for gain.|The states should each make their own treaties.
      No. 9: "A FIRM Union will be of the utmost moment to the peace and liberty of the States, as a barrier against domestic faction and insurrection."|A firm union guards the states against factions and uprisings within.|Uprisings are best handled by each state alone.|A union would cause more factions.
      No. 15: "Why has government been instituted at all? Because the passions of men will not conform to the dictates of reason and justice, without constraint."|The Confederation fails because it cannot compel; government must have real power to restrain.|People obey reason without any government.|The Confederation is strong enough as it is.
      No. 22: "The fabric of American empire ought to rest on the solid basis of THE CONSENT OF THE PEOPLE."|The new government must draw its authority from the people themselves, not only from the state governments.|The government should rest on the will of the states alone.|The people should not ratify the Constitution.
      No. 37: no skill in government has yet been able "to discriminate and define, with sufficient certainty, its three great provinces..."|Dividing powers exactly is hard, so the Convention's compromises deserve a fair hearing.|The Convention divided the powers perfectly.|The three branches should be merged.
      No. 39: a republic is "a government which derives all its powers directly or indirectly from the great body of the people..."|The Constitution is truly republican, since every power traces back to the people.|The Constitution sets up a monarchy.|Only property owners should hold power.
      No. 45: "The powers delegated by the proposed Constitution to the federal government are few and defined. Those which are to remain in the State governments are numerous and indefinite."|The states need not fear the new government, whose powers are limited.|The federal government will absorb all state power.|The states will keep only a few defined powers.
      No. 48: "...a mere demarcation on parchment of the constitutional limits of the several departments, is not a sufficient guard against those encroachments..."|Written limits alone cannot stop one branch from seizing power; each branch needs means to resist.|Written limits are enough to keep the branches apart.|The legislature should hold all three powers.
      No. 68: the office of President "will never fall to the lot of any man who is not in an eminent degree endowed with the requisite qualifications."|The way of choosing the President guards against unfit men gaining the office.|Any man may become President by chance.|The President should be chosen by lot.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Name the problem in *${shown.slice(0, 50)}…*, then the remedy the essay argues for.`,
        `${right}\n\n**检验。** 先说出这段话指出的问题，再说出文章主张的对策。`,
      ],
      [
        ["*{wrong}* argues the opposite of the passage.", "*{wrong}* 与这段话的论点相反。"],
        ["*{wrong}* is a remedy the essay does not propose.", "*{wrong}* 不是文章提出的对策。"],
      ],
    ),
    type(
      "naming-the-author",
      ["Naming the Author", "说出作者"],
      [
        "Of the 85 essays, **Hamilton** wrote most, including No. 1, the essays on the executive (No. 70) and the courts (No. 78), and No. 84 against a bill of rights. **Madison** wrote the great essays on faction (No. 10) and on the structure of government (Nos. 47 and 51). **Jay** wrote only five, Nos. 2 to 5 on the union and its safety and No. 64 on treaties. Madison also wrote No. 37 on the difficulty of dividing powers, No. 39 on what a republic is, No. 45 on the few powers of the federal government and No. 48 on why parchment barriers are not enough; Hamilton wrote Nos. 9, 15 and 22 on the weakness of the old Confederation and No. 68 on electing the President.\n\n> **Watch out.** The essays on power checking power, Nos. 47 and 51, are Madison's, not Hamilton's.",
        "85 篇文章中，**汉密尔顿**写得最多，包括第 1 篇、论行政部门的第 70 篇、论法院的第 78 篇，以及反对权利法案的第 84 篇。**麦迪逊**写了论派系的名篇第 10 篇，以及论政府结构的第 47 篇和第 51 篇。**杰伊**只写了五篇：论联合及其安全的第 2 至 5 篇，以及论条约的第 64 篇。麦迪逊还写了论划分权力之难的第 37 篇、论什么是共和国的第 39 篇、论联邦政府权力有限的第 45 篇，以及论纸面界限不足以防范越权的第 48 篇；汉密尔顿写了论旧邦联软弱的第 9、15、22 篇，以及论选举总统的第 68 篇。\n\n> **注意。** 论权力制衡的第 47 篇和第 51 篇出自麦迪逊，而不是汉密尔顿。",
      ],
      [
        "Type the surname of the author of this Federalist essay: Hamilton, Madison or Jay.",
        "键入这篇文章作者的姓：Hamilton、Madison 或 Jay。",
      ],
      federalistLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** The essay number in *${shown.slice(0, 8)}* is one of ${right}'s.`,
        `${right}\n\n**检验。** 这个篇号属于 ${right} 写的文章。`,
      ],
      (wrong, right) => t(`*${wrong}* did not write this essay; ${right} did.`, `这篇文章不是 *${wrong}* 写的，而是 ${right} 写的。`),
    ),
  ],
});

// A line of a Supreme Court opinion and whether it is the majority's or a dissent: shown|kind|wrong|wrong
const opinionLines = rows(`
  Marbury v. Madison (1803): "It is emphatically the province and duty of the judicial department to say what the law is."|majority|dissent|concurrence
  Plessy v. Ferguson (1896), Justice Harlan: "Our Constitution is color-blind, and neither knows nor tolerates classes among citizens."|dissent|majority|concurrence
  Brown v. Board of Education (1954): "...in the field of public education the doctrine of 'separate but equal' has no place."|majority|dissent|concurrence
  Abrams v. United States (1919), Justice Holmes: "...the best test of truth is the power of the thought to get itself accepted in the competition of the market..."|dissent|majority|concurrence
  Tinker v. Des Moines (1969): students do not "shed their constitutional rights to freedom of speech or expression at the schoolhouse gate."|majority|dissent|concurrence
  Lochner v. New York (1905), Justice Holmes: "The Fourteenth Amendment does not enact Mr. Herbert Spencer's Social Statics."|dissent|majority|concurrence
  Olmstead v. United States (1928), Justice Brandeis: the makers of the Constitution conferred "the right to be let alone—the most comprehensive of rights."|dissent|majority|concurrence
  Gideon v. Wainwright (1963): a person "too poor to hire a lawyer, cannot be assured a fair trial unless counsel is provided for him."|majority|dissent|concurrence
  Dred Scott v. Sandford (1857), Chief Justice Taney: Black people "had no rights which the white man was bound to respect."|majority|dissent|concurrence
  Schenck v. United States (1919), Justice Holmes: "The most stringent protection of free speech would not protect a man in falsely shouting fire in a theatre and causing a panic."|majority|dissent|concurrence
  Schenck v. United States (1919): "The question in every case is whether the words used are used in such circumstances and are of such a nature as to create a clear and present danger..."|majority|dissent|concurrence
  Olmstead v. United States (1928), Justice Brandeis: "Our Government is the potent, the omnipresent teacher. For good or for ill, it teaches the whole people by its example."|dissent|majority|concurrence
  Olmstead v. United States (1928), Justice Holmes: "I think it a less evil that some criminals should escape than that the Government should play an ignoble part."|dissent|majority|concurrence
  Plessy v. Ferguson (1896), Justice Brown: "If one race be inferior to the other socially, the Constitution of the United States cannot put them upon the same plane."|majority|dissent|concurrence
  Plessy v. Ferguson (1896), Justice Harlan: "The thin disguise of 'equal' accommodations for passengers in railroad coaches will not mislead any one, nor atone for the wrong this day done."|dissent|majority|concurrence
  Abrams v. United States (1919), Justice Holmes: "...we should be eternally vigilant against attempts to check the expression of opinions that we loathe..."|dissent|majority|concurrence
  Marbury v. Madison (1803): "The government of the United States has been emphatically termed a government of laws, and not of men."|majority|dissent|concurrence
  McCulloch v. Maryland (1819): "Let the end be legitimate, let it be within the scope of the constitution, and all means which are appropriate ... are constitutional."|majority|dissent|concurrence
  West Virginia v. Barnette (1943): "If there is any fixed star in our constitutional constellation, it is that no official, high or petty, can prescribe what shall be orthodox..."|majority|dissent|concurrence
  Korematsu v. United States (1944), Justice Murphy: the exclusion "falls into the ugly abyss of racism."|dissent|majority|concurrence
`);

const opinion = topic("reading", {
  id: "reasoning-in-a-supreme-court-opinion",
  title: ["Reasoning in a Supreme Court Opinion", "最高法院判决意见中的推理"],
  summary: [
    "Follow the legal reasoning of Supreme Court opinions, the rule they rely on, how they apply the Constitution and precedent, and how a dissent answers the majority.",
    "跟随最高法院判决意见中的法律推理：依据什么规则，怎样适用宪法和先例，以及反对意见怎样回应多数意见。",
  ],
  intro: [
    "In 1896 the Supreme Court ruled in *Plessy v. Ferguson* that separate railway cars for Black and white passengers were lawful. One justice, John Marshall Harlan, wrote alone: *Our Constitution is color-blind*. Fifty-eight years later, in *Brown v. Board of Education*, the Court agreed with him. An opinion is an argument: it states the question, applies the Constitution and earlier cases, and reaches a holding. A **dissent** argues that the majority reasoned wrongly, and sometimes the future proves it right.",
    "1896 年，最高法院在 *Plessy v. Ferguson*（普莱西诉弗格森案）中裁定，为黑人和白人乘客分设车厢是合法的。只有一位大法官约翰·马歇尔·哈伦独自写道：*Our Constitution is color-blind*（我们的宪法是不分肤色的）。五十八年后，在 *Brown v. Board of Education*（布朗诉教育委员会案）中，最高法院认同了他。判决意见就是一篇论证：提出问题，适用宪法和先前的判例，得出裁决。**反对意见**则论证多数意见推理有误，有时未来会证明它是对的。",
  ],
  after: ["reading-the-federalist", "comparing-arguments-on-one-issue"],
  points: [
    choose(
      "the-step-of-the-reasoning",
      ["The Step of the Reasoning", "推理的步骤"],
      [
        "A Supreme Court opinion reasons in steps. It states the **question**; it finds the **rule** in the words of the Constitution and in **precedent**, earlier decisions; it **applies** the rule to the facts; and it gives its **holding**. Watch for the kind of argument each passage makes: reading the **text**, recalling the **purpose** of the framers, following or overruling a precedent, or weighing the **consequences** of a rule. A **dissent** attacks a step of the majority's reasoning.\n\n> **Watch out.** An opinion's famous line is often a principle, not the holding: name the work the line does in the argument.",
        "最高法院的判决意见是分步推理的。它提出**问题**；在宪法条文和**先例**（以前的判决）中找到**规则**；把规则**适用**到案件事实上；然后给出**裁决**。注意每段话做的是哪种论证：解读**条文**，追溯制宪者的**目的**，遵循或推翻先例，还是权衡一条规则的**后果**。**反对意见**会攻击多数意见推理中的某一步。\n\n> **注意。** 判决意见里最有名的句子常常是一条原则，而不是裁决本身：要说出这句话在论证中做了什么。",
      ],
      ["What does this passage of the opinion do in its reasoning?", "判决意见的这段话在推理中起什么作用？"],
      `
      Marbury v. Madison (1803): "It is emphatically the province and duty of the judicial department to say what the law is." A law that conflicts with the Constitution is therefore void.|It claims for the courts the power to judge whether a law agrees with the Constitution.|It says that Congress alone decides what the Constitution means.|It sentences Marbury to prison.
      McCulloch v. Maryland (1819): "...we must never forget that it is a constitution we are expounding," meant to "endure for ages to come."|It argues from the purpose of a constitution that its powers must be read broadly, not word by word.|It argues that every power must be named in the text to exist.|It overrules an earlier precedent on banks.
      McCulloch v. Maryland (1819): "...the power to tax involves the power to destroy."|It reasons from consequences: if a state could tax a federal bank, it could destroy it.|It says the federal government may not collect taxes.|It praises the state of Maryland for its taxes.
      Plessy v. Ferguson (1896), Justice Harlan dissenting: "Our Constitution is color-blind, and neither knows nor tolerates classes among citizens."|It attacks the majority by reading the Constitution as forbidding any law that sorts citizens by race.|It agrees with the majority that separate cars are lawful.|It argues that the case should be sent back to a lower court.
      Brown v. Board of Education (1954): "Separate educational facilities are inherently unequal."|It overturns the precedent of "separate but equal" in public schools, holding segregation itself unequal.|It follows Plessy v. Ferguson and allows segregated schools.|It orders that schools be built with equal funds but kept separate.
      Brown v. Board of Education (1954): to separate children "solely because of their race generates a feeling of inferiority as to their status in the community..."|It applies the rule to the facts, showing the harm that segregation does to children.|It states that the Court has no power over schools.|It quotes the Fourteenth Amendment word for word.
      Tinker v. Des Moines (1969): students do not "shed their constitutional rights to freedom of speech or expression at the schoolhouse gate."|It states the principle that the First Amendment protects students in school.|It holds that schools may ban any speech they dislike.|It says that students have no rights until they are adults.
      Gideon v. Wainwright (1963): a person "too poor to hire a lawyer, cannot be assured a fair trial unless counsel is provided for him."|It reasons that a fair trial requires a lawyer, so the state must provide one to the poor.|It holds that only the rich have a right to a lawyer.|It says that trials are fair without lawyers.
      Abrams v. United States (1919), Justice Holmes dissenting: "...the best test of truth is the power of the thought to get itself accepted in the competition of the market..."|It argues against punishing the defendants' speech, since truth is best found by letting ideas compete.|It agrees that the defendants' pamphlets should be punished.|It argues that the government should decide which ideas are true.
      West Virginia v. Barnette (1943): "...no official, high or petty, can prescribe what shall be orthodox in politics, nationalism, religion, or other matters of opinion..."|It states the principle that the government may not force students to salute the flag or profess a belief.|It holds that schools may require every student to salute the flag.|It says that officials decide what is orthodox.
      Marbury v. Madison (1803): "The government of the United States has been emphatically termed a government of laws, and not of men."|It states the principle on which the Court rests: even officials are bound by law, so a wrong must have a remedy.|It says that officials are above the law.|It holds that the Court cannot hear any case.
      McCulloch v. Maryland (1819): "Let the end be legitimate, let it be within the scope of the constitution, and all means which are appropriate ... are constitutional."|It states the rule for implied powers: Congress may use any fitting means toward an end the Constitution allows.|It says Congress may use only the means the Constitution names.|It allows Congress to pursue any end at all.
      Schenck v. United States (1919): "The most stringent protection of free speech would not protect a man in falsely shouting fire in a theatre and causing a panic."|It uses an example to show that the right of free speech has limits.|It holds that all speech is protected without limit.|It says that theaters must ban speech.
      Schenck v. United States (1919): the question is whether words "create a clear and present danger" of evils Congress may prevent.|It states the test the Court applies to decide when speech may be punished.|It says speech may never be punished.|It sentences the defendants without a reason.
      Lochner v. New York (1905), Justice Holmes dissenting: "The Fourteenth Amendment does not enact Mr. Herbert Spencer's Social Statics."|It attacks the majority for reading its own economic theory into the Constitution.|It agrees that the bakers' hours law is void.|It praises Spencer's book as the law of the land.
      Olmstead v. United States (1928), Justice Brandeis dissenting: "If the Government becomes a lawbreaker, it breeds contempt for law..."|It argues from consequences that the government must not break the law to catch lawbreakers.|It agrees that wiretapping without a warrant is lawful.|It says that contempt for law is healthy.
      Plessy v. Ferguson (1896), Justice Brown: "If one race be inferior to the other socially, the Constitution of the United States cannot put them upon the same plane."|It reasons that law cannot change social feeling, to uphold the separate cars.|It strikes down the law that separated the cars.|It argues that the Constitution is color-blind.
      Dred Scott v. Sandford (1857): Black people were not meant to be included as "citizens" in the Constitution.|It holds that Dred Scott cannot sue, since it denies that he can be a citizen.|It holds that Dred Scott is free and a citizen.|It argues that all men are created equal under the law.
      Korematsu v. United States (1944), Justice Murphy dissenting: the exclusion "falls into the ugly abyss of racism."|It attacks the majority by naming the order's real basis as race, not military need.|It agrees that the order was a military necessity.|It praises the order as fair to all citizens.
      Abrams v. United States (1919), Justice Holmes dissenting: "...we should be eternally vigilant against attempts to check the expression of opinions that we loathe..."|It argues that even hated opinions must be protected unless they pose an immediate danger.|It argues that hated opinions should be silenced.|It agrees with the defendants' opinions.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Ask which step *${shown.slice(0, 50)}…* is: a rule, an application, a holding or an attack on the majority.`,
        `${right}\n\n**检验。** 问一问这段话是推理的哪一步：规则、适用、裁决，还是对多数意见的攻击。`,
      ],
      [
        ["*{wrong}* is the opposite of what the opinion holds.", "*{wrong}* 与判决意见的结论相反。"],
        ["*{wrong}* is not what the words of the passage say.", "*{wrong}* 不是这段话的字面所说。"],
      ],
    ),
    type(
      "majority-or-dissent",
      ["Majority or Dissent", "多数意见还是反对意见"],
      [
        "The **majority** opinion is the Court's decision and becomes law. A **dissent** is written by a justice who disagrees; it has no force of law but may persuade a later Court. A **concurrence** agrees with the result for different reasons. Some famous lines come from dissents: Harlan's *color-blind* in *Plessy*, Holmes's *competition of the market* in *Abrams*, Brandeis's *right to be let alone* and Holmes's *ignoble part* in *Olmstead*, Murphy's *abyss of racism* in *Korematsu*. Others are the Court's own: Taney's ruling in *Dred Scott*, Holmes's *shouting fire* in *Schenck*, Marshall's opinions in *Marbury* and *McCulloch*.\n\n> **Watch out.** A line that later became law may still have been a dissent when it was written.",
        "**多数意见**是最高法院的判决，具有法律效力。**反对意见**由持不同看法的大法官撰写，没有法律效力，但可能说服后来的法院。**协同意见**同意判决结果，但理由不同。有些名句出自反对意见：哈伦在 *Plessy* 案中的 *color-blind*（不分肤色），霍姆斯在 *Abrams* 案中的 *competition of the market*（思想市场的竞争），布兰代斯在 *Olmstead* 案中的 *right to be let alone*（独处的权利）和霍姆斯在同案中的 *ignoble part*（卑劣的角色），墨菲在 *Korematsu* 案中的 *abyss of racism*（种族主义的深渊）。另一些则出自法院本身：坦尼在 *Dred Scott* 案中的裁决，霍姆斯在 *Schenck* 案中的 *shouting fire*（在剧院里谎称失火），马歇尔在 *Marbury* 案和 *McCulloch* 案中的判决意见。\n\n> **注意。** 一句后来成了法律的话，在写下时也可能只是反对意见。",
      ],
      [
        "Type whether these words come from the majority opinion or a dissent: majority or dissent.",
        "键入这些话出自多数意见还是反对意见：majority 或 dissent。",
      ],
      opinionLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** *${shown.slice(0, 40)}…*: did the Court decide this way in that case, or did one justice disagree?`,
        `${right}\n\n**检验。** 在那个案子里，法院是这样判决的，还是有一位大法官表示反对？`,
      ],
      (wrong, right) => t(`Not *${wrong}*: these words are from the ${right}.`, `不是 *${wrong}*：这些话出自 ${right}。`),
    ),
  ],
});

// A line of American literature and the movement it belongs to: shown|movement|wrong|wrong
const movementLines = rows(`
  Anne Bradstreet, 1678: "If ever two were one, then surely we. / If ever man were loved by wife, then thee."|Puritan|Realist|Transcendentalist
  Jonathan Edwards, 1741: "The God that holds you over the pit of hell, much as one holds a spider ... abhors you."|Puritan|Romantic|Realist
  Ralph Waldo Emerson, 1841: "Trust thyself: every heart vibrates to that iron string."|Transcendentalist|Puritan|Realist
  Henry David Thoreau, 1854: "I went to the woods because I wished to live deliberately..."|Transcendentalist|Realist|Puritan
  Nathaniel Hawthorne, 1835: a young man walks into a dark forest at night and returns unable to trust the goodness of anyone in his village.|Romantic|Realist|Puritan
  Mark Twain, 1884: a boy tells his story in his own dialect as he floats down the Mississippi on a raft.|Realist|Romantic|Transcendentalist
  Kate Chopin, 1894: a wife learns of her husband's death and feels, in plain everyday detail, the freedom ahead of her.|Realist|Puritan|Romantic
  Edgar Allan Poe, 1843: a narrator insists he is sane as he tells how he killed an old man for his "vulture eye."|Romantic|Realist|Transcendentalist
  Anne Bradstreet, 1666, on her burned house: "Adieu, adieu, all's vanity."|Puritan|Romantic|Realist
  William Bradford, about 1650: the Pilgrims, landed after the long voyage, "fell upon their knees and blessed the God of Heaven."|Puritan|Transcendentalist|Realist
  Edward Taylor, about 1685: a poet asks God to make him a spinning wheel, so that his whole life is God's work.|Puritan|Romantic|Transcendentalist
  Ralph Waldo Emerson, 1836: "I become a transparent eye-ball; I am nothing; I see all."|Transcendentalist|Puritan|Realist
  Henry David Thoreau, 1854: "Our life is frittered away by detail ... Simplify, simplify."|Transcendentalist|Realist|Romantic
  Margaret Fuller, 1845: she argues that every woman, like every man, must be free to grow as a soul.|Transcendentalist|Puritan|Realist
  Herman Melville, 1851: a captain hunts the white whale that took his leg, at the cost of his ship and crew.|Romantic|Realist|Puritan
  Nathaniel Hawthorne, 1850: a woman is made to wear a scarlet letter A for her sin, while her lover hides his guilt.|Romantic|Puritan|Realist
  Edgar Allan Poe, 1845: a grieving student hears a bird repeat "Nevermore" in the dark of midnight.|Romantic|Transcendentalist|Realist
  Washington Irving, 1820: a nervous schoolmaster is chased at night by a headless horseman.|Romantic|Realist|Puritan
  Stephen Crane, 1895: a young soldier runs from his first battle and finds no glory in war, only fear and confusion.|Realist|Romantic|Transcendentalist
  William Dean Howells, 1885: a self-made paint businessman struggles to fit into Boston society, told in ordinary detail.|Realist|Puritan|Romantic
`);

const americanLit = topic("reading", {
  id: "foundational-american-literature",
  title: ["Foundational American Literature", "美国文学的奠基之作"],
  summary: [
    "Read foundational works of American literature of the seventeenth to the early twentieth century, and say how works of one period treat the same theme.",
    "阅读 17 世纪到 20 世纪初美国文学的奠基之作，说出同一时期的作品怎样处理同一个主题。",
  ],
  intro: [
    "American literature has periods, and each asked its own questions. The **Puritans** asked how to live under the eye of God. The **Transcendentalists**, Emerson and Thoreau, told readers to trust themselves and nature. The darker **Romantics**, Hawthorne, Poe and Melville, looked into guilt and the mind. The **Realists**, Twain and Chopin, showed ordinary lives in ordinary speech. Comparing works of one period shows how they treat a **theme** alike, and where they part.",
    "美国文学分为几个时期，每个时期都提出自己的问题。**清教徒**问怎样在上帝的注视下生活。**超验主义者**爱默生和梭罗告诉读者要相信自己、相信自然。较为阴郁的**浪漫主义者**霍桑、坡和梅尔维尔探究罪与人心。**现实主义者**马克·吐温和凯特·肖邦用日常的语言写平凡的生活。比较同一时期的作品，能看出它们怎样相似地处理一个**主题**，又在哪里分道扬镳。",
  ],
  after: ["how-an-author-transforms-a-source"],
  points: [
    choose(
      "how-works-of-one-period-treat-a-theme",
      ["How Works of One Period Treat a Theme", "同一时期的作品怎样处理一个主题"],
      [
        "Compare two works of one period by their **theme**: what each says about it, and how. Emerson and Thoreau both praise **self-reliance**, but Emerson argues in an essay of principles while Thoreau tests the idea by living alone at Walden Pond. Hawthorne and Melville both doubt that people can know the good, but Hawthorne uses allegory and Melville a strange, blank clerk. Twain and Chopin both question society's rules through one person's eyes.\n\n> **Watch out.** Two works of a period share a theme but rarely a view: say where they agree and where they differ.",
        "按**主题**比较同一时期的两部作品：每部作品对它说了什么，又是怎样说的。爱默生和梭罗都赞美**自立**，但爱默生用一篇讲原则的随笔来论证，梭罗则到瓦尔登湖独居，亲身检验这个想法。霍桑和梅尔维尔都怀疑人能否认识善，但霍桑用寓言，梅尔维尔用一个古怪而漠然的抄写员。马克·吐温和肖邦都通过一个人的眼睛质疑社会规矩。\n\n> **注意。** 同一时期的两部作品共有一个主题，却很少观点一致：要说出它们在哪里一致、在哪里不同。",
      ],
      ["How do these two works of one period treat their theme?", "同一时期的这两部作品怎样处理它们的主题？"],
      `
      Emerson's "Self-Reliance" (1841): "Trust thyself." Thoreau's Walden (1854): he lives alone in a cabin by a pond for two years "to front only the essential facts of life."|Both praise living by one's own judgment; Emerson argues it as a principle, Thoreau tests it in practice.|Both argue that people should obey society's customs.|Emerson tests the idea in practice, while Thoreau argues it only as a principle.
      Hawthorne's "Young Goodman Brown" (1835) and Melville's "Bartleby, the Scrivener" (1853): a man loses faith in his neighbors' goodness; a clerk answers every request with "I would prefer not to."|Both doubt that people can be understood; Hawthorne uses a dark allegory, Melville a puzzling, blank character.|Both celebrate the goodness of ordinary people.|Melville uses a forest allegory, while Hawthorne writes about a clerk.
      Bradstreet's poems (1678) and Edwards's sermon "Sinners in the Hands of an Angry God" (1741).|Both see life under God's power; Bradstreet finds comfort and love in it, Edwards warns sinners of God's wrath.|Both reject religion in favor of reason.|Bradstreet warns of God's wrath, while Edwards writes tender love poems.
      Twain's Adventures of Huckleberry Finn (1884) and Chopin's "The Story of an Hour" (1894).|Both question society's rules through one person's eyes; Huck decides to help a man escape slavery, and a wife feels freedom when she thinks she is widowed.|Both show characters who accept every rule of their society.|Both are told by a narrator in the dialect of the Mississippi.
      Whitman's "Song of Myself" (1855): "I celebrate myself, and sing myself" and Dickinson's "I'm Nobody! Who are you?" (about 1861).|Both write about the self, but Whitman expands it to embrace everyone, while Dickinson prefers to stay small and private.|Both poets wish to be famous and public figures.|Dickinson celebrates herself loudly, while Whitman prefers to be nobody.
      Franklin's Autobiography (1791) and Douglass's Narrative (1845).|Both tell how a man made himself through learning; Franklin rises by industry, Douglass escapes slavery by learning to read.|Both tell of men born to wealth and ease.|Franklin escapes slavery, while Douglass rises as a printer.
      Poe's "The Fall of the House of Usher" (1839) and Hawthorne's "The Minister's Black Veil" (1836).|Both explore a dark inner life; Poe through terror and decay, Hawthorne through a veil that stands for hidden sin.|Both are cheerful stories of village life.|Hawthorne uses a decaying mansion, while Poe uses a black veil.
      Thoreau's "Civil Disobedience" (1849) and Douglass's "What to the Slave Is the Fourth of July?" (1852).|Both refuse to accept an unjust nation quietly; Thoreau by refusing to pay a tax, Douglass by exposing the hypocrisy of a holiday.|Both urge citizens to obey every law of their government.|Thoreau gives a holiday speech, while Douglass refuses to pay a tax.
      Bradford's Of Plymouth Plantation (about 1650) and Bradstreet's "Upon the Burning of Our House" (1666).|Both see God's hand in hardship; Bradford records a community's trials as Providence, Bradstreet accepts the loss of her home as a lesson that earthly things pass.|Both reject the idea that God guides events.|Bradford writes of a burned house, while Bradstreet records a colony's voyage.
      Emerson's "Nature" (1836) and Thoreau's Walden (1854).|Both find truth in nature; Emerson in a mystical moment of seeing all, Thoreau in daily, practical life in the woods.|Both argue that nature should be conquered by industry.|Thoreau describes a mystical moment, while Emerson builds a cabin by a pond.
      Melville's Moby-Dick (1851) and Hawthorne's The Scarlet Letter (1850).|Both show an obsession destroying the one who pursues it; Melville through a captain hunting a whale, Hawthorne through a husband's secret revenge.|Both celebrate ambition as the path to happiness.|Hawthorne writes of a whale hunt, while Melville writes of a scarlet letter.
      Poe's "The Raven" (1845) and Irving's "The Legend of Sleepy Hollow" (1820).|Both use the supernatural; Poe to express grief and despair, Irving to tell a comic local legend.|Both are cheerful stories with no hint of the supernatural.|Irving writes of grief for a lost love, while Poe tells a comic legend.
      Crane's The Red Badge of Courage (1895) and Bierce's "An Occurrence at Owl Creek Bridge" (1890).|Both strip war of glory; Crane through a frightened young soldier's mind, Bierce through a hanged man's imagined escape.|Both present war as noble and glorious.|Bierce follows a young soldier's first battle, while Crane writes of a hanging.
      James's Daisy Miller (1878) and Chopin's The Awakening (1899).|Both show women pressing against society's rules; Daisy's free manner is condemned, and Edna seeks a life of her own.|Both show women content with every rule of society.|Chopin's heroine is a young American traveler, while James's leaves her family to paint.
      Fuller's Woman in the Nineteenth Century (1845) and Emerson's "Self-Reliance" (1841).|Both urge the individual to grow free of custom; Fuller insists that this freedom belongs equally to women.|Both argue that people should follow custom.|Emerson writes about women's freedom, while Fuller writes only about men.
      Edwards's "Sinners in the Hands of an Angry God" (1741) and Taylor's "Huswifery" (about 1685).|Both center life on God; Edwards frightens sinners with God's wrath, Taylor humbly prays to be made God's tool.|Both doubt that God exists.|Taylor preaches of God's wrath, while Edwards prays to be a spinning wheel.
      Twain's "The Celebrated Jumping Frog of Calaveras County" (1865) and Harte's "The Outcasts of Poker Flat" (1869).|Both show the people of the Western mining camps; Twain through a comic tall tale in dialect, Harte with sympathy for outcasts driven from town.|Both are set in the cities of the East.|Harte tells a comic tale of a frog, while Twain writes of outcasts in a snowstorm.
      Douglass's Narrative (1845) and Jacobs's Incidents in the Life of a Slave Girl (1861).|Both expose slavery from the inside; Douglass stresses learning to read and fighting back, Jacobs the dangers enslaved women faced and her years hidden in an attic.|Both defend slavery as kind.|Jacobs learns to read and fights an overseer, while Douglass hides in an attic.
      Irving's "Rip Van Winkle" (1819) and Hawthorne's "Young Goodman Brown" (1835).|Both send a man from his village into the woods and back changed; Irving treats it as comedy, Hawthorne as a dark loss of faith.|Both men return to find nothing changed.|Hawthorne's man sleeps for twenty years, while Irving's loses his faith.
      Dickinson's "Because I could not stop for Death" (about 1863) and Poe's "Annabel Lee" (1849).|Both face death; Dickinson as a calm carriage ride toward eternity, Poe as a passionate grief for a lost love.|Both treat death as a joke.|Poe imagines a calm carriage ride, while Dickinson mourns a lost love by the sea.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Name the theme the two works share, then say how each treats it in *${shown.slice(0, 40)}…*.`,
        `${right}\n\n**检验。** 先说出两部作品共有的主题，再说出各自怎样处理它。`,
      ],
      [
        ["*{wrong}* swaps the two works.", "*{wrong}* 把两部作品弄反了。"],
        ["*{wrong}* misreads the theme of both works.", "*{wrong}* 误读了两部作品的主题。"],
      ],
    ),
    type(
      "naming-the-movement",
      ["Naming the Movement", "说出文学流派"],
      [
        "Four movements cover most of the early works: **Puritan** writing of the 1600s and early 1700s, centered on God and sin; **Romantic** writing of the early and middle 1800s, including the dark tales of Poe and Hawthorne; **Transcendentalist** writing of Emerson and Thoreau in the same years, trusting intuition and nature; and **Realist** writing after the Civil War, showing ordinary people in everyday speech.\n\n> **Watch out.** Transcendentalists were Romantics too, but this answer keeps the name for Emerson, Thoreau and their circle.",
        "四个流派涵盖了大部分早期作品：17 世纪到 18 世纪初的 **Puritan**（清教徒）文学，以上帝与罪为中心；19 世纪上半叶的 **Romantic**（浪漫主义）文学，包括坡和霍桑的阴郁故事；同一时期爱默生和梭罗的 **Transcendentalist**（超验主义）文学，相信直觉与自然；以及内战之后的 **Realist**（现实主义）文学，用日常语言写普通人。\n\n> **注意。** 超验主义者也属于浪漫主义，但这里这个名称专指爱默生、梭罗及其圈子。",
      ],
      [
        "Type the movement this work belongs to: Puritan, Romantic, Transcendentalist or Realist.",
        "键入这部作品所属的流派：Puritan、Romantic、Transcendentalist 或 Realist。",
      ],
      movementLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** The author and the year in *${shown.slice(0, 40)}…* place the work among the ${right} writers.`,
        `${right}\n\n**检验。** 作者和年份把这部作品归入 ${right} 作家之列。`,
      ],
      (wrong, right) => t(`Not *${wrong}*: this work is ${right}.`, `不是 *${wrong}*：这部作品属于 ${right}。`),
    ),
  ],
});

// A sentence and the device that says less or other than it means: shown|device|wrong|wrong
const deviceLines = rows(`
  After the hurricane flattened the town, the mayor said, "We've had a bit of wind."|understatement|sarcasm|hyperbole
  When her brother broke the vase, she said, "Oh, wonderful. Just what I needed today."|sarcasm|understatement|hyperbole
  "I've told you a million times to close the door."|hyperbole|understatement|sarcasm
  A surgeon, after a twelve-hour operation that saved a life: "It went reasonably well."|understatement|hyperbole|sarcasm
  As the rain poured onto the picnic, he said, "Lovely weather for it."|sarcasm|understatement|hyperbole
  "This backpack weighs a ton."|hyperbole|sarcasm|understatement
  Swift's narrator, in 1729, calmly proposes that the poor sell their babies as food to the rich.|satire|hyperbole|understatement
  Mercutio, mortally wounded, calls his wound "a scratch, a scratch."|understatement|hyperbole|satire
  Asked how the long war had gone, the old general said, "Not entirely to our advantage."|understatement|sarcasm|hyperbole
  When her friend showed up two hours late, she said, "Thanks for being so punctual."|sarcasm|hyperbole|understatement
  "I'm so hungry I could eat a horse."|hyperbole|understatement|satire
  Twain's narrator praises a dull Sunday-school book so much that the reader sees how silly and preachy it is.|satire|sarcasm|understatement
  After climbing for three weeks through storms to the top of the mountain, the climber said, "It was a decent walk."|understatement|hyperbole|sarcasm
  Seeing his brother's messy room, he said, "What a lovely, tidy place you keep."|sarcasm|understatement|satire
  "I've been waiting here for a hundred years."|hyperbole|understatement|sarcasm
  A novel pretends to admire a town whose people judge each other only by money, to expose their greed.|satire|hyperbole|understatement
  After failing his driving test four times, he said, "Driving is not quite my strongest skill."|understatement|sarcasm|hyperbole
  When the waiter dropped the whole tray, a customer said, "Smooth move."|sarcasm|hyperbole|satire
  "This is the best day in the history of the universe!"|hyperbole|satire|understatement
  Swift sends Gulliver to a land of tiny people who go to war over which end of an egg to break, mocking the quarrels of real nations.|satire|understatement|sarcasm
`);

const understatement = topic("reading", {
  id: "understatement-and-sarcasm",
  title: ["Understatement and Sarcasm", "轻描淡写与讽刺挖苦"],
  summary: [
    "Tell what a text really means from what it directly says, in understatement, sarcasm, hyperbole and satire.",
    "在轻描淡写、讽刺挖苦、夸张和讽刺文学中，从文本字面所说读出它真正的意思。",
  ],
  intro: [
    "Wounded to death, Mercutio calls his wound *a scratch*. In 1729 Jonathan Swift calmly proposed that the poor of Ireland sell their babies as food. Neither meant what he said. **Understatement** says less than the truth; **sarcasm** says the opposite in order to mock; **hyperbole** says far more; **satire** uses such tricks to attack a folly. To read them, you look for the gap between what is **said** and what is **meant**.",
    "受了致命伤的茂丘西奥说他的伤口只是 *a scratch*（擦破点皮）。1729 年，乔纳森·斯威夫特一本正经地建议爱尔兰的穷人把婴儿卖作食物。两人都不是字面上的意思。**轻描淡写**说得比实情少；**讽刺挖苦**说反话来嘲弄；**夸张**说得远比实情多；**讽刺文学**用这些手法抨击愚蠢。读懂它们，就要找出**所说**与**所指**之间的差距。",
  ],
  after: ["understanding-satire"],
  points: [
    choose(
      "what-is-really-meant",
      ["What Is Really Meant", "真正的意思"],
      [
        "When a sentence does not fit its situation, ask what it **really means**. In **understatement**, a speaker plays down something large: the real meaning is stronger, and the effect may be humor, courage or grief held back. In **sarcasm**, a speaker praises what they dislike: the real meaning is the opposite, and the effect is mockery. In **satire**, a whole text pretends to argue for something monstrous or foolish so that readers will see its folly.\n\n> **Watch out.** Understatement and sarcasm both say what is not literally meant: understatement shrinks the truth, sarcasm reverses it.",
        "当一句话与它的情境不相称时，要问它**真正的意思**是什么。在**轻描淡写**中，说话人把一件大事说小：真正的意思更强烈，效果可能是幽默、勇敢，或者克制的悲伤。在**讽刺挖苦**中，说话人称赞他讨厌的东西：真正的意思正好相反，效果是嘲弄。在**讽刺文学**中，整篇文本假装为一件可怕或愚蠢的事辩护，让读者看清它的荒谬。\n\n> **注意。** 轻描淡写和讽刺挖苦说的都不是字面意思：轻描淡写把事实缩小，讽刺挖苦把它颠倒。",
      ],
      ["What does the speaker really mean?", "说话人真正的意思是什么？"],
      `
      Mercutio, stabbed in a duel, says his wound is "a scratch, a scratch; marry, 'tis enough."|The wound is deadly, and he jokes about it with bitter courage.|The wound is truly only a scratch.|He is angry at the doctor for being slow.
      In "A Modest Proposal" (1729), Swift's narrator calmly argues that the poor should sell their babies to be eaten by the rich.|The rich and the government are already devouring the poor, and their cruelty must stop.|The poor should really sell their children for food.|Ireland has too few children.
      A student who failed every test says, "Well, that semester could have gone better."|The semester was a disaster, but he plays it down.|The semester went almost perfectly.|He is boasting about his grades.
      Watching the team lose 10 to 0, a fan says, "Great defense tonight."|The defense was terrible, and she is mocking it.|The defense played very well.|She is praising the other team's players.
      In Twain's Huckleberry Finn, Huck says, "All right, then, I'll go to hell," and tears up the letter that would return Jim to slavery.|His "sin" is a good act, so society's idea of right and wrong is mistaken.|Huck truly believes he is doing evil and enjoys it.|Huck has decided to give Jim back to his owner.
      In Austen's Pride and Prejudice: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife."|It is really the families who want a rich husband for their daughters, and the narrator mocks them.|Every rich single man truly wants a wife.|The narrator believes that marriage is a universal truth.
      After a fire destroyed his life's work, the scientist Thomas Edison is said to have remarked, "There is great value in disaster. All our mistakes are burned up."|He bravely plays down the loss and turns it into hope.|He is pleased that the fire happened.|He blames his workers for the fire.
      A friend arrives two hours late, and you say, "Thanks for being so punctual."|You are annoyed that the friend was very late.|You are grateful that the friend was early.|You did not notice the time.
      After the storm tore the roof off the barn, the farmer said, "Bit of a breeze last night."|The storm was very destructive, and he plays it down with dry humor.|There was only a light breeze.|He is pleased with the weather.
      Seeing the burnt dinner, her brother said, "Wow, you should open a restaurant."|The dinner was bad, and he is mocking her cooking.|He truly thinks she should open a restaurant.|He is asking for the recipe.
      In Gulliver's Travels, Swift describes two nations at war for years over which end of an egg to break.|Real nations go to war over trivial differences, and their pride is foolish.|Breaking eggs is a serious matter worth fighting over.|Swift wants readers to learn to cook eggs.
      A soldier returning from a terrible battle writes home only, "We had a rough day."|The battle was horrific, and he holds back the full truth to spare his family.|The battle was easy and short.|He enjoyed the fighting.
      When the team's star missed an easy shot, the coach said, "Nice work, Superman."|The coach is mocking the player for the miss.|The coach is praising the player's strength.|The coach thinks the player can fly.
      In Twain's "The Story of the Good Little Boy," a perfectly obedient boy meets one disaster after another.|Preachy moral stories that promise rewards for goodness are false to life.|Good children always meet with disaster, so be bad.|Twain admires the stories he is copying.
      A billionaire, asked about his fortune, says, "I get by."|He is extremely rich and modestly or slyly plays it down.|He barely has enough to live on.|He is complaining about his poverty.
      After the long, boring lecture, a student whispered, "Well, that flew by."|The lecture felt very long, and she is being sarcastic.|The lecture was over very quickly.|She enjoyed every minute.
      Dickens describes a workhouse board that feeds orphans three meals of thin gruel a day "and an onion twice a week."|The board is cruel and stingy, and Dickens mocks their idea of charity.|The orphans are well fed.|An onion twice a week is a feast.
      Facing a mountain of paperwork, the clerk said, "Just a light morning's work."|There is a huge amount of work, and she is being ironic about it.|There is very little work to do.|She is looking forward to an easy morning.
      Austen writes that Mr. Collins's proposal was made "with all the observances, which he supposed a regular part of the business."|Collins is pompous and his proposal is ridiculous and unromantic, and Austen mocks it.|Collins is a passionate and romantic lover.|Proposals must always follow strict rules.
      After his rival won by a single vote, the candidate said, "A landslide, clearly."|The win was extremely narrow, and he mocks calling it a landslide.|His rival won by a huge margin.|He is congratulating his rival sincerely.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Set the words of *${shown.slice(0, 50)}…* against the situation: where do they not fit?`,
        `${right}\n\n**检验。** 把这些话与情境对照：它们在哪里不相称？`,
      ],
      [
        ["*{wrong}* takes the words literally.", "*{wrong}* 只看了字面意思。"],
        ["*{wrong}* misreads the situation.", "*{wrong}* 误读了情境。"],
      ],
    ),
    type(
      "naming-the-device",
      ["Naming the Device", "说出修辞手法"],
      [
        "**Understatement** says less than the truth about something large. **Sarcasm** says the opposite of what is meant, usually to mock a person. **Hyperbole** exaggerates far beyond the truth. **Satire** uses such devices across a whole work to attack a folly or a wrong of society.\n\n> **Watch out.** Sarcasm is aimed at someone, often in speech; irony is broader, and not every irony mocks.",
        "**understatement**（轻描淡写）把一件大事说得比实情小。**sarcasm**（讽刺挖苦）说与本意相反的话，通常是为了嘲弄某人。**hyperbole**（夸张）远远夸大事实。**satire**（讽刺文学）在整部作品中运用这些手法，抨击社会的愚蠢或不公。\n\n> **注意。** 讽刺挖苦是冲着某人的，多用于口语；反讽的范围更广，并非所有反讽都是嘲弄。",
      ],
      ["Type the device: understatement, sarcasm, hyperbole or satire.", "键入这种手法：understatement、sarcasm、hyperbole 或 satire。"],
      deviceLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** Does *${shown.slice(0, 50)}…* say less, the opposite, or far more than the truth?`,
        `${right}\n\n**检验。** 这句话说得比事实少、与事实相反，还是远超事实？`,
      ],
      (wrong, right) => t(`Not *${wrong}*: this is ${right}.`, `不是 *${wrong}*：这是 ${right}。`),
    ),
  ],
});

// A sentence with words in brackets and how they are written there: shown|canonical|wrong|wrong
const hyphenLines = rows(`
  She is a [well known] writer.|well-known|well known|wellknown
  The writer is [well known].|well known|well-known|wellknown
  He took a [part time] job after school.|part-time|part time|parttime
  The bill passed with a [two thirds] majority.|two-thirds|two thirds|twothirds
  There were [thirty five] students in the hall.|thirty-five|thirty five|thirtyfive
  A [highly paid] lawyer took the case.|highly paid|highly-paid|highlypaid
  The [ex president] wrote her memoirs.|ex-president|ex president|expresident
  Her [self confidence] grew every year.|self-confidence|self confidence|selfconfidence
  It was a [ten year old] building.|ten-year-old|ten year old|ten-year old
  They opened an [up to date] library.|up-to-date|up to date|up-to date
`);

const hyphens = topic("grammar", {
  id: "hyphenation-conventions",
  title: ["Hyphenation Conventions", "连字符的用法"],
  summary: [
    "Hyphenate compound modifiers before a noun but not after it, numbers from twenty-one to ninety-nine, fractions used as modifiers and the prefixes ex-, self- and all-, and leave adverbs in -ly unhyphenated.",
    "名词前的复合修饰语加连字符，名词后的不加；二十一到九十九的数字、作修饰语的分数，以及前缀 ex-、self-、all- 加连字符；以 -ly 结尾的副词不加。",
  ],
  intro: [
    "*A man eating shark* is a man having a meal; *a man-eating shark* is a danger to swimmers. A **hyphen** joins words that work together as one, and its rules are conventions every careful writer keeps: *a well-known writer* but *the writer is well known*, *thirty-five*, *self-confidence*.",
    "*A man eating shark* 是一个正在吃鲨鱼的人；*a man-eating shark* 却是对游泳者的威胁。**连字符**把共同起作用的几个词连成一体，它的规则是每个细心的写作者都遵守的惯例：*a well-known writer*，但 *the writer is well known*；*thirty-five*；*self-confidence*。",
  ],
  after: ["usage-rules-and-myths"],
  points: [
    type(
      "writing-the-hyphen",
      ["Writing the Hyphen", "写出连字符"],
      [
        "Hyphenate two or more words that act as **one modifier before a noun**: *a well-known writer*, *a part-time job*, *a ten-year-old building*. After the noun they need no hyphen: *the writer is well known*. Never hyphenate an adverb ending in **-ly**: *a highly paid lawyer*. Hyphenate the numbers from **twenty-one to ninety-nine** and **fractions** used as modifiers (*a two-thirds majority*), and the prefixes **ex-**, **self-** and **all-** (*ex-president*, *self-confidence*, *all-powerful*).\n\n> **Watch out.** In a compound of three words, hyphenate all of it: *ten-year-old*, *up-to-date*.",
        "两个或更多的词在**名词前共同作一个修饰语**时加连字符：*a well-known writer*、*a part-time job*、*a ten-year-old building*。放在名词后则不加：*the writer is well known*。以 **-ly** 结尾的副词永远不加连字符：*a highly paid lawyer*。**二十一到九十九**的数字和作修饰语的**分数**加连字符（*a two-thirds majority*），前缀 **ex-**、**self-**、**all-** 也加（*ex-president*、*self-confidence*、*all-powerful*）。\n\n> **注意。** 三个词组成的复合词，每个词之间都要加：*ten-year-old*、*up-to-date*。",
      ],
      [
        "Type the words in brackets as they should be written in this sentence, with or without hyphens.",
        "键入方括号中的词在这句话中应有的写法，加或不加连字符。",
      ],
      hyphenLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** In *${shown}*, ask whether the words come before a noun as one modifier.`,
        `${right}\n\n**检验。** 问一问这些词是不是作为一个修饰语放在名词前。`,
      ],
      (wrong, right) => t(`*${wrong}* is not the convention here: write *${right}*.`, `这里 *${wrong}* 不合惯例：应写作 *${right}*。`),
    ),
    choose(
      "choosing-the-hyphenated-sentence",
      ["Choosing the Correct Sentence", "选出正确的句子"],
      [
        "Read the words around the compound. **Before a noun**, a compound modifier takes hyphens; **after the verb**, it does not. An **-ly** adverb never takes one. Numbers and fractions take hyphens when spelled out as one word-group; **ex-**, **self-** and **all-** always do.\n\n> **Watch out.** *A little used car* and *a little-used car* mean different things: the hyphen shows which words go together.",
        "看复合词周围的词。在**名词前**，复合修饰语加连字符；在**动词后**则不加。以 **-ly** 结尾的副词从不加。拼写出来的数字和分数作为一个词组时加连字符；**ex-**、**self-**、**all-** 总是加。\n\n> **注意。** *A little used car*（一辆小小的二手车）和 *a little-used car*（一辆很少用的车）意思不同：连字符显示哪些词连在一起。",
      ],
      ["Which sentence follows the conventions of hyphenation?", "哪个句子符合连字符的用法？"],
      `
      a writer known well|She is a well-known writer.|She is a well known writer.|The writer is well-known.
      a job for part of the day|He has a part-time job.|He has a part time job.|His job is part-time.
      a lawyer paid highly|She is a highly paid lawyer.|She is a highly-paid lawyer.|She is a highly-paid-lawyer.
      the number 35|There are thirty-five chairs.|There are thirty five chairs.|There are thirty-five-chairs.
      a former president|The ex-president spoke.|The ex president spoke.|The expresident spoke.
      a building ten years old|It is a ten-year-old building.|It is a ten year old building.|It is a ten-year old building.
      two thirds of the votes|It passed by a two-thirds majority.|It passed by a two thirds majority.|It passed by a two-thirds-majority.
      a car that is not used much|They bought a little-used car.|They bought a little used-car.|They bought a little-used-car.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** For *${shown}*, find the compound and ask whether it stands before a noun.`,
        `${right}\n\n**检验。** 找出复合词，问它是否放在名词前。`,
      ],
      [
        [
          "*{wrong}* leaves out a hyphen the convention needs, or adds one it does not.",
          "*{wrong}* 漏了惯例要求的连字符，或者加了不该加的。",
        ],
        ["*{wrong}* hyphenates the wrong words.", "*{wrong}* 把连字符加错了地方。"],
      ],
    ),
  ],
});

/** standards11 are the topics of the reading and language standards of grades 11 and 12 placed in the grade 11 course. */
export const standards11: readonly TopicDef[] = [founding, federalist, opinion, americanLit, understatement, hyphens];
