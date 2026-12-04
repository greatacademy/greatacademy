// C1 words of warmth and care: love and kindness, and the care of family and guests
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const warmth = vocabularyTopic({
  id: "c1-words-warmth-and-care-1",
  title: t("Warmth and care, 1", "温情与关怀（一）"),
  summary: t(
    "Love and kindness: affectionate, kindhearted, adore and doting; tenderness, warmhearted and lovingly; appreciative, admirable and generosity.",
    "爱与善良：充满深情的、有爱心的、热爱和溺爱的；温柔、热心的和充满爱意地；感激的、令人钦佩的和慷慨。",
  ),
  intro: t(
    "An **affectionate** dog loves to be cuddled, and a **kindhearted** nurse looks after people gently. Children **adore** a grandmother they love very much, and **doting** grandparents give a baby too many toys. **Tenderness** is gentle love, a **warmhearted** person is kind and friendly, and you do something **lovingly** when you do it with love. An **appreciative** audience shows that it enjoyed something, **admirable** courage deserves respect, and **generosity** is being willing to give.",
    "**affectionate**（充满深情的）狗喜欢被拥抱，**kindhearted**（心地善良的）护士温柔地照顾病人。孩子们 **adore**（非常喜爱）他们深爱的奶奶，**doting**（溺爱的）祖父母给宝宝买太多玩具。**tenderness**（温柔）是轻柔的爱，**warmhearted**（热心的）人善良友好，带着爱去做事就是 **lovingly**（充满爱意地）。**appreciative**（感激的）观众表现出他们很喜欢，**admirable**（令人钦佩的）勇气值得尊敬，**generosity**（慷慨）是乐于给予。",
  ),
  prerequisites: ["c1-words-anger-and-contempt-2"],
  words: [
    word(
      "affectionate affectionately",
      "showing love and fondness",
      "充满深情的；亲切的",
      "Our dog is very {affectionate} and loves to be cuddled.|hostile distant | She gave her grandson an {affectionate} hug.|unfriendly indifferent | He spoke {affectionately} about his first teacher.|coldly bitterly",
      "affection effective",
    ),
    word(
      "kindhearted",
      "kind, gentle and wanting to help others",
      "好心的；心地善良的",
      "She is a {kindhearted} nurse who sits with lonely patients.|careless heartless | We live in a {kindhearted} town where neighbors help each other.|careless heartless | It was {kindhearted} of you to visit me when I was ill.|careless heartless",
      "kindness kingdom",
    ),
    word(
      "adore adores adored adoring",
      "to love someone very much; to like something very much",
      "非常喜爱；爱慕",
      "The children {adore} their grandmother.|despise ignore | She {adores} chocolate cake.|despises ignores | The {adoring} fans waited for hours outside the hotel.|despising ignoring",
      "adorn admire",
    ),
    word(
      "doting",
      "showing too much love, often by giving too much",
      "溺爱的；宠爱的",
      "The {doting} grandparents bought the baby far too many toys.|neglectful stingy | He is a {doting} father who never misses his daughter's games.|neglectful stingy | Her {doting} aunt spoiled her with sweets.|neglectful stingy",
      "dotted dating",
    ),
    word(
      "tenderness",
      "gentle, loving care; being soft to touch or eat",
      "温柔；柔软",
      "She held the newborn kitten with great {tenderness}.|roughness hostility | There was {tenderness} in his voice as he spoke of his mother.|roughness hostility | The {tenderness} of the meat made it easy to cut.|toughness roughness",
      "tender tendency",
    ),
    word(
      "warmhearted warm-hearted",
      "kind, friendly and generous",
      "热心的；心地善良的",
      "The {warmhearted} old man gave his coat to a stranger in the snow.|cold-hearted stingy | She is {warmhearted} and makes everyone feel welcome.|cold-hearted stingy | Thanks to {warmhearted} volunteers, every child got a present.|cold-hearted stingy",
      "warm-blooded lighthearted",
    ),
    word(
      "lovingly",
      "with love and care",
      "充满爱意地；钟爱地",
      "She {lovingly} wrapped the gift for her mother.|carelessly angrily | He looked {lovingly} at his newborn son.|coldly angrily | The old car was {lovingly} restored by hand.|carelessly angrily",
      "lovely loving",
    ),
    word(
      "appreciative appreciatively",
      "showing that you are grateful or that you enjoy something",
      "感激的；欣赏的",
      "The audience was {appreciative} and clapped for a long time.|ungrateful hostile | I'm very {appreciative} of all your help.|ungrateful hostile | The {appreciative} guests thanked the cook again and again.|ungrateful hostile",
      "appreciate approximate",
    ),
    word(
      "admirable admirably",
      "deserving respect and praise",
      "令人钦佩的；值得赞扬的",
      "Her patience with the little ones is {admirable}.|shameful disgraceful | He showed {admirable} courage in saving the boy from the river.|shameful disgraceful | It's {admirable} that she volunteers every weekend.|shameful disgraceful",
      "admiring adorable",
    ),
    word(
      "generosity",
      "the quality of being willing to give money, time or help",
      "慷慨；大方",
      "Thanks to the {generosity} of our neighbors, we had food after the fire.|greed stinginess | She is famous for her {generosity}: she gives half her money to charity.|greed stinginess | His {generosity} with his time helped many students.|greed stinginess",
      "generous generation",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Affectionate* shows love, *kindhearted* means kind and gentle, you *adore* what you love very much, and *doting* love gives too much.",
        "*affectionate* 表现出爱意，*kindhearted* 是心地善良的，*adore* 是非常喜爱，*doting* 的爱给予过多。",
      ),
      meaning: t(
        "*Tenderness* is gentle love, *warmhearted* is kind, *lovingly* is with love, *appreciative* is grateful, *admirable* deserves respect, and *generosity* gives.",
        "*tenderness* 是温柔的爱，*warmhearted* 是善良，*lovingly* 是充满爱意地，*appreciative* 是感激，*admirable* 值得尊敬，*generosity* 是慷慨给予。",
      ),
      spell: t(
        "*Adore* is not *adorn*; *admirable* drops the e of *admire*; *generosity* drops the u of *generous*.",
        "*adore* 不是 *adorn*；*admirable* 去掉了 *admire* 的 e；*generosity* 去掉了 *generous* 的 u。",
      ),
    },
    notes: `
      affectionate|a dog that loves cuddles;a hug for a grandson;speaking of a first teacher|affectionate shows love; effective works well|affectionate 是充满深情的；effective 是有效的|hostile=a dog that loves to be cuddled isn't unfriendly and angry=hostile 是敌对的;distant=a dog that loves cuddles doesn't keep away=distant 是冷淡的;unfriendly=a grandmother's hug isn't unkind=unfriendly 是不友好的;indifferent=a hug for a grandson isn't uncaring=indifferent 是冷漠的;coldly=speaking of a beloved first teacher isn't done without warmth=coldly 是冷淡地;bitterly=fond memories of a teacher aren't full of resentment=bitterly 是怨恨地|an affectionate hug · speak affectionately|*affection* gives *affectionate*|*affection* 派生 *affectionate*
      kindhearted|a nurse with lonely patients;neighbors helping;a visit to someone ill|kindhearted is gentle and good; kindness is the quality itself|kindhearted 是心地善良的；kindness 是善良这种品质|careless=a nurse who sits with lonely patients doesn't neglect them=careless 是粗心的;heartless=neighbors who help each other and a visit to someone ill aren't cruel=heartless 是无情的|a kindhearted nurse · kindhearted of you|*kind* + *heart* gives *kindhearted*|*kind* 加 *heart* 构成 *kindhearted*
      adore|grandmother;chocolate cake;fans waiting for hours|adore is to love very much; adorn is to decorate|adore 是非常喜爱；adorn 是装饰|despise/despises/despising=fans who wait for hours don't hate the star, and children don't hate a loved grandmother=despise 是鄙视;ignore/ignores/ignoring=fans waiting for hours aren't paying no attention=ignore 是忽视|adore chocolate · adoring fans|*adore* is not *adorn*|*adore* 不是 *adorn*
      doting|too many toys;never missing a game;sweets from an aunt|doting gives too much love; dotted has small spots|doting 是溺爱的；dotted 是有点的|neglectful=grandparents who buy too many toys and a father at every game don't fail to look after a child=neglectful 是疏忽的;stingy=an aunt who spoils with sweets isn't mean with money=stingy 是吝啬的|doting grandparents · a doting father|*dote* gives *doting*|*dote* 派生 *doting*
      tenderness|a newborn kitten;a voice about a mother;meat easy to cut|tenderness is gentle love; a tendency is a habit|tenderness 是温柔；tendency 是倾向|roughness=you don't hold a newborn kitten roughly, and tough meat isn't rough=roughness 是粗暴;hostility=a voice speaking of a mother isn't angry=hostility 是敌意;toughness=tough meat is hard to cut=toughness 是坚韧|with tenderness · tenderness in his voice|*tender* + *-ness*|*tender* 加 *-ness*
      warmhearted|a coat for a stranger;making everyone welcome;volunteers and presents|warmhearted is kind and generous; lighthearted is cheerful|warmhearted 是热心的；lighthearted 是轻松愉快的|cold-hearted=giving a coat to a stranger isn't unkind=cold-hearted 是冷酷的;stingy=volunteers giving every child a present aren't mean with money=stingy 是吝啬的|warmhearted volunteers · kind and warmhearted|also *warm-hearted*|也写作 *warm-hearted*
      lovingly|a gift for a mother;a newborn son;an old car restored|lovingly is with love; lovely is beautiful|lovingly 是充满爱意地；lovely 是可爱的|carelessly=a gift for your mother and a car restored by hand aren't done without care=carelessly 是粗心地;angrily=a father looking at his newborn son isn't angry=angrily 是生气地;coldly=a father doesn't look at his newborn without warmth=coldly 是冷淡地|lovingly made · look lovingly at|*loving* + *-ly*|*loving* 加 *-ly*
      appreciative|clapping a long time;all your help;guests thanking a cook|appreciative is grateful; appreciate is the verb|appreciative 是感激的；appreciate 是动词|ungrateful=guests who thank the cook again and again are grateful=ungrateful 是忘恩负义的;hostile=an audience that clapped for a long time isn't unfriendly=hostile 是敌对的|appreciative of · an appreciative audience|*appreciate* gives *appreciative*|*appreciate* 派生 *appreciative*
      admirable|patience with little ones;courage at a river;volunteering every weekend|admirable deserves respect; adorable is sweet and lovable|admirable 是令人钦佩的；adorable 是可爱的|shameful=patience, courage and volunteering are not things to be ashamed of=shameful 是可耻的;disgraceful=saving a boy from a river isn't very bad behavior=disgraceful 是不光彩的|admirable courage · admirably patient|*admire* + *-able*, the e dropped|*admire* 加 *-able*，去掉 e
      generosity|food after a fire;half her money to charity;time for students|generosity is giving; generous is the adjective|generosity 是慷慨；generous 是形容词|greed=giving half your money away isn't wanting more for yourself=greed 是贪婪;stinginess=neighbors who gave food after the fire weren't mean=stinginess 是吝啬|the generosity of · thanks to her generosity|*generous* gives *generosity*: the u drops|*generous* 派生 *generosity*：去掉 u
    `,
  },
});

