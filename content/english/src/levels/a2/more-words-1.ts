// More words of A2: words of the Ministry of Education's level 3 (curriculum §16.5) that B1 and B2 taught, brought
// down into topics placed in the A2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const feelings = vocabularyTopic({
  id: "a2-words-feelings-and-character",
  title: t("Feelings and Character", "感受和性格"),
  summary: t(
    "Fear, joy, courage and stress; shy, honest and careless people; respect, praise and belonging.",
    "害怕、快乐、勇气和压力；害羞、诚实和粗心的人；尊重、表扬和归属。",
  ),
  intro: t(
    "Before the school show I felt **fear** and **stress**, but my teacher gave me **praise** and **courage**. I am **shy**, but I am **honest**, and my friends **respect** me. These words help you talk about how people feel and what they are like.",
    "学校演出前我感到 **fear**（害怕）和 **stress**（压力），可老师给了我 **praise**（表扬）和 **courage**（勇气）。我很 **shy**（害羞），但我 **honest**（诚实），朋友们 **respect**（尊重）我。这些词帮你说出人的感受和性格。",
  ),
  prerequisites: ["a2-words-feelings-2"],
  words: [
    word(
      "fear fears",
      "the feeling you have when you think something bad may happen",
      "恐惧；害怕",
      "Her {fear} of spiders is so strong that she screams when she sees one. | The children were shaking with {fear} as the storm got closer. | You must face your {fears}, the things that frighten you.|joys angers",
      "joy anger",
    ),
    word(
      "joy",
      "great happiness",
      "喜悦；快乐",
      "The baby brought {joy} to the whole family. | She jumped for {joy} when she heard the news. | Music brings {joy} and happiness to many people.",
      "anger fear",
    ),
    word(
      "courage",
      "the ability to do something dangerous or difficult although you are afraid",
      "勇气",
      "It takes {courage} to say no when everyone else says yes. | She showed great {courage} in the fire, going back in to save a child. | He didn't have the {courage} to tell her the truth: he was too afraid.",
      "fear carriage",
      "courageous",
    ),
    word(
      "shy shyer shyest",
      "nervous and uncomfortable with other people, especially new people",
      "害羞的",
      "He was too {shy} to ask her to dance. | She was {shy} at first, but now she talks to everyone. | Don't be {shy}. Come and say hello.",
      "outgoing sociable",
    ),
    word(
      "honest",
      "telling the truth and not stealing or cheating",
      "诚实的",
      "Please be {honest}. Did you break the window?|punctual efficient | A man found my wallet and gave it back with all the money: he was very {honest}.|careless punctual | To be {honest}, I didn't like the film.|punctual flexible",
      "reliable punctual",
    ),
    word(
      "careless",
      "not thinking enough about what you are doing, so that you make mistakes",
      "粗心的",
      "I made some {careless} mistakes in the test.|honest punctual | He's a {careless} driver. He often drives too fast.|reliable punctual | Don't be so {careless} with your money!|punctual flexible",
      "reliable efficient",
    ),
    word(
      "character characters",
      "all the qualities that make a person who they are",
      "性格；品质",
      "Honesty is an important part of her {character}. | It's not in his {character} to lie. | Her brother has a very calm {character}: nothing makes him angry.",
      "habit hobby",
      "personality",
    ),
    word(
      "stress",
      "a feeling of worry because of problems in your life or work",
      "压力",
      "Exams cause a lot of {stress}. | Yoga helps me deal with the {stress} of a busy job. | She's been under a lot of {stress} at work.",
      "mood pulse",
    ),
    word(
      "mind minds",
      "the part of a person that thinks, feels and remembers; to be unhappy about something",
      "头脑；思想；介意",
      "I can't stop thinking about that song: I can't get it out of my {mind}. | She decided to go, then changed her {mind} and stayed at home. | Would you {mind} closing the door, please?|enjoy hate | The best {minds} in the country are working on this problem.|moods pulses",
      "mood pulse",
    ),
    word(
      "respect respects respected respecting",
      "to think well of someone, or to treat people and their ideas politely",
      "尊重；尊敬",
      "You should {respect} the customs of the country you visit and follow them politely. | Everyone {respects} her because she is fair.|ignores expects | Children should {respect} older people and speak to them politely.",
      "ignore expect",
    ),
    word(
      "praise praises praised praising",
      "to say that someone or something is very good",
      "表扬；称赞",
      "The teacher {praised} her for her excellent essay.|blamed criticized | Children need {praise} when they do well, as well as rules. | Everyone {praises} the food at that restaurant: it's delicious.|blames criticizes",
      "blame criticize",
    ),
    word(
      "belong belongs belonged belonging",
      "to feel happy and accepted in a place or a group; to be owned by someone",
      "属于；有归属感",
      "After ten years, I finally feel I {belong} here. | This bag {belongs} to my sister.|prolongs originates | Clubs give young people a sense of {belonging}.|prolonging originating",
      "prolong originate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Fear*, *joy*, *courage* and *stress* are nouns: *full of joy*, *with courage*. *Respect* and *praise* can be nouns or verbs, and *belong* goes with *to*: *it belongs to me*.",
        "*fear*、*joy*、*courage*、*stress* 是名词：*full of joy*、*with courage*。*respect* 和 *praise* 可作名词或动词，*belong* 后接 *to*：*it belongs to me*。",
      ),
      meaning: t(
        "A *shy* person is quiet with new people; an *honest* one tells the truth; a *careless* one makes mistakes by not taking care. Your *character* is what kind of person you are, and your *mind* is where you think.",
        "*shy* 的人见到生人很安静；*honest* 的人说真话；*careless* 的人不小心出错。*character* 是你是怎样的人，*mind* 是你思考的地方。",
      ),
      spell: t(
        "*Courage* has ou and ends in -age; *careless* is *care* and -less; *character* starts with ch said like k; *honest* has a silent h.",
        "*courage* 里有 ou，以 -age 结尾；*careless* 是 *care* 加 -less；*character* 的 ch 读作 k；*honest* 的 h 不发音。",
      ),
    },
    notes: `
      fear|screaming at spiders;shaking as a storm came;things that frighten you|fear is the feeling that something bad may happen; joy is great happiness|fear 是恐惧；joy 是喜悦|joy/joys=joy is great happiness, not the feeling that something bad may happen=joy 是喜悦，不是担心坏事发生;anger/angers=anger is feeling very annoyed, not afraid=anger 是愤怒，不是害怕|a fear of · shaking with fear|*fear* is also a verb: I fear the worst|*fear* 也是动词：I fear the worst
      joy|a baby for the whole family;jumping at good news;music and happiness|joy is great happiness; fear is being afraid|joy 是喜悦；fear 是恐惧|anger=anger is feeling very annoyed, not great happiness=anger 是愤怒，不是喜悦;fear=fear is being afraid, not great happiness=fear 是害怕，不是喜悦|jump for joy · bring joy|adjective *joyful*|形容词 *joyful*
      courage|saying no when everyone else says yes;going back into a fire to save a child;telling the truth despite being afraid|courage is acting although you are afraid; fear is being afraid|courage 是勇气；fear 是恐惧|fear=fear is the feeling of being afraid, the opposite of saying no, going back into a fire or telling the truth=fear 是害怕，和敢于说不、冲回火场或说出真相正相反;carriage=carriage is a vehicle pulled by horses or part of a train, not a quality of a person=carriage 是马车或车厢，不是人的品质|cour · age|cour + age|cour + age
      shy|too nervous to ask someone to dance;quiet at first, then talking to everyone;told to come and say hello|shy means nervous with people; outgoing means liking to meet people|shy 是害羞的；outgoing 是外向的|outgoing=outgoing means liking to meet new people, not nervous with them=outgoing 是外向，不是紧张害羞;sociable=sociable means enjoying company, not nervous with people=sociable 是好交际，不是害羞|too shy to · shy at first|comparative *shyer*|比较级 *shyer*
      honest|a broken window;a wallet given back;not liking the film|honest means telling the truth and not stealing; reliable means you can trust someone to do things|honest 是诚实的；reliable 是可靠的|punctual=punctual means on time, not telling the truth=punctual 是准时，不是诚实;efficient=efficient means working without waste, not telling the truth about a window=efficient 是高效，不是诚实;careless=careless means making mistakes, not giving back all the money=careless 是粗心，不是诚实;flexible=flexible means able to change, not telling the truth=flexible 是灵活，不是诚实|to be honest · an honest answer|silent *h*: *an honest*|*h* 不发音：*an honest*
      careless|mistakes in a test;driving too fast;spending money badly|careless means not thinking, so you make mistakes; efficient means working well|careless 是粗心的；efficient 是高效的|honest=honest means telling the truth, it does not cause mistakes=honest 是诚实，不会造成错误;punctual=punctual means on time, not making mistakes=punctual 是准时，不是粗心;reliable=reliable means trusted, not driving too fast=reliable 是可靠，不会开快车;flexible=flexible means able to change, not wasting money=flexible 是灵活，不是乱花钱|careless mistakes · careless with|*care* + *-less*: without care|*care* 加 *-less*：不小心
      character|honesty as an important part;not one to lie;a brother nothing makes angry|character is the qualities that make you who you are; a hobby is something you enjoy doing|character 是品格；hobby 是爱好|habit=a habit is something you do often, not all the qualities that make you who you are=habit 是习惯，不是品格;hobby=a hobby is something you do for fun, not the qualities that make you who you are=hobby 是业余爱好，不是品格|a calm character · in his character|*character* is also a person in a story|*character* 也指故事里的人物
      stress|worry caused by exams;the worry of a busy job;pressure at work|stress is worry from problems; a mood is how you feel at one time|stress 是压力；mood 是心情|mood/moods=a mood is how you feel at one time, good or bad, not worry from problems=mood 是一时的心情，有好有坏，不是问题带来的担忧;pulse/pulses=a pulse is your heartbeat, not worry=pulse 是心跳，不是担忧|under stress · deal with stress|adjective *stressful*: a stressful job|形容词 *stressful*：a stressful job
      mind|a song you can't stop thinking about;a decision changed;a polite question about the door;the best thinkers|the mind thinks and remembers; a mood is how you feel|mind 是头脑；mood 是心情|mood/moods=a mood is how you feel for a while, not the part of you that thinks, remembers and decides=mood 是一时的心情，不是思考、记忆、做决定的部分;pulse/pulses=a pulse is a heartbeat, not the part that thinks=pulse 是心跳，不是思考的部分;enjoy=asking if someone would enjoy a job is not how you politely ask for help=问别人会不会喜欢做某事，不是礼貌请求帮忙的说法;hate=nobody asks for help by asking whether someone would hate doing it=没有人用“你会不会讨厌做这件事”来请别人帮忙|change your mind · Would you mind …?|*Would you mind* takes -ing: would you mind closing|*Would you mind* 后面用 -ing：would you mind closing
      respect|following the customs of a country politely;a fair person everyone thinks well of;speaking to older people politely|to respect is to think well of someone or treat them politely; to ignore is to pay no attention|respect 是尊重；ignore 是不理会|ignore/ignores=ignore means to pay no attention to someone, the opposite of treating them politely=ignore 是不理会，正好和礼貌对待相反;expect/expects=expect means to think something will happen, not to think well of someone=expect 是预料会发生，不是尊重某人|re · spect|re- + spect, with sp in the middle|re- 加 spect，中间是 sp
      praise|an excellent essay;doing well, as well as rules;delicious food|to praise is to say something is very good; to blame is to say someone caused something bad|praise 是表扬；blame 是责备|blame/blamed/blames=to blame is to say someone caused something bad, not that they did well=blame 是归咎，不是表扬;criticize/criticized/criticizes=to criticize is to say what is bad, not what is very good=criticize 是批评，不是表扬;quarrel=a quarrel is an angry argument, not something children need when they do well=quarrel 是争吵，不是孩子做得好时需要的东西|praise someone for · need praise|*praise* is not *price*|*praise* 不是 *price*
      belong|feeling at home after ten years;a bag owned by a sister;the feeling of being accepted that clubs give|to belong is to feel accepted or to be owned by someone; to prolong is to make something last longer|belong 是有归属感或归某人所有；prolong 是延长|prolong/prolongs/prolonging=prolong means to make something last longer, not to feel accepted or to be owned=prolong 是延长，不是有归属感，也不是归某人所有;originate/originates/originating=originate means to begin or come from somewhere, not to feel at home or to be owned by someone=originate 是起源于，不是有归属感，也不是归某人所有|be · long|be + long, with -ong at the end|be + long，结尾是 -ong
    `,
  },
});

