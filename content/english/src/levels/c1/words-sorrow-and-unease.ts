// C1 words of sorrow and unease: the kinds of sadness, and the feelings of worry and fear
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const sorrow = vocabularyTopic({
  id: "c1-words-sorrow-and-unease-1",
  title: t("Sorrow and unease, 1", "悲伤与不安（一）"),
  summary: t(
    "Kinds of sadness: dismay, grieve, desperation and misfortune; glum, downcast and sorrowful; grim, dreadful and distressing.",
    "各种悲伤：沮丧、悲痛、绝望和不幸；闷闷不乐的、垂头丧气的和悲伤的；严峻的、糟糕的和令人痛苦的。",
  ),
  intro: t(
    "**Dismay** is the shock and worry you feel when something bad happens. To **grieve** is to feel deep sadness after a loss. **Desperation** is the feeling that you have almost no hope left, and a **misfortune** is bad luck. A **glum** or **downcast** person looks sad, and a **sorrowful** song is full of sadness. **Grim** news is serious and worrying, **dreadful** weather is very bad, and a **distressing** sight makes you upset.",
    "**dismay**（沮丧）是坏事发生时感到的震惊和担忧。**grieve**（悲痛）是失去之后深深的悲伤。**desperation**（绝望）是几乎不再抱任何希望的感觉，**misfortune**（不幸）是厄运。**glum**（闷闷不乐的）或 **downcast**（垂头丧气的）人看起来很难过，**sorrowful**（悲伤的）歌曲充满悲伤。**grim**（严峻的）消息严重而令人担忧，**dreadful**（糟糕的）天气非常坏，**distressing**（令人痛苦的）景象让人难过。",
  ),
  prerequisites: ["c1-words-joy-and-wonder-2"],
  words: [
    word(
      "dismay dismayed",
      "a feeling of shock and worry when something bad happens; feeling this",
      "沮丧；惊愕",
      "To our {dismay}, the museum was closed when we arrived.|delight relief | She was {dismayed} to find her bike had a flat tire.|delighted relieved | Fans watched in {dismay} as their team lost in the last minute.|delight relief",
      "dismiss disappointment",
    ),
    word(
      "grieve grieves grieved grieving",
      "to feel very sad because someone has died or something is lost",
      "悲痛；哀悼",
      "The whole family {grieved} when Grandpa died.|celebrated rejoiced | It's normal to {grieve} for a pet that has died.|celebrate rejoice | Give her time; she is still {grieving} for her old dog.|celebrating rejoicing",
      "grief believe",
    ),
    word(
      "desperation",
      "the feeling of having almost no hope, which makes you try anything",
      "绝望；拼命",
      "In {desperation}, the lost hikers lit a fire to signal for help.|contentment merriment | There was {desperation} in his voice as he begged for more time.|contentment merriment | She tried one last key in {desperation}.|contentment merriment",
      "desperate despair",
    ),
    word(
      "misfortune misfortunes",
      "bad luck; an unlucky event",
      "不幸；厄运",
      "He had the {misfortune} to break his leg on the first day of the holiday.|privilege delight | Don't laugh at other people's {misfortunes}.|privileges successes | The village suffered one {misfortune} after another: floods, then fire.|privilege success",
      "fortune mistake",
    ),
    word(
      "glum",
      "sad and quiet",
      "闷闷不乐的；忧郁的",
      "He looked {glum} after his team lost.|cheerful overjoyed | Why are you so {glum}? Did something bad happen?|cheerful overjoyed | The {glum} faces told us the news was bad.|cheerful overjoyed",
      "gloomy glue",
    ),
    word(
      "downcast",
      "sad and without hope; looking down",
      "垂头丧气的；（目光）向下的",
      "With eyes {downcast}, he said sorry for breaking the window.|cheerful sparkling | She seemed {downcast} after failing the test.|cheerful overjoyed | The team was {downcast} after the loss, but the coach cheered them up.|cheerful overjoyed",
      "downtown broadcast",
    ),
    word(
      "sorrowful",
      "very sad",
      "悲伤的；哀伤的",
      "The song has a slow, {sorrowful} tune.|cheerful lively | He looked at the broken vase with {sorrowful} eyes.|cheerful lively | It was a {sorrowful} day when the old school closed.|cheerful lively",
      "sorry sorrow",
    ),
    word(
      "grim",
      "very serious and worrying; unfriendly and unsmiling",
      "严峻的；冷酷的",
      "The doctor's face was {grim} as she gave the bad news.|cheerful lighthearted | The weather forecast is {grim}: rain all week.|cheerful lighthearted | Things looked {grim} when we lost the map in the forest.|cheerful lighthearted",
      "grin grime",
    ),
    word(
      "dreadful dreadfully",
      "very bad or unpleasant",
      "糟糕的；可怕的",
      "The traffic was {dreadful}; we were two hours late.|wonderful splendid | I feel {dreadful} about forgetting your birthday.|wonderful splendid | What {dreadful} weather: cold, wet and windy!|wonderful splendid",
      "dread dreary",
    ),
    word(
      "distressing",
      "making you feel very upset and worried",
      "令人痛苦的；令人苦恼的",
      "It was {distressing} to see the injured bird.|amusing pleasing | The {distressing} news of the flood shocked everyone.|amusing pleasing | Losing her favorite toy was very {distressing} for the little girl.|amusing pleasing",
      "stressful depressing",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Dismay* is shock and worry, to *grieve* is to feel sad after a loss, *desperation* has almost no hope, and a *misfortune* is bad luck.",
        "*dismay* 是震惊和担忧，*grieve* 是失去后的悲痛，*desperation* 几乎没有希望，*misfortune* 是厄运。",
      ),
      meaning: t(
        "*Glum*, *downcast* and *sorrowful* are sad; *grim* is serious and worrying, *dreadful* is very bad, and *distressing* upsets you.",
        "*glum*、*downcast* 和 *sorrowful* 都是悲伤的；*grim* 严峻，*dreadful* 糟糕，*distressing* 令人难过。",
      ),
      spell: t(
        "*Grieve* is i before e; *desperation* has an a, though *desperate* has an e; *grim* is not *grin*.",
        "*grieve* 是 i 在 e 前；*desperation* 中是 a，*desperate* 中是 e；*grim* 不是 *grin*。",
      ),
    },
    notes: `
      dismay|a closed museum;a flat tire;a last-minute loss|dismay is shock and worry; dismiss is to send away|dismay 是沮丧、惊愕；dismiss 是解散|delight/delighted=a closed museum and a flat tire don't bring great pleasure=delight 是高兴;relief/relieved=losing in the last minute doesn't bring the end of a worry=relief 是宽慰|to our dismay · watch in dismay|*dis-* + *may*|*dis-* 加 *may*
      grieve|Grandpa died;a pet that died;her old dog|grieve is the verb; grief is the noun|grieve 是动词；grief 是名词|celebrated/celebrate/celebrating=a death doesn't bring a party=celebrate 是庆祝;rejoiced/rejoice/rejoicing=no one shows great happiness when a pet dies=rejoice 是欢庆|grieve for · still grieving|i before e: *grieve*|i 在 e 前：*grieve*
      desperation|hikers lighting a fire;begging for time;one last key|desperation is near hopelessness; despair is having no hope|desperation 是绝望、拼命；despair 是绝望|contentment=lost hikers and someone begging aren't quietly satisfied=contentment 是满足;merriment=trying one last key isn't fun and laughter=merriment 是欢笑|in desperation · an act of desperation|*desperate* gives *desperation*: e becomes a|*desperate* 派生 *desperation*：e 变 a
      misfortune|a broken leg on holiday;others' bad luck;floods then fire|misfortune is bad luck; a mistake is something done wrong|misfortune 是不幸；mistake 是错误|privilege/privileges=a broken leg and floods aren't special advantages=privilege 是特权;delight=*had the delight to break his leg* is the opposite=delight 是高兴;successes/success=floods and fire aren't things that went well=success 是成功|have the misfortune to · one misfortune after another|*mis-* + *fortune*|*mis-* 加 *fortune*
      glum|after a team lost;something bad happened;faces with bad news|glum is sad and quiet; gloomy is sad and dark|glum 是闷闷不乐的；gloomy 是阴郁的|cheerful=a team losing and bad news don't make people bright and happy=cheerful 是愉快的;overjoyed=*so overjoyed? Did something bad happen?* doesn't fit=overjoyed 是欣喜若狂的|look glum · glum faces|*glum* has one m|*glum* 只有一个 m
      downcast|eyes when saying sorry;after failing a test;after a loss|downcast is sad; broadcast is to send out on radio or TV|downcast 是垂头丧气的；broadcast 是广播|cheerful=failing a test and losing don't make people bright=cheerful 是愉快的;sparkling=eyes saying sorry for a broken window aren't shining with joy=sparkling 是闪亮的;overjoyed=a team the coach had to cheer up wasn't extremely happy=overjoyed 是欣喜若狂的|eyes downcast · seem downcast|*down* + *cast*|*down* 加 *cast*
      sorrowful|a slow tune;eyes at a broken vase;an old school closing|sorrowful is very sad; sorry is regretful|sorrowful 是悲伤的；sorry 是抱歉的|cheerful=a broken vase and a school closing aren't happy=cheerful 是愉快的;lively=a slow tune isn't full of energy=lively 是活泼的|a sorrowful song · sorrowful eyes|*sorrow* + *-ful*|*sorrow* 加 *-ful*
      grim|a doctor's bad news;rain all week;a lost map in a forest|grim is serious and worrying; grin is a big smile|grim 是严峻的；grin 是咧嘴笑|cheerful=a doctor with bad news isn't bright and happy=cheerful 是愉快的;lighthearted=losing the map in a forest isn't cheerful and not serious=lighthearted 是轻松愉快的|look grim · a grim forecast|*grim* is not *grin*|*grim* 不是 *grin*
      dreadful|two hours late;forgetting a birthday;cold, wet and windy|dreadful is very bad; dread is great fear|dreadful 是糟糕的；dread 是恐惧|wonderful=traffic that made us two hours late isn't great=wonderful 是极好的;splendid=cold, wet and windy weather isn't excellent=splendid 是极佳的|dreadful weather · feel dreadful|*dread* + *-ful*|*dread* 加 *-ful*
      distressing|an injured bird;news of a flood;a lost toy|distressing upsets you; stressful makes you worry about pressure|distressing 是令人痛苦的；stressful 是有压力的|amusing=an injured bird and a flood aren't funny=amusing 是好笑的;pleasing=losing a favorite toy isn't pleasant=pleasing 是令人愉快的|distressing news · very distressing|*distress* gives *distressing*|*distress* 派生 *distressing*
    `,
  },
});

