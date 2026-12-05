// Exam words of things: nouns of nature and the body, and of objects, places and marks, which the test subjects use and
// no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General Service List; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const nature = vocabularyTopic({
  id: "exam-words-things-1",
  title: t("Exam Words: Things, 1", "考试词汇：事物（一）"),
  summary: t(
    "Nature and the body: shell, rat, lip, tongue, stem, seal, web, trail and cluster.",
    "自然与身体：壳、老鼠、嘴唇、舌头、茎、海豹、网、小路和簇。",
  ),
  intro: t(
    "Science and nature have words of their own. A **shell** covers an egg or a turtle, and a **rat** is like a large mouse. Our **lips** are the edges of the mouth, and the **tongue** tastes food. A **stem** holds a flower, and a **seal** swims in the sea. A spider spins a **web**, a **trail** is a path, and a **cluster** is a group of things close together.",
    "科学与自然有自己的词。**shell**（壳）包着鸡蛋或乌龟，**rat**（老鼠）像大号的鼠。**lip**（嘴唇）是嘴的边缘，**tongue**（舌头）用来尝味道。**stem**（茎）托着花，**seal**（海豹）在海里游。蜘蛛织 **web**（网），**trail**（小路）是一条路，**cluster**（簇）是聚在一起的一群东西。",
  ),
  prerequisites: ["b2-words-ecosystems", "b2-words-parts-of-the-body"],
  words: [
    word(
      "shell shells",
      "the hard outer cover of an egg, a nut or some animals",
      "壳；贝壳",
      "The turtle hid its head inside its {shell}.|web stem | We collected {shells} on the beach.|webs lips | Crack the egg and throw away the {shell}.|tongue web",
      "web stem",
    ),
    word(
      "rat rats",
      "an animal like a large mouse, with a long tail",
      "老鼠；大鼠",
      "{Rats} can live in cities, close to people.|shells stems | Scientists often study {rats} in the lab to test new medicines.|webs lips | A {rat} ran across the kitchen floor.|stem shell",
      "shell stem",
    ),
    word(
      "lip lips",
      "one of the two soft edges of the mouth",
      "嘴唇",
      "Her {lips} were dry from the cold wind.|stems webs | He put his finger to his {lips} to ask for quiet.|shells trails | The baby's top {lip} was covered in milk.|stem web",
      "stem web",
    ),
    word(
      "tongue tongues",
      "the soft part inside the mouth used for tasting and speaking; a language",
      "舌头；语言",
      "Dogs cool down by putting out their {tongues}.|stems webs | The {tongue} helps us taste food.|lip stem | Her mother {tongue} is Spanish.|lip web",
      "lip stem",
    ),
    word(
      "stem stems",
      "the long thin part of a plant that holds its leaves or flowers; to come from something",
      "茎；梗；源于",
      "Cut the {stems} of the flowers before you put them in water.|lips trails | The {stem} carries water from the roots to the leaves.|seal web | Many health problems {stem} from a poor diet.|seal shell",
      "seal web",
    ),
    word(
      "seal seals sealed",
      "a sea animal with a smooth body that eats fish; to close something tightly",
      "海豹；密封",
      "{Seals} lie on the rocks in the sun.|webs stems | Make sure the box is {sealed} before you post it.|stemmed trailed | A baby {seal} has white fur.|web stem",
      "web stem",
    ),
    word(
      "web webs",
      "a net of thin threads made by a spider; the internet",
      "网；蜘蛛网；网络",
      "A spider spins a {web} to catch flies.|seal cluster | I found the answer on the {web}.|lip stem | The food {web} shows which animals eat which.|lip rat",
      "seal cluster",
    ),
    word(
      "trail trails",
      "a path through the countryside; marks left by someone or something moving",
      "小路；踪迹",
      "We followed a {trail} through the forest.|lip seal | The snail left a shiny {trail} on the path.|cluster lip | Hikers must stay on the marked {trails}.|lips clusters",
      "lip seal",
    ),
    word(
      "cluster clusters",
      "a group of similar things close together; to form such a group",
      "群；簇；聚集",
      "A {cluster} of stars shone above the hills.|lip rat | Grapes grow in {clusters}.|lips trails | Small houses {cluster} around the old church.|stem seal",
      "lip rat",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Think of where it belongs: a turtle's *shell*, a flower's *stem*, a spider's *web*, a forest *trail*, a *cluster* of stars, your mother *tongue*.",
        "想想它属于哪里：乌龟的 *shell*、花的 *stem*、蜘蛛的 *web*、林间 *trail*、一 *cluster* 星星、你的母语 *tongue*。",
      ),
      meaning: t(
        "*Lips* are outside the mouth and the *tongue* inside; a *seal* is an animal, or a tight close; a *trail* is a path or the marks left behind.",
        "*lips* 在嘴外，*tongue* 在嘴里；*seal* 是动物，也是密封；*trail* 是小路，也是留下的痕迹。",
      ),
      spell: t(
        "*Tongue* ends in a silent *-ue*; *shell* has double l; *cluster* has *-ster*; *trail* has *ai*.",
        "*tongue* 以不发音的 *-ue* 结尾；*shell* 有两个 l；*cluster* 中有 *-ster*；*trail* 中是 *ai*。",
      ),
    },
    notes: `
      shell|a turtle's head;a beach;an egg|a shell is a hard outer cover; the inside is soft|shell 是壳；inside 是内部|web/webs=a web is a spider's net, not where a turtle hides or what you collect on a beach=web 是网;stem=*inside its stem* isn't where a turtle's head goes=stem 是茎;lips=*collected lips on the beach* isn't sense=lip 是嘴唇;tongue=an egg has no tongue to throw away=tongue 是舌头|a turtle's shell · an egg shell|*shell* has double l|*shell* 有两个 l
      rat|animals in cities;medicine tests;a kitchen floor|a rat is like a large mouse; a mouse is smaller|rat 是大鼠；mouse 是小鼠|shells/shell=shells are hard covers, and they can't live in cities or run=shell 是壳;stems/stem=stems are parts of plants, not animals that run=stem 是茎;webs=*study webs in the lab* isn't about testing medicines on animals=web 是网;lips=*study lips in the lab* isn't English=lip 是嘴唇|lab rats · a rat ran|*rat* has a short a, as in *cat*|*rat* 的 a 读短音，如 *cat*
      lip|cold wind;asking for quiet;milk on a baby|lips are the soft edges of the mouth; teeth are inside it|lip 是嘴唇；teeth 是牙齿|stems/stem=stems are parts of plants, not dry from wind=stem 是茎;webs/web=*her webs were dry* or *the baby's top web* isn't sense=web 是网;shells=*a finger to his shells* isn't English=shell 是壳;trails=*a finger to his trails* is not said in English=trail 是小路|dry lips · a finger to his lips|*lip* has one p, and the plural is *lips*|*lip* 只有一个 p
      tongue|dogs cooling down;tasting food;a first language|the tongue tastes and speaks; the nose smells|tongue 是舌头；nose 是鼻子|stems/stem=stems are plant parts, not what dogs put out or what tastes=stem 是茎;webs=*putting out their webs* isn't English=web 是网;lip=the lip doesn't taste food=lip 是嘴唇;web=*her mother web* is not said in English=web 是网|mother tongue · stick out your tongue|*tongue* ends in a silent *-ue*: TUNG|*tongue* 结尾 *-ue* 不发音
      stem|cutting flowers;water from roots;problems from diet|a stem holds a plant's leaves or flowers, or a cause something comes from; a root is under the ground|stem 是茎、源于；root 是根|lips=*cut the lips of the flowers* isn't English=lip 是嘴唇;trails=*cut the trails of the flowers* is not said in English=trail 是小路;seal=a seal is a sea animal, not part of a plant=seal 是海豹;web=*the web carries water to the leaves* isn't a plant part=web 是网;shell=*problems shell from a poor diet* doesn't work in English=shell 是壳|the stem of · stem from|*stem* is said as it is spelled|*stem* 按拼写发音
      seal|animals on rocks;a box to post;a baby with white fur|a seal is a sea animal, or to close tightly; to open is to unclose|seal 是海豹、密封；open 是打开|webs=webs don't lie on rocks in the sun=web 是网;stems/stem=stems are plant parts, and *a baby stem has white fur* isn't sense=stem 是茎;stemmed=*the box is stemmed* isn't English=stem 是茎;trailed=*the box is trailed* is not said in English=trail 是小路;web=*a baby web* doesn't work in English=web 是网|a baby seal · sealed box|*seal* has *ea*: SEEL|*seal* 中是 *ea*
      web|a spider;finding an answer;who eats which animal|a web is a spider's net or the internet; a nest is a bird's home|web 是网；nest 是鸟巢|seal=a spider doesn't spin a seal=seal 是海豹;cluster=a spider spins a net, not a cluster=cluster 是簇;lip=*found the answer on the lip* isn't English=lip 是嘴唇;stem=*on the stem* isn't where we find answers=stem 是茎;rat=*the food rat* is not said in English=rat 是老鼠|spin a web · on the web|*web* is short: one b|*web* 只有一个 b
      trail|a forest;a snail;hikers|a trail is a path or marks left behind; a road is for cars|trail 是小路、踪迹；road 是公路|lip/lips=*followed a lip through the forest* isn't English=lip 是嘴唇;seal=*followed a seal through the forest* isn't a path=seal 是海豹;cluster/clusters=a cluster is a group of things, not the marks a snail leaves or a path=cluster 是簇|a forest trail · leave a trail|*trail* has *ai*: TRAYL|*trail* 中是 *ai*
      cluster|stars above hills;grapes;houses round a church|a cluster is a group close together; scattered things are spread out|cluster 是簇、群；scattered 是分散的|lip/lips=*a lip of stars* or *grapes grow in lips* isn't English=lip 是嘴唇;rat=*a rat of stars* is not said in English=rat 是老鼠;trails=grapes don't grow in paths=trail 是小路;stem=*houses stem around the church* doesn't work in English=stem 是茎;seal=*houses seal around the church* isn't a phrase English uses=seal 是密封|a cluster of · grow in clusters|*cluster* has *-ster*: KLUS · ter|*cluster* 中有 *-ster*
    `,
  },
});

