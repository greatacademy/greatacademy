// Grade 9: the reading that CCSS asks of grades 9 and 10 beyond the first topics of the course (docs/english-
// curriculum.md §16.6): how an author draws on and transforms a source, as Shakespeare draws on Ovid, Plutarch and
// Holinshed (RL.9-10.9), and how the five acts of a whole play build and resolve its conflict (RL.9-10.5,
// RL.9-10.10). The plays and sources named are in the public domain; the later works are described, not quoted.

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../grade-5/kit.ts";
import { choose, field, rows, topic } from "../grade-6/kit.ts";

// A work and the source it draws on: shown|source|wrong|wrong
const sourceLines = rows(`
  Shakespeare's Romeo and Juliet draws its young lovers, kept apart by their parents and dying through a mistake, from the tale of Pyramus and Thisbe in the Metamorphoses of this Roman poet.|Ovid|Homer|Plutarch
  Shakespeare's Julius Caesar takes its events and its Brutus from the Lives of this Greek writer, in Thomas North's English.|Plutarch|Ovid|Holinshed
  Shakespeare's Macbeth takes its Scottish history from the Chronicles of this English writer, published in 1587.|Holinshed|Plutarch|Homer
  James Joyce's Ulysses follows one ordinary day in Dublin, each part matched to an episode of the epic of this Greek poet.|Homer|Ovid|Plutarch
  West Side Story moves the feuding families of a play by this writer to rival gangs in New York.|Shakespeare|Homer|Ovid
  Margaret Atwood's The Penelopiad tells the story of Odysseus's wife from her side, after the epic of this poet.|Homer|Shakespeare|Ovid
  George Bernard Shaw's Pygmalion turns a sculptor who falls in love with his statue, from the poem of this Roman writer, into a professor who teaches a flower seller to speak.|Ovid|Homer|Holinshed
  Tom Stoppard's Rosencrantz and Guildenstern Are Dead makes heroes of two minor courtiers from a play by this writer.|Shakespeare|Homer|Plutarch
  Shakespeare's Antony and Cleopatra takes its lovers and its battles from the Lives of this Greek writer.|Plutarch|Holinshed|Ovid
  Shakespeare's Coriolanus tells of a proud Roman general, drawn from the Lives of this Greek writer.|Plutarch|Homer|Holinshed
  Shakespeare's King Lear draws its old king and three daughters from the Chronicles of this English writer.|Holinshed|Plutarch|Ovid
  Shakespeare's Richard II follows a king who loses his crown, as told in the Chronicles of this English writer.|Holinshed|Homer|Ovid
  Shakespeare's Henry V takes the victory at Agincourt from the Chronicles of this English writer.|Holinshed|Plutarch|Homer
  Shakespeare's poem Venus and Adonis expands a short tale of a goddess and a hunter from the Metamorphoses of this Roman poet.|Ovid|Plutarch|Homer
  Mary Zimmerman's play Metamorphoses stages tales of change, Midas and Orpheus among them, in a pool of water, after this Roman poet.|Ovid|Holinshed|Shakespeare
  Madeline Miller's Circe tells the life of the witch who turns Odysseus's men into pigs, from the epic of this Greek poet.|Homer|Ovid|Plutarch
  Madeline Miller's The Song of Achilles retells the war at Troy through Patroclus, after the epic of this Greek poet.|Homer|Plutarch|Shakespeare
  Derek Walcott's Omeros gives the names and quarrels of the Trojan War to fishermen on a Caribbean island, after this Greek poet.|Homer|Ovid|Holinshed
  Jane Smiley's A Thousand Acres moves an old king and his three daughters to a farm in Iowa, after a play by this writer.|Shakespeare|Holinshed|Plutarch
  The musical Kiss Me, Kate sets backstage quarrels around a production of The Taming of the Shrew by this writer.|Shakespeare|Ovid|Homer
`);

