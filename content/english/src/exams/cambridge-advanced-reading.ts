// The reading unit of Cambridge C1 Advanced: six long texts of about 650 to 800 words in the words of C1 and below,
// each with six questions of four options, as in Part 5 of C1 Advanced Reading and Use of English: a detail, the
// writer's opinion or attitude, the meaning of a phrase in context, what a word refers to, the writer's purpose in a
// part of the text, and the text as a whole. Every text is written for this course.

import { type ReadingUnitDef, t } from "@ga/content";
import { readingWords } from "../levels/c1/reading-words.ts";
import { passageMaker } from "../levels/pre-a1/reading-kit.ts";

const passage = passageMaker(readingWords, []);

const partFive = ["making-inferences", "authors-purpose", "tone-and-mood", "context-clues"];

/** caeReading is the reading unit of the Cambridge C1 Advanced course. */
export const caeReading: ReadingUnitDef = {
  id: "cae-reading",
  title: t("C1 Advanced Reading", "C1 Advanced 阅读"),
  passages: [
    passage({
      id: "cae-reading-the-book-nobody-can-read",
      title: ["The Book Nobody Can Read", "没人读得懂的书"],
      body: `Every few years, a headline announces that the Voynich manuscript has finally been decoded. Every few years, within days or weeks, the experts explain why it has not. I have followed this cycle long enough to have developed a routine: I read the claim, I wait, and I am rarely disappointed in my expectation of being disappointed. Yet I have never quite lost the hope that, one day, the headline will be true.

The manuscript itself is a small book of about two hundred and forty pages, made of animal skin and kept today in the rare book library of Yale University, which has made images of every page freely available online. It is written in a flowing, careful script that matches no known alphabet, and it is full of colored drawings. Many show plants, but botanists have been unable to identify most of them with any confidence. Others show circular charts that look astronomical, and a long section shows small human figures standing in pools of green liquid connected by pipes. Whatever the book is, it was clearly made with care, and it seems to have been meant to be read.

Its history can be traced back only in part. It takes its name from Wilfrid Voynich, a dealer in rare books who bought it in 1912 from a collection held by a religious order near Rome. A letter found inside it, written in 1665, claims that it once belonged to the Holy Roman Emperor Rudolf II, who was famous for collecting curiosities, and that he paid a large sum for it. That claim cannot be confirmed. What can be confirmed is the age of the material. In 2009, researchers at the University of Arizona used radiocarbon dating to show that the skin on which it is written was prepared in the early fifteenth century, between about 1404 and 1438. This does not tell us when the writing was added, but it makes the most popular theory of the twentieth century, that the book was a clever fake produced by Voynich himself, very difficult to believe.

The text has defeated some formidable minds. William Friedman, one of the most celebrated code-breakers of the Second World War, studied it for decades and concluded, without being able to prove it, that it might be written in an invented language rather than a code. Statistical studies have found that the frequency of its words follows patterns similar to those found in natural languages, which suggests that it is not random. At the same time, it has odd features that few languages share: the same word often appears two or three times in a row, and some words differ from their neighbors by only a single letter. In 2004, a British computer scientist, Gordon Rugg, showed that text with many of these features could be produced using a simple device from the sixteenth century, a card with holes cut in it, laid over a table of syllables. His work did not prove that the book is meaningless, but it showed that meaninglessness could not be ruled out.

This is the background against which each new solution must be judged, and it is why experts tend to greet them with weary patience. A convincing decipherment would need to do more than find a few words that seem to fit. It would need to provide a method that anyone could apply to any page and that would produce consistent, meaningful text. None of the claims made so far has met that standard. Most read plausible meanings into a handful of words and quietly ignore the rest.

It would be easy to conclude that the whole subject is a waste of time, and I understand people who do. But I find something valuable in it. The manuscript is a reminder of the limits of our knowledge, and of how strongly we want to find meaning even where there may be none. It is also an object lesson in how to test a claim: by asking not whether an explanation sounds good, but whether it works everywhere it should. If the book is ever read, it will be because someone has applied that lesson with more patience than the rest of us. Until then, I will keep reading the headlines, and keep waiting.`,
      names: [
        "Voynich",
        "Yale",
        "University",
        "Wilfrid",
        "Rome",
        "Holy",
        "Roman",
        "Emperor",
        "Rudolf",
        "II",
        "Arizona",
        "William",
        "Friedman",
        "Second",
        "World",
        "War",
        "British",
        "Gordon",
        "Rugg",
      ],
      glossed: [
        "headline",
        "headlines",
        "manuscript",
        "decoded",
        "routine",
        "flowing",
        "script",
        "botanists",
        "identify",
        "astronomical",
        "liquid",
        "pipes",
        "traced",
        "dealer",
        "religious",
        "curiosities",
        "confirmed",
        "radiocarbon",
        "fake",
        "formidable",
        "celebrated",
        "code-breakers",
        "statistical",
        "frequency",
        "random",
        "syllables",
        "meaningless",
        "meaninglessness",
        "weary",
        "convincing",
        "decipherment",
        "consistent",
        "plausible",
        "handful",
        "object",
        "freely",
        "alphabet",
        "colored",
        "drawings",
        "unable",
        "circular",
        "dating",
        "code",
        "ruled",
        "meanings",
      ],
      grammar: partFive,
      questions: [
        [
          ["How does the writer describe their own reaction to news of a solution?", "作者怎样描述自己对“破译成功”消息的反应？"],
          ["The writer expects to be let down but still hopes not to be.", "她预料会失望，但仍希望不会失望。"],
          [
            ["The writer has stopped reading such news because it is always false.", "她不再读这类消息，因为它们总是假的。"],
            ["The writer believes each new claim until experts reject it.", "她相信每个新说法，直到专家否定它。"],
            ["The writer is annoyed that experts reject claims so quickly.", "她恼火于专家这么快就否定新说法。"],
          ],
          [
            'The writer is "rarely disappointed in my expectation of being disappointed", yet has "never quite lost the hope that, one day, the headline will be true."',
            "作者说自己“预料会失望”，而这种预料很少落空；但“始终没有完全放弃希望”，觉得有一天这样的标题会是真的。",
          ],
        ],
        [
          ["Why does the writer mention the drawings of plants?", "作者为什么提到那些植物图画？"],
          ["To show that even the pictures cannot be clearly explained.", "说明连图画也无法得到清楚的解释。"],
          [
            ["To prove that the book was written by a botanist.", "证明这本书是一位植物学家写的。"],
            ["To suggest that the book is a guide to medicine.", "暗示这本书是一本医药指南。"],
            ["To explain why an emperor was willing to pay so much money for the book.", "解释为什么一位皇帝愿意花那么多钱买下这本书。"],
          ],
          [
            '"Many show plants, but botanists have been unable to identify most of them with any confidence."',
            "许多图画画的是植物，但植物学家无法有把握地辨认出其中大多数。",
          ],
        ],
        [
          ["What does *That claim* in the third paragraph refer to?", "第三段中的 *That claim* 指什么？"],
          ["The statement that Rudolf II owned the book and paid a lot for it.", "鲁道夫二世曾拥有此书并为之付了一大笔钱的说法。"],
          [
            ["The statement that Voynich bought the book in 1912.", "伏尼契在1912年买下此书的说法。"],
            ["The statement that the book was made in the fifteenth century.", "此书制作于十五世纪的说法。"],
            ["The statement that the book was a fake.", "此书是伪造品的说法。"],
          ],
          [
            'The letter "claims that it once belonged to the Holy Roman Emperor Rudolf II... and that he paid a large sum for it. That claim cannot be confirmed."',
            "那封信声称此书曾属于神圣罗马帝国皇帝鲁道夫二世，并说他为之付了一大笔钱。这个说法无法证实。",
          ],
        ],
        [
          ["What does the writer suggest about the radiocarbon dating?", "作者对放射性碳测年有什么看法？"],
          ["It makes one popular theory very hard to accept.", "它让一种流行的理论很难成立。"],
          [
            ["It shows exactly when the text was written.", "它准确显示了文字是何时写的。"],
            ["It proves that Rudolf II owned the book.", "它证明鲁道夫二世拥有过此书。"],
            ["It was carried out too carelessly to be trusted.", "它做得太草率，不可信。"],
          ],
          [
            'The dating "does not tell us when the writing was added, but it makes the most popular theory of the twentieth century, that the book was a clever fake produced by Voynich himself, very difficult to believe."',
            "测年并不能告诉我们文字是何时写上去的，但它使二十世纪最流行的理论——此书是伏尼契本人伪造的——变得很难让人相信。",
          ],
        ],
        [
          [
            "What does the phrase *greet them with weary patience* show about the experts?",
            "*greet them with weary patience* 这个短语说明专家们怎样？",
          ],
          ["They have seen many such claims and expect little from them.", "他们见过许多这类说法，对它们不抱什么期望。"],
          [
            ["They are excited each time a new solution appears.", "每次出现新的破解他们都很兴奋。"],
            ["They refuse to read any new solution, however carefully it has been argued.", "无论论证多么仔细，他们都拒绝读任何新的解读。"],
            ["They are tired because the work is physically hard.", "他们累了，因为这项工作体力上很辛苦。"],
          ],
          [
            '"Weary" suggests they are tired of the repeated pattern; "patience" suggests they still listen. The next sentences explain that "none of the claims made so far has met that standard."',
            "“weary”表示他们对这种反复出现的情况感到厌倦，“patience”表示他们仍然耐心倾听。后面几句解释说，迄今为止的说法没有一个达到那个标准。",
          ],
        ],
        [
          ["What is the writer's main point in the text as a whole?", "整篇文章作者的主要观点是什么？"],
          ["The manuscript is worth thinking about because it teaches how to test claims.", "这份手稿值得思考，因为它教人如何检验说法。"],
          [
            ["The manuscript has probably been decoded already.", "这份手稿很可能已经被破译了。"],
            ["The manuscript is certainly meaningless.", "这份手稿肯定毫无意义。"],
            ["Studying the manuscript is a waste of time.", "研究这份手稿是浪费时间。"],
          ],
          [
            'The writer grants that some people see it as "a waste of time", but finds "something valuable in it": it is "an object lesson in how to test a claim."',
            "作者承认有人认为这是浪费时间，但觉得其中有可贵之处：它是一堂关于如何检验说法的生动的课。",
          ],
        ],
      ],
    }),
    passage({
      id: "cae-reading-the-machine-from-the-sea",
      title: ["The Machine from the Sea", "海底来的机器"],
      body: `In 1900, a group of sponge divers sheltering from a storm near the small Greek island of Antikythera found the wreck of an ancient ship on the seabed. Over the following year, they brought up bronze and marble statues, glass, pottery and coins, and the finds were taken to the National Archaeological Museum in Athens. Among them were several shapeless lumps of corroded bronze and wood that attracted little attention. It was only in 1902 that someone noticed a gear wheel embedded in one of them, with teeth no more than a few millimeters long.

For decades, the object puzzled the few scholars who studied it. Gears of this precision were associated with the clocks of medieval Europe, more than a thousand years after the ship had sunk, and some experts were reluctant to accept that the pieces could be ancient at all. The first serious attempt to explain the device was made by the British historian of science Derek de Solla Price, who spent some twenty years on it and, with the help of X-ray images, published a study in 1974 arguing that it was a kind of calculator for the movements of the sun and the moon. His reconstruction was incomplete, and some of its details turned out to be wrong, but his central claim has stood the test of time.

The real breakthrough came in 2005, when an international team brought advanced imaging equipment to Athens. Using computer scans of the kind used in hospitals, but far more powerful, they were able to see inside the corroded fragments for the first time and count the teeth of gears that had been invisible for two thousand years. A second technique, which photographs a surface under light from many different angles, made it possible to read tiny inscriptions on the surviving parts, thousands of letters that no one had seen. These turned out to be, in effect, a user's guide, describing what the mechanism displayed.

The picture that emerged was astonishing. The device, roughly the size of a shoebox, was operated by turning a handle on its side. On the front, pointers showed the positions of the sun and moon among the stars, and a small rotating ball, half light and half dark, showed the phase of the moon. On the back, spiral dials predicted eclipses of the sun and the moon, years in advance, using a cycle of about eighteen years that astronomers in Babylon had identified centuries earlier. Another dial tracked the four-year cycle of the great athletic festivals of the Greek world, including the Olympic Games. At least thirty gears survive, and researchers believe the complete machine contained many more, some of which probably modeled the movements of the planets known at the time. The date of its construction is still debated, with estimates ranging from the late third century to the first century before our era.

What makes the mechanism so remarkable is not only its ingenuity but its loneliness. Ancient writers mention devices that modeled the heavens, and the mechanism was surely not the only one of its kind; something this sophisticated does not appear from nowhere. Yet no other object of comparable complexity has survived from the ancient world, and nothing like it is known again until the astronomical clocks of the fourteenth century. Bronze was valuable, and most such objects were probably melted down and reused. The Antikythera mechanism survived only because it sank.

It is tempting to draw grand conclusions from this, and some writers have described the device as evidence of a lost ancient computer age. That goes too far. The mechanism did not calculate in the modern sense; it displayed, through gears, relationships that its makers had already worked out from centuries of observation. But that is achievement enough. It shows that the knowledge of astronomy and the skill of metalworking in the ancient Greek world were far more advanced, and more closely combined, than anyone had imagined before it was found. It also shows how much our picture of the past depends on what happens, by chance, to survive.`,
      names: [
        "Greek",
        "Antikythera",
        "National",
        "Archaeological",
        "Museum",
        "Athens",
        "Europe",
        "British",
        "Derek",
        "de",
        "Solla",
        "Price",
        "X-ray",
        "Babylon",
        "Olympic",
        "Games",
        "user's",
      ],
      glossed: [
        "sponge",
        "divers",
        "sheltering",
        "wreck",
        "seabed",
        "bronze",
        "marble",
        "statues",
        "pottery",
        "coins",
        "shapeless",
        "lumps",
        "corroded",
        "embedded",
        "millimeters",
        "precision",
        "medieval",
        "reluctant",
        "calculator",
        "reconstruction",
        "breakthrough",
        "imaging",
        "scans",
        "fragments",
        "invisible",
        "inscriptions",
        "surviving",
        "mechanism",
        "astonishing",
        "roughly",
        "shoebox",
        "pointers",
        "rotating",
        "spiral",
        "dials",
        "dial",
        "eclipses",
        "astronomers",
        "athletic",
        "festivals",
        "modeled",
        "debated",
        "ingenuity",
        "loneliness",
        "sophisticated",
        "comparable",
        "astronomical",
        "melted",
        "tempting",
        "metalworking",
        "closely",
        "puzzled",
        "scholars",
        "associated",
        "historian",
        "powerful",
        "photographs",
        "four-year",
        "ranging",
        "heavens",
        "makers",
        "astronomy",
      ],
      grammar: partFive,
      questions: [
        [
          ["Why did some experts at first doubt that the pieces were ancient?", "为什么一些专家起初怀疑这些碎片是古代的？"],
          ["Gears so precise were thought to belong to a much later period.", "人们认为如此精密的齿轮属于晚得多的时代。"],
          [
            ["The pieces had been found by divers rather than scholars.", "这些碎片是潜水员而不是学者发现的。"],
            [
              "The bronze looked far too new and clean to have spent centuries under the sea.",
              "青铜看起来太新太干净，不像在海底待了几百年。",
            ],
            ["Price's X-ray images showed modern materials.", "普赖斯的X光图像显示了现代材料。"],
          ],
          [
            '"Gears of this precision were associated with the clocks of medieval Europe, more than a thousand years after the ship had sunk."',
            "这种精度的齿轮通常与中世纪欧洲的钟表联系在一起，比这艘船沉没晚了一千多年。",
          ],
        ],
        [
          ["What is the writer's view of Price's work?", "作者如何看待普赖斯的研究？"],
          ["It was flawed in places but right in its main idea.", "它有些地方有误，但主要观点是对的。"],
          [
            ["It was completely replaced by the work of 2005.", "它完全被2005年的研究取代了。"],
            ["It was more accurate than the studies that were carried out after it.", "它比后来开展的研究更准确。"],
            ["It was too cautious to be useful.", "它太谨慎，没什么用。"],
          ],
          [
            '"His reconstruction was incomplete, and some of its details turned out to be wrong, but his central claim has stood the test of time."',
            "他的复原并不完整，有些细节后来证明是错的，但他的核心观点经受住了时间的检验。",
          ],
        ],
        [
          ["What does *These* in the third paragraph refer to?", "第三段中的 *These* 指什么？"],
          ["The inscriptions on the surviving parts.", "残存部件上的铭文。"],
          [
            ["The gears inside the fragments.", "碎片里的齿轮。"],
            ["The computer scans used in hospitals.", "医院用的计算机扫描。"],
            ["The photographs taken from many angles.", "从多个角度拍的照片。"],
          ],
          [
            'The technique "made it possible to read tiny inscriptions on the surviving parts, thousands of letters... These turned out to be, in effect, a user\'s guide."',
            "这项技术使人们能读出残存部件上的细小铭文，几千个字母……这些铭文实际上是一份使用说明。",
          ],
        ],
        [
          ["What does the writer mean by the mechanism's *loneliness*?", "作者所说的这台机器的 *loneliness* 是什么意思？"],
          ["Nothing else as complex has survived from that time.", "那个时代没有其他同样复杂的东西留存下来。"],
          [
            ["It was made by a single person working alone.", "它是一个人独自制作的。"],
            ["It lay alone at the bottom of the sea for many centuries before it was found.", "它被发现之前独自在海底躺了许多个世纪。"],
            ["Ancient writers never mentioned such devices.", "古代作家从未提到过这类装置。"],
          ],
          [
            '"No other object of comparable complexity has survived from the ancient world, and nothing like it is known again until the astronomical clocks of the fourteenth century."',
            "古代世界没有留存下其他同样复杂的物件，直到十四世纪的天文钟才再次出现类似的东西。",
          ],
        ],
        [
          ["Why does the writer mention the idea of *a lost ancient computer age*?", "作者为什么提到“失落的古代计算机时代”这种说法？"],
          [
            "To reject an exaggeration before stating what the device really shows.",
            "先驳斥一种夸大的说法，再说明这台装置真正说明了什么。",
          ],
          [
            ["To support the view of the writers who suggested it.", "支持提出这种说法的作家的观点。"],
            ["To explain how the mechanism calculated eclipses.", "解释这台机器怎样计算日月食。"],
            ["To show that the Greeks had electricity.", "说明希腊人有电。"],
          ],
          [
            '"That goes too far. The mechanism did not calculate in the modern sense... But that is achievement enough."',
            "那说得太过了。这台机器并不是现代意义上的计算……但这本身已经是足够的成就。",
          ],
        ],
        [
          ["Which of these best sums up the text?", "下面哪一项最能概括全文？"],
          ["A chance survival has changed what we know about ancient science.", "一件偶然留存下来的东西改变了我们对古代科学的认识。"],
          [
            ["Modern technology has finally explained every part of the device.", "现代技术终于解释了这台装置的每个部分。"],
            ["The Greeks learned all their astronomy from Babylon.", "希腊人的天文学全是从巴比伦学来的。"],
            ["Divers are more important to history than scholars.", "对历史来说，潜水员比学者更重要。"],
          ],
          [
            'The mechanism shows that Greek astronomy and metalworking "were far more advanced... than anyone had imagined", and "how much our picture of the past depends on what happens, by chance, to survive."',
            "这台机器表明，希腊的天文学和金属工艺比任何人想象的都先进得多，也说明我们对过去的认识在多大程度上取决于偶然留存下来的东西。",
          ],
        ],
      ],
    }),
    passage({
      id: "cae-reading-the-lens-that-lit-the-coasts",
      title: ["The Lens That Lit the Coasts", "照亮海岸的透镜"],
      body: `For most of history, a lighthouse was little more than a fire on a tower. By the eighteenth century, the fires had been replaced by oil lamps, and the best lighthouses placed polished metal mirrors behind the lamps to throw the light out to sea. Even so, most of the light was wasted. It escaped upward into the sky, downward onto the rocks, or simply faded within a few miles, and sailors approaching a dangerous coast at night often saw nothing until it was too late.

The solution came from an unlikely source. Augustin Fresnel was a French civil engineer who spent his early career building roads, and whose real passion was the nature of light. In his spare time, with little equipment and almost no formal training in physics, he developed mathematical arguments that light behaves as a wave, and in 1819 he won a prize from the French Academy of Sciences for his work on the subject. In the same year, he was appointed to a government commission responsible for improving France's lighthouses, and he turned his theoretical knowledge to a very practical problem.

The difficulty was that a single glass lens large enough to gather the light of a lighthouse lamp would have to be enormously thick and heavy. It would be almost impossible to make without flaws, and it would absorb much of the light it was supposed to send out. Fresnel's insight was that only the curved surfaces of a lens actually bend the light; the glass in the middle does nothing useful. He therefore designed a lens made of many separate rings of glass, each one shaped and angled to bend the light by the right amount, arranged around a central lens like the rings of a target. Above and below these rings, he added further rings of glass prisms that caught the light escaping upward and downward and reflected it back toward the horizon. The result was a lens that was much thinner and lighter than a solid one, and that gathered and focused a far greater share of the light.

The first lens of this kind was installed in 1823 at the Cordouan lighthouse, which stands on a rock at the mouth of the Gironde river in southwestern France. Its beam could be seen far further out to sea than the light of any earlier lighthouse on that coast, and the French government soon began to fit similar lenses along its whole shoreline. Fresnel did not live to see the program completed. He had long been in poor health, and he died in 1827, at the age of thirty-nine.

Other countries followed at very different speeds. Britain adopted the new lenses within a few decades. The United States was notably slow. For years, its lighthouses were run by an official whose overriding concern was keeping costs low, and who continued to buy cheaper and far less effective lamps and reflectors. Captains complained that some American lights were so weak that they could hardly be seen. Only after a highly critical government investigation in 1851 was a new board created, the following year, to manage the lighthouses, and Fresnel lenses were installed across the country in the following decade. The episode is a sobering example of how an apparent saving can turn out to be an expensive false economy, measured in ships and lives.

Today, satellite navigation has made lighthouses far less important than they once were, and many have been automated or switched off. But Fresnel's idea has not disappeared. Thin lenses built on the same principle are found in car lights, in theater spotlights and in the flat plastic sheets that make small print look larger. Many of the great glass lenses themselves, some taller than a person, are now kept in museums, where visitors can walk around them and see the light broken into its colors by their rings.

Fresnel's story is often told as an example of the practical value of pure science, and it is a good one. A man who wondered, in his spare time, what light really is ended up saving more lives than many who set out deliberately to do so.`,
      names: [
        "Augustin",
        "Fresnel",
        "Fresnel's",
        "French",
        "Academy",
        "Sciences",
        "France's",
        "France",
        "Cordouan",
        "Gironde",
        "Britain",
        "United",
        "States",
        "American",
      ],
      glossed: [
        "lighthouse",
        "lighthouses",
        "polished",
        "upward",
        "downward",
        "faded",
        "sailors",
        "civil",
        "passion",
        "spare",
        "formal",
        "physics",
        "mathematical",
        "appointed",
        "commission",
        "theoretical",
        "enormously",
        "flaws",
        "absorb",
        "insight",
        "curved",
        "angled",
        "prisms",
        "reflected",
        "horizon",
        "focused",
        "installed",
        "beam",
        "shoreline",
        "notably",
        "overriding",
        "reflectors",
        "captains",
        "highly",
        "critical",
        "investigation",
        "sobering",
        "apparent",
        "economy",
        "satellite",
        "navigation",
        "automated",
        "principle",
        "spotlights",
        "deliberately",
        "placed",
        "lens",
        "lenses",
        "shaped",
        "lighter",
        "southwestern",
        "effective",
      ],
      grammar: partFive,
      questions: [
        [
          ["What was the main weakness of lighthouses before Fresnel?", "菲涅耳之前的灯塔主要弱点是什么？"],
          ["Much of their light went in useless directions or faded quickly.", "大部分光射向无用的方向，或很快就减弱了。"],
          [
            ["Their mirrors were too heavy for the towers.", "它们的镜子对塔来说太重了。"],
            ["Their fires were often put out by storms.", "它们的火常被风暴扑灭。"],
            ["There were far too few of them along the most dangerous parts of the coast.", "在海岸最危险的地段，灯塔数量太少。"],
          ],
          [
            '"Most of the light was wasted. It escaped upward into the sky, downward onto the rocks, or simply faded within a few miles."',
            "大部分光都浪费了。它向上射入天空，向下照到岩石上，或者在几英里内就减弱了。",
          ],
        ],
        [
          ["What does the writer find notable about Fresnel's background?", "作者认为菲涅耳的背景有什么值得注意之处？"],
          ["He did important work in physics without being trained as a physicist.", "他没有受过物理学训练，却在物理上做出了重要工作。"],
          [
            [
              "He had already designed several lighthouses before he began to study light itself.",
              "他在开始研究光本身之前已经设计过好几座灯塔。",
            ],
            ["He came from a family of glass makers.", "他出身于玻璃匠家庭。"],
            ["He was the best-known scientist in France.", "他是法国最著名的科学家。"],
          ],
          [
            'He worked "in his spare time, with little equipment and almost no formal training in physics."',
            "他利用业余时间，几乎没有设备，也几乎没受过正规的物理学训练。",
          ],
        ],
        [
          [
            "What does *it* refer to in *it would absorb much of the light it was supposed to send out*?",
            "*it would absorb much of the light it was supposed to send out* 中的 *it* 指什么？",
          ],
          ["A single large glass lens.", "一块巨大的整体玻璃透镜。"],
          [
            ["The lighthouse lamp.", "灯塔的灯。"],
            ["The government commission.", "政府委员会。"],
            ["The polished metal mirror.", "抛光的金属镜。"],
          ],
          [
            '"A single glass lens large enough to gather the light... would have to be enormously thick and heavy... and it would absorb much of the light it was supposed to send out."',
            "一块大到足以聚集灯光的整体玻璃透镜会非常厚重……而且它会吸收掉大量本该射出去的光。",
          ],
        ],
        [
          ["What was the key idea behind Fresnel's design?", "菲涅耳设计背后的关键想法是什么？"],
          ["Only the curved surfaces of a lens bend light, so the rest can be removed.", "只有透镜的曲面会折射光，所以其余部分可以去掉。"],
          [
            ["Light travels further through thicker glass.", "光穿过更厚的玻璃能传得更远。"],
            ["Mirrors are always better than lenses.", "镜子总是比透镜好。"],
            ["Light should be sent upward to be seen from far away.", "光应该向上射才能被远处看到。"],
          ],
          [
            '"Fresnel\'s insight was that only the curved surfaces of a lens actually bend the light; the glass in the middle does nothing useful."',
            "菲涅耳的洞见是：只有透镜的曲面真正使光弯折，中间的玻璃毫无用处。",
          ],
        ],
        [
          ["Why does the writer describe the delay in the United States?", "作者为什么描述美国的迟缓？"],
          ["To show how trying to save money can prove costly.", "说明试图省钱可能代价高昂。"],
          [
            ["To praise the official in charge for his care with money.", "称赞负责的官员用钱谨慎。"],
            ["To argue that American lighthouses were better designed.", "论证美国的灯塔设计得更好。"],
            ["To explain why Fresnel died young.", "解释菲涅耳为什么英年早逝。"],
          ],
          [
            'The writer calls it "a sobering example of how an apparent saving can turn out to be an expensive false economy, measured in ships and lives."',
            "作者称之为一个发人深省的例子：表面上的节省可能变成代价高昂的“假节约”，代价是船只和生命。",
          ],
        ],
        [
          ["What is the writer's main purpose in the text?", "作者写这篇文章的主要目的是什么？"],
          [
            "To show how curiosity about light led to a practical invention that saved lives.",
            "说明对光的好奇怎样带来一项拯救生命的实用发明。",
          ],
          [
            ["To explain how modern lighthouses are switched off.", "解释现代灯塔怎样被关闭。"],
            ["To compare French and British engineers.", "比较法国和英国的工程师。"],
            ["To describe how to build a glass lens at home.", "描述怎样在家里做一块玻璃透镜。"],
          ],
          [
            'The last paragraph sums it up: "A man who wondered, in his spare time, what light really is ended up saving more lives than many who set out deliberately to do so."',
            "最后一段作了总结：一个在业余时间思考光究竟是什么的人，最终拯救的生命比许多刻意这样做的人还多。",
          ],
        ],
      ],
    }),
    passage({
      id: "cae-reading-the-knowledge",
      title: ["The Knowledge", "伦敦出租车司机的“知识”"],
      body: `Anyone who wants to drive one of London's famous black taxis must first pass what is widely considered the most demanding test of its kind in the world. It is known simply as the Knowledge. Candidates must learn, by heart, the roughly twenty-five thousand streets that lie within six miles of Charing Cross, near the center of the city, together with thousands of landmarks: hotels, hospitals, theaters, police stations, parks and restaurants. They must be able to plan, without a map, the most direct route between any two of these points, and recite it street by street to an examiner.

The test has existed in some form since the middle of the nineteenth century, and preparing for it is a remarkable undertaking. Candidates, who are often called "Knowledge boys" and "Knowledge girls," typically spend three or four years on it, usually while working at other jobs. Many of them ride around the city on small motorbikes, in every kind of weather, learning each route by traveling it. They then face a long series of individual examinations, known as appearances, in which an examiner names two places and waits. As candidates improve, the appearances become more frequent and the standards higher. A large proportion of those who begin never finish.

Toward the end of the twentieth century, this extraordinary feat of memory attracted the attention of Eleanor Maguire, a neuroscientist at University College London. She was interested in the hippocampus, a part of the brain known to play an important role in memory and in finding our way around. Using brain scans, her team compared licensed taxi drivers with people who did not drive taxis, and in a study published in 2000 they reported that a rear part of the hippocampus was larger in the drivers. What is more, the longer a driver had been working, the larger this region tended to be.

This was a striking result, but it left an obvious question open. Perhaps people who already had a larger hippocampus were simply more likely to become taxi drivers in the first place. To find out, Maguire and her colleague Katherine Woollett followed a group of seventy-nine trainees through the years of their preparation, scanning their brains before they began and again after they had either passed or given up, and comparing them with a group who had never studied for the test. At the start, there was no difference between the groups. By the end, the thirty-nine trainees who had qualified showed growth in the rear of the hippocampus. Those who had failed, and those who had never tried, did not. The study, published in 2011, provided some of the clearest evidence yet that intense learning can change the structure of the adult brain.

There was, however, a cost. Earlier work by the same group had found that the drivers performed worse than comparable people on certain other memory tasks, such as remembering new visual information, and that the front part of their hippocampus was, if anything, slightly smaller. The brain, it seems, does not simply grow without limit; developing one ability may involve some loss elsewhere. A comparison with London bus drivers, who drive through the same traffic but follow fixed routes, helped to confirm that it was the learning of the city's map, rather than the stress or the hours of driving, that made the difference.

It would be easy to turn this research into a simple message, and it has often been reported as if anyone could grow their brain by memorizing a map. The scientists themselves have been more careful. The trainees studied for years, for many hours a day, with a strong reason to succeed, and the changes they found were modest. The research does not show that a few minutes of practice will transform an ordinary memory.

The Knowledge itself now faces an uncertain future. Satellite navigation and ride-hailing apps mean that a driver with a phone can find almost any address, and fewer people are willing to devote years to learning what a device can apparently tell them in seconds. Supporters of the test argue that a driver with the Knowledge does not need to wait for a signal, can respond instantly to a closed road, and knows the city in a way no device does. Whatever happens to it, the Knowledge has already left a lasting mark on science, as an unusually clear window on how the adult brain responds to what we ask of it.`,
      names: ["London", "London's", "Charing", "Cross", "Eleanor", "Maguire", "University", "College", "Katherine", "Woollett"],
      glossed: [
        "taxi",
        "taxis",
        "demanding",
        "candidates",
        "roughly",
        "landmarks",
        "recite",
        "examiner",
        "undertaking",
        "typically",
        "motorbikes",
        "appearances",
        "proportion",
        "extraordinary",
        "feat",
        "neuroscientist",
        "hippocampus",
        "scans",
        "scanning",
        "licensed",
        "rear",
        "striking",
        "trainees",
        "qualified",
        "intense",
        "comparable",
        "visual",
        "memorizing",
        "modest",
        "transform",
        "satellite",
        "navigation",
        "ride-hailing",
        "devote",
        "apparently",
        "instantly",
        "unusually",
        "widely",
        "examinations",
        "frequent",
        "preparation",
        "city's",
        "fewer",
        "willing",
        "supporters",
        "lasting",
      ],
      grammar: partFive,
      questions: [
        [
          ["What do candidates for the Knowledge have to do in an appearance?", "参加“知识”考试的人在一次面试中要做什么？"],
          ["Describe the most direct route between two places named by an examiner.", "说出考官所说两个地点之间最直接的路线。"],
          [
            [
              "Drive an examiner around the center of London on a motorbike, by the fastest route.",
              "骑摩托车载考官以最快的路线绕伦敦市中心一圈。",
            ],
            ["Draw a map of the streets near Charing Cross.", "画出查令十字附近街道的地图。"],
            ["Name every hotel and theater in the city.", "说出城里所有的旅馆和剧院。"],
          ],
          [
            'Candidates must plan "the most direct route between any two of these points, and recite it street by street", and in an appearance "an examiner names two places and waits."',
            "考生必须规划任意两点之间最直接的路线，并一条街一条街地背出来；面试时考官说出两个地点然后等待。",
          ],
        ],
        [
          ["What question did the 2000 study leave open?", "2000年的研究留下了什么悬而未决的问题？"],
          ["Whether the drivers' brains had changed or had been different from the start.", "司机们的大脑是变化了，还是一开始就不同。"],
          [
            ["Whether bus drivers had larger brains than taxi drivers.", "公交车司机的大脑是否比出租车司机大。"],
            ["Whether the hippocampus has any role in memory.", "海马体是否与记忆有关。"],
            ["Whether London had more streets than other cities.", "伦敦的街道是否比其他城市多。"],
          ],
          [
            '"Perhaps people who already had a larger hippocampus were simply more likely to become taxi drivers in the first place."',
            "也许原本海马体就较大的人本来就更可能成为出租车司机。",
          ],
        ],
        [
          ["What does *Those* in *Those who had failed* refer to?", "*Those who had failed* 中的 *Those* 指什么？"],
          ["Trainees in the study who did not qualify.", "研究中没能通过考试的学员。"],
          [
            ["Licensed drivers who had worked for many years.", "工作多年的持证司机。"],
            ["Scientists who could not repeat the result.", "无法重复这一结果的科学家。"],
            ["Bus drivers who followed fixed routes.", "按固定路线行驶的公交车司机。"],
          ],
          [
            'The paragraph contrasts "the thirty-nine trainees who had qualified" with "Those who had failed", that is, the other trainees in the group of seventy-nine.',
            "这一段把“三十九名通过考试的学员”与“没通过的人”相对照，后者就是七十九名学员中的其他人。",
          ],
        ],
        [
          ["Why does the writer mention the comparison with bus drivers?", "作者为什么提到与公交车司机的比较？"],
          ["To show that learning the map, not driving itself, caused the change.", "说明引起变化的是记地图，而不是开车本身。"],
          [
            [
              "To suggest that bus drivers have better memories than taxi drivers for most things.",
              "暗示公交车司机在大多数事情上记性比出租车司机好。",
            ],
            ["To explain why bus routes in London are fixed.", "解释伦敦公交线路为什么固定。"],
            ["To show that driving is a stressful job.", "说明开车是一份压力大的工作。"],
          ],
          [
            'The comparison "helped to confirm that it was the learning of the city\'s map, rather than the stress or the hours of driving, that made the difference."',
            "这一比较有助于证实，起作用的是记住城市地图，而不是开车的压力或时长。",
          ],
        ],
        [
          ["What is the writer's attitude to the way the research has often been reported?", "作者对这项研究常见的报道方式持什么态度？"],
          ["Critical, because it makes the findings sound simpler than they are.", "持批评态度，因为它把研究结果说得过于简单。"],
          [
            ["Approving, because it makes science popular.", "赞同，因为它让科学变得受欢迎。"],
            ["Uninterested, because the research is old.", "不感兴趣，因为研究已经过时。"],
            [
              "Angry with the scientists for exaggerating what their own studies were able to show.",
              "对科学家夸大自己研究所能证明的内容感到愤怒。",
            ],
          ],
          [
            'The writer says it "has often been reported as if anyone could grow their brain by memorizing a map", while "The scientists themselves have been more careful."',
            "作者说，这项研究常被报道成好像谁都能靠背地图让大脑长大，而科学家本人则谨慎得多。",
          ],
        ],
        [
          ["What does the writer suggest in the final paragraph?", "作者在最后一段暗示了什么？"],
          ["Whatever happens to the test, its value to science will remain.", "无论这项考试将来怎样，它对科学的价值会保留下来。"],
          [
            ["Satellite navigation will soon replace every taxi driver.", "卫星导航很快会取代所有出租车司机。"],
            ["The Knowledge should be made easier to attract drivers.", "应该降低“知识”考试的难度来吸引司机。"],
            ["Supporters of the test are wrong about devices.", "这项考试的支持者对设备的看法是错的。"],
          ],
          [
            '"Whatever happens to it, the Knowledge has already left a lasting mark on science, as an unusually clear window on how the adult brain responds to what we ask of it."',
            "无论它将来如何，“知识”考试已经在科学上留下了持久的印记，清楚地展示了成人大脑怎样回应我们对它的要求。",
          ],
        ],
      ],
    }),
    passage({
      id: "cae-reading-every-bird-has-a-name",
      title: ["Every Bird Has a Name", "每只鸟都有名字"],
      body: `The kakapo is not, by most standards, a sensible animal. It is a parrot that cannot fly, that comes out mainly at night, and that weighs as much as a large cat, making it the heaviest parrot in the world. When it is frightened, its main defense is to stay perfectly still and hope that its green feathers will hide it among the plants of the forest floor. It has a strong, sweet smell that has been compared to honey. It breeds only once every few years, and then only when certain trees produce an unusually large crop of fruit. None of this mattered for millions of years, because New Zealand, where it evolved, had no land mammals that hunted on the ground. The birds that hunted it searched by sight, from above, and against them standing still worked well.

That changed when people arrived, bringing with them, deliberately or by accident, rats, cats, dogs and later stoats. Against animals that hunt by smell, a bird that freezes and smells of honey has almost no chance. The kakapo, which had once lived throughout the country, disappeared from one region after another. By about 1970, some scientists feared it had already gone. A search found a few birds in remote parts of the South Island, all of them males, and it was only in 1977 that a population including females was discovered on Stewart Island, off the southern coast. Even there, cats were killing them.

The response was drastic. Over the following years, every kakapo that could be found was caught and moved to small offshore islands from which predators had been, or were being, removed. By 1995, the entire population of the species stood at just fifty-one birds. From that low point, the recovery program began an effort that has few equals in the history of conservation. Every bird was given a name and fitted with a small radio transmitter, and every one was checked regularly. Rangers record when each one breeds, and with which partner, so that closely related birds can be kept apart. Nests are watched through the night with cameras. When food is short, the birds receive extra food. When eggs are at risk, they may be taken away and kept warm in an incubator, and replaced by dummy eggs until they are ready to be returned. Sick chicks are raised by hand.

All of this is extremely expensive and labor-intensive, and it has sometimes been criticized. With limited money available for conservation, critics have asked whether so much should be spent on a single species that may never again be able to survive without human help. It is a fair question, and the people who run the program do not dismiss it. Their answer is partly that the kakapo has no close living relatives and represents a unique branch of the bird family tree, and partly that the work has produced skills and methods, from predator removal to the care of eggs, that have been used to help other threatened species.

The results, at least, are hard to argue with. The number of birds passed two hundred during the last decade, and a particularly good breeding season, when the trees fruited heavily, produced more chicks than ever before. The birds have also become something of a national symbol. One male, Sirocco, who was raised by hand after falling ill as a chick, became so comfortable with people that he was named an official "spokesbird" for conservation in New Zealand, and has visited schools and appeared on television. He has probably done more to raise money for the species than any report.

None of this means that the kakapo is safe. With such a small population, a single disease could be disastrous, and in 2019 a fungal infection of the lungs killed several birds despite intensive treatment. The species still lives only on a handful of islands, and its long-term future depends on whether predators can be removed from larger areas of the mainland, an aim New Zealand has officially adopted but is far from achieving. For now, though, a bird that once seemed to have no place in the modern world is, slowly, coming back. Its survival depends on an unusual combination of science, money and a kind of stubborn affection, and it shows what those things can do together.`,
      names: ["New", "Zealand", "South", "Island", "Stewart", "Sirocco"],
      glossed: [
        "kakapo",
        "sensible",
        "parrot",
        "heaviest",
        "frightened",
        "defense",
        "feathers",
        "breeds",
        "unusually",
        "crop",
        "evolved",
        "mammals",
        "deliberately",
        "rats",
        "stoats",
        "freezes",
        "remote",
        "drastic",
        "offshore",
        "predators",
        "predator",
        "recovery",
        "equals",
        "conservation",
        "transmitter",
        "regularly",
        "rangers",
        "closely",
        "incubator",
        "dummy",
        "chicks",
        "chick",
        "labor-intensive",
        "criticized",
        "critics",
        "dismiss",
        "relatives",
        "threatened",
        "fruited",
        "spokesbird",
        "disastrous",
        "fungal",
        "infection",
        "lungs",
        "intensive",
        "handful",
        "mainland",
        "stubborn",
        "affection",
        "feared",
        "entire",
        "fitted",
        "partly",
        "removal",
        "heavily",
        "named",
        "officially",
        "survival",
        "combination",
      ],
      grammar: partFive,
      questions: [
        [
          ["Why did the kakapo's way of defending itself fail after people arrived?", "人类到来后，鸮鹦鹉的自卫方式为什么失灵了？"],
          ["The new hunters found their food by smell, not by sight.", "新来的捕食者靠嗅觉而不是视觉寻找猎物。"],
          [
            ["The forests where it used to hide were cut down by the people who arrived.", "它过去藏身的森林被到来的人们砍掉了。"],
            ["Its feathers changed color over time.", "它的羽毛随着时间变了颜色。"],
            ["It could no longer fly away from danger.", "它再也不能飞离危险。"],
          ],
          [
            'The birds that hunted it before "searched by sight, from above", but "Against animals that hunt by smell, a bird that freezes and smells of honey has almost no chance."',
            "过去捕食它的鸟靠视觉从上方搜寻；但面对靠嗅觉捕猎的动物，一只一动不动又带蜜香的鸟几乎毫无机会。",
          ],
        ],
        [
          ["What does the writer mean by *a sensible animal* in the first paragraph?", "第一段中作者说的 *a sensible animal* 是什么意思？"],
          ["An animal whose habits seem well suited to survival.", "一种习性看起来很适合生存的动物。"],
          [
            ["An animal that is easy for people to see.", "一种人很容易看到的动物。"],
            ["An animal that is clever at solving the problems it meets in the forest.", "一种善于解决在森林里遇到的问题的聪明动物。"],
            ["An animal that is gentle with humans.", "一种对人类温和的动物。"],
          ],
          [
            'The writer goes on to list habits that make survival hard: it "cannot fly", "breeds only once every few years", and "has a strong, sweet smell."',
            "作者接着列出了让它难以生存的习性：不会飞、几年才繁殖一次、有一股浓烈的甜味。",
          ],
        ],
        [
          [
            "What does *they* refer to in *until they are ready to be returned*?",
            "*until they are ready to be returned* 中的 *they* 指什么？",
          ],
          ["The real eggs kept in the incubator.", "放在孵化箱里的真蛋。"],
          [
            ["The dummy eggs left in the nest.", "留在巢里的假蛋。"],
            ["The rangers who watch the nests.", "看守巢穴的护林员。"],
            ["The sick chicks raised by hand.", "人工喂养的生病雏鸟。"],
          ],
          [
            'Eggs at risk "may be taken away and kept warm in an incubator, and replaced by dummy eggs until they are ready to be returned", so it is the real eggs that go back.',
            "有危险的蛋可能被取走放进孵化箱保暖，用假蛋替代，直到它们可以送回去；送回去的是真蛋。",
          ],
        ],
        [
          ["How does the writer treat the criticism of the program?", "作者怎样对待对这个项目的批评？"],
          ["As a reasonable question that deserves an answer.", "认为这是一个合理的问题，值得回答。"],
          [
            [
              "As an unfair attack that the people who run the program should simply ignore.",
              "认为这是不公平的攻击，项目负责人应该干脆不予理会。",
            ],
            ["As proof that the program should end.", "认为这证明该项目应当结束。"],
            ["As a view held only by people abroad.", "认为只有外国人持这种看法。"],
          ],
          [
            'The writer says "It is a fair question, and the people who run the program do not dismiss it", and then gives their answer.',
            "作者说：这是一个合理的问题，主持项目的人并不回避它；随后给出了他们的回答。",
          ],
        ],
        [
          ["Why does the writer mention Sirocco?", "作者为什么提到“西罗科”？"],
          ["To show how the bird has won public support.", "说明这种鸟怎样赢得了公众支持。"],
          [
            ["To explain how chicks are raised by hand.", "解释雏鸟是怎样被人工喂养的。"],
            ["To give an example of a bird killed by disease.", "举一个死于疾病的鸟的例子。"],
            ["To show that males are easier to protect.", "说明雄鸟更容易保护。"],
          ],
          [
            'The paragraph says the birds "have also become something of a national symbol", and that Sirocco "has probably done more to raise money for the species than any report."',
            "这一段说这种鸟已成为某种国家象征，“西罗科”为这个物种筹的钱可能比任何报告都多。",
          ],
        ],
        [
          ["What is the writer's overall view of the kakapo's situation?", "作者对鸮鹦鹉处境的总体看法是什么？"],
          ["It is improving, but the species is still far from secure.", "情况在好转，但这个物种仍远未安全。"],
          [
            ["The species has now fully recovered.", "这个物种现在已经完全恢复。"],
            ["The effort has failed and should be stopped.", "这项努力失败了，应该停止。"],
            ["Disease is no longer a danger to it.", "疾病对它已不再是威胁。"],
          ],
          [
            'The last paragraph begins "None of this means that the kakapo is safe" but ends with the bird "slowly, coming back."',
            "最后一段以“这一切并不意味着鸮鹦鹉安全了”开头，却以这种鸟“正在慢慢回来”结尾。",
          ],
        ],
      ],
    }),
    passage({
      id: "cae-reading-can-hot-water-freeze-first",
      title: ["Can Hot Water Freeze First?", "热水会先结冰吗？"],
      body: `In 1963, a schoolboy in Tanzania named Erasto Mpemba was making ice cream with his classmates. The usual method was to boil milk, mix in sugar, let the mixture cool and then put it in the freezer. Worried that the space in the freezer would be taken by others, Mpemba put his mixture in while it was still hot. To his surprise, it turned into ice cream before the mixtures of classmates who had waited. When he asked his teacher why, he was told that he must have been confused. Later, when he raised the question with a different teacher, he was laughed at by the class.

Mpemba did not let the matter go. A few years later, a physicist named Denis Osborne visited his school to give a talk, and Mpemba asked him, in front of the other students, why hot water should freeze faster than cold. Osborne admitted that he did not know, and, unlike Mpemba's teachers, he decided to find out. He asked a technician to test the claim, and the results seemed to support it. In 1969, the two published a short paper together describing their experiments. The phenomenon has been known as the Mpemba effect ever since.

The idea was not entirely new. More than two thousand years earlier, the Greek philosopher Aristotle had noted that some people put water in the sun to cool it quickly, and similar observations were made centuries later by the English thinker Francis Bacon and the French philosopher René Descartes. But nobody had given a convincing explanation, and the question had never been taken seriously by modern science. At first sight, after all, the claim seems absurd. Hot water has to pass through every temperature that cold water does on its way to freezing. How could it possibly get there first?

Since Mpemba's paper, scientists have proposed a remarkable number of answers. Hot water loses some of its mass to evaporation, so there is less of it left to freeze. It contains less dissolved gas. It may set up different currents as it cools, or melt the frost beneath its container and make better contact with the cold surface. Each of these explanations has its supporters, and in 2012 the Royal Society of Chemistry in Britain invited the public to propose their own. It received more than twenty-two thousand entries. The fact that so many explanations exist is itself revealing. It suggests that the effect, if it is real, may depend heavily on the exact conditions of each experiment.

That is precisely the problem. In 2016, two researchers in Britain, Henry Burridge and Paul Linden, carried out a careful series of experiments designed to settle the question. They found that the result depended greatly on where in the water the temperature was measured; moving a thermometer by just a centimeter could change the outcome. Once they controlled for this, they found no evidence that hot water freezes faster in any meaningful way. Other researchers have reviewed earlier studies and reached a similar conclusion. A large number of claims, they argue, rest on experiments that were poorly designed or are impossible to repeat.

Yet the story has not ended there. In 2020, physicists in Canada reported a version of the effect not in a cup of water but in a tiny system of a single microscopic particle, controlled with lasers. Under certain conditions, they found, a system that started hotter could indeed cool to a given state faster than one that started cooler. This does not prove that the ice cream froze faster for the reason Mpemba believed, but it shows that the general idea is not as impossible as it first appears.

Whatever the truth about hot water, Mpemba's story carries a lesson that has little to do with physics. A curious student noticed something that did not fit what he had been taught, and he was told, more than once, that he must be wrong. Had he given up, or had Osborne responded as his teachers did, the question might have been ignored for another generation. It is a reminder that good science starts with taking an unexpected observation seriously, even when it comes from someone with no reputation at all, and that the answer to a simple question can turn out to be far more complicated than anyone expected.`,
      names: [
        "Tanzania",
        "Erasto",
        "Mpemba",
        "Mpemba's",
        "Denis",
        "Osborne",
        "Greek",
        "Aristotle",
        "English",
        "Francis",
        "Bacon",
        "French",
        "René",
        "Descartes",
        "Royal",
        "Society",
        "Chemistry",
        "Britain",
        "Henry",
        "Burridge",
        "Paul",
        "Linden",
        "Canada",
      ],
      glossed: [
        "freezer",
        "mixture",
        "mixtures",
        "physicist",
        "technician",
        "phenomenon",
        "entirely",
        "philosopher",
        "observations",
        "convincing",
        "absurd",
        "evaporation",
        "dissolved",
        "currents",
        "frost",
        "container",
        "supporters",
        "entries",
        "revealing",
        "heavily",
        "precisely",
        "thermometer",
        "centimeter",
        "outcome",
        "meaningful",
        "poorly",
        "physicists",
        "microscopic",
        "particle",
        "lasers",
        "reminder",
        "observation",
        "reputation",
        "schoolboy",
        "named",
        "unlike",
        "noted",
        "seriously",
        "possibly",
        "cools",
        "exact",
        "greatly",
      ],
      grammar: partFive,
      questions: [
        [
          ["How did Mpemba's teachers respond to his question?", "姆潘巴的老师们怎样回应他的问题？"],
          ["They dismissed it as a mistake on his part.", "他们认为是他自己弄错了，不予理会。"],
          [
            ["They tested his claim with a technician.", "他们请技术员检验了他的说法。"],
            ["They sent him to ask a physicist.", "他们让他去问一位物理学家。"],
            ["They agreed but could not explain it.", "他们同意了，但解释不了。"],
          ],
          [
            'One teacher told him "that he must have been confused", and when he asked another, "he was laughed at by the class."',
            "一位老师告诉他一定是他弄糊涂了；他问另一位老师时，被全班取笑。",
          ],
        ],
        [
          ["What does *the two* in the second paragraph refer to?", "第二段中的 *the two* 指什么？"],
          ["Mpemba and Osborne.", "姆潘巴和奥斯本。"],
          [
            ["Osborne and the technician.", "奥斯本和技术员。"],
            ["Mpemba's two teachers.", "姆潘巴的两位老师。"],
            ["Hot water and cold water.", "热水和冷水。"],
          ],
          [
            'The paragraph describes how Mpemba asked Osborne, who then tested the claim; "the two published a short paper together", which is why the effect carries Mpemba\'s name.',
            "这一段讲姆潘巴向奥斯本提问，奥斯本随后检验了这个说法；两人合写了一篇短文，所以这个效应以姆潘巴命名。",
          ],
        ],
        [
          ["Why does the writer ask *How could it possibly get there first?*", "作者为什么问 *How could it possibly get there first?*"],
          ["To show why the claim seems to make no sense.", "说明这个说法为什么看起来说不通。"],
          [
            ["To introduce Aristotle's explanation.", "引出亚里士多德的解释。"],
            ["To suggest that Mpemba's teachers were right.", "暗示姆潘巴的老师是对的。"],
            ["To test whether readers know about freezing.", "测试读者是否了解结冰。"],
          ],
          [
            '"At first sight, after all, the claim seems absurd. Hot water has to pass through every temperature that cold water does on its way to freezing."',
            "毕竟，乍一看这个说法很荒谬：热水在结冰的路上必须经过冷水经过的每一个温度。",
          ],
        ],
        [
          ["What does the writer think the large number of explanations shows?", "作者认为解释如此之多说明了什么？"],
          ["The result may depend on how each experiment is done.", "结果可能取决于每个实验的具体做法。"],
          [
            ["The effect has finally been explained.", "这个效应终于被解释清楚了。"],
            ["The public knows more than scientists.", "公众比科学家懂得多。"],
            [
              "Evaporation is the only real cause, and the other explanations can safely be ignored.",
              "蒸发是唯一真正的原因，其他解释可以放心地忽略。",
            ],
          ],
          [
            '"The fact that so many explanations exist is itself revealing. It suggests that the effect, if it is real, may depend heavily on the exact conditions of each experiment."',
            "存在这么多解释本身就很说明问题：它表明这个效应如果真的存在，可能很大程度上取决于每个实验的具体条件。",
          ],
        ],
        [
          ["What did Burridge and Linden conclude?", "伯里奇和林登得出了什么结论？"],
          ["Under careful control, hot water showed no real advantage.", "在严格控制下，热水并没有真正的优势。"],
          [
            ["Hot water always freezes a centimeter faster.", "热水总是快一厘米结冰。"],
            ["The effect only works with ice cream.", "这个效应只对冰淇淋有效。"],
            ["Thermometers cannot measure freezing water.", "温度计无法测量正在结冰的水。"],
          ],
          [
            '"Once they controlled for this, they found no evidence that hot water freezes faster in any meaningful way."',
            "一旦控制了这个因素，他们就没有发现任何证据表明热水在实际意义上结冰更快。",
          ],
        ],
        [
          ["What is the main point of the final paragraph?", "最后一段的要点是什么？"],
          ["Surprising observations deserve attention, whoever makes them.", "出人意料的观察值得重视，无论是谁提出的。"],
          [
            [
              "Teachers should never correct their students, even when the students are clearly wrong.",
              "老师永远不该纠正学生，即使学生明显错了。",
            ],
            ["Hot water does freeze faster than cold.", "热水确实比冷水结冰快。"],
            ["Physics questions are usually simple.", "物理问题通常很简单。"],
          ],
          [
            'The writer says "good science starts with taking an unexpected observation seriously, even when it comes from someone with no reputation at all."',
            "作者说，好的科学始于认真对待出人意料的观察，即使它来自一个毫无名气的人。",
          ],
        ],
      ],
    }),
  ],
};
