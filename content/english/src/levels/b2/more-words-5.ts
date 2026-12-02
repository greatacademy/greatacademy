// More words of B2, fifth part: words of praise, character, science, places and loss from the Ministry of Education's
// senior selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const great = vocabularyTopic({
  id: "b2-words-outstanding-and-superb",
  title: t("Outstanding and Superb", "杰出和一流"),
  summary: t(
    "Outstanding, remarkable and exceptional; extraordinary and incredible; splendid and superb; superior and worthy.",
    "杰出的、非凡的和卓越的；异乎寻常的和难以置信的；壮丽的和一流的；更优越的和值得的。",
  ),
  intro: t(
    "Our team had a **remarkable** season. Our captain is an **outstanding** player, her speed is **incredible**, and the final was **superb**. Everyone agreed we were **worthy** winners. These words help you praise people and things that are much better than usual.",
    "我们队这个赛季 **remarkable**（非凡）。队长是 **outstanding**（杰出）的球员，速度 **incredible**（难以置信），决赛 **superb**（精彩极了）。大家都说我们是 **worthy**（当之无愧的）冠军。这些词帮你称赞远超寻常的人和事。",
  ),
  prerequisites: ["b2-words-success"],
  words: [
    word(
      "outstanding",
      "extremely good, much better than others; not yet paid or done",
      "杰出的；未完成的",
      "She is an {outstanding} student who always gets top marks.|worthy superior | The view from the top was {outstanding}.|worthy superior | You have three {outstanding} bills to pay.|splendid superb",
      "worthy superior",
    ),
    word(
      "remarkable",
      "unusual or surprising in a way that makes people notice",
      "非凡的；引人注目的",
      "It's {remarkable} that he learned to read at the age of three.|worthy superior | She made a {remarkable} recovery after the accident.|worthy superior | The team has had a {remarkable} season, winning every game.|worthy superior",
      "worthy superior",
    ),
    word(
      "extraordinary",
      "very unusual and surprising; far more than usual",
      "非凡的；异乎寻常的",
      "The Great Wall is an {extraordinary} building.|worthy superior | He has an {extraordinary} memory: he remembers every face.|worthy superior | It was an {extraordinary} meeting, called because of the crisis.|worthy superior",
      "worthy superior",
    ),
    word(
      "exceptional",
      "much better than usual; very unusual",
      "卓越的；例外的",
      "She is an {exceptional} pianist for her age.|worthy splendid | Students are allowed to miss exams only in {exceptional} cases.|worthy superb | The service at the hotel was {exceptional}.|worthy superior",
      "worthy splendid",
    ),
    word(
      "incredible",
      "impossible or very hard to believe; extremely good or large",
      "难以置信的；极好的",
      "It's {incredible} that nobody was hurt in the crash.|worthy superior | The food at that restaurant is {incredible}!|worthy superior | They spent an {incredible} amount of money on the wedding.|worthy superior",
      "worthy superior",
    ),
    word(
      "splendid",
      "very beautiful or impressive; very good",
      "壮丽的；极好的",
      "The palace has {splendid} gardens.|worthy superior | What a {splendid} idea!|worthy superior | We had a {splendid} time at the seaside.|worthy superior",
      "worthy superior",
    ),
    word(
      "superb",
      "of the highest quality; excellent",
      "极好的；一流的",
      "The singer gave a {superb} performance.|worthy superior | The hotel has {superb} views of the sea.|worthy superior | Dinner was {superb}: the best fish I've ever eaten.|worthy superior",
      "worthy superior",
    ),
    word(
      "superior superiors",
      "better than someone or something else; higher in rank; a person of higher rank",
      "更好的；上级的；上级",
      "This phone is {superior} to the old one in every way.|worthy outstanding | You must obey your {superiors} in the army.|applicants operators | He was promoted to a {superior} position.|worthy splendid",
      "worthy outstanding",
    ),
    word(
      "worthy worthier worthiest",
      "worthy of: deserving something; good and deserving respect",
      "值得的；可敬的",
      "His work is {worthy} of a prize.|superb splendid | She is a {worthy} winner: she trained harder than anyone.|superior incredible | Helping the poor is a {worthy} cause.|superior incredible",
      "superb splendid",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Outstanding* means much better than others, *remarkable* means surprising enough to notice, *exceptional* means much better than usual, and *extraordinary* means very unusual. *Incredible* means hard to believe.",
        "*outstanding* 是杰出的，*remarkable* 是引人注目的，*exceptional* 是卓越的，*extraordinary* 是非同寻常的。*incredible* 是难以置信的。",
      ),
      meaning: t(
        "*Splendid* means very beautiful or very good, and *superb* means of the highest quality. *Superior to* means better than, and *worthy of* means deserving.",
        "*splendid* 是壮丽的、极好的，*superb* 是一流的。*superior to* 是优于，*worthy of* 是值得。",
      ),
      spell: t(
        "*Superior* takes *to*, *worthy* takes *of*, and *extraordinary* is *extra* + *ordinary*.",
        "*superior* 接 *to*，*worthy* 接 *of*，*extraordinary* 是 *extra* 加 *ordinary*。",
      ),
    },
    notes: `
      outstanding|top marks;a view;bills to pay|outstanding means extremely good, or not yet paid; superior means better than another|outstanding 是杰出的、未付的；superior 是更好的|worthy=*worthy* needs *of* after it, and a worthy student is merely deserving=worthy 是值得的;superior=*superior* compares with *to*, so it doesn't stand alone after *was*=superior 要接 to;splendid=*splendid bills* are not bills you still owe=splendid 是壮丽的;superb=*superb bills* makes no sense for money you haven't paid=superb 是极好的|an outstanding student · outstanding debts|*outstanding* is *out* + *standing*: standing out from the rest|*outstanding* 是 *out* 加 *standing*：出众
      remarkable|reading at three;a recovery;winning every game|remarkable means surprising enough to notice; splendid means very beautiful or impressive|remarkable 是非凡的；splendid 是壮丽的|worthy=*worthy* means deserving and needs *of*, not surprising=worthy 意为值得;superior=*superior* means better than another, and needs *to*=superior 是更优越的|a remarkable woman · remarkably well|*remarkable* is *remark* + -able: worth remarking on|*remarkable* 是 *remark* 加 -able
      extraordinary|the Great Wall;remembering every face;a meeting called for a crisis|extraordinary means very unusual; ordinary means normal|extraordinary 是非凡的；ordinary 是普通的|worthy=*worthy* means deserving, and *a worthy building* isn't about being unusual=worthy 是值得的;superior=*superior* means higher or better than something named, which is missing here=superior 是更好的|an extraordinary talent · an extraordinary meeting|*extraordinary* is *extra* + *ordinary*: beyond the ordinary|*extraordinary* 是 *extra* 加 *ordinary*
      exceptional|a pianist for her age;missing an exam;hotel service|exceptional means much better than usual, or an exception; remarkable means worth noticing|exceptional 是卓越的、例外的；remarkable 是非凡的|worthy=*worthy* means deserving, and *a worthy pianist for her age* isn't English=worthy 是值得的;splendid=*splendid* means beautiful or grand, not *for her age*=splendid 是壮丽的;superb=*superb cases* are not rare cases allowed by a rule=superb 是极好的;superior=*superior* needs *to*: superior to what=superior 是优于|in exceptional cases · an exceptional talent|*exceptional* comes from *exception*|*exceptional* 来自 *exception*
      incredible|nobody hurt in a crash;restaurant food;money on a wedding|incredible means hard to believe, or extremely good; credible means believable|incredible 是难以置信的；credible 是可信的|worthy=*worthy* means deserving, and *It's worthy that nobody was hurt* isn't English=worthy 是值得的;superior=*superior* compares with *to*, and nothing is compared=superior 是更优越的|incredibly fast · an incredible story|*incredible* is *in-* (not) + *credible* (believable)|*incredible* 是 *in-*（不）加 *credible*（可信）
      splendid|palace gardens;an idea;the seaside|splendid means very beautiful or very good; superb means of the highest quality|splendid 是壮丽的、极好的；superb 是极好的|worthy=*a worthy idea* means one deserving support, and *worthy gardens* or *a worthy time* aren't English=worthy 是值得的;superior=*superior gardens* means better than some others, which aren't named=superior 是优于他物的|a splendid view · splendid!|*splendid* has the noun *splendour*|*splendid* 的名词是 *splendour*
      superb|a singer;views of the sea;the best fish|superb means excellent, the highest quality; superior means better than another|superb 是一流的；superior 是更优越的|worthy=*worthy* needs *of* and means deserving, not excellent=worthy 意为值得;superior=*superior* needs *to*, and *superior views* doesn't say better than what=superior 要接 to|a superb meal · superb quality|*superb* has the stress at the end: su · PERB|*superb* 重音在后：su · PERB
      superior|better than an old phone;obeying in the army;a promotion|superior means better than or higher in rank; inferior means worse or lower|superior 是更好的、上级；inferior 是较差的|worthy=*worthy to the old one* isn't how we compare=worthy 意为值得;outstanding=*outstanding to* isn't English, while *superior to* compares=outstanding 不接 to;applicants=applicants ask for jobs, and soldiers don't obey them=applicant 是申请人;operators=operators work machines, and they don't give orders in the army=operator 是操作员;splendid=a splendid position is a grand one, not a higher rank=splendid 是壮丽的|superior to · a superior officer|*superior* takes *to*, not *than*: superior to the old one|*superior* 接 *to* 而不是 *than*
      worthy|a prize;a winner who trained hard;helping the poor|*worthy of* means deserving; *worth* is followed by a value or *-ing*|worthy of 是值得；worth 后接价值或 -ing|superb=*superb of a prize* isn't English=superb 是一流的，后面不接 of;splendid=*splendid of* isn't English=splendid 是壮丽的，不能说 splendid of a prize;superior=*a superior winner* is just better than others, not one who deserved it=superior 只是更好;incredible=*an incredible cause* is hard to believe, not one that deserves support=incredible 是难以置信的|worthy of · a worthy cause|*worthy* comes from *worth*|*worthy* 来自 *worth*
    `,
  },
});

