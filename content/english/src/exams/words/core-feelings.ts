// Exam words of feelings: the verbs that cause a feeling and the nouns that name one, which the test subjects use and no
// level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General Service List; every sentence
// is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const causing = vocabularyTopic({
  id: "exam-words-feelings-1",
  title: t("Exam Words: Feelings, 1", "考试词汇：情感（一）"),
  summary: t(
    "Verbs that cause a feeling: excite, amaze, bore, delight, fascinate, confuse, tire, charm and embrace.",
    "引起情感的动词：使兴奋、使惊奇、使厌烦、使高兴、使着迷、使困惑、使疲劳、吸引和拥抱。",
  ),
  intro: t(
    "Some verbs cause a feeling in someone. News can **excite** us, a whale can **amaze** us, and a long speech can **bore** us. A clown can **delight** children, and stars can **fascinate** scientists. Too many rules **confuse** players, and long walks **tire** us. A village can **charm** visitors, and we **embrace** a friend, or a new idea.",
    "有些动词会让人产生某种感受。消息能 **excite**（使兴奋）我们，鲸鱼能 **amaze**（使惊奇）我们，冗长的演讲会 **bore**（使厌烦）我们。小丑能 **delight**（使高兴）孩子，星星能 **fascinate**（使着迷）科学家。规则太多会 **confuse**（使困惑）选手，长途步行会 **tire**（使疲劳）我们。村庄能 **charm**（吸引）游客，我们 **embrace**（拥抱；接受）朋友或新观念。",
  ),
  prerequisites: ["b2-words-annoyance-surprise-and-fear"],
  words: [
    word(
      "excite excites",
      "to make someone feel very happy and eager; to cause a feeling or reaction",
      "使兴奋；激起",
      "New discoveries in science always {excite} her; she can't wait to read about them.|tire bore | The news of the concert {excites} every fan in town, and tickets sell out in an hour.|bores tires | Don't {excite} the dog before bedtime, or it won't sleep.|bore tire",
      "tire bore",
    ),
    word(
      "amaze amazes",
      "to surprise someone very much",
      "使惊奇；使惊叹",
      "Her speed on the piano {amazes} the audience, who stand and clap.|bores tires | It {amazes} me that bees can find their way home from miles away.|embraces charms | The size of the blue whale will {amaze} you.|embrace bore",
      "bore tire",
    ),
    word(
      "bore bores",
      "to make someone tired and not interested",
      "使厌烦",
      "Long speeches {bore} most children.|excite amaze | I won't {bore} you with every detail of the trip.|excite fascinate | The film {bores} me, because nothing happens for an hour.|amazes fascinates",
      "excite amaze",
    ),
    word(
      "delight delights",
      "to make someone very pleased; great pleasure",
      "使高兴；高兴",
      "The clowns {delight} children at every show.|bore tire | To our {delight}, the sun came out for the picnic.|embrace charm | The garden {delights} visitors with its colours.|bores tires",
      "bore tire",
    ),
    word(
      "fascinate fascinates fascinated fascinating",
      "to interest someone very much",
      "使着迷；深深吸引",
      "Dinosaurs have always {fascinated} me.|tired embraced | Space is a {fascinating} subject, full of mysteries.|tiring embracing | The way ants work together {fascinates} scientists.|tires embraces",
      "tire embrace",
    ),
    word(
      "confuse confuses confusing",
      "to make someone unable to understand or think clearly; to mix one thing up with another",
      "使困惑；混淆",
      "Too many rules can {confuse} new players.|delight embrace | People often {confuse} the two sisters because they look alike.|embrace charm | The map was so {confusing} that we got lost.|tiring charming",
      "delight embrace",
    ),
    word(
      "tire tires",
      "to make someone need rest, or to become so",
      "使疲劳；厌倦",
      "Long walks {tire} my grandmother, so she rests after lunch.|amaze delight | He never seems to {tire} of playing football.|confuse embrace | Reading on a screen {tires} the eyes quickly.|delights charms",
      "amaze delight",
    ),
    word(
      "charm charms charmed",
      "to please someone by being nice or attractive; the power to please",
      "吸引；使着迷；魅力",
      "The little village, with its flower boxes and old bridges, {charmed} every visitor.|tired bored | The old house has a lot of {charm}.|embrace bore | The singer {charms} the crowd with her smile.|confuses tires",
      "tire bore",
    ),
    word(
      "embrace embraces embraced",
      "to hold someone in your arms; to accept an idea or a change gladly",
      "拥抱；欣然接受",
      "The two friends {embraced} at the airport.|amazed fascinated | Many farmers have {embraced} new ways of saving water.|bored tired | She {embraces} every challenge with a smile.|bores tires",
      "amaze fascinate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Ask whether the feeling is good or bad: things *excite*, *amaze*, *delight* and *charm* us, but they *bore*, *tire* and *confuse* us.",
        "先判断感受好坏：让人愉快的是 *excite*、*amaze*、*delight*、*charm*，让人不快的是 *bore*、*tire*、*confuse*。",
      ),
      meaning: t(
        "*Amaze* is surprise, *fascinate* is deep interest, and *delight* is great pleasure; *embrace* is a hug, or saying yes to an idea.",
        "*amaze* 是惊奇，*fascinate* 是深深的兴趣，*delight* 是极大的快乐；*embrace* 是拥抱，或欣然接受一个想法。",
      ),
      spell: t(
        "*Fascinate* has *sc*; *delight* has a silent *gh*; *embrace* ends in *-ace*, and its forms drop or keep the e: *embraced*, *embraces*.",
        "*fascinate* 中有 *sc*；*delight* 的 *gh* 不发音；*embrace* 以 *-ace* 结尾，变形为 *embraced*、*embraces*。",
      ),
    },
    notes: `
      excite|new discoveries in science;tickets for a concert;a dog at bedtime|excite makes someone eager and happy; calm makes them quiet|excite 是使兴奋；calm 是使平静|tire/tires=to tire someone makes them want rest, not eager to read more=tire 是使疲劳;bore/bores=to bore someone takes away interest, but fans rush to buy tickets=bore 是使厌烦|excite someone · don't excite|*excite* has *xc*: ik · SITE|*excite* 中有 *xc*
      amaze|a pianist's speed;bees finding home;a blue whale|amaze surprises very much; expect means think will happen|amaze 是使惊奇；expect 是预料|bores/bore=to bore people takes away interest, and they would not stand and clap=bore 是使厌烦;tires=to tire is to make someone need rest, not to surprise=tire 是使疲劳;embraces=*it embraces me that* isn't English=embrace 是拥抱;charms=*it charms me that* isn't how surprise is said=charm 是吸引;embrace=you can't embrace a whale's size=embrace 是拥抱|it amazes me that · never fails to amaze|*amaze* ends in *-aze*|*amaze* 以 *-aze* 结尾
      bore|long speeches;details of a trip;a film where nothing happens|bore makes someone lose interest; interest keeps it|bore 是使厌烦；interest 是使感兴趣|excite=long speeches don't excite children=excite 是使兴奋;amaze/amazes=to amaze is to surprise, but nothing happens in this film=amaze 是使惊奇;fascinate/fascinates=*I won't fascinate you with every detail* isn't the polite phrase=fascinate 是使着迷|bore someone · I won't bore you|*bore* sounds like *boar*, but ends in *-ore*|*bore* 以 *-ore* 结尾
      delight|clowns and children;sun for a picnic;a garden's colours|delight is to please very much; disappoint is to let down|delight 是使高兴；disappoint 是使失望|bore/bores=to bore is to make someone lose interest, not what clowns do=bore 是使厌烦;tire/tires=to tire is to make someone need rest, not to please with colours=tire 是使疲劳;embrace=*to our embrace* isn't English=embrace 是拥抱;charm=*to our charm* is not said in English=charm 是魅力|to our delight · delight children|*delight* has a silent *gh*|*delight* 的 *gh* 不发音
      fascinate|dinosaurs;space;ants working together|fascinate interests someone very much; bore makes them lose interest|fascinate 是使着迷；bore 是使厌烦|tire/tired/tiring/tires=to tire someone is to make them need rest, not to interest them=tire 是使疲劳;embrace/embraced/embracing/embraces=to embrace is to hug or accept, and *an embracing subject* isn't English=embrace 是拥抱|a fascinating subject · fascinate scientists|*fascinate* has *sc*: FAS · ih · nate|*fascinate* 中有 *sc*
      confuse|rules and new players;two sisters who look alike;a map that got us lost|confuse makes things unclear; explain makes them clear|confuse 是使困惑；explain 是解释|delight=to delight is to please, and too many rules don't please=delight 是使高兴;embrace=to embrace is to hug or accept, not to mix up=embrace 是拥抱;charm=to charm is to please, not to mix up two people=charm 是吸引;tiring=a tiring map would make you tired, not lost=tiring 是累人的;charming=a charming map doesn't make you lose your way=charming 是迷人的|confuse A with B · so confusing|*confuse* ends in *-use*|*confuse* 以 *-use* 结尾
      tire|a grandmother's walks;football;eyes and screens|tire makes someone need rest; refresh gives energy back|tire 是使疲劳；refresh 是使恢复精神|amaze=to amaze is to surprise, but she needs rest after it=amaze 是使惊奇;delight/delights=to delight is to please, not to make eyes need rest=delight 是使高兴;confuse=*tire of* is the phrase, not *confuse of*=confuse 是使困惑;embrace=*embrace of playing* isn't English=embrace 是拥抱;charms=to charm is to please, not to make eyes tired=charm 是吸引|tire of · tire the eyes|*tire* has one r and ends in e|*tire* 一个 r，以 e 结尾
      charm|a village with flowers;an old house;a singer's smile|charm pleases by being nice or attractive; annoy makes someone a little angry|charm 是吸引；annoy 是惹恼|tired=to tire visitors makes them need rest, not what flower boxes do=tire 是使疲劳;bored/bore=to bore is to make someone lose interest, not to please them=bore 是使厌烦;embrace=*a lot of embrace* isn't English=embrace 是拥抱;confuses=to confuse a crowd is to make it unsure, not to please it with a smile=confuse 是使困惑;tires=a smile doesn't make a crowd need rest=tire 是使疲劳|a lot of charm · charm the crowd|*charm* is said with *ch* as in *chair*|*charm* 的 *ch* 读如 *chair*
      embrace|friends at an airport;farmers and new ways;every challenge|embrace means to hug or to accept gladly; reject means to refuse|embrace 是拥抱、接受；reject 是拒绝|amazed=*the two friends amazed* needs someone to surprise=amaze 是使惊奇;fascinated=*the two friends fascinated* needs someone to interest=fascinate 是使着迷;bored/bores=to bore is to make someone lose interest, not to accept new ways=bore 是使厌烦;tired/tires=to tire is to make someone need rest, not to accept a challenge=tire 是使疲劳|embrace a friend · embrace new ideas|*embrace* ends in *-ace*|*embrace* 以 *-ace* 结尾
    `,
  },
});

