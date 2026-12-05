// The reading unit of the C1 theme Ways and Qualities: how things are made and done well, how quality is judged
// and kept, and how manners, crafts and careful methods pass from one generation to the next.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("manner"), "illogical-comparisons"]);

/** readingManner is the reading unit of the theme Ways and Qualities. */
export const readingManner: ReadingUnitDef = {
  id: "c1-reading-manner",
  title: t("Ways and Qualities", "方式与性质"),
  passages: [
    passage({
      id: "c1-manner-the-violin-test",
      title: ["The Violin Test", "小提琴测试"],
      body: `Antonio Stradivari, who worked in the Italian town of Cremona from the second half of the seventeenth century until his death in 1737, is generally regarded as the greatest violin maker who ever lived. About six hundred of his instruments are thought to survive, and the finest of them have sold for many millions of dollars. Many of the world's leading soloists play on a Stradivari or on an instrument by his rival Giuseppe Guarneri, often lent to them by banks, foundations or wealthy collectors. It is widely believed that these old Italian violins have a quality of sound that no modern maker has been able to match.

Over the years, scientists and makers have proposed many explanations for this supposed superiority. Some have pointed to the wood, suggesting that a period of colder weather in Europe during Stradivari's lifetime made trees grow slowly and produce unusually dense wood. Others have looked for secret chemical treatments or a special varnish. Yet a more basic question had rarely been tested: can players and listeners actually tell the difference?

In 2010, during an international violin competition in Indianapolis, a team led by Claudia Fritz, a researcher in Paris, and Joseph Curtin, an American violin maker, set out to find out. They asked twenty-one experienced violinists to play six violins in a dim hotel room: three new instruments of high quality, and three old Italian instruments, two by Stradivari and one by Guarneri, worth together about ten million dollars. The players wore modified glasses so that they could not see which instrument they were holding, and the researchers who handed them the violins did not know either. The results, published in 2012, surprised many people. Most players chose a new violin as the one they would most like to take home, and the instrument they liked least was a Stradivari. Most could not tell whether an instrument was old or new any better than by chance.

Critics objected that a hotel room is not a concert hall, that players had only a short time with each instrument, and that great old violins reveal their qualities slowly. The researchers therefore carried out further tests. In a study published in 2014, ten professional soloists tested six old and six new violins over two longer sessions, in a rehearsal room and in a concert hall. Again, most preferred new instruments, and again they could not reliably tell old from new. Later studies asked audiences to judge, and listeners in Paris and New York tended to prefer the new violins as well, particularly for their ability to fill a large hall.

These studies do not show that Stradivari's instruments are poor; they are clearly excellent, and some players in the tests chose them. What they suggest is that the best modern violins are as good as the old ones, and that much of the reputation of the old instruments may rest on their history, their rarity and the expectations of those who play and hear them. Knowing that one is playing a Stradivari may change how one plays it, and knowing that one is hearing one may change what one hears.

Not everyone accepts this conclusion. Some players argue that the qualities that matter most to them, such as the way an instrument responds to subtle changes in pressure, cannot be judged in a test. They also point out that a violin is not only a tool for producing sound but an object with a history, and that playing an instrument once held by great musicians of the past has a value that blind tests cannot measure.

The violin tests are a good example of how a simple experiment can challenge a belief that has rarely been questioned. They are also a reminder that judgments of quality, even by experts, are shaped not only by what we perceive but by what we know, or think we know, about what we are perceiving.`,
      grammar: ["illogical-comparisons"],
      names: [
        "Antonio",
        "Stradivari",
        "Stradivari's",
        "Italian",
        "Cremona",
        "Giuseppe",
        "Guarneri",
        "Europe",
        "Indianapolis",
        "Claudia",
        "Fritz",
        "Paris",
        "Joseph",
        "Curtin",
        "American",
        "New",
        "York",
        "world's",
      ],
      glossed: [
        "generally",
        "soloists",
        "rival",
        "foundations",
        "wealthy",
        "collectors",
        "widely",
        "supposed",
        "superiority",
        "pointed",
        "lifetime",
        "unusually",
        "dense",
        "varnish",
        "tested",
        "violinists",
        "dim",
        "modified",
        "handed",
        "objected",
        "professional",
        "sessions",
        "rehearsal",
        "reliably",
        "reputation",
        "rarity",
        "expectations",
        "subtle",
        "blind",
        "challenge",
        "questioned",
        "judgments",
        "shaped",
        "perceive",
        "perceiving",
        "maker",
        "finest",
        "makers",
        "listeners",
      ],
      questions: [
        [
          [
            "How did the researchers make sure the players did not know which violin they held?",
            "研究人员怎样确保演奏者不知道自己拿的是哪把琴？",
          ],
          [
            "The players wore modified glasses, and the people handing them violins did not know either",
            "演奏者戴着改装的眼镜，递琴的人也不知道",
          ],
          [
            ["The violins were painted the same color", "所有小提琴都被漆成同一种颜色"],
            ["The players played in complete darkness", "演奏者在完全黑暗中演奏"],
          ],
          [
            '"The players wore modified glasses so that they could not see which instrument they were holding, and the researchers who handed them the violins did not know either."',
            "演奏者戴着改装过的眼镜，看不到自己拿的是哪把琴，递琴的研究人员也不知道。",
          ],
        ],
        [
          ["Why did the researchers carry out further tests after 2010?", "研究人员为什么在2010年之后又做了更多测试？"],
          [
            "To answer critics who said the first test was too short and in the wrong kind of room",
            "回应批评者所说的第一次测试时间太短、场地不合适",
          ],
          [
            ["Because the first test showed that old violins were better", "因为第一次测试表明旧琴更好"],
            ["Because the violins were damaged", "因为小提琴被损坏了"],
          ],
          [
            '"Critics objected that a hotel room is not a concert hall, that players had only a short time with each instrument... The researchers therefore carried out further tests."',
            "批评者反对说，酒店房间不是音乐厅，演奏者试每把琴的时间很短……因此研究人员做了更多测试。",
          ],
        ],
        [
          [
            "What does the writer suggest may explain much of the reputation of the old violins?",
            "作者认为旧琴的名声在很大程度上可能源于什么？",
          ],
          ["Their history, rarity and the expectations of players and listeners", "它们的历史、稀有以及演奏者和听众的期待"],
          [
            ["A secret varnish that no one has discovered", "一种没人发现的秘密清漆"],
            ["The fact that they are louder than modern violins", "它们比现代小提琴声音更响"],
          ],
          [
            '"Much of the reputation of the old instruments may rest on their history, their rarity and the expectations of those who play and hear them."',
            "旧琴的名声很大程度上可能取决于它们的历史、稀有，以及演奏者和听众的期待。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-mending-with-gold",
      title: ["Mending with Gold", "用金修补"],
      body: `When a cup or a bowl breaks, most people either throw it away or repair it so that the damage can hardly be seen. In Japan, a long tradition takes the opposite approach. In the craft known as kintsugi, which means joining with gold, broken pottery is put back together with lacquer, and the lines where it broke are covered with powdered gold, so that the repair becomes the most visible feature of the object. Instead of hiding the history of the bowl, kintsugi displays it.

The origins of the practice are not certain. A story often told about them concerns Ashikaga Yoshimasa, a Japanese ruler of the fifteenth century, who is said to have sent a damaged Chinese tea bowl back to China to be repaired. It returned held together with metal staples, a common method of repair at the time, and he found it so ugly that Japanese craftsmen were encouraged to find a more beautiful method. Historians treat this story with caution, but it is clear that kintsugi developed in close connection with the tea ceremony, which became an important part of the culture of the Japanese upper classes during the fifteenth and sixteenth centuries. Tea masters valued simple, imperfect objects, and some broken and repaired bowls became more highly prized than they had been before they broke.

The technique is slow and demanding. The basic material is urushi, a natural lacquer made from the sap of a tree that grows in East Asia. The craftsperson mixes the lacquer with flour or clay to make a kind of glue, joins the broken pieces with it, and fills any gaps. Each layer must harden in a warm, humid place for days before the next is added, and the surface is carefully smoothed between layers. Finally, the joints are painted with a thin line of lacquer, and fine gold powder is applied while the lacquer is still slightly wet. A single piece can take weeks or months to complete. Raw lacquer can cause painful skin reactions until it has fully hardened, so the craft requires care as well as patience. Many modern kits sold under the name kintsugi use synthetic glue and gold-colored paint instead, which is quicker but produces a less lasting result.

In recent years, kintsugi has become popular far beyond Japan, often as a metaphor rather than a craft. Books, talks and articles use it to suggest that people, like bowls, can be stronger or more beautiful for the damage they have suffered, and that we should not be ashamed of our scars. The idea has comforted many readers, and it reflects something real in the tradition: an acceptance of imperfection and of the passage of time.

Some scholars and craftspeople have warned, however, that the popular version simplifies the tradition. In its original setting, kintsugi was not mainly about recovering from personal pain; it was about the appreciation of objects, about respect for the materials and work that went into them, and about a sense of beauty that values age, use and irregularity. A repaired bowl was valued not because its breaking taught a lesson, but because the repair, done with skill and care, added something to the object's character.

Whichever meaning one prefers, kintsugi raises an interesting question about how we judge quality. In a culture of mass production, an object with a crack is usually considered damaged and worth less than a perfect one. Kintsugi suggests a different view, in which an object's value lies partly in its history, and in which careful repair is not a second-best solution but a craft in its own right.`,
      grammar: ["illogical-comparisons"],
      names: ["Japan", "Japanese", "Ashikaga", "Yoshimasa", "Chinese", "China", "East", "Asia", "object's"],
      glossed: [
        "mending",
        "kintsugi",
        "pottery",
        "lacquer",
        "powdered",
        "visible",
        "displays",
        "concerns",
        "staples",
        "craftsmen",
        "historians",
        "caution",
        "ceremony",
        "imperfect",
        "highly",
        "prized",
        "technique",
        "demanding",
        "urushi",
        "sap",
        "craftsperson",
        "craftspeople",
        "flour",
        "humid",
        "smoothed",
        "joints",
        "applied",
        "raw",
        "painful",
        "fully",
        "kits",
        "synthetic",
        "gold-colored",
        "metaphor",
        "ashamed",
        "scars",
        "comforted",
        "imperfection",
        "scholars",
        "simplifies",
        "appreciation",
        "irregularity",
        "crack",
        "partly",
        "second-best",
        "valued",
        "harden",
        "powder",
        "hardened",
        "lasting",
        "readers",
        "acceptance",
        "whichever",
      ],
      questions: [
        [
          ["How does kintsugi differ from most ways of repairing pottery?", "金缮与大多数修补陶器的方法有什么不同？"],
          ["It makes the repair visible instead of hiding it", "它让修补的痕迹显露出来，而不是把它藏起来"],
          [
            ["It uses metal staples", "它使用金属钉"],
            ["It is quicker and cheaper", "它更快、更便宜"],
          ],
          [
            '"The repair becomes the most visible feature of the object. Instead of hiding the history of the bowl, kintsugi displays it."',
            "修补成了器物最显眼的特征。金缮不是隐藏碗的历史，而是把它展示出来。",
          ],
        ],
        [
          [
            'Why does the writer say that historians treat the story of Yoshimasa "with caution"?',
            "作者为什么说历史学家对义政的故事持谨慎态度？",
          ],
          ["Because the origins of kintsugi are not certain and the story may not be reliable", "因为金缮的起源并不确定，这个故事未必可靠"],
          [
            ["Because Yoshimasa never drank tea", "因为义政从不喝茶"],
            ["Because the bowl was never broken", "因为那只碗从未破过"],
          ],
          [
            '"The origins of the practice are not certain. A story often told about them..." Historians "treat this story with caution."',
            "这种做法的起源并不确定。关于它常讲的一个故事……历史学家对此持谨慎态度。",
          ],
        ],
        [
          ["What is the writer's view of the popular use of kintsugi as a metaphor?", "作者怎样看待把金缮当作比喻的流行用法？"],
          ["It reflects something real but simplifies the original tradition", "它反映了一些真实的东西，但简化了原来的传统"],
          [
            ["It is completely wrong and should be stopped", "它完全错误，应该停止"],
            ["It is exactly what kintsugi always meant", "它正是金缮一直以来的含义"],
          ],
          [
            'The idea "reflects something real in the tradition", but "the popular version simplifies the tradition."',
            "这个想法反映了传统中某些真实的东西，但流行的版本简化了这个传统。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-a-shrine-built-again-every-twenty-years",
      title: ["A Shrine Built Again Every Twenty Years", "每二十年重建一次的神宫"],
      body: `In a forest near the coast of central Japan stands Ise Jingu, the most sacred shrine of Shinto, the native religion of Japan. Its inner shrine is dedicated to Amaterasu, the goddess of the sun, and it has been a place of worship for well over a thousand years. Yet the wooden buildings that visitors see today are less than twenty years old. Every twenty years, the main buildings of the shrine are taken down and rebuilt, by hand and with traditional tools, on a site right next to the old one, following the same design as before.

According to tradition, the practice began in the late seventh century, and the first rebuilding took place in 690. Since then it has been carried out more than sixty times. The tradition has not been perfectly continuous: during a long period of civil war in the fifteenth and sixteenth centuries, the rebuilding was interrupted for more than a century, and it has been delayed at other times by war and shortage. But it was always restored, and the sixty-second rebuilding was completed in 2013.

The work is enormous. Preparations begin about eight years before the ceremony in which the sacred objects are moved to the new buildings. Thousands of cypress trees are needed, some of them very large, and the shrine has long managed its own forests to supply them, though in some periods it has had to bring wood from elsewhere. Carpenters build the structures without nails, using joints cut by hand, and the roofs are covered with thick layers of dried grass. Other craftspeople make the hundreds of objects offered to the goddess, from clothing and weapons to mirrors and boxes, all of which are also made new. The wood from the old buildings is not wasted; much of it is given to other shrines across Japan, where it is used in repairs and new buildings.

Why rebuild a building that is not falling down? Several reasons are usually given. In Shinto, renewal and purity are central ideas, and a fresh building expresses respect for the goddess. There is also a practical reason. The buildings use materials that do not last forever: wooden posts set directly into the ground, and roofs of grass. Above all, the cycle preserves skills. Twenty years is roughly the span of a working generation. Carpenters who take part in one rebuilding as young apprentices may return as experienced masters for the next, and may lead the work as old men in the one after that. The knowledge of how to build the shrine is passed on not in books but in the hands of people who have done it.

The practice raises an interesting question about what it means for something to be old. In Europe, the value of a historic building usually lies in its original material: a cathedral is precious partly because its stones are centuries old, and restorers try to keep as much of the original as possible. By that standard, Ise is young. By another standard, it is one of the oldest buildings in the world, since the form, the methods and the purpose have been preserved for thirteen centuries. What has been kept is not the object but the knowledge of how to make it.

This view has influenced international thinking about heritage. In 1994, experts meeting at Nara, in Japan, agreed on a document arguing that the authenticity of a historic place can depend on cultural traditions, including traditional skills and practices, and not only on its original materials. The document has since been used around the world in deciding how to protect sites that have been repaired or rebuilt many times.

The next rebuilding of Ise is planned for 2033. Preparations will begin years in advance, and once again a new generation of craftspeople will learn, from those who did it before them, how to build a shrine that is both brand new and very old.`,
      grammar: ["illogical-comparisons"],
      names: ["Japan", "Ise", "Jingu", "Shinto", "Amaterasu", "Europe", "Nara"],
      glossed: [
        "shrine",
        "shrines",
        "sacred",
        "dedicated",
        "goddess",
        "worship",
        "rebuilt",
        "rebuilding",
        "continuous",
        "interrupted",
        "delayed",
        "shortage",
        "restored",
        "sixty-second",
        "preparations",
        "ceremony",
        "cypress",
        "managed",
        "structures",
        "nails",
        "joints",
        "craftspeople",
        "renewal",
        "purity",
        "posts",
        "directly",
        "preserves",
        "preserved",
        "roughly",
        "span",
        "apprentices",
        "historic",
        "cathedral",
        "precious",
        "partly",
        "restorers",
        "heritage",
        "authenticity",
        "cultural",
        "brand",
        "buildings",
        "rebuild",
      ],
      questions: [
        [
          ["What happens to the wood from the old buildings?", "旧建筑的木材怎么处理？"],
          ["Much of it is given to other shrines for repairs and new buildings", "大部分被送给其他神社用于修缮和新建"],
          [
            ["It is burned in a ceremony", "它在仪式中被烧掉"],
            ["It is sold to collectors", "它被卖给收藏家"],
          ],
          [
            '"Much of it is given to other shrines across Japan, where it is used in repairs and new buildings."',
            "大部分被送给日本各地的其他神社，用于修缮和新建。",
          ],
        ],
        [
          ["Why is the twenty-year cycle important for preserving skills?", "为什么二十年的周期对保存技艺很重要？"],
          [
            "It matches a working generation, so workers can learn, practice and later lead the work",
            "它与一代人的工作年限相当，工匠可以先学、再做、后来带头",
          ],
          [
            ["Because tools wear out every twenty years", "因为工具每二十年就会用坏"],
            ["Because the law requires it", "因为法律要求"],
          ],
          [
            '"Twenty years is roughly the span of a working generation. Carpenters who take part in one rebuilding as young apprentices may return as experienced masters for the next."',
            "二十年大约是一代人的工作年限。年轻时作为学徒参加一次重建的木匠，下一次可能作为老练的师傅回来。",
          ],
        ],
        [
          ["What contrast does the writer draw in the fifth paragraph?", "作者在第五段作了什么对比？"],
          [
            "Between valuing a building's original material and valuing the knowledge of how to make it",
            "重视建筑的原始材料与重视建造它的知识之间的对比",
          ],
          [
            ["Between wooden and stone buildings in Japan", "日本的木建筑与石建筑之间的对比"],
            ["Between old and young carpenters", "老木匠与年轻木匠之间的对比"],
          ],
          [
            '"In Europe, the value of a historic building usually lies in its original material... What has been kept is not the object but the knowledge of how to make it."',
            "在欧洲，历史建筑的价值通常在于其原始材料……被保存下来的不是物体，而是建造它的知识。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-the-book-that-explained-good-manners",
      title: ["The Book That Explained Good Manners", "讲解礼仪的书"],
      body: `In 1922, a fifty-year-old writer named Emily Post published a long book called Etiquette in Society, in Business, in Politics and at Home. Post was not a newcomer to writing; she had already published several novels and many magazine articles. But she had not expected her book on manners to be a success. It became one of the best-selling books of the year in the United States, and it remained in print, in edition after edition, for the rest of her life and beyond. For decades, her name was so closely connected with good manners that Americans settling a question of behavior would ask what Emily Post would say.

Books of etiquette were nothing new. For centuries, guides had told readers how to behave at court, at table and in society, and many nineteenth-century etiquette books were designed above all to show readers how to appear to belong to a higher class. Their rules often served to separate those who knew them from those who did not. Post's book contained plenty of rules too, on everything from how to address a letter to how to arrange a formal dinner, and much of it described the habits of wealthy families of her time, with their servants and their formal visits.

What distinguished the book was the principle that Post placed at its center. She argued that manners were not, at bottom, a set of arbitrary rules for showing off one's social position, but a way of showing consideration for others. A rule was worth following because it made other people comfortable, not because it proved that one was well-bred. If a rule made someone else feel awkward or ashamed, then following it rigidly was itself bad manners. This idea allowed readers to work out what to do in situations the book did not cover: they could ask what would be kind and considerate.

Post also wrote for a changing world. The United States in the years after the First World War was changing fast. More women were working in offices, more people were moving to cities, and new technologies such as the telephone and the motor car raised questions that older guides had never addressed. Over the following editions, Post revised her advice to reflect these changes. Later versions said less about servants and formal calls and more about ordinary households, working women and the manners of the office. She answered many thousands of letters from readers, and she wrote a newspaper column and spoke on the radio.

Some critics regarded etiquette books as snobbish and old-fashioned, and certainly some of Post's early advice now seems remote from most people's lives. Others pointed out that rules of behavior often reflect the values of one class or culture and can be used to exclude people who do not share them. These criticisms have some force. Yet Post's central idea has proved durable, and it has a modern quality: it treats manners not as a code to be memorized but as a skill to be exercised, rooted in attention to how one's actions affect other people.

After Post's death in 1960, members of her family continued her work, updating the book and founding an institute that still publishes advice on etiquette. Modern editions discuss topics she could not have imagined, such as how to behave online, when to look at a phone in company, and how to write a polite email. The details have changed enormously; the principle has not.

The lasting interest in Post's work suggests that people want guidance on how to behave, especially in unfamiliar situations. Her contribution was to show that good manners need not be a matter of memorizing rules, but of asking a simple question in each situation: what would make the people around me feel respected and at ease?`,
      grammar: ["illogical-comparisons"],
      names: [
        "Emily",
        "Post",
        "Post's",
        "Etiquette",
        "Society",
        "Business",
        "Politics",
        "Home",
        "United",
        "States",
        "Americans",
        "people's",
        "First",
        "World",
        "War",
      ],
      glossed: [
        "named",
        "newcomer",
        "best-selling",
        "edition",
        "editions",
        "closely",
        "settling",
        "court",
        "nineteenth-century",
        "plenty",
        "address",
        "addressed",
        "formal",
        "wealthy",
        "servants",
        "distinguished",
        "principle",
        "placed",
        "arbitrary",
        "consideration",
        "well-bred",
        "awkward",
        "ashamed",
        "rigidly",
        "considerate",
        "technologies",
        "revised",
        "households",
        "column",
        "snobbish",
        "old-fashioned",
        "remote",
        "exclude",
        "criticisms",
        "durable",
        "memorized",
        "memorizing",
        "exercised",
        "rooted",
        "updating",
        "founding",
        "institute",
        "enormously",
        "lasting",
        "guidance",
        "unfamiliar",
        "contribution",
        "fifty-year-old",
        "readers",
        "one's",
        "pointed",
        "code",
      ],
      questions: [
        [
          [
            "What was the purpose of many nineteenth-century etiquette books, according to the writer?",
            "按作者的说法，许多十九世纪礼仪书的目的是什么？",
          ],
          ["To show readers how to appear to belong to a higher class", "教读者怎样显得属于更高的阶层"],
          [
            ["To make other people comfortable", "让别人感到舒适"],
            ["To teach readers how to use the telephone", "教读者怎样使用电话"],
          ],
          [
            '"Many nineteenth-century etiquette books were designed above all to show readers how to appear to belong to a higher class."',
            "许多十九世纪的礼仪书首先是为了教读者如何显得属于更高的阶层。",
          ],
        ],
        [
          [
            "Why did Post's principle help readers in situations her book did not cover?",
            "为什么波斯特的原则能帮助读者应对书中没写到的情况？",
          ],
          ["They could ask what would be kind and considerate", "他们可以问自己怎样做才是友善体贴的"],
          [
            ["She gave a rule for every possible situation", "她为每种可能的情况都给了一条规则"],
            ["She told readers to write to her", "她让读者写信给她"],
          ],
          [
            '"This idea allowed readers to work out what to do in situations the book did not cover: they could ask what would be kind and considerate."',
            "这个想法让读者能在书中没写到的情况下想出该怎么做：他们可以问自己怎样做才友善体贴。",
          ],
        ],
        [
          ["How does the writer treat the criticisms of etiquette books in the fifth paragraph?", "作者在第五段怎样对待对礼仪书的批评？"],
          [
            "The writer accepts that they have some force but argues that Post's central idea lasts",
            "作者承认它们有一定道理，但认为波斯特的核心思想经久不衰",
          ],
          [
            ["The writer rejects them completely", "作者完全驳斥了它们"],
            ["The writer agrees that Post's book was useless", "作者同意波斯特的书毫无用处"],
          ],
          [
            '"These criticisms have some force. Yet Post\'s central idea has proved durable."',
            "这些批评有一定道理。但波斯特的核心思想已证明是经久不衰的。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-less-but-better",
      title: ["Less, but Better", "少，但更好"],
      body: `In 1955, a young German architect named Dieter Rams joined Braun, a company in Frankfurt that made radios, record players and electric razors. He was hired to design the interiors of its offices, but he soon began to work on its products, and in 1961 he became the head of its design department, a position he held for more than three decades. During that time, Rams and his colleagues produced hundreds of objects, from radios and calculators to coffee makers, clocks and hair dryers, that are now regarded as classics of twentieth-century design.

What made these objects distinctive was their restraint. At a time when many radios and record players were built into heavy wooden cabinets, decorated to look like furniture, Braun's products were plain and light, often white or gray, with controls arranged in clear, simple patterns. One of the earliest, a radio and record player designed in 1956 with Hans Gugelot, had a clear plastic lid that let the user see the machine inside, rather than hiding it in a box. Critics at the time found some of these products cold, and one nickname for the record player compared it to a glass coffin from a fairy tale. Yet the style proved enormously influential.

Around 1980, worried that the world was filled with objects that were confusing, wasteful and badly made, Rams set down his ideas as ten principles of good design. Good design, he argued, should be innovative and useful, and it should be beautiful, since objects that people use every day affect their well-being. It should make a product easy to understand, so that its purpose and operation are clear without long instructions. It should be honest, not making a product seem more powerful or valuable than it is. It should be unobtrusive, leaving room for the user rather than drawing attention to itself. It should be long-lasting, avoiding fashions that quickly look out of date. It should be thorough down to the last detail, it should be concerned with the environment, and, finally, there should be as little design as possible. He summed up his approach in three German words, usually translated as less, but better.

The last principle is easily misunderstood. Rams did not mean that objects should be empty or bare for the sake of appearance. He meant that everything unnecessary should be removed so that what remains can do its job clearly. Simplicity of this kind is not a lack of effort but the result of a great deal of effort: it is much harder to make a simple object that works well than a complicated one that works badly.

Rams's concern with lasting quality led him to criticize a culture of constant replacement. One of his designs, a system of shelves first produced in 1960 by the furniture company Vitsoe, is still being made, and parts bought decades apart can be combined, so that owners can add to their shelves or move them to a new home instead of throwing them away. He has said that he regrets some of the excess produced by the design profession, and he has argued that designers share responsibility for the waste of resources.

His influence is easy to see in the objects many people use today. Designers at Apple, including its long-time head of design, Jonathan Ive, have spoken of their admiration for his work, and some Apple products closely echo Braun designs of decades earlier, from the shape of a portable music player to the layout of a calculator on a phone screen. Rams himself has responded to this with generous approval.

The principles are not a formula that guarantees good results; every design involves judgments about particular people and purposes. But they offer a useful set of questions for anyone who makes things, whether objects, buildings, software or even pieces of writing. Is this useful? Is it clear? Is it honest? Will it last? And is there anything here that could be taken away?`,
      grammar: ["illogical-comparisons"],
      names: [
        "German",
        "Dieter",
        "Rams",
        "Rams's",
        "Braun",
        "Braun's",
        "Frankfurt",
        "Hans",
        "Gugelot",
        "Vitsoe",
        "Apple",
        "Jonathan",
        "Ive",
      ],
      glossed: [
        "architect",
        "named",
        "razors",
        "interiors",
        "colleagues",
        "calculators",
        "calculator",
        "makers",
        "dryers",
        "classics",
        "twentieth-century",
        "distinctive",
        "restraint",
        "cabinets",
        "decorated",
        "lid",
        "nickname",
        "coffin",
        "fairy",
        "enormously",
        "influential",
        "confusing",
        "wasteful",
        "principles",
        "innovative",
        "well-being",
        "operation",
        "unobtrusive",
        "long-lasting",
        "thorough",
        "summed",
        "translated",
        "misunderstood",
        "bare",
        "unnecessary",
        "simplicity",
        "lasting",
        "criticize",
        "constant",
        "replacement",
        "excess",
        "profession",
        "designers",
        "long-time",
        "admiration",
        "closely",
        "echo",
        "portable",
        "layout",
        "generous",
        "approval",
        "formula",
        "guarantees",
        "judgments",
        "user",
        "powerful",
        "sake",
        "appearance",
        "buildings",
      ],
      questions: [
        [
          [
            "How did Braun's products differ from many radios and record players of the time?",
            "博朗的产品与当时许多收音机和唱机有什么不同？",
          ],
          ["They were plain and light, instead of being built into decorated wooden cabinets", "它们朴素轻便，而不是装在有装饰的木柜里"],
          [
            ["They were larger and heavier", "它们更大更重"],
            ["They were made to look like furniture", "它们被做成家具的样子"],
          ],
          [
            '"At a time when many radios and record players were built into heavy wooden cabinets, decorated to look like furniture, Braun\'s products were plain and light."',
            "当时许多收音机和唱机装在笨重的木柜里，装饰得像家具，而博朗的产品朴素轻便。",
          ],
        ],
        [
          ['What did Rams mean by "as little design as possible"?', "拉姆斯所说的“尽可能少的设计”是什么意思？"],
          ["Removing everything unnecessary so that what remains does its job clearly", "去掉一切不必要的东西，让剩下的部分清楚地发挥作用"],
          [
            ["That designers should do as little work as possible", "设计师应该尽量少干活"],
            ["That objects should look empty", "物品应该看起来空空的"],
          ],
          [
            '"He meant that everything unnecessary should be removed so that what remains can do its job clearly."',
            "他的意思是应该去掉一切不必要的东西，让剩下的部分能清楚地发挥作用。",
          ],
        ],
        [
          ["Why does the writer mention the shelves first produced in 1960?", "作者为什么提到1960年首次生产的书架？"],
          [
            "As an example of Rams's concern with lasting quality rather than constant replacement",
            "作为拉姆斯重视持久品质、反对不断更换的例子",
          ],
          [
            ["To show that Rams also designed buildings", "说明拉姆斯也设计建筑"],
            ["To argue that old furniture is always better", "论证旧家具总是更好"],
          ],
          [
            '"Rams\'s concern with lasting quality led him to criticize a culture of constant replacement. One of his designs, a system of shelves... is still being made."',
            "拉姆斯对持久品质的关注使他批评不断更换的文化。他的一个设计，一套书架……至今仍在生产。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-worth-a-special-journey",
      title: ["Worth a Special Journey", "值得专程前往"],
      body: `In 1900, there were only a few thousand cars in France, and driving one was an adventure. Roads were poor, signs were few, and a driver who needed fuel, a mechanic or a room for the night had to find them without help. That year, two brothers, André and Édouard Michelin, who ran a company making tires, published a small red guide for drivers and gave it away free. It contained maps, instructions for changing a tire, and lists of places where drivers could buy fuel, find a mechanic, eat or sleep. The brothers' reasoning was simple: the more people drove, the more tires they would buy.

For twenty years the guide was free. According to a story told by the company, André Michelin changed this after he visited a tire shop and saw copies of the guide being used to prop up a workbench. Concluding that people did not respect what they got for nothing, the company began to sell the guide in 1920. Around the same time, it began to give more attention to restaurants, and it hired inspectors to visit them in secret.

In 1926, the guide began to award a star to restaurants of high quality, and in 1931 it introduced a scale of one, two and three stars. In 1936 it published the definitions that are still used today, in slightly different words. One star marked a very good restaurant in its category. Two stars meant excellent cooking that was worth a detour. Three stars meant exceptional cooking that was worth a special journey. The definitions reflected the guide's origins: they described food in terms of travel, of how far a driver should be willing to go to eat it.

The method of the guide became as famous as its stars. Its inspectors are full-time employees, usually with professional experience in restaurants or hotels. They eat anonymously, pay their bills like ordinary customers, and visit a restaurant several times before a decision about a star is made. The guide says that its judgments are based on the quality of the ingredients, the skill of the cooking, the harmony of flavors, the personality of the chef as expressed in the food, and consistency over time. The decor and service, it says, are not taken into account in awarding stars, although critics have often argued that formal, expensive restaurants have been favored.

Over the decades, the stars acquired enormous influence. Gaining a star can bring a restaurant fame and customers from around the world; losing one can be a heavy blow to a chef's reputation and business. Some chefs have spoken of the pressure of trying to maintain a standard that may be checked at any meal, on any day, by a diner they cannot identify. A few have even asked to be removed from the guide so that they could cook with more freedom. In 2017, the French chef Sébastien Bras, whose restaurant had held three stars for almost two decades, made such a request, saying that he wanted to cook without wondering whether every dish would please an inspector.

The guide has also changed. Once focused almost entirely on France and on a particular style of formal French cooking, it now covers cities on several continents and has awarded stars to street food stalls in Singapore and Hong Kong and to small, simple restaurants elsewhere. Supporters say that this shows the guide's standards are about quality, not luxury. Critics reply that the guide's choices about which cities to cover depend partly on agreements with tourism authorities.

The story of the Michelin guide is a story about how quality is judged, and about the power of those who judge it. A list made to sell tires became one of the most important authorities on food in the world, and its stars came to mean far more than its founders could have imagined. Whether a single guide should hold so much influence is a fair question; that it does is a sign of how much people want someone they trust to tell them what is worth their time.`,
      grammar: ["illogical-comparisons"],
      names: [
        "France",
        "French",
        "André",
        "Édouard",
        "Michelin",
        "Sébastien",
        "Bras",
        "Singapore",
        "Hong",
        "Kong",
        "brothers'",
        "guide's",
        "chef's",
      ],
      glossed: [
        "fuel",
        "mechanic",
        "tires",
        "tire",
        "reasoning",
        "prop",
        "workbench",
        "concluding",
        "inspectors",
        "inspector",
        "award",
        "awarding",
        "awarded",
        "definitions",
        "category",
        "detour",
        "exceptional",
        "willing",
        "full-time",
        "employees",
        "professional",
        "anonymously",
        "judgments",
        "ingredients",
        "harmony",
        "flavors",
        "consistency",
        "decor",
        "formal",
        "favored",
        "acquired",
        "enormous",
        "blow",
        "reputation",
        "maintain",
        "diner",
        "identify",
        "stalls",
        "supporters",
        "luxury",
        "partly",
        "tourism",
        "authorities",
        "founders",
        "scale",
        "marked",
      ],
      questions: [
        [
          ["Why did the Michelin brothers give their guide away free?", "米其林兄弟为什么免费赠送他们的指南？"],
          ["The more people drove, the more tires the company would sell", "开车的人越多，公司卖出的轮胎就越多"],
          [
            ["They wanted to become famous chefs", "他们想成为著名厨师"],
            ["The government paid them to do it", "政府付钱让他们这么做"],
          ],
          [
            '"The brothers\' reasoning was simple: the more people drove, the more tires they would buy."',
            "兄弟俩的理由很简单：开车的人越多，他们买的轮胎就越多。",
          ],
        ],
        [
          ["What does the writer suggest about the wording of the definitions of stars?", "作者对星级定义的措辞有什么看法？"],
          ["They describe food in terms of travel, reflecting the guide's origins", "它们用旅行来描述食物，反映了指南的起源"],
          [
            ["They were copied from a cookbook", "它们抄自一本食谱"],
            ["They were written by chefs", "它们是厨师写的"],
          ],
          [
            '"The definitions reflected the guide\'s origins: they described food in terms of travel."',
            "这些定义反映了指南的起源：它们用旅行来描述食物。",
          ],
        ],
        [
          ["Why does the writer mention Sébastien Bras?", "作者为什么提到塞巴斯蒂安·布拉斯？"],
          ["As an example of the pressure that stars can put on chefs", "作为星级给厨师带来压力的例子"],
          [
            ["To show that three stars are easy to win", "说明三星很容易获得"],
            ["To prove that the guide's inspectors are unfair", "证明指南的检查员不公平"],
          ],
          [
            'Bras "wanted to cook without wondering whether every dish would please an inspector."',
            "布拉斯想在做菜时不必担心每道菜是否能让检查员满意。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-twenty-ways-to-write-one-character",
      title: ["Twenty Ways to Write One Character", "一个字的二十种写法"],
      body: `In the spring of the year 353, in the hills near what is now the city of Shaoxing in eastern China, a group of about forty scholars and officials gathered at a place called the Orchid Pavilion for a spring festival. They sat along the banks of a winding stream, and small cups were floated down the water. When a cup stopped in front of a guest, that guest was expected to compose a poem, or else pay a playful penalty. By the end of the day, the guests had written thirty-seven poems. Their host, Wang Xizhi, an official and already a well-known calligrapher, was asked to write a preface for the collection.

The preface he wrote is a short piece of 324 characters, in twenty-eight lines. It begins by describing the beauty of the day, the clear sky, the gentle wind, the tall bamboo and the pleasure of the company. Then its mood changes. Wang reflects that such moments pass quickly, that what people enjoy today soon becomes the past, and that the people of the future will look back on his generation as he looks back on those who came before. The text ends by saying that later readers, too, will be moved when they read these words. It is regarded as one of the finest short pieces of prose in classical Chinese.

Its fame, however, rests above all on the handwriting. Wang Xizhi has been called the sage of calligraphy, and the Preface to the Orchid Pavilion Collection is considered his masterpiece and, by many, the greatest single work of running script, a style that is faster and more fluid than formal script, with characters that flow into one another. It was written quickly, in a single session, and it contains corrections and crossed-out characters, as a draft would. Yet critics over many centuries have praised its balance, its rhythm and its natural ease. One feature in particular is often pointed out. The character zhi, a common grammatical word, appears about twenty times in the text, and each time it is written differently, varying in size, shape and the movement of the brush, without ever looking forced. For students of calligraphy, this is a lesson that mastery does not mean making every example the same; it means controlling the brush so completely that each one can respond to its place on the page.

No one today can see the original. According to a well-known account, the emperor Taizong of the Tang dynasty, a passionate admirer of Wang's calligraphy, obtained the work in the seventh century, reportedly by sending an official to trick it out of the hands of a monk who owned it. Taizong had skilled copyists make careful tracings and copies, and when he died in 649, the original is said to have been buried with him. What survives are copies made by Tang craftsmen, some of them so precise that they reproduce the thickness and speed of each stroke, together with rubbings taken from stone carvings of the text. One of the most admired copies is kept in the Palace Museum in Beijing.

The absence of the original has led to debate. In 1965, the scholar and writer Guo Moruo argued that the text itself, and not only the surviving copies, might not be Wang's work at all, because its style of language and writing seemed to him too late for the fourth century. His argument provoked a vigorous response, and most scholars today continue to accept the traditional attribution, though questions remain about how closely the copies reflect the lost original.

The Preface has been studied, copied and imitated by calligraphers for more than a thousand years, and copying it remains a central part of training in Chinese calligraphy. Its lasting influence shows a particular idea of quality: that the highest skill is not rigid perfection but freedom that comes from complete control, so that what looks easy and natural is in fact the result of a lifetime of practice.`,
      grammar: ["illogical-comparisons"],
      names: [
        "Shaoxing",
        "China",
        "Chinese",
        "Orchid",
        "Pavilion",
        "Wang",
        "Xizhi",
        "Wang's",
        "Preface",
        "Collection",
        "Taizong",
        "Tang",
        "Palace",
        "Museum",
        "Beijing",
        "Guo",
        "Moruo",
        "zhi",
      ],
      glossed: [
        "scholars",
        "officials",
        "winding",
        "floated",
        "compose",
        "playful",
        "penalty",
        "well-known",
        "calligrapher",
        "calligraphers",
        "preface",
        "bamboo",
        "reflects",
        "readers",
        "finest",
        "prose",
        "classical",
        "handwriting",
        "sage",
        "masterpiece",
        "script",
        "fluid",
        "formal",
        "session",
        "corrections",
        "crossed-out",
        "draft",
        "rhythm",
        "pointed",
        "grammatical",
        "varying",
        "forced",
        "mastery",
        "dynasty",
        "passionate",
        "admirer",
        "obtained",
        "reportedly",
        "trick",
        "monk",
        "copyists",
        "tracings",
        "buried",
        "craftsmen",
        "precise",
        "reproduce",
        "thickness",
        "stroke",
        "rubbings",
        "carvings",
        "admired",
        "absence",
        "surviving",
        "provoked",
        "vigorous",
        "attribution",
        "closely",
        "imitated",
        "lasting",
        "rigid",
        "lifetime",
        "differently",
        "scholar",
        "perfection",
      ],
      questions: [
        [
          ["Why was Wang Xizhi asked to write the preface?", "为什么请王羲之写序？"],
          ["He was the host and already a well-known calligrapher", "他是主人，而且已经是知名书法家"],
          [
            ["He had written the most poems that day", "那天他写的诗最多"],
            ["The emperor ordered him to", "皇帝命令他写"],
          ],
          [
            '"Their host, Wang Xizhi, an official and already a well-known calligrapher, was asked to write a preface for the collection."',
            "他们的主人王羲之是一位官员，也已是知名书法家，被请来为诗集作序。",
          ],
        ],
        [
          ["What lesson do students draw from the many ways the character zhi is written?", "学书法的人从“之”字的多种写法中得到什么启示？"],
          [
            "Mastery means controlling the brush so well that each character can vary naturally",
            "精通意味着对笔的控制好到每个字都能自然变化",
          ],
          [
            ["Every character should be written exactly the same way", "每个字都应该写得一模一样"],
            ["Common words do not matter in calligraphy", "常用字在书法中不重要"],
          ],
          [
            '"Mastery does not mean making every example the same; it means controlling the brush so completely that each one can respond to its place on the page."',
            "精通并不意味着每个字都写得一样，而是对笔的控制如此彻底，以至于每个字都能与它在纸上的位置相呼应。",
          ],
        ],
        [
          ["How is the passage organized?", "这篇文章是怎样组织的？"],
          [
            "It moves from the gathering and the text to the handwriting, the lost original and the debate",
            "它从聚会和文本讲到书法、失传的原作和争论",
          ],
          [
            ["It compares Wang Xizhi with European painters", "它把王羲之与欧洲画家相比较"],
            ["It gives instructions for writing calligraphy", "它给出写书法的步骤"],
          ],
          [
            'The writer describes the gathering, then the text, then says "its fame, however, rests above all on the handwriting", then that "no one today can see the original", and then the "debate."',
            "作者先描述聚会，再讲文本，然后说它的名声首先在于书法，接着说今天没有人能看到原作，最后讲争论。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-the-power-of-a-checklist",
      title: ["The Power of a Checklist", "清单的力量"],
      body: `On 30 October 1935, the United States Army held a test flight of a new bomber built by the Boeing company. The plane was larger and more complex than any before it, and it was expected to win the army's contract easily. Shortly after takeoff, it climbed steeply, stalled and crashed. The investigation found that the experienced pilots had forgotten to release a lock that held the plane's control surfaces in place while it was on the ground. Some newspapers concluded that the plane was simply too complicated for anyone to fly.

The response of a group of test pilots was not to demand more training or a simpler plane. Instead, they wrote a checklist: a short card listing the steps to be checked before takeoff, before landing and at other critical moments. The idea was not that pilots did not know these steps, but that in a complex machine, even experts could forget a single simple step under pressure. With the checklist, the army's pilots flew the new plane for millions of kilometers without a serious accident of the same kind, and checklists became a standard part of flying.

Seventy years later, a surgeon in Boston, Atul Gawande, wondered whether the same approach could help in hospitals. Operations had become extraordinarily complex, involving teams of surgeons, nurses and other staff, and studies suggested that a significant share of the harm that patients suffered after surgery could be prevented. With a team working for the World Health Organization, Gawande and his colleagues developed a short checklist of nineteen items to be used at three points: before a patient is put to sleep, before the first cut, and before the patient leaves the operating room. Some items were basic, such as confirming the patient's identity and which part of the body was to be operated on. Others were designed to make the team talk to each other: each member had to introduce themselves by name and role, and the team had to discuss what might go wrong.

The checklist was tested in eight hospitals in eight cities around the world, rich and poor, from London and Seattle to New Delhi and Ifakara, in Tanzania. The results, published in 2009, were striking. In nearly four thousand patients before the checklist and a similar number after it, the rate of serious complications fell from eleven percent to seven percent, and the death rate after surgery fell from about one and a half percent to less than one percent. The checklist cost almost nothing and took only a few minutes to use.

Not every study has found such large effects. When the Canadian province of Ontario required all of its hospitals to use a surgical checklist, a study published in 2014 found no significant fall in deaths or complications. Researchers who examined the difference suggested that the way a checklist is introduced matters a great deal. In the first study, teams were trained, and the checklist was used as a real conversation. Where it is imposed from above and treated as a form to be filled in, people may tick the boxes without paying attention, and it achieves little.

This contrast points to what a checklist really is. It is not a substitute for skill or judgment; no list can tell a surgeon how to perform a difficult operation. Its value lies in handling the simple, predictable steps that skilled people are most likely to skip because they seem too obvious, and in making it normal for every member of a team, including the most junior, to speak up. A checklist protects experts not from their ignorance but from their confidence.

The lesson reaches beyond hospitals and aircraft. In any work that is complex and important, from building construction to cooking in a busy restaurant kitchen, doing things well depends not only on knowing what to do but on reliably doing it every time. A good checklist, used well, is one of the simplest tools for turning knowledge into reliable practice.`,
      grammar: ["illogical-comparisons"],
      names: [
        "October",
        "United",
        "States",
        "Army",
        "Boeing",
        "Boston",
        "Atul",
        "Gawande",
        "World",
        "Health",
        "Organization",
        "London",
        "Seattle",
        "New",
        "Delhi",
        "Ifakara",
        "Tanzania",
        "Canadian",
        "Ontario",
        "army's",
        "plane's",
        "patient's",
      ],
      glossed: [
        "bomber",
        "complex",
        "contract",
        "takeoff",
        "steeply",
        "stalled",
        "crashed",
        "investigation",
        "concluded",
        "checklist",
        "checklists",
        "critical",
        "extraordinarily",
        "staff",
        "significant",
        "surgery",
        "colleagues",
        "confirming",
        "identity",
        "operated",
        "operating",
        "tested",
        "striking",
        "complications",
        "province",
        "surgical",
        "trained",
        "imposed",
        "tick",
        "achieves",
        "substitute",
        "judgment",
        "predictable",
        "skip",
        "junior",
        "ignorance",
        "construction",
        "reliably",
        "reliable",
        "shortly",
        "listing",
      ],
      questions: [
        [
          ["Why did the test pilots write a checklist after the crash?", "试飞员为什么在事故后编写了清单？"],
          [
            "Even experts can forget a simple step under pressure in a complex machine",
            "在复杂的机器上，即使专家在压力下也可能忘记一个简单的步骤",
          ],
          [
            ["The pilots had not been trained", "飞行员没有受过训练"],
            ["The army wanted a simpler plane", "军队想要更简单的飞机"],
          ],
          [
            '"The idea was not that pilots did not know these steps, but that in a complex machine, even experts could forget a single simple step under pressure."',
            "这个想法并不是说飞行员不知道这些步骤，而是在复杂的机器上，即使专家在压力下也可能忘记一个简单的步骤。",
          ],
        ],
        [
          ["Why might the Ontario study have found no significant effect?", "安大略的研究为什么可能没有发现显著效果？"],
          [
            "The checklist may have been imposed and treated as a form rather than a real conversation",
            "清单可能是强加的，被当作表格而不是真正的交流",
          ],
          [
            ["Ontario's surgeons were already perfect", "安大略的外科医生已经很完美"],
            ["The checklist used in Ontario had no items", "安大略用的清单没有任何条目"],
          ],
          [
            '"Where it is imposed from above and treated as a form to be filled in, people may tick the boxes without paying attention, and it achieves little."',
            "如果它是自上而下强加的，被当作要填写的表格，人们可能不加注意地打勾，它就收效甚微。",
          ],
        ],
        [
          [
            'What does the writer mean by "A checklist protects experts not from their ignorance but from their confidence"?',
            "作者说“清单保护专家的不是他们的无知，而是他们的自信”是什么意思？",
          ],
          ["Skilled people tend to skip obvious steps because they feel sure of themselves", "熟练的人因为自信，往往会跳过显而易见的步骤"],
          [
            ["Experts know less than they think", "专家知道的比他们以为的少"],
            ["Confident people should not be surgeons", "自信的人不应该当外科医生"],
          ],
          [
            'Its value lies in "handling the simple, predictable steps that skilled people are most likely to skip because they seem too obvious."',
            "它的价值在于处理那些熟练的人最可能因为太显而易见而跳过的简单、可预见的步骤。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-hands-to-work",
      title: ["Hands to Work", "双手用来劳作"],
      body: `In 1774, a small group of English believers led by a woman named Ann Lee arrived in New York. They belonged to a religious movement whose members were known as Shakers, because of the energetic movements of their worship, and they settled near Albany, in the state of New York. Over the following decades, the movement grew, and by the middle of the nineteenth century there were several thousand Shakers living in about twenty communities, from Maine to Kentucky. Members lived together in large households, shared their property, treated men and women as equals in the leadership of the community, and did not marry. Their numbers depended on new members joining and on children who were taken in and raised in the communities.

The Shakers believed that work was a form of worship. A saying attributed to Ann Lee urged members to give their hands to work and their hearts to God, and craftsmanship was regarded as a spiritual discipline. Whatever was made should be made as well as possible, because it was made for God and for the community, not for display. This belief shaped everything they produced, from buildings to tools and furniture.

Shaker furniture is now admired around the world for its simplicity, and the reasons for that simplicity are revealing. The Shakers rejected decoration that served no purpose, which they regarded as a form of pride. Yet their furniture is not plain because it was made carelessly. On the contrary, it reflects great care in proportion, choice of wood and construction. Their chairs are light and strong, with tall backs made of thin horizontal pieces, and seats woven from cloth tape or other materials. Their famous oval boxes, made of thin strips of maple bent around a form and joined with small pointed fingers of wood held by copper pins, fit inside one another in sets. The walls of their rooms were lined with rails of wooden pegs, on which chairs, clothing and tools could be hung, keeping the floors clear for cleaning.

The Shakers were also practical inventors and careful businesspeople. They are often credited with introducing or improving many useful objects, including the flat broom and the sale of garden seeds in small paper packets, though the origin of some of these claims is uncertain. They sold seeds, medicines, chairs and boxes to the outside world, and their products had a reputation for honesty and quality. A Shaker community in New York produced chairs in large numbers for sale, and published catalogs so that customers could order them.

Because Shakers did not have children of their own, their survival depended on attracting new members, and after the middle of the nineteenth century this became more and more difficult. As the country industrialized, the life of a rural religious community became less attractive, and many communities closed. Today only one community remains, at Sabbathday Lake in Maine, with a very small number of members.

Yet the influence of Shaker work has outlasted the communities that produced it. In the twentieth century, designers and collectors came to admire Shaker furniture as an early example of the idea that form should follow function. Museums display it, and original pieces sell for high prices. Furniture makers still produce copies of Shaker chairs and boxes, and the style has influenced designers from Scandinavia to Japan.

There is some irony in this. Objects made in a spirit of humility, to serve their purpose and to honor God, have become valuable collector's items and fashionable decoration. But the lasting appeal of Shaker work suggests that its makers understood something about quality that remains true. An object made with care, without unnecessary ornament, and designed around the way it will actually be used can satisfy people long after the beliefs that inspired it have faded from everyday life.`,
      grammar: ["illogical-comparisons"],
      names: [
        "English",
        "Ann",
        "Lee",
        "New",
        "York",
        "Shakers",
        "Shaker",
        "Albany",
        "Maine",
        "Kentucky",
        "God",
        "Sabbathday",
        "Lake",
        "Scandinavia",
        "Japan",
        "collector's",
      ],
      glossed: [
        "believers",
        "named",
        "religious",
        "energetic",
        "worship",
        "settled",
        "households",
        "equals",
        "leadership",
        "attributed",
        "urged",
        "craftsmanship",
        "spiritual",
        "discipline",
        "shaped",
        "admired",
        "simplicity",
        "revealing",
        "decoration",
        "carelessly",
        "contrary",
        "proportion",
        "construction",
        "horizontal",
        "woven",
        "tape",
        "oval",
        "strips",
        "maple",
        "pointed",
        "copper",
        "pins",
        "lined",
        "rails",
        "businesspeople",
        "credited",
        "broom",
        "packets",
        "uncertain",
        "reputation",
        "catalogs",
        "attracting",
        "industrialized",
        "rural",
        "attractive",
        "outlasted",
        "designers",
        "collectors",
        "makers",
        "irony",
        "humility",
        "fashionable",
        "lasting",
        "appeal",
        "unnecessary",
        "ornament",
        "inspired",
        "faded",
        "buildings",
        "backs",
        "honesty",
        "survival",
      ],
      questions: [
        [
          ["Why did the Shakers believe things should be made as well as possible?", "震颤派为什么认为东西应该做得尽可能好？"],
          [
            "Because work was a form of worship, and things were made for God and the community",
            "因为劳动是一种敬拜，东西是为上帝和社区而做的",
          ],
          [
            ["Because they wanted to become rich", "因为他们想发财"],
            ["Because the law required high quality", "因为法律要求高质量"],
          ],
          [
            '"Whatever was made should be made as well as possible, because it was made for God and for the community, not for display."',
            "凡是做出来的东西都应该做得尽可能好，因为它是为上帝和社区而做的，而不是为了炫耀。",
          ],
        ],
        [
          ["What point does the writer make about the simplicity of Shaker furniture?", "作者对震颤派家具的简朴提出了什么观点？"],
          ["It was plain by choice, not because it was made carelessly", "它的朴素是有意的，而不是因为做得马虎"],
          [
            ["It was simple because the Shakers lacked tools", "它简单是因为震颤派缺少工具"],
            ["It was copied from Japanese furniture", "它是模仿日本家具的"],
          ],
          [
            '"Their furniture is not plain because it was made carelessly. On the contrary, it reflects great care."',
            "他们的家具朴素并不是因为做得马虎。恰恰相反，它体现了极大的用心。",
          ],
        ],
        [
          ["What irony does the writer point out in the last paragraph?", "作者在最后一段指出了什么反讽？"],
          [
            "Objects made in humility have become valuable collector's items and fashionable decoration",
            "怀着谦卑之心做出的物品，成了昂贵的收藏品和时髦的装饰",
          ],
          [
            ["The Shakers sold more chairs than any other company", "震颤派卖出的椅子比任何公司都多"],
            ["Shaker furniture is now cheap", "震颤派家具现在很便宜"],
          ],
          [
            '"Objects made in a spirit of humility... have become valuable collector\'s items and fashionable decoration."',
            "怀着谦卑精神做出的物品……成了昂贵的收藏品和时髦的装饰。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-nobody-knows-how-to-make-a-pencil",
      title: ["Nobody Knows How to Make a Pencil", "没有人知道怎样做一支铅笔"],
      body: `In 1958, an American writer named Leonard Read published a short essay called I, Pencil. It was written in the voice of an ordinary wooden pencil, which tells the reader its family history, and it made a surprising claim: that not a single person on earth knows how to make it.

The pencil begins by describing its parts. Its wood, it says, comes from cedar trees grown in northern California and Oregon. The trees must be cut down, which requires saws, trucks and ropes, each of which in turn requires mining, metalworking and many other skills. The logs are carried to a mill, where they are cut into small slabs and treated. The black center of the pencil, often called lead, is not lead at all but graphite, which in Read's account was mined in Ceylon, now Sri Lanka, and mixed with clay from Mississippi. The pencil's coat is several layers of lacquer. The metal band near the top is brass, made from copper and zinc. And the eraser, the pencil explains, is made not mainly of rubber but of a material produced from vegetable oil grown in the islands that are now Indonesia, mixed with other substances, including a kind of volcanic stone from Italy.

Each of these materials, the pencil points out, is produced by thousands of people, most of whom have never met and who do not know that they are contributing to a pencil. The miner in Sri Lanka, the logger in Oregon, the worker in the brass factory and the person who grows the oil plants each know a small part of the process. None of them knows the whole. Many of them, the pencil adds, would not choose to make pencils at all; they are doing their own work for their own reasons, and the pencil emerges from the combination of their efforts.

Read's purpose was political as well as descriptive. He used the pencil to argue that complex products emerge from the free cooperation of people across the world, coordinated by prices and markets rather than by any central plan. The essay became famous, especially after the economist Milton Friedman described it in a television series in 1980. Not everyone accepts Read's political conclusions. Critics point out that governments build the roads, ports and schools on which the pencil's journey depends, and that markets do not by themselves ensure fair treatment for the workers involved. But the basic observation, that no single person could make even a simple modern object from raw materials, is hard to dispute.

Half a century later, a design student in London put that observation to a practical test. In 2009, Thomas Thwaites decided to build an electric toaster from scratch, starting with raw materials. He took apart a cheap toaster that had cost him less than four pounds and found that it contained hundreds of parts, made of many materials. He then set out to make simplified versions himself. He traveled to an old mine to collect iron ore and tried to melt it into iron, using methods described in an ancient book. He tried to make plastic, and when that failed, he melted down pieces of old plastic instead. He obtained copper by a chemical method from water in a former mine. The project took him about nine months and cost more than a thousand pounds, and the result, a rough and odd-looking object, worked only very briefly when he connected it to electricity.

Thwaites's toaster and Read's pencil make the same point in different ways. The objects we use every day, which seem simple and cost very little, are the products of an enormous network of knowledge, skill and cooperation that no individual could reproduce. Recognizing this can change the way we look at ordinary things. A pencil on a desk is not merely a tool but the visible end of a vast human effort, and its low price conceals how much it would cost any one of us to make it alone.`,
      grammar: ["illogical-comparisons"],
      names: [
        "American",
        "Leonard",
        "Read",
        "Read's",
        "California",
        "Oregon",
        "Ceylon",
        "Sri",
        "Lanka",
        "Mississippi",
        "Indonesia",
        "Italy",
        "Milton",
        "Friedman",
        "London",
        "Thomas",
        "Thwaites",
        "Thwaites's",
        "pencil's",
      ],
      glossed: [
        "named",
        "essay",
        "cedar",
        "saws",
        "trucks",
        "ropes",
        "mining",
        "metalworking",
        "logs",
        "mill",
        "slabs",
        "graphite",
        "mined",
        "lacquer",
        "brass",
        "zinc",
        "substances",
        "volcanic",
        "contributing",
        "miner",
        "logger",
        "emerges",
        "emerge",
        "combination",
        "descriptive",
        "complex",
        "cooperation",
        "coordinated",
        "economist",
        "ports",
        "ensure",
        "raw",
        "dispute",
        "toaster",
        "scratch",
        "simplified",
        "ore",
        "melt",
        "melted",
        "ancient",
        "obtained",
        "odd-looking",
        "briefly",
        "enormous",
        "reproduce",
        "recognizing",
        "merely",
        "visible",
        "vast",
        "conceals",
        "reader",
        "surprising",
        "rough",
      ],
      questions: [
        [
          ["What surprising claim does the pencil make?", "这支铅笔提出了什么令人惊讶的说法？"],
          ["That not a single person knows how to make it", "没有一个人知道怎样制造它"],
          [
            ["That it was made by one skilled worker", "它是由一个熟练工人做的"],
            ["That it is made entirely of lead", "它完全是铅做的"],
          ],
          [
            '"It made a surprising claim: that not a single person on earth knows how to make it."',
            "它提出了一个令人惊讶的说法：世上没有一个人知道怎样制造它。",
          ],
        ],
        [
          ["How does the writer treat Read's political argument?", "作者怎样对待里德的政治论点？"],
          [
            "The writer reports criticism of it but says the basic observation is hard to dispute",
            "作者介绍了对它的批评，但认为其基本观察难以反驳",
          ],
          [
            ["The writer accepts it without question", "作者毫无保留地接受它"],
            ["The writer says the whole essay is false", "作者说整篇文章都是错的"],
          ],
          [
            '"Not everyone accepts Read\'s political conclusions... But the basic observation... is hard to dispute."',
            "并非每个人都接受里德的政治结论……但其基本观察……难以反驳。",
          ],
        ],
        [
          ["Why does the writer describe the toaster project?", "作者为什么描述烤面包机项目？"],
          ["To show the same point as the pencil through a practical test", "通过一次实际试验说明与铅笔同样的道理"],
          [
            ["To advise readers to build their own toasters", "建议读者自己做烤面包机"],
            ["To show that toasters are better than pencils", "说明烤面包机比铅笔好"],
          ],
          [
            "\"Thwaites's toaster and Read's pencil make the same point in different ways.\"",
            "思韦茨的烤面包机和里德的铅笔以不同的方式说明了同一个道理。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-what-makes-an-apology-work",
      title: ["What Makes an Apology Work", "怎样的道歉才有效"],
      body: `Almost everyone has received an apology that did not feel like one. A friend says that they are sorry if anyone was upset; a company regrets any inconvenience that may have been caused; a public figure says that mistakes were made, without saying by whom. Such statements use the language of apology while avoiding its substance, and people often find them more irritating than no apology at all. What, then, makes an apology effective?

In a study published in 2016, a team of researchers led by Roy Lewicki of Ohio State University tried to answer this question. Drawing on earlier work, they identified six elements that an apology can contain: an expression of regret; an explanation of what went wrong; an acknowledgment of responsibility; a declaration of repentance, that is, a promise not to repeat the offense; an offer to repair the damage; and a request for forgiveness. In two experiments involving more than seven hundred people, participants read apologies containing different combinations of these elements and judged how effective they were.

The results showed, first, that more elements generally made an apology more effective: apologies that included all six were rated highest, and those with only one or two were rated lowest. But the elements were not equally important. The single most important was the acknowledgment of responsibility, the clear statement that the mistake was the speaker's own. The second was an offer of repair, a willingness to do something to put things right. Explanations, expressions of regret and promises not to repeat the offense mattered somewhat less. The least important element was the request for forgiveness, which the researchers suggested may be because it asks something of the injured person rather than giving them something.

These findings help to explain why so many public apologies fail. A statement that something regrettable happened, or that someone is sorry for how another person feels, expresses regret without accepting responsibility. A statement that mistakes were made avoids naming who made them. Both leave out the element that people seem to value most. An apology that focuses on the speaker's feelings, or that quickly turns to explanations that sound like excuses, can also make matters worse.

The study had limitations. Participants read written apologies in imagined situations, not apologies delivered in person after real harm, and the researchers acknowledged that tone, timing and sincerity, which are hard to capture in writing, also matter. Other research suggests that an apology is more effective when it comes soon after the offense, but not so quickly that the injured person feels unheard, and that its value depends on whether the person apologizing is believed to mean it. An apology followed by the same behavior soon loses its force.

Apologies also have practical consequences. In medicine, for example, doctors and hospitals were long advised not to apologize to patients after errors, for fear that an apology would be used against them in court. Over the past few decades, many states in the United States have passed laws that prevent some expressions of sympathy or regret from being used as evidence, partly in the hope of encouraging honest communication with patients and their families. Some hospitals that adopted programs of openly acknowledging errors and offering compensation have reported fewer legal claims, although researchers continue to debate how much of the change these programs caused.

Saying sorry well is a skill, and like other skills it can be learned. The research suggests a simple guide: say clearly what you did wrong, accept that it was your responsibility, and offer to make it right. Explanations and promises can help, but only after those first steps. A good apology, in other words, is less about the words of regret than about the willingness to take responsibility and to act on it.`,
      grammar: ["illogical-comparisons"],
      names: ["Roy", "Lewicki", "Ohio", "State", "University", "United", "States", "speaker's"],
      glossed: [
        "apology",
        "apologies",
        "apologizing",
        "inconvenience",
        "statements",
        "substance",
        "irritating",
        "effective",
        "identified",
        "elements",
        "expression",
        "expressions",
        "acknowledgment",
        "declaration",
        "repentance",
        "offense",
        "forgiveness",
        "participants",
        "combinations",
        "generally",
        "rated",
        "willingness",
        "injured",
        "regrettable",
        "naming",
        "excuses",
        "limitations",
        "acknowledged",
        "acknowledging",
        "sincerity",
        "capture",
        "unheard",
        "errors",
        "sympathy",
        "partly",
        "communication",
        "openly",
        "compensation",
        "legal",
        "claims",
        "findings",
        "equally",
        "statement",
        "fewer",
      ],
      questions: [
        [
          ["Which element did the study find most important in an apology?", "研究发现道歉中最重要的要素是什么？"],
          ["Acknowledging responsibility for the mistake", "承认对错误负有责任"],
          [
            ["Asking for forgiveness", "请求原谅"],
            ["Explaining what went wrong", "解释哪里出了错"],
          ],
          [
            '"The single most important was the acknowledgment of responsibility, the clear statement that the mistake was the speaker\'s own."',
            "最重要的一项是承认责任，即清楚地说明错误是说话者自己的。",
          ],
        ],
        [
          ["Why might a request for forgiveness matter least?", "为什么请求原谅可能最不重要？"],
          ["It asks something of the injured person instead of giving them something", "它向受伤害的人索取，而不是给予"],
          [
            ["It is too long", "它太长了"],
            ["It always sounds false", "它听起来总是虚假的"],
          ],
          [
            'The researchers suggested this "may be because it asks something of the injured person rather than giving them something."',
            "研究人员认为，这可能是因为它向受伤害的人索取，而不是给予他们什么。",
          ],
        ],
        [
          ["What is the purpose of the fifth paragraph?", "第五段的目的是什么？"],
          ["To point out the limits of the study and add findings from other research", "指出这项研究的局限，并补充其他研究的发现"],
          [
            ["To show that the study proved everything about apologies", "说明这项研究证明了关于道歉的一切"],
            ["To describe how to write a letter", "描述怎样写信"],
          ],
          [
            '"The study had limitations. Participants read written apologies in imagined situations... Other research suggests..."',
            "这项研究有局限。参与者读的是想象情境中的书面道歉……其他研究表明……",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-manner-everything-in-its-place",
      title: ["Everything in Its Place", "各就各位"],
      body: `A busy restaurant kitchen at dinner time can look like chaos: cooks shouting orders, pans hissing, plates moving in every direction. Yet in a well-run kitchen, the apparent confusion hides a strict order, and much of that order can be traced to one man, the French chef Auguste Escoffier, who more than a century ago reorganized the way professional kitchens work.

Escoffier was born in 1846 in a village in the south of France, and he began working in his uncle's restaurant in Nice at the age of thirteen. During the war between France and Prussia in 1870, he served as a cook for the army, an experience that taught him how to feed large numbers of people efficiently and that, according to many accounts, influenced his later thinking about organization. In 1890, he went to London with the hotel manager César Ritz to run the kitchens of the new Savoy Hotel, and later of the Ritz in Paris and the Carlton in London, which became famous among the wealthiest travelers of the day.

The kitchens Escoffier inherited were often disorganized. Each cook might prepare a whole dish alone, from beginning to end, which caused delays and made it hard to produce many dishes at once. Escoffier divided the work into sections, each with its own responsibility and its own leader. One section prepared sauces, another fish, another roasted meats, another vegetables and soups, another cold dishes, and another desserts and pastries. Each section was led by a chef in charge of that station, and all of them answered to the head chef. A dish that needed several elements could now be prepared by several sections at the same time and assembled at the end, so that it reached the customer far faster. This structure, known as the kitchen brigade, borrowed its name and some of its discipline from the army, and it is still the basis of the organization of many professional kitchens.

Closely connected with this system is a practice summed up in a French phrase meaning everything in its place. Before service begins, each cook prepares and arranges everything that will be needed: vegetables cut, sauces made, ingredients measured, tools ready. When orders start to arrive, cooks do not have to stop to look for anything; they can concentrate on cooking. The idea is so useful that it has spread far beyond kitchens, and people in many professions now use the phrase to mean careful preparation before a task.

Escoffier also changed the food itself. In the nineteenth century, fine French cooking was famous for elaborate presentations, with dishes built into tall, decorative structures, some of which were more for display than for eating. Escoffier simplified both the dishes and the menus, insisting that food should taste of its ingredients and arrive hot. In 1903 he published a large cookbook containing about five thousand recipes, which became a standard reference for professional cooks and is still used today. He also created dishes that became famous, including a dessert of peaches, ice cream and raspberry sauce named after the Australian singer Nellie Melba.

He cared about the people in his kitchens as well. Kitchens of the time were hot, crowded and often rough places, and Escoffier tried to improve the behavior and status of his cooks. He discouraged shouting and rough language, insisted on clean uniforms and good hygiene, and worked to raise the reputation of cooking as a respected profession. In 1920 he became the first chef to receive France's highest honor, the Legion of Honor.

Escoffier's contribution shows that doing things well is often a matter of organization as much as talent. A brilliant cook working alone can make a wonderful dish; a well-organized kitchen can make hundreds of them, consistently, every night. What he understood was that excellence on a large scale depends on clear roles, careful preparation and respect for the people who do the work.`,
      grammar: ["illogical-comparisons"],
      names: [
        "French",
        "Auguste",
        "Escoffier",
        "Escoffier's",
        "France",
        "France's",
        "Nice",
        "Prussia",
        "London",
        "César",
        "Ritz",
        "Savoy",
        "Hotel",
        "Paris",
        "Carlton",
        "Australian",
        "Nellie",
        "Melba",
        "Legion",
        "Honor",
        "uncle's",
      ],
      glossed: [
        "chaos",
        "pans",
        "hissing",
        "well-run",
        "apparent",
        "confusion",
        "strict",
        "traced",
        "reorganized",
        "professional",
        "efficiently",
        "organization",
        "wealthiest",
        "travelers",
        "inherited",
        "disorganized",
        "delays",
        "sections",
        "roasted",
        "desserts",
        "dessert",
        "pastries",
        "station",
        "elements",
        "assembled",
        "brigade",
        "discipline",
        "closely",
        "summed",
        "ingredients",
        "measured",
        "concentrate",
        "professions",
        "elaborate",
        "presentations",
        "decorative",
        "simplified",
        "insisting",
        "insisted",
        "cookbook",
        "raspberry",
        "named",
        "crowded",
        "rough",
        "discouraged",
        "uniforms",
        "hygiene",
        "reputation",
        "profession",
        "contribution",
        "brilliant",
        "well-organized",
        "consistently",
        "excellence",
        "preparation",
        "scale",
      ],
      questions: [
        [
          ["How did Escoffier's system make dishes reach customers faster?", "埃斯科菲耶的制度怎样让菜更快地送到顾客面前？"],
          ["Several sections prepared parts of a dish at the same time", "几个部门同时准备一道菜的不同部分"],
          [
            ["Each cook made a whole dish alone", "每个厨师独自做完整道菜"],
            ["He made the dishes smaller", "他把菜做得更小"],
          ],
          [
            '"A dish that needed several elements could now be prepared by several sections at the same time and assembled at the end."',
            "一道需要多种组成部分的菜，现在可以由几个部门同时准备，最后组装起来。",
          ],
        ],
        [
          ["What is the benefit of having everything in its place before service?", "开餐前把一切准备就位有什么好处？"],
          ["Cooks do not have to stop to look for anything and can concentrate on cooking", "厨师不必停下来找东西，可以专心做菜"],
          [
            ["The kitchen looks cleaner to visitors", "厨房在访客看来更干净"],
            ["Fewer cooks are needed", "需要的厨师更少"],
          ],
          [
            '"When orders start to arrive, cooks do not have to stop to look for anything; they can concentrate on cooking."',
            "订单开始到来时，厨师不必停下来找任何东西，可以专心做菜。",
          ],
        ],
        [
          ["What contrast does the writer use in the last paragraph?", "作者在最后一段用了什么对比？"],
          ["Between a brilliant cook working alone and a well-organized kitchen", "独自工作的出色厨师与组织良好的厨房之间的对比"],
          [
            ["Between French and English food", "法国菜与英国菜之间的对比"],
            ["Between hot and cold dishes", "热菜与冷菜之间的对比"],
          ],
          [
            '"A brilliant cook working alone can make a wonderful dish; a well-organized kitchen can make hundreds of them, consistently, every night."',
            "一个独自工作的出色厨师能做出一道美味的菜；一个组织良好的厨房能每晚稳定地做出几百道。",
          ],
        ],
      ],
    }),
  ],
};
