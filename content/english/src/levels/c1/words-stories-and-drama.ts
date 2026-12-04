// C1 words of stories and drama: how stories and plays are made, and the words for how they feel
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const making = vocabularyTopic({
  id: "c1-words-stories-and-drama-1",
  title: t("Stories and drama, 1", "故事与戏剧（一）"),
  summary: t(
    "How stories and plays are made: fictional and mythological; a flashback, a climactic scene and a prequel; a storyteller and a screenwriter; dramatize, reenact and backstage.",
    "故事和戏剧是怎样制作的：虚构的和神话的；闪回、高潮场景和前传；讲故事的人和编剧；改编成剧、重演和后台。",
  ),
  intro: t(
    "A **fictional** character is made up, and a **mythological** one comes from old myths. A **flashback** takes a story back in time, and the **climactic** scene is its most exciting moment. A **prequel** tells what happened before an earlier story. A **storyteller** tells tales aloud, and a **screenwriter** writes films. To **dramatize** a story is to turn it into a play or film, and to **reenact** an event is to act it out again. Actors wait **backstage**, behind the stage, until their turn.",
    "**fictional**（虚构的）人物是编出来的，**mythological**（神话的）人物来自古老的神话。**flashback**（闪回）让故事回到过去，**climactic**（高潮的）场景是故事最激动人心的时刻。**prequel**（前传）讲的是之前那个故事以前发生的事。**storyteller**（讲故事的人）口头讲述故事，**screenwriter**（编剧）写电影剧本。**dramatize**（改编成剧）是把故事改成戏剧或电影，**reenact**（重演）是把事件重新演一遍。演员在 **backstage**（后台）等着上场。",
  ),
  prerequisites: ["c1-words-art-and-design-2"],
  words: [
    word(
      "fictional",
      "made up, not real; happening only in a story",
      "虚构的；小说中的",
      "Sherlock Holmes is a {fictional} detective: he never really lived.|climactic mythological | The town in the novel is {fictional}, but it looks like a real place.|climactic backstage | All the characters in this film are {fictional}.|climactic backstage",
      "fiction factual",
    ),
    word(
      "flashback flashbacks",
      "a scene in a story that goes back to an earlier time; a sudden strong memory of the past",
      "闪回；（往事的）突然再现",
      "The film opens with a {flashback} to her childhood.|prequel storyteller | The storm comes back to him in sudden {flashbacks} at night.|prequels screenwriters | The story jumps from 2020 back to 1990 in a long {flashback}.|prequel storyteller",
      "prequel memory",
    ),
    word(
      "climactic",
      "forming the most exciting and important point of a story",
      "高潮的；顶点的",
      "The {climactic} battle near the end is the most exciting part of the film.|anticlimactic backstage | The music grows louder as the story reaches its {climactic} final scene.|anticlimactic backstage | In the {climactic} chapter, the hero finally faces the dragon.|anticlimactic backstage",
      "climatic climax",
    ),
    word(
      "mythological",
      "coming from or about myths, the old stories of gods and heroes",
      "神话的；神话中的",
      "Zeus is a {mythological} god of ancient Greece.|climactic satirical | The dragon and the phoenix are {mythological} creatures.|climactic satirical | Greek {mythological} stories tell of gods, heroes and monsters.|climactic backstage",
      "myth historical",
    ),
    word(
      "prequel prequels",
      "a book or film that tells what happened before an earlier story",
      "前传",
      "The {prequel} tells what happened before the first film.|flashback sequel | In the {prequel}, we see the wizard as a young boy.|sequel storyteller | Set years before the first book, the {prequel} explains how the war began.|sequel flashback",
      "sequel series",
    ),
    word(
      "storyteller storytellers storytelling",
      "a person who tells stories; the telling of stories",
      "讲故事的人；讲故事",
      "The old {storyteller} kept the children listening for hours.|flashback prequel | In the past, {storytellers} carried tales from village to village.|flashbacks prequels | Good {storytelling} keeps readers turning the pages.|backstage dramatize",
      "narrator writer",
    ),
    word(
      "dramatize dramatizes dramatized dramatizing dramatise dramatised",
      "to turn a story into a play or film; to make something seem more serious than it is",
      "改编成剧；夸大",
      "The film {dramatizes} the true story of a rescue at sea.|adorns engraves | The book was {dramatized} for television.|adorned engraved | Don't {dramatize}: it was only a small cut!|adorn engrave",
      "dramatic exaggerate",
    ),
    word(
      "reenact reenacts reenacted reenacting reenactment reenactments",
      "to act out a past event again",
      "重演；再现",
      "Every summer, the villagers {reenact} the famous battle in costume.|adorn sculpt | The children {reenacted} the story of the three bears.|adorned sculpted | The police asked him to {reenact} what he did that night.|adorn sculpt",
      "react repeat",
    ),
    word(
      "screenwriter screenwriters",
      "a person who writes the words and scenes of films and TV shows",
      "编剧；电影剧作家",
      "The {screenwriter} turned the long novel into a two-hour film.|puppeteer potter | {Screenwriters} write the words that actors say in films.|Puppeteers Potters | She worked as a {screenwriter} for a TV series.|puppeteer potter",
      "playwright director",
    ),
    word(
      "backstage",
      "behind the stage of a theater, where the actors and crew get ready",
      "在后台；后台的",
      "After the show, we went {backstage} to meet the actors.|fictional mythological | Actors wait {backstage} until it's their turn.|fictional climactic | The {backstage} crew change the scenery between acts.|fictional mythological",
      "offstage onstage",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Fictional* is made up and *mythological* comes from myths; a *flashback* goes back in time, the *climactic* scene is the high point, and a *prequel* comes before.",
        "*fictional* 是虚构的，*mythological* 来自神话；*flashback* 回到过去，*climactic* 场景是高潮，*prequel* 讲之前的事。",
      ),
      meaning: t(
        "A *storyteller* tells tales; a *screenwriter* writes films; to *dramatize* is to make a play of a story; to *reenact* is to act an event again; *backstage* is behind the stage.",
        "*storyteller* 讲故事；*screenwriter* 写电影；*dramatize* 是把故事改成剧；*reenact* 是把事件再演一遍；*backstage* 是舞台后面。",
      ),
      spell: t(
        "*Climactic* comes from *climax*, not *climate* (*climatic*); *dramatize* is *dramatise* in British English; *reenact* is also written *re-enact*.",
        "*climactic* 来自 *climax*，不是 *climate*（*climatic*）；*dramatize* 英式拼作 *dramatise*；*reenact* 也写作 *re-enact*。",
      ),
    },
    notes: `
      fictional|a detective who never lived;a town that looks real;characters in a film|fictional is made up; factual is true|fictional 是虚构的；factual 是真实的|climactic=a detective, a town or a cast isn't the most exciting moment of a story=climactic 是高潮的;mythological=Holmes doesn't come from the old myths of gods=mythological 是神话的;backstage=a town or a film's characters aren't behind a stage=backstage 是后台的|a fictional character · a fictional town|*fiction* gives *fictional*|*fiction* 派生 *fictional*
      flashback|a childhood at the start of a film;sudden memories at night;a jump back in time|a flashback goes back inside a story; a prequel is a whole new story set before|flashback 是闪回；prequel 是前传|prequel/prequels=a prequel is a separate film or book, not a scene inside one or a memory at night=prequel 是前传;storyteller=a person isn't a scene that opens a film or a jump in time=storyteller 是讲故事的人;screenwriters=writers don't come back to him at night=screenwriter 是编剧|a flashback to · told in flashbacks|*flash* + *back*|*flash* 加 *back*
      climactic|the most exciting battle;music growing louder;the hero facing the dragon|climactic is the high point; anticlimactic is a letdown|climactic 是高潮的；anticlimactic 是令人扫兴的|anticlimactic=a letdown isn't the most exciting part or the high point the music builds to=anticlimactic 是虎头蛇尾的;backstage=a battle, a final scene or a chapter doesn't happen behind the stage=backstage 是后台的|the climactic scene · a climactic moment|*climax* gives *climactic*, not *climatic*|*climax* 派生 *climactic*，不是 *climatic*
      mythological|Zeus;the dragon and the phoenix;gods, heroes and monsters|mythological comes from myths; historical really happened|mythological 是神话的；historical 是历史的|climactic=a god or a creature isn't the high point of a story, and *Greek climactic stories* isn't English=climactic 是高潮的;satirical=Zeus and the phoenix weren't made to mock people=satirical 是讽刺的;backstage=Greek stories of gods don't happen behind a stage=backstage 是后台的|mythological creatures · a mythological hero|*myth* gives *mythology* and *mythological*|*myth* 派生 *mythology* 和 *mythological*
      prequel|before the first film;the wizard as a boy;how the war began|a prequel tells what came before; a sequel tells what came after|prequel 是前传；sequel 是续集|flashback=a flashback is a scene inside a story, not a whole film or book that comes before=flashback 是闪回;sequel=a sequel tells what happens after, not before, the first story=sequel 是续集;storyteller=a person can't show the wizard as a young boy in a film=storyteller 是讲故事的人|a prequel to · the prequel trilogy|*pre-* means before, as in *sequel* with *pre-*|*pre-* 意为“之前”
      storyteller|children listening for hours;tales from village to village;turning the pages|a storyteller tells tales aloud; a narrator tells the story inside a book|storyteller 是讲故事的人；narrator 是叙述者|flashback/flashbacks=a scene can't keep children listening or carry tales between villages=flashback 是闪回;prequel/prequels=a book that comes before isn't a person carrying tales=prequel 是前传;backstage=*good backstage* doesn't keep readers turning pages=backstage 是后台;dramatize=*good dramatize* isn't English: dramatize is a verb=dramatize 是动词“改编成剧”|a gifted storyteller · the art of storytelling|*story* + *teller*|*story* 加 *teller*
      dramatize|a rescue at sea;a book for television;a small cut|dramatize is to make a play of or to exaggerate; dramatic is the adjective|dramatize 是改编成剧、夸大；dramatic 是形容词|adorns/adorned/adorn=decorating a story doesn't turn it into a film, and you can't decorate a small cut=adorn 是装饰;engraves/engraved/engrave=cutting into metal doesn't turn a book into a TV show=engrave 是雕刻|dramatize a story · dramatized for television|British *dramatise*|英式拼作 *dramatise*
      reenact|a famous battle in costume;the story of the three bears;what he did that night|reenact is to act out a past event; react is to answer something that happens|reenact 是重演；react 是作出反应|adorn/adorned=decorating a battle or a story doesn't act it out=adorn 是装饰;sculpt/sculpted=shaping stone or clay doesn't act out a battle or a night=sculpt 是雕塑|reenact a battle · a historical reenactment|*re-* + *enact*, also *re-enact*|*re-* 加 *enact*，也写作 *re-enact*
      screenwriter|a novel into a film;words actors say;a TV series|a screenwriter writes films; a playwright writes plays for the theater|screenwriter 是编剧；playwright 是剧作家|puppeteer/Puppeteers=a puppeteer moves puppets, not writes films=puppeteer 是木偶表演者;potter/Potters=a potter makes pots, not words for actors=potter 是陶工|a Hollywood screenwriter · work as a screenwriter|*screen* + *writer*|*screen* 加 *writer*
      backstage|meeting the actors after the show;waiting for a turn;the crew changing scenery|backstage is behind the stage; onstage is on it, in front of the audience|backstage 是后台；onstage 是在台上|fictional=you can't go to a made-up place to meet real actors, and a crew isn't made up=fictional 是虚构的;mythological=a theater crew and real actors don't come from myths=mythological 是神话的;climactic=actors don't wait in a high point of a story=climactic 是高潮的|go backstage · the backstage crew|*back* + *stage*|*back* 加 *stage*
    `,
  },
});

