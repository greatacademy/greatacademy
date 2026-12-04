// C1 words around the house: the fittings and people of a house, its flowers and cards, and its food; parts of
// the body, and the small things that tie, hold and cover (docs/english-curriculum.md §6.7). Chosen from the open
// lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const house = vocabularyTopic({
  id: "c1-words-around-the-house-1",
  title: t("Around the house, 1", "屋里屋外（一）"),
  summary: t(
    "The house, its flowers and its food: handrail, workbench, worktable and doorkeeper; lavatory, bouquet and valentine; bun, sparerib and squash.",
    "房屋、花与食物：扶手、工作台、工作桌和看门人；厕所、花束和情人节卡片；小圆面包、排骨和南瓜类蔬菜。",
  ),
  intro: t(
    "A **handrail** is a long bar to hold on stairs, a **workbench** is a strong table for working with tools, and a **worktable** is a table for sewing, cooking or other work. A **doorkeeper** guards the door of a building. A **lavatory** is a toilet, a **bouquet** is a bunch of flowers, and a **valentine** is a card sent on Valentine's Day, February 14. A **bun** is a small, round, soft bread, and a **sparerib** is a pork rib with a little meat on it. A **squash** is a vegetable like a pumpkin, a sport played with rackets in a closed court, and to squash is to press flat.",
    "**handrail**（扶手）是楼梯边供手扶的长杆，**workbench**（工作台）是用工具干活的结实桌子，**worktable**（工作桌）是缝纫、做饭或做其他活的桌子。**doorkeeper**（看门人）守着楼的大门。**lavatory**（厕所）就是卫生间，**bouquet**（花束）是一束花，**valentine**（情人节卡片）是二月十四日情人节寄出的卡片。**bun**（小圆面包）是小而圆的软面包，**sparerib**（排骨）是带少量肉的猪肋骨。**squash**（南瓜类蔬菜；壁球）是像南瓜的蔬菜，也是在封闭场地里用球拍打的运动；squash 作动词是压扁。",
  ),
  prerequisites: ["c1-words-times-and-routines-2"],
  words: [
    word(
      "handrail handrails",
      "a long bar fixed to a wall or along stairs for people to hold",
      "扶手；栏杆",
      "Hold the {handrail} when you go down the stairs.|doormat ceiling | The old man gripped the {handrail} on the bus.|doormat ceiling | The bridge has {handrails} on both sides.|doormats ceilings",
      "handbag guardrail",
    ),
    word(
      "workbench workbenches",
      "a strong table for working on with tools",
      "工作台",
      "Dad keeps his tools on the {workbench} in the garage.|bedside mattress | She sawed the wood on her {workbench}.|mattress pillow | The carpenter's {workbench} was covered in sawdust.|mattress pillow",
      "workbook bench~press",
    ),
    word(
      "worktable worktables",
      "a table used for work such as sewing, cooking or drawing",
      "工作桌",
      "The tailor spread the cloth on his {worktable}.|bathtub pillow | The kitchen has a large {worktable} for rolling out dough.|bathtub pillow | Paints and brushes covered the artist's {worktable}.|bathtub pillow",
      "timetable worksheet",
    ),
    word(
      "doorkeeper doorkeepers",
      "a person who guards the door of a building and lets people in",
      "看门人；门卫",
      "The {doorkeeper} checked our tickets at the theater door.|chef plumber | The old {doorkeeper} knew everyone who lived in the building.|chef plumber | Two {doorkeepers} stood at the palace gate.|chefs plumbers",
      "doorstep goalkeeper",
    ),
    word(
      "lavatory lavatories",
      "a toilet, or a room with one",
      "厕所；盥洗室",
      "The {lavatory} is at the end of the hall, next to the bathroom.|balcony attic | Please wash your hands after using the {lavatory}.|balcony attic | The plane has two {lavatories} at the back.|balconies attics",
      "laboratory lavender",
    ),
    word(
      "bouquet bouquets",
      "a bunch of flowers arranged in an attractive way",
      "花束",
      "The bride carried a {bouquet} of white roses.|saucepan hammer | He gave his teacher a {bouquet} on the last day of school.|saucepan hammer | The singer was handed {bouquets} after the concert.|saucepans hammers",
      "banquet boutique",
    ),
    word(
      "valentine valentines",
      "a card that you send to someone you love on Valentine's Day, February 14; the person you send it to",
      "情人节卡片；情人",
      "He sent her a {valentine} with a red heart on it.|receipt passport | The children made {valentines} for their parents.|receipts passports | Will you be my {valentine}?|landlord neighbor",
      "vaccine valiant",
    ),
    word(
      "bun buns",
      "a small, round, soft bread or sweet cake; hair twisted into a round shape at the back of the head",
      "小圆面包；圆发髻",
      "We ate warm cinnamon {buns} at the bakery.|nails bricks | A hamburger comes in a sesame {bun}.|nail brick | The dancer wore her hair in a tight {bun}.|brick nail",
      "bum bud",
    ),
    word(
      "sparerib spareribs",
      "a rib of pork with a little meat on it, cooked and eaten",
      "猪排骨；肋排",
      "We had sweet and sour {spareribs} for dinner.|teaspoons sponges | Grandpa grilled {spareribs} on the barbecue.|teaspoons sponges | He chewed the meat off the {sparerib}.|teaspoon sponge",
      "spare~tire rib~cage",
    ),
    word(
      "squash squashes squashed",
      "a vegetable with hard skin and soft flesh, like a pumpkin; a game played with rackets in a closed court; to press flat",
      "南瓜类蔬菜；壁球；压扁",
      "We roasted a {squash} with honey for dinner.|bouquet handrail | He plays {squash} with his friend twice a week.|lavatory bouquet | I sat on my sandwich and {squashed} it.|polished painted",
      "squad squish",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *handrail* is held on stairs, a *workbench* is for tools, a *worktable* is for sewing or cooking, a *doorkeeper* guards a door, and a *lavatory* is a toilet.",
        "*handrail* 是楼梯扶手，*workbench* 用来摆工具干活，*worktable* 用来缝纫或做饭，*doorkeeper* 看门，*lavatory* 是厕所。",
      ),
      meaning: t(
        "A *bouquet* is a bunch of flowers, a *valentine* is a love card, a *bun* is a small bread, a *sparerib* is a pork rib, and a *squash* is a vegetable, a sport or to press flat.",
        "*bouquet* 是花束，*valentine* 是情人节卡片，*bun* 是小圆面包，*sparerib* 是猪排骨，*squash* 是南瓜类蔬菜、壁球或压扁。",
      ),
      spell: t(
        "*Bouquet* comes from French and sounds like boo-KAY; *lavatory* is not *laboratory*; *valentine* takes a capital in *Valentine's Day*.",
        "*bouquet* 来自法语，读作 boo-KAY；*lavatory* 不是 *laboratory*；*valentine* 在 *Valentine's Day* 中大写。",
      ),
    },
    notes: `
      handrail|going down stairs;an old man on a bus;both sides of a bridge|a handrail is held for safety; a handbag carries your things|handrail 是扶手；handbag 是手提包|doormat/doormats=a doormat lies on the floor and can't be gripped going downstairs=doormat 是门垫;ceiling/ceilings=you can't hold the ceiling on stairs or on a bus=ceiling 是天花板|hold the handrail · a bridge's handrails|*hand* + *rail*|*hand* 加 *rail*
      workbench|tools in a garage;sawing wood;a carpenter's sawdust|a workbench is for tools; a workbook is for exercises|workbench 是工作台；workbook 是练习册|bedside=tools are kept in a garage on a bench, not by a bed=bedside 是床边;mattress=you don't saw wood on a mattress=mattress 是床垫;pillow=sawdust doesn't cover a carpenter's pillow=pillow 是枕头|on the workbench · a carpenter's workbench|*work* + *bench*|*work* 加 *bench*
      worktable|a tailor's cloth;rolling out dough;an artist's paints|a worktable is for work; a timetable lists times|worktable 是工作桌；timetable 是时间表|bathtub=you don't spread cloth, roll dough or paint in a bathtub=bathtub 是浴缸;pillow=a pillow is soft and too small to work on=pillow 是枕头|a large worktable · on the worktable|*work* + *table*|*work* 加 *table*
      doorkeeper|tickets at a theater;knowing everyone in a building;a palace gate|a doorkeeper guards a door; a goalkeeper guards a goal|doorkeeper 是看门人；goalkeeper 是守门员|chef/chefs=a chef cooks in the kitchen, not at the door or gate=chef 是厨师;plumber/plumbers=a plumber fixes pipes, not tickets at a door=plumber 是水管工|the doorkeeper checked · palace doorkeepers|*door* + *keeper*|*door* 加 *keeper*
      lavatory|the end of the hall;washing hands after;two at the back of a plane|a lavatory is a toilet; a laboratory is for science|lavatory 是厕所；laboratory 是实验室|balcony/balconies=you don't wash your hands after using a balcony, and planes have no balconies=balcony 是阳台;attic/attics=an attic is at the top of a house, not at the end of a hall or on a plane=attic 是阁楼|use the lavatory · a plane's lavatories|*lavatory* is not *laboratory*|*lavatory* 不是 *laboratory*
      bouquet|a bride's white roses;the last day of school;after a concert|a bouquet is flowers; a banquet is a big formal meal|bouquet 是花束；banquet 是宴会|saucepan/saucepans=a saucepan is for cooking, not a gift of flowers=saucepan 是平底锅;hammer/hammers=nobody hands a singer hammers after a concert=hammer 是锤子|a bouquet of roses · bouquets for a singer|sounds like boo-KAY|读作 boo-KAY
      valentine|a red heart;children making cards;being someone's love|a valentine is a love card; a vaccine protects against disease|valentine 是情人节卡片；vaccine 是疫苗|receipt/receipts=a receipt shows what you paid, not a red heart=receipt 是收据;passport/passports=children can't make passports for their parents=passport 是护照;landlord=*will you be my landlord* doesn't ask for love=landlord 是房东;neighbor=*will you be my neighbor* isn't the Valentine's question=neighbor 是邻居|send a valentine · be my valentine|capital in *Valentine's Day*|*Valentine's Day* 中大写
      bun|cinnamon at a bakery;a hamburger;a dancer's hair|a bun is a small bread or a round knot of hair; a bud is a flower not yet open|bun 是小圆面包或发髻；bud 是花蕾|nails/nail=you can't eat nails at a bakery, and a hamburger isn't held in a nail=nail 是钉子;bricks/brick=bricks are for building, not eating or wearing in the hair=brick 是砖|a cinnamon bun · hair in a bun|*bun* has one n|*bun* 只有一个 n
      sparerib|sweet and sour;grilled on a barbecue;meat chewed off|a sparerib is a pork rib; a spare tire is an extra wheel|sparerib 是排骨；spare tire 是备胎|teaspoons/teaspoon=you don't eat teaspoons for dinner or chew meat off one=teaspoon 是茶匙;sponges/sponge=you don't grill sponges or chew meat off one=sponge 是海绵|sweet and sour spareribs · grill spareribs|*spare* + *rib*|*spare* 加 *rib*
      squash|roasted with honey;played twice a week;a sat-on sandwich|squash is a vegetable, a sport or pressing flat; a squad is a team|squash 是南瓜类蔬菜、壁球或压扁；squad 是小队|bouquet=you don't roast flowers or play them=bouquet 是花束;handrail=a handrail isn't roasted for dinner=handrail 是扶手;lavatory=you can't play a toilet with a friend=lavatory 是厕所;polished=sitting on a sandwich doesn't polish it=polish 是擦亮;painted=sitting on a sandwich doesn't paint it=paint 是涂漆|play squash · squash it flat|*squash* has *qu*|*squash* 中是 *qu*
    `,
  },
});