const unease = vocabularyTopic({
  id: "c1-words-sorrow-and-unease-2",
  title: t("Sorrow and unease, 2", "悲伤与不安（二）"),
  summary: t(
    "Worry and fear: unease, unsettling and disquieting; apprehension, edgy and fretful; creepy, spooky and fearsome; desolation.",
    "担忧与恐惧：不安、令人不安的和令人忧虑的；忧虑、紧张不安的和烦躁的；令人毛骨悚然的、阴森的和可怕的；荒凉凄苦。",
  ),
  intro: t(
    "**Unease** is a feeling that something is wrong, and an **unsettling** or **disquieting** event makes you feel it. **Apprehension** is worry about what will happen. An **edgy** person is nervous, and a **fretful** baby cries and won't settle. A **creepy** or **spooky** place makes you feel a little afraid, and a **fearsome** animal is frightening. **Desolation** is a feeling of great loneliness, or a place that is empty and ruined.",
    "**unease**（不安）是觉得有什么不对的感觉，**unsettling**（令人不安的）或 **disquieting**（令人忧虑的）事情会让你有这种感觉。**apprehension**（忧虑）是对将要发生的事的担心。**edgy**（紧张不安的）人很焦虑，**fretful**（烦躁的）婴儿哭闹不止。**creepy**（令人毛骨悚然的）或 **spooky**（阴森的）地方让你有点害怕，**fearsome**（可怕的）动物令人恐惧。**desolation**（荒凉凄苦）是深深的孤独感，或者空荡破败的地方。",
  ),
  prerequisites: ["c1-words-sorrow-and-unease-1"],
  words: [
    word(
      "unease",
      "a feeling that something is wrong",
      "不安；忧虑",
      "A feeling of {unease} grew as the house went silent.|relief calm | Parents' {unease} grew as the school bus was an hour late.|relief calm | She felt a strange {unease} when the stranger kept staring.|relief calm",
      "uneasy ease",
    ),
    word(
      "unsettling",
      "making you feel worried or nervous",
      "令人不安的",
      "There was something {unsettling} about the empty playground at night.|soothing reassuring | The strange noises in the attic were {unsettling}.|soothing reassuring | It's {unsettling} to move to a new school in the middle of the year.|soothing reassuring",
      "settle unsettled",
    ),
    word(
      "disquieting",
      "making you feel anxious",
      "令人忧虑的；令人不安的",
      "The {disquieting} silence made us think something was wrong.|soothing reassuring | There are {disquieting} signs that the river is rising fast.|soothing reassuring | The report contains {disquieting} news about the forest fires.|soothing reassuring",
      "quiet disquiet",
    ),
    word(
      "apprehension",
      "worry or fear that something bad will happen",
      "忧虑；担心",
      "She waited for her exam results with {apprehension}.|indifference glee | There was {apprehension} in his eyes as the plane shook.|indifference glee | The children felt some {apprehension} before their first day at the new school.|indifference glee",
      "apprehensive comprehension",
    ),
    word(
      "edgy",
      "nervous and easily upset",
      "紧张不安的；烦躁的",
      "He was {edgy} before the interview and kept tapping his foot.|relaxed calm | The long wait made everyone {edgy}.|relaxed calm | She's been {edgy} all week because of the big match.|relaxed calm",
      "edge jittery",
    ),
    word(
      "fretful",
      "worried and unhappy, unable to settle",
      "烦躁的；焦虑的",
      "The {fretful} baby cried all night.|contented peaceful | Don't be so {fretful}: the train will come.|contented peaceful | She spent a {fretful} night worrying about the test.|contented peaceful",
      "fret fearful",
    ),
    word(
      "creepy",
      "strange and a little frightening",
      "令人毛骨悚然的；诡异的",
      "The old house is {creepy}, with creaking doors and dark corners.|cozy cheerful | There was a {creepy} doll staring at us from the shelf.|cozy cheerful | It's {creepy} walking through the woods alone at night.|cozy cheerful",
      "creep crispy",
    ),
    word(
      "spooky",
      "strange and frightening, like ghosts",
      "阴森的；有鬼的",
      "We told {spooky} stories about ghosts around the campfire.|cozy cheerful | The castle looks {spooky} in the fog.|cozy cheerful | Halloween decorations made the street look {spooky}.|cozy cheerful",
      "spook spoon",
    ),
    word(
      "fearsome",
      "very frightening",
      "可怕的；令人生畏的",
      "The tiger has a {fearsome} roar.|gentle timid | The {fearsome} storm tore trees from the ground.|gentle timid | The team faces a {fearsome} opponent in the final.|gentle timid",
      "fearful fearless",
    ),
    word(
      "desolation",
      "great loneliness and sadness; the state of a place that is empty and ruined",
      "孤寂；荒凉",
      "The {desolation} of the empty desert stretched for miles.|bustle merriment | After the flood, there was {desolation} everywhere: ruined houses and empty streets.|bustle merriment | She felt a deep {desolation} when her best friend moved away.|bustle merriment",
      "desolate isolation",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Unease* is a feeling that something is wrong; *unsettling* and *disquieting* things cause it; *apprehension* is worry about what's coming.",
        "*unease* 是觉得不对劲的感觉；*unsettling* 和 *disquieting* 的事会引起它；*apprehension* 是对将来的担心。",
      ),
      meaning: t(
        "*Edgy* is nervous, *fretful* can't settle, *creepy* and *spooky* are a little frightening, *fearsome* is very frightening, and *desolation* is loneliness or emptiness.",
        "*edgy* 是紧张，*fretful* 是烦躁不安，*creepy* 和 *spooky* 有点吓人，*fearsome* 非常可怕，*desolation* 是孤独或荒凉。",
      ),
      spell: t(
        "*Fearsome* ends in *-some*, not *-full*; *apprehension* has double p; *disquieting* has *quiet* inside it.",
        "*fearsome* 以 *-some* 结尾；*apprehension* 有两个 p；*disquieting* 里面有 *quiet*。",
      ),
    },
    notes: `
      unease|a silent house;a late school bus;a staring stranger|unease is the feeling; uneasy is the adjective|unease 是名词；uneasy 是形容词|relief=a silent house and a late bus don't end a worry=relief 是宽慰;calm=a stranger staring doesn't make you peaceful=calm 是平静|a feeling of unease · growing unease|*un-* + *ease*|*un-* 加 *ease*
      unsettling|an empty playground at night;noises in the attic;a new school midyear|unsettling makes you nervous; unsettled is how you feel|unsettling 是令人不安的；unsettled 是不安的|soothing=an empty playground at night and attic noises don't calm you=soothing 是安慰的;reassuring=moving school midyear doesn't make you feel less worried=reassuring 是令人安心的|unsettling noises · find it unsettling|*un-* + *settling*|*un-* 加 *settling*
      disquieting|a silence that seemed wrong;a river rising fast;news of forest fires|disquieting makes you anxious; quiet is silent|disquieting 是令人忧虑的；quiet 是安静的|soothing=a river rising fast doesn't calm you=soothing 是安慰的;reassuring=a silence that made us think something was wrong doesn't take worry away=reassuring 是令人安心的|disquieting signs · disquieting news|*dis-* + *quieting*|*dis-* 加 *quieting*
      apprehension|exam results;a shaking plane;a first day at a new school|apprehension is worry about what will happen; comprehension is understanding|apprehension 是忧虑；comprehension 是理解|indifference=waiting for exam results and a shaking plane aren't met by not caring=indifference 是漠不关心;glee=a shaking plane doesn't bring loud delight=glee 是欢喜|with apprehension · some apprehension|*apprehension* has double p|*apprehension* 有两个 p
      edgy|tapping a foot before an interview;a long wait;a big match|edgy is nervous; edge is a border|edgy 是紧张不安的；edge 是边缘|relaxed=tapping your foot before an interview isn't being at ease=relaxed 是放松的;calm=a long wait and a big match make people nervous, not peaceful=calm 是平静的|feel edgy · make someone edgy|*edge* + *-y*|*edge* 加 *-y*
      fretful|a baby crying all night;a train that will come;a night worrying|fretful is worried and restless; fearful is afraid|fretful 是烦躁的；fearful 是害怕的|contented=a baby crying all night isn't happy and satisfied=contented 是满足的;peaceful=a night spent worrying isn't calm=peaceful 是平静的|a fretful baby · a fretful night|*fret* + *-ful*|*fret* 加 *-ful*
      creepy|creaking doors;a doll staring;woods alone at night|creepy is strange and a little frightening; creep is to move slowly|creepy 是令人毛骨悚然的；creep 是悄悄移动|cozy=creaking doors and dark corners aren't warm and comfortable=cozy 是舒适的;cheerful=a staring doll and dark woods aren't bright and happy=cheerful 是愉快的|a creepy house · feel creepy|*creep* + *-y*|*creep* 加 *-y*
      spooky|ghost stories;a castle in fog;Halloween decorations|spooky is like ghosts; spook is a ghost|spooky 是阴森的；spook 是鬼|cozy=ghost stories, fog and Halloween don't feel warm and safe=cozy 是舒适的;cheerful=a castle in fog isn't bright and happy=cheerful 是愉快的|spooky stories · look spooky|*spook* + *-y*|*spook* 加 *-y*
      fearsome|a tiger's roar;a storm tearing trees;an opponent in a final|fearsome is very frightening; fearful is afraid|fearsome 是可怕的；fearful 是害怕的|gentle=a roar and a storm tearing trees aren't soft and kind=gentle 是温和的;timid=a tough opponent in a final isn't shy and afraid=timid 是胆小的|a fearsome roar · a fearsome opponent|*fear* + *-some*|*fear* 加 *-some*
      desolation|an empty desert;ruined houses and empty streets;a best friend moving away|desolation is emptiness or loneliness; isolation is being alone|desolation 是荒凉、孤寂；isolation 是隔绝|bustle=an empty desert and empty streets aren't busy with people=bustle 是喧闹;merriment=feeling lonely when a friend leaves isn't fun and laughter=merriment 是欢笑|a feeling of desolation · scenes of desolation|*desolate* gives *desolation*|*desolate* 派生 *desolation*
    `,
  },
});

/** topics are the word topics of sorrow and unease. */
export const topics: readonly TopicDef[] = [sorrow, unease].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [sorrow, unease].map((v) => v.batch);
