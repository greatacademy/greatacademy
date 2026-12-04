// C1 words of order and sequence: what comes before and after, how things start and finish, and how long they last
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const order = vocabularyTopic({
  id: "c1-words-order-and-sequence-1",
  title: t("Order and Sequence, 1", "顺序与先后（一）"),
  summary: t(
    "Before, after and in between: predecessor, initiation, culmination, completion and interruption; successive and forthcoming; thereafter, onwards and beforehand.",
    "之前、之后与其间：前任、开始、顶点、完成和中断；连续的和即将到来的；此后、从……起和事先。",
  ),
  intro: t(
    "Events come in order. A **predecessor** came before. The **initiation** of a plan is its start, its **culmination** is its highest point, and its **completion** is its end. An **interruption** stops it for a while. **Successive** days follow one another, and a **forthcoming** event is coming soon. **Thereafter** means after that, **onwards** means from then on, and **beforehand** means earlier.",
    "事情按顺序发生。**predecessor**（前任、前身）在之前出现。计划的 **initiation**（开始）是起点，**culmination**（顶点）是最高点，**completion**（完成）是终点。**interruption**（中断）让它暂停一会儿。**successive**（连续的）日子一天接一天，**forthcoming**（即将到来的）活动很快就到。**thereafter** 意为此后，**onwards** 意为从那时起，**beforehand** 意为事先。",
  ),
  prerequisites: ["c1-words-degree-and-weight-2", "b2-words-before-and-after"],
  words: [
    word(
      "predecessor predecessors",
      "a person who had a job before someone else, or a thing that came before another",
      "前任；前身",
      "The new head teacher is friendlier than her {predecessor}.|culmination initiation | This phone is much faster than its {predecessor}.|interruption completion | Our {predecessors} built this library a hundred years ago.|interruptions culminations",
      "culmination initiation",
    ),
    word(
      "culmination",
      "the final and highest point of a long process or effort",
      "顶点；最终成果",
      "The concert was the {culmination} of a year of practice.|interruption predecessor | Winning the prize was the {culmination} of her long career.|interruption predecessor | The science fair is the {culmination} of the whole project.|predecessor interruption",
      "interruption predecessor",
    ),
    word(
      "initiation",
      "the start of something; a ceremony that makes someone a member of a group",
      "开始；启动；入会仪式",
      "The {initiation} ceremony welcomed new members to the club.|interruption predecessor | Since the {initiation} of the program, more students walk to school.|culmination predecessor | A doctor must approve the {initiation} of treatment.|predecessor culmination",
      "predecessor culmination",
    ),
    word(
      "completion",
      "the act of finishing something; the state of being finished",
      "完成；结束",
      "The bridge is near {completion}; it will open next month.|initiation predecessor | You get a certificate on {completion} of the course.|interruption predecessor | On {completion}, hand your paper to the teacher.|predecessor interruption",
      "initiation predecessor",
    ),
    word(
      "interruption interruptions",
      "something that stops an activity or a person speaking for a short time",
      "中断；打扰",
      "I worked for an hour without {interruption}.|culmination predecessor | The power cut caused a short {interruption} to the game.|culmination initiation | Constant {interruptions} from her phone made it hard to study.|predecessors culminations",
      "culmination predecessor",
    ),
    word(
      "successive",
      "following one after another without a break",
      "连续的；接连的",
      "The team won three {successive} games.|forthcoming beforehand | It rained on five {successive} days.|forthcoming onwards | Each {successive} version of the app was better than the last.|forthcoming thereafter",
      "forthcoming beforehand",
    ),
    word(
      "forthcoming",
      "going to happen soon; given or offered when asked for",
      "即将到来的；（帮助、信息）现成的",
      "Details of the {forthcoming} school trip will be sent next week.|successive beforehand | Her {forthcoming} book comes out in May.|successive onwards | When we asked for help, none was {forthcoming}.|successive thereafter",
      "successive beforehand",
    ),
    word(
      "thereafter",
      "after that time (formal)",
      "此后；之后",
      "He moved to Spain at ten and soon {thereafter} spoke Spanish well.|beforehand forthcoming | Water the seeds every day for a week and twice a week {thereafter}.|beforehand forthcoming | The bridge opened in May, and traffic improved shortly {thereafter}.|beforehand successive",
      "beforehand forthcoming",
    ),
    word(
      "onwards onward",
      "from a particular time and continuing after it; forward",
      "从……起；向前",
      "The shop is open from nine o'clock {onwards}.|beforehand thereafter | From that day {onwards}, she never missed a lesson.|beforehand forthcoming | Tickets are on sale from Monday {onwards}.|beforehand successive",
      "beforehand thereafter",
    ),
    word(
      "beforehand",
      "before something else happens or is done",
      "事先；预先",
      "If you want a lift, please tell me {beforehand}.|thereafter onwards | Read the chapter {beforehand} so you are ready for the discussion.|thereafter onwards | We had checked the weather {beforehand}, so we brought coats.|thereafter onwards",
      "thereafter onwards",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *predecessor* came before; the *initiation* is the start, the *culmination* the high point, and *completion* the finish; an *interruption* is a short stop.",
        "*predecessor* 是前任；*initiation* 是开始，*culmination* 是顶点，*completion* 是完成；*interruption* 是短暂的中断。",
      ),
      meaning: t(
        "*Successive* means one after another, *forthcoming* means coming soon, *thereafter* means after that, *onwards* means from then on, and *beforehand* means earlier.",
        "*successive* 是连续的，*forthcoming* 是即将到来的，*thereafter* 是此后，*onwards* 是从那时起，*beforehand* 是事先。",
      ),
      spell: t(
        "*Predecessor* has one d and double s; *interruption* has double r; *onwards* is also *onward*, more common in American English.",
        "*predecessor* 一个 d、两个 s；*interruption* 有两个 r；*onwards* 也作 *onward*，美式英语更常用。",
      ),
    },
    notes: `
      predecessor|a new head teacher;a faster phone;people who built a library|a predecessor came before; a successor comes after|predecessor 是前任；successor 是继任者|culmination/culminations=a culmination is a high point, not a person who did a job before=culmination 是顶点;initiation=an initiation is a start, and a teacher is not friendlier than a start=initiation 是开始;interruption/interruptions=an interruption is a short stop, and stops don't build libraries=interruption 是中断;completion=completion is finishing, and *its completion* is not an older phone=completion 是完成|her predecessor · its predecessor|*predecessor* is PRED · uh · ses · er, one d and double s|*predecessor* 一个 d、两个 s
      culmination|a year of practice;a long career;a whole project|a culmination is the final high point; a beginning is the start|culmination 是顶点；beginning 是开始|interruption=an interruption is a short stop, but a concert after a year of practice is its high point=interruption 是中断;predecessor=a predecessor is someone or something before, not the high point=predecessor 是前任|the culmination of · reach its culmination|*culmination* comes from *culminate*|*culmination* 来自 *culminate*
      initiation|new members of a club;more students walking;approving treatment|initiation is the start of something or joining a group; completion is the end|initiation 是开始、入会；completion 是完成|interruption=*an interruption ceremony* doesn't welcome members=interruption 是中断;predecessor=a predecessor is someone who came before, not a start or a ceremony=predecessor 是前任;culmination=a culmination is the high point at the end, and a doctor approves a start=culmination 是顶点|initiation ceremony · the initiation of|*initiation* comes from *initiate*: ih · nish · ee · AY · shun|*initiation* 来自 *initiate*
      completion|a bridge opening soon;a certificate after a course;handing in a paper|completion is finishing; progress is moving forward before the end|completion 是完成；progress 是进展|initiation=initiation is a start, but a bridge about to open is nearly finished=initiation 是开始;predecessor=a predecessor is someone before, not finishing=predecessor 是前任;interruption=an interruption is a short stop, and you don't get a certificate for stopping=interruption 是中断|on completion · near completion|*completion* comes from *complete*|*completion* 来自 *complete*
      interruption|an hour of work;a power cut;a phone while studying|an interruption is a short stop; continuity is going on without a stop|interruption 是中断；continuity 是连续性|culmination/culminations=a culmination is a high point, and *without culmination* isn't the idea=culmination 是顶点;predecessor/predecessors=a predecessor came before, not something that stops you=predecessor 是前任;initiation=an initiation is a start, and a power cut stops rather than starts a game=initiation 是开始|without interruption · a short interruption|*interruption* has double r: in · tuh · RUP · shun|*interruption* 有两个 r
      successive|three games won;five rainy days;versions of an app|successive means one after another; occasional means now and then|successive 是连续的；occasional 是偶尔的|forthcoming=forthcoming means coming soon, but the games were already won=forthcoming 是即将到来的;beforehand=beforehand is an adverb, and *three beforehand games* isn't English=beforehand 是事先;onwards=onwards is an adverb, and *five onwards days* isn't English=onwards 是从……起;thereafter=thereafter is an adverb, and *each thereafter version* isn't English=thereafter 是此后|three successive · successive years|*successive* has double c and double s|*successive* 有两个 c、两个 s
      forthcoming|a school trip;a book in May;help when asked|forthcoming means coming soon or offered when asked; past means already gone|forthcoming 是即将到来的；past 是过去的|successive=successive means one after another, and one trip can't be successive=successive 是连续的;beforehand=beforehand is an adverb, not a word for a trip=beforehand 是事先;onwards=onwards is an adverb, and *her onwards book* isn't English=onwards 是从……起;thereafter=*none was thereafter* isn't English=thereafter 是此后|a forthcoming event · not forthcoming|*forthcoming* is *forth* plus *coming*|*forthcoming* 是 *forth* 加 *coming*
      thereafter|moving to Spain at ten;watering seeds;traffic after a bridge|thereafter means after that; beforehand means before that|thereafter 是此后；beforehand 是事先|beforehand=beforehand means before, but speaking well came after the move=beforehand 是事先;forthcoming=forthcoming is an adjective for something coming soon, not *after that*=forthcoming 是即将到来的;successive=successive is an adjective, and *shortly successive* isn't English=successive 是连续的|soon thereafter · shortly thereafter|*thereafter* is *there* plus *after*|*thereafter* 是 *there* 加 *after*
      onwards|opening at nine;never missing a lesson;tickets from Monday|onwards means from that time on; until means up to that time|onwards 是从……起；until 是直到|beforehand=beforehand means earlier, and *from nine o'clock beforehand* isn't English=beforehand 是事先;thereafter=thereafter means after that, but *from nine thereafter* isn't the pattern=thereafter 是此后;forthcoming=forthcoming is an adjective, not a word after *from that day*=forthcoming 是即将到来的;successive=successive is an adjective, and *from Monday successive* isn't English=successive 是连续的|from then onwards · from nine onwards|British *onwards*, American often *onward*|英式 *onwards*，美式常用 *onward*
      beforehand|asking for a lift;reading a chapter;checking the weather|beforehand means before something happens; afterwards means after it|beforehand 是事先；afterwards 是事后|thereafter=thereafter means after that, but you must ask before the lift=thereafter 是此后;onwards=onwards means from then on, and *tell me onwards* isn't English=onwards 是从……起|tell me beforehand · well beforehand|*beforehand* is *before* plus *hand*|*beforehand* 是 *before* 加 *hand*
    `,
  },
});