const good = vocabularyTopic({
  id: "b2-words-gentle-genuine-and-wise",
  title: t("Gentle, Genuine and Wise", "温和、真诚和智慧"),
  summary: t(
    "Gentle, decent and pleasant; genuine and sincerely; gifted; harmonious; virtue and wisdom.",
    "温柔的、正派的和友好的；真诚的和真诚地；有天赋的；和谐的；美德和智慧。",
  ),
  intro: t(
    "My grandmother is a **gentle**, **pleasant** woman with a **genuine** smile. She was a **gifted** teacher, and her family is **harmonious**: nobody argues. Patience is her greatest **virtue**, and people come to her for **wisdom**. These words help you describe good people.",
    "我奶奶 **gentle**（温柔）、**pleasant**（和蔼），笑容 **genuine**（真诚）。她曾是 **gifted**（有天赋）的老师，家里 **harmonious**（和睦），没人吵架。耐心是她最大的 **virtue**（美德），大家都来向她讨教 **wisdom**（智慧）。这些词帮你描述好人。",
  ),
  prerequisites: ["b2-words-character"],
  words: [
    word(
      "gentle gentler gentlest",
      "kind, calm and careful not to hurt; soft and not strong",
      "温柔的；柔和的",
      "Be {gentle} with the baby.|gifted genuine | A {gentle} wind blew from the sea.|gifted decent | She spoke in a {gentle} voice.|gifted harmonious",
      "gifted genuine",
    ),
    word(
      "decent",
      "good enough; honest, fair and polite",
      "像样的；正派的",
      "I need a {decent} job with good pay.|gentle gifted | He's a {decent} man: he always tells the truth.|harmonious gifted | Put on some {decent} clothes before you go out!|harmonious genuine",
      "gentle gifted",
    ),
    word(
      "genuine",
      "real, not false; honest and sincere",
      "真正的；真诚的",
      "This bag is made of {genuine} leather.|gentle decent | She showed a {genuine} interest in helping us.|gifted harmonious | Is this painting {genuine} or a copy?|gentle gifted",
      "gentle gifted",
    ),
    word(
      "pleasant",
      "nice and enjoyable; friendly",
      "令人愉快的；和蔼的",
      "We had a {pleasant} walk by the river.|gifted genuine | It's a {pleasant} day: warm and sunny.|gifted decent | The waiter was very {pleasant} to us.|gifted genuine",
      "gifted genuine",
    ),
    word(
      "sincerely",
      "in a way that is honest and means what it says",
      "真诚地",
      "I {sincerely} hope you get better soon.|gently pleasantly | Yours {sincerely}, Li Ming|gently pleasantly | He thanked them {sincerely} for their help.|gently decently",
      "gently pleasantly",
    ),
    word(
      "gifted",
      "having a natural ability to do something very well",
      "有天赋的",
      "He is a {gifted} musician who wrote his first song at six.|gentle pleasant | The school has a class for {gifted} children.|decent pleasant | She is {gifted} at languages and speaks five.|gentle pleasant",
      "gentle pleasant",
    ),
    word(
      "harmonious",
      "friendly and peaceful; fitting together well",
      "和谐的；协调的",
      "They live in a {harmonious} family where nobody argues.|gifted genuine | The colors of the room are {harmonious}.|gifted sincere | We hope to build a {harmonious} society.|gifted decent",
      "gifted genuine",
    ),
    word(
      "virtue virtues",
      "a good quality in a person; behaviour that is morally good",
      "美德；优点",
      "Patience is a {virtue}.|wisdom gift | Honesty and kindness are important {virtues}.|wisdoms gifts | The {virtue} of this plan is that it's cheap.|wisdom gift",
      "wisdom gift",
    ),
    word(
      "wisdom",
      "the ability to make good decisions from knowledge and experience",
      "智慧",
      "My grandfather is a man of great {wisdom}.|virtue genuine | The book is full of old Chinese {wisdom}.|virtue gift | He showed {wisdom} in saying nothing.|virtue gift",
      "virtue gift",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Gentle* means kind and soft, *decent* means honest and fair or good enough, and *pleasant* means nice and friendly. *Genuine* means real or sincere, and *sincerely* means honestly.",
        "*gentle* 是温柔的，*decent* 是正派的、像样的，*pleasant* 是令人愉快的。*genuine* 是真正的、真诚的，*sincerely* 是真诚地。",
      ),
      meaning: t(
        "*Gifted* means having a natural ability, and *harmonious* means peaceful or fitting together well. A *virtue* is a good quality, and *wisdom* is good judgment from experience.",
        "*gifted* 是有天赋的，*harmonious* 是和谐的。*virtue* 是美德，*wisdom* 是智慧。",
      ),
      spell: t(
        "*Gentle* gives *gently*, *wisdom* comes from *wise*, and a letter ends *Yours sincerely*.",
        "*gentle* 的副词是 *gently*，*wisdom* 来自 *wise*，信的结尾是 *Yours sincerely*。",
      ),
    },
    notes: `
      gentle|a baby;a wind from the sea;a voice|gentle means kind and soft; rough means hard or violent|gentle 是温柔的；rough 是粗暴的|gifted=gifted means very clever, and you aren't clever *with* a baby=gifted 是有天赋的;genuine=genuine means real, not careful with a baby=genuine 是真的;decent=a wind isn't decent or not=decent 是体面的;harmonious=*harmonious* is for parts that go together, not one soft voice=harmonious 是和谐的|be gentle with · a gentle breeze|*gentle* gives *gently*, and *gentleman* is a gentle man|*gentle* 的副词是 *gently*
      decent|a job with good pay;telling the truth;clothes to go out|decent means good enough, or honest and fair; recent means not long ago|decent 是像样的、正派的；recent 是最近的|gentle=a gentle job makes no sense=gentle 是温柔的;gifted=a gifted job isn't English=gifted 是有天赋的;harmonious=*harmonious* is for things that fit together, not one honest man=harmonious 是和谐的;genuine=genuine clothes are real ones, but going out needs proper ones=genuine 是真正的|a decent meal · do the decent thing|*decent* is said DEE · sent. Don't mix it up with *descent* or *recent*|*decent* 读 DEE · sent，别和 *descent* 混淆
      genuine|leather;an interest in helping;a painting or a copy|genuine means real or sincere; false means not real|genuine 是真正的、真诚的；false 是假的|gentle=*gentle leather* says it's soft, not that it's real=gentle 是柔和的;decent=decent leather is good enough, not real=decent 是像样的;gifted=a gifted interest isn't English=gifted 是有天赋的;harmonious=*a harmonious interest* isn't English=harmonious 是和谐的|genuine leather · a genuine smile|*genuine* ends in -ine said *in*: JEN · yoo · in|*genuine* 读 JEN · yoo · in
      pleasant|a walk by the river;a warm sunny day;a waiter|pleasant means nice and enjoyable; pleased means happy about something|pleasant 是令人愉快的；pleased 是高兴的|gifted=a walk or a waiter isn't *gifted* just for being nice=gifted 是有天赋的;genuine=a genuine walk is a real one, not a nice one=genuine 是真正的;decent=a decent day is just good enough, not warm and sunny=decent 是还过得去的|a pleasant surprise · pleasant to|*pleasant* has ea said like *e* in *bed*: PLEZ · ant|*pleasant* 的 ea 读 e
      sincerely|hoping you get better;ending a letter;thanking for help|sincerely means honestly, meaning what you say; seriously means not joking|sincerely 是真诚地；seriously 是认真地|gently=gently means softly, and a hope can't be soft=gently 是轻柔地;pleasantly=*Yours pleasantly* isn't how a letter ends=pleasantly 是愉快地;decently=*thanked them decently* means just politely enough, not truly=decently 是得体地|Yours sincerely · sincerely hope|*Yours sincerely* ends a letter that begins *Dear Mr…*|*Yours sincerely* 用于以 *Dear Mr…* 开头的信
      gifted|a song at six;a class for some children;five languages|gifted means having a natural ability; skilled means trained to do something well|gifted 是有天赋的；skilled 是熟练的|gentle=a gentle musician is kind, not one who wrote a song at six=gentle 是温柔的;pleasant=pleasant means nice, and *pleasant at languages* isn't English=pleasant 是令人愉快的;decent=decent children are polite, not unusually able=decent 是正派的|gifted children · gifted at|*gifted* comes from *gift*: a natural ability is a gift|*gifted* 来自 *gift*（天赋）
      harmonious|a family with no arguing;colors in a room;a society|harmonious means peaceful, or fitting together well; gentle means kind and soft|harmonious 是和谐的；gentle 是温柔的|gifted=a family isn't gifted because nobody argues=gifted 是有天赋的;genuine=a genuine family is a real one, not a peaceful one=genuine 是真正的;sincere=colors can't be honest=sincere 是真诚的;decent=a decent society is fair, but *harmonious* says at peace=decent 是体面的|a harmonious society · in harmony|*harmonious* comes from *harmony*|*harmonious* 来自 *harmony*
      virtue|patience;honesty and kindness;a cheap plan|a virtue is a good quality; wisdom is good judgment from knowledge and experience|virtue 是美德；wisdom 是智慧|wisdom/wisdoms=wisdom is good sense, and *wisdom* has no plural=wisdom 是智慧;gift/gifts=a gift is a present or a talent, and patience isn't a present=gift 是礼物|by virtue of · a great virtue|*virtue* has ir said like *ur*: VUR · choo|*virtue* 读 VUR · choo
      wisdom|a grandfather;an old Chinese book;saying nothing|wisdom is good judgment from experience; knowledge is what you know|wisdom 是智慧；knowledge 是知识|virtue=a virtue is one good quality, and *a man of great virtue* is good, not wise=virtue 是美德;genuine=genuine is an adjective and can't follow *of great*=genuine 是形容词;gift=a gift is a present, and saying nothing isn't a present=gift 是礼物|words of wisdom · wisdom teeth|*wisdom* comes from *wise*: wise → wisdom|*wisdom* 来自 *wise*
    `,
  },
});

