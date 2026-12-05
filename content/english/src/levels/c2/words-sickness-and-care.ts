// C2 words of sickness and care: illnesses and the treatments of a hospital, and the words of teeth, calming and
// reviving, and places of rest (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const illnessAndTreatment = vocabularyTopic({
  id: "c2-words-sickness-and-care-1",
  title: t("Sickness and care, 1", "疾病与护理（一）"),
  summary: t(
    "Illnesses and treatments: a malady, laryngitis, gout, a coma, a fatality, chemotherapy, penicillin, intravenous, a hospice and crippling.",
    "疾病与治疗：疾病、喉炎、痛风、昏迷、死亡事故、化疗、青霉素、静脉注射的、临终关怀医院和严重致残的。",
  ),
  intro: t(
    "A **malady** is an old word for an illness, or for any problem in society. **Laryngitis** swells the throat so that you lose your voice, and **gout** makes the joints, often of the big toe, swollen and painful. A person in a **coma** is deeply unconscious for a long time. A **fatality** is a death in an accident or a war. **Chemotherapy** treats cancer with strong drugs, and **penicillin** was the first great medicine against bacteria. An **intravenous** drip puts liquid straight into a vein. A **hospice** cares for people who are dying, and a **crippling** illness or cost is so severe that it does great harm.",
    "**malady**（疾病、弊病）是疾病的旧称，也指社会上的问题。**laryngitis**（喉炎）使喉咙肿胀而失声；**gout**（痛风）使关节，尤其是大脚趾，红肿疼痛。处于 **coma**（昏迷）的人长时间深度失去知觉。**fatality**（死亡事故）是事故或战争中的死亡。**chemotherapy**（化疗）用强效药物治疗癌症；**penicillin**（青霉素）是第一种对抗细菌的伟大药物。**intravenous**（静脉注射的）输液把液体直接输入静脉。**hospice**（临终关怀医院）照顾临终的人；**crippling**（严重致残的、极具破坏性的）疾病或开销严重到造成巨大伤害。",
  ),
  prerequisites: ["c1-words-illness-2"],
  words: [
    word(
      "malady maladies",
      "an illness; a serious problem in a society or system",
      "疾病；弊病",
      "The old doctor had seen every {malady} of the village.|hospice penicillin | Loneliness is a {malady} of modern city life.|hospice penicillin | The traveler suffered from a strange {malady} that no one could name.|hospice coma",
      "hospice penicillin",
    ),
    word(
      "laryngitis",
      "an illness of the throat that makes the voice weak or lost",
      "喉炎",
      "The singer had {laryngitis} and could only whisper.|gout chemotherapy | Shouting at the match gave him {laryngitis}.|gout chemotherapy | With {laryngitis}, you should rest your voice and drink warm water.|gout penicillin",
      "gout chemotherapy",
    ),
    word(
      "gout",
      "an illness that makes the joints, especially of the big toe, swollen and painful",
      "痛风",
      "His big toe was so swollen with {gout} that he could not wear a shoe.|laryngitis coma | Rich food and red meat were blamed for the king's {gout}.|laryngitis coma | An attack of {gout} kept him off his feet for days.|laryngitis coma",
      "laryngitis coma",
    ),
    word(
      "coma comas",
      "a deep, long state of being unconscious, caused by illness or injury",
      "昏迷",
      "After the crash, the driver was in a {coma} for three weeks.|gout malady | Doctors are waiting for her to wake from the {coma}.|hospice malady | He spoke to his brother every day, although he was in a {coma}.|gout malady",
      "hospice gout",
    ),
    word(
      "fatality fatalities",
      "a death caused by an accident, a war or violence",
      "死亡事故；死亡",
      "The storm caused no {fatalities}, though many trees fell.|maladies hospices | Wearing seat belts has cut road {fatalities} by half.|maladies hospices | The airline has flown for forty years without a single {fatality}.|malady hospice",
      "malady hospice",
    ),
    word(
      "chemotherapy chemo",
      "the treatment of cancer with strong drugs",
      "化疗",
      "Her hair fell out during {chemotherapy}, but it grew back.|penicillin laryngitis | The doctor said a course of {chemotherapy} would shrink the tumor.|penicillin laryngitis | After six months of {chemotherapy}, he was well again.|penicillin gout",
      "penicillin laryngitis",
    ),
    word(
      "penicillin",
      "a medicine that kills bacteria, the first of the antibiotics",
      "青霉素；盘尼西林",
      "Alexander Fleming discovered {penicillin} in mold in 1928.|chemotherapy laryngitis | Some people are allergic to {penicillin} and need other medicine.|chemotherapy gout | {Penicillin} saved millions of soldiers from infected wounds.|Chemotherapy Gout",
      "chemotherapy laryngitis",
    ),
    word(
      "intravenous intravenously",
      "going into a vein, usually through a thin tube",
      "静脉内的；静脉注射的",
      "The nurse fed the patient through an {intravenous} drip.|crippling fatality | {Intravenous} fluids helped the dehydrated child recover.|Crippling Fatal | The medicine was given {intravenously}, straight into her arm.|cripplingly fatally",
      "crippling fatal",
    ),
    word(
      "hospice hospices",
      "a place that cares for people who are dying, making them comfortable",
      "临终关怀医院",
      "Grandpa spent his last weeks in a quiet {hospice} by the sea.|coma malady | Nurses at the {hospice} kept him free of pain.|coma malady | Volunteers raise money to run the local {hospice}.|coma malady",
      "coma malady",
    ),
    word(
      "crippling",
      "causing great harm; so severe that it prevents normal life",
      "严重致残的；极具破坏性的",
      "She suffered from {crippling} headaches that kept her in bed.|intravenous terminal | The family faced {crippling} debts after the flood.|intravenous terminal | A {crippling} shortage of water forced the farmers to leave.|terminal intravenous",
      "intravenous terminal",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A singer has *laryngitis*; a king has *gout*; a patient lies in a *coma*; a drip is *intravenous*; *penicillin* fights infection; *chemotherapy* fights cancer; a *hospice* cares for the dying.",
        "歌手得了 *laryngitis*；国王患 *gout*；病人陷入 *coma*；点滴是 *intravenous* 的；*penicillin* 抗感染；*chemotherapy* 抗癌；*hospice* 照顾临终者。",
      ),
      meaning: t(
        "A *malady* is an illness or a problem of society; a *fatality* is a death in an accident; *crippling* means so severe that it does great harm.",
        "*malady* 是疾病或社会弊病；*fatality* 是事故中的死亡；*crippling* 是严重到造成巨大伤害的。",
      ),
      spell: t(
        "*Laryngitis* has *-ryn-*; *penicillin* has one n, then two l; *intravenous* is *intra-* + *venous*.",
        "*laryngitis* 中是 *-ryn-*；*penicillin* 一个 n、两个 l；*intravenous* 是 *intra-* 加 *venous*。",
      ),
    },
    notes: `
      malady|a village doctor;loneliness in the city;a strange one with no name|a malady is an illness or social problem; a symptom is a sign of illness|malady 是疾病、弊病；symptom 是症状|hospice=a hospice is a place of care, not an illness=hospice 是临终关怀医院;penicillin=penicillin is a medicine, not an illness=penicillin 是青霉素;coma=a coma is a state of being unconscious, not a problem of city life=coma 是昏迷|a strange malady · a social malady|*malady* ends *-dy*: *maladies*|以 *-dy* 结尾
      laryngitis|a singer who can only whisper;shouting at a match;warm water|laryngitis is in the voice box; a sore throat is any pain in the throat|laryngitis 是喉炎；sore throat 是喉咙痛|gout=gout is in the joints, not the voice=gout 是痛风;chemotherapy=chemotherapy is a treatment, not an illness of the throat=chemotherapy 是化疗;penicillin=penicillin is a medicine, not an illness=penicillin 是青霉素|have laryngitis · a bout of laryngitis|*laryng-* means the voice box|*laryng-* 表示喉
      gout|a swollen toe;a king's rich food;days off his feet|gout is in the joints; arthritis is any joint illness|gout 是痛风；arthritis 是关节炎|laryngitis=laryngitis is in the throat, not the toe=laryngitis 是喉炎;coma=a coma is being unconscious, not a swollen toe=coma 是昏迷|an attack of gout · suffer from gout|*gout* rhymes with *out*|与 *out* 押韵
      coma|a driver after a crash;waiting to wake;a brother speaking every day|a coma is long and deep; fainting is short|coma 是昏迷；faint 是晕倒|hospice=a hospice is a place, you cannot wake from it=hospice 是临终关怀医院;gout=gout is a joint illness, not unconsciousness=gout 是痛风;malady=a malady is any illness, you do not wake from it=malady 是疾病|in a coma · wake from a coma|*coma*, not *comma*|不要与 *comma*（逗号）混淆
      fatality|a storm and fallen trees;seat belts;forty years of flying|a fatality is a death in an accident; a casualty is anyone hurt or killed|fatality 是死亡；casualty 是伤亡者|maladies/malady=a malady is an illness, not a death in an accident=malady 是疾病;hospices/hospice=a hospice is a place of care, not a death=hospice 是临终关怀医院|road fatalities · no fatalities|*fatal* + *-ity*|*fatal* 加 *-ity*
      chemotherapy|hair falling out;shrinking a tumor;six months then well|chemotherapy uses drugs against cancer; radiotherapy uses rays|chemotherapy 是化疗；radiotherapy 是放疗|penicillin=penicillin fights bacteria, not tumors=penicillin 是青霉素;laryngitis=laryngitis is an illness, not a treatment=laryngitis 是喉炎;gout=gout is an illness, not a treatment=gout 是痛风|a course of chemotherapy · undergo chemotherapy|*chemo-* + *therapy*, one word|*chemo-* 加 *therapy*，写成一个词
      penicillin|Fleming and mold;an allergy;soldiers' wounds|penicillin kills bacteria; a vaccine prevents illness before it starts|penicillin 是青霉素；vaccine 是疫苗|chemotherapy/Chemotherapy=chemotherapy treats cancer and was not found in mold=chemotherapy 是化疗;laryngitis=laryngitis is an illness, not a discovery=laryngitis 是喉炎;gout/Gout=gout is an illness, it saves no one=gout 是痛风|allergic to penicillin · a dose of penicillin|one n, two l: *pen-i-cil-lin*|一个 n、两个 l
      intravenous|a drip;fluids for a child;straight into an arm|intravenous goes into a vein; oral goes in by mouth|intravenous 是静脉注射的；oral 是口服的|crippling/Crippling/cripplingly=crippling means very harmful, not into a vein=crippling 是严重致残的;fatality=a fatality is a death, not a drip=fatality 是死亡事故;fatal/Fatal/fatally=fatal means causing death, not helping recovery=fatal 是致命的|an intravenous drip · given intravenously|*intra-* means inside, *ven-* means vein|*intra-* 表示内，*ven-* 表示静脉
      hospice|last weeks by the sea;free of pain;volunteers raising money|a hospice cares for the dying; a hospital tries to cure|hospice 是临终关怀医院；hospital 是医院|coma=a coma is a state, not a place by the sea=coma 是昏迷;malady=a malady is an illness, not a place=malady 是疾病|in a hospice · hospice care|*hospice*, not *hospital*|不要与 *hospital* 混淆
      crippling|headaches in bed;debts after a flood;a shortage of water|crippling is so severe it harms greatly; serious is simply important or bad|crippling 是极具破坏性的；serious 是严重的|intravenous=intravenous means into a vein, not severe=intravenous 是静脉注射的;terminal=terminal means ending in death, not used for debts or headaches=terminal 是晚期的|crippling debt · crippling pain|double p: *crip-pling*|两个 p
    `,
  },
});

