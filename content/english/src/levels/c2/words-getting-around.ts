// C2 words of getting around: moving past, around and through, stretching time and mixing things in, and the verbs of
// feeling and stirring in the body (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const pastAndThrough = vocabularyTopic({
  id: "c2-words-getting-around-1",
  title: t("Getting around, 1", "绕行与穿插（一）"),
  summary: t(
    "Past, around and through: maneuver, sidestep, bypass, sneak, spur, prostrate, prolong, abound, interweave, intersperse and overlay.",
    "经过、绕开与穿插：操纵、回避、绕过、溜、激励、俯卧、延长、大量存在、交织、点缀和覆盖。",
  ),
  intro: t(
    "To **maneuver** is to move something skillfully through a tight space, and to **sidestep** is to step aside to avoid something, or to avoid a question. To **bypass** is to go around a place or a problem. To **sneak** is to move quietly so no one notices. To **spur** is to urge on, as a rider spurs a horse. To lie **prostrate** is to lie flat, face down. To **prolong** is to make something last longer. Things that **abound** exist in great numbers. To **interweave** is to weave together, to **intersperse** is to scatter things among others, and to **overlay** is to cover one thing with another.",
    "**maneuver**（操纵）是熟练地让某物穿过狭窄的空间；**sidestep**（回避）是侧身躲开，或回避问题。**bypass**（绕过）是绕开某地或某个问题。**sneak**（溜）是悄悄地走，不让人注意。**spur**（激励）是催促前进，就像骑手用马刺催马。**prostrate**（俯卧的）是脸朝下平躺。**prolong**（延长）是让某事持续更久。**abound**（大量存在）的东西数量很多。**interweave**（交织）是编织在一起；**intersperse**（点缀）是把东西散布在其他东西之间；**overlay**（覆盖）是用一物盖住另一物。",
  ),
  prerequisites: ["c1-words-going-and-coming-2"],
  words: [
    word(
      "maneuver maneuvers maneuvered maneuvering manoeuvre",
      "to move something skillfully, especially through a narrow or difficult space",
      "操纵；巧妙地移动",
      "She {maneuvered} the big truck into the narrow gate.|prolonged abounded | It takes skill to {maneuver} a boat between the rocks.|prolong abound | The pilot {maneuvered} the plane around the storm.|prolonged interspersed",
      "prolong abound",
    ),
    word(
      "sidestep sidesteps sidestepped sidestepping side-step",
      "to step to one side to avoid something; to avoid answering or dealing with something",
      "侧身躲开；回避",
      "The politician {sidestepped} the question about taxes.|prolonged interwove | He {sidestepped} the puddle and kept walking.|prolonged abounded | You can't {sidestep} the problem forever.|prolong abound",
      "prolong abound",
      "bypass",
    ),
    word(
      "bypass bypasses bypassed bypassing",
      "to go around a place or a problem instead of through it; a road that goes around a town",
      "绕过；旁路",
      "The new road {bypasses} the town center.|prolongs abounds | We {bypassed} the traffic by taking the back roads.|prolonged interspersed | Trucks use the {bypass} so they don't drive through the village.|overlay prostrate",
      "prolong abound",
      "sidestep",
    ),
    word(
      "sneak sneaks sneaked sneaking snuck",
      "to go somewhere quietly and secretly so that no one notices",
      "偷偷地走；溜",
      "The cat {sneaked} into the kitchen to steal a fish.|prolonged abounded | We {snuck} out early to see the sunrise.|prolonged abounded | Don't try to {sneak} a look at the answers.|prolong intersperse",
      "prolong abound",
    ),
    word(
      "spur spurs spurred spurring",
      "to encourage someone to do something or to do it faster; a metal point on a rider's boot",
      "激励；鞭策；马刺",
      "Her teacher's praise {spurred} her to work even harder.|abounded overlaid | The cowboy {spurred} his horse into a gallop.|abounded overlaid | The new park could {spur} more families to move here.|abound prolong",
      "abound prolong",
    ),
    word(
      "prostrate prostrated",
      "lying flat with the face down",
      "俯卧的；拜倒的",
      "The exhausted runner lay {prostrate} on the grass after the race.|abound interwoven | Worshippers lay {prostrate} before the altar.|abound interwoven | The tree lay {prostrate} after the storm.|abound overlaid",
      "abound interwoven",
    ),
    word(
      "prolong prolongs prolonged prolonging",
      "to make something last longer",
      "延长；拖长",
      "Keeping food cold {prolongs} its life.|sneaks spurs | They {prolonged} their holiday by three days.|sneaked spurred | Don't {prolong} the meeting with long speeches.|sneak sidestep",
      "sneak spur",
    ),
    word(
      "abound abounds abounded abounding",
      "to exist in large numbers",
      "大量存在；充满",
      "Wild flowers {abound} in the meadows in spring.|sidestep sneak | Rumors {abounded} after the singer cancelled the show.|sidestepped sneaked | Fish {abound} in these clear waters.|sidestep spur",
      "sidestep sneak",
    ),
    word(
      "interweave interweaves interwove interwoven interweaving",
      "to weave or mix things closely together",
      "交织；使紧密结合",
      "The basket is made of {interwoven} reeds.|prostrate prolonged | The novel {interweaves} the stories of three families.|bypasses spurs | Her music {interweaves} old and new sounds.|bypasses sneaks",
      "bypass spur",
      "intersperse",
    ),
    word(
      "intersperse intersperses interspersed interspersing",
      "to put things here and there among other things",
      "点缀；散布",
      "The lesson was {interspersed} with short games.|spurred sneaked | Tall trees were {interspersed} among the houses.|spurred bypassed | She {intersperses} her talks with funny stories.|spurs sneaks",
      "spur sneak",
      "interweave",
    ),
    word(
      "overlay overlays overlaid overlaying",
      "to cover one thing with a layer of another",
      "覆盖；镀",
      "The box was {overlaid} with thin sheets of gold.|spurred sneaked | The map {overlays} the old roads on the new ones.|spurs sneaks | Wooden floors were {overlaid} with thick rugs.|spurred bypassed",
      "spur sneak",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *maneuver* a truck into a gate; you *sidestep* a puddle or a question; a road *bypasses* a town; a cat *sneaks* into a kitchen; praise *spurs* you on; you lie *prostrate*; flowers *abound*.",
        "把卡车 *maneuver* 进大门；*sidestep* 水坑或问题；公路 *bypass* 城镇；猫 *sneak* 进厨房；表扬 *spur* 你；*prostrate* 地躺着；花朵 *abound*。",
      ),
      meaning: t(
        "To *prolong* is to make last longer; to *interweave* is to weave closely together; to *intersperse* is to scatter among; to *overlay* is to cover with a layer.",
        "*prolong* 是延长；*interweave* 是交织；*intersperse* 是点缀其间；*overlay* 是覆盖。",
      ),
      spell: t(
        "*Maneuver* is *manoeuvre* in British spelling; *sneaked* and *snuck* are both used; *overlay* becomes *overlaid*; *interweave* becomes *interwove*, *interwoven*.",
        "*maneuver* 英式拼作 *manoeuvre*；*sneaked* 和 *snuck* 都可用；*overlay* 变为 *overlaid*；*interweave* 变为 *interwove*、*interwoven*。",
      ),
    },
    notes: `
      maneuver|a truck into a gate;a boat between rocks;a plane around a storm|to maneuver is to move with skill; to steer is to control the direction|maneuver 是巧妙移动；steer 是驾驶|prolonged/prolong=to prolong is to make longer, not to move with skill=prolong 是延长;abounded/abound=to abound is to exist in numbers, not to move=abound 是大量存在;interspersed=to intersperse is to scatter among, not to steer=intersperse 是点缀|maneuver into · room to maneuver|also *manoeuvre*|也拼作 *manoeuvre*
      sidestep|a question about taxes;a puddle;a problem|to sidestep is to step aside or avoid; to bypass is to go around|sidestep 是回避；bypass 是绕过|prolonged/prolong=to prolong is to make longer, not to avoid=prolong 是延长;interwove=to interweave is to weave together, not to avoid=interweave 是交织;abounded/abound=to abound is to exist in numbers, not to avoid=abound 是大量存在|sidestep a question · sidestep a puddle|also *side-step*|也写作 *side-step*
      bypass|a town center;traffic and back roads;trucks and a village|to bypass is to go around; to pass is to go by|bypass 是绕过；pass 是经过|prolongs/prolonged=to prolong is to make longer, not to go around=prolong 是延长;abounds=to abound is to exist in numbers, not to go around=abound 是大量存在;interspersed=to intersperse is to scatter among, not to go around=intersperse 是点缀;overlay=an overlay is a covering layer, not a road=overlay 是覆盖层;prostrate=prostrate means lying flat, not a road=prostrate 是俯卧的|a bypass road · bypass the center|*by* + *pass*, one word|*by* 加 *pass*，写成一个词
      sneak|a cat and a fish;out early for the sunrise;a look at the answers|to sneak is to move secretly; to creep is to move slowly and quietly|sneak 是溜；creep 是爬行、蹑手蹑脚|prolonged/prolong=to prolong is to make longer, not to move secretly=prolong 是延长;abounded=to abound is to exist in numbers, not to move secretly=abound 是大量存在;intersperse=to intersperse is to scatter among, not to steal a look=intersperse 是点缀|sneak out · sneak a look|*sneaked* or *snuck*|*sneaked* 或 *snuck*
      spur|a teacher's praise;a cowboy's horse;more families|to spur is to urge on; to force is to make someone do something against their will|spur 是激励；force 是强迫|abounded/abound=to abound is to exist in numbers, not to urge on=abound 是大量存在;overlaid=to overlay is to cover, not to urge on=overlay 是覆盖;prolong=to prolong is to make longer, not to urge on=prolong 是延长|spur on · on the spur of the moment|double r: *spurred*|*spurred* 中 r 双写
      prostrate|a runner on the grass;worshippers at an altar;a tree after a storm|prostrate is flat, face down; supine is flat, face up|prostrate 是俯卧的；supine 是仰卧的|abound=to abound is to exist in numbers, not to lie flat=abound 是大量存在;interwoven=interwoven means woven together, not lying flat=interweave 是交织;overlaid=overlaid means covered, not lying flat=overlay 是覆盖|lie prostrate · prostrate with grief|*pro-* + *strate*|*pro-* 加 *strate*
      prolong|cold food;a holiday by three days;a meeting with speeches|to prolong is to make last longer; to delay is to make later|prolong 是延长；delay 是推迟|sneaks/sneaked/sneak=to sneak is to move secretly, not to make longer=sneak 是溜;spurs/spurred=to spur is to urge on, not to make longer=spur 是激励;sidestep=to sidestep is to avoid, not to make longer=sidestep 是回避|prolong the life of · a prolonged silence|*pro-* + *long*|*pro-* 加 *long*
      abound|wild flowers in spring;rumors after a cancelled show;fish in clear water|to abound is to exist in large numbers; to grow is to get bigger|abound 是大量存在；grow 是生长|sidestep/sidestepped=to sidestep is to avoid, not to be many=sidestep 是回避;sneak/sneaked=to sneak is to move secretly, not to be many=sneak 是溜;spur=to spur is to urge on, not to be many=spur 是激励|abound in · rumors abound|*a-* + *bound*|*a-* 加 *bound*
      interweave|reeds in a basket;three families in a novel;old and new sounds|to interweave is to weave closely together; to intersperse is to scatter among|interweave 是交织；intersperse 是点缀|prostrate=prostrate means lying flat, not woven=prostrate 是俯卧的;prolonged=prolonged means made longer, not woven=prolong 是延长;bypasses=to bypass is to go around, not to weave together=bypass 是绕过;spurs=to spur is to urge on, not to weave together=spur 是激励;sneaks=to sneak is to move secretly, not to weave=sneak 是溜|interwoven threads · interweave stories|*inter-* + *weave*|*inter-* 加 *weave*
      intersperse|a lesson with games;trees among houses;talks with stories|to intersperse is to scatter among; to mix is to combine fully|intersperse 是点缀；mix 是混合|spurred/spurs=to spur is to urge on, not to scatter among=spur 是激励;sneaked/sneaks=to sneak is to move secretly, not to scatter=sneak 是溜;bypassed=to bypass is to go around, not to scatter=bypass 是绕过|interspersed with · intersperse among|*inter-* + *sperse*|*inter-* 加 *sperse*
      overlay|a box in gold;old and new roads on a map;floors and rugs|to overlay is to cover with a layer; to overlap is to lie partly over|overlay 是覆盖；overlap 是重叠|spurred/spurs=to spur is to urge on, not to cover=spur 是激励;sneaked/sneaks=to sneak is to move secretly, not to cover=sneak 是溜;bypassed=to bypass is to go around, not to cover=bypass 是绕过|overlaid with gold · a map overlay|*overlay*, *overlaid*|*overlay*、*overlaid*
    `,
  },
});