const health = vocabularyTopic({
  id: "a2-words-illness-and-safety",
  title: t("Illness and Safety", "生病和安全"),
  summary: t(
    "Illness, disease and viruses; a sore throat and bleeding; X-rays and medical help; awake, normal and safe; fat and snacks.",
    "疾病和病毒；嗓子疼和流血；X 光和医疗；醒着、正常和安全；脂肪和零食。",
  ),
  intro: t(
    "When I had an **illness**, I couldn't sleep, so I was **awake** all night. My throat was **sore**. The doctor said it was a **virus**, not a bad **disease**, and soon I was **normal** again. These words help you talk about being ill and staying safe.",
    "我生 **illness**（病）的时候睡不着，整夜 **awake**（醒着）。我的嗓子很 **sore**（疼）。医生说是 **virus**（病毒），不是严重的 **disease**（疾病），很快我就 **normal**（恢复正常）了。这些词帮你说出生病和保持安全。",
  ),
  prerequisites: ["a2-words-health"],
  words: [
    word(
      "illness illnesses",
      "the state of being ill; a disease",
      "病；疾病",
      "She missed two weeks of school because of {illness}: she had a bad cold and a high fever. | He died after a long {illness}. | Most childhood {illnesses}, like colds and coughs, are not serious.|injuries accidents",
      "injury accident",
      "disease",
    ),
    word(
      "disease diseases",
      "an illness of people, animals or plants, often a serious one",
      "疾病",
      "Heart {disease} hurts the heart over many years and is common in older people. | Washing your hands stops {diseases} from spreading.|injuries allergies | Some {diseases}, like malaria, are carried by mosquitoes.|injuries allergies",
      "injury allergy",
      "illness",
    ),
    word(
      "virus viruses",
      "a very small living thing that causes illnesses such as colds and flu",
      "病毒",
      "Colds come from {viruses} that pass from person to person.|allergies injuries | The {virus} spread quickly from person to person around the world. | Some medicines don't work against {viruses}, the tiny living things that cause colds.|allergies injuries",
      "allergy injury",
    ),
    word(
      "sore sorer sorest",
      "painful",
      "疼痛的",
      "I have a {sore} throat, and it hurts to talk. | My legs hurt: they are {sore} after the marathon. | My feet are getting {sorer} and hurt more with every step. Let's stop and rest.|dizzier weaker",
      "dizzy swollen",
    ),
    word(
      "bleed bleeds bled bleeding",
      "to lose blood",
      "流血",
      "Your nose is {bleeding}! There's blood on your shirt.|fainting itching | The cut {bled} for a long time, and blood got on the towel.|fainted itched | Press hard on the cut so that it stops {bleeding} and the blood dries.|fainting itching",
      "faint itch",
    ),
    word(
      "x-ray x-rays",
      "a photo of the inside of your body",
      "X 光片",
      "The {x-ray} showed that his arm was broken. | The doctor looked at the {x-ray}, a photo of the inside of my chest. | Dentists take {x-rays} of your teeth.|bandages vaccines",
      "bandage vaccine",
    ),
    word(
      "medical",
      "about medicine and treating illness and injuries",
      "医学的；医疗的",
      "You're bleeding badly, so you need {medical} help from a doctor right away. | Your {medical} records, which list your illnesses, are private. | He had a {medical} check of his heart by a doctor before the race.",
      "healthy weak",
    ),
    word(
      "awake",
      "not sleeping",
      "醒着的",
      "I was still {awake} at midnight, not sleeping at all. | Strong coffee keeps me {awake} at night. | Is the baby {awake} yet? I can hear her playing in her bed.",
      "asleep tired",
    ),
    word(
      "normal",
      "usual and ordinary; what you expect",
      "正常的；平常的",
      "Your temperature is {normal}. You don't have a fever. | It's {normal} to feel nervous before an exam: everyone does. | After the holiday, life went back to {normal}.",
      "high strange",
    ),
    word(
      "safety",
      "the state of being safe from danger",
      "安全",
      "Wear a helmet for your {safety}. | Fire {safety} rules must be followed to stop fires. | The workers were moved to {safety}, away from the flames.",
      "danger harm",
    ),
    word(
      "fat fatter fattest fats",
      "the oily part of food; (of a person or an animal) heavy",
      "脂肪；胖的",
      "This cheese is full of {fat}, so it feels oily. | Our cat is getting {fatter} because he eats too much.|thinner smaller | Some {fats}, like olive oil, are good for you.|fibers sugars",
      "fiber sugar",
    ),
    word(
      "snack snacks",
      "a small amount of food eaten between meals",
      "零食；小吃",
      "I usually have a small {snack}, like an apple, between lunch and dinner. | Nuts are a healthy {snack} to eat between meals. | Don't eat {snacks} like chips between meals, or you won't be hungry for dinner.|desserts meals",
      "dessert meal",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Illness* and *disease* are nouns, and *ill* is the adjective. *Bleed* is a verb: *My knee is bleeding.* *Sore* goes before the body part: *a sore throat*.",
        "*illness* 和 *disease* 是名词，形容词是 *ill*。*bleed* 是动词：*My knee is bleeding.* *sore* 放在身体部位前：*a sore throat*。",
      ),
      meaning: t(
        "A *virus* is too small to see and makes you ill; an *X-ray* is a picture of the inside of your body. *Awake* is not asleep, *normal* is usual, and *safety* is being safe. A *snack* is a small meal between meals.",
        "*virus* 小得看不见，会让人生病；*X-ray* 是身体内部的照片。*awake* 是醒着，*normal* 是正常，*safety* 是安全。*snack* 是两餐之间吃的一点东西。",
      ),
      spell: t(
        "*Bleed* becomes *bled* in the past; *illness* has two l's and two s's; *disease* has ea and s said like z; *X-ray* has a capital X and a hyphen.",
        "*bleed* 的过去式是 *bled*；*illness* 有两个 l、两个 s；*disease* 里有 ea，s 读作 z；*X-ray* 是大写 X 加连字符。",
      ),
    },
    notes: `
      illness|a bad cold and a high fever;a long time before he died;colds and coughs in childhood|illness is being ill; an injury is a hurt part of the body|illness 是生病；injury 是受伤|injury/injuries=an injury is damage from a fall or a crash, not being ill with a fever or a cold=injury 是摔倒或撞车造成的伤，不是发烧感冒之类的病;accident/accidents=an accident is something bad that happens suddenly, like a crash, not a time of being ill=accident 是突然发生的意外，比如撞车，不是一段生病的时间|a long illness · a serious illness|ill + -ness; *disease* often names one kind of illness|ill 加 -ness；*disease* 常指某一种具体的病
      disease|a heart hurt over many years;handwashing that stops the spread;malaria carried by mosquitoes|a disease is an illness that grows or spreads; an injury is damage from an accident|disease 是会发展或传播的疾病；injury 是意外造成的伤|injury/injuries=an injury is damage from a fall or a crash, not an illness that spreads or grows over years=injury 是摔倒或撞车造成的伤，不是会传播或多年发展的疾病;allergy/allergies=an allergy is the body reacting to cats or nuts, not an illness that spreads or is carried by mosquitoes=allergy 是身体对猫或坚果的反应，不是会传播或由蚊子带来的疾病|heart disease · spread a disease|the s in the middle sounds like z: *di-ZEEZ*|中间的 s 读作 z：*di-ZEEZ*
      virus|colds passed from person to person;something spreading around the world;tiny living things that cause colds|a virus is a tiny living thing that causes illness; an allergy is the body reacting to something|virus 是致病的微小生物；allergy 是身体的过敏反应|allergy/allergies=an allergy is the body reacting to cats or nuts, not a tiny living thing that passes between people=allergy 是身体对猫或坚果的反应，不是在人之间传播的微小生物;injury/injuries=an injury is damage from an accident, not a tiny living thing that spreads=injury 是意外造成的伤，不是会传播的微小生物|catch a virus · a computer virus|plural *viruses*, not *viri*|复数是 *viruses*，不是 *viri*
      sore|a throat that hurts to talk;legs that hurt after a marathon;feet that hurt more with every step|sore means painful; swollen means bigger than usual|sore 是疼的；swollen 是肿的|dizzy/dizzier=dizzy means feeling everything turning round, not pain in one part of the body=dizzy 是天旋地转，不是某个部位疼;swollen=swollen means bigger than usual, not painful=swollen 是比平常大，不是疼;weaker=weaker means less strong, not more painful=weaker 是更没力气，不是更疼|a sore throat · sore legs|*sore* means painful; *sorry* is a different word|*sore* 是疼；*sorry* 是另一个词
      bleed|blood on a shirt;blood on a towel;blood that dries|to bleed is to lose blood; to itch is to want to rub your skin|bleed 是流血；itch 是发痒|faint/fainting/fainted=to faint is to fall down and stop being awake, not to lose blood=faint 是晕倒，不是流血;itch/itching/itched=to itch is to want to rub your skin, not to lose blood=itch 是想挠皮肤，不是流血|bleed badly · a bleeding nose|past *bled*|过去式 *bled*
      x-ray|something showing a broken arm;a photo of the inside of my chest;something dentists take of teeth|an x-ray is a photo of the inside of the body; a bandage is cloth|x-ray 是 X 光片；bandage 是绷带|bandage/bandages=a bandage is cloth around a cut, not a photo of the inside of the body=bandage 是包伤口的布，不是身体内部的照片;vaccine/vaccines=a vaccine is a medicine, not a photo=vaccine 是药，不是照片|have an x-ray · a chest x-ray|say the letter *EKS*, so it takes *an*: an x-ray|x 按字母读 *EKS*，所以用 *an*：an x-ray
      medical|help from a doctor for bad bleeding;records that list your illnesses;a check of the heart by a doctor|medical is about doctors and treatment; healthy means well|medical 是医疗的；healthy 是健康的|healthy=healthy means well and strong, not about doctors and treatment=healthy 是身体好，不是和医生、治疗有关;weak=weak means not strong, not about doctors and treatment=weak 是虚弱，不是和医生、治疗有关|medical help · a medical check|*medical* is the adjective; *medicine* is the noun|*medical* 是形容词；名词是 *medicine*
      awake|not sleeping at midnight;strong coffee at night;a baby heard playing|awake means not sleeping; asleep means sleeping|awake 是醒着；asleep 是睡着|asleep=asleep means sleeping, the opposite of awake=asleep 是睡着，和醒着相反;tired=tired means needing sleep, not being awake and active=tired 是需要睡觉，不是醒着在活动|still awake · stay awake|*awake* comes after the verb: the baby is awake|*awake* 放在动词后：the baby is awake
      normal|a temperature with no fever;nerves that everyone feels before an exam;life after a holiday|normal means usual and expected; strange means unusual|normal 是正常的；strange 是奇怪的|high=a high temperature means a fever, not a usual one=high 的体温是发烧，不是正常的;strange=strange means unusual, not what everyone feels=strange 是不寻常的，不是人人都有的|back to normal · perfectly normal|*abnormal* means not normal|*abnormal* 是不正常的
      safety|a helmet that protects you;rules to stop fires;a place away from the flames|safety is being safe from danger; danger is the risk of harm|safety 是安全；danger 是危险|danger=danger is the chance of being hurt, the opposite of a helmet, fire rules or a place away from flames=danger 是危险，和头盔、防火规定、远离火焰的地方正相反;harm=harm is hurt or damage, the opposite of being protected=harm 是伤害，和受到保护正相反|safe · ty|safe + ty, keeping the e|safe + ty，保留 e
      fat|cheese that feels oily;a cat that eats too much;olive oil|fat is the oily part of food; fiber is the rough part of plants|fat 是脂肪；fiber 是纤维|fiber/fibers=fiber is the rough part of plants, not oil=fiber 是植物里粗糙的部分，不是油;sugar/sugars=sugar is sweet, not oily like olive oil=sugar 是甜的，不像橄榄油那样油;thinner=thinner means less heavy, not what happens when you eat too much=thinner 是变瘦，吃太多不会这样;smaller=smaller means less big, not what happens when you eat too much=smaller 是变小，吃太多不会这样|low in fat · get fatter|double t: *fatter, fattest*|双写 t：*fatter、fattest*
      snack|an apple between lunch and dinner;nuts between meals;chips that spoil your dinner|a snack is eaten between meals; a dessert is eaten at the end of a meal|snack 是两餐之间的零食；dessert 是饭后甜点|dessert/desserts=a dessert is sweet food at the end of a meal, not food between meals=dessert 是饭后的甜点，不是两餐之间吃的;meal/meals=a meal is breakfast, lunch or dinner, not a small amount between them=meal 是早中晚饭，不是两餐之间的一点东西|have a snack · a healthy snack|a *snack bar* is a small café|*snack bar* 是小吃店
    `,
  },
});

const work = vocabularyTopic({
  id: "a2-words-school-and-work-tasks",
  title: t("Tasks at School and Work", "学习和工作的任务"),
  summary: t(
    "Classmates, grammar and translating; tasks and reports; achieving, competing and supporting; a position, what it requires, and a master.",
    "同学、语法和翻译；任务和报告；实现、竞争和支持；职位、要求和大师。",
  ),
  intro: t(
    "My **classmate** and I had a **task**: to **translate** a story and write a **report** on it. We **support** each other, so we can **achieve** a lot. These words help you talk about the work you do at school and at a job.",
    "我和 **classmate**（同学）有一个 **task**（任务）：**translate**（翻译）一个故事，再写一份 **report**（报告）。我们互相 **support**（支持），所以能 **achieve**（取得）很多。这些词帮你说出学校里和工作中做的事。",
  ),
  prerequisites: ["a2-words-work-life"],
  words: [
    word(
      "classmate classmates",
      "someone in the same class as you",
      "同班同学",
      "On the school trip, I sat next to my {classmate} Lily, who is in my class. | All twenty of my {classmates} from class 5B came to my birthday party.|principals professors | Ask a {classmate} who sits near you if you don't understand the homework.",
      "principal professor",
    ),
    word(
      "grammar",
      "the rules for putting words together in a language",
      "语法",
      "Check your spelling and {grammar}: every verb must agree with its subject. | Chinese {grammar} has no verb tenses. | She teaches English {grammar}: the rules for tenses, articles and word order.",
      "slang fluency",
    ),
    word(
      "translate translates translated translating",
      "to change words from one language into another",
      "翻译",
      "Can you {translate} this story into English? | The book has been {translated} into thirty languages.|explained copied | She {translates} letters from French into Chinese for a law firm.|explains copies",
      "explain copy",
    ),
    word(
      "task tasks",
      "a piece of work that you must do",
      "任务",
      "My first {task} every morning is to check my email. | Cleaning the kitchen is not an easy {task}. | She gave each of us three {tasks}: wash, dry and put away the plates.|shifts clients",
      "shift client",
    ),
    word(
      "report reports reported reporting",
      "a piece of writing about a subject; to tell someone about something that has happened",
      "报告；汇报",
      "I have to write a {report} on the meeting.|shift client | Please {report} any problems to your manager by telling her at once.|shift schedule | She {reported} the accident to the police.|shifted scheduled",
      "shift task",
    ),
    word(
      "achieve achieves achieved achieving",
      "to succeed in doing something after working hard",
      "实现；达到",
      "She {achieved} her dream of becoming a doctor and now works in a hospital.|abandoned archived | We {achieved} all our goals this year and celebrated our success.|abandoned archived | You can {achieve} anything if you work hard.",
      "abandon archive",
      "accomplish",
    ),
    word(
      "challenge challenges challenged challenging",
      "to question whether something is right or true; to test someone's skill",
      "质疑；挑战",
      "Nobody dared to {challenge} the boss's decision, so it stayed. | The lawyer {challenged} the evidence in court, saying it was false.|acknowledged conceded | Good teachers {challenge} their students to think harder.",
      "acknowledge concede",
      "dispute",
    ),
    word(
      "compete competes competed competing",
      "to try to be more successful than others",
      "竞争；参赛",
      "Small shops can't {compete} with big supermarkets: they can't beat their low prices. | Twenty teams will {compete} for the cup, each hoping to win. | The two companies are {competing} for customers, each trying to offer lower prices.|cooperating combining",
      "cooperate combine",
    ),
    word(
      "position positions",
      "a job in a company",
      "职位",
      "I'm writing to apply for the {position} of shop assistant.|candidate reference | She has a senior {position} in a bank.|vacancy reference | We have two {positions} open in our sales team.|references qualifications",
      "candidate contract",
      "vacancy",
    ),
    word(
      "require requires required requiring",
      "to need; to say that something must be done",
      "需要；要求",
      "The job {requires} good English.|applies employs | All visitors are {required} to wear a helmet.|applied employed | This plant {requires} a lot of water.|applies employs",
      "apply employ",
    ),
    word(
      "support supports supported supporting",
      "to help someone, especially when they have problems",
      "支持；帮助",
      "My family always {supports} me and helps me when things are difficult.|blames criticizes | Thank you for all your {support}.|argument quarrel | Which football team do you {support}? I'm a big fan of Liverpool.",
      "blame criticize",
    ),
    word(
      "master masters",
      "a university degree after the first one; a person very skilled at something",
      "硕士（学位）；大师",
      "He is studying for a {master}'s in law, the degree that comes after a bachelor's. | She did her {master}'s in Paris after her bachelor's degree in Rome. | He is a {master} of the violin who has played for fifty years.|beginner learner",
      "bachelor butcher",
      "bachelor",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We *achieve* a goal, *compete* in a race or *against* someone, and *translate* from one language *into* another. A job may *require* something: *It requires good English.*",
        "*achieve* 目标，*compete* 比赛或 *against* 某人，*translate* 从一种语言 *into* 另一种。工作可能 *require* 某样东西：*It requires good English.*",
      ),
      meaning: t(
        "A *task* is a piece of work, and a *report* tells what you found. *Grammar* is the rules of a language. A *position* is a job, and a *master* is someone very good at something.",
        "*task* 是一项工作，*report* 写出你发现的东西。*grammar* 是语言的规则。*position* 是职位，*master* 是在某方面非常厉害的人。",
      ),
      spell: t(
        "*Achieve* has ie; *grammar* ends in -ar, not -er; *compete* has a silent e; *require* has qu.",
        "*achieve* 里是 ie；*grammar* 以 -ar 结尾，不是 -er；*compete* 词尾 e 不发音；*require* 里有 qu。",
      ),
    },
    notes: `
      classmate|Lily from my class on the school trip;twenty children from class 5B;someone who sits near you|a classmate is in the same class as you; a professor teaches at a university|classmate 是同班同学；professor 是大学教授|principal/principals=principal is the head of a whole school, not someone who sits in your class=principal 是全校的校长，不是和你同班的人;professor/professors=professor teaches at a university, not a child in your class=professor 是大学里的教授，不是和你同班的孩子|class · mate|class + mate, one word|class 加 mate，写成一个词
      grammar|every verb agreeing with its subject;Chinese having no verb tenses;rules for tenses, articles and word order|grammar is the rules of a language; slang is informal words|grammar 是语言规则；slang 是随意的口语词|slang=slang is very informal words, not rules about verbs, tenses and word order=slang 是很随意的词，不是关于动词、时态和语序的规则;fluency=fluency is speaking easily, not the rules for putting words together=fluency 是说话流利，不是组词成句的规则|gram · mar|the double m, and -ar at the end, not -er|双写 m，结尾是 -ar，不是 -er
      translate|a story into English;a book in thirty languages;letters from French into Chinese|to translate is to change words into another language; to explain is to make something clear in the same language|translate 是译成另一种语言；explain 是用同一种语言讲清楚|explain/explained/explains=explain means to make something clear in the same language, not to change it into another language=explain 是用同一种语言讲清楚，不是译成另一种语言;copy/copied/copies=copy means to write the same words again, not to put them into another language=copy 是把同样的字再写一遍，不是换成另一种语言|trans · late|translate A into B · translate from French into Chinese|translate into，不用 to
      task|checking email first;cleaning the kitchen;washing and drying plates|a task is a piece of work you must do; a shift is a period of time at work|task 是任务；shift 是班次|shift/shifts=a shift is a period of time at work, not a piece of work you must do=shift 是一段上班时间，不是具体的活儿;client/clients=a client is a person who pays for a service, not a piece of work=client 是客户，不是任务|an easy task · my first task|*ask* inside *task*|*task* 里有 *ask*
      report|writing about a meeting;telling a manager about problems;telling the police about an accident|to report is to tell someone what happened; a shift is a period at work|report 是报告、汇报；shift 是班次|shift=to shift is to move something, not to write about a meeting or tell a manager=shift 是移动，不是汇报;client=a client is a person who pays, not a piece of writing about a meeting=client 是客户，不是报告;schedule=to schedule is to plan a time, not to tell a manager what went wrong=schedule 是安排时间，不是汇报;shifted=to shift is to move something, not to tell the police=shift 是移动，不是报警;scheduled=to schedule is to plan a time, not to tell the police about an accident=schedule 是安排时间，不是报警|write a report · report to|noun and verb|既是名词也是动词
      achieve|a dream of becoming a doctor who now works in a hospital;every goal reached and celebrated;anything reached by hard work|to achieve is to succeed after hard work; to abandon is to give up|achieve 是实现；abandon 是放弃|abandon/abandoned=abandon means to give something up, the opposite of reaching a dream or celebrating success=abandon 是放弃，和实现梦想、庆祝成功正相反;archive/archived=archive means to store old documents, not to succeed in reaching a goal=archive 是存档，不是达成目标|a · chieve|ach + ieve, with i before e|ach + ieve，i 在 e 前
      challenge|a boss's decision nobody dared to question;evidence called false in court;students pushed to think harder|to challenge is to question something or test someone; to concede is to admit the other side is right|challenge 是质疑、挑战；concede 是让步|acknowledge/acknowledged=acknowledge accepts something, and nobody needs to dare to accept a decision=acknowledge 是承认，接受一个决定不需要胆量;concede/conceded=concede admits the other side is right, but the lawyer called the evidence false=concede 是让步承认，而律师说证据是假的|chal · lenge|chall + enge, with a double l|chall + enge，双写 l
      compete|small shops unable to beat low prices;twenty teams each hoping to win a cup;two companies each offering lower prices|to compete is to try to beat others; to cooperate is to work together|compete 是竞争；cooperate 是合作|cooperate/cooperating=cooperate means to work together, the opposite of trying to beat prices or win a cup=cooperate 是合作，和压价、争夺奖杯正相反;combine/combining=combine means to join together into one, not to try to beat each other=combine 是结合，不是互相较量|com · pete|com + pete, ending in -ete|com + pete，以 -ete 结尾
      position|a shop assistant job;a senior job in a bank;two jobs open in a sales team|a position is a job; a candidate is a person who wants a job|position 是职位；candidate 是应聘者|candidate=a candidate is a person, not the job you apply for=candidate 是人，不是职位;reference/references=a reference is a letter about you, not a job=reference 是推荐信，不是职位;vacancy=a vacancy is a job nobody does yet, so she cannot already have one=vacancy 是没人做的职位，她不可能已经占着;qualifications=qualifications are exams you passed, not jobs that are open=qualification 是资格，不是空缺|the position of · a senior position|also where something is|也指位置
      require|good English for a job;helmets for all visitors;lots of water for a plant|to require is to need; to apply is to ask for a job|require 是需要、要求；apply 是申请|applies/applied=to apply is to ask for a job, not to need something=apply 是申请，不是需要;employs/employed=to employ is to pay someone to work, not to need something=employ 是雇用，不是需要|be required to · require good English|noun *requirement*|名词 *requirement*
      support|family help when things are difficult;thanks for help;a football team|to support is to help; to blame is to say someone is responsible for something bad|support 是支持；blame 是责备|blame/blames=to blame is to say someone caused something bad, not to help them=blame 是归咎，不是帮助;criticize/criticizes=to criticize is to say what is bad, not to help=criticize 是批评，不是帮助;argument=an argument is an angry talk, not help you thank someone for=argument 是争吵，不是值得感谢的帮助;quarrel=a quarrel is an angry argument, not help=quarrel 是争吵，不是帮助;forgive=to forgive is to stop being angry, not to be a fan of a team=forgive 是原谅，不是支持球队|support someone · support a team|noun and verb|既是名词也是动词
      master|a law degree after a bachelor's;a degree in Paris after one in Rome;fifty years of playing the violin|a master's comes after the first degree; a bachelor's is the first|master 是硕士或大师；bachelor 是学士|bachelor=bachelor's is the first degree, not the one that comes after it=bachelor 是第一个学位，不是之后的那个;butcher=butcher's is a shop that sells meat, not a degree or a skilled musician=butcher 是肉铺，不是学位或技艺高超的乐手;beginner=beginner has only just started learning, not someone who has played for fifty years=beginner 是刚入门的人，不是演奏了五十年的人;learner=learner is still learning a skill, not someone who has mastered it=learner 是还在学的人，不是已经精通的人|mas · ter|mast + er|mast + er
    `,
  },
});

