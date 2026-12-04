// C1 words of everyday happenings: waiting, joining and parting, and doing things again; and the small changes
// that make things longer, wider, weaker, lighter, looser, gone or blocked (docs/english-curriculum.md §6.7).
// Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const again = vocabularyTopic({
  id: "c1-words-everyday-happenings-1",
  title: t("Everyday happenings, 1", "日常事务（一）"),
  summary: t(
    "Waiting, joining and doing again: await, reconnect, detach and detachment; disconnect, rejoin and redo; repaint, resume and rediscover.",
    "等待、连接与重做：等待、重新连接、分离和超然；断开、重新加入和重做；重新粉刷、恢复和重新发现。",
  ),
  intro: t(
    "To **await** something is to wait for it, and to **reconnect** is to join again. To **detach** is to take one part off another, and **detachment** is the feeling of not being involved, or a small group sent away from the main one. To **disconnect** is to break a connection, and to **rejoin** is to join a group again. To **redo** is to do again, to **repaint** is to paint again, and to **resume** is to start again after a stop. To **rediscover** is to find again something that was lost or forgotten.",
    "**await**（等待）是等候某事，**reconnect**（重新连接）是再次连上。**detach**（分离）是把一部分从另一部分上拆下，**detachment**（超然；分遣队）是不投入的感觉，或从大部队派出的一小队人。**disconnect**（断开）是切断连接，**rejoin**（重新加入）是再次加入一个团体。**redo**（重做）是再做一遍，**repaint**（重新粉刷）是重新上漆，**resume**（恢复）是停下后重新开始。**rediscover**（重新发现）是再次找到丢失或遗忘的东西。",
  ),
  prerequisites: ["c1-words-around-the-house-2"],
  words: [
    word(
      "await awaits awaited awaiting",
      "to wait for something",
      "等待；等候",
      "We {await} your reply with interest.|ignore forget | The prisoners in the story {awaited} their release.|regretted escaped | A big surprise {awaits} you at home.|follows forgets",
      "awake award",
    ),
    word(
      "reconnect reconnects reconnected reconnecting",
      "to join or connect again after being apart",
      "重新连接；重新联系",
      "The power came back, and the internet {reconnected} after a minute.|disappeared crashed | The phone lost the signal in the tunnel but {reconnected} outside.|vanished crashed | After twenty years, she {reconnected} with her school friends online.|quarreled argued",
      "recollect disconnect",
    ),
    word(
      "detach detaches detached detaching",
      "to take one part off another; to stop feeling involved",
      "使分离；拆下；超脱",
      "{Detach} the form along the dotted line and post it.|Attach Fold | The last carriage {detached} from the train.|joined clung | You can {detach} the hood from this jacket.|sew glue",
      "attach detect",
    ),
    word(
      "detachment",
      "the feeling of not being involved or interested; a small group of soldiers or workers sent away from the main group",
      "超然；冷漠；分遣队",
      "The doctor listened with calm {detachment} as the boy described his pain.|panic excitement | She watched the argument with cool {detachment}.|panic excitement | A small {detachment} of firefighters went to guard the bridge.|crowd audience",
      "attachment department",
    ),
    word(
      "disconnect disconnects disconnected disconnecting",
      "to break a connection, or to stop the supply of electricity, water or gas",
      "断开；切断",
      "{Disconnect} the computer before you clean it.|Plug Charge | Our phone was {disconnected} because we forgot to pay the bill.|repaired upgraded | The engineer {disconnected} the old pipes.|polished painted",
      "reconnect disconcert",
    ),
    word(
      "rejoin rejoins rejoined rejoining",
      "to join or come back to a group or place again",
      "重新加入；回到",
      "After her injury healed, she {rejoined} the team.|quit left | The path {rejoins} the main road after the bridge.|leaves crosses | He left the club last year but wants to {rejoin} it now.|quit avoid",
      "rejoice enjoin",
    ),
    word(
      "redo redoes redid redone redoing",
      "to do something again, especially to do it better",
      "重做；重新装修",
      "The teacher asked me to {redo} my homework because it was messy.|forget skip | We {redid} the kitchen with new cupboards.|abandoned emptied | This test must be {redone} next week.|forgotten skipped",
      "undo rodeo",
    ),
    word(
      "repaint repaints repainted repainting",
      "to paint something again",
      "重新粉刷；重画",
      "We {repainted} the fence because the old paint was peeling.|buried washed | The artist {repainted} the sky three times before she was happy.|erased folded | They are {repainting} the classroom a bright yellow.|cleaning sweeping",
      "repair reprint",
    ),
    word(
      "resume resumes resumed resuming",
      "to start again after stopping",
      "重新开始；继续",
      "The game {resumed} after the rain stopped.|ended canceled | Classes will {resume} on Monday after the holiday.|end stop | She took a sip of water and {resumed} her speech.|finished canceled",
      "assume presume",
    ),
    word(
      "rediscover rediscovers rediscovered rediscovering",
      "to find again something that was lost or forgotten",
      "重新发现；再次找到",
      "Scientists {rediscovered} a frog that was thought to be extinct.|invented destroyed | On holiday, I {rediscovered} my love of reading.|lost hid | The lost painting was {rediscovered} in an old attic.|painted destroyed",
      "recover discover",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *await* is to wait for, to *reconnect* is to join again, to *detach* is to take off, *detachment* is calm distance or a small group, and to *disconnect* breaks a link.",
        "*await* 是等待，*reconnect* 是重新连上，*detach* 是拆下，*detachment* 是冷静超然或一小队人，*disconnect* 是断开。",
      ),
      meaning: t(
        "To *rejoin* is to join again, to *redo* is to do again, to *repaint* is to paint again, to *resume* is to start again, and to *rediscover* is to find again.",
        "*rejoin* 是重新加入，*redo* 是重做，*repaint* 是重新粉刷，*resume* 是重新开始，*rediscover* 是重新发现。",
      ),
      spell: t(
        "*Detach* has no t before the ch; *await* takes no *for*; *redo* makes *redid* and *redone*, like *do*.",
        "*detach* 中 ch 前没有 t；*await* 后不加 *for*；*redo* 像 *do* 一样变成 *redid* 和 *redone*。",
      ),
    },
    notes: `
      await|a reply with interest;prisoners in a story;a surprise at home|await takes an object with no *for*; wait needs *for*|await 后直接跟宾语；wait 要加 *for*|ignore=*with interest* means you want the reply, so you don't ignore it=ignore 是忽视;forget=you can't forget a reply you are interested in=forget 是忘记;regretted=prisoners don't regret their own release=regret 是后悔;escaped=*escaped their release* isn't English=escape 是逃跑;follows=a surprise doesn't follow you home=follow 是跟随;forgets=a surprise can't forget you=forget 是忘记|await a reply · a surprise awaits|*a-* + *wait*|*a-* 加 *wait*
      reconnect|the internet after a power cut;a phone after a tunnel;old school friends|to reconnect is to join again; to recollect is to remember|reconnect 是重新连接；recollect 是回忆|disappeared=the internet coming back isn't disappearing=disappear 是消失;crashed=getting the signal back outside isn't a crash=crash 是崩溃;vanished=a phone outside the tunnel gets its signal back, it doesn't vanish=vanish 是消失;quarreled=finding old friends online after twenty years isn't fighting with them=quarrel 是争吵;argued=getting back in touch isn't arguing=argue 是争论|reconnect with · the internet reconnected|*re-* + *connect*|*re-* 加 *connect*
      detach|a form on a dotted line;the last carriage;a jacket's hood|to detach is to take off; to attach is to fix on|detach 是拆下；attach 是附上|Attach=you post a form after tearing it off, not after fixing it on=attach 是附上;Fold=folding along the line doesn't separate the form to post=fold 是折叠;joined=a carriage that comes off the train doesn't join it=join 是连接;clung=a carriage coming off doesn't hold on tight=cling 是紧贴;sew=you can sew a hood on, but *can detach* is about taking it off=sew 是缝;glue=a hood isn't glued off=glue 是粘|detach the form · a detachable hood|no t before the ch|ch 前没有 t
      detachment|a calm doctor;a cool watcher;firefighters at a bridge|detachment is calm distance; attachment is a close bond|detachment 是超然；attachment 是依恋|panic=a doctor listening *calmly* isn't in panic=panic 是恐慌;excitement=*cool* watching isn't excited=excitement 是兴奋;crowd=a crowd isn't sent as a small group to guard something=crowd 是人群;audience=an audience watches a show, it doesn't guard a bridge=audience 是观众|calm detachment · a detachment of|*detach* + *-ment*|*detach* 加 *-ment*
      disconnect|cleaning a computer;an unpaid bill;old pipes|to disconnect breaks a link; to disconcert is to worry someone|disconnect 是断开；disconcert 是使不安|Plug=you unplug before cleaning, you don't plug in=plug 是插上;Charge=charging a computer while cleaning it is dangerous=charge 是充电;repaired=an unpaid bill doesn't get your phone repaired=repair 是修理;upgraded=forgetting to pay doesn't get you a better service=upgrade 是升级;polished=an engineer taking out old pipes doesn't polish them=polish 是擦亮;painted=removing old pipes isn't painting them=paint 是涂漆|disconnect the power · get disconnected|*dis-* + *connect*|*dis-* 加 *connect*
      rejoin|a team after an injury;a path after a bridge;a club left last year|to rejoin is to join again; to rejoice is to be very happy|rejoin 是重新加入；rejoice 是欣喜|quit=a healed player comes back, she doesn't quit, and wanting it now means coming back=quit 是退出;left=after healing she returned, not left=leave 是离开;leaves=a path that meets the main road again doesn't leave it=leave 是离开;crosses=*rejoins the road after the bridge* means coming back to it, not going over it=cross 是穿过;avoid=wanting a club back isn't avoiding it=avoid 是避开|rejoin the team · rejoin the road|*re-* + *join*|*re-* 加 *join*
      redo|messy homework;new kitchen cupboards;a test next week|to redo is to do again; to undo is to reverse|redo 是重做；undo 是撤销|forget/forgotten=a teacher doesn't ask you to forget your homework, and a test *must be* done again=forget 是忘记;skip/skipped=a teacher doesn't ask you to skip homework=skip 是跳过;abandoned=putting in new cupboards isn't leaving the kitchen=abandon 是放弃;emptied=new cupboards are more than emptying the kitchen=empty 是清空|redo your homework · redo the kitchen|past: *redid*, *redone*|过去式：*redid*，过去分词：*redone*
      repaint|a peeling fence;the sky three times;a yellow classroom|to repaint is to paint again; to reprint is to print again|repaint 是重新粉刷；reprint 是重印|buried=a peeling fence isn't buried=bury 是埋;washed=washing doesn't fix peeling paint=wash 是洗;erased=an artist happy with her sky has painted it, not just rubbed it out=erase 是擦掉;folded=you don't fold a sky in a painting=fold 是折叠;cleaning=cleaning doesn't make a room bright yellow=clean 是打扫;sweeping=sweeping doesn't change a room's color=sweep 是扫|repaint the fence · repainted the sky|*re-* + *paint*|*re-* 加 *paint*
      resume|rain stopping;Monday after a holiday;a sip of water|to resume is to start again; to assume is to suppose|resume 是重新开始；assume 是假设|ended/end=a game *after the rain stopped* goes on again, it doesn't end=end 是结束;canceled=a game that goes on after rain wasn't canceled, and a speech after a sip continues=cancel 是取消;stop=classes after a holiday start again, they don't stop=stop 是停止;finished=a sip of water is a pause, not the end of a speech=finish 是完成|resume play · classes resume|*re-* + *sume*, not *presume*|*re-* 加 *sume*，不是 *presume*
      rediscover|a frog thought extinct;a love of reading;a painting in an attic|to rediscover is to find again; to recover is to get better or get back|rediscover 是重新发现；recover 是恢复|invented=scientists can't invent a frog=invent 是发明;destroyed=a lost painting found in an attic wasn't destroyed, and a frog thought gone was found=destroy 是毁坏;lost=a holiday where you enjoy reading again isn't losing it=lose 是失去;hid=finding a love of reading isn't hiding it=hide 是隐藏;painted=a lost painting found in an attic wasn't painted there=paint 是画|rediscover a love of · rediscovered in an attic|*re-* + *discover*|*re-* 加 *discover*
    `,
  },
});

