// C1 words of moods: cheerful and eager moods, and uneasy and longing ones
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const bright = vocabularyTopic({
  id: "c1-words-moods-1",
  title: t("Moods, 1", "情绪（一）"),
  summary: t(
    "Bright and eager moods: carefree, cheery, upbeat and jolly; dreamy, passionate, avid and zeal; optimism and pessimism.",
    "明快与热切的情绪：无忧无虑的、愉快的、乐观向上的和快活的；梦幻般的、充满激情的、热衷的和热忱；乐观和悲观。",
  ),
  intro: t(
    "A **carefree** summer has no worries, a **cheery** wave is bright and friendly, an **upbeat** coach stays hopeful, and a **jolly** neighbor is full of fun. A **dreamy** look is far away in thought, a **passionate** speaker feels very strongly, an **avid** reader reads all the time, and **zeal** is great energy for something. **Optimism** expects good things, and **pessimism** expects the worst.",
    "**carefree**（无忧无虑的）夏天没有烦恼，**cheery**（愉快的）挥手明快友好，**upbeat**（乐观向上的）教练始终充满希望，**jolly**（快活的）邻居总是很风趣。**dreamy**（梦幻般的）神情说明思绪飘远了，**passionate**（充满激情的）演讲者感受强烈，**avid**（热衷的）读者总在读书，**zeal**（热忱）是对某事的巨大干劲。**optimism**（乐观）期待好事，**pessimism**（悲观）预料最坏的结果。",
  ),
  prerequisites: ["c1-words-warmth-and-care-2"],
  words: [
    word(
      "carefree",
      "having no worries or problems",
      "无忧无虑的",
      "We spent a {carefree} summer at the beach with no homework.|anxious stressful | As a child she had a {carefree} life on the farm.|troubled worried | He laughed in a {carefree} way, as if nothing could go wrong.|nervous fearful",
      "careless careful",
    ),
    word(
      "cheery",
      "bright and cheerful",
      "愉快的；欢快的",
      "The nurse gave us a {cheery} wave as we arrived.|gloomy grumpy | Bright yellow curtains make the kitchen look {cheery}.|dreary dull | She answered the phone in a {cheery} voice.|weary bored",
      "cheerful cherry",
    ),
    word(
      "upbeat",
      "cheerful and hopeful",
      "乐观向上的；欢快的",
      "The coach stayed {upbeat} even after the team lost.|downhearted defeated | The song has an {upbeat} tune that makes you want to dance.|mournful sleepy | The doctor's report was {upbeat}: she was getting better fast.|grim worrying",
      "upset upright",
    ),
    word(
      "jolly",
      "happy, friendly and full of fun",
      "快活的；愉快的",
      "Our {jolly} neighbor always has a joke to tell.|grumpy serious | We had a {jolly} time singing songs around the campfire.|dreadful lonely | The {jolly} clown made all the children laugh.|frightening miserable",
      "jelly holly",
    ),
    word(
      "dreamy dreamily",
      "seeming far away in pleasant thoughts, or soft and pleasant like a dream",
      "梦幻般的；心不在焉的",
      "She had a {dreamy} look on her face as she listened to the music.|alert anxious | The soft lights gave the room a {dreamy} feel.|harsh tense | He stared {dreamily} out of the window instead of doing his work.|alertly busily",
      "dreary drowsy",
    ),
    word(
      "passionate passionately",
      "having or showing very strong feelings about something",
      "充满激情的；热衷的",
      "She is {passionate} about protecting animals.|indifferent bored | He gave a {passionate} speech about clean water for every village.|dull halfhearted | They argued {passionately} for a new park.|calmly halfheartedly",
      "passion patient",
    ),
    word(
      "avid",
      "very keen and eager about something you do often",
      "热衷的；渴望的",
      "My brother is an {avid} reader who finishes a book every week.|reluctant occasional | She is an {avid} fan of football and never misses a game.|indifferent former | {Avid} collectors queued for hours to buy the rare stamps.|Casual Reluctant",
      "vivid avoid",
    ),
    word(
      "zeal",
      "great energy and eagerness for something",
      "热忱；热情",
      "She cleaned the classroom with great {zeal}.|laziness reluctance | His {zeal} for science led him to become a doctor.|boredom dislike | The volunteers worked with such {zeal} that they finished early.|slowness unwillingness",
      "seal zest",
    ),
    word(
      "optimism",
      "the feeling that good things will happen",
      "乐观",
      "Despite the rain, she was full of {optimism} about the trip.|doubt despair | There is growing {optimism} that the sick bird will recover.|fear alarm | He faced the new school year with {optimism}.|dread gloom",
      "optimist optimum",
    ),
    word(
      "pessimism",
      "the feeling that bad things will happen",
      "悲观",
      "His {pessimism} made him expect the worst from every test.|confidence hope | There was a mood of {pessimism} after the team lost five games in a row.|joy celebration | Try not to give in to {pessimism}: things often turn out better than you fear.|cheer delight",
      "pessimist optimism",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Carefree* has no worries, *cheery* is bright, *upbeat* stays hopeful, *jolly* is full of fun, and *dreamy* is far away in thought.",
        "*carefree* 无忧无虑，*cheery* 明快，*upbeat* 保持乐观，*jolly* 充满乐趣，*dreamy* 思绪飘远。",
      ),
      meaning: t(
        "*Passionate* feels strongly, *avid* does something eagerly and often, *zeal* is eager energy, *optimism* expects good things and *pessimism* expects bad ones.",
        "*passionate* 感受强烈，*avid* 热切而经常地做某事，*zeal* 是热切的干劲，*optimism* 期待好事，*pessimism* 预料坏事。",
      ),
      spell: t(
        "*Carefree* is one word; *cheery* has one r before the y; *optimism* and *pessimism* both end in *-ism*, and *pessimism* has a double s.",
        "*carefree* 是一个词；*cheery* 在 y 前只有一个 r；*optimism* 和 *pessimism* 都以 *-ism* 结尾，*pessimism* 有两个 s。",
      ),
    },
    notes: `
      carefree|a summer with no homework;a childhood on the farm;laughing as if nothing could go wrong|carefree has no worries; careless makes mistakes|carefree 是无忧无虑的；careless 是粗心的|anxious=a summer at the beach with no homework isn't full of worry=anxious 是焦虑的;stressful=a beach summer with no homework doesn't put you under pressure=stressful 是有压力的;troubled=a happy childhood on a farm isn't full of problems=troubled 是困扰的;worried=a free life on the farm isn't one of fears=worried 是担心的;nervous=laughing as if nothing could go wrong isn't jumpy=nervous 是紧张的;fearful=someone laughing freely isn't afraid=fearful 是害怕的|a carefree summer · carefree days|*care* + *free*, one word|*care* 加 *free*，写成一个词
      cheery|a nurse's wave;yellow curtains;a voice on the phone|cheery is bright and friendly; cherry is a fruit|cheery 是欢快的；cherry 是樱桃|gloomy=a wave to welcome visitors isn't sad and dark=gloomy 是阴郁的;grumpy=a nurse waving hello isn't bad-tempered=grumpy 是脾气坏的;dreary=bright yellow doesn't make a room dull and depressing=dreary 是沉闷的;dull=bright yellow curtains don't make a kitchen lack color=dull 是暗淡的;weary=a bright voice doesn't sound very tired=weary 是疲惫的;bored=a cheerful phone voice doesn't sound uninterested=bored 是厌倦的|a cheery wave · a cheery voice|*cheer* + *-y*|*cheer* 加 *-y*
      upbeat|a coach after a loss;a tune to dance to;a good doctor's report|upbeat is cheerful and hopeful; upset is unhappy|upbeat 是乐观的；upset 是难过的|downhearted=staying hopeful after a loss is the opposite of losing heart=downhearted 是沮丧的;defeated=a coach who stays positive doesn't feel beaten in spirit=defeated 是挫败的;mournful=a tune that makes you dance isn't sad=mournful 是悲伤的;sleepy=a dance tune doesn't make you want to rest=sleepy 是令人昏昏欲睡的;grim=getting better fast is not serious bad news=grim 是严峻的;worrying=a fast recovery doesn't cause concern=worrying 是令人担忧的|stay upbeat · an upbeat mood|*up* + *beat*, one word|*up* 加 *beat*，写成一个词
      jolly|a neighbor with jokes;songs at a campfire;a clown and children|jolly is cheerful and fun; jelly is a sweet food|jolly 是快活的；jelly 是果冻|grumpy=someone who always tells jokes isn't bad-tempered=grumpy 是脾气坏的;serious=a joker next door isn't solemn=serious 是严肃的;dreadful=singing around a campfire isn't a terrible time=dreadful 是糟糕的;lonely=singing together with others isn't being alone=lonely 是孤独的;frightening=a clown making children laugh isn't scary=frightening 是吓人的;miserable=a clown that brings laughter isn't very unhappy=miserable 是痛苦的|a jolly time · jolly good|*jolly* ends in *-lly*|*jolly* 以 *-lly* 结尾
      dreamy|listening to music;soft lights;staring out of the window|dreamy is far away in pleasant thought; dreary is dull and sad|dreamy 是梦幻般的；dreary 是沉闷的|alert=someone lost in the music isn't sharply watching=alert 是警觉的;anxious=a pleasant far-away look isn't a worried one=anxious 是焦虑的;harsh=soft lights aren't hard and unpleasant=harsh 是刺眼的;tense=a soft-lit room doesn't feel nervous=tense 是紧张的;alertly=staring instead of working isn't watching carefully=alertly 是警觉地;busily=not doing your work isn't working hard=busily 是忙碌地|a dreamy look · stare dreamily|*dream* + *-y*; *dreamily* changes y to i|*dream* 加 *-y*；*dreamily* 把 y 变成 i
      passionate|protecting animals;a speech about clean water;arguing for a park|passionate feels strongly; patient waits calmly|passionate 是充满激情的；patient 是耐心的|indifferent=someone who works to protect animals doesn't not care=indifferent 是漠不关心的;bored=caring a lot about animals isn't being uninterested=bored 是厌倦的;dull=a strong speech for clean water isn't boring=dull 是乏味的;halfhearted/halfheartedly=strong feeling isn't a lack of effort=halfhearted 是不热心的;calmly=arguing with strong feeling isn't arguing quietly=calmly 是平静地|passionate about · argue passionately|*passion* + *-ate*|*passion* 加 *-ate*
      avid|a book every week;never missing a game;queuing for rare stamps|avid is very eager; vivid is bright and clear|avid 是热衷的；vivid 是生动的|reluctant/Reluctant=someone who reads a book a week or queues for hours isn't unwilling=reluctant 是不情愿的;occasional=a book every week isn't now and then=occasional 是偶尔的;indifferent=a fan who never misses a game cares a lot=indifferent 是漠不关心的;former=a fan who never misses a game still follows it now=former 是以前的;casual=people who wait for hours aren't only a little interested=casual 是随意的|an avid reader · an avid fan|*avid* has one v and one d|*avid* 只有一个 v 和一个 d
      zeal|cleaning a classroom;science and becoming a doctor;volunteers who finished early|zeal is eager energy; seal is to close tightly|zeal 是热忱；seal 是密封|laziness=great energy for cleaning isn't not wanting to work=laziness 是懒惰;reluctance=cleaning with great energy isn't being unwilling=reluctance 是不情愿;boredom=a love of science that leads to a career isn't lack of interest=boredom 是厌倦;dislike=what led him to become a doctor wasn't not liking science=dislike 是不喜欢;slowness=finishing early comes from speed, not from being slow=slowness 是缓慢;unwillingness=volunteers who finished early weren't reluctant=unwillingness 是不情愿|with great zeal · zeal for|*zeal* gives *zealous*|*zeal* 派生 *zealous*
      optimism|a trip despite rain;a sick bird recovering;a new school year|optimism expects good things; an optimist is a person|optimism 是乐观；optimist 是乐观的人|doubt=being full of hope for the trip isn't uncertainty=doubt 是怀疑;despair=hope about the trip isn't loss of all hope=despair 是绝望;fear=hope that a bird will recover isn't fright=fear 是恐惧;alarm=good hope for a bird isn't sudden worry=alarm 是惊慌;dread=facing a new year hopefully isn't facing it with great fear=dread 是畏惧;gloom=hope isn't sadness=gloom 是忧郁|full of optimism · cautious optimism|*optim-* means best, as in *optimum*|*optim-* 表示最好，如 *optimum*
      pessimism|expecting the worst;five losses in a row;things turning out better than you fear|pessimism expects the worst; optimism expects the best|pessimism 是悲观；optimism 是乐观|confidence=expecting the worst from every test isn't trust in yourself=confidence 是自信;hope=expecting the worst is the opposite of expecting good=hope 是希望;joy=five losses in a row don't create happiness=joy 是喜悦;celebration=losing five games isn't a time for a party=celebration 是庆祝;cheer=what you give in to when you fear the worst isn't happiness=cheer 是欢乐;delight=giving in to fear isn't great pleasure=delight 是高兴|a mood of pessimism · give in to pessimism|*pessim-* means worst; double s|*pessim-* 表示最坏；双写 s
    `,
  },
});

