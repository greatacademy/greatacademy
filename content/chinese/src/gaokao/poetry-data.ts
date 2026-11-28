// The classical poems of the Gaokao's reading of poems: twenty poems in the public domain, outside the recited texts,
// each with two questions of understanding, two of craft and two to answer in a few sentences, written for the subject.

import { t } from "@ga/content";

import type { ModernPassage } from "./modern.ts";

/** poetryPassages are the classical poems of the Gaokao's reading of poems, in the public domain, with questions written for the subject. */
export const poetryPassages: readonly ModernPassage[] = [
  {
    title: "送灵澈上人",
    author: "〔唐〕刘长卿",
    body: "苍苍竹林寺，杳杳钟声晚。\n荷笠带斜阳，青山独归远。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "前两句写深青的山林和远处的晚钟，点明送别时在傍晚，也暗示了灵澈的归处。",
        wrong: [
          "前两句写竹林寺香火旺盛、钟声嘹亮，表现了寺院的热闹和诗人对佛门的向往之情。",
          "“荷笠带斜阳”写诗人自己背着斗笠送友人上路，一直把他送回了竹林寺中。",
          "“青山独归远”写诗人送别后独自返回青山，抒发了自己被友人抛下的怨愤之情。",
        ],
        ground: "苍苍竹林寺，杳杳钟声晚。",
        reasons: [
          t(
            "Reversed: deep green woods and a faint bell, quiet rather than busy.",
            "意思说反：“苍苍”是山林深青，“杳杳”是钟声幽远，写的是寺院清幽，不是热闹；诗中也没有向往佛门。",
          ),
          t(
            "Wrong person: it is Lingche who walks off with his hat; the poet watches.",
            "人物弄错：背着斗笠、带着斜阳走远的是归寺的灵澈，诗人在原地目送，并没有同行。",
          ),
          t(
            "Wrong person and feeling: the monk goes home alone; there is no resentment.",
            "人物和情感都错：“独归”的是灵澈，诗人是送行的人；画面闲淡，看不出被抛下的怨愤。",
          ),
        ],
        check: t(
          "Check by the last two lines: Lingche walks into the green hills under his hat with the sun behind him, going back to the temple at dusk; the first two lines name the time and his destination.",
          "用后两句再对：灵澈戴着斗笠，背着斜阳，独自走向青山，正是在傍晚走回竹林寺去；前两句的山寺和晚钟，正好点明了送别的时间和他的归处。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人目送友人渐行渐远，不直说离情，惜别之意和闲淡的心境都寓于画面之中。",
        wrong: [
          "诗人与友人在寺前痛哭而别，悲伤难抑，全诗笼罩着浓重的生离死别之苦。",
          "诗人借送别抒写仕途得意的喜悦，暮色、钟声都是为了衬托他轻快的心情。",
          "诗人责备友人匆匆离去，不肯多留片刻，字里行间流露出强烈的不满。",
        ],
        ground: "荷笠带斜阳，青山独归远。",
        reasons: [
          t(
            "Too heavy: only a bell, a sunset and a figure fading; no weeping.",
            "情感过重：全诗只有钟声、斜阳和远去的背影，没有痛哭，也没有生离死别。",
          ),
          t("Invented: no career; dusk and bell make stillness.", "无中生有：诗写送别，没有提到仕途；暮色、钟声烘托的是清寂，不是轻快。"),
          t("Reversed: he watches quietly, with no reproach.", "情感说反：诗人静静目送友人远去，没有一句责备。"),
        ],
        check: t(
          "Check by the title: the friend is a monk returning to his temple; no word of parting or sorrow appears, only watching him go.",
          "用题目和人物再对：题为“送灵澈上人”，灵澈是僧人，回山寺是他的本分；全诗没有一个“别”字、“愁”字，只写目送，离情和闲淡都在画面里。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "诗歌以画面写送别，青山、斜阳、斗笠构成一幅远行图，人物身影渐小，余味悠长。",
        wrong: [
          "诗歌以议论为主，直接阐述送别的道理，说理透彻，语言质朴而富有哲理。",
          "诗歌通篇用典，借古人送别的故事抒写离情，显得典雅含蓄、厚重深沉。",
          "诗歌运用夸张手法，极写钟声之响、山路之险，渲染出紧张急迫的气氛。",
        ],
        ground: "青山独归远",
        reasons: [
          t("Wrong mode: four lines of picture, no argument.", "表达方式说错：四句全是景和人的画面，没有一句议论说理。"),
          t("Wrong device: no allusion; all is the scene before him.", "手法说错：诗中没有用典，竹林寺、斜阳、青山都是眼前实景。"),
          t(
            "Wrong device and mood: the bell is faint; nothing is tense.",
            "手法和气氛都错：“杳杳”写钟声幽远而非响亮，诗中也没有险路，气氛清幽而不紧张。",
          ),
        ],
        check: t(
          "Check by the words: temple, bell, hat, sun, hills; images only, no argument or allusion, and the figure grows smaller.",
          "用全诗的用字再对：竹林寺、钟声、斗笠、斜阳、青山，四句都是景和人，没有一句议论，也没有用典；人在画面里一点点走远，余味也就留了下来。",
        ),
      },
      {
        ask: "下列对诗中词语的分析，正确的一项是",
        right: "“苍苍”“杳杳”两组叠词，一写山林颜色深青，一写钟声幽远，营造出清幽寂静的意境。",
        wrong: [
          "“苍苍”写竹林寺年代久远、破败荒凉，暗示灵澈上人生活十分困苦。",
          "“杳杳”写钟声急促响亮，催促灵澈赶快动身，表现出时间的紧迫。",
          "“独”字写灵澈上人性情孤僻，不愿与人交往，表现了诗人对他的批评。",
        ],
        ground: "苍苍竹林寺，杳杳钟声晚。",
        reasons: [
          t("Wrong sense: 苍苍 is deep green, not ruin.", "词义说错：“苍苍”是深青色，写竹林苍翠，不是破败荒凉；诗中也没写灵澈生活困苦。"),
          t("Reversed: 杳杳 is faint and far.", "词义说反：“杳杳”是幽远，钟声隐隐传来，不是急促响亮。"),
          t(
            "Reads too much: “alone” shows him going; there is no criticism.",
            "过度解读：“独”写他独自归去、身影渐远，诗人带着惜别，没有批评他孤僻。",
          ),
        ],
        check: t(
          "Check by “evening” and the low sun: an evening bell from afar is faint; at dusk the woods grow darker, which “cangcang” names.",
          "用“晚”和“斜阳”再对：傍晚的钟声从远处传来，才说得上“杳杳”；暮色里山林的颜色更深，“苍苍”写的正是深青，两词合起来是一片清幽。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗的后两句是怎样写送别的？请简要分析。",
        model:
          "①以景写人：用“荷笠”“斜阳”“青山”勾画出灵澈戴着斗笠、披着夕阳、独向青山远去的背影。②侧面写情：不写诗人，而从诗人目送的角度写，“独归远”写出友人渐行渐远，诗人久久伫立，惜别之情含蓄不露。③以景结情：画面清淡悠远，余味无穷。",
      },
      {
        ask: "这首诗表现了灵澈上人怎样的形象？请结合诗句简要分析。",
        model:
          "①清寂超然：“荷笠带斜阳”写他斗笠一顶、夕阳满身，衣着简朴，不染尘俗。②淡泊从容：听着晚钟“独归”青山，不慌不忙，独来独往，表现出僧人安于山林、超然物外的风度。诗人借此流露出对他的敬重和自己闲淡的心境。",
      },
    ],
  },
  {
    title: "宿桐庐江寄广陵旧游",
    author: "〔唐〕孟浩然",
    body: "山暝听猿愁，沧江急夜流。\n风鸣两岸叶，月照一孤舟。\n建德非吾土，维扬忆旧游。\n还将两行泪，遥寄海西头。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写山色昏暗、猿声凄厉、江水夜流，一开篇就笼罩着羁旅的愁苦气氛。",
        wrong: [
          "首联写诗人在山中听猿嬉戏，看江水奔流，心情畅快，表现了旅途的乐趣。",
          "颈联“建德非吾土”是说建德风景不美，诗人不愿久留，急于离开这里。",
          "尾联写诗人与旧友在扬州重逢，喜极而泣，表现了久别重逢的激动之情。",
        ],
        ground: "山暝听猿愁，沧江急夜流。",
        reasons: [
          t("Reversed: gloomy hills and sad apes, no merriment.", "情感说反：“猿愁”是猿声凄厉惹人愁，“山暝”是天色昏暗，没有嬉戏和畅快。"),
          t(
            "Wrong sense: “not my land” means not home, after Wang Can.",
            "词义说错：“非吾土”是说建德不是我的故乡，化用王粲“虽信美而非吾土”，不是嫌风景不美。",
          ),
          t(
            "Wrong event: he sends tears far to Yangzhou; there is no reunion.",
            "情节说错：诗人在桐庐江上，是把泪“遥寄海西头”的扬州，并没有重逢。",
          ),
        ],
        check: t(
          "Check by the title: a night away from home, verses sent to old friends in Yangzhou; the first couplet lays the traveller's sorrow that line 5 names.",
          "用题目再对：题为“宿桐庐江寄广陵旧游”，是夜宿异乡时寄诗给扬州旧友；首联的暗山、猿声、急流为羁旅之愁铺底，颈联才说出“建德非吾土”。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人夜宿异乡，孤舟独处，感到此地终非故土，于是思念扬州的旧友，愁绪难排。",
        wrong: [
          "诗人厌倦了扬州的生活，庆幸自己远离旧友，表现了独处山水的闲适自得。",
          "诗人借夜景抒写建功立业的豪情，猿声、江流都衬托出他积极进取的心志。",
          "诗人怨恨旧友不肯同行，因而流泪，全诗充满对朋友的责备和不满。",
        ],
        ground: "建德非吾土，维扬忆旧游。",
        reasons: [
          t(
            "Reversed: he misses his friends and sends them tears.",
            "情感说反：“忆旧游”是思念扬州的旧友，诗人还要“遥寄”两行泪，不是庆幸远离。",
          ),
          t("Wrong feeling: travel sorrow, not ambition.", "情感说错：猿愁、孤舟写的是羁旅愁苦，没有建功立业的豪情。"),
          t("Invented: the tears are longing, not blame.", "无中生有：泪是思念旧友而流，诗中没有一句怨恨对方不肯同行。"),
        ],
        check: t(
          "Check by the last couplet: he sends two lines of tears to Yangzhou, “the head of the sea's west”; longing for friends and loneliness in a strange land go together.",
          "用尾联再对：“还将两行泪，遥寄海西头”，海西头指扬州，诗人把眼泪远寄给那里的旧友，思念之深和“非吾土”的孤寂互为表里。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "颔联写风吹叶响、月照孤舟，以声衬静，以大衬小，突出了诗人的孤独冷落。",
        wrong: [
          "颔联运用比喻，把两岸树叶比作风铃，写出了江上夜景的热闹欢快。",
          "颔联写月光照满江面，用乐景写乐情，表现了诗人泛舟夜游的兴致。",
          "颔联运用对比，写两岸人家灯火通明，反衬出孤舟主人的富足安乐。",
        ],
        ground: "风鸣两岸叶，月照一孤舟。",
        reasons: [
          t(
            "Wrong device and mood: plain description of a cold night wind.",
            "手法和情调都错：“风鸣两岸叶”是直写风吹叶响，没有比喻；夜里风声凄清，不是热闹欢快。",
          ),
          t("Wrong device: the moon lights a lonely boat.", "手法说错：月照的是“孤舟”，景色清冷，写的是孤独，不是乐景写乐情。"),
          t("Invented: no lit houses; he sleeps alone on a boat.", "无中生有：诗中没有两岸人家的灯火，诗人宿在孤舟上，谈不上富足安乐。"),
        ],
        check: t(
          "Check by the first couplet: the hills are dark and the river runs at night; one boat lit by the moon, the wind loud on both banks, and the boat lonelier for it.",
          "用首联再对：首联已写“山暝”“夜流”，四下昏暗；颔联只有一叶孤舟被月光照着，两岸风声越响，舟中越显冷清，孤独由此衬出。",
        ),
      },
      {
        ask: "下列对这首诗结构和语言的分析，正确的一项是",
        right: "前四句写夜宿桐庐江所见所闻，后四句转入抒情，由景及情，层次分明。",
        wrong: [
          "前四句回忆在扬州与旧友游乐的情景，后四句写眼前之景，采用了倒叙。",
          "全诗句句写景，没有直接抒情，诗人的情感完全隐藏在景物之中。",
          "“急”字写江水流得很慢，表现出诗人在异乡时间漫长、百无聊赖。",
        ],
        ground: "还将两行泪，遥寄海西头。",
        reasons: [
          t(
            "Wrong order: the first four lines are the river now; Yangzhou comes in line 6.",
            "顺序说错：前四句写的是眼前桐庐江的夜景，扬州旧游到第六句才“忆”起。",
          ),
          t(
            "Not so: the last four lines state feeling outright.",
            "与原文不符：后四句“非吾土”“忆旧游”“两行泪”都是直接抒情，并非句句写景。",
          ),
          t("Reversed: 急 means swift.", "词义说反：“急”是江水流得急，衬出诗人心绪不宁，不是慢。"),
        ],
        check: t(
          "Check by the first four lines: gibbons, current, leaves and boat are all that night on the river; line 5 turns to feeling and the poem ends on the tears.",
          "用前四句的内容再对：猿声、江流、风叶、孤舟，都是当夜在桐庐江上的所见所闻；到第五句“建德非吾土”才转入抒情，最后落到寄泪，由景到情。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗的前两联是怎样写景的？请简要分析。",
        model:
          "①视听结合：“听猿愁”“风鸣两岸叶”写声，“山暝”“月照一孤舟”写色和形，写出江夜之景。②动静结合：江水急流、风吹叶响是动，暮山、孤舟是静。③以景衬情：昏暗的山、哀猿、急流、孤舟，营造出凄清孤寂的氛围，烘托出诗人羁旅的愁苦。",
      },
      {
        ask: "诗的后两联表达了诗人怎样的情感？请结合诗句简要分析。",
        model:
          "①羁旅思乡之愁：“建德非吾土”化用王粲“虽信美而非吾土”之意，说此地虽美终非故乡，流露出漂泊异乡的孤独。②对旧友的思念：“维扬忆旧游”直写怀念扬州的朋友，“两行泪”“遥寄海西头”把泪水寄往远方，情深意切。",
      },
    ],
  },
  {
    title: "观猎",
    author: "〔唐〕王维",
    body: "风劲角弓鸣，将军猎渭城。\n草枯鹰眼疾，雪尽马蹄轻。\n忽过新丰市，还归细柳营。\n回看射雕处，千里暮云平。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "颈联写将军猎罢疾驰新丰、还归细柳，写出归途的迅疾和将军的意气风发。",
        wrong: [
          "首联写大风中角弓的弓弦被吹断，将军只好放弃打猎，表现出狩猎的艰难。",
          "颔联写秋草枯黄、积雪融尽，原野上猎物稀少，表现了将军一无所获的失落。",
          "尾联写将军回望猎场，只见暮云沉沉，感叹自己年华老去，情调低沉伤感。",
        ],
        ground: "忽过新丰市，还归细柳营。",
        reasons: [
          t(
            "Wrong sense: the bowstring sings; nothing breaks.",
            "词义说错：“角弓鸣”是弓弦在劲风中震响，也暗示开弓射猎，弓没有断，打猎也没有放弃。",
          ),
          t(
            "Reversed: bare grass and melted snow favour the hunt.",
            "理解说反：“草枯”使鹰眼更易发现猎物，“雪尽”使马蹄更轻快，写的是有利的猎场，不是一无所获。",
          ),
          t(
            "Reversed: a calm, wide view after the hunt, not lament.",
            "情调说反：“千里暮云平”写原野辽阔、心胸开阔，是猎罢从容回望，没有叹老伤感。",
          ),
        ],
        check: t(
          "Check by “suddenly past” and “back again”: two verbs in quick succession show the speed, and on looking back the hunting ground lies under a thousand miles of evening cloud.",
          "用一“忽”一“还”再对：“忽过”写转眼已过新丰，“还归”写随即回到细柳营，两个动词紧接着用，写出马快、归途短促，接下来“回看”时猎场已在千里暮云之下。",
        ),
      },
      {
        ask: "下列对诗中将军形象的理解，正确的一项是",
        right: "诗中的将军弓马娴熟、英武豪迈，“细柳营”暗用周亚夫的典故，赞其治军严整。",
        wrong: [
          "诗中的将军耽于游乐，终日打猎而不理军务，诗人借此讽刺他玩忽职守。",
          "诗中的将军年老体衰，弯弓骑马已力不从心，诗人对他的处境深表同情。",
          "诗中的将军胆小怯懦，见风大雪寒就匆匆收兵，诗人对他颇为不屑。",
        ],
        ground: "还归细柳营",
        reasons: [
          t("Reads too much: the allusion to Zhou Yafu is praise.", "过度解读：“细柳营”用周亚夫治军严整的典故，是赞美，不是讽刺。"),
          t("Reversed: swift hawk and horse, a vigorous general.", "形象说反：“鹰眼疾”“马蹄轻”写驰猎迅捷，将军英武，不是年老体衰。"),
          t("Reversed: he rides out in the wind and returns at ease.", "形象说反：风劲时他照样出猎，猎罢从容回望，诗中没有收兵退缩。"),
        ],
        check: t(
          "Check by the other lines: a strong bow, a keen hawk, light hooves and the place he shot an eagle all show his skill; nothing suggests idleness or weakness.",
          "用全诗的其他句子再对：“风劲角弓鸣”写弓力强，“鹰眼疾”“马蹄轻”写驰猎快，“射雕处”用射雕写箭术精，处处写将军英武，没有一处写他耽于游乐或力不从心。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "首句先写风声、弓声，次句才点出将军打猎，先声夺人，一开篇就气势不凡。",
        wrong: [
          "首句写风声凄厉、角弓哀鸣，奠定了全诗悲凉哀怨的感情基调。",
          "首联运用比喻，把弓弦的响声比作风声，写出了狩猎场面的寂静无声。",
          "首联采用倒叙手法，先写打猎结束，再回忆将军出猎前的准备过程。",
        ],
        ground: "风劲角弓鸣，将军猎渭城。",
        reasons: [
          t("Wrong tone: the opening is bold, not mournful.", "基调说错：风劲弓鸣写的是声势雄壮，全诗豪迈，不是悲凉哀怨。"),
          t(
            "Wrong device and effect: two sounds together, loud not silent.",
            "手法和效果都错：首句是风声和弓声直接相交，不是比喻；写出的是声势喧响，不是寂静。",
          ),
          t(
            "Wrong order: it runs forward from setting out to looking back.",
            "顺序说错：首联出猎，颔联驰猎，颈联归营，尾联回望，是顺叙，不是倒叙。",
          ),
        ],
        check: t(
          "Check by reversing the lines: put the general first and it is a plain statement; sound first, then the man, seizes the reader at once.",
          "把两句颠倒一下再对：若写成“将军猎渭城，风劲角弓鸣”，只是平平的交代；先闻弓声、后见将军，读者先被声音抓住，才看到人物，这正是先声夺人。",
        ),
      },
      {
        ask: "下列对诗中炼字的分析，正确的一项是",
        right: "“疾”写鹰眼锐利、发现猎物之快，“轻”写马蹄轻快，两字传神地写出驰猎的迅捷。",
        wrong: [
          "“疾”写猎鹰身患疾病、飞行迟缓，暗示这次打猎很不顺利，收获甚少。",
          "“轻”写马匹瘦弱无力、脚步轻飘，表现出军中粮草不足、物资匮乏。",
          "“平”写暮云低垂压向城头，渲染出战事将至、形势危急的紧张气氛。",
        ],
        ground: "草枯鹰眼疾，雪尽马蹄轻。",
        reasons: [
          t("Wrong sense: 疾 is swift, not sick.", "词义说错：“疾”是快、锐利，不是疾病；鹰眼疾正说明发现猎物快。"),
          t("Wrong sense: 轻 is light-footed on dry ground.", "词义说错：“轻”写马跑得轻快，是因为雪尽路干，不是马瘦弱。"),
          t("Reversed: 平 is calm and level, not looming war.", "意思说反：“平”写暮云与原野相接、平静辽阔，是猎罢后的宁静，没有战事。"),
        ],
        check: t(
          "Check by the season: withered grass hides no prey, so the hawk sees at once; with the snow gone the ground is firm, so the hooves are light.",
          "用季节再对：草枯了，猎物无处藏身，鹰眼一扫就能看见；雪化尽了，地面不滑不陷，马才跑得轻快，“草枯”“雪尽”正好解释了“疾”和“轻”。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗的颔联历来为人称道，请简要赏析。",
        model:
          "①炼字传神：“疾”写草枯后猎物无处藏身，猎鹰目光锐利、一眼发现；“轻”写积雪化尽，马蹄轻快，奔驰如飞。②对仗工整，以“草枯”“雪尽”写出冬末的猎场特点，又借鹰和马写出出猎的迅捷，侧面烘托将军的英武。",
      },
      {
        ask: "诗的尾联在写法上有什么特点？有什么作用？请简要分析。",
        model:
          "①以景结情：“回看”射雕处，只见千里暮云平铺，以开阔的景象收束全诗，余韵悠长。②动静结合，与前面驰猎的紧张迅疾相映，由动转静。③“射雕处”暗含赞美将军箭术高超之意，景象辽阔，衬托出将军踌躇满志、豪迈从容的心境。",
      },
    ],
  },
  {
    title: "鹧鸪天·代人赋",
    author: "〔宋〕辛弃疾",
    body: "陌上柔桑破嫩芽，东邻蚕种已生些。\n平冈细草鸣黄犊，斜日寒林点暮鸦。\n山远近，路横斜，青旗沽酒有人家。\n城中桃李愁风雨，春在溪头荠菜花。",
    understanding: [
      {
        ask: "下列对这首词的理解和赏析，正确的一项是",
        right: "上阕写桑芽初破、蚕卵孵化、黄犊鸣叫、暮鸦归林，描绘出一幅早春农村的生活图景。",
        wrong: [
          "上阕写桑叶茂盛、蚕已结茧，表现了农家在盛夏时节丰收的喜悦。",
          "“斜日寒林点暮鸦”写寒鸦哀鸣，表现了词人面对暮色时深深的绝望。",
          "下阕“青旗沽酒有人家”写词人在酒家买醉，借酒浇愁，排遣仕途失意。",
        ],
        ground: "陌上柔桑破嫩芽，东邻蚕种已生些。",
        reasons: [
          t(
            "Wrong season: new buds and a few hatchlings, early spring.",
            "时令说错：桑树才“破嫩芽”，蚕卵才孵出一些，是早春，不是盛夏结茧。",
          ),
          t(
            "Wrong feeling: the crows dot the trees like a painting.",
            "情感说错：“点暮鸦”是暮鸦点缀在寒林上，像画中点染，没有哀鸣，更谈不上绝望。",
          ),
          t(
            "Invented: a wine flag by the road, no drowning of sorrow.",
            "无中生有：“青旗沽酒有人家”只是写山路边有挂着酒旗的人家，没写词人买醉浇愁。",
          ),
        ],
        check: t(
          "Check by the season: mulberry just budding, silkworms just hatching, the woods still cold; in midsummer the leaves would be thick and the cocoons spun.",
          "用季节的线索再对：桑芽刚“破”，蚕种才“生些”，林是“寒林”，处处是初春的样子；若是盛夏，桑叶早已茂密，蚕也早已结茧。",
        ),
      },
      {
        ask: "下列对这首词情感的理解，正确的一项是",
        right: "词人赞美乡野早春的生机，借城中桃李与溪头荠菜的对照，流露出对田园生活的喜爱。",
        wrong: [
          "词人抒写对城市繁华生活的向往，认为乡村荒凉冷落，不值得久居。",
          "词人借荠菜花自比，抒发年华老去、青春不再的悲哀和无奈。",
          "词人通过桃李遭受风雨，表达对国家山河破碎的悲愤和收复失地的决心。",
        ],
        ground: "城中桃李愁风雨，春在溪头荠菜花。",
        reasons: [
          t(
            "Reversed: spring is in the village, the city's blossoms fret.",
            "情感说反：词人说“春在溪头荠菜花”，喜爱的是乡村，城中桃李反而在“愁风雨”。",
          ),
          t(
            "Reads too much: the shepherd's purse is spring itself, not old age.",
            "过度解读：荠菜花是春天在乡野的象征，生机盎然，不是自比衰老。",
          ),
          t(
            "Reads too much: Xin often writes of lost lands, but here the rain only troubles city blossoms.",
            "过度解读：辛弃疾别的词常写收复失地，这首却写乡村春景，“愁风雨”是说城中桃李经不起风雨，不涉山河破碎。",
          ),
        ],
        check: t(
          "Check by the first stanza: buds, silkworms, calves and crows are all rural life; the close places spring by the stream, and the love of the countryside needs no saying.",
          "用上阕再对：上阕写的桑芽、蚕种、黄犊、暮鸦，都是乡间的生机；结尾说“春在溪头荠菜花”，把春天的所在归给乡野，喜爱之情不言自明。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首词艺术手法的分析，正确的一项是",
        right: "结尾两句运用对比，城中桃李怕风雨，溪头荠菜却生意盎然，含蓄地点出春在乡野。",
        wrong: [
          "结尾两句运用比喻，把桃李比作城中百姓，把荠菜比作乡间农夫。",
          "结尾两句采用夸张，极言风雨之猛，表现了自然灾害给农家带来的苦难。",
          "结尾两句直抒胸臆，以议论代替写景，与上阕的写景毫无联系。",
        ],
        ground: "城中桃李愁风雨，春在溪头荠菜花。",
        reasons: [
          t(
            "Wrong device: the flowers are flowers, set in contrast, not figures for people.",
            "手法说错：桃李和荠菜写的就是花本身，两相对照，没有用来比喻百姓和农夫。",
          ),
          t(
            "Wrong content: the blossoms fear rain; there is no disaster.",
            "内容说错：“愁风雨”是说城里的桃李怕风雨摧残，没有极写风雨之猛，也没写农家受灾。",
          ),
          t(
            "Wrong relation: the ending caps the spring scene above.",
            "关系说错：结尾的荠菜花正接着上阕的桑芽、黄犊，是乡村春景的收束，不是毫无联系。",
          ),
        ],
        check: t(
          "Check by “dreading”: the town's blossoms fear wind and rain, the shepherd's purse by the stream does not; joined to the first stanza, it shows where spring is.",
          "用“愁”字再对：“愁风雨”把桃李写得娇弱，经不起风雨；荠菜花开在溪头，不怕风雨，一怕一不怕，再和上阕的乡野生机连起来，春在乡野的意思就点出来了。",
        ),
      },
      {
        ask: "下列对这首词写景的分析，正确的一项是",
        right: "“破”字写出嫩芽冲破枝条的动态，“点”字写出暮鸦散落寒林，有如图画中点染而成。",
        wrong: [
          "“破”字写桑树遭到破坏，表现出农村生产凋敝、百姓生活艰难。",
          "“点”字写词人一一清点归巢的乌鸦，表现他闲居无事、百无聊赖。",
          "“山远近，路横斜”写山路崎岖难行，暗示词人仕途坎坷、处处碰壁。",
        ],
        ground: "斜日寒林点暮鸦",
        reasons: [
          t("Wrong sense: 破 is buds breaking out.", "词义说错：“破”是嫩芽破枝而出，写生机，不是桑树遭到破坏。"),
          t("Wrong sense: 点 is dotting, not counting.", "词义说错：“点”是点缀，暮鸦散落在寒林上，像画中点染，不是清点。"),
          t(
            "Reads too much: winding paths lead to a tavern; no career is meant.",
            "过度解读：“山远近，路横斜”写山路远近错落，紧接着是“青旗沽酒有人家”，是乡野的画面，没有仕途的暗示。",
          ),
        ],
        check: t(
          "Check by the season: in early spring buds push out of their scales, which is “breaking”; at dusk crows settle in bare trees like dabs of ink, which is “dotting”.",
          "用所写的时节再对：早春桑枝萌芽，嫩芽从芽苞里钻出来，正是“破”；傍晚乌鸦三三两两落在叶子落尽的寒林上，远看像一个个墨点，正是“点”。",
        ),
      },
    ],
    answers: [
      {
        ask: "这首词的上阕是怎样写景的？请简要分析。",
        model:
          "①动静结合：嫩芽破枝、黄犊鸣叫是动，平冈细草、斜日寒林是静。②远近结合：由陌上桑、东邻蚕写到平冈、寒林，由近及远。③视听结合：既有细草、暮鸦之色，又有黄犊之鸣。词人选取乡村早春常见之物，写出农村的生机与宁静。",
      },
      {
        ask: "结尾“城中桃李愁风雨，春在溪头荠菜花”有什么含意？请简要分析。",
        model:
          "①写景上，城中桃李经不起风雨，愁容满面，而溪头荠菜花在风雨中照样开放，春天真正在乡野。②运用对比，以桃李衬荠菜，赞美乡村质朴而有生命力。③含蓄地表达了词人对乡村生活的喜爱，也隐含着对城市繁华、脆弱一面的冷眼和厌倦。",
      },
    ],
  },
  {
    title: "房兵曹胡马",
    author: "〔唐〕杜甫",
    body: "胡马大宛名，锋棱瘦骨成。\n竹批双耳峻，风入四蹄轻。\n所向无空阔，真堪托死生。\n骁腾有如此，万里可横行。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联点出胡马出自以良马著称的大宛，又写它骨骼瘦劲、棱角分明，突出其神骏。",
        wrong: [
          "首联写胡马瘦骨嶙峋，是因为主人喂养不善，表达了诗人对马的同情。",
          "颈联写这匹马去过的地方都不宽阔，表现出它只能在狭窄处奔跑。",
          "尾联写马已年老，不能再驰骋万里，抒发了英雄迟暮的感慨。",
        ],
        ground: "胡马大宛名，锋棱瘦骨成。",
        reasons: [
          t("Misreads: lean, angular bones mark a fine horse.", "理解说错：“锋棱瘦骨”是骨骼瘦劲有棱角，是良马的特征，不是喂养不善。"),
          t("Reversed: no distance is too wide for it.", "词义说反：“所向无空阔”是说它跑到哪里，哪里都不算辽阔，不是只能在狭窄处跑。"),
          t("Reversed: it can range ten thousand li; it is not old.", "意思说反：“万里可横行”是说它能驰骋万里，诗中没有写马老。"),
        ],
        check: t(
          "Check by the second couplet: pointed ears and light hooves, like the lean frame, are marks of a fine horse; “lean” means spirited, not weak.",
          "用颔联再对：“竹批双耳峻，风入四蹄轻”接着写耳朵尖挺、四蹄轻快，和“锋棱瘦骨”一样都是良马的特征，可见“瘦”写的是神骏，不是瘦弱。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人赞美胡马，借马寄托自己建功立业、驰骋万里的抱负，情调昂扬豪迈。",
        wrong: [
          "诗人借胡马抒写思乡之情，马来自远方，暗示诗人久客他乡、归家无望。",
          "诗人借胡马讽刺房兵曹贪图享乐，只知养马取乐，不问国事。",
          "诗人借胡马表现对战争的厌恶，认为战马横行万里给百姓带来灾难。",
        ],
        ground: "骁腾有如此，万里可横行。",
        reasons: [
          t(
            "Wrong feeling: Dayuan names the breed; there is no homesickness.",
            "情感说错：大宛只是点出马的产地；全诗写马的神骏和气势，没有思乡。",
          ),
          t("Invented: the horse is praised; the owner is not mocked.", "无中生有：诗题是写房兵曹的胡马，诗人赞的是马，没有讽刺主人。"),
          t("Reversed: it is ambition, not hatred of war.", "情感说反：“万里可横行”是赞马能建功，诗人借此寄托抱负，不是厌恶战争。"),
        ],
        check: t(
          "Check by the third couplet: no distance is too wide and it can be trusted with one's life; the horse is a comrade, and the last line speaks the poet's own ambition.",
          "用颈联再对：“所向无空阔，真堪托死生”，说它奔向哪里都不觉得远，可以托付生死，已经把马写成能共患难的伙伴，尾联“万里可横行”便是借马言志。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "前四句写马的外形，后四句写马的品格，由形及神，最后托物言志，结构严谨。",
        wrong: [
          "前四句写马的品格，后四句写马的外形，先虚后实，突出马的勇猛。",
          "全诗以叙事为主，详细记叙房兵曹得到这匹马的经过，情节曲折生动。",
          "全诗借马与人的对比，写出马的高大和人的渺小，表现自然的伟力。",
        ],
        ground: "所向无空阔，真堪托死生。",
        reasons: [
          t("Reversed: looks first, then character.", "顺序说反：前四句写骨相、双耳、四蹄，是外形；后四句才写品格。"),
          t("Wrong mode: it describes the horse; it tells no story.", "表达方式说错：全诗写马的形与神，没有记叙房兵曹得马的经过。"),
          t("Invented: no man is compared with it.", "无中生有：诗中只写马，没有拿人来比，也没有写马高大、人渺小。"),
        ],
        check: t(
          "Check by the words: bones, ears and hooves in the first four lines, deeds and character in the last four; form turns to spirit between lines 4 and 5.",
          "用前后的字眼再对：前四句的“瘦骨”“双耳”“四蹄”都是身体部位，后四句的“所向”“托死生”“骁腾”“横行”都是品性和作为，由形到神的分界正在第四、五句之间。",
        ),
      },
      {
        ask: "下列对诗中修辞和用词的分析，正确的一项是",
        right: "“竹批双耳峻”把马耳比作斜削的竹筒，写出耳朵尖挺；“风入四蹄轻”写马奔驰如风。",
        wrong: [
          "“竹批双耳峻”写马被竹鞭抽打双耳，表现驯马的严酷和马的顺从。",
          "“风入四蹄轻”写马蹄被风吹得站立不稳，表现了马的瘦弱无力。",
          "“真堪托死生”运用夸张，说马能起死回生，表现诗人对神马的迷信。",
        ],
        ground: "竹批双耳峻，风入四蹄轻。",
        reasons: [
          t("Misreads: ears like sliced bamboo, not whipped.", "理解说错：“竹批”是像斜削的竹筒，形容马耳尖挺，不是竹鞭抽打。"),
          t("Reversed: wind in its hooves means speed.", "意思说反：“风入四蹄轻”是说马奔驰时四蹄生风、轻快，不是站不稳。"),
          t("Wrong sense: one may trust it with one's life.", "词义说错：“托死生”是说可以把性命托付给它，形容马可靠，不是起死回生。"),
        ],
        check: t(
          "Check by the images: a slant-cut bamboo tube is sharp and upright like the ears; wind passing under the hooves means they barely touch ground.",
          "用比喻本身再对：斜削的竹筒尖而挺，正像马耳竖立的样子；“风入四蹄”说风仿佛从蹄下穿过，蹄子几乎不着地，所以说“轻”。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗的颔联是怎样描写胡马的？请简要分析。",
        model:
          "①运用比喻：“竹批双耳峻”把马耳比作斜削的竹筒，写出双耳尖削挺立的神骏之态。②运用夸张和侧面描写：“风入四蹄轻”写马奔跑时四蹄生风、轻快如飞，以风衬托马的迅疾。两句一静一动，写出了良马的外形和速度。",
      },
      {
        ask: "这首诗运用了托物言志的手法，请结合诗句简要分析。",
        model:
          "①诗人先写胡马的外形：“锋棱瘦骨”“竹批双耳”“风入四蹄”，写其神骏；再写它的品格：“所向无空阔，真堪托死生”，写其勇猛可靠。②尾联“万里可横行”由马及人，既称赞胡马，也勉励马的主人，更寄托了诗人自己驰骋万里、建功立业的远大抱负。",
      },
    ],
  },
  {
    title: "台城",
    author: "〔唐〕韦庄",
    body: "江雨霏霏江草齐，六朝如梦鸟空啼。\n无情最是台城柳，依旧烟笼十里堤。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "“六朝如梦”写六朝繁华转瞬即逝，“鸟空啼”写鸟儿不知兴亡依旧啼鸣，透出空寂与感伤。",
        wrong: [
          "首句写江雨连绵、江草被雨水冲倒，表现了金陵遭受水灾的惨状。",
          "“六朝如梦”写诗人梦中游历六朝故都，醒后为美梦破灭而懊恼。",
          "后两句写诗人怨恨台城柳遮挡了视线，使他看不清十里长堤的景色。",
        ],
        ground: "六朝如梦鸟空啼。",
        reasons: [
          t(
            "Misreads: lush grass in spring drizzle, not a flood.",
            "理解说错：“江草齐”是江草长得齐整茂盛，春雨霏霏，写的是迷蒙春景，不是水灾。",
          ),
          t(
            "Misreads: the dynasties passed like a dream; he did not dream.",
            "理解说错：“如梦”是说六朝繁华像梦一样消逝，不是诗人做梦游历。",
          ),
          t(
            "Misreads: the willows are heartless because unchanged, not because they block the view.",
            "理解说错：“无情”是说柳不知兴亡、依旧繁茂，诗人怨的是物是人非，不是柳挡了视线。",
          ),
        ],
        check: t(
          "Check by “in vain”: birdsong is not empty in itself; it is so because the dynasties are gone like a dream while the birds sing on.",
          "用“空”字再对：鸟啼本身无所谓空，诗人说“空啼”，是因为六朝已如梦一般逝去，鸟却照旧啼叫，听的人只觉得空寂，景里带着感伤。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人凭吊六朝故迹，感叹繁华易逝、世事无常，抒发了吊古伤今的深沉感慨。",
        wrong: [
          "诗人赞美金陵春景明媚，柳色如烟，表达了游春的愉悦和对生活的热爱。",
          "诗人借台城柳抒写与友人离别的愁绪，柳是折柳送别的象征。",
          "诗人追慕六朝帝王的功业，抒发自己渴望建功立业、名垂青史的豪情。",
        ],
        ground: "无情最是台城柳，依旧烟笼十里堤。",
        reasons: [
          t("Reversed: the bright scene sets off grief.", "情感说反：春景明媚是反衬，“六朝如梦”“鸟空啼”透出的是伤感，不是游春的愉悦。"),
          t(
            "Wrong image: here the willow witnesses history, not a parting.",
            "意象用错：柳虽常用于折柳送别，这首诗写台城柳“依旧”，是兴亡的见证，没有友人离别。",
          ),
          t(
            "Wrong feeling: he laments vanished glory, he does not covet it.",
            "情感说错：诗人说六朝“如梦”，感叹繁华成空，没有追慕帝王功业。",
          ),
        ],
        check: t(
          "Check by the title: Taicheng was the palace city of the Six Dynasties; “like a dream” and “as before” set past glory against the present, a lament, not a spring outing or a farewell.",
          "用诗题再对：台城是六朝宫城的旧址，诗人到此凭吊，“六朝如梦”“依旧”都在说昔盛今衰，所以是吊古伤今，不是游春，也不是送别。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "诗人说台城柳“无情”，以柳的依旧繁茂反衬人事的变迁，越写柳无情，越见人伤感。",
        wrong: [
          "诗人把台城柳比作六朝美人，借柳的婀娜多姿赞美六朝宫廷生活的奢华。",
          "诗人借台城柳托物言志，表现自己坚贞不屈、不随世俗沉浮的品格。",
          "“无情”是诗人直接批评柳树不懂人情，表达了对自然景物的厌恶。",
        ],
        ground: "无情最是台城柳",
        reasons: [
          t(
            "Wrong device: the willow is not a beauty; its mist sets off the ruin.",
            "手法说错：诗中没有把柳比作美人，“烟笼十里堤”写柳色如烟，用来反衬兴亡。",
          ),
          t(
            "Wrong device: the willow is an unfeeling witness, not the poet.",
            "手法说错：柳在这里是不知兴亡的见证者，不是诗人自比的品格。",
          ),
          t(
            "Reversed: “heartless” shows how much the poet feels.",
            "理解说反：说柳“无情”是反语，柳不懂兴亡，正衬出人的多情和伤感，不是厌恶景物。",
          ),
        ],
        check: t(
          "Check by “as before”: after the dynasties fell the willows stay the same; the poet calls them heartless to set off his own grief.",
          "用“依旧”再对：柳“依旧烟笼十里堤”，六朝兴亡之后柳色不变；人有情而世事已变，柳无情而颜色不改，所以说柳“无情”是诗人移情于柳，反衬自己的伤感。",
        ),
      },
      {
        ask: "下列对这首诗写景的分析，正确的一项是",
        right: "细雨霏霏、江草齐生、柳色如烟，景物明丽却迷蒙，以乐景衬托出怀古的哀情。",
        wrong: [
          "诗中景物萧瑟凋零，草木枯黄，与诗人的伤感之情完全一致，以哀景写哀情。",
          "诗中用大量笔墨写台城宫殿的雄伟壮丽，表现六朝国力的强盛。",
          "诗中写景采用由近及远的顺序，从堤上柳写到江草，最后写到江雨。",
        ],
        ground: "江雨霏霏江草齐",
        reasons: [
          t(
            "Not so: the scene is lush; it is a bright scene for sorrow.",
            "与原文不符：江草“齐”、柳“烟笼十里堤”，景物繁茂，并不萧瑟枯黄，是以乐景写哀情。",
          ),
          t("Invented: no palace appears.", "无中生有：诗中没有写宫殿，只写江雨、江草、鸟和柳，宫殿早已不在。"),
          t("Reversed: rain and grass first, willows last.", "顺序说反：诗先写江雨、江草，再写鸟，最后写台城柳，不是由柳写到江雨。"),
        ],
        check: t(
          "Check by the last two lines: willows mist the long dyke, so it is spring and the scene is bright; the poet thinks of vanished dynasties, and the sorrow deepens against it.",
          "用后两句再对：柳“依旧烟笼十里堤”，可见正是柳色浓密的春天，景物本是明丽的；诗人却由此想到“六朝如梦”，乐景中的哀情更深。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗中的“无情”二字有什么妙处？请简要分析。",
        model:
          "①运用拟人和反衬：说柳“无情”，因为它不管六朝兴亡，依旧烟笼长堤，以柳的不变反衬人事的巨变。②深化情感：柳无情，正见人有情，诗人面对故都的满目春色，更感到繁华如梦、世事无常，吊古伤今之情更加深沉。",
      },
      {
        ask: "这首诗是怎样借景抒情的？请结合诗句简要分析。",
        model:
          "①以乐景写哀情：江雨霏霏、江草齐生、柳色如烟，春景迷蒙秀丽，而六朝繁华已逝，景越美越显凄凉。②借景物的不变写人事的变迁：“鸟空啼”“依旧烟笼”，写鸟和柳不知兴亡，衬托出诗人对繁华易逝的伤感。③“如梦”点出虚幻之感，情寓景中，含蓄深沉。",
      },
    ],
  },
  {
    title: "鹊桥仙·一竿风月",
    author: "〔宋〕陆游",
    body: "一竿风月，一蓑烟雨，家在钓台西住。\n卖鱼生怕近城门，况肯到红尘深处？\n潮生理棹，潮平系缆，潮落浩歌归去。\n时人错把比严光，我自是无名渔父。",
    understanding: [
      {
        ask: "下列对这首词的理解和赏析，正确的一项是",
        right: "“卖鱼生怕近城门”写渔父连卖鱼都怕靠近城门，更不愿进入繁华喧嚣的尘世。",
        wrong: [
          "“卖鱼生怕近城门”写渔父害怕城中官吏盘剥，表现出百姓生活的艰辛。",
          "上阕写渔父家住钓台西边，每日进城卖鱼，生活富足而忙碌。",
          "下阕写渔父因潮水涨落不定而无法出船，只好唱着悲歌回家。",
        ],
        ground: "卖鱼生怕近城门，况肯到红尘深处？",
        reasons: [
          t(
            "Reads too much: he shuns the world, as the next line says.",
            "过度解读：怕近城门是怕沾染尘世，下句“况肯到红尘深处”已点明，并非怕官吏盘剥。",
          ),
          t(
            "The reverse: he avoids the gate and lives simply.",
            "与原文相反：他“生怕近城门”，不是每日进城；一竿一蓑，生活简淡，谈不上富足忙碌。",
          ),
          t(
            "Reversed: he moves with the tide and sings aloud.",
            "意思说反：潮生划船、潮平系缆、潮落归去，渔父随潮而动，唱的是“浩歌”，是放声高歌，不是悲歌。",
          ),
        ],
        check: t(
          "Check by the second half: “still less” moves from the city gate to the heart of the dusty world; if he fears the one, he will not go to the other.",
          "用后半句再对：“况肯到红尘深处”，“况”是“何况”，从近城门到红尘深处，一层进一层；连前者都怕，后者更不肯去，正合正确选项。",
        ),
      },
      {
        ask: "下列对这首词情感的理解，正确的一项是",
        right: "词人借渔父形象，表现远离尘世、自由自在的生活，流露出淡泊名利的情怀。",
        wrong: [
          "词人羡慕严光的盛名，渴望像他一样被世人称颂，表现出强烈的功名心。",
          "词人借渔父的贫困生活，控诉统治者的苛政，表达对百姓的深切同情。",
          "词人抒写对城市繁华的向往，只因身为渔父无法进城而深感遗憾。",
        ],
        ground: "我自是无名渔父。",
        reasons: [
          t("Reversed: he rejects even Yan Guang's fame.", "意思说反：渔父说“时人错把比严光，我自是无名渔父”，连严光的高名也不要。"),
          t("Wrong feeling: he lives freely; no poverty or tyranny.", "情感说错：词中渔父一竿一蓑，过得自在，没有写贫困和苛政。"),
          t("Reversed: he fears the city gate.", "情感说反：他“生怕近城门”，更不肯到“红尘深处”，不是向往城市。"),
        ],
        check: t(
          "Check by the opening: a rod, a straw cape, wind, moon, mist and rain are all he has; with “nameless fisherman” at the end, it is indifference to fame.",
          "用开头再对：“一竿风月，一蓑烟雨”，渔父所有的只是一根钓竿、一件蓑衣，伴着风月烟雨，生活清简自在，和结尾的“无名渔父”合起来，正是淡泊名利。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首词艺术手法的分析，正确的一项是",
        right: "“潮生理棹，潮平系缆，潮落浩歌归去”运用排比，写出渔父随潮而动、从容自得的生活。",
        wrong: [
          "“潮生理棹，潮平系缆，潮落浩歌归去”运用比喻，把潮水比作人生的起落。",
          "“一竿风月，一蓑烟雨”运用夸张，写渔父一竿就能钓起风和月亮。",
          "“一竿风月，一蓑烟雨”写渔父生活艰苦，风雨中劳作，以哀景写哀情。",
        ],
        ground: "潮生理棹，潮平系缆，潮落浩歌归去。",
        reasons: [
          t(
            "Wrong device: parallel lines of real tides, no metaphor.",
            "手法说错：三句写的就是潮水和渔父的动作，是排比，没有拿潮水来比人生。",
          ),
          t(
            "Misreads: rod with wind and moon, not hooking the moon.",
            "理解说错：“一竿风月”是钓竿伴着风月，写生活清雅，不是夸张说钓起月亮。",
          ),
          t("Reversed: wind, moon and mist are ease, not hardship.", "情感说反：风月烟雨是渔父自在生活的画面，透着闲适，不是苦景苦情。"),
        ],
        check: t(
          "Check by the pattern: each line starts with the tide, rising, level, falling, and each ends with his action; same frame, linked sense, a parallel series.",
          "用三句的句式再对：三句都以“潮”开头，“生”“平”“落”依次写潮水的变化，“理棹”“系缆”“浩歌归去”依次写渔父的动作，结构相同、意思相连，正是排比。",
        ),
      },
      {
        ask: "下列对词的结尾的分析，正确的一项是",
        right: "结尾用东汉严光的典故而翻进一层：严光隐居尚有高名，渔父连名也不要，更显超脱。",
        wrong: [
          "结尾用严光的典故，说渔父与严光一样被皇帝召见，表现他受到朝廷的重用。",
          "结尾直接批评严光沽名钓誉，表达了词人对古代隐士的鄙视和否定。",
          "结尾写时人把渔父错认作严光，渔父为此十分得意，表现出他的虚荣。",
        ],
        ground: "时人错把比严光，我自是无名渔父。",
        reasons: [
          t(
            "Wrong fact and sense: Yan Guang refused the emperor; no one is summoned.",
            "史实和意思都错：严光是不肯应光武帝之召的隐士，渔父说别人错把他比严光，并没有被召见。",
          ),
          t(
            "Reads too much: he goes beyond Yan Guang, he does not attack him.",
            "理解过度：结尾是说自己比严光更进一步，连名也不要，不是直接批评严光。",
          ),
          t("Reversed: he refuses the comparison.", "情感说反：渔父说“错把”，是不认这个比，自称“无名”，不是得意。"),
        ],
        check: t(
          "Check by Yan Guang's story: the old friend of Emperor Guangwu refused office and fished on the Fuchun, where his “fishing terrace” is named; the fisherman lives west of it and goes further, wanting no name at all.",
          "用严光的故事再对：严光是东汉光武帝的旧友，不肯做官，隐居富春江钓鱼，后人把他钓鱼的地方叫严子陵钓台；词中“家在钓台西住”正接着这个典故，结尾再翻进一层，说自己连名也不要。",
        ),
      },
    ],
    answers: [
      {
        ask: "这首词塑造了一个怎样的渔父形象？请结合词句简要分析。",
        model:
          "①远离尘世：“卖鱼生怕近城门，况肯到红尘深处”，连城门都怕靠近，更不愿进入喧嚣的尘世。②自由洒脱：“潮生理棹，潮平系缆，潮落浩歌归去”，随潮出没，放声高歌，从容自在。③淡泊名利：“我自是无名渔父”，不愿与严光相比，连隐士的名声也不要。",
      },
      {
        ask: "词的上阕是怎样写渔父的生活环境的？请简要分析。",
        model:
          "①以数量词和意象勾勒画面：“一竿风月，一蓑烟雨”，用“一竿”“一蓑”写出渔父的简朴，用“风月”“烟雨”写出江上的清幽，有诗情画意。②以地点点题：“家在钓台西住”，钓台是严光隐居垂钓之处，暗示渔父的隐逸，也为结尾作铺垫。",
      },
    ],
  },
  {
    title: "入若耶溪",
    author: "〔南朝梁〕王籍",
    body: "艅艎何泛泛，空水共悠悠。\n阴霞生远岫，阳景逐回流。\n蝉噪林逾静，鸟鸣山更幽。\n此地动归念，长年悲倦游。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写大船在溪上轻缓漂行，天空与溪水一样悠远，写出泛舟若耶溪时的悠闲开阔。",
        wrong: [
          "首联写船在溪中颠簸摇晃，水流湍急，表现出行船的惊险和诗人的恐惧。",
          "颔联写乌云笼罩远山，太阳被遮住，暗示诗人前途渺茫，内心苦闷。",
          "颈联写蝉鸣鸟叫吵闹不休，使诗人心烦意乱，于是决定离开若耶溪。",
        ],
        ground: "艅艎何泛泛，空水共悠悠。",
        reasons: [
          t("Reversed: drifting gently, not tossing.", "意思说反：“泛泛”是轻缓漂浮，“悠悠”是悠远，写的是平稳悠闲，不是颠簸惊险。"),
          t(
            "Misreads: clouds on far hills and sunlight on the water, bright not dark.",
            "理解说错：“阴霞生远岫，阳景逐回流”写远山云霞和水上日影交映，是明丽的景色，没有乌云遮日。",
          ),
          t("Reversed: the sounds deepen the quiet he loves.", "理解说反：蝉噪鸟鸣反衬出林更静、山更幽，诗人喜爱这里，并非嫌吵。"),
        ],
        check: t(
          "Check by the doubled words: floating and far-reaching, both slow; a rushing stream could not share the sky's calm reach.",
          "用“泛泛”“悠悠”再对：“泛泛”是漂浮的样子，“悠悠”是悠远的样子，两组叠词都舒缓；若水流湍急，诗人就写不出天空和溪水“共悠悠”的开阔。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人被若耶溪的幽美景色打动，生出归隐之念，又为多年在外宦游感到厌倦和悲伤。",
        wrong: [
          "诗人游历若耶溪，乐而忘返，决心终身留在此地，再也不回故乡。",
          "诗人因若耶溪景色平淡无奇而失望，后悔此行，表达了对旅途的厌烦。",
          "诗人借若耶溪美景抒发建功立业的壮志，渴望早日入朝为官。",
        ],
        ground: "此地动归念，长年悲倦游。",
        reasons: [
          t("Reversed: he thinks of going home.", "意思说反：“动归念”是动了回家的念头，诗人想的是回去，不是终身留下。"),
          t(
            "Reversed: he is moved by the scene; he is tired of years away.",
            "情感说反：诗人写溪上开阔、山林幽静，是被美景打动；“倦游”倦的是多年宦游，不是这次出游。",
          ),
          t("Reversed: weary of office, not seeking it.", "情感说反：“悲倦游”是厌倦在外为官奔波，想要归去，不是渴望入朝。"),
        ],
        check: t(
          "Check by the last couplet: the wish to go home, weariness of office far away, and “many years”; the scenery stirs a long-gathered fatigue.",
          "用尾联的两个词再对：“归念”是想回去，“倦游”是厌倦在外宦游，“长年”说明在外已久，正是若耶溪的美景触动了久积的倦意。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "“蝉噪林逾静，鸟鸣山更幽”以动衬静，用蝉声、鸟声反衬山林的幽静，意境深远。",
        wrong: [
          "“蝉噪林逾静，鸟鸣山更幽”运用对比，写出山林由安静变得喧闹的过程。",
          "“蝉噪林逾静，鸟鸣山更幽”运用拟人，写蝉和鸟像人一样争吵不休。",
          "“蝉噪林逾静，鸟鸣山更幽”以乐景写哀情，写出了诗人内心的焦躁不安。",
        ],
        ground: "蝉噪林逾静，鸟鸣山更幽。",
        reasons: [
          t(
            "Wrong device and sense: sound sets off silence; it grows quieter.",
            "手法和意思都错：蝉噪鸟鸣是用声音反衬寂静，“逾静”“更幽”说的是更静了，不是变得喧闹。",
          ),
          t("Wrong device: no personification, no quarrel.", "手法说错：诗只写蝉在噪、鸟在鸣，没有把它们写成人，也没有争吵。"),
          t("Wrong device and feeling: quiet delight, not unrest.", "手法和情感都错：这两句以动衬静，写幽静的乐趣，诗人并不焦躁。"),
        ],
        check: t(
          "Check by experience: total silence goes unnoticed; cicadas and birds make the stillness felt, hence “quieter still”.",
          "用常理再对：林中若真的一片死寂，人反而不觉得“静”；正因为有蝉噪、鸟鸣，四周的静才被衬托出来，所以说“逾静”“更幽”。",
        ),
      },
      {
        ask: "下列对这首诗结构和写景的分析，正确的一项是",
        right: "前三联写泛舟所见所闻，尾联由景生情，转入思归与倦游，情景相生，层次清楚。",
        wrong: [
          "首联直抒胸臆，点明思归之情，后三联一一写景，先情后景，结构独特。",
          "颔联写溪上狂风骤雨、浊浪翻滚，以险景衬托出诗人旅途的艰辛。",
          "全诗只写景物，不写感受，诗人的情感完全隐藏在景物之中。",
        ],
        ground: "此地动归念",
        reasons: [
          t("Reversed: scene first, feeling at the end.", "结构说反：首联写泛舟所见，思归在尾联，是先景后情。"),
          t("The reverse: clouds and sunlight, no storm.", "与原文相反：颔联写云霞生于远山、日影追逐回流，景色明丽，没有狂风骤雨。"),
          t("Not so: the last couplet states feeling.", "与原文不符：尾联“动归念”“悲倦游”是直接抒情，并非只写景物。"),
        ],
        check: t(
          "Check by each couplet: boat and water, haze and sunlight, cicadas and birds are scenes; only the last couplet brings thoughts of home and weariness.",
          "用各联的内容再对：首联写船与水，颔联写霞与日影，颈联写蝉与鸟，都是景；到尾联才出现“归念”“倦游”，情在最后，由景生情。",
        ),
      },
    ],
    answers: [
      {
        ask: "“蝉噪林逾静，鸟鸣山更幽”历来为人称道，请简要赏析。",
        model:
          "①以动衬静：蝉噪、鸟鸣是声响，却越发显出山林的幽静，因为只有极静之处，蝉声鸟声才格外分明。②对仗工整：“蝉噪”对“鸟鸣”，“林逾静”对“山更幽”，音韵和谐。③营造出幽深宁静的意境，为尾联生出归隐之念作了铺垫。",
      },
      {
        ask: "诗的尾联表达了诗人怎样的情感？与前文有什么关系？请简要分析。",
        model:
          "①情感：“此地动归念”写若耶溪的幽美景色使诗人生出归隐之念；“长年悲倦游”写多年在外宦游漂泊的厌倦和悲伤。②关系：前三联写溪上开阔悠远、山林幽静的景色，尾联由景生情，因景色之美而触动归思，情景相生，收束全诗。",
      },
    ],
  },
  {
    title: "淮上喜会梁川故人",
    author: "〔唐〕韦应物",
    body: "江汉曾为客，相逢每醉还。\n浮云一别后，流水十年间。\n欢笑情如旧，萧疏鬓已斑。\n何因不归去？淮上有秋山。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联回忆当年两人同在江汉作客，每次相逢都尽醉而归，写出往日交情的深厚。",
        wrong: [
          "首联写诗人和友人如今在江汉重逢，两人天天饮酒，醉了才回家。",
          "颔联写两人分别后一直书信不断，像浮云流水一样来往频繁。",
          "尾联写诗人急于离开淮上，回到秋山中的故乡去。",
        ],
        ground: "江汉曾为客，相逢每醉还。",
        reasons: [
          t(
            "Wrong time: 曾 marks the past; the meeting now is on the Huai, as the title says.",
            "时间弄错：“曾”说明这是往事；如今重逢是在淮上，题目已经点明，不在江汉。",
          ),
          t(
            "Misreads the figure: cloud and stream stand for parting and the passing of ten years, not for letters.",
            "误解比喻：“浮云”比喻分别后漂泊不定，“流水”比喻十年光阴流逝，并没有说书信来往。",
          ),
          t(
            "Reversed: he asks himself why he does not go, and answers that the autumn hills of the Huai keep him.",
            "意思说反：“何因不归去”是自问为什么不回去，答案是“淮上有秋山”，是秋山把他留在了淮上，不是急着离开。",
          ),
        ],
        check: t(
          "Check by the second couplet: “after we parted like clouds” comes next, so the drinking in Jiang-Han was before the parting, ten years ago.",
          "用颔联再对：紧接着说“浮云一别后，流水十年间”，可见江汉相逢、每醉而还是十年前分别以前的事。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "重逢时欢笑如旧，却见彼此鬓发稀疏斑白，喜悦中夹杂着岁月流逝的感伤。",
        wrong: [
          "全诗只写重逢的欢乐，没有一点伤感，表现了诗人豁达乐观的性格。",
          "诗人见友人老了，心中暗暗嫌弃，觉得两人的情谊已大不如前。",
          "诗人怨恨友人十年不来看望自己，重逢时只是勉强欢笑。",
        ],
        ground: "欢笑情如旧，萧疏鬓已斑。",
        reasons: [
          t(
            "Half the feeling: the grey temples add a note of sorrow to the joy.",
            "以偏概全：“萧疏鬓已斑”写两人都老了，喜中有悲，不是只有欢乐。",
          ),
          t("Reversed: 情如旧 says the friendship is unchanged.", "情感说反：“情如旧”明说情谊和从前一样，没有嫌弃。"),
          t(
            "Invented: no blame for the ten years apart; the laughter is real.",
            "无中生有：诗中没有责怪友人不来看望；“欢笑”写的是真心的喜悦，不是勉强。",
          ),
        ],
        check: t(
          "Check by the title: 喜会 names the joy; the third couplet sets the unchanged friendship against changed faces, so joy and sorrow sit together.",
          "用题目再对：题为“喜会”，喜是主调；颈联又把“情如旧”和“鬓已斑”放在一起，不变的是感情，变了的是容颜，所以喜中带悲。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "颔联以“浮云”“流水”入对，一写别后漂泊，一写光阴流逝，十年聚散尽在其中。",
        wrong: [
          "颔联写淮上的实景：天上有浮云，地上有流水，衬托重逢时的好天气。",
          "颈联运用夸张，极写两人欢笑的声音之大，表现重逢的狂喜。",
          "尾联运用典故，借古人隐居秋山的故事，表明诗人决心辞官归隐。",
        ],
        ground: "浮云一别后，流水十年间。",
        reasons: [
          t(
            "Takes the figure as scene: cloud and stream stand for parting and time.",
            "把比喻当成实景：“浮云”“流水”是比喻，写的是别后的漂泊和十年时光，不是重逢时的天气。",
          ),
          t("No exaggeration: the couplet sets laughter against grey hair.", "手法说错：颈联把“欢笑”和“鬓已斑”对照着写，没有夸张笑声。"),
          t(
            "No allusion: the autumn hills are the hills of the Huai before him.",
            "无中生有：“淮上有秋山”写的是眼前淮上的秋山，没有用典，也没有说辞官归隐。",
          ),
        ],
        check: t(
          "Check by 一别后 and 十年间: the couplet measures the parting and the years, which only figures could do in ten words.",
          "用“一别后”“十年间”再对：这一联说的是分别和时间，十个字里写尽十年聚散，靠的正是浮云、流水两个比喻。",
        ),
      },
      {
        ask: "下列对这首诗结构的分析，正确的一项是",
        right: "诗由往日相聚写到别后十年，再写今日重逢，最后以问答作结，层次清楚。",
        wrong: [
          "诗先写今日重逢，再追忆往事，最后写分别后的思念，用的是倒叙。",
          "全诗四联都写淮上秋景，借景抒情，没有叙事。",
          "尾联的问句表示诗人对友人的责问，使全诗由喜转怒。",
        ],
        ground: "何因不归去？淮上有秋山。",
        reasons: [
          t(
            "Wrong order: the poem runs past, ten years apart, now, then the question.",
            "顺序说错：诗从“曾为客”的往事写起，经过“十年间”，再到眼前“欢笑”，是顺叙，不是倒叙。",
          ),
          t(
            "Only the last line has scenery; the rest tells and feels.",
            "以偏概全：只有末句写到秋山，前面三联写往事、离别和重逢，有叙事也有抒情。",
          ),
          t(
            "Misreads: he asks and answers himself; there is no anger.",
            "曲解内容：尾联是诗人自问自答，说自己为什么留在淮上，不是责问友人，也没有发怒。",
          ),
        ],
        check: t(
          "Check by the time words: 曾, 一别后, 十年间 and the present laughter follow in order, and the last couplet turns to why he stays.",
          "用表示时间的词再对：“曾”“一别后”“十年间”再到眼前的“欢笑”，时间一路往后走；尾联转向自己为何不归，自然收束。",
        ),
      },
    ],
    answers: [
      {
        ask: "颈联“欢笑情如旧，萧疏鬓已斑”在写法上有什么特点？请简要分析。",
        model:
          "①对比：“情如旧”写感情不变，“鬓已斑”写容颜已老，一不变一变，形成对照。②乐中含悲：重逢的欢笑中夹着岁月流逝、人已衰老的感慨，喜和悲交织在一起，情感更加真切深沉。",
      },
      {
        ask: "尾联“何因不归去？淮上有秋山”表达了怎样的思想感情？请简要分析。",
        model:
          "①自问自答：问自己为什么不回去，答是淮上有秋山，诗人以爱秋山为理由留在淮上。②含蓄地表现出诗人对淮上山水的喜爱和淡泊闲适的心境，也流露出宦游在外、漂泊难归的无奈。",
      },
    ],
  },
  {
    title: "喜外弟卢纶见宿",
    author: "〔唐〕司空曙",
    body: "静夜四无邻，荒居旧业贫。\n雨中黄叶树，灯下白头人。\n以我独沉久，愧君相见频。\n平生自有分，况是蔡家亲。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写夜深人静、四周没有邻居，居处荒凉，家业贫寒，交代了诗人孤寂困窘的处境。",
        wrong: [
          "首联写诗人有意搬到没有邻居的地方，享受清静，生活过得悠闲自在。",
          "颈联写诗人长期沉沦，对表弟频频来访感到厌烦，觉得惭愧是因为不想见他。",
          "尾联写诗人和表弟本来没有什么情分，只是碍于亲戚关系才勉强留他住下。",
        ],
        ground: "静夜四无邻，荒居旧业贫。",
        reasons: [
          t("Reversed: 荒 and 贫 name want, not chosen ease.", "情感说反：“荒居”“旧业贫”写的是居处荒凉、家境贫寒，不是悠闲自在。"),
          t(
            "Misreads 愧: he is ashamed that his cousin keeps coming to one so low, not tired of him.",
            "误解词义：“愧”是惭愧自己沉沦已久，却劳表弟频频来看，是感激，不是厌烦。",
          ),
          t(
            "Reversed: 自有分 says they were close anyway, and kinship adds to it.",
            "意思说反：“平生自有分”说两人平时就有情分，“况是蔡家亲”是说何况还是亲戚，情上加亲，并非勉强。",
          ),
        ],
        check: t(
          "Check by the title: 喜 names joy at the visit, which only makes sense if his life was lonely and poor before it.",
          "用题目再对：题为“喜外弟卢纶见宿”，正因为平日荒居无邻、贫寒孤寂，表弟来住才格外可喜。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人悲叹自己年老失意，又因表弟来访而欣喜、感激，悲与喜交织在一起。",
        wrong: [
          "全诗充满喜悦，诗人早已忘记了自己的贫困和衰老。",
          "诗人借表弟来访，抒发对官场黑暗的愤怒和批判。",
          "诗人因为表弟来访打扰了自己的清静而感到不满。",
        ],
        ground: "以我独沉久，愧君相见频。",
        reasons: [
          t(
            "Half the feeling: the yellow leaves and white head keep the sorrow in.",
            "以偏概全：“黄叶树”“白头人”“独沉久”都写悲凉，喜中有悲，并没有忘记贫老。",
          ),
          t("Invented: no word of court or anger; 沉 is his own lot.", "无中生有：诗中只说自己“独沉久”，没有写官场，也没有愤怒批判。"),
          t("Reversed: the title says 喜.", "情感说反：题目明说“喜”，诗中又说“愧君相见频”，是感激，不是不满。"),
        ],
        check: t(
          "Check by the halves: the first two couplets are lonely and old, the last two are thanks and kinship; the poem turns from grief to joy.",
          "用前后两半再对：前两联写荒居、黄叶、白头，是悲；后两联写愧、写情分和亲戚，是喜，全诗由悲转喜而悲意仍在。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对颔联“雨中黄叶树，灯下白头人”的分析，正确的一项是",
        right: "颔联全用名词组合，以雨中飘零的黄叶树比照灯下的白头人，景中寓情，写出衰老凄凉。",
        wrong: [
          "颔联用拟人手法，写黄叶树像人一样在雨中哭泣，抒发诗人的悲伤。",
          "颔联用夸张手法，极写雨大灯亮，渲染热闹欢快的气氛。",
          "颔联只写屋外的秋景，和屋里的人没有关系，起过渡作用。",
        ],
        ground: "雨中黄叶树，灯下白头人。",
        reasons: [
          t("No personification: the tree does not weep in the line.", "手法说错：诗句没有让黄叶树像人一样哭泣，是以树比人，不是拟人。"),
          t(
            "Wrong device and mood: rain and a lamp at night are bleak, not festive.",
            "手法和气氛都错：雨夜孤灯，气氛凄清，没有夸张，更不热闹。",
          ),
          t(
            "Misses the link: the leaves falling in rain mirror the old man under the lamp.",
            "理解错误：上句的黄叶树和下句的白头人一外一内、互相映衬，树的凋零正是人的衰老，二者关系紧密。",
          ),
        ],
        check: t(
          "Check by the parallel: tree with man, rain with lamp, yellow with white; each pair sets the outer scene against the person.",
          "用对仗再对：“雨中”对“灯下”，“黄叶”对“白头”，“树”对“人”，一句写景一句写人，两两相映，景和人合成一体。",
        ),
      },
      {
        ask: "下列对尾联“平生自有分，况是蔡家亲”的分析，正确的一项是",
        right: "尾联用“况是”递进一层，由平日情分说到亲戚关系，表达对表弟情谊的珍视。",
        wrong: [
          "尾联是转折，说明两人虽是亲戚，却没有什么情分。",
          "尾联写诗人请表弟帮自己求官，语气恳切。",
          "尾联是诗人对表弟的批评，提醒他不要忘了亲戚的情分。",
        ],
        ground: "平生自有分，况是蔡家亲。",
        reasons: [
          t("Wrong relation: 况是 adds, it does not turn.", "关系说错：“况是”是“何况是”，表示更进一层，不是转折。"),
          t("Invented: no request for office.", "无中生有：诗中没有求官的话。"),
          t("Reversed: the couplet cherishes, it does not chide.", "情感说反：尾联是珍惜情谊，不是批评提醒。"),
        ],
        check: t(
          "Check by the second half: after thanking him for frequent visits, the poet gives the reason they are natural, friendship and then kinship.",
          "用颈联再对：上一联感激表弟“相见频”，尾联接着说明原因：平时就有情分，何况还是亲戚，层层推进，情意更深。",
        ),
      },
    ],
    answers: [
      {
        ask: "颔联“雨中黄叶树，灯下白头人”历来为人称道，请简要赏析。",
        model:
          "①以景衬人：雨中飘零的黄叶树和灯下的白发老人互相映衬，树的凋零象征人的衰老。②名词组合，不用动词，画面简洁而意蕴丰富。③渲染出秋夜凄清的气氛，表现了诗人年老失意的孤独悲凉，也为下文表弟来访的“喜”作了铺垫。",
      },
      {
        ask: "题目中的“喜”字在诗中是怎样体现的？请结合诗句简要分析。",
        model:
          "①以悲衬喜：前两联写荒居无邻、家贫人老，越写孤寂，越显出表弟来访的可喜。②直接写喜：“愧君相见频”写对表弟常来探望的感激；“平生自有分，况是蔡家亲”写两人情分深厚，又是亲戚，欣慰之情溢于言表。",
      },
    ],
  },
  {
    title: "晚晴",
    author: "〔唐〕李商隐",
    body: "深居俯夹城，春去夏犹清。\n天意怜幽草，人间重晚晴。\n并添高阁迥，微注小窗明。\n越鸟巢干后，归飞体更轻。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写诗人住在幽僻的高处，俯视夹城，春天已过，初夏的天气仍然清和。",
        wrong: [
          "首联写诗人住在热闹的城中，春去夏来，天气炎热难耐。",
          "颈联写傍晚雨后天色转暗，高阁和小窗都看不清了。",
          "尾联写越地的鸟巢被雨淋湿，鸟儿只好飞走，另找住处。",
        ],
        ground: "深居俯夹城，春去夏犹清。",
        reasons: [
          t("Reversed: 深居 is secluded and 清 is mild.", "意思说反：“深居”是住处幽僻，“夏犹清”是初夏仍然清和，不是热闹炎热。"),
          t(
            "Reversed: the late sun adds distance to the tower and light to the window.",
            "意思说反：“并添高阁迥，微注小窗明”写晚晴的阳光使高阁望得更远、小窗更加明亮，不是变暗。",
          ),
          t(
            "Reversed: the nests are dry now, and the birds fly home lighter.",
            "意思说反：“巢干后”是雨后鸟巢已经晒干，鸟儿“归飞”而且身体更轻快，不是飞走另找住处。",
          ),
        ],
        check: t(
          "Check by the title: 晚晴 is clearing at dusk; the whole poem is the brightness after rain, not gloom.",
          "用题目再对：“晚晴”是傍晚雨后放晴，全诗写的都是晴光带来的清新明亮，没有一处写阴暗。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人借晚晴之景，寄托了对境遇好转的欣慰，以及身处困境仍珍视美好的心情。",
        wrong: [
          "诗人借晚晴抒发人生将尽的悲哀，全诗情调低沉。",
          "诗人因天晴可以外出游玩而高兴，没有其他寄托。",
          "诗人借鸟儿归巢，表达对家乡的强烈思念和归隐的决心。",
        ],
        ground: "天意怜幽草，人间重晚晴。",
        reasons: [
          t(
            "Wrong mood: 重晚晴 values the late light; the poem is bright.",
            "情感说错：“人间重晚晴”是珍重晚来的晴光，诗的调子清新欣慰，不是悲哀低沉。",
          ),
          t(
            "Too shallow: the cherished grass and the valued late light carry his own lot.",
            "理解过浅：“天意怜幽草”说上天怜惜幽僻处的小草，诗人以幽草自比，有所寄托，不只是游玩的高兴。",
          ),
          t(
            "Reads too much: the birds return to dried nests; nothing says homesickness or retreat.",
            "过度解读：鸟儿回到晒干的巢里，写的是轻快，诗中没有思乡和归隐的意思。",
          ),
        ],
        check: t(
          "Check by the lightness of the last line: 体更轻 carries the relief of one who feels his load lifted.",
          "用末句再对：“归飞体更轻”写鸟儿身轻，也写出诗人心情的轻松，和“怜幽草”“重晚晴”的欣慰一致。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "颔联托物寄意，以“幽草”自比，以“晚晴”喻困境后的转机，景中含理。",
        wrong: [
          "颔联直接议论天意和人间，与写景无关，是全诗的游离之笔。",
          "颔联运用夸张，写幽草长得极为茂盛，表现夏天的生机。",
          "颔联运用典故，借古人爱草的故事，表达诗人隐居的志趣。",
        ],
        ground: "天意怜幽草，人间重晚晴。",
        reasons: [
          t(
            "Misses the link: the couplet grows out of the scene of grass and late sun.",
            "理解错误：颔联由眼前的幽草和晚晴生发而来，是景中含理，不是和写景无关。",
          ),
          t("No exaggeration: the grass is cherished, not made huge.", "手法说错：诗句写上天怜惜幽草，没有夸张草长得茂盛。"),
          t("No allusion: the grass and light are before him.", "无中生有：幽草和晚晴都是眼前景物，没有用典，也没有写隐居。"),
        ],
        check: t(
          "Check by the first couplet: he lives secluded, like the grass in a hidden place, so 幽草 fits himself.",
          "用首联再对：诗人“深居”幽僻之处，正像长在背阴地方的幽草，可见“怜幽草”有自比之意。",
        ),
      },
      {
        ask: "下列对颈联和尾联写法的分析，正确的一项是",
        right: "颈联写晚晴的光照及于高阁小窗，尾联借归鸟身轻写出晴后的轻快，以景作结。",
        wrong: [
          "颈联和尾联都直接抒情，诗人反复说自己心情愉快。",
          "尾联用拟人手法，写越鸟像人一样筑巢，表现它的勤劳。",
          "颈联写高阁小窗，用对比表现诗人的房屋破旧不堪。",
        ],
        ground: "越鸟巢干后，归飞体更轻。",
        reasons: [
          t("No direct statement: both couplets show scene.", "表达方式说错：颈联和尾联都是写景，诗人没有直接说自己愉快。"),
          t(
            "Misreads: the birds return to nests, they are not building.",
            "曲解内容：尾联写鸟儿回到晒干的巢里，没有写筑巢，也说不上勤劳。",
          ),
          t(
            "Invented: tower and window are made brighter, not shabby.",
            "无中生有：颈联写晚晴使高阁望远、小窗明亮，没有写房屋破旧，也没有对比。",
          ),
        ],
        check: t(
          "Check by the verbs: 添 and 注 bring the light in, 更轻 makes the birds lighter; both couplets show the clearing's effect.",
          "用动词再对：“添”“注”写晴光的照临，“更轻”写鸟儿的轻快，两联都在写晚晴带来的变化，以景物收束全诗。",
        ),
      },
    ],
    answers: [
      {
        ask: "颔联“天意怜幽草，人间重晚晴”蕴含着怎样的情感和道理？请简要分析。",
        model:
          "①诗人以长在幽僻处的小草自比，“天意怜幽草”写出得到怜惜的欣慰。②“晚晴”比喻困境之后的转机，“人间重晚晴”表达对迟来美好的珍惜。③寄寓了一个道理：身处逆境也不必消沉，美好的东西即使来得晚，也值得珍重。",
      },
      {
        ask: "尾联“越鸟巢干后，归飞体更轻”有什么作用？请简要分析。",
        model:
          "①写景：雨后放晴，鸟巢晒干，鸟儿轻快地飞回，照应题目“晚晴”。②抒情：借鸟儿身轻写出诗人心情的轻松欣慰，托物寄意。③以景结情，含蓄有味，使全诗在轻快的画面中收束。",
      },
    ],
  },
  {
    title: "汉江临泛",
    author: "〔唐〕王维",
    body: "楚塞三湘接，荆门九派通。\n江流天地外，山色有无中。\n郡邑浮前浦，波澜动远空。\n襄阳好风日，留醉与山翁。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联从大处落笔，写汉江南接三湘、西通荆门九派，勾画出江水流经的辽阔地域。",
        wrong: [
          "首联写诗人从三湘出发，经过荆门，一路行船到了九条江汇合的地方。",
          "颔联写江水流到了天地之外，山色全被云雾遮住，什么也看不见。",
          "颈联写前方的城镇被洪水淹没，波浪冲上了天空，形势十分危急。",
        ],
        ground: "楚塞三湘接，荆门九派通。",
        reasons: [
          t(
            "Takes the frame for a journey: the couplet maps where the river reaches, not his route.",
            "理解错误：首联是概写汉江所连通的地域，“接”“通”写的是地理形势，不是诗人的行程。",
          ),
          t(
            "Too literal: 有无中 is hills half seen, half lost in haze, not all hidden.",
            "理解过实：“山色有无中”写远山若隐若现、似有似无，不是全被遮住；“天地外”写江流浩渺，极言其远。",
          ),
          t(
            "Too literal: towns seem to float on the water as the boat rocks; there is no flood.",
            "理解过实：“郡邑浮前浦”是在船上看，前方城郭好像浮在水面；“波澜动远空”写水波荡漾，远空也像在晃动，没有洪水。",
          ),
        ],
        check: t(
          "Check by the title: 临泛 is boating on the Han; the couplets go from the map, to the far view, to what is seen from the boat.",
          "用题目再对：“汉江临泛”是在汉江上泛舟眺望；首联写地域，颔联写远景，颈联写船上所见，都是泛舟的观感。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人陶醉于汉江山水的壮阔秀美，尾联愿留在襄阳与山翁同醉，流露出闲适愉悦之情。",
        wrong: [
          "诗人面对浩荡江水，想到人生短暂，产生了深深的悲哀。",
          "诗人急于离开襄阳，因为这里的风景单调，令人厌倦。",
          "诗人借山翁醉酒，讽刺当地官员只知享乐、不理政事。",
        ],
        ground: "襄阳好风日，留醉与山翁。",
        reasons: [
          t("Invented: no thought of life's shortness.", "无中生有：诗中只写山水之美和留醉之意，没有人生短暂的悲哀。"),
          t("Reversed: he wants to stay and drink.", "意思说反：“好风日”“留醉”说明诗人喜爱襄阳，愿意留下，不是急于离开。"),
          t(
            "Reads too much: he wishes to drink with the old man; there is no satire.",
            "过度解读：“留醉与山翁”是愿与山翁同醉，表达的是喜爱和闲适，没有讽刺之意。",
          ),
        ],
        check: t(
          "Check by 好风日: the poet praises the weather and scenery of Xiangyang directly, then says he would stay.",
          "用“好风日”再对：诗人直接赞美襄阳风光好，随后说要留在这里同醉，喜爱之情十分明显。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对颔联“江流天地外，山色有无中”的分析，正确的一项是",
        right: "颔联如淡墨山水画，江流渺远直到天边，山色隐约若有若无，意境开阔而空灵。",
        wrong: [
          "颔联以工笔细描江边的一草一木，色彩浓艳。",
          "颔联用拟人手法，写江水主动流向天外，山色有意躲藏。",
          "颔联写近景，突出江水的湍急和山崖的陡峭。",
        ],
        ground: "江流天地外，山色有无中。",
        reasons: [
          t(
            "Wrong manner: broad washes, not fine detail.",
            "手法说错：颔联是大笔写意，写江、写山都是远望的整体印象，不是工笔细描，也不浓艳。",
          ),
          t(
            "No personification: the river and hills do not act as people.",
            "手法说错：诗句写江远山淡的样子，没有让江水和山色像人一样行动。",
          ),
          t("Wrong distance: it is the far view.", "远近弄错：“天地外”“有无中”写的都是远景，突出的是渺远朦胧，不是湍急陡峭。"),
        ],
        check: t(
          "Check by 天地外 and 有无中: both reach to the edge of sight, where shapes fade; that is a far, pale scene.",
          "用“天地外”“有无中”再对：江流到了视线的尽头，山色在有和无之间，都是远望中渐渐淡去的景象，像一幅淡墨画。",
        ),
      },
      {
        ask: "下列对颈联“郡邑浮前浦，波澜动远空”的分析，正确的一项是",
        right: "颈联以动写静，写船中人看到城郭浮动、远空摇荡，从感觉上写出水势的浩大。",
        wrong: [
          "颈联写诗人站在岸上，看见城郭和天空静止不动。",
          "颈联用对比手法，表现城中热闹和江上冷清。",
          "颈联写真实的地震景象，城郭摇晃，天空震动。",
        ],
        ground: "郡邑浮前浦，波澜动远空。",
        reasons: [
          t(
            "Wrong place: he is in the boat, and things seem to move.",
            "立足点弄错：诗人在船上，所以觉得城郭“浮”、远空“动”，不是站在岸上看到静止的景物。",
          ),
          t("No contrast of busy and quiet.", "无中生有：颈联没有写城中热闹，也没有冷热对比。"),
          t("Too literal: it is the rocking of the boat and waves.", "理解过实：城郭浮动、远空摇荡是船随波起伏造成的错觉，不是地震。"),
        ],
        check: t(
          "Check by 波澜: the waves are the cause; towns and sky are still, and only seem to move as the water heaves.",
          "用“波澜”再对：动的是江上的波澜，城郭和天空本来不动；写它们“浮”“动”，正是借错觉写出水势浩大。",
        ),
      },
    ],
    answers: [
      {
        ask: "这首诗是怎样描绘汉江景色的？请简要分析。",
        model:
          "①由大到小、由远及近：首联概写汉江连接三湘、荆门的辽阔地域，颔联写远望江流天外、山色有无，颈联写船中所见城郭浮动、远空摇荡。②虚实结合：“有无中”“浮”“动”写出朦胧和动感。③画面开阔空灵，像一幅淡墨山水画，表现了汉江的浩渺壮美。",
      },
      {
        ask: "尾联“襄阳好风日，留醉与山翁”在全诗中有什么作用？请简要分析。",
        model:
          "①由景转情，直接赞美襄阳风光美好，总括前文写景。②“留醉与山翁”表达愿意留下与山翁同醉的心愿，抒发了诗人对汉江山水的喜爱和闲适愉悦之情。③使全诗在洒脱的情调中收束，余味悠长。",
      },
    ],
  },
  {
    title: "与诸子登岘山",
    author: "〔唐〕孟浩然",
    body: "人事有代谢，往来成古今。\n江山留胜迹，我辈复登临。\n水落鱼梁浅，天寒梦泽深。\n羊公碑尚在，读罢泪沾襟。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联从人事更替、古今往来说起，起笔就带着对历史和人生的感慨。",
        wrong: [
          "首联写诗人和朋友们来来往往，经常一起游山玩水。",
          "颔联写古人留下的名胜已经全部毁坏，诗人登山只看到一片荒凉。",
          "颈联写春天水涨，鱼梁被淹没，梦泽一片葱绿。",
        ],
        ground: "人事有代谢，往来成古今。",
        reasons: [
          t(
            "Too literal: 代谢 and 往来 are the passing of generations, not visits.",
            "理解过浅：“代谢”是新旧更替，“往来成古今”是一代代人来了又去，成为古今，说的是历史变迁，不是朋友往来。",
          ),
          t("Reversed: 留胜迹 says the sites remain.", "意思说反：“江山留胜迹”说江山留下了名胜古迹，并没有毁坏。"),
          t(
            "Wrong season: 水落 and 天寒 are winter; the water is low.",
            "季节弄错：“水落”“天寒”写的是冬天水位下降、天气寒冷，鱼梁露出、水变浅，不是春天水涨。",
          ),
        ],
        check: t(
          "Check by the stele: the poem ends at the stele of Lord Yang, a man long dead, which turns the opening's general thought into a single case.",
          "用尾联再对：诗以读羊公碑落泪作结，羊公早已不在，碑却还在，正是首联“人事有代谢”的具体写照。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人登临怀古，想到羊公的功业留名，又感伤自己功业无成，因而读碑落泪。",
        wrong: [
          "诗人登山时因天气寒冷、身体不适而落泪。",
          "诗人和朋友们登山游乐，全诗充满欢快的气氛。",
          "诗人读碑后对羊公的事迹十分不满，愤而流泪。",
        ],
        ground: "羊公碑尚在，读罢泪沾襟。",
        reasons: [
          t(
            "Too literal: the tears come from the stele, not from cold.",
            "理解过实：落泪是“读罢”羊公碑之后，因感慨而落泪，不是因为天冷身体不适。",
          ),
          t("Reversed: cold, low water and tears are not gay.", "情感说反：天寒水落的景色和“泪沾襟”都是悲凉的，并不欢快。"),
          t("Reversed: the tears are of admiration and self-pity.", "情感说反：读碑落泪是敬仰羊公、感伤自己，不是不满。"),
        ],
        check: t(
          "Check by 尚在: the stele still stands after centuries, against 代谢 that carries all men off; one who has done nothing grieves at it.",
          "用“尚在”再对：人事更替，羊公早已逝去，碑却还在，说明有功业的人才能留名；诗人想到自己，不禁落泪。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗结构的分析，正确的一项是",
        right: "首联发议论，颔联写登临，颈联写所见，尾联写读碑落泪，由理入景，由景入情。",
        wrong: [
          "全诗先写景，最后一联才点明登山的时间和同伴。",
          "首联和尾联都写景，中间两联议论，结构对称。",
          "全诗按游览的路线移步换景，没有抒发感情。",
        ],
        ground: "江山留胜迹，我辈复登临。",
        reasons: [
          t(
            "Wrong order: it opens with a thought, not a scene.",
            "顺序说错：诗以“人事有代谢”的议论开头，不是先写景；同伴“诸子”在题目中已经点明。",
          ),
          t(
            "Wrong parts: the first couplet argues and the last weeps.",
            "说法错误：首联是议论，尾联是抒情，颈联才是写景，不是首尾写景、中间议论。",
          ),
          t("Misses the feeling: the poem ends in tears.", "以偏概全：诗中写景只有颈联，尾联“泪沾襟”是强烈的抒情。"),
        ],
        check: t(
          "Check by the opening words of each couplet: a thought, then 我辈复登临, then the scene, then the stele: argument, ascent, view, feeling.",
          "按各联内容再对：首联讲古今代谢的道理，颔联点明登临，颈联写所见冬景，尾联读碑落泪，层次分明。",
        ),
      },
      {
        ask: "下列对颈联“水落鱼梁浅，天寒梦泽深”的分析，正确的一项是",
        right: "颈联写登高所见的冬日景象，水落天寒，一片萧瑟，渲染出凄清的气氛，为尾联落泪作铺垫。",
        wrong: [
          "颈联写春江水暖，鱼儿游来游去，充满生机。",
          "颈联运用夸张，写梦泽深不见底，表现诗人的恐惧。",
          "颈联和全诗的情感无关，只是交代登山的路线。",
        ],
        ground: "水落鱼梁浅，天寒梦泽深。",
        reasons: [
          t("Wrong season: 天寒 and 水落 are winter.", "季节和气氛都错：“天寒”“水落”写的是冬景，萧瑟冷落，没有生机勃勃。"),
          t(
            "Wrong device and feeling: 深 is the vast marsh, not fear.",
            "理解错误：“深”写云梦泽广远幽深，是远望的景象，不是夸张，也没有恐惧。",
          ),
          t(
            "Misses the link: the bleak scene sets up the tears.",
            "理解错误：冷落的景色正好烘托怀古伤今的心情，为尾联“泪沾襟”作了铺垫，和情感关系紧密。",
          ),
        ],
        check: t(
          "Check by 复登临: the couplet is what they see from the top, and its cold falls right before the tears.",
          "用上下联再对：颔联说“复登临”，颈联写的就是登高所见；寒冷萧瑟之景紧接着引出读碑落泪，情景相生。",
        ),
      },
    ],
    answers: [
      {
        ask: "首联“人事有代谢，往来成古今”在全诗中有什么作用？请简要分析。",
        model:
          "①以议论起笔，概括人事更替、古今变迁的道理，使全诗带有深沉的历史感。②为下文登临怀古定下基调，引出“江山留胜迹”。③与尾联羊公碑尚在而人已逝相呼应，人事代谢，唯有功业留名，深化了诗人的感慨。",
      },
      {
        ask: "诗人“读罢泪沾襟”的原因有哪些？请结合全诗简要分析。",
        model:
          "①怀古之悲：人事代谢，往来成古今，羊公早已逝去，令人感慨。②敬仰之情：羊公有功业德政，碑至今尚在，让人敬仰。③伤己之情：想到自己年华流逝、功业无成，与羊公对比，更加悲伤。④冬日水落天寒的萧瑟景象也加重了悲凉。",
      },
    ],
  },
  {
    title: "新城道中（其一）",
    author: "〔宋〕苏轼",
    body: "东风知我欲山行，吹断檐间积雨声。\n岭上晴云披絮帽，树头初日挂铜钲。\n野桃含笑竹篱短，溪柳自摇沙水清。\n西崦人家应最乐，煮芹烧笋饷春耕。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写诗人正要进山，东风吹散阴雨，屋檐不再滴水，天气转晴，正合心意。",
        wrong: [
          "首联写东风太大，把屋檐吹坏了，诗人只好冒雨上山。",
          "颔联写山岭上乌云密布，太阳被遮住，天色阴暗。",
          "尾联写西山的人家生活困苦，只能吃芹菜和竹笋度日。",
        ],
        ground: "东风知我欲山行，吹断檐间积雨声。",
        reasons: [
          t(
            "Misreads 吹断: the wind ends the sound of dripping rain.",
            "误解词义：“吹断”是把檐间连日的雨声吹停了，意思是雨止天晴，不是吹坏屋檐。",
          ),
          t("Reversed: 晴云 and 初日 are fair weather.", "意思说反：“晴云”“初日”写的是晴天白云、初升的太阳，不是乌云遮日。"),
          t(
            "Reversed: 应最乐 says they are happiest; the meal is for the spring ploughing.",
            "情感说反：“应最乐”说他们最快乐；“煮芹烧笋饷春耕”是做饭送给春耕的人吃，写的是农家之乐，不是困苦。",
          ),
        ],
        check: t(
          "Check by the second couplet: clear clouds and the morning sun follow at once, so the first couplet is the rain stopping.",
          "用颔联再对：紧接着写“晴云”“初日”，可见首联“吹断积雨声”说的正是雨停天晴。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人雨后山行，所见处处生机，心情轻快愉悦，并对农家的春耕生活生出欣羡之意。",
        wrong: [
          "诗人被贬山中，借山行抒发怀才不遇的苦闷。",
          "诗人因山路难行、天气多变而心烦意乱。",
          "诗人同情农民春耕的辛苦，批评官府不关心百姓。",
        ],
        ground: "西崦人家应最乐，煮芹烧笋饷春耕。",
        reasons: [
          t("Invented: nothing of exile or frustration.", "无中生有：诗中没有写被贬和怀才不遇，景物明快，心情轻松。"),
          t("Reversed: the weather clears just as he wishes.", "情感说反：东风“知我欲山行”，天气正合心意，诗人心情愉快，不是心烦。"),
          t("Reversed: he calls them happiest; no criticism.", "情感说反：诗人说农家“应最乐”，是欣羡，不是同情辛苦，也没有批评官府。"),
        ],
        check: t(
          "Check by 知我: the wind seems to know his wish, which only a man in good spirits would say.",
          "用“知我”再对：诗人觉得东风懂得自己的心意，这样的说法本身就带着欢快；后面野桃含笑、溪柳自摇，也都是愉悦的眼光所见。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗修辞手法的分析，正确的一项是",
        right: "颔联用比喻，把岭上的晴云比作絮帽、初升的太阳比作铜钲，新奇生动。",
        wrong: [
          "颔联用夸张，写太阳像铜钲一样发出巨大的响声。",
          "颈联用对比，写野桃高兴而溪柳悲伤。",
          "首联用借代，以“东风”代指诗人的朋友。",
        ],
        ground: "岭上晴云披絮帽，树头初日挂铜钲。",
        reasons: [
          t(
            "Wrong device: the gong is a likeness of shape and colour, not sound.",
            "手法说错：把初日比作铜钲，是比它圆而金黄的样子，没有写声音，也不是夸张。",
          ),
          t("No contrast: both peach and willow are glad.", "理解错误：野桃“含笑”、溪柳“自摇”，都是欢快的样子，没有一喜一悲的对比。"),
          t(
            "No metonymy: the east wind is the wind, made to understand him.",
            "手法说错：“东风知我”是拟人，写东风像人一样懂得诗人心意，不是借代朋友。",
          ),
        ],
        check: t(
          "Check by 披 and 挂: the cloud is worn like a cotton hat on the ridge, the sun hung like a gong in the trees; both are likenesses.",
          "用“披”“挂”再对：晴云像絮帽一样“披”在山岭上，初日像铜钲一样“挂”在树梢，两句都是比喻。",
        ),
      },
      {
        ask: "下列对颈联“野桃含笑竹篱短，溪柳自摇沙水清”的分析，正确的一项是",
        right: "颈联用拟人，写野桃含笑、溪柳自摇，景物仿佛也为诗人的出游而欢喜，以乐景写乐情。",
        wrong: [
          "颈联以乐景写哀情，用明媚的春光反衬诗人内心的悲伤。",
          "颈联直接抒情，诗人说自己像野桃一样开心。",
          "颈联写的是诗人家中的庭院，竹篱是诗人亲手所编。",
        ],
        ground: "野桃含笑竹篱短，溪柳自摇沙水清。",
        reasons: [
          t(
            "Wrong feeling: the poet is glad, so the bright scene matches.",
            "情感说错：诗人本来就心情愉快，乐景写的是乐情，不是反衬悲伤。",
          ),
          t("No direct statement: the couplet shows scene.", "表达方式说错：颈联写景，诗人没有直接说自己开心。"),
          t(
            "Wrong place: it is on the road to the hills, as the title says.",
            "地点弄错：题目是“新城道中”，颈联写的是路上所见的山野景色，不是家中庭院。",
          ),
        ],
        check: t(
          "Check by 含笑 and 自摇: things of nature are given a person's smile and movement, the same glad eye as 东风知我.",
          "用“含笑”“自摇”再对：野桃会笑、溪柳自己摇摆，都是拟人，和首联“东风知我”一样，写的是诗人愉快眼光中的景物。",
        ),
      },
    ],
    answers: [
      {
        ask: "首联“东风知我欲山行，吹断檐间积雨声”有什么妙处？请简要分析。",
        model:
          "①拟人：说东风懂得诗人想进山游玩，特意吹停了连日的雨，赋予东风人的情意，新奇有趣。②交代了出游的缘由和天气由雨转晴的变化。③流露出诗人出行时轻快喜悦的心情，为全诗定下欢快的基调。",
      },
      {
        ask: "这首诗表达了诗人怎样的思想感情？请结合全诗简要分析。",
        model:
          "①出游的喜悦：东风“知我”、雨止天晴，诗人心情轻快。②对山野春光的喜爱：晴云如帽、初日如钲、野桃含笑、溪柳自摇，处处生机盎然。③对田园生活的欣羡：尾联想象西山人家煮芹烧笋送给春耕的人，认为他们“应最乐”，表达了向往之情。",
      },
    ],
  },
  {
    title: "襄邑道中",
    author: "〔宋〕陈与义",
    body: "飞花两岸照船红，百里榆堤半日风。\n卧看满天云不动，不知云与我俱东。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "前两句写两岸落花纷飞，映得船身都红了，船借顺风，半天就走完百里榆堤。",
        wrong: [
          "第一句写诗人在船上点起红灯，照亮了两岸的落花。",
          "第二句写诗人沿着榆堤步行了半天，走得十分辛苦。",
          "后两句写天上的云一动不动，诗人的船也停在原地。",
        ],
        ground: "飞花两岸照船红，百里榆堤半日风。",
        reasons: [
          t(
            "Misreads: it is the flowers' colour that reddens the boat; there is no lamp.",
            "曲解内容：“照船红”是两岸飞花映得船都红了，诗中没有灯。",
          ),
          t(
            "Wrong way of travel: he is on a boat with the wind behind it.",
            "理解错误：诗人坐船而行，“半日风”写顺风行船，半天就走了百里，并不是步行辛苦。",
          ),
          t(
            "Misreads the turn: the clouds and the boat both move east, at the same speed.",
            "曲解内容：末句说云和“我”一起向东，云看似不动，是因为和船走得一样快，船并没有停下。",
          ),
        ],
        check: t(
          "Check by 百里 and 半日: a hundred li in half a day is fast going, which only a following wind on water gives.",
          "用“百里”“半日”再对：半天走了一百里，行得很快，正是顺风行船；后两句“卧看”也说明诗人躺在船上。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人顺风行船，卧看云天，心情轻松闲适，并在闲中有所发现，充满情趣。",
        wrong: [
          "诗人因旅途漫长、飘泊无依而满怀愁苦。",
          "诗人因落花满地而伤春，感叹美好的时光一去不返。",
          "诗人急于赶路，嫌船走得太慢，焦躁不安。",
        ],
        ground: "卧看满天云不动，不知云与我俱东。",
        reasons: [
          t("Wrong feeling: the journey is quick and easy.", "情感说错：顺风行船、半日百里，诗人卧看云天，十分惬意，没有愁苦。"),
          t(
            "Reads too much: the flowers colour the boat; there is no lament for spring.",
            "过度解读：飞花映红船身，是明丽的景色，诗中没有伤春之叹。",
          ),
          t("Reversed: the boat is fast and he lies at ease.", "意思说反：半日走了百里，船行很快，诗人“卧看”，悠闲自在，并不焦躁。"),
        ],
        check: t(
          "Check by 卧看: a man lying back to watch the sky is at ease; the last line is a small, amused discovery.",
          "用“卧看”再对：躺着看天，正是悠闲惬意的样子；末句“不知”写出恍然发现的情趣，全诗轻快。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "后两句以静写动，云看似不动，其实与船一同东行，从相对的静止中写出船行之快。",
        wrong: [
          "后两句用夸张，写云彩飞得比船还快。",
          "后两句用拟人，写云彩像人一样陪诗人聊天。",
          "后两句以乐景写哀情，用悠闲的云反衬诗人的悲伤。",
        ],
        ground: "不知云与我俱东",
        reasons: [
          t(
            "Wrong: the clouds keep pace; nothing is faster.",
            "理解错误：云和船“俱东”，速度一样，所以看起来不动，并没有说云比船快，也不是夸张。",
          ),
          t("No personification: the clouds do not talk.", "无中生有：诗中云只是“不动”“俱东”，没有像人一样说话。"),
          t("Wrong feeling: the poet is at ease, not sad.", "情感说错：诗人心情轻快，乐景写的是乐情，不是反衬悲伤。"),
        ],
        check: t(
          "Check by 云不动 against 半日风: a strong wind moves the clouds, yet they seem still, so the boat must be moving with them.",
          "用“半日风”和“云不动”再对：风那么大，云却好像不动，说明船和云一起被风送着往东走，从中写出船行之快。",
        ),
      },
      {
        ask: "下列对这首诗结构和写法的分析，正确的一项是",
        right: "前两句写所见的花、堤和风，后两句写卧看时的感受和发现，由景到理，有理趣。",
        wrong: [
          "全诗四句都在写景，没有表现任何感受和发现。",
          "前两句议论，后两句写景，先说理再描写。",
          "全诗用倒叙，先写到达，再回忆途中所见。",
        ],
        ground: "卧看满天云不动",
        reasons: [
          t("Misses the turn: the last line is a discovery.", "以偏概全：末句“不知云与我俱东”是诗人的感受和发现，并非只写景。"),
          t("Wrong order: the first two lines are scene.", "顺序说错：前两句写飞花、榆堤和风，是写景，不是议论。"),
          t(
            "No flashback: the poem follows the journey as it goes.",
            "无中生有：诗写的是行船途中所见所感，按时间顺序，没有倒叙，也没写到达。",
          ),
        ],
        check: t(
          "Check by 卧看 and 不知: the third line changes from seeing to watching lying down, the fourth from watching to realising.",
          "用“卧看”“不知”再对：第三句由沿岸景物转到躺着看天，第四句由看转为恍然领悟，层层深入，景中有理。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗的后两句“卧看满天云不动，不知云与我俱东”有什么妙处？请简要分析。",
        model:
          "①以静写动：云看似不动，其实是和船一起向东，从相对静止中写出船行之快。②有理趣：写出运动和静止相对的道理，看似静止的东西其实在动。③表现了诗人卧看云天的悠闲惬意和恍然发现的乐趣。",
      },
      {
        ask: "这首诗是怎样写出“风”的？请简要分析。",
        model:
          "①写花：两岸飞花，是风吹落花在空中飞舞。②写船速：“百里榆堤半日风”，半天走了百里，是顺风送船。③写云：满天的云看似不动，其实被风吹着和船一起东行。诗人不正面描写风，而是借花、船、云侧面写风，风的大和顺都写出来了。",
      },
    ],
  },
  {
    title: "除夜有怀",
    author: "〔唐〕崔涂",
    body: "迢递三巴路，羁危万里身。\n乱山残雪夜，孤烛异乡人。\n渐与骨肉远，转于僮仆亲。\n那堪正飘泊，明日岁华新。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写三巴道路遥远，诗人万里在外，处境困顿危险，点明羁旅之苦。",
        wrong: [
          "首联写诗人在三巴做官，地位显赫，生活安稳。",
          "颔联写除夕夜家家灯火通明，诗人与朋友围炉守岁。",
          "颈联写诗人离家越久，与仆人越疏远，反而更想念亲人。",
        ],
        ground: "迢递三巴路，羁危万里身。",
        reasons: [
          t("Reversed: 羁危 is a stranded, perilous life.", "意思说反：“羁危”是羁旅在外、处境艰危，不是地位显赫、生活安稳。"),
          t(
            "Reversed: one candle, one stranger among wild hills.",
            "意思说反：“孤烛异乡人”写一支孤灯、一个异乡人，冷清孤独，没有朋友守岁。",
          ),
          t("Reversed: 转于僮仆亲 says he grows closer to his servants.", "意思说反：“转于僮仆亲”是反而和僮仆亲近了，不是疏远。"),
        ],
        check: t(
          "Check by the title: it is New Year's Eve far from home, and the first couplet says how far and how hard.",
          "用题目再对：题为“除夜有怀”，是除夕夜在外思乡；首联先写路远身危，交代了处境。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人除夕夜漂泊异乡，远离亲人，面对新年将至，倍感孤独凄凉，思乡之情深切。",
        wrong: [
          "诗人喜爱三巴的山水，乐不思蜀，不愿回到故乡。",
          "诗人和僮仆感情很好，因此在外过年也很快乐。",
          "诗人盼望新年早点到来，对未来充满信心。",
        ],
        ground: "那堪正飘泊，明日岁华新。",
        reasons: [
          t("Reversed: the scene is grim and he longs for home.", "情感说反：“乱山残雪”“孤烛”写的是凄冷，诗人思念家乡，并不喜爱留恋。"),
          t(
            "Misreads: closeness to servants shows how far from kin he is.",
            "理解错误：和僮仆亲近，恰恰说明远离骨肉、无人相伴，是心酸，不是快乐。",
          ),
          t(
            "Reversed: 那堪 is “how can I bear it”; the new year deepens grief.",
            "情感说反：“那堪”是怎能忍受，新年到来更添漂泊之苦，不是充满信心。",
          ),
        ],
        check: t(
          "Check by 那堪: the last couplet calls the new year unbearable for one still adrift, so the whole poem is grief.",
          "用“那堪”再对：尾联说正在漂泊，明天又是新年，怎能忍受，全诗的情感是孤苦思乡。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对颔联“乱山残雪夜，孤烛异乡人”的分析，正确的一项是",
        right: "颔联由名词组合成画面，乱山、残雪、寒夜、孤烛衬托出异乡人的孤寂，情景交融。",
        wrong: [
          "颔联用拟人手法，写乱山和残雪像人一样陪伴诗人。",
          "颔联以乐景写哀情，用热闹的除夕景象反衬诗人的孤独。",
          "颔联只写景，和诗人的心情没有关系。",
        ],
        ground: "乱山残雪夜，孤烛异乡人。",
        reasons: [
          t("No personification: the hills keep no company.", "手法说错：乱山残雪只是景物，没有像人一样陪伴诗人。"),
          t("Wrong: the scene is bleak, not festive.", "手法说错：乱山、残雪、孤烛都是凄冷之景，是以哀景写哀情，不是乐景。"),
          t("Misses the link: 孤 and 异乡人 tie the scene to him.", "理解错误：“孤烛”“异乡人”把景和人连在一起，景物正是诗人心境的写照。"),
        ],
        check: t(
          "Check by the words: no verb at all; six images and a man, and every one cold or alone.",
          "用字面再对：两句没有一个动词，全由意象组成；乱、残、孤、异，每个字都透着冷落孤单。",
        ),
      },
      {
        ask: "下列对颈联和尾联的分析，正确的一项是",
        right: "颈联以“远”与“亲”对照，写久客他乡的辛酸；尾联点明除夕，以新年将至加深漂泊之悲。",
        wrong: [
          "颈联写诗人对亲人十分冷淡，对仆人格外亲切，批评自己不孝。",
          "尾联转悲为喜，表现诗人迎接新年的喜悦。",
          "颈联和尾联都写景，延续颔联的画面。",
        ],
        ground: "渐与骨肉远，转于僮仆亲。",
        reasons: [
          t(
            "Misreads: distance from kin is forced by travel, not coldness.",
            "曲解内容：和骨肉疏远是因为长年在外，不得已，不是对亲人冷淡，也没有自责不孝。",
          ),
          t("Reversed: 那堪 is grief.", "情感说反：“那堪”是怎能忍受，尾联仍是悲，没有转喜。"),
          t("Wrong mode: both couplets tell and feel.", "表达方式说错：颈联叙事抒情，尾联直接抒情，都不是写景。"),
        ],
        check: t(
          "Check by 渐 and 转: the change is gradual and against his will, a long absence slowly loosening ties.",
          "用“渐”“转”再对：疏远是“渐渐”的，亲近是“反而”的，都写出长年漂泊不由自主的变化，满含辛酸。",
        ),
      },
    ],
    answers: [
      {
        ask: "颈联“渐与骨肉远，转于僮仆亲”表达了怎样的情感？请简要分析。",
        model:
          "①对比：一“远”一“亲”，和骨肉越来越远，和僮仆反而亲近。②“渐”“转”写出长期漂泊在外、不由自主的变化。③表达了久客他乡、远离亲人的孤独和辛酸，以及深深的思乡之情。",
      },
      {
        ask: "尾联“那堪正飘泊，明日岁华新”有什么作用？请简要分析。",
        model:
          "①点题：“明日岁华新”点明正是除夕，照应题目。②以新衬旧：新年将到，人却仍在漂泊，形成对照，加深了悲苦。③“那堪”直接抒情，写出难以忍受的漂泊之悲，收束全诗，余味深长。",
      },
    ],
  },
  {
    title: "寻陆鸿渐不遇",
    author: "〔唐〕皎然",
    body: "移家虽带郭，野径入桑麻。\n近种篱边菊，秋来未著花。\n扣门无犬吠，欲去问西家。\n报道山中去，归时每日斜。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写陆鸿渐的新居虽靠近城郭，却要走一条长满桑麻的野径才能到达，可见其幽僻。",
        wrong: [
          "首联写陆鸿渐搬进了热闹的城中，门前车马往来不断。",
          "颔联写篱边的菊花开得正盛，诗人欣赏了很久。",
          "尾联写西家说陆鸿渐早上去了山里，中午就会回来。",
        ],
        ground: "移家虽带郭，野径入桑麻。",
        reasons: [
          t(
            "Reversed: 带郭 is near the city wall, but the path is rural.",
            "意思说反：“虽带郭”是说虽然靠近城郭，后面紧接“野径入桑麻”，写的是幽僻，不是热闹。",
          ),
          t("Reversed: 未著花 says not yet in flower.", "意思说反：“秋来未著花”说菊花入秋还没有开。"),
          t("Wrong time: he comes back when the sun sets.", "时间弄错：“归时每日斜”说他常常到太阳西斜才回来，不是中午。"),
        ],
        check: t(
          "Check by 虽: the word sets the nearness of town against the wildness of the path, so the point is seclusion.",
          "用“虽”字再对：“虽带郭”和“野径入桑麻”是让步转折，强调的是虽近城郭却很幽静。",
        ),
      },
      {
        ask: "下列对诗中陆鸿渐形象的理解，正确的一项是",
        right: "陆鸿渐种菊、入山，常常整天不归，是一个超脱世俗、寄情山水的隐士。",
        wrong: [
          "陆鸿渐性情孤僻，不愿与人来往，故意躲开来访的诗人。",
          "陆鸿渐忙于做官，整日奔走，很少在家。",
          "陆鸿渐家境富裕，养了许多猎犬看家。",
        ],
        ground: "报道山中去，归时每日斜。",
        reasons: [
          t("Reads too much: he is out in the hills, not hiding.", "过度解读：西家说他“山中去”，是到山中去了，没有说故意躲人。"),
          t("Invented: nothing of office; he goes to the hills.", "无中生有：诗中只说他入山，没有写做官奔走。"),
          t("Reversed: no dog barks at the gate.", "意思说反：“扣门无犬吠”说敲门连狗叫声都没有，不是养了很多狗。"),
        ],
        check: t(
          "Check by the details: a new house by mulberry fields, chrysanthemums by the fence, no dog, days in the hills: all a recluse's life.",
          "把细节合起来再对：桑麻野径、篱边种菊、门无犬吠、每天入山到日斜，处处写出隐士的清高闲逸。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对这首诗艺术手法的分析，正确的一项是",
        right: "全诗写“不遇”，主人始终未出场，诗人通过住处、菊花和邻人的话侧面写出他的形象。",
        wrong: [
          "全诗正面描写陆鸿渐的外貌和言行，形象鲜明。",
          "诗人运用夸张，写陆鸿渐的家十分遥远，难以到达。",
          "诗人用对比手法，写自己的忙碌和陆鸿渐的懒散。",
        ],
        ground: "扣门无犬吠，欲去问西家。",
        reasons: [
          t("Wrong: he never appears; the poem is of not finding him.", "说法错误：题为“不遇”，主人始终没有出场，没有正面写他的外貌言行。"),
          t("No exaggeration: the house is near the city.", "手法说错：诗中说新居“带郭”，并不遥远，也没有夸张。"),
          t("Invented: no contrast of busy and lazy.", "无中生有：诗中没有写诗人自己忙碌，也没有说陆鸿渐懒散。"),
        ],
        check: t(
          "Check by the title: 不遇, so his picture must come from his house, his flowers and the neighbour's report.",
          "用题目再对：既然“不遇”，主人的形象只能通过环境和邻人的话来表现，这正是侧面描写。",
        ),
      },
      {
        ask: "下列对这首诗结构和语言的分析，正确的一项是",
        right: "诗按寻访的过程写：走野径、看篱菊、扣门、问邻，层层推进，语言平易自然。",
        wrong: [
          "诗先写回家，再追忆寻访的过程，用的是倒叙。",
          "诗的语言华丽，多用生僻典故。",
          "诗的尾联写诗人见到了陆鸿渐，两人在山中畅谈。",
        ],
        ground: "欲去问西家",
        reasons: [
          t("No flashback: it follows the visit in order.", "顺序说错：诗按走路、看菊、扣门、问邻的先后写，是顺叙。"),
          t("Wrong: the words are plain and there is no allusion.", "说法错误：全诗语言平白如话，没有生僻典故。"),
          t("Reversed: he does not meet him.", "意思说反：尾联是邻人的回答，诗人没有见到陆鸿渐，题目就是“不遇”。"),
        ],
        check: t(
          "Check by the verbs: 入, 种, 扣, 问, 报道 follow the steps of a visit that ends without a meeting.",
          "用动词再对：“入”“扣”“问”“报道”一步接一步，正是寻访的过程，最后以不遇作结。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗题为“寻陆鸿渐不遇”，诗人是怎样写“不遇”的？请简要分析。",
        model:
          "①写环境：野径桑麻、篱边种菊，写出主人住处幽僻。②写扣门无应：“扣门无犬吠”，连狗叫都没有，说明主人不在。③借邻人之口：问西家，得知主人进山，常到日斜才回。层层写出不遇，也侧面表现了主人的隐逸。",
      },
      {
        ask: "这首诗塑造了一个怎样的陆鸿渐形象？请结合诗句简要分析。",
        model:
          "①安于清贫、喜爱自然：新居在桑麻野径之间，篱边种菊。②超脱世俗、寄情山水：常常进山，“归时每日斜”，整天流连山中。③诗人通过侧面描写，表现了他清高闲逸的隐士形象，也流露出诗人对他的敬慕。",
      },
    ],
  },
  {
    title: "春宿左省",
    author: "〔唐〕杜甫",
    body: "花隐掖垣暮，啾啾栖鸟过。\n星临万户动，月傍九霄多。\n不寝听金钥，因风想玉珂。\n明朝有封事，数问夜如何。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写暮色中宫墙边的花渐渐隐去，归巢的鸟啾啾飞过，交代了值夜开始的时间和环境。",
        wrong: [
          "首联写清晨宫中鲜花盛开，鸟儿欢叫，一派热闹。",
          "颔联写天上的星星掉落到了千家万户。",
          "颈联写诗人在宫中熟睡，梦见了开门的金钥和马铃声。",
        ],
        ground: "花隐掖垣暮，啾啾栖鸟过。",
        reasons: [
          t("Wrong time: 暮 is dusk and 栖鸟 are birds going to roost.", "时间说错：“暮”是傍晚，“栖鸟”是归巢的鸟，写的是黄昏，不是清晨。"),
          t(
            "Too literal: the stars seem to flicker over the houses.",
            "理解过实：“星临万户动”写星光照临千门万户，好像在闪动，不是星星掉落。",
          ),
          t("Reversed: 不寝 says he does not sleep.", "意思说反：“不寝”是睡不着，他是醒着在听，不是熟睡做梦。"),
        ],
        check: t(
          "Check by the progress of the night: dusk, then stars and moon, then sleepless listening, then asking the hour toward dawn.",
          "用全诗的时间再对：由暮到星月高照，再到不寝、数问夜如何，写的是从黄昏到深夜的值宿，首联正是黄昏。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人值宿时彻夜不眠，惦记明朝上奏的事，表现了他勤于职守、忠心为国的心情。",
        wrong: ["诗人嫌值夜辛苦，盼望天亮后可以回家休息。", "诗人因宫中寂寞而思念家乡和亲人。", "诗人为了第二天能睡懒觉，反复询问时间。"],
        ground: "明朝有封事，数问夜如何。",
        reasons: [
          t(
            "Misreads: he asks the hour because of the memorial, not to go home.",
            "曲解内容：“数问夜如何”是因为“明朝有封事”，怕误了上奏，不是嫌辛苦想回家。",
          ),
          t("Invented: nothing of home or kin.", "无中生有：诗中没有写家乡和亲人。"),
          t("Reversed: he is anxious not to be late.", "意思说反：他反复问时间，是担心耽误早朝上奏，不是想睡懒觉。"),
        ],
        check: t(
          "Check by 不寝 and 封事: he cannot sleep because a memorial is due in the morning; care for his duty keeps him awake.",
          "用“不寝”和“封事”再对：睡不着是因为明早要上奏章，一心惦着公事，可见勤勉忠诚。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对颔联“星临万户动，月傍九霄多”的分析，正确的一项是",
        right: "颔联写夜深时星月照临宫殿的景象，“动”“多”二字写出星光闪烁、月色充盈，气象宏大。",
        wrong: [
          "颔联用对比手法，写星光暗淡、月光明亮。",
          "颔联用拟人手法，写星月像人一样走动说话。",
          "颔联写乌云遮住了星月，宫中一片漆黑。",
        ],
        ground: "星临万户动，月傍九霄多。",
        reasons: [
          t("No contrast: star and moon both shine.", "理解错误：两句是对仗，星和月都写得明亮，没有一暗一明的对比。"),
          t("Too much: 动 is the flicker of light, not walking.", "过度解读：“动”是星光闪烁的样子，不是让星月像人一样走动说话。"),
          t("Reversed: the stars and moon are bright.", "意思说反：星光闪动、月色满天，宫中明亮，没有乌云。"),
        ],
        check: t(
          "Check by 万户 and 九霄: the couplet spans the whole palace and the high sky; it is grand, and it is lit.",
          "用“万户”“九霄”再对：一写千门万户，一写高高的天空，境界阔大，星月交辉。",
        ),
      },
      {
        ask: "下列对颈联“不寝听金钥，因风想玉珂”的分析，正确的一项是",
        right: "颈联写诗人醒着，听到风声就疑是开宫门的钥匙声、百官上朝的马铃声，以想象写出他的心切。",
        wrong: [
          "颈联写宫门真的打开了，百官已经骑马来上朝。",
          "颈联写诗人在梦中听到钥匙声，用梦境表现他的轻松。",
          "颈联写诗人听到风声感到害怕，表现宫中的阴森。",
        ],
        ground: "不寝听金钥，因风想玉珂。",
        reasons: [
          t("Too literal: 想 is imagined, set off by the wind.", "理解过实：“因风想玉珂”是听到风声而联想到马铃声，并不是真的有百官上朝。"),
          t("Reversed: 不寝 means awake.", "意思说反：“不寝”说明他没睡，不是梦境，也不轻松。"),
          t("Wrong feeling: he listens for dawn, eager, not afraid.", "情感说错：诗人细听是怕误了早朝，心情急切，不是害怕。"),
        ],
        check: t(
          "Check by the last couplet: the memorial due at dawn explains why every sound seems to be the gate opening.",
          "用尾联再对：正因为“明朝有封事”，诗人才把风声都听成开门声、马铃声，心系早朝之情写得细腻。",
        ),
      },
    ],
    answers: [
      {
        ask: "这首诗是怎样写出时间推移的？请简要分析。",
        model:
          "①首联写“暮”，花隐、鸟归，是黄昏。②颔联写星月高照，是入夜。③颈联写“不寝”，听钥想珂，是深夜。④尾联“数问夜如何”，写到将近天亮。诗人借景物和动作的变化，写出从黄昏到深夜的值宿过程。",
      },
      {
        ask: "尾联“明朝有封事，数问夜如何”表现了诗人怎样的心情？请简要分析。",
        model:
          "①交代彻夜不眠的原因：第二天早上要上奏章。②“数问”写出他一次又一次问时间，生怕耽误早朝。③表现了诗人勤于职守、忠诚尽责的心情，也照应了前面的“不寝”“听”“想”。",
      },
    ],
  },
  {
    title: "归嵩山作",
    author: "〔唐〕王维",
    body: "清川带长薄，车马去闲闲。\n流水如有意，暮禽相与还。\n荒城临古渡，落日满秋山。\n迢递嵩高下，归来且闭关。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "首联写清澈的河流环绕着草木丛生的地带，诗人的车马从容缓行，起笔就透出悠闲。",
        wrong: [
          "首联写诗人驾车疾驰，急于赶回嵩山。",
          "颔联写流水和暮禽都急着离开，不愿与诗人同行。",
          "颈联写诗人路过繁华的城市和热闹的渡口。",
        ],
        ground: "清川带长薄，车马去闲闲。",
        reasons: [
          t("Reversed: 闲闲 is slow and easy.", "意思说反：“闲闲”是从容自在的样子，车马缓行，不是疾驰。"),
          t(
            "Reversed: the water seems willing, the birds go home with him.",
            "意思说反：“如有意”“相与还”写流水好像有情、暮禽和他一起归去，是相伴，不是离开。",
          ),
          t("Reversed: 荒城 and 古渡 are deserted and old.", "意思说反：“荒城”“古渡”是荒凉的城、古老的渡口，不是繁华热闹。"),
        ],
        check: t(
          "Check by the title: 归 is going back to retire on Mount Song; the slow carriage fits one leaving office without haste.",
          "用题目再对：题为“归嵩山作”，是回嵩山归隐途中所作；车马“闲闲”，正是不慌不忙、心境平和的样子。",
        ),
      },
      {
        ask: "下列对这首诗情感的理解，正确的一项是",
        right: "诗人归隐途中，心情由闲适渐转为淡淡的寂寥，最后以“闭关”表明远离尘俗、安于清静的心志。",
        wrong: [
          "诗人被迫归山，满怀愤怒，决心报复朝中的对手。",
          "诗人归隐后打算闭门苦读，准备再次参加科举。",
          "全诗充满欢乐，诗人迫不及待地要和朋友们聚会。",
        ],
        ground: "迢递嵩高下，归来且闭关。",
        reasons: [
          t("Invented: there is no anger.", "无中生有：诗中写的是闲适和寂寥，没有愤怒和报复。"),
          t("Misreads 闭关: shutting the gate to the world, not study for office.", "曲解词义：“闭关”是闭门谢客、不问世事，不是苦读应考。"),
          t(
            "Wrong: the old town and sunset are lonely; he shuts his gate.",
            "情感说错：荒城、落日写出寂寥，“闭关”是谢绝交往，不是要和朋友聚会。",
          ),
        ],
        check: t(
          "Check by the turn: the second couplet is warm, the third bleak, and the last chooses the closed gate; calm and solitude end the poem.",
          "按情感变化再对：颔联流水暮禽有情，颈联荒城落日寂寥，尾联“闭关”收住，归隐求静的心志才显出来。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对颔联“流水如有意，暮禽相与还”的分析，正确的一项是",
        right: "颔联用拟人，写流水仿佛有情、暮禽结伴同归，以景写情，衬托诗人归隐的安闲自得。",
        wrong: [
          "颔联用夸张，写流水流得极快、飞鸟极多。",
          "颔联以乐景写哀情，用欢快的流水和飞鸟反衬诗人的痛苦。",
          "颔联用典故，借古人归隐时有鸟相送的故事。",
        ],
        ground: "流水如有意，暮禽相与还。",
        reasons: [
          t("No exaggeration: the lines give water and birds a heart.", "手法说错：诗句写流水有情、飞鸟同归，是拟人，没有夸张。"),
          t("Wrong feeling: he is at ease, not in pain.", "情感说错：这一联写诗人归去的安闲，景和情一致，不是反衬痛苦。"),
          t("No allusion: water and birds are before him.", "无中生有：流水、暮禽都是眼前景物，没有用典。"),
        ],
        check: t(
          "Check by 如有意 and 相与: both words give feeling to things, and both make them companions of a man going home.",
          "用“如有意”“相与”再对：流水像有心意，鸟儿和他一同归去，景物都成了归隐者的伴侣。",
        ),
      },
      {
        ask: "下列对颈联“荒城临古渡，落日满秋山”的分析，正确的一项是",
        right: "颈联选取荒城、古渡、落日、秋山等意象，画面苍凉寥廓，透出诗人内心的一丝寂寥。",
        wrong: ["颈联写的是春天的早晨，生机勃勃。", "颈联写诗人在渡口与朋友告别，依依不舍。", "颈联只是交代地点，与诗人的心情无关。"],
        ground: "荒城临古渡，落日满秋山。",
        reasons: [
          t("Wrong time: 落日 and 秋山 are an autumn evening.", "时间说错：“落日”“秋山”是秋天的傍晚，不是春天的早晨。"),
          t("Invented: no farewell at the ferry.", "无中生有：诗中没有写和朋友在渡口告别。"),
          t("Misses the link: the bleak images carry his mood.", "理解错误：荒城、落日的苍凉景色正透出诗人的寂寥，和心情紧密相连。"),
        ],
        check: t(
          "Check by 荒 and 古: the deserted town and the old ferry, with the setting sun over autumn hills, are lonely images that lead to 闭关.",
          "用“荒”“古”“落”“秋”几个字再对：都带着冷落衰飒的色彩，自然引出尾联闭门隐居的心情。",
        ),
      },
    ],
    answers: [
      {
        ask: "这首诗的情感有怎样的变化？请结合诗句简要分析。",
        model:
          "①首联、颔联写清川、车马、流水、暮禽，景物有情，表现归隐途中的安闲自得。②颈联写荒城、古渡、落日、秋山，画面苍凉，透出淡淡的寂寥。③尾联“归来且闭关”，表明远离尘俗、安于清静的心志。情感由闲适转为寂寥，最后归于恬淡。",
      },
      {
        ask: "颔联“流水如有意，暮禽相与还”有什么妙处？请简要分析。",
        model:
          "①拟人：流水好像有情意，暮禽和诗人一同归去，把景物写得有人情味。②以景衬情：用流水、飞鸟的自在归去，衬托诗人归隐时的安闲恬淡。③物我交融，表现了诗人与自然亲近、怡然自得的心境。",
      },
    ],
  },
  {
    title: "后出塞（其二）",
    author: "〔唐〕杜甫",
    body: "朝进东门营，暮上河阳桥。\n落日照大旗，马鸣风萧萧。\n平沙列万幕，部伍各见招。\n中天悬明月，令严夜寂寥。\n悲笳数声动，壮士惨不骄。\n借问大将谁？恐是霍嫖姚。",
    understanding: [
      {
        ask: "下列对这首诗的理解和赏析，正确的一项是",
        right: "开头两句写新兵早上进入东门军营，傍晚就随军开拔到河阳桥，写出行军的迅速。",
        wrong: [
          "开头两句写士兵在东门营休整了很久，才慢慢走到河阳桥。",
          "“落日照大旗，马鸣风萧萧”写战斗已经开始，战马在冲锋。",
          "“中天悬明月，令严夜寂寥”写军营里一片欢腾，士兵们在赏月。",
        ],
        ground: "朝进东门营，暮上河阳桥。",
        reasons: [
          t("Reversed: 朝 to 暮 is a single day.", "意思说反：“朝进”“暮上”说的是同一天从早到晚，行动迅速，并没有休整很久。"),
          t(
            "Too much: the lines show the march at dusk, not battle.",
            "理解过度：这两句写傍晚行军时的景象，大旗、马鸣、风声，没有写战斗冲锋。",
          ),
          t("Reversed: 令严 and 寂寥 are strict order and silence.", "意思说反：“令严夜寂寥”写军令严明，夜里一片寂静，不是欢腾赏月。"),
        ],
        check: t(
          "Check by the sequence: morning, evening, nightfall, midnight; the poem follows one day of a new soldier's march.",
          "用时间顺序再对：从“朝”到“暮”，到“落日”，再到“中天悬明月”，写的是新兵一天之内的行军和宿营。",
        ),
      },
      {
        ask: "下列对这首诗情感和人物的理解，正确的一项是",
        right: "“壮士惨不骄”写悲凉的笳声使士兵们神色凄然，骄气全无，透露出出征者复杂的心情。",
        wrong: [
          "“壮士惨不骄”写士兵们打了败仗，十分沮丧。",
          "诗人对军队纪律严明表示不满，认为将领过于严厉。",
          "末两句写诗人亲眼看见了霍去病，并向他请教兵法。",
        ],
        ground: "悲笳数声动，壮士惨不骄。",
        reasons: [
          t("Invented: there has been no battle.", "无中生有：诗中写的是行军宿营，还没有打仗，更没有打败仗；“惨”是听到笳声而心生悲凉。"),
          t("Reversed: the strict order is admired.", "情感说反：“令严”写军纪严明，诗人是赞许的，末尾还把大将比作霍去病。"),
          t(
            "Misreads: 恐是 is a guess, and Huo Qubing is a figure from Han, used to praise.",
            "曲解内容：“恐是霍嫖姚”是猜测的语气，霍去病是汉代名将，这里借他来称赞大将，诗人并没有见到他。",
          ),
        ],
        check: t(
          "Check by 悲笳: the sad reed pipe in the silent camp is what moves the men; the word 惨 answers the word 悲.",
          "用“悲笳”再对：寂静的军营里响起悲凉的笳声，壮士们才“惨不骄”，一“悲”一“惨”，前后呼应。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对“落日照大旗，马鸣风萧萧”的分析，正确的一项是",
        right: "两句有声有色，落日映照大旗是色，马鸣风啸是声，勾画出壮阔而苍凉的行军图景。",
        wrong: [
          "两句只写声音，没有写颜色和画面。",
          "两句用拟人手法，写大旗和战马像人一样哭泣。",
          "两句以乐景写哀情，用热闹的场面反衬士兵的悲伤。",
        ],
        ground: "落日照大旗，马鸣风萧萧。",
        reasons: [
          t("Half: the first line is colour and light.", "以偏概全：“落日照大旗”是写色彩和画面，不只是写声音。"),
          t("No personification: flag and horses do not weep.", "手法说错：大旗、战马都没有被写得像人一样哭泣。"),
          t("Wrong: the scene is grand and stark, not festive.", "说法错误：落日、大旗、马鸣、风声，景象壮阔苍凉，并不是热闹的乐景。"),
        ],
        check: t(
          "Check by 照 and 鸣: one verb of light, one of sound; together they make the picture both seen and heard.",
          "用“照”“鸣”再对：一个写光色，一个写声音，声色并写，画面才显得壮阔苍凉。",
        ),
      },
      {
        ask: "下列对这首诗结构和写法的分析，正确的一项是",
        right: "诗按时间顺序写行军宿营，末两句以问答作结，借霍去病赞美主将的威严。",
        wrong: ["诗先写深夜宿营，再倒叙早上入营的情景。", "诗通篇议论，评价唐代的兵役制度。", "末两句用对比，说明主将远不如霍去病。"],
        ground: "借问大将谁？恐是霍嫖姚。",
        reasons: [
          t("No flashback: it runs from morning to night.", "顺序说错：诗从“朝进”写到“暮上”，再到月夜，是顺叙，没有倒叙。"),
          t("Wrong mode: it narrates and describes.", "表达方式说错：全诗叙事写景，没有议论兵役制度。"),
          t("Reversed: the comparison praises.", "意思说反：说大将“恐是霍嫖姚”，是把他比作名将来称赞，不是贬低。"),
        ],
        check: t(
          "Check by 借问: the question and answer close a description of a well-ordered camp by naming the man behind its order.",
          "用“借问”再对：前面写营地井然、军令严明，末尾借一问一答点出主将，以名将相比，赞美之意自然流露。",
        ),
      },
    ],
    answers: [
      {
        ask: "诗中是怎样表现军营“令严”的？请结合诗句简要分析。",
        model:
          "①写营地整齐：“平沙列万幕，部伍各见招”，万顶帐篷排列整齐，各部队有序集合。②写夜晚寂静：“中天悬明月，令严夜寂寥”，明月当空，全营寂然无声。③以声衬静：几声悲笳更显出营中的肃静。④借霍去病称赞主将治军有方。",
      },
      {
        ask: "“悲笳数声动，壮士惨不骄”表达了怎样的情感？请简要分析。",
        model:
          "①以声衬静：寂静的军营中响起几声悲凉的笳声，更显肃穆。②写士兵心理：笳声使壮士们神色凄然、骄气全无，流露出离乡出征的悲凉和对前途的忧虑。③表现了出征者复杂的心情，使全诗在雄壮中带有苍凉。",
      },
    ],
  },
];