const family = vocabularyTopic({
  id: "c1-words-warmth-and-care-2",
  title: t("Warmth and care, 2", "温情与关怀（二）"),
  summary: t(
    "Comfort, guests and family: hospitable, reassure, sympathize, condolence and heartfelt; filial, paternal, maternal and parental; babysit.",
    "安慰、待客与家庭：好客的、使安心、同情、吊唁和衷心的；孝顺的、父亲的、母亲的和父母的；临时照看孩子。",
  ),
  intro: t(
    "**Hospitable** hosts welcome guests warmly. To **reassure** someone is to make them less worried, and to **sympathize** is to understand someone's sadness. A **condolence** is a message of sympathy when someone has died, and **heartfelt** thanks are deep and sincere. **Filial** love is a child's love for parents. Your **paternal** grandmother is your father's mother, and your **maternal** grandmother is your mother's mother. **Parental** permission comes from a parent, and to **babysit** is to look after children while their parents are out.",
    "**hospitable**（好客的）主人热情欢迎客人。**reassure**（使安心）是让人不那么担心，**sympathize**（同情）是理解别人的悲伤。**condolence**（吊唁）是有人去世时表示慰问的话，**heartfelt**（衷心的）感谢深切而真诚。**filial**（孝顺的）爱是子女对父母的爱。**paternal**（父亲一方的）祖母是父亲的母亲，**maternal**（母亲一方的）外婆是母亲的母亲。**parental**（父母的）许可来自父母，**babysit**（临时照看孩子）是在父母外出时照看孩子。",
  ),
  prerequisites: ["c1-words-warmth-and-care-1"],
  words: [
    word(
      "hospitable",
      "friendly and welcoming to guests; good for living things to grow in",
      "好客的；适宜的",
      "The villagers were {hospitable} and invited us to dinner.|unwelcoming hostile | Our {hospitable} hosts gave us their best room.|unwelcoming hostile | The cold, dry desert is not {hospitable} to most plants.|unwelcoming hostile",
      "hospital hostile",
    ),
    word(
      "reassure reassures reassured reassuring reassurance",
      "to make someone feel less worried",
      "使安心；安慰",
      "The doctor {reassured} me that the cut would heal quickly.|alarmed frightened | Her smile {reassured} the nervous children.|alarmed frightened | The pilot's calm voice was {reassuring}.|alarming frightening",
      "ensure insure",
    ),
    word(
      "sympathize sympathizes sympathized sympathizing sympathise",
      "to understand and feel sorry for someone's problems; to agree with an idea",
      "同情；赞同",
      "I {sympathize} with you: I also failed my driving test the first time.|scorn mock | She {sympathized} with her friend whose cat had run away.|scorned mocked | It's easy to {sympathize} with the hero of the story.|scorn mock",
      "sympathy symbolize",
    ),
    word(
      "condolence condolences",
      "a message of sympathy for someone whose family member or friend has died",
      "吊唁；慰问",
      "We sent our {condolences} to the family after the funeral.|congratulations compliments | Please accept my {condolences} on the loss of your grandfather.|congratulations compliments | She wrote a letter of {condolence} to her teacher's family.|congratulation compliment",
      "consolation congratulations",
    ),
    word(
      "heartfelt",
      "deeply and sincerely felt",
      "衷心的；真诚的",
      "Please accept our {heartfelt} thanks for your help.|halfhearted insincere | He gave a {heartfelt} apology and promised to do better.|halfhearted insincere | The {heartfelt} letter made her mother cry with joy.|halfhearted insincere",
      "heartbroken heartless",
    ),
    word(
      "filial",
      "about how a son or daughter should behave toward parents",
      "子女的；孝顺的",
      "In many cultures, {filial} duty means caring for your parents when they are old.|paternal maternal | {Filial} respect for parents is an important value in Chinese tradition.|Paternal Maternal | He visited his elderly parents every week out of {filial} love.|paternal maternal",
      "final familiar",
    ),
    word(
      "paternal",
      "of a father; related through your father",
      "父亲的；父系的",
      "My {paternal} grandmother is my father's mother.|maternal filial | He took a {paternal} interest in the young players, like a father.|maternal filial | She has red hair from her father's side, the {paternal} side of the family.|maternal filial",
      "parental patron",
    ),
    word(
      "maternal",
      "of a mother; related through your mother",
      "母亲的；母系的",
      "My {maternal} grandfather is my mother's father.|paternal filial | The cat showed strong {maternal} care for her kittens.|paternal filial | {Maternal} love helped the mother bird protect her chicks.|Paternal Filial",
      "material matron",
    ),
    word(
      "parental",
      "of a parent or parents",
      "父母的；双亲的",
      "Children under twelve need {parental} permission to join the club.|filial childish | Some games carry a warning that {parental} guidance is advised.|filial childish | Good {parental} care helps babies grow strong.|filial childish",
      "paternal parent",
    ),
    word(
      "babysit babysits babysat babysitting babysitter babysitters",
      "to look after children while their parents are out",
      "临时照看孩子",
      "She {babysits} for her neighbors to earn pocket money.|sympathizes reassures | Can you {babysit} my little brother on Saturday night?|sympathize reassure | The {babysitter} read the children a story and put them to bed.|potter presenter",
      "babyish sit",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Hospitable* welcomes guests, *reassure* makes less worried, *sympathize* understands sadness, *condolences* comfort after a death, and *heartfelt* is sincere.",
        "*hospitable* 欢迎客人，*reassure* 让人安心，*sympathize* 理解悲伤，*condolences* 是丧事慰问，*heartfelt* 是真诚的。",
      ),
      meaning: t(
        "*Filial* is a child toward parents, *paternal* is the father's side, *maternal* is the mother's side, *parental* is of parents, and to *babysit* is to mind children.",
        "*filial* 是子女对父母的，*paternal* 是父亲一方，*maternal* 是母亲一方，*parental* 是父母的，*babysit* 是临时照看孩子。",
      ),
      spell: t(
        "*Paternal* is the father's side and *maternal* the mother's: p for papa, m for mama; *babysat* is the past of *babysit*.",
        "*paternal* 是父亲一方，*maternal* 是母亲一方：p 对应 papa，m 对应 mama；*babysat* 是 *babysit* 的过去式。",
      ),
    },
    notes: `
      hospitable|dinner for strangers;the best room;a desert and plants|hospitable welcomes guests; a hospital cares for the sick|hospitable 是好客的；hospital 是医院|unwelcoming=villagers who invite you to dinner are welcoming, and *not unwelcoming* doesn't fit a cold, dry desert=unwelcoming 是不友好的;hostile=hosts who give you their best room aren't unfriendly, and *not hostile* doesn't fit a dry desert=hostile 是敌对的|hospitable hosts · hospitable to|*hospitable* is HOS · pit · uh · bul|*hospitable* 读 HOS · pit · uh · bul
      reassure|a cut that would heal;nervous children;a pilot's calm voice|reassure removes worry; ensure makes certain|reassure 是使安心；ensure 是确保|alarmed/alarming=a doctor saying a cut will heal and a calm voice don't frighten you=alarm 是使惊慌;frightened/frightening=a smile doesn't scare nervous children=frighten 是使害怕|reassure someone · a reassuring voice|*re-* + *assure*|*re-* 加 *assure*
      sympathize|a failed driving test;a friend's runaway cat;the hero of a story|sympathize understands sadness; sympathy is the feeling|sympathize 是同情；sympathy 是同情心|scorn/scorned=sharing that you failed too isn't looking down on someone=scorn 是轻蔑;mock/mocked=*mocked with her friend* isn't English, and you don't laugh at a lost cat=mock 是嘲笑|sympathize with · deeply sympathize|British *sympathise*|英式拼作 *sympathise*
      condolence|a family after a funeral;the loss of a grandfather;a letter to a teacher's family|condolences are for a death; consolation is comfort for any loss|condolence 是吊唁；consolation 是安慰|congratulations/congratulation=a funeral is not a time for good wishes on success=congratulation 是祝贺;compliments/compliment=a letter after a death isn't praise=compliment 是赞美|send condolences · a letter of condolence|*condolences* is usually plural|*condolences* 常用复数
      heartfelt|thanks for help;an apology and a promise;a letter that made a mother cry|heartfelt is sincere; heartbroken is very sad|heartfelt 是衷心的；heartbroken 是心碎的|halfhearted=thanks you ask someone to accept aren't without feeling=halfhearted 是半心半意的;insincere=a letter that made a mother cry with joy wasn't false=insincere 是不真诚的|heartfelt thanks · a heartfelt apology|*heart* + *felt*|*heart* 加 *felt*
      filial|caring for old parents;respect in Chinese tradition;weekly visits|filial is a child toward parents; final is last|filial 是孝顺的；final 是最后的|paternal/Paternal=duty toward parents is a child's, not a father's=paternal 是父亲的;maternal/Maternal=visiting your parents is a child's love, not a mother's=maternal 是母亲的|filial duty · filial piety|*filial* is FIL · ee · ul|*filial* 读 FIL · ee · ul
      paternal|a father's mother;like a father to young players;red hair from the father's side|paternal is the father's; parental is of parents|paternal 是父亲的；parental 是父母的|maternal=my father's mother isn't on my mother's side=maternal 是母亲的;filial=a coach acting like a father isn't a child's duty=filial 是孝顺的|paternal grandmother · paternal side|p for papa|p 对应 papa
      maternal|a mother's father;a cat with kittens;a mother bird with chicks|maternal is the mother's; material is stuff|maternal 是母亲的；material 是材料|paternal/Paternal=my mother's father isn't on my father's side, and a mother cat's care isn't a father's=paternal 是父亲的;filial/Filial=a mother bird protecting chicks isn't a child's love for parents=filial 是孝顺的|maternal grandfather · maternal love|m for mama|m 对应 mama
      parental|permission for under twelves;guidance for games;care that helps babies|parental is of parents; paternal is of a father|parental 是父母的；paternal 是父亲的|filial=permission and guidance come from parents, not from a child=filial 是孝顺的;childish=*childish guidance* and *childish care* don't help babies grow=childish 是幼稚的|parental permission · parental guidance|*parent* + *-al*|*parent* 加 *-al*
      babysit|pocket money from neighbors;a little brother on Saturday;a story and bed|babysit is minding children; a babysitter is the person|babysit 是临时照看孩子；babysitter 是保姆|sympathizes/sympathize=you don't earn money by feeling sorry for neighbors, and you can't feel sorry for a brother for a night=sympathize 是同情;reassures/reassure=making someone less worried isn't looking after children=reassure 是使安心;potter=a potter makes pots, not puts children to bed=potter 是陶工;presenter=a TV presenter doesn't put children to bed=presenter 是主持人|babysit for · a babysitter|past: *babysat*|过去式：*babysat*
    `,
  },
});

/** topics are the word topics of warmth and care. */
export const topics: readonly TopicDef[] = [warmth, family].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [warmth, family].map((v) => v.batch);
