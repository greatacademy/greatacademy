// C1 words of sport and leisure: the events of sport, and the things people do outdoors and for fun
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const sport = vocabularyTopic({
  id: "c1-words-sport-and-leisure-1",
  title: t("Sport and leisure, 1", "体育与休闲（一）"),
  summary: t(
    "The events of sport: athletics, judo, archery and fencing; a javelin, a hurdle, a sprinter and a triathlon; a semifinal and an entrant.",
    "体育项目：田径、柔道、射箭和击剑；标枪、跨栏、短跑运动员和铁人三项；半决赛和参赛者。",
  ),
  intro: t(
    "**Athletics** is running, jumping and throwing, and an **athletic** person is strong and fit. In **judo**, you throw your opponent, in **archery**, you shoot arrows, and in **fencing**, you fight with thin swords. A **javelin** is a light spear thrown for distance, and a **hurdle** is a frame that runners jump over. A **sprinter** runs short races very fast, and a **triathlon** is a race of swimming, cycling and running. The winners of the **semifinals** meet in the final, and each **entrant** is someone who takes part in a contest.",
    "**athletics**（田径）是跑、跳和投掷，**athletic**（健壮的）人强壮又健康。**judo**（柔道）是把对手摔倒，**archery**（射箭）是射箭，**fencing**（击剑）是用细剑对战。**javelin**（标枪）是比赛中投远的轻矛，**hurdle**（跨栏）是运动员要跳过的栏架。**sprinter**（短跑运动员）以极快的速度跑短距离，**triathlon**（铁人三项）是游泳、骑车和跑步组成的比赛。**semifinals**（半决赛）的胜者进入决赛，每个 **entrant**（参赛者）都参加比赛。",
  ),
  prerequisites: ["c1-words-media-2"],
  words: [
    word(
      "athletics athletic",
      "sports of running, jumping and throwing; strong, fit and good at sport",
      "田径运动；健壮的，擅长运动的",
      "She runs and jumps for the school {athletics} team.|archery fencing | Running, jumping and throwing are all part of {athletics}.|archery fencing | He is tall and {athletic}, with strong legs.|tedious satirical",
      "athlete aerobics",
    ),
    word(
      "judo",
      "a sport from Japan in which two people try to throw each other to the ground",
      "柔道",
      "In {judo}, you try to throw your opponent to the floor.|archery javelin | She wears a white belt to her {judo} class.|archery javelin | {Judo} uses throws and holds, not punches or kicks.|Archery Fencing",
      "karate wrestling",
    ),
    word(
      "archery",
      "the sport of shooting arrows from a bow at a target",
      "射箭（运动）",
      "In {archery}, you shoot arrows at a target.|fencing judo | He took up {archery} and bought his first bow.|fencing judo | The {archery} contest was won with a perfect shot to the center.|fencing hurdle",
      "archer arrow",
    ),
    word(
      "fencing",
      "the sport of fighting with thin swords; fences around land",
      "击剑（运动）；围栏",
      "In {fencing}, two players fight with thin swords and masks.|archery athletics | She wears a white mask and jacket for {fencing}.|archery athletics | The {fencing} match ended with a quick touch to the chest.|archery javelin",
      "fence boxing",
    ),
    word(
      "javelin javelins",
      "a long, light spear thrown as far as possible in sport",
      "标枪",
      "He threw the {javelin} over eighty meters.|hurdle sprinter | A {javelin} is a long, light spear thrown for distance.|hurdle triathlon | Her {javelin} landed point first in the grass.|hurdle semifinal",
      "spear discus",
    ),
    word(
      "hurdle hurdles",
      "a frame that runners jump over in a race; a problem to get past",
      "跨栏；障碍",
      "The runner jumped every {hurdle} without touching it.|javelin entrant | She won the 100-meter {hurdles}.|javelins entrants | Getting a visa was the last {hurdle} before the trip.|javelin triathlon",
      "huddle barrier",
    ),
    word(
      "sprinter sprinters",
      "a runner who races over short distances very fast",
      "短跑运动员",
      "The {sprinter} crossed the line in under ten seconds.|potter presenter | {Sprinters} race over short distances, like 100 meters.|Potters Presenters | The {sprinter} burst out of the blocks.|potter presenter",
      "sprint runner",
    ),
    word(
      "triathlon triathlons",
      "a race made of swimming, cycling and running",
      "铁人三项",
      "A {triathlon} has three parts: swimming, cycling and running.|semifinal javelin | She trained for a year to finish her first {triathlon}.|javelin hurdle | The {triathlon} begins with a swim in the lake.|javelin archery",
      "marathon decathlon",
    ),
    word(
      "semifinal semifinals semi-final semi-finals",
      "one of the two games or races whose winners play in the final",
      "半决赛",
      "The winner of the {semifinal} goes on to the final.|triathlon entrant | They lost in the {semifinals}, one step from the final.|triathlons entrants | Four teams are left for the {semifinals}.|hurdles entrants",
      "final quarterfinal",
    ),
    word(
      "entrant entrants",
      "a person who takes part in a race or contest",
      "参赛者；新加入者",
      "Every {entrant} in the race gets a number.|semifinal javelin | The contest had over two hundred {entrants}.|semifinals hurdles | The youngest {entrant} was only nine years old.|semifinal javelin",
      "entrance entry",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Athletics* is running, jumping and throwing; in *judo* you throw, in *archery* you shoot arrows, and in *fencing* you fight with swords.",
        "*athletics* 是跑、跳和投掷；*judo* 是摔，*archery* 是射箭，*fencing* 是用剑对战。",
      ),
      meaning: t(
        "A *javelin* is thrown and a *hurdle* is jumped; a *sprinter* runs short races; a *triathlon* has three parts; a *semifinal* comes before the final; an *entrant* takes part.",
        "*javelin* 是投的，*hurdle* 是跳的；*sprinter* 跑短距离；*triathlon* 有三个部分；*semifinal* 在决赛前；*entrant* 是参赛者。",
      ),
      spell: t(
        "*Athletics* is not *athelitics*: ath · LET · iks; *semifinal* is also *semi-final*; *entrant* is not *entrance*.",
        "*athletics* 读 ath · LET · iks，不加多余的 e；*semifinal* 也写作 *semi-final*；*entrant* 不是 *entrance*。",
      ),
    },
    notes: `
      athletics|running and jumping for a school team;running, jumping and throwing;tall with strong legs|athletics is the sport; athletic describes a strong, fit person|athletics 是田径；athletic 形容健壮的人|archery=an archery team shoots arrows, it doesn't run and jump=archery 是射箭;fencing=a fencing team fights with swords, and fencing isn't running or throwing=fencing 是击剑;tedious=*tall and tedious, with strong legs* doesn't describe a body=tedious 是乏味的;satirical=a person's legs don't mock anyone=satirical 是讽刺的|an athletics team · athletic build|*athlete* gives *athletics* and *athletic*|*athlete* 派生 *athletics* 和 *athletic*
      judo|throwing an opponent;a white belt;throws and holds|judo uses throws; karate uses punches and kicks|judo 是柔道；karate 是空手道|archery=archery shoots arrows, it doesn't throw people or use holds=archery 是射箭;javelin=a javelin is a spear, not a class with belts or a way to throw people=javelin 是标枪;Fencing=fencing uses swords, not throws and holds=fencing 是击剑|a judo class · a judo belt|*judo* comes from Japanese|*judo* 来自日语
      archery|arrows at a target;a first bow;a perfect shot|archery is the sport; an archer is the person|archery 是射箭；archer 是射手|fencing=fencing uses swords, not bows and arrows=fencing 是击剑;judo=judo throws people, it doesn't shoot at a target=judo 是柔道;hurdle=a hurdle contest is a race, not won with a shot=hurdle 是跨栏|take up archery · an archery contest|*archer* + *-y*|*archer* 加 *-y*
      fencing|thin swords and masks;a white mask and jacket;a touch to the chest|fencing is fighting with swords; boxing is fighting with fists|fencing 是击剑；boxing 是拳击|archery=archery shoots arrows, players don't fight each other with swords=archery 是射箭;athletics=running and jumping don't need swords or masks=athletics 是田径;javelin=*a javelin match* isn't a fight ending with a touch=javelin 是标枪|a fencing match · fencing sword|*fence* gives *fencing*|*fence* 派生 *fencing*
      javelin|eighty meters;a long light spear;landing point first|a javelin is a spear; a discus is a flat disk|javelin 是标枪；discus 是铁饼|hurdle=a hurdle is a frame you jump over, not a spear you throw=hurdle 是跨栏;sprinter=you don't throw a runner eighty meters=sprinter 是短跑运动员;triathlon=a triathlon is a race, not a spear=triathlon 是铁人三项;semifinal=a semifinal can't land point first in the grass=semifinal 是半决赛|throw the javelin · javelin thrower|*javelin* has one l|*javelin* 只有一个 l
      hurdle|jumping without touching;the 100-meter race;a visa before a trip|a hurdle is jumped over; a huddle is a close group|hurdle 是跨栏、障碍；huddle 是挤在一起|javelin/javelins=a spear is thrown, not jumped over, and it isn't a problem before a trip=javelin 是标枪;entrant/entrants=a runner doesn't jump over other people, and a person isn't a race=entrant 是参赛者;triathlon=a visa isn't a three-part race=triathlon 是铁人三项|clear a hurdle · the 100-meter hurdles|*hurdle* is not *huddle*|*hurdle* 不是 *huddle*
      sprinter|under ten seconds;short distances;out of the blocks|a sprinter runs short races; a runner may run any distance|sprinter 是短跑运动员；runner 是跑步者|potter/Potters=a potter makes pots, not races 100 meters=potter 是陶工;presenter/Presenters=a TV presenter doesn't burst out of the blocks=presenter 是主持人|a world-class sprinter · a sprinter's start|*sprint* + *-er*|*sprint* 加 *-er*
      triathlon|three parts;a year of training;a swim in the lake|a triathlon has three sports; a marathon is one long run|triathlon 是铁人三项；marathon 是马拉松|semifinal=a semifinal is a round, not swimming, cycling and running=semifinal 是半决赛;javelin=you throw a javelin, you don't finish it after a year or start it in a lake=javelin 是标枪;hurdle=one frame isn't something you train a year to finish=hurdle 是跨栏;archery=archery doesn't begin with a swim=archery 是射箭|finish a triathlon · a triathlon race|*tri-* means three|*tri-* 意为“三”
      semifinal|winners going on to the final;one step from the final;four teams left|a semifinal comes before the final; a quarterfinal comes before that|semifinal 是半决赛；quarterfinal 是四分之一决赛|triathlon/triathlons=a race of three sports isn't the round before a final=triathlon 是铁人三项;entrant/entrants=people take part in a round, they aren't the round=entrant 是参赛者;hurdles=four teams aren't left for jumps=hurdle 是跨栏|reach the semifinals · lose in the semifinal|also *semi-final*|也写作 *semi-final*
      entrant|a number in a race;two hundred in a contest;the youngest, nine years old|an entrant is a person; an entrance is a way in|entrant 是参赛者；entrance 是入口|semifinal/semifinals=a round doesn't get a number or have an age=semifinal 是半决赛;javelin=a spear isn't nine years old=javelin 是标枪;hurdles=*the contest had two hundred hurdles* misses that it counts people=hurdle 是跨栏|every entrant · new entrants|*enter* gives *entrant*|*enter* 派生 *entrant*
    `,
  },
});

