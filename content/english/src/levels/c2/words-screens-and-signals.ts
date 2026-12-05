// C2 words of screens and signals: the words of computers, screens and kitchen machines, and those of joining parts,
// machine sounds and timing (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const screens = vocabularyTopic({
  id: "c2-words-screens-and-signals-1",
  title: t("Screens and signals, 1", "屏幕与信号（一）"),
  summary: t(
    "Computers and screens: a hard drive, a bookmark, cybercrime, virtual reality, a demo, audio, a slot, buffer, zoom and a microwave.",
    "电脑与屏幕：硬盘、书签、网络犯罪、虚拟现实、演示、音频、插槽、缓冲、缩放和微波炉。",
  ),
  intro: t(
    "A computer keeps its files on a **hard drive**, and a **bookmark** saves a web page so you can find it again, as a slip of paper marks a page in a book. **Cybercrime** is crime done through computers and the internet, such as stealing passwords. **Virtual reality** puts you inside a world made by a computer, seen through a headset. A **demo** shows how something works, **audio** is recorded sound, and a **slot** is a narrow opening, or a place in a timetable. A video may **buffer**, loading before it plays; you **zoom** in to see something closer; and a **microwave** heats food quickly with waves of energy.",
    "电脑把文件存在 **hard drive**（硬盘）上；**bookmark**（书签）保存网页以便再次找到，就像纸条夹在书页里。**cybercrime**（网络犯罪）是通过电脑和互联网实施的犯罪，比如盗取密码。**virtual reality**（虚拟现实）通过头戴设备把你带进电脑构建的世界。**demo**（演示）展示某物如何运作，**audio**（音频）是录下的声音，**slot**（插槽、时段）是窄缝或时间表中的空档。视频会 **buffer**（缓冲），先加载再播放；你 **zoom**（放大）去看近一些；**microwave**（微波炉）用能量波快速加热食物。",
  ),
  prerequisites: ["c1-words-computers-and-the-net-2"],
  words: [
    word(
      "hard~drive hard~drives",
      "the part of a computer where files and programs are stored",
      "硬盘",
      "All my photos were saved on the {hard drive}, so I made a copy.|microwave bookmark | The old laptop's {hard drive} is almost full.|microwave bookmark | She bought a new {hard drive} with room for a thousand films.|microwave bookmark",
      "microwave bookmark",
    ),
    word(
      "bookmark bookmarks bookmarked bookmarking",
      "a saved link to a web page, or a strip of paper kept in a book to mark a page",
      "书签；把……加入书签",
      "I added the recipe page to my {bookmarks} so I could find it later.|slots audios | She left a {bookmark} at chapter ten.|slot buffer | {Bookmark} the school website for the timetable.|Zoom Buffer",
      "slot buffer",
    ),
    word(
      "cybercrime",
      "crime that is done using computers or the internet",
      "网络犯罪",
      "Stealing someone's password is a kind of {cybercrime}.|virtual~reality audio | Police have a special team to fight {cybercrime}.|virtual~reality audio | Banks warn customers about {cybercrime} such as fake emails.|virtual~reality audio",
      "virtual~reality audio",
    ),
    word(
      "virtual~reality",
      "a world made by a computer that seems real when you wear a special headset",
      "虚拟现实",
      "In {virtual reality}, students can walk through ancient Rome.|cybercrime microwave | Pilots train in {virtual reality} before they fly a real plane.|cybercrime microwave | The {virtual reality} headset made her feel she was on the moon.|cybercrime microwave",
      "cybercrime microwave",
    ),
    word(
      "demo demos",
      "a short show of how something works, or a short recording to show what someone can do",
      "演示；样品",
      "The salesman gave a quick {demo} of the new vacuum cleaner.|slot cybercrime | Try the free {demo} of the game before you buy it.|slot cybercrime | The band sent a {demo} of three songs to the radio station.|slot cybercrime",
      "slot cybercrime",
    ),
    word(
      "audio",
      "recorded sound, or the sound part of a film or video",
      "音频；声音",
      "The {audio} on the video was so quiet that we could not hear the speaker.|slot demo | The museum offers {audio} guides in six languages.|bookmark demo | The {audio} cut out halfway through the call.|slot demo",
      "slot demo",
    ),
    word(
      "slot slots slotted",
      "a narrow opening for putting something in; a place in a timetable",
      "狭缝；投币口；时段",
      "Put a coin in the {slot} and press the button.|buffer zoom | The card goes into the {slot} on the side of the camera.|buffer zoom | There is a free {slot} at three o'clock for your interview.|buffer zoom",
      "buffer zoom",
    ),
    word(
      "buffer buffers buffered buffering",
      "of a video, to load before playing; something that protects by coming between",
      "缓冲；起缓冲作用的事物",
      "The film kept {buffering} because the internet was slow.|zooming bookmarking | The video paused to {buffer} for a few seconds.|zoom bookmark | A row of trees acts as a {buffer} against the noise of the road.|slot demo",
      "zoom bookmark",
    ),
    word(
      "zoom zooms zoomed zooming",
      "to make a picture on a screen look bigger or closer; to move very fast",
      "放大；疾驰",
      "{Zoom} in on the map to see our street.|Buffer Slot | The camera {zoomed} in on the winner's face.|buffered slotted | Cars {zoomed} past on the highway.|buffered bookmarked",
      "buffer slot",
    ),
    word(
      "microwave microwaves microwaved",
      "an oven that heats food very quickly using a kind of energy wave",
      "微波炉；用微波炉加热",
      "Heat the soup in the {microwave} for two minutes.|hard~drive cybercrime | Never put metal forks in a {microwave}.|hard~drive demo | He {microwaved} last night's rice for lunch.|bookmarked buffered",
      "hard~drive cybercrime",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Files live on a *hard drive*; a *bookmark* saves a page; a video *buffers* while it loads; you *zoom in* to see closer; a coin goes in a *slot*.",
        "文件存在 *hard drive* 上；*bookmark* 保存页面；视频加载时会 *buffer*；*zoom in* 是放大看；硬币投进 *slot*。",
      ),
      meaning: t(
        "*Cybercrime* is crime by computer; *virtual reality* is a computer world you seem to enter; a *demo* shows how something works; *audio* is sound.",
        "*cybercrime* 是网络犯罪；*virtual reality* 是虚拟现实；*demo* 是演示；*audio* 是声音。",
      ),
      spell: t(
        "*Cybercrime*, *bookmark* and *microwave* are each one word; *hard drive* and *virtual reality* are two; *slot* doubles its t: *slotted*.",
        "*cybercrime*、*bookmark*、*microwave* 各是一个词；*hard drive*、*virtual reality* 是两个词；*slot* 双写 t：*slotted*。",
      ),
    },
    notes: `
      hard drive|saved photos;an old laptop;room for films|a hard drive stores files inside a computer; a memory stick is small and carried about|hard drive 是硬盘；memory stick 是U盘|microwave=a microwave heats food, it stores no photos=microwave 是微波炉;bookmark=a bookmark saves one page, not all your files=bookmark 是书签|an external hard drive · a full hard drive|two words: *hard* + *drive*|两个词
      bookmark|a recipe page;chapter ten;a school website|a bookmark marks a place to return to; a link takes you there|bookmark 是书签；link 是链接|slot/slots=a slot is an opening or a time, not a saved page=slot 是插槽;audios=audio is sound, and you do not add sound to save a page=audio 是音频;buffer=to buffer is to load, not to mark a page=buffer 是缓冲;zoom=to zoom is to look closer, not to save a link=zoom 是放大|add a bookmark · bookmark a page|*book* + *mark*, one word|*book* 加 *mark*，写成一个词
      cybercrime|stealing a password;a police team;fake emails|cybercrime is crime by computer; a virus is a program that harms computers|cybercrime 是网络犯罪；virus 是病毒|virtual reality=virtual reality is a computer world, not a crime=virtual reality 是虚拟现实;audio=audio is sound, not a crime=audio 是音频|fight cybercrime · a victim of cybercrime|*cyber-* + *crime*, one word|*cyber-* 加 *crime*，写成一个词
      virtual reality|ancient Rome;pilots in training;a headset and the moon|virtual reality surrounds you in a computer world; a video game is played on a screen|virtual reality 是虚拟现实；video game 是电子游戏|cybercrime=cybercrime is crime, not a world you walk through=cybercrime 是网络犯罪;microwave=a microwave heats food, it is not a world=microwave 是微波炉|in virtual reality · a virtual reality headset|two words, often written VR|两个词，常缩写为 VR
      demo|a vacuum cleaner;a game before you buy;three songs for the radio|a demo shows how something works; a trial lets you use it for a time|demo 是演示；trial 是试用|slot=a slot is an opening or a time, not a show=slot 是插槽;cybercrime=cybercrime is crime, not a showing=cybercrime 是网络犯罪|a free demo · give a demo|*demo* is short for *demonstration*|*demo* 是 *demonstration* 的简称
      audio|a quiet speaker;a museum guide;a call that cut out|audio is sound; video is moving pictures|audio 是音频；video 是视频|slot=a slot is an opening or a time, not sound=slot 是插槽;demo=a demo is a show of how something works, not the sound of a video=demo 是演示;bookmark=a bookmark saves a page, it is not a guide you listen to=bookmark 是书签|an audio guide · the audio cut out|*audi-* means hear, as in *audience*|*audi-* 表示听
      slot|a coin and a button;a card in a camera;an interview at three|a slot is a narrow opening or a time; a hole is any opening|slot 是窄缝、时段；hole 是洞|buffer=a buffer protects or a video buffers, not an opening=buffer 是缓冲;zoom=to zoom is to look closer, not an opening=zoom 是放大|a coin slot · a time slot|*slot* doubles its t: *slotted*|*slot* 双写 t
      buffer|a slow internet;a video paused;trees against road noise|to buffer is to load before playing; to freeze is to stop completely|buffer 是缓冲；freeze 是卡住|zoom/zooming=to zoom is to look closer, not to load=zoom 是放大;bookmark/bookmarking=to bookmark is to save a page, not to load a video=bookmark 是书签;slot=a slot is an opening, not a protection=slot 是插槽;demo=a demo is a show, not a protection=demo 是演示|keep buffering · act as a buffer|double f: *buf-fer*|两个 f
      zoom|a map of our street;a winner's face;cars on a highway|to zoom in is to make bigger on a screen; to enlarge is to make bigger in any way|zoom 是放大、疾驰；enlarge 是放大|buffer/buffered=to buffer is to load, not to make bigger=buffer 是缓冲;slot/slotted=to slot is to put into an opening, not to move fast=slot 是放入;bookmarked=to bookmark is to save a page, not to move fast=bookmark 是书签|zoom in · zoom past|double o: *zoom*|两个 o
      microwave|heating soup;metal forks;last night's rice|a microwave heats with energy waves; an oven heats with hot air|microwave 是微波炉；oven 是烤箱|hard drive=a hard drive stores files, it heats nothing=hard drive 是硬盘;cybercrime=cybercrime is crime, not a machine=cybercrime 是网络犯罪;demo=a demo is a show, not a machine for food=demo 是演示;bookmarked=to bookmark is to save a page, not to heat food=bookmark 是书签;buffered=to buffer is to load a video, not to heat rice=buffer 是缓冲|heat in the microwave · microwave popcorn|*micro-* + *wave*, one word|*micro-* 加 *wave*，写成一个词
    `,
  },
});

