// C1 words of war: the units and ranks of armed forces, and the times, places and acts of war and peace
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const ranks = vocabularyTopic({
  id: "c1-words-war-1",
  title: t("War, 1", "战争（一）"),
  summary: t(
    "Units and ranks: a corps, a squad, a regiment, a battalion; a commander, a corporal, a lieutenant, an admiral, a paratrooper and a sentry.",
    "部队和军衔：军团、班、团、营；指挥官、下士、中尉、海军上将、伞兵和哨兵。",
  ),
  intro: t(
    "Armies are built of units. A **squad** is a small team of about ten, a **battalion** holds several hundred soldiers, a **regiment** is a large unit with its own flag and history, and a **corps** is bigger still, or any organized body of people, such as the press corps. Ranks run from a **corporal**, just above a private, to a **lieutenant**, a junior officer, and up to an **admiral**, who commands a navy's fleet. Whoever is in charge is the **commander**. A **paratrooper** jumps from planes by parachute, and a **sentry** keeps watch at a gate.",
    "军队由各级部队组成。**squad**（班、小队）是约十人的小队，**battalion**（营）有几百名士兵，**regiment**（团）是有自己旗帜和历史的大部队，**corps**（军团）更大，也可指任何有组织的团体，如记者团。军衔从 **corporal**（下士，略高于列兵）到 **lieutenant**（中尉，初级军官），一直到统领海军舰队的 **admiral**（海军上将）。负责指挥的人是 **commander**（指挥官）。**paratrooper**（伞兵）跳伞降落，**sentry**（哨兵）在门口站岗。",
  ),
  prerequisites: ["c1-words-rights-and-justice-2", "b2-words-war-and-peace"],
  words: [
    word(
      "corps",
      "a large unit of an army; a group of people who do the same kind of work",
      "军团；（从事同类工作的）一群人",
      "The army medical {corps} looks after sick soldiers.|sentry admiral | The press {corps} waited outside for the president to speak.|sentry admiral | Each army {corps} is made up of several divisions, tens of thousands of soldiers.|sentry admiral",
      "sentry admiral",
    ),
    word(
      "squad squads",
      "a small group of soldiers; a team of players chosen for a competition",
      "班；小队；（运动）队伍",
      "A {squad} of ten soldiers was sent to guard the bridge.|lieutenant sentry | The coach named the {squad} of twenty-three players for the World Cup.|lieutenant sentry | Our {squad} trained together every morning before the march.|lieutenant sentry",
      "lieutenant sentry",
    ),
    word(
      "commander commanders",
      "the person in charge of a group of soldiers, a ship or an operation",
      "指挥官；司令",
      "The {commander} gave the order to move forward at dawn.|regiment squad | As {commander} of the ship, the captain was responsible for every sailor.|regiment squad | The Roman {commander} led his legion across the river.|regiment squad",
      "regiment squad",
    ),
    word(
      "corporal corporals",
      "a soldier of low rank, just above a private, who leads a few others",
      "下士",
      "The {corporal} was in charge of a small group of soldiers.|admiral battalion | He joined the army as a private and was soon promoted to {corporal}.|admiral battalion | The rank of {corporal} is above private and below sergeant.|admiral battalion",
      "admiral battalion",
    ),
    word(
      "paratrooper paratroopers",
      "a soldier trained to jump from a plane with a parachute",
      "伞兵",
      "The {paratroopers} jumped from the plane and floated down by parachute.|admirals sentries | Every {paratrooper} must learn to land safely after a jump.|admiral sentry | The {paratrooper} packed her parachute carefully before the flight.|admiral sentry",
      "admiral sentry",
    ),
    word(
      "regiment regiments",
      "a large unit of an army, often with its own name, flag and history",
      "团（军队编制）",
      "My great-grandfather served in the same {regiment} for twenty years.|sentry corporal | The {regiment} marched through the town with its band playing.|sentry corporal | Each {regiment} has its own flag and history.|sentry corporal",
      "sentry corporal",
    ),
    word(
      "battalion battalions",
      "an army unit of several hundred soldiers, made up of smaller companies",
      "营（军队编制）",
      "A {battalion} of about eight hundred soldiers arrived at the camp.|lieutenant paratrooper | The {battalion} is made up of four companies of soldiers.|lieutenant paratrooper | Hundreds of soldiers from the {battalion} helped clear the snow from the roads.|lieutenant paratrooper",
      "lieutenant paratrooper",
    ),
    word(
      "lieutenant lieutenants",
      "a junior officer in the army or the navy",
      "中尉；（海军）上尉",
      "The young {lieutenant} led a platoon of thirty soldiers.|battalion regiment | She was promoted from {lieutenant} to captain.|battalion regiment | After officer school, he became a {lieutenant} in the navy.|battalion regiment",
      "battalion regiment",
    ),
    word(
      "admiral admirals",
      "an officer of the highest rank in a navy",
      "海军上将；舰队司令",
      "The {admiral} commanded the whole fleet from his flagship.|corporal squad | Only the most senior officers of the navy become {admirals}.|corporals squads | The {admiral} sent three ships to rescue the fishermen.|corporal squad",
      "corporal squad",
    ),
    word(
      "sentry sentries",
      "a soldier who stands guard at a gate or a camp",
      "哨兵；岗哨",
      "A {sentry} stood at the gate all night, checking everyone who came in.|corps battalion | The {sentries} took turns keeping watch over the camp.|corps battalions | The {sentry} asked us for the password before we could pass.|corps battalion",
      "corps battalion",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "From small to large: a *squad*, a *battalion*, a *regiment*, a *corps*; a *sentry* guards and a *paratrooper* jumps by parachute.",
        "从小到大：*squad*、*battalion*、*regiment*、*corps*；*sentry* 站岗，*paratrooper* 跳伞。",
      ),
      meaning: t(
        "A *corporal* is a junior soldier, a *lieutenant* a junior officer and an *admiral* the head of a fleet; the *commander* is whoever is in charge.",
        "*corporal* 是低级士兵，*lieutenant* 是初级军官，*admiral* 统领舰队；*commander* 是负责指挥的人。",
      ),
      spell: t(
        "*Corps* is said *kor*, with a silent p and s; *lieutenant* is loo · TEN · unt; *sentry* becomes *sentries*.",
        "*corps* 读 *kor*，p 和 s 不发音；*lieutenant* 读 loo · TEN · unt；*sentry* 复数是 *sentries*。",
      ),
    },
    notes: `
      corps|medical care for soldiers;reporters waiting for a president;several divisions|a corps is a large unit or a body of people; a squad is a small team|corps 是军团；squad 是小队|sentry=a sentry is one soldier on guard, not a large group=sentry 是哨兵;admiral=an admiral is one naval officer, not a body of people=admiral 是海军上将|the press corps · an army corps|*corps* is said *kor*, and the plural is spelled the same but said *korz*|*corps* 读 *kor*，复数拼写相同，读 *korz*
      squad|ten soldiers at a bridge;twenty-three players for the World Cup;morning training before a march|a squad is a small team; a battalion is hundreds of soldiers|squad 是小队；battalion 是营|lieutenant=a lieutenant is one officer, not a team of players or soldiers=lieutenant 是中尉;sentry=a sentry is one guard, not a group sent out together=sentry 是哨兵|a squad of · the national squad|*squad* rhymes with *rod*|*squad* 与 *rod* 押韵
      commander|an order at dawn;the captain of a ship;a Roman legion|a commander is in charge; a soldier follows orders|commander 是指挥官；soldier 是士兵|regiment=a regiment is a unit of soldiers that receives orders, not the person who gives them=regiment 是团;squad=a squad is a small team of soldiers, not the one in charge=squad 是小队|commander of · the commander in chief|*command* + *-er*|*command* 加 *-er*
      corporal|a small group of soldiers;a promotion from private;between private and sergeant|a corporal is a junior soldier; a general is a top officer|corporal 是下士；general 是将军|admiral=an admiral is a top naval officer who commands fleets, far above a small army group=admiral 是海军上将;battalion=a battalion is a unit of hundreds of soldiers, not a rank one person holds=battalion 是营|promoted to corporal · a corporal in the army|*corporal* is KOR · puh · rul|*corporal* 读 KOR · puh · rul
      paratrooper|a jump from a plane;a safe landing;a parachute packed before a flight|a paratrooper jumps by parachute; a pilot flies the plane|paratrooper 是伞兵；pilot 是飞行员|admiral/admirals=an admiral commands ships at sea, not jumping from planes=admiral 是海军上将;sentry/sentries=a sentry stands guard on the ground and doesn't jump with a parachute=sentry 是哨兵|paratroopers jump · a paratrooper unit|*para-* from *parachute* + *trooper*|*para-* 来自 *parachute*，加 *trooper*
      regiment|twenty years of service;a band in the town;a flag and a history|a regiment is a large unit with a history; a battalion is part of it|regiment 是团；battalion 是营|sentry=a sentry is one guard at a post, not a large unit with a band=sentry 是哨兵;corporal=a corporal is one soldier of low rank, not a unit with its own flag=corporal 是下士|serve in a regiment · the regiment's flag|*regiment* ends *-ment*|*regiment* 以 *-ment* 结尾
      battalion|eight hundred soldiers at a camp;four companies;snow cleared from roads|a battalion is several hundred soldiers; a regiment is larger|battalion 是营；regiment 是团|lieutenant=a lieutenant is one junior officer, not hundreds of soldiers=lieutenant 是中尉;paratrooper=a paratrooper is one soldier who jumps by parachute, not a unit of companies=paratrooper 是伞兵|a battalion of · an infantry battalion|*battalion* has double t and one l|*battalion* 有两个 t、一个 l
      lieutenant|thirty soldiers in a platoon;a promotion to captain;officer school and the navy|a lieutenant is a junior officer; a captain is the next rank up|lieutenant 是中尉；captain 是上尉|battalion=a battalion is a unit of hundreds of soldiers, not an officer who leads or is promoted=battalion 是营;regiment=a regiment is a large unit with its own history, not a rank someone holds=regiment 是团|a young lieutenant · promoted to lieutenant|*lieutenant* is loo · TEN · unt in America, lef · TEN · unt in Britain|*lieutenant* 美式读 loo · TEN · unt，英式读 lef · TEN · unt
      admiral|a whole fleet from a flagship;the most senior officers of the navy;ships sent to rescue|an admiral commands a navy's fleet; a general commands an army|admiral 是海军上将；general 是陆军将军|corporal/corporals=a corporal is a junior soldier in an army, not the head of a navy's fleet=corporal 是下士;squad/squads=a squad is a small team of soldiers, not one senior officer at sea=squad 是小队|an admiral of the fleet · a rear admiral|*admiral* ends *-al*|*admiral* 以 *-al* 结尾
      sentry|a gate all night;turns keeping watch;a password before passing|a sentry stands guard; a scout goes ahead to look around|sentry 是哨兵；scout 是侦察兵|corps=a corps is a large body of soldiers or people, not one guard at a gate=corps 是军团;battalion/battalions=a battalion is hundreds of soldiers, not one guard who asks for a password=battalion 是营|on sentry duty · a sentry at the gate|*sentry* becomes *sentries*|*sentry* 复数为 *sentries*
    `,
  },
});

