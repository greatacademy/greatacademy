// C1 words of town and travel: the edges and streets of a town and the people who drive in it, and boats,
// planes, cars and the stops of a journey (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const town = vocabularyTopic({
  id: "c1-words-town-and-travel-1",
  title: t("Town and travel, 1", "城镇与出行（一）"),
  summary: t(
    "Around town: outskirts, suburbia, pavement and checkpoint; booth, barbershop and postal; motorist, speeder and getaway.",
    "城里城外：郊区、郊区生活、人行道和检查站；小亭、理发店和邮政的；驾车者、超速者和短假。",
  ),
  intro: t(
    "The **outskirts** are the parts of a town far from its center, and **suburbia** is the suburbs and the way of life there. A **pavement** is the path beside a road where people walk, and a **checkpoint** is a place where people or cars are stopped and checked. A **booth** is a small closed space, such as a ticket booth, and a **barbershop** is a shop where men have their hair cut. **Postal** means about the post. A **motorist** is someone who drives a car, a **speeder** drives too fast, and a **getaway** is a short holiday, or an escape.",
    "**outskirts**（郊区）是城镇远离中心的部分，**suburbia**（郊区生活）指郊区及那里的生活方式。**pavement**（人行道）是路边供人步行的道，**checkpoint**（检查站）是拦下人或车检查的地方。**booth**（小亭；隔间）是售票亭之类的小封闭空间，**barbershop**（理发店）是男士理发的店。**postal**（邮政的）指与邮寄有关的。**motorist**（驾车者）是开汽车的人，**speeder**（超速者）开车太快，**getaway**（短假；逃离）是短暂的度假，或逃跑。",
  ),
  prerequisites: ["c1-words-clothes-and-looks-2"],
  words: [
    word(
      "outskirts",
      "the parts of a town or city that are furthest from its center",
      "郊区；市郊",
      "They live on the {outskirts} of the city, near the fields.|headquarters downtown | The new airport is on the {outskirts} of town.|headquarters downtown | Factories were built on the {outskirts}, away from the houses in the center.|headquarters downtown",
      "outsiders miniskirts",
    ),
    word(
      "suburbia",
      "the suburbs of a city, and the way of life of the people who live there",
      "郊区；郊区生活",
      "They left the busy city for the quiet streets of {suburbia}.|wilderness downtown | The film is about family life in American {suburbia}.|wilderness downtown | {Suburbia} is full of neat lawns and family cars.|Wilderness Downtown",
      "suburban utopia",
    ),
    word(
      "pavement pavements",
      "the path at the side of a road for people to walk on; a sidewalk in American English",
      "人行道",
      "Children should walk on the {pavement}, not in the road.|ceiling roof | Cars parked on the {pavement} block the way for people with prams.|ceiling roof | The {pavements} were wet and shiny after the rain.|ceilings roofs",
      "payment basement",
    ),
    word(
      "checkpoint checkpoints",
      "a place where people or vehicles are stopped and checked, for example at a border",
      "检查站；关卡",
      "Every car had to stop at the {checkpoint} at the border.|playground bakery | The runners passed the third {checkpoint} at noon.|playground bakery | Guards checked our passports at two {checkpoints}.|playgrounds bakeries",
      "checkmate standpoint",
    ),
    word(
      "booth booths",
      "a small, partly closed space where one person can do something, such as sell tickets, vote or make a phone call",
      "小亭；隔间；摊位",
      "Buy your tickets at the {booth} by the gate.|attic tunnel | Each voter goes into a {booth} to fill in the paper alone.|attic tunnel | The fair had {booths} selling crafts and food.|attics tunnels",
      "boot both",
    ),
    word(
      "barbershop barbershops",
      "a shop where men and boys have their hair cut",
      "理发店",
      "Dad takes my brother to the {barbershop} for a haircut.|bakery pharmacy | The old {barbershop} has a red and white striped pole outside.|bakery pharmacy | Men sit and chat while they wait in the {barbershop}.|bakery pharmacy",
      "barbecue workshop",
    ),
    word(
      "postal",
      "about the post and the sending of letters and parcels",
      "邮政的；邮寄的",
      "Please write your {postal} address on the form.|medical musical | {Postal} workers deliver letters even in the rain.|Medical Musical | The {postal} service raised the price of stamps.|medical musical",
      "posture portal",
    ),
    word(
      "motorist motorists",
      "a person who drives a car",
      "驾车者；汽车司机",
      "The {motorist} stopped to let the children cross.|pedestrian cyclist | Snow on the roads made life hard for {motorists}.|pedestrians cyclists | A {motorist} was fined for parking in the bus lane.|pedestrian swimmer",
      "motorcycle motive",
    ),
    word(
      "speeder speeders",
      "a person who drives faster than the law allows",
      "超速驾驶者",
      "A police camera caught the {speeder} on the motorway.|passenger pedestrian | Speed bumps slow down {speeders} near schools.|passengers pedestrians | The {speeder} had to pay a large fine.|passenger pedestrian",
      "speedometer spender",
    ),
    word(
      "getaway getaways",
      "a short holiday; an escape",
      "短假；出游；逃离",
      "We're planning a weekend {getaway} to the seaside.|homework checkup | The cabin by the lake is the perfect {getaway}.|homework checkup | The goat jumped the fence and made its {getaway}.|bed breakfast",
      "gateway giveaway",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "The *outskirts* are far from the center, *suburbia* is suburban life, a *pavement* is for walking, a *checkpoint* stops and checks, and a *booth* is a small space.",
        "*outskirts* 远离市中心，*suburbia* 是郊区生活，*pavement* 供人行走，*checkpoint* 拦下检查，*booth* 是小隔间。",
      ),
      meaning: t(
        "A *barbershop* cuts men's hair, *postal* is about the post, a *motorist* drives, a *speeder* drives too fast, and a *getaway* is a short holiday or an escape.",
        "*barbershop* 给男士理发，*postal* 与邮政有关，*motorist* 开车，*speeder* 开车太快，*getaway* 是短假或逃离。",
      ),
      spell: t(
        "*Outskirts* is always plural; *pavement* is British, and Americans say *sidewalk*; *getaway* is one word.",
        "*outskirts* 总是复数；*pavement* 是英式，美式说 *sidewalk*；*getaway* 是一个词。",
      ),
    },
    notes: `
      outskirts|near the fields;a new airport;factories away from the center|the outskirts are far from the center; downtown is the center|outskirts 是郊区；downtown 是市中心|headquarters=a headquarters is a main office, not an area of a city near the fields=headquarters 是总部;downtown=downtown is the center, the opposite of near the fields=downtown 是市中心|on the outskirts of · the city's outskirts|always plural|总是复数
      suburbia|leaving the busy city;American family life;neat lawns and family cars|suburbia is the suburbs; suburban is the adjective|suburbia 是郊区生活；suburban 是形容词|wilderness/Wilderness=wild land has no streets, lawns or family cars=wilderness 是荒野;downtown/Downtown=leaving the busy city doesn't take you downtown=downtown 是市中心|in suburbia · American suburbia|*suburb* + *-ia*|*suburb* 加 *-ia*
      pavement|walking safely;parked cars and prams;wet after rain|a pavement is for walking; a payment is money paid|pavement 是人行道；payment 是付款|ceiling/ceilings=you walk on the ground, not on a ceiling=ceiling 是天花板;roof/roofs=children don't walk on roofs, and cars can't park there=roof 是屋顶|on the pavement · wet pavements|American *sidewalk*|美式 *sidewalk*
      checkpoint|stopping at the border;runners at noon;passports checked|a checkpoint stops and checks; a standpoint is a point of view|checkpoint 是检查站；standpoint 是立场|playground/playgrounds=a playground is for children, not for checking cars or passports=playground 是游乐场;bakery/bakeries=a bakery sells bread, and runners don't pass it as part of the course=bakery 是面包店|a border checkpoint · pass a checkpoint|*check* + *point*|*check* 加 *point*
      booth|tickets by the gate;voting alone;crafts at a fair|a booth is a small space; a boot is a shoe|booth 是小亭；boot 是靴子|attic/attics=you don't buy tickets in a room under a roof=attic 是阁楼;tunnel/tunnels=a tunnel is a passage, not a small place to vote alone or sell crafts=tunnel 是隧道|a ticket booth · a phone booth|*booth* ends in *-th*|*booth* 以 *-th* 结尾
      barbershop|a haircut for a brother;a striped pole;men chatting while they wait|a barbershop cuts hair; a workshop is for making things|barbershop 是理发店；workshop 是车间|bakery=you don't get a haircut at a bakery=bakery 是面包店;pharmacy=a pharmacy sells medicine, not haircuts=pharmacy 是药店|at the barbershop · an old barbershop|*barber* + *shop*|*barber* 加 *shop*
      postal|an address on a form;delivering letters in rain;the price of stamps|postal is about the post; posture is how you stand|postal 是邮政的；posture 是姿势|medical/Medical=letters and stamps aren't about medicine=medical 是医学的;musical/Musical=delivering letters isn't about music=musical 是音乐的|postal address · the postal service|*post* + *-al*|*post* 加 *-al*
      motorist|stopping for children;snow on the roads;parking in a bus lane|a motorist drives a car; a motorcycle is a bike with an engine|motorist 是驾车者；motorcycle 是摩托车|pedestrian/pedestrians=a pedestrian walks and doesn't stop a car to let children cross=pedestrian 是行人;cyclist/cyclists=a cyclist rides a bicycle, and the word for drivers is needed here=cyclist 是骑车人;swimmer=a swimmer can't park in a bus lane=swimmer 是游泳者|a motorist stopped · motorists on snow|*motor* + *-ist*|*motor* 加 *-ist*
      speeder|a camera on the motorway;speed bumps near schools;a large fine|a speeder drives too fast; a speedometer shows how fast|speeder 是超速者；speedometer 是速度表|passenger/passengers=a passenger isn't driving, so isn't fined for speed=passenger 是乘客;pedestrian/pedestrians=speed bumps slow cars, not people walking=pedestrian 是行人|catch a speeder · slow down speeders|*speed* + *-er*|*speed* 加 *-er*
      getaway|a weekend by the sea;a cabin by a lake;a goat over a fence|a getaway is a short holiday or an escape; a gateway is an entrance|getaway 是短假或逃离；gateway 是入口|homework=a trip to the seaside isn't homework=homework 是家庭作业;checkup=a cabin by a lake isn't a doctor's visit=checkup 是体检;bed=a goat jumping a fence doesn't make its bed=bed 是床;breakfast=a goat over a fence is escaping, not making breakfast=breakfast 是早餐|a weekend getaway · make a getaway|*get* + *away*, one word|*get* 加 *away*，一个词
    `,
  },
});

