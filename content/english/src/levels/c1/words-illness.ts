// C1 words of illness: common diseases by name, and the words that describe being ill
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const diseases = vocabularyTopic({
  id: "c1-words-illness-1",
  title: t("Illness, 1", "疾病（一）"),
  summary: t(
    "Diseases by name and how we prevent them: influenza, pneumonia, tuberculosis, malaria, polio, measles, asthma, diabetes, hepatitis and vaccination.",
    "疾病的名称和预防：流感、肺炎、结核病、疟疾、脊髓灰质炎、麻疹、哮喘、糖尿病、肝炎和疫苗接种。",
  ),
  intro: t(
    "Many diseases have names worth knowing. **Influenza**, or flu, spreads in winter. **Pneumonia** and **tuberculosis** attack the lungs. **Malaria** is spread by mosquitoes, and **hepatitis** harms the liver. **Polio** and **measles** were once common among children, until **vaccination** made them rare. People with **asthma** find it hard to breathe at times, and people with **diabetes** must watch the sugar in their blood.",
    "许多疾病的名称值得了解。**influenza**（流感）在冬天传播。**pneumonia**（肺炎）和 **tuberculosis**（结核病）侵害肺部。**malaria**（疟疾）由蚊子传播，**hepatitis**（肝炎）损害肝脏。**polio**（脊髓灰质炎）和 **measles**（麻疹）曾在儿童中很常见，直到 **vaccination**（疫苗接种）让它们变得罕见。患 **asthma**（哮喘）的人有时呼吸困难，患 **diabetes**（糖尿病）的人要注意血糖。",
  ),
  prerequisites: ["c1-words-the-body-2", "b2-words-medicine"],
  words: [
    word(
      "influenza",
      "flu: an infectious illness with fever, aches and a cough",
      "流行性感冒",
      "{Influenza}, or flu, spreads quickly in winter.|Malaria Asthma | Older people get a yearly injection against {influenza}.|asthma diabetes | {Influenza} causes fever, aches and a cough for about a week.|Diabetes Asthma",
      "pneumonia malaria",
    ),
    word(
      "pneumonia",
      "a serious infection that fills the lungs with fluid",
      "肺炎",
      "{Pneumonia} is an infection that fills the lungs with fluid.|Malaria Hepatitis | After the flu, he caught {pneumonia} and had trouble breathing.|diabetes hepatitis | Doctors listen to the chest to check for {pneumonia}.|hepatitis diabetes",
      "influenza tuberculosis",
    ),
    word(
      "tuberculosis",
      "TB: a serious infectious disease, usually of the lungs, spread by coughing",
      "结核病；肺结核",
      "{Tuberculosis}, or TB, is a lung disease spread by coughing.|Diabetes Malaria | Before antibiotics, {tuberculosis} was a common and feared disease.|diabetes measles | A skin test can show whether someone has been exposed to {tuberculosis}.|asthma diabetes",
      "pneumonia influenza",
    ),
    word(
      "malaria",
      "a disease with fever and shivering, spread by the bite of some mosquitoes",
      "疟疾",
      "{Malaria} is spread by the bite of a mosquito.|Asthma Diabetes | Travelers to some hot countries take pills against {malaria}.|asthma measles | Nets over beds protect children from {malaria}.|diabetes asthma",
      "measles influenza",
    ),
    word(
      "polio",
      "an infectious disease that can stop people from moving their muscles, now prevented by a vaccine",
      "脊髓灰质炎；小儿麻痹症",
      "{Polio} can leave people unable to walk, but a vaccine now prevents it.|Asthma Diabetes | Thanks to vaccines, {polio} has almost disappeared from the world.|asthma diabetes | Children are given drops by mouth to protect them against {polio}.|asthma diabetes",
      "measles malaria",
    ),
    word(
      "measles",
      "an infectious illness that causes fever and red spots on the skin",
      "麻疹",
      "{Measles} causes a red rash of spots all over the body.|Asthma Diabetes | My little brother caught {measles} at school.|diabetes asthma | Children are vaccinated against {measles} at about one year old.|asthma diabetes",
      "malaria influenza",
    ),
    word(
      "asthma",
      "an illness that makes it hard to breathe at times",
      "哮喘",
      "People with {asthma} carry an inhaler to help them breathe.|malaria hepatitis | Cold air and dust can bring on an {asthma} attack.|influenza hepatitis | Her {asthma} gets worse in spring, when there is pollen in the air.|malaria hepatitis",
      "allergy pneumonia",
    ),
    word(
      "diabetes",
      "an illness in which the body cannot control the amount of sugar in the blood",
      "糖尿病",
      "People with {diabetes} must watch the sugar in their blood.|malaria asthma | Too much sugar and too little exercise raise the risk of {diabetes}.|malaria polio | Insulin helps people with {diabetes} control their blood sugar.|asthma measles",
      "hepatitis asthma",
    ),
    word(
      "hepatitis",
      "a disease of the liver, often caused by a virus",
      "肝炎",
      "{Hepatitis} is a disease of the liver.|Asthma Polio | Doctors tested his liver for {hepatitis}.|asthma measles | Some kinds of {hepatitis} spread through dirty water.|asthma diabetes",
      "diabetes pneumonia",
    ),
    word(
      "vaccination vaccinations",
      "giving someone a vaccine to protect them against a disease",
      "疫苗接种",
      "{Vaccination} protects children from many diseases.|Influenza Pneumonia | Bring your {vaccination} card, which lists every injection you've had.|asthma diabetes | The school offers free flu {vaccination} every autumn.|asthma diabetes",
      "medication infection",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Influenza* is flu; *pneumonia* and *tuberculosis* attack the lungs; *malaria* comes from mosquitoes; *hepatitis* harms the liver.",
        "*influenza* 是流感；*pneumonia* 和 *tuberculosis* 侵害肺部；*malaria* 由蚊子传播；*hepatitis* 损害肝脏。",
      ),
      meaning: t(
        "*Polio* and *measles* were common in children until *vaccination*; *asthma* makes breathing hard; *diabetes* is about blood sugar.",
        "*polio* 和 *measles* 曾在儿童中常见，直到有了 *vaccination*；*asthma* 使呼吸困难；*diabetes* 与血糖有关。",
      ),
      spell: t(
        "*Pneumonia* begins with a silent p; *asthma* has a silent th: AZ · muh; *measles* takes a singular verb.",
        "*pneumonia* 的 p 不发音；*asthma* 的 th 不发音，读 AZ · muh；*measles* 用单数动词。",
      ),
    },
    notes: `
      influenza|winter;a yearly injection;fever, aches and a cough|influenza is flu; a cold is a milder illness of the nose and throat|influenza 是流感；cold 是普通感冒|Malaria=malaria comes from mosquitoes in hot places, not in winter=malaria 是疟疾;Asthma=asthma doesn't spread from person to person=asthma 是哮喘;asthma=asthma isn't prevented by a yearly injection=asthma 是哮喘;diabetes=there is no injection against getting diabetes=diabetes 是糖尿病;Diabetes=diabetes doesn't last only a week=diabetes 是糖尿病|a flu injection · catch influenza|*flu* is short for *influenza*|*flu* 是 *influenza* 的简称
      pneumonia|lungs filled with fluid;trouble breathing after flu;listening to the chest|pneumonia is an infection of the lungs; influenza is flu|pneumonia 是肺炎；influenza 是流感|Malaria=malaria doesn't fill the lungs with fluid=malaria 是疟疾;Hepatitis/hepatitis=hepatitis is in the liver, not the lungs or chest=hepatitis 是肝炎;diabetes=diabetes doesn't cause trouble breathing after flu=diabetes 是糖尿病|catch pneumonia · a case of pneumonia|*pneumonia* begins with a silent p: noo · MOH · nyuh|*pneumonia* 的 p 不发音
      tuberculosis|TB and coughing;before antibiotics;a skin test|tuberculosis is a lung infection; pneumonia is another lung infection|tuberculosis 是结核病；pneumonia 是肺炎|Diabetes/diabetes=diabetes isn't spread by coughing or cured by antibiotics=diabetes 是糖尿病;Malaria=malaria comes from mosquitoes, not coughing=malaria 是疟疾;measles=measles is fought with vaccines, not antibiotics=measles 是麻疹;asthma=a skin test for being exposed doesn't apply to asthma, which doesn't spread=asthma 是哮喘|TB · tuberculosis of the lungs|*tuberculosis* is often shortened to *TB*|常缩写为 *TB*
      malaria|a mosquito bite;pills in hot countries;nets over beds|malaria is spread by mosquitoes; measles is spread from person to person|malaria 是疟疾；measles 是麻疹|Asthma/asthma=asthma isn't spread by bites or prevented with pills for travelers=asthma 是哮喘;Diabetes/diabetes=diabetes isn't spread by mosquitoes, and nets don't prevent it=diabetes 是糖尿病;measles=measles is prevented by a vaccine, not travel pills=measles 是麻疹|catch malaria · malaria nets|*malaria* comes from Italian *mal aria*, bad air|*malaria* 源于意大利语，意为坏空气
      polio|unable to walk;almost gone from the world;drops by mouth|polio can stop muscles working; paralysis is not being able to move|polio 是脊髓灰质炎；paralysis 是瘫痪|Asthma/asthma=asthma doesn't stop people walking, and drops by mouth don't prevent it=asthma 是哮喘;Diabetes/diabetes=diabetes hasn't disappeared, and no drops prevent it=diabetes 是糖尿病|polio vaccine · free of polio|*polio* is short for *poliomyelitis*|*polio* 是 *poliomyelitis* 的简称
      measles|red spots;caught at school;a vaccine at one|measles causes red spots and fever; malaria comes from mosquitoes|measles 是麻疹；malaria 是疟疾|Asthma/asthma=asthma doesn't cause red spots, can't be caught and isn't vaccinated against=asthma 是哮喘;Diabetes/diabetes=diabetes can't be caught at school or prevented by a vaccine=diabetes 是糖尿病|catch measles · measles vaccine|*measles* takes a singular verb: *measles is*|*measles* 用单数动词
      asthma|an inhaler;cold air and dust;pollen in spring|asthma makes breathing hard at times; an allergy is a bad reaction to something|asthma 是哮喘；allergy 是过敏|malaria=malaria isn't helped by an inhaler or worse in spring pollen=malaria 是疟疾;hepatitis=hepatitis is in the liver, not the breathing=hepatitis 是肝炎;influenza=*an influenza attack* isn't the phrase=influenza 是流感|an asthma attack · suffer from asthma|*asthma* is AZ · muh|*asthma* 读 AZ · muh
      diabetes|sugar in the blood;too much sugar;insulin|diabetes is about blood sugar; hepatitis is about the liver|diabetes 是糖尿病；hepatitis 是肝炎|malaria=malaria isn't about blood sugar or helped by insulin=malaria 是疟疾;asthma=asthma isn't about sugar=asthma 是哮喘;polio=too much sugar doesn't cause polio=polio 是脊髓灰质炎;measles=insulin doesn't treat measles=measles 是麻疹|type 2 diabetes · have diabetes|*diabetes* is dy · uh · BEE · teez|*diabetes* 读 dy · uh · BEE · teez
      hepatitis|the liver;a liver test;dirty water|hepatitis is a disease of the liver; diabetes is about blood sugar|hepatitis 是肝炎；diabetes 是糖尿病|Asthma/asthma=asthma isn't a liver disease and doesn't spread through water=asthma 是哮喘;Polio=polio harms the nerves, not the liver=polio 是脊髓灰质炎;measles=a liver test doesn't show measles=measles 是麻疹;diabetes=diabetes doesn't spread through dirty water=diabetes 是糖尿病|hepatitis B · a liver disease|*hepat-* means liver, *-itis* means swelling|*hepat-* 意为肝，*-itis* 意为炎症
      vaccination|protecting children;a card of injections;free every autumn|vaccination gives a vaccine to prevent disease; medication treats illness|vaccination 是疫苗接种；medication 是药物治疗|Influenza=flu doesn't protect children from diseases=influenza 是流感;Pneumonia=pneumonia is a disease, not protection=pneumonia 是肺炎;asthma=*your asthma card listing injections* isn't the meaning=asthma 是哮喘;diabetes=*free flu diabetes* isn't English=diabetes 是糖尿病|a vaccination card · free vaccination|*vaccine* gives *vaccinate* and *vaccination*|*vaccine* 派生 *vaccination*
    `,
  },
});