const warAndPeace = vocabularyTopic({
  id: "c1-words-war-2",
  title: t("War, 2", "战争（二）"),
  summary: t(
    "Times, places and acts of war and peace: a warship, wartime, a battlefield, naval, a fleet, desertion, a traitor, conscription, frontline and peacekeeping.",
    "战争与和平的时期、地点和行为：军舰、战时、战场、海军的、舰队、开小差、叛徒、征兵、前线的和维和。",
  ),
  intro: t(
    "**Wartime** is the time when a war is going on, and a **battlefield** is the land where armies met. A **warship** belongs to a navy, and anything of the navy is **naval**; many ships together make a **fleet**. Under **conscription** people must join the armed forces, and **desertion** is leaving them without permission. A **traitor** betrays their own side. Those nearest the action are on the **frontline**, and after fighting ends, **peacekeeping** soldiers help both sides keep the peace.",
    "**wartime**（战时）是战争进行的时期，**battlefield**（战场）是两军交战的地方。**warship**（军舰）属于海军，海军的东西是 **naval**（海军的）；许多船在一起组成 **fleet**（舰队、车队）。在 **conscription**（征兵制）下人们必须参军，**desertion**（开小差、离弃）是擅自离开军队。**traitor**（叛徒）背叛自己的一方。离行动最近的人在 **frontline**（前线），战斗结束后，**peacekeeping**（维和）士兵帮助双方维持和平。",
  ),
  prerequisites: ["c1-words-war-1"],
  words: [
    word(
      "warship warships",
      "a ship with weapons, used by a navy",
      "军舰；战舰",
      "The {warship} sailed into the harbor with its flags flying.|battlefield traitor | The old {warship} is now a floating museum.|battlefield traitor | The navy built a new {warship} in the shipyard.|battlefield traitor",
      "battlefield traitor",
    ),
    word(
      "wartime",
      "the time when a country is at war",
      "战时；战争时期",
      "In {wartime}, food was rationed and every family got a small share.|peacekeeping desertion | My grandmother told stories of her {wartime} childhood in London.|peacekeeping desertion | The {wartime} leader gave speeches on the radio to keep people hopeful.|peacekeeping desertion",
      "peacekeeping desertion",
    ),
    word(
      "battlefield battlefields",
      "a place where a battle was fought; a place of strong disagreement",
      "战场",
      "Visitors can walk across the old {battlefield}, now a quiet field of grass.|warship fleet | Napoleon's army met its enemies on the {battlefield} at Waterloo.|warship fleet | The classroom became a {battlefield} of ideas during the debate.|warship fleet",
      "warship fleet",
    ),
    word(
      "naval",
      "of a navy or its ships",
      "海军的",
      "Ships of the navy are repaired at the {naval} base by the sea.|wartime frontline | He studied at the {naval} academy and became an officer at sea.|wartime frontline | The battle of Trafalgar was a great {naval} victory, won at sea.|wartime frontline",
      "wartime frontline",
    ),
    word(
      "fleet fleets",
      "a group of ships sailing together; all the vehicles a company owns",
      "舰队；船队；车队",
      "A {fleet} of fishing boats left the harbor at dawn.|warship battlefield | The company has a {fleet} of two hundred delivery vans.|warship battlefield | The admiral led a {fleet} of forty ships across the sea.|warship battlefield",
      "warship battlefield",
    ),
    word(
      "desertion",
      "leaving the armed forces without permission; leaving someone or a place empty",
      "开小差；擅离职守；离弃",
      "In the past, {desertion} from the army was punished harshly.|conscription peacekeeping | The soldier was charged with {desertion} after he left his post and went home.|conscription peacekeeping | The {desertion} of the village began when the river dried up and everyone moved away.|conscription peacekeeping",
      "conscription peacekeeping",
    ),
    word(
      "traitor traitors",
      "a person who betrays their country, their friends or their side",
      "叛徒；卖国贼",
      "He was called a {traitor} for selling his country's secrets.|commander sentry | In the story, the {traitor} opened the city gates to the enemy.|commander sentry | She felt like a {traitor} when she cheered for the other team.|commander sentry",
      "commander sentry",
    ),
    word(
      "conscription",
      "making people join the armed forces by law",
      "征兵；征兵制",
      "Under {conscription}, all young men had to serve in the army for two years.|desertion peacekeeping | Many countries ended {conscription} and now have only volunteer armies.|desertion peacekeeping | The law on {conscription} says that every citizen must register at eighteen.|desertion peacekeeping",
      "desertion peacekeeping",
    ),
    word(
      "frontline frontlines",
      "the place nearest to the fighting or the action; working directly with the problem",
      "前线；第一线的",
      "Nurses and doctors are {frontline} workers in a health crisis.|naval wartime | The {frontline} troops were closest to the enemy.|naval wartime | Teachers are on the {frontline} of the fight against bullying.|naval wartime",
      "naval wartime",
    ),
    word(
      "peacekeeping",
      "the work of keeping the peace between groups after fighting has stopped",
      "维和；维持和平",
      "United Nations {peacekeeping} troops helped keep the ceasefire.|conscription desertion | The country sent soldiers on a {peacekeeping} mission abroad.|conscription desertion | {Peacekeeping} means helping both sides keep to an agreement after fighting stops.|Conscription Desertion",
      "conscription desertion",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Wartime* is a time and a *battlefield* a place; a *warship* is one ship and a *fleet* many; *naval* means of the navy.",
        "*wartime* 是时间，*battlefield* 是地点；*warship* 是一艘船，*fleet* 是许多船；*naval* 是海军的。",
      ),
      meaning: t(
        "*Conscription* makes people join, *desertion* is leaving without permission, a *traitor* betrays a side, and *peacekeeping* protects a peace.",
        "*conscription* 迫使人参军，*desertion* 是擅自离开，*traitor* 背叛一方，*peacekeeping* 维护和平。",
      ),
      spell: t(
        "*Naval* has one v and no y; *desertion* has one s, like *desert*; *battlefield* and *peacekeeping* are each one word.",
        "*naval* 只有一个 v，没有 y；*desertion* 和 *desert* 一样只有一个 s；*battlefield* 和 *peacekeeping* 都写成一个词。",
      ),
    },
    notes: `
      warship|a harbor and flags;a floating museum;a new ship in a shipyard|a warship is a navy's ship; a fleet is many ships|warship 是军舰；fleet 是舰队|battlefield=a battlefield is land where armies fought, not something that sails=battlefield 是战场;traitor=a traitor is a person who betrays their country, not a ship=traitor 是叛徒|a navy warship · warships at sea|*war* + *ship*, one word|*war* 加 *ship*，写成一个词
      wartime|food in small shares;a childhood in London;speeches on the radio|wartime is the time of a war; peacetime is the time without one|wartime 是战时；peacetime 是和平时期|peacekeeping=peacekeeping is keeping peace after fighting, not the time when a war is on=peacekeeping 是维和;desertion=desertion is leaving the army without permission, not a period of time=desertion 是开小差|in wartime · wartime memories|*war* + *time*, one word|*war* + *time*，写成一个词
      battlefield|a quiet field of grass;Waterloo;a debate in class|a battlefield is where fighting happened; a battle is the fight itself|battlefield 是战场；battle 是战斗|warship=a warship is a ship, not land where armies met=warship 是军舰;fleet=a fleet is a group of ships or vehicles, not a place where fighting happened=fleet 是舰队|on the battlefield · a battlefield of ideas|*battle* + *field*, one word|*battle* 加 *field*，写成一个词
      naval|a base by the sea;an academy for officers at sea;Trafalgar|naval means of the navy; nautical means of ships and sailing in general|naval 是海军的；nautical 是航海的|wartime=wartime is about the time of a war, but ships and the sea point to the navy=wartime 是战时的;frontline=frontline means at the place of fighting on land, not belonging to the navy=frontline 是前线的|a naval base · naval officer|*naval* is not *navel*, the middle of your tummy|*naval* 不是 *navel*（肚脐）
      fleet|fishing boats at dawn;delivery vans;forty ships and an admiral|a fleet is many ships or vehicles; a convoy is vehicles traveling together for safety|fleet 是舰队、车队；convoy 是护航队|warship=a warship is one ship, not a group of boats or vans=warship 是军舰;battlefield=a battlefield is land where armies fought, not a group of ships or vehicles=battlefield 是战场|a fleet of · a fishing fleet|*fleet* has double e|*fleet* 有两个 e
      desertion|harsh punishment in the past;a soldier who went home;a village left empty|desertion is leaving without permission; retreat is moving back on orders|desertion 是开小差；retreat 是撤退|conscription=conscription is making people join the army, not leaving it=conscription 是征兵;peacekeeping=peacekeeping is keeping peace, not running away from a post or a place=peacekeeping 是维和|charged with desertion · desertion from|*desert* + *-ion*, one s|*desert* 加 *-ion*，一个 s
      traitor|a country's secrets;the city gates;cheering for the other team|a traitor betrays their side; a spy gathers secrets, often for their own side|traitor 是叛徒；spy 是间谍|commander=a commander leads soldiers, not someone who betrays them=commander 是指挥官;sentry=a sentry guards the gates, and betraying them isn't the job=sentry 是哨兵|a traitor to · feel like a traitor|*traitor* ends *-or*|*traitor* 以 *-or* 结尾
      conscription|two years in the army;volunteer armies;registering at eighteen|conscription makes people serve; volunteering is choosing to|conscription 是征兵；volunteering 是自愿|desertion=desertion is leaving the army without permission, not being made to join it=desertion 是开小差;peacekeeping=peacekeeping is work to keep peace, not a law that makes people serve=peacekeeping 是维和|end conscription · under conscription|*conscript* + *-ion*|*conscript* 加 *-ion*
      frontline|nurses and doctors;troops close to the enemy;teachers against bullying|the frontline is nearest the action; the rear is far behind it|frontline 是前线；rear 是后方|naval=naval means of the navy and ships, not those closest to the action=naval 是海军的;wartime=wartime is about the time of a war, not being nearest to the danger=wartime 是战时的|frontline workers · on the frontline|*frontline* is often one word, also written *front line*|*frontline* 常写成一个词，也可写作 *front line*
      peacekeeping|United Nations troops;a mission abroad;both sides keeping an agreement|peacekeeping protects a peace; peacemaking brings the two sides to agree|peacekeeping 是维和；peacemaking 是促成和平|conscription=conscription makes people join an army, not keeping a ceasefire=conscription 是征兵;desertion=desertion is leaving the army, not protecting a peace=desertion 是开小差|peacekeeping troops · a peacekeeping mission|*peace* + *keeping*, one word|*peace* 加 *keeping*，写成一个词
    `,
  },
});

/** topics are the word topics of war. */
export const topics: readonly TopicDef[] = [ranks, warAndPeace].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [ranks, warAndPeace].map((v) => v.batch);