const leisure = vocabularyTopic({
  id: "c1-words-sport-and-leisure-2",
  title: t("Sport and leisure, 2", "体育与休闲（二）"),
  summary: t(
    "Outdoors and for fun: a canoe and a paddle; scuba, a trampoline, a somersault and a tightrope; a mountaineer, a hiker, a campsite and a pastime.",
    "户外与娱乐：独木舟和桨；水肺潜水、蹦床、翻筋斗和走钢丝；登山者、徒步者、营地和消遣。",
  ),
  intro: t(
    "A **canoe** is a light, narrow boat that you move with a **paddle**. With **scuba** gear, divers breathe underwater. You bounce on a **trampoline**, and a **somersault** is a roll head over heels. An acrobat walks along a **tightrope** high in the air. A **mountaineer** climbs high mountains, while a **hiker** takes long walks in the country. A **campsite** is a place to put up tents, and a **pastime** is something you enjoy doing in your free time.",
    "**canoe**（独木舟）是轻而窄的小船，用 **paddle**（桨）划动。戴上 **scuba**（水肺）装备，潜水员可以在水下呼吸。你在 **trampoline**（蹦床）上弹跳，**somersault**（翻筋斗）是头朝下翻滚一圈。杂技演员在高空的 **tightrope**（钢丝）上行走。**mountaineer**（登山者）攀登高山，而 **hiker**（徒步者）在乡间远足。**campsite**（营地）是搭帐篷的地方，**pastime**（消遣）是你在空闲时喜欢做的事。",
  ),
  prerequisites: ["c1-words-sport-and-leisure-1"],
  words: [
    word(
      "canoe canoes",
      "a light, narrow boat moved with a paddle",
      "独木舟；皮划艇",
      "We paddled the {canoe} down the river.|trampoline tightrope | The {canoe} tipped over and we fell into the lake.|trampoline campsite | Two people can sit in this {canoe}, one behind the other.|trampoline tightrope",
      "canal kayak",
    ),
    word(
      "paddle paddles paddled paddling",
      "a short pole with a flat end for moving a small boat; to move a boat with one; to walk in shallow water",
      "桨；用桨划；蹚水",
      "Use the {paddle} to push the water behind you.|tightrope campsite | We {paddled} across the lake to the island.|somersaulted camped | The children {paddled} in the shallow water at the beach.|somersaulted camped",
      "oar pedal",
    ),
    word(
      "scuba",
      "equipment that lets a diver breathe underwater",
      "水肺；水下呼吸器",
      "With {scuba} gear, divers can breathe underwater.|trampoline tightrope | She learned {scuba} diving on holiday.|trampoline canoe | A {scuba} tank holds air for the dive.|trampoline paddle",
      "snorkel diving",
    ),
    word(
      "trampoline trampolines",
      "a sheet of strong cloth on springs that you bounce on",
      "蹦床",
      "The children bounced on the {trampoline} in the garden.|canoe tightrope | Gymnasts use a {trampoline} to jump high and spin.|canoe campsite | Never jump on a {trampoline} with shoes on.|canoe campsite",
      "trampolin bounce",
    ),
    word(
      "somersault somersaults somersaulted",
      "a roll of the body, head over heels",
      "翻筋斗；空翻",
      "He did a {somersault} into the pool.|campsite paddle | The gymnast {somersaulted} through the air.|paddled camped | Can you do a backward {somersault}?|paddle campsite",
      "cartwheel summersault",
    ),
    word(
      "tightrope tightropes",
      "a rope high above the ground that an acrobat walks along; a difficult balance",
      "钢丝；（比喻）两难处境",
      "The acrobat walked along the {tightrope} high above the crowd.|trampoline canoe | Walking a {tightrope} needs perfect balance.|canoe campsite | Leaders often walk a {tightrope} between two groups.|trampoline campsite",
      "rope tightly",
    ),
    word(
      "mountaineer mountaineers mountaineering",
      "a person who climbs high mountains; the sport of climbing them",
      "登山者；登山运动",
      "The {mountaineer} reached the snowy peak at dawn.|trampoline canoe | {Mountaineers} use ropes and ice axes.|Trampolines Canoes | {Mountaineering} at great heights needs extra oxygen.|Pastime Campsite",
      "climber mountain",
    ),
    word(
      "hiker hikers",
      "a person who goes on long walks in the country",
      "徒步旅行者；远足者",
      "The {hikers} followed the trail through the forest.|canoes trampolines | A lost {hiker} was found safe on the hill.|canoe pastime | {Hikers} should carry water and a map.|Canoes Campsites",
      "hitchhiker walker",
    ),
    word(
      "campsite campsites",
      "a place where people put up tents and stay",
      "营地；露营地",
      "We put up our tent at the {campsite} by the lake.|pastime trampoline | The {campsite} has showers and a small shop.|pastime somersault | All the {campsites} were full in August.|pastimes somersaults",
      "camp campus",
    ),
    word(
      "pastime pastimes",
      "something you enjoy doing in your free time",
      "消遣；娱乐",
      "Fishing is his favorite {pastime}.|campsite tightrope | Reading is a quiet {pastime} for rainy days.|campsite tightrope | Football is a national {pastime} in many countries.|campsite somersault",
      "past time hobby",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You move a *canoe* with a *paddle*; *scuba* gear lets you breathe underwater; you bounce on a *trampoline*, roll in a *somersault* and balance on a *tightrope*.",
        "用 *paddle* 划 *canoe*；*scuba* 装备让你在水下呼吸；在 *trampoline* 上弹跳，*somersault* 翻滚，在 *tightrope* 上保持平衡。",
      ),
      meaning: t(
        "A *mountaineer* climbs high peaks, a *hiker* walks long trails, a *campsite* is for tents, and a *pastime* is what you enjoy in free time.",
        "*mountaineer* 攀登高峰，*hiker* 走远路，*campsite* 用来搭帐篷，*pastime* 是空闲时喜欢做的事。",
      ),
      spell: t(
        "*Somersault* starts with *some*, not *summer*; *pastime* has one s and one t; *scuba* is written in lower case.",
        "*somersault* 以 *some* 开头，不是 *summer*；*pastime* 只有一个 s 和一个 t；*scuba* 小写。",
      ),
    },
    notes: `
      canoe|paddling down a river;tipping into a lake;two people one behind the other|a canoe is paddled; a kayak is a closed canoe|canoe 是独木舟；kayak 是皮划艇|trampoline=you can't paddle a trampoline down a river or sit inside one=trampoline 是蹦床;tightrope=a rope can't carry you down a river or seat two people=tightrope 是钢丝;campsite=a place for tents doesn't tip over into a lake=campsite 是营地|paddle a canoe · a canoe trip|*canoe* is kuh · NOO|*canoe* 读 kuh · NOO
      paddle|pushing water behind you;across a lake to an island;shallow water at the beach|a paddle is held in the hands; a pedal is pushed with the feet|paddle 是桨；pedal 是踏板|tightrope=a rope high in the air doesn't push water=tightrope 是钢丝;campsite=a place for tents isn't held to push water=campsite 是营地;somersaulted=you can't roll head over heels across a lake=somersault 是翻筋斗;camped=you stay in one place to camp, you don't cross a lake by it, or camp in shallow water=camp 是露营|paddle a boat · go paddling|*paddle* is not *pedal*|*paddle* 不是 *pedal*
      scuba|breathing underwater;diving on holiday;a tank of air|scuba uses a tank of air; a snorkel is a tube for breathing at the surface|scuba 是水肺；snorkel 是通气管|trampoline=a trampoline is for bouncing, not breathing underwater=trampoline 是蹦床;tightrope=a rope doesn't help divers breathe=tightrope 是钢丝;canoe=*canoe diving* isn't a sport you learn on holiday=canoe 是独木舟;paddle=a paddle doesn't hold air for a dive=paddle 是桨|scuba diving · scuba gear|*scuba* began as a short form of a longer name|*scuba* 原是一个长名称的缩写
      trampoline|bouncing in a garden;gymnasts jumping high;no shoes|a trampoline is bounced on; a springboard is used once to jump into water|trampoline 是蹦床；springboard 是跳板|canoe=you don't bounce in a boat or jump on it in a garden=canoe 是独木舟;tightrope=children don't bounce on a rope high in the air=tightrope 是钢丝;campsite=gymnasts don't spin on a camping place, and shoes don't matter there=campsite 是营地|bounce on a trampoline · a garden trampoline|*trampoline* ends in *-ine*|*trampoline* 以 *-ine* 结尾
      somersault|into the pool;a gymnast through the air;backward|a somersault rolls head over heels; a cartwheel turns sideways on hands|somersault 是翻筋斗；cartwheel 是侧手翻|campsite=you can't do a camping place into a pool=campsite 是营地;paddle=*do a paddle into the pool* isn't English, and a gymnast doesn't paddle through the air=paddle 是桨;paddled=a gymnast doesn't row through the air=paddle 是划桨;camped=a gymnast doesn't camp through the air=camp 是露营|do a somersault · a backward somersault|*some* + *r* + *sault*, not *summer*|以 *some* 开头，不是 *summer*
      tightrope|an acrobat above a crowd;perfect balance;between two groups|a tightrope is a high rope; tightly is an adverb|tightrope 是钢丝；tightly 是副词|trampoline=an acrobat bounces on a trampoline, not walks along it high above=trampoline 是蹦床;canoe=you don't walk a boat or balance on it between two groups=canoe 是独木舟;campsite=walking to a campsite needs no perfect balance=campsite 是营地|walk a tightrope · a tightrope walker|*tight* + *rope*|*tight* 加 *rope*
      mountaineer|a snowy peak at dawn;ropes and ice axes;extra oxygen|a mountaineer climbs high mountains; a hiker walks trails|mountaineer 是登山者；hiker 是徒步者|trampoline/Trampolines=a bouncing sheet doesn't reach a peak or use ropes=trampoline 是蹦床;canoe/Canoes=a boat doesn't climb a snowy peak or carry ice axes=canoe 是独木舟;Pastime=*pastime at great heights* isn't the sport of climbing=pastime 是消遣;Campsite=a place for tents doesn't need oxygen=campsite 是营地|a famous mountaineer · go mountaineering|*mountain* + *-eer*|*mountain* 加 *-eer*
      hiker|a trail through a forest;lost and found on a hill;water and a map|a hiker walks for pleasure; a hitchhiker asks drivers for rides|hiker 是徒步者；hitchhiker 是搭便车的人|canoe/canoes=a boat isn't lost on a hill, and boats don't follow a forest trail=canoe 是独木舟;trampolines=bouncing sheets don't walk through a forest=trampoline 是蹦床;pastime=a pastime isn't lost and found safe=pastime 是消遣;Campsites=places don't carry water and a map=campsite 是营地|a keen hiker · hikers on the trail|*hike* + *-er*|*hike* 加 *-er*
      campsite|a tent by the lake;showers and a shop;full in August|a campsite is for tents; a campus is a college's grounds|campsite 是营地；campus 是校园|pastime/pastimes=you don't put up a tent at a hobby, and a hobby has no showers=pastime 是消遣;trampoline=you don't pitch a tent on a trampoline=trampoline 是蹦床;somersault/somersaults=a roll has no showers and can't be full=somersault 是翻筋斗|a campsite by the lake · a busy campsite|*camp* + *site*|*camp* 加 *site*
      pastime|fishing;reading on rainy days;football in many countries|a pastime is enjoyed in free time; a job is work|pastime 是消遣；job 是工作|campsite=fishing and reading aren't places for tents=campsite 是营地;tightrope=reading isn't a high rope=tightrope 是钢丝;somersault=football isn't a roll head over heels=somersault 是翻筋斗|a favorite pastime · a national pastime|*pass* + *time*, written with one s|*pass* 加 *time*，只写一个 s
    `,
  },
});

/** topics are the word topics of sport and leisure. */
export const topics: readonly TopicDef[] = [sport, leisure].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [sport, leisure].map((v) => v.batch);
