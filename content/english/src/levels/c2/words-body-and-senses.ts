// C2 words of the body and the senses: the small parts and fluids of the body, and its sounds, small movements and
// feelings to the touch (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const partsAndFluids = vocabularyTopic({
  id: "c2-words-body-and-senses-1",
  title: t("Body and senses, 1", "身体与感官（一）"),
  summary: t(
    "Small parts and fluids: an eyebrow, an eyelash, a fingernail, a toenail, the palate, a tract, urine, perspiration, adrenaline and muscle-bound.",
    "身体的小部位与体液：眉毛、睫毛、手指甲、脚趾甲、上颚、管道、尿液、汗水、肾上腺素和肌肉过于发达的。",
  ),
  intro: t(
    "Above each eye is an **eyebrow**, and along each eyelid grows a row of **eyelashes**. A **fingernail** covers the tip of each finger and a **toenail** the tip of each toe. The **palate** is the roof of your mouth, and also your sense of taste. A **tract** is a system of tubes in the body, such as the one food passes through. **Urine** is the liquid waste passed from the body, and **perspiration** is sweat. **Adrenaline** is a substance the body makes when you are frightened or excited, making your heart beat fast. A **muscle-bound** person has so much muscle that they move stiffly.",
    "每只眼睛上方有 **eyebrow**（眉毛），眼睑边缘长着一排 **eyelash**（睫毛）。**fingernail**（手指甲）盖在手指尖上，**toenail**（脚趾甲）盖在脚趾尖上。**palate**（上颚）是口腔的顶部，也指味觉。**tract**（道、管道）是体内的一套管道，比如食物经过的消化道。**urine**（尿液）是排出体外的液体废物，**perspiration**（汗水）就是汗。**adrenaline**（肾上腺素）是人害怕或兴奋时身体产生的物质，让心跳加快。**muscle-bound**（肌肉过于发达的）人肌肉多到动作僵硬。",
  ),
  prerequisites: ["c1-words-the-body-1"],
  words: [
    word(
      "eyebrow eyebrows",
      "the line of short hairs above each eye",
      "眉毛",
      "She raised one {eyebrow} in surprise.|palate tract | He frowned, and his thick {eyebrows} met in the middle.|palates tracts | The clown painted big black {eyebrows} high on his forehead.|palates tracts",
      "palate tract",
    ),
    word(
      "eyelash eyelashes",
      "one of the short hairs that grow along the edge of the eyelid",
      "睫毛",
      "A tiny {eyelash} fell into my eye and made it water.|palate tract | The baby had long dark {eyelashes} that touched her cheeks when she slept.|palates tracts | Make a wish when you find a fallen {eyelash} on your cheek.|palate tract",
      "palate tract",
    ),
    word(
      "fingernail fingernails",
      "the hard, thin layer that covers the tip of each finger",
      "手指甲",
      "She tapped her {fingernails} on the desk while she waited.|palates eyebrows | He used his {fingernail} to peel off the sticker.|palate eyebrow | Stop biting your {fingernails}!|palates eyebrows",
      "palate eyebrow",
    ),
    word(
      "toenail toenails",
      "the hard, thin layer that covers the tip of each toe",
      "脚趾甲",
      "Tight shoes can make your {toenails} hurt.|palates eyelashes | She painted her {toenails} red for the beach.|palates tracts | He cut his {toenails} after his bath.|palates tracts",
      "palate eyelash",
    ),
    word(
      "palate palates",
      "the roof of the mouth; a person's sense of taste",
      "上颚；味觉",
      "The hot soup burned the roof of his mouth, his {palate}.|eyebrow toenail | This spicy dish is too strong for a child's {palate}.|eyebrow toenail | A trained cook has a fine {palate} and can name every spice.|toenail tract",
      "eyebrow tract",
    ),
    word(
      "tract tracts",
      "a system of connected organs and tubes in the body; a large area of land",
      "（人体的）道；大片土地",
      "Food passes through the digestive {tract}.|palate eyelash | A cold is an infection of the upper breathing {tract}.|palate eyelash | A huge {tract} of forest was saved from the loggers.|palate eyelash",
      "palate eyelash",
    ),
    word(
      "urine",
      "the yellow liquid waste that passes out of the body",
      "尿液",
      "The doctor asked for a sample of {urine} to test.|adrenaline palate | Pale {urine} usually means you are drinking enough water.|adrenaline palate | The dog's {urine} left yellow spots on the lawn.|adrenaline palate",
      "adrenaline perspiration",
    ),
    word(
      "perspiration",
      "sweat; the liquid that comes out of your skin when you are hot",
      "汗水；出汗",
      "Drops of {perspiration} ran down his face in the heat.|adrenaline urine | Her shirt was wet with {perspiration} after the race.|adrenaline urine | {Perspiration} cools the body as it dries on the skin.|Adrenaline Urine",
      "adrenaline urine",
    ),
    word(
      "adrenaline adrenalin",
      "a substance the body makes when you are afraid or excited, which makes the heart beat faster",
      "肾上腺素",
      "Before the race, {adrenaline} made her heart pound.|urine perspiration | Bungee jumping gives people a rush of {adrenaline}.|urine perspiration | Fear sends {adrenaline} through the body, ready to run.|urine perspiration",
      "urine perspiration",
    ),
    word(
      "muscle-bound",
      "having such large, stiff muscles that it is hard to move easily",
      "肌肉过于发达的；肌肉僵硬的",
      "The {muscle-bound} weightlifter could hardly touch his toes.|clammy wizened | Heroes in comics are often {muscle-bound} giants.|clammy wizened | Stretch after training, or you may become {muscle-bound} and slow.|clammy wizened",
      "clammy wizened",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You raise an *eyebrow*; an *eyelash* falls in your eye; you bite your *fingernails*; tight shoes hurt your *toenails*; hot soup burns your *palate*; food goes through the digestive *tract*.",
        "扬起 *eyebrow*；*eyelash* 掉进眼里；咬 *fingernails*；紧鞋让 *toenails* 疼；热汤烫了 *palate*；食物经过消化 *tract*。",
      ),
      meaning: t(
        "*Urine* is liquid waste; *perspiration* is sweat; *adrenaline* comes with fear and excitement; *muscle-bound* is stiff from too much muscle.",
        "*urine* 是尿液；*perspiration* 是汗；*adrenaline* 随恐惧和兴奋而来；*muscle-bound* 是肌肉多到僵硬。",
      ),
      spell: t(
        "*Palate* in the mouth is not *pallet* or *palette*; *adrenaline* is also spelled *adrenalin*; *muscle-bound* takes a hyphen.",
        "口腔的 *palate* 不是 *pallet* 或 *palette*；*adrenaline* 也拼作 *adrenalin*；*muscle-bound* 带连字符。",
      ),
    },
    notes: `
      eyebrow|raised in surprise;meeting in a frown;a clown's forehead|an eyebrow is above the eye; an eyelash grows on the eyelid|eyebrow 是眉毛；eyelash 是睫毛|palate/palates=the palate is the roof of the mouth, it cannot be raised=palate 是上颚;tract/tracts=a tract is a system of tubes, not hair above the eye=tract 是道|raise an eyebrow · thick eyebrows|*eye* + *brow*, one word|*eye* 加 *brow*，写成一个词
      eyelash|a tiny one in the eye;a sleeping baby;a wish|an eyelash grows along the eyelid; an eyebrow is above the eye|eyelash 是睫毛；eyebrow 是眉毛|palate/palates=the palate is in the mouth, it cannot fall into the eye=palate 是上颚;tract/tracts=a tract is a system of tubes, not a hair=tract 是道|long eyelashes · a fallen eyelash|*eye* + *lash*, one word|*eye* 加 *lash*，写成一个词
      fingernail|tapping on a desk;peeling a sticker;biting|a fingernail is on a finger; a toenail is on a toe|fingernail 是手指甲；toenail 是脚趾甲|palate/palates=the palate is in the mouth, you cannot tap it on a desk=palate 是上颚;eyebrow/eyebrows=an eyebrow is hair above the eye, it cannot peel a sticker=eyebrow 是眉毛|bite your fingernails · paint your fingernails|*finger* + *nail*, one word|*finger* 加 *nail*，写成一个词
      toenail|tight shoes;red for the beach;after a bath|a toenail is on a toe; a fingernail is on a finger|toenail 是脚趾甲；fingernail 是手指甲|palates/palate=the palate is in the mouth, shoes do not hurt it=palate 是上颚;eyelashes/eyelash=eyelashes are on the eyelid, not in shoes=eyelash 是睫毛;tracts=a tract is a system of tubes, you cannot paint it=tract 是道|cut your toenails · an ingrown toenail|*toe* + *nail*, one word|*toe* 加 *nail*，写成一个词
      palate|hot soup;a spicy dish for a child;a trained cook|the palate is the roof of the mouth and taste; the tongue is the muscle that tastes|palate 是上颚、味觉；tongue 是舌头|eyebrow=an eyebrow is above the eye, soup does not burn it=eyebrow 是眉毛;toenail=a toenail is on a toe, it does not taste=toenail 是脚趾甲;tract=a tract is a system of tubes, not a sense of taste=tract 是道|a fine palate · the roof of the mouth|*palate*, not *pallet* or *palette*|不要与 *pallet*、*palette* 混淆
      tract|food passing through;a cold;forest saved from loggers|a tract is a system of tubes or a large area; a track is a path|tract 是道、大片土地；track 是小路|palate=the palate is the roof of the mouth, not a system of tubes=palate 是上颚;eyelash=an eyelash is a hair, not a system of tubes=eyelash 是睫毛|the digestive tract · a tract of land|*tract* ends *-ct*|以 *-ct* 结尾
      urine|a sample for a test;pale and enough water;yellow spots on a lawn|urine is liquid waste from the kidneys; sweat comes from the skin|urine 是尿液；sweat 是汗|adrenaline=adrenaline is made in fear, it is not waste you can test from a cup=adrenaline 是肾上腺素;perspiration=perspiration is sweat from the skin, not a sample from a cup=perspiration 是汗水;palate=the palate is the roof of the mouth, not a liquid=palate 是上颚|a urine sample · urine test|*urine* ends *-ine*|以 *-ine* 结尾
      perspiration|drops in the heat;a wet shirt after a race;cooling the body|perspiration is the polite word for sweat; tears come from the eyes|perspiration 是汗水；tears 是眼泪|adrenaline/Adrenaline=adrenaline is inside the body, it does not run down the face=adrenaline 是肾上腺素;urine/Urine=urine does not run down the face or cool the skin=urine 是尿液|drops of perspiration · wet with perspiration|*per-* + *spiration*|*per-* 加 *spiration*
      adrenaline|a heart before a race;bungee jumping;fear and running|adrenaline gets you ready for danger; a vitamin is a substance needed for health|adrenaline 是肾上腺素；vitamin 是维生素|urine=urine is waste, it does not make the heart pound=urine 是尿液;perspiration=perspiration is sweat, it does not rush through the body=perspiration 是汗水|a rush of adrenaline · adrenaline pumping|also *adrenalin*|也拼作 *adrenalin*
      muscle-bound|a weightlifter and his toes;comic heroes;stretching after training|muscle-bound is stiff from too much muscle; muscular is simply strong|muscle-bound 是肌肉僵硬的；muscular 是肌肉发达的|clammy=clammy means cold and damp, not stiff with muscle=clammy 是湿冷的;wizened=wizened means dry and wrinkled with age, not full of muscle=wizened 是干瘪的|muscle-bound giants · become muscle-bound|*muscle* has a silent c|*muscle* 中 c 不发音
    `,
  },
});

