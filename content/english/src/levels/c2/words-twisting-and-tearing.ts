// C2 words of twisting and tearing: sharp movements of the hands and of force, and the words of striking, sticking
// out, shifting and handing out (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const sharpMoves = vocabularyTopic({
  id: "c2-words-twisting-and-tearing-1",
  title: t("Twisting and tearing, 1", "扭与撕（一）"),
  summary: t(
    "Sharp movements: wrench, mangle, rip, slash, slap, punch, whip, flap, curl and blast.",
    "猛烈的动作：猛拧、压坏、撕裂、砍、拍、打孔、搅打、拍动、卷曲和爆破。",
  ),
  intro: t(
    "To **wrench** is to pull or twist hard and suddenly, and a wrench is also a tool for turning nuts. To **mangle** is to crush or twist something out of shape. To **rip** is to tear quickly, and to **slash** is to cut with a long, sweeping stroke, or to cut prices sharply. To **slap** is to hit with a flat hand, or to put something down carelessly. To **punch** is to hit with a fist, or to make a hole. To **whip** is to beat cream or eggs fast, or to move suddenly. Wings and flags **flap**, hair can **curl**, and to **blast** is to blow up rock, or to make a very loud noise.",
    "**wrench**（猛拧）是突然用力拉或扭，wrench 也是拧螺母的扳手。**mangle**（压坏）是把东西压碎或扭得变形。**rip**（撕裂）是迅速撕开；**slash**（砍、大幅削减）是长长地一挥而砍，或大幅降价。**slap**（拍）是用手掌打，或随手放下东西。**punch**（打孔、拳打）是用拳头打，或打一个孔。**whip**（搅打）是快速打发奶油或鸡蛋，或突然移动。翅膀和旗子会 **flap**（拍动），头发会 **curl**（卷曲）；**blast**（爆破）是炸开岩石，或发出巨响。",
  ),
  prerequisites: ["c1-words-hands-2"],
  words: [
    word(
      "wrench wrenches wrenched wrenching",
      "to pull or twist something suddenly and with force; a tool for turning nuts",
      "猛拧；扳手",
      "He {wrenched} the stuck door open.|curled flapped | She {wrenched} her ankle when she fell off the step.|curled flapped | Pass me the {wrench} so I can tighten this pipe.|flap curl",
      "curl flap",
    ),
    word(
      "mangle mangles mangled mangling",
      "to crush, tear or twist something so badly that it loses its shape",
      "压坏；损毁",
      "The car was {mangled} in the crash, but the driver was safe.|curled flapped | The machine {mangled} the paper and jammed.|curled flapped | He {mangles} every French word he tries to say.|curls flaps",
      "curl flap",
    ),
    word(
      "rip rips ripped ripping",
      "to tear something quickly and roughly",
      "撕；扯破",
      "She {ripped} open the letter with excitement.|curled flapped | I {ripped} my jeans on a nail.|curled flapped | Don't {rip} the pages out of the book!|curl flap",
      "curl flap",
    ),
    word(
      "slash slashes slashed slashing",
      "to cut with a long, quick stroke; to reduce something by a large amount",
      "砍；大幅削减",
      "The shop {slashed} its prices in the January sale.|curled flapped | The explorer {slashed} a path through the tall grass.|curled flapped | The new bus line will {slash} journey times in half.|curl flap",
      "curl flap",
    ),
    word(
      "slap slaps slapped slapping",
      "to hit with a flat hand; to put something down quickly and carelessly",
      "拍；掴；随手一放",
      "She {slapped} a mosquito on her arm.|curled blasted | He {slapped} some paint on the wall and called it finished.|curled flapped | Waves {slapped} against the side of the boat.|curled punched",
      "curl blast",
    ),
    word(
      "punch punches punched punching",
      "to hit with a closed fist; to make a hole in something",
      "用拳打；打孔",
      "The conductor {punched} a hole in my ticket.|curled flapped | {Punch} two holes in the paper and put it in the file.|Curl Flap | The boxer {punched} the heavy bag again and again.|curled flapped",
      "curl flap",
    ),
    word(
      "whip whips whipped whipping",
      "to beat cream or eggs quickly until thick; to move suddenly and fast",
      "搅打；猛地移动",
      "{Whip} the cream until it stands up in peaks.|Curl Rip | The wind {whipped} her hair across her face.|ripped mangled | He {whipped} out his phone to take a photo.|curled mangled",
      "curl rip",
    ),
    word(
      "flap flaps flapped flapping",
      "to move up and down or from side to side, like wings or a flag in the wind",
      "拍动；飘动",
      "The bird {flapped} its wings and flew away.|ripped slashed | Flags {flapped} in the strong wind.|ripped slashed | A torn poster {flapped} on the wall.|punched slashed",
      "rip slash",
    ),
    word(
      "curl curls curled curling",
      "to form a curved or round shape; a piece of hair in a ring shape",
      "卷曲；卷发",
      "The cat {curled} up by the fire and fell asleep.|ripped slashed | Smoke {curled} up from the chimney.|ripped punched | She has long, dark {curls}.|slaps punches",
      "rip slash",
    ),
    word(
      "blast blasts blasted blasting",
      "to break rock with explosives; to make a very loud noise; a strong rush of air",
      "爆破；大声播放；一阵强风",
      "Workers {blasted} a tunnel through the mountain.|curled flapped | Music {blasted} from the speakers next door.|curled wrenched | A {blast} of cold air came through the open door.|curl flap",
      "curl flap",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *wrench* a door open; you *rip* open a letter; shops *slash* prices; you *slap* a mosquito; a conductor *punches* a ticket; you *whip* cream; wings *flap*; a cat *curls up*; workers *blast* a tunnel.",
        "*wrench* 开门；*rip* 开信；商店 *slash* 价格；*slap* 蚊子；检票员在票上 *punch* 孔；*whip* 奶油；翅膀 *flap*；猫 *curl up*；工人 *blast* 隧道。",
      ),
      meaning: t(
        "To *mangle* is to crush out of shape, and also to say words badly; a *wrench* is also a tool; a *blast* is also a rush of air.",
        "*mangle* 是压坏变形，也指说错话；*wrench* 也是扳手；*blast* 也是一阵强风。",
      ),
      spell: t(
        "*Rip*, *slap* and *whip* double their last letter: *ripped*, *slapped*, *whipped*; *wrench* has a silent w.",
        "*rip*、*slap*、*whip* 双写末字母：*ripped*、*slapped*、*whipped*；*wrench* 中 w 不发音。",
      ),
    },
    notes: `
      wrench|a stuck door;an ankle on a step;a pipe|to wrench is to twist hard and suddenly; to turn is to move round|wrench 是猛拧；turn 是转动|curled/curl=to curl is to form a round shape, not to pull hard=curl 是卷曲;flapped/flap=to flap is to move like wings, not to twist hard=flap 是拍动|wrench open · a pipe wrench|silent w: *wrench*|w 不发音
      mangle|a car in a crash;paper in a machine;French words|to mangle is to crush out of shape; to bend is to make curved|mangle 是压坏；bend 是弯曲|curled/curls=to curl is to form a round shape, not to crush=curl 是卷曲;flapped/flaps=to flap is to move like wings, not to crush=flap 是拍动|a mangled car · mangle words|ends *-gle*|以 *-gle* 结尾
      rip|a letter;jeans on a nail;pages from a book|to rip is to tear fast; to cut uses a blade|rip 是撕；cut 是切|curled/curl=to curl is to form a round shape, not to tear=curl 是卷曲;flapped/flap=to flap is to move like wings, not to tear=flap 是拍动|rip open · rip your jeans|double p: *ripped*|*ripped* 中 p 双写
      slash|prices in a sale;a path through grass;journey times|to slash is to cut with a sweep or cut prices hard; to reduce is to make smaller|slash 是砍、大幅削减；reduce 是减少|curled/curl=to curl is to form a round shape, not to cut=curl 是卷曲;flapped/flap=to flap is to move like wings, not to cut=flap 是拍动|slash prices · slash a path|ends *-sh*|以 *-sh* 结尾
      slap|a mosquito;paint on a wall;waves on a boat|to slap is to hit with a flat hand; to punch is to hit with a fist|slap 是用手掌拍；punch 是用拳打|curled=to curl is to form a round shape, not to hit=curl 是卷曲;blasted=to blast is to explode or roar, not to hit with a hand=blast 是爆破;flapped=to flap is to move like wings, not to put paint on=flap 是拍动;punched=to punch is to hit with a fist, waves have no fists=punch 是拳打|slap on · slap a mosquito|double p: *slapped*|*slapped* 中 p 双写
      punch|a ticket;two holes in paper;a heavy bag|to punch is to hit with a fist or make a hole; to press is to push steadily|punch 是拳打、打孔；press 是按|curled/Curl=to curl is to form a round shape, not to make a hole=curl 是卷曲;flapped/Flap=to flap is to move like wings, not to make a hole=flap 是拍动|punch a hole · punch a bag|ends *-nch*|以 *-nch* 结尾
      whip|cream in peaks;hair across a face;a phone for a photo|to whip is to beat fast or move suddenly; to stir is to mix slowly|whip 是搅打、猛地移动；stir 是搅拌|curl/Curl/curled=to curl is to form a round shape, not to beat cream=curl 是卷曲;rip/Rip/ripped=to rip is to tear, not to beat cream=rip 是撕;mangled=to mangle is to crush, not to move fast=mangle 是压坏|whip cream · whip out|double p: *whipped*|*whipped* 中 p 双写
      flap|a bird's wings;flags in the wind;a torn poster|to flap is to move up and down; to wave is to move a hand to greet|flap 是拍动；wave 是挥手|ripped/rip=to rip is to tear, not to move up and down=rip 是撕;slashed/slash=to slash is to cut, not to move up and down=slash 是砍;punched=to punch is to hit or make a hole, not to move in the wind=punch 是打孔|flap its wings · flags flapping|double p: *flapped*|*flapped* 中 p 双写
      curl|a cat by a fire;chimney smoke;long dark hair|to curl is to form a round shape; to roll is to turn over and over|curl 是卷曲；roll 是滚动|ripped/rip=to rip is to tear, not to form a round shape=rip 是撕;slashed/slash=to slash is to cut, not to form a round shape=slash 是砍;punched=to punch is to hit, not to rise in rings=punch 是打孔;slaps=a slap is a hit, not hair=slap 是拍;punches=a punch is a hit, not hair=punch 是拳打|curl up · curly hair|*curl*, *curly*|*curl*、*curly*
      blast|a tunnel through a mountain;music next door;cold air through a door|to blast is to explode or roar; to burst is to break open suddenly|blast 是爆破、大声播放；burst 是爆裂|curled/curl=to curl is to form a round shape, not to explode=curl 是卷曲;flapped/flap=to flap is to move like wings, not to explode=flap 是拍动;wrenched=to wrench is to twist hard, not to make loud music=wrench 是猛拧|blast a tunnel · a blast of air|*blast* ends *-st*|以 *-st* 结尾
    `,
  },
});

