// C1 words of treatment and care: the people, places and tools of medical care, and the words of
// treating an illness (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const care = vocabularyTopic({
  id: "c1-words-treatment-and-care-1",
  title: t("Treatment and care, 1", "治疗与护理（一）"),
  summary: t(
    "The people, places and tools of care: a pediatrician, a midwife, an optician, physiotherapy, outpatients and inpatients, a stethoscope, a thermometer, a syringe and a stretcher.",
    "医护的人员、场所和工具：儿科医生、助产士、验光师、物理治疗、门诊病人和住院病人、听诊器、体温计、注射器和担架。",
  ),
  intro: t(
    "Many people care for us when we are ill. A **pediatrician** is a doctor for children, a **midwife** helps women give birth, and an **optician** tests eyes and makes glasses. **Physiotherapy** treats injuries with exercise and massage. An **outpatient** visits the hospital and goes home the same day; an **inpatient** stays in a bed there. A doctor listens to your chest with a **stethoscope** and takes your temperature with a **thermometer**. A nurse gives an injection with a **syringe**, and an injured person is carried on a **stretcher**.",
    "生病时，许多人照料我们。**pediatrician**（儿科医生）给孩子看病，**midwife**（助产士）帮助产妇分娩，**optician**（验光师）检查视力、配眼镜。**physiotherapy**（物理治疗）用锻炼和按摩治疗损伤。**outpatient**（门诊病人）当天看完病回家；**inpatient**（住院病人）留在医院的病床上。医生用 **stethoscope**（听诊器）听你的胸部，用 **thermometer**（体温计）量体温。护士用 **syringe**（注射器）打针，受伤的人被放在 **stretcher**（担架）上抬走。",
  ),
  prerequisites: ["c1-words-illness-2", "b2-words-health-systems"],
  words: [
    word(
      "pediatrician pediatricians",
      "a doctor who treats children",
      "儿科医生",
      "The baby's {pediatrician} checks her weight every month.|midwife optician | A {pediatrician} knows which medicines are safe for young children.|stretcher thermometer | When my little sister had a fever, we took her to the {pediatrician}.|stethoscope syringe",
      "physician midwife",
    ),
    word(
      "midwife midwives",
      "a person trained to help women give birth",
      "助产士；接生员",
      "The {midwife} helped the mother give birth to twins.|optician pediatrician | My aunt trained as a {midwife} and has delivered hundreds of babies.|thermometer stretcher | In the village, a {midwife} visits new mothers at home.|stethoscope syringe",
      "nurse pediatrician",
    ),
    word(
      "optician opticians",
      "a person who tests eyes and makes or sells glasses",
      "验光师；眼镜商",
      "The {optician} tested my eyes and said I need glasses.|midwife pediatrician | You can buy contact lenses at the {optician}.|stretcher stethoscope | Visit the {optician} every two years to check your eyesight.|midwife syringe",
      "dentist pediatrician",
    ),
    word(
      "physiotherapy physiotherapist physiotherapists",
      "treating injuries with exercise, massage and movement instead of drugs",
      "物理治疗；理疗",
      "After breaking his leg, he needed months of {physiotherapy} to walk well again.|stethoscope thermometer | A {physiotherapist} showed her exercises to strengthen her knee.|stretcher syringe | {Physiotherapy} uses exercise and massage, not medicine.|Midwife Optician",
      "therapy surgery",
    ),
    word(
      "outpatient outpatients",
      "a person who visits a hospital for treatment and goes home the same day",
      "门诊病人",
      "As an {outpatient}, she had the test in the morning and was home by lunch.|inpatient optician | The {outpatient} clinic is on the ground floor.|inpatient syringe | {Outpatients} don't need a bed for the night.|Inpatients Midwives",
      "inpatient visitor",
    ),
    word(
      "inpatient inpatients",
      "a person who stays in hospital for treatment",
      "住院病人",
      "After the operation, he was an {inpatient} for a week.|outpatient optician | {Inpatients} sleep in hospital beds on the wards.|Outpatients Opticians | Visitors may see {inpatients} between two and six.|outpatients opticians",
      "outpatient resident",
    ),
    word(
      "stethoscope stethoscopes",
      "an instrument a doctor uses to listen to your heart and breathing",
      "听诊器",
      "The doctor put the cold {stethoscope} on my chest and listened.|thermometer syringe | Through the {stethoscope}, she could hear the baby's heartbeat.|thermometer stretcher | Doctors often wear a {stethoscope} round their neck.|syringe thermometer",
      "thermometer microscope",
    ),
    word(
      "thermometer thermometers",
      "an instrument that measures temperature",
      "体温计；温度计",
      "The nurse put a {thermometer} under my tongue to take my temperature.|stethoscope syringe | The {thermometer} outside shows it's below zero.|stethoscope stretcher | My temperature was 39 degrees on the {thermometer}.|stethoscope stretcher",
      "stethoscope barometer",
    ),
    word(
      "syringe syringes",
      "a tube with a needle, used to give injections or take blood",
      "注射器",
      "The nurse filled the {syringe} with the vaccine.|stethoscope thermometer | Every used {syringe} goes into a special box so no one is hurt by the needle.|stretcher stethoscope | She measured the medicine with a {syringe} without a needle and gave it to the baby by mouth.|stretcher stethoscope",
      "needle thermometer",
    ),
    word(
      "stretcher stretchers",
      "a frame covered with cloth, used to carry an injured or ill person lying down",
      "担架",
      "The injured player was carried off the field on a {stretcher}.|syringe thermometer | Two paramedics lifted the {stretcher} into the ambulance.|stethoscope syringe | He couldn't walk, so they brought a {stretcher}.|thermometer syringe",
      "wheelchair crutch",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *pediatrician* treats children, a *midwife* helps at births, an *optician* tests eyes, and *physiotherapy* uses exercise and massage.",
        "*pediatrician* 给孩子看病，*midwife* 帮助分娩，*optician* 检查视力，*physiotherapy* 用锻炼和按摩治疗。",
      ),
      meaning: t(
        "An *outpatient* goes home the same day; an *inpatient* stays. A *stethoscope* listens, a *thermometer* measures heat, a *syringe* injects, and a *stretcher* carries.",
        "*outpatient* 当天回家；*inpatient* 住院。*stethoscope* 用来听，*thermometer* 量温度，*syringe* 打针，*stretcher* 抬人。",
      ),
      spell: t(
        "*Pediatrician* is spelled *paediatrician* in British English; *midwife* becomes *midwives*; *stethoscope* is STETH · uh · skohp.",
        "*pediatrician* 英式拼作 *paediatrician*；*midwife* 复数 *midwives*；*stethoscope* 读 STETH · uh · skohp。",
      ),
    },
    notes: `
      pediatrician|a baby's weight;safe medicines for children;a sister's fever|a pediatrician is a doctor for children; a physician is any doctor|pediatrician 是儿科医生；physician 是内科医生|midwife=a midwife helps at birth, not with monthly checks of a baby's weight=midwife 是助产士;optician=an optician tests eyes, not a baby's weight=optician 是验光师;stretcher=a stretcher is a frame, and can't know about medicines=stretcher 是担架;thermometer=a thermometer is an instrument, and can't know anything=thermometer 是体温计;stethoscope=you take a child to a doctor, not to a listening tube=stethoscope 是听诊器;syringe=you don't take a sick child to a needle=syringe 是注射器|see a pediatrician · a children's pediatrician|*pedi-* means child; British *paediatrician*|*pedi-* 意为儿童；英式拼作 *paediatrician*
      midwife|twins born;hundreds of babies;new mothers at home|a midwife helps at births; a nurse cares for all patients|midwife 是助产士；nurse 是护士|optician=an optician makes glasses, not delivers babies=optician 是验光师;pediatrician=a pediatrician treats children after birth, and the job here is the birth itself=pediatrician 是儿科医生;thermometer=*trained as a thermometer* isn't English=thermometer 是体温计;stretcher=*trained as a stretcher* puts a person as a frame=stretcher 是担架;stethoscope=a listening tube can't visit new mothers=stethoscope 是听诊器;syringe=a syringe is an object and can't visit anyone=syringe 是注射器|a trained midwife · deliver babies|plural *midwives*|复数 *midwives*
      optician|testing eyes for glasses;contact lenses;checking eyesight|an optician tests eyes and sells glasses; an oculist or eye doctor treats eye disease|optician 是验光师；eye doctor 是眼科医生|midwife=a midwife delivers babies, not tests eyes=midwife 是助产士;pediatrician=a pediatrician doesn't sell lenses or test eyes for glasses=pediatrician 是儿科医生;stretcher=you can't buy lenses at a stretcher=stretcher 是担架;stethoscope=you can't buy lenses at a listening tube=stethoscope 是听诊器;syringe=you don't visit a needle to check eyesight=syringe 是注射器|the optician's · an eye test at the optician|*optic* means of the eye|*optic* 意为视觉的
      physiotherapy|walking again after a broken leg;exercises for a knee;exercise and massage|physiotherapy treats with movement; surgery treats by cutting|physiotherapy 是物理治疗；surgery 是手术|stethoscope=*months of stethoscope* isn't a treatment=stethoscope 是听诊器;thermometer=*months of thermometer* isn't English=thermometer 是体温计;stretcher=*a stretcher showed her exercises* gives a frame a teacher's job=stretcher 是担架;syringe=*a syringe showed her exercises* isn't possible=syringe 是注射器;Midwife=a midwife delivers babies and doesn't use massage to treat injuries=midwife 是助产士;Optician=an optician tests eyes, not uses exercise to treat=optician 是验光师|have physiotherapy · a physiotherapist|American English often says *physical therapy*|美式英语常说 *physical therapy*
      outpatient|home by lunch;a clinic on the ground floor;no bed for the night|an outpatient goes home the same day; an inpatient stays in hospital|outpatient 是门诊病人；inpatient 是住院病人|inpatient=an inpatient stays overnight, not home by lunch=inpatient 是住院病人;optician=*as an optician* makes her the eye tester, not the patient=optician 是验光师;syringe=*the syringe clinic* isn't a part of a hospital=syringe 是注射器;Inpatients=inpatients do need a bed for the night=inpatient 是住院病人;Midwives=midwives work in hospital and aren't patients who need beds=midwife 是助产士|an outpatient clinic · treated as an outpatient|*out-* + *patient*: treated outside a ward|*out-* 加 *patient*
      inpatient|a week after an operation;hospital beds;visitors between two and six|an inpatient stays in hospital; an outpatient goes home the same day|inpatient 是住院病人；outpatient 是门诊病人|outpatient=an outpatient doesn't stay a week=outpatient 是门诊病人;optician=having an operation doesn't make you an optician=optician 是验光师;Outpatients=outpatients don't sleep in hospital beds=outpatient 是门诊病人;Opticians=opticians don't sleep on the wards=optician 是验光师;outpatients=outpatients go home, so there are no visiting hours for them=outpatient 是门诊病人;opticians=visitors come to see patients, not opticians=optician 是验光师|an inpatient ward · admitted as an inpatient|*in-* + *patient*: treated inside a ward|*in-* 加 *patient*
      stethoscope|cold on the chest;a baby's heartbeat;round the neck|a stethoscope listens to the body; a thermometer measures temperature|stethoscope 是听诊器；thermometer 是体温计|thermometer=a thermometer measures heat, and you can't listen through it=thermometer 是体温计;syringe=a syringe injects, it doesn't listen=syringe 是注射器;stretcher=you can't hear a heartbeat through a stretcher=stretcher 是担架|listen with a stethoscope · a doctor's stethoscope|*stetho-* means chest|*stetho-* 意为胸
      thermometer|under the tongue;below zero outside;39 degrees|a thermometer measures temperature; a barometer measures air pressure|thermometer 是体温计、温度计；barometer 是气压计|stethoscope=a stethoscope doesn't go under the tongue or show degrees=stethoscope 是听诊器;syringe=a syringe doesn't take temperatures=syringe 是注射器;stretcher=a stretcher outside can't show that it's below zero=stretcher 是担架|take a temperature with a thermometer · the thermometer reads|*thermo-* means heat, *-meter* means measure|*thermo-* 意为热，*-meter* 意为测量
      syringe|filling with vaccine;a special box for needles;medicine by mouth|a syringe is the whole tube; a needle is the sharp part|syringe 是注射器；needle 是针头|stethoscope=a stethoscope can't be filled with vaccine=stethoscope 是听诊器;thermometer=a thermometer isn't filled with vaccine=thermometer 是体温计;stretcher=a stretcher has no needle to hurt anyone=stretcher 是担架|fill a syringe · a used syringe|*syringe* is suh · RINJ|*syringe* 读 suh · RINJ
      stretcher|off the field;into the ambulance;someone who can't walk|a stretcher carries a person lying down; a wheelchair carries a person sitting|stretcher 是担架；wheelchair 是轮椅|syringe=a player can't be carried on a syringe=syringe 是注射器;thermometer=no one is carried on a thermometer=thermometer 是体温计;stethoscope=two paramedics don't lift a stethoscope into an ambulance=stethoscope 是听诊器|on a stretcher · carried on a stretcher|*stretch* + *-er*: cloth stretched on a frame|*stretch* 加 *-er*
    `,
  },
});