const music = vocabularyTopic({
  id: "a2-words-music-and-shows",
  title: t("Music and Shows", "音乐和演出"),
  summary: t(
    "Bands, instruments and violins; classic songs; a hall and a row of seats; a lively show to admire; the pool.",
    "乐队、乐器和小提琴；经典歌曲；大厅和一排座位；值得欣赏的热闹演出；游泳池。",
  ),
  intro: t(
    "Our school **band** played in the big **hall**. I sat in the first **row**. My sister plays the **violin**, and I **admire** her. It was a **lively** night. These words help you talk about music and going out.",
    "我们学校的 **band**（乐队）在大 **hall**（礼堂）里演奏。我坐在第一 **row**（排）。我姐姐拉 **violin**（小提琴），我很 **admire**（钦佩）她。那是一个 **lively**（热闹的）夜晚。这些词帮你说出音乐和外出活动。",
  ),
  prerequisites: ["a2-words-games"],
  words: [
    word(
      "band bands",
      "a group of people who play popular music together",
      "乐队",
      "My brother plays the drums in a rock {band}. | The {band} played their new song with loud guitars and drums. | Which pop {band} is playing at the music festival tonight?",
      "orchestra choir",
    ),
    word(
      "instrument instruments",
      "an object, such as a piano or a guitar, that you use to play music",
      "乐器；仪器",
      "Can you play an {instrument}, such as the piano or the guitar? | The guitar is my favorite {instrument}. | The museum has old Chinese {instruments}, such as drums and the pipa.|songs albums",
      "song album",
    ),
    word(
      "violin violins",
      "an instrument with four strings that you hold under your chin",
      "小提琴",
      "She plays the {violin} in the school band. | The {violin} has four strings and is played with a bow. | Two {violins}, played under the players' chins, filled the room with music.|pianos guitars",
      "piano guitar",
    ),
    word(
      "classic",
      "of a very high quality, and popular for a long time",
      "经典的；一流的",
      "This is a {classic} film that people still love eighty years later. | The radio station plays {classic} songs that everyone still knows and loves. | Pride and Prejudice is a {classic} novel, still read and loved two hundred years later.",
      "modern dull",
    ),
    word(
      "hall halls",
      "a large room or building for meetings, concerts or events",
      "大厅；礼堂",
      "The concert will be in the town {hall}, a large room with a stage and five hundred seats. | The exams take place in the main {hall}. | We rented a {hall} for the wedding party.|stadiums plazas",
      "stadium plaza",
    ),
    word(
      "row rows",
      "a line of seats in a theater or a cinema",
      "（座位的）排",
      "We sat in the front {row} of seats, close to the stage. | Our seats are numbers 12 and 13 in {row} F. | There are thirty {rows} of seats in the hall.|bookings venues",
      "booking venue",
    ),
    word(
      "admire admires admired admiring",
      "to look at something with pleasure, or to respect someone very much",
      "欣赏；钦佩",
      "We stood on the bridge, {admiring} the view.|exploring wandering | I really {admire} people who help others. | Everyone {admired} her new painting.|explored wandered",
      "explore wander",
    ),
    word(
      "lively",
      "full of life, people and activity",
      "热闹的；活跃的",
      "The market is {lively} and noisy, full of people shouting. | The area where we stayed was {lively}, full of bars and cafés. | The streets are {lively} until late at night, with music and crowds.",
      "isolated peaceful",
    ),
    word(
      "pool pools",
      "a place filled with water for swimming",
      "游泳池",
      "Let's go to the swimming {pool} after school. | The hotel has an outdoor {pool} where guests can swim. | The city has five public {pools} for swimming.|plazas aquariums",
      "plaza aquarium",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We play *in* a band and play *the* violin. We sit *in* a row and swim *in* a pool. *Admire* takes a person or a thing after it: *I admire her.*",
        "*in* a band 是在乐队里，play *the* violin 要加 the。*in* a row 坐在一排，*in* a pool 在泳池里游泳。*admire* 后面直接跟人或物：*I admire her.*",
      ),
      meaning: t(
        "An *instrument* makes music; a *violin* is one you play with a bow. A *hall* is a big room, a *row* is a line of seats, and a *pool* is water to swim in. *Classic* means very good and liked for a long time.",
        "*instrument* 是乐器；*violin* 是用弓拉的乐器。*hall* 是大厅，*row* 是一排座位，*pool* 是游泳的水池。*classic* 是经典的、长期受喜爱的。",
      ),
      spell: t(
        "*Violin* ends in -in; *instrument* has str; *lively* is *live* and -ly; *classic* has two s's.",
        "*violin* 以 -in 结尾；*instrument* 里有 str；*lively* 是 *live* 加 -ly；*classic* 有两个 s。",
      ),
    },
    notes: `
      band|a rock group with drums;a new song with loud guitars and drums;a pop group at a music festival|a band plays popular music; an orchestra plays classical music|band 演奏流行音乐；orchestra 演奏古典音乐|orchestra=orchestra is a large group playing classical music on violins and other instruments, not a rock or pop group=orchestra 是用小提琴等乐器演奏古典音乐的大乐团，不是摇滚或流行乐队;choir=choir is a group that sings, not one that plays drums and guitars=choir 是唱歌的团体，不弹吉他、不打鼓|band|short a, as in *hand*|短元音 a，和 *hand* 一样
      instrument|the piano or the guitar;a favorite guitar;old Chinese drums and the pipa in a museum|an instrument is the object you play; a song is the music you play on it|instrument 是演奏用的乐器；song 是用它演奏的歌曲|song/songs=song is a piece of music with words, not an object such as a guitar or a drum=song 是有歌词的音乐，不是吉他或鼓这样的物件;album/albums=album is a collection of recorded songs, not an object you play music on=album 是一组录好的歌曲，不是用来演奏的物件|in · stru · ment|str in the middle, and -ment at the end|中间是 str，结尾是 -ment
      violin|playing in the school band;four strings and a bow;two instruments under players' chins|a violin has four strings and is played with a bow; a guitar has six strings that you pick with your fingers|violin 有四根弦，用弓拉；guitar 有六根弦，用手指拨|piano/pianos=piano is a big instrument with black and white keys that you press, not one you hold under your chin=piano 是有黑白琴键、用手按的大乐器，不能夹在下巴下;guitar/guitars=guitar has six strings that you pick with your fingers, not four played with a bow under your chin=guitar 有六根弦，用手指拨，不是夹在下巴下用弓拉的四弦乐器|vi · o · lin|i-o-l in the middle: vi-o-lin, like *violet*|中间是 i-o-l：vi-o-lin，和 *violet* 的开头一样
      classic|a film still loved eighty years later;songs everyone still knows;a novel read two hundred years later|classic means very good and loved for a long time; modern means new and of today|classic 是长久受喜爱的经典；modern 是现代的|modern=modern means new and of the present time, not loved for a very long time=modern 是新的、当代的，不是长久受喜爱的;dull=dull means boring, not so good that people still love it years later=dull 是乏味，不是好到多年后仍受喜爱|clas · sic|the double s, and -ic at the end; *classical* is for old serious music|双写 s，结尾 -ic；*classical* 用于古典音乐
      hall|a large room with a stage and five hundred seats;exams in the main room;a big room for a wedding party|a hall is a large room indoors; a plaza is an open square outside|hall 是室内大厅；plaza 是露天广场|stadium/stadiums=stadium is a huge place with seats around a sports field, not a large room with a stage=stadium 是围着运动场的大看台，不是有舞台的大厅;plaza/plazas=plaza is an open square outside, not a room with seats for exams or parties=plaza 是露天广场，不是能考试、办宴会的大厅|hall|the double l at the end|结尾双写 l
      row|the front line of seats close to the stage;seats 12 and 13 in letter F;thirty lines of seats in the hall|a row is a line of seats; a venue is the whole place|row 是一排座位；venue 是整个场地|booking/bookings=booking is an arrangement to keep a seat, not the line the seats stand in=booking 是预留座位的安排，不是座位排成的一排;venue/venues=venue is the whole place where an event happens, not one line of seats inside it=venue 是整个活动场地，不是其中的一排座位|row|ow said like long o, as in *show*|ow 读长音 o，和 *show* 一样
      admire|a view from the bridge;people who help others;her new painting|to admire is to look with pleasure or respect someone; to wander is to walk around slowly|admire 是欣赏、钦佩；wander 是慢慢闲逛|explore/exploring/explored=explore means to go around a place to find out about it, not to look with pleasure or respect someone=explore 是四处探索弄清，不是欣赏或钦佩某人;wander/wandering/wandered=wander means to walk around slowly, not to look at something with pleasure or respect someone=wander 是慢慢闲逛，不是欣赏或钦佩|ad · mire|admire someone for something; *admit* means to say something is true|admire sb for sth；*admit* 是“承认”
      lively|a noisy market with people shouting;bars and cafés;music and crowds late at night|lively means full of people and activity; peaceful means calm and quiet|lively 是热闹的；peaceful 是安静祥和的|isolated=isolated means far from other people, the opposite of full of people=isolated 是远离人群的，正好和人多热闹相反;peaceful=peaceful means calm and quiet, not noisy and full of activity=peaceful 是安静祥和的，不是喧闹忙碌的|live · ly|i said like *eye*, as in *alive*; *lovely* means beautiful|i 读作 *eye*，和 *alive* 一样；*lovely* 是“可爱的”
      pool|a swim after school;an outdoor place for guests to swim;five public places for swimming|a pool is water for swimming; an aquarium is for looking at fish|pool 是游泳池；aquarium 是看鱼的地方|plaza/plazas=plaza is an open square with no water to swim in=plaza 是露天广场，没有可以游泳的水;aquarium/aquariums=aquarium is a building where you look at fish, not water for people to swim in=aquarium 是看鱼的建筑，不是人游泳的水|pool|oo said long, as in *cool*|oo 读长音，和 *cool* 一样
    `,
  },
});