const feeling = vocabularyTopic({
  id: "c1-words-stories-and-drama-2",
  title: t("Stories and drama, 2", "故事与戏剧（二）"),
  summary: t(
    "How a story feels: riveting, engrossing and spellbound; haunting, heartbreaking, heartwarming and hilarious; melodramatic, satirical and tragic.",
    "故事给人的感受：引人入胜的、使人全神贯注的和着迷的；萦绕心头的、令人心碎的、温暖人心的和非常滑稽的；夸张做作的、讽刺的和悲剧性的。",
  ),
  intro: t(
    "A **riveting** match holds your attention, and an **engrossing** book takes all of it: you are **engrossed**. An audience held **spellbound** sits still, as if under a spell. **Haunting** music stays in your mind, a **heartbreaking** ending makes you very sad, and a **heartwarming** story makes you feel happy and kind. A **hilarious** joke is extremely funny. **Melodramatic** behavior shows feelings far too strongly. A **satirical** show makes fun of powerful people, and a **tragic** story ends in sadness and loss.",
    "**riveting**（引人入胜的）比赛牢牢抓住你的注意力，**engrossing**（使人全神贯注的）书让你完全沉浸其中：你 **engrossed**（全神贯注）。被吸引得 **spellbound**（着迷的）观众一动不动，像中了魔法。**haunting**（萦绕心头的）音乐留在脑海里，**heartbreaking**（令人心碎的）结局让人非常难过，**heartwarming**（温暖人心的）故事让人感到快乐和善意。**hilarious**（非常滑稽的）笑话特别好笑。**melodramatic**（夸张做作的）举止把感情表现得太过强烈。**satirical**（讽刺的）节目取笑有权势的人，**tragic**（悲剧性的）故事以悲伤和失去告终。",
  ),
  prerequisites: ["c1-words-stories-and-drama-1"],
  words: [
    word(
      "riveting",
      "so interesting or exciting that you cannot stop watching or reading",
      "引人入胜的；吸引人的",
      "The match was so {riveting} that nobody left their seat.|lackluster tedious | It's a {riveting} story; I read it in one night.|lackluster tedious | Her speech was {riveting} from start to finish.|lackluster tedious",
      "rivet thrilling",
    ),
    word(
      "engrossing engrossed",
      "taking all your attention; giving all your attention to something",
      "使人全神贯注的；全神贯注的",
      "I was so {engrossed} in the book that I missed my stop.|tragic satirical | He was {engrossed} in a game and didn't hear me.|tragic satirical | The documentary is {engrossing}: two hours went by in a flash.|tedious lackluster",
      "gross absorbing",
    ),
    word(
      "spellbound",
      "so interested that you cannot move or think of anything else, as if under a spell",
      "着迷的；入迷的",
      "The audience sat {spellbound}; no one moved or made a sound.|restless hilarious | The magician held the children {spellbound}.|restless hilarious | We listened {spellbound} to his stories of the sea.|restless hilarious",
      "spell bound",
    ),
    word(
      "haunting",
      "beautiful, sad or strange in a way that stays in your mind",
      "萦绕心头的；难以忘怀的",
      "The {haunting} music stayed in my head for days.|lackluster forgettable | The film ends with a {haunting} image of an empty house.|hilarious lackluster | Her voice has a sad, {haunting} beauty.|hilarious satirical",
      "haunted scary",
    ),
    word(
      "heartbreaking",
      "making you feel very sad",
      "令人心碎的；令人悲伤的",
      "It was {heartbreaking} to see the family lose their home in the flood.|hilarious heartwarming | The film's {heartbreaking} ending made everyone cry.|hilarious satirical | Losing the final by one point was {heartbreaking}.|hilarious heartwarming",
      "heartbroken heartwarming",
    ),
    word(
      "heartwarming",
      "making you feel happy because people are kind",
      "温暖人心的；令人感动的",
      "It's a {heartwarming} tale of a boy who saves a lost puppy.|heartbreaking tragic | The reunion of the old friends was {heartwarming} to watch.|heartbreaking tragic | The neighbors' kindness after the fire was truly {heartwarming}.|tragic satirical",
      "heartbreaking warm",
    ),
    word(
      "hilarious hilariously",
      "extremely funny",
      "非常滑稽的；极其好笑的",
      "The comedy was {hilarious}: we laughed until we cried.|tragic heartbreaking | He told a {hilarious} joke about a talking goat.|tragic haunting | The clown's tricks were {hilarious}.|tragic heartbreaking",
      "funny hilarity",
    ),
    word(
      "melodramatic",
      "showing feelings much more strongly than the situation needs",
      "夸张做作的；情节剧式的",
      "Stop being so {melodramatic}: you only lost a pencil!|riveting engrossing | The soap opera is full of {melodramatic} scenes of screaming and fainting.|heartwarming understated | His {melodramatic} sighs were meant to make us feel sorry for him.|understated riveting",
      "dramatic emotional",
    ),
    word(
      "satirical",
      "using humor to show the foolishness of people, especially powerful people",
      "讽刺的；讥讽的",
      "The show takes a {satirical} look at politics and makes fun of leaders.|heartwarming tragic | He draws {satirical} cartoons that mock the rich and powerful.|heartwarming tragic | The magazine is known for its {satirical} jokes about the news.|heartwarming tragic",
      "satire sarcastic",
    ),
    word(
      "tragic tragically",
      "very sad, especially because of death or loss; about a tragedy",
      "悲剧性的；悲惨的",
      "Romeo and Juliet has a {tragic} ending: both lovers die.|hilarious heartwarming | The village never forgot the {tragic} flood of 1950.|hilarious heartwarming | It is {tragic} that such a talented player had to stop so young.|hilarious satirical",
      "tragedy sad",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *riveting* match holds you, an *engrossing* book absorbs you, and a *spellbound* audience can't move; *haunting* music stays in your mind.",
        "*riveting* 的比赛抓住你，*engrossing* 的书让你沉浸，*spellbound* 的观众一动不动；*haunting* 的音乐萦绕心头。",
      ),
      meaning: t(
        "*Heartbreaking* makes you sad, *heartwarming* makes you glad, *hilarious* makes you laugh; *melodramatic* is too strong, *satirical* mocks, *tragic* ends in loss.",
        "*heartbreaking* 让你难过，*heartwarming* 让你高兴，*hilarious* 让你大笑；*melodramatic* 太夸张，*satirical* 讥讽，*tragic* 以失去告终。",
      ),
      spell: t(
        "*Hilarious* has one l and one r: hih · LAIR · ee · us; *engrossed* has a double s; *spellbound* is one word.",
        "*hilarious* 一个 l 一个 r：hih · LAIR · ee · us；*engrossed* 有两个 s；*spellbound* 是一个词。",
      ),
    },
    notes: `
      riveting|nobody leaving their seat;a story read in one night;a speech start to finish|riveting holds your attention; thrilling is exciting|riveting 是引人入胜的；thrilling 是惊险刺激的|lackluster=a dull match, story or speech doesn't keep people in their seats or reading all night=lackluster 是平淡无奇的;tedious=a boring speech doesn't hold people from start to finish=tedious 是乏味的|a riveting story · absolutely riveting|*rivet* means to fix with a metal pin|*rivet* 意为“铆住”
      engrossing|missing a stop;not hearing someone;two hours in a flash|engrossing takes all your attention; engrossed is how you feel|engrossing 是使人全神贯注的；engrossed 是全神贯注的|tragic=*so tragic in the book* isn't how you miss your stop=tragic 是悲剧性的;satirical=*satirical in a game* doesn't explain not hearing someone=satirical 是讽刺的;tedious=a boring film doesn't make two hours fly by=tedious 是乏味的;lackluster=a flat, dull film makes time drag, not fly=lackluster 是平淡无奇的|engrossed in · an engrossing read|*engrossed* has a double s|*engrossed* 有两个 s
      spellbound|an audience not moving;children and a magician;stories of the sea|spellbound is still and fascinated; restless can't keep still|spellbound 是着迷的；restless 是坐立不安的|restless=restless people move and fidget, the opposite of not moving at all=restless 是坐立不安的;hilarious=very funny describes a show, not how still and quiet an audience sits=hilarious 是非常滑稽的|sit spellbound · hold someone spellbound|*spell* + *bound*, as if tied by a spell|*spell* 加 *bound*，像被魔法捆住
      haunting|music for days;an empty house at the end;a sad beauty|haunting stays in your mind; haunted has ghosts|haunting 是萦绕心头的；haunted 是闹鬼的|lackluster=dull music doesn't stay in your head for days=lackluster 是平淡无奇的;forgettable=music you forget doesn't stay with you=forgettable 是容易被忘记的;hilarious=an empty house or a sad voice isn't very funny=hilarious 是非常滑稽的;satirical=a sad voice doesn't mock anyone=satirical 是讽刺的|a haunting melody · hauntingly beautiful|*haunt* gives *haunting*|*haunt* 派生 *haunting*
      heartbreaking|a family losing its home;an ending that made people cry;losing by one point|heartbreaking makes you sad; heartbroken is how you feel|heartbreaking 是令人心碎的；heartbroken 是心碎的|hilarious=losing a home or a final isn't funny=hilarious 是非常滑稽的;heartwarming=a loss doesn't warm your heart=heartwarming 是温暖人心的;satirical=an ending that makes people cry isn't mocking anyone=satirical 是讽刺的|a heartbreaking ending · heartbreaking news|*heart* + *breaking*|*heart* 加 *breaking*
      heartwarming|a boy saving a puppy;old friends meeting again;neighbors' kindness|heartwarming makes you glad; heartbreaking makes you sad|heartwarming 是温暖人心的；heartbreaking 是令人心碎的|heartbreaking=saving a puppy or friends meeting again is happy, not sad=heartbreaking 是令人心碎的;tragic=kindness and a reunion don't end in loss=tragic 是悲剧性的;satirical=the neighbors' kindness isn't making fun of anyone=satirical 是讽刺的|a heartwarming story · truly heartwarming|*heart* + *warming*|*heart* 加 *warming*
      hilarious|laughing until crying;a talking goat;a clown's tricks|hilarious is extremely funny; funny is less strong|hilarious 是非常滑稽的；funny 是好笑的|tragic=a comedy and a clown aren't about death or loss=tragic 是悲剧性的;heartbreaking=we laughed, so it didn't make us sad=heartbreaking 是令人心碎的;haunting=a joke about a talking goat isn't sad and strange=haunting 是萦绕心头的|absolutely hilarious · hilariously funny|*hilarious* has one l and one r|*hilarious* 一个 l 一个 r
      melodramatic|only a lost pencil;screaming and fainting;sighs for pity|melodramatic is far too strong; dramatic is striking|melodramatic 是夸张做作的；dramatic 是戏剧性的|riveting=*being so riveting* over a pencil isn't the complaint=riveting 是引人入胜的;engrossing=*being so engrossing* isn't how someone overreacts=engrossing 是使人全神贯注的;heartwarming=screaming and fainting don't warm your heart=heartwarming 是温暖人心的;understated=quiet, held-back feeling is the opposite of screaming and big sighs=understated 是含蓄的|a melodramatic scene · stop being melodramatic|*melo-* + *dramatic*|*melo-* 加 *dramatic*
      satirical|making fun of leaders;cartoons that mock;jokes about the news|satirical mocks with humor; sarcastic says the opposite to hurt|satirical 是讽刺的；sarcastic 是挖苦的|heartwarming=mocking leaders and the rich doesn't warm the heart=heartwarming 是温暖人心的;tragic=jokes and cartoons that mock aren't about loss=tragic 是悲剧性的|a satirical show · satirical cartoons|*satire* gives *satirical*|*satire* 派生 *satirical*
      tragic|lovers who both die;a flood never forgotten;a player who had to stop|tragic is very sad; tragedy is the noun|tragic 是悲剧性的；tragedy 是名词|hilarious=two lovers dying or a flood isn't funny=hilarious 是非常滑稽的;heartwarming=death and a flood don't make you feel glad=heartwarming 是温暖人心的;satirical=a player stopping young isn't mocking anyone=satirical 是讽刺的|a tragic ending · tragically young|*tragedy* gives *tragic*|*tragedy* 派生 *tragic*
    `,
  },
});

/** topics are the word topics of stories and drama. */
export const topics: readonly TopicDef[] = [making, feeling].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [making, feeling].map((v) => v.batch);