const treating = vocabularyTopic({
  id: "c1-words-treatment-and-care-2",
  title: t("Treatment and care, 2", "治疗与护理（二）"),
  summary: t(
    "Treating an illness: prescribe, immunize, sterilize and recuperate; a painkiller, an ointment, an antidote and a stitch; curable and medicinal.",
    "治疗疾病：开药、免疫、消毒和康复；止痛药、药膏、解药和缝针；可治愈的和药用的。",
  ),
  intro: t(
    "A doctor may **prescribe** a medicine, or **immunize** you against a disease. A **painkiller** dulls the pain, and an **ointment** is rubbed onto the skin. Nurses **sterilize** tools so no germs are left on them. A deep cut may need a **stitch** or two. Some plants are **medicinal**: they help to heal. An **antidote** stops a poison working. Most infections are **curable**, and after an illness you need time to **recuperate**.",
    "医生可能 **prescribe**（开）药，或为你 **immunize**（免疫接种）。**painkiller**（止痛药）减轻疼痛，**ointment**（药膏）涂在皮肤上。护士 **sterilize**（消毒）器械，不留细菌。深的伤口可能要缝一两 **stitch**（针）。有些植物是 **medicinal**（药用的）：能帮助治病。**antidote**（解药）能使毒性失效。大多数感染是 **curable**（可治愈的），病后需要时间 **recuperate**（康复）。",
  ),
  prerequisites: ["c1-words-treatment-and-care-1"],
  words: [
    word(
      "prescribe prescribes prescribed prescribing",
      "to say officially what medicine or treatment someone should have",
      "开（药）；规定",
      "The doctor {prescribed} a cream for my rash.|sterilized recuperated | Only a doctor can {prescribe} these pills.|sterilize recuperate | The rules {prescribe} how long a lesson may last.|sterilize immunize",
      "describe recommend",
    ),
    word(
      "immunize immunizes immunized immunizing",
      "to protect someone against a disease, usually with a vaccine",
      "使免疫；给……接种疫苗",
      "All children in the school were {immunized} against measles.|prescribed recuperated | Nurses {immunize} babies against several diseases in their first year.|prescribe recuperate | Being {immunized} protects you and the people around you.|sterilized prescribed",
      "vaccinate infect",
    ),
    word(
      "sterilize sterilizes sterilized sterilizing",
      "to make something completely free of germs, often by heating it",
      "消毒；杀菌",
      "Nurses {sterilize} the instruments before every operation.|prescribe recuperate | Boil the baby's bottles to {sterilize} them.|prescribe recuperate | The needle was {sterilized} so it couldn't spread infection.|prescribed recuperated",
      "disinfect clean",
    ),
    word(
      "recuperate recuperates recuperated recuperating",
      "to get well again after an illness or injury",
      "康复；恢复",
      "After the operation, she went to her grandmother's to {recuperate}.|sterilize prescribe | He is still {recuperating} from the flu, so he's not at school.|sterilizing prescribing | Give your body time to {recuperate} after a long illness.|sterilize prescribe",
      "recover convalesce",
    ),
    word(
      "painkiller painkillers",
      "a medicine that makes pain less",
      "止痛药",
      "She took a {painkiller} for her toothache.|stitch antidote | Never take more {painkillers} than the label says.|stitches antidotes | The {painkiller} wore off and her knee began to hurt again.|stitch ointment",
      "antidote antibiotic",
    ),
    word(
      "ointment ointments",
      "a smooth, oily cream rubbed on the skin to heal it",
      "药膏；软膏",
      "Rub this {ointment} on the burn twice a day.|antidote stitch | The {ointment} soothed her sunburned skin.|stitch painkiller | Keep a tube of {ointment} in the first-aid box for cuts.|stitch antidote",
      "lotion bandage",
    ),
    word(
      "antidote antidotes",
      "a medicine that stops a poison working; something that cures a bad situation",
      "解药；矫正方法",
      "The hospital gave him the {antidote} to the snake's poison.|ointment painkiller | Laughter is a good {antidote} to stress.|stitch painkiller | There is no {antidote} for some poisons, so keep them away from children.|stitch painkiller",
      "remedy painkiller",
    ),
    word(
      "stitch stitches stitched stitching",
      "one of the loops of thread a doctor uses to close a wound; to close a wound with thread",
      "（缝合伤口的）针；缝",
      "The cut on his chin needed five {stitches}.|painkillers ointments | The doctor {stitched} the wound neatly.|recuperated prescribed | The {stitches} will be taken out in a week.|painkillers antidotes",
      "bandage plaster",
    ),
    word(
      "curable",
      "able to be cured",
      "可治愈的",
      "Most childhood infections are now {curable}.|medicinal sterile | Caught early, this illness is easily {curable}.|medicinal painless | Doctors work to make every disease {curable} one day.|medicinal painful",
      "incurable treatable",
    ),
    word(
      "medicinal",
      "used to treat illness; having the power to heal",
      "药用的；有疗效的",
      "Ginger has {medicinal} uses: it can settle an upset stomach.|curable sterile | The garden grows {medicinal} herbs for teas.|curable painless | This plant is known for its {medicinal} properties.|curable painful",
      "medical herbal",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Doctors *prescribe* medicine and *immunize* against disease; nurses *sterilize* tools; patients *recuperate* after illness.",
        "医生 *prescribe* 药并 *immunize* 预防疾病；护士 *sterilize* 器械；病人病后 *recuperate*。",
      ),
      meaning: t(
        "A *painkiller* dulls pain, an *ointment* goes on the skin, an *antidote* stops poison, and a *stitch* closes a wound. *Curable* means it can be cured; *medicinal* means it helps to heal.",
        "*painkiller* 止痛，*ointment* 涂在皮肤上，*antidote* 解毒，*stitch* 缝合伤口。*curable* 可治愈；*medicinal* 有疗效。",
      ),
      spell: t(
        "*Prescribe* is not *describe*; *sterilize* is *sterilise* in British English; *medicinal* has three i's.",
        "*prescribe* 不同于 *describe*；*sterilize* 英式拼作 *sterilise*；*medicinal* 有三个 i。",
      ),
    },
    notes: `
      prescribe|a cream for a rash;only a doctor;rules on a lesson|prescribe is to order a medicine officially; describe is to say what something is like|prescribe 是开药、规定；describe 是描述|sterilized=sterilizing a cream for a rash makes it germ-free, not orders it=sterilize 是消毒;recuperated=*recuperated a cream* isn't English, since recuperate takes no object=recuperate 是康复;sterilize=anyone can sterilize pills, but only a doctor orders them=sterilize 是消毒;recuperate=pills don't recuperate=recuperate 是康复;immunize=rules don't protect a lesson against disease=immunize 是免疫|prescribe medicine · prescribe a treatment|*pre-* + *scribe*: to write before|*pre-* 加 *scribe*，意为先写下
      immunize|children against measles;babies in their first year;protecting people around you|immunize is to make someone safe from a disease; vaccinate is to give a vaccine|immunize 是使免疫；vaccinate 是接种疫苗|prescribed=*prescribed against measles* isn't English=prescribe 是开药;recuperated=children don't recuperate against measles=recuperate 是康复;prescribe=nurses don't prescribe babies=prescribe 是开药;recuperate=*recuperate babies* isn't English, since recuperate takes no object=recuperate 是康复;sterilized=a germ-free person isn't thereby protected from disease=sterilize 是消毒|immunize against · fully immunized|British *immunise*; *immune* gives *immunize*|英式拼作 *immunise*
      sterilize|instruments before an operation;boiling bottles;a needle and infection|sterilize kills every germ; clean removes dirt|sterilize 是消毒；clean 是清洁|prescribe=nurses don't prescribe instruments=prescribe 是开药;recuperate=instruments don't recuperate=recuperate 是康复;prescribed=*the needle was prescribed* misses that it was made germ-free=prescribe 是开药;recuperated=a needle doesn't get well=recuperate 是康复|sterilize equipment · sterilized water|British *sterilise*|英式拼作 *sterilise*
      recuperate|a grandmother's house after an operation;still off school;time after a long illness|recuperate is to get well slowly; convalesce is to rest while getting well|recuperate 是康复；convalesce 是休养|sterilize=she doesn't go to her grandmother's to kill germs=sterilize 是消毒;prescribe=a patient doesn't prescribe=prescribe 是开药;sterilizing=*still sterilizing from the flu* isn't English=sterilize 是消毒;prescribing=doctors prescribe, while patients get better=prescribe 是开药|recuperate from · time to recuperate|*recuperate* is ri · KOO · puh · rayt|*recuperate* 读 ri · KOO · puh · rayt
      painkiller|a toothache;more than the label says;wearing off|a painkiller makes pain less; an antibiotic kills germs|painkiller 是止痛药；antibiotic 是抗生素|stitch=you don't take a stitch for a toothache=stitch 是缝针;antidote=a toothache isn't a poison=antidote 是解药;stitches=labels don't say how many stitches to take=stitch 是缝针;antidotes=*more antidotes than the label says* doesn't match taking pills for pain=antidote 是解药;ointment=an ointment on the skin doesn't wear off into knee pain=ointment 是药膏|take a painkiller · a mild painkiller|*pain* + *killer*|*pain* 加 *killer*
      ointment|rubbed on a burn;sunburned skin;the first-aid box|an ointment is thick and oily; a lotion is thinner|ointment 是药膏；lotion 是乳液|antidote=you don't rub an antidote on a burn=antidote 是解药;stitch=you don't rub a stitch on a burn=stitch 是缝针;painkiller=a pill doesn't soothe skin from outside=painkiller 是止痛药|rub on ointment · a tube of ointment|*ointment* comes from *anoint*, to rub with oil|*ointment* 源于 *anoint*
      antidote|a snake's poison;laughter and stress;poisons and children|an antidote stops a poison; a remedy cures an illness|antidote 是解药；remedy 是疗法|ointment=you don't rub an ointment against snake poison inside the body=ointment 是药膏;stitch=laughter isn't a stitch for stress=stitch 是缝针;painkiller=*a good painkiller to stress* isn't English=painkiller 是止痛药|an antidote to · the only antidote|*anti-* + *dote*: given against|*anti-* 加 *dote*，意为对抗而给的
      stitch|a cut on a chin;neatly closed;taken out in a week|a stitch closes a wound with thread; a plaster covers it|stitch 是缝针；plaster 是创可贴|painkillers=a cut doesn't need five pills=painkiller 是止痛药;ointments=*five ointments* doesn't close a cut=ointment 是药膏;recuperated=*recuperated the wound* isn't English, since recuperate takes no object=recuperate 是康复;prescribed=*prescribed the wound* isn't English=prescribe 是开药;antidotes=antidotes aren't taken out of a wound=antidote 是解药|need stitches · have your stitches out|*stitch* is also a sewing word|*stitch* 也是缝纫用语
      curable|childhood infections now;caught early;every disease one day|curable means can be cured; treatable means can be helped|curable 是可治愈的；treatable 是可治疗的|medicinal=an infection isn't medicinal=medicinal 是药用的;sterile=sterile means free of germs, the opposite of an infection=sterile 是无菌的;painless=*easily painless* isn't English=painless 是无痛的;painful=doctors don't work to make diseases painful=painful 是疼痛的|easily curable · a curable disease|*cure* + *-able*|*cure* 加 *-able*
      medicinal|ginger for the stomach;herbs for teas;a plant's properties|medicinal means used to heal; medical means about medicine|medicinal 是药用的；medical 是医学的|curable=ginger has no *curable* uses: an illness is curable, not a use=curable 是可治愈的;sterile=*sterile uses* isn't English=sterile 是无菌的;painless=herbs aren't painless=painless 是无痛的;painful=a plant known for healing isn't painful=painful 是疼痛的|medicinal herbs · medicinal properties|*medicinal* is muh · DIS · uh · nul|*medicinal* 读 muh · DIS · uh · nul
    `,
  },
});

/** topics are the word topics of treatment and care. */
export const topics: readonly TopicDef[] = [care, treating].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [care, treating].map((v) => v.batch);
