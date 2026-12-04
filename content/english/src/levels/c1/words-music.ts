// C1 words of music: the people and groups who make music, and the words that describe it
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const makers = vocabularyTopic({
  id: "c1-words-music-1",
  title: t("Music, 1", "音乐（一）"),
  summary: t(
    "People and groups who make music: a cellist, a vocalist, a soloist, a lyricist, a maestro, a trio and a quartet; a rehearsal, a debut and karaoke.",
    "演奏音乐的人和团体：大提琴手、歌手、独奏者、作词人、大师、三重奏和四重奏；排练、首次登台和卡拉 OK。",
  ),
  intro: t(
    "A **cellist** plays the cello, and a **vocalist** sings with a band. A **soloist** performs alone, while a **lyricist** writes the words of songs. A great conductor may be called a **maestro**. Three players make a **trio**, and four make a **quartet**. Before a concert there is always a **rehearsal**, and a young singer's first public concert is their **debut**. At **karaoke**, anyone can sing along to music.",
    "**cellist**（大提琴手）演奏大提琴，**vocalist**（歌手）在乐队里唱歌。**soloist**（独奏者、独唱者）一人表演，**lyricist**（作词人）写歌词。伟大的指挥家可以被称为 **maestro**（大师）。三个演奏者组成 **trio**（三重奏），四个组成 **quartet**（四重奏）。音乐会前总有 **rehearsal**（排练），年轻歌手第一次公开演出叫 **debut**（首次登台）。在 **karaoke**（卡拉 OK），谁都可以跟着音乐唱。",
  ),
  prerequisites: ["b2-words-music-poems-and-riddles"],
  words: [
    word(
      "cellist cellists",
      "a person who plays the cello",
      "大提琴手",
      "The {cellist} held the big instrument between her knees.|lyricist vocalist | A {cellist} plays with a bow, sitting down.|lyricist vocalist | The orchestra has eight {cellists}.|lyricists vocalists",
      "violinist cello",
    ),
    word(
      "vocalist vocalists",
      "a singer, especially in a band",
      "歌手；声乐演员",
      "The band's {vocalist} has a powerful voice.|cellist lyricist | They need a new {vocalist} who can sing high notes.|cellist lyricist | The {vocalist} sang while the others played.|cellist lyricist",
      "vocal singer",
    ),
    word(
      "soloist soloists",
      "a musician who performs alone or plays the main part",
      "独奏者；独唱者",
      "The {soloist} stepped forward and played without the orchestra.|trio quartet | She was the {soloist} in the school's violin concert.|trio quartet | The choir sang quietly behind the {soloist}.|trio quartet",
      "solo soldier",
    ),
    word(
      "lyricist lyricists",
      "a person who writes the words of songs",
      "作词人",
      "The {lyricist} wrote the words, and her brother wrote the tune.|cellist maestro | A good {lyricist} makes every line easy to sing.|cellist maestro | The {lyricist} won a prize for the song's moving words.|cellist maestro",
      "lyrics composer",
    ),
    word(
      "maestro maestros",
      "a great musician or conductor; a person very skilled at something",
      "大师；名家",
      "The {maestro} raised his baton and the orchestra began.|quartet trio | She's a {maestro} in the kitchen.|quartet trio | Even a {maestro} practices every day.|quartet trio",
      "master conductor",
    ),
    word(
      "trio trios",
      "a group of three, especially three musicians",
      "三重奏；三人组",
      "A {trio} of piano, violin and cello played at the wedding.|quartet debut | The jazz {trio} played late into the night.|quartet debut | The {trio} of friends went everywhere together.|quartet debut",
      "triple quartet",
    ),
    word(
      "quartet quartets",
      "a group of four, especially four musicians; music for four players",
      "四重奏；四人组",
      "A string {quartet} has two violins, a viola and a cello.|trio debut | The {quartet} sang in four-part harmony.|trio debut | The composer wrote six {quartets}.|trios debuts",
      "quarter trio",
    ),
    word(
      "rehearsal rehearsals",
      "a practice of a play or concert before it is performed",
      "排练；演习",
      "The final {rehearsal} is the day before the concert.|debut karaoke | We had {rehearsals} every Tuesday after school.|debuts karaokes | The fire drill was a {rehearsal} for a real emergency.|debut karaoke",
      "practice performance",
    ),
    word(
      "debut debuts debuted",
      "a person's first public performance or appearance; to perform for the first time",
      "首次登台；首次亮相",
      "She made her {debut} at the city concert hall at sixteen.|rehearsal karaoke | The band's {debut} album sold a million copies.|rehearsal karaoke | The new phone will {debut} in June.|rehearse quartet",
      "début premiere",
    ),
    word(
      "karaoke",
      "singing to recorded music with the words on a screen",
      "卡拉 OK",
      "We sang {karaoke} at my cousin's birthday party.|debut rehearsal | The {karaoke} machine shows the words on the TV.|debut rehearsal | He always chooses old love songs at {karaoke}.|debut rehearsal",
      "concert singing",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *cellist* plays the cello, a *vocalist* sings, a *soloist* performs alone, a *lyricist* writes words, and a *maestro* is a master.",
        "*cellist* 拉大提琴，*vocalist* 唱歌，*soloist* 独自表演，*lyricist* 写歌词，*maestro* 是大师。",
      ),
      meaning: t(
        "A *trio* is three, a *quartet* four; a *rehearsal* is a practice, a *debut* a first performance, and *karaoke* singing along.",
        "*trio* 是三人，*quartet* 是四人；*rehearsal* 是排练，*debut* 是首演，*karaoke* 是跟唱。",
      ),
      spell: t(
        "*Cellist* says CHEL · ist; *debut* has a silent t: day · BYOO; *karaoke* is kar · ee · OH · kee.",
        "*cellist* 读 CHEL · ist；*debut* 的 t 不发音，读 day · BYOO；*karaoke* 读 kar · ee · OH · kee。",
      ),
    },
    notes: `
      cellist|a big instrument between the knees;a bow, sitting down;eight in an orchestra|a cellist plays the cello; a violinist plays the violin|cellist 是大提琴手；violinist 是小提琴手|lyricist/lyricists=a lyricist writes words and holds no instrument=lyricist 是作词人;vocalist/vocalists=a singer doesn't play with a bow=vocalist 是歌手|a cellist in an orchestra · a famous cellist|*cello* + *-ist*: CHEL · ist|*cello* 加 *-ist*
      vocalist|a powerful voice;high notes;singing while others play|a vocalist sings in a band; a vocal is the sung part|vocalist 是歌手；vocal 是演唱部分|cellist=a cellist plays rather than sings=cellist 是大提琴手;lyricist=a lyricist writes the words but needn't sing them=lyricist 是作词人|lead vocalist · a jazz vocalist|*vocal* + *-ist*|*vocal* 加 *-ist*
      soloist|stepping forward alone;a violin concert;a choir behind|a soloist performs alone; a solo is the piece played alone|soloist 是独奏者；solo 是独奏曲|trio=*the trio stepped forward and played without the orchestra* means three, not one alone=trio 是三重奏;quartet=*she was the quartet* isn't English, since one person can't be four=quartet 是四重奏|the soloist · a piano soloist|*solo* + *-ist*|*solo* 加 *-ist*
      lyricist|words while her brother wrote the tune;lines easy to sing;moving words|a lyricist writes words; a composer writes music|lyricist 是作词人；composer 是作曲家|cellist=a cellist plays rather than writes words=cellist 是大提琴手;maestro=a great conductor isn't the one who writes song words=maestro 是大师|a songwriter and lyricist · the lyricist of|*lyrics* gives *lyricist*|*lyrics* 派生 *lyricist*
      maestro|a baton;the kitchen;practicing every day|a maestro is a great musician or master; a conductor leads an orchestra|maestro 是大师；conductor 是指挥|quartet=four players don't raise one baton, and *a quartet in the kitchen* isn't a skilled person=quartet 是四重奏;trio=*she's a trio* isn't English=trio 是三重奏|a maestro of · the maestro|*maestro* is Italian for master|*maestro* 在意大利语中意为大师
      trio|piano, violin and cello;jazz late at night;three friends|a trio is three; a quartet is four|trio 是三重奏；quartet 是四重奏|quartet=piano, violin and cello make three, not four, and three friends aren't a quartet=quartet 是四重奏;debut=*a debut of piano, violin and cello* isn't English=debut 是首次登台|a jazz trio · a trio of|*tri-* means three|*tri-* 意为三
      quartet|two violins, a viola and a cello;four-part harmony;six pieces by a composer|a quartet is four; a quarter is one of four parts|quartet 是四重奏；quarter 是四分之一|trio/trios=two violins, a viola and a cello are four, not three=trio 是三重奏;debut/debuts=*a string debut* isn't English, and a composer doesn't write debuts=debut 是首次登台|a string quartet · a vocal quartet|*quart-* means four|*quart-* 意为四
      rehearsal|the day before a concert;every Tuesday;a fire drill|a rehearsal is a practice before a show; a performance is the show itself|rehearsal 是排练；performance 是演出|debut=a first performance isn't the day before the concert, and it isn't held every Tuesday=debut 是首次登台;karaoke=*the final karaoke* isn't a practice before a concert, and a fire drill isn't singing=karaoke 是卡拉 OK;debuts=you don't have a first appearance every week=debut 是首次登台;karaokes=*we had karaokes every Tuesday* isn't English=karaoke 是卡拉 OK|a dress rehearsal · in rehearsal|*rehearse* gives *rehearsal*|*rehearse* 派生 *rehearsal*
      debut|a concert hall at sixteen;a first album;a new phone in June|a debut is a first appearance; a premiere is the first showing of a work|debut 是首次登台；premiere 是首映|rehearsal=*made her rehearsal* isn't English, and *a rehearsal album* isn't a first album=rehearsal 是排练;karaoke=*her karaoke at the concert hall* isn't a first public performance=karaoke 是卡拉 OK;rehearse=a phone doesn't practice=rehearse 是排练;quartet=*will quartet in June* isn't English=quartet 是四重奏|make a debut · a debut album|*debut* has a silent t|*debut* 的 t 不发音
      karaoke|a birthday party;words on the TV;old love songs|karaoke is singing along to recordings; a concert is a live show|karaoke 是卡拉 OK；concert 是音乐会|debut=you don't sing a first appearance at a party=debut 是首次登台;rehearsal=*the rehearsal machine* isn't English, and you don't choose songs at a practice for fun=rehearsal 是排练|sing karaoke · a karaoke night|*karaoke* is Japanese for *empty orchestra*|*karaoke* 在日语中意为空乐队
    `,
  },
});