const trips = vocabularyTopic({
  id: "a2-words-trips-and-history",
  title: t("Trips and History", "旅行和历史"),
  summary: t(
    "A tour to explore an ancient town; eras and centuries; a line, a rush and a cancelled train; convenient.",
    "游览古镇的旅行；时代和世纪；排队、匆忙和取消的火车；方便。",
  ),
  intro: t(
    "On our **tour** we **explored** an **ancient** town. Some houses were five **centuries** old. Our train was **cancelled**, so we had to **rush** to the bus and wait in a long **line**. These words help you talk about trips and the past.",
    "我们 **tour**（旅行）时 **explored**（探索）了一座 **ancient**（古老的）小镇。有些房子有五个 **centuries**（世纪）那么老。我们的火车被 **cancelled**（取消）了，只好 **rush**（赶）去坐汽车，还排了很长的 **line**（队）。这些词帮你说出旅行和过去。",
  ),
  prerequisites: ["a2-words-places-to-visit"],
  words: [
    word(
      "tour tours",
      "a trip to see the sights of a place",
      "观光；游览",
      "We went on a {tour} of the old city on foot. | The bus {tour} takes visitors past all the famous sights in two hours. | The museum offers free {tours} every morning.|cruises flights",
      "cruise flight",
    ),
    word(
      "explore explores explored exploring",
      "to travel around a place to find out what it is like",
      "探索；探险",
      "We spent the afternoon {exploring} the old town to find out what was there.|translating admiring | Let's {explore} the island tomorrow and find out what is on the other side. | Divers {explore} the bottom of the sea to find out what lives there.",
      "translate admire",
    ),
    word(
      "ancient",
      "very old; from a time thousands of years ago",
      "古代的；古老的",
      "The museum has {ancient} Egyptian art from thousands of years ago. | Some of these {ancient} trees are two thousand years old. | The {ancient} Greeks built many temples 2,500 years ago.",
      "modern tropical",
      "medieval",
    ),
    word(
      "cancel cancels canceled canceling",
      "to decide that something planned will not happen",
      "取消",
      "Our flight was {canceled} because of the snow, so we never left.|delayed boarded | We had to {cancel} the trip when my mother got ill, and we stayed at home. | If you {cancel} your room less than a day before, you can't get your money back.|delay board",
      "delay board",
    ),
    word(
      "line lines",
      "a row of people or things, one behind another",
      "队伍；行",
      "We stood in a long {line} of people for an hour to buy tickets. | There's a long {line} of people outside the new restaurant. | Please form two {lines}: one for adults and one for children.|gates platforms",
      "gate platform",
      "queue",
    ),
    word(
      "rush rushes rushed rushing",
      "to move or do something very quickly; a time when many people are hurrying",
      "匆忙；高峰",
      "I had to {rush} to catch the bus. | Don't travel during the {rush} hour if you can. | She {rushed} out of the house without breakfast.|commuted parked",
      "commute park",
    ),
    word(
      "era eras",
      "a long period of history with a special character",
      "时代；纪元",
      "The film is set in the Victorian {era}. | We are living in a new {era} of technology. | The {era} of steam trains lasted about a hundred years.",
      "colony invasion",
    ),
    word(
      "century centuries",
      "a period of a hundred years",
      "世纪；一百年",
      "The castle was built in the twelfth {century}, about 900 years ago. | Life has changed a lot over the last {century}, these hundred years. | Two {centuries} ago, in the 1820s, most people lived on farms.|decades eras",
      "decade era",
      "decade era",
    ),
    word(
      "convenient",
      "easy, useful or suitable; near and easy to reach",
      "方便的；便利的",
      "Online banking is {convenient} because you can do it from home. | The hotel is in a {convenient} spot next to the station. | Is Friday {convenient} for you? It suits me well.",
      "intrusive dependent",
      "inconvenient",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We go *on* a tour, wait *in* a line and live *in* a century or an era. *Cancel* takes the thing that will not happen: *They cancelled the game.*",
        "go *on* a tour 去旅行，wait *in* a line 排队，*in* a century 在某个世纪。*cancel* 后接不再举行的事：*They cancelled the game.*",
      ),
      meaning: t(
        "*Ancient* means very, very old; a *century* is a hundred years, and an *era* is a long time in history. To *explore* is to go and see a new place; to *rush* is to hurry. *Convenient* means easy and useful for you.",
        "*ancient* 是非常古老的；*century* 是一百年，*era* 是历史上的一段长时期。*explore* 是去看新地方；*rush* 是匆忙。*convenient* 是方便的。",
      ),
      spell: t(
        "*Ancient* has ci said like *sh*; *century* starts with c said like s; *cancel* becomes *cancelled* in British spelling and *canceled* in American; *explore* has a silent e.",
        "*ancient* 里的 ci 读作 *sh*；*century* 的 c 读作 s；*cancel* 英式拼作 *cancelled*，美式拼作 *canceled*；*explore* 词尾 e 不发音。",
      ),
    },
    notes: `
      tour|the old city on foot;famous sights by bus in two hours;free visits every morning at a museum|a tour is a trip to see the sights; a cruise is a holiday on a ship|tour 是观光游览；cruise 是乘船度假|cruise/cruises=cruise is a holiday on a big ship, not a walk or bus trip around a place=cruise 是坐大船度假，不是步行或乘车游览;flight/flights=flight is a trip on a plane, not a visit to the sights on foot or by bus=flight 是乘飞机出行，不是步行或乘车观光|tour|ou said like *oor*; *tower* is a tall building|ou 读作 *oor*；*tower* 是塔
      explore|finding out what is in the old town;the other side of the island;what lives at the bottom of the sea|to explore is to go around a place to find out about it; to admire is to look at it with pleasure|explore 是去探索弄清；admire 是欣赏|translate/translating=translate means to change words into another language, not to travel around a place=translate 是把话译成另一种语言，不是在某地四处探索;admire/admiring=admire means to look at something with pleasure, not to go around a place to find out what is there=admire 是带着喜爱观看，不是四处走动弄清那里有什么|ex · plore|explore a place, with no word after the verb; *explode* means to blow up|explore 后直接跟地点；*explode* 是“爆炸”
      ancient|Egyptian art from thousands of years ago;trees two thousand years old;Greeks building temples 2,500 years ago|ancient means thousands of years old; medieval means from the time of castles in Europe|ancient 是几千年前的；medieval 是欧洲城堡时代的|modern=modern means new and from our own time, the opposite of thousands of years old=modern 是现代的、新的，正好和几千年前相反;tropical=tropical means from the hottest parts of the world, not very old=tropical 是热带的，不是古老的|an · cient|c said like *sh*: *AYN-shent*|c 读作 *sh*：*AYN-shent*
      cancel|snow that kept a flight from ever leaving;a trip given up for an ill mother;a room given up less than a day before|to cancel is to stop a plan from happening; to delay is to make it happen later|cancel 是取消；delay 是推迟|delay/delayed=delay means to make something happen later, not to stop it from happening at all=delay 是推迟，不是让它根本不发生;board/boarded=board means to get on a plane or train, not to stop a plan=board 是登上飞机或火车，不是取消计划|can · cel|canceled in American English, cancelled in British English|美式 canceled，英式 cancelled
      line|tickets after an hour of standing;people outside a new restaurant;one row for adults and one for children|a line is people one behind another; a gate is where you get on a plane|line 是排成的队；gate 是登机口|gate/gates=gate is the door at an airport where you get on a plane, not people standing one behind another=gate 是登机口，不是前后排着的人;platform/platforms=platform is where you wait for a train, not a row of people=platform 是等火车的站台，不是一排人|line|stand in line · wait in line, with no *a*|stand in line，不加 a
      rush|hurrying to catch a bus;the busy hour to avoid;running out without breakfast|to rush is to hurry; to commute is to travel to work every day|rush 是匆忙；commute 是每天通勤|commute/commuted=commute means to make the same trip to work or school every day, not to hurry once=commute 是每天固定往返，不是某一次赶时间;park/parked=park means to leave a car somewhere, not to move very fast=park 是停车，不是快速移动|rush|sh at the end, as in *brush*|结尾是 sh，和 *brush* 一样
      era|the Victorian period;a new time of technology;a hundred years of steam trains|an era is a long period of history; a colony is a land ruled by another country|era 是时代；colony 是殖民地|colony=a colony is a land ruled by another country, not a period of time=colony 是被他国统治的地方，不是一段时间;invasion=an invasion is an army entering a country, not a long period=invasion 是军队入侵，不是一个长时期|e · ra|e + ra, not *error*|e + ra，不要写成 *error*
      century|a castle from 900 years ago;the last hundred years;the 1820s|a century is a hundred years; a decade is ten years|century 是一百年；decade 是十年|decade/decades=a decade is ten years, but here it is a hundred years or more=decade 是十年，而这里是一百年或更久;era/eras=an era is a period of no fixed length, so it cannot be counted as the twelfth or two hundred years=era 没有固定长度，不能说第十二个或两百年|cen · tu · ry|cent + ury, cent meaning "hundred"|cent + ury，cent 表示"百"
      convenient|banking from home;a hotel next to the station;a day that suits you|convenient means easy, useful or suitable; intrusive means unwelcome|convenient 是方便的；intrusive 是侵扰的|intrusive=intrusive means unwelcome in private life, not easy to do from home=intrusive 是侵扰的，不是在家就能办的方便;dependent=dependent means needing something, not a day that suits you=dependent 是依赖的，不是合适的日子|con · ven · ient|conveni + ent|conveni + ent
    `,
  },
});

const science = vocabularyTopic({
  id: "a2-words-the-earth-and-science",
  title: t("The Earth and Science", "地球和科学"),
  summary: t(
    "Earthquakes, floods and showers; the surface of the earth and the universe; gas, smoke and bins; force and speed; pioneers.",
    "地震、洪水和阵雨；地球表面和宇宙；气体、烟和垃圾桶；力和速度；先驱。",
  ),
  intro: t(
    "The **surface** of the earth can move in an **earthquake**, and heavy rain can bring a **flood**. Scientists study the **force** of the wind, the **speed** of light and the **universe**. These words help you talk about the earth and science.",
    "**earthquake**（地震）时地球的 **surface**（表面）会移动，大雨会带来 **flood**（洪水）。科学家研究风的 **force**（力量）、光的 **speed**（速度）和 **universe**（宇宙）。这些词帮你说出地球和科学。",
  ),
  prerequisites: ["a2-words-landscape"],
  words: [
    word(
      "earthquake earthquakes",
      "a sudden shaking of the ground",
      "地震",
      "The {earthquake} shook the whole city. | Japan has many {earthquakes}, when the ground shakes suddenly.|volcanoes tsunamis | When the {earthquake} shakes the ground, strong buildings do not fall down.",
      "volcano tsunami",
    ),
    word(
      "flood floods",
      "a lot of water that covers land that is usually dry",
      "洪水",
      "The {flood} water came into hundreds of homes. | After days of rain, there were {floods} in the south.|droughts wildfires | The town was under water after the {flood}.",
      "drought wildfire",
    ),
    word(
      "shower showers",
      "a short period of rain; a wash under water that comes down from above",
      "阵雨；淋浴",
      "There will be short {showers} of rain this afternoon.|rainfalls breezes | I have a {shower} every morning. | We got wet in a sudden {shower}.",
      "rainfall breeze",
    ),
    word(
      "surface surfaces",
      "the outside or the top part of something",
      "表面",
      "The {surface} of the moon is gray and dry.|friction motion | Oil floats on the {surface} of water.|friction motion | Clean all the kitchen {surfaces}.|frictions motions",
      "service surprise",
    ),
    word(
      "universe universes",
      "everything that exists, including all the stars and planets",
      "宇宙",
      "The {universe}, with all its stars and planets, is about 14 billion years old.|comet telescope | Are we alone in the {universe}?|comet satellite | Some scientists think there may be other {universes}.|comets telescopes",
      "university galaxy",
    ),
    word(
      "gas gases",
      "something like air that is not solid or liquid; a fuel of this kind burned for cooking and heating",
      "气体；燃气",
      "Oxygen is a {gas} that we breathe in. | We cook on a stove that burns {gas} from a pipe. | Some {gases} in the air trap heat like a blanket.|liquids coals",
      "liquid coal",
    ),
    word(
      "smoke smokes smoked smoking",
      "the gray or black gas that rises from something burning; to breathe in the gas from a burning cigarette",
      "烟；吸烟",
      "Black {smoke} came out of the factory chimney. | Where there's {smoke}, there's fire. | My uncle {smokes} twenty cigarettes a day.|burns poisons",
      "poison fire",
    ),
    word(
      "bin bins",
      "a container for trash",
      "垃圾桶",
      "Put your empty bottles in the recycling {bin} outside, which is emptied every week. | The trash {bins} are emptied every Monday by the trash truck.|containers composts | That's trash: throw it in the {bin}, please.",
      "container compost",
    ),
    word(
      "force forces",
      "the power that makes something move or change shape",
      "力；力量",
      "The {force} of the wind knocked down the tree.|layer surface | Gravity is the {force} that pulls things down.|layer volume | Pushing and pulling are both {forces}.|layers surfaces",
      "fork fence",
    ),
    word(
      "speed speeds",
      "how fast something moves",
      "速度",
      "The train travels at a {speed} of 300 kilometers an hour.|mass layer | Light travels at a very high {speed}.|mass layer | Drivers must reduce their {speed} near schools.|mass surface",
      "spend seed",
    ),
    word(
      "pioneer pioneers",
      "one of the first people to do something new",
      "先驱；开拓者",
      "Marie Curie was a {pioneer} in the study of radioactivity.|patent prototype | The company was a {pioneer} of electric cars.|patent prototype | Early {pioneers} of flight took great risks.|patents prototypes",
      "engineer passenger",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We say *the surface of* something, *at a speed of* 100 kilometers an hour, and *in the universe*. *Smoke* comes *from* a fire, and you put rubbish *in* a bin.",
        "说 *the surface of*（……的表面）、*at a speed of* 每小时 100 公里、*in the universe*（在宇宙中）。*smoke* 来自 *from* 火，垃圾放 *in* 垃圾桶里。",
      ),
      meaning: t(
        "An *earthquake* shakes the ground, a *flood* is too much water, and a *shower* is a short rain. *Gas* is like air, and *smoke* comes from fire. *Force* pushes or pulls, and *speed* is how fast. A *pioneer* is one of the first to do something.",
        "*earthquake* 让大地摇动，*flood* 是大水，*shower* 是阵雨。*gas* 像空气，*smoke* 来自火。*force* 是推或拉的力，*speed* 是快慢。*pioneer* 是最早做某事的人之一。",
      ),
      spell: t(
        "*Earthquake* is *earth* and *quake*; *flood* has oo said like *mud*; *surface* ends in -ace; *universe* has a silent e; *pioneer* ends in -eer.",
        "*earthquake* 是 *earth* 加 *quake*；*flood* 的 oo 读作 *mud* 里的音；*surface* 以 -ace 结尾；*universe* 词尾 e 不发音；*pioneer* 以 -eer 结尾。",
      ),
    },
    notes: `
      earthquake|a whole city shaking;sudden shaking in Japan;strong buildings that stay up|an earthquake is the ground shaking; a volcano is a mountain that throws out fire|earthquake 是地震；volcano 是火山|volcano/volcanoes=volcano is a mountain with fire and rock coming out, not the ground shaking=volcano 是喷出火和岩石的山，不是地面震动;tsunami/tsunamis=tsunami is a giant wave in the sea, not shaking ground=tsunami 是海里的巨浪，不是地面震动|earth · quake|earth + quake, one word|earth 加 quake
      flood|water that came into hundreds of homes;days of rain in the south;a town under water|a flood is a lot of water on dry land; a drought is a long time without rain|flood 是洪水；drought 是干旱|drought/droughts=drought is a long time with no rain, the opposite of too much water=drought 是长期不下雨，正好和水太多相反;wildfire/wildfires=wildfire is a fire spreading through forests, not water covering the land=wildfire 是在森林中蔓延的火，不是淹没土地的水|flood|oo said like *u* in *mud*|oo 读作 *mud* 里的 u
      shower|short rains this afternoon;a wash every morning;a sudden rain that got us wet|a shower is a short rain or a wash under falling water; rainfall is the amount of rain|shower 是阵雨或淋浴；rainfall 是降雨量|rainfall/rainfalls=rainfall is the amount of rain over a time, not one short rain or a wash=rainfall 是一段时间的雨量，不是一阵雨或淋浴;breeze/breezes=breeze is a light wind, not water falling on you=breeze 是微风，不是落在身上的水|show · er|have a shower · take a shower|have/take a shower
      surface|the gray, dry moon;oil floating on water;kitchen tops to clean|a surface is the outside or top of something; friction is a force|surface 是表面；friction 是摩擦力|friction/frictions=friction is a force, not the outside of something=friction 是一种力，不是物体的表面;motion/motions=motion is moving, not the top of something=motion 是运动，不是物体的顶面|the surface of · kitchen surfaces|*surface* is not *service*|*surface* 不是 *service*
      universe|14 billion years old with all its stars;alone in it;maybe others like it|the universe is everything that exists; a comet is one object of ice and dust|universe 是宇宙；comet 是彗星|comet/comets=a comet is one object of ice and dust, not everything that exists=comet 是由冰和尘埃组成的一个天体，不是一切;telescope/telescopes=a telescope is a tool for looking at far things, not everything that exists=telescope 是望远镜，不是宇宙;satellite=a satellite is a machine that goes around the Earth, not everything that exists=satellite 是绕地球的机器，不是宇宙|the universe · in the universe|*uni-* means one: everything as one|*uni-* 表示“一”：万物为一
      gas|oxygen that we breathe in;a stove fed from a pipe;heat trapped in the air|a gas is like air, not solid or liquid; coal is a solid stone|gas 是气体；coal 是固体的煤|liquid/liquids=liquid is something like water that you can pour, not something like air=liquid 是能倒的液体，不是像空气的东西;coal/coals=coal is hard black stone, not something like air that we breathe or that comes through a pipe=coal 是坚硬的黑石头，不是像空气那样能呼吸或通过管道输送的东西|gas|gases in British English, gasses also in American English|复数 gases
      smoke|black clouds from a factory chimney;the sign of a fire;twenty cigarettes a day|smoke is the gas that rises from burning; fire is the burning itself|smoke 是烟；fire 是火|poison/poisons=poison is something that kills if eaten, not the gray gas from burning=poison 是吃了致命的东西，不是燃烧冒出的灰色气体;fire=fire is the hot flames themselves, not the gray gas that rises from them=fire 是火焰本身，不是升起的灰色烟;burns=burns means is on fire, not breathing in smoke from a cigarette=burns 是着火，不是吸烟|smoke|smoke cigarettes · no smoking|no smoking 是“禁止吸烟”
      bin|bottles in a recycling container emptied every week;a trash truck every Monday;something to throw away|a bin is for trash; a container is for keeping things|bin 是垃圾桶；container 是装东西的容器|container/containers=container is for keeping things such as food, not for throwing trash away=container 是保存食物等东西的，不是扔垃圾的;compost/composts=compost is rotting plant waste for the garden, not a thing you throw trash into=compost 是园子里腐烂的植物废料，不是扔垃圾的桶|bin|a recycling bin · a trash bin · the bins|recycling bin 是“回收箱”
      force|wind knocking down a tree;gravity pulling things down;pushing and pulling|a force makes things move or change shape; a layer covers a surface|force 是力；layer 是层|layer/layers=a layer covers a surface, not a power that makes things move=layer 是覆盖物的一层，不是让物体移动的力;surface/surfaces=a surface is the outside of something, not a power that moves it=surface 是表面，不是力;volume=volume is the space something fills, not a power that pulls=volume 是体积，不是拉力|the force of · forces of nature|*force* is also a verb: force someone to go|*force* 也是动词：force someone to go
      speed|300 km an hour;light;slower near schools|speed is how fast something moves; mass is the amount of matter|speed 是速度；mass 是质量|mass=mass is the amount of matter, not how fast something moves=mass 是物质的量，不是速度;layer=a layer covers a surface, not how fast something moves=layer 是层，不是速度;surface=a surface is the outside of something, not how fast drivers go=surface 是表面，不是速度|at a speed of · high speed|also a verb: speed up|也是动词：speed up
      pioneer|Marie Curie and radioactivity;electric cars;early flight|a pioneer is one of the first to do something; a prototype is a test model|pioneer 是先驱；prototype 是原型|patent/patents=a patent is an official right, not a person who does something first=patent 是专利权，不是先行者;prototype/prototypes=a prototype is a test model, not a person who took risks=prototype 是样机，不是冒险的人|a pioneer of · early pioneers|*pio-neer* rhymes with *engineer*|*pioneer* 和 *engineer* 押韵
    `,
  },
});

