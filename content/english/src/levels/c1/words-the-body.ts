// C1 words of the body: its parts, its systems and how it looks (docs/english-curriculum.md §6.7). Chosen from the open
// lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const parts = vocabularyTopic({
  id: "c1-words-the-body-1",
  title: t("The Body, 1", "身体（一）"),
  summary: t(
    "Parts of the body: limbs, ribs, thighs, the skull, the torso, the abdomen, the gut, flesh, eyelids and incisors.",
    "身体的部位：四肢、肋骨、大腿、颅骨、躯干、腹部、肠道、肌肉、眼睑和门牙。",
  ),
  intro: t(
    "The body has many named parts. Arms and legs are **limbs**, and the **thigh** is the top of the leg. The **torso** is the body without head and limbs; the **ribs** guard the chest, and below them lies the **abdomen**, which holds the **gut**. The **skull** protects the brain. **Flesh** is the soft part under the skin. **Eyelids** close when we blink, and the **incisors** are the sharp front teeth.",
    "身体有许多有名称的部位。胳膊和腿是 **limbs**（四肢），**thigh**（大腿）是腿的上部。**torso**（躯干）是除头和四肢外的身体；**ribs**（肋骨）保护胸腔，肋骨下面是 **abdomen**（腹部），里面有 **gut**（肠道）。**skull**（颅骨）保护大脑。**flesh**（肉）是皮肤下柔软的部分。眨眼时 **eyelids**（眼睑）合上，**incisors**（门牙）是前面锋利的牙齿。",
  ),
  prerequisites: ["c1-words-cells-and-genes-2", "b2-words-parts-of-the-body"],
  words: [
    word(
      "limb limbs",
      "an arm or a leg; a large branch of a tree",
      "肢；大树枝",
      "Arms and legs are {limbs}.|ribs eyelids | The tree lost a {limb} in the storm.|rib skull | After the long walk, every {limb} ached.|incisor eyelid",
      "limp organ",
    ),
    word(
      "rib ribs",
      "one of the curved bones of the chest",
      "肋骨",
      "Your {ribs} protect your heart and lungs.|eyelids incisors | He broke a {rib} when he fell off his bike.|eyelid flesh | You can feel each {rib} under the skin of your chest.|thigh skull",
      "spine skull",
    ),
    word(
      "thigh thighs",
      "the top part of the leg, between the hip and the knee",
      "大腿",
      "The {thigh} is the top part of the leg, between hip and knee.|rib torso | She hurt a muscle in her {thigh} while running.|skull eyelid | Chicken {thighs} are cheaper than chicken breasts.|skulls eyelids",
      "hip knee",
    ),
    word(
      "skull skulls",
      "the bone of the head that protects the brain",
      "颅骨；头骨",
      "The {skull} protects the brain.|rib thigh | Doctors looked at an X-ray of her {skull} after she hit her head.|thigh torso | A dinosaur {skull} was found in the desert.|eyelid gut",
      "skeleton scalp",
    ),
    word(
      "torso torsos",
      "the main part of the body, without the head, arms and legs",
      "躯干",
      "The {torso} is the body without the head, arms and legs.|limb skull | The old statue has a {torso} but no head.|skull eyelid | He wore a vest that covered his {torso}.|skull incisor",
      "trunk limb",
    ),
    word(
      "abdomen abdomens",
      "the front part of the body below the chest, holding the stomach",
      "腹部",
      "The stomach is in the {abdomen}.|skull thigh | An insect's body has a head, a thorax and an {abdomen}.|eyelid incisor | She felt a sharp pain in her {abdomen}, below the ribs.|skull eyelid",
      "stomach chest",
    ),
    word(
      "gut guts",
      "the tube that carries food from the stomach through the body; a feeling you can't explain",
      "肠道；直觉",
      "Food passes through the {gut} after it leaves the stomach.|skull torso | Healthy {gut} bacteria help us digest food.|skull eyelid | My {gut} feeling told me something was wrong.|rib thigh",
      "stomach heart",
    ),
    word(
      "flesh",
      "the soft part of the body under the skin; the soft part of fruit",
      "肉；果肉",
      "The {flesh} of a mango is sweet and orange.|skull rib | The thorn went deep into the {flesh} of his thumb.|incisor eyelid | I've seen her on TV, but never in the {flesh}.|limb gut",
      "skin meat",
    ),
    word(
      "eyelid eyelids",
      "the piece of skin that closes over the eye",
      "眼睑",
      "Her {eyelids} grew heavy as she fell asleep.|incisors ribs | When you blink, your {eyelids} close for a moment.|incisors limbs | His upper {eyelid} twitched when he was tired.|incisor torso",
      "eyelash eyebrow",
    ),
    word(
      "incisor incisors",
      "one of the sharp front teeth used for biting",
      "门牙；切牙",
      "The {incisors} are the sharp front teeth used for biting.|eyelids ribs | Beavers cut down trees with their strong {incisors}.|eyelids thighs | The child lost her first {incisor} at age six.|rib eyelid",
      "molar canine",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Limbs* are arms and legs, the *thigh* is the top of the leg, the *torso* is the trunk, the *ribs* guard the chest, and the *abdomen* is below them.",
        "*limbs* 是四肢，*thigh* 是大腿，*torso* 是躯干，*ribs* 保护胸腔，*abdomen* 在肋骨下面。",
      ),
      meaning: t(
        "The *skull* protects the brain, the *gut* carries food, *flesh* is under the skin, *eyelids* cover the eyes, and *incisors* are front teeth.",
        "*skull* 保护大脑，*gut* 运送食物，*flesh* 在皮肤下，*eyelids* 盖住眼睛，*incisors* 是门牙。",
      ),
      spell: t(
        "*Limb* has a silent b; *thigh* ends *-igh*; *abdomen* is AB · duh · mun.",
        "*limb* 的 b 不发音；*thigh* 以 *-igh* 结尾；*abdomen* 读 AB · duh · mun。",
      ),
    },
    notes: `
      limb|arms and legs;a tree in a storm;aching after a walk|a limb is an arm or a leg; an organ is a part inside, like the heart|limb 是四肢；organ 是器官|ribs=arms and legs aren't chest bones=rib 是肋骨;eyelids=arms and legs aren't eyelids=eyelid 是眼睑;rib=a tree has no ribs=rib 是肋骨;skull=a tree has no skull=skull 是颅骨;incisor=*every incisor ached* after a walk isn't the point=incisor 是门牙;eyelid=a long walk tires your arms and legs, not your eyelids=eyelid 是眼睑|lose a limb · aching limbs|*limb* has a silent b|*limb* 的 b 不发音
      rib|the heart and lungs;a fall from a bike;the skin of the chest|a rib is a curved chest bone; the spine is the backbone|rib 是肋骨；spine 是脊柱|eyelids=eyelids don't protect the heart=eyelid 是眼睑;incisors=teeth don't protect the lungs=incisor 是门牙;eyelid=*broke a eyelid* isn't English, and eyelids don't break=eyelid 是眼睑;flesh=*broke a flesh* isn't English=flesh 是肉;thigh=the thigh is in the leg, not the chest=thigh 是大腿;skull=the skull is in the head, not under the chest=skull 是颅骨|a broken rib · ribs and chest|*rib* also means to tease gently|*rib* 也指开玩笑
      thigh|between hip and knee;a running muscle;chicken|the thigh is the top of the leg; the hip is where the leg joins the body|thigh 是大腿；hip 是髋部|rib=a rib is in the chest, not the leg=rib 是肋骨;torso=the torso is the trunk, not the top of the leg=torso 是躯干;skull=the skull has no muscle you use for running=skull 是颅骨;eyelid=you don't hurt an eyelid muscle running=eyelid 是眼睑;skulls=chicken skulls aren't sold as meat=skull 是颅骨;eyelids=a chicken's eyelids are too small to sell=eyelid 是眼睑|thigh muscles · chicken thighs|*thigh* rhymes with *high*|*thigh* 和 *high* 押韵
      skull|the brain;an X-ray after hitting the head;a dinosaur|the skull is the bone of the head; the skeleton is all the bones|skull 是颅骨；skeleton 是骨骼|rib=ribs protect the heart, not the brain=rib 是肋骨;thigh=you don't X-ray a thigh for hitting your head=thigh 是大腿;torso=the torso is not hurt when you hit your head=torso 是躯干;eyelid=a dinosaur eyelid wouldn't survive in the desert=eyelid 是眼睑;gut=a dinosaur gut is soft and wouldn't be found=gut 是肠道|skull and bones · a fractured skull|*skull* rhymes with *dull*|*skull* 和 *dull* 押韵
      torso|without head and limbs;a statue with no head;a vest|the torso is the trunk; a limb is an arm or a leg|torso 是躯干；limb 是肢|limb=a limb is an arm or a leg, which the definition leaves out=limb 是肢;skull=a statue with a skull would have a head=skull 是颅骨;eyelid=a statue without a head has no eyelid=eyelid 是眼睑;incisor=a vest doesn't cover a tooth=incisor 是门牙|the upper torso · a bare torso|*torso* is an Italian word|*torso* 来自意大利语
      abdomen|the stomach;an insect's body;pain below the ribs|the abdomen is the belly area; the chest is above it|abdomen 是腹部；chest 是胸部|skull=the stomach isn't in the head=skull 是颅骨;thigh=the stomach isn't in the leg=thigh 是大腿;eyelid=an insect's body has no part called *an eyelid* after the thorax=eyelid 是眼睑;incisor=an incisor is a tooth, not a part of an insect's body=incisor 是门牙|pain in the abdomen · the lower abdomen|*abdomen* is AB · duh · mun|*abdomen* 读 AB · duh · mun
      gut|after the stomach;bacteria for digestion;a feeling something was wrong|the gut is the food tube or an instinct; the stomach is one part of it|gut 是肠道、直觉；stomach 是胃|skull=food doesn't pass through the skull=skull 是颅骨;torso=*through the torso after the stomach* isn't a passage for food=torso 是躯干;eyelid=*eyelid bacteria* don't digest food=eyelid 是眼睑;rib=*my rib feeling* isn't English=rib 是肋骨;thigh=a thigh is part of the leg, not a feeling=thigh 是大腿|gut bacteria · a gut feeling|*guts* also means courage|*guts* 也指勇气
      flesh|a mango;a thorn in a thumb;never in person|flesh is the soft part under the skin; skin is the outer covering|flesh 是肉；skin 是皮肤|skull=a mango has no skull=skull 是颅骨;rib=a mango has no ribs=rib 是肋骨;incisor=a thorn doesn't go into a tooth in a thumb=incisor 是门牙;eyelid=a thumb has no eyelid=eyelid 是眼睑;limb=*never in the limb* isn't a saying=limb 是肢;gut=*in the gut* means deep inside, not in person=gut 是肠道|in the flesh · the flesh of a fruit|*flesh* rhymes with *fresh*|*flesh* 和 *fresh* 押韵
      eyelid|falling asleep;blinking;a twitch when tired|the eyelid covers the eye; the eyelash is a hair on its edge|eyelid 是眼睑；eyelash 是睫毛|incisors=teeth don't grow heavy as you fall asleep or close when you blink=incisor 是门牙;ribs=ribs don't grow heavy as you fall asleep=rib 是肋骨;limbs=limbs don't close when you blink=limb 是肢;incisor=*his upper incisor twitched* isn't something tiredness does=incisor 是门牙;torso=*his upper torso twitched* isn't the small twitch of tiredness=torso 是躯干|heavy eyelids · blink your eyelids|*eye* + *lid*: the lid of the eye|*eye* 加 *lid*（盖）
      incisor|sharp front teeth;beavers and trees;a first lost tooth|incisors are front teeth for biting; molars are back teeth for chewing|incisor 是门牙；molar 是臼齿|eyelids=eyelids aren't teeth=eyelid 是眼睑;ribs=ribs aren't used for biting=rib 是肋骨;thighs=beavers don't cut trees with their thighs=thigh 是大腿;rib=children don't lose a rib at six=rib 是肋骨;eyelid=*her first eyelid* isn't something children lose=eyelid 是眼睑|front incisors · sharp incisors|*incisor* comes from *incise*, to cut|*incisor* 来自 *incise*（切）
    `,
  },
});