const change = vocabularyTopic({
  id: "c1-words-everyday-happenings-2",
  title: t("Everyday happenings, 2", "日常事务（二）"),
  summary: t(
    "Small changes: expire, misplace, lengthen and widen; weaken, lighten and straighten; loosen, erase and clog.",
    "细小的变化：过期、放错地方、加长和加宽；削弱、减轻和弄直；松开、擦掉和堵塞。",
  ),
  intro: t(
    "A ticket or a passport **expires** when it reaches the end of the time it can be used. To **misplace** something is to put it somewhere and forget where. To **lengthen** is to make longer, and to **widen** is to make wider. To **weaken** is to make or become less strong, and to **lighten** is to make lighter in weight or color. To **straighten** is to make straight, and to **loosen** is to make less tight. To **erase** is to remove completely, and to **clog** is to block a pipe or a road.",
    "车票或护照到了可以使用的期限就 **expire**（过期）。**misplace**（放错地方）是把东西放在某处却忘了在哪儿。**lengthen**（加长）是使变长，**widen**（加宽）是使变宽。**weaken**（削弱）是使变得不那么强，**lighten**（减轻；使变浅）是使重量变轻或颜色变浅。**straighten**（弄直）是使变直，**loosen**（松开）是使不那么紧。**erase**（擦掉）是彻底去除，**clog**（堵塞）是堵住管道或道路。",
  ),
  prerequisites: ["c1-words-everyday-happenings-1"],
  words: [
    word(
      "expire expires expired expiring",
      "to come to the end of the time when it can be used",
      "过期；到期；失效",
      "My passport {expires} next month, so I need a new one.|begins arrives | This milk {expired} three days ago, so don't drink it.|ripened grew | The parking ticket {expired} at noon.|started opened",
      "inspire expert",
    ),
    word(
      "misplace misplaces misplaced misplacing",
      "to put something somewhere and then forget where it is",
      "放错地方；丢失",
      "I've {misplaced} my glasses again. Have you seen them?|cleaned bought | Don't {misplace} your ticket, or you can't get on the train.|show print | He often {misplaces} his keys in the morning.|polishes copies",
      "displace misspell",
    ),
    word(
      "lengthen lengthens lengthened lengthening",
      "to make or become longer",
      "加长；延长",
      "The tailor {lengthened} my trousers by two centimeters because they were too short.|shortened narrowed | The days {lengthen} in spring.|shorten darken | The school plans to {lengthen} the lunch break.|shorten cancel",
      "length strengthen",
    ),
    word(
      "widen widens widened widening",
      "to make or become wider",
      "加宽；扩大",
      "They are {widening} the road to stop traffic jams.|narrowing closing | Her eyes {widened} in surprise.|narrowed closed | The river {widens} as it nears the sea.|narrows dries",
      "wide widow",
    ),
    word(
      "weaken weakens weakened weakening",
      "to make or become less strong",
      "削弱；使虚弱",
      "The long illness {weakened} his muscles.|strengthened built | The storm {weakened} as it moved over land.|grew strengthened | Too much water can {weaken} the walls of an old house.|strengthen protect",
      "weekend wake",
    ),
    word(
      "lighten lightens lightened lightening",
      "to make something less heavy, less dark or less serious",
      "减轻；使变亮；使轻松",
      "Take out the books to {lighten} your bag.|fill thicken | The sun {lightened} her hair in the summer.|darkened thickened | His joke {lightened} the mood in the room.|darkened worsened",
      "lightning brighten",
    ),
    word(
      "straighten straightens straightened straightening",
      "to make or become straight or tidy",
      "弄直；整理",
      "He {straightened} his tie before the interview.|loosened crumpled | She {straightened} the pictures on the wall.|tilted dropped | The road {straightens} after the last bend.|curves twists",
      "straight strengthen",
    ),
    word(
      "loosen loosens loosened loosening",
      "to make something less tight or less firmly fixed",
      "松开；放松",
      "He {loosened} his belt after the big dinner.|tightened buckled | {Loosen} the lid by turning it to the left.|Tighten Seal | Rain had {loosened} the soil, and the rocks slid down.|hardened dried",
      "lessen lose",
    ),
    word(
      "erase erases erased erasing",
      "to remove writing, a recording or data completely",
      "擦掉；抹去；删除",
      "She {erased} the pencil marks with a rubber.|drew traced | The files were {erased} by mistake, so the work was lost.|saved printed | Time cannot {erase} the memory of that day.|bring recall",
      "eraser raise",
    ),
    word(
      "clog clogs clogged clogging",
      "to block something so that things cannot pass through",
      "堵塞；阻塞",
      "Hair {clogged} the bathroom drain.|cleaned emptied | Fallen leaves {clog} the gutters every autumn.|clean empty | Traffic {clogged} the streets after the match.|cleared emptied",
      "clot cog",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *expire* is to run out of time, to *misplace* is to lose for a while, to *lengthen* makes longer, to *widen* makes wider, and to *weaken* makes less strong.",
        "*expire* 是到期，*misplace* 是暂时放丢，*lengthen* 是加长，*widen* 是加宽，*weaken* 是削弱。",
      ),
      meaning: t(
        "To *lighten* makes lighter, to *straighten* makes straight, to *loosen* makes less tight, to *erase* removes, and to *clog* blocks.",
        "*lighten* 使变轻或变浅，*straighten* 使变直，*loosen* 使变松，*erase* 去除，*clog* 堵塞。",
      ),
      spell: t(
        "*Lightening* makes lighter, but *lightning* is the flash in a storm; *loosen* has double o; *clog* doubles the g in *clogged*.",
        "*lightening* 是使变轻，*lightning* 是闪电；*loosen* 有两个 o；*clog* 变 *clogged* 时双写 g。",
      ),
    },
    notes: `
      expire|a passport next month;milk three days ago;a parking ticket at noon|to expire is to run out; to inspire is to give ideas or courage|expire 是到期；inspire 是激励|begins=a passport that begins next month wouldn't need replacing=begin 是开始;arrives=a passport arriving next month doesn't make you need a new one=arrive 是到达;ripened=milk doesn't ripen=ripen 是成熟;grew=milk doesn't grow=grow 是生长;started=a ticket that started at noon doesn't need to be renewed=start 是开始;opened=a ticket doesn't open=open 是打开|expire next month · an expired ticket|*ex-* + *pire*|*ex-* 加 *pire*
      misplace|glasses again;a train ticket;keys in the morning|to misplace is to put down and forget where; to displace is to force out of a place|misplace 是放错地方；displace 是迫使离开|cleaned=*Have you seen them?* means they are lost, not cleaned=clean 是清洁;bought=buying glasses doesn't make you ask where they are=buy 是买;show=you must show your ticket to get on, not *not show* it=show 是出示;print=you don't need to avoid printing a ticket=print 是打印;polishes=polishing keys doesn't happen often in the morning as a problem=polish 是擦亮;copies=copying keys isn't a daily morning trouble=copy 是复制|misplace my keys · misplaced glasses|*mis-* + *place*|*mis-* 加 *place*
      lengthen|trousers at a tailor's;days in spring;the lunch break|to lengthen makes longer; to strengthen makes stronger|lengthen 是加长；strengthen 是加强|shortened/shorten=trousers that were too short need more length, and days don't get shorter in spring=shorten 是缩短;narrowed=making trousers thinner isn't changing their length=narrow 是变窄;darken=days get lighter in spring, not darker=darken 是变暗;cancel=*cancel the lunch break* isn't making it longer=cancel 是取消|lengthen the break · the days lengthen|*length* + *-en*|*length* 加 *-en*
      widen|stopping traffic jams;eyes in surprise;a river near the sea|to widen makes wider; a widow's husband has died|widen 是加宽；widow 是寡妇|narrowing/narrowed/narrows=narrowing a road makes jams worse, eyes open wide in surprise, and rivers get wider near the sea=narrow 是变窄;closing/closed=closing a road doesn't stop jams, and surprised eyes open=close 是关闭;dries=a river doesn't dry up as it reaches the sea=dry 是变干|widen the road · eyes widened|*wide* + *-en*, one e|*wide* 加 *-en*，只有一个 e
      weaken|a long illness;a storm over land;water in old walls|to weaken makes less strong; a weekend is Saturday and Sunday|weaken 是削弱；weekend 是周末|strengthened/strengthen=a long illness doesn't make muscles stronger, storms lose strength over land, and water harms walls=strengthen 是加强;built=illness doesn't build muscles=build 是增强;grew=storms die down over land, they don't grow=grow 是增强;protect=too much water damages walls, it doesn't protect them=protect 是保护|weaken the walls · the storm weakened|*weak* + *-en*|*weak* 加 *-en*
      lighten|books out of a bag;hair in the sun;a joke and the mood|to lighten makes lighter; lightning is a flash in a storm|lighten 是减轻；lightning 是闪电|fill=taking out books doesn't fill a bag=fill 是装满;thicken=taking books out doesn't make the bag thicker=thicken 是加厚;darkened=the sun makes hair paler, and a joke cheers a room=darken 是变暗;thickened=the sun doesn't make hair thicker=thicken 是变厚;worsened=a joke made the mood better, not worse=worsen 是恶化|lighten the load · lighten the mood|*lightening* is not *lightning*|*lightening* 不是 *lightning*
      straighten|a tie before an interview;pictures on a wall;the road after a bend|to straighten makes straight; straight is the adjective|straighten 是弄直；straight 是形容词|loosened=before an interview you make your tie neat, not loose=loosen 是松开;crumpled=nobody crumples their tie to look smart=crumple 是弄皱;tilted=tidying pictures means making them level, not tilted=tilt 是使倾斜;dropped=dropping pictures isn't tidying them=drop 是掉落;curves=*after the last bend* the road is straight, it doesn't curve=curve 是弯曲;twists=a road with no more bends doesn't twist=twist 是扭曲|straighten your tie · the road straightens|*straight* + *-en*|*straight* 加 *-en*
      loosen|a belt after dinner;a lid turned left;soil and sliding rocks|to loosen makes less tight; to lessen makes less|loosen 是松开；lessen 是减少|tightened=after a big dinner you need more room, not a tighter belt=tighten 是收紧;buckled=buckling a belt doesn't give you more room=buckle 是扣上;Tighten=turning a lid to the left opens it=tighten 是拧紧;Seal=turning a lid left doesn't seal it=seal 是密封;hardened=hard soil wouldn't let rocks slide=harden 是变硬;dried=rain doesn't dry soil=dry 是变干|loosen a belt · loosen the soil|*loose* + *-n*, double o|*loose* 加 *-n*，两个 o
      erase|pencil marks and a rubber;files lost by mistake;the memory of a day|to erase removes; an eraser is the thing that removes|erase 是擦掉；eraser 是橡皮|drew=a rubber removes marks, it doesn't draw them=draw 是画;traced=a rubber doesn't trace=trace 是描摹;saved=saved files aren't lost=save 是保存;printed=printing files doesn't lose the work=print 是打印;bring=*time cannot bring the memory* doesn't mean it stays=bring 是带来;recall=*time cannot recall a memory* isn't the meaning=recall 是回忆起|erase the marks · erase a file|*erase* + *-r* gives *eraser*|*erase* 加 *-r* 构成 *eraser*
      clog|hair in a drain;leaves in gutters;traffic after a match|to clog is to block; a clot is a lump of blood|clog 是堵塞；clot 是血块|cleaned/clean=hair doesn't clean a drain, and leaves don't clean gutters=clean 是清洁;emptied/empty=hair and leaves fill drains and gutters, they don't empty them=empty 是清空;cleared=traffic after a match fills the streets=clear 是清除|a clogged drain · clog the streets|*clogged* doubles the g|*clogged* 双写 g
    `,
  },
});

/** topics are the word topics of everyday happenings. */
export const topics: readonly TopicDef[] = [again, change].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [again, change].map((v) => v.batch);