const money = vocabularyTopic({
  id: "a2-words-money-and-things-we-use",
  title: t("Money and the Things We Use", "钱和我们用的东西"),
  summary: t(
    "Bank accounts, interest and affording things; offers and quality; producing; digital, private and personal; programs.",
    "银行账户、利息和买得起；优惠和质量；生产；数字、私人和个人；程序。",
  ),
  intro: t(
    "I keep my money in a bank **account**, and it gets a little **interest**. I can't **afford** a new phone, but the shop has an **offer**. Good **quality** things last longer. These words help you talk about money and the things you use.",
    "我把钱存在银行 **account**（账户）里，有一点 **interest**（利息）。我 **afford**（买得起）不了新手机，不过商店有 **offer**（优惠）。**quality**（质量）好的东西用得更久。这些词帮你说出钱和你用的东西。",
  ),
  prerequisites: ["a2-words-money"],
  words: [
    word(
      "account accounts",
      "an arrangement to use a website or a service, with a name and a password; an arrangement with a bank",
      "账户",
      "I opened a bank {account} and put my money in it.|browser link | You need your own {account}, with a name and password, to buy things on this website.|browser link | She has two email {accounts}.|browsers links",
      "profile username",
    ),
    word(
      "afford affords afforded affording",
      "to have enough money to pay for something",
      "买得起；负担得起",
      "We don't have enough money, so we can't {afford} a new car this year. | Do you have enough money? Can you {afford} to go on holiday? | Few young people can {afford} to buy a flat in the city, because prices are so high.",
      "refuse forget",
    ),
    word(
      "interest interests",
      "extra money that you pay when you borrow money, or that a bank pays you when you save",
      "利息；兴趣",
      "The bank pays me a little {interest} on my money every year. | You have to pay five percent {interest} a year on the loan. | Her {interests} include music and painting.|fees wages",
      "fee wage",
    ),
    word(
      "offer offers offered offering",
      "to ask if someone would like something; a cheap price for a short time",
      "提供；主动提出；优惠",
      'The shop has a special {offer} this week: two pairs of shoes for the price of one.|warranty refund | She {offered} to help and asked, "Shall I carry your bags?"|refused forgot | They {offered} to give him the job, and he said yes.|refused forgot',
      "refuse forget",
    ),
    word(
      "quality qualities",
      "how good or bad something is; a good part of someone's character",
      "质量；品质",
      "These shoes are cheap, but the {quality} is poor. | The fruit is expensive, but the {quality} is excellent. | Honesty is one of her best {qualities}.|labels prices",
      "label price",
    ),
    word(
      "produce produces produced producing",
      "to make or grow something",
      "生产；产生",
      "The farm {produces} milk and cheese from its own cows.|consumes reduces | This region {produces} most of the country's rice in its wet fields.|consumes reduces | Plants {produce} oxygen, giving it off into the air.",
      "consume reduce",
      "manufacture",
    ),
    word(
      "digital",
      "using computers and the internet; showing information as numbers",
      "数字的；数码的",
      "Our world is more and more {digital}, with computers and the internet everywhere. | My {digital} camera stores photos as files, not on film. | Most music is {digital} now: we play it as files on phones.",
      "private anonymous",
    ),
    word(
      "private",
      "only for one person or a small group, not for everyone",
      "私人的；私密的",
      "Our conversation is {private}. Please leave us alone.|addicted anonymous | Make your account {private} so that only friends can see it.|addicted automatic | His parents pay for his {private} school.|addicted anonymous",
      "personal public",
    ),
    word(
      "personal",
      "belonging to or about one person",
      "个人的",
      "Never share {personal} information, like your address, online.|addicted anonymous | This is my {personal} opinion.|addicted anonymous | She writes her {personal} thoughts in a diary.|addicted anonymous",
      "private anonymous",
    ),
    word(
      "program programs",
      "a show on television or radio; a set of instructions for a computer",
      "节目；程序",
      "What's your favorite TV {program}, the one show you never miss? | There's a good {program} about whales on TV tonight. | My brother writes computer {programs}.|channels podcasts",
      "channel podcast",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We *can't afford* something or *afford to* buy it. Money goes *into* an account, and a shop has a special *offer on* something.",
        "说 *can't afford* 某物或 *afford to* 买。钱存 *into* 账户，商店 *offer on* 某物有优惠。",
      ),
      meaning: t(
        "*Interest* is money a bank pays you; *quality* is how good something is. *Digital* is about computers and numbers, *private* is only for you, and *personal* is about you. A *program* runs on a computer or is shown on TV.",
        "*interest* 是银行付给你的利息；*quality* 是东西有多好。*digital* 和电脑、数字有关，*private* 只属于你，*personal* 和你本人有关。*program* 是电脑程序或电视节目。",
      ),
      spell: t(
        "*Afford* has two f's; *account* has two c's; *quality* has qu and ends in -ty; *program* is *programme* in British English.",
        "*afford* 有两个 f；*account* 有两个 c；*quality* 里有 qu，以 -ty 结尾；*program* 英式拼作 *programme*。",
      ),
    },
    notes: `
      account|a bank one for money;a name and password to buy things;two for email|an account is an arrangement to use a service; a browser is a program|account 是账户；browser 是浏览器|browser/browsers=a browser is a program for looking at websites, not an arrangement with a bank or service=browser 是看网页的程序，不是银行或服务的账户;link/links=a link is something you click to go to a page, not an arrangement to use a service=link 是点击跳转的链接，不是账户|open an account · log in to your account|*account* has a double c|*account* 双写 c
      afford|not enough money for a new car;enough money for a holiday;high flat prices|to afford is to have enough money; to refuse is to say no|afford 是买得起；refuse 是拒绝|refuse=to refuse is to say no, which has nothing to do with having enough money=refuse 是拒绝，和钱够不够无关;forget=to forget is not to remember, not to have enough money=forget 是忘记，不是钱够|can't afford · afford to buy|usually with *can* or *can't*|常和 *can* 或 *can't* 连用
      interest|money the bank pays every year;five percent a year on a loan;music and painting|interest is extra money on savings or loans; a fee is a price for a service|interest 是利息、兴趣；fee 是费用|fee/fees=a fee is a fixed price for a service, not extra money that grows as a percent, and not a hobby=fee 是服务的固定费用，不是按百分比增长的钱，也不是爱好;wage/wages=a wage is pay for work, not extra money on savings or loans, and not a hobby=wage 是工作报酬，不是存款贷款的利息，也不是爱好|pay interest · an interest rate|*interest* also means what you like: her interests|*interest* 也指兴趣爱好：her interests
      offer|two pairs of shoes for the price of one;help with the bags;a job he said yes to|to offer is to ask if someone would like something; to refuse is to say no|offer 是提供；refuse 是拒绝|refuse/refused=to refuse is to say no, not to ask if someone would like something=refuse 是拒绝，不是主动提出;forget/forgot=to forget is not to remember, not to ask if someone would like something=forget 是忘记，不是主动提出;warranty=a warranty is a promise to repair, not a cheap price for a short time=warranty 是保修，不是短期优惠;refund=a refund is money given back, not a cheap price for a short time=refund 是退款，不是短期优惠|a special offer · offer to help|*offer* has double f|*offer* 有两个 f
      quality|cheap shoes that are poor;expensive but excellent fruit;honesty as a good part of character|quality is how good something is; price is how much it costs|quality 是质量；price 是价格|label/labels=a label is paper with information, not how good something is=label 是带信息的纸，不是质量;price/prices=a price is how much something costs, not how good it is=price 是价格，不是质量|high quality · poor quality|*quantity* is how much, not how good|*quantity* 是数量，不是质量
      produce|milk and cheese from a farm's own cows;rice grown in wet fields;oxygen given off into the air|to produce is to make or grow; to consume is to use up|produce 是生产；consume 是消耗|consume/consumes=consume means to use up or eat, the opposite of making milk, growing rice or giving off oxygen=consume 是消耗，和产奶、种稻、释放氧气正相反;reduce/reduces=reduce means to make something smaller or less, not to make or grow it=reduce 是减少，不是生产或种植|pro · duce|pro + duce|pro + duce
      digital|computers and the internet everywhere;a camera storing files;music played as files|digital means using computers or numbers; private means only for one person|digital 是数字的；private 是私人的|private=private means only for one person, not using computers and the internet=private 是私人的，不是数字化的;anonymous=anonymous means with no name given, not using computers or files=anonymous 是匿名的，不是数字化的|a digital camera · digital music|from *digit*, a number|来自 *digit*（数字）
      private|a conversation to be left alone for;an account only friends can see;a school parents pay for|private means only for one person or a few; anonymous means with no name|private 是私人的；anonymous 是匿名的|addicted=addicted means unable to stop, not only for a few people=addicted 是上瘾的，不是私人的;anonymous=anonymous means with no name given, not only for a few people=anonymous 是匿名的，不是私人的;automatic=automatic means working by itself, not only for friends=automatic 是自动的，不是仅限朋友的|a private school · keep it private|opposite *public*|反义词 *public*
      personal|an address not to share;my own opinion;her own thoughts in a diary|personal means about one person; anonymous means with no name|personal 是个人的；anonymous 是匿名的|addicted=addicted means unable to stop, not about one person=addicted 是上瘾的，不是个人的;anonymous=anonymous means with no name given, not about one person's own life=anonymous 是匿名的，不是个人的|personal information · my personal opinion|*personal* is not *personnel*, the staff|*personal* 不是 *personnel*（全体员工）
      program|the one show you never miss;a show about whales tonight;instructions written for computers|a program is one show or computer instructions; a channel is a TV station|program 是节目、程序；channel 是频道|channel/channels=a channel is a TV station that shows many programs, not one show or a set of computer instructions=channel 是播很多节目的电视台，不是一个节目或电脑程序;podcast/podcasts=a podcast is something you listen to on the internet, not a TV show or computer instructions=podcast 是网上听的节目，不是电视节目或电脑程序|a TV program · a computer program|British *programme* for TV, *program* for computers|英式拼写电视节目是 *programme*，电脑程序是 *program*
    `,
  },
});

