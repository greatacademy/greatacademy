// C1 words of belief and the sacred: holy texts, the people who teach them and the respect they are given, and worship,
// life, death and remembering (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence
// is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const sacred = vocabularyTopic({
  id: "c1-words-belief-1",
  title: t("Belief and the sacred, 1", "信仰与神圣（一）"),
  summary: t(
    "Holy texts and teachers: scripture, a prophet, prophetic, salvation, sanctity, reverence, revere, an altar, a pastor and a preacher.",
    "圣典与传道者：经文、先知、预言性的、救赎、神圣、崇敬、尊崇、祭坛、牧师和传道者。",
  ),
  intro: t(
    "**Scripture** is the holy writing of a religion, such as the Bible, the Quran or the Torah. A **prophet** is believed to bring messages from God, and words that come true later are called **prophetic**. Many faiths speak of **salvation**, being saved. Something holy has **sanctity**, and people treat it with **reverence**: they **revere** it. In a place of worship there may be an **altar**, a holy table. A **pastor** leads a church community, and a **preacher** gives sermons.",
    "**scripture**（经文、圣典）是宗教的神圣典籍，如《圣经》《古兰经》或《托拉》。**prophet**（先知）被认为传达神的启示，后来应验的话被称为 **prophetic**（预言性的）。许多信仰都讲 **salvation**（救赎），即得救。神圣的事物具有 **sanctity**（神圣性），人们怀着 **reverence**（崇敬）对待它：他们 **revere**（尊崇）它。礼拜场所里可能有 **altar**（祭坛），即神圣的桌台。**pastor**（牧师）带领教会群体，**preacher**（传道者）讲道。",
  ),
  prerequisites: ["c1-words-groups-and-people-2", "b2-words-belief"],
  words: [
    word(
      "scripture scriptures",
      "the holy writings of a religion",
      "经文；圣典",
      "The Bible, the Quran and the Torah are works of {scripture}.|salvation sanctity | The priest read a passage of {scripture} aloud.|salvation sanctity | The monks spent years copying {scripture} by hand.|salvation sanctity",
      "salvation sanctity",
    ),
    word(
      "prophet prophets",
      "a person believed to bring messages from God; someone who says what will happen",
      "先知；预言者",
      "Moses is honored as a great {prophet} by Jews, Christians and Muslims.|pastor altar | People believed the {prophet} brought them messages from God.|pastor altar | Nobody listened to the {prophet} of doom who said the bridge would fall, but he was right.|pastor altar",
      "pastor altar",
    ),
    word(
      "prophetic",
      "correctly saying what will happen in the future",
      "预言性的；有先见之明的",
      "Her warning turned out to be {prophetic}: the river flooded that spring.|sacred ancient | The book's {prophetic} picture of the future came true fifty years later.|sacred ancient | His {prophetic} words about phones in every pocket seemed strange in 1980.|sacred ancient",
      "sacred ancient",
    ),
    word(
      "salvation",
      "being saved from harm, danger or, in religion, from sin",
      "救赎；拯救；救星",
      "Many religions teach that faith brings {salvation}.|scripture sanctity | For the tired climbers, the hut on the mountain was their {salvation}.|scripture sanctity | The new factory was the {salvation} of the town, bringing hundreds of jobs.|scripture sanctity",
      "scripture sanctity",
    ),
    word(
      "sanctity",
      "the quality of being holy or too important to be harmed",
      "神圣；不可侵犯",
      "Doctors believe in the {sanctity} of human life.|scripture preacher | The {sanctity} of the temple means visitors must speak quietly.|scripture preacher | Lawyers respect the {sanctity} of a client's private letters.|scripture preacher",
      "scripture preacher",
    ),
    word(
      "reverence",
      "deep respect, often mixed with wonder",
      "崇敬；敬畏",
      "The pilgrims bowed their heads in {reverence}.|salvation scripture | She spoke of her old teacher with deep {reverence}.|salvation scripture | In many cultures, older people are treated with {reverence}.|salvation scripture",
      "salvation scripture",
    ),
    word(
      "revere reveres revered revering",
      "to respect and admire someone or something very deeply",
      "尊崇；崇敬",
      "Gandhi is {revered} in India as the father of the nation.|ignored forgotten | The old poet was {revered} by younger writers, who copied his style and praised him.|ignored forgotten | Many people {revere} nature and treat forests as sacred.|ignore forget",
      "ignore forget",
    ),
    word(
      "altar altars",
      "a holy table in a place of worship, used in ceremonies",
      "祭坛；圣坛",
      "Candles and flowers were placed on the {altar}.|hymn sermon | The bride and groom stood before the {altar} of the church.|hymn sermon | In ancient Greece, gifts to the gods were left on a stone {altar}.|hymn sermon",
      "hymn sermon",
    ),
    word(
      "pastor pastors",
      "a Christian minister who leads a church community",
      "牧师",
      "The {pastor} of the local church visits sick people at home.|prophet altar | Every Sunday the {pastor} leads the service.|prophet altar | She trained for years before she became the church's {pastor}.|prophet altar",
      "prophet altar",
    ),
    word(
      "preacher preachers",
      "a person who gives religious talks, often in many places",
      "传道者；布道者",
      "The {preacher} spoke to a crowd of hundreds in the square.|altar scripture | Her grandfather was a traveling {preacher} who gave sermons in many towns.|altar scripture | The {preacher}'s words moved many listeners to tears.|altar scripture",
      "altar scripture",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Scripture* is holy writing, an *altar* a holy table; a *pastor* leads a church, a *preacher* gives sermons, and a *prophet* brings messages from God.",
        "*scripture* 是神圣典籍，*altar* 是神圣的桌台；*pastor* 带领教会，*preacher* 讲道，*prophet* 传达神的启示。",
      ),
      meaning: t(
        "*Prophetic* words come true later; *salvation* is being saved; *sanctity* is holiness; *reverence* is deep respect, and to *revere* is to feel it.",
        "*prophetic* 的话后来应验；*salvation* 是得救；*sanctity* 是神圣；*reverence* 是深深的敬意，*revere* 是怀有这种敬意。",
      ),
      spell: t(
        "*Altar* ends *-ar*, unlike *alter*, to change; *prophet* sounds like *profit* but has *ph*; *revere* ends with an e.",
        "*altar* 以 *-ar* 结尾，不同于意为改变的 *alter*；*prophet* 和 *profit* 同音，但用 *ph*；*revere* 以 e 结尾。",
      ),
    },
    notes: `
      scripture|the Bible, the Quran and the Torah;a passage read aloud;monks copying by hand|scripture is holy writing; literature is writing of any kind|scripture 是经文；literature 是文学|salvation=salvation is being saved, not holy writings that can be read=salvation 是救赎;sanctity=sanctity is the holiness of something, not a text=sanctity 是神圣|a passage of scripture · holy scriptures|*scripture* comes from Latin *scribere*, to write|*scripture* 源于拉丁语 *scribere*，意为写
      prophet|Moses and three faiths;messages from God;a warning about a bridge|a prophet is believed to speak for God; a priest leads worship|prophet 是先知；priest 是神父、祭司|pastor=a pastor leads a church community, not someone believed to carry God's messages or to warn of the future=pastor 是牧师;altar=an altar is a holy table, not a person=altar 是祭坛|a prophet of doom · the prophets|*prophet* sounds like *profit*, but with *ph*|*prophet* 与 *profit* 同音，但用 *ph*
      prophetic|a river that flooded;a picture of the future;phones in every pocket|prophetic means foretelling truly; pessimistic means expecting the worst|prophetic 是预言性的；pessimistic 是悲观的|sacred=sacred means holy, not foretelling what happens later=sacred 是神圣的;ancient=ancient means very old, not correctly saying what will happen=ancient 是古老的|prove prophetic · prophetic words|*prophet* + *-ic*|*prophet* 加 *-ic*
      salvation|faith;a hut for tired climbers;a factory that saved a town|salvation is being saved; a reward is something given for good work|salvation 是救赎、救星；reward 是奖赏|scripture=scripture is holy writing, not being saved from harm=scripture 是经文;sanctity=sanctity is holiness or great importance, not rescue from trouble=sanctity 是神圣|the salvation of · bring salvation|*save* is related: *salv-* means safe|*salv-* 意为安全，与 *save* 同源
      sanctity|human life;quiet in a temple;a client's letters|sanctity is holiness that must not be harmed; a sanctuary is a safe place|sanctity 是神圣不可侵犯；sanctuary 是避难所|scripture=scripture is the holy writing of a religion, not the special holiness something has=scripture 是经文;preacher=a preacher is a person who gives sermons, not a quality of life or a place=preacher 是传道者|the sanctity of life · the sanctity of marriage|*sanct-* means holy, as in *saint*|*sanct-* 意为神圣，与 *saint* 同源
      reverence|pilgrims bowing;an old teacher;older people|reverence is deep respect with wonder; politeness is good manners|reverence 是崇敬；politeness 是礼貌|salvation=salvation is being saved, not the deep respect people show=salvation 是救赎;scripture=scripture is holy writing, not a feeling of respect=scripture 是经文|with reverence · deep reverence for|*revere* drops its e before *-ence*|*revere* 去 e 加 *-ence*
      revere|Gandhi in India;a poet younger writers copied;forests as sacred|to revere is to respect deeply; to admire is to think well of|revere 是尊崇；admire 是钦佩|ignore/ignored=to ignore is to pay no attention, the opposite of deep respect=ignore 是忽视;forget/forgotten=to forget is to stop remembering, while these people are honored=forget 是忘记|be revered as · revere nature|*revere* is rih · VEER|*revere* 读 rih · VEER
      altar|candles and flowers;a bride and groom;gifts to Greek gods|an altar is a holy table; a shrine is a holy place|altar 是祭坛；shrine 是圣地|hymn=a hymn is a song of praise, and you can't place things on a song=hymn 是赞美诗;sermon=a sermon is a talk, not a table in a place of worship=sermon 是布道|before the altar · a stone altar|*altar* ends *-ar*; *alter* means to change|*altar* 以 *-ar* 结尾；*alter* 意为改变
      pastor|visits to sick people;the Sunday service;years of training|a pastor leads a church community; a preacher gives sermons, often in many places|pastor 是牧师；preacher 是传道者|prophet=a prophet is believed to bring messages from God, not someone who leads a local church every week=prophet 是先知;altar=an altar is a holy table, not a person who leads a service=altar 是祭坛|the church's pastor · a pastor of|*pastor* is Latin for shepherd|*pastor* 在拉丁语中意为牧人
      preacher|a crowd in a square;sermons in many towns;listeners moved to tears|a preacher gives sermons; a teacher gives lessons|preacher 是传道者；teacher 是老师|altar=an altar is a table for worship and can't speak to a crowd=altar 是祭坛;scripture=scripture is the written text, not a person who travels and gives sermons=scripture 是经文|a traveling preacher · a preacher's words|*preach* + *-er*|*preach* 加 *-er*
    `,
  },
});

