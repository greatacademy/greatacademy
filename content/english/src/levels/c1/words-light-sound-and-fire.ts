// C1 words of light, sound and fire: how light and fire look, and the sounds things make
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const light = vocabularyTopic({
  id: "c1-words-light-sound-and-fire-1",
  title: t("Light, sound and fire, 1", "光、声与火（一）"),
  summary: t(
    "Light and fire: blaze, flicker, glimmer and glint; shimmer, gleam and dazzle; smolder, ember and soot.",
    "光与火：熊熊燃烧、闪烁、微光和闪光；闪闪发光、发亮和使目眩；闷烧、余烬和烟灰。",
  ),
  intro: t(
    "Firefighters fight a **blaze**, a candle **flickers** in a draft, a faint light **glimmers** in a tunnel, and a gold coin **glints** in the sand. A hot road **shimmers** in the heat, a polished floor **gleams**, and bright lights **dazzle** your eyes. A campfire **smolders** without flames, a glowing **ember** is a piece of burning wood, and **soot** is the black powder that smoke leaves behind.",
    "消防员扑灭 **blaze**（大火），蜡烛在风中 **flickers**（摇曳），隧道里 **glimmers**（闪着微光），金币在沙中 **glints**（闪光）。炎热的路面 **shimmers**（闪烁），擦亮的地板 **gleams**（发亮），强光 **dazzle**（使目眩）。篝火没有火苗地 **smolders**（闷烧），**ember**（余烬）是发着光的燃烧木块，**soot**（烟灰）是烟留下的黑色粉末。",
  ),
  prerequisites: ["c1-words-force-and-damage-2"],
  words: [
    word(
      "blaze blazes blazed blazing",
      "a large, strong fire, or to burn brightly and strongly",
      "大火；熊熊燃烧",
      "Firefighters fought the {blaze} for six hours.|breeze puddle | A fire {blazed} in the fireplace all evening.|froze dripped | The garden was a {blaze} of red and yellow tulips.|shadow whisper",
      "blame glaze",
    ),
    word(
      "flicker flickers flickered flickering",
      "to shine on and off in an unsteady way, or a short, weak feeling",
      "闪烁；一丝",
      "The candle {flickered} in the draft.|froze sank | The lights {flickered} and then went out during the storm.|grew sang | A {flicker} of hope crossed her face.|ton bucket",
      "flick flutter",
    ),
    word(
      "glimmer glimmers glimmered glimmering",
      "to shine with a weak light, or a small sign of something",
      "发微光；一丝",
      "A faint light {glimmered} at the end of the tunnel.|roared thundered | The lake {glimmered} in the moonlight.|boiled shouted | There is still a {glimmer} of hope that the lost cat will come home.|mountain flood",
      "glimpse simmer",
    ),
    word(
      "glint glints glinted glinting",
      "to give off small flashes of light, or such a flash",
      "闪光；闪烁",
      "The gold coin {glinted} in the sand.|melted howled | Sunlight {glinted} off the car's windshield.|dripped barked | There was a mischievous {glint} in his eye.|tear yawn",
      "flint lint",
    ),
    word(
      "shimmer shimmers shimmered shimmering",
      "to shine with a soft, trembling light",
      "闪烁；闪闪发光",
      "The hot road {shimmered} in the summer heat.|froze slept | Her silk dress {shimmered} as she danced.|creaked rusted | The sea {shimmered} under the full moon.|burned roared",
      "simmer shiver",
    ),
    word(
      "gleam gleams gleamed gleaming",
      "to shine because it is clean or smooth, or a soft light",
      "发亮；闪光",
      "The kitchen floor {gleamed} after he polished it.|crumbled faded | Her eyes {gleamed} with excitement.|closed watered | The new bike had a {gleaming} red frame.|rusty dusty",
      "glean steam",
    ),
    word(
      "dazzle dazzles dazzled dazzling",
      "to make someone unable to see for a moment with bright light, or to amaze",
      "使目眩；使惊叹",
      "The bright headlights {dazzled} the deer on the road.|fed comforted | The gymnast {dazzled} the crowd with her routine.|bored annoyed | The snow was {dazzling} in the morning sun.|dull gloomy",
      "drizzle puzzle",
    ),
    word(
      "smolder smolders smoldered smoldering",
      "to burn slowly with smoke but no flame",
      "闷烧；冒烟",
      "The campfire was still {smoldering} the next morning.|freezing blooming | The wet leaves {smoldered} for hours, giving off thick smoke.|bloomed sang | Pour water on the logs so they don't {smolder} all night.|grow dance",
      "shoulder solder",
    ),
    word(
      "ember embers",
      "a small piece of wood or coal still glowing after a fire",
      "余烬；余火",
      "We toasted marshmallows over the glowing {embers}.|icicles puddles | A single {ember} flew out of the fire and landed on the rug.|snowflake raindrop | By midnight, only a few red {embers} were left of the bonfire.|flowers apples",
      "member amber",
    ),
    word(
      "soot",
      "black powder left by smoke",
      "烟灰；煤烟",
      "The chimney sweep was covered in black {soot}.|snow flour | {Soot} from the fire blackened the kitchen walls.|Steam Ice | Old city buildings were dark with {soot} from coal fires.|flowers snow",
      "suit soon",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *blaze* is a big fire, a candle *flickers*, a faint light *glimmers*, a coin *glints*, and a hot road *shimmers*.",
        "*blaze* 是大火，蜡烛 *flickers*，微光 *glimmers*，硬币 *glints*，热路面 *shimmers*。",
      ),
      meaning: t(
        "Clean things *gleam*, bright lights *dazzle*, a fire with no flame *smolders*, *embers* still glow, and *soot* is black powder from smoke.",
        "干净的东西 *gleam*，强光 *dazzle*，没有火苗的火 *smolders*，*embers* 仍在发光，*soot* 是烟留下的黑粉。",
      ),
      spell: t(
        "*Smolder* is American (*smoulder* in British); *dazzle* has a double z; *soot* has *oo*.",
        "*smolder* 是美式拼写（英式为 *smoulder*）；*dazzle* 有两个 z；*soot* 含 *oo*。",
      ),
    },
    notes: `
      blaze|firefighters for six hours;a fireplace all evening;a garden of tulips|a blaze is a big fire; blame is saying who did wrong|blaze 是大火；blame 是责怪|breeze=firefighters don't fight a light wind=breeze 是微风;puddle=a puddle doesn't take six hours to fight=puddle 是水坑;froze=a fire in the fireplace burns=freeze 是结冰;dripped=fire doesn't drip=drip 是滴;shadow=bright tulips aren't a dark shape=shadow 是影子;whisper=tulips make no sound=whisper 是低语|fight the blaze · a blaze of color|*blaze*, *blazing*|*blaze* 变 *blazing*
      flicker|a candle in a draft;lights in a storm;hope on a face|flicker shines unsteadily; flutter moves wings quickly|flicker 是闪烁；flutter 是扑动|froze=a candle flame in a draft moves=freeze 是冻住;sank=a candle doesn't sink=sink 是下沉;grew=lights that go out don't grow=grow 是变大;sang=lights don't sing=sing 是唱;ton=hope isn't measured in tons=ton 是吨;bucket=a small feeling isn't a bucket=bucket 是一桶|a flicker of hope · flickering candles|*flick* + *-er*|*flick* 加 *-er*
      glimmer|a light at a tunnel's end;a lake in moonlight;hope for a lost cat|glimmer shines weakly; a glimpse is a quick look|glimmer 是微光；glimpse 是瞥见|roared=light makes no sound=roar 是咆哮;thundered=a faint light isn't loud=thunder 是轰鸣;boiled=a lake in moonlight isn't boiling=boil 是沸腾;shouted=a lake can't shout=shout 是喊;mountain=a little hope isn't a mountain=mountain 是山;flood=a small sign of hope isn't a flood=flood 是洪水|a glimmer of hope · glimmer faintly|*glimmer* has a double m|*glimmer* 有两个 m
      glint|a gold coin in sand;sun on a windshield;a mischievous eye|glint is a small flash; flint is a hard stone|glint 是闪光；flint 是燧石|melted=a coin in sand doesn't melt=melt 是融化;howled=a coin makes no noise=howl 是嚎叫;dripped=sunlight doesn't drip=drip 是滴;barked=sunlight doesn't bark=bark 是吠;tear=a mischievous look isn't sad=tear 是眼泪;yawn=a mischievous eye isn't sleepy=yawn 是哈欠|a glint in his eye · glint in the sun|*glint* ends in *-nt*|*glint* 以 *-nt* 结尾
      shimmer|a hot road;a silk dress;the sea under the moon|shimmer shines softly and trembles; shiver shakes with cold|shimmer 是闪烁；shiver 是发抖|froze=a road in summer heat isn't frozen=freeze 是结冰;slept=roads don't sleep=sleep 是睡;creaked=silk doesn't make creaking sounds=creak 是嘎吱响;rusted=silk can't rust=rust 是生锈;burned=the sea doesn't burn=burn 是燃烧;roared=moonlight on the sea is silent=roar 是咆哮|shimmer in the heat · shimmering silk|*shimmer* has a double m|*shimmer* 有两个 m
      gleam|a polished floor;excited eyes;a new bike|gleam shines because clean; steam is hot water vapor|gleam 是发亮；steam 是蒸汽|crumbled=polishing doesn't break a floor up=crumble 是碎裂;faded=a polished floor gets brighter=fade 是褪色;closed=excited eyes are open and bright=close 是闭上;watered=excitement makes eyes shine, not cry=water 是流泪;rusty=a new bike isn't rusty=rusty 是生锈的;dusty=dust makes a surface dull, not shining=dusty 是满是灰尘的|a gleaming floor · gleam with|*gleam* has *ea*|*gleam* 含 *ea*
      dazzle|headlights on a deer;a gymnast's routine;snow in the sun|dazzle blinds or amazes; drizzle is light rain|dazzle 是使目眩；drizzle 是毛毛雨|fed=headlights don't feed deer=feed 是喂;comforted=bright lights don't comfort a deer=comfort 是安慰;bored=a great routine doesn't bore=bore 是使厌烦;annoyed=a crowd amazed isn't annoyed=annoy 是惹恼;dull=snow in sun is very bright=dull 是暗淡的;gloomy=sunny snow isn't dark=gloomy 是阴暗的|dazzling light · dazzle the crowd|*dazzle* has a double z|*dazzle* 有两个 z
      smolder|a campfire the next morning;wet leaves giving smoke;logs all night|smolder burns slowly without flame; a shoulder is part of the body|smolder 是闷烧；shoulder 是肩膀|freezing=a campfire still burning isn't freezing=freeze 是冻;blooming=a campfire doesn't flower=bloom 是开花;bloomed=leaves giving smoke are burning=bloom 是开花;sang=leaves don't sing=sing 是唱;grow=water stops logs burning, not growing=grow 是生长;dance=logs don't dance=dance 是跳舞|a smoldering fire · smolder for hours|British *smoulder*|英式拼写 *smoulder*
      ember|toasting marshmallows;something flying onto a rug;what's left of a bonfire|an ember is glowing wood after a fire; amber is a yellow stone|ember 是余烬；amber 是琥珀|icicles=you can't toast over ice=icicle 是冰柱;puddles=you don't toast over water=puddle 是水坑;snowflake=a fire doesn't throw snowflakes=snowflake 是雪花;raindrop=raindrops fall from clouds, not from flames=raindrop 是雨滴;flowers=a bonfire doesn't leave flowers=flower 是花;apples=apples grow on trees, not in ashes=apple 是苹果|glowing embers · the last embers|*ember* has one m|*ember* 只有一个 m
      soot|a chimney sweep;blackened walls;old city buildings|soot is black powder from smoke; suit is clothes|soot 是烟灰；suit 是西装|snow=a chimney sweep is black, not white=snow 是雪;flour=a sweep isn't covered in baking flour=flour 是面粉;steam/Steam=steam doesn't blacken walls=steam 是蒸汽;ice/Ice=ice melts into clean water=ice 是冰;flowers=coal fires don't make buildings dark with flowers=flower 是花;snow=coal smoke makes buildings dark, not white=snow 是雪|black soot · covered in soot|*soot* has *oo*|*soot* 含 *oo*
    `,
  },
});