const law = vocabularyTopic({
  id: "a2-words-rules-and-leaders",
  title: t("Rules and Leaders", "规则和领导者"),
  summary: t(
    "Presidents, states and society; voting; judges and lawyers; stealing and punishing; pressure.",
    "总统、国家和社会；投票；法官和律师；偷窃和惩罚；压力。",
  ),
  intro: t(
    "In many countries people **vote** for a **president**. If someone **steals**, a **judge** decides how to **punish** them, and a **lawyer** helps them. These words help you talk about rules and the people who lead.",
    "在很多国家，人们 **vote**（投票）选 **president**（总统）。如果有人 **steals**（偷东西），**judge**（法官）决定怎样 **punish**（惩罚）他，**lawyer**（律师）会帮他。这些词帮你说出规则和领导者。",
  ),
  prerequisites: ["a2-words-people-around"],
  words: [
    word(
      "president presidents",
      "the leader of a country that has no king or queen; the head of an organization",
      "总统；主席",
      "The {president}, the head of the country, gave a speech on television. | Americans vote for a new {president} every four years. | She is the {president} of the student union.",
      "minister parliament",
    ),
    word(
      "vote votes voted voting",
      "to choose someone or something by marking a paper or raising your hand",
      "投票；选票",
      "You can {vote} for a president when you are eighteen. | Most students {voted} for a longer lunch break, raising their hands.|argued shouted | She won the election by twenty {votes}.|crimes arrests",
      "argue shout",
    ),
    word(
      "judge judges judged judging",
      "the person who decides in a court how to punish someone; to form an opinion about someone",
      "法官；评判",
      "The {judge} said he must pay a lot of money for what he did. | Don't {judge} people by their clothes: you can't know someone from what they wear.|arrest rob | Three {judges} chose the winner of the competition.|witnesses victims",
      "witness victim",
    ),
    word(
      "lawyer lawyers",
      "a person whose job is to give advice about the law and to speak for people in court",
      "律师",
      "You should talk to a {lawyer} before you buy a house.|plumber designer | The {lawyer} spoke for her in court.|pharmacist plumber | She's a {lawyer} who helps people in trouble with the law.|plumber designer",
      "accountant journalist",
    ),
    word(
      "steal steals stole stolen stealing",
      "to take something that is not yours",
      "偷",
      "Someone {stole} my phone on the bus, and I never got it back.|borrowed lent | My bike was {stolen} from outside the school by a thief.|borrowed lent | It's wrong to {steal}, taking and keeping things that are not yours.",
      "borrow lend",
    ),
    word(
      "punish punishes punished punishing",
      "to make someone suffer because they have done something wrong",
      "惩罚",
      "The teacher {punished} the boys for lying, keeping them in at break.|rewarded polished | Should parents {punish} children by taking away their phones? | The law {punishes} drunk drivers severely, with prison.|rewards polishes",
      "reward polish",
      "punishment",
    ),
    word(
      "state states stated stating",
      "to say or write something clearly and formally",
      "陈述；声明",
      "The report {states} clearly that the river is polluted.|implies speculates | Please {state} your name and address. | The rules {state} in plain words that phones must be switched off.",
      "imply speculate",
      "remark",
    ),
    word(
      "society societies",
      "people living together, with their laws, customs and ways of life",
      "社会",
      "Our {society} values education, so every child goes to school. | Old people are treated with great respect in many {societies}.|norms prejudices | A good {society} looks after its weakest members.",
      "norm prejudice",
    ),
    word(
      "pressure pressures",
      "a feeling of worry because of the things you must do; strong force",
      "压力",
      "Students are under a lot of {pressure} before exams. | Rising rents are putting {pressure} on young families. | Living in a big city brings {pressure}: long hours, high rents and always being in a hurry.",
      "growth shortage",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We *vote for* someone and *punish* someone *for* something. *Steal* takes the thing taken: *He stole a bike.* *State* can be a part of a country or a verb that means to say.",
        "*vote for* 某人投票，*punish* 某人 *for* 某事。*steal* 后接被偷的东西：*He stole a bike.* *state* 可指州或国家，也可作动词，意思是说明。",
      ),
      meaning: t(
        "A *president* leads a country; a *judge* decides in court; a *lawyer* helps people with the law. *Society* is all the people living together. *Pressure* is pushing, or the feeling that you must do something.",
        "*president* 领导国家；*judge* 在法庭上判决；*lawyer* 帮人处理法律事务。*society* 是一起生活的所有人。*pressure* 是压力。",
      ),
      spell: t(
        "*Steal* becomes *stole* and *stolen*; *judge* has dge; *lawyer* is *law* and -yer; *society* has ie said like *eye*; *pressure* has ss said like *sh*.",
        "*steal* 变 *stole*、*stolen*；*judge* 里有 dge；*lawyer* 是 *law* 加 -yer；*society* 的 ie 读作 *eye*；*pressure* 的 ss 读作 *sh*。",
      ),
    },
    notes: `
      president|the head of the country on TV;a vote every four years;the head of a student union|a president is the leader of a country or organization; a minister is in charge of one area|president 是总统、主席；minister 是部长|minister=a minister is in charge of one area, not the head of a country or a union=minister 只负责一个领域，不是国家或学生会的首脑;parliament=a parliament is a group of people, not one head who gives a speech=parliament 是一群人，不是发表讲话的那一位首脑|pres · i · dent|preside + nt|preside + nt
      vote|choosing a president at eighteen;students raising their hands;twenty more that won an election|to vote is to choose by marking a paper or raising your hand; to argue is to talk angrily|vote 是投票；argue 是争吵|argue/argued=to argue is to talk angrily about something, not to choose by marking a paper or raising your hand=argue 是争吵，不是画票或举手选择;shout/shouted=to shout is to speak loudly, not to choose by marking a paper or raising hands=shout 是大声喊，不是画票或举手选择;crime/crimes=a crime is something against the law, not a choice counted in an election=crime 是违法的事，不是选举中计的票;arrest/arrests=an arrest is the police taking someone away, not a choice counted in an election=arrest 是警察抓人，不是选举中计的票|vote for · win by ten votes|*vote for* someone, *vote against* something|*vote for* 支持某人，*vote against* 反对某事
      judge|deciding what someone must pay;people judged by their clothes;three who chose a winner|a judge decides; a witness tells what she saw|judge 是法官、评判；witness 是目击者|witness/witnesses=a witness tells the court what she saw, but does not decide=witness 向法庭讲看到的事，不做决定;victim/victims=a victim is hurt in a crime, not someone who decides=victim 是受害者，不做决定;arrest=to arrest is to take someone to the police, not to form an opinion about them=arrest 是带去警局，不是对人下判断;rob=to rob is to take money by force, not to form an opinion=rob 是抢钱，不是下判断|a judge in court · judge someone|dg said like *j*: *juj*|dg 读作 *j*：*juj*
      lawyer|advice before buying a house;speaking in court;people in trouble with the law|a lawyer gives advice about the law; an accountant checks money records|lawyer 是律师；accountant 是会计|plumber=a plumber repairs pipes, not someone who gives advice about the law=plumber 修水管，不提供法律建议;pharmacist=a pharmacist sells medicine, not someone who speaks in court=pharmacist 卖药，不上法庭;designer=a designer plans how things look, not someone who helps with the law=designer 做设计，不处理法律问题|talk to a lawyer · in court|*law* + *-yer*|*law* 加 *-yer*
      steal|a phone never got back;a bike taken by a thief;taking and keeping what is not yours|to steal is to take a thing that is not yours; to borrow is to take it and give it back|steal 是偷；borrow 是借|borrow/borrowed=to borrow is to take something for a short time with permission and give it back=borrow 是经过允许借用，之后会还;lend/lent=to lend is to give something for a short time, not to take what is not yours=lend 是借给别人，不是拿走别人的东西|steal a phone · stolen from|past *stole*, *stolen*|过去式 *stole*，过去分词 *stolen*
      punish|boys kept in at break for lying;phones taken away from children;prison for drunk drivers|to punish is to make someone suffer for a wrong; to reward is to give them something for doing well|punish 是惩罚；reward 是奖励|reward/rewarded/rewards=reward means to give something for doing well, the opposite of keeping boys in, taking phones away or prison=reward 是奖励，和留堂、没收手机、坐牢正相反;polish/polished/polishes=polish means to rub something until it shines, not to make someone suffer for a wrong=polish 是擦亮，不是惩罚|pun · ish|pun + ish|pun + ish
      state|a report saying clearly that a river is polluted;a name and address given on a form;rules saying in plain words that phones go off|to state is to say something clearly and formally; to imply is to suggest it without saying it|state 是明确陈述；imply 是暗示|imply/implies=imply means to suggest without saying directly, the opposite of saying something clearly and formally=imply 是不直说的暗示，和明确正式地陈述正相反;speculate/speculates=speculate means to guess without the facts, not to say something clearly as a fact=speculate 是没有事实依据的猜测，不是明确陈述事实|state|the a-e spelling, as in *date*|a-e 的拼法，和 *date* 一样
      society|a country that values education;respect for old people;caring for the weakest|a society is people living together with their laws and customs; a norm is a usual way of behaving|society 是社会；norm 是规范|norm/norms=a norm is a way of behaving, not a group of people who value or respect things=norm 是行为方式，不是重视或尊重什么的人群;prejudice/prejudices=a prejudice is an unfair opinion, not people living together=prejudice 是偏见，不是共同生活的人们|so · ci · e · ty|ie in the middle, four syllables|中间是 ie，四个音节
      pressure|students before exams;rising rents and young families;long hours, high rents and always hurrying|pressure is worry from things you must do; growth is getting bigger|pressure 是要做的事带来的压力；growth 是变大|growth=growth is getting bigger, not the worry of exams, rents and long hours=growth 是变大，不是考试、房租和长时间工作带来的担忧;shortage=shortage is not having enough of something, not the feeling of worry=shortage 是某物不够，不是担忧的感觉|pres · sure|press + -ure, with ss said like *sh*|press 加 -ure，ss 读作 *sh*
    `,
  },
});

const together = vocabularyTopic({
  id: "a2-words-living-together",
  title: t("Living Together", "共同生活"),
  summary: t(
    "Relationships, couples and single people; culture and influence; cooperating; bullying; conditions; providing and including.",
    "关系、夫妻和单身的人；文化和影响；合作；欺负人；条件；提供和包括。",
  ),
  intro: t(
    "People of every **culture** live together. A good **relationship** needs people to **cooperate**, and nobody should **bully** others. A school can **provide** help and **include** everyone. These words help you talk about living with others.",
    "各种 **culture**（文化）的人生活在一起。好的 **relationship**（关系）需要大家 **cooperate**（合作），谁都不应该 **bully**（欺负）别人。学校可以 **provide**（提供）帮助，**include**（包括）每个人。这些词帮你说出和别人一起生活。",
  ),
  prerequisites: ["a2-words-people-together"],
  words: [
    word(
      "relationship relationships",
      "the way two or more people feel about and behave toward each other",
      "关系",
      "I have a good {relationship} with my parents. | They were boyfriend and girlfriend, but their {relationship} ended after three years. | Good {relationships} with friends and coworkers need trust.|marriages generations",
      "marriage generation",
    ),
    word(
      "couple couples",
      "two people who are married or in a romantic relationship",
      "情侣；夫妻",
      "The {couple} next door, Tom and his wife Anna, just had their first baby. | Sam and Mia fell in love at school and have been a {couple} ever since.|generation class | Many {couples} who love each other get married in spring.|generations neighbors",
      "generation neighbor",
    ),
    word(
      "single",
      "not married or not in a romantic relationship",
      "单身的",
      "My aunt has never married and has no partner: she's {single}. | Are you married, or are you {single} with no partner? | He's been {single} since he broke up with his girlfriend.",
      "engaged romantic",
    ),
    word(
      "culture cultures",
      "the way of life, customs and ideas of a group of people",
      "文化",
      "I love learning about Japanese {culture}: the food, the art, the festivals and the way people live. | Music, dance and storytelling are all important parts of Irish {culture}. | When you live abroad, you learn a lot about other {cultures}: how people eat, think, dress and celebrate.|customs accents",
      "custom accent",
    ),
    word(
      "cooperate cooperates cooperated cooperating",
      "to work together with others to achieve something",
      "合作；配合",
      "The two countries {cooperate} on climate research, sharing all their data. | The witness refused to {cooperate} with the police and would not answer their questions. | Everyone {cooperated} and helped each other, so we finished early.|competed operated",
      "compete operate",
      "cooperation",
    ),
    word(
      "influence influences influenced influencing",
      "to have an effect on what someone does or what happens; the effect itself",
      "影响",
      "The ocean {influences} the weather on land, keeping coastal winters mild.|triggers derives | Her parents {influenced} her choice of career, but in the end the decision was hers.|triggered derived | Advertising strongly {influences} children, who want every toy they see.|triggers derives",
      "trigger derive",
    ),
    word(
      "condition conditions",
      "the state that something is in; the situation in which people work or live",
      "状况；条件",
      "Working {conditions} in the factory were terrible: hot, dirty and dangerous.|additions traditions | The car is in good {condition}: it runs well and has no scratches. | You can go out on one {condition}: be home by ten.",
      "addition tradition",
    ),
    word(
      "provide provides provided providing",
      "to give something that people need or want",
      "提供",
      "The hotel {provides} free breakfast for every guest.|divides denies | The company will {provide} training for new staff so they can learn the job. | Water was {provided} for the runners so nobody would get thirsty.|divided denied",
      "divide deny",
    ),
    word(
      "include includes included including",
      "to have something as one part of a whole; to make someone or something part of a group",
      "包括；包含",
      "The price {includes} breakfast and dinner, so you pay nothing extra for meals.|concludes excludes | The team {included} two players from Brazil among its eleven.|concluded excluded | Ten people were hurt, {including} two children, so eight adults were hurt.|concluding excluding",
      "conclude exclude",
    ),
    word(
      "bully bullies bullied bullying",
      "to hurt or frighten someone weaker, again and again; a person who does this",
      "欺负；恃强凌弱者",
      "He was {bullied} at school: older boys hit him every day.|protected praised | Schools must stop {bullying}, when strong pupils frighten weaker ones again and again.|protecting praising | The {bully} took the younger boy's lunch money every day.|victim protector",
      "protect praise",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We have a relationship *with* someone, *cooperate with* them and *provide* something *for* them. *Include* takes what is part of a group: *The price includes lunch.*",
        "have a relationship *with* 某人，*cooperate with* 某人，*provide* 某物 *for* 某人。*include* 后接包含在内的东西：*The price includes lunch.*",
      ),
      meaning: t(
        "A *couple* is two people together; a *single* person has no husband, wife or partner. *Influence* is the power to change what people do. *Condition* is the state something is in. To *bully* is to hurt or scare a weaker person again and again.",
        "*couple* 是一对；*single* 是单身。*influence* 是影响力。*condition* 是状况。*bully* 是一次次伤害或吓唬比自己弱的人。",
      ),
      spell: t(
        "*Relationship* is *relation* and -ship; *cooperate* has two o's; *bully* changes y to i in *bullied*; *include* and *provide* end in a silent e.",
        "*relationship* 是 *relation* 加 -ship；*cooperate* 有两个 o；*bully* 变 y 为 i：*bullied*；*include* 和 *provide* 词尾 e 不发音。",
      ),
    },
    notes: `
      relationship|getting on with parents;boyfriend and girlfriend for three years;friends and coworkers who trust each other|a relationship is how people feel and act toward each other; a marriage is between husband and wife|relationship 是关系；marriage 是婚姻|marriage/marriages=a marriage is between a husband and wife, not any way people get on=marriage 是夫妻之间的婚姻，不是任何人际关系;generation/generations=a generation is people born at the same time, not how two people get on=generation 是同一时期出生的人，不是两人的关系|a good relationship · a relationship with|from *relate*|来自 *relate*
      couple|Tom and his wife Anna next door;in love since school;people in love who marry in spring|a couple is two people in love; a neighbor is one person living near you|couple 是一对情侣或夫妻；neighbor 是邻居|generation/generations=a generation is all the people born at the same time, not two people in love=generation 是同一时期出生的人，不是一对恋人;neighbor/neighbors=a neighbor is a person living near you, not two people in love=neighbor 是住在附近的人，不是一对恋人;class=a class is a group of students, not two people in love=class 是一班学生，不是一对恋人|a young couple · a married couple|*a couple of* also means two or a few|*a couple of* 也表示两个或几个
      single|an aunt with no partner;married or with no partner;after a break-up|single means not in a relationship; engaged means agreed to marry|single 是单身的；engaged 是订婚的|engaged=engaged means agreed to marry, not without a partner=engaged 是订了婚，不是没有伴侣;romantic=romantic means showing love, not without a partner=romantic 是浪漫的，不是没有伴侣|single and lives alone · stay single|*single* also means only one: a single ticket|*single* 也表示单个：a single ticket
      culture|Japanese food, art, festivals and way of life;music, dance and storytelling in Ireland;how people abroad eat, think, dress and celebrate|culture is a whole way of life; a custom is one thing people have always done|culture 是整体的生活方式；custom 是人们一直沿袭的某种做法|custom/customs=custom is one thing people have always done, such as shaking hands, not a whole way of life with art, food and ideas=custom 是人们一直沿袭的某件事，比如握手，不是包括艺术、饮食和思想的整体生活方式;accent/accents=accent is the way people say words, not their whole way of life=accent 是说话的口音，不是整体的生活方式|cul · ture|-ture at the end, said like *cher*|结尾 -ture 读作 *cher*
      cooperate|countries sharing all their climate data;a witness answering police questions;everyone helping each other to finish early|to cooperate is to work together; to compete is to try to beat others|cooperate 是合作；compete 是竞争|compete/competed=compete means to try to beat others, the opposite of sharing data, answering questions or helping each other=compete 是竞争，和分享数据、配合回答、互相帮助正相反;operate/operated=operate means to work as a machine does, or to do surgery, not to work together with others=operate 是运转或做手术，不是与他人合作|co · op · er · ate|co + operate|co + operate
      influence|the ocean keeping coastal winters mild;parents and a choice of career;advertising and children wanting every toy|to influence is to have an effect on; to trigger is to make something start suddenly|influence 是产生影响；trigger 是突然引发|trigger/triggers/triggered=trigger means to make something start suddenly, not to have a gentle, lasting effect on weather or choices=trigger 是突然引发，不是对天气或选择产生持续的影响;derive/derives/derived=derive means to get something from a source, not to have an effect on someone=derive 是从来源获得，不是对人产生影响|in · flu · ence|flu in the middle, and -ence at the end|中间是 flu，结尾是 -ence
      condition|a factory that was hot, dirty and dangerous;a car that runs well with no scratches;being home by ten|a condition is the state of something or a rule you must meet; a tradition is a custom|condition 是状况、条件；tradition 是传统|addition/additions=an addition is something added or the adding of numbers, not the state of a factory or car=addition 是添加或加法，不是工厂或车的状况;tradition/traditions=a tradition is an old custom, not how hot or dirty a place is or a rule such as being home by ten=tradition 是传统，不是场所的状况或回家时间的条件|con · di · tion|con + dit + ion|con + dit + ion
      provide|free breakfast for every guest;training so new staff learn the job;water so runners don't get thirsty|to provide is to give people what they need; to deny is to refuse to give it|provide 是提供；deny 是拒绝给予|divide/divides/divided=divide means to split into parts, not to give breakfast, training or water to people=divide 是分开，不是给人提供早餐、培训或水;deny/denies/denied=deny means to refuse to give something, the opposite of free breakfast or water so nobody gets thirsty=deny 是拒绝给予，和免费早餐、让人不口渴的水正相反|pro · vide|pro + vide|pro + vide
      include|meals with nothing extra to pay;two players among a team's eleven;children counted among ten people hurt|to include is to have something as part of a whole; to exclude is to leave it out|include 是包括；exclude 是排除|conclude/concludes/concluded/concluding=conclude means to end or decide, not to have meals, players or children as part of a whole=conclude 是结束或得出结论，不是把餐食、球员或孩子包括在内;exclude/excludes/excluded/excluding=exclude means to leave something out, but the meals cost nothing extra, the players were among the eleven, and the children were counted among the ten=exclude 是排除在外，但餐费不另收、球员在十一人之中、孩子也算在十人里|in · clude|in + clude|in + clude
      bully|older boys hitting him every day;strong pupils frightening weaker ones again and again;taking a younger boy's lunch money|to bully is to hurt or frighten someone weaker again and again; to protect is to keep them safe|bully 是欺负；protect 是保护|protect/protected/protecting=protect means to keep someone safe, the opposite of hitting or frightening them=protect 是保护，和打人或吓唬人正相反;praise/praised/praising=praise means to say good things about someone, not to hurt or frighten them=praise 是表扬，不是伤害或恐吓;victim=victim is the person who gets hurt, not the one who takes the money=victim 是受害者，不是抢钱的人;protector=protector is someone who keeps others safe, the opposite of taking their money=protector 是保护者，和抢别人的钱正相反|bul · ly|a double l, then y|双写 l，结尾是 y
    `,
  },
});