const travel = vocabularyTopic({
  id: "c1-words-town-and-travel-2",
  title: t("Town and travel, 2", "城镇与出行（二）"),
  summary: t(
    "Boats, planes and cars: ferryboat, yacht, airplane and aircraft; aircrew, windshield and steering wheel; bumper, landing and stopover.",
    "船、飞机和汽车：渡船、游艇、飞机和航空器；机组人员、挡风玻璃和方向盘；保险杠、着陆和中途停留。",
  ),
  intro: t(
    "A **ferryboat** carries people and cars across water, and a **yacht** is a sailing boat or a large boat used for pleasure. An **airplane** is a plane, and **aircraft** is any machine that flies, from planes to helicopters. The **aircrew** are the people who work on a plane. The **windshield** is the front window of a car, the **steering wheel** turns the car, and a **bumper** is the bar at the front or back of a car that protects it in a small crash. A **landing** is when a plane comes down to the ground, and a **stopover** is a short stay on a long journey.",
    "**ferryboat**（渡船）运送人和车过水，**yacht**（游艇；帆船）是供休闲用的帆船或大船。**airplane**（飞机）就是飞机，**aircraft**（航空器）是所有能飞的机器，从飞机到直升机。**aircrew**（机组人员）是在飞机上工作的人。**windshield**（挡风玻璃）是汽车的前窗，**steering wheel**（方向盘）用来转向，**bumper**（保险杠）是车前后在小碰撞中起保护作用的横杠。**landing**（着陆）是飞机降落到地面，**stopover**（中途停留）是长途旅行中的短暂停留。",
  ),
  prerequisites: ["c1-words-town-and-travel-1"],
  words: [
    word(
      "ferryboat ferryboats",
      "a boat that carries people, cars and goods across a river or a short stretch of sea",
      "渡船；渡轮",
      "We took the {ferryboat} across the river to the island.|airplane bicycle | The {ferryboat} carries forty cars on each trip.|bicycle scooter | Old {ferryboats} still cross the harbor every hour.|bicycles scooters",
      "ferris~wheel lifeboat",
    ),
    word(
      "yacht yachts",
      "a boat with sails used for racing or pleasure; a large, expensive boat for pleasure",
      "游艇；帆船",
      "The {yacht} sailed out of the harbor with its white sails full.|tractor caravan | Rich families keep {yachts} in the marina.|tractors caravans | She learned to sail a small {yacht} on the lake.|tractor caravan",
      "yard yawn",
    ),
    word(
      "airplane airplanes aeroplane aeroplanes",
      "a vehicle with wings and engines that flies",
      "飞机",
      "The {airplane} took off and climbed above the clouds.|submarine tractor | Children waved at the {airplanes} flying overhead.|submarines tractors | Our {airplane} landed safely in the storm.|submarine tractor",
      "airport airline",
    ),
    word(
      "aircraft",
      "any vehicle that can fly, such as a plane or helicopter",
      "飞机；航空器",
      "The airport handles hundreds of {aircraft} a day.|ships trucks | Helicopters and planes are both {aircraft}.|ships trucks | The {aircraft} carried two hundred passengers.|ship truck",
      "airfare spacecraft",
    ),
    word(
      "aircrew aircrews",
      "the pilots and other people who work on a plane during a flight",
      "机组人员；空勤人员",
      "The {aircrew} welcomed the passengers on board.|audience choir | The {aircrew} checked that everyone had a seat belt on.|audience shoppers | A new {aircrew} took over the plane in Dubai.|audience choir",
      "airfield shipwreck",
    ),
    word(
      "windshield windshields windscreen windscreens",
      "the front window of a car or other vehicle",
      "挡风玻璃",
      "Rain ran down the {windshield} and the wipers swept it away.|bumper trunk | A stone cracked the car's {windshield}.|horn seat | She scraped the ice off the {windscreen}.|bumper trunk",
      "windmill windbreaker",
    ),
    word(
      "steering~wheel steering~wheels",
      "the wheel that a driver turns to make a car go left or right",
      "方向盘",
      "Keep both hands on the {steering wheel} when you drive.|back~seat car~roof | He turned the {steering wheel} sharply to miss the dog.|back~seat car~roof | In Britain, the {steering wheel} is on the right side of the car.|back~seat spare~tire",
      "spinning~wheel steer",
    ),
    word(
      "bumper bumpers",
      "a bar on the front and back of a car that protects it in a small crash",
      "保险杠",
      "The truck hit our back {bumper} in the car park.|engine steering~wheel | The two cars were stuck {bumper} to bumper in the traffic jam.|horn engine | The {bumpers} on old cars were made of shiny metal.|windshields seats",
      "bumpy bummer",
    ),
    word(
      "landing landings",
      "the coming down of a plane or bird onto the ground; a flat area at the top of stairs",
      "着陆；楼梯平台",
      "The pilot made a smooth {landing} on the wet runway as we arrived.|takeoff departure | Passengers clapped after the difficult {landing}.|takeoff departure | Her bedroom is on the {landing} at the top of the stairs.|basement cellar",
      "lending land",
    ),
    word(
      "stopover stopovers",
      "a short stay somewhere in the middle of a long journey",
      "中途停留",
      "We had a two-day {stopover} in Singapore on our way to Australia.|destination departure | The flight has a {stopover} in Dubai.|destination departure | Birds use the lake as a {stopover} on their long migration.|destination departure",
      "stopwatch hangover",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *ferryboat* crosses water, a *yacht* sails for pleasure, an *airplane* flies, *aircraft* are all flying machines, and the *aircrew* work on a plane.",
        "*ferryboat* 渡水，*yacht* 用来休闲航行，*airplane* 在天上飞，*aircraft* 是所有飞行器，*aircrew* 在飞机上工作。",
      ),
      meaning: t(
        "The *windshield* is the front window, the *steering wheel* turns the car, a *bumper* protects in a crash, a *landing* is coming down, and a *stopover* is a short stay.",
        "*windshield* 是前挡风玻璃，*steering wheel* 控制方向，*bumper* 在碰撞中起保护作用，*landing* 是降落，*stopover* 是中途停留。",
      ),
      spell: t(
        "*Yacht* has a silent *ch*: YOT; *aircraft* is the same in the plural; *windshield* is American and *windscreen* British.",
        "*yacht* 中的 *ch* 不发音，读作 YOT；*aircraft* 单复数同形；*windshield* 是美式，*windscreen* 是英式。",
      ),
    },
    notes: `
      ferryboat|across the river to an island;forty cars a trip;crossing the harbor every hour|a ferryboat crosses water; a lifeboat saves people at sea|ferryboat 是渡船；lifeboat 是救生艇|airplane=you fly over a river, not across it on the water, and the word here is a boat=airplane 是飞机;bicycle/bicycles=a bicycle can't carry forty cars or cross a harbor=bicycle 是自行车;scooter/scooters=a scooter can't carry cars across water=scooter 是滑板车|take the ferryboat · an old ferryboat|*ferry* + *boat*|*ferry* 加 *boat*
      yacht|white sails out of a harbor;rich families in a marina;learning to sail on a lake|a yacht sails for pleasure; a yard is a space by a house|yacht 是游艇；yard 是院子|tractor/tractors=a tractor works on a farm and has no sails=tractor 是拖拉机;caravan/caravans=a caravan is a home on wheels pulled by a car, not sailed=caravan 是房车|sail a yacht · a racing yacht|*yacht* sounds like YOT|*yacht* 读作 YOT
      airplane|climbing above clouds;flying overhead;landing in a storm|an airplane is a plane; an airport is where planes land|airplane 是飞机；airport 是机场|submarine/submarines=a submarine goes under the sea, not above the clouds=submarine 是潜水艇;tractor/tractors=a tractor can't fly=tractor 是拖拉机|the airplane took off · airplanes overhead|British *aeroplane*|英式 *aeroplane*
      aircraft|hundreds a day at an airport;helicopters and planes;two hundred passengers|aircraft are all flying machines; a spacecraft goes into space|aircraft 是航空器；spacecraft 是航天器|ships/ship=an airport handles things that fly, not ships=ship 是船;trucks/truck=helicopters and planes aren't trucks=truck 是卡车|hundreds of aircraft · a passenger aircraft|plural: *aircraft*|复数仍是 *aircraft*
      aircrew|welcoming passengers;checking seat belts;taking over in Dubai|the aircrew work on a plane; an airfield is where planes land|aircrew 是机组人员；airfield 是机场|audience=an audience watches a show and doesn't check seat belts or fly a plane=audience 是观众;shoppers=shoppers don't check passengers' seat belts=shopper 是购物者;choir=a choir sings and doesn't fly a plane=choir 是合唱团|the aircrew welcomed · a new aircrew|*air* + *crew*|*air* 加 *crew*
      windshield|rain and wipers;a crack from a stone;ice scraped off|a windshield is the front window; a windmill turns in the wind|windshield 是挡风玻璃；windmill 是风车|bumper=wipers don't sweep a bumper, and you don't scrape ice off one to see=bumper 是保险杠;trunk=wipers don't clear the trunk at the back=trunk 是后备箱;horn=a horn makes a sound and isn't glass to crack=horn 是喇叭;seat=a seat is inside the car, where a flying stone can't reach=seat 是座位|a cracked windshield · scrape the windscreen|British *windscreen*|英式 *windscreen*
      steering wheel|both hands while driving;turning to miss a dog;the right side in Britain|a steering wheel turns a car; a spinning wheel makes thread|steering wheel 是方向盘；spinning wheel 是纺车|back seat=you can't keep your hands on the back seat while you drive or turn it=back seat 是后座;car roof=you don't hold or turn the roof to drive=car roof 是车顶;spare tire=the spare tire is in the trunk, not where the driver sits=spare tire 是备胎|hold the steering wheel · turn the steering wheel|two words|两个词
      bumper|a truck in a car park;a traffic jam;shiny old metal|a bumper protects a car; bumpy is full of bumps|bumper 是保险杠；bumpy 是颠簸的|engine=a truck hitting the back of a car hits its bumper, not the engine, and *engine to bumper* isn't a saying=engine 是发动机;steering wheel=a truck can't hit the steering wheel from outside=steering wheel 是方向盘;horn=*horn to bumper* isn't the saying for cars close together=horn 是喇叭;windshields=windshields are glass, not metal bars=windshield 是挡风玻璃;seats=seats are inside and don't protect in a crash=seat 是座位|bumper to bumper · a back bumper|*bump* + *-er*|*bump* 加 *-er*
      landing|a wet runway;clapping passengers;the top of the stairs|a landing is coming down or the top of stairs; lending is giving for a while|landing 是着陆或楼梯平台；lending 是借出|takeoff=a takeoff is leaving the ground, not arriving, and passengers clap in relief when a hard landing ends=takeoff 是起飞;departure=a departure is leaving, not coming down=departure 是出发;basement=a basement is underground, not at the top of the stairs=basement 是地下室;cellar=a cellar is below the house=cellar 是地窖|a smooth landing · on the landing|*land* + *-ing*|*land* 加 *-ing*
      stopover|Singapore on the way to Australia;a flight via Dubai;birds on a long migration|a stopover is a short stay on the way; a destination is where you are going|stopover 是中途停留；destination 是目的地|destination=Singapore is *on the way* to Australia, not the end of the trip=destination 是目的地;departure=a departure is leaving, not a stay in the middle=departure 是出发|a stopover in · a two-day stopover|*stop* + *over*|*stop* 加 *over*
    `,
  },
});

/** topics are the word topics of town and travel. */
export const topics: readonly TopicDef[] = [town, travel].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [town, travel].map((v) => v.batch);
