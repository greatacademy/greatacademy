// C1 words of machines: the small parts that hold and move things, and the machines that heat,
// cool and run (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const parts = vocabularyTopic({
  id: "c1-words-machines-1",
  title: t("Machines, 1", "机器（一）"),
  summary: t(
    "The parts that hold and move things: a lever, a gear, a cog, a bolt, a screw and a hinge; a knob, a dial, a nozzle and a hose.",
    "固定和带动东西的零件：杠杆、齿轮、轮齿、螺栓、螺丝和铰链；旋钮、刻度盘、喷嘴和软管。",
  ),
  intro: t(
    "Machines are built from simple parts. A **lever** lifts a heavy load with a small push. **Gears** are wheels with teeth, called **cogs**, that turn each other. A **bolt** and a **screw** hold pieces together, and a **hinge** lets a door swing open. You turn a **knob** to open a drawer or change the sound, and a **dial** shows a number or lets you choose one. Water runs through a **hose** and sprays out of the **nozzle** at its end.",
    "机器由简单的零件组成。**lever**（杠杆）用小小的推力抬起重物。**gear**（齿轮）是带齿的轮子，齿叫 **cog**（轮齿），它们相互带动。**bolt**（螺栓）和 **screw**（螺丝）把零件固定在一起，**hinge**（铰链）让门能转开。你转动 **knob**（旋钮）来拉开抽屉或调节声音，**dial**（刻度盘）显示数字或让你选择数字。水流过 **hose**（软管），从末端的 **nozzle**（喷嘴）喷出。",
  ),
  prerequisites: ["c1-words-chemicals-2"],
  words: [
    word(
      "lever levers",
      "a bar that lifts a load when you push one end; a handle that works a machine",
      "杠杆；操纵杆",
      "Use a long stick as a {lever} to lift the heavy rock.|nozzle hose | Pull the {lever} to start the machine.|nozzle hose | A seesaw is a kind of {lever}.|nozzle hinge",
      "handle lift",
    ),
    word(
      "gear gears",
      "a wheel with teeth that turns another wheel; a setting in a car or bike; equipment for an activity",
      "齿轮；挡位；装备",
      "A bike has {gears} to make hills easier to climb.|hoses nozzles | Change into a lower {gear} on a steep road.|hose nozzle | Pack your camping {gear} the night before.|hose nozzle",
      "cog equipment",
    ),
    word(
      "cog cogs",
      "one of the teeth on the edge of a gear wheel; a gear wheel",
      "轮齿；齿轮",
      "Each {cog} on the wheel fits between the teeth of the next.|hose dial | The clock's tiny {cogs} turned slowly.|hoses dials | He felt like a small {cog} in a huge company.|hose dial",
      "gear tooth",
    ),
    word(
      "bolt bolts bolted",
      "a metal pin with a thread that holds things together with a nut; a bar that locks a door",
      "螺栓；门闩",
      "Tighten the {bolt} with a spanner.|hose dial | She slid the {bolt} across to lock the door.|hose dial | The shelves were {bolted} to the wall so they couldn't fall.|hosed dialed",
      "screw nail",
    ),
    word(
      "screw screws screwed",
      "a thin metal pin with a spiral thread that you turn into wood or metal; to fix with screws",
      "螺丝；拧紧",
      "Turn the {screw} with a screwdriver until it's tight.|hose dial | The handle needs four {screws}.|hoses dials | {Screw} the lid back on the jar.|Hose Dial",
      "nail bolt",
    ),
    word(
      "hinge hinges",
      "a metal joint that lets a door, gate or lid swing open and shut",
      "铰链；合页",
      "The door creaks because its {hinges} need oil.|nozzles dials | The lid of the box swings on a small {hinge}.|nozzle dial | The gate came off its {hinges} in the storm.|nozzles dials",
      "handle joint",
    ),
    word(
      "knob knobs",
      "a round handle you pull, or a round control you turn",
      "球形把手；旋钮",
      "Turn the {knob} to make the radio louder.|nozzle hose | She pulled the {knob} and the drawer opened.|nozzle hose | Each {knob} on the cooker controls one ring.|nozzle hose",
      "button handle",
    ),
    word(
      "dial dials dialed dialing",
      "a round face with numbers and a needle; a control you turn; to press the numbers of a phone",
      "刻度盘；拨号",
      "The needle on the {dial} shows our speed.|hose lever | Turn the {dial} to choose the washing program.|hose lever | In an emergency, {dial} the number for help.|hose lever",
      "button scale",
    ),
    word(
      "nozzle nozzles",
      "a narrow end on a pipe or hose that controls the flow of liquid or air",
      "喷嘴；管口",
      "Twist the {nozzle} to make the water spray in a fine mist.|bolt cog | The {nozzle} of the petrol pump fits into the car's tank.|bolt cog | Clean the {nozzle} of the glue so it doesn't block.|bolt cog",
      "spout tap",
    ),
    word(
      "hose hoses hosed",
      "a long, bendy tube for water; to wash with water from a hose",
      "软管；用软管冲洗",
      "He watered the garden with a {hose}.|lever bolt | Firefighters unrolled their {hoses}.|levers bolts | We {hosed} the mud off the bikes.|bolted levered",
      "pipe tube",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *lever* lifts, *gears* and their *cogs* turn each other, *bolts* and *screws* fasten, and a *hinge* lets a door swing.",
        "*lever* 用来撬起，*gears* 和它的 *cogs* 相互带动，*bolts* 和 *screws* 用来固定，*hinge* 让门转动。",
      ),
      meaning: t(
        "You turn a *knob* or a *dial*; water flows through a *hose* and out of a *nozzle*.",
        "*knob* 和 *dial* 是用来转的；水流过 *hose*，从 *nozzle* 喷出。",
      ),
      spell: t(
        "*Knob* has a silent k; *dial* doubles the l in British *dialled*; *nozzle* has double z.",
        "*knob* 的 k 不发音；英式 *dialled* 双写 l；*nozzle* 有双 z。",
      ),
    },
    notes: `
      lever|a stick lifting a rock;starting a machine;a seesaw|a lever lifts or works a machine; a handle is what you hold|lever 是杠杆；handle 是把手|nozzle=a narrow spray end can't lift a rock or be pulled to start a machine=nozzle 是喷嘴;hose=a bendy tube can't lift a rock, and a seesaw isn't a hose=hose 是软管;hinge=a seesaw rests on a point but isn't a door joint=hinge 是铰链|pull a lever · use as a lever|*lever* is LEV · er or LEE · ver|*lever* 读 LEV · er 或 LEE · ver
      gear|a bike on hills;a steep road;camping|a gear is a toothed wheel or setting; a cog is one tooth or a small gear|gear 是齿轮、挡位；cog 是轮齿|hoses/hose=a bike doesn't climb hills with tubes, and you don't change into a hose or pack camping hoses=hose 是软管;nozzles/nozzle=a bike has no spray ends for hills, and you don't change into a nozzle or pack nozzles=nozzle 是喷嘴|change gear · camping gear|*gear* also means equipment|*gear* 也指装备
      cog|teeth fitting together;a clock's tiny parts;a small part of a big company|a cog is a tooth or small gear; a tooth is any pointed part|cog 是轮齿；tooth 是齿|hose/hoses=a tube has no teeth, and a clock doesn't turn with hoses=hose 是软管;dial/dials=a dial shows numbers rather than fitting between teeth=dial 是刻度盘|a cog in a machine · a small cog|*a cog in the machine* is an unimportant worker|*a cog in the machine* 指小人物
      bolt|a spanner;locking a door;shelves on a wall|a bolt goes with a nut; a screw turns into wood|bolt 是螺栓；screw 是螺丝|hose=you don't tighten or slide a tube to lock a door=hose 是软管;dial=you don't tighten a dial with a spanner=dial 是刻度盘;hosed=hosed means washed with water, not fixed to a wall=hose 是冲洗;dialed=*dialed to the wall* isn't English=dial 是拨号|tighten a bolt · bolt the door|*bolt* also means to run off fast|*bolt* 也指突然逃跑
      screw|a screwdriver;a handle with four;a jar lid|a screw turns into wood; a nail is hammered in|screw 是螺丝；nail 是钉子|hose/hoses/Hose=you don't turn a tube with a screwdriver or screw it onto a jar=hose 是软管;dial/dials/Dial=*dial the lid back on* isn't English, and a handle isn't held by dials=dial 是刻度盘|tighten a screw · screw on a lid|*screwdriver* is *screw* + *driver*|*screwdriver* 是 *screw* 加 *driver*
      hinge|a creaking door;a box lid;a gate in a storm|a hinge lets things swing; a handle is for holding|hinge 是铰链；handle 是把手|nozzles/nozzle=doors and gates don't swing on spray ends=nozzle 是喷嘴;dials/dial=a lid doesn't swing on a dial=dial 是刻度盘|off its hinges · a door hinge|*hinge* rhymes with *fringe*|*hinge* 与 *fringe* 押韵
      knob|a radio;a drawer;a cooker|a knob is a round handle or control; a button is pressed|knob 是旋钮；button 是按钮|nozzle=you don't turn a spray end to make the radio louder or open a drawer=nozzle 是喷嘴;hose=a tube doesn't control a cooker ring or open a drawer=hose 是软管|turn a knob · a door knob|*knob* has a silent k|*knob* 的 k 不发音
      dial|a speed needle;a washing program;an emergency number|a dial has numbers and a needle or turns; a scale is a line of marks|dial 是刻度盘；scale 是刻度|hose=a tube doesn't show speed or choose a program=hose 是软管;lever=you pull a lever rather than read a needle on it, and you don't lever a number=lever 是杠杆|turn a dial · dial a number|British *dialled*, American *dialed*|英式 *dialled*，美式 *dialed*
      nozzle|a fine mist;a petrol pump;glue that blocks|a nozzle controls the flow at the end; a spout is where liquid pours|nozzle 是喷嘴；spout 是壶嘴|bolt=a metal pin doesn't spray water, fit a tank or block with glue=bolt 是螺栓;cog=a tooth on a wheel doesn't spray or block with glue=cog 是轮齿|a hose nozzle · the nozzle of|*nozzle* comes from *nose*|*nozzle* 源于 *nose*
      hose|watering a garden;firefighters;muddy bikes|a hose is bendy; a pipe is usually stiff|hose 是软管；pipe 是管道|lever/levers=you don't water a garden with a bar or unroll levers=lever 是杠杆;bolt/bolts=firefighters don't unroll bolts=bolt 是螺栓;bolted=*bolted the mud off* isn't English=bolt 是用螺栓固定;levered=*levered the mud off the bikes* isn't washing=lever 是撬|a garden hose · hose down|*hose* rhymes with *nose*|*hose* 与 *nose* 押韵
    `,
  },
});

