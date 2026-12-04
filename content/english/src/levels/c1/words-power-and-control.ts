// C1 words of power and control: holding power, limiting and punishing, and shaping minds, risking things and
// deceiving (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const holding = vocabularyTopic({
  id: "c1-words-power-and-control-1",
  title: t("Power and control, 1", "权力与控制（一）"),
  summary: t(
    "Holding power and setting limits: domination, dictate, repress, suppress, confine, confinement, authoritative, compliant, penalize and curb.",
    "掌握权力和设定限制：支配、口述、压抑、压制、限制、禁闭、权威的、顺从的、惩罚和抑制。",
  ),
  intro: t(
    "**Domination** is power over others. To **dictate** is to give orders, or to say words for someone to write down. To **repress** or **suppress** something is to hold it back, such as a laugh, a feeling or the news. To **confine** someone is to keep them in a small space or within limits, and that state is **confinement**. To **curb** something is to limit it, and to **penalize** someone is to punish them for breaking a rule. An **authoritative** person or book commands respect, and a **compliant** one obeys.",
    "**domination**（支配、统治）是凌驾于他人之上的权力。**dictate**（命令、口述）是发号施令，或说出话让人记下。**repress** 或 **suppress**（压抑、压制）某事是把它压住，如笑声、感情或消息。**confine**（限制、禁闭）某人是把他关在狭小空间或限制在一定范围内，这种状态是 **confinement**（禁闭、监禁）。**curb**（抑制、控制）某事是限制它，**penalize**（惩罚）某人是因其违规而处罚他。**authoritative**（权威的）人或书令人信服，**compliant**（顺从的、合规的）则服从。",
  ),
  prerequisites: ["c1-words-public-life-2", "b2-words-rules-and-limits"],
  words: [
    word(
      "domination",
      "power or control over other people or things",
      "支配；统治；主宰",
      "The team's {domination} of the league lasted ten years: they won every title.|confinement dishonesty | One company's {domination} of the market left little room for others.|confinement dishonesty | The small country lived under the {domination} of a powerful neighbor.|confinement dishonesty",
      "confinement dishonesty",
    ),
    word(
      "dictate dictates dictated dictating",
      "to say words aloud for someone to write down; to tell someone what to do with authority; to decide or control",
      "口述；命令；决定",
      "The boss {dictated} a letter to his secretary, who typed every word.|penalized curbed | You can't {dictate} to me what I wear!|penalize curb | The weather will {dictate} whether we eat outside.|penalize curb",
      "penalize curb",
    ),
    word(
      "repress represses repressed repressing",
      "to hold back a feeling or a memory; to control people by force",
      "压抑；抑制；镇压",
      "She {repressed} a laugh when the clown fell over.|dictated confined | Children who {repress} their feelings may become unhappy later.|dictate confine | For years he {repressed} the memory of the accident.|dictated confined",
      "dictate confine",
      "suppress",
    ),
    word(
      "suppress suppresses suppressed suppressing",
      "to stop something from showing, spreading or happening",
      "压制；抑制；隐瞒",
      "The medicine {suppresses} a cough so you can sleep.|dictates penalizes | The government tried to {suppress} the news, but it spread online.|dictate penalize | She could hardly {suppress} a smile when she saw her results.|dictate penalize",
      "dictate penalize",
    ),
    word(
      "confine confines confined confining",
      "to keep someone or something inside a small space or within limits",
      "限制；禁闭；局限",
      "The sick puppy was {confined} to its basket for a week.|dictated penalized | Please {confine} your answer to two hundred words.|dictate penalize | The disease is {confined} to one small area of the forest.|dictated penalized",
      "dictate penalize",
    ),
    word(
      "confinement",
      "being kept in a small space and not allowed to leave",
      "禁闭；监禁；受限",
      "After weeks of {confinement} in hospital, she was glad to go outside.|domination dishonesty | The prisoner spent a month in solitary {confinement}.|domination dishonesty | Zoo animals can become unhappy in {confinement}.|domination dishonesty",
      "domination dishonesty",
    ),
    word(
      "authoritative",
      "showing that you expect to be obeyed; reliable because written by experts",
      "权威的；命令式的；可信的",
      "This dictionary is the most {authoritative} guide to English spelling.|compliant dishonest | Her {authoritative} voice made everyone listen.|compliant dishonest | The report is {authoritative}: it was written by the country's top scientists.|compliant dishonest",
      "compliant dishonest",
    ),
    word(
      "compliant",
      "obeying rules or what people ask; meeting the standards of a law",
      "顺从的；合规的",
      "The new building is fully {compliant} with the safety rules.|authoritative dishonest | The puppy was calm and {compliant}, sitting whenever it was told.|authoritative dishonest | The company must make its website {compliant} with the new privacy law.|authoritative dishonest",
      "authoritative dishonest",
    ),
    word(
      "penalize penalizes penalized penalizing",
      "to punish someone for breaking a rule or the law",
      "惩罚；处罚",
      "The team was {penalized} for having too many players on the field.|dictated suppressed | Students are {penalized} if they hand in their work late.|dictated suppressed | The new tax {penalizes} people who drive big cars.|dictates suppresses",
      "dictate suppress",
    ),
    word(
      "curb curbs curbed curbing",
      "to control or limit something, especially something bad",
      "抑制；控制；限制",
      "The city plans to {curb} traffic in the center by charging drivers.|dictate repress | Try to {curb} your spending: you're buying too much.|dictate repress | New rules {curb} the use of plastic bags.|dictate repress",
      "dictate repress",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *repress* and to *suppress* hold something back; to *confine* keeps it in, to *curb* limits it, and to *penalize* punishes.",
        "*repress* 和 *suppress* 是压住某事；*confine* 是关住，*curb* 是限制，*penalize* 是惩罚。",
      ),
      meaning: t(
        "*Domination* is power over others and *confinement* being shut in; an *authoritative* voice commands, a *compliant* person obeys, and to *dictate* is to give orders.",
        "*domination* 是凌驾他人的权力，*confinement* 是被关住；*authoritative* 的声音发号施令，*compliant* 的人服从，*dictate* 是下命令。",
      ),
      spell: t(
        "*Suppress* and *repress* end with double s; *authoritative* has *-ita-* in the middle; *penalize* is *penalise* in British English.",
        "*suppress* 和 *repress* 以两个 s 结尾；*authoritative* 中间是 *-ita-*；*penalize* 英式拼作 *penalise*。",
      ),
    },
    notes: `
      domination|ten years of titles;a market with little room;a powerful neighbor|domination is power over others; leadership is guiding others|domination 是支配；leadership 是领导|confinement=confinement is being kept in a closed space, not having power over others=confinement 是禁闭;dishonesty=dishonesty is not telling the truth, not control over a league or a market=dishonesty 是不诚实|world domination · domination of|*dominate* drops its e before *-ion*|*dominate* 去 e 加 *-ion*
      dictate|a letter typed by a secretary;what I wear;eating outside and the weather|to dictate is to order or say aloud for writing; to suggest is to offer an idea|dictate 是命令、口述；suggest 是建议|penalize/penalized=to penalize is to punish, not to say words for someone to write or to decide=penalize 是惩罚;curb/curbed=to curb is to limit something, not to speak aloud for typing or to give orders=curb 是抑制|dictate a letter · dictate to|*dictate* gives *dictation* and *dictator*|*dictate* 派生 *dictation* 和 *dictator*
      repress|a laugh at a clown;children's feelings;the memory of an accident|to repress is to hold back inside; to express is to show|repress 是压抑；express 是表达|dictate/dictated=to dictate is to say words for someone to write down or to give orders, not to hold back a feeling=dictate 是口述、命令;confine/confined=to confine is to keep someone in a limited space, not to hold back a laugh, a feeling or a memory=confine 是限制、禁闭|repress a laugh · repressed feelings|*re-* + *press*: double s|*re-* 加 *press*，两个 s
      suppress|a cough at night;news that spread online;a smile at the results|to suppress is to stop something showing or spreading; to reveal is to show|suppress 是压制、抑制；reveal 是揭示|dictate/dictates=to dictate is to give orders or say words for writing, not to stop something showing=dictate 是口述、命令;penalize/penalizes=to penalize is to punish someone for breaking a rule, not to stop a cough, news or a smile=penalize 是惩罚|suppress a smile · suppress the news|*suppress* has double p and double s|*suppress* 有两个 p 和两个 s
      confine|a puppy in its basket;an answer of two hundred words;one area of a forest|to confine is to keep within limits; to release is to set free|confine 是限制；release 是释放|dictate/dictated=to dictate is to give orders or say words to be written, not to keep within limits=dictate 是口述、命令;penalize/penalized=to penalize is to punish, not to keep something inside an area or a limit=penalize 是惩罚|confined to · confine yourself to|*confine* is kun · FINE|*confine* 读 kun · FINE
      confinement|weeks in hospital;solitary;zoo animals|confinement is being shut in; freedom is being able to go where you like|confinement 是禁闭；freedom 是自由|domination=domination is power over others, not being kept in a small space=domination 是支配;dishonesty=dishonesty is not telling the truth, not being shut in=dishonesty 是不诚实|solitary confinement · in confinement|*confine* keeps its e before *-ment*|*confine* 加 *-ment* 时保留 e
      authoritative|a dictionary of spelling;a voice everyone listens to;top scientists' report|authoritative means reliable or commanding; authoritarian means wanting total obedience|authoritative 是权威的；authoritarian 是专制的|compliant=compliant means obeying others, the opposite of commanding respect=compliant 是顺从的;dishonest=dishonest means not truthful, while this source is trusted=dishonest 是不诚实的|an authoritative guide · an authoritative voice|*authority* + *-ative*: au · THOR · uh · tay · tiv|*authority* 去 y 加 *-ative*
      compliant|safety rules for a building;a puppy that sits;a privacy law|compliant means obeying or meeting rules; defiant means refusing to obey|compliant 是顺从的、合规的；defiant 是违抗的|authoritative=authoritative means commanding respect or being reliable, not obeying rules=authoritative 是权威的;dishonest=dishonest means telling lies, not following rules or orders=dishonest 是不诚实的|compliant with · fully compliant|*comply* changes y to i before *-ant*|*comply* 变 y 为 i 加 *-ant*
      penalize|too many players;late work;a tax on big cars|to penalize is to punish for a rule broken; to reward is to give something for good work|penalize 是惩罚；reward 是奖励|dictate/dictated/dictates=to dictate is to give orders or say words for writing, not to punish for breaking a rule=dictate 是口述、命令;suppress/suppressed/suppresses=to suppress is to stop something from showing or spreading, not to punish a mistake=suppress 是压制|be penalized for · penalize late work|*penal* + *-ize*: PEE · nuh · lize|*penal* 加 *-ize*
      curb|traffic in the center;spending;plastic bags|to curb is to limit something; to ban is to stop it completely|curb 是抑制；ban 是禁止|dictate=to dictate is to give orders about what must happen, not to reduce something=dictate 是口述、命令;repress=to repress is to hold back feelings or people by force, not to reduce traffic or spending=repress 是压抑、镇压|curb spending · curb traffic|*curb* is also the edge of a road, *kerb* in British English|*curb* 也指路缘，英式拼作 *kerb*
    `,
  },
});

