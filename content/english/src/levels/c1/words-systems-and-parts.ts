// C1 words of systems and parts: the pieces things are made of and how they join, and the words for wholes, cycles
// and edges (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written
// here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const parts = vocabularyTopic({
  id: "c1-words-systems-and-parts-1",
  title: t("Systems and Parts, 1", "系统与部分（一）"),
  summary: t(
    "Parts and links: segment, subdivision, chunk and partition; node, pathway and loop; bundle and strand.",
    "部分与连接：段、细分、块和隔板；节点、通路和环；捆和缕。",
  ),
  intro: t(
    "Systems are made of parts. A **segment** is one of the parts something is divided into, a **subdivision** is a smaller part of a part, and a **chunk** is a thick piece. A **partition** divides a space. In a network, a **node** is where lines meet, a **pathway** is a route, and a **loop** comes back to its start. A **bundle** is things tied together, and a **strand** is one thin thread.",
    "系统由部分组成。**segment** 是被分成的一段，**subdivision** 是部分中更小的部分，**chunk** 是一大块。**partition** 把空间隔开。网络中，**node**（节点）是线相交的地方，**pathway** 是通路，**loop** 是回到起点的环。**bundle** 是捆在一起的东西，**strand** 是一缕细线。",
  ),
  prerequisites: ["c1-words-shapes-and-space-2"],
  words: [
    word(
      "segment segments",
      "one of the parts that something is divided into",
      "部分；段；瓣",
      "Peel the orange and pull it into {segments}.|nodes pathways | The news program has a short {segment} on sport.|node loop | Each {segment} of the line is 2 cm long.|node bundle",
      "subdivision chunk",
      "chunk",
    ),
    word(
      "subdivision subdivisions",
      "a smaller part of something that is already a part; dividing something into smaller parts",
      "细分；分支",
      "Each chapter has {subdivisions} called sections.|loops strands | A second is a {subdivision} of a minute.|node loop | The {subdivision} of the land into small farms took years.|bundle node",
      "segment partition",
    ),
    word(
      "partition partitions partitioned",
      "a thin wall or screen that divides a space; to divide something into parts",
      "隔板；隔断；分割",
      "A thin {partition} separates the two offices.|strand node | The country was {partitioned} into two states after the war.|bundled looped | Put a {partition} between the bike lane and the cars.|chunk strand",
      "segment subdivision",
    ),
    word(
      "node nodes",
      "a point where lines or parts of a network meet; a point on a stem where a leaf grows",
      "节点；（茎上的）节",
      "Each {node} in the network is a computer.|strand chunk | On the diagram, the lines meet at {nodes}.|bundles chunks | Leaves grow from the {nodes} on the stem.|bundles chunks",
      "pathway loop",
    ),
    word(
      "pathway pathways",
      "a path; a route or series of steps that leads somewhere",
      "小路；途径；通路",
      "A {pathway} leads through the garden to the pond.|node chunk | There are many {pathways} into a career in science.|nodes strands | Messages travel along nerve {pathways} to the brain.|chunks partitions",
      "node loop",
    ),
    word(
      "loop loops looped",
      "a shape like a ring that comes back to its start; something that repeats again and again",
      "环；圈；循环",
      "The path makes a {loop} around the lake and back to the parking lot.|node partition | The song plays on a {loop}, again and again.|segment bundle | Tie the rope in a {loop} and hang it on the hook.|segment chunk",
      "node segment",
    ),
    word(
      "bundle bundles bundled",
      "a number of things tied or wrapped together; to sell or give things together",
      "捆；包；捆绑",
      "She carried a {bundle} of sticks for the fire.|node loop | The phone comes {bundled} with a case and a charger.|partitioned looped | He found a {bundle} of old letters tied with string.|segment node",
      "strand chunk",
    ),
    word(
      "strand strands",
      "a single thin thread or hair; one of the parts of a story or plan",
      "缕；股；线索",
      "A {strand} of hair fell over her eyes.|node partition | The rope is made of three {strands} twisted together.|nodes partitions | The story has two {strands}: one in the past and one now.|nodes bundles",
      "bundle node",
    ),
    word(
      "chunk chunks",
      "a thick, solid piece of something; a large part",
      "大块；相当大的部分",
      "Cut the pineapple into {chunks}.|nodes loops | A big {chunk} of the day is spent at school.|node strand | Learn the poem in small {chunks}, a few lines at a time.|nodes partitions",
      "segment bundle",
      "segment",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *segment* is one part, a *subdivision* is a part of a part, and a *chunk* is a thick piece. A *partition* divides a space.",
        "*segment* 是一部分，*subdivision* 是部分中的部分，*chunk* 是一大块。*partition* 把空间隔开。",
      ),
      meaning: t(
        "A *node* is a meeting point, a *pathway* is a route, and a *loop* comes back to its start. A *bundle* is many things tied together, and a *strand* is one thin thread.",
        "*node* 是相交点，*pathway* 是通路，*loop* 回到起点。*bundle* 是许多东西捆在一起，*strand* 是一缕细线。",
      ),
      spell: t(
        "*Partition* ends in *-tion*; *bundle* ends in *-dle*; *subdivision* is *sub-* plus *division*.",
        "*partition* 以 *-tion* 结尾；*bundle* 以 *-dle* 结尾；*subdivision* 是 *sub-* 加 *division*。",
      ),
    },
    notes: `
      segment|an orange;a news program;a line 2 cm long|a segment is a part with clear edges; a chunk is a rough thick piece|segment 是分段；chunk 是大块|nodes/node=a node is a point where lines meet, not a part with length=node 是节点;pathways=pathways are routes, not pieces of fruit=pathway 是通路;loop=a loop is a ring shape, not a short part of a program=loop 是环;bundle=a bundle is things tied together, not a piece of a line=bundle 是捆|a short segment · line segment|*segment* is SEG · ment as a noun|名词 *segment* 读 SEG · ment
      subdivision|sections of a chapter;a second and a minute;land split into farms|a subdivision is a part of a part; a division is a first split|subdivision 是细分；division 是划分|loops=loops are rings, not named parts of a chapter=loop 是环;strands=strands are threads of a story, not named sections=strand 是线索;node=a node is a meeting point, not a part of a minute=node 是节点;loop=*a loop of a minute* isn't how we name a smaller part=loop 是环;bundle=a bundle is things tied together, not land split into farms=bundle 是捆|a subdivision of · further subdivisions|*subdivision* is *sub-*, below, plus *division*|*subdivision* 是 *sub-*（下）加 *division*
      partition|two offices;a country after a war;a bike lane|a partition divides a space; a door lets you through|partition 是隔断；door 是门|strand=a strand is a thin thread, not a wall or barrier=strand 是缕;node=a node is a point, not a wall between offices=node 是节点;bundled=bundled means tied or sold together, not split=bundle 是捆;looped=looped means made into a ring, not divided=loop 是环;chunk=a chunk is a thick piece, not a barrier between lanes=chunk 是大块|a thin partition · partitioned into|*partition* ends in *-tion*: par · TISH · un|*partition* 以 *-tion* 结尾
      node|computers in a network;lines on a diagram;leaves on a stem|a node is a point where lines meet; a link is the line between points|node 是节点；link 是连线|strand=a strand is one thread, not a point in a network=strand 是缕;chunk/chunks=a chunk is a thick piece, not a meeting point=chunk 是大块;bundles=bundles are things tied together, not points=bundle 是捆|a node in a network · meet at nodes|*node* rhymes with *code*|*node* 与 *code* 押韵
      pathway|a garden path;a career in science;nerves and the brain|a pathway is a route to somewhere; a barrier blocks the way|pathway 是通路；barrier 是障碍|node/nodes=a node is a point where lines meet, not a route=node 是节点;chunk/chunks=a chunk is a thick piece, not a route=chunk 是大块;strands=strands are threads, and you don't go along them into a career=strand 是缕;partitions=partitions are walls that block, not routes=partition 是隔断|a pathway to · nerve pathways|*pathway* is *path* plus *way*|*pathway* 是 *path* 加 *way*
      loop|around a lake;a song again and again;rope on a hook|a loop comes back to its start; a line goes from one end to another|loop 是环；line 是线|node=a node is a single point, not a round path=node 是节点;partition=a partition is a wall, not a round path=partition 是隔断;segment=a segment is one piece of something, not a shape that comes back to its start=segment 是部分;bundle=a bundle is things tied together, not a repeat=bundle 是捆;chunk=a chunk is a thick piece, not a ring=chunk 是大块|on a loop · in a loop|*loop* has double o|*loop* 有两个 o
      bundle|sticks for a fire;a phone with a case;old letters|a bundle is many things held together; a strand is one|bundle 是一捆；strand 是一缕|node=a node is a point, not a pile tied together=node 是节点;loop=a loop is a ring, not sticks held together=loop 是环;partitioned=partitioned means divided, not sold together=partition 是分割;looped=looped means made into a ring, not sold together=loop 是环;segment=a segment is one part, not letters tied together=segment 是部分|a bundle of · bundled with|*bundle* ends in *-dle*|*bundle* 以 *-dle* 结尾
      strand|hair over the eyes;a twisted rope;a story in two times|a strand is one thin thread; a bundle is many tied together|strand 是一缕；bundle 是一捆|node/nodes=a node is a meeting point, not a thread=node 是节点;partition/partitions=a partition is a wall, not a thin thread=partition 是隔断;bundles=bundles are tied groups, not parts of a story=bundle 是捆|a strand of hair · two strands|*strand* is one syllable|*strand* 只有一个音节
      chunk|pineapple pieces;a big part of the day;a poem bit by bit|a chunk is a thick rough piece; a slice is thin and flat|chunk 是大块；slice 是薄片|nodes/node=a node is a point where lines meet, not a piece=node 是节点;loops=loops are rings, not pieces of fruit=loop 是环;strand=a strand is a thin thread, not a large part of the day=strand 是缕;partitions=partitions are walls, not short parts of a poem=partition 是隔断|a big chunk of · in chunks|*chunk* rhymes with *trunk*|*chunk* 与 *trunk* 押韵
    `,
  },
});