const objects = vocabularyTopic({
  id: "exam-words-things-2",
  title: t("Exam Words: Things, 2", "考试词汇：事物（二）"),
  summary: t(
    "Objects, places and marks: photograph, van, rail, chamber, hook, stroke, rear, fragment and golden.",
    "物品、处所与痕迹：照片、厢式货车、栏杆、室、钩子、笔画、后部、碎片和金色的。",
  ),
  intro: t(
    "Here are some more things around us. A **photograph** is taken with a camera, and a **van** carries goods. A **rail** is a bar to hold, or the track of a train. A **chamber** is a room for a special use, and a **hook** holds a coat. A **stroke** is a line from a brush, or a sudden illness of the brain. The **rear** is the back, a **fragment** is a broken piece, and **golden** is the colour of gold.",
    "再看看身边的一些事物。**photograph**（照片）用相机拍摄，**van**（厢式货车）运送货物。**rail**（栏杆；铁轨）是供人扶的横杆，或火车的轨道。**chamber**（室）是有特殊用途的房间，**hook**（钩子）用来挂外套。**stroke**（笔画；中风）是毛笔画出的一笔，或突发的脑部疾病。**rear**（后部）是后面，**fragment**（碎片）是破碎的一小块，**golden**（金色的）是金子的颜色。",
  ),
  prerequisites: ["exam-words-things-1"],
  words: [
    word(
      "photograph photographs photographed",
      "a picture made with a camera; to take such a picture",
      "照片；拍照",
      "There's an old {photograph} of my grandparents on the wall.|fragment chamber | She {photographs} birds in the wild.|hooks strokes | The painting was {photographed} for the museum's website.|hooked stroked",
      "fragment chamber",
    ),
    word(
      "van vans",
      "a vehicle bigger than a car, used for carrying goods or people",
      "厢式货车；面包车",
      "The delivery {van} brought our new sofa.|rail chamber | We hired a {van} to move house.|hook rail | Ice-cream {vans} play music in the street.|rails hooks",
      "rail chamber",
    ),
    word(
      "rail rails",
      "a bar to hold on to or hang things on; the track of a train, or trains as a way to travel",
      "栏杆；扶手；铁轨；铁路",
      "Hold on to the {rail} when you go down the stairs.|van stroke | Travelling by {rail} is better for the environment than flying.|hook chamber | The train left the {rails} after hitting a tree.|hooks strokes",
      "van stroke",
    ),
    word(
      "chamber chambers",
      "a room used for a special purpose; a closed space in the body or in a machine",
      "室；会议厅；腔",
      "The heart has four {chambers}.|hooks vans | The leaders met in the council {chamber}.|hook stroke | The king's sleeping {chamber} is at the top of the castle.|van rail",
      "hook van",
    ),
    word(
      "hook hooks hooked",
      "a curved piece of metal or plastic for hanging or catching things; to hang or catch with one",
      "钩子；钩住",
      "Hang your coat on the {hook} by the door.|stroke fragment | The fisherman put a worm on the {hook}.|chamber van | She {hooked} the bag over her arm.|photographed stroked",
      "stroke fragment",
    ),
    word(
      "stroke strokes stroked",
      "a line made by a pen or brush; a sudden illness of the brain; to move your hand gently over something",
      "笔画；中风；抚摸",
      "Chinese characters are written with {strokes} in a fixed order.|vans rails | My grandfather had a {stroke} and now walks with a stick.|hook rail | She gently {stroked} the cat's head.|hooked framed",
      "hook rail",
    ),
    word(
      "rear",
      "the back part of something; at the back",
      "后部；后面的",
      "Please sit at the {rear} of the bus.|fragment chamber | The car's {rear} lights were broken.|fragment stroke | The kitchen is at the {rear} of the house.|hook stroke",
      "fragment chamber",
    ),
    word(
      "fragment fragments",
      "a small piece broken off something",
      "碎片；片段",
      "Archaeologists found {fragments} of an ancient pot.|vans hooks | A {fragment} of glass cut his foot.|van rail | I only heard {fragments} of their conversation.|strokes rails",
      "van rail",
    ),
    word(
      "golden",
      "made of gold or the colour of gold; very good, as a chance",
      "金色的；金的；极好的",
      "The fields were {golden} with ripe wheat.|rear chamber | This is a {golden} chance to study abroad.|rear fragment | The king wore a {golden} crown.|rear van",
      "rear chamber",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Read what the thing does: a *hook* holds a coat, a *rail* is held on the stairs, a *van* carries a sofa, and a *fragment* is broken off.",
        "看物品的用途：*hook* 挂外套，*rail* 在楼梯上供人扶，*van* 运沙发，*fragment* 是碎下来的一块。",
      ),
      meaning: t(
        "A *stroke* is a brush line or a brain illness; the *rear* is the back; a *chamber* is a room with a purpose; *golden* is gold in colour or very good.",
        "*stroke* 是一笔或中风；*rear* 是后部；*chamber* 是有专门用途的房间；*golden* 是金色的或极好的。",
      ),
      spell: t(
        "*Photograph* has *ph* twice, said as f; *chamber* has *ch* as in *chair*; *rear* has *ea*; *golden* is *gold* plus *-en*.",
        "*photograph* 两处 *ph* 都读 f；*chamber* 的 *ch* 读如 *chair*；*rear* 中是 *ea*；*golden* 是 *gold* 加 *-en*。",
      ),
    },
    notes: `
      photograph|grandparents on a wall;birds in the wild;a painting online|a photograph is taken with a camera; a painting is made with a brush|photograph 是照片；painting 是画|fragment=*an old fragment of my grandparents* isn't English=fragment 是碎片;chamber=*a chamber of my grandparents on the wall* is not said in English=chamber 是室;hooks=*hooks birds in the wild* isn't taking pictures=hook 是钩住;strokes=*strokes birds in the wild* means touching them, not taking pictures=stroke 是抚摸;hooked=*the painting was hooked for a website* doesn't work in English=hook 是钩住;stroked=*stroked for the museum's website* isn't a phrase English uses=stroke 是抚摸|take a photograph · photograph birds|*photograph* has *ph* twice, said as f|*photograph* 两处 *ph* 读 f
      van|a sofa delivery;moving house;ice cream|a van carries goods or people; a bike carries one person|van 是厢式货车；bike 是自行车|rail/rails=a rail is a bar or a track, and it can't bring a sofa=rail 是栏杆、铁轨;chamber=*the delivery chamber* isn't a vehicle=chamber 是室;hook/hooks=*hired a hook to move house* isn't English=hook 是钩子|a delivery van · hire a van|*van* has one n|*van* 只有一个 n
      rail|stairs;travel better than flying;a train and a tree|a rail is a bar to hold or the track of a train; a road is for cars|rail 是栏杆、铁轨；road 是公路|van=*hold on to the van on the stairs* isn't sense=van 是厢式货车;stroke/strokes=*hold on to the stroke* isn't English=stroke 是笔画;hook/hooks=*travelling by hook* is not said in English=hook 是钩子;chamber=*travelling by chamber* doesn't work in English=chamber 是室|by rail · hold the rail|*rail* has *ai*: RAYL|*rail* 中是 *ai*
      chamber|the heart;a council meeting;a castle room|a chamber is a room or space with a purpose; a hall is a large open room|chamber 是室、腔；hall 是大厅|hooks/hook=*the heart has four hooks* isn't English=hook 是钩子;vans/van=*the heart has four vans* is not said in English=van 是厢式货车;stroke=*the council stroke* isn't a room=stroke 是笔画;rail=*the king's sleeping rail* isn't a room=rail 是栏杆|the heart's chambers · council chamber|*chamber* has *ch* as in *chair*: CHAYM · ber|*chamber* 的 *ch* 读如 *chair*
      hook|a coat by the door;a fisherman and a worm;a bag on an arm|a hook is a curved piece for hanging or catching; a nail is straight|hook 是钩子；nail 是钉子|stroke=*hang your coat on the stroke* isn't English=stroke 是笔画;fragment=*hang your coat on the fragment* is not said in English=fragment 是碎片;chamber=*a worm on the chamber* doesn't work in English=chamber 是室;van=*a worm on the van* isn't what catches fish=van 是厢式货车;photographed=*photographed the bag over her arm* isn't a phrase English uses=photograph 是拍照;stroked=*stroked the bag over her arm* isn't hanging it=stroke 是抚摸|on the hook · hook over|*hook* has double o: HOOK|*hook* 有两个 o
      stroke|Chinese characters;a grandfather's illness;a cat's head|a stroke is a brush line, a brain illness or a gentle touch; a hit is hard|stroke 是笔画、中风、抚摸；hit 是击打|vans=*written with vans* isn't English=van 是厢式货车;rails=*written with rails* is not said in English=rail 是栏杆;hook=*had a hook and now walks with a stick* isn't an illness=hook 是钩子;rail=*had a rail* isn't an illness=rail 是栏杆;hooked=*gently hooked the cat's head* isn't stroking=hook 是钩住;framed=*framed the cat's head* doesn't work in English=frame 是装框|have a stroke · brush strokes|*stroke* ends in silent e: STROHK|*stroke* 以不发音的 e 结尾
      rear|seats on a bus;a car's lights;a kitchen in a house|the rear is the back; the front is the part ahead|rear 是后部；front 是前部|fragment=*sit at the fragment of the bus* isn't English=fragment 是碎片;chamber=*the chamber of the bus* isn't a place to sit=chamber 是室;stroke=*the car's stroke lights* is not said in English=stroke 是笔画;hook=*at the hook of the house* doesn't work in English=hook 是钩子|at the rear · rear lights|*rear* has *ea*: REER|*rear* 中是 *ea*
      fragment|an ancient pot;glass in a foot;a conversation|a fragment is a small broken piece; the whole is all of it|fragment 是碎片；whole 是整体|vans/van=*vans of an ancient pot* isn't English=van 是厢式货车;hooks=*hooks of an ancient pot* isn't broken pieces=hook 是钩子;rail=*a rail of glass* is not said in English=rail 是栏杆;strokes=*strokes of their conversation* doesn't work in English=stroke 是笔画;rails=*rails of their conversation* isn't a phrase English uses=rail 是栏杆|fragments of · a fragment of glass|*fragment*: FRAG · ment|*fragment* 读 FRAG · ment
      golden|ripe wheat;a chance to study;a crown|golden is gold in colour or very good; silver is grey and shiny|golden 是金色的、极好的；silver 是银色的|rear=*the fields were rear* isn't English=rear 是后部;chamber=*the fields were chamber* is not said in English=chamber 是室;fragment=*a fragment chance* doesn't work in English=fragment 是碎片;van=*a van crown* isn't a phrase English uses=van 是厢式货车|a golden chance · golden fields|*golden* is *gold* plus *-en*|*golden* 是 *gold* 加 *-en*
    `,
  },
});

/** topics are the exam word topics of things. */
export const topics: readonly TopicDef[] = [nature, objects].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [nature, objects].map((v) => v.batch);