const sure = vocabularyTopic({
  id: "a2-words-how-sure-and-how-much",
  title: t("How Sure and How Much", "多确定，多少"),
  summary: t(
    "Certain, likely and doubt; nearly, seldom and several; main and rapid; balance; a survey.",
    "确定、可能和怀疑；几乎、很少和几个；主要和迅速；平衡；调查。",
  ),
  intro: t(
    "I'm **certain** it will rain today, and it's **likely** to rain tomorrow too. We did a **survey**: **several** students **seldom** read books, but **nearly** all of them like films. These words help you say how sure you are and how much there is.",
    "我 **certain**（确定）今天会下雨，明天也 **likely**（可能）下雨。我们做了一个 **survey**（调查）：**several**（几个）学生 **seldom**（很少）读书，但 **nearly**（几乎）所有人都喜欢电影。这些词帮你说出你有多确定，以及有多少。",
  ),
  prerequisites: ["a2-words-everyday-ideas"],
  words: [
    word(
      "certain",
      "sure; with no doubt",
      "确定的",
      "Are you {certain}, really sure, that you locked the door? | I'm {certain} she'll win. I have no doubt. | We are {certain} that it will rain tomorrow: there's no doubt.",
      "uncertain nervous",
    ),
    word(
      "doubt doubts",
      "a feeling of not being sure",
      "怀疑",
      "There's no {doubt} that she is the best player: everyone is sure. | I have some {doubts} about his plan: I'm not sure it will work.|favors opinions | If you're in {doubt} and not sure, ask the teacher.",
      "favor opinion",
    ),
    word(
      "likely",
      "probable; expected to happen",
      "可能的",
      "It's {likely} to rain later; look at those dark clouds. | She is the most {likely} person to get the job: she has the most experience. | Prices are {likely} to rise again next year, as they have every year.",
      "unlikely uncertain",
    ),
    word(
      "nearly",
      "almost; not quite",
      "几乎；差不多",
      "It's {nearly} midnight: just five minutes to go. | I {nearly} missed the bus, but I caught it just in time. | {Nearly} all the students passed; only two failed.",
      "dramatically considerably",
      "approximately roughly virtually",
    ),
    word(
      "seldom",
      "not often; rarely",
      "很少；不常",
      "We {seldom} see snow in this part of the country: maybe once in ten years. | He {seldom} speaks at a meeting, but when he does, people listen. | {Seldom} have I seen such a beautiful view: it was one of a kind.",
      "often always",
    ),
    word(
      "several",
      "more than two but not very many",
      "几个；数个",
      "I have called her {several} times, three or four, but she never answers. | {Several} people, five in all, were hurt in the accident, but nobody died. | We waited for {several} hours, about three, before the doctor came.",
      "countless severe",
    ),
    word(
      "main",
      "most important or largest",
      "主要的",
      "The {main} reason I moved was the job: it mattered more than anything else. | The {main} road through the town, the biggest one, is always busy. | Rice is the {main} food in many Asian countries, eaten more than any other.",
      "minor manual",
    ),
    word(
      "rapid",
      "happening very quickly",
      "迅速的",
      "The city has seen {rapid} growth: it doubled in five years. | There was a {rapid} change in the weather: in ten minutes the sun was gone and it was snowing. | She made {rapid} progress in English and was fluent in six months.",
      "gradual slight",
      "rapidly",
    ),
    word(
      "balance",
      "a state in which different things have the right amounts; the ability to stay upright",
      "平衡",
      "It's hard to find a good {balance} between work and family. | She lost her {balance} and fell off the bike. | The government must keep a {balance} between freedom and safety.",
      "gratitude relaxation",
      "harmony",
    ),
    word(
      "survey surveys",
      "a set of questions that you ask many people to find out what they think or do",
      "调查",
      "A {survey} showed that most students sleep less than eight hours.|hypothesis conclusion | Please fill in our short online {survey}.|hypothesis outcome | We did a {survey} of 500 people.|hypothesis conclusion",
      "surgery service",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Seldom* goes before the verb, like *often*: *I seldom eat meat.* We say *likely to* do something, *no doubt*, and *several* with a plural: *several books*.",
        "*seldom* 和 *often* 一样放在动词前：*I seldom eat meat.* 说 *likely to* 做某事、*no doubt*，*several* 后跟复数：*several books*。",
      ),
      meaning: t(
        "*Certain* is sure, and *doubt* is not feeling sure. *Nearly* means almost, *seldom* means not often, and *several* means more than two but not many. *Main* means most important, *rapid* means fast, and a *balance* is when things are equal.",
        "*certain* 是确定，*doubt* 是怀疑。*nearly* 是几乎，*seldom* 是很少，*several* 是好几个。*main* 是主要的，*rapid* 是迅速的，*balance* 是平衡。",
      ),
      spell: t(
        "*Doubt* has a silent b; *certain* ends in -ain; *several* has three syllables; *survey* ends in -ey.",
        "*doubt* 里的 b 不发音；*certain* 以 -ain 结尾；*several* 有三个音节；*survey* 以 -ey 结尾。",
      ),
    },
    notes: `
      certain|really sure about a locked door;no doubt she'll win;rain with no doubt|certain means sure; uncertain means not sure|certain 是确定的；uncertain 是不确定的|uncertain=uncertain means not sure, the opposite of having no doubt=uncertain 是不确定，和毫无疑问相反;nervous=nervous means worried, not sure with no doubt=nervous 是紧张担心，不是毫无疑问|be certain that · for certain|adverb *certainly*|副词 *certainly*
      doubt|the best player everyone is sure of;not being sure a plan will work;not being sure and asking the teacher|a doubt is a feeling of not being sure; an opinion is what you think|doubt 是怀疑；opinion 是观点|favor/favors=a favor is a kind act or support, not a feeling of not being sure=favor 是帮忙或支持，不是不确定的感觉;opinion/opinions=an opinion is what you think, not a feeling of not being sure=opinion 是你的想法，不是不确定的感觉|no doubt · in doubt|the b is silent: *dout*|b 不发音：*dout*
      likely|dark clouds before rain;the candidate with the most experience;prices that rise every year|likely means expected to happen; unlikely means not expected|likely 是可能的；unlikely 是不太可能的|unlikely=unlikely means not expected, but dark clouds and past years point the other way=unlikely 是不太可能，而乌云和往年的情况恰恰相反;uncertain=uncertain means not sure, but here there are clear signs=uncertain 是不确定，而这里有明显迹象|like · ly|like + ly|like + ly
      nearly|five minutes to midnight;a bus caught just in time;all but two students|nearly means almost but not quite; considerably means by a lot|nearly 是几乎；considerably 是大大地|dramatically=dramatically describes a big change, not *almost*=dramatically 描述大变化，不是"几乎";considerably=considerably means by a large amount, not *almost*=considerably 是大幅度地，不是"几乎"|near · ly|near + ly|near + ly
      seldom|snow maybe once in ten years;someone who rarely speaks but is heard when he does;a view that was one of a kind|seldom means not often; often means many times|seldom 是很少；often 是经常|often=often means many times, the opposite of once in ten years or a view that was one of a kind=often 是经常，和十年一次、独一无二正相反;always=always means every time, the opposite of once in ten years or speaking only now and then=always 是总是，和十年一次、偶尔发言正相反|sel · dom|sel + dom|sel + dom
      several|three or four calls;five people hurt;about three hours of waiting|several means more than two but not many; countless means too many to count|several 是几个；countless 是无数的|countless=countless means too many to count, the opposite of three or four, five in all or about three=countless 是无数的，和三四次、一共五人、大约三小时正相反;severe=severe means very serious or strict, not a small number=severe 是严重的，不是一个小数目|sev · er · al|sever + al|sever + al
      main|a job that mattered more than anything else;the biggest road through town;the food eaten more than any other|main means most important or largest; minor means small and less important|main 是主要的；minor 是次要的|minor=minor means small and less important, the opposite of what matters most, the biggest road or the most eaten food=minor 是次要的，和最重要、最大或吃得最多正相反;manual=manual means done with the hands, not most important or largest=manual 是手工的，不是最主要或最大的|main|m + ain, not *mane*|m + ain，别写成 *mane*
      rapid|a city doubled in five years;snow in ten minutes;fluent in six months|rapid means very quick; gradual means slow|rapid 是迅速的；gradual 是逐渐的|gradual=gradual means slow over a long time, not very quick=gradual 是缓慢的，不是迅速的;slight=slight means small, not very quick=slight 是轻微的，不是迅速的|rapid growth · rapid progress|adverb *rapidly*|副词 *rapidly*
      balance|work and family in the right amounts;falling off a bike;freedom and safety kept equal|balance is the right amount of each thing, or staying upright; harmony is things fitting together peacefully|balance 是平衡；harmony 是和谐|gratitude=gratitude is feeling thankful, not the right amount of each thing or staying upright=gratitude 是感激，不是各方比例合适或站稳;relaxation=relaxation is being calm, not keeping things in the right amounts=relaxation 是放松，不是保持比例合适|bal · ance|-ance at the end, with one l|结尾是 -ance，一个 l
      survey|most students sleeping less than eight hours;a short online one;500 people asked|a survey is questions for many people; a hypothesis is an idea you test|survey 是调查；hypothesis 是假设|hypothesis=a hypothesis is an idea you test, not questions you ask many people=hypothesis 是待检验的想法，不是问卷;conclusion=a conclusion is what you decide, not questions you ask=conclusion 是结论，不是问卷;outcome=an outcome is a result, not questions you fill in=outcome 是结果，不是要填的问卷|do a survey · fill in a survey|*survey* is not *surgery*|*survey* 不是 *surgery*
    `,
  },
});

// Thinking and linking words that B1 taught, all of them on the list of level 3.