const small = vocabularyTopic({
  id: "c1-words-around-the-house-2",
  title: t("Around the house, 2", "屋里屋外（二）"),
  summary: t(
    "The body and small things: gum, cane, hip and thumb; cord, thread and clip; mask, tag and tack.",
    "身体与小物件：牙龈、手杖、髋部和拇指；绳子、线和夹子；口罩、标签和图钉。",
  ),
  intro: t(
    "**Gum** is a sweet you chew but do not swallow, and your **gums** hold your teeth. A **cane** is a walking stick, or the hard stem of a plant such as sugar cane. Your **hip** is where your leg joins your body, and your **thumb** is the short, thick finger on the side of your hand. A **cord** is a thin rope or an electric wire, a **thread** is a thin string for sewing, and a **clip** is a small object that holds things together. A **mask** covers the face, a **tag** is a small label with information, and a **tack** is a short nail with a wide, flat head.",
    "**gum**（口香糖）是只嚼不咽的糖，**gums**（牙龈）固定着你的牙齿。**cane**（手杖；茎）是拐杖，或甘蔗之类植物的硬茎。**hip**（髋部）是腿与身体连接的地方，**thumb**（拇指）是手侧边又短又粗的手指。**cord**（细绳；电线）是细绳或电线，**thread**（线）是缝纫用的细线，**clip**（夹子）是把东西夹在一起的小物件。**mask**（面具；口罩）遮住脸，**tag**（标签）是写有信息的小标签，**tack**（图钉；平头钉）是头宽而平的短钉。",
  ),
  prerequisites: ["c1-words-around-the-house-1"],
  words: [
    word(
      "gum gums",
      "a sweet that you chew but do not swallow; the firm pink flesh around your teeth",
      "口香糖；牙龈",
      "Please don't chew {gum} in class.|soup rice | Someone stuck a piece of {gum} under the desk.|soup rice | Brush gently, or your {gums} may bleed.|elbows knees",
      "gun gem",
    ),
    word(
      "cane canes",
      "a stick that helps someone walk; the long, hard stem of some plants",
      "手杖；（植物的）茎",
      "My grandfather walks with a {cane} since he hurt his knee.|mask thread | Sugar is made from sugar {cane}.|mask thread | The farmers cut the tall {canes} by hand.|masks threads",
      "can crane",
    ),
    word(
      "hip hips",
      "the part on each side of your body where your leg joins it",
      "髋部；臀部",
      "She stood with her hands on her {hips}.|thumbs gums | My grandmother broke her {hip} when she fell.|thumb gum | Dancers move their {hips} to the music.|gums thumbs",
      "hop lip",
    ),
    word(
      "thumb thumbs",
      "the short, thick finger on the side of your hand",
      "拇指",
      "The baby sucks her {thumb} when she is tired.|hip elbow | He gave me a {thumbs} up to show that all was well.|hips elbows | I hit my {thumb} with the hammer.|hip gum",
      "thump numb",
    ),
    word(
      "cord cords",
      "a strong, thin rope or string; an electric wire with a cover",
      "细绳；电线",
      "She tied the box with a piece of {cord}.|glue paint | The lamp's {cord} is too short to reach the socket.|lid tack | He tripped over the phone {cord}.|lid tack",
      "chord card",
    ),
    word(
      "thread threads threaded",
      "a very thin string used for sewing; to pass a thread through a hole",
      "线；穿（线）",
      "She sewed the button on with black {thread}.|cord glue | I {threaded} the needle and began to sew.|polished painted | I lost the {thread} of the story when the phone rang.|lid tack",
      "threat throat",
    ),
    word(
      "clip clips clipped",
      "a small object that holds things together or in place; to fix with one; to cut",
      "夹子；夹住；剪",
      "Hold the papers together with a paper {clip}.|tack thumb | She wore a butterfly {clip} in her hair.|tack thumb | The gardener {clipped} the hedge into a neat shape.|watered planted",
      "clap clipboard",
    ),
    word(
      "mask masks masked",
      "a cover for the face, to hide it, protect it or make you look like someone else",
      "面具；口罩",
      "Doctors wear {masks} during operations.|tags cords | The children wore animal {masks} at the party.|tags cords | Divers wear a {mask} to see under water.|tag cord",
      "mark musk",
    ),
    word(
      "tag tags tagged",
      "a small label with information, tied or fixed to something",
      "标签；标牌",
      "The price {tag} says this shirt costs ten dollars.|mask cane | Each suitcase had a name {tag} on its handle.|mask cane | The dog wears a {tag} with its address on its collar.|mask cane",
      "tug tack",
    ),
    word(
      "tack tacks",
      "a short nail with a sharp point and a wide, flat head; a thumbtack or drawing pin",
      "平头钉；图钉",
      "She fixed the poster to the board with {tacks}.|threads gums | Be careful, there's a {tack} on the floor.|thread gum | A carpet {tack} held the edge of the rug down.|thread gum",
      "tag track",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Gum* is chewed, a *cane* helps you walk, your *hip* joins leg and body, your *thumb* is the short finger, and a *cord* is a thin rope or wire.",
        "*gum* 用来嚼，*cane* 帮助走路，*hip* 是腿与身体相连处，*thumb* 是短粗的手指，*cord* 是细绳或电线。",
      ),
      meaning: t(
        "A *thread* is for sewing, a *clip* holds things, a *mask* covers the face, a *tag* is a label, and a *tack* is a short flat-headed nail.",
        "*thread* 用来缝纫，*clip* 把东西夹住，*mask* 遮住脸，*tag* 是标签，*tack* 是平头短钉。",
      ),
      spell: t(
        "*Thumb* has a silent b; *cord* is a rope but *chord* is notes played together; *clip* doubles the p in *clipped*.",
        "*thumb* 中的 b 不发音；*cord* 是绳子，*chord* 是和弦；*clip* 变 *clipped* 时双写 p。",
      ),
    },
    notes: `
      gum|chewing in class;stuck under a desk;bleeding when brushing|gum is chewed; a gun shoots|gum 是口香糖；gun 是枪|soup=you can't stick soup under a desk, and chewing it in class isn't the point=soup 是汤;rice=a piece of rice doesn't stick under a desk like a sticky sweet=rice 是米饭;elbows=brushing your teeth doesn't make your elbows bleed=elbow 是肘;knees=brushing teeth doesn't touch your knees=knee 是膝盖|chew gum · bleeding gums|*gum* has one m|*gum* 只有一个 m
      cane|walking after a hurt knee;sugar;tall stems cut by hand|a cane is a walking stick or a plant stem; a crane lifts heavy things|cane 是手杖或茎；crane 是起重机|mask/masks=a mask covers the face and doesn't help you walk or make sugar=mask 是面具;thread/threads=a thread is too thin to lean on, and sugar isn't made from it=thread 是线|walk with a cane · sugar cane|*cane* is not *can*|*cane* 不是 *can*
      hip|hands on them;broken in a fall;dancers moving|your hip joins leg and body; your lip is on your mouth|hip 是髋部；lip 是嘴唇|thumbs/thumb=you can't put your hands on your thumbs or move them to music like this=thumb 是拇指;gums/gum=you can't stand with hands on your gums or break them in a fall=gum 是牙龈|hands on hips · a broken hip|*hip* has one p|*hip* 只有一个 p
      thumb|a tired baby;all well;a hammer|the thumb is the short finger; to thump is to hit hard|thumb 是拇指；thump 是重击|hip/hips=a baby can't suck her hip, and *hips up* doesn't mean all is well=hip 是髋部;elbow/elbows=a baby can't suck her elbow, and *elbows up* isn't the sign=elbow 是肘;gum=you can't hit your gum with a hammer while working=gum 是牙龈|suck your thumb · thumbs up|the b is silent|b 不发音
      cord|tying a box;a lamp too short;tripping over a phone|a cord is a rope or wire; a chord is notes played together|cord 是绳子或电线；chord 是和弦|glue=you tie a box with string, not glue=glue 是胶水;paint=you can't tie a box with paint=paint 是颜料;lid=a lamp's lid can't reach a socket, and you can't trip over a phone lid=lid 是盖子;tack=a tack is a tiny nail, too short to reach a socket or trip over=tack 是图钉|a piece of cord · an electric cord|*cord* is not *chord*|*cord* 不是 *chord*
      thread|a button sewn on;a needle;a story's line|a thread is for sewing; a threat warns of harm|thread 是线；threat 是威胁|cord=a cord is too thick for sewing a button=cord 是绳子;glue=you sew a button with thread, not glue=glue 是胶水;polished=you can't polish a needle to start sewing=polish 是擦亮;painted=painting the needle doesn't get you ready to sew=paint 是涂漆;lid=*lose the lid of a story* isn't the saying=lid 是盖子;tack=a tack is a small pin, not a line of thought=tack 是图钉|a needle and thread · lose the thread|*thread* sounds like *bred*|*thread* 与 *bred* 押韵
      clip|papers together;a butterfly in her hair;a hedge cut neat|a clip holds things; a clipboard is a board with a clip|clip 是夹子；clipboard 是写字板|tack=a tack makes holes and doesn't hold loose papers together or sit in hair=tack 是图钉;thumb=a *paper thumb* isn't a thing, and nobody wears a thumb in their hair=thumb 是拇指;watered=watering doesn't cut a hedge into a shape=water 是浇水;planted=you plant a hedge once, you don't shape it by planting=plant 是种植|a paper clip · clip the hedge|*clipped* doubles the p|*clipped* 双写 p
      mask|doctors in operations;animal faces at a party;divers under water|a mask covers the face; a mark is a sign or a score|mask 是面具；mark 是记号|tags/tag=a label doesn't cover a doctor's face or let a diver see=tag 是标签;cords/cord=a cord is a rope, not a cover for the face=cord 是绳子|wear a mask · animal masks|*mask* ends in *-sk*|*mask* 以 *-sk* 结尾
      tag|a shirt's price;a name on a suitcase;a dog's address|a tag is a label; a tug is a hard pull|tag 是标签；tug 是猛拉|mask=a price isn't written on a mask on a shirt=mask 是面具;cane=a suitcase handle doesn't hold a walking stick with your name=cane 是手杖|a price tag · a name tag|*tagged* doubles the g|*tagged* 双写 g
      tack|a poster on a board;one on the floor;a rug held down|a tack is a short nail; a track is a path|tack 是图钉；track 是小路|threads/thread=a thread can't pin a poster to a board or hurt your foot=thread 是线;gums/gum=gums are in your mouth, and a rug is held down by a nail, not your gums=gum 是牙龈|a drawing tack · carpet tacks|*tack* ends in *-ck*|*tack* 以 *-ck* 结尾
    `,
  },
});

/** topics are the word topics around the house. */
export const topics: readonly TopicDef[] = [house, small].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [house, small].map((v) => v.batch);
