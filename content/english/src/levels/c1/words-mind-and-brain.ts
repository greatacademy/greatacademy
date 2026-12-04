// C1 words of the mind and brain: the study and care of the mind, and the words of attention and
// clear thinking (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const study = vocabularyTopic({
  id: "c1-words-mind-and-brain-1",
  title: t("Mind and brain, 1", "心智与大脑（一）"),
  summary: t(
    "The study and care of the mind: neurology, a neurologist, a psychiatrist, psychiatric, the psyche and a mentality; spinal, unconscious, perceptive and a hallucination.",
    "心智的研究与照护：神经学、神经科医生、精神科医生、精神病学的、心灵和心态；脊柱的、无意识的、有洞察力的和幻觉。",
  ),
  intro: t(
    "**Neurology** is the study of the brain and nerves, and a **neurologist** is a doctor who treats them. The **spinal** cord carries messages between the brain and the body. A **psychiatrist** is a doctor for the mind, who works in **psychiatric** care. Your **psyche** is your mind and spirit, and a **mentality** is a way of thinking. A blow to the head can leave someone **unconscious**. A **perceptive** person notices what others miss, and a **hallucination** is seeing or hearing something that isn't there.",
    "**neurology**（神经学）研究大脑和神经，**neurologist**（神经科医生）治疗相关疾病。**spinal**（脊柱的）脊髓在大脑和身体之间传递信息。**psychiatrist**（精神科医生）是治疗心理疾病的医生，从事 **psychiatric**（精神病学的）护理。**psyche**（心灵）是你的思想和精神，**mentality**（心态）是一种思维方式。头部受到撞击会使人 **unconscious**（失去知觉）。**perceptive**（有洞察力的）人能注意到别人忽略的东西，**hallucination**（幻觉）是看到或听到不存在的东西。",
  ),
  prerequisites: ["c1-words-treatment-and-care-2", "b2-words-psychology"],
  words: [
    word(
      "neurology",
      "the study and treatment of the brain and nerves",
      "神经学；神经病学",
      "{Neurology} is the study of the brain and nerves.|Mentality Psyche | She wants to work in {neurology} because the brain fascinates her.|mentality psyche | The hospital's {neurology} department treats headaches and nerve problems.|mentality psyche",
      "psychology psychiatry",
    ),
    word(
      "neurologist neurologists",
      "a doctor who treats illnesses of the brain and nerves",
      "神经科医生",
      "The {neurologist} tested his reflexes with a small hammer.|psyche mentality | After the head injury, she was sent to a {neurologist}.|psyche mentality | A {neurologist} studies scans of the brain.|psyche mentality",
      "psychiatrist psychologist",
    ),
    word(
      "psychiatrist psychiatrists",
      "a doctor who treats illnesses of the mind",
      "精神科医生",
      "A {psychiatrist} is a medical doctor who treats illnesses of the mind.|psyche mentality | The {psychiatrist} listened carefully and suggested a treatment.|psyche mentality | Unlike a psychologist, a {psychiatrist} can prescribe medicine.|psyche mentality",
      "psychologist neurologist",
    ),
    word(
      "psychiatric",
      "about the treatment of illnesses of the mind",
      "精神病学的；精神病治疗的",
      "Nurses in {psychiatric} care look after people with illnesses of the mind.|spinal perceptive | The hospital has a {psychiatric} ward.|spinal perceptive | She is training for {psychiatric} work with young people.|spinal perceptive",
      "psychological psychic",
    ),
    word(
      "psyche psyches",
      "a person's mind, spirit and deepest feelings",
      "心灵；心理",
      "Losing a home can leave a deep mark on a child's {psyche}.|neurology neurologist | Writers try to show the inner workings of the human {psyche}.|neurology neurologist | Fear of the dark is deep in the human {psyche}.|neurology neurologist",
      "psychic mentality",
    ),
    word(
      "mentality mentalities",
      "a particular way of thinking shared by a person or group",
      "心态；思维方式",
      "The team has a winning {mentality}: they never give up.|neurology psychiatrist | We need to change the throwaway {mentality} and repair things instead.|neurology psychiatrist | A village {mentality} can be warm but slow to change.|neurology psychiatrist",
      "mindset mentally",
    ),
    word(
      "spinal",
      "about the backbone, the spine",
      "脊柱的；脊髓的",
      "The {spinal} cord carries messages between the brain and the body.|perceptive psychiatric | A {spinal} injury can make it hard to walk.|perceptive psychiatric | Doctors checked the {spinal} bones after the fall.|perceptive psychiatric",
      "spine skeletal",
    ),
    word(
      "unconscious unconsciously",
      "not awake and not aware, after an injury or illness; not aware of something",
      "失去知觉的；无意识的",
      "The fall knocked him {unconscious} for a minute.|perceptive psychiatric | She lay {unconscious} until the ambulance came.|perceptive psychiatric | We often make {unconscious} choices without noticing.|perceptive spinal",
      "subconscious asleep",
    ),
    word(
      "perceptive",
      "quick to notice and understand things others miss",
      "有洞察力的；敏锐的",
      "A {perceptive} teacher notices when a student is worried.|spinal psychiatric | Her {perceptive} review spotted what the film was really about.|spinal unconscious | It was {perceptive} of you to see that he was nervous.|spinal psychiatric",
      "perception sensitive",
    ),
    word(
      "hallucination hallucinations hallucinate hallucinates hallucinated hallucinating",
      "seeing, hearing or feeling something that isn't there",
      "幻觉；产生幻觉",
      "A very high fever can cause {hallucinations}.|mentalities psyches | In the desert heat, he saw a lake that was only a {hallucination}.|mentality psyche | Lack of sleep can make people {hallucinate}.|neurology mentality",
      "illusion delusion",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Neurology* and a *neurologist* deal with the brain and nerves; a *psychiatrist* and *psychiatric* care deal with the mind.",
        "*neurology* 和 *neurologist* 与大脑、神经有关；*psychiatrist* 和 *psychiatric* 护理与心理有关。",
      ),
      meaning: t(
        "The *psyche* is the inner mind, a *mentality* a way of thinking; *spinal* is of the spine, *unconscious* is not awake, *perceptive* is quick to notice, and a *hallucination* is not real.",
        "*psyche* 是内心，*mentality* 是思维方式；*spinal* 指脊柱的，*unconscious* 指失去知觉，*perceptive* 指敏锐，*hallucination* 是不真实的幻觉。",
      ),
      spell: t(
        "*Psychiatrist* and *psyche* begin with a silent p: SY · kee; *neuro-* is NOOR · oh.",
        "*psychiatrist* 和 *psyche* 的 p 不发音，*psyche* 读 SY · kee；*neuro-* 读 NOOR · oh。",
      ),
    },
    notes: `
      neurology|brain and nerves;a fascinating field;a hospital department|neurology studies the brain and nerves; psychology studies the mind and behavior|neurology 是神经学；psychology 是心理学|Mentality/mentality=a way of thinking isn't a field of study or a hospital department=mentality 是心态;Psyche/psyche=the psyche is a person's inner mind, not a field of study=psyche 是心灵|work in neurology · a neurology department|*neuro-* means nerve, *-logy* means study|*neuro-* 意为神经，*-logy* 意为学科
      neurologist|reflexes and a hammer;after a head injury;brain scans|a neurologist treats the brain and nerves; a psychiatrist treats the mind|neurologist 是神经科医生；psychiatrist 是精神科医生|psyche=a person's inner mind can't hold a hammer, be visited or study scans=psyche 是心灵;mentality=a way of thinking can't test reflexes or be visited=mentality 是心态|see a neurologist · a children's neurologist|*neurology* gives *neurologist*|*neurology* 派生 *neurologist*
      psychiatrist|a medical doctor for the mind;listening and suggesting treatment;prescribing medicine|a psychiatrist is a doctor and can prescribe; a psychologist studies the mind and talks with patients|psychiatrist 是精神科医生；psychologist 是心理学家|psyche=the mind itself doesn't treat illnesses or listen=psyche 是心灵;mentality=*a mentality prescribes medicine* gives a way of thinking a doctor's job=mentality 是心态|see a psychiatrist · a child psychiatrist|*psychiatrist* has a silent p: sy · KY · uh · trist|*psychiatrist* 的 p 不发音
      psychiatric|nurses for illnesses of the mind;a hospital ward;work with young people|psychiatric is about treating the mind; psychological is about the mind in general|psychiatric 是精神病学的；psychological 是心理的|spinal=spinal is about the backbone, not illnesses of the mind=spinal 是脊柱的;perceptive=*perceptive care* or *a perceptive ward* means noticing, not a kind of treatment=perceptive 是有洞察力的|psychiatric care · a psychiatric nurse|*psychiatry* gives *psychiatric*|*psychiatry* 派生 *psychiatric*
      psyche|a child who lost a home;the inner workings;fear of the dark|the psyche is a person's inner mind; a mentality is a way of thinking|psyche 是心灵；mentality 是心态|neurology=a field of study can't be marked by losing a home=neurology 是神经学;neurologist=a doctor isn't a part of a child's inner self=neurologist 是神经科医生|the human psyche · the national psyche|*psyche* is SY · kee|*psyche* 读 SY · kee
      mentality|a winning team;a throwaway habit;a village|a mentality is a way of thinking; mentally means in the mind|mentality 是心态；mentally 是心理上|neurology=*a winning neurology* isn't English=neurology 是神经学;psychiatrist=a team doesn't have a winning doctor as its way of thinking=psychiatrist 是精神科医生|a winning mentality · change a mentality|*mental* + *-ity*|*mental* 加 *-ity*
      spinal|a cord carrying messages;an injury and walking;bones after a fall|spinal is about the spine; skeletal is about all the bones|spinal 是脊柱的；skeletal 是骨骼的|perceptive=*the perceptive cord* isn't a part of the body=perceptive 是有洞察力的;psychiatric=*a psychiatric injury* or *psychiatric bones* aren't about the backbone=psychiatric 是精神病学的|the spinal cord · a spinal injury|*spine* gives *spinal*|*spine* 派生 *spinal*
      unconscious|knocked out by a fall;lying until the ambulance;choices without noticing|unconscious is not awake or not aware; subconscious is the hidden part of the mind|unconscious 是失去知觉的；subconscious 是潜意识的|perceptive=a fall doesn't knock someone perceptive=perceptive 是有洞察力的;psychiatric=*lay psychiatric* isn't English=psychiatric 是精神病学的;spinal=*spinal choices* isn't English=spinal 是脊柱的|knocked unconscious · an unconscious choice|*un-* + *conscious*|*un-* 加 *conscious*
      perceptive|a teacher who notices worry;a film review;seeing someone was nervous|perceptive means quick to notice; perception is the noun|perceptive 是有洞察力的；perception 是名词|spinal=a teacher isn't spinal=spinal 是脊柱的;psychiatric=*a psychiatric teacher* is a kind of job, not someone who notices=psychiatric 是精神病学的;unconscious=*her unconscious review* says she wasn't aware, the opposite of noticing=unconscious 是无意识的|a perceptive remark · perceptive of you|*perceive* gives *perceptive*|*perceive* 派生 *perceptive*
      hallucination|a very high fever;a lake in the desert;lack of sleep|a hallucination is something sensed that isn't there; an illusion is something real seen wrongly|hallucination 是幻觉；illusion 是错觉|mentalities=a fever doesn't cause ways of thinking=mentality 是心态;psyches=a fever doesn't cause inner selves=psyche 是心灵;mentality=a lake that isn't there isn't a way of thinking=mentality 是心态;psyche=a lake that isn't there isn't a person's inner self=psyche 是心灵;neurology=*make people neurology* isn't English=neurology 是神经学|have hallucinations · hallucinate from fever|*hallucinate* is the verb|*hallucinate* 是动词
    `,
  },
});