const naming = vocabularyTopic({
  id: "exam-words-feelings-2",
  title: t("Exam Words: Feelings, 2", "考试词汇：情感（二）"),
  summary: t(
    "Nouns of feeling and mind: laughter, happiness, excitement, confusion, thirst, grin, imagination, darkness, mystery and attachment.",
    "情感与心智的名词：笑声、幸福、兴奋、困惑、口渴、咧嘴笑、想象力、黑暗、谜和依恋。",
  ),
  intro: t(
    "Nouns name what we feel and think. **Laughter** is the sound of laughing, **happiness** is being happy, and **excitement** is being eager. **Confusion** is not understanding, **thirst** is needing a drink, and a **grin** is a wide smile. **Imagination** makes pictures in the mind, **darkness** has no light, a **mystery** can't be explained, and an **attachment** is a strong love for someone, or a file sent with an email.",
    "名词说出我们的感受和想法。**laughter**（笑声）是笑的声音，**happiness**（幸福）是快乐，**excitement**（兴奋）是急切期待。**confusion**（困惑）是弄不明白，**thirst**（口渴）是想喝水，**grin**（咧嘴笑）是大大的笑容。**imagination**（想象力）在脑中形成画面，**darkness**（黑暗）没有光，**mystery**（谜）无法解释，**attachment**（依恋；附件）是对人的深厚感情，或随邮件发送的文件。",
  ),
  prerequisites: ["exam-words-feelings-1"],
  words: [
    word(
      "laughter",
      "the sound or act of laughing",
      "笑声；笑",
      "The room was full of {laughter} during the comedy show.|thirst attachment | {Laughter} is good for your health.|thirst confusion | We heard {laughter} coming from the classroom.|thirst imagination",
      "thirst attachment",
    ),
    word(
      "happiness",
      "the feeling of being happy",
      "幸福；快乐",
      "Money can't buy {happiness}.|thirst darkness | Her face was full of {happiness} when she saw her new puppy.|thirst darkness | Studies show that helping others brings {happiness}.|thirst darkness",
      "thirst darkness",
    ),
    word(
      "excitement",
      "a feeling of being very happy and eager",
      "兴奋；激动",
      "The children could hardly sleep with {excitement} before the trip.|thirst darkness | There was great {excitement} when our team won the cup.|attachment darkness | In all the {excitement}, I forgot my bag.|thirst attachment",
      "thirst darkness",
    ),
    word(
      "confusion",
      "a state of not understanding; a situation without order",
      "困惑；混乱",
      "There was {confusion} about the time of the exam, so some students came late.|laughter happiness | To avoid {confusion}, write your name on every page.|excitement laughter | The fire alarm caused {confusion} in the building.|happiness thirst",
      "laughter happiness",
    ),
    word(
      "thirst",
      "the feeling of needing to drink; a strong wish for something",
      "口渴；渴望",
      "After the long run, I drank three glasses of water to end my {thirst}.|laughter excitement | Camels can go without water for days and still survive the {thirst}.|laughter happiness | She has a real {thirst} for knowledge.|darkness grin",
      "laughter excitement",
    ),
    word(
      "grin grins grinned grinning",
      "a wide smile; to smile widely",
      "咧嘴笑",
      "He gave me a big {grin} when he got the answer right.|thirst darkness | She {grinned} at her friend across the room.|thirsted excited | The winner was {grinning} from ear to ear.|thirsting darkening",
      "thirst darkness",
    ),
    word(
      "imagination",
      "the ability to form pictures and ideas in your mind",
      "想象力；想象",
      "Writers need a lot of {imagination}.|thirst darkness | Use your {imagination} to draw a city of the future.|attachment confusion | The monster under the bed was only in his {imagination}.|thirst laughter",
      "thirst darkness",
    ),
    word(
      "darkness",
      "the state of having no light",
      "黑暗",
      "Owls can hunt in total {darkness}.|laughter happiness | The town was in {darkness} after the storm cut the power.|imagination laughter | Our eyes take time to get used to the {darkness}.|grin thirst",
      "laughter happiness",
    ),
    word(
      "mystery mysteries",
      "something that no one can explain or understand",
      "谜；神秘的事物",
      "How the ancient stones were moved is still a {mystery}.|grin thirst | She loves reading {mystery} stories with clever detectives.|attachment thirst | Scientists are trying to solve the {mysteries} of the deep sea.|attachments grins",
      "grin thirst",
    ),
    word(
      "attachment attachments",
      "a strong feeling of love for someone or something; a file sent with an email",
      "依恋；附件",
      "Babies form a strong {attachment} to their parents.|thirst grin | I've sent the report as an {attachment} to my email.|imagination excitement | She has a deep {attachment} to the town where she grew up.|laughter grin",
      "thirst grin",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Read what the noun goes with: full of *laughter*, a *thirst* for knowledge, a big *grin*, in total *darkness*, an *attachment* to an email or to parents.",
        "看名词的搭配：full of *laughter*、a *thirst* for knowledge、a big *grin*、in total *darkness*、an *attachment* to 邮件或父母。",
      ),
      meaning: t(
        "*Excitement* is eager joy and *confusion* is not understanding; a *mystery* can't be explained, and *imagination* makes pictures in the mind.",
        "*excitement* 是急切的快乐，*confusion* 是弄不明白；*mystery* 是无法解释的事，*imagination* 是在脑中形成画面的能力。",
      ),
      spell: t(
        "*Happiness* changes y to i and has double s; *laughter* has a silent *gh* said as f; *grin* doubles the n in *grinned*.",
        "*happiness* 把 y 变 i，有两个 s；*laughter* 的 *gh* 读作 f；*grin* 变 *grinned* 时双写 n。",
      ),
    },
    notes: `
      laughter|a comedy show;health;a classroom|laughter is the sound of laughing; tears come when we cry|laughter 是笑声；tears 是眼泪|thirst=thirst is needing a drink, and a comedy show doesn't fill a room with it=thirst 是口渴;attachment=an attachment is love for someone or a file, not a sound=attachment 是依恋、附件;confusion=confusion is not understanding, and it is not good for your health=confusion 是困惑;imagination=you can't hear imagination coming from a room=imagination 是想象力|full of laughter · hear laughter|*laughter*: the *gh* is said as f|*laughter* 的 *gh* 读作 f
      happiness|money;a girl and her puppy;helping others|happiness is feeling happy; sadness is feeling sad|happiness 是幸福；sadness 是悲伤|thirst=thirst is needing a drink, not what money can't buy or helping brings=thirst 是口渴;darkness=darkness is having no light, not a feeling in a face=darkness 是黑暗|bring happiness · full of happiness|*happiness*: y changes to i, then double s|*happiness*：y 变 i，有两个 s
      excitement|children before a trip;a team winning a cup;forgetting a bag|excitement is eager joy; boredom is having no interest|excitement 是兴奋；boredom 是无聊|thirst=thirst is needing a drink, not what keeps children awake before a trip=thirst 是口渴;darkness=darkness has no light, not *great darkness* at winning a cup=darkness 是黑暗;attachment=attachment is love for someone, not the joy of winning=attachment 是依恋|great excitement · in all the excitement|*excitement* keeps the e: *excite* plus *-ment*|*excitement* 保留 e：*excite* 加 *-ment*
      confusion|the time of an exam;names on every page;a fire alarm|confusion is not understanding or not having order; clarity is being clear|confusion 是困惑、混乱；clarity 是清楚|laughter=laughter is the sound of laughing, not why students came late=laughter 是笑声;happiness=happiness is feeling happy, and a fire alarm doesn't cause it=happiness 是幸福;excitement=*to avoid excitement, write your name* isn't the reason=excitement 是兴奋;thirst=thirst is needing a drink, not what an alarm causes=thirst 是口渴|cause confusion · to avoid confusion|*confusion* comes from *confuse*: -use becomes *-usion*|*confusion* 来自 *confuse*
      thirst|water after a run;camels in the desert;a love of knowledge|thirst is needing to drink; hunger is needing to eat|thirst 是口渴；hunger 是饥饿|laughter=water doesn't end laughter=laughter 是笑声;excitement=a drink of water doesn't stop you feeling excited=excitement 是兴奋;happiness=camels don't need to survive happiness=happiness 是幸福;darkness=*a thirst for knowledge* is the phrase, not *a darkness for*=darkness 是黑暗;grin=*a grin for knowledge* isn't English=grin 是咧嘴笑|a thirst for · end your thirst|*thirst* has *ir*: like *first* with th|*thirst* 中是 *ir*
      grin|a right answer;a friend across a room;a winner|a grin is a wide smile; a frown is an unhappy face|grin 是咧嘴笑；frown 是皱眉|thirst=*a big thirst when he got the answer* isn't the face he made=thirst 是口渴;darkness=*gave me a big darkness* isn't English=darkness 是黑暗;thirsted=*thirsted at her friend* is not said in English=thirst 是口渴;excited=*excited at her friend* doesn't work in English=excite 是使兴奋;thirsting=*thirsting from ear to ear* isn't a phrase English uses=thirst 是渴望;darkening=*darkening from ear to ear* isn't English=darken 是变暗|a big grin · grin from ear to ear|*grin* doubles the n: *grinned*, *grinning*|*grin* 双写 n：*grinned*、*grinning*
      imagination|writers;a city of the future;a monster under the bed|imagination makes pictures in the mind; reality is what really exists|imagination 是想象力；reality 是现实|thirst=*a lot of thirst* is not what writers need for stories=thirst 是口渴;darkness=*use your darkness to draw* isn't English=darkness 是黑暗;attachment=an attachment is a file or a strong love, not a way to draw the future=attachment 是附件、依恋;confusion=*use your confusion to draw* isn't sense=confusion 是困惑;laughter=*only in his laughter* isn't where a monster is imagined=laughter 是笑声|use your imagination · in his imagination|*imagination* comes from *imagine*: drop the e, add *-ation*|*imagination* 来自 *imagine*
      darkness|owls hunting;a town without power;eyes adjusting|darkness is having no light; light is what lets us see|darkness 是黑暗；light 是光|laughter=*hunt in total laughter* isn't English=laughter 是笑声;happiness=*in total happiness* isn't where owls hunt=happiness 是幸福;imagination=a storm cutting the power doesn't put a town in imagination=imagination 是想象力;grin=*get used to the grin* isn't sense=grin 是咧嘴笑;thirst=eyes don't get used to thirst=thirst 是口渴|in total darkness · in darkness|*darkness* is *dark* plus *-ness*|*darkness* 是 *dark* 加 *-ness*
      mystery|ancient stones;detective stories;the deep sea|a mystery can't be explained; a fact is known to be true|mystery 是谜；fact 是事实|grin/grins=a grin is a smile, not something no one can explain=grin 是咧嘴笑;thirst=*a thirst story* isn't a kind of book=thirst 是口渴;attachment/attachments=attachments are files or loves, not puzzles to solve in the sea=attachment 是附件、依恋|still a mystery · solve the mystery|*mystery* has a y after m: MIS · tuh · ree|*mystery* 中 m 后是 y
      attachment|babies and parents;a report with an email;a hometown|an attachment is a strong love or a file sent with an email; distance is being apart|attachment 是依恋、附件；distance 是疏远|thirst=*a strong thirst to their parents* isn't English=thirst 是渴望;grin=*form a grin to* is not said in English=grin 是咧嘴笑;imagination=*sent as an imagination* doesn't work in English=imagination 是想象力;excitement=*sent as an excitement* isn't a phrase English uses=excitement 是兴奋;laughter=*a deep laughter to the town* isn't English=laughter 是笑声|an attachment to · as an attachment|*attachment* has double t: *attach* plus *-ment*|*attachment* 有两个 t
    `,
  },
});

/** topics are the exam word topics of feelings. */
export const topics: readonly TopicDef[] = [causing, naming].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [causing, naming].map((v) => v.batch);
