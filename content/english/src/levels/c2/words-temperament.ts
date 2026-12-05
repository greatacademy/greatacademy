// C2 words of temperament: awkward, restless and self-loving natures, and the words of mischief, shock and being out
// of tune or in tune with others (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const natures = vocabularyTopic({
  id: "c2-words-temperament-1",
  title: t("Temperament, 1", "性情（一）"),
  summary: t(
    "Natures: gauche, flighty, wayward, perverse, narcissistic, an ego, intimate, nasty, lousy and fierce.",
    "性情：笨拙的、轻浮的、任性的、故意作对的、自恋的、自我、亲密的、恶劣的、糟糕的和凶猛的。",
  ),
  intro: t(
    "A **gauche** person is awkward and unsure in company, a **flighty** one changes interests often and cannot be relied on, and a **wayward** one is hard to control and goes their own way. A **perverse** person does the opposite of what is wanted, on purpose. A **narcissistic** person admires themselves far too much, and your **ego** is your sense of your own worth. **Intimate** friends are very close. **Nasty** means unpleasant or unkind, **lousy** is an informal word for very bad, and **fierce** means strong and angry, or very intense.",
    "**gauche**（笨拙的）人在社交场合笨手笨脚、局促不安；**flighty**（轻浮的）人兴趣多变、靠不住；**wayward**（任性的）人难以管束、我行我素。**perverse**（故意作对的）人故意和别人的期望反着来。**narcissistic**（自恋的）人过分欣赏自己；**ego**（自我）是你对自身价值的感觉。**intimate**（亲密的）朋友关系非常近。**nasty**（恶劣的）指令人不快或不友善的；**lousy**（糟糕的）是口语，意为很差；**fierce**（凶猛的、激烈的）指强悍而愤怒，或非常强烈。",
  ),
  prerequisites: ["c1-words-more-character-2"],
  words: [
    word(
      "gauche",
      "awkward and unsure in the company of other people",
      "笨拙的；不善交际的",
      "As a teenager he felt {gauche} at parties and never knew what to say.|fierce intimate | Her {gauche} attempt at a joke made everyone shift awkwardly.|fierce flighty | The new boy's {gauche} manners soon grew more confident.|fierce nasty",
      "fierce lousy",
    ),
    word(
      "flighty",
      "changing your mind or interests often, so others cannot rely on you",
      "轻浮的；反复无常的",
      "She was too {flighty} to stick with one hobby for more than a week.|fierce intimate | His {flighty} friend promised to come and then forgot.|fierce gauche | Don't be so {flighty}; choose one plan and keep to it.|fierce nasty",
      "fierce gauche",
    ),
    word(
      "wayward",
      "hard to control, and going your own way rather than the right one",
      "任性的；难以管教的",
      "The {wayward} puppy ran off every time the gate was open.|intimate gauche | The story is about a {wayward} son who comes home at last.|intimate gauche | A {wayward} ball broke the kitchen window.|intimate gauche",
      "intimate gauche",
    ),
    word(
      "perverse perversely perversity",
      "doing the opposite of what is expected or wanted, on purpose",
      "故意作对的；反常的",
      "Out of {perverse} pride, he refused the help he needed.|intimate fierce | It seems {perverse} to buy a winter coat in summer, but it is cheaper.|intimate fierce | {Perversely}, the more she was told to rest, the harder she worked.|Intimately Fiercely",
      "intimate fierce",
    ),
    word(
      "narcissistic narcissism",
      "admiring yourself too much and caring little about others",
      "自恋的",
      "The {narcissistic} singer talked only about himself.|wayward gauche | Posting a hundred photos of yourself a day can seem {narcissistic}.|wayward gauche | Her {narcissism} made it hard for her to listen to anyone.|perversity intimacy",
      "wayward gauche",
    ),
    word(
      "ego egos",
      "your sense of your own value and importance",
      "自我；自尊心",
      "Losing the game hurt his {ego} more than his body.|quirk lousy | Winning so often gave her a big {ego}.|quirk lousy | Leave your {ego} at the door and listen to the team.|quirk lousy",
      "quirk imp",
    ),
    word(
      "intimate intimately intimacy",
      "very close and personal",
      "亲密的；私密的",
      "Only a few {intimate} friends were invited to the wedding.|lousy perverse | The diary is full of her most {intimate} thoughts.|lousy flighty | The small café feels warm and {intimate}, with just six tables.|wayward gauche",
      "lousy flighty",
    ),
    word(
      "nasty nastier nastiest",
      "very unpleasant or unkind",
      "令人不快的；恶毒的",
      "That was a {nasty} thing to say to your sister.|flighty intimate | He fell and got a {nasty} cut on his knee.|gauche flighty | The milk had gone off and smelled {nasty}.|gauche flighty",
      "gauche intimate",
    ),
    word(
      "lousy lousier lousiest",
      "very bad or poor, used in everyday speech",
      "糟糕的；差劲的",
      "The food was {lousy}, so we left half of it.|gauche intimate | I had a {lousy} night's sleep because of the storm.|gauche flighty | He felt {lousy} with a cold all weekend.|gauche flighty",
      "gauche intimate",
    ),
    word(
      "fierce fiercer fiercest fiercely",
      "angry and ready to attack; very strong or intense",
      "凶猛的；激烈的",
      "A {fierce} dog barked at us through the fence.|gauche flighty | There was {fierce} competition for the last place on the team.|gauche flighty | She is {fiercely} loyal to her friends.|gauchely flightily",
      "gauche flighty",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You feel *gauche* at parties; a *flighty* friend forgets; a *wayward* puppy runs off; a *fierce* dog barks; losing hurts your *ego*; *intimate* friends come to a wedding.",
        "在聚会上感到 *gauche*；*flighty* 的朋友会忘事；*wayward* 的小狗跑掉；*fierce* 的狗狂吠；输了伤 *ego*；*intimate* 的朋友来参加婚礼。",
      ),
      meaning: t(
        "*Perverse* does the opposite on purpose; *narcissistic* loves itself too much; *nasty* is unkind or unpleasant; *lousy* is very bad.",
        "*perverse* 是故意反着来；*narcissistic* 是过分自恋；*nasty* 是恶劣的；*lousy* 是很糟的。",
      ),
      spell: t(
        "*Gauche* is French, said *gohsh*; *narcissistic* has *-rciss-*; *fierce* has *ie*.",
        "*gauche* 是法语，读作 *gohsh*；*narcissistic* 中是 *-rciss-*；*fierce* 中是 *ie*。",
      ),
    },
    notes: `
      gauche|a teenager at parties;a joke that fell flat;a new boy's manners|gauche is awkward in company; clumsy is awkward with the hands|gauche 是不善交际的；clumsy 是笨手笨脚的|fierce=fierce means angry or intense, not awkward=fierce 是凶猛的;lousy=lousy means very bad, not awkward in company=lousy 是糟糕的;intimate=intimate means very close, not awkward=intimate 是亲密的;flighty=flighty means changeable, not awkward=flighty 是轻浮的;nasty=nasty means unkind, not shy and awkward=nasty 是恶劣的|feel gauche · a gauche remark|French for left|法语"左"
      flighty|a hobby for a week;a promise forgotten;one plan|flighty changes often; fickle changes in love and loyalty|flighty 是轻浮多变的；fickle 是感情不专一的|fierce=fierce means strong and angry, not changeable=fierce 是凶猛的;intimate=intimate means very close, not changeable=intimate 是亲密的;gauche=gauche means awkward, not changeable=gauche 是笨拙的;nasty=nasty means unkind, not changeable=nasty 是恶劣的|a flighty friend · too flighty|*flight* + *-y*|*flight* 加 *-y*
      wayward|a puppy at the gate;a son who comes home;a ball through a window|wayward goes its own wrong way; naughty is badly behaved, of children|wayward 是任性的；naughty 是淘气的|intimate=intimate means very close, not hard to control=intimate 是亲密的;gauche=gauche means awkward, not running off=gauche 是笨拙的|a wayward child · a wayward ball|*way* + *ward*|*way* 加 *ward*
      perverse|pride and refused help;a winter coat in summer;working harder when told to rest|perverse goes against what is wanted on purpose; stubborn will not change|perverse 是故意作对的；stubborn 是固执的|intimate/Intimately=intimate means very close, not contrary=intimate 是亲密的;fierce/Fiercely=fierce means strong and angry, not contrary=fierce 是凶猛的|perverse pride · perversely enough|*per-* + *verse*|*per-* 加 *verse*
      narcissistic|a singer talking of himself;a hundred photos;not listening|narcissistic loves oneself too much; confident simply trusts oneself|narcissistic 是自恋的；confident 是自信的|wayward=wayward means hard to control, not self-loving=wayward 是任性的;gauche=gauche means awkward, not self-loving=gauche 是笨拙的;perversity=perversity is contrariness, not self-love=perversity 是作对;intimacy=intimacy is closeness, not self-love=intimacy 是亲密|narcissistic behavior · pure narcissism|from *Narcissus*, who loved his reflection|源自爱上倒影的 *Narcissus*
      ego|losing a game;winning often;listening to the team|your ego is your sense of worth; your self-esteem is how much you value yourself|ego 是自我；self-esteem 是自尊|quirk=a quirk is an odd habit, not a sense of worth=quirk 是怪癖;lousy=lousy means very bad, not a sense of worth=lousy 是糟糕的;imp=an imp is a little devil, not a sense of worth=imp 是小鬼|a big ego · bruise someone's ego|Latin for I|拉丁语"我"
      intimate|a few friends at a wedding;a diary;six tables in a café|intimate is very close and personal; familiar is well known|intimate 是亲密的；familiar 是熟悉的|lousy=lousy means very bad, not close=lousy 是糟糕的;perverse=perverse means contrary on purpose, not close=perverse 是故意作对的;flighty=flighty means changeable, not close=flighty 是轻浮的;wayward=wayward means hard to control, not close=wayward 是任性的;gauche=gauche means awkward, not close and personal=gauche 是笨拙的|intimate friends · an intimate feel|*intim-* + *-ate*|以 *-ate* 结尾
      nasty|a thing to say to a sister;a cut on a knee;milk gone off|nasty is unpleasant or unkind; naughty is badly behaved|nasty 是恶劣的；naughty 是淘气的|gauche=gauche means awkward, not unkind or painful=gauche 是笨拙的;intimate=intimate means very close, not unkind=intimate 是亲密的;flighty=flighty means changeable, not painful=flighty 是轻浮的|a nasty cut · a nasty smell|*nast-* + *-y*|以 *-y* 结尾
      lousy|food left on the plate;a night's sleep;a cold all weekend|lousy is an everyday word for very bad; awful is stronger|lousy 是口语中的糟糕；awful 是更强烈的可怕|gauche=gauche means awkward, not bad food=gauche 是笨拙的;intimate=intimate means very close, not bad=intimate 是亲密的;flighty=flighty means changeable, not poor=flighty 是轻浮的|feel lousy · a lousy job|from *louse*, a small insect|源自 *louse*（虱子）
      fierce|a dog at the fence;the last place on a team;loyal to friends|fierce is strong and angry; brave is not afraid|fierce 是凶猛的、激烈的；brave 是勇敢的|gauche/gauchely=gauche means awkward, not angry or strong=gauche 是笨拙的;flighty/flightily=flighty means changeable, not strong=flighty 是轻浮的|fierce competition · fiercely loyal|*ie* in *fierce*|中间是 *ie*
    `,
  },
});