const duration = vocabularyTopic({
  id: "c1-words-order-and-sequence-2",
  title: t("Order and Sequence, 2", "顺序与先后（二）"),
  summary: t(
    "How long and when: continuity, timing and timeliness; simultaneous, momentary, impermanent, everlasting, ceaseless and timeless.",
    "持续多久与何时：连续性、时机和及时性；同时的、短暂的、非永久的、永恒的、不停的和不受时间影响的。",
  ),
  intro: t(
    "Some things last and some do not. **Continuity** is going on without a break. **Timing** is choosing the moment, and **timeliness** is coming at the right time. **Simultaneous** events happen at the same moment. A **momentary** pause is very short, and an **impermanent** drawing will not last. **Everlasting** means lasting forever, **ceaseless** means never stopping, and a **timeless** story never goes out of date.",
    "有的东西会持续，有的不会。**continuity**（连续性）是不间断地进行。**timing**（时机）是选择时刻，**timeliness**（及时性）是在恰当的时候出现。**simultaneous**（同时的）事件在同一时刻发生。**momentary**（短暂的）停顿很短，**impermanent**（非永久的）图画不会长存。**everlasting** 意为永远持续，**ceaseless** 意为从不停止，**timeless**（永恒的）故事永不过时。",
  ),
  prerequisites: ["c1-words-order-and-sequence-1"],
  words: [
    word(
      "continuity",
      "the state of continuing for a long time without stopping or changing",
      "连续性；连贯性",
      "Having the same teacher for three years gives children {continuity}.|timeliness timing | There is a clear {continuity} between the old story and the new one.|timeliness timing | Good notes help keep {continuity} when a new person takes over the job.|timing timeliness",
      "timeliness timing",
    ),
    word(
      "timeliness",
      "the quality of happening at a good or useful time, not too late",
      "及时性；适时",
      "The {timeliness} of the flood warning gave families time to leave.|continuity momentary | Teachers mark projects on quality and {timeliness}.|continuity ceaseless | Old news is useless, so the paper values {timeliness}.|continuity everlasting",
      "continuity momentary",
      "timing",
    ),
    word(
      "timing",
      "the choice of the moment when something happens; control of speed and rhythm",
      "时机；时间安排；节奏感",
      "Good {timing} is important when telling a joke.|continuity everlasting | The {timing} of the trip was perfect: we left just before the rain.|continuity simultaneous | A drummer needs excellent {timing}.|continuity momentary",
      "continuity everlasting",
    ),
    word(
      "simultaneous",
      "happening or done at exactly the same time",
      "同时的；同步的",
      "The two bells gave {simultaneous} rings, so they sounded like one.|impermanent everlasting | Interpreters give {simultaneous} translation while the speaker talks.|momentary impermanent | The two runners crossed the line in a {simultaneous} finish.|ceaseless timeless",
      "impermanent everlasting",
    ),
    word(
      "momentary",
      "lasting for a very short time",
      "短暂的；瞬间的",
      "There was a {momentary} silence, and then everyone laughed.|everlasting timeless | After a {momentary} pause, she answered the question.|ceaseless everlasting | The pain of the injection was only {momentary}.|timeless everlasting",
      "everlasting timeless",
    ),
    word(
      "impermanent",
      "not lasting forever; going to change or end",
      "非永久的；暂时的",
      "Sand castles are {impermanent}: the sea always washes them away.|everlasting timeless | Fame can be {impermanent}, so don't let it change you.|simultaneous ceaseless | The artist draws {impermanent} pictures in chalk on the pavement.|everlasting ceaseless",
      "everlasting timeless",
    ),
    word(
      "everlasting",
      "lasting forever or for a very long time",
      "永恒的；永久的",
      "The old story is about a search for {everlasting} life.|momentary impermanent | Their friendship was {everlasting}; it lasted all their lives.|momentary simultaneous | Some flowers are called {everlasting} because they keep their color when dried.|momentary impermanent",
      "momentary impermanent",
    ),
    word(
      "ceaseless",
      "never stopping",
      "不停的；不断的",
      "The {ceaseless} noise of the traffic kept me awake.|momentary timeless | Her {ceaseless} questions tired out the tour guide.|timeless simultaneous | The waves beat against the rocks in a {ceaseless} rhythm.|momentary impermanent",
      "momentary timeless",
    ),
    word(
      "timeless",
      "not changing or going out of fashion as the years pass",
      "永恒的；不受时间影响的",
      "Fairy tales have a {timeless} appeal for children everywhere.|momentary simultaneous | A white shirt is a {timeless} piece of clothing.|momentary ceaseless | The poem's message about kindness is {timeless}.|simultaneous momentary",
      "momentary simultaneous",
      "everlasting",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Continuity* is going on without a break, *timing* is the choice of moment, and *timeliness* is not being late. *Simultaneous* means at the same moment.",
        "*continuity* 是不间断，*timing* 是时机的选择，*timeliness* 是及时。*simultaneous* 是同时的。",
      ),
      meaning: t(
        "*Momentary* and *impermanent* are short or passing; *everlasting* and *ceaseless* go on and on; *timeless* never goes out of date.",
        "*momentary* 和 *impermanent* 是短暂的；*everlasting* 和 *ceaseless* 是持续不断的；*timeless* 是永不过时的。",
      ),
      spell: t(
        "*Simultaneous* ends in *-eous*; *ceaseless* keeps the e of *cease*; *impermanent* ends in *-ent*.",
        "*simultaneous* 以 *-eous* 结尾；*ceaseless* 保留 *cease* 的 e；*impermanent* 以 *-ent* 结尾。",
      ),
    },
    notes: `
      continuity|the same teacher for years;an old and a new story;a new person in a job|continuity is going on without a break; change is becoming different|continuity 是连续性；change 是变化|timeliness=timeliness is coming at the right time, not staying the same for years=timeliness 是及时性;timing=timing is choosing a moment, not a link between two stories=timing 是时机|keep continuity · a sense of continuity|*continuity* comes from *continue*: kon · tih · NOO · ih · tee|*continuity* 来自 *continue*
      timeliness|a flood warning;marking projects;old news|timeliness is being on time or soon enough; lateness is coming too late|timeliness 是及时性；lateness 是迟到|continuity=continuity is going on without a break, not arriving in time to help=continuity 是连续性;momentary=momentary is an adjective meaning very short, and *the momentary of the warning* isn't English=momentary 是短暂的;ceaseless=ceaseless is an adjective, and *quality and ceaseless* isn't English=ceaseless 是不停的;everlasting=everlasting is an adjective, and *values everlasting* isn't the point about old news=everlasting 是永恒的|the timeliness of · value timeliness|*timeliness* is *timely* with the y changed to i|*timeliness* 由 *timely* 的 y 变 i
      timing|telling a joke;leaving before rain;a drummer|timing is the choice of moment or control of rhythm; duration is how long something lasts|timing 是时机、节奏；duration 是持续时间|continuity=continuity is going on without a break, not choosing the moment=continuity 是连续性;everlasting=everlasting is an adjective, and *good everlasting* isn't English=everlasting 是永恒的;simultaneous=simultaneous is an adjective, and *the simultaneous of the trip* isn't English=simultaneous 是同时的;momentary=momentary is an adjective, and *excellent momentary* isn't English=momentary 是短暂的|good timing · perfect timing|*timing* drops the e of *time*|*timing* 去掉 *time* 的 e
      simultaneous|two bells as one;translation while speaking;a finish together|simultaneous means at the same time; consecutive means one after another|simultaneous 是同时的；consecutive 是连续的|impermanent=impermanent means not lasting, but the bells sounded like one because they rang together=impermanent 是非永久的;everlasting=everlasting means lasting forever, not ringing at the same time=everlasting 是永恒的;momentary=momentary means very short, not done while someone talks=momentary 是短暂的;ceaseless=ceaseless means never stopping, but a finish ends=ceaseless 是不停的;timeless=timeless means never out of date, not crossing a line together=timeless 是永不过时的|simultaneous translation · simultaneous events|*simultaneous* ends in *-eous*: sy · mul · TAY · nee · us|*simultaneous* 以 *-eous* 结尾
      momentary|a silence before laughing;a pause before answering;an injection|momentary means lasting a moment; lasting means going on for a long time|momentary 是短暂的；lasting 是持久的|everlasting=everlasting means lasting forever, but the silence ended with laughter=everlasting 是永恒的;timeless=timeless means never out of date, not a short pause=timeless 是永不过时的;ceaseless=ceaseless means never stopping, but the pause ended in an answer=ceaseless 是不停的|a momentary pause · momentary silence|*momentary* comes from *moment*: MOH · mun · tair · ee|*momentary* 来自 *moment*
      impermanent|sand castles;fame;chalk pictures|impermanent means not lasting forever; permanent means lasting forever|impermanent 是非永久的；permanent 是永久的|everlasting=everlasting means lasting forever, but the sea washes castles away=everlasting 是永恒的;timeless=timeless means never out of date, the opposite of washed away=timeless 是永不过时的;simultaneous=simultaneous means at the same time, not something that may not last=simultaneous 是同时的;ceaseless=ceaseless means never stopping, and chalk pictures wash off=ceaseless 是不停的|impermanent things · an impermanent world|*impermanent* is *im-* plus *permanent*|*impermanent* 是 *im-* 加 *permanent*
      everlasting|a search for life;a lifelong friendship;dried flowers|everlasting means lasting forever; brief means short|everlasting 是永恒的；brief 是短暂的|momentary=momentary means very short, the opposite of lasting all their lives=momentary 是短暂的;impermanent=impermanent means not lasting, but the flowers keep their color=impermanent 是非永久的;simultaneous=simultaneous means at the same moment, not lasting a lifetime=simultaneous 是同时的|everlasting life · everlasting love|*everlasting* is *ever* plus *lasting*|*everlasting* 是 *ever* 加 *lasting*
      ceaseless|traffic noise at night;questions to a guide;waves on rocks|ceaseless means never stopping; occasional means only sometimes|ceaseless 是不停的；occasional 是偶尔的|momentary=momentary means very short, but a short noise would not keep you awake=momentary 是短暂的;timeless=timeless means never out of date, not never stopping=timeless 是永不过时的;simultaneous=simultaneous means at the same time, and questions come one after another=simultaneous 是同时的;impermanent=impermanent means not lasting, but the waves beat on and on=impermanent 是非永久的|ceaseless noise · ceaseless effort|*ceaseless* keeps the e of *cease*: SEES · lis|*ceaseless* 保留 *cease* 的 e
      timeless|fairy tales;a white shirt;a message about kindness|timeless means never going out of date; fashionable means popular now|timeless 是永恒的、不过时的；fashionable 是时髦的|momentary=momentary means very short, but fairy tales are loved in every age=momentary 是短暂的;simultaneous=simultaneous means at the same time, not never out of date=simultaneous 是同时的;ceaseless=ceaseless means never stopping, and a shirt does not keep going=ceaseless 是不停的|a timeless classic · timeless appeal|*timeless* is *time* plus *-less*|*timeless* 是 *time* 加 *-less*
    `,
  },
});

/** topics are the word topics of order and sequence. */
export const topics: readonly TopicDef[] = [order, duration].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [order, duration].map((v) => v.batch);