const describing = vocabularyTopic({
  id: "c1-words-music-2",
  title: t("Music, 2", "音乐（二）"),
  summary: t(
    "Describing music: orchestral, choral, instrumental, melodic, rhythmic and resonant; in unison, a chord, an octave and an anthem.",
    "描述音乐：管弦乐的、合唱的、器乐的、旋律优美的、有节奏的和洪亮的；齐声、和弦、八度和颂歌。",
  ),
  intro: t(
    "**Orchestral** music is played by an orchestra, **choral** music is sung by a choir, and **instrumental** music has no singing. A **melodic** song has a lovely tune, and **rhythmic** music has a strong beat you can dance to. A **resonant** voice is deep and full. When everyone sings the same notes at the same time, they sing in **unison**. A **chord** is several notes played together, and an **octave** is the space of eight notes. A national **anthem** is the song of a country.",
    "**orchestral**（管弦乐的）音乐由管弦乐队演奏，**choral**（合唱的）音乐由合唱团演唱，**instrumental**（器乐的）音乐没有歌唱。**melodic**（旋律优美的）歌曲曲调动听，**rhythmic**（有节奏的）音乐节拍强烈，适合跳舞。**resonant**（洪亮的）嗓音深沉饱满。大家同时唱同样的音，就是 **unison**（齐声）。**chord**（和弦）是同时弹奏的几个音，**octave**（八度）是八个音的音程。国 **anthem**（歌）是一个国家的歌曲。",
  ),
  prerequisites: ["c1-words-music-1"],
  words: [
    word(
      "orchestral",
      "played by or written for an orchestra",
      "管弦乐的；管弦乐队的",
      "The film has a grand {orchestral} soundtrack.|rhythmic resonant | She loves {orchestral} music with lots of strings.|rhythmic resonant | The song was remade in an {orchestral} version.|instrumental unison",
      "orchestra choral",
    ),
    word(
      "choral",
      "sung by a choir",
      "合唱的；合唱团的",
      "The school has a {choral} concert every Christmas.|rhythmic resonant | {Choral} music sounds beautiful in the old church.|Rhythmic Melodic | She joined the {choral} society and sings every Thursday.|rhythmic melodic",
      "choir coral",
    ),
    word(
      "instrumental instrumentals",
      "played by instruments with no singing; helping to make something happen",
      "器乐的；起作用的",
      "The middle of the song is {instrumental}: nobody sings.|choral resonant | She was {instrumental} in starting the school band.|choral melodic | They played a quiet {instrumental} while guests arrived.|chord anthem",
      "instrument vocal",
    ),
    word(
      "melodic melodically",
      "having a pleasant tune",
      "旋律优美的；旋律的",
      "Her voice is soft and {melodic}.|orchestral choral | This band plays gentle, {melodic} songs.|orchestral choral | The bird's {melodic} call woke me at dawn.|orchestral choral",
      "melody melodramatic",
    ),
    word(
      "rhythmic rhythmically",
      "having a strong, regular beat",
      "有节奏的；有韵律的",
      "The {rhythmic} drumming made everyone dance.|choral orchestral | I could hear the {rhythmic} sound of the waves.|choral orchestral | Swimming is a {rhythmic} exercise: stroke, breathe, stroke.|choral orchestral",
      "rhythm regular",
    ),
    word(
      "resonant resonance",
      "deep, clear and continuing to sound; full of meaning that stays with you",
      "洪亮的；引起共鸣的",
      "The actor has a deep, {resonant} voice.|choral orchestral | The bell made a {resonant} sound across the valley.|choral instrumental | The old photos are {resonant} with memories.|choral instrumental",
      "resonate loud",
    ),
    word(
      "unison",
      "doing the same thing at the same time; singing the same notes together",
      "齐声；一致",
      'The class answered in {unison}: "Good morning!"|octave chord | The choir sang in perfect {unison}.|octave anthem | The members acted in {unison} to save the park.|octave chord',
      "union harmony",
    ),
    word(
      "chord chords",
      "two or more notes played together",
      "和弦",
      "She played a simple {chord} on the guitar.|octave anthem | Learn three {chords} and you can play many songs.|octaves anthems | The story struck a {chord} with many readers.|unison octave",
      "cord note",
    ),
    word(
      "octave octaves",
      "the space between one note and the next note with the same name, eight notes higher or lower",
      "八度；八度音",
      "She can sing more than two {octaves}.|anthems unisons | Play the same note an {octave} higher.|anthem unison | A piano has more than seven {octaves}.|anthems chords",
      "eight chord",
    ),
    word(
      "anthem anthems",
      "a country's official song; a song that a group loves and sings together",
      "颂歌；国歌",
      "Everyone stood for the national {anthem}.|octave chord | The song became an {anthem} for young people.|octave unison | The crowd sang the team's {anthem} at the end of the match.|chord octave",
      "hymn song",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Orchestral* music is for an orchestra, *choral* for a choir, *instrumental* for instruments alone; *melodic* has a tune, *rhythmic* a beat, *resonant* a deep sound.",
        "*orchestral* 为管弦乐队而作，*choral* 为合唱团而作，*instrumental* 只用乐器；*melodic* 有曲调，*rhythmic* 有节拍，*resonant* 声音洪亮。",
      ),
      meaning: t(
        "In *unison* is together, a *chord* is notes at once, an *octave* is eight notes apart, and an *anthem* is a song for a nation or group.",
        "*unison* 是齐声，*chord* 是同时奏出的几个音，*octave* 是相隔八个音，*anthem* 是国家或团体的歌。",
      ),
      spell: t(
        "*Choral* is not *coral*; *chord* is not *cord*; *rhythmic* has two h's and no vowel after rh.",
        "*choral* 不是 *coral*；*chord* 不是 *cord*；*rhythmic* 有两个 h。",
      ),
    },
    notes: `
      orchestral|a film soundtrack;lots of strings;a remade song|orchestral is for an orchestra; choral is for a choir|orchestral 是管弦乐的；choral 是合唱的|rhythmic=a soundtrack described as grand is about an orchestra, not only a beat=rhythmic 是有节奏的;resonant=*resonant music with lots of strings* misses the orchestra=resonant 是洪亮的;instrumental=*an instrumental version* says no singing, but the word here is about an orchestra=instrumental 是器乐的;unison=*an unison version* isn't English=unison 是齐声|an orchestral piece · orchestral music|*orchestra* gives *orchestral*|*orchestra* 派生 *orchestral*
      choral|a Christmas concert;an old church;a society that sings|choral is sung by a choir; coral grows in the sea|choral 是合唱的；coral 是珊瑚|rhythmic/Rhythmic=a concert by a school isn't named for its beat=rhythmic 是有节奏的;resonant=*a resonant concert every Christmas* isn't a kind of concert=resonant 是洪亮的;Melodic/melodic=*a melodic society* isn't a group that sings=melodic 是旋律优美的|a choral society · choral music|*choir* gives *choral*: KOR · ul|*choir* 派生 *choral*
      instrumental|nobody sings;starting the school band;while guests arrive|instrumental is with instruments only; vocal is with singing|instrumental 是器乐的；vocal 是声乐的|choral=*choral: nobody sings* contradicts itself=choral 是合唱的;resonant=a part where nobody sings isn't simply deep=resonant 是洪亮的;melodic=*melodic in starting a band* isn't English=melodic 是旋律优美的;chord=*a quiet chord while guests arrived* is a single sound, not a piece=chord 是和弦;anthem=a national song isn't quiet background music=anthem 是颂歌|an instrumental piece · instrumental in|*instrumental in* means helped to make it happen|*instrumental in* 意为起作用
      melodic|a soft voice;gentle songs;a bird at dawn|melodic has a pleasant tune; melodramatic is too emotional|melodic 是旋律优美的；melodramatic 是夸张的|orchestral=one voice isn't orchestral, and a bird isn't an orchestra=orchestral 是管弦乐的;choral=one voice or one bird isn't a choir=choral 是合唱的|a melodic voice · melodic songs|*melody* gives *melodic*|*melody* 派生 *melodic*
      rhythmic|drumming;waves;swimming strokes|rhythmic has a regular beat; regular happens at even times|rhythmic 是有节奏的；regular 是有规律的|choral=drums, waves and swimming aren't sung by a choir=choral 是合唱的;orchestral=drums alone, waves and swimming aren't an orchestra=orchestral 是管弦乐的|rhythmic drumming · a rhythmic beat|*rhythm* gives *rhythmic*|*rhythm* 派生 *rhythmic*
      resonant|an actor's voice;a bell in a valley;old photos|resonant is deep and continuing; loud is just strong in volume|resonant 是洪亮的；loud 是响亮的|choral=one actor's voice isn't a choir=choral 是合唱的;orchestral=one voice isn't an orchestra=orchestral 是管弦乐的;instrumental=a bell's sound isn't named *instrumental*, and photos aren't instrumental with memories=instrumental 是器乐的|a resonant voice · resonant with|*resonate* gives *resonant*|*resonate* 派生 *resonant*
      unison|a class saying good morning;a choir;members saving a park|unison is all together at once; harmony is different notes that sound good together|unison 是齐声；harmony 是和声|octave=*answered in octave* isn't English=octave 是八度;chord=a chord is several notes at once, and people acting together aren't notes=chord 是和弦;anthem=*sang in perfect anthem* isn't English=anthem 是颂歌|in unison · in perfect unison|*uni-* means one|*uni-* 意为一
      chord|a guitar;three to play many songs;a story readers felt|a chord is notes together; a cord is a thin rope|chord 是和弦；cord 是绳子|octave/octaves=an octave is a space between notes, not something you strum, and three octaves don't make songs=octave 是八度;anthem/anthems=you don't play an anthem as one strum, and three anthems don't teach songs=anthem 是颂歌;unison=*struck a unison* isn't English=unison 是齐声|play a chord · strike a chord|*strike a chord* means to make people feel something|*strike a chord* 意为引起共鸣
      octave|more than two in a voice;the same note higher;a piano's range|an octave is eight notes apart; a chord is notes at once|octave 是八度；chord 是和弦|anthems=a voice doesn't cover two songs=anthem 是颂歌;unisons=*two unisons* isn't a range=unison 是齐声;anthem=*an anthem higher* isn't English=anthem 是颂歌;unison=*a unison higher* isn't English=unison 是齐声;chords=a piano's range isn't measured in chords=chord 是和弦|an octave higher · two octaves|*oct-* means eight|*oct-* 意为八
      anthem|standing for the nation;young people;a team's crowd|an anthem is a song for a nation or group; a hymn is a religious song|anthem 是颂歌；hymn 是赞美诗|octave=you don't stand for an octave, and *an octave for young people* isn't English=octave 是八度;chord=*the national chord* isn't English, and a crowd sings a song, not a chord=chord 是和弦;unison=*became a unison for young people* isn't English=unison 是齐声|the national anthem · an anthem for|*anthem* is AN · thum|*anthem* 读 AN · thum
    `,
  },
});

/** topics are the word topics of music. */
export const topics: readonly TopicDef[] = [makers, describing].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [makers, describing].map((v) => v.batch);