const running = vocabularyTopic({
  id: "c1-words-machines-2",
  title: t("Machines, 2", "机器（二）"),
  summary: t(
    "Machines that heat, cool and run: machinery, mechanical, a brake, a pump, lubricate and a calculator; a radiator, a thermostat, ventilation and an amplifier.",
    "加热、冷却和运转的机器：机械、机械的、刹车、泵、润滑和计算器；暖气片、恒温器、通风和扩音器。",
  ),
  intro: t(
    "Factories are full of heavy **machinery**, and a **mechanical** problem is one with the moving parts of a machine. A **brake** slows a bike down, and a **pump** pushes air into its tires. Oil is used to **lubricate** a chain so it runs smoothly. A **radiator** warms a room, and a **thermostat** keeps the heat at the temperature you set. Good **ventilation** lets fresh air in. An **amplifier** makes a guitar louder, and a **calculator** does sums for you.",
    "工厂里满是重型 **machinery**（机械），**mechanical**（机械的）问题是机器运动部件出的问题。**brake**（刹车）让自行车减速，**pump**（打气筒、泵）给轮胎打气。用油来 **lubricate**（润滑）链条，让它顺畅运转。**radiator**（暖气片）给房间供暖，**thermostat**（恒温器）把温度保持在你设定的数值。良好的 **ventilation**（通风）让新鲜空气进来。**amplifier**（扩音器）让吉他声音更响，**calculator**（计算器）替你算数。",
  ),
  prerequisites: ["c1-words-machines-1"],
  words: [
    word(
      "machinery",
      "machines as a group; the parts of a machine; a system of organization",
      "机械；机器；机构",
      "The factory bought new {machinery} for making shoes.|ventilation brake | Farm {machinery} has made the work much faster.|ventilation calculator | The {machinery} of government moves slowly.|ventilation calculator",
      "machine mechanism",
    ),
    word(
      "mechanical mechanically",
      "about machines or moving parts; done without thinking",
      "机械的；机械般的",
      "The plane was late because of a {mechanical} problem.|ventilated lubricated | A clock with a spring is a {mechanical} clock.|ventilated lubricated | She answered in a {mechanical} voice, as if bored.|ventilated lubricated",
      "mechanic electrical",
    ),
    word(
      "brake brakes braked braking",
      "the part that slows or stops a vehicle; to slow down by using that part",
      "刹车；制动",
      "Check the {brakes} on your bike before a long ride.|pumps amplifiers | The driver {braked} hard when a cat ran into the road.|pumped lubricated | Press the {brake} gently on icy roads.|pump radiator",
      "break stop",
    ),
    word(
      "pump pumps pumped pumping",
      "a machine that pushes liquid or air; to push liquid or air with one",
      "泵；打气筒；抽",
      "Use a {pump} to put air in the tires.|brake radiator | The heart {pumps} blood around the body.|brakes lubricates | Water is {pumped} from the well to the village.|braked lubricated",
      "tap valve",
    ),
    word(
      "lubricate lubricates lubricated lubricating lubricant lubricants",
      "to put oil on moving parts so they move smoothly",
      "润滑；加润滑油",
      "Oil is used to {lubricate} the chain of a bike.|pump brake | The engine needs to be {lubricated} regularly.|braked pumped | A good joke can {lubricate} a difficult meeting.|brake pump",
      "oil grease",
    ),
    word(
      "calculator calculators",
      "a small electronic machine that does sums",
      "计算器",
      "You may use a {calculator} in the math test.|radiator thermostat | She added up the bill on her phone's {calculator}.|radiator thermostat | A {calculator} can find a square root in a second.|radiator thermostat",
      "computer calculation",
    ),
    word(
      "radiator radiators",
      "a metal heater filled with hot water; the part that keeps a car's engine cool",
      "暖气片；散热器",
      "Hang your wet socks on the {radiator} to dry.|calculator thermostat | The {radiator} under the window warms the whole room.|calculator amplifier | A car's {radiator} stops the engine getting too hot.|calculator amplifier",
      "heater radiation",
    ),
    word(
      "thermostat thermostats",
      "a device that keeps a room or machine at a set temperature",
      "恒温器；温控器",
      "Turn the {thermostat} down to save energy.|calculator amplifier | The {thermostat} switches the heating off at twenty degrees.|calculator amplifier | The oven has a {thermostat} to keep it at the right heat.|calculator radiator",
      "thermometer radiator",
    ),
    word(
      "ventilation ventilate ventilated",
      "letting fresh air move into and around a room or building",
      "通风；换气",
      "The kitchen needs better {ventilation}: it gets smoky.|machinery lubrication | Open the windows to {ventilate} the classroom.|lubricate brake | The old mine had poor {ventilation}.|machinery lubrication",
      "air conditioning ventilator",
    ),
    word(
      "amplifier amplifiers amplify amplifies amplified",
      "a machine that makes sounds louder; to make bigger or stronger",
      "扩音器；放大器；放大",
      "The guitar was plugged into a big {amplifier}.|ornament orchestra | The {amplifier} made her voice fill the hall.|calculator thermostat | The hall's shape {amplified} every sound.|lubricated braked",
      "speaker microphone",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Machinery* is machines as a group, and a *mechanical* fault is in the moving parts; a *brake* slows, a *pump* pushes, and oil *lubricates*.",
        "*machinery* 是机器的总称，*mechanical* 故障出在运动部件；*brake* 用来减速，*pump* 用来推送，油起 *lubricate* 作用。",
      ),
      meaning: t(
        "A *radiator* warms, a *thermostat* keeps the temperature, *ventilation* brings fresh air, an *amplifier* makes louder, and a *calculator* does sums.",
        "*radiator* 供暖，*thermostat* 控温，*ventilation* 通风，*amplifier* 放大声音，*calculator* 计算。",
      ),
      spell: t(
        "*Brake* is not *break*; *machinery* has no plural; *thermostat* is not *thermometer*.",
        "*brake* 不是 *break*；*machinery* 没有复数；*thermostat* 不是 *thermometer*。",
      ),
    },
    notes: `
      machinery|shoes in a factory;farm work;government|machinery is machines in general and uncountable; a machine is one|machinery 是机械总称，不可数；machine 是一台机器|ventilation=a factory doesn't buy air flow to make shoes, and farm work isn't faster with air=ventilation 是通风;brake=*new brake for making shoes* isn't English=brake 是刹车;calculator=farm work isn't faster with a sum machine, and government has no calculator that moves=calculator 是计算器|heavy machinery · the machinery of government|*machinery* has no plural|*machinery* 没有复数
      mechanical|a late plane;a spring clock;a bored voice|mechanical is about machines; electrical is about electricity|mechanical 是机械的；electrical 是电的|ventilated=*a ventilated problem* isn't English=ventilate 是通风;lubricated=*a lubricated clock* is oiled, not one with a spring, and *a lubricated voice* isn't English=lubricate 是润滑|a mechanical problem · mechanically minded|*mechanic* gives *mechanical*|*mechanic* 派生 *mechanical*
      brake|a bike before a ride;a cat in the road;icy roads|brake is to slow down; break is to damage|brake 是刹车；break 是打破|pumps/pumped/pump=pumps push air, they don't slow the bike, and *pumped hard when a cat ran out* isn't stopping=pump 是泵;amplifiers=a bike has no amplifiers to check=amplifier 是放大器;lubricated=oiling isn't what a driver does when a cat runs out=lubricate 是润滑;radiator=you don't press a heater on icy roads=radiator 是散热器|brake hard · check the brakes|*brake* sounds like *break*|*brake* 与 *break* 同音
      pump|air in tires;the heart and blood;water from a well|a pump pushes liquid or air; a tap lets water out|pump 是泵；tap 是水龙头|brake/brakes/braked=a brake slows things and can't push air or blood=brake 是刹车;radiator=a heater doesn't put air in tires=radiator 是暖气片;lubricates/lubricated=the heart doesn't oil blood, and water isn't oiled from a well=lubricate 是润滑|pump up · pump water|*pump* also means to ask lots of questions|*pump* 也指盘问
      lubricate|a bike chain;an engine;a difficult meeting|lubricate is to make smooth with oil; grease is thick oil|lubricate 是润滑；grease 是润滑脂|pump=oil isn't used to push a chain=pump 是泵;brake=*brake the chain with oil* isn't English=brake 是刹车;braked=an engine isn't braked regularly to keep it smooth=brake 是刹车;pumped=*pumped regularly* doesn't make an engine run smoothly=pump 是泵|lubricate a chain · a lubricant|*lubric-* means slippery|*lubric-* 意为滑的
      calculator|a math test;a bill;a square root|a calculator is the machine; calculation is the working out|calculator 是计算器；calculation 是计算|radiator=a heater can't do sums=radiator 是暖气片;thermostat=a temperature control can't add up a bill=thermostat 是恒温器|a pocket calculator · use a calculator|*calculate* gives *calculator*|*calculate* 派生 *calculator*
      radiator|wet socks;under the window;a car engine|a radiator heats or cools with water; a heater is any warming machine|radiator 是暖气片；heater 是取暖器|calculator=you can't dry socks on a sum machine=calculator 是计算器;thermostat=a temperature control doesn't warm a room or cool an engine itself=thermostat 是恒温器;amplifier=*the amplifier under the window warms the room* isn't English=amplifier 是扩音器|on the radiator · a car radiator|*radiate* gives *radiator*|*radiate* 派生 *radiator*
      thermostat|saving energy;heating off at twenty;an oven|a thermostat keeps a temperature; a thermometer only measures it|thermostat 是恒温器；thermometer 是温度计|calculator=*turn the calculator down* doesn't save heating energy=calculator 是计算器;amplifier=turning an amplifier down lowers sound, not heat=amplifier 是扩音器;radiator=an oven doesn't have a radiator to keep its heat right=radiator 是暖气片|turn the thermostat up · set the thermostat|*thermo-* means heat, *-stat* means stay|*thermo-* 意为热，*-stat* 意为保持
      ventilation|a smoky kitchen;opening windows;an old mine|ventilation is letting air flow; air conditioning cools the air|ventilation 是通风；air conditioning 是空调|machinery=a smoky kitchen doesn't need more machines, and a mine with poor machines isn't about air=machinery 是机械;lubrication=oiling doesn't clear smoke=lubrication 是润滑;lubricate=opening windows doesn't oil a classroom=lubricate 是润滑;brake=*open the windows to brake the classroom* isn't English=brake 是刹车|good ventilation · ventilate a room|*vent* is an opening for air|*vent* 是通风口
      amplifier|a guitar plugged in;a voice in a hall;the shape of a hall|an amplifier makes sound louder; a speaker gives it out|amplifier 是放大器；speaker 是扬声器|ornament=an ornament is for decoration and has no socket=ornament 是装饰品;orchestra=an orchestra is a group of players, not a box that makes sound louder=orchestra 是管弦乐队;calculator=a sum machine can't fill a hall with a voice=calculator 是计算器;thermostat=a heat control can't make a voice louder=thermostat 是恒温器;lubricated=a hall's shape doesn't oil sounds=lubricate 是润滑;braked=a hall's shape doesn't slow sounds=brake 是刹车|a guitar amplifier · amplify the sound|*amplify* gives *amplifier*|*amplify* 派生 *amplifier*
    `,
  },
});

/** topics are the word topics of machines. */
export const topics: readonly TopicDef[] = [parts, running].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [parts, running].map((v) => v.batch);
