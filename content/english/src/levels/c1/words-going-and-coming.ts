// C1 words of going and coming: ways of walking and moving, and setting off, arriving and finding
// the way (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const ways = vocabularyTopic({
  id: "c1-words-going-and-coming-1",
  title: t("Going and coming, 1", "来与去（一）"),
  summary: t(
    "Ways of walking and moving: stroll, amble, saunter and trudge; plod, roam, meander and scurry; scramble and hurtle.",
    "走路与移动的方式：散步、漫步、闲逛和跋涉；艰难地走、漫游、蜿蜒和疾走；攀爬和猛冲。",
  ),
  intro: t(
    "You **stroll** along a beach after dinner, cows **amble** slowly to the barn, and a cat **saunters** past a dog without a care. You **trudge** home through deep snow, an old horse **plods** along a muddy track, wild horses **roam** freely, and a river **meanders** in wide loops. Mice **scurry** into a hole, you **scramble** up a rocky slope on hands and feet, and a sled **hurtles** down an icy hill.",
    "饭后你沿着海滩 **stroll**（散步），奶牛慢悠悠地 **amble**（漫步）回牛棚，猫若无其事地从狗旁 **saunters**（闲逛）。你在深雪里 **trudge**（跋涉）回家，老马沿着泥泞小道 **plods**（吃力地走），野马自由地 **roam**（漫游），河流绕着大弯 **meanders**（蜿蜒）。老鼠 **scurry**（急匆匆地跑）进洞，你手脚并用地 **scramble**（攀爬）上石坡，雪橇从冰坡上 **hurtles**（猛冲）而下。",
  ),
  prerequisites: ["c1-words-light-sound-and-fire-2"],
  words: [
    word(
      "stroll strolls strolled strolling",
      "to walk in a slow, relaxed way, or such a walk",
      "散步；闲逛",
      "We {strolled} along the beach after dinner.|sprinted raced | On Sundays, my grandparents take a {stroll} in the park.|marathon nap | They {strolled} through the market, looking at the stalls.|dashed galloped",
      "stall scroll",
    ),
    word(
      "amble ambles ambled ambling",
      "to walk slowly in a relaxed way",
      "漫步；缓行",
      "The cows {ambled} slowly toward the barn.|charged flew | He {ambled} down the lane, enjoying the sunshine.|rushed sprinted | We {ambled} along the river with no hurry at all.|dashed hurried",
      "ample ramble",
    ),
    word(
      "saunter saunters sauntered sauntering",
      "to walk in a slow, relaxed and confident way",
      "闲逛；大摇大摆地走",
      "He {sauntered} into class ten minutes late, as if nothing was wrong.|rushed crawled | The cat {sauntered} past the dog without a care.|fled scampered | Tourists {sauntered} through the square, eating ice cream.|hurried marched",
      "sauna canter",
    ),
    word(
      "trudge trudges trudged trudging",
      "to walk slowly with heavy steps because you are tired or the way is hard",
      "跋涉；拖着沉重的脚步走",
      "We {trudged} home through the deep snow.|skipped danced | Tired after the hike, they {trudged} up the last hill.|bounced raced | He {trudged} to school in the pouring rain.|skated floated",
      "drudge grudge",
    ),
    word(
      "plod plods plodded plodding",
      "to walk slowly with heavy steps, or to work slowly and steadily",
      "吃力地走；慢慢地干",
      "The old horse {plodded} along the muddy track.|galloped soared | She {plods} through her homework one page at a time.|races breezes | The tired hikers {plodded} on toward the hut.|sprinted danced",
      "plot prod",
    ),
    word(
      "roam roams roamed roaming",
      "to move or travel freely without a fixed plan",
      "漫游；闲逛",
      "Wild horses {roam} freely across the plains.|sleep sit | As children, we {roamed} the woods all summer.|cleaned painted | Chickens {roam} around the farmyard during the day.|swim read",
      "foam room",
    ),
    word(
      "meander meanders meandered meandering",
      "to follow a slow, winding course",
      "蜿蜒而流；漫步",
      "The river {meanders} slowly through the valley in wide loops.|leaps shoots | We {meandered} through the old town with no plan.|marched rushed | The path {meanders} up the hill between the trees.|jumps dives",
      "wander remainder",
    ),
    word(
      "scurry scurries scurried scurrying",
      "to move quickly with short steps",
      "急匆匆地跑；疾走",
      "The mice {scurried} back into their hole.|strolled lounged | People {scurried} for shelter when the rain began.|lingered dawdled | Ants {scurry} across the kitchen floor.|float bloom",
      "curry hurry",
    ),
    word(
      "scramble scrambles scrambled scrambling",
      "to climb using hands and feet, to rush to get something, or to mix eggs while cooking",
      "攀爬；争抢；炒（蛋）",
      "We {scrambled} up the rocky slope on our hands and feet.|floated glided | The children {scrambled} to get the best seats.|waited yawned | {Scramble} the eggs with a fork.|Freeze Slice",
      "scrabble ramble",
    ),
    word(
      "hurtle hurtles hurtled hurtling",
      "to move very fast, often in a way that seems dangerous",
      "猛冲；飞驰",
      "The sled {hurtled} down the icy hill.|crawled drifted | A rock {hurtled} past us on the mountain path.|crept floated | The train {hurtled} through the tunnel at full speed.|dawdled tiptoed",
      "hurdle turtle",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *stroll*, *amble* and *saunter* in a relaxed way, *trudge* and *plod* with heavy steps, and *roam* freely.",
        "*stroll*、*amble* 和 *saunter* 都是悠闲地走，*trudge* 和 *plod* 是迈着沉重的步子，*roam* 是自由漫游。",
      ),
      meaning: t(
        "A river *meanders* in loops, mice *scurry* with quick little steps, you *scramble* up with hands and feet, and a sled *hurtles* very fast.",
        "河流 *meanders* 绕弯，老鼠 *scurry* 小步快跑，*scramble* 是手脚并用往上爬，雪橇 *hurtles* 飞驰。",
      ),
      spell: t(
        "*Plod* doubles to *plodded*; *scurry* changes y to i in *scurried*; *meander* has *ea*.",
        "*plod* 双写成 *plodded*；*scurry* 在 *scurried* 中 y 变 i；*meander* 含 *ea*。",
      ),
    },
    notes: `
      stroll|a beach after dinner;grandparents in a park;a market and its stalls|stroll is a relaxed walk; scroll is to move text on a screen|stroll 是散步；scroll 是滚动屏幕|sprinted=a walk after dinner isn't running fast=sprint 是冲刺;raced=after dinner you walk slowly=race 是赛跑;marathon=grandparents on Sunday don't run a long race=marathon 是马拉松;nap=you don't take a nap in a park on a walk=nap 是小睡;dashed=looking at stalls needs a slow pace=dash 是猛冲;galloped=people don't gallop through a market=gallop 是飞奔|take a stroll · stroll along|*stroll* has a double l|*stroll* 有两个 l
      amble|cows to the barn;a lane in the sunshine;a river with no hurry|amble walks slowly; ample is more than enough|amble 是漫步；ample 是充足的|charged=cows going slowly aren't rushing at something=charge 是冲;flew=cows can't fly=fly 是飞;rushed=enjoying the sunshine isn't hurrying=rush 是匆忙;sprinted=a sunny lane walk isn't a sprint=sprint 是冲刺;dashed=no hurry means no running=dash 是猛冲;hurried=with no hurry, you don't hurry=hurry 是赶紧|amble along · amble down|*amble* ends in *-ble*|*amble* 以 *-ble* 结尾
      saunter|late into class;a cat past a dog;tourists with ice cream|saunter walks slowly and confidently; a sauna is a hot room|saunter 是闲逛；sauna 是桑拿|rushed=acting as if nothing was wrong isn't hurrying=rush 是匆忙;crawled=walking in late with no worry isn't crawling=crawl 是爬;fled=a cat without a care doesn't run away=flee 是逃走;scampered=a careless cat doesn't run off quickly=scamper 是蹦跳着跑;hurried=tourists eating ice cream aren't in a hurry=hurry 是赶紧;marched=tourists eating ice cream don't march=march 是行进|saunter in · saunter past|*saunter* has *au*|*saunter* 含 *au*
      trudge|deep snow;a last hill after a hike;pouring rain|trudge walks heavily; a grudge is a feeling of resentment|trudge 是跋涉；grudge 是怨恨|skipped=deep snow makes walking heavy=skip 是蹦跳;danced=you don't dance home through deep snow=dance 是跳舞;bounced=tired hikers don't bounce=bounce 是弹跳;raced=tired hikers don't race=race 是飞奔;skated=you don't skate in pouring rain=skate 是滑冰;floated=you can't float to school=float 是漂浮|trudge through · trudge home|*trudge* ends in *-dge*|*trudge* 以 *-dge* 结尾
      plod|an old horse on mud;homework page by page;tired hikers|plod moves slowly and heavily; prod pokes|plod 是吃力地走；prod 是戳|galloped=an old horse on mud is slow=gallop 是飞奔;soared=horses don't fly high=soar 是翱翔;races=one page at a time isn't fast=race 是飞速完成;breezes=slow page-by-page work isn't easy and quick=breeze 是轻松完成;sprinted=tired hikers don't sprint=sprint 是冲刺;danced=tired hikers don't dance=dance 是跳舞|plod along · plod through|*plod*, *plodded*|*plod* 变 *plodded*
      roam|wild horses on the plains;woods all summer;chickens in a farmyard|roam moves freely; foam is bubbles|roam 是漫游；foam 是泡沫|sleep=horses that move freely aren't sleeping=sleep 是睡;sit=horses moving across plains don't sit=sit 是坐;cleaned=children playing in woods don't clean them=clean 是打扫;painted=children don't paint the woods=paint 是涂;swim=chickens don't swim=swim 是游;read=chickens can't read=read 是读|roam freely · roam the woods|*roam* has *oa*|*roam* 含 *oa*
      meander|a river in loops;an old town with no plan;a path between trees|meander winds slowly; wander walks with no aim|meander 是蜿蜒；wander 是漫无目的地走|leaps=a river in wide loops moves slowly=leap 是跳;shoots=a winding river doesn't shoot along=shoot 是射出;marched=no plan means no marching=march 是行进;rushed=wandering with no plan isn't hurrying=rush 是匆忙;jumps=a path doesn't jump=jump 是跳;dives=a path going up a hill doesn't dive=dive 是潜水|meander through · a meandering river|*meander* has *ea*|*meander* 含 *ea*
      scurry|mice into a hole;people in the rain;ants on a floor|scurry moves fast with short steps; curry is a spicy dish|scurry 是疾走；curry 是咖喱|strolled=frightened mice run quickly=stroll 是散步;lounged=mice running into a hole aren't relaxing=lounge 是闲躺;lingered=rain makes people hurry, not stay=linger 是逗留;dawdled=people in rain don't move slowly=dawdle 是磨蹭;float=ants can't float across a floor=float 是漂浮;bloom=ants don't flower=bloom 是开花|scurry away · scurry for shelter|*scurry*, *scurried*|*scurry* 变 *scurried*
      scramble|a rocky slope;the best seats;eggs with a fork|scramble climbs or rushes; scrabble scratches about|scramble 是攀爬；scrabble 是乱抓|floated=using hands and feet isn't floating=float 是漂浮;glided=climbing on hands and feet isn't smooth gliding=glide 是滑翔;waited=rushing for the best seats isn't waiting=wait 是等待;yawned=children rushing for seats aren't sleepy=yawn 是打哈欠;freeze/Freeze=you mix eggs with a fork, not freeze them=freeze 是冷冻;slice/Slice=raw eggs can't be sliced=slice 是切片|scramble up · scrambled eggs|*scramble* ends in *-ble*|*scramble* 以 *-ble* 结尾
      hurtle|a sled on ice;a rock on a mountain;a train in a tunnel|hurtle moves dangerously fast; a hurdle is a fence to jump|hurtle 是猛冲；hurdle 是跨栏|crawled=a sled on ice goes fast=crawl 是爬;drifted=a fast sled doesn't drift gently=drift 是漂流;crept=a falling rock doesn't creep=creep 是悄悄地移动;floated=a rock doesn't float in the air=float 是漂浮;dawdled=a train at full speed isn't slow=dawdle 是磨蹭;tiptoed=trains can't tiptoe=tiptoe 是踮脚走|hurtle down · hurtle past|*hurtle* ends in *-tle*|*hurtle* 以 *-tle* 结尾
    `,
  },
});