const being = vocabularyTopic({
  id: "c1-words-illness-2",
  title: t("Illness, 2", "疾病（二）"),
  summary: t(
    "Describing illness: a syndrome, a disorder, paralysis and dizziness; infected, inflamed, allergic, incurable, susceptible and asymptomatic.",
    "描述疾病：综合征、失调、瘫痪和头晕；感染的、发炎的、过敏的、不治之症的、易受影响的和无症状的。",
  ),
  intro: t(
    "A **syndrome** is a group of signs that appear together, and a **disorder** is an illness that disturbs the normal working of the body. **Paralysis** is losing the power to move, and **dizziness** is feeling that everything spins. A cut can get **infected** by germs or **inflamed**, red and swollen. You may be **allergic** to peanuts or cats. An **incurable** illness cannot be cured, and someone **susceptible** to colds catches them easily. An **asymptomatic** person has an illness but shows no signs of it.",
    "**syndrome**（综合征）是同时出现的一组症状，**disorder**（失调、紊乱）是扰乱身体正常运作的疾病。**paralysis**（瘫痪）是失去运动能力，**dizziness**（头晕）是天旋地转的感觉。伤口可能被细菌 **infected**（感染），或 **inflamed**（发炎），红肿。你可能对花生或猫 **allergic**（过敏）。**incurable**（无法治愈的）疾病治不好，**susceptible**（易受影响的）人容易感冒。**asymptomatic**（无症状的）人生了病却没有症状。",
  ),
  prerequisites: ["c1-words-illness-1"],
  words: [
    word(
      "syndrome syndromes",
      "a group of signs or problems that appear together and show a particular condition",
      "综合征；综合症状",
      "Down {syndrome} is a condition people are born with.|paralysis dizziness | A {syndrome} is a group of signs that appear together.|paralysis dizziness | Feeling low after the holidays is jokingly called *post-holiday {syndrome}*.|paralysis dizziness",
      "disorder symptom",
    ),
    word(
      "disorder disorders",
      "an illness or condition that stops part of the body or mind working normally; a state of untidiness",
      "失调；紊乱；混乱",
      "She has a rare blood {disorder}.|dizziness paralysis | The room was in complete {disorder} after the party.|paralysis dizziness | Doctors treat each {disorder} of the nervous system differently.|dizziness paralysis",
      "syndrome disease",
    ),
    word(
      "paralysis",
      "the loss of the ability to move part or all of the body; being unable to act",
      "瘫痪；麻痹",
      "The accident caused {paralysis} in his legs: he could not move them.|dizziness disorder | Fear can cause a kind of {paralysis}: you can't decide anything.|dizziness syndrome | Some snake bites cause {paralysis} of the muscles.|dizziness syndrome",
      "polio dizziness",
    ),
    word(
      "dizziness",
      "the feeling that everything is spinning and you might fall",
      "头晕；眩晕",
      "Standing up too fast can cause {dizziness}.|paralysis disorder | After spinning round and round, she felt a moment of {dizziness}.|paralysis disorder | The medicine may cause {dizziness}, so don't ride a bike after taking it.|paralysis syndrome",
      "nausea paralysis",
    ),
    word(
      "infected infect infects infecting",
      "having germs in it that cause disease; to give a disease to someone",
      "感染的；感染",
      "Clean the cut so it doesn't get {infected}.|allergic incurable | The computer was {infected} by a virus.|inflamed allergic | An {infected} wound is red and painful.|incurable asymptomatic",
      "inflamed affected",
    ),
    word(
      "inflamed",
      "red, swollen, hot and painful because of illness or injury",
      "发炎的；红肿的",
      "His knee was red, hot and {inflamed} after the fall.|allergic susceptible | Too much screen time left her eyes dry and {inflamed}.|susceptible incurable | The {inflamed} throat made it hard to swallow.|incurable susceptible",
      "infected swollen",
    ),
    word(
      "allergic",
      "having a bad reaction to something such as a food or an animal",
      "过敏的",
      "I'm {allergic} to peanuts, so I can't eat this cake.|infected incurable | Some people are {allergic} to cats: they sneeze near them.|infected incurable | She had an {allergic} reaction to the bee sting.|incurable infected",
      "allergy susceptible",
    ),
    word(
      "incurable",
      "impossible to cure; unable to change a habit",
      "无法治愈的；不可救药的",
      "In the past, this illness was {incurable}, but now there is a treatment.|allergic inflamed | He's an {incurable} optimist: he always expects the best.|allergic infected | No illness should be called {incurable} until every treatment has been tried.|allergic inflamed",
      "curable fatal",
    ),
    word(
      "susceptible susceptibility",
      "easily affected or harmed by something",
      "易受影响的；易患病的",
      "Young children are more {susceptible} to colds.|incurable inflamed | Plants in wet soil are {susceptible} to disease.|allergic inflamed | Some people are easily influenced: they are {susceptible} to advertising.|incurable infected",
      "sensitive allergic",
    ),
    word(
      "asymptomatic",
      "having an illness but showing no signs of it",
      "无症状的",
      "Some people with the virus are {asymptomatic}: they feel fine.|inflamed allergic | {Asymptomatic} carriers can spread a disease without knowing it.|Inflamed Allergic | Because she was {asymptomatic}, she didn't know she was ill.|inflamed allergic",
      "symptomatic healthy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *syndrome* is a set of signs, a *disorder* an illness that upsets normal working, *paralysis* the loss of movement, and *dizziness* a spinning feeling.",
        "*syndrome* 是一组症状，*disorder* 是使正常运作紊乱的疾病，*paralysis* 是失去运动能力，*dizziness* 是眩晕感。",
      ),
      meaning: t(
        "*Infected* means with germs, *inflamed* means red and swollen, *allergic* means reacting badly, *incurable* means unable to be cured, *susceptible* means easily affected, and *asymptomatic* means without signs.",
        "*infected* 是感染的，*inflamed* 是红肿发炎的，*allergic* 是过敏的，*incurable* 是治不好的，*susceptible* 是易受影响的，*asymptomatic* 是无症状的。",
      ),
      spell: t(
        "*Paralysis* has a y; *susceptible* has double s and ends *-ible*; *asymptomatic* begins with *a-*, not.",
        "*paralysis* 含 y；*susceptible* 有两个 s，以 *-ible* 结尾；*asymptomatic* 以否定的 *a-* 开头。",
      ),
    },
    notes: `
      syndrome|a condition people are born with;signs that appear together;feeling low after the holidays|a syndrome is a set of signs that go together; a symptom is one sign|syndrome 是综合征；symptom 是症状|paralysis=*Down paralysis* isn't a name, and a group of signs isn't paralysis=paralysis 是瘫痪;dizziness=*Down dizziness* isn't a name, and a set of signs is more than a spinning feeling=dizziness 是头晕|a syndrome of · Down syndrome|*syndrome* is SIN · drohm|*syndrome* 读 SIN · drohm
      disorder|a rare blood condition;a room after a party;the nervous system|a disorder is an illness or a mess; a disease is often caused by germs|disorder 是失调、混乱；disease 是疾病|dizziness=*a rare blood dizziness* isn't English=dizziness 是头晕;paralysis=*a rare blood paralysis* isn't a condition of blood, and a room isn't in paralysis=paralysis 是瘫痪|a blood disorder · in disorder|*dis-* + *order*: out of order|*dis-* 加 *order*
      paralysis|legs that can't move;fear and no decision;snake bites|paralysis is losing the power to move; numbness is losing feeling|paralysis 是瘫痪；numbness 是麻木|dizziness=being dizzy doesn't stop your legs moving=dizziness 是头晕;disorder=*disorder in his legs: he could not move them* isn't the word for losing movement=disorder 是失调;syndrome=fear doesn't cause a syndrome of not deciding, and bites don't cause a syndrome of muscles=syndrome 是综合征|paralysis of · cause paralysis|*paralysis* is puh · RAL · uh · sis|*paralysis* 读 puh · RAL · uh · sis
      dizziness|standing up too fast;spinning round;a medicine and a bike|dizziness is a spinning feeling; nausea is feeling sick|dizziness 是头晕；nausea 是恶心|paralysis=standing up fast or spinning doesn't stop you moving=paralysis 是瘫痪;disorder=standing up fast doesn't cause an illness=disorder 是失调;syndrome=a medicine that may make you unsteady causes a feeling, not a syndrome=syndrome 是综合征|feel dizziness · a moment of dizziness|*dizzy* gives *dizziness*|*dizzy* 派生 *dizziness*
      infected|a cut kept clean;a computer virus;a red, painful wound|infected means with germs; inflamed means red and swollen|infected 是感染的；inflamed 是发炎的|allergic=a cut doesn't get allergic=allergic 是过敏的;incurable=a cut doesn't get incurable by not being cleaned=incurable 是无法治愈的;inflamed=a computer can't be swollen=inflamed 是发炎的;asymptomatic=a red, painful wound clearly has signs=asymptomatic 是无症状的|get infected · an infected wound|*infect* gives *infection*|*infect* 派生 *infection*
      inflamed|a knee after a fall;dry eyes;a sore throat|inflamed means red, hot and swollen; infected means with germs|inflamed 是发炎的；infected 是感染的|allergic=a knee isn't allergic after a fall=allergic 是过敏的;susceptible=*red, hot and susceptible* isn't English=susceptible 是易受影响的;incurable=screen time doesn't make eyes incurable=incurable 是无法治愈的|an inflamed throat · red and inflamed|*inflame* means to set on fire|*inflame* 意为点燃
      allergic|peanuts in a cake;sneezing near cats;a bee sting|allergic means reacting badly to something; sensitive means easily affected|allergic 是过敏的；sensitive 是敏感的|infected=you aren't infected *to* peanuts=infected 是感染的;incurable=*incurable to cats* isn't English=incurable 是无法治愈的|allergic to · an allergic reaction|*allergy* gives *allergic*|*allergy* 派生 *allergic*
      incurable|an illness that now has a treatment;an optimist;every treatment tried|incurable means unable to be cured; fatal means causing death|incurable 是无法治愈的；fatal 是致命的|allergic=an illness isn't allergic, and having a treatment now is the opposite of incurable=allergic 是过敏的;inflamed=*was inflamed, but now there is a treatment* misses the point=inflamed 是发炎的;infected=*an infected optimist* isn't English=infected 是感染的|an incurable disease · an incurable optimist|*in-* + *curable*: not able to be cured|*in-* 加 *curable*
      susceptible|children and colds;plants in wet soil;advertising|susceptible means easily affected; resistant means not easily affected|susceptible 是易受影响的；resistant 是有抵抗力的|incurable=*incurable to colds* isn't English=incurable 是无法治愈的;inflamed=being red and swollen is a state, not being easily affected by colds=inflamed 是发炎的;allergic=plants aren't allergic to disease=allergic 是过敏的;infected=*infected to advertising* isn't English=infected 是感染的|susceptible to · highly susceptible|*susceptible* ends *-ible*|*susceptible* 以 *-ible* 结尾
      asymptomatic|feeling fine with the virus;carriers spreading it;not knowing she was ill|asymptomatic means without signs; symptomatic means showing signs|asymptomatic 是无症状的；symptomatic 是有症状的|inflamed=red and swollen is a sign, but these people feel fine=inflamed 是发炎的;allergic=being allergic isn't having a virus with no signs=allergic 是过敏的;Inflamed=*inflamed carriers* aren't people without signs=inflamed 是发炎的;Allergic=*allergic carriers* don't spread a disease unaware=allergic 是过敏的|asymptomatic carriers · remain asymptomatic|*a-* + *symptomatic*: without symptoms|*a-* 加 *symptomatic*
    `,
  },
});

/** topics are the word topics of illness. */
export const topics: readonly TopicDef[] = [diseases, being].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [diseases, being].map((v) => v.batch);