const wholes = vocabularyTopic({
  id: "c1-words-systems-and-parts-2",
  title: t("Systems and Parts, 2", "系统与部分（二）"),
  summary: t(
    "Wholes, cycles and edges: composite, cyclic and periodic; layout, facet, fringe, closure, unity and coherence.",
    "整体、周期与边缘：合成的、循环的和周期性的；布局、方面、边缘、关闭、团结和连贯性。",
  ),
  intro: t(
    "Some words describe wholes. A **composite** thing is made of several parts. **Cyclic** events go round and come back, and **periodic** ones happen again at times. A **layout** is how things are arranged, a **facet** is one side of something, and the **fringe** is its outer edge. A **closure** shuts something or brings it to an end. **Unity** is being one, and **coherence** is fitting together clearly.",
    "有些词描述整体。**composite**（合成的）东西由几部分构成。**cyclic**（循环的）事情周而复始，**periodic**（周期性的）事情隔一段时间发生。**layout** 是布局，**facet** 是事物的一个方面，**fringe** 是外缘。**closure** 是关闭或了结。**unity** 是团结一体，**coherence** 是清楚连贯。",
  ),
  prerequisites: ["c1-words-systems-and-parts-1"],
  words: [
    word(
      "composite composites",
      "made of several different parts or materials",
      "合成的；复合的；合成物",
      "The police made a {composite} picture from what three people saw.|cyclic periodic | Modern tennis rackets are made of {composite} materials.|fringe cyclic | Nine is a {composite} number: it can be divided by 3.|periodic cyclic",
      "cyclic periodic",
    ),
    word(
      "cyclic cyclical",
      "happening in cycles, going round and coming back again",
      "循环的；周期的",
      "The seasons are {cyclic}: spring always comes back.|composite fringe | Fashion is {cyclic}: old styles come back again.|composite unity | Water moves in a {cyclic} process: rain, rivers, sea, clouds and rain again.|composite fringe",
      "composite fringe",
      "periodic",
    ),
    word(
      "periodic",
      "happening again from time to time, often at regular times",
      "定期的；周期性的",
      "The machine needs {periodic} checks, every six months.|composite fringe | The {periodic} table lists all the chemical elements.|fringe layout | There were {periodic} power cuts during the storm.|composite unity",
      "composite fringe",
      "cyclic",
    ),
    word(
      "layout layouts",
      "the way the parts of something are arranged",
      "布局；版面设计",
      "I like the {layout} of the new kitchen.|closure fringe | The {layout} of the page puts the photo at the top.|closure unity | Study the {layout} of the museum before your visit.|facet closure",
      "closure facet",
    ),
    word(
      "facet facets",
      "one part or side of something; one of the flat sides of a cut jewel",
      "方面；（宝石的）刻面",
      "Music is one {facet} of her life; sport is another.|closure layout | The diamond's {facets} catch the light.|closures layouts | We looked at every {facet} of the problem.|closure fringe",
      "fringe closure",
    ),
    word(
      "fringe fringes",
      "the outer edge of an area or group; a border of loose threads",
      "边缘；流苏；非主流",
      "Our house is on the {fringe} of the city, near the fields.|facet unity | The scarf has a {fringe} of threads at each end.|facet closure | The idea began on the {fringe} of science but is now widely accepted.|layout closure",
      "facet layout",
    ),
    word(
      "closure closures",
      "the shutting of something; a feeling that something sad has ended",
      "关闭；了结",
      "The road {closure} made us late for school.|layout unity | The {closure} of the factory cost many jobs.|layout facet | Finding out the truth gave the family a sense of {closure}.|layout fringe",
      "layout unity",
    ),
    word(
      "unity",
      "being joined together as one; agreement",
      "团结；统一；一致",
      "The team showed great {unity}: everyone worked together.|closure facet | The flag is a symbol of national {unity}.|closure fringe | After the war, the people longed for {unity} and peace.|fringe layout",
      "closure facet",
      "coherence",
    ),
    word(
      "coherence",
      "the quality of fitting together clearly and sensibly",
      "连贯性；条理性",
      "The essay lacks {coherence}: the ideas jump around.|closure fringe | Linking words give a text {coherence}.|facet fringe | The plan has no {coherence}; its parts don't fit together.|closure facet",
      "closure facet",
      "unity",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Composite* is made of parts; *cyclic* goes round again; *periodic* happens from time to time. A *layout* is an arrangement, a *facet* one side, and the *fringe* the outer edge.",
        "*composite* 由几部分构成；*cyclic* 周而复始；*periodic* 隔段时间发生。*layout* 是布局，*facet* 是一个方面，*fringe* 是外缘。",
      ),
      meaning: t(
        "A *closure* shuts something or ends it; *unity* is being one; *coherence* is ideas or parts fitting together clearly.",
        "*closure* 是关闭或了结；*unity* 是团结一体；*coherence* 是想法或部分清楚地连在一起。",
      ),
      spell: t(
        "*Cyclic* is also *cyclical*; *coherence* ends in *-ence*; *facet* has one c and one t.",
        "*cyclic* 也作 *cyclical*；*coherence* 以 *-ence* 结尾；*facet* 只有一个 c 和一个 t。",
      ),
    },
    notes: `
      composite|a picture from three people;tennis rackets;the number nine|composite is made of several parts; simple is made of one|composite 是合成的；simple 是单一的|cyclic=cyclic means going round in cycles, not made of parts=cyclic 是循环的;periodic=periodic means happening from time to time, not made from parts=periodic 是周期性的;fringe=*fringe materials* isn't the phrase for mixed ones=fringe 是边缘|composite materials · a composite number|*composite* is kum · POZ · it|*composite* 读 kum · POZ · it
      cyclic|the seasons;fashion;water and rain|cyclic goes round and comes back; linear goes one way|cyclic 是循环的；linear 是线性的|composite=composite means made of parts, not coming back=composite 是合成的;fringe=fringe means at the edge, not coming round again=fringe 是边缘;unity=unity is a noun for being one, so *fashion is unity* isn't the meaning=unity 是团结|a cyclic process · cyclic change|also *cyclical*: SY · klik or SIK · lik|也作 *cyclical*
      periodic|checks on a machine;a table of elements;power cuts|periodic happens from time to time; constant never stops|periodic 是周期性的；constant 是持续的|composite=composite means made of several parts, not happening now and then=composite 是合成的;fringe=fringe means at the edge, not at regular times=fringe 是边缘;layout=*the layout table* isn't the name of the list of elements=layout 是布局;unity=*unity power cuts* isn't English=unity 是团结|periodic checks · the periodic table|*periodic* comes from *period*|*periodic* 来自 *period*
      layout|a new kitchen;a photo on a page;a museum|a layout is how parts are arranged; a design is the whole plan and look|layout 是布局；design 是设计|closure=a closure is a shutting down, not how things are arranged=closure 是关闭;fringe=a fringe is an edge, not the arrangement of a kitchen=fringe 是边缘;unity=unity is being one, not where a photo goes=unity 是团结;facet=a facet is one side of something, not the arrangement of rooms=facet 是方面|the layout of · page layout|*layout* is one word, from *lay out*|*layout* 是一个词，来自 *lay out*
      facet|music in a life;a diamond;a problem|a facet is one side of something; the whole is all sides together|facet 是一个方面；whole 是整体|closure/closures=a closure is a shutting, not a part of a life or a jewel=closure 是关闭;layout/layouts=a layout is an arrangement, not one side of something=layout 是布局;fringe=a fringe is the outer edge, not one side you look at=fringe 是边缘|one facet of · every facet|*facet* is FAS · it, with one c and one t|*facet* 读 FAS · it
      fringe|the edge of a city;threads on a scarf;new ideas in science|the fringe is the outer edge; the center is the middle|fringe 是边缘；center 是中心|facet=a facet is one side or part, not the edge of a city or a scarf=facet 是方面;unity=unity is being one, not an edge=unity 是团结;closure=a closure is a shutting, not a row of threads=closure 是关闭;layout=*on the layout of science* isn't English=layout 是布局|on the fringe of · a fringe of|*fringe* ends in *-nge*: FRINJ|*fringe* 以 *-nge* 结尾
      closure|a road shut;a factory;a sad story ended|a closure shuts or ends something; an opening starts it|closure 是关闭；opening 是开放|layout=a layout is how things are arranged, not shutting something=layout 是布局;unity=unity is being together, not a road being shut=unity 是团结;facet=a facet is one side, and *the facet of the factory* doesn't cost jobs=facet 是方面;fringe=a fringe is an edge, not an ending that brings peace=fringe 是边缘|road closure · a sense of closure|*closure* comes from *close*: KLOH · zher|*closure* 来自 *close*
      unity|a team working together;a national flag;peace after war|unity is being one together; division is being split|unity 是团结；division 是分裂|closure=closure is an ending, not working together=closure 是了结;facet=a facet is one side, not everyone together=facet 是方面;fringe=a fringe is an edge, not a whole country together=fringe 是边缘;layout=a layout is an arrangement, not being one=layout 是布局|national unity · a show of unity|*unity* comes from Latin *unus*, one|*unity* 来自拉丁语 *unus*（一）
      coherence|an essay jumping around;linking words;a plan that fits|coherence is parts fitting together clearly; confusion is not making sense|coherence 是连贯性；confusion 是混乱|closure=closure is an ending, not ideas fitting together=closure 是了结;fringe=a fringe is an edge, not ideas that flow=fringe 是边缘;facet=a facet is one side, not how parts link=facet 是方面|lack coherence · give coherence|*coherence* ends in *-ence*: koh · HEER · uns|*coherence* 以 *-ence* 结尾
    `,
  },
});

/** topics are the word topics of systems and parts. */
export const topics: readonly TopicDef[] = [parts, wholes].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [parts, wholes].map((v) => v.batch);