const transforms = topic("reading", {
  id: "how-an-author-transforms-a-source",
  title: ["How an Author Transforms a Source", "作者怎样改造素材"],
  summary: [
    "Tell how an author draws on a source, a myth, a history or an earlier work, and what the author changes to make something new.",
    "说出作者怎样借用素材（神话、史书或更早的作品），又改变了什么，从而创造出新东西。",
  ],
  intro: [
    "Shakespeare did not invent the story of Romeo and Juliet. In Ovid's *Metamorphoses*, written two thousand years ago, two young lovers, Pyramus and Thisbe, are kept apart by their parents and die through a mistake. Shakespeare kept that pattern and **transformed** it: he made the obstacle a feud between two families and set it in a whole quarrelling city. Seeing what an author keeps and what the author changes shows what the author wanted to say.",
    "罗密欧与朱丽叶的故事不是莎士比亚发明的。在两千年前奥维德写的《变形记》里，一对年轻恋人皮拉摩斯和提斯柏被父母分开，又因一场误会而死。莎士比亚保留了这个模式并加以**改造**：他把阻碍变成两个家族的世仇，放进一座争吵不休的城市。看出作者保留了什么、改变了什么，就能看出作者想说什么。",
  ],
  after: ["how-modern-stories-use-old-tales"],
  points: [
    choose(
      "what-the-author-changed",
      ["What the Author Changed", "作者改变了什么"],
      [
        "Set the source beside the new work. First find what is kept: the pattern of events, a character, a theme. Then find what is changed: the setting, who tells the story, the ending, a character's innocence or guilt, or whether the story is tragic or comic. Last, ask what the change does: what does the new work say that the source did not?\n\n> **Watch out.** A new work that keeps a pattern is not a copy: the answer lies in what it changes and why.",
        "把素材和新作品放在一起。先找保留了什么：事件的模式、某个人物、某个主题。再找改变了什么：背景、由谁讲述、结局、某个人物是无辜还是有罪，或者故事是悲剧还是喜剧。最后问：这种改变起了什么作用？新作品说出了什么素材没说的东西？\n\n> **注意。** 保留了模式的新作品不是抄袭：答案在于它改变了什么、为什么改变。",
      ],
      ["What does the author do with the source?", "作者怎样处理了素材？"],
      `
      SOURCE: In Ovid's Metamorphoses, the lovers Pyramus and Thisbe are kept apart by their parents and die when Pyramus wrongly believes Thisbe dead. NEW WORK: Shakespeare's Romeo and Juliet.|It keeps lovers who die through a mistake, but makes the obstacle a feud between two families, so the tragedy blames the hatred of a whole city.|It retells Ovid's story unchanged, with the same names and the same Babylon.|It turns Ovid's tragedy into a comedy in which the lovers marry happily.
      SOURCE: The same tale of Pyramus and Thisbe. NEW WORK: In Shakespeare's A Midsummer Night's Dream, a group of clumsy workmen perform it as a play within the play.|It turns the tragic tale into farce, mocking the lovers' grand speeches through bad acting.|It performs Ovid's tale as a serious tragedy that moves the audience to tears.|It moves the tale to a modern city and makes the lovers rival gang members.
      SOURCE: Plutarch's Lives tells of Caesar's murder and the months of politics around it, and mentions that Antony spoke at the funeral. NEW WORK: Shakespeare's Julius Caesar.|It squeezes months into days and builds Antony's funeral speech into a turning point, so the play becomes a drama of persuasion.|It follows Plutarch month by month and leaves the funeral speech out.|It makes Brutus the villain who kills Caesar for money.
      SOURCE: Holinshed's Chronicles tells that Banquo helped Macbeth murder King Duncan. NEW WORK: Shakespeare's Macbeth.|It makes Banquo innocent, so the guilt is Macbeth's alone and Banquo stands as the loyal man Macbeth could have been.|It keeps Banquo as Macbeth's partner in the murder.|It makes Banquo the king whom Macbeth murders.
      SOURCE: Homer's Odyssey follows a hero's ten-year voyage home from war. NEW WORK: James Joyce's Ulysses follows an ordinary man through one day in Dublin.|It shrinks the epic voyage into one ordinary day, suggesting that everyday life has its own heroism.|It retells the voyage with ships, monsters and gods as Homer does.|It turns the hero into a warrior who sacks a city.
      SOURCE: Shakespeare's Romeo and Juliet ends with both lovers dead. NEW WORK: West Side Story sets the story among rival gangs in New York, and Maria lives at the end.|It moves the feud to a modern city's gangs and lets Maria survive to speak against the hatred that killed Tony.|It keeps the families of Verona and the double death in the tomb.|It makes the gangs friends from the start, so there is no feud.
      SOURCE: Homer's Odyssey praises Odysseus and tells how he hangs the maids who served the suitors. NEW WORK: Margaret Atwood's The Penelopiad is told by Penelope, his wife.|It retells the story from Penelope's side and questions the hero's justice toward the maids.|It retells the story from Odysseus's side, praising every deed.|It leaves out the maids altogether and ends with a wedding.
      SOURCE: In Ovid, the sculptor Pygmalion falls in love with a statue he made, and the goddess brings it to life for him to marry. NEW WORK: George Bernard Shaw's Pygmalion.|It turns the sculptor into a professor who remakes a flower seller's speech, and refuses the marriage, so Eliza claims her own life.|It keeps the marble statue and the goddess who brings it to life.|It ends with the professor and the flower seller happily married, as in Ovid.
      SOURCE: In Shakespeare's Hamlet, Rosencrantz and Guildenstern are minor courtiers sent to their deaths offstage. NEW WORK: Tom Stoppard's Rosencrantz and Guildenstern Are Dead.|It makes the two minor courtiers its heroes, turning the tragedy into an absurd comedy about people who cannot control their fate.|It makes Hamlet the hero and leaves the two courtiers out.|It retells Hamlet exactly, scene by scene, from the Prince's side.
      SOURCE: Charlotte Brontë's Jane Eyre keeps Mr. Rochester's first wife locked in the attic as a madwoman who barely speaks. NEW WORK: Jean Rhys's Wide Sargasso Sea.|It tells the first wife's life from her own side, showing how she was driven to madness.|It retells Jane's story from Jane's side, as Brontë did.|It makes the first wife a minor character who never speaks.
      SOURCE: In Ovid, Icarus flies too near the sun on wax wings and falls into the sea, mourned by his father. NEW WORK: W. H. Auden's poem "Musée des Beaux Arts," on Bruegel's painting of the fall, in which a ploughman and a ship go on without noticing.|It turns the fall into an event nobody notices, so the poem is about how suffering happens while others go on with their lives.|It retells the flight and fall as a grand tragedy that the whole world mourns.|It makes Icarus a hero who reaches the sun safely.
      SOURCE: The Book of Genesis tells how Cain, jealous of his brother Abel, kills him and is marked and sent away. NEW WORK: John Steinbeck's East of Eden sets brothers in California and stresses that a man may choose to overcome evil.|It moves the brothers to a modern valley and turns the curse into a choice, so the novel is about freedom to choose good.|It keeps the story in the fields of Genesis, with Cain and Abel's names.|It makes the brothers loyal friends with no jealousy at all.
      SOURCE: In Holinshed's Chronicles, King Leir's youngest daughter brings an army that restores him to his throne. NEW WORK: Shakespeare's King Lear.|It makes the rescue fail, so Lear and Cordelia both die and the play becomes a tragedy of a love found too late.|It keeps the happy ending in which the old king rules again.|It makes the youngest daughter the one who betrays her father.
      SOURCE: Plutarch's Lives, in North's prose, describes Cleopatra on a golden barge with purple sails. NEW WORK: In Shakespeare's Antony and Cleopatra, the soldier Enobarbus describes the same scene.|It keeps North's details almost word for word but turns them into verse spoken by a hard soldier, so even he is shown to be dazzled.|It replaces the barge with a modern ship.|It leaves the scene out of the play entirely.
      SOURCE: In Homer's Odyssey, the witch Circe turns Odysseus's men into pigs until he forces her to free them. NEW WORK: Madeline Miller's Circe.|It tells Circe's whole life from her side, so her magic becomes a lonely woman's defense against the men who come to her island.|It tells the episode from Odysseus's side, as Homer does.|It makes Circe a harmless servant with no magic.
      SOURCE: Homer's Iliad tells of Achilles' rage at Troy, and of his grief when his companion Patroclus is killed. NEW WORK: Madeline Miller's The Song of Achilles.|It tells the story through Patroclus from childhood on, so the war becomes the background to a love between the two.|It tells the war from the side of the Trojan king.|It ends with Achilles and Patroclus returning home safely.
      SOURCE: Shakespeare's King Lear shows two elder daughters turning cruelly on their father. NEW WORK: Jane Smiley's A Thousand Acres, set on an Iowa farm, is told by the eldest daughter.|It gives the eldest daughter a voice and reveals the father's past cruelty, so the daughters' anger has a cause.|It tells the story from the father's side, as Shakespeare does.|It makes the youngest daughter the narrator and the villain.
      SOURCE: Shakespeare's The Taming of the Shrew. NEW WORK: The musical Kiss Me, Kate frames the play with the quarrels of a divorced pair of actors starring in it.|It sets the shrew's story inside a modern backstage romance, so the old play comments on the actors' own fights.|It cuts the play and keeps only the backstage story.|It sets the play in Padua with no frame at all.
      SOURCE: In Shakespeare's The Tempest, Caliban is the island's native, enslaved by Prospero and called a monster. NEW WORK: Aimé Césaire's A Tempest.|It makes Caliban a rebel who rejects the name and language Prospero gave him, turning the play into a story of colonial resistance.|It makes Caliban a loyal servant who loves Prospero.|It leaves Caliban out of the play.
      SOURCE: Homer's Odyssey follows a hero home from Troy past monsters, a witch and a one-eyed giant. NEW WORK: The film O Brother, Where Art Thou? follows three escaped convicts across Mississippi in the 1930s.|It moves the voyage to the American South, turning Homer's monsters into a one-eyed Bible salesman and singing women at a river.|It keeps Homer's ships, gods and Greek islands.|It ends the journey with the hero lost at sea.
      `,
      (right) => [
        `${right}\n\n**Check.** Name one thing the new work keeps from its source and one thing it changes, then say what the change lets it say.`,
        `${right}\n\n**检验。** 说出新作品从素材中保留的一样东西和改变的一样东西，再说出这种改变让它说出了什么。`,
      ],
      [
        ["*{wrong}* says the author copied the source unchanged.", "*{wrong}* 说作者原样照搬了素材。"],
        ["*{wrong}* misstates what the new work does with the source.", "*{wrong}* 说错了新作品对素材的处理。"],
      ],
    ),
    type(
      "naming-the-source",
      ["Naming the Source", "说出素材的来源"],
      [
        "A few sources stand behind a great many later works: **Homer**'s epics of Troy and Odysseus, **Ovid**'s *Metamorphoses*, tales of change from Greek and Roman myth, **Plutarch**'s *Lives* of famous Greeks and Romans, **Holinshed**'s *Chronicles* of English and Scottish history, and **Shakespeare**'s plays themselves.\n\n> **Watch out.** Match the kind of source: a Roman history play takes its events from Plutarch, a myth of change from Ovid, a voyage home from Homer.",
        "有几部作品是后世大量作品的源头：**荷马**（Homer）写特洛伊和奥德修斯的史诗，**奥维德**（Ovid）的《变形记》（希腊罗马神话中的变形故事），**普鲁塔克**（Plutarch）的《希腊罗马名人传》，**霍林斯赫德**（Holinshed）的英格兰和苏格兰《编年史》，还有**莎士比亚**（Shakespeare）的剧作本身。\n\n> **注意。** 要对上素材的种类：罗马历史剧的事件取自普鲁塔克，变形神话取自奥维德，归乡航行取自荷马。",
      ],
      ["Type the last name of the writer whose work this one draws on.", "键入这部作品所借用的作者的姓。"],
      sourceLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right) => [
        `${right}\n\n**Check.** Name the work of ${right} that the description points to.`,
        `${right}\n\n**检验。** 说出描述所指的 ${right} 的那部作品。`,
      ],
      (wrong, right) => t(`*${wrong}* wrote other sources; this one is ${right}'s.`, `*${wrong}* 写的是别的素材；这一部出自 ${right}。`),
    ),
  ],
});