const minds = vocabularyTopic({
  id: "c1-words-power-and-control-2",
  title: t("Power and control, 2", "权力与控制（二）"),
  summary: t(
    "Shaping minds, risking things and deceiving: jeopardize, perpetuate, instill, brainwash, deceit, dishonesty, disillusion, impersonation, an impersonator and overrule.",
    "影响思想、置于险境和欺骗：危及、使延续、灌输、洗脑、欺骗、不诚实、使幻灭、模仿、冒充者和驳回。",
  ),
  intro: t(
    "Power can shape minds. Good teachers **instill** values slowly, while to **brainwash** people is to force beliefs on them. Old habits and unfair ideas can **perpetuate** themselves, going on and on. To **jeopardize** something is to put it at risk, and to **overrule** a decision is to set it aside with greater authority. **Deceit** and **dishonesty** are lying and tricking; an **impersonator** pretends to be someone else, often for fun, and an **impersonation** is the act. When the truth comes out, it may **disillusion** people, taking away a belief they held.",
    "权力能影响思想。好老师会慢慢 **instill**（灌输）价值观，而 **brainwash**（洗脑）是把信念强加于人。旧习惯和不公的观念会 **perpetuate**（使延续）下去。**jeopardize**（危及）某事是使它陷入危险，**overrule**（驳回、否决）一个决定是凭更高的权力把它推翻。**deceit**（欺骗）和 **dishonesty**（不诚实）是撒谎和耍花招；**impersonator**（模仿者、冒充者）假扮别人，常常为了逗乐，这种行为是 **impersonation**（模仿、冒充）。真相大白时，可能使人 **disillusion**（幻灭），失去原有的信念。",
  ),
  prerequisites: ["c1-words-power-and-control-1"],
  words: [
    word(
      "jeopardize jeopardizes jeopardized jeopardizing",
      "to put something at risk of being harmed or lost",
      "危及；危害；使陷入险境",
      "Staying up late before the exam could {jeopardize} your chances of passing.|perpetuate instill | Don't {jeopardize} your health by skipping meals.|perpetuate instill | The storm {jeopardized} the whole harvest.|perpetuated instilled",
      "perpetuate instill",
    ),
    word(
      "perpetuate perpetuates perpetuated perpetuating",
      "to make something, often something bad, continue for a long time",
      "使延续；使永久化",
      "Old stories can {perpetuate} unfair ideas about girls and boys.|brainwash overrule | The festival {perpetuates} a tradition that is hundreds of years old.|brainwashes overrules | Blaming each other only {perpetuates} the argument.|brainwashes overrules",
      "brainwash overrule",
    ),
    word(
      "instill instills instilled instilling",
      "to put a feeling, an idea or a value into someone's mind slowly, over time",
      "灌输；逐渐培养",
      "Good teachers {instill} a love of reading in their students.|overrule brainwash | The coach {instilled} confidence in the young players.|overruled brainwashed | Her parents {instilled} in her a sense of fairness.|overruled brainwashed",
      "overrule brainwash",
    ),
    word(
      "brainwash brainwashes brainwashed brainwashing",
      "to make someone believe something by pressing it on them again and again until they stop thinking for themselves",
      "洗脑",
      "Advertising can {brainwash} people into thinking they need things they don't.|instill overrule | The villain in the film {brainwashed} the soldiers so they would obey without thinking.|instilled overruled | Don't let anyone {brainwash} you: think for yourself.|instill overrule",
      "instill overrule",
    ),
    word(
      "deceit",
      "dishonest behavior that makes people believe what is false",
      "欺骗；欺诈",
      "The story is full of lies and {deceit}.|disillusion domination | He won the game by {deceit}, hiding cards up his sleeve.|disillusion domination | Their friendship was built on trust, with no room for {deceit}.|disillusion domination",
      "disillusion domination",
    ),
    word(
      "dishonesty",
      "behavior that is not honest, such as lying or cheating",
      "不诚实；欺诈行为",
      "The player was banned for {dishonesty} after lying about his age.|disillusion confinement | {Dishonesty} in exams, such as copying answers, is taken very seriously.|Disillusion Confinement | She hates {dishonesty}: she would rather hear a hard truth than a kind lie.|disillusion confinement",
      "disillusion confinement",
    ),
    word(
      "disillusion disillusions disillusioned disillusioning",
      "to make someone lose a belief or a hope they had; the feeling of losing it",
      "使幻灭；使醒悟；幻灭",
      "After years of broken promises, voters were {disillusioned} with the party.|overruled jeopardized | Many young people became {disillusioned} with politics after the scandal.|overruled jeopardized | I hate to {disillusion} you, but the magic trick is done with a mirror.|overrule jeopardize",
      "overrule jeopardize",
    ),
    word(
      "impersonation impersonations",
      "copying the way another person talks and acts, for fun or to trick people",
      "模仿；冒充",
      "His {impersonation} of the teacher made the whole class laugh.|domination disillusion | Using someone else's name online is {impersonation} and can be a crime.|domination disillusion | The comedian does a brilliant {impersonation} of the prime minister.|domination disillusion",
      "domination disillusion",
    ),
    word(
      "impersonator impersonators",
      "a person who copies or pretends to be another person",
      "模仿者；冒充者",
      "The Elvis {impersonator} sang at the party, dressed just like the star.|senator juror | The {impersonator} pretended to be a police officer and was arrested.|senator juror | She works as a voice {impersonator}, copying famous voices for the radio.|senator juror",
      "senator juror",
    ),
    word(
      "overrule overrules overruled overruling",
      "to change a decision because you have more authority",
      "驳回；否决；推翻",
      "The judge {overruled} the lawyer's objection.|instilled perpetuated | The head teacher {overruled} the decision to cancel the trip, so we went after all.|instilled perpetuated | Parents can {overrule} their children's choices when safety is at stake.|instill perpetuate",
      "instill perpetuate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *instill* builds a value slowly, to *brainwash* forces a belief, to *perpetuate* keeps something going, and to *jeopardize* puts it at risk.",
        "*instill* 是慢慢培养价值观，*brainwash* 是强加信念，*perpetuate* 是使延续，*jeopardize* 是使陷入危险。",
      ),
      meaning: t(
        "*Deceit* and *dishonesty* are lying; an *impersonation* copies a person and an *impersonator* does it; to *disillusion* takes a belief away; to *overrule* sets a decision aside.",
        "*deceit* 和 *dishonesty* 是撒谎；*impersonation* 是模仿某人，*impersonator* 是模仿的人；*disillusion* 使人失去信念；*overrule* 推翻决定。",
      ),
      spell: t(
        "*Jeopardize* has *eo*; *instill* has double l, *instil* in British English; *deceit* follows i before e except after c.",
        "*jeopardize* 含 *eo*；*instill* 有两个 l，英式拼作 *instil*；*deceit* 遵循 c 后 e 在 i 前的规则。",
      ),
    },
    notes: `
      jeopardize|staying up before an exam;skipping meals;a storm and a harvest|to jeopardize is to put at risk; to protect is to keep safe|jeopardize 是危及；protect 是保护|perpetuate/perpetuated=to perpetuate is to keep something going, not to put it at risk=perpetuate 是使延续;instill/instilled=to instill is to put an idea or a feeling into someone's mind, not to put something in danger=instill 是灌输|jeopardize your chances · jeopardize safety|*jeopardy* drops its y before *-ize*: JEP · er · dize|*jeopardy* 去 y 加 *-ize*，读 JEP · er · dize
      perpetuate|unfair ideas about girls and boys;a tradition hundreds of years old;an argument that goes on|to perpetuate is to keep going; to end is to stop|perpetuate 是使延续；end 是结束|brainwash/brainwashes=to brainwash is to force beliefs on people, not to keep an idea or a tradition going=brainwash 是洗脑;overrule/overrules=to overrule is to reverse someone's decision, not to keep something alive=overrule 是驳回|perpetuate a myth · perpetuate the problem|*perpetuate* is per · PECH · oo · ate|*perpetuate* 读 per · PECH · oo · ate
      instill|a love of reading;confidence in young players;a sense of fairness|to instill builds a value slowly; to brainwash forces a belief|instill 是灌输、培养；brainwash 是洗脑|overrule/overruled=to overrule is to reverse a decision, not to put a feeling into someone=overrule 是驳回;brainwash/brainwashed=to brainwash is to force beliefs on someone against their will, not to grow a love or a sense gently=brainwash 是洗脑|instill confidence in · instill a love of|*instill* has double l in America, *instil* in Britain|*instill* 美式两个 l，英式拼作 *instil*
      brainwash|advertising and needs;a villain's soldiers;thinking for yourself|to brainwash forces beliefs; to persuade wins agreement with reasons|brainwash 是洗脑；persuade 是说服|instill/instilled=to instill is to build a feeling or a value slowly, not to force someone to stop thinking=instill 是灌输;overrule/overruled=to overrule is to reverse a decision, not to change how people think=overrule 是驳回|brainwash someone into · be brainwashed|*brain* + *wash*, one word|*brain* 加 *wash*，写成一个词
      deceit|lies in a story;cards up a sleeve;a friendship built on trust|deceit is tricking people; a mistake is an error without meaning to trick|deceit 是欺骗；mistake 是错误|disillusion=disillusion is disappointment when you learn the truth, not tricking others=disillusion 是幻灭;domination=domination is power over others, not lying and tricks=domination 是支配|lies and deceit · by deceit|*deceit*: e before i after c|*deceit* 中 c 后 e 在 i 前
      dishonesty|lying about age;copying answers;a hard truth or a kind lie|dishonesty is not being honest; rudeness is not being polite|dishonesty 是不诚实；rudeness 是粗鲁|disillusion=disillusion is the sadness of losing a belief, not lying or cheating=disillusion 是幻灭;confinement=confinement is being kept in a small space, not telling lies=confinement 是禁闭|banned for dishonesty · academic dishonesty|*dis-* + *honesty*: the h is silent|*dis-* 加 *honesty*，h 不发音
      disillusion|broken promises;politics after a scandal;a magic trick and a mirror|to disillusion takes away a belief; to disappoint fails a hope|disillusion 是使幻灭；disappoint 是使失望|overrule/overruled=to overrule is to reverse a decision, not to lose faith in something=overrule 是驳回;jeopardize/jeopardized=to jeopardize is to put at risk, not to take away someone's hopes or beliefs=jeopardize 是危及|disillusioned with · hate to disillusion you|*dis-* + *illusion*: double l|*dis-* 加 *illusion*，两个 l
      impersonation|a teacher copied in class;someone else's name online;a comedian and the prime minister|an impersonation copies a real person; an imitation copies anything|impersonation 是模仿某人；imitation 是仿制|domination=domination is power over others, not copying someone's voice or name=domination 是支配;disillusion=disillusion is the disappointment of losing a belief, not pretending to be someone=disillusion 是幻灭|do an impersonation of · a brilliant impersonation|*im-* + *person* + *-ation*|*im-* 加 *person* 加 *-ation*
      impersonator|Elvis at a party;a fake police officer;famous voices on the radio|an impersonator copies a person; an actor plays a role|impersonator 是模仿者、冒充者；actor 是演员|senator=a senator is a member of a senate, not someone who copies another person=senator 是参议员;juror=a juror helps decide a court case, not pretending to be someone else=juror 是陪审员|an Elvis impersonator · a voice impersonator|*impersonate* drops its e before *-or*|*impersonate* 去 e 加 *-or*
      overrule|a lawyer's objection;a cancelled trip;safety and children's choices|to overrule sets a decision aside from above; to obey follows it|overrule 是驳回；obey 是服从|instill/instilled=to instill is to build an idea in someone's mind, not to reverse a decision=instill 是灌输;perpetuate/perpetuated=to perpetuate is to keep something going, the opposite of setting a decision aside=perpetuate 是使延续|overrule a decision · overrule an objection|*over* + *rule*, one word|*over* 加 *rule*，写成一个词
    `,
  },
});

/** topics are the word topics of power and control. */
export const topics: readonly TopicDef[] = [holding, minds].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [holding, minds].map((v) => v.batch);