const restAndRevival = vocabularyTopic({
  id: "c2-words-sickness-and-care-2",
  title: t("Sickness and care, 2", "疾病与护理（二）"),
  summary: t(
    "Teeth, calm and rest: dental, plaque, a salve, sedate, resuscitate, a pedicure, a massage, a sauna, a spa and claustrophobic.",
    "牙齿、镇静与休养：牙齿的、牙菌斑、药膏、使镇静、使复苏、足部护理、按摩、桑拿、水疗中心和患幽闭恐惧症的。",
  ),
  intro: t(
    "**Dental** means to do with teeth, and **plaque** is the sticky layer that forms on them; a plaque is also a flat sign on a wall. A **salve** is a cream that soothes sore skin. To **sedate** someone is to calm them with a drug, and to **resuscitate** is to bring someone who has stopped breathing back to life. A **pedicure** is care of the feet and toenails, and a **massage** is rubbing the body to ease pain or stress. A **sauna** is a hot room for sweating, and a **spa** is a place where people go to rest and be cared for. A **claustrophobic** person is afraid of small, closed spaces.",
    "**dental**（牙齿的）指与牙齿有关的；**plaque**（牙菌斑、匾牌）是牙齿上形成的黏层，也指墙上的平面牌匾。**salve**（药膏）是舒缓皮肤疼痛的软膏。**sedate**（使镇静）是用药物让人平静；**resuscitate**（使复苏）是让停止呼吸的人恢复生命。**pedicure**（足部护理）是对脚和脚趾甲的护理；**massage**（按摩）是揉搓身体以缓解疼痛或压力。**sauna**（桑拿）是让人出汗的热房间；**spa**（水疗中心）是人们去休息和接受护理的地方。**claustrophobic**（患幽闭恐惧症的）人害怕狭小封闭的空间。",
  ),
  prerequisites: ["c2-words-sickness-and-care-1", "c1-words-treatment-and-care-2"],
  words: [
    word(
      "dental",
      "to do with the teeth",
      "牙齿的；牙科的",
      "Brush twice a day and use {dental} floss.|claustrophobic sedate | She works as a {dental} nurse, cleaning children's teeth.|claustrophobic sedate | Regular {dental} checks catch problems early.|claustrophobic sedate",
      "claustrophobic sedate",
    ),
    word(
      "plaque plaques",
      "a sticky layer that forms on teeth; a flat sign fixed to a wall in memory of someone",
      "牙菌斑；（纪念）匾牌",
      "Brushing removes {plaque} before it harms your teeth.|salve sauna | A blue {plaque} on the house says a famous poet lived here.|salve sauna | The dentist scraped the {plaque} off my back teeth.|salve sauna",
      "salve sauna",
    ),
    word(
      "salve salves",
      "a cream or oil that you rub on sore skin to heal or soothe it",
      "药膏；油膏",
      "Rub a little {salve} on your cracked lips.|plaque spa | The farmer kept a jar of {salve} for cuts and burns.|plaque sauna | Kind words were a {salve} to her hurt feelings.|plaque sauna",
      "plaque spa",
    ),
    word(
      "sedate sedates sedated sedating sedation",
      "to give someone a drug that makes them calm or sleepy",
      "使镇静；给……服镇静剂",
      "The vet had to {sedate} the frightened horse before treating it.|resuscitate massage | The patient was {sedated} for the operation.|resuscitated massaged | Under light {sedation}, she felt nothing during the dental work.|plaque massage",
      "resuscitate massage",
    ),
    word(
      "resuscitate resuscitates resuscitated resuscitating resuscitation",
      "to make someone breathe again and bring them back to life after their heart or breathing stops",
      "使复苏；使苏醒",
      "The lifeguard {resuscitated} the swimmer on the beach.|sedated massaged | Paramedics worked for twenty minutes to {resuscitate} him.|sedate massage | Everyone should learn the basics of {resuscitation}.|sedation pedicure",
      "sedate massage",
    ),
    word(
      "pedicure pedicures",
      "a treatment for the feet and toenails, to clean and shape them",
      "足部护理；修脚",
      "Before the wedding, she had a {pedicure} and painted her toenails pink.|sauna plaque | A {pedicure} includes soaking the feet in warm water.|sauna plaque | He treated his mother to a {pedicure} for her birthday.|plaque salve",
      "sauna plaque",
      "massage",
    ),
    word(
      "massage massages massaged massaging",
      "the act of rubbing and pressing the body to ease pain or stress; to rub in this way",
      "按摩；推拿",
      "A {massage} eased the pain in my shoulders.|plaque salve | She {massaged} her sore feet after the long walk.|sedated resuscitated | The coach gave the player a leg {massage}.|plaque sauna",
      "plaque sauna",
      "pedicure",
    ),
    word(
      "sauna saunas",
      "a small room filled with hot air or steam, where people sit to sweat",
      "桑拿；蒸汽浴室",
      "In Finland, many homes have their own {sauna}.|plaque salve | After the hot {sauna}, they jumped into the cold lake.|plaque pedicure | It was so humid that the classroom felt like a {sauna}.|plaque salve",
      "plaque salve",
      "spa",
    ),
    word(
      "spa spas",
      "a place where people go to rest, swim and have treatments for their health or beauty",
      "水疗中心；矿泉疗养地",
      "The hotel has a {spa} with a pool and steam rooms.|plaque salve | People once traveled to the {spa} to bathe in its warm springs.|plaque salve | She spent a relaxing day at the {spa} after her exams.|plaque salve",
      "plaque salve",
      "sauna",
    ),
    word(
      "claustrophobic claustrophobia",
      "afraid of being in small or closed spaces",
      "患幽闭恐惧症的；感到压抑的",
      "He is {claustrophobic}, so he takes the stairs instead of the lift.|dental sedate | The tiny room without windows felt {claustrophobic}.|dental sedate | Being shut in the cave gave her {claustrophobia}.|sedation plaque",
      "dental sedate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You use *dental* floss; brushing removes *plaque*; a vet *sedates* a horse; a lifeguard *resuscitates* a swimmer; you rub *salve* on sore lips; you sweat in a *sauna*.",
        "用 *dental* 牙线；刷牙除去 *plaque*；兽医 *sedate* 马；救生员 *resuscitate* 游泳者；在干裂的嘴唇上涂 *salve*；在 *sauna* 里出汗。",
      ),
      meaning: t(
        "A *pedicure* cares for the feet; a *massage* rubs away pain; a *spa* is a place of rest and treatment; *claustrophobic* is afraid of closed spaces.",
        "*pedicure* 是足部护理；*massage* 是按摩；*spa* 是休养护理的地方；*claustrophobic* 是害怕封闭空间的。",
      ),
      spell: t(
        "*Plaque* ends *-que*; *salve* has a silent l in many accents; *resuscitate* has *-sus-* then *-citate*; *claustrophobic* begins *claus-*.",
        "*plaque* 以 *-que* 结尾；*salve* 中 l 在很多口音中不发音；*resuscitate* 中是 *-sus-* 加 *-citate*；*claustrophobic* 以 *claus-* 开头。",
      ),
    },
    notes: `
      dental|floss;a nurse cleaning teeth;regular checks|dental is of the teeth; oral is of the mouth|dental 是牙齿的；oral 是口腔的|claustrophobic=claustrophobic means afraid of small spaces, not of teeth=claustrophobic 是幽闭恐惧的;sedate=to sedate is to calm with a drug, not of teeth=sedate 是使镇静|dental floss · a dental check|*dent-* means tooth, as in *dentist*|*dent-* 表示牙
      plaque|brushing;a famous poet's house;back teeth|plaque is a layer on teeth or a sign; tartar is plaque gone hard|plaque 是牙菌斑、匾牌；tartar 是牙垢|salve=a salve is a soothing cream, brushing does not remove it from teeth=salve 是药膏;sauna=a sauna is a hot room, not a layer or sign=sauna 是桑拿|remove plaque · a blue plaque|ends *-que*, sounds like *plack*|以 *-que* 结尾
      salve|cracked lips;cuts and burns;hurt feelings|a salve is a soothing cream; a bandage covers a wound|salve 是药膏；bandage 是绷带|plaque=plaque is a layer on teeth, not a cream=plaque 是牙菌斑;spa=a spa is a place, not a cream=spa 是水疗中心;sauna=a sauna is a hot room, not kept in a jar=sauna 是桑拿|rub on a salve · a salve to the conscience|*salve* rhymes with *have*|常与 *have* 押韵
      sedate|a frightened horse;an operation;dental work|to sedate is to calm with drugs; to anaesthetize is to stop all feeling|sedate 是使镇静；anaesthetize 是麻醉|resuscitate/resuscitated=to resuscitate is to bring back to life, not to calm=resuscitate 是使复苏;massage/massaged=to massage is to rub, not to give a drug=massage 是按摩;plaque=plaque is a layer on teeth, not a calm state=plaque 是牙菌斑|sedate a patient · under sedation|*sedate*, *sedated*, *sedation*|*sedate*、*sedated*、*sedation*
      resuscitate|a swimmer on the beach;twenty minutes of paramedics;the basics everyone should learn|to resuscitate is to bring back breathing; to revive is to bring back strength or spirits|resuscitate 是使复苏；revive 是使恢复|sedated/sedate=to sedate is to calm, not to bring back to life=sedate 是使镇静;massaged/massage=to massage is to rub, not to bring back to life=massage 是按摩;sedation=sedation is calming with drugs, not bringing back=sedation 是镇静;pedicure=a pedicure is foot care, not life-saving=pedicure 是足部护理|resuscitate a patient · attempt resuscitation|*re-* + *sus-* + *-citate*|*re-*、*sus-*、*-citate*
      pedicure|pink toenails before a wedding;warm water for the feet;a birthday treat|a pedicure is for the feet; a manicure is for the hands|pedicure 是足部护理；manicure 是美甲|sauna=a sauna is a hot room, it does not paint toenails=sauna 是桑拿;plaque=plaque is a layer on teeth, not foot care=plaque 是牙菌斑;salve=a salve is a cream, not a treatment you have=salve 是药膏|have a pedicure · a pedicure and manicure|*ped-* means foot|*ped-* 表示脚
      massage|sore shoulders;sore feet after a walk;a player's leg|a massage rubs the body; a pedicure cares for the feet|massage 是按摩；pedicure 是足部护理|plaque=plaque is a layer on teeth, it eases no pain=plaque 是牙菌斑;salve=a salve is a cream, not rubbing and pressing=salve 是药膏;sedated=to sedate is to calm with a drug, not to rub=sedate 是使镇静;resuscitated=to resuscitate is to bring back to life, not to rub sore feet=resuscitate 是使复苏;sauna=a sauna is a hot room, not rubbing=sauna 是桑拿|give a massage · a back massage|ends *-age*, said *-ahzh*|以 *-age* 结尾
      sauna|homes in Finland;a cold lake after;a humid classroom|a sauna is a hot room for sweating; a steam bath is filled with steam|sauna 是桑拿；steam bath 是蒸汽浴|plaque=plaque is a layer on teeth, not a room=plaque 是牙菌斑;salve=a salve is a cream, not a room=salve 是药膏;pedicure=a pedicure is foot care, not a hot room=pedicure 是足部护理|sit in a sauna · like a sauna|Finnish, said *saw-na*|芬兰语
      spa|a hotel's pool and steam rooms;warm springs;a day after exams|a spa is a place of rest and treatment; a sauna is one hot room|spa 是水疗中心；sauna 是桑拿|plaque=plaque is a layer on teeth, not a place=plaque 是牙菌斑;salve=a salve is a cream, not a place=salve 是药膏|a hotel spa · a day at the spa|three letters: *spa*|三个字母
      claustrophobic|stairs instead of a lift;a room without windows;shut in a cave|claustrophobic is afraid of closed spaces; agoraphobic is afraid of open ones|claustrophobic 是幽闭恐惧的；agoraphobic 是广场恐惧的|dental=dental means of teeth, not afraid=dental 是牙齿的;sedate=to sedate is to calm, not to fear=sedate 是使镇静;sedation=sedation is calming with drugs, not a fear=sedation 是镇静;plaque=plaque is a layer on teeth, not a fear=plaque 是牙菌斑|feel claustrophobic · suffer from claustrophobia|*claustro-* means closed, *-phobic* afraid|*claustro-* 表示封闭，*-phobic* 表示恐惧
    `,
  },
});

/** topics are the word topics of sickness and care. */
export const topics: readonly TopicDef[] = [illnessAndTreatment, restAndRevival].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [illnessAndTreatment, restAndRevival].map((v) => v.batch);