const strikingAndShifting = vocabularyTopic({
  id: "c2-words-twisting-and-tearing-2",
  title: t("Twisting and tearing, 2", "扭与撕（二）"),
  summary: t(
    "Striking, sticking out and handing out: bombard, rebound, protrude, adjoin, elongate, lodge, dislodge, dispense, a dispensary and adulterate.",
    "轰击、突出与分发：轰炸、弹回、突出、毗邻、拉长、卡住、移走、分发、药房和掺假。",
  ),
  intro: t(
    "To **bombard** is to attack with many bombs or shells, or with many questions. To **rebound** is to bounce back after hitting something. To **protrude** is to stick out, and rooms that **adjoin** are next to each other and joined. To **elongate** is to make longer. Something that **lodges** gets stuck in a place, and to **dislodge** it is to knock or force it out. To **dispense** is to give out, as a machine dispenses drinks, and a **dispensary** is a place where medicines are given out. To **adulterate** food is to make it poorer by adding something cheaper.",
    "**bombard**（轰炸）是用大量炸弹或炮弹攻击，也指连珠炮似地提问。**rebound**（弹回）是撞到东西后弹回来。**protrude**（突出）是伸出来；**adjoin**（毗邻）的房间彼此相邻相连。**elongate**（拉长）是使变长。东西 **lodge**（卡住）是卡在某处；**dislodge**（移走）是把它撞出或弄出来。**dispense**（分发）是发放，比如机器出饮料；**dispensary**（药房）是发药的地方。**adulterate**（掺假）食物是掺入便宜的东西使其变差。",
  ),
  prerequisites: ["c2-words-twisting-and-tearing-1", "c1-words-force-and-damage-2"],
  words: [
    word(
      "bombard bombards bombarded bombarding",
      "to attack a place with many bombs or shells; to direct a great many questions or messages at someone",
      "轰炸；连珠炮似地提问",
      "Reporters {bombarded} the coach with questions after the match.|elongated adjoined | The city was {bombarded} for weeks during the war.|elongated adjoined | Every day, we are {bombarded} with adverts.|elongated adjoined",
      "elongate adjoin",
    ),
    word(
      "rebound rebounds rebounded rebounding",
      "to bounce back after hitting something",
      "弹回；反弹",
      "The ball {rebounded} off the post and into the goal.|adjoined elongated | Prices fell in spring but {rebounded} in summer.|adjoined elongated | The basketball player caught the {rebound} and scored.|dispensary adulteration",
      "adjoin elongate",
    ),
    word(
      "protrude protrudes protruded protruding protrusion",
      "to stick out from a surface or an edge",
      "突出；伸出",
      "A nail {protruded} from the wall, so I hammered it in.|dispensed adulterated | The rock {protrudes} from the cliff like a shelf.|dispenses adulterates | The fish has {protruding} eyes on the top of its head.|dispensing adulterating",
      "dispense adulterate",
    ),
    word(
      "adjoin adjoins adjoined adjoining",
      "to be next to something and joined to it",
      "毗邻；邻接",
      "The kitchen {adjoins} the dining room.|bombards dispenses | We booked {adjoining} rooms so the children were next door.|bombarding dispensing | A small park {adjoins} the school.|bombards dispenses",
      "bombard dispense",
    ),
    word(
      "elongate elongates elongated elongating",
      "to make or become longer",
      "拉长；伸长",
      "In the painting, the faces are {elongated} and thin.|bombarded adulterated | A giraffe's neck is {elongated} to reach high leaves.|bombarded adulterated | Shadows {elongate} in the evening sun.|bombard dispense",
      "bombard adulterate",
    ),
    word(
      "lodge lodges lodged lodging",
      "to become stuck firmly in a place; to stay in someone's house and pay rent",
      "卡住；寄宿",
      "A fish bone {lodged} in his throat.|dispensed bombarded | The kite {lodged} in the top of a tree.|dispensed rebounded | As a student, she {lodged} with an old couple.|dispensed protruded",
      "dispense rebound",
      "dislodge",
    ),
    word(
      "dislodge dislodges dislodged dislodging",
      "to knock or force something out of the place where it was stuck",
      "移走；使脱离",
      "He shook the tree to {dislodge} the ball.|adjoin elongate | The storm {dislodged} tiles from the roof.|adjoined elongated | It took three people to {dislodge} the rock from the path.|adjoin elongate",
      "adjoin elongate",
      "lodge",
    ),
    word(
      "dispense dispenses dispensed dispensing dispenser",
      "to give out something to people, such as medicine or drinks",
      "分发；提供",
      "The machine {dispenses} hot drinks and soup.|protrudes adjoins | The pharmacist {dispensed} the medicine with care.|protruded adjoined | Fill the soap {dispenser} by the sink.|protrusion dispensary",
      "protrude adjoin",
    ),
    word(
      "dispensary dispensaries",
      "a place, often in a hospital or school, where medicines are given out",
      "药房；配药处",
      "The nurse fetched the pills from the {dispensary}.|protrusion rebound | The village {dispensary} is open every morning.|protrusion rebound | Medicines are kept locked in the {dispensary}.|protrusion rebound",
      "protrusion rebound",
    ),
    word(
      "adulterate adulterates adulterated adulterating unadulterated",
      "to make food or drink poorer by secretly adding something cheaper",
      "掺假；掺杂",
      "Dishonest sellers {adulterated} the milk with water.|rebounded protruded | Spices are sometimes {adulterated} with sawdust.|rebounded protruded | It was pure, {unadulterated} joy to see the sea.|elongated adjoining",
      "rebound protrude",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Reporters *bombard* a coach *with* questions; a ball *rebounds* off a post; a nail *protrudes*; a kitchen *adjoins* a dining room; a bone *lodges* in a throat; you *dislodge* a ball from a tree; a machine *dispenses* drinks.",
        "记者用问题 *bombard* 教练；球从门柱 *rebound*；钉子 *protrude*；厨房 *adjoin* 餐厅；鱼刺 *lodge* 在喉咙；从树上 *dislodge* 球；机器 *dispense* 饮料。",
      ),
      meaning: t(
        "To *elongate* is to make longer; a *dispensary* gives out medicine; to *adulterate* is to spoil food with something cheaper; *unadulterated* means pure.",
        "*elongate* 是拉长；*dispensary* 是药房；*adulterate* 是掺假；*unadulterated* 是纯粹的。",
      ),
      spell: t(
        "*Dislodge* is *dis-* + *lodge*; *adjoin* is *ad-* + *join*; *dispensary* ends *-ary*; *elongate* has one l.",
        "*dislodge* 是 *dis-* 加 *lodge*；*adjoin* 是 *ad-* 加 *join*；*dispensary* 以 *-ary* 结尾；*elongate* 一个 l。",
      ),
    },
    notes: `
      bombard|a coach after a match;a city in war;adverts every day|to bombard is to attack with many things; to attack can be a single blow|bombard 是轰炸、连珠炮似地提问；attack 是攻击|elongated=to elongate is to make longer, not to attack=elongate 是拉长;adjoined=to adjoin is to be next to, not to attack=adjoin 是毗邻|bombard with questions · bombarded by|*bomb* + *-ard*|*bomb* 加 *-ard*
      rebound|a ball off a post;prices in summer;a basketball player|to rebound is to bounce back; to return is to come back|rebound 是弹回；return 是返回|adjoined=to adjoin is to be next to, not to bounce=adjoin 是毗邻;elongated=to elongate is to make longer, not to bounce=elongate 是拉长;dispensary=a dispensary gives out medicine, it is not caught=dispensary 是药房;adulteration=adulteration is adding cheap things, it is not caught=adulterate 是掺假|rebound off · on the rebound|*re-* + *bound*|*re-* 加 *bound*
      protrude|a nail in a wall;a rock like a shelf;a fish's eyes|to protrude is to stick out; to project can also mean to stick out, or to throw light|protrude 是突出；project 是突出、投射|dispensed/dispenses/dispensing=to dispense is to give out, not to stick out=dispense 是分发;adulterated/adulterates/adulterating=to adulterate is to spoil food, not to stick out=adulterate 是掺假|protruding eyes · protrude from|*pro-* + *trude*|*pro-* 加 *trude*
      adjoin|a kitchen and a dining room;rooms next door;a park and a school|to adjoin is to be next to and joined; to join is to bring together|adjoin 是毗邻；join 是连接|bombards/bombarding=to bombard is to attack, not to be next to=bombard 是轰炸;dispenses/dispensing=to dispense is to give out, not to be next to=dispense 是分发|adjoining rooms · adjoin the school|*ad-* + *join*|*ad-* 加 *join*
      elongate|thin faces in a painting;a giraffe's neck;evening shadows|to elongate is to make longer; to extend is to make longer or reach further|elongate 是拉长；extend 是延长|bombarded/bombard=to bombard is to attack, not to make longer=bombard 是轰炸;adulterated=to adulterate is to spoil food, not to make longer=adulterate 是掺假;dispense=to dispense is to give out, not to grow longer=dispense 是分发|an elongated shape · shadows elongate|one l: *e-lon-gate*|一个 l
      lodge|a fish bone in a throat;a kite in a tree;a student with a couple|to lodge is to get stuck or to stay in a home; to dislodge is to remove|lodge 是卡住、寄宿；dislodge 是移走|dispensed=to dispense is to give out, not to get stuck=dispense 是分发;bombarded=to bombard is to attack, not to get stuck=bombard 是轰炸;rebounded=to rebound is to bounce back, the opposite of getting stuck=rebound 是弹回;protruded=to protrude is to stick out, not to stay with someone=protrude 是突出|lodge in · lodge with|*lodge* ends *-dge*|以 *-dge* 结尾
      dislodge|a ball in a tree;roof tiles in a storm;a rock on a path|to dislodge is to force out; to remove is to take away|dislodge 是移走；remove 是去除|adjoin/adjoined=to adjoin is to be next to, not to knock out=adjoin 是毗邻;elongate/elongated=to elongate is to make longer, not to knock out=elongate 是拉长|dislodge a stone · dislodge tiles|*dis-* + *lodge*|*dis-* 加 *lodge*
      dispense|hot drinks and soup;a pharmacist;soap by the sink|to dispense is to give out; to distribute is to share among many|dispense 是分发；distribute 是分配|protrudes/protruded=to protrude is to stick out, not to give out=protrude 是突出;adjoins/adjoined=to adjoin is to be next to, not to give out=adjoin 是毗邻;protrusion=a protrusion sticks out, it holds no soap=protrude 是突出;dispensary=a dispensary is a room, not a soap holder=dispensary 是药房|dispense medicine · a soap dispenser|*dis-* + *pense*|*dis-* 加 *pense*
      dispensary|pills for a nurse;a village every morning;locked medicines|a dispensary gives out medicine; a pharmacy also sells it|dispensary 是配药处；pharmacy 是药店|protrusion=a protrusion is something that sticks out, not a place=protrude 是突出;rebound=a rebound is a bounce, not a place=rebound 是弹回|the hospital dispensary · a village dispensary|ends *-ary*|以 *-ary* 结尾
      adulterate|milk and water;spices and sawdust;pure joy at the sea|to adulterate is to spoil with something cheap; to dilute is to make thinner with water|adulterate 是掺假；dilute 是稀释|rebounded=to rebound is to bounce back, not to spoil food=rebound 是弹回;protruded=to protrude is to stick out, not to spoil food=protrude 是突出;elongated=elongated means made longer, not pure=elongate 是拉长;adjoining=adjoining means next to, not pure=adjoin 是毗邻|adulterated food · unadulterated joy|*adulter-* + *-ate*|以 *-ate* 结尾
    `,
  },
});

/** topics are the word topics of twisting and tearing. */
export const topics: readonly TopicDef[] = [sharpMoves, strikingAndShifting].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [sharpMoves, strikingAndShifting].map((v) => v.batch);