const systems = vocabularyTopic({
  id: "c1-words-the-body-2",
  title: t("The Body, 2", "身体（二）"),
  summary: t(
    "The body's systems and looks: physiological, sensory, digestive, circulatory, abdominal, coronary and muscular; physique, complexion and cavities.",
    "身体的系统和外貌：生理的、感官的、消化的、循环的、腹部的、冠状动脉的和肌肉的；体格、肤色和腔。",
  ),
  intro: t(
    "**Physiological** means to do with how the body works. The **sensory** system takes in touch, sight and sound; the **digestive** system breaks down food; the **circulatory** system moves blood. **Abdominal** muscles are in the belly, and **coronary** arteries feed the heart. A **muscular** person has strong muscles. Your **physique** is your body's shape and size, your **complexion** is the color of your face, and a **cavity** is a hole, in a tooth or inside the body.",
    "**physiological**（生理的）指与身体运作有关。**sensory**（感官的）系统接收触觉、视觉和听觉；**digestive**（消化的）系统分解食物；**circulatory**（循环的）系统输送血液。**abdominal**（腹部的）肌肉在肚子上，**coronary**（冠状动脉的）动脉为心脏供血。**muscular**（肌肉发达的）人肌肉强健。**physique**（体格）是身体的形状和大小，**complexion**（肤色）是脸的颜色，**cavity**（洞、腔）是牙齿上或体内的洞。",
  ),
  prerequisites: ["c1-words-the-body-1"],
  words: [
    word(
      "physiological physiology",
      "to do with how the bodies of living things work",
      "生理的",
      "Hunger is a {physiological} need, like sleep.|abdominal coronary | Stress has {physiological} effects, like a faster heartbeat.|abdominal digestive | Sleep is a {physiological} process that doctors study.|abdominal muscular",
      "psychological physical",
    ),
    word(
      "sensory",
      "to do with the senses of sight, hearing, touch, taste and smell",
      "感官的；感觉的",
      "The skin is a {sensory} organ: it feels heat and touch.|digestive circulatory | Too much noise and light can cause {sensory} overload.|coronary digestive | Babies learn through {sensory} play with sand and water.|coronary circulatory",
      "sensitive sensible",
    ),
    word(
      "digestive",
      "to do with breaking down food in the body",
      "消化的",
      "The stomach is part of the {digestive} system.|circulatory sensory | Fiber helps your {digestive} system move food along.|circulatory sensory | Food passes through the {digestive} tract in about a day.|circulatory sensory",
      "circulatory abdominal",
    ),
    word(
      "circulatory",
      "to do with the movement of blood around the body",
      "循环的",
      "The heart and blood vessels form the {circulatory} system.|digestive sensory | Exercise keeps the {circulatory} system healthy by pumping blood faster.|digestive sensory | The {circulatory} system carries oxygen around the body.|digestive muscular",
      "digestive coronary",
    ),
    word(
      "abdominal",
      "to do with the abdomen, the belly",
      "腹部的",
      "Sit-ups make your {abdominal} muscles stronger.|coronary circulatory | He went to the doctor with {abdominal} pain after eating.|coronary sensory | The {abdominal} area lies between the ribs and the hips.|coronary sensory",
      "abdomen digestive",
    ),
    word(
      "coronary",
      "to do with the arteries that carry blood to the heart",
      "冠状动脉的；心脏的",
      "{Coronary} arteries carry blood to the heart muscle.|Abdominal Sensory | Smoking raises the risk of {coronary} heart disease.|abdominal digestive | The {coronary} unit of the hospital treats heart patients.|abdominal sensory",
      "circulatory cardiac",
    ),
    word(
      "muscular",
      "having strong muscles; to do with muscles",
      "肌肉发达的；肌肉的",
      "The swimmer has broad, {muscular} shoulders.|coronary circulatory | {Muscular} strength grows with regular training.|Coronary Sensory | The heart is a {muscular} organ that pumps blood.|sensory digestive",
      "muscle physical",
    ),
    word(
      "physique physiques",
      "the size and shape of a person's body",
      "体格；体形",
      "The athlete has a strong, lean {physique}.|complexion cavity | Swimmers often have a broad {physique}.|cavity complexion | Her small {physique} made her quick on the climbing wall.|complexion cavity",
      "physics figure",
    ),
    word(
      "complexion complexions",
      "the natural color and look of the skin of the face; the general character of something",
      "肤色；面色；性质",
      "She has a pale {complexion} and freckles.|physique cavity | Sun and wind gave the old sailor a red {complexion}.|physique cavity | The new evidence changed the whole {complexion} of the case.|physique cavity",
      "complexity physique",
    ),
    word(
      "cavity cavities",
      "a hole in a tooth; an empty space inside something, such as the body",
      "龋洞；腔",
      "The dentist found a {cavity} in my back tooth.|physique complexion | The heart sits in the chest {cavity}.|physique complexion | Brush twice a day to prevent {cavities}.|physiques complexions",
      "hole gap",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Physiological* is about how the body works; the *sensory*, *digestive* and *circulatory* systems handle the senses, food and blood.",
        "*physiological* 指身体如何运作；*sensory*、*digestive*、*circulatory* 系统分别负责感官、食物和血液。",
      ),
      meaning: t(
        "*Abdominal* is about the belly and *coronary* about the heart's arteries; *muscular* means strong-muscled. *Physique* is body shape, *complexion* is skin color, and a *cavity* is a hole.",
        "*abdominal* 指腹部，*coronary* 指心脏的动脉；*muscular* 是肌肉发达的。*physique* 是体格，*complexion* 是肤色，*cavity* 是洞。",
      ),
      spell: t(
        "*Physique* ends *-ique*, fih · ZEEK; *physiological* is not *psychological*; *circulatory* ends *-ory*.",
        "*physique* 以 *-ique* 结尾，读 fih · ZEEK；*physiological* 不是 *psychological*；*circulatory* 以 *-ory* 结尾。",
      ),
    },
    notes: `
      physiological|hunger like sleep;a faster heartbeat;sleep studied by doctors|physiological is about the body's working; psychological is about the mind|physiological 是生理的；psychological 是心理的|abdominal=hunger isn't a belly need like sleep, and sleep isn't a belly process=abdominal 是腹部的;coronary=hunger isn't about the heart's arteries=coronary 是冠状动脉的;digestive=a faster heartbeat isn't about breaking down food=digestive 是消化的;muscular=sleep isn't a muscle process=muscular 是肌肉的|physiological needs · physiological effects|*physio-* means nature, the body|*physio-* 指身体、自然
      sensory|skin feeling heat;noise and light;sand and water play|sensory is about the senses; sensitive means easily affected|sensory 是感官的；sensitive 是敏感的|digestive=the skin doesn't break down food=digestive 是消化的;circulatory=the skin doesn't move blood as its job, and play with sand isn't about blood=circulatory 是循环的;coronary=noise and light don't overload the heart's arteries, and play isn't about them=coronary 是冠状动脉的|sensory overload · sensory organs|*sense* + *-ory*|*sense* 加 *-ory*
      digestive|the stomach;fiber moving food;a day-long tract|digestive is about breaking down food; circulatory is about moving blood|digestive 是消化的；circulatory 是循环的|circulatory=the stomach and food are not about blood=circulatory 是循环的;sensory=the stomach doesn't sense, it digests=sensory 是感官的|the digestive system · digestive health|*digest* + *-ive*|*digest* 加 *-ive*
      circulatory|heart and blood vessels;pumping blood;oxygen around the body|circulatory is about blood moving; digestive is about food|circulatory 是循环的；digestive 是消化的|digestive=the heart and blood vessels don't digest food=digestive 是消化的;sensory=pumping blood is not sensing=sensory 是感官的;muscular=*the muscular system carries oxygen* isn't right, blood does=muscular 是肌肉的|the circulatory system · circulatory problems|*circulate* gives *circulatory*|*circulate* 派生 *circulatory*
      abdominal|sit-ups;pain after eating;between ribs and hips|abdominal is about the belly; coronary is about the heart's arteries|abdominal 是腹部的；coronary 是冠状动脉的|coronary=sit-ups don't train heart arteries, and the area between ribs and hips isn't the heart=coronary 是冠状动脉的;circulatory=sit-ups train belly muscles, not *circulatory muscles*=circulatory 是循环的;sensory=pain after eating is belly pain=sensory 是感官的|abdominal muscles · abdominal pain|*abdomen* gives *abdominal*|*abdomen* 派生 *abdominal*
      coronary|arteries to the heart muscle;smoking and heart disease;a hospital unit for heart patients|coronary is about the heart's own arteries; cardiac is about the heart in general|coronary 是冠状动脉的；cardiac 是心脏的|Abdominal/abdominal=arteries to the heart aren't in the belly, and heart disease isn't abdominal=abdominal 是腹部的;Sensory/sensory=arteries don't sense, and a unit for heart patients isn't a senses unit=sensory 是感官的;digestive=*digestive heart disease* isn't English=digestive 是消化的|coronary heart disease · a coronary artery|*coronary* comes from *crown*: the arteries circle the heart like a crown|*coronary* 源于王冠
      muscular|broad shoulders;strength from training;the heart pumping|muscular means with strong muscles or made of muscle; strong is more general|muscular 是肌肉的；strong 更笼统|coronary=shoulders aren't coronary=coronary 是冠状动脉的;circulatory=shoulders aren't circulatory=circulatory 是循环的;Coronary=*coronary strength* doesn't grow with training=coronary 是冠状动脉的;Sensory=strength isn't sensory=sensory 是感官的;sensory=the heart isn't a sense organ=sensory 是感官的;digestive=the heart doesn't digest food=digestive 是消化的|muscular arms · a muscular organ|*muscle* gives *muscular*: MUS · kyuh · ler|*muscle* 派生 *muscular*
      physique|a strong, lean athlete;swimmers;a small climber|physique is body shape and size; physics is the science of matter and energy|physique 是体格；physics 是物理|complexion=*a lean complexion* isn't English, and skin color doesn't make you quick=complexion 是肤色;cavity=*a broad cavity* isn't a swimmer's body=cavity 是腔|a strong physique · a lean physique|*physique* is fih · ZEEK|*physique* 读 fih · ZEEK
      complexion|pale with freckles;a red-faced sailor;the character of a case|complexion is the color of the face or the character of a thing; complexity is how complicated it is|complexion 是肤色、性质；complexity 是复杂性|physique=freckles and a red face are about skin, not body shape=physique 是体格;cavity=*a pale cavity* or *a red cavity* isn't a face=cavity 是腔|a pale complexion · change the complexion of|*complexion* is not *complexity*|*complexion* 不是 *complexity*
      cavity|a back tooth;the chest;brushing twice a day|a cavity is a hole in a tooth or a space in the body; a gap is any space between things|cavity 是龋洞、腔；gap 是空隙|physique=a dentist doesn't find a body shape in a tooth=physique 是体格;complexion=the heart doesn't sit in a skin color=complexion 是肤色;physiques=brushing doesn't prevent body shapes=physique 是体格;complexions=brushing teeth doesn't prevent skin colors=complexion 是肤色|a tooth cavity · the chest cavity|*cavity* comes from *cave*|*cavity* 与 *cave* 同源
    `,
  },
});

/** topics are the word topics of the body. */
export const topics: readonly TopicDef[] = [parts, systems].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [parts, systems].map((v) => v.batch);
