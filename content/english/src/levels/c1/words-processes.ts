// C1 words of processes: the names of the steps by which things are made, changed, sorted and copied, and the verbs
// that do them (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written
// here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const steps = vocabularyTopic({
  id: "c1-words-processes-1",
  title: t("Processes, 1", "过程（一）"),
  summary: t(
    "Names of steps: synthesis and formulation; simplification and elaboration; correction and adjustment; elimination, separation and exclusion; duplication and alignment.",
    "步骤的名称：综合和制定；简化和详述；改正和调整；消除、分离和排除；复制和对齐。",
  ),
  intro: t(
    "Processes have steps with names. **Synthesis** combines or makes, and **formulation** works something out with care. **Simplification** makes things plainer, and **elaboration** adds detail. A **correction** fixes a mistake, and an **adjustment** is a small change to fit. **Elimination** gets rid of something, **separation** splits things apart, and **exclusion** leaves something out. **Duplication** makes a copy, and **alignment** puts things in line.",
    "过程中的步骤各有名称。**synthesis** 是综合或合成，**formulation** 是仔细制定。**simplification** 使事情更简单，**elaboration** 增加细节。**correction** 改正错误，**adjustment** 是为适合而做的小调整。**elimination** 是去除，**separation** 是分开，**exclusion** 是排除在外。**duplication** 是复制，**alignment** 是排成一线。",
  ),
  prerequisites: ["c1-words-change-and-stability-2"],
  words: [
    word(
      "synthesis",
      "combining separate parts or ideas into a whole; making a substance by a chemical process",
      "综合；合成",
      "Plants use sunlight for the {synthesis} of sugar.|elimination exclusion | Her essay is a {synthesis} of ideas from five books.|separation exclusion | Speech {synthesis} lets a computer read text aloud.|elimination duplication",
      "separation formulation",
    ),
    word(
      "formulation",
      "working out a plan, rule or idea with care; the way something is worded or mixed",
      "制定；表述；配方",
      "The {formulation} of a new school rule took weeks of discussion.|separation duplication | The new {formulation} of the medicine is easier to swallow.|elimination alignment | Careful {formulation} of your question helps you get a clear answer.|exclusion duplication",
      "synthesis elaboration",
    ),
    word(
      "simplification simplifications",
      "making something simpler; a simpler version that leaves out details",
      "简化；简化的说法",
      "The map is a {simplification}: it shows only the main roads.|elaboration duplication | The {simplification} of the rules made the game easier to learn.|elaboration synthesis | A {simplification} of the story for young children leaves out the scary parts.|elaboration alignment",
      "elaboration correction",
    ),
    word(
      "elaboration",
      "adding more detail or explanation; making something with great care and detail",
      "详细阐述；精心制作",
      "Your answer needs more {elaboration}: give examples.|elimination simplification | The plan was clear and needed no {elaboration}.|duplication exclusion | The {elaboration} of the costume took weeks: every stitch was perfect.|simplification separation",
      "simplification formulation",
    ),
    word(
      "correction corrections",
      "a change that makes something right or true",
      "改正；更正",
      "The teacher marked each {correction} in red.|exclusion synthesis | Make every {correction} before you hand in the essay.|synthesis exclusion | The newspaper printed a {correction} the next day: the date was wrong.|duplication elaboration",
      "adjustment elaboration",
    ),
    word(
      "adjustment adjustments",
      "a small change that makes something fit or work better; getting used to something new",
      "调整；适应",
      "A small {adjustment} to the seat made the bike comfortable.|exclusion synthesis | Moving to a new country needs a period of {adjustment}.|elimination duplication | The mechanic made an {adjustment} to the brakes.|exclusion elimination",
      "correction elaboration",
    ),
    word(
      "elimination",
      "getting rid of something; being knocked out of a competition",
      "消除；淘汰",
      "The {elimination} of sugar from my diet helped my teeth.|synthesis alignment | Our team's {elimination} in the first round was a shock.|correction formulation | Solve the puzzle by {elimination}: cross out the wrong answers.|duplication synthesis",
      "exclusion separation",
    ),
    word(
      "separation",
      "keeping or moving things or people apart; the space between them",
      "分离；分开；间隔",
      "The {separation} of the twins at birth was sad.|synthesis alignment | Use a filter for the {separation} of sand from water.|synthesis duplication | The {separation} between the two seats is only 10 cm.|duplication correction",
      "exclusion elimination",
    ),
    word(
      "exclusion",
      "leaving someone or something out; not being let in",
      "排除；排斥",
      "The {exclusion} of girls from the team was unfair.|alignment synthesis | Being left out of games can cause feelings of {exclusion}.|duplication adjustment | The {exclusion} of red meat from the menu surprised the guests.|synthesis duplication",
      "elimination separation",
    ),
    word(
      "duplication",
      "copying something exactly; doing or having the same thing twice",
      "复制；重复",
      "Check the list for {duplication}: no name should be there twice.|separation correction | Working together avoids the {duplication} of effort.|elaboration correction | The {duplication} of keys is done at the hardware store.|separation elaboration",
      "synthesis separation",
    ),
    word(
      "alignment",
      "an arrangement in a straight line; agreement between plans or ideas",
      "对齐；成一直线；一致",
      "The wheels are out of {alignment}, so the car pulls to the left.|separation synthesis | Check the {alignment} of the text: is it straight on the left edge?|elimination exclusion | The planets are in {alignment} tonight, in a line across the sky.|separation duplication",
      "separation adjustment",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Synthesis* combines and *formulation* works something out. *Simplification* makes it plainer and *elaboration* adds detail. A *correction* fixes a mistake, and an *adjustment* makes something fit.",
        "*synthesis* 是综合，*formulation* 是制定。*simplification* 使之更简单，*elaboration* 增加细节。*correction* 改正错误，*adjustment* 使之适合。",
      ),
      meaning: t(
        "*Elimination* gets rid of something, *separation* splits things apart, and *exclusion* leaves them out. *Duplication* copies, and *alignment* puts things in a line.",
        "*elimination* 是去除，*separation* 是分开，*exclusion* 是排除在外。*duplication* 是复制，*alignment* 是排成一线。",
      ),
      spell: t(
        "*Separation* has an *a* after *sep-*; *synthesis* has a *y*; *alignment* keeps the silent *g* of *align*.",
        "*separation* 的 *sep-* 后是 *a*；*synthesis* 中是 *y*；*alignment* 保留 *align* 中不发音的 *g*。",
      ),
    },
    notes: `
      synthesis|plants and sugar;an essay from five books;a computer reading aloud|synthesis combines or makes; analysis takes apart|synthesis 是综合、合成；analysis 是分析|elimination=elimination is getting rid of something, not making or combining it=elimination 是消除;exclusion=exclusion is leaving something out, not combining or making=exclusion 是排除;separation=separation is splitting apart, not combining ideas=separation 是分离;duplication=duplication is copying, not making speech from text=duplication 是复制|a synthesis of · speech synthesis|*synthesis* has a *y*: SIN · thuh · sis|*synthesis* 中是 *y*
      formulation|a school rule;a medicine;a question|formulation works something out with care; a guess is quick|formulation 是制定；guess 是猜测|separation=separation is splitting apart, not creating a rule=separation 是分离;duplication=duplication is copying, not working out a rule or question=duplication 是复制;elimination=elimination is getting rid of something, not a new mixture=elimination 是消除;alignment=alignment is putting things in line, not a mixture=alignment 是对齐;exclusion=exclusion is leaving out, not wording a question with care=exclusion 是排除|the formulation of · a new formulation|*formulation* comes from *formulate*|*formulation* 来自 *formulate*
      simplification|a map;the rules of a game;a story for young children|simplification makes things plainer; elaboration adds detail|simplification 是简化；elaboration 是详述|elaboration=elaboration adds more detail, the opposite of making simpler=elaboration 是详述;duplication=duplication is a copy, not a simpler version=duplication 是复制;synthesis=synthesis is combining, not making easier=synthesis 是综合;alignment=alignment is putting in line, not a shorter version=alignment 是对齐|a simplification of · an oversimplification|*simplification* comes from *simplify*|*simplification* 来自 *simplify*
      elaboration|examples in an answer;a clear plan;a costume|elaboration adds detail; summary cuts it short|elaboration 是详述；summary 是概要|elimination=elimination is taking away, but examples add more=elimination 是消除;simplification=simplification makes things shorter and plainer, not more detailed=simplification 是简化;duplication=duplication is copying, not adding detail=duplication 是复制;exclusion=exclusion is leaving out, not explaining more=exclusion 是排除;separation=separation is splitting apart, not careful detail=separation 是分离|need elaboration · without elaboration|*elaboration* comes from *elaborate*|*elaboration* 来自 *elaborate*
      correction|red marks;an essay;a wrong date in a newspaper|a correction fixes a mistake; an error is the mistake itself|correction 是改正；error 是错误|exclusion=exclusion is leaving something out, not fixing a mistake=exclusion 是排除;synthesis=synthesis is combining things, not fixing mistakes=synthesis 是综合;duplication=duplication is a copy, not a fix of a wrong date=duplication 是复制;elaboration=elaboration adds detail, not fixing what was wrong=elaboration 是详述|make a correction · print a correction|*correction* comes from *correct*|*correction* 来自 *correct*
      adjustment|a bike seat;a new country;brakes|an adjustment is a small change to fit; a replacement is a new thing|adjustment 是调整；replacement 是替换|exclusion=exclusion is leaving out, not a small change to fit=exclusion 是排除;synthesis=synthesis is combining, not moving a seat=synthesis 是综合;elimination=elimination is getting rid of something, not getting used to something new or fixing brakes=elimination 是消除;duplication=duplication is copying, not getting used to a place=duplication 是复制|make an adjustment · a period of adjustment|*adjustment* has *dj*: uh · JUST · ment|*adjustment* 中有 *dj*
      elimination|sugar in a diet;a team in the first round;a puzzle|elimination gets rid of something; addition puts something in|elimination 是消除、淘汰；addition 是增加|synthesis=synthesis is making or combining, not removing or crossing out=synthesis 是综合;alignment=alignment is putting in line, not removing=alignment 是对齐;correction=a correction fixes a mistake, not losing a game=correction 是改正;formulation=formulation is working out a plan, not losing=formulation 是制定;duplication=duplication is copying, not crossing out=duplication 是复制|by elimination · the elimination of|*elimination* comes from *eliminate*|*elimination* 来自 *eliminate*
      separation|twins at birth;sand and water;two seats|separation keeps things apart; connection joins them|separation 是分离；connection 是连接|synthesis=synthesis is combining, the opposite of splitting apart=synthesis 是综合;alignment=alignment is lining up, not being kept apart=alignment 是对齐;duplication=duplication is copying, not splitting or a gap=duplication 是复制;correction=a correction fixes a mistake, not a gap between seats=correction 是改正|separation from · the separation between|*separation* has *a* after *sep-*: sep · uh · RAY · shun|*separation* 的 *sep-* 后是 *a*
      exclusion|girls and a team;left out of games;red meat on a menu|exclusion leaves something out; inclusion lets it in|exclusion 是排除；inclusion 是包容|alignment=alignment is lining things up, not leaving people out=alignment 是对齐;synthesis=synthesis is combining, not leaving out=synthesis 是综合;duplication=duplication is copying, not being left out=duplication 是复制;adjustment=adjustment is a small change to fit, not feeling left out=adjustment 是调整|the exclusion of · feelings of exclusion|*exclusion* comes from *exclude*|*exclusion* 来自 *exclude*
      duplication|a name twice;working together;keys at a store|duplication is having the same thing twice; variety is having different things|duplication 是重复；variety 是多样|separation=separation is splitting apart, not the same thing twice=separation 是分离;correction=a correction fixes a mistake, not something done twice=correction 是改正;elaboration=elaboration adds detail, not copying=elaboration 是详述|avoid duplication · duplication of keys|*duplication* comes from *duplicate*|*duplication* 来自 *duplicate*
      alignment|car wheels;text on the left edge;planets in a line|alignment is being in a straight line; a gap is space between things|alignment 是对齐；gap 是间隙|separation=separation is splitting apart, not lining up=separation 是分离;synthesis=synthesis is combining, not a straight line=synthesis 是综合;elimination=elimination is removing, not lining up text=elimination 是消除;exclusion=exclusion is leaving out, not straightness=exclusion 是排除;duplication=duplication is copying, not being in a line=duplication 是复制|out of alignment · in alignment|*alignment* keeps the silent *g*: uh · LINE · ment|*alignment* 的 *g* 不发音
    `,
  },
});