const lifeAndDeath = vocabularyTopic({
  id: "c1-words-belief-2",
  title: t("Belief and the sacred, 2", "信仰与神圣（二）"),
  summary: t(
    "Worship, life and death: a sermon, a hymn, a synagogue, supernatural, immortality, mortal, righteousness, a burial, a cemetery and a gravestone.",
    "礼拜、生与死：布道、赞美诗、犹太教堂、超自然的、永生、终有一死的、正义、葬礼、墓地和墓碑。",
  ),
  intro: t(
    "In a service, people may hear a **sermon**, a talk about faith, and sing a **hymn**, a song of praise; Jewish people worship in a **synagogue**. Faiths speak of what lies beyond nature, the **supernatural**, and of **immortality**, living forever, while every human is **mortal** and will one day die. **Righteousness** is living a morally good life. When someone dies there is a **burial**; the dead rest in a **cemetery**, and a **gravestone** shows their name.",
    "礼拜时，人们会听 **sermon**（布道），即关于信仰的讲话，唱 **hymn**（赞美诗）；犹太人在 **synagogue**（犹太教堂）礼拜。各种信仰讲到超越自然的 **supernatural**（超自然的）事物和 **immortality**（永生），而每个人都是 **mortal**（终有一死的）。**righteousness**（正义、正直）是过道德良善的生活。有人去世时会举行 **burial**（葬礼、埋葬）；逝者安息在 **cemetery**（墓地），**gravestone**（墓碑）上刻着他们的名字。",
  ),
  prerequisites: ["c1-words-belief-1"],
  words: [
    word(
      "sermon sermons",
      "a talk about faith or morals given during a religious service; a long talk telling someone how to behave",
      "布道；说教",
      "The priest's {sermon} on Sunday was about forgiveness.|cemetery burial | The rabbi gave a {sermon} explaining the week's reading from the Torah.|cemetery burial | Don't give me a {sermon} about eating vegetables!|cemetery burial",
      "cemetery burial",
    ),
    word(
      "hymn hymns",
      "a song of praise sung in a religious service",
      "赞美诗；圣歌",
      "The choir sang a {hymn} at the start of the service.|sermon gravestone | Everyone stood up to sing the last {hymn}.|sermon gravestone | The song became a {hymn} to freedom, sung at every protest.|sermon gravestone",
      "sermon gravestone",
    ),
    word(
      "synagogue synagogues",
      "a building where Jewish people meet to pray and study",
      "犹太教堂；犹太会堂",
      "Jewish families go to the {synagogue} on the Sabbath to pray.|cemetery hymn | The rabbi leads prayers at the {synagogue}.|cemetery hymn | The new {synagogue} has a school where children learn Hebrew.|cemetery hymn",
      "cemetery hymn",
    ),
    word(
      "supernatural",
      "beyond the laws of nature and impossible to explain by science",
      "超自然的",
      "Ghosts and magic are {supernatural}: science cannot explain them.|mortal natural | The story is full of {supernatural} creatures such as dragons and spirits.|mortal natural | Some people believe the old house has {supernatural} powers.|mortal natural",
      "mortal natural",
    ),
    word(
      "immortality",
      "living or being remembered forever",
      "永生；不朽",
      "In the myth, the hero drank a potion that gave him {immortality}.|burial righteousness | Many religions promise a kind of {immortality}, a life after death.|burial righteousness | The poet hoped his poems would bring him {immortality}: people would remember him forever.|burial righteousness",
      "burial righteousness",
    ),
    word(
      "mortal mortals",
      "certain to die one day; an ordinary human being",
      "终有一死的；凡人",
      "All humans are {mortal}: no one lives forever.|supernatural righteous | The gods were immortal, but the heroes were {mortal} and could die.|supernatural righteous | We are only {mortal}, so we all make mistakes sometimes.|supernatural righteous",
      "supernatural righteous",
    ),
    word(
      "righteousness",
      "being morally right and good",
      "正义；正直",
      "The judge was known for her {righteousness}: she always did what was morally right.|immortality burial | Many faiths teach {righteousness}, living a good and honest life.|immortality burial | He spoke with great {righteousness}, sure that he was in the right.|immortality burial",
      "immortality burial",
    ),
    word(
      "burial burials",
      "putting a dead body in the ground, or the ceremony when this happens",
      "埋葬；葬礼",
      "The {burial} took place in the village churchyard.|cemetery sermon | Ancient Egyptians prepared their kings for {burial} in the pyramids.|cemetery sermon | The family chose a {burial} at sea for the old sailor.|cemetery sermon",
      "cemetery sermon",
    ),
    word(
      "cemetery cemeteries",
      "a place where dead people are buried",
      "墓地；公墓",
      "Her grandparents are buried in the {cemetery} on the hill.|burial hymn | Rows of white stones fill the {cemetery}.|burial hymn | Every spring, families visit the {cemetery} to clean their ancestors' graves.|burial hymn",
      "burial hymn",
    ),
    word(
      "gravestone gravestones",
      "a stone on a grave showing the name of the person buried there",
      "墓碑",
      "The {gravestone} shows his name and the years he lived.|synagogue sermon | Old {gravestones} in the churchyard are covered in moss.|synagogues sermons | They put fresh flowers in front of the {gravestone}.|synagogue sermon",
      "synagogue sermon",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *sermon* is spoken and a *hymn* is sung; a *burial* is the act, a *cemetery* the place, and a *gravestone* the stone with a name.",
        "*sermon* 是讲的，*hymn* 是唱的；*burial* 是行为，*cemetery* 是地点，*gravestone* 是刻着名字的石碑。",
      ),
      meaning: t(
        "*Mortal* means sure to die and *immortality* is living forever; *supernatural* is beyond nature; *righteousness* is being morally good.",
        "*mortal* 是终有一死的，*immortality* 是永生；*supernatural* 是超自然的；*righteousness* 是道德上的正直。",
      ),
      spell: t(
        "*Hymn* has a silent n; *cemetery* has three e's; *synagogue* ends *-gogue*; *righteousness* keeps the *gh* of *right*.",
        "*hymn* 中的 n 不发音；*cemetery* 有三个 e；*synagogue* 以 *-gogue* 结尾；*righteousness* 保留 *right* 的 *gh*。",
      ),
    },
    notes: `
      sermon|forgiveness on Sunday;a reading from the Torah;eating vegetables|a sermon is a talk about faith; a lecture is a talk to teach|sermon 是布道；lecture 是讲座|cemetery=a cemetery is a place where the dead are buried, not a talk=cemetery 是墓地;burial=a burial is putting a body in the ground, not a speech about faith=burial 是葬礼|give a sermon · a sermon on|*sermon* ends *-on*|*sermon* 以 *-on* 结尾
      hymn|a choir at the start of a service;standing to sing;a song for freedom|a hymn is a religious song of praise; an anthem is a song for a country or a group|hymn 是赞美诗；anthem 是颂歌、国歌|sermon=a sermon is spoken, not sung=sermon 是布道;gravestone=a gravestone is a stone over a grave, not something you sing=gravestone 是墓碑|sing a hymn · a hymn to|*hymn* has a silent n, said like *him*|*hymn* 中的 n 不发音，读音同 *him*
      synagogue|families on the Sabbath;a rabbi's prayers;children learning Hebrew|a synagogue is a Jewish place of worship; a mosque is a Muslim one|synagogue 是犹太教堂；mosque 是清真寺|cemetery=a cemetery is where the dead are buried, not where people meet to pray=cemetery 是墓地;hymn=a hymn is a song, not a building=hymn 是赞美诗|go to the synagogue · a synagogue school|*synagogue* ends *-gogue*: SIN · uh · gog|*synagogue* 以 *-gogue* 结尾
      supernatural|ghosts and magic;dragons and spirits;an old house with powers|supernatural is beyond nature; unnatural is against what is normal|supernatural 是超自然的；unnatural 是不自然的|mortal=mortal means sure to die, not beyond the laws of nature=mortal 是终有一死的;natural=natural means following the laws of nature, the opposite=natural 是自然的|supernatural powers · the supernatural|*super-* + *natural*: above nature|*super-* 加 *natural*，意为超越自然
      immortality|a potion in a myth;life after death;poems remembered forever|immortality is living forever; longevity is living a long time|immortality 是永生；longevity 是长寿|burial=a burial is putting someone in the ground after death, not living forever=burial 是埋葬;righteousness=righteousness is being morally good, not never dying=righteousness 是正义|the gift of immortality · win immortality|*im-* + *mortal* + *-ity*: double m|*im-* 加 *mortal* 加 *-ity*，有两个 m
      mortal|no one lives forever;gods and heroes;making mistakes|mortal means sure to die; immortal means living forever|mortal 是终有一死的；immortal 是不朽的|supernatural=supernatural means beyond nature, the opposite of a being that dies=supernatural 是超自然的;righteous=righteous means morally right, which has nothing to do with dying=righteous 是正直的|mere mortals · only mortal|*mortal* comes from Latin *mors*, death|*mortal* 源于拉丁语 *mors*，意为死亡
      righteousness|a judge who did right;a good and honest life;sure he was in the right|righteousness is being morally right; self-righteousness is being too sure of it|righteousness 是正义；self-righteousness 是自以为是|immortality=immortality is living forever, not being morally good=immortality 是永生;burial=a burial is putting the dead in the ground, not a way of living=burial 是埋葬|a sense of righteousness · the path of righteousness|*righteous* is RY · chus: the t sounds like ch|*righteous* 读 RY · chus，t 读作 ch
      burial|a village churchyard;Egyptian kings and pyramids;an old sailor at sea|a burial is putting the dead in the ground; a funeral is the whole ceremony|burial 是埋葬；funeral 是葬礼仪式|cemetery=a cemetery is a place, not the act of putting the dead to rest=cemetery 是墓地;sermon=a sermon is a talk in a service, not putting a body to rest=sermon 是布道|a burial site · burial at sea|*bury* changes y to i before *-al*|*bury* 变 y 为 i 加 *-al*
      cemetery|grandparents on a hill;rows of white stones;graves cleaned in spring|a cemetery is a burial ground; a churchyard is one beside a church|cemetery 是公墓；churchyard 是教堂墓地|burial=a burial is the act of putting the dead in the ground, not the place with rows of graves=burial 是埋葬;hymn=a hymn is a song of praise, not a place=hymn 是赞美诗|buried in a cemetery · a war cemetery|*cemetery* has three e's: SEM · uh · ter · ee|*cemetery* 有三个 e
      gravestone|a name and years;moss in a churchyard;fresh flowers|a gravestone marks a grave; a monument remembers an event or a person|gravestone 是墓碑；monument 是纪念碑|synagogue/synagogues=a synagogue is a building where Jewish people pray, not a stone that marks a grave=synagogue 是犹太教堂;sermon/sermons=a sermon is a talk, and no names are cut into it in a churchyard=sermon 是布道|an old gravestone · words on a gravestone|*grave* + *stone*, one word|*grave* 加 *stone*，写成一个词
    `,
  },
});

/** topics are the word topics of belief and the sacred. */
export const topics: readonly TopicDef[] = [sacred, lifeAndDeath].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [sacred, lifeAndDeath].map((v) => v.batch);