const mischiefAndShock = vocabularyTopic({
  id: "c2-words-temperament-2",
  title: t("Temperament, 2", "性情（二）"),
  summary: t(
    "Mischief, shock and tune: an imp, a fiend, a quirk, gruesome, aghast, bereft, fed up, unnerve, attuned and dither.",
    "淘气、震惊与合拍：小淘气、恶魔、怪癖、可怕的、惊骇的、失去……的、受够了的、使不安、协调的和犹豫不决。",
  ),
  intro: t(
    "An **imp** is a little devil in stories, or a playful, naughty child. A **fiend** is a cruel person, or someone who loves something very much, like a fitness fiend. A **quirk** is an odd habit. Something **gruesome** is horrible to look at, and a person who is **aghast** is filled with shock. To be **bereft** is to have lost something, or to feel very lonely after a loss. When you are **fed up**, you have had enough. To **unnerve** someone is to make them lose their calm. **Attuned** to others, you understand what they feel, and to **dither** is to be unable to decide.",
    "**imp**（小鬼、小淘气）是故事里的小魔鬼，也指顽皮的孩子。**fiend**（恶魔、迷）是残忍的人，也指非常热衷某事的人，比如健身迷。**quirk**（怪癖）是奇怪的习惯。**gruesome**（可怕的）东西看起来很恐怖；**aghast**（惊骇的）人充满震惊。**bereft**（失去……的、孤苦的）是失去了某物，或在失去后感到非常孤独。**fed up**（受够了的）是已经忍无可忍。**unnerve**（使不安）是让人失去镇定。**attuned**（协调的、合拍的）于他人是理解他们的感受；**dither**（犹豫不决）是拿不定主意。",
  ),
  prerequisites: ["c2-words-temperament-1"],
  words: [
    word(
      "imp imps",
      "a small devil in stories; a child who plays naughty tricks",
      "小鬼；小淘气",
      "The little {imp} hid his sister's shoes and laughed.|quirk ego | In the tale, the {imp} under the bridge played tricks on travelers.|quirk ego | Two stone {imps} sat grinning on the roof of the old church.|quirks egos",
      "quirk fiend",
    ),
    word(
      "fiend fiends fiendish fiendishly",
      "a very cruel person; someone who is very keen on something",
      "恶魔；狂热爱好者",
      "My uncle is a fitness {fiend} who runs every morning.|quirk imp | The villain of the film was a cruel {fiend}.|quirk ego | The puzzle was {fiendishly} hard.|impishly quirkily",
      "quirk imp",
    ),
    word(
      "quirk quirks",
      "a strange habit or feature",
      "怪癖；奇特之处",
      "One of his {quirks} is wearing odd socks.|fiends egos | By a {quirk} of fate, they met again in Paris.|fiend dither | Every old house has its {quirks}, like a door that sticks in the rain.|fiends egos",
      "fiend dither",
    ),
    word(
      "gruesome",
      "very unpleasant to look at, usually because it shows death or injury",
      "可怕的；令人毛骨悚然的",
      "The museum showed the {gruesome} tools of ancient doctors.|attuned bereft | The film had too many {gruesome} scenes for young children.|attuned fed~up | The story of the shipwreck had a {gruesome} ending.|attuned fed~up",
      "attuned bereft",
    ),
    word(
      "aghast",
      "filled with shock and horror",
      "惊骇的；吓呆的",
      "She stared {aghast} at the broken vase.|attuned impish | He was {aghast} to learn that the trip was cancelled.|attuned impish | The crowd watched, {aghast}, as the tower fell.|attuned impish",
      "attuned impish",
    ),
    word(
      "bereft",
      "having lost something; very sad and lonely after a loss",
      "失去……的；孤苦伶仃的",
      "The old man felt {bereft} after his dog died.|attuned quirky | The town was {bereft} of jobs after the mine closed.|attuned quirky | Without her phone, she felt strangely {bereft}.|attuned quirky",
      "attuned quirky",
    ),
    word(
      "fed~up",
      "bored, annoyed or unhappy because you have had too much of something",
      "受够了的；厌烦的",
      "I'm {fed up} with this rain; I want to go outside.|attuned aghast | The workers were {fed up} with low pay.|attuned gruesome | He got {fed up} with waiting and went home.|attuned gruesome",
      "attuned aghast",
    ),
    word(
      "unnerve unnerves unnerved unnerving",
      "to make someone lose their calm or confidence",
      "使不安；使失去勇气",
      "The silence in the empty house {unnerved} her.|dithered attuned | His cold stare was {unnerving}.|dithering attuning | Nothing seemed to {unnerve} the calm young pilot.|dither attune",
      "dither attune",
    ),
    word(
      "attuned attune attunes",
      "able to understand and respond to something, such as other people's feelings",
      "协调的；合拍的；熟悉的",
      "A good teacher is {attuned} to the moods of the class.|aghast bereft | After a week, our ears became {attuned} to the local accent.|gruesome bereft | She is closely {attuned} to what her customers want.|aghast bereft",
      "aghast bereft",
    ),
    word(
      "dither dithers dithered dithering",
      "to be unable to make a decision",
      "犹豫不决；踌躇",
      "Stop {dithering} and choose a flavor!|unnerving attuning | He {dithered} for so long that the tickets sold out.|unnerved attuned | Don't {dither}; the bus leaves in two minutes.|unnerve attune",
      "unnerve attune",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You stare *aghast*; you are *fed up with* rain; silence *unnerves* you; you are *attuned to* others; you *dither* over a choice; a fitness *fiend* runs every day.",
        "*aghast* 地盯着；对下雨 *fed up with*；寂静让你 *unnerve*；对他人 *attuned to*；为选择而 *dither*；健身 *fiend* 天天跑步。",
      ),
      meaning: t(
        "An *imp* is a naughty child or little devil; a *quirk* is an odd habit; *gruesome* shows death or injury; *bereft* has lost something dear.",
        "*imp* 是淘气孩子或小鬼；*quirk* 是怪癖；*gruesome* 是可怕的；*bereft* 是失去心爱之物的。",
      ),
      spell: t(
        "*Fiend* has *ie*; *aghast* has a silent h; *bereft* ends *-eft*; *unnerve* has a double n.",
        "*fiend* 中是 *ie*；*aghast* 中 h 不发音；*bereft* 以 *-eft* 结尾；*unnerve* 有两个 n。",
      ),
    },
    notes: `
      imp|a sister's shoes;under the bridge;stone imps on a church|an imp is a naughty child or small devil; a brat is a badly behaved child|imp 是小淘气；brat 是坏孩子|quirk=a quirk is an odd habit, not a child=quirk 是怪癖;ego=an ego is a sense of worth, not a child or devil=ego 是自我;aghast=aghast means shocked, not playful=aghast 是惊骇的;attuned=attuned means in tune with, not playful=attuned 是协调的;fiend=a fiend is cruel or keen, not small and playful=fiend 是恶魔|a little imp · an impish grin|*imp*, *impish*|*imp*、*impish*
      fiend|an uncle who runs;a film's villain;a hard puzzle|a fiend is cruel or very keen; a fan likes something a lot|fiend 是恶魔、狂热者；fan 是爱好者|quirk=a quirk is an odd habit, not a person=quirk 是怪癖;imp=an imp is playful and small, not cruel=imp 是小鬼;ego=an ego is a sense of worth, not a person=ego 是自我;impishly=impish means playful, not very difficult=impish 是淘气的;quirkily=quirky means odd and fun, not very difficult=quirky 是古怪的|a fitness fiend · fiendishly hard|*ie* in *fiend*|中间是 *ie*
      quirk|odd socks;meeting again in Paris;an old house's door|a quirk is an odd habit; a fault is a weakness|quirk 是怪癖；fault 是缺点|fiends/fiend=a fiend is a person, not a habit=fiend 是恶魔;egos=an ego is a sense of worth, not a habit=ego 是自我;dither=to dither is to hesitate, not a twist of fate=dither 是犹豫;gruesome=gruesome means horrible, not funny=gruesome 是可怕的;bereft=bereft means having lost, not funny=bereft 是失去……的;aghast=aghast means shocked, not funny=aghast 是惊骇的|a quirk of fate · a quirky style|*qu-* + *irk*|*qu-* 加 *irk*
      gruesome|ancient doctors' tools;scenes for young children;a shipwreck's end|gruesome shows death or injury; scary is simply frightening|gruesome 是可怕的；scary 是吓人的|attuned=attuned means in tune with, not horrible=attuned 是协调的;bereft=bereft means having lost, not horrible to see=bereft 是失去……的;fed up=fed up means having had enough, not horrible=fed up 是受够了的|gruesome details · a gruesome scene|*grue-* + *-some*|以 *-some* 结尾
      aghast|a broken vase;a cancelled trip;a falling tower|aghast is shocked and horrified; surprised is only unexpected|aghast 是惊骇的；surprised 是惊讶的|attuned=attuned means in tune with, not shocked=attuned 是协调的;impish=impish means playful, not shocked=impish 是淘气的|stare aghast · aghast at the news|silent h: *a-ghast*|h 不发音
      bereft|a dog that died;a town after a mine closed;no phone|bereft has lost something; lonely is simply alone and sad|bereft 是失去……的；lonely 是孤独的|attuned=attuned means in tune with, not having lost=attuned 是协调的;quirky=quirky means odd and fun, not having lost=quirky 是古怪的|bereft of hope · feel bereft|*be-* + *reft*|*be-* 加 *reft*
      fed up|rain;low pay;waiting|fed up has had enough; bored has nothing to do|fed up 是受够了的；bored 是无聊的|attuned=attuned means in tune with, not having had enough=attuned 是协调的;aghast=aghast means shocked, not tired of rain=aghast 是惊骇的;gruesome=gruesome means horrible to see, not tired of pay=gruesome 是可怕的|fed up with · get fed up|two words: *fed up*|两个词
      unnerve|an empty house;a cold stare;a calm pilot|to unnerve is to shake someone's calm; to annoy is to make cross|unnerve 是使不安；annoy 是使恼火|dithered/dithering/dither=to dither is to hesitate, not to frighten=dither 是犹豫;attuned/attuning/attune=to attune is to bring into tune, not to frighten=attune 是使协调|an unnerving silence · unnerve someone|double n: *un-nerve*|两个 n
      attuned|a teacher and the class;ears and an accent;customers|attuned understands and responds; aware simply knows|attuned 是协调的、敏感于的；aware 是意识到的|aghast=aghast means shocked, not in tune with=aghast 是惊骇的;bereft=bereft means having lost, not in tune with=bereft 是失去……的;gruesome=gruesome means horrible to see, not in tune=gruesome 是可怕的|attuned to · closely attuned|*at-* + *tune* + *-d*|*at-* 加 *tune*
      dither|choosing a flavor;tickets sold out;a bus in two minutes|to dither is to be unable to decide; to hesitate is to pause before acting|dither 是犹豫不决；hesitate 是迟疑|unnerving/unnerved/unnerve=to unnerve is to frighten, not to hesitate=unnerve 是使不安;attuning/attuned/attune=to attune is to bring into tune, not to hesitate=attune 是使协调|stop dithering · dither over|*dith-* + *-er*|以 *-er* 结尾
    `,
  },
});

/** topics are the word topics of temperament. */
export const topics: readonly TopicDef[] = [natures, mischiefAndShock].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [natures, mischiefAndShock].map((v) => v.batch);