const doing = vocabularyTopic({
  id: "c1-words-processes-2",
  title: t("Processes, 2", "过程（二）"),
  summary: t(
    "Verbs of process: duplicate, reconstruct, retrieve and extract; encode and embed; align, interact and execute.",
    "过程的动词：复制、重建、取回和提取；编码和嵌入；对齐、互动和执行。",
  ),
  intro: t(
    "Verbs name what a process does. To **duplicate** is to copy, and to **reconstruct** is to build or work out again. To **retrieve** is to get something back, and to **extract** is to take it out. To **encode** is to put into a code, and to **embed** is to fix firmly inside. To **align** is to put in line, to **interact** is to act with others, and to **execute** is to carry out a plan or a program.",
    "动词说明过程做什么。**duplicate** 是复制，**reconstruct** 是重建或重现。**retrieve** 是取回，**extract** 是取出。**encode** 是编码，**embed** 是牢牢嵌入。**align** 是对齐，**interact** 是与他人互动，**execute** 是执行计划或程序。",
  ),
  prerequisites: ["c1-words-processes-1"],
  words: [
    word(
      "duplicate duplicates duplicated",
      "to make an exact copy of something; to do something again that was already done",
      "复制；重复",
      "Can you {duplicate} this key for me?|embed encode | Don't {duplicate} work that someone else has already done.|interact embed | The scientists {duplicated} the results in a second test.|interacted embedded",
      "reconstruct extract",
    ),
    word(
      "reconstruct reconstructs reconstructed",
      "to build something again; to work out how something happened from what is known",
      "重建；重现",
      "After the earthquake, they {reconstructed} the bridge.|executed embedded | Police tried to {reconstruct} what happened that night.|embed align | Scientists {reconstruct} dinosaurs from their bones.|encode interact",
      "duplicate retrieve",
    ),
    word(
      "retrieve retrieves retrieved",
      "to get something back; to find and bring back information",
      "取回；找回；检索",
      "The dog ran to {retrieve} the ball.|encode align | I {retrieved} my old photos from the computer.|interacted aligned | Divers {retrieved} the ring from the bottom of the lake.|encoded executed",
      "extract reconstruct",
    ),
    word(
      "extract extracts extracted",
      "to take or pull something out; to take the most useful part from something",
      "提取；拔出；摘录",
      "The dentist {extracted} a bad tooth.|aligned encoded | Oil is {extracted} from olives by pressing.|interacted embedded | Try to {extract} the main ideas from the article.|align embed",
      "retrieve duplicate",
    ),
    word(
      "encode encodes encoded",
      "to put information into a code or a form a machine can use",
      "编码；把……译成密码",
      "The program {encodes} the message so others can't read it.|interacts aligns | Genes {encode} the information that builds our bodies.|align interact | Music is {encoded} as numbers on a CD.|executed aligned",
      "embed extract",
    ),
    word(
      "embed embeds embedded",
      "to fix something firmly inside something else; to put a video or picture inside a page",
      "嵌入；把……牢牢插入",
      "A splinter was {embedded} in his finger.|aligned executed | You can {embed} a video in your web page.|interact align | Good habits become {embedded} in daily life.|executed interacted",
      "encode extract",
    ),
    word(
      "align aligns aligned",
      "to put things in a straight line; to make plans or ideas agree with each other",
      "对齐；使一致",
      "Line up the pictures and {align} their tops.|extract embed | The school {aligns} its lessons with the national standards.|encodes retrieves | The stars are {aligned} in a straight row.|extracted encoded",
      "embed interact",
    ),
    word(
      "interact interacts interacted",
      "to act with and affect each other; to talk and do things together",
      "互动；相互作用",
      "Children learn when they {interact} with others.|encode extract | Some medicines {interact} badly with each other.|embed encode | The teacher {interacts} with every student during the lesson.|encodes extracts",
      "align execute",
    ),
    word(
      "execute executes executed",
      "to carry out a plan, order or movement; to run a computer program",
      "执行；实施；完成（动作）",
      "The computer {executes} the program line by line.|aligns embeds | The team {executed} the plan perfectly.|embedded encoded | The dancer {executed} a perfect jump.|retrieved extracted",
      "interact align",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *duplicate* is to copy and to *reconstruct* is to build or work out again. To *retrieve* is to get back, and to *extract* is to take out.",
        "*duplicate* 是复制，*reconstruct* 是重建或重现。*retrieve* 是取回，*extract* 是取出。",
      ),
      meaning: t(
        "To *encode* puts into a code and to *embed* fixes inside. To *align* puts in line, to *interact* acts together (with *with*), and to *execute* carries out.",
        "*encode* 是编码，*embed* 是嵌入。*align* 是对齐，*interact* 是互动（后接 *with*），*execute* 是执行。",
      ),
      spell: t(
        "*Embedded* doubles the *d*; *retrieve* is *i* before *e*; *align* has a silent *g*.",
        "*embedded* 双写 *d*；*retrieve* 是 *i* 在 *e* 前；*align* 的 *g* 不发音。",
      ),
    },
    notes: `
      duplicate|a key;someone else's work;results in a second test|to duplicate is to copy exactly; to create is to make something new|duplicate 是复制；create 是创造|embed/embedded=to embed is to fix something firmly inside, not to copy=embed 是嵌入;encode=to encode is to put into a code, not to make a copy of a key=encode 是编码;interact/interacted=interact needs *with* and means acting together, not copying=interact 是互动|duplicate a key · duplicate the results|*duplicate* as a verb is DOO · plih · kayt|动词 *duplicate* 读 DOO · plih · kayt
      reconstruct|a bridge after an earthquake;a night's events;dinosaurs from bones|to reconstruct is to build or work out again; to destroy is to break down|reconstruct 是重建；destroy 是毁坏|executed=executed means carried out a plan, not built again=execute 是执行;embedded/embed=to embed is to fix inside, not to build or piece together again=embed 是嵌入;align=to align is to put in a line, not to work out what happened=align 是对齐;encode=to encode is to put into code, not to build again from bones=encode 是编码;interact=interact means act together, and you can't interact dinosaurs=interact 是互动|reconstruct events · reconstruct a bridge|*reconstruct* is *re-*, again, plus *construct*|*reconstruct* 是 *re-*（再）加 *construct*
      retrieve|a dog and a ball;old photos;a ring in a lake|to retrieve is to get back; to lose is to no longer have|retrieve 是取回；lose 是丢失|encode/encoded=to encode is to put into a code, not to bring back=encode 是编码;align/aligned=to align is to put in a line, not to fetch=align 是对齐;interacted=interacted takes *with* and means acting together, not getting back=interact 是互动;executed=executed means carried out, not brought up from the lake=execute 是执行|retrieve the ball · retrieve data|*retrieve* is *i* before *e*: rih · TREEV|*retrieve* 是 *i* 在 *e* 前
      extract|a dentist and a tooth;oil from olives;ideas from an article|to extract is to take out; to insert is to put in|extract 是取出；insert 是插入|aligned/align=to align is to put in a straight line, not to take out=align 是对齐;encoded=encoded means put into code, not pulled out=encode 是编码;interacted=interacted means acted together, not pressed out=interact 是互动;embedded/embed=to embed is to put firmly inside, the opposite of taking out=embed 是嵌入|extract a tooth · extract from|the verb *extract* is ik · STRAKT, the noun EK · strakt|动词读 ik · STRAKT，名词读 EK · strakt
      encode|a secret message;genes;music on a CD|to encode is to put into code; to decode is to read the code|encode 是编码；decode 是解码|interacts/interact=to interact is to act together, not to put into code=interact 是互动;aligns/align/aligned=to align is to put in a line, not to put into code=align 是对齐;executed=executed means carried out, not turned into numbers=execute 是执行|encode a message · encoded as|*encode* is *en-* plus *code*|*encode* 是 *en-* 加 *code*
      embed|a splinter;a video on a page;habits in daily life|to embed is to fix inside; to remove is to take out|embed 是嵌入；remove 是去除|aligned/align=to align is to put in a straight line, not fixed inside=align 是对齐;executed=executed means carried out, not stuck inside=execute 是执行;interact/interacted=interact means act together, not fixed inside=interact 是互动|embed a video · deeply embedded|*embedded* doubles the *d*|*embedded* 双写 *d*
      align|pictures in a row;lessons and standards;stars in a row|to align is to put in line or make agree; to scatter is to spread about|align 是对齐、使一致；scatter 是分散|extract/extracted=to extract is to take out, not to put in line=extract 是提取;embed=to embed is to fix inside, not to line up=embed 是嵌入;encodes/encoded=to encode is to put into code, not to make match or line up=encode 是编码;retrieves=retrieves means gets back, not makes lessons match=retrieve 是取回|align with · perfectly aligned|*align* has a silent *g*: uh · LINE|*align* 的 *g* 不发音
      interact|children with others;medicines;a teacher and students|to interact is to act with each other; to ignore is to pay no attention|interact 是互动；ignore 是忽视|encode/encodes=to encode is to put into code, not to act with people=encode 是编码;extract/extracts=to extract is to take out, not to act with others=extract 是提取;embed=to embed is to fix inside, not to react with something=embed 是嵌入|interact with · interact badly|*interact* is *inter-*, between, plus *act*|*interact* 是 *inter-*（之间）加 *act*
      execute|a computer program;a team's plan;a dancer's jump|to execute is to carry out; to plan is to decide what to do|execute 是执行；plan 是计划|aligns=aligns means puts in line, not runs a program=align 是对齐;embeds/embedded=embeds means fixes inside, not carries out=embed 是嵌入;encoded=encoded means put into code, not carried out=encode 是编码;retrieved=retrieved means got back, not performed=retrieve 是取回;extracted=extracted means taken out, not performed=extract 是提取|execute a plan · execute a program|*execute* is EK · sih · kyoot|*execute* 读 EK · sih · kyoot
    `,
  },
});

/** topics are the word topics of processes. */
export const topics: readonly TopicDef[] = [steps, doing].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [steps, doing].map((v) => v.batch);