const thinking = vocabularyTopic({
  id: "b1-words-thinking",
  title: t("Thinking", "思考"),
  summary: t(
    "Reminding, imagining and wondering; realizing, believing and considering; supposing and preferring; solving, comparing, discussing and describing; making sense.",
    "提醒、想象和想知道；意识到、相信和考虑；猜想和更喜欢；解决、比较、讨论和描述；有道理。",
  ),
  intro: t(
    "Before you **decide**, **consider** both plans, **compare** them, **discuss** them with a friend and **imagine** how each would feel; you may **realize** that one is clearly better. These words help you talk about what goes on in your mind.",
    "做决定之前，先 **consider**（考虑）两个方案，**compare**（比较）一下，和朋友 **discuss**（讨论），再 **imagine**（想象）各自的感受；你也许会 **realize**（意识到）其中一个明显更好。这些词帮你谈论头脑里的想法。",
  ),
  prerequisites: ["a2-words-how-sure-and-how-much"],
  words: [
    word(
      "remind reminds reminded reminding",
      "to make someone remember something",
      "提醒；使想起",
      "I'll forget otherwise, so please {remind} me to buy milk on the way home. | This song {reminds} me of my summer holiday.|tells warns | She {reminded} us that the essay was due on Friday, as she had said last week.|told warned",
      "tell warn",
    ),
    word(
      "imagine imagines imagined imagining",
      "to make a picture of something in your mind",
      "想象",
      "Close your eyes and {imagine} a picture in your mind of a beach in the sun. | I can't {imagine} life without my phone. | As a child, she knew her toys couldn't talk, but she liked to {imagine} that they could.|guess believe",
      "guess believe",
    ),
    word(
      "wonder wonders wondered wondering",
      "to want to know something",
      "想知道",
      "I {wonder} why the sky is blue, so I'll ask my teacher tomorrow. | She {wondered} if she had left the door open, so she went back to check.|knew remembered | I was {wondering} if you could help me; are you free?|knowing remembering",
      "know remember",
    ),
    word(
      "realize realizes realized realizing",
      "to suddenly understand or notice something",
      "意识到",
      "When I got to school, I {realized} I had left my bag at home.|imagined guessed | Look at the clock! Do you {realize} how late it is? | He didn't {realize} that the shop was closed until he reached the door.",
      "imagine guess",
    ),
    word(
      "believe believes believed believing",
      "to think that something is true",
      "相信",
      "Do you {believe} in ghosts? | Nobody {believed} his story about the dog eating his homework; they all thought it was a lie.|imagined guessed | I'm sure of it: I {believe} every child should go to school.",
      "imagine guess",
      "suppose",
    ),
    word(
      "consider considers considered considering",
      "to think carefully about something before deciding",
      "考虑",
      "We're {considering} moving to a bigger flat, but we haven't decided yet.|preferring realizing | Please think carefully and {consider} my idea before you say no. | She {considered} studying abroad for a long time, but in the end decided to stay.|preferred realized",
      "prefer realize",
    ),
    word(
      "suppose supposes supposed supposing",
      "to think that something is probably true",
      "猜想；认为",
      "I {suppose} you're right; I can't think of a better answer. | The lights are off, so I {suppose} they've gone out. | Where's Tom? I {suppose} he's still in bed; he usually is at this time.",
      "doubt prefer",
      "guess believe",
    ),
    word(
      "prefer prefers preferred preferring",
      "to like one thing more than another",
      "更喜欢",
      "I {prefer} tea to coffee, so I drink tea every morning. | Which seat would you {prefer}: by the window or by the door? Choose the one you like. | She {prefers} walking to taking the bus, because she likes the fresh air.|compares considers",
      "compare consider",
    ),
    word(
      "solve solves solved solving",
      "to find the answer to a problem",
      "解决；解答",
      "Can you {solve} this math problem? I can't find the answer. | The engineers {solved} the problem with the bridge, and now it is safe again.|guessed compared | We need to {solve} this problem together and find a way out.",
      "guess compare",
    ),
    word(
      "compare compares compared comparing",
      "to look at two or more things to see how they are the same or different",
      "比较",
      "{Compare} the two pictures and find five differences. | Don't {compare} yourself to your brother; you are different, not worse. | {Compared} to Beijing, my town is very quiet.|Preferred Described",
      "prefer describe",
    ),
    word(
      "discuss discusses discussed discussing",
      "to talk about something with other people",
      "讨论",
      "Let's {discuss} this together at the meeting and hear everyone's opinion. | We {discussed} the problem with our teacher for an hour, sharing our ideas.|described compared | In groups, talk with each other and {discuss} your favorite books.",
      "describe compare",
    ),
    word(
      "describe describes described describing",
      "to say what something or someone is like",
      "描述",
      "Can you {describe} the man you saw: how tall was he, and what was he wearing? | She {described} her new house so well that I could picture every room.|discussed compared | {Describe} your best friend in five sentences: say what she looks like and what she is like.",
      "discuss compare",
    ),
    word(
      "sense senses",
      "a feeling or an understanding; one of sight, hearing, smell, taste and touch; a meaning",
      "感觉；意识；意义",
      "Of the five, the {sense} I use most is sight. | Dogs have a very good {sense} of smell, so they can find things with their noses. | Hearing and smell are two of our five {senses}.|memories minds",
      "memory mind",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        '*Discuss* and *describe* are both ways of talking, but you *discuss* a subject with other people and share opinions, and you *describe* what something is like so that someone can picture it. Look for "with" and "opinions", or for what someone looks like.',
        "*discuss* 和 *describe* 都是“说”，但 *discuss* 是和别人一起讨论、交换看法，*describe* 是描述某物的样子让人能想象出来。留意 “with” 和 “opinions”，或者对外貌的描写。",
      ),
      meaning: t(
        "*Remind* is not *remember*: you *remember* something yourself, and you *remind* another person so that they remember it. Check whether the meaning makes someone else remember.",
        "*remind* 不是 *remember*：*remember* 是自己记得，*remind* 是让别人记起来。看清释义是不是让别人想起某事。",
      ),
      spell: t(
        "*Believe* has ie after the l, and *prefer* doubles the r in *preferred* and *preferring* because the stress is on -fer.",
        "*believe* 里 l 后面是 ie；*prefer* 重音在 -fer，所以 *preferred*、*preferring* 要双写 r。",
      ),
    },
    notes: `
      remind|milk I would otherwise forget;a song that brings back a summer holiday;an essay date said last week|to remind is to make someone else remember; to tell is to give them new information|remind 是提醒别人记起；tell 是告诉别人新信息|tell/tells/told=tell means to give someone new information, not to make them remember something they already knew=tell 是告诉新的信息，不是让人想起已知的事;warn/warns/warned=warn means to tell someone about a danger, not to make them remember something=warn 是提醒危险，不是让人想起某事|re · mind|remind someone to do something · remind someone of something|remind sb to do / of sth
      imagine|a picture in your mind with closed eyes;life without a phone;toys talking that she knew couldn't talk|to imagine is to make a picture in your mind; to believe is to think something is true|imagine 是在脑中想象；believe 是相信为真|guess=guess means to give an answer without knowing, not to make a picture in your mind=guess 是不确定地猜，不是在脑中构想画面;believe=believe means to think something is really true, not to picture something you know is not real=believe 是认为确实如此，不是想象明知不真的事|im · ag · ine|g said like j, and the noun drops the e: imagination|g 读作 j；名词去掉 e：imagination
      wonder|why the sky is blue, to ask a teacher about;a door that may be open, so she went back;help asked for politely|to wonder is to want to know; to know is to be sure already|wonder 是想知道；know 是已经知道|know/knew/knowing=know means to be sure already, not to want to find out=know 是已经知道，不是想去弄清;remember/remembered/remembering=remember means to keep something in your mind from before, not to want to find something out=remember 是记得以前的事，不是想弄清楚|won · der|o said like *u*; *wander* with a means to walk around|o 读作 *u*；带 a 的 *wander* 是“闲逛”
      realize|a bag left at home noticed at school;the clock showing how late it is;a closed shop noticed at the door|to realize is to suddenly understand something true; to imagine is to picture something in your mind|realize 是突然意识到；imagine 是想象|imagine/imagined=imagine means to make a picture in your mind, not to suddenly notice something true=imagine 是在脑中想象，不是突然注意到真实情况;guess/guessed=guess means to give an answer without being sure, not to suddenly understand what is really true=guess 是不确定地猜，不是突然明白真相|re · al · ize|real + -ize; British English also writes *realise*|real 加 -ize；英式也写 *realise*
      believe|ghosts;a story everyone thought was a lie;every child going to school|to believe is to think that something is true; to guess is to answer without being sure|believe 是相信；guess 是猜|imagine/imagined=imagine means to make a picture in your mind, not to think something is really true=imagine 是在脑中想象，不是认为确实如此;guess/guessed=guess means to answer without being sure, not to feel sure something is true=guess 是没把握地猜，不是确信为真|be · lieve|believe in something · believe someone|believe in 是“信仰、相信存在”
      consider|a bigger flat not decided yet;an idea before saying no;studying abroad before deciding to stay|to consider is to think carefully before deciding; to prefer is to like one thing more|consider 是考虑；prefer 是更喜欢|prefer/preferring/preferred=prefer means to like one thing more than another, not to think carefully before you decide=prefer 是更喜欢，不是在决定前仔细考虑;realize/realizing/realized=realize means to suddenly understand something, not to think carefully over time=realize 是突然意识到，不是长时间仔细考虑|con · sid · er|consider doing something, with -ing|consider doing，后接 -ing
      suppose|the best answer you can think of;lights off meaning they've gone out;Tom in bed as he usually is|to suppose is to think something is probably true; to doubt is to think it is probably not|suppose 是猜想多半如此；doubt 是怀疑|doubt=doubt means to think something is probably not true, the opposite of thinking it probably is=doubt 是认为多半不对，正好和认为多半如此相反;prefer=prefer means to like one thing more, not to think something is probably true=prefer 是更喜欢，不是认为多半如此|sup · pose|be supposed to means should: you're supposed to wear a uniform|be supposed to 表示“应该”
      prefer|tea every morning instead of coffee;the seat you like best;walking for the fresh air|to prefer is to like one thing more than another; to compare is to look at how they differ|prefer 是更喜欢；compare 是比较|compare/compares=compare means to look at how things are the same or different, not to like one more=compare 是看异同，不是更喜欢其中一个;consider/considers=consider means to think carefully about something, not to like one thing more than another=consider 是仔细考虑，不是更喜欢某样|pre · fer|prefer A to B · preferred, preferring with double r|prefer A to B；preferred 双写 r
      solve|a math problem with no answer yet;a bridge made safe again;a way out found together|to solve is to find the answer to a problem; to guess is to give an answer without being sure|solve 是解决；guess 是猜|guess/guessed=guess means to give an answer without being sure, not to find the real answer to a problem=guess 是不确定地猜，不是找到真正的答案;compare/compared=compare means to look at how things are the same or different, not to find an answer=compare 是看异同，不是找到答案|solve|solve a problem · solve a mystery; the noun is *solution*|名词是 *solution*
      compare|five differences between two pictures;yourself and your brother;a quiet town and Beijing|to compare is to look at how things are the same or different; to prefer is to like one more|compare 是比较；prefer 是更喜欢|prefer/Preferred=prefer means to like one thing more, not to look at how two things are the same or different=prefer 是更喜欢，不是看两样东西的异同;describe/Described=describe means to say what one thing is like, not to look at two things side by side=describe 是说一样东西的样子，不是把两样放在一起比|com · pare|compare A with B or compare A to B; compared to…|compare A with/to B
      discuss|everyone's opinion at the meeting;sharing ideas with a teacher for an hour;favorite books in groups|to discuss is to talk about something with other people; to describe is to say what something is like|discuss 是和别人讨论；describe 是描述|describe/described=describe means to say what something is like, not to share opinions about it with others=describe 是说某物的样子，不是和别人交换看法;compare/compared=compare means to look at how things are the same or different, not to talk with others and share opinions=compare 是看异同，不是和别人交换看法|dis · cuss|discuss something, with no *about*|discuss sth，不加 about
      describe|how tall a man was and what he wore;every room of a new house;what a best friend looks like|to describe is to say what something is like; to discuss is to talk about it with others|describe 是描述；discuss 是讨论|discuss/discussed=discuss means to talk about something with others and share opinions, not to tell what it looks like=discuss 是和别人交换看法，不是讲它的样子;compare/compared=compare means to look at two things to see how they differ, not to say what one is like=compare 是看两样东西的不同，不是说一样东西的样子|de · scribe|describe something to someone; the noun is *description*|describe sth to sb；名词 *description*
      sense|sight, used most of the five;a dog's nose for smell;hearing and smell among the five|a sense is sight, hearing, smell, taste or touch, or an understanding; a memory is something you remember|sense 是感官或感觉；memory 是记忆|memory/memories=memory is something you keep in your mind from before, not sight, hearing or smell=memory 是记住的往事，不是视觉、听觉或嗅觉;mind/minds=mind is the part of you that thinks, not one of sight, hearing, smell, taste and touch=mind 是思考的头脑，不是五种感官之一|sense|make sense · a sense of humor · the five senses|make sense 是“说得通”
    `,
  },
});

const linking = vocabularyTopic({
  id: "b1-words-little-words-4",
  title: t("Linking Words 1", "连接词 1"),
  summary: t(
    "Within, might, whose and whom; although, though and however; unless, either, neither and whether; toward.",
    "within、might、whose 和 whom；although、though 和 however；unless、either、neither 和 whether；toward。",
  ),
  intro: t(
    "**Although** it was late, I walked **toward** the station: I **might** catch the last train, **unless** it had left, and I didn't know **whether** to run. These small words join ideas and show how they are linked.",
    "**Although**（虽然）已经很晚了，我还是 **toward**（朝着）车站走去：我 **might**（可能）赶上末班车，**unless**（除非）它已经开走了，我也不知道 **whether**（是否）该跑。这些小词把想法连接起来，说明它们之间的关系。",
  ),
  prerequisites: ["a2-words-little-words-3"],
  words: [
    word(
      "within",
      "inside a period of time or a distance",
      "在……之内",
      "Please answer {within} two days, before Friday at the latest. | The school is {within} walking distance of my house. | You'll get your results {within} a week, or maybe sooner.",
      "toward during",
    ),
    word(
      "might",
      "a word that shows that something is possible",
      "可能",
      "Take an umbrella: it {might} rain later, though I'm not sure. | I {might} go to the party, but I'm not sure. | He {might} be at home, or he might be at work: try calling him.",
      "must will",
    ),
    word(
      "whom",
      "who, used after words such as to, with and for",
      "谁（宾格）",
      "To {whom} should I send the letter? | The man with {whom} she works is from Canada. | {Whom} did you meet at the party?",
      "whose whether",
    ),
    word(
      "although",
      "a word that joins two ideas when the second one is surprising",
      "尽管；虽然",
      "{Although} it was raining hard, we still went for a walk.|Because Unless | I enjoyed the film, {although} it was much too long. | {Although} she's only ten, she plays the piano beautifully.|Because Unless",
      "because unless",
      "though however",
    ),
    word(
      "though",
      "although; but, at the end of a sentence",
      "虽然；不过",
      "It's a small flat. I like it, {though}. | Even {though} he was tired, he finished his homework. | {Though} the test was hard, everyone passed.",
      "because unless",
      "although however",
    ),
    word(
      "however",
      "but; a word that adds an idea that is different",
      "然而；但是",
      "The hotel was nice. {However}, the food was terrible.|Instead Also | I'd love to come. {However}, I have an exam that day, so I can't.|Instead Also | Most students passed. Some, {however}, need to take the test again.",
      "instead also",
      "although though",
    ),
    word(
      "unless",
      "except if",
      "除非",
      "You can't go out {unless} you finish your homework. | I'll walk to school {unless} it rains; if it rains, I'll take the bus. | {Unless} you hurry, you'll miss the bus.|If Because",
      "if because",
    ),
    word(
      "either",
      "one or the other of two; also, after a sentence with not",
      "两者之一；也（用于否定句）",
      "You can have {either} tea or coffee. | I don't like it, and my sister doesn't {either}. | There are shops on {either} side of the street.",
      "neither both",
    ),
    word(
      "neither",
      "not one and not the other of two",
      "两者都不",
      '{Neither} of my parents can swim, so they never go in the sea.|Either Both | "I don\'t like coffee." "{Neither} do I." | {Neither} answer is right. Try again.|Either Both',
      "either both",
    ),
    word(
      "whether",
      "if, when there are two possible answers",
      "是否",
      "I don't know {whether} to laugh or cry. | She asked me {whether} I was coming to the party. | {Whether} you like it or not, you have to go to school.",
      "unless either",
    ),
    word(
      "toward",
      "in the direction of",
      "朝着；向",
      "The dog ran {toward} me. | She walked {toward} the door but stopped before she reached it. | We drove {toward} the mountains, which got bigger as we came closer.",
      "within across",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Although* and *however* both bring a surprise, but *although* joins two parts inside one sentence, and *however* starts a new sentence or sits between commas. Look at the full stop: if a new sentence begins at the gap, it is *however*.",
        "*although* 和 *however* 都引出转折，但 *although* 在同一个句子里连接两部分，*however* 用在新句子开头或夹在逗号之间。看句号：如果空格处开始了新句子，就用 *however*。",
      ),
      meaning: t(
        "*Whose* and *who's* sound the same, but *whose* asks who something belongs to, and *who's* is short for *who is*. Check whether the meaning is about belonging.",
        "*whose* 和 *who's* 读音相同，但 *whose* 问东西属于谁，*who's* 是 *who is* 的缩写。看清释义是不是在说归属。",
      ),
      spell: t(
        "*Neither* and *either* both have ei, not ie, and *toward* has no s in American English, while British English often writes *towards*.",
        "*neither* 和 *either* 都写 ei，不写 ie；美式 *toward* 没有 s，英式常写 *towards*。",
      ),
    },
    notes: `
      within|two days before Friday;walking distance of my house;a week or sooner|within means inside a time or distance, not later; during means at some time in a period|within 是在……之内；during 是在……期间|toward=toward means in the direction of a place, not inside a time limit=toward 是朝着某处，不是在时限之内;during=during means at some time while something is happening, not before a time limit ends=during 是在某事进行期间，不是在期限到之前|with · in|with + in, one word|with 加 in，写成一个词
      might|rain that may come later;a party I'm not sure about;home or work|might shows that something is possible; must shows that it is necessary or certain|might 表示可能；must 表示必须或肯定|must=must shows that something is necessary or that you are sure, not that it is only possible=must 表示必须或很肯定，不是仅仅有可能;will=will shows that something is sure to happen, not only possible=will 表示一定会发生，不是只是可能|might|might + verb with no -s and no to: it might rain|might 后接动词原形，不加 to
      whom|a letter sent to someone;a man she works with;a person met at the party|whom is who after a word like to or with; whose is about who owns something|whom 是宾格的“谁”；whose 是“谁的”|whose=whose asks who owns something, not the person after to or with=whose 问东西是谁的，不是介词后面的人;whether=whether shows two possible answers, not a person=whether 表示两种可能，不是指人|whom|to whom · with whom · for whom|to whom、with whom 等
      although|rain and still a walk;a film enjoyed though much too long;a ten-year-old playing piano beautifully|although joins a surprising idea inside one sentence; because gives a reason|although 引出意外，在同一句里连接；because 给出原因|because=because gives the reason for something, not a surprising idea that goes against it=because 给出原因，不是引出相反的意外;unless=unless means except if, not a surprise that is already true=unless 是“除非”，不是已经发生的意外|al · though|one l: al-, and ough said like *oh*|只有一个 l；ough 读作 *oh*
      though|a small flat I still like;finishing homework while tired;a hard test that everyone passed|though means although, and can also end a sentence; because gives a reason|though 是“虽然”，还可放在句末；because 给出原因|because=because gives the reason, not a surprising idea=because 给出原因，不是意外的转折;unless=unless means except if, not although=unless 是“除非”，不是“虽然”|though|even though · …, though. at the end|even though；也可放句末
      however|a nice hotel with terrible food;an exam that stops me coming;students who must take the test again|however adds a different idea and starts a new sentence or sits between commas; also adds more of the same|however 引出转折；also 补充同类|instead=instead means in place of something, not a surprising different idea=instead 是“代替”，不是引出相反的意思;also=also adds one more of the same kind, not a different idea=also 补充同类，不是引出相反的意思|how · ev · er|however + comma: However, …|however 后常加逗号
      unless|going out after homework;the bus if it rains;hurrying for the bus|unless means except if; if means in the case that|unless 是“除非”；if 是“如果”|if=if means in the case that, the opposite of except if=if 是“如果”，正好和“除非”相反;because=because gives a reason, not a condition=because 给出原因，不是条件|un · less|double s; unless + present for the future: unless it rains|双写 s；unless 后用一般现在时
      either|tea or coffee;a sister who doesn't like it too;shops on both sides|either means one or the other of two, or also after not; neither means not one and not the other|either 是两者之一，或用于否定句的“也”；neither 是两者都不|neither=neither means not one and not the other, not one of the two=neither 是两者都不，不是两者之一;both=both means the two together, not one or the other=both 是两者都，不是任选其一|ei · ther|either… or…; not… either|either… or…；not… either
      neither|parents who never go in the sea;a reply to "I don't like coffee";an answer to try again|neither means not one and not the other of two; either means one or the other|neither 是两者都不；either 是两者之一|either=either means one or the other, not not one and not the other=either 是两者之一，不是两个都不;both=both means the two together, the opposite of not one and not the other=both 是两个都，正好和两个都不相反|nei · ther|Neither do I. · neither… nor…|Neither do I.；neither… nor…
      whether|laughing or crying;coming to the party or not;liking school or not|whether shows two possible answers; unless means except if|whether 表示“是否”；unless 是“除非”|unless=unless means except if, not a choice between two answers=unless 是“除非”，不是两种选择;either=either is one of two things, not a word that asks between two answers=either 是两者之一，不是引出“是否”|wheth · er|whether… or not; *weather* is rain and sun|whether… or not；*weather* 是天气
      toward|a dog running to me;a door not reached;mountains getting bigger as we came closer|toward means in the direction of; across means from one side to the other|toward 是朝着；across 是横穿|within=within means inside a time or distance, not in the direction of a place=within 是在时间或距离之内，不是朝着某处;across=across means from one side to the other, not moving in the direction of something=across 是从一边到另一边，不是朝着某物|to · ward|toward in American English, towards in British English|美式 toward，英式 towards
    `,
  },
});

/** topics are the word topics this file adds to A2. */
export const topics: readonly TopicDef[] = [
  feelings,
  health,
  work,
  music,
  trips,
  science,
  money,
  law,
  together,
  sure,
  thinking,
  linking,
].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [
  feelings,
  health,
  work,
  music,
  trips,
  science,
  money,
  law,
  together,
  sure,
  thinking,
  linking,
].map((v) => v.batch);