const journeys = vocabularyTopic({
  id: "c1-words-going-and-coming-2",
  title: t("Going and coming, 2", "来与去（二）"),
  summary: t(
    "Setting off, arriving and finding the way: embark, disembark, descend and ascend; retrace, astray, homeward and overboard; steer and detour.",
    "出发、到达与找路：登船、下船、下降和上升；折回、迷路、回家的和落水；驾驶和绕道。",
  ),
  intro: t(
    "Passengers **embark** on a ship and **disembark** when it docks, a plane **descends** toward the airport, and a balloon **ascends** into the sky. You **retrace** your steps to find your keys, a letter that goes **astray** never arrives, a **homeward** journey takes you back home, and a hat that blows **overboard** falls from a boat into the water. You **steer** a boat into a harbor, and you take a **detour** when a road is closed.",
    "乘客登船是 **embark**，船靠岸后 **disembark**（下船），飞机朝机场 **descends**（下降），气球 **ascends**（上升）入空。你 **retrace**（沿原路折回）去找钥匙，**astray**（丢失）的信永远到不了，**homeward**（回家的）旅程带你回家，帽子吹 **overboard**（落水）就是从船上掉进水里。你把船 **steer**（驾驶）进港，路封了就走 **detour**（绕道）。",
  ),
  prerequisites: ["c1-words-going-and-coming-1"],
  words: [
    word(
      "embark embarks embarked embarking",
      "to get onto a ship or plane, or to start something new and important",
      "登船；着手",
      "The passengers {embarked} at the harbor early in the morning.|slept cooked | She {embarked} on a new career as a nurse.|argued slept | We {embarked} on a three-week journey across the country.|frowned leaned",
      "embargo remark",
    ),
    word(
      "disembark disembarks disembarked disembarking",
      "to get off a ship or plane",
      "下船；下飞机",
      "Passengers may {disembark} when the ship has docked.|board sail | We {disembarked} on the island and walked to the hotel.|boarded launched | Please stay seated until the plane stops and it is time to {disembark}.|board fly",
      "dismiss disband",
    ),
    word(
      "descend descends descended descending",
      "to go or come down",
      "下降；下来",
      "The plane began to {descend} toward the airport.|climb rise | We {descended} the stairs to the basement.|climbed mounted | Darkness {descended} over the village.|rose bloomed",
      "decent defend",
    ),
    word(
      "ascend ascends ascended ascending",
      "to go or come up",
      "上升；登上",
      "The climbers {ascended} the mountain in two days.|dug sank | The balloon {ascended} slowly into the sky.|sank melted | The numbers are in {ascending} order, from smallest to biggest.|falling random",
      "assent attend",
    ),
    word(
      "retrace retraces retraced retracing",
      "to go back the same way you came",
      "沿原路折回；追溯",
      "I lost my keys, so I {retraced} my steps to the shop.|forgot hid | We {retraced} the path back to the car.|blocked painted | The film {retraces} the explorer's journey across Antarctica.|forgets ignores",
      "retract replace",
    ),
    word(
      "astray",
      "away from the right path or place",
      "迷路；丢失；误入歧途",
      "The letter went {astray} and never arrived.|home ahead | The sheep had gone {astray} on the hill.|asleep aboard | Bad advice led him {astray}.|upward inside",
      "astride array",
    ),
    word(
      "homeward",
      "going toward home",
      "回家的；向家的",
      "After six months at sea, the ship turned {homeward}.|seaward outward | Birds fly {homeward} to their nests at dusk.|downward sideways | At the end of the school trip, everyone slept on the {homeward} bus.|upward forward",
      "homework awkward",
    ),
    word(
      "overboard",
      "over the side of a boat into the water, or too far",
      "落水；过分",
      "A gust of wind swept his hat {overboard}.|ashore indoors | The sailor fell {overboard} and had to be pulled out of the sea.|asleep upstairs | Don't go {overboard} with the decorations: we only need a few.|outside abroad",
      "cardboard overload",
    ),
    word(
      "steer steers steered steering",
      "to control the direction of a vehicle, or to guide something",
      "驾驶；引导",
      "He {steered} the boat carefully into the harbor.|sank painted | She {steered} the conversation away from her exam results.|sang dropped | Hold the {steering} wheel with both hands.|cooking painting",
      "steel stare",
    ),
    word(
      "detour detours detoured detouring",
      "a longer way you take to avoid something or visit something, or to take one",
      "绕道；绕行",
      "The road was closed, so we took a {detour} through the village.|nap bath | We made a short {detour} to see the waterfall.|lunch speech | The bus had to {detour} around the flooded street.|swim sleep",
      "devour contour",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *embark* to get on and *disembark* to get off, *descend* to go down and *ascend* to go up, and *retrace* your steps to go back.",
        "*embark* 是上船，*disembark* 是下船，*descend* 是下降，*ascend* 是上升，*retrace* 是沿原路折回。",
      ),
      meaning: t(
        "*Astray* is off the right path, *homeward* is toward home, *overboard* is off a boat into the water, you *steer* to guide, and a *detour* is a longer way around.",
        "*astray* 是偏离正路，*homeward* 是朝家的方向，*overboard* 是从船上落水，*steer* 是掌舵引导，*detour* 是绕远路。",
      ),
      spell: t(
        "*Descend* and *ascend* have *sc*; *steer* has *ee*; *disembark* is *dis-* + *embark*.",
        "*descend* 和 *ascend* 含 *sc*；*steer* 含 *ee*；*disembark* 是 *dis-* 加 *embark*。",
      ),
    },
    notes: `
      embark|passengers at a harbor;a new career;a three-week journey|embark gets on or begins; remark is to say something|embark 是登船或着手；remark 是评论|slept=passengers at the harbor in the morning get on a ship=sleep 是睡;cooked=passengers don't cook at the harbor=cook 是做饭;argued=starting a new career isn't arguing=argue 是争论;slept=you don't sleep on a career=sleep 是睡;frowned=you start a journey, you don't frown on it=frown 是皱眉;leaned=a journey isn't something to lean on=lean 是倚靠|embark on · embark at|*embark* ends in *-ark*|*embark* 以 *-ark* 结尾
      disembark|a docked ship;walking to a hotel on an island;a plane that has stopped|disembark gets off; dismiss sends away|disembark 是下船；dismiss 是解散|board=once a ship has docked, passengers get off, not on=board 是登上;sail=a docked ship isn't sailing=sail 是航行;boarded=walking to a hotel means you got off=board 是登上;launched=you don't launch an island=launch 是发射;board=when the plane has stopped, people get off=board 是登机;fly=passengers don't fly when the plane stops=fly 是飞|disembark from · disembark at|*dis-* + *embark*|*dis-* 加 *embark*
      descend|a plane toward an airport;stairs to a basement;darkness over a village|descend goes down; decent is good enough|descend 是下降；decent 是像样的|climb=a plane landing goes down=climb 是爬升;rise=a plane coming in to land doesn't rise=rise 是上升;climbed=a basement is below=climb 是爬;mounted=you go down to a basement=mount 是登上;rose=darkness falls at night=rise 是升起;bloomed=darkness doesn't flower=bloom 是开花|descend the stairs · night descended|*de-* + *scend*|*de-* 加 *scend*
      ascend|climbers on a mountain;a balloon in the sky;numbers from small to big|ascend goes up; assent is agreement|ascend 是上升；assent 是同意|dug=climbers go up, not dig=dig 是挖;sank=climbers going up the mountain don't sink=sink 是下沉;sank=a balloon rises into the sky=sink 是下沉;melted=balloons don't melt=melt 是融化;falling=smallest to biggest goes up=falling 是下降的;random=smallest to biggest isn't random=random 是随机的|ascend the mountain · ascending order|*a-* + *scend*|*a-* 加 *scend*
      retrace|lost keys;a path back to a car;an explorer's journey|retrace goes back the same way; retract takes back|retrace 是折回；retract 是收回|forgot=looking for keys means going back, not forgetting=forget 是忘记;hid=you don't hide your steps=hide 是藏;blocked=walking back to the car isn't blocking the path=block 是阻挡;painted=you don't paint a path back=paint 是涂;forgets=a film about a journey follows it=forget 是忘记;ignores=a film about a journey doesn't ignore it=ignore 是忽略|retrace your steps · retrace a journey|*re-* + *trace*|*re-* 加 *trace*
      astray|a letter that never arrived;sheep on a hill;bad advice|astray is off the right path; array is an ordered group|astray 是迷路；array 是一系列|home=a letter that never arrived didn't go home=home 是回家;ahead=a lost letter didn't go forward=ahead 是向前;asleep=sheep that are lost aren't sleeping=asleep 是睡着的;aboard=sheep on a hill aren't on a ship=aboard 是在船上;upward=bad advice doesn't lead you up=upward 是向上;inside=bad advice doesn't lead you indoors=inside 是在里面|go astray · lead astray|*a-* + *stray*|*a-* 加 *stray*
      homeward|a ship after six months;birds at dusk;a school trip's end|homeward is toward home; homework is school work at home|homeward 是回家的；homework 是家庭作业|seaward=after six months at sea, a ship goes back=seaward 是朝海的;outward=a ship coming back isn't going out=outward 是向外的;downward=birds going to their nests go home=downward 是向下的;sideways=birds going to nests don't fly sideways=sideways 是侧向的;upward=a bus at the trip's end goes home=upward 是向上的;forward=a returning bus is the homeward one=forward 是向前的|homeward bound · the homeward journey|*home* + *-ward*|*home* 加 *-ward*
      overboard|a hat in the wind;a sailor pulled from the sea;too many decorations|overboard is over the side of a boat, or too far; overload is too much weight|overboard 是落水或过分；overload 是超载|ashore=a hat blown from a boat lands in the water=ashore 是在岸上;indoors=a hat swept by wind on a boat goes into the sea=indoors 是在室内;asleep=a sailor pulled from the sea fell into it=asleep 是睡着的;upstairs=a sailor pulled from the sea didn't go upstairs=upstairs 是在楼上;outside=*go outside with decorations* isn't doing too much=outside 是在外面;abroad=decorations don't go abroad=abroad 是在国外|fall overboard · go overboard|*over* + *board*|*over* 加 *board*
      steer|a boat into a harbor;a conversation;a wheel with both hands|steer guides direction; steel is a metal|steer 是驾驶；steel 是钢|sank=a boat brought carefully into harbor didn't sink=sink 是沉没;painted=you guide a boat, not paint it, into harbor=paint 是涂;sang=you guide a talk, not sing it, away from exams=sing 是唱;dropped=you can't drop a conversation away from something=drop 是放弃;cooking=a car has a steering wheel, not a cooking wheel=cook 是烹调;painting=you hold the steering wheel to drive=paint 是涂|steer the boat · steering wheel|*steer* has *ee*|*steer* 含 *ee*
      detour|a closed road;a waterfall;a flooded street|a detour is a longer way around; devour is to eat hungrily|detour 是绕道；devour 是狼吞虎咽|nap=a closed road means a different route, not a sleep=nap 是小睡;bath=a closed road doesn't make you bathe=bath 是洗澡;lunch=going to see a waterfall is a change of route=lunch 是午餐;speech=you don't make a speech to see a waterfall=speech 是演讲;swim=a bus can't swim=swim 是游泳;sleep=a bus doesn't sleep around a street=sleep 是睡|take a detour · make a detour|*de-* + *tour*|*de-* 加 *tour*
    `,
  },
});

/** topics are the word topics of going and coming. */
export const topics: readonly TopicDef[] = [ways, journeys].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [ways, journeys].map((v) => v.batch);