const attention = vocabularyTopic({
  id: "c1-words-mind-and-brain-2",
  title: t("Mind and brain, 2", "心智与大脑（二）"),
  summary: t(
    "Attention and clear thinking: concentration, alertness, distracted, absent-minded and inattentive; sane, insane, obsessive, delusion and traumatic.",
    "注意力与清醒的思维：专注、警觉、分心的、心不在焉的和不专心的；神志正常的、疯狂的、着迷的、错觉和造成创伤的。",
  ),
  intro: t(
    "**Concentration** is keeping your mind on one thing, and **alertness** is being awake and ready. A **distracted** student is pulled away by noise; an **absent-minded** one forgets where they left their bag, and an **inattentive** one doesn't notice what matters. A **sane** decision is sensible, and an **insane** plan is wildly foolish. An **obsessive** fan thinks of nothing else. A **delusion** is a false belief, and a **traumatic** event is so shocking that it stays with you.",
    "**concentration**（专注）是把心思放在一件事上，**alertness**（警觉）是清醒而有准备。**distracted**（分心的）学生被噪音吸引；**absent-minded**（心不在焉的）学生忘了把书包放在哪里，**inattentive**（不专心的）学生注意不到要紧的事。**sane**（理智的）决定是明智的，**insane**（疯狂的）计划是极其愚蠢的。**obsessive**（着迷的）粉丝满脑子只想着一件事。**delusion**（错觉、妄想）是错误的信念，**traumatic**（造成创伤的）事件令人震惊，久久难忘。",
  ),
  prerequisites: ["c1-words-mind-and-brain-1"],
  words: [
    word(
      "concentration",
      "keeping your attention on one thing; the amount of a substance in a mixture",
      "专注；集中；浓度",
      "Chess needs great {concentration}.|delusion alertness | Noise in the room broke my {concentration}.|delusion obsession | The water has a high {concentration} of salt.|delusion alertness",
      "attention focus",
    ),
    word(
      "alertness",
      "being awake, watchful and ready to act",
      "警觉；机敏",
      "Coffee may increase {alertness} for a few hours.|delusion obsession | Drivers need full {alertness} on a long night journey.|delusion obsessive | The guard's {alertness} stopped the thief.|delusion obsession",
      "awareness attention",
    ),
    word(
      "distracted",
      "unable to keep your attention on something because something else takes it",
      "分心的；心烦意乱的",
      "I got {distracted} by my phone and forgot to finish my homework.|sane insane | She seemed {distracted}, as if her mind were elsewhere.|sane obsessive | A {distracted} driver is a danger to everyone.|sane traumatic",
      "absent-minded disturbed",
    ),
    word(
      "absent-minded",
      "often forgetting things because you are thinking of something else",
      "心不在焉的；健忘的",
      "My {absent-minded} uncle once left his glasses in the fridge.|sane traumatic | The {absent-minded} professor forgot to give back our essays.|sane traumatic | I'm so {absent-minded}: I lost my keys twice today.|sane traumatic",
      "distracted forgetful",
    ),
    word(
      "inattentive inattention",
      "not paying attention to what you should notice",
      "不专心的；疏忽的",
      "An {inattentive} student misses half of what the teacher says.|insane obsessive | Parents must never be {inattentive} when children are near water.|sane traumatic | Most of my mistakes came from {inattention}, not from not knowing.|delusion obsession",
      "distracted careless",
    ),
    word(
      "sane sanity",
      "having a healthy mind; sensible and reasonable",
      "神志正常的；明智的",
      "No {sane} person would swim in that freezing river.|traumatic distracted | Walking every day helps me stay {sane} during exams.|traumatic obsessive | Sleep is important for your {sanity}.|delusion alertness",
      "sensible insane",
    ),
    word(
      "insane insanely insanity",
      "seriously ill in the mind; very foolish or extreme",
      "疯狂的；荒唐的",
      "It's {insane} to drive that fast in the snow.|traumatic distracted | The idea seemed {insane} at first, but it worked.|traumatic absent-minded | The noise from the building site is driving me {insane}.|traumatic obsessive",
      "sane crazy",
    ),
    word(
      "obsessive obsessively",
      "thinking about something too much, so that it fills your mind",
      "着迷的；过分关注的",
      "He's {obsessive} about keeping his desk tidy.|traumatic absent-minded | An {obsessive} fan followed the band from city to city.|insane absent-minded | She checked the lock {obsessively} before leaving.|traumatically sanely",
      "obsessed passionate",
    ),
    word(
      "delusion delusions",
      "a false belief that someone holds firmly",
      "错觉；妄想；谬见",
      "He is under the {delusion} that he never makes mistakes.|concentration alertness | The {delusion} that money brings happiness is common.|concentration alertness | It's a {delusion} to think you can learn a language in a week.|concentration obsession",
      "illusion hallucination",
    ),
    word(
      "traumatic",
      "so shocking or upsetting that it affects you for a long time",
      "造成创伤的；痛苦难忘的",
      "Moving to a new country can be {traumatic} for a young child.|absent-minded sane | The earthquake was a {traumatic} experience for the town.|sane distracted | It was a {traumatic} day, but everyone was safe in the end.|sane distracted",
      "tragic dramatic",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Concentration* and *alertness* keep the mind on task; a *distracted*, *absent-minded* or *inattentive* person loses it.",
        "*concentration* 和 *alertness* 让心思集中；*distracted*、*absent-minded* 或 *inattentive* 的人会走神。",
      ),
      meaning: t(
        "*Sane* is sensible, *insane* is wildly foolish, *obsessive* is thinking of one thing too much, a *delusion* is a false belief, and *traumatic* is deeply shocking.",
        "*sane* 是明智的，*insane* 是荒唐的，*obsessive* 是过分执着的，*delusion* 是错误信念，*traumatic* 是令人震惊难忘的。",
      ),
      spell: t(
        "*Absent-minded* has a hyphen; *inattentive* begins with *in-*; *sane* gives *sanity* with a short a.",
        "*absent-minded* 有连字符；*inattentive* 以 *in-* 开头；*sane* 派生 *sanity*，a 读短音。",
      ),
    },
    notes: `
      concentration|chess;noise breaking it;salt in water|concentration is keeping attention on one thing; attention is noticing|concentration 是专注；attention 是注意|delusion=chess doesn't need a false belief=delusion 是错觉;alertness=alertness is readiness, and salt has no alertness=alertness 是警觉;obsession=noise doesn't break an obsession in a moment=obsession 是痴迷|great concentration · lose concentration|*concentrate* gives *concentration*|*concentrate* 派生 *concentration*
      alertness|coffee;a long night drive;a guard and a thief|alertness is being watchful and ready; awareness is knowing something|alertness 是警觉；awareness 是意识|delusion=coffee doesn't increase a false belief=delusion 是错觉;obsession=coffee doesn't increase a fixed idea, and a guard's obsession doesn't stop a thief=obsession 是痴迷;obsessive=*full obsessive* isn't English=obsessive 是着迷的|full alertness · mental alertness|*alert* + *-ness*|*alert* 加 *-ness*
      distracted|a phone and homework;a mind elsewhere;a danger on the road|distracted means your attention is pulled away; absent-minded means you often forget|distracted 是分心的；absent-minded 是健忘的|sane=you can't get sane by a phone=sane 是神志正常的;insane=*got insane by my phone* isn't English=insane 是疯狂的;obsessive=*as if her mind were elsewhere* is the opposite of thinking of one thing=obsessive 是着迷的;traumatic=*a traumatic driver* isn't English=traumatic 是造成创伤的|get distracted · easily distracted|*distract* gives *distracted*|*distract* 派生 *distracted*
      absent-minded|glasses in the fridge;essays not given back;keys lost twice|absent-minded means often forgetting; distracted means attention pulled away now|absent-minded 是心不在焉的；distracted 是分心的|sane=a sane uncle wouldn't be described by the glasses in the fridge=sane 是神志正常的;traumatic=*a traumatic uncle* or *I'm so traumatic* isn't English=traumatic 是造成创伤的|an absent-minded professor · absent-mindedly|*absent* + *minded*: mind not present|*absent* 加 *minded*
      inattentive|a student who misses half;parents near water;mistakes from not noticing|inattentive means not paying attention; distracted means attention pulled away by something|inattentive 是不专心的；distracted 是分心的|insane=a student who misses things isn't seriously ill in mind=insane 是疯狂的;obsessive=an obsessive student would notice too much, not too little=obsessive 是着迷的;sane=parents must always be sane, but the danger near water is not watching=sane 是神志正常的;traumatic=*traumatic when children are near water* isn't the warning=traumatic 是造成创伤的;delusion=mistakes from a false belief isn't the contrast with not knowing here=delusion 是错觉;obsession=mistakes don't come from thinking too much of one thing=obsession 是痴迷|an inattentive driver · through inattention|*in-* + *attentive*|*in-* 加 *attentive*
      sane|a freezing river;walking during exams;sleep|sane means sensible and healthy in mind; sensible means having good judgment|sane 是神志正常的；sensible 是明智的|traumatic=*no traumatic person* isn't the meaning, and walking doesn't keep you traumatic=traumatic 是造成创伤的;distracted=*no distracted person would swim* misses being sensible=distracted 是分心的;obsessive=walking doesn't help you stay obsessive=obsessive 是着迷的;delusion=sleep isn't important for your false beliefs=delusion 是错觉;alertness=*your alertness* fits, but the word here is *your sanity*, a healthy mind=alertness 是警觉|stay sane · keep your sanity|*sanity* has a short a: SAN · uh · tee|*sanity* 的 a 读短音
      insane|driving fast in snow;an idea that worked;noise from a building site|insane means wildly foolish or seriously ill in mind; crazy is informal|insane 是疯狂的；crazy 是口语|traumatic=*it's traumatic to drive fast* misses that it's foolish=traumatic 是造成创伤的;distracted=*it's distracted to drive* isn't English=distracted 是分心的;absent-minded=an idea isn't forgetful=absent-minded 是健忘的;obsessive=*driving me obsessive* isn't English=obsessive 是着迷的|drive someone insane · an insane idea|*in-* + *sane*|*in-* 加 *sane*
      obsessive|a tidy desk;a fan following a band;checking a lock|obsessive means thinking about something too much; obsessed means filled with one thing|obsessive 是过分执着的；obsessed 是着迷的|traumatic=*traumatic about keeping his desk tidy* isn't English=traumatic 是造成创伤的;absent-minded=an absent-minded fan wouldn't follow a band everywhere=absent-minded 是健忘的;insane=*an insane fan* is extreme but not the word for thinking of one thing=insane 是疯狂的;traumatically=*checked the lock traumatically* isn't English=traumatic 是造成创伤的;sanely=checking again and again isn't sanely=sane 是神志正常的|obsessive about · obsessively tidy|*obsess* gives *obsessive*|*obsess* 派生 *obsessive*
      delusion|never making mistakes;money and happiness;a language in a week|a delusion is a false belief held firmly; an illusion is something that looks different from reality|delusion 是错觉、妄想；illusion 是错觉|concentration=*under the concentration that* isn't English=concentration 是专注;alertness=*the alertness that money brings happiness* isn't English=alertness 是警觉;obsession=thinking you can learn fast in a week is a false belief, not a fixed interest=obsession 是痴迷|under the delusion · a common delusion|*delude* gives *delusion*|*delude* 派生 *delusion*
      traumatic|a young child moving country;an earthquake;a day when everyone was safe|traumatic means deeply shocking; dramatic means exciting and striking|traumatic 是造成创伤的；dramatic 是戏剧性的|absent-minded=moving isn't forgetful=absent-minded 是健忘的;sane=*a sane experience* isn't English=sane 是神志正常的;distracted=an earthquake isn't a distracted experience=distracted 是分心的|a traumatic experience · deeply traumatic|*trauma* gives *traumatic*|*trauma* 派生 *traumatic*
    `,
  },
});

/** topics are the word topics of the mind and brain. */
export const topics: readonly TopicDef[] = [study, attention].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [study, attention].map((v) => v.batch);