const science = vocabularyTopic({
  id: "b2-words-rays-acids-and-mixtures",
  title: t("Rays, Acids and Mixtures", "射线、酸和混合物"),
  summary: t(
    "Acids and pure substances; mixtures; rays, radiation and radium; circuits; diamonds; botanical.",
    "酸和纯净物；混合物；射线、辐射和镭；电路；钻石；植物的。",
  ),
  intro: t(
    "In the lab we tested an **acid**, made a **mixture** of salt and water, and built a **circuit** to light a lamp. Our teacher told us how Marie Curie found **radium**, which gives off **radiation**, and how X-**rays** see through skin. These words help you talk about science.",
    "在实验室里，我们测试了一种 **acid**（酸），做了盐和水的 **mixture**（混合物），还搭了一个 **circuit**（电路）点亮小灯。老师讲了居里夫人如何发现 **radium**（镭），它会发出 **radiation**（辐射），以及 X **rays**（射线）怎样穿透皮肤。这些词帮你谈论科学。",
  ),
  prerequisites: ["b2-words-research-2"],
  words: [
    word(
      "acid acids",
      "a liquid chemical that can burn things; sour",
      "酸；酸的",
      "Lemon juice contains {acid}.|ray radium | Be careful: this {acid} can burn your skin.|ray mixture | {Acid} rain damages forests and buildings.|Ray Radium",
      "ray radium",
    ),
    word(
      "radiation",
      "energy sent out as rays or waves, especially the dangerous kind from nuclear material",
      "辐射",
      "Too much {radiation} can cause cancer.|mixture acid | The sun sends out {radiation} in the form of light and heat.|acid mixture | Workers wear special suits to protect them from {radiation}.|acid circuit",
      "mixture acid",
    ),
    word(
      "radium",
      "a rare white metal that gives off radiation",
      "镭",
      "Marie Curie discovered {radium} in 1898.|acid diamond | {Radium} glows in the dark.|Acid Diamond | {Radium} was once used to paint watch faces.|Acid Diamond",
      "acid diamond",
    ),
    word(
      "ray rays",
      "a narrow line of light or energy",
      "光线；射线",
      "A {ray} of sunlight came through the window.|circuit mixture | X-{rays} let doctors see your bones.|circuits mixtures | There's a {ray} of hope: the doctors think she'll get better.|circuit diamond",
      "circuit mixture",
    ),
    word(
      "mixture mixtures",
      "something made by mixing two or more things",
      "混合物",
      "Pour the {mixture} into the pan and bake for 30 minutes.|ray circuit | Air is a {mixture} of gases.|ray diamond | I felt a {mixture} of joy and fear.|ray circuit",
      "ray circuit",
    ),
    word(
      "pure purer purest",
      "not mixed with anything else; clean; complete",
      "纯的；纯净的；完全的",
      "This ring is made of {pure} gold.|acid botanical | The air in the mountains is clean and {pure}.|botanical acid | We met by {pure} chance.|botanical acid",
      "acid botanical",
    ),
    word(
      "circuit circuits",
      "a complete path that electricity flows around; a journey or track that goes round",
      "电路；环行；赛道",
      "If the {circuit} is broken, the light goes out.|ray mixture | The racing cars went round the {circuit} 50 times.|ray acid | Inside a computer there are thousands of tiny {circuits}.|rays acids",
      "ray mixture",
    ),
    word(
      "botanical",
      "of plants or the study of plants",
      "植物的；植物学的",
      "We visited the {botanical} garden and saw rare trees.|pure acid | She drew {botanical} pictures of flowers and leaves.|pure acid | The {botanical} name of the rose is *Rosa*.|pure acid",
      "pure acid",
    ),
    word(
      "diamond diamonds",
      "a very hard, clear, valuable stone; a shape with four equal sides like ◆",
      "钻石；菱形",
      "{Diamonds} are the hardest stones in the world.|Acids Rays | She wore a {diamond} ring.|ray circuit | Draw a {diamond} shape on the paper.|ray circuit",
      "ray circuit",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *acid* is a chemical that can burn, *pure* means not mixed with anything, and a *mixture* is things mixed together. A *diamond* is a very hard, valuable stone.",
        "*acid* 是酸，*pure* 是纯的，*mixture* 是混合物。*diamond* 是钻石。",
      ),
      meaning: t(
        "A *ray* is a narrow line of light or energy, *radiation* is energy sent out as rays, and *radium* is a metal that gives it off. A *circuit* is a path for electricity, and *botanical* means of plants.",
        "*ray* 是光线、射线，*radiation* 是辐射，*radium* 是镭。*circuit* 是电路，*botanical* 是植物的。",
      ),
      spell: t(
        "*Circuit* is said SUR · kit, *diamond* has three syllables, and *radium* ends in -ium.",
        "*circuit* 读 SUR · kit，*diamond* 有三个音节，*radium* 以 -ium 结尾。",
      ),
    },
    notes: `
      acid|lemon juice;burning skin;rain that damages forests|an acid is a chemical that can burn, sour like lemon; a base is the opposite of an acid|acid 是酸；base 是碱|ray/Ray=a ray is a line of light, not something in lemon juice=ray 是光线;radium=radium is a metal that gives off radiation, not something in rain=radium 是镭;mixture=*this mixture* could be anything, but *acid* is what burns skin=mixture 是混合物|acid rain · citric acid|*acid* has c said s: ASS · id|*acid* 读 ASS · id
      radiation|cancer;the sun's light and heat;special suits|radiation is energy sent out as rays; a ray is one line of light|radiation 是辐射；ray 是射线|mixture=a mixture is things mixed together, and the sun doesn't send one out=mixture 是混合物;acid=acid burns but doesn't come from the sun as light=acid 是酸;circuit=a circuit is a path for electricity, and suits don't protect from it=circuit 是电路|nuclear radiation · radiation from the sun|*radiation* comes from *radiate*, to send out|*radiation* 来自 *radiate*
      radium|Marie Curie in 1898;glowing in the dark;painting watches|radium is a rare metal that gives off radiation; uranium is another metal like it|radium 是镭；uranium 是铀|acid/Acid=acid is a sour liquid that was known long before 1898, and it doesn't glow=acid 是酸;diamond/Diamond=a diamond is a stone that shines in light, not one that glows in the dark=diamond 是钻石|discover radium · radium paint|*radium* ends in -ium, like other elements such as *sodium*|*radium* 和 *sodium* 等元素一样以 -ium 结尾
      ray|sunlight through a window;seeing bones;hope|a ray is a narrow line of light; radiation is the energy itself|ray 是光线；radiation 是辐射|circuit/circuits=a circuit is a path for electricity, not light through a window=circuit 是电路;mixture/mixtures=*X-mixtures* aren't a thing doctors use=mixture 是混合物;diamond=*a diamond of hope* isn't English=diamond 是钻石|a ray of hope · X-rays|*ray* rhymes with *day*|*ray* 和 *day* 押韵
      mixture|pouring into a pan;gases in the air;joy and fear|a mixture is things mixed together; a compound is a chemical made of joined elements|mixture 是混合物；compound 是化合物|ray=a ray is a line of light, and you can't pour it into a pan=ray 是光线;circuit=a circuit is a path for electricity, not gases or feelings=circuit 是电路;diamond=a diamond is one stone, not several gases=diamond 是钻石|a mixture of · cake mixture|*mixture* is *mix* + -ture, like *picture*|*mixture* 是 *mix* 加 -ture
      pure|gold in a ring;mountain air;meeting by chance|pure means not mixed, clean or complete; a mixture is the opposite|pure 是纯的；mixture 是混合物|acid=acid gold would burn your finger, and *acid air* is not clean=acid 是酸的;botanical=botanical means of plants, not gold or air=botanical 是植物的|pure water · by pure chance|*pure* gives *purity*, and rhymes with *cure*|*pure* 和 *cure* 押韵
      circuit|a light going out;racing cars;inside a computer|a circuit is a path for electricity or a track that goes round; a ray is a line of light|circuit 是电路、赛道；ray 是射线|ray/rays=a ray is a line of light, not a path for current or a race track=ray 是光线;mixture=a mixture is things mixed, and you can't break it so a light goes out=mixture 是混合物;acid/acids=cars don't drive round acid, and computers aren't full of acid=acid 是酸|an electric circuit · a racing circuit|*circuit* has a silent u and i: SUR · kit|*circuit* 读 SUR · kit
      botanical|a garden of rare trees;pictures of flowers;the name of the rose|botanical means of plants and their study; biological means of all living things|botanical 是植物的；biological 是生物的|pure=a pure garden isn't English, and *pure pictures* aren't about plants=pure 是纯的;acid=an acid garden would burn the trees=acid 是酸的|a botanical garden · botanical drawings|*botanical* comes from *botany*, the study of plants|*botanical* 来自 *botany*（植物学）
      diamond|the hardest stones;a ring;a shape on paper|a diamond is a hard clear stone or a shape with four equal sides; a crystal is any clear stone|diamond 是钻石、菱形；crystal 是水晶|Acids=acids are liquids, not hard stones=acid 是酸;Rays/ray=rays are lines of light, and you can't wear one on a ring=ray 是光线;circuit=a circuit is a path for electricity, not a shape drawn with four sides=circuit 是电路|a diamond ring · diamond-shaped|*diamond* has three syllables: DIE · a · mond|*diamond* 有三个音节：DIE · a · mond
    `,
  },
});