const soundsAndTouch = vocabularyTopic({
  id: "c2-words-body-and-senses-2",
  title: t("Body and senses, 2", "身体与感官（二）"),
  summary: t(
    "Sounds, small movements and touch: yawn, snore, wheeze, twitch, clench, squirm, clammy, tactile and wizened.",
    "声音、小动作与触感：打哈欠、打鼾、喘息、抽动、握紧、扭动、湿冷的、触觉的和干瘪的。",
  ),
  intro: t(
    "The body makes many small sounds and movements we hardly notice. You **yawn** when tired, opening your mouth wide, and you may **snore** in your sleep, breathing noisily. A person with a bad chest may **wheeze**, breathing with a whistling sound. A muscle may **twitch**, moving suddenly by itself, and you **clench** your fists or teeth, holding them tight. To **squirm** is to twist about because you are uncomfortable or embarrassed. **Clammy** skin is cold and damp, **tactile** means to do with touch, and a **wizened** face is dry and wrinkled with age.",
    "身体会发出许多我们几乎注意不到的小声音和小动作。累了会 **yawn**（打哈欠），张大嘴；睡觉时可能 **snore**（打鼾），呼吸声很响。胸部不好的人可能 **wheeze**（喘息），呼吸带哨音。肌肉可能 **twitch**（抽动），自己突然动一下；你 **clench**（握紧、咬紧）拳头或牙齿。**squirm**（扭动）是因不舒服或难为情而扭来扭去。**clammy**（湿冷的）皮肤又冷又潮；**tactile**（触觉的）指与触摸有关的；**wizened**（干瘪的）脸因年老而干枯多皱。",
  ),
  prerequisites: ["c2-words-body-and-senses-1", "c1-words-the-body-moving-1"],
  words: [
    word(
      "yawn yawns yawned yawning",
      "to open your mouth wide and breathe in deeply, because you are tired or bored",
      "打哈欠",
      "The long speech made everyone {yawn}.|clench wheeze | He {yawned} and rubbed his eyes at midnight.|clenched twitched | Try not to {yawn} when the teacher is talking.|clench twitch",
      "clench twitch",
      "snore",
    ),
    word(
      "snore snores snored snoring",
      "to breathe noisily through your nose and mouth while you are asleep",
      "打鼾",
      "My dad {snores} so loudly that we can hear him through the wall.|clenches squirms | The dog lay by the fire, {snoring} gently.|clenching squirming | She was asleep within minutes, {snoring} so loudly that no one else could sleep.|clenching twitching",
      "clench squirm",
      "yawn wheeze",
    ),
    word(
      "wheeze wheezes wheezed wheezing",
      "to breathe with difficulty, making a whistling sound in the chest",
      "喘息；发出呼哧声",
      "After running up the stairs, the old man began to {wheeze}.|clench twitch | Dust makes children with asthma {wheeze}.|clench squirm | The cold air left her coughing and {wheezing}.|clenching squirming",
      "clench twitch",
      "snore",
    ),
    word(
      "twitch twitches twitched twitching",
      "to make a small, sudden movement that you cannot control",
      "抽动；抽搐",
      "His eye {twitched} when he was tired.|yawned snored | The cat's tail {twitched} as it watched the bird.|yawned snored | I saw the corner of her mouth {twitch}, as if she wanted to laugh.|yawn snore",
      "yawn snore",
      "squirm",
    ),
    word(
      "clench clenches clenched clenching",
      "to close your hand or teeth tightly, often in anger or pain",
      "握紧；咬紧",
      "He {clenched} his fists and tried to stay calm.|yawned wheezed | She {clenched} her teeth as the nurse gave the injection.|yawned wheezed | Don't {clench} your jaw at night, or your teeth will hurt.|yawn wheeze",
      "yawn wheeze",
    ),
    word(
      "squirm squirms squirmed squirming",
      "to twist your body about, because you are uncomfortable or embarrassed",
      "扭动；局促不安",
      "The puppy {squirmed} in my arms, trying to get down.|yawned snored | His questions made the guilty boy {squirm}.|yawn snore | Little children {squirm} and wriggle in their seats, unable to keep still.|yawn snore",
      "yawn snore",
      "twitch",
    ),
    word(
      "clammy clammier clammiest",
      "unpleasantly cold, damp and sticky",
      "湿冷的；黏湿的",
      "My hands were {clammy} with fear before the exam.|tactile wizened | The cellar walls felt {clammy} to the touch.|tactile wizened | He woke up with a fever and {clammy} skin.|tactile muscle-bound",
      "tactile wizened",
    ),
    word(
      "tactile",
      "to do with the sense of touch; liking to touch",
      "触觉的；喜欢触摸的",
      "Babies learn about the world through {tactile} play, squeezing and patting.|clammy wizened | Braille is a {tactile} way of reading with the fingers.|clammy wizened | Some people are very {tactile} and hug everyone they meet.|clammy wizened",
      "clammy wizened",
    ),
    word(
      "wizened",
      "dry, small and wrinkled, usually because of age",
      "干瘪的；多皱的",
      "A {wizened} old woman, her face full of wrinkles, sold apples at the gate.|tactile muscle-bound | The apples in the cellar had grown {wizened} over the winter.|tactile muscle-bound | His {wizened} hands had worked the land for seventy years.|tactile muscle-bound",
      "tactile clammy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *yawn* when bored, *snore* when asleep and *wheeze* when you cannot breathe well; an eye *twitches*; you *clench* your fists; a child *squirms* in a seat.",
        "无聊时 *yawn*，睡着时 *snore*，呼吸不畅时 *wheeze*；眼皮 *twitch*；*clench* 拳头；孩子在座位上 *squirm*。",
      ),
      meaning: t(
        "*Clammy* is cold and damp; *tactile* is of touch; *wizened* is dry and wrinkled with age.",
        "*clammy* 是湿冷的；*tactile* 是触觉的；*wizened* 是因年老而干瘪多皱的。",
      ),
      spell: t(
        "*Yawn* has a silent w after a; *wheeze* has *wh* and *ee*; *twitch* ends *-tch*; *clammy* doubles its m.",
        "*yawn* 中 w 不单独发音；*wheeze* 有 *wh* 和 *ee*；*twitch* 以 *-tch* 结尾；*clammy* 双写 m。",
      ),
    },
    notes: `
      yawn|a long speech;midnight;a teacher talking|to yawn is to open the mouth when tired; to sigh is to breathe out when sad|yawn 是打哈欠；sigh 是叹气|clench/clenched=to clench is to hold tight, not to open the mouth wide=clench 是握紧;wheeze=to wheeze is to breathe with a whistle, not to open the mouth wide=wheeze 是喘息;twitch/twitched=to twitch is a small sudden move, not a slow wide one=twitch 是抽动|yawn loudly · stifle a yawn|*yawn* rhymes with *dawn*|与 *dawn* 押韵
      snore|a dad through the wall;a dog by the fire;asleep within minutes|to snore is noisy breathing in sleep; to wheeze is hard breathing when awake or ill|snore 是打鼾；wheeze 是喘息|clenches/clenching=to clench is to hold tight, it makes no sound in sleep=clench 是握紧;squirms/squirming=to squirm is to twist about, not noisy breathing=squirm 是扭动;twitching=to twitch is a small move, not noisy breathing=twitch 是抽动;clench=to clench is to hold tight, not to breathe=clench 是握紧;squirm=to squirm is to twist, not to breathe=squirm 是扭动|snore loudly · a gentle snore|*snore* ends with e: *snored*|以 e 结尾
      wheeze|an old man on the stairs;dust and asthma;cold air and coughing|to wheeze is to breathe with a whistle; to pant is to breathe fast after running|wheeze 是喘息；pant 是喘气|clench/clenching=to clench is to hold tight, not to breathe=clench 是握紧;twitch=to twitch is a small move, not a way of breathing=twitch 是抽动;squirm/squirming=to squirm is to twist about, not a way of breathing=squirm 是扭动|start to wheeze · a wheezing cough|*wh* + *ee*: *wheeze*|*wh* 加 *ee*
      twitch|a tired eye;a cat's tail;the corner of a mouth|to twitch is a small move you cannot stop; to shake is to move again and again|twitch 是抽动；shake 是颤抖|yawned/yawn=to yawn is to open the mouth, an eye or tail cannot yawn=yawn 是打哈欠;snored/snore=to snore is to breathe in sleep, an eye or tail cannot snore=snore 是打鼾|an eye twitches · a nervous twitch|ends *-tch*|以 *-tch* 结尾
      clench|fists and calm;teeth at an injection;a jaw at night|to clench is to close tight; to grab is to take quickly|clench 是握紧；grab 是抓住|yawned/yawn=to yawn is to open the mouth, not to close the hands=yawn 是打哈欠;wheezed/wheeze=to wheeze is to breathe with a whistle, not to hold tight=wheeze 是喘息|clench your fists · clenched teeth|*clench* ends *-nch*|以 *-nch* 结尾
      squirm|a puppy in my arms;a guilty boy;children who cannot keep still|to squirm is to twist about in discomfort; to wriggle is to twist to get free|squirm 是扭动、局促；wriggle 是扭动挣脱|yawned/yawn=to yawn is to open the mouth, not to twist about=yawn 是打哈欠;snored/snore=to snore is to breathe in sleep, not to twist about=snore 是打鼾;wheeze=to wheeze is to breathe with a whistle, not to twist=wheeze 是喘息|squirm in your seat · make someone squirm|*squ-* + *irm*|*squ-* 加 *irm*
      clammy|hands before an exam;cellar walls;a fever|clammy is cold and damp; sweaty is wet and often warm|clammy 是湿冷的；sweaty 是满是汗的|tactile=tactile means of touch, not damp=tactile 是触觉的;wizened=wizened means dry and wrinkled, the opposite of damp=wizened 是干瘪的;muscle-bound=muscle-bound means stiff with muscle, not damp=muscle-bound 是肌肉僵硬的|clammy hands · clammy skin|double m: *clam-my*|两个 m
      tactile|babies squeezing and patting;Braille;hugging everyone|tactile is of touch; visual is of sight|tactile 是触觉的；visual 是视觉的|clammy=clammy means cold and damp, not of touch=clammy 是湿冷的;wizened=wizened means dry and wrinkled, not of touch=wizened 是干瘪的|tactile play · a tactile person|*tact-* means touch, as in *contact*|*tact-* 表示触摸
      wizened|an old woman with apples;apples over winter;hands after seventy years|wizened is shrunk and wrinkled; wrinkled simply has lines|wizened 是干瘪多皱的；wrinkled 是有皱纹的|tactile=tactile means of touch, not wrinkled=tactile 是触觉的;muscle-bound=muscle-bound means stiff with muscle, not shrunk=muscle-bound 是肌肉僵硬的;clammy=clammy means cold and damp, not shrunk with age=clammy 是湿冷的|a wizened face · wizened apples|*wiz-* + *-ened*|*wiz-* 加 *-ened*
    `,
  },
});

/** topics are the word topics of the body and the senses. */
export const topics: readonly TopicDef[] = [partsAndFluids, soundsAndTouch].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [partsAndFluids, soundsAndTouch].map((v) => v.batch);
