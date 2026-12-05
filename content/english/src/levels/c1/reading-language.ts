// The reading unit of the C1 theme Language and Communication: how languages are learned, written, punctuated,
// translated and deciphered, and how they shape and are shaped by those who use them.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("language"), "cleft-sentences", "word-order-for-emphasis"]);

/** readingLanguage is the reading unit of the theme Language and Communication. */
export const readingLanguage: ReadingUnitDef = {
  id: "c1-reading-language",
  title: t("Language and Communication", "语言与交流"),
  passages: [
    passage({
      id: "c1-language-the-stone-that-spoke-three-scripts",
      title: ["The Stone That Spoke Three Scripts", "用三种文字说话的石头"],
      body: `In 1799, soldiers of a French expedition in Egypt were repairing an old castle near the town of Rashid, which Europeans called Rosetta, when they found a large, flat piece of dark stone covered in writing. What made the stone extraordinary was not the length of its text but the fact that the same text appeared on it three times, in three different scripts. At the top were hieroglyphs, the picture writing of ancient Egypt, which no one had been able to read for more than a thousand years. In the middle was Demotic, a later script used for everyday purposes. At the bottom was ancient Greek, which the experts of the time could read perfectly well.

The Greek text revealed that the stone recorded a decree made in 196 BC by a council of religious leaders in honor of the young king Ptolemy V. If the three versions said the same thing, the Greek could serve as a key to the other two. It soon became clear, however, that having the key was not the same as knowing how to use it. After the stone passed into British hands in 1801 and was taken to London, where it has been displayed in the British Museum ever since, copies of its text were shared among experts across Europe, and for twenty years they made little progress.

The main obstacle was a wrong assumption. Almost everyone believed that hieroglyphs were entirely symbolic, that each picture represented an idea rather than a sound, so that a bird might stand for the soul or a lion for strength. On this view, the signs had to be interpreted like riddles, and the interpretations that followed were imaginative but completely wrong. It was the English scientist Thomas Young who made the first real breakthrough. He noticed that certain groups of hieroglyphs were surrounded by oval rings, and he guessed, as it turned out with good reason, that these contained the names of rulers. By comparing them with the Greek, he identified several signs in the name of Ptolemy that represented sounds.

The decisive step, however, was taken by a young Frenchman, Jean-François Champollion, who had studied ancient languages since childhood and knew Coptic, the latest form of the Egyptian language, which was still used in the services of the Egyptian church. Comparing the names of Ptolemy and Cleopatra, which share several sounds, he confirmed the values of a number of signs. Then, in 1822, he applied his system to names on monuments from much earlier periods, and found that they could be read too. What he had discovered was that hieroglyphic writing was neither entirely symbolic nor entirely a matter of sounds, but combined the two: some signs represented sounds, others whole words, and others indicated the category to which a word belonged. Because he knew Coptic, he could also recognize many of the words he read.

Champollion is said to have rushed to the office of his brother, announced that he had done it, and fainted. Whether or not the story is precise, his achievement opened three thousand years of Egyptian history to direct study. Today, the Rosetta Stone is one of the most visited objects in the British Museum, and its name has become a metaphor for anything that unlocks a difficult problem. Yet the stone alone solved nothing. It was a bilingual text, together with the courage to abandon an appealing but false assumption and years of patient comparison, that made the breakthrough possible.`,
      grammar: ["cleft-sentences"],
      names: [
        "French",
        "Egypt",
        "Rashid",
        "Europeans",
        "Rosetta",
        "Demotic",
        "Greek",
        "BC",
        "Ptolemy",
        "V",
        "British",
        "London",
        "Museum",
        "Europe",
        "English",
        "Thomas",
        "Young",
        "Frenchman",
        "Jean-François",
        "Champollion",
        "Coptic",
        "Egyptian",
        "Cleopatra",
        "Stone",
      ],
      glossed: ["hieroglyphs", "hieroglyphic"],
      questions: [
        [
          ["Why was the Rosetta Stone so valuable to scholars?", "为什么罗塞塔石碑对学者如此珍贵？"],
          [
            "It gave the same text in three scripts, one of which could already be read",
            "它用三种文字刻着同一段文字，其中一种当时已经能读懂",
          ],
          [
            ["It was the longest text ever found in Egypt", "它是在埃及发现的最长的文字"],
            ["It explained how to read hieroglyphs in Greek", "它用希腊文解释了如何阅读象形文字"],
          ],
          [
            'What made it extraordinary was "the fact that the same text appeared on it three times", and the Greek "the experts of the time could read perfectly well."',
            "它的非凡之处在于同一段文字出现了三次，而其中的希腊文当时的学者完全能读懂。",
          ],
        ],
        [
          ["What was the main obstacle to reading the hieroglyphs?", "解读象形文字的主要障碍是什么？"],
          ["The belief that every sign represented an idea rather than a sound", "人们认为每个符号代表的是一个概念，而不是一个音"],
          [
            ["The stone was kept in London, far from the scholars", "石碑存放在伦敦，远离学者"],
            ["Nobody in Europe could read ancient Greek", "欧洲没有人能读古希腊文"],
          ],
          [
            '"The main obstacle was a wrong assumption": almost everyone believed that hieroglyphs "were entirely symbolic, that each picture represented an idea rather than a sound."',
            "主要障碍是一个错误的假设：几乎所有人都认为象形文字纯粹是表意的，每个图画代表一个概念而不是一个音。",
          ],
        ],
        [
          ["What point does the writer make in the last paragraph?", "作者在最后一段提出了什么观点？"],
          [
            "The stone made success possible, but people's patience and open minds achieved it",
            "石碑让成功成为可能，但真正取得成功的是人们的耐心和开放的头脑",
          ],
          [
            ["The stone solved the hieroglyphs by itself", "石碑本身就解开了象形文字"],
            ["Champollion's story about fainting is certainly false", "商博良晕倒的故事肯定是假的"],
          ],
          [
            '"Yet the stone alone solved nothing." It took a bilingual text, together with "the courage to abandon an appealing but false assumption and years of patient comparison."',
            "石碑本身什么也没有破译；成功需要双语文本、放弃诱人却错误的假设的意愿，以及多年耐心的比较。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-a-dictionary-made-by-one-man",
      title: ["A Dictionary Made by One Man", "一个人编成的词典"],
      body: `In the middle of the eighteenth century, English had no standard dictionary. Spelling varied from writer to writer, and there was no single book to which a person could turn to find out what a difficult word meant or how it ought to be used. France and Italy had national institutions that had produced dictionaries of their own languages, but the French one had taken its forty members more than half a century to complete. In 1746, a group of London businessmen who sold books asked Samuel Johnson, a gifted but poor writer, to do the same for English, alone, in three years.

It took him nine. Working in a room under the roof of a house just off Fleet Street, with six assistants whose main job was to copy out passages, Johnson read his way through English literature from the late sixteenth century onwards, choosing sentences that showed how words were used. The dictionary that appeared in April 1755 contained about forty-two thousand words, and its most original feature was its use of quotes: around one hundred and fourteen thousand of them, taken from poets, writers for the theatre, thinkers and scientists. For the first time, an English dictionary did not merely state what a word meant but demonstrated it, by showing the word at work in the prose and poetry of the best writers.

Johnson's definitions were often brilliant in their precision, distinguishing carefully between the different senses of a word. Some of them, however, are remembered for their personality rather than their accuracy. He defined the person who writes dictionaries, with characteristic irony, as a harmless worker condemned to dull tasks, and he could not resist a joke at the expense of the Scots in his definition of a common grain which, he wrote, fed horses in England but people in Scotland. A few definitions reflected his political opinions so clearly that they would be unimaginable in a modern dictionary.

What is most striking today is how modest his preface is. Johnson had begun, he admitted, hoping to fix the language, to settle its spelling and meaning once and for all, so that it would no longer change and decline. By the end of the project, he had abandoned this ambition as impossible. No dictionary, he wrote, could preserve a language from change, any more than a person could stop the wind; words are born, change what they mean and die, whatever those who write dictionaries may wish. The task of a dictionary, he concluded, was to record the language as it was used, not to prevent it from moving.

That conclusion is now the foundation of the way dictionaries are made. The great Oxford English Dictionary, begun more than a century after Johnson's death, adopted his method of supporting each sense with dated quotes, and it relied on thousands of volunteers who sent in slips of paper showing words in use. Dictionaries today go further, drawing on enormous computer corpora of real texts, but the principle is the same: a dictionary describes, rather than dictates.

Johnson's dictionary remained the standard reference work for English for over a century. It influenced the spelling of many words still used in Britain, and it earned its author, who had spent years in debt, a government pension and a permanent reputation. Rarely has a single person done so much to give a language a picture of itself.`,
      grammar: ["word-order-for-emphasis"],
      names: [
        "English",
        "France",
        "Italy",
        "French",
        "London",
        "Samuel",
        "Johnson",
        "Johnson's",
        "Fleet",
        "Street",
        "April",
        "Scots",
        "England",
        "Scotland",
        "Oxford",
        "Dictionary",
        "Britain",
      ],
      questions: [
        [
          ["What was the most original feature of Johnson's dictionary?", "约翰逊词典最具独创性的特点是什么？"],
          ["Its quotations showing how words were used by good writers", "它用引文展示优秀作家如何使用词语"],
          [
            ["It was the first dictionary to contain forty-two thousand words", "它是第一部收录四万二千个词的词典"],
            ["It was written by forty members of an academy", "它由一个学院的四十名成员编写"],
          ],
          [
            '"Its most original feature was its use of quotes": it "did not merely state what a word meant but demonstrated it, by showing the word at work."',
            "它最具独创性的特点是使用引文：不仅说明词的意思，还通过展示词在优秀作品中的用法来证明它。",
          ],
        ],
        [
          ["How did Johnson's view of his task change while he worked?", "约翰逊在工作中对自己任务的看法发生了怎样的变化？"],
          ["He gave up the hope of fixing the language and chose to record it", "他放弃了固定语言的希望，转而记录语言"],
          [
            ["He decided to make English spelling the same as French", "他决定让英语拼写与法语一致"],
            ["He became more certain that he could stop words from changing", "他更加确信自己能阻止词语变化"],
          ],
          [
            'He began "hoping to fix the language" but "had abandoned this ambition as impossible"; a dictionary should "record the language as it was used."',
            "他起初希望固定语言，后来认为这不可能而放弃，认为词典的任务是记录人们实际使用的语言。",
          ],
        ],
        [
          [
            "What does the writer mean by saying that a dictionary 'describes, rather than dictates'?",
            "作者说词典“描述而非规定”是什么意思？",
          ],
          ["It records how a language is really used instead of laying down rules", "它记录语言的实际用法，而不是制定规则"],
          [
            ["It is written by one person rather than by a group", "它由一个人而不是一个团体编写"],
            ["It gives opinions about politics in its definitions", "它在释义中发表政治观点"],
          ],
          [
            'The principle follows Johnson: "The task of a dictionary... was to record the language as it was used, not to prevent it from moving."',
            "这一原则源自约翰逊：词典的任务是记录语言的实际用法，而不是阻止它变化。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-how-children-crack-the-code",
      title: ["How Children Crack the Code", "孩子如何破解语言密码"],
      body: `By the age of about five, most children have acquired the basic grammar of their first language. They can form questions and negative sentences, use the past tense, combine clauses with words such as because and although, and produce sentences they have never heard before. No one teaches them this in any formal way; most parents could not explain the rules their children are learning. How children achieve this remains one of the central questions of linguistics.

Some of the best evidence comes from the mistakes of children. A child who says "I goed to the park" or "two mouses" has certainly never heard an adult say these things. The errors show that the child is not simply copying but has worked out a rule, that the past tense is made by adding a particular ending, and is applying it to every word that describes an action, including the irregular ones that do not follow it. What is interesting is that many children who make this mistake had earlier used the correct form, went, which they had memorized as a single word. Only when they discover the general rule do they begin to use it too often, before eventually learning that went is an exception. Their errors, in other words, are a sign of progress.

In 1958, the psychologist Jean Berko demonstrated this ability with an elegant experiment. She showed young children a picture of a small, invented creature and said: "This is a wug." Then she showed a picture of two of them and said: "Now there are two of them. There are two..." Most children aged four to seven answered "wugs" without hesitation, pronouncing the plural ending in exactly the way an adult would. Since no child had ever heard the word before, they could not have memorized its plural. They must have applied a rule they knew, even though they could not have stated it.

But where do such rules come from? Here the experts disagree. Noam Chomsky, the influential American thinker who has been the most famous figure in modern linguistics, argued that the language children hear is far too limited and too full of errors and incomplete utterances to explain how quickly they learn and how similar their progress is. Children, he proposed, must be born with an inborn knowledge of the general principles that all human languages share, so that learning a particular language is largely a matter of setting a few switches. On this view, the capacity for grammar is as much a part of human biology as the capacity to walk.

Other researchers find this unconvincing. They point out that children hear millions of words a year and are extremely good at detecting statistical patterns: which sounds tend to occur together, which words tend to follow others. Studies have shown that even babies of eight months can pick out the boundaries between words in a stream of speech simply by tracking how often certain sounds occur together. On this second view, which is based on usage, children build grammar gradually, from the bottom up, by generalizing from the vast amount of language around them, and no special inborn grammar is needed.

The debate is far from settled, and the truth may lie somewhere between the two positions. What both sides agree on is that a young child learning a language is not passive but an active investigator, always making theories about how the language works, trying them out in speech and revising them when they fail. Seen in this light, a child who says "goed" is doing exactly what a good scientist does.`,
      grammar: ["word-order-for-emphasis", "cleft-sentences"],
      names: ["Jean", "Berko", "American", "Noam", "Chomsky"],
      glossed: ["goed", "mouses", "wug", "wugs"],
      questions: [
        [
          ["What do mistakes such as 'I goed' show about children?", "像“I goed”这样的错误说明了孩子的什么？"],
          ["They have worked out a rule and are applying it to every verb", "他们已经总结出一条规则，并把它用在每个动词上"],
          [
            ["They are copying the mistakes of their parents", "他们在模仿父母的错误"],
            ["They have not yet learned any rules of grammar", "他们还没有学会任何语法规则"],
          ],
          [
            'The errors show "that the child is not simply copying but has worked out a rule" and is applying it to every verb, including irregular ones.',
            "这些错误表明孩子并不是简单模仿，而是总结出了规则，并把它用在包括不规则动词在内的所有动词上。",
          ],
        ],
        [
          ["Why did Jean Berko use a word that the children had never heard?", "琼·伯科为什么使用孩子们从未听过的词？"],
          ["So that they could not have memorized its plural", "这样他们就不可能记住过它的复数形式"],
          [
            ["Because real words were too difficult for young children", "因为真实的词对小孩子来说太难"],
            ["To find out which children knew the most words", "为了找出哪些孩子认识的词最多"],
          ],
          [
            '"Since no child had ever heard the word before, they could not have memorized its plural. They must have applied a rule they knew."',
            "孩子们从未听过这个词，不可能记住它的复数，所以他们一定是运用了自己掌握的规则。",
          ],
        ],
        [
          ["How does the writer present the debate about where grammar comes from?", "作者如何呈现关于语法从何而来的争论？"],
          ["By setting out two views fairly and saying the question is not settled", "公正地陈述两种观点，并指出问题尚无定论"],
          [
            ["By proving that Chomsky was right", "证明乔姆斯基是对的"],
            ["By dismissing both views as unscientific", "把两种观点都斥为不科学"],
          ],
          [
            'The writer presents Chomsky\'s view and the usage-based view, then says: "The debate is far from settled, and the truth may lie somewhere between the two positions."',
            "作者先介绍乔姆斯基的观点和基于使用的观点，然后说争论远未结束，真相可能介于两者之间。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-the-island-where-people-whistle",
      title: ["The Island Where People Whistle", "人们用口哨说话的岛屿"],
      body: `On La Gomera, one of the smaller of the Canary Islands, the landscape is dominated by deep valleys with almost vertical sides that cut the island into narrow pieces of land. Walking from one side of a valley to the other can take an hour or more, even when the two sides are close enough for people to see each other. For centuries, the inhabitants of the island solved this problem in a remarkable way: they whistled to each other, producing high, clear notes by blowing air through a tiny opening of the mouth, not in simple signals, but in a complete language capable of expressing almost anything that can be said in speech.

The language, known as Silbo Gomerense, is not a separate language with its own vocabulary and grammar. It is a way of whistling Spanish. Speakers place a finger in the mouth, or shape the mouth itself, to produce a high, sharp whistle, and they vary its tone to copy the sounds of spoken Spanish. Since a whistle cannot copy the full range of human speech, the system makes it considerably simpler. Experts in linguistics usually describe it as having just two vowels, distinguished by a higher or lower tone, and four consonants, distinguished by how the tone rises, falls or is interrupted. Many words therefore sound similar, and those listening rely a great deal on context to tell them apart, much as we understand a familiar voice on a poor telephone line.

The advantage of whistling is distance. A whistle travels much further than a shout, because its energy is concentrated in a narrow band of high frequencies that stand out clearly against the background sounds of wind and water. Under good conditions, a skilled speaker of Silbo can be understood several kilometers away. Farmers who kept goats used Silbo to call to one another across the valleys, to warn of danger, to arrange to meet and to pass on news from one farm to the next.

In the second half of the twentieth century, the language came close to disappearing. New roads made travel easier, telephones arrived, and many young people left the island to find work. Toward the end of the century, only a few older people still used it with fluency. It was the islanders themselves, together with the government of the region, who refused to let it die. In 1999, Silbo became a compulsory subject in the schools of La Gomera, so that every child on the island now learns at least its rudiments. In 2009, UNESCO added it to its list of the cultural heritage of the world that exists in practices rather than in objects.

Silbo is not unique. Whistled forms of language have been recorded in dozens of communities around the world, from the mountains of northern Turkey to the forests of the Amazon, almost always in places where mountains or thick forests make ordinary speech difficult to hear. They have also interested scientists. A study of whistled Turkish, published in 2015, found that understanding it made more use of the right side of the brain than understanding spoken Turkish, which relies mainly on the left. The result suggests that the way the brain processes language depends not only on what is said but on the form in which it arrives.

What whistled languages demonstrate most clearly is the flexibility of human communication. Language is not tied to any single physical medium. It can be spoken, written, signed with the hands, or, on a rocky island in the Atlantic, carried across a valley on a whistle.`,
      grammar: ["cleft-sentences"],
      names: ["La", "Gomera", "Canary", "Islands", "Silbo", "Gomerense", "Spanish", "UNESCO", "Turkey", "Turkish", "Amazon", "Atlantic"],
      glossed: ["whistle", "whistles", "whistled", "whistling"],
      questions: [
        [
          ["Why did the people of La Gomera begin to whistle to each other?", "戈梅拉岛的人们为什么开始用口哨交流？"],
          ["Deep valleys made it slow to walk to people who were close enough to see", "深谷使人们走到看得见的人那里也要花很长时间"],
          [
            ["They had no spoken language of their own", "他们没有自己的口头语言"],
            ["Whistling was required by law in the schools", "法律规定学校必须教口哨"],
          ],
          [
            '"Walking from one side of a valley to the other can take an hour or more, even when the two sides are close enough for people to see each other."',
            "从山谷一侧走到另一侧可能要一个多小时，即使两边近到可以互相看见。",
          ],
        ],
        [
          ["Why do listeners rely so much on context when they hear Silbo?", "为什么听口哨语的人很依赖语境？"],
          ["The system has so few vowels and consonants that many words sound similar", "这个系统的元音和辅音太少，许多词听起来很像"],
          [
            ["Silbo has its own vocabulary that few people know", "口哨语有自己的词汇，很少人懂"],
            ["The whistles are too quiet to hear clearly", "口哨声太小，听不清楚"],
          ],
          [
            'It has "just two vowels... and four consonants". "Many words therefore sound similar, and those listening rely a great deal on context to tell them apart."',
            "它只有两个元音和四个辅音，所以许多词听起来很像，听者需要依靠语境来区分。",
          ],
        ],
        [
          ["What is the main point of the last paragraph?", "最后一段的主要观点是什么？"],
          ["Language can be carried by many different physical forms", "语言可以借助许多不同的物理形式来传递"],
          [
            ["Whistled languages are better than spoken ones", "口哨语言比口头语言更好"],
            ["Only islands can develop whistled languages", "只有岛屿才能发展出口哨语言"],
          ],
          [
            '"Language is not tied to any single physical medium. It can be spoken, written, signed with the hands, or... carried across a valley on a whistle."',
            "语言不依赖于任何单一的物理媒介：它可以说、写、用手打出来，也可以用口哨传过山谷。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-do-words-shape-thought",
      title: ["Do Words Shape Thought?", "语言会塑造思维吗？"],
      body: `In 1770, the crew of James Cook's ship spent several weeks repairing it on the eastern coast of northern Australia, beside a river in what is now Queensland. During their stay, they met the local people, who spoke a language called Guugu Yimithirr, and they wrote down a number of its words. One of them, the name of a large grey animal that moved by jumping, entered English as kangaroo. Two centuries later, the same language became famous among experts in linguistics for a quite different reason.

Speakers of Guugu Yimithirr, by tradition, do not use words for left and right, or for in front and behind, to describe where things are. Instead, they use the four directions: north, south, east and west. They do not say that a cup is to the left of a plate, but that it is to the west of it; they might warn someone that there is an insect on his northern leg. To speak this way, a person must know at every moment which direction is north, and researchers who studied the community in the last decades of the twentieth century found that speakers did, with remarkable accuracy, even inside houses or after a long journey through thick forest. The language, it seemed, had taught its speakers to pay attention to something that speakers of English rarely notice.

Results like this have revived an old and controversial question: does the language we speak shape the way we think? In its strong form, which goes back to the American thinker Benjamin Lee Whorf, who wrote before the Second World War, the idea was that language determines thought, so that people cannot think what their language has no words for. This version has been rejected by most experts. People regularly understand ideas for which their language lacks a single word, and they invent new words when they need them. If language really limited thought in this way, translation would be impossible, and so would the learning of new concepts.

A weaker version, however, has found significant support. It holds not that language limits what we can think, but that it influences what we usually notice and remember. One famous study compared speakers of English and Russian. Russian has two separate basic words for blue, one for paler shades and one for darker ones, and Russian speakers were found to be slightly faster at telling apart two shades of blue when they fell on different sides of that boundary. English speakers, who call both shades blue, showed no such advantage. The effect was small, and it disappeared when the volunteers were distracted by a verbal task, which suggests that it depended on the words themselves being active in the mind.

Critics argue that even these results are less impressive than they first appear. Differences in behaviour between speakers of different languages may reflect differences in culture or environment, rather than in language itself. A community that lives in open country may develop both a habit of attending to direction and a language that expresses it, without the language causing the habit.

The most reasonable conclusion seems to be a cautious one. Language does not imprison thought, and people of every language are capable of understanding the same world. But the words and structures we use every day direct our attention in particular ways, making some differences easy and natural to notice and others an effort. For speakers of Guugu Yimithirr, knowing where north is is not a special skill; it is simply part of speaking in the proper way.`,
      names: [
        "James",
        "Cook's",
        "Australia",
        "Queensland",
        "Guugu",
        "Yimithirr",
        "English",
        "American",
        "Benjamin",
        "Lee",
        "Whorf",
        "Russian",
        "Second",
        "World",
        "War",
      ],
      glossed: ["kangaroo"],
      questions: [
        [
          ["How do speakers of Guugu Yimithirr describe where things are?", "说古古伊米德希尔语的人如何描述物体的位置？"],
          ["They use the points of the compass instead of left and right", "他们用东南西北而不是左右"],
          [
            ["They use the words left and right, as English does", "他们像英语一样使用左和右"],
            ["They point with their hands instead of using words", "他们用手指而不用词语"],
          ],
          [
            '"Instead, they use the four directions: north, south, east and west. They do not say that a cup is to the left of a plate, but that it is to the west of it."',
            "他们用罗盘方位来描述：不说杯子在盘子左边，而说在盘子西边。",
          ],
        ],
        [
          ["Why has the strong form of the idea been rejected?", "为什么这一观点的强式说法遭到了否定？"],
          ["People understand ideas their language has no single word for", "人们能理解自己语言中没有对应单词的概念"],
          [
            ["Nobody has ever studied speakers of different languages", "从来没有人研究过说不同语言的人"],
            ["Russian speakers could not tell two shades of blue apart", "说俄语的人分辨不出两种蓝色"],
          ],
          [
            '"People regularly understand ideas for which their language lacks a single word"; if language limited thought, "translation would be impossible."',
            "人们经常能理解自己的语言中没有单个词表达的概念；如果语言真的限制思维，翻译就不可能了。",
          ],
        ],
        [
          ["What is the writer's conclusion?", "作者的结论是什么？"],
          ["Language does not limit thought but directs attention in particular ways", "语言并不限制思维，但会以特定方式引导注意力"],
          [
            ["Language completely determines what people can think", "语言完全决定了人们能想什么"],
            ["Language has no effect at all on the way people think", "语言对人们的思维方式毫无影响"],
          ],
          [
            '"Language does not imprison thought... But the words and structures we use every day direct our attention in particular ways."',
            "语言并不禁锢思维，但我们每天使用的词语和结构会以特定的方式引导我们的注意力。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-a-comma-worth-millions",
      title: ["A Comma Worth Millions", "价值数百万的逗号"],
      body: `Few topics in English grammar cause as much passion as the serial comma, also known as the Oxford comma, after the house style of Oxford University Press. It is the comma that comes before the final and in a list of three or more items: red, white, and blue. Some writers use it in a consistent way; others leave it out, writing red, white and blue, on the grounds that the and already does the work of separating the last two items. Most style guides for newspapers, for instance, leave it out, while many guides for academic and book publishing require it. For most of the time, the choice makes no difference to the meaning. Sometimes, however, it makes a great deal of difference, and in one case in the United States, it was worth about five million dollars.

The case concerned a dairy company in the state of Maine and a group of its delivery drivers, who claimed that they were owed years of overtime pay. Under Maine law, workers who work more than forty hours a week are in general entitled to extra pay. The law, however, lists a number of activities that it excludes from this rule. The list included activities such as preserving, freezing, drying and marketing certain foods, including dairy products, and it ended with the words "packing for shipment or distribution", shipment being the sending of goods to customers.

Everything depended on the final words of the list. The company argued that distribution was a separate item in the list, so that drivers, who distribute products, had no right to overtime pay. The drivers argued that, because there was no comma before or, the phrase was a single item: packing, whether for shipment or for distribution. They packed nothing, so the exception did not apply to them. Had the authors of the law put a comma after shipment, the company's reading would have been obvious. Had it written packing for shipment or for distribution, the drivers' reading would have been. As it stood, the text was ambiguous.

In 2017, a federal appeals court agreed that the law could, with good reason, be read either way. The judge's opinion, which discussed the history of the serial comma and the style guides of the state itself in great detail, observed that Maine's own guide for writing laws actually advised against using the serial comma, which made it impossible to settle the question simply by referring to the missing punctuation. In the end, the court relied on a principle of Maine law: where the meaning of a law protecting workers is really not clear, it should be interpreted in favor of the workers. The drivers won, and the company later agreed to pay them five million dollars.

Soon afterward, the state changed the law. It did not add a serial comma. Instead, it separated all the items of the list with semicolons, so that packing for shipment and distributing now appear as two clearly distinct activities, and the drivers' argument would no longer work.

The case is sometimes shown as a victory for those who support the Oxford comma, but its real lesson is broader. Punctuation is not an ornament; it is part of the grammar of a written sentence, and in legal texts, where every word may be put to the test by people with an interest in reading it in a different way, small marks can carry enormous consequences. Whatever style a writer prefers, the important thing is to apply it in a consistent way and to read every list as a hostile opponent might.`,
      names: ["English", "Oxford", "University", "Press", "United", "States", "Maine", "Maine's", "company's", "drivers'", "judge's"],
      glossed: ["serial", "shipment"],
      questions: [
        [
          ["What did the drivers argue about the phrase in the law?", "司机们对法律中的那个短语提出了什么主张？"],
          [
            "Without a comma, it was a single item about packing, which they did not do",
            "没有逗号，它就是关于包装的一项，而他们并不做包装",
          ],
          [
            ["Distribution was a separate item, so they were exempt", "配送是单独的一项，所以他们被豁免"],
            ["The law did not apply to dairy products", "这项法律不适用于乳制品"],
          ],
          [
            '"Because there was no comma before or, the phrase was a single item: packing, whether for shipment or for distribution. They packed nothing."',
            "因为“or”前面没有逗号，这个短语是一个整体：包装，无论是为了运输还是为了配送；而他们什么也不包装。",
          ],
        ],
        [
          ["On what did the court finally base its decision?", "法院最终依据什么作出判决？"],
          ["A rule that unclear laws protecting workers are read in their favor", "保护工人的法律含义不清时，应作有利于工人的解释"],
          [
            ["The rule in Maine's guide that every list needs a serial comma", "缅因州指南中每个列举都需要连续逗号的规定"],
            ["The fact that the company had admitted its mistake", "公司已经承认了错误"],
          ],
          [
            'The court "relied on a principle of Maine law: where the meaning of a law protecting workers is really not clear, it should be interpreted in favor of the workers."',
            "法院依据缅因州法律的一项原则：保护工人的法律含义确实不清时，应作有利于工人的解释。",
          ],
        ],
        [
          ["What does the writer see as the real lesson of the case?", "作者认为这个案件真正的启示是什么？"],
          [
            "Punctuation is part of grammar, so a style must be applied consistently and carefully",
            "标点是语法的一部分，所以无论哪种风格都要一致而谨慎地使用",
          ],
          [
            ["Every writer must use the Oxford comma", "每个写作者都必须使用牛津逗号"],
            ["Laws should never contain lists", "法律中永远不应该出现列举"],
          ],
          [
            '"Its real lesson is broader. Punctuation is not an ornament"; "whatever style a writer prefers, the important thing is to apply it in a consistent way."',
            "作者认为启示更广泛：标点不是装饰，无论喜欢哪种风格，重要的是一致地使用它。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-the-metaphors-we-live-by",
      title: ["The Metaphors We Live By", "我们赖以生存的隐喻"],
      body: `Most people think of metaphor as an ornament of language, something that poets use to make their writing more vivid and that ordinary speakers can manage without. In 1980, the expert in linguistics George Lakoff and the thinker Mark Johnson challenged this view in a short and influential book, Metaphors We Live By. Metaphor, they argued, is not a special feature of the language of poetry but a basic feature of ordinary thought, so common that we rarely notice it at all.

Consider the way English speakers talk about time. We spend time, save time and waste time. We invest time in a project, run out of time, and wonder whether something was worth our time. We budget our hours and borrow a few minutes from someone. None of these expressions sounds like poetry; they are simply the normal way of speaking. Yet all of them treat time as if it were money, a limited and valuable resource that can be gained, lost and exchanged. According to Lakoff and Johnson, this is not a collection of separate expressions but the evidence of a single hidden metaphor, time is money, which shapes how speakers of English, and members of many modern cultures, actually experience and organize their days.

Many such metaphors can be found once you begin to look for them. Ideas are often treated as food: we find a suggestion hard to swallow, have food for thought, digest a long report, and chew on a difficult problem. Emotions are connected with height: we feel up or down, our spirits rise and fall, and we fall into a depression. Understanding is treated as seeing: we see what someone means, shed light on a problem, and find an explanation clear or cloudy. In each case, an abstract domain that is difficult to grasp is understood in terms of a concrete one that we know from physical experience.

The theory has practical consequences, because metaphors do not merely describe; they also highlight some aspects of a situation and hide others. A famous experiment by psychologists at Stanford University illustrates this. Volunteers read a short report about rising crime in an invented city. For half of them, crime was described as a wild animal attacking the city; for the other half, as a virus infecting it. The rest of the report was identical. Volunteers who read the first version were more likely to recommend catching and punishing offenders, while those who read the second were more likely to recommend investigating causes and reforming social conditions. Most striking of all, few volunteers mentioned the metaphor when asked what had influenced their opinion. They believed they had been persuaded by the statistics.

The claims of Lakoff and Johnson have been the subject of debate. Some experts in linguistics argue that many so-called metaphors are dead, that a speaker who says she spent an hour reading is no longer thinking of money at all. Even so, the central insight has proved durable. The metaphors embedded in a language offer ready ways of thinking, and because they feel natural, they are rarely examined. For anyone who writes or speaks in order to persuade, and for anyone who listens, it is worth asking not only what a metaphor says but what it quietly leaves out.`,
      grammar: ["word-order-for-emphasis"],
      names: ["George", "Lakoff", "Mark", "Johnson", "Metaphors", "We", "Live", "By", "English", "Stanford", "University"],
      questions: [
        [
          ["According to Lakoff and Johnson, what is metaphor?", "按照莱考夫和约翰逊的观点，隐喻是什么？"],
          ["A basic feature of ordinary thought", "日常思维的一个基本特征"],
          [
            ["An ornament used mainly by poets", "主要由诗人使用的装饰"],
            ["A mistake that careful speakers avoid", "谨慎的说话者会避免的错误"],
          ],
          [
            'Metaphor "is not a special feature of the language of poetry but a basic feature of ordinary thought, so common that we rarely notice it at all."',
            "隐喻不是诗歌语言的特殊特征，而是日常思维的基本特征，常见到我们几乎注意不到。",
          ],
        ],
        [
          [
            "Why does the writer list expressions such as 'spend time' and 'waste time'?",
            "作者为什么列举“spend time”“waste time”这样的说法？",
          ],
          ["To show that they all come from one underlying metaphor", "为了说明它们都来自同一个深层隐喻"],
          [
            ["To show that English speakers waste too much time", "为了说明说英语的人浪费了太多时间"],
            ["To prove that these expressions are poetic", "为了证明这些说法富有诗意"],
          ],
          [
            'These expressions are "not a collection of separate expressions but the evidence of a single hidden metaphor, time is money."',
            "这些说法不是零散的表达，而是同一个深层隐喻“时间就是金钱”的证据。",
          ],
        ],
        [
          ["What does the Stanford experiment suggest?", "斯坦福的实验说明了什么？"],
          ["A metaphor can influence opinions without people noticing it", "隐喻可以在人们不知不觉中影响他们的观点"],
          [
            ["People always notice the metaphors they read", "人们总能注意到自己读到的隐喻"],
            ["Statistics matter more than the words around them", "统计数字比周围的文字更重要"],
          ],
          [
            'The two groups recommended different solutions, yet "few volunteers mentioned the metaphor when asked what had influenced their opinion."',
            "两组人提出了不同的解决办法，但被问到什么影响了自己的看法时，很少有人提到那个隐喻。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-hands-that-speak",
      title: ["Hands That Speak", "会说话的双手"],
      body: `For most of history, the sign languages of deaf people were regarded, even by many of those who taught deaf children, as little more than a collection of gestures. They were seen as a crude replacement for speech, without grammar and with no way of expressing abstract ideas. It was not until the second half of the twentieth century that experts in linguistics began to give them serious attention. What they found overturned that view completely.

The turning point came in 1960, when William Stokoe, an English teacher at Gallaudet College in Washington, the only university in the world designed for deaf students, published a short study of the signing of his students. Stokoe had noticed that signs were not single pictures that could not be divided. Each one could be broken down into a small number of parts: the shape of the hand, its location relative to the body, and its movement. Changing just one of these parts could change the meaning of a sign entirely, in exactly the way that changing one sound turns the English word cat into bat. Signs, in other words, had an internal structure, comparable to the system of sounds in a spoken language. Stokoe went on to publish a dictionary of American Sign Language in 1965, and his work, though initially met with hostility by some of his colleagues, opened a whole field of research.

Later studies showed that sign languages have complex grammar of their own, with rules for word order, for agreement and for showing time. Many of these rules use the space in front of the person signing in ways that spoken languages cannot. A person signing can establish a location for someone being discussed and then refer back to that person simply by turning a hand toward the location. Facial expressions, far from merely showing emotion, often perform grammatical functions, such as showing that a sentence is a question or a condition.

Sign languages are also not, as many hearing people assume, signed versions of the spoken language around them. American Sign Language descends largely from French Sign Language, brought to the United States in 1817 by a deaf French teacher, Laurent Clerc, who helped to found the first permanent school for deaf children in the country. As a result, people who use American Sign Language cannot understand those who use British Sign Language, even though English is spoken in both countries.

Perhaps the most remarkable evidence came from Nicaragua. Before about 1980, deaf people there were largely isolated from each other, and most communicated with their families using simple home signs. When new schools for deaf children opened in the capital, the teachers tried to teach spoken Spanish and the reading of movements of the mouth, with little success. In the playground and on the school buses, however, the children began to develop a shared system of signs. Researchers who studied it over the following decades found that each new group of young children who entered the school made the system more regular and more complex than the one they had learned, adding grammatical features that the older students had never used. Within a generation, a complete language, now known as Nicaraguan Sign Language, had emerged, created not by adults but by children.

The recognition of sign languages as genuine languages has had deep consequences. For a long period, many schools had banned signing in class, believing that it would prevent them from learning to speak. Today, a growing number of countries recognize their national sign languages in law, and deaf children are increasingly taught in both a sign language and the written language of their country. The study of signing has also changed linguistics itself, demonstrating that the human capacity for language is not tied to the voice and the ear, but can find expression through the hands and the eyes.`,
      names: [
        "William",
        "Stokoe",
        "English",
        "Gallaudet",
        "College",
        "Washington",
        "American",
        "Sign",
        "Language",
        "French",
        "United",
        "States",
        "Laurent",
        "Clerc",
        "British",
        "Nicaragua",
        "Spanish",
        "Nicaraguan",
      ],
      questions: [
        [
          ["What did William Stokoe discover about signs?", "威廉·斯托基发现了手语符号的什么特点？"],
          [
            "Each sign is made of parts, and changing one part can change its meaning",
            "每个手语符号由几个部分组成，改变其中一部分就可能改变意思",
          ],
          [
            ["Each sign is a single picture that cannot be divided", "每个手语符号都是一个不可分割的图画"],
            ["Signs are copies of English words", "手语符号是英语单词的复制品"],
          ],
          [
            'Signs "were not single pictures that could not be divided": each "could be broken down" into the shape of the hand, its location and its movement, and changing one part "could change the meaning of a sign entirely."',
            "手语符号不是不可分割的图画：每个符号可以分解为手形、位置和动作，改变其中一项就可能完全改变意思。",
          ],
        ],
        [
          [
            "Why can users of American and British Sign Language not understand each other?",
            "为什么美国手语和英国手语的使用者无法互相理解？",
          ],
          ["The two languages have different origins, unrelated to spoken English", "这两种语言来源不同，与英语口语无关"],
          [
            ["British Sign Language has no grammar", "英国手语没有语法"],
            ["American Sign Language is a signed version of spoken English", "美国手语是英语口语的手势版本"],
          ],
          [
            'Sign languages are not "signed versions of the spoken language around them": American Sign Language "descends largely from French Sign Language."',
            "手语并不是周围口语的手势版本：美国手语主要源自法国手语，所以与英国手语互不相通。",
          ],
        ],
        [
          ["Why does the writer call the evidence from Nicaragua 'the most remarkable'?", "作者为什么称来自尼加拉瓜的证据“最引人注目”？"],
          ["It showed children creating a complete new language themselves", "它显示了孩子们自己创造出一门完整的新语言"],
          [
            ["It proved that lip reading is the best method for deaf children", "它证明了读唇是聋童最好的学习方法"],
            ["It showed that adults teach sign language best", "它表明成年人最擅长教手语"],
          ],
          [
            'Each new group of children made the system "more regular and more complex", until "a complete language... had emerged, created not by adults but by children."',
            "每一批新入学的孩子都让这个系统更规则、更复杂，最终一门完整的语言诞生了，它是由孩子而不是成人创造的。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-a-language-for-the-whole-world",
      title: ["A Language for the Whole World", "为全世界创造的语言"],
      body: `Ludwik Zamenhof grew up in the middle of the nineteenth century in Białystok, a town in what was then the Russian Empire and is now Poland. Its inhabitants spoke Polish, Russian, German and Yiddish, and the young Zamenhof, the son of a doctor and a passionate student of languages, became convinced that the divisions between these communities, and the fear and hostility they bred, were made worse by the fact that they could not understand one another. If all people shared a second language, neutral and easy to learn, belonging to no nation in particular, perhaps they would begin to regard one another as neighbors rather than strangers.

He spent years constructing such a language, and in 1887 he published a short book describing it, under the name Doktoro Esperanto, which means a person who hopes. The name was soon given to the language itself. Its design reflected Zamenhof's conviction that a language for everyone had to be easy for everyone. Its grammar could be described in sixteen short rules with no exceptions. Every word that names a thing ends in o, and every word that describes a thing ends in a. As a result, the function of a word can be seen at a glance. Spelling follows sound perfectly: every letter has one sound, and every word is pronounced as it is written. New words can be made without limit by adding prefixes and suffixes to a root. The prefix mal, for example, turns a word into its opposite. From bona, good, comes malbona, bad, so a student does not need to memorize a separate word for every opposite.

The language spread with unexpected speed. Within a few decades, it had clubs, journals and an international conference, first held in France in 1905. An original literature began to appear alongside translations of classic works. Some families adopted it as a home language, and today there are perhaps a thousand native speakers who have learned it from birth. Estimates of the total number of people who can use it vary a great deal, from a few hundred thousand to two million, and none of them is very reliable.

Yet Zamenhof's larger hope was not fulfilled. Esperanto never became the second language of the world, and the role he imagined for it has been taken instead by English, a language whose spelling is well known for being irregular and whose grammar is full of exceptions. The reasons are mostly not linguistic. Languages spread with power, trade and culture, and in the twentieth century the economic and political influence of Britain and the United States made English the language that people had practical reasons to learn. An easy language with no army, no economy and no film industry behind it could not compete.

Critics have also asked whether Esperanto is as neutral as its creator intended. Its vocabulary is drawn mainly from European languages, especially Latin and the languages descended from it, so it is considerably easier for a speaker of Spanish or Italian than for a speaker of Chinese or Japanese. Those who support it reply that it is still far easier for everyone than any national language. In contrast to English, it gives no group the advantage of speaking it from birth.

Whatever its limits, Esperanto remains the most successful constructed language ever created, and its central idea still deserves respect. It was an attempt to solve a political problem through language: to give people who share no first language a meeting place in which no one is a foreigner. That the world chose a different solution says less about the quality of Zamenhof's language than about the way languages actually spread.`,
      names: [
        "Ludwik",
        "Zamenhof",
        "Zamenhof's",
        "Białystok",
        "Russian",
        "Empire",
        "Poland",
        "Polish",
        "German",
        "Yiddish",
        "Doktoro",
        "Esperanto",
        "France",
        "English",
        "Britain",
        "United",
        "States",
        "European",
        "Latin",
        "Spanish",
        "Italian",
        "Chinese",
        "Japanese",
      ],
      glossed: ["o", "mal", "bona", "malbona"],
      questions: [
        [
          ["Why did Zamenhof want to create a new language?", "柴门霍夫为什么想创造一门新语言？"],
          [
            "He believed a shared neutral language could reduce hostility between communities",
            "他相信一门共同的中立语言能减少群体之间的敌意",
          ],
          [
            ["He wanted to replace Polish and Russian in Białystok", "他想在比亚韦斯托克取代波兰语和俄语"],
            ["He needed a secret language for his medical work", "他的医疗工作需要一种秘密语言"],
          ],
          [
            'He was convinced that the divisions and hostility between communities "were made worse by the fact that they could not understand one another."',
            "他确信群体之间的隔阂和敌意因为彼此无法理解而加剧，共同的第二语言或许能让人们视彼此为邻居。",
          ],
        ],
        [
          [
            "Why, according to the writer, did English rather than Esperanto become the world's second language?",
            "按照作者的说法，为什么成为世界第二语言的是英语而不是世界语？",
          ],
          ["Languages spread with power, trade and culture, not because they are easy", "语言随着权力、贸易和文化传播，而不是因为它容易"],
          [
            ["English has simpler grammar than Esperanto", "英语的语法比世界语更简单"],
            ["Esperanto was too difficult for most learners", "世界语对大多数学习者来说太难了"],
          ],
          [
            '"The reasons are mostly not linguistic. Languages spread with power, trade and culture." English spelling and grammar are in fact irregular.',
            "原因主要不是语言本身：语言随着权力、贸易和文化传播；事实上英语的拼写和语法都很不规则。",
          ],
        ],
        [
          ["What is the writer's attitude toward Esperanto?", "作者对世界语持什么态度？"],
          [
            "Respectful: it failed in its larger aim, but not because it was a poor language",
            "尊重：它没有实现更大的目标，但并不是因为它是一门糟糕的语言",
          ],
          [
            ["Dismissive: it was a foolish idea from the start", "轻视：它从一开始就是个愚蠢的想法"],
            ["Uncritical: it is perfectly neutral for everyone", "毫无保留：它对每个人都完全中立"],
          ],
          [
            'Its central idea "still deserves respect", and the world\'s choice "says less about the quality of Zamenhof\'s language than about the way languages actually spread." The writer also reports the criticism about neutrality.',
            "作者认为它的核心理念仍值得尊重，世界的选择与语言本身的质量关系不大；同时作者也介绍了关于中立性的批评。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-why-english-spelling-is-so-strange",
      title: ["Why English Spelling Is So Strange", "英语拼写为什么如此奇怪"],
      body: `Anyone who has learned English as a foreign language knows that its spelling is a poor guide to its pronunciation. The letters ough are pronounced in different ways in though, through, tough and cough; the k in knight and the b in debt are silent; and the vowel written ea sounds different in meat, great and head. English children, too, take considerably longer to learn to read than children learning languages with more regular spelling, such as Finnish or Italian. How did a writing system become so inconsistent? The answer lies in history, and in particular in a series of events that took place in England between about 1400 and 1700.

The first was a remarkable change in pronunciation that experts in linguistics call the Great Vowel Shift. Over roughly three centuries, the long vowels of English moved, one after another, to new positions in the mouth. In the time of Geoffrey Chaucer, at the end of the fourteenth century, the word bite was pronounced roughly as beet is today, meet was pronounced roughly like mate, and house was pronounced something like hoose. By the time of Shakespeare, two centuries later, most of these vowels had moved to their modern sounds. Why the shift happened is still a matter of argument; some experts connect it with the movement of people into London after the terrible diseases of the fourteenth century, which brought speakers of different dialects together.

The second event was the arrival of printing. In 1476, William Caxton set up the first printing press in England, at Westminster, and printed books quickly became the main way in which written English spread. Printers needed each word to be spelled in the same way every time, and over the following two centuries the spelling of most words gradually became fixed. The problem was one of timing. Spelling became fixed while the pronunciation was still changing, so the written forms preserved the sounds of an earlier English that nobody spoke any more. The k in knight, for example, was once pronounced, as was the gh, which represented a sound similar to the final sound of the Scottish word loch.

Printing also added some irregular forms of its own. Some of Caxton's early workers came from Flanders, and the h in ghost, which earlier English writers had spelled without it, probably owes something to the spelling of the related Flemish word. Printers were also paid by the line, which may have encouraged them to add extra letters, though experts disagree about how much this mattered.

A third influence came from thinkers of the Renaissance, who admired Latin and wanted English spelling to display the Latin origins of words. Debt had been spelled dette, following French, until writers added a b to show its connection with the Latin debitum. The b was never pronounced. In a few cases, these writers were simply wrong: the s in island was added because of an imagined connection with the Latin insula, although the English word had in fact developed from an entirely different Old English word.

Proposals to reform English spelling have been made ever since, and some have succeeded in a small way. In the United States, Noah Webster, the author of a famous dictionary, promoted simpler forms, such as dropping the u from words like colour, which became standard there. But no comprehensive reform has ever been adopted, for good reasons as well as bad ones. Spelling words as they sound would require choosing whose pronunciation to follow, among the many accents of the countries where English is spoken, and it would make the vast existing body of written English look out of date at once. Moreover, the present spelling has one hidden advantage: it often shows the relationships between words that sound different, such as sign and signature, or nation and national. English spelling, in other words, is a record of its own history, inconvenient for those learning it but full of information for anyone who knows how to read it.`,
      grammar: ["cleft-sentences"],
      names: [
        "English",
        "Finnish",
        "Italian",
        "England",
        "Great",
        "Vowel",
        "Shift",
        "Geoffrey",
        "Chaucer",
        "Shakespeare",
        "London",
        "William",
        "Caxton",
        "Caxton's",
        "Westminster",
        "Scottish",
        "Flanders",
        "Flemish",
        "Renaissance",
        "Latin",
        "French",
        "Old",
        "United",
        "States",
        "Noah",
        "Webster",
      ],
      glossed: [
        "ough",
        "though",
        "tough",
        "cough",
        "knight",
        "debt",
        "ea",
        "dette",
        "debitum",
        "insula",
        "loch",
        "u",
        "beet",
        "mate",
        "hoose",
        "ghost",
        "gh",
        "k",
        "b",
        "h",
        "s",
      ],
      questions: [
        [
          ["What was the Great Vowel Shift?", "什么是元音大推移？"],
          [
            "A change in which the long vowels of English moved to new sounds over about three centuries",
            "英语长元音在大约三个世纪中逐渐变成新读音的变化",
          ],
          [
            ["A reform of English spelling made by printers", "印刷商对英语拼写进行的改革"],
            ["A change in the way English vowels were written", "英语元音书写方式的变化"],
          ],
          [
            '"Over roughly three centuries, the long vowels of English moved, one after another, to new positions in the mouth." It was a change in pronunciation, not in writing.',
            "在大约三个世纪里，英语的长元音一个接一个地改变了发音位置；这是发音的变化，而不是书写的变化。",
          ],
        ],
        [
          ["Why did printing make English spelling so different from its pronunciation?", "为什么印刷术使英语拼写与发音差别如此之大？"],
          ["Spelling became fixed while pronunciation was still changing", "拼写固定下来时，发音还在变化"],
          [
            ["Printers refused to use the forms chosen by scholars", "印刷商拒绝采用学者的拼写"],
            ["Printing stopped the Great Vowel Shift", "印刷术阻止了元音大推移"],
          ],
          [
            '"Spelling became fixed while the pronunciation was still changing, so the written forms preserved the sounds of an earlier English that nobody spoke any more."',
            "拼写固定时发音仍在变化，所以书面形式保留了一种已经没人说的早期英语的发音。",
          ],
        ],
        [
          ["How does the writer view English spelling in the last paragraph?", "作者在最后一段如何看待英语拼写？"],
          [
            "Inconvenient, but valuable as a record of history and of links between words",
            "不方便，但作为历史和词语之间联系的记录很有价值",
          ],
          [
            ["Perfect, and in no need of any change", "完美无缺，不需要任何改变"],
            ["Useless, and in urgent need of complete reform", "毫无用处，急需彻底改革"],
          ],
          [
            'Spelling is "inconvenient for those learning it but full of information"; it "often shows the relationships between words that sound different, such as sign and signature."',
            "作者认为英语拼写对学习者不方便，但信息丰富，常能显示读音不同的词之间的联系。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-two-ways-to-translate",
      title: ["Two Ways to Translate", "两种翻译方法"],
      body: `Every translator faces the same basic choice. Should a translation stay as close as possible to the words of the original, or should it try to produce the same effect as the original on the people who read it, even if that means changing the words? The debate is at least two thousand years old. The Roman speaker and politician Cicero, who translated Greek speeches into Latin, said that he had rendered them not as a translator but as a speaker, keeping the force and style of the original rather than counting out its words one by one. Four centuries later, Saint Jerome, who translated the Bible into Latin, described his own method in a letter as translating sense for sense rather than word for word, though he made an exception for scripture itself, where he believed even the order of the words held meaning.

A simple example shows what is at stake. The English expression it's raining cats and dogs means that it is raining very hard. Translated word for word into another language, it becomes silly: anyone reading it would imagine animals falling from the sky. A translator who works sense for sense would replace it with whatever expression the target language uses for heavy rain, which might involve ropes or anything else. The meaning survives; the cats and dogs disappear. In the twentieth century, the American expert in linguistics Eugene Nida, who studied the translation of the Bible into hundreds of languages, gave this approach a name, dynamic equivalence, and argued that a good translation should produce in its audience the same response that the original produced in its first audience.

Yet translating word for word still has strong support, especially when it comes to literature. A translation that removes everything foreign, they argue, takes away precisely what makes a text from another culture worth reading. If a Chinese poem relies on an image that seems strange in English, perhaps the audience should experience that strange image rather than be protected from it. The German thinker Friedrich Schleiermacher described the choice in famous words in 1813: the translator can either leave the author in peace and bring the audience to him, or leave the audience in peace and bring the author to them.

The difference becomes vivid when we compare translations of the same text. The very first line of Homer's Odyssey describes its hero with a single Greek word, polytropos, which literally means of many turns. It can suggest a man who traveled a great deal, a man of many skills, or a man who is clever, full of tricks and hard to trust. English translators have rendered it in dozens of ways: as a man of many ways, of many turns, of many devices. In 2017, Emily Wilson, the first woman to publish an English translation of the Odyssey, chose a single, plain word: complicated. Each version can be defended, and each emphasizes a different aspect of the original. None contains all of it. Reading two translations side by side is often the best way for someone who does not know the original language to sense how much one word can contain.

Machine translation has made this old debate practical again. Modern translation programs, which since about 2016 have been based on artificial neural networks that learned from enormous collections of translated texts, are very good at translating sense for sense in everyday language: they usually translate idioms by their meaning rather than word for word. They are much less reliable with poetry, with humor, with words that can mean two things at once and with anything that depends on knowledge of the world that is not contained in the text.

Perhaps the most honest conclusion is that there is no single correct way to translate, only different purposes. A contract needs precision; a novel needs life; a poem may need both and can rarely have them. The translator's art lies in knowing what matters most in a particular text, and in being honest about what has been given up to keep it.`,
      grammar: ["word-order-for-emphasis"],
      names: [
        "Roman",
        "Cicero",
        "Greek",
        "Latin",
        "Saint",
        "Jerome",
        "Bible",
        "English",
        "American",
        "Eugene",
        "Nida",
        "Chinese",
        "German",
        "Friedrich",
        "Schleiermacher",
        "Homer's",
        "Odyssey",
        "Emily",
        "Wilson",
        "translator's",
      ],
      glossed: ["polytropos"],
      questions: [
        [
          ["How did Saint Jerome describe his method of translation?", "圣哲罗姆如何描述他的翻译方法？"],
          ["Sense for sense rather than word for word, except for scripture", "意译而不是逐字翻译，但经文除外"],
          [
            ["Word for word in every text he translated", "他翻译的所有文本都逐字翻译"],
            ["As a speaker rather than as a translator", "作为演说者而不是译者"],
          ],
          [
            'Jerome described "translating sense for sense rather than word for word, though he made an exception for scripture itself." Translating as a speaker was Cicero\'s description.',
            "哲罗姆说自己是意译而非逐字翻译，但经文除外；“作为演说者翻译”是西塞罗的说法。",
          ],
        ],
        [
          ["Why does the writer compare different English versions of the word polytropos?", "作者为什么比较 polytropos 一词的不同英译？"],
          ["To show that each translation emphasizes a different part of a rich original", "为了说明每种译法都强调了丰富原文的不同方面"],
          [
            ["To prove that Emily Wilson's version is the only correct one", "为了证明艾米莉·威尔逊的译法是唯一正确的"],
            ["To show that the Odyssey cannot be translated at all", "为了说明《奥德赛》根本无法翻译"],
          ],
          [
            '"Each version can be defended, and each emphasizes a different aspect of the original. None contains all of it."',
            "每种译法都站得住脚，各自强调了原文的不同方面，但没有一种能完全涵盖原文。",
          ],
        ],
        [
          ["What is the writer's conclusion about translation?", "作者对翻译得出了什么结论？"],
          ["The right method depends on the purpose of the text", "正确的方法取决于文本的目的"],
          [
            ["Word-for-word translation is always more honest", "逐字翻译总是更诚实"],
            ["Machines will soon translate poetry perfectly", "机器很快就能完美地翻译诗歌"],
          ],
          [
            '"There is no single correct way to translate, only different purposes. A contract needs precision; a novel needs life."',
            "作者认为没有唯一正确的翻译方式，只有不同的目的：合同需要精确，小说需要生命力。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-language-the-picture-that-became-a-word",
      title: ["The Picture That Became a Word", "变成了词的图画"],
      body: `In 2015, the editors of Oxford Dictionaries announced their word of the year. It was not, in a strict sense, a word at all, but a small yellow face with tears of joy streaming from its eyes. The choice was in part a joke and in part a serious observation. That year, according to research carried out for the dictionary, the face had been the most used emoji in the world, making up around a fifth of all the emoji sent in Britain and a sixth of those sent in the United States. A picture, it seemed, had become one of the most common units of written communication.

Emoji began in Japan. In 1999, Shigetaka Kurita, who worked for a Japanese mobile phone company, designed a set of about one hundred and seventy simple pictures, each only twelve tiny squares wide and twelve high, to be sent in text messages. The word emoji comes from the Japanese words for picture and character, and it is only by chance that it looks like the English word emotion. The pictures were popular in Japan, but for years they could not travel abroad, because each phone company used its own system. That changed in 2010, when emoji were included in Unicode, the international standard that allows computers everywhere to represent the same characters. Once Apple and Google added emoji keyboards to their phones, their use spread around the world in a few years. In 2016, the Museum of Modern Art in New York acquired Kurita's original set for its permanent collection.

Why did emoji become so popular? One explanation is that they solve a real problem of written communication. When people talk in person, much of the meaning of an utterance comes not from the words but from tone of voice, facial expression and gesture. A remark that sounds friendly when spoken with a smile can seem cold, or even hostile, in a short text message. Emoji restore some of what writing loses. A smiling face can signal that a comment is a joke; a raised thumb can acknowledge a message without the effort of writing a reply.

This advantage has a cost: emoji can mean very different things to different people. A study published in 2016 by researchers at the University of Minnesota asked people to rate the emotion expressed by a number of common emoji and found that they often disagreed, sometimes about whether an emoji was positive or negative at all. The problem was made worse by the fact that each company draws its own version of each emoji, so that the same face can look cheerful on one phone and slightly anxious on another. The person who sends a message and the person who receives it may be looking at different pictures without knowing it.

Are emoji, then, a new language? Most experts in linguistics say they are not. A language has a grammar, a set of rules for combining its units into an infinite variety of messages, and emoji have nothing comparable. It is possible to tell a simple story in emoji, but it is very difficult to express a conditional, a negative or a past event without words. Emoji work best not as a replacement for language but alongside it, more like gestures or facial expressions than like words.

Seen in that light, the panic that sometimes greets them, the fear that young people will forget how to write, seems misplaced. People who use emoji are not abandoning language; they are adding a layer of tone to it, much as writers have always done with punctuation. The little yellow face of 2015 did not replace any words. It simply showed, in a way that words alone often struggle to, how the writer felt about them.`,
      glossed: ["emoji"],
      names: [
        "Oxford",
        "Dictionaries",
        "Britain",
        "United",
        "States",
        "Japan",
        "Shigetaka",
        "Kurita",
        "Kurita's",
        "Japanese",
        "English",
        "Unicode",
        "Apple",
        "Google",
        "Museum",
        "Modern",
        "Art",
        "New",
        "York",
        "University",
        "Minnesota",
      ],
      questions: [
        [
          ["Why could emoji not travel abroad at first?", "为什么表情符号起初无法传到国外？"],
          [
            "Each phone company used its own system until they were included in Unicode",
            "在被纳入统一码之前，每家手机公司都使用自己的编码",
          ],
          [
            ["They were only allowed in Japanese text messages by law", "法律规定它们只能用于日文短信"],
            ["People outside Japan did not find them popular", "日本以外的人不喜欢它们"],
          ],
          [
            '"For years they could not travel abroad, because each phone company used its own system. That changed in 2010, when emoji were included in Unicode."',
            "多年来它们无法传到国外，因为每家手机公司都用自己的编码；2010 年表情符号被纳入统一码后情况才改变。",
          ],
        ],
        [
          ["According to the writer, what problem do emoji help to solve?", "按照作者的说法，表情符号帮助解决了什么问题？"],
          ["Writing loses the tone of voice and facial expressions of speech", "书面文字失去了说话时的语气和面部表情"],
          [
            ["Typing words on a phone is too slow", "在手机上打字太慢"],
            ["People in different countries speak different languages", "不同国家的人说不同的语言"],
          ],
          [
            'In conversation, much meaning "comes not from the words but from tone of voice, facial expression and gesture." "Emoji restore some of what writing loses."',
            "面对面交谈时，很多意思来自语气、表情和手势，而不是词语；表情符号恢复了书面文字失去的一部分。",
          ],
        ],
        [
          ["What is the writer's view of the fear that emoji will harm writing?", "作者如何看待“表情符号会损害写作”的担忧？"],
          [
            "It seems misplaced, because emoji add tone to language rather than replace it",
            "这种担忧似乎没有道理，因为表情符号是为语言增添语气，而不是取代语言",
          ],
          [
            ["It is justified, because emoji are replacing words", "这种担忧有道理，因为表情符号正在取代词语"],
            ["It is impossible to judge without more research", "没有更多研究就无法判断"],
          ],
          [
            'The panic "seems misplaced. People who use emoji are not abandoning language; they are adding a layer of tone to it."',
            "作者认为这种恐慌没有道理：使用表情符号的人并没有抛弃语言，而是为它增添了一层语气。",
          ],
        ],
      ],
    }),
  ],
};