const sounds = vocabularyTopic({
  id: "c1-words-light-sound-and-fire-2",
  title: t("Light, sound and fire, 2", "光、声与火（二）"),
  summary: t(
    "The sounds things make: roar, honk, hush and sizzle; crackle, rumble, rustle and thud; clatter and murmur.",
    "各种声响：吼叫、按喇叭、安静和嘶嘶作响；噼啪作响、隆隆声、沙沙作响和砰的一声；哐啷声和低语。",
  ),
  intro: t(
    "A lion **roars**, a driver **honks** a horn, and a **hush** falls when everyone goes quiet. Sausages **sizzle** in a pan, logs **crackle** in a fire, thunder **rumbles** far away, and leaves **rustle** in the breeze. A heavy box lands with a **thud**, spoons **clatter** to the floor, and you **murmur** goodnight in a soft voice.",
    "狮子 **roars**（吼叫），司机 **honks**（按喇叭），大家安静下来时就有了 **hush**（寂静）。香肠在锅里 **sizzle**（嘶嘶作响），木柴在火里 **crackle**（噼啪作响），雷声在远处 **rumbles**（隆隆作响），树叶在微风中 **rustle**（沙沙作响）。重箱子 **thud**（砰地）落地，勺子 **clatter**（哐啷）掉地上，你用轻柔的声音 **murmur**（低声说）晚安。",
  ),
  prerequisites: ["c1-words-light-sound-and-fire-1"],
  words: [
    word(
      "roar roars roared roaring",
      "to make a deep, very loud sound, or such a sound",
      "吼叫；轰鸣",
      "The lion {roared} and all the birds flew away.|whispered purred | The crowd {roared} when the goal went in.|yawned slept | We heard the {roar} of the waves from our tent.|silence whisper",
      "soar raw",
    ),
    word(
      "honk honks honked honking",
      "to make the loud sound of a car horn or a goose",
      "按喇叭；（鹅）叫",
      "The driver {honked} his horn at the sheep on the road.|painted washed | Geese {honked} as they flew south.|purred mooed | Stop {honking}! The traffic can't move any faster.|singing sneezing",
      "hunk hook",
    ),
    word(
      "hush hushes hushed hushing",
      "a sudden silence, or to make someone quiet",
      "寂静；使安静",
      "A {hush} fell over the hall when the head teacher stood up.|roar party | The mother {hushed} the crying baby.|woke teased | Everyone spoke in {hushed} voices in the library.|booming shouting",
      "rush hash",
    ),
    word(
      "sizzle sizzles sizzled sizzling",
      "to make the hissing sound of food frying",
      "嘶嘶作响",
      "The sausages {sizzled} in the pan.|froze sang | We could hear the bacon {sizzling} from the next room.|growing snoring | Drops of water {sizzle} when they hit the hot plate.|freeze grow",
      "drizzle fizzle",
    ),
    word(
      "crackle crackles crackled crackling",
      "to make a lot of short, sharp sounds",
      "噼啪作响",
      "The logs {crackled} in the fire.|melted dripped | The old radio {crackled} before the music came on.|smelled blossomed | Dry leaves {crackle} under your feet in autumn.|swim sing",
      "cackle crackers",
    ),
    word(
      "rumble rumbles rumbled rumbling",
      "to make a long, deep sound like distant thunder",
      "隆隆作响",
      "Thunder {rumbled} in the distance.|squeaked tinkled | My stomach {rumbled} before lunch.|whistled sang | The heavy trucks {rumbled} past our house.|tiptoed floated",
      "crumble tumble",
    ),
    word(
      "rustle rustles rustled rustling",
      "to make the soft sound of dry leaves or paper moving",
      "沙沙作响",
      "The leaves {rustled} in the breeze.|roared barked | Someone was {rustling} a sweet wrapper during the film.|shouting singing | We heard a {rustle} in the bushes and saw a hedgehog.|roar thunder",
      "bustle wrestle",
    ),
    word(
      "thud thuds thudded thudding",
      "a dull sound of something heavy falling, or to make this sound",
      "砰的一声；砰砰地响",
      "The heavy box fell to the floor with a {thud}.|tinkle whisper | Apples {thudded} onto the grass from the tree.|floated flew | My heart was {thudding} as I waited to go on stage.|sleeping melting",
      "thus thump",
    ),
    word(
      "clatter clatters clattered clattering",
      "the loud noise of hard things hitting each other, or to make it",
      "哐啷声；发出哐啷声",
      "The spoons {clattered} to the floor.|floated whispered | We heard the {clatter} of dishes from the kitchen.|silence scent | The horses' hooves {clattered} on the cobbled street.|melted purred",
      "chatter clutter",
    ),
    word(
      "murmur murmurs murmured murmuring",
      "to speak very quietly, or a soft, low sound",
      "低语；潺潺声",
      "She {murmured} goodnight and fell asleep.|bellowed screamed | There was a {murmur} of approval from the audience.|crash scream | We could hear the gentle {murmur} of the stream.|thunder explosion",
      "mumble rumor",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Lions *roar*, horns *honk*, a *hush* is sudden quiet, frying food *sizzles*, and a fire *crackles*.",
        "狮子 *roar*，喇叭 *honk*，*hush* 是突然的安静，煎的食物 *sizzles*，火 *crackles*。",
      ),
      meaning: t(
        "Thunder *rumbles*, leaves *rustle*, heavy things land with a *thud*, hard things *clatter*, and you *murmur* softly.",
        "雷声 *rumbles*，树叶 *rustle*，重物落地 *thud*，硬物 *clatter*，*murmur* 是轻声细语。",
      ),
      spell: t(
        "*Rustle* has a silent t; *sizzle* has a double z; *thud* doubles to *thudded*.",
        "*rustle* 的 t 不发音；*sizzle* 有两个 z；*thud* 双写成 *thudded*。",
      ),
    },
    notes: `
      roar|a lion and birds flying away;a crowd at a goal;waves heard from a tent|roar is a deep loud sound; soar is to fly high|roar 是吼叫；soar 是翱翔|whispered=a quiet sound wouldn't scare the birds=whisper 是低语;purred=a lion purring wouldn't scare birds away=purr 是咕噜叫;yawned=a crowd at a goal is excited=yawn 是打哈欠;slept=a crowd at a goal is awake and loud=sleep 是睡;silence=waves heard from a tent make a sound=silence 是寂静;whisper=big waves aren't quiet=whisper 是低语|the roar of the crowd · roar with laughter|*roar* has *oa*|*roar* 含 *oa*
      honk|a horn at sheep;geese flying south;stuck traffic|honk is the sound of a horn; a hook catches things|honk 是按喇叭；hook 是钩|painted=you don't paint a horn at sheep=paint 是涂;washed=washing a horn doesn't move sheep=wash 是洗;purred=geese don't purr like cats=purr 是咕噜叫;mooed=geese don't moo like cows=moo 是哞哞叫;singing=drivers in traffic use horns, not songs=sing 是唱;sneezing=a sneeze doesn't make traffic move=sneeze 是打喷嚏|honk the horn · honking geese|*honk* ends in *-nk*|*honk* 以 *-nk* 结尾
      hush|a hall when a head teacher stands up;a crying baby;library voices|hush is sudden quiet; rush is hurry|hush 是寂静；rush 是匆忙|roar=standing up for silence doesn't cause a roar=roar 是吼声;party=a head teacher standing up doesn't start a party=party 是派对;woke=a mother calms a crying baby=wake 是叫醒;teased=a mother doesn't tease a crying baby=tease 是逗弄;booming=library voices are quiet=booming 是洪亮的;shouting=you don't shout in a library=shout 是喊|a hush fell · hushed voices|*hush* ends in *-sh*|*hush* 以 *-sh* 结尾
      sizzle|sausages in a pan;bacon from the next room;water on a hot plate|sizzle is the hiss of frying; drizzle is light rain|sizzle 是嘶嘶作响；drizzle 是毛毛雨|froze=sausages in a pan cook=freeze 是冻;sang=sausages can't sing=sing 是唱;growing=bacon in a pan doesn't grow=grow 是长;snoring=bacon doesn't snore=snore 是打鼾;freeze=water on a hot plate can't freeze=freeze 是冻;grow=water drops on a hot plate don't grow=grow 是变大|sizzle in the pan · sizzling hot|*sizzle* has a double z|*sizzle* 有两个 z
      crackle|logs in a fire;an old radio;dry leaves underfoot|crackle makes short sharp sounds; cackle is a loud laugh|crackle 是噼啪作响；cackle 是咯咯笑|melted=logs burn, they don't melt=melt 是融化;dripped=burning logs don't drip=drip 是滴;smelled=a radio before music makes a sound=smell 是闻;blossomed=a radio doesn't flower=blossom 是开花;swim=leaves underfoot don't swim=swim 是游;sing=leaves can't sing=sing 是唱|crackle in the fire · a crackling radio|*crack* + *-le*|*crack* 加 *-le*
      rumble|distant thunder;a hungry stomach;heavy trucks|rumble is a deep long sound; crumble breaks into bits|rumble 是隆隆作响；crumble 是碎裂|squeaked=thunder is deep, not high=squeak 是吱吱叫;tinkled=thunder isn't a light ringing=tinkle 是叮当响;whistled=a hungry stomach doesn't whistle=whistle 是吹口哨;sang=stomachs don't sing=sing 是唱;tiptoed=heavy trucks can't move quietly=tiptoe 是踮脚走;floated=trucks drive on roads=float 是漂浮|thunder rumbled · a rumbling stomach|*rumble* ends in *-ble*|*rumble* 以 *-ble* 结尾
      rustle|leaves in a breeze;a sweet wrapper in a film;a hedgehog in bushes|rustle is the soft sound of leaves or paper; wrestle is to fight holding someone|rustle 是沙沙作响；wrestle 是摔跤|roared=leaves in a breeze are soft=roar 是咆哮;barked=leaves don't bark=bark 是吠;shouting=you don't shout a wrapper=shout 是喊;singing=a wrapper makes a crinkly sound=sing 是唱;roar=a small hedgehog doesn't roar=roar 是吼声;thunder=a hedgehog in bushes makes a small sound=thunder 是雷声|rustling leaves · a rustle in the bushes|silent t in *rustle*|*rustle* 的 t 不发音
      thud|a heavy box falling;apples onto grass;a heart before going on stage|thud is a dull heavy sound; thump is a heavy hit|thud 是砰的一声；thump 是重击|tinkle=a heavy box doesn't make a light ringing sound=tinkle 是叮当声;whisper=a falling box isn't quiet=whisper 是低语;floated=apples fall down=float 是漂浮;flew=apples don't fly=fly 是飞;sleeping=a nervous heart is beating hard=sleep 是睡;melting=a heart doesn't melt=melt 是融化|with a thud · a thudding heart|*thud*, *thudded*|*thud* 变 *thudded*
      clatter|spoons dropping;dishes in a kitchen;hooves on a street|clatter is the noise of hard things; chatter is quick talk|clatter 是哐啷声；chatter 是闲聊|floated=spoons fall, they don't float=float 是漂浮;whispered=dropping spoons is loud=whisper 是低语;silence=dishes make a noise=silence 是寂静;scent=you hear dishes, not smell them=scent 是气味;melted=hooves don't melt=melt 是融化;purred=horses don't purr=purr 是咕噜叫|clatter to the floor · the clatter of dishes|*clatter* has a double t|*clatter* 有两个 t
      murmur|goodnight before sleep;audience approval;a gentle stream|murmur speaks quietly; mumble speaks unclearly|murmur 是低语；mumble 是含糊地说|bellowed=falling asleep isn't shouting=bellow 是吼叫;screamed=a sleepy goodnight isn't a scream=scream 是尖叫;crash=approval from an audience isn't a crash=crash 是撞击声;scream=an approving audience doesn't scream in fear=scream 是尖叫;thunder=a gentle stream isn't loud=thunder 是雷声;explosion=a gentle stream doesn't explode=explosion 是爆炸|murmur goodnight · the murmur of a stream|*murmur* repeats *mur*|*murmur* 重复 *mur*
    `,
  },
});

/** topics are the word topics of light, sound and fire. */
export const topics: readonly TopicDef[] = [light, sounds].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [light, sounds].map((v) => v.batch);