// A moment of a play and its act: shown|act|wrong|wrong
const actLines = rows(`
  In Romeo and Juliet, the lovers first meet at the Capulets' feast.|1|2|3
  In Romeo and Juliet, Romeo kills Tybalt and is banished from Verona.|3|2|4
  In Romeo and Juliet, the lovers die in the Capulets' tomb.|5|4|3
  In Macbeth, Macbeth murders King Duncan in his sleep.|2|1|3
  In Macbeth, Banquo's ghost appears at the banquet.|3|2|4
  In Macbeth, Macduff kills Macbeth in battle.|5|4|3
  In Julius Caesar, the conspirators stab Caesar in the Senate.|3|2|4
  In Hamlet, the Ghost tells Hamlet that his father was murdered.|1|2|3
  In Romeo and Juliet, Mercutio makes his speech about Queen Mab on the way to the feast.|1|3|5
  In Romeo and Juliet, Juliet speaks to the night from her balcony, and Romeo answers.|2|1|4
  In Romeo and Juliet, Friar Laurence secretly marries the lovers.|2|3|1
  In Romeo and Juliet, Juliet drinks the Friar's potion the night before her wedding to Paris.|4|5|2
  In Macbeth, the witches first greet Macbeth on the heath as Thane of Cawdor and future king.|1|2|3
  In Macbeth, the witches show Macbeth apparitions, and Macduff's wife and children are killed.|4|3|5
  In Macbeth, Lady Macbeth walks in her sleep, trying to wash away the blood.|5|4|2
  In Julius Caesar, a soothsayer warns Caesar, "Beware the ides of March."|1|2|3
  In Julius Caesar, Brutus and Cassius quarrel in their tent, and Caesar's ghost appears to Brutus.|4|3|5
  In Julius Caesar, Brutus runs on his own sword at Philippi.|5|4|3
  In Hamlet, Hamlet speaks "To be, or not to be" and the players perform the play within the play.|3|2|4
  In Hamlet, Hamlet and Laertes duel with a poisoned sword, and the King, Queen, Laertes and Hamlet die.|5|4|3
`);