const joiningAndSignals = vocabularyTopic({
  id: "c2-words-screens-and-signals-2",
  title: t("Screens and signals, 2", "屏幕与信号（二）"),
  summary: t(
    "Joining, sounding and timing: splice, fuse, mesh, interlocking, whir, buzz, a buzzer, a stopwatch, serial and transatlantic.",
    "连接、声响与计时：拼接、熔合、啮合、互相连锁的、呼呼作响、嗡嗡作响、蜂鸣器、秒表、连续的和横跨大西洋的。",
  ),
  intro: t(
    "This topic gathers the words of machines: how parts join, how they sound and how they are timed. To **splice** is to join two ends, of rope, film or genes; to **fuse** is to join by melting, or to blend; parts **mesh** when they fit together like the teeth of gears, and **interlocking** pieces hold each other. A fan or a machine **whirs** with a soft steady sound, a bee **buzzes**, and a **buzzer** makes a buzzing sound as a signal. A **stopwatch** times a race to a fraction of a second. **Serial** things come one after another, like a story told in parts, and a **transatlantic** flight crosses the Atlantic Ocean.",
    "本主题收集机器方面的词：部件如何连接、如何发声、如何计时。**splice**（拼接）是把绳子、胶片或基因的两端接起来；**fuse**（熔合）是通过熔化连接，或融合；部件 **mesh**（啮合）是像齿轮的齿那样契合，**interlocking**（互相连锁的）部件彼此扣住。风扇或机器 **whir**（呼呼作响），蜜蜂 **buzz**（嗡嗡叫），**buzzer**（蜂鸣器）发出嗡嗡声作信号。**stopwatch**（秒表）给比赛计时，精确到零点几秒。**serial**（连续的）事物一个接一个，比如分集讲述的故事；**transatlantic**（横跨大西洋的）航班飞越大西洋。",
  ),
  prerequisites: ["c2-words-screens-and-signals-1"],
  words: [
    word(
      "splice splices spliced splicing",
      "to join two ends of something, such as rope, film or wire, together",
      "拼接；接合",
      "The sailor {spliced} the two ropes so neatly that you could not see the join.|whirred buzzed | Film editors used to {splice} scenes together by hand.|whir buzz | Scientists can {splice} a gene from one plant into another.|whir buzz",
      "whir buzz",
    ),
    word(
      "fuse fuses fused fusing",
      "to join together by melting, or to blend into one",
      "熔合；融合",
      "Heat {fuses} the grains of sand into glass.|whirs buzzes | Over time, the two broken bones {fused} back together.|whirred buzzed | Her music {fuses} jazz with Chinese folk songs.|whirs buzzes",
      "whir buzz",
    ),
    word(
      "mesh meshes meshed meshing",
      "to fit together well, like the teeth of two gears",
      "啮合；相配",
      "The teeth of the two gears {mesh} perfectly.|whir buzz | Their ideas {meshed} so well that they started a company together.|whirred buzzed | The new player's style did not {mesh} with the rest of the team.|whir buzz",
      "whir buzz",
    ),
    word(
      "interlocking interlock interlocks interlocked",
      "fitting into each other so that the parts hold together",
      "互相连锁的；连锁",
      "The puzzle is made of a hundred {interlocking} pieces.|transatlantic serial | The floor is laid with {interlocking} wooden tiles that need no glue.|transatlantic serial | The fingers of her two hands {interlocked} as she thought.|buzzed whirred",
      "transatlantic serial",
    ),
    word(
      "whir whirs whirred whirring whirr",
      "to make a soft, steady sound, like a fan or a small motor turning fast",
      "呼呼作响；嗡嗡转动",
      "The fan {whirred} quietly in the corner all night.|spliced meshed | I heard the printer {whir} as it warmed up.|splice mesh | The camera {whirs} each time it takes a photo.|splices meshes",
      "splice mesh",
      "buzz",
    ),
    word(
      "buzz buzzes buzzed buzzing",
      "to make a low continuous sound like a bee; to be full of activity and talk",
      "嗡嗡作响；充满活力",
      "A bee {buzzed} around the jam jar.|spliced fused | My phone {buzzes} every time a message comes in.|splices fuses | The whole school was {buzzing} with news of the trip.|splicing fusing",
      "splice fuse",
      "whir",
    ),
    word(
      "buzzer buzzers",
      "a device that makes a buzzing sound as a signal",
      "蜂鸣器；电铃",
      "Press the {buzzer} by the door and someone will let you in.|stopwatch serial | The quiz team hit the {buzzer} before the question was finished.|stopwatch serial | The game ended with the final {buzzer}.|stopwatch serial",
      "stopwatch serial",
    ),
    word(
      "stopwatch stopwatches",
      "a watch that can be started and stopped to time something exactly",
      "秒表",
      "The coach timed each runner with a {stopwatch}.|buzzer transatlantic | Use a {stopwatch} to see how long the ice takes to melt.|buzzer transatlantic | She clicked the {stopwatch} as the swimmer touched the wall.|buzzer transatlantic",
      "buzzer transatlantic",
    ),
    word(
      "serial",
      "happening one after another in a series; told in parts",
      "连续的；连载的",
      "The newspaper printed the novel in {serial} form, one chapter each week.|interlocking transatlantic | Every phone has a {serial} number that shows which one it is.|interlocking transatlantic | The radio drama was a {serial} in twelve parts.|stopwatch buzzer",
      "interlocking transatlantic",
    ),
    word(
      "transatlantic",
      "crossing the Atlantic Ocean, or between Europe and America",
      "横跨大西洋的",
      "The first {transatlantic} flight without a stop took sixteen hours.|interlocking serial | A {transatlantic} cable carried messages under the sea.|interlocking serial | They had a {transatlantic} friendship, writing letters for fifty years.|interlocking serial",
      "interlocking serial",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Ropes and films are *spliced*; glass and styles are *fused*; gears and ideas *mesh*; a fan *whirs* while a bee *buzzes*; a *buzzer* signals and a *stopwatch* times.",
        "绳子和胶片被 *splice*；玻璃和风格被 *fuse*；齿轮和想法 *mesh*；风扇 *whir*，蜜蜂 *buzz*；*buzzer* 发信号，*stopwatch* 计时。",
      ),
      meaning: t(
        "*Interlocking* parts hold each other; *serial* things come one after another; *transatlantic* means across the Atlantic.",
        "*interlocking* 是互相扣住的；*serial* 是一个接一个的；*transatlantic* 是横跨大西洋的。",
      ),
      spell: t(
        "*Whir* doubles its r: *whirred*; *buzz* has a double z and keeps it: *buzzer*; *serial* is not *cereal*; *transatlantic* is one word.",
        "*whir* 双写 r：*whirred*；*buzz* 有两个 z：*buzzer*；*serial* 不是 *cereal*（麦片）；*transatlantic* 是一个词。",
      ),
    },
    notes: `
      splice|two ropes;film scenes;a gene from a plant|to splice is to join two ends; to tie is to fasten with a knot|splice 是拼接；tie 是系|whir/whirred=to whir is to make a soft steady sound, not to join=whir 是呼呼作响;buzz/buzzed=to buzz is to make a bee-like sound, not to join=buzz 是嗡嗡作响|splice together · gene splicing|*splice* ends *-ice*|以 *-ice* 结尾
      fuse|sand into glass;broken bones;jazz and folk songs|to fuse is to melt or blend into one; to attach is to fix one thing to another|fuse 是熔合；attach 是附上|whir/whirs/whirred=to whir is to make a soft sound, not to join=whir 是呼呼作响;buzz/buzzes/buzzed=to buzz is to hum like a bee, not to blend=buzz 是嗡嗡作响|fuse together · fuse with|*fuse* ends with e: *fused*|以 e 结尾
      mesh|two gears;ideas for a company;a new player and a team|to mesh is to fit together well; to match is to be the same or alike|mesh 是啮合、相配；match 是匹配|whir/whirred=to whir is to make a soft sound, not to fit together=whir 是呼呼作响;buzz/buzzed=to buzz is to hum, not to fit together=buzz 是嗡嗡作响|mesh with · mesh perfectly|*mesh* ends *-sh*: *meshes*|以 *-sh* 结尾
      interlocking|a puzzle;tiles with no glue;fingers of two hands|interlocking parts hold each other; overlapping parts lie partly on top|interlocking 是互相连锁的；overlapping 是重叠的|transatlantic=transatlantic means across the Atlantic, not fitting together=transatlantic 是横跨大西洋的;serial=serial means one after another, not holding together=serial 是连续的;buzzed=to buzz is to hum, not to hold together=buzz 是嗡嗡作响;whirred=to whir is to make a soft sound, not to hold together=whir 是呼呼作响|interlocking pieces · interlocking rings|*inter-* + *locking*, one word|*inter-* 加 *locking*，写成一个词
      whir|a fan at night;a printer warming up;a camera|to whir is a soft steady machine sound; to roar is a loud deep sound|whir 是呼呼作响；roar 是轰鸣|splice/spliced/splices=to splice is to join, not to make a sound=splice 是拼接;mesh/meshed/meshes=to mesh is to fit together, not to sound=mesh 是啮合|the whir of a fan · whir quietly|double r in *whirred*, *whirring*|*whirred*、*whirring* 中 r 双写
      buzz|a bee at a jam jar;a phone;a school full of news|to buzz is a bee-like hum, or to be busy; to ring is to sound like a bell|buzz 是嗡嗡作响；ring 是铃响|splice/spliced/splices/splicing=to splice is to join, not to make a sound=splice 是拼接;fuse/fused/fuses/fusing=to fuse is to melt together, not to hum=fuse 是熔合|buzz with excitement · a phone buzzes|double z: *buzz*|两个 z
      buzzer|a door;a quiz team;the end of a game|a buzzer makes a buzzing signal; a bell rings|buzzer 是蜂鸣器；bell 是铃|stopwatch=a stopwatch times things, it is not pressed at a door=stopwatch 是秒表;serial=serial means one after another, not a device=serial 是连续的|press the buzzer · the final buzzer|*buzz* + *-er*, double z|*buzz* 加 *-er*
      stopwatch|runners;melting ice;a swimmer at the wall|a stopwatch times exactly; a clock shows the time of day|stopwatch 是秒表；clock 是钟|buzzer=a buzzer makes a sound, it does not time=buzzer 是蜂鸣器;transatlantic=transatlantic means across the ocean, not a watch=transatlantic 是横跨大西洋的|time with a stopwatch · click the stopwatch|*stop* + *watch*, one word|*stop* 加 *watch*，写成一个词
      serial|a novel each week;a phone's number;a radio drama|serial means in a series; cereal is a breakfast food|serial 是连续的；cereal 是麦片|interlocking=interlocking means fitting together, not one after another=interlocking 是互相连锁的;transatlantic=transatlantic means across the ocean, not in parts=transatlantic 是横跨大西洋的;stopwatch=a stopwatch times things, not a drama=stopwatch 是秒表;buzzer=a buzzer makes a sound, not a story=buzzer 是蜂鸣器|a serial number · in serial form|*serial* sounds like *cereal*|与 *cereal* 同音
      transatlantic|a flight without a stop;a cable under the sea;letters for fifty years|transatlantic means across the Atlantic; transpacific means across the Pacific|transatlantic 是横跨大西洋的；transpacific 是横跨太平洋的|interlocking=interlocking means fitting together, not across an ocean=interlocking 是互相连锁的;serial=serial means one after another, not across an ocean=serial 是连续的|a transatlantic flight · a transatlantic cable|*trans-* + *Atlantic*, one word|*trans-* 加 *Atlantic*，写成一个词
    `,
  },
});

/** topics are the word topics of screens and signals. */
export const topics: readonly TopicDef[] = [screens, joiningAndSignals].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [screens, joiningAndSignals].map((v) => v.batch);