const feelingAndStirring = vocabularyTopic({
  id: "c2-words-getting-around-2",
  title: t("Getting around, 2", "绕行与穿插（二）"),
  summary: t(
    "Feeling and stirring: wallow, exude, huddle, quiver, transfix, chill, gush, immerse, animate and freak.",
    "感受与激动：沉溺、散发、挤成一团、颤抖、使呆住、使寒冷、涌出、沉浸、使有生气和惊慌。",
  ),
  intro: t(
    "This topic gathers verbs of feeling and stirring, of how a body or a mood moves. To **wallow** is to roll about in mud or water, or to let yourself sink into a feeling. To **exude** is to give off a smell, a liquid or a quality, such as confidence. People **huddle** close together for warmth. To **quiver** is to shake slightly, and to be **transfixed** is to be unable to move from shock or wonder. To **chill** is to make cold, and to **gush** is to flow out fast, or to praise too much. To **immerse** is to put something deep in a liquid, or to give your whole attention to something. To **animate** is to bring life to something, and to **freak** out is to become very upset or frightened.",
    "本主题收集表达感受与激动的动词，讲身体或情绪如何变化。**wallow**（打滚、沉溺）是在泥水里打滚，或沉浸在某种情绪中。**exude**（散发）是散发出气味、液体或某种气质，比如自信。人们 **huddle**（挤成一团）取暖。**quiver**（颤抖）是轻微地抖动；**transfix**（使呆住）是因震惊或惊奇而动弹不得。**chill**（使寒冷）是使变冷；**gush**（涌出、滔滔不绝地称赞）是快速流出，或过分赞美。**immerse**（沉浸）是把东西浸入液体，或全神贯注于某事。**animate**（使有生气）是给某物带来生命力；**freak** out（惊慌失措）是变得非常不安或害怕。",
  ),
  prerequisites: ["c2-words-getting-around-1"],
  words: [
    word(
      "wallow wallows wallowed wallowing",
      "to lie and roll about in mud or water; to let yourself feel a bad feeling for too long",
      "打滚；沉溺",
      "Pigs {wallow} in the mud to keep cool.|huddle quiver | Don't {wallow} in self-pity; try again tomorrow.|quiver chill | The hippos {wallowed} in the river all afternoon.|quivered chilled",
      "huddle quiver",
    ),
    word(
      "exude exudes exuded exuding",
      "to give off a smell, a liquid or a feeling strongly",
      "散发；流露",
      "She {exudes} confidence when she speaks on stage.|huddles quivers | The pine trees {exude} a sticky resin.|huddle quiver | The flowers {exuded} a sweet smell after the rain.|huddled quivered",
      "huddle quiver",
    ),
    word(
      "huddle huddles huddled huddling",
      "to crowd close together, often for warmth or because of fear",
      "挤在一起；蜷缩",
      "The penguins {huddled} together against the icy wind.|exuded gushed | We {huddled} around the fire to keep warm.|exuded gushed | The team stood in a {huddle} to plan the next move.|gush chill",
      "exude gush",
    ),
    word(
      "quiver quivers quivered quivering",
      "to shake slightly, because of cold, fear or strong feeling",
      "颤抖；抖动",
      "Her lip {quivered}, and she began to cry.|exuded immersed | The leaves {quivered} in the breeze.|exuded immersed | The puppy {quivered} with excitement when it saw its owner.|exuded immersed",
      "exude immerse",
    ),
    word(
      "transfix transfixes transfixed",
      "to make someone unable to move because of shock, fear or wonder",
      "使呆住；使惊呆",
      "The children were {transfixed} by the magician's tricks.|wallowed gushed | She stood {transfixed} as the whale leaped out of the sea.|wallowed gushed | The deer was {transfixed} by the car's headlights.|wallowed exuded",
      "wallow gush",
    ),
    word(
      "chill chills chilled chilling",
      "to make something cold; to make someone feel fear",
      "使变冷；使恐惧",
      "{Chill} the juice in the fridge before the party.|Wallow Exude | The wind {chilled} us to the bone.|wallowed exuded | His ghost story sent a {chill} down my spine.|wallow huddle",
      "wallow exude",
    ),
    word(
      "gush gushes gushed gushing",
      "to flow out quickly and in large amounts; to praise something with too much feeling",
      "涌出；滔滔不绝地称赞",
      "Water {gushed} from the broken pipe.|huddled transfixed | Blood {gushed} from the cut, so we pressed a towel on it.|huddled transfixed | The visitors {gushed} about how lovely the garden was.|huddled quivered",
      "huddle transfix",
    ),
    word(
      "immerse immerses immersed immersing immersion",
      "to put something completely under a liquid; to give your full attention to something",
      "浸没；使沉浸",
      "{Immerse} the vegetables in boiling water for one minute.|Huddle Quiver | She was so {immersed} in her book that she missed her stop.|huddled quivered | Living in Spain gave him full {immersion} in the language.|huddle chill",
      "huddle quiver",
    ),
    word(
      "animate animates",
      "to bring life, energy or movement to something",
      "使有生气；使活跃",
      "A smile can {animate} even the dullest face.|wallow huddle | Music and laughter {animate} the street every Saturday night.|wallow huddle | The puppet maker brings his toys to life; his hands {animate} each one.|wallow chill",
      "wallow huddle",
    ),
    word(
      "freak freaks freaked freaking freak~out",
      "to become very upset, frightened or excited, often with out",
      "（使）惊慌失措；（使）激动",
      "She {freaked} out when she saw a spider in her shoe.|huddled wallowed | Don't {freak} out; the dog won't bite.|huddle wallow | My little brother {freaks} out at loud noises.|huddles wallows",
      "huddle wallow",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Pigs *wallow* in mud; you *exude* confidence; penguins *huddle* together; a lip *quivers*; children are *transfixed* by a magician; you *chill* juice; water *gushes* from a pipe; you are *immersed in* a book.",
        "猪在泥里 *wallow*；*exude* 自信；企鹅 *huddle* 在一起；嘴唇 *quiver*；孩子们被魔术 *transfix*；*chill* 果汁；水从管子里 *gush*；*immersed in* 书中。",
      ),
      meaning: t(
        "To *wallow* in a feeling is to dwell on it too long; to *gush* about something is to praise it too much; to *animate* is to bring to life; to *freak out* is to become very upset.",
        "*wallow* 在某种情绪里是沉溺其中；*gush* about 是过分称赞；*animate* 是赋予生气；*freak out* 是惊慌失措。",
      ),
      spell: t(
        "*Wallow* has double l; *quiver* has *qu*; *exude* ends with e: *exuded*; *immerse* has double m.",
        "*wallow* 两个 l；*quiver* 以 *qu* 开头；*exude* 以 e 结尾：*exuded*；*immerse* 两个 m。",
      ),
    },
    notes: `
      wallow|pigs in mud;self-pity;hippos in a river|to wallow is to roll in mud or sink into a feeling; to bathe is to wash|wallow 是打滚、沉溺；bathe 是洗澡|huddle=to huddle is to crowd together, not to roll in mud=huddle 是挤在一起;quiver/quivered=to quiver is to shake, not to roll in mud=quiver 是颤抖;chill/chilled=to chill is to make cold, not to roll=chill 是使变冷|wallow in mud · wallow in self-pity|double l: *wal-low*|两个 l
      exude|confidence on stage;pine resin;flowers after rain|to exude is to give off strongly; to show is to let be seen|exude 是散发；show 是显示|huddles/huddle/huddled=to huddle is to crowd together, not to give off=huddle 是挤在一起;quivers/quiver/quivered=to quiver is to shake, not to give off=quiver 是颤抖|exude confidence · exude a smell|*ex-* + *ude*|*ex-* 加 *ude*
      huddle|penguins in icy wind;around a fire;a team planning|to huddle is to crowd close; to gather is to come together|huddle 是挤在一起；gather 是聚集|exuded=to exude is to give off, not to crowd together=exude 是散发;gushed/gush=to gush is to flow out, not to crowd together=gush 是涌出;chill=a chill is a cold feeling, a team does not stand in it to plan=chill 是寒意|huddle together · a team huddle|double d: *hud-dle*|两个 d
      quiver|a lip before crying;leaves in a breeze;a puppy seeing its owner|to quiver is to shake slightly; to shiver is to shake with cold|quiver 是颤抖；shiver 是因冷发抖|exuded=to exude is to give off, not to shake=exude 是散发;immersed=to immerse is to put under water, not to shake=immerse 是浸没|quiver with excitement · a quivering lip|*qu-* + *iver*|*qu-* 加 *iver*
      transfix|a magician's tricks;a leaping whale;headlights|to be transfixed is to be held still by wonder or fear; to be fascinated is to be very interested|transfix 是使呆住；fascinate 是使着迷|wallowed=to wallow is to roll in mud, not to be held still=wallow 是打滚;gushed=to gush is to flow or praise, not to be held still=gush 是涌出;exuded=to exude is to give off, not to be held still=exude 是散发|stand transfixed · transfixed by|*trans-* + *fix*|*trans-* 加 *fix*
      chill|juice before a party;wind to the bone;a ghost story|to chill is to make cold; to freeze is to turn to ice|chill 是使变冷；freeze 是冻结|wallow/Wallow/wallowed=to wallow is to roll in mud, not to make cold=wallow 是打滚;exude/Exude/exuded=to exude is to give off, not to make cold=exude 是散发;huddle=a huddle is a close group, it does not run down a spine=huddle 是挤成一团|chill in the fridge · a chill down my spine|double l: *chill*|两个 l
      gush|a broken pipe;a cut and a towel;visitors and a garden|to gush is to flow out fast or praise too much; to drip is to fall in drops|gush 是涌出、滔滔不绝；drip 是滴|huddled=to huddle is to crowd together, not to flow=huddle 是挤在一起;transfixed=to be transfixed is to be held still, not to flow=transfix 是使呆住;quivered=to quiver is to shake, not to praise=quiver 是颤抖|gush from · gush about|ends *-sh*|以 *-sh* 结尾
      immerse|vegetables in boiling water;a book and a missed stop;living in Spain|to immerse is to put fully under or give full attention; to dip is to put in briefly|immerse 是浸没、沉浸；dip 是浸一下|huddle/Huddle/huddled=to huddle is to crowd together, not to put under water=huddle 是挤在一起;quiver/Quiver/quivered=to quiver is to shake, not to put under water=quiver 是颤抖;chill=to chill is to make cold, not a way of learning=chill 是使变冷|immersed in · language immersion|double m: *im-merse*|两个 m
      animate|a dull face;a street on Saturday night;puppets|to animate is to bring to life; to excite is to make eager|animate 是使有生气；excite 是使兴奋|wallow=to wallow is to roll in mud, not to bring to life=wallow 是打滚;huddle=to huddle is to crowd together, not to bring to life=huddle 是挤在一起;chill=to chill is to make cold, not to bring to life=chill 是使变冷|animate a face · animate a street|*anim-* means life or breath|*anim-* 表示生命
      freak|a spider in a shoe;a dog that won't bite;loud noises|to freak out is to become very upset; to panic is to be suddenly very afraid|freak out 是惊慌失措；panic 是恐慌|huddled/huddle/huddles=to huddle is to crowd together, not to become upset=huddle 是挤在一起;wallowed/wallow/wallows=to wallow is to roll in mud, not to panic=wallow 是打滚|freak out · freaked out|usually with *out*|通常与 *out* 连用
    `,
  },
});

/** topics are the word topics of getting around. */
export const topics: readonly TopicDef[] = [pastAndThrough, feelingAndStirring].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [pastAndThrough, feelingAndStirring].map((v) => v.batch);