const uneasy = vocabularyTopic({
  id: "c1-words-moods-2",
  title: t("Moods, 2", "情绪（二）"),
  summary: t(
    "Uneasy and longing moods: restless, touchy, tearful and sullen; cranky, wary, hesitant and mistrustful; yearn and crave.",
    "不安与渴望的情绪：坐立不安的、敏感易怒的、含泪的和闷闷不乐的；暴躁的、警惕的、犹豫的和不信任的；渴望和渴求。",
  ),
  intro: t(
    "**Restless** children can't sit still, a **touchy** person is easily upset, a **tearful** goodbye has tears in it, and a **sullen** teenager is silent and bad-tempered. A **cranky** baby is grumpy when tired, a **wary** deer is careful of danger, a **hesitant** speaker is slow because unsure, and a **mistrustful** cat doesn't trust visitors. You **yearn** for something you want very much and can't have, and you **crave** something you have a very strong wish for.",
    "**restless**（坐立不安的）孩子坐不住，**touchy**（敏感易怒的）人容易不高兴，**tearful**（含泪的）告别带着眼泪，**sullen**（闷闷不乐的）少年一言不发、脾气不好。**cranky**（暴躁的）宝宝累了就闹脾气，**wary**（警惕的）鹿提防危险，**hesitant**（犹豫的）说话人因为没把握而迟疑，**mistrustful**（不信任的）猫不信任来客。**yearn**（渴望）是非常想要却得不到的东西，**crave**（渴求）是极其强烈地想要。",
  ),
  prerequisites: ["c1-words-moods-1"],
  words: [
    word(
      "restless restlessly",
      "unable to stay still or relax",
      "坐立不安的；不安宁的",
      "The children grew {restless} on the long car journey.|calm patient | I had a {restless} night and kept waking up.|peaceful deep | He paced {restlessly} up and down the hall.|calmly lazily",
      "reckless rested",
    ),
    word(
      "touchy",
      "easily upset or offended, or needing care because it may upset people",
      "敏感易怒的；棘手的",
      "Be careful what you say: he is {touchy} about his height.|relaxed easygoing | She gets {touchy} when she is tired.|cheerful generous | Money can be a {touchy} subject in some families.|simple boring",
      "touching tough",
    ),
    word(
      "tearful tearfully",
      "crying or about to cry",
      "含泪的；哭泣的",
      "She said a {tearful} goodbye at the airport.|cheerful joyful | The {tearful} boy had lost his mother in the crowd.|smiling proud | He {tearfully} thanked the firefighters who saved his dog.|angrily coldly",
      "fearful tasteful",
    ),
    word(
      "sullen sullenly",
      "silent and bad-tempered, or dark and gray",
      "闷闷不乐的；阴沉的",
      "The {sullen} boy refused to say a word at dinner.|chatty talkative | She gave me a {sullen} look and walked away.|grateful warm | The sky was {sullen} and gray all afternoon.|bright sunny",
      "sudden swollen",
    ),
    word(
      "cranky",
      "bad-tempered because tired or unwell, or not working well",
      "暴躁的；运转不灵的",
      "The baby gets {cranky} when he misses his nap.|calm content | My grandfather is {cranky} in the mornings until he has had breakfast.|cheerful patient | The old printer is {cranky} and often jams.|reliable speedy",
      "crank creaky",
    ),
    word(
      "wary warily",
      "careful because you think there may be danger or trouble",
      "警惕的；小心翼翼的",
      "Deer are {wary} of people and run away quickly.|fond tolerant | Be {wary} of emails that ask for your password.|fond trusting | The cat {warily} sniffed the new food.|eagerly greedily",
      "weary worry",
    ),
    word(
      "hesitant hesitantly",
      "slow to speak or act because you are unsure",
      "犹豫的；迟疑的",
      "She was {hesitant} to speak in front of the whole school.|eager keen | He gave a {hesitant} smile, not sure if they remembered him.|confident broad | The puppy stepped {hesitantly} into the water.|boldly happily",
      "hesitate distant",
    ),
    word(
      "mistrustful",
      "not trusting someone or something",
      "不信任的；多疑的",
      "After the phone scam, she became {mistrustful} of strangers who call.|fond supportive | The {mistrustful} cat hid whenever visitors came.|friendly playful | The villagers were {mistrustful} of the factory's promises.|confident hopeful",
      "distrustful mischievous",
    ),
    word(
      "yearn yearns yearned yearning",
      "to want something very much, especially something you cannot have",
      "渴望；向往",
      "Stuck indoors with a cold, the boy {yearned} to play outside.|refused forgot | Many city people {yearn} for a quiet life in the countryside.|apologize pay | She felt a deep {yearning} to see her home again.|reluctance refusal",
      "yawn learn",
    ),
    word(
      "crave craves craved craving",
      "to want something very strongly",
      "渴求；极想要",
      "When I'm tired I {crave} sweet food.|refuse hate | After a week of camping, she {craved} a hot shower.|avoided feared | Young children {crave} attention and praise from their parents.|reject avoid",
      "grave carve",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Restless* can't keep still, *touchy* is easily upset, *tearful* is near tears, *sullen* is silent and sulky, and *cranky* is grumpy.",
        "*restless* 坐不住，*touchy* 容易不高兴，*tearful* 含着泪，*sullen* 一言不发、生闷气，*cranky* 脾气暴躁。",
      ),
      meaning: t(
        "*Wary* watches for danger, *hesitant* holds back, *mistrustful* doesn't trust, you *yearn* for what you can't have, and you *crave* what you strongly want.",
        "*wary* 提防危险，*hesitant* 迟疑不前，*mistrustful* 不信任，*yearn* 是渴望得不到的东西，*crave* 是强烈想要。",
      ),
      spell: t(
        "*Wary* is not *weary* (very tired); *sullen* has a double l; *tearful* has one l at the end.",
        "*wary* 不是 *weary*（非常疲惫）；*sullen* 有两个 l；*tearful* 结尾只有一个 l。",
      ),
    },
    notes: `
      restless|a long car journey;a night of waking;pacing the hall|restless can't stay still; reckless takes foolish risks|restless 是坐立不安的；reckless 是鲁莽的|calm=children bored on a long journey aren't quiet and still=calm 是平静的;patient=growing fidgety isn't waiting without complaint=patient 是耐心的;peaceful=a night of waking up isn't quiet rest=peaceful 是安宁的;deep=keeping waking up isn't heavy sleep=deep 是深沉的;calmly=pacing up and down isn't done quietly=calmly 是平静地;lazily=pacing back and forth isn't done without effort=lazily 是懒洋洋地|a restless night · grow restless|*rest* + *-less*|*rest* 加 *-less*
      touchy|being careful about height;being tired;money in families|touchy is easily upset; touching makes you feel emotion|touchy 是敏感易怒的；touching 是感人的|relaxed=someone you must be careful with isn't easy about it=relaxed 是放松的;easygoing=needing care in what you say isn't calm about everything=easygoing 是随和的;cheerful=getting upset when tired isn't being happy=cheerful 是愉快的;generous=being quick to take offense isn't willing to give=generous 是慷慨的;simple=a subject that can upset families isn't easy=simple 是简单的;boring=a subject that may upset people isn't uninteresting=boring 是无聊的|touchy about · a touchy subject|*touch* + *-y*|*touch* 加 *-y*
      tearful|goodbye at the airport;a lost boy;thanking firefighters|tearful is near tears; fearful is afraid|tearful 是含泪的；fearful 是害怕的|cheerful=a sad goodbye isn't happy=cheerful 是愉快的;joyful=a goodbye with tears isn't full of joy=joyful 是快乐的;smiling=a boy who lost his mother isn't smiling=smiling 是微笑的;proud=a frightened lost boy isn't pleased with himself=proud 是骄傲的;angrily=thanking firefighters isn't done with anger=angrily 是生气地;coldly=moved thanks aren't given without feeling=coldly 是冷淡地|a tearful goodbye · say tearfully|*tear* + *-ful*, one l|*tear* 加 *-ful*，一个 l
      sullen|silent at dinner;a look and walking away;a gray sky|sullen is silent and sulky; sudden is quick and unexpected|sullen 是闷闷不乐的；sudden 是突然的|chatty=refusing to say a word isn't chatting freely=chatty 是爱聊天的;talkative=a boy silent at dinner doesn't talk a lot=talkative 是健谈的;grateful=a sulky look before walking off isn't thankful=grateful 是感激的;warm=a look before walking away isn't friendly=warm 是热情的;bright=a gray sky isn't full of light=bright 是明亮的;sunny=a gray afternoon sky has no sun=sunny 是晴朗的|a sullen silence · a sullen sky|*sullen* has a double l|*sullen* 有两个 l
      cranky|a baby missing a nap;a grandfather before breakfast;a printer that jams|cranky is grumpy; creaky makes squeaking noises|cranky 是暴躁的；creaky 是嘎吱作响的|calm=a tired baby who missed a nap isn't quiet=calm 是平静的;content=a baby without its nap isn't happy and satisfied=content 是满足的;cheerful=bad temper before breakfast isn't being happy=cheerful 是愉快的;patient=grumpy until breakfast isn't calm in waiting=patient 是耐心的;reliable=a printer that often jams can't be trusted=reliable 是可靠的;speedy=a printer that jams isn't fast=speedy 是快速的|get cranky · a cranky old machine|*crank* + *-y*|*crank* 加 *-y*
      wary|deer running from people;emails asking for passwords;a cat sniffing food|wary is careful of danger; weary is very tired|wary 是警惕的；weary 是疲惫的|fond=deer that run away don't like people=fond 是喜爱的;tolerant=deer that run quickly don't put up with people=tolerant 是容忍的;trusting=emails asking for passwords shouldn't be believed=trusting 是轻信的;eagerly=sniffing carefully isn't diving in=eagerly 是急切地;greedily=a careful sniff isn't eating fast=greedily 是贪婪地|wary of · warily watch|*wary* has one r; *weary* has *ea*|*wary* 只有一个 r；*weary* 有 *ea*
      hesitant|speaking to the whole school;a smile not sure of being remembered;a puppy stepping into water|hesitant is slow because unsure; hesitate is the verb|hesitant 是犹豫的；hesitate 是动词|eager=being unsure about speaking isn't wanting to very much=eager 是热切的;keen=holding back from speaking isn't being enthusiastic=keen 是渴望的;confident=not being sure if they remembered him isn't being sure=confident 是自信的;broad=an unsure smile isn't a wide one=broad 是灿烂的;boldly=stepping slowly into water isn't stepping bravely=boldly 是大胆地;happily=a puppy unsure of water isn't stepping in gladly=happily 是高兴地|hesitant to · a hesitant smile|*hesitate* gives *hesitant*|*hesitate* 派生 *hesitant*
      mistrustful|strangers after a scam;a cat hiding from visitors;a factory's promises|mistrustful doesn't trust; mischievous likes small tricks|mistrustful 是不信任的；mischievous 是淘气的|fond=after a scam you don't like strangers who call=fond 是喜爱的;supportive=someone tricked on the phone doesn't help callers=supportive 是支持的;friendly=a cat that hides isn't welcoming=friendly 是友好的;playful=a cat hiding from visitors doesn't want to play=playful 是爱玩的;confident=not believing promises isn't being sure of them=confident 是有信心的;hopeful=villagers who don't believe promises don't expect good from them=hopeful 是抱有希望的|mistrustful of · deeply mistrustful|*mis-* + *trust* + *-ful*|*mis-* 加 *trust* 加 *-ful*
      yearn|a boy indoors with a cold;city people and the countryside;seeing home again|yearn is to want very much; yawn is to open your mouth when tired|yearn 是渴望；yawn 是打哈欠|refused=a boy stuck indoors doesn't say no to playing=refuse 是拒绝;forgot=a boy who wants to play hasn't forgotten it=forget 是忘记;apologize=city people don't say sorry for a quiet life=apologize 是道歉;pay=you don't pay for a dream of a quiet life=pay 是付钱;reluctance=a deep wish to see home isn't unwillingness=reluctance 是不情愿;refusal=longing to go home isn't saying no=refusal 是拒绝|yearn for · yearn to|*yearn* has *ea*, like *learn*|*yearn* 含 *ea*，像 *learn*
      crave|sweet food when tired;a hot shower after camping;children's need for praise|crave is to want very strongly; carve is to cut into shape|crave 是渴求；carve 是雕刻|refuse=being tired makes you want sweets, not say no to them=refuse 是拒绝;hate=wanting sweet food isn't disliking it=hate 是讨厌;avoided=after a week of camping you want a shower, not keep away from it=avoid 是避开;feared=a hot shower isn't scary=fear 是害怕;reject=children who want praise don't turn it away=reject 是拒绝;avoid=children who want attention don't keep away from it=avoid 是回避|crave attention · a craving for|*crave* gives *craving*|*crave* 派生 *craving*
    `,
  },
});

/** topics are the word topics of moods. */
export const topics: readonly TopicDef[] = [bright, uneasy].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [bright, uneasy].map((v) => v.batch);