const places = vocabularyTopic({
  id: "b2-words-aboard-and-elsewhere",
  title: t("Aboard and Elsewhere", "在船上和在别处"),
  summary: t(
    "Aboard and airlines; distant and elsewhere; zones and edges; arches; apart and alongside.",
    "登机登船和航空公司；遥远的和在别处；区域和边缘；拱门；分开和在旁边。",
  ),
  intro: t(
    "Our **airline** flew us to a **distant** city in another time **zone**. We walked under a stone **arch**, sat at the **edge** of the river, and took a boat that sailed **alongside** the old walls. Welcome **aboard**! These words help you talk about places and travel.",
    "**airline**（航空公司）把我们送到另一个时 **zone**（区）的 **distant**（遥远）城市。我们走过石 **arch**（拱门），坐在河 **edge**（边），又乘船 **alongside**（沿着）古城墙航行。欢迎 **aboard**（登船）！这些词帮你谈论地方和旅行。",
  ),
  prerequisites: ["b2-words-tourism"],
  words: [
    word(
      "aboard",
      "on or onto a ship, plane, train or bus",
      "在船（飞机、火车）上",
      "All passengers are now {aboard}, and the plane is ready to leave.|apart elsewhere | Welcome {aboard} this train to Beijing.|apart alongside | There were 300 people {aboard} the ship.|apart elsewhere",
      "apart elsewhere",
    ),
    word(
      "airline airlines",
      "a company that flies planes carrying passengers",
      "航空公司",
      "Which {airline} are you flying with?|zone arch | The {airline} lost my suitcase.|zone edge | Cheap {airlines} have made flying popular.|zones arches",
      "zone arch",
    ),
    word(
      "distant",
      "far away in space or time; not friendly",
      "遥远的；冷淡的",
      "They travelled to a {distant} land across the ocean.|apart aboard | In the {distant} past, dinosaurs lived here.|aboard apart | After the argument, she was cold and {distant}.|aboard elsewhere",
      "apart aboard",
    ),
    word(
      "elsewhere",
      "in, at or to another place",
      "在别处",
      "This shop is too expensive: let's look {elsewhere}.|aboard apart | In Beijing it's sunny, but {elsewhere} it's raining.|aboard apart | He lives in Shanghai, but his family lives {elsewhere}.|aboard alongside",
      "aboard apart",
    ),
    word(
      "zone zones",
      "an area with a particular use or feature",
      "区域；地带",
      "You can't park in this {zone}.|arch edge | Beijing and London are in different time {zones}.|arches edges | The army kept people out of the war {zone}.|arch airline",
      "arch edge",
    ),
    word(
      "edge edges",
      "the outside end or line of something",
      "边缘；边",
      "Don't stand so close to the {edge} of the cliff!|zone arch | They live on the {edge} of the town.|arch airline | The {edge} of the knife is very sharp.|zone arch",
      "zone arch",
    ),
    word(
      "arch arches",
      "a curved structure, often over a door or under a bridge",
      "拱；拱门",
      "The bridge has three stone {arches}.|zones edges | We walked under the {arch} into the garden.|zone edge | The Arc de Triomphe is a huge {arch} in Paris.|zone airline",
      "zone edge",
    ),
    word(
      "apart",
      "separated by distance or time; into pieces",
      "相隔；分开；成碎片",
      "The two towns are 20 kilometres {apart}.|aboard elsewhere | He took the clock {apart} to fix it.|aboard alongside | My parents live {apart} now.|aboard alongside",
      "aboard elsewhere",
    ),
    word(
      "alongside",
      "next to, beside; together with",
      "在旁边；与……一起",
      "The boat came {alongside} the ship.|apart elsewhere | A path runs {alongside} the river.|apart aboard | I worked {alongside} her for ten years.|apart elsewhere",
      "apart elsewhere",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Aboard* means on a ship, plane or train, and an *airline* is a company that flies passengers. *Distant* means far away, and *elsewhere* means in another place.",
        "*aboard* 是在船上、机上，*airline* 是航空公司。*distant* 是遥远的，*elsewhere* 是在别处。",
      ),
      meaning: t(
        "A *zone* is an area with a use, an *edge* is the outside line of something, and an *arch* is a curved structure. *Apart* means separated, and *alongside* means next to.",
        "*zone* 是区域，*edge* 是边缘，*arch* 是拱。*apart* 是分开，*alongside* 是在旁边。",
      ),
      spell: t(
        "*Aboard* is on a ship and *abroad* is in another country, *edge* ends in dge, and *apart* is one word.",
        "*aboard* 是在船上，*abroad* 是在国外；*edge* 以 dge 结尾；*apart* 是一个词。",
      ),
    },
    notes: `
      aboard|a plane ready to leave;a train to Beijing;300 on a ship|aboard means on a ship, plane or train; abroad means in another country|aboard 是在船上、机上；abroad 是在国外|apart=apart means separated, and passengers aren't separated from the plane=apart 是分开;elsewhere=elsewhere means in another place, but the plane can't leave without them=elsewhere 是在别处;alongside=*welcome alongside* isn't English=alongside 是在旁边|go aboard · all aboard!|*aboard* and *abroad* have the same letters: aboard is on a ship, abroad is in another country|*aboard* 是在船上，*abroad* 是在国外
      airline|flying with one;a lost suitcase;cheap flights|an airline is a company that flies passengers; an airport is where planes land|airline 是航空公司；airport 是机场|zone/zones=a zone is an area, and an area can't lose a suitcase=zone 是区域;arch/arches=an arch is a curved building part, not a company you fly with=arch 是拱门;edge=an edge is the end of something, not a company=edge 是边缘|an airline ticket · a budget airline|*airline* is *air* + *line*|*airline* 是 *air* 加 *line*
      distant|a land across the ocean;dinosaurs;after an argument|distant means far away or not friendly; near means close|distant 是遥远的、冷淡的；near 是近的|apart=*an apart land* isn't English=apart 不放在名词前;aboard=*aboard* means on a ship, and *the aboard past* isn't English=aboard 是在船上;elsewhere=elsewhere is an adverb of place, not a feeling=elsewhere 是在别处|the distant future · distant relatives|*distant* comes from *distance*|*distant* 来自 *distance*
      elsewhere|an expensive shop;sun and rain;a family|elsewhere means in another place; everywhere means in all places|elsewhere 是在别处；everywhere 是到处|aboard=aboard means on a ship, and you look on a ship for cheaper shops=aboard 是在船上;apart=*look apart* isn't English=apart 是分开;alongside=alongside needs something after it=alongside 后要接名词|look elsewhere · everywhere and elsewhere|*elsewhere* is *else* + *where*: some other where|*elsewhere* 是 *else* 加 *where*
      zone|parking;time in Beijing and London;a war|a zone is an area with a use or feature; a region is a large part of a country|zone 是区域；region 是地区|arch/arches=an arch is a curved structure, and you can't park in it or be in a time arch=arch 是拱门;edge/edges=an edge is the outside line of something, not an area for time=edge 是边缘;airline=an airline is a company, and an army doesn't keep people out of one=airline 是航空公司|a time zone · a no-parking zone|*zone* rhymes with *phone*|*zone* 和 *phone* 押韵
      edge|a cliff;a town;a knife|an edge is the outside end or line of something; the centre is the middle|edge 是边缘；centre 是中心|zone=a zone is a whole area, and you can't fall off one=zone 是区域;arch=an arch is a curved structure, not the sharp part of a knife=arch 是拱;airline=an airline is a company, not part of a town=airline 是航空公司|on the edge of · a sharp edge|*edge* has dge, like *bridge*|*edge* 和 *bridge* 一样以 dge 结尾
      arch|a stone bridge;walking into a garden;the Arc de Triomphe|an arch is a curved structure over an opening; a pillar is a straight post|arch 是拱门；pillar 是柱子|zones/zone=a zone is an area, and a bridge doesn't have three stone areas=zone 是区域;edges/edge=you can't walk under an edge into a garden=edge 是边缘;airline=an airline is a company, not a building in Paris=airline 是航空公司|a stone arch · under the arch|*arch* has ch said as in *chair*|*arch* 的 ch 读音同 *chair*
      apart|two towns;fixing a clock;parents|apart means separated by distance, or into pieces; together means with each other|apart 是分开；together 是一起|aboard=*20 kilometres aboard* isn't English=aboard 是在船上;elsewhere=*20 kilometres elsewhere* isn't how we give a distance between two things=elsewhere 是在别处;alongside=alongside means next to, the opposite of apart=alongside 是在旁边|apart from · fall apart|*apart* is one word: *a* + *part*|*apart* 是一个词
      alongside|a boat and a ship;a path by a river;working together|alongside means next to or together with; apart means separated|alongside 是在旁边、一起；apart 是分开|apart=apart means separated, and *came apart the ship* isn't English=apart 是分开;elsewhere=elsewhere can't have *the ship* after it=elsewhere 后不接名词;aboard=a path can't run aboard a river=aboard 是在船上|alongside the river · work alongside|*alongside* is *along* + *side*|*alongside* 是 *along* 加 *side*
    `,
  },
});