const wholePlay = topic("reading", {
  id: "reading-a-whole-play",
  title: ["Reading a Whole Play", "读整部戏剧"],
  summary: [
    "Follow a whole play of five acts: how its acts introduce, build, turn, unravel and resolve the conflict, and what each part does in the whole.",
    "读懂五幕剧的全貌：各幕怎样引出、推进、扭转、化解和收束冲突，以及每一部分在整体中的作用。",
  ],
  intro: [
    "A single scene shows a moment; a whole play shows a shape. Shakespeare's tragedies follow five acts: the first sets out the people and the conflict, the second builds it, the third brings the **turning point**, after which the hero's fortunes fall, the fourth draws the forces together against the hero, and the fifth brings the **catastrophe**. Knowing the shape tells you why a scene matters: Romeo's killing of Tybalt in Act 3 is the moment the comedy of young love turns into tragedy.",
    "一场戏展现一个瞬间，一整部戏展现一个形状。莎士比亚的悲剧分五幕：第一幕交代人物和冲突，第二幕推进冲突，第三幕带来**转折点**，此后主人公的命运急转直下，第四幕把对付主人公的力量汇聚起来，第五幕带来**灾难性结局**。了解这个形状，就知道一场戏为什么重要：第三幕罗密欧杀死提伯尔特，正是年轻爱情的喜剧变成悲剧的时刻。",
  ],
  after: ["dramatic-structure-and-dialogue", "reading-a-scene-of-shakespeare"],
  points: [
    choose(
      "what-this-part-does",
      ["What This Part Does", "这一部分的作用"],
      [
        "Place the moment in the play's arc. The **exposition**, in Act 1, sets out the people and the conflict and often holds the event that starts the action. The **rising action**, in Act 2, builds the conflict. The **turning point**, usually in Act 3, changes the hero's fortunes for good. The **falling action**, in Act 4, gathers the forces that will bring the end. The **catastrophe**, in Act 5, resolves the conflict, often in death.\n\n> **Watch out.** The turning point is not the end: it is the moment after which the end cannot be avoided.",
        "先把这一时刻放进剧情的弧线里。**开端**在第一幕，交代人物和冲突，常常包含引发行动的事件。**上升情节**在第二幕，推进冲突。**转折点**通常在第三幕，永久地改变主人公的命运。**下降情节**在第四幕，聚集将带来结局的力量。**灾难性结局**在第五幕，收束冲突，往往以死亡告终。\n\n> **注意。** 转折点不是结局：它是此后结局再也无法避免的那一刻。",
      ],
      ["What does this part do in the structure of the whole play?", "这一部分在整部戏的结构中起什么作用？"],
      `
      In Act 1 of Romeo and Juliet, a street brawl shows the feud between the Montagues and the Capulets, and Romeo and Juliet meet at a feast and fall in love.|It is the exposition: it sets out the feud and the love that the rest of the play will set against each other.|It is the catastrophe: it resolves the feud between the families.|It is the falling action: it shows the lovers' plans going wrong.
      In Act 3 of Romeo and Juliet, Tybalt kills Mercutio, Romeo kills Tybalt, and Romeo is banished.|It is the turning point: from here the lovers' fortunes fall toward their deaths.|It is the exposition: it first introduces the feud.|It is the catastrophe: it ends the play with the lovers' deaths.
      In Act 5 of Romeo and Juliet, both lovers die in the tomb, and their fathers make peace.|It is the catastrophe and resolution: the lovers' deaths end the feud at a terrible price.|It is the rising action: it builds the conflict between the families.|It is the turning point: after it, the lovers can still be saved.
      In Act 1 of Macbeth, three witches tell Macbeth that he shall be king.|It is the exposition and the event that sets the action going: the prophecy wakes Macbeth's ambition.|It is the turning point: Macbeth's fortunes begin to fall.|It is the catastrophe: Macbeth dies in battle.
      In Act 2 of Macbeth, Macbeth murders King Duncan and takes the crown.|It is the rising action: the murder raises Macbeth up and drives the conflict on.|It is the catastrophe: it resolves the conflict with Macbeth's death.|It is the exposition: it first introduces Macbeth and the witches.
      In Act 3 of Macbeth, Banquo is murdered but his son Fleance escapes, and Banquo's ghost appears at the banquet.|It is the turning point: Macbeth's guilt shows before his lords, and from here his power begins to fall.|It is the exposition: it introduces Banquo for the first time.|It is the catastrophe: Macbeth is defeated and killed.
      In Act 4 of Macbeth, Macbeth has Macduff's wife and children murdered, and Macduff joins the army gathering against him.|It is the falling action: the forces that will destroy Macbeth gather.|It is the exposition: it sets out the play's first conflict.|It is the turning point: Macbeth first decides to seek the crown.
      In Act 5 of Macbeth, Birnam Wood seems to come to Dunsinane, and Macduff kills Macbeth.|It is the catastrophe: the prophecies come true against Macbeth, and the conflict ends in his death.|It is the rising action: Macbeth's power is still growing.|It is the exposition: the witches first appear.
      In Act 3 of Julius Caesar, the conspirators kill Caesar, and Antony's funeral speech turns the crowd against them.|It is the turning point: the conspirators win, then at once begin to lose.|It is the exposition: it introduces Caesar's return to Rome.|It is the catastrophe: Brutus dies on his own sword.
      In Act 1 of Julius Caesar, Cassius works on Brutus, hinting that Caesar has grown too powerful.|It is the exposition: it sets out the danger Caesar seems to pose and starts the conspiracy.|It is the turning point: the crowd turns against the conspirators.|It is the catastrophe: the conspirators are defeated at Philippi.
      In Act 1 of Hamlet, the Ghost of Hamlet's father tells him that Claudius murdered him and asks for revenge.|It is the exposition and the event that sets the action going: Hamlet now has a murder to avenge.|It is the catastrophe: Hamlet takes his revenge and dies.|It is the falling action: Hamlet's plans have already failed.
      In Act 3 of Hamlet, the play within the play shows Claudius's guilt, and Hamlet kills Polonius by mistake.|It is the turning point: Hamlet is sure of Claudius's guilt, but his rash killing sets his own fall in motion.|It is the exposition: Hamlet first hears of the murder.|It is the catastrophe: Hamlet and Claudius both die.
      In Act 2 of Romeo and Juliet, the lovers declare their love at the balcony and are secretly married.|It is the rising action: their love grows and binds them, raising the stakes of the feud.|It is the catastrophe: the lovers die in the tomb.|It is the turning point: Romeo is banished from Verona.
      In Act 4 of Romeo and Juliet, Juliet drinks the Friar's potion to escape her marriage to Paris.|It is the falling action: a desperate plan is set in motion that will lead to the tomb.|It is the exposition: the feud is first shown.|It is the turning point: Romeo kills Tybalt.
      In Act 2 of Hamlet, Hamlet acts mad, and the arrival of the players gives him a plan to test the King.|It is the rising action: Hamlet's struggle with Claudius builds toward a test.|It is the catastrophe: the duel ends in death.|It is the exposition: the Ghost first appears.
      In Act 4 of Hamlet, Hamlet is sent to England, Ophelia goes mad and drowns, and Laertes plots with Claudius.|It is the falling action: the forces that will bring Hamlet's death gather against him.|It is the turning point: Hamlet first learns of the murder.|It is the exposition: it introduces Hamlet's grief.
      In Act 5 of Hamlet, a duel with a poisoned sword ends with Hamlet, Laertes, Gertrude and Claudius dead.|It is the catastrophe: the revenge is completed at the cost of nearly every life.|It is the rising action: Hamlet's plans are just beginning.|It is the turning point: after it, Hamlet can still be saved.
      In Act 2 of Julius Caesar, Brutus joins the conspiracy, and Calpurnia dreams of Caesar's statue running with blood.|It is the rising action: the plot gathers strength as the murder draws near.|It is the catastrophe: Caesar's murder is avenged.|It is the falling action: the conspirators flee Rome.
      In Act 4 of Julius Caesar, Brutus and Cassius quarrel in their tent, and Caesar's ghost appears to Brutus.|It is the falling action: the conspirators turn against each other as their defeat draws near.|It is the exposition: Caesar first returns to Rome.|It is the turning point: Caesar is killed in the Senate.
      In Act 5 of Julius Caesar, Cassius and Brutus die by their own hands at Philippi, and Antony calls Brutus "the noblest Roman of them all."|It is the catastrophe: the conspiracy ends in the conspirators' deaths.|It is the rising action: the conspiracy is just forming.|It is the exposition: Cassius first works on Brutus.
      `,
      (right) => [
        `${right}\n\n**Check.** Ask what is different in the play after this part than before it: the answer shows its place in the arc.`,
        `${right}\n\n**检验。** 问一问：这一部分之后，剧中有什么与之前不同？答案就显示了它在弧线中的位置。`,
      ],
      [
        ["*{wrong}* is the job of another part of the play's arc.", "*{wrong}* 是剧情弧线中另一部分的作用。"],
        ["*{wrong}* misreads what happens in this part.", "*{wrong}* 读错了这一部分发生的事。"],
      ],
    ),
    type(
      "which-act",
      ["Which Act", "在第几幕"],
      [
        "In Shakespeare's tragedies the acts keep their jobs: Act 1 sets out the conflict, Act 2 builds it, Act 3 turns it, Act 4 gathers the forces against the hero, and Act 5 ends it. So the meeting of the lovers is in Act 1, the killing that changes everything in Act 3, and the deaths in Act 5.\n\n> **Watch out.** A great murder is not always the turning point: Macbeth kills Duncan in Act 2, rising to the crown; his fall begins in Act 3.",
        "莎士比亚悲剧的各幕各有分工：第一幕交代冲突，第二幕推进，第三幕扭转，第四幕聚集对付主人公的力量，第五幕收束。所以恋人相遇在第一幕，改变一切的那次杀戮在第三幕，死亡在第五幕。\n\n> **注意。** 重大的谋杀不一定是转折点：麦克白在第二幕杀死邓肯，登上王位；他的衰落从第三幕开始。",
      ],
      ["Type the number of the act, 1 to 5, in which this happens.", "键入这件事发生在第几幕，1 到 5。"],
      actLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right) => [
        `${right}\n\n**Check.** Act ${right} is where this falls in the arc: ask what the event begins, turns or ends.`,
        `${right}\n\n**检验。** 这件事在弧线中落在第 ${right} 幕：问一问它开启、扭转还是结束了什么。`,
      ],
      (wrong, right) =>
        t(`Act ${wrong} is not where it happens; it falls in Act ${right}.`, `不是第 ${wrong} 幕；它发生在第 ${right} 幕。`),
    ),
  ],
});

/** standards9 are the topics of the reading standards of grades 9 and 10 that grade 9 lacked. */
export const standards9: readonly TopicDef[] = [transforms, wholePlay];