const loss = vocabularyTopic({
  id: "b2-words-ruin-chaos-and-loss",
  title: t("Ruin, Chaos and Loss", "毁坏、混乱和损失"),
  summary: t(
    "Abandon and cease; bury, ruin and sink; starve; chaos; severe and urgent.",
    "抛弃和停止；埋、毁坏和下沉；挨饿；混乱；严重的和紧急的。",
  ),
  intro: t(
    "After the **severe** storm the town was in **chaos**. Boats **sank** in the harbour, the floods **ruined** the crops, and families **abandoned** their homes. The rain finally **ceased**, and the call for food was **urgent**, or the animals would **starve**. These words help you talk about disasters and loss.",
    "**severe**（猛烈的）风暴过后，小镇一片 **chaos**（混乱）。船在港口 **sank**（沉没），洪水 **ruined**（毁了）庄稼，许多家庭 **abandoned**（舍弃）了家园。雨终于 **ceased**（停了），粮食需求 **urgent**（紧急），否则牲畜会 **starve**（饿死）。这些词帮你谈论灾难和损失。",
  ),
  prerequisites: ["b2-words-disasters"],
  words: [
    word(
      "abandon abandons abandoned abandoning",
      "to leave someone or something and never come back; to stop doing something",
      "抛弃；放弃",
      "The sailors had to {abandon} the sinking ship.|bury cease | Someone {abandoned} a puppy by the road.|buried ruined | They {abandoned} the plan because it cost too much.|buried starved",
      "bury cease",
    ),
    word(
      "bury buries buried burying",
      "to put something or someone under the ground",
      "埋；埋葬",
      "The dog {buried} a bone in the garden.|abandoned ceased | They {buried} their grandfather on the hill.|sank ruined | Pirates {buried} the gold on an island.|sank starved",
      "abandon sink",
    ),
    word(
      "ruin ruins ruined ruining",
      "to damage or spoil something completely; the broken remains of a building",
      "毁坏；废墟",
      "The rain {ruined} our picnic.|buried abandoned | We visited the {ruins} of an old castle.|chaos sinks | Don't {ruin} your eyes by reading in the dark.|bury sink",
      "bury sink",
    ),
    word(
      "sink sinks sank sunk sinking",
      "to go down below the surface of water; a basin in a kitchen with taps",
      "下沉；水槽",
      "The Titanic {sank} in 1912.|buried ceased | Wood floats, but stone {sinks}.|ceases buries | Put the dirty dishes in the {sink}.|chaos ruin",
      "bury cease",
    ),
    word(
      "starve starves starved starving",
      "to be ill or die because there is not enough food; to be very hungry",
      "挨饿；饿死",
      "Millions of people {starved} during the famine.|buried sank | When's dinner? I'm {starving}!|burying sinking | The animals will {starve} if the snow doesn't melt.|bury cease",
      "bury cease",
    ),
    word(
      "cease ceases ceased ceasing",
      "to stop",
      "停止",
      "The fighting {ceased} at midnight.|buried sank | The company {ceased} to exist in 2010.|buried starved | It never {ceases} to amaze me how fast children learn.|sinks ruins",
      "bury sink",
    ),
    word(
      "chaos",
      "a state of complete confusion and disorder",
      "混乱",
      "After the storm, the city was in {chaos}.|ruin edge | The children left the room in {chaos}: toys everywhere.|ruin edge | There was {chaos} at the airport when all flights were cancelled.|ruin wisdom",
      "ruin edge",
    ),
    word(
      "severe",
      "very bad or serious; strict and hard",
      "严重的；严厉的",
      "There was {severe} flooding after the typhoon.|urgent gentle | She has a {severe} headache.|urgent decent | The teacher was {severe} with students who were late.|urgent pleasant",
      "urgent gentle",
    ),
    word(
      "urgent",
      "needing to be done or dealt with immediately",
      "紧急的",
      "This is {urgent}: please call me back at once.|severe gentle | The patient needs {urgent} help.|severe gentle | There's an {urgent} message for you.|severe genuine",
      "severe gentle",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *abandon* is to leave for ever or give up, and to *cease* is to stop. To *bury* is to put under the ground, to *ruin* is to spoil completely, and to *sink* is to go down under water.",
        "*abandon* 是抛弃、放弃，*cease* 是停止。*bury* 是埋，*ruin* 是毁坏，*sink* 是下沉。",
      ),
      meaning: t(
        "To *starve* is to suffer or die from no food, and *chaos* is complete disorder. *Severe* means very bad or strict, and *urgent* means needing action now.",
        "*starve* 是挨饿，*chaos* 是混乱。*severe* 是严重的，*urgent* 是紧急的。",
      ),
      spell: t(
        "*Bury* sounds like *berry*, *sink* becomes *sank* and *sunk*, and *chaos* has ch said k.",
        "*bury* 和 *berry* 同音，*sink* 变 *sank*、*sunk*，*chaos* 的 ch 读 k。",
      ),
    },
    notes: `
      abandon|a sinking ship;a puppy by the road;a plan that cost too much|to abandon is to leave and never come back, or to stop; to bury is to put under the ground|abandon 是抛弃、放弃；bury 是埋|bury/buried=to bury is to put in the ground, and you can't bury a sinking ship or a plan=bury 是埋;cease=to cease is to stop, but *cease the ship* isn't English=cease 是停止;ruined=ruining a puppy by the road isn't English=ruin 是毁坏;starved=a plan can't be starved=starve 是挨饿|abandon ship · an abandoned house|*abandon* has stress in the middle: a · BAN · don|*abandon* 重音在 BAN
      bury|a dog and a bone;a grandfather on the hill;pirates and gold|to bury is to put under the ground; to dig is to make a hole|bury 是埋；dig 是挖|abandoned/abandon=abandoning is leaving, but a dog keeps a bone it buries=abandon 是抛弃;ceased=to cease is to stop, and you can't stop a bone=cease 是停止;sank/sink=to sink is to go down in water, not under a hill=sink 是下沉;ruined=ruining is spoiling, not putting gold under ground=ruin 是毁坏;starved=starving is having no food, not hiding gold=starve 是挨饿|bury the dead · buried treasure|*bury* is said like *berry*|*bury* 和 *berry* 同音
      ruin|a picnic in the rain;an old castle;reading in the dark|to ruin is to spoil completely, and ruins are what is left of a building; to repair is to fix|ruin 是毁坏、废墟；repair 是修理|buried/bury=rain can't bury a picnic, and you can't bury your eyes by reading=bury 是埋;abandoned=rain can't decide to leave a picnic=abandon 是放弃;chaos=chaos is great disorder, and has no plural to visit=chaos 是混乱;sinks/sink=a sink is a basin in a kitchen, and your eyes can't sink from reading=sink 是水槽|in ruins · ruin your health|*ruin* has two syllables: ROO · in|*ruin* 有两个音节：ROO · in
      sink|the Titanic;wood and stone;dirty dishes|to sink is to go down under water, and a sink is a kitchen basin; to float is to stay on top|sink 是下沉、水槽；float 是漂浮|buried/buries=a ship can't bury itself, and a stone doesn't put things in the ground=bury 是埋;ceased/ceases=*the Titanic ceased* would mean it stopped, not that it went under water=cease 是停止;chaos=you can't put dishes in great disorder=chaos 是混乱;ruin=a ruin is a broken building, not where you wash dishes=ruin 是废墟|sink to the bottom · the kitchen sink|*sink* has the past *sank* and *sunk*, like *drink*, *drank*, *drunk*|*sink* 变 *sank*、*sunk*，和 *drink* 一样
      starve|a famine;waiting for dinner;animals in the snow|to starve is to suffer or die from no food; to feed is to give food|starve 是挨饿；feed 是喂|buried/burying/bury=to bury is to put in the ground, and *I'm burying* doesn't say you're hungry=bury 是埋;sank/sinking=to sink is to go down in water, not to be hungry=sink 是下沉;cease=*the animals will cease* means they stop, and it doesn't say why=cease 是停止|starve to death · I'm starving|*starve* gives *starvation*|*starve* 的名词是 *starvation*
      cease|fighting at midnight;a company in 2010;never stopping to amaze|to cease is to stop, a formal word; to continue is to go on|cease 是停止；continue 是继续|buried/bury=fighting can't be buried at midnight=bury 是埋;sank/sinks/sink=fighting doesn't go under water, and *never sinks to amaze* isn't English=sink 是下沉;starved=*starved to exist* isn't English=starve 是挨饿;ruins=*never ruins to amaze* isn't English=ruin 是毁坏|cease to exist · a ceasefire|*cease* is said SEESE, and gives *ceasefire*|*cease* 读 SEESE
      chaos|a city after a storm;toys everywhere;cancelled flights|chaos is complete disorder; order is the opposite|chaos 是混乱；order 是秩序|ruin=*in ruins* would be destroyed, but *in ruin* isn't the phrase for disorder=ruin 是毁灭;edge=*in edge* isn't English=edge 是边缘;wisdom=there's no wisdom when all flights are cancelled=wisdom 是智慧|in chaos · total chaos|*chaos* has ch said k: KAY · os|*chaos* 的 ch 读 k：KAY · os
      severe|flooding after a typhoon;a headache;a teacher and late students|severe means very bad or strict; mild means not strong|severe 是严重的、严厉的；mild 是轻微的|urgent=urgent means needing action now, and *urgent with students* isn't English=urgent 是紧急的;gentle=gentle flooding would be weak, not bad=gentle 是温和的;decent=a decent headache isn't English=decent 是像样的;pleasant=a pleasant teacher is friendly, not hard on late students=pleasant 是和蔼的|severe weather · severe damage|*severe* has stress at the end: se · VEER|*severe* 重音在后：se · VEER
      urgent|calling back at once;a patient needing help;a message|urgent means needing action now; important means mattering a lot|urgent 是紧急的；important 是重要的|severe=*severe* is for how bad something is, not how fast to act=severe 是严重的;gentle=gentle help is kind, not fast=gentle 是温和的;genuine=a genuine message is real, not one to read now=genuine 是真正的|urgent action · urgently|*urgent* has g said *j*: UR · jent|*urgent* 的 g 读 j
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [great, good, science, places, loss].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [great, good, science, places, loss].map((v) => v.batch);
