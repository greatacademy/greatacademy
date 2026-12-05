// The reading unit of the C1 theme Arts, Media and Culture: how works of art become famous, shock their first audiences,
// are forged, lost and found, and how critics and the public come to judge them.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("arts"), "inversion-for-effect"]);

/** readingArts is the reading unit of the theme Arts, Media and Culture. */
export const readingArts: ReadingUnitDef = {
  id: "c1-reading-arts",
  title: t("Arts, Media and Culture", "艺术、媒体与文化"),
  passages: [
    passage({
      id: "c1-arts-the-empty-space-on-the-wall",
      title: ["The Empty Space on the Wall", "墙上的空位"],
      body: `On the morning of Monday 21 August 1911, the Louvre in Paris was closed to the public, as it was every Monday. A man in the white working clothes of the museum's staff took a small painting off the wall of one of its rooms, removed it from its case of wood and glass in a quiet stairway, hid it under his clothes and walked out of the building. The painting was the Mona Lisa, by Leonardo da Vinci. Not until the following day did anyone notice that it was missing, and even then the guards at first assumed that it had been taken away so that photos could be made of it.

At the time, the Mona Lisa was admired by experts as a masterpiece, but it was by no means the most famous painting in the world. Many visitors to the Louvre walked past it on their way to larger and more dramatic works. The theft changed that. Newspapers in France and abroad printed its image on their front pages, day after day. When the museum opened again after a week, crowds came to stare at the empty space on the wall where the painting had hung, together with the four iron hooks that had held it. Among those whom the police wanted to question were the poet Guillaume Apollinaire, who was held in prison for a short time, and the young painter Pablo Picasso. Both were innocent.

For more than two years, there was no sign of the painting. Then, in November 1913, Alfredo Geri, who bought and sold art in Florence, received a letter from a man who offered to sell it. The writer was Vincenzo Peruggia, an Italian who had worked in Paris as a carpenter and glazier and had helped to fit glass to protect some of the works in the Louvre, including the Mona Lisa. He had kept the painting in a trunk in his small room in Paris throughout the whole search. Geri arranged for the director of the Uffizi Gallery to examine it, confirmed that it was genuine, and informed the police. Peruggia was arrested in his hotel.

At his trial, Peruggia described himself as a patriot. Leonardo had been Italian, he said, and he believed, though it was not true, that the painting had been stolen from Italy by Napoleon; he had simply wanted to return it to its home. Many Italians admired him, and his sentence was short. Some experts in history doubt that patriotism was his only motive, since he had, after all, tried to sell the painting, and there were later rumors that others had been involved in a plan to sell copies. The full truth may never be known.

The painting was shown in Florence, Rome and Milan, where enormous crowds came to see it, before being returned to Paris at the end of 1913. By then, it had become something it had not been before: a celebrity. Its face was known to people who had never visited a museum and never would. In the decades that followed, it was copied, parodied and used in advertising more than perhaps any other work of art.

Today, about ten million people visit the Louvre each year, and most of them try to see the Mona Lisa, which hangs behind thick glass to protect it. Many leave disappointed: it is smaller than they expected, and it is difficult to see well through the crowd. The story raises a question that is not comfortable for anyone who judges art. How much of the painting's fame comes from its qualities as a painting, which experts have praised for centuries, and how much from the fact that it disappeared, which made it a story? Rarely has an absence done so much for a reputation.`,
      grammar: ["inversion-for-effect"],
      names: [
        "Monday",
        "Louvre",
        "Paris",
        "museum's",
        "Mona",
        "Lisa",
        "Leonardo",
        "da",
        "Vinci",
        "France",
        "Guillaume",
        "Apollinaire",
        "Pablo",
        "Picasso",
        "Florence",
        "Alfredo",
        "Geri",
        "Vincenzo",
        "Peruggia",
        "Italian",
        "Italians",
        "Uffizi",
        "Gallery",
        "Italy",
        "Napoleon",
        "Rome",
        "Milan",
        "painting's",
      ],
      glossed: ["stairway", "hooks", "glazier", "carpenter", "trunk", "patriot", "patriotism", "celebrity", "parodied", "masterpiece"],
      questions: [
        [
          ["What was the effect of the theft on the fame of the Mona Lisa?", "这起盗窃案对《蒙娜丽莎》的名气产生了什么影响？"],
          ["It made the painting far more famous than it had been", "它让这幅画比以前出名得多"],
          [
            ["It made people forget the painting", "它让人们忘记了这幅画"],
            [
              "It had no effect, because the painting was already the most famous in the world",
              "没有影响，因为这幅画本来就是世界上最有名的画",
            ],
          ],
          [
            'Before the theft it "was by no means the most famous painting in the world", but afterwards "it had become something it had not been before: a celebrity."',
            "失窃之前，它远不是世界上最有名的画；失窃之后，它成了以前从未是过的东西：一位名人。",
          ],
        ],
        [
          ["Why do some historians doubt Peruggia's account of his motive?", "为什么有些历史学家怀疑佩鲁贾对作案动机的说法？"],
          [
            "He had tried to sell the painting, and there were rumors that others were involved",
            "他曾试图卖掉这幅画，而且有传言说还有别人参与",
          ],
          [
            ["He was not really Italian", "他其实不是意大利人"],
            ["He admitted that he wanted to keep the painting himself", "他承认自己想把画留下"],
          ],
          [
            'Experts doubt that patriotism "was his only motive, since he had, after all, tried to sell the painting, and there were later rumors that others had been involved."',
            "历史学家怀疑爱国并不是他唯一的动机，因为他毕竟试图卖掉这幅画，而且后来还有传言说另有他人参与。",
          ],
        ],
        [
          ["What question does the writer raise at the end of the passage?", "作者在文章结尾提出了什么问题？"],
          [
            "How much of the painting's fame comes from its quality and how much from the story of its theft",
            "这幅画的名气有多少来自它本身的品质，有多少来自它失窃的故事",
          ],
          [
            ["Whether the painting in the Louvre is a copy", "卢浮宫里的那幅画是不是复制品"],
            ["Whether museums should close on Mondays", "博物馆是否应该在周一闭馆"],
          ],
          [
            'The writer asks: "How much of the painting\'s fame comes from its qualities as a painting, which experts have praised for centuries, and how much from the fact that it disappeared, which made it a story?"',
            "作者问道：这幅画的名气有多少来自它作为一幅画的品质，有多少来自它的失踪，因为失踪让它变成了一个故事？",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-night-the-audience-rioted",
      title: ["The Night the Audience Rioted", "观众骚动的那一夜"],
      body: `On 29 May 1913, a new theater on the Avenue Montaigne in Paris was full for the first performance of a ballet called The Rite of Spring. The music was by Igor Stravinsky, a Russian composer of thirty, and the dancing was created by Vaslav Nijinsky, the most celebrated star of the Ballets Russes, a company that had astonished Paris for several seasons with its color and energy. The ballet told the story of an ancient ritual, in which a young woman dances until she falls to the ground, chosen as an offering to the spring.

Hardly had the music begun when the trouble started. The opening melody, played by a bassoon so high that many in the hall did not recognize the instrument, was followed by music that was not like anything most of the audience had heard: rhythms that changed from bar to bar, chords that seemed to clash, and loud repeated beats that made the floor shake. When the curtain rose, the members of the company did not move in the elegant way that audiences expected from ballet. They stamped, jumped with heavy steps and turned their feet in toward each other, their movements nearer to what many people saw as awkward than to anything beautiful.

Parts of the audience began to laugh, make noises and shout. Others shouted back at them, demanding silence so that they could hear. According to several accounts, arguments broke out between those who defended the work and those who opposed it, and some people came to blows. The noise became so loud that the company could no longer hear the orchestra, and Nijinsky stood on a chair at the side of the stage, shouting the counts to them. The police were reportedly called. Stravinsky himself left his seat and went backstage, where, he later recalled, he held Nijinsky by his clothes to stop him from rushing onto the stage.

How much of this actually happened is harder to say than it might seem. Most descriptions were written years later, by people with reasons to make the evening sound dramatic, and they disagree on many details. Some experts in history have suggested that part of the noise was planned: that groups who were hostile to the company, or simply enjoyed a scandal, came ready to protest. The newspaper reviews of the next days were mixed. Some critics were scornful, one calling it a massacre of spring, while others recognized that something important had happened. What seems certain is that the performance was extremely noisy, and that people argued about it for years.

Within a year, the music was played without the dancing in a concert hall in Paris, and this time the audience cheered and carried Stravinsky out of the hall on their shoulders. Separated from the shock of the dancing, the music could be heard on its own terms, and its power was clear. Over the following decades, The Rite of Spring became one of the most influential works of the twentieth century, studied by composers and performed by orchestras around the world. Its rhythms can be heard echoing through later music of many kinds, including the music of films.

The story is often told as a lesson about how new art is received: audiences reject what is unfamiliar, and only time reveals its value. There is truth in this, but it can be too comfortable. Not every work that shocks its first audience turns out to be great, and plenty of great works were welcomed from the start. What the Rite of Spring does show is that a first reaction, however loud, is only the beginning of a judgment. Seldom has a single evening been so noisy, and seldom has it mattered less to the final verdict.`,
      grammar: ["inversion-for-effect"],
      names: ["Avenue", "Montaigne", "Paris", "Rite", "Spring", "Igor", "Stravinsky", "Russian", "Vaslav", "Nijinsky", "Ballets", "Russes"],
      glossed: [
        "ritual",
        "bassoon",
        "chords",
        "clash",
        "stamped",
        "backstage",
        "scornful",
        "massacre",
        "verdict",
        "awkward",
        "influential",
        "echoing",
      ],
      questions: [
        [
          ["What upset parts of the audience at the first performance?", "首演时，是什么让部分观众不满？"],
          ["Both the unfamiliar music and the heavy, awkward movements on the stage", "陌生的音乐，以及舞者沉重、别扭的动作"],
          [
            ["The dancers were not well prepared", "舞者准备不足"],
            ["The theater was too small for the audience", "剧院太小，容不下观众"],
          ],
          [
            'The music was "not like anything most of the audience had heard", and the members of the company "stamped, jumped with heavy steps and turned their feet in toward each other."',
            "音乐和大多数观众听过的都不一样，舞者跺脚、笨重地跳跃，还把脚尖向内转。",
          ],
        ],
        [
          ["Why does the writer say it is hard to know exactly what happened?", "作者为什么说很难确切知道当时发生了什么？"],
          [
            "Most accounts were written years later by people who wanted a dramatic story, and they disagree",
            "大多数记述是多年后写的，写的人想让故事更戏剧化，而且说法互相矛盾",
          ],
          [
            ["No newspapers reviewed the performance", "没有报纸评论这场演出"],
            ["Stravinsky refused to talk about the evening", "斯特拉文斯基拒绝谈论那个晚上"],
          ],
          [
            '"Most descriptions were written years later, by people with reasons to make the evening sound dramatic, and they disagree on many details."',
            "大多数描述是多年后写的，写的人有理由把那个晚上说得很戏剧化，而且在许多细节上说法不一。",
          ],
        ],
        [
          ["What is the writer's view of the usual lesson drawn from the story?", "作者如何看待人们通常从这个故事中得出的教训？"],
          [
            "It is partly true but too simple, since not every shocking work is great",
            "它有一定道理，但过于简单，因为并不是每部令人震惊的作品都是伟大的",
          ],
          [
            ["It is completely correct", "它完全正确"],
            ["It is entirely false, because great works are always welcomed", "它完全错误，因为伟大的作品总是受欢迎"],
          ],
          [
            '"There is truth in this, but it can be too comfortable. Not every work that shocks its first audience turns out to be great."',
            "这有一定道理，但可能太让人心安理得了。并不是每部震惊首批观众的作品后来都被证明是伟大的。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-four-minutes-of-silence",
      title: ["Four Minutes of Silence", "四分钟的寂静"],
      body: `On 29 August 1952, in a small concert hall in the woods near Woodstock, New York, the piano player David Tudor walked onto the stage, sat down at the piano and closed the lid over the keys. He looked at a stopwatch. After a while, he opened the lid, then closed it again. He did this three times, to mark the three parts of the piece, and in the whole performance, which took four minutes and thirty-three seconds, he did not play a single note. The audience had just heard the first performance of 4′33″, by the American composer John Cage.

Many in the audience were confused, and some were angry. According to Cage, a local artist stood up at the end and suggested that the good people of the town should drive these people out. To many, the piece seemed a joke or a trick, a way of being paid for doing nothing. Yet Cage did not regard it as a joke, and neither did he describe it as silent. In his view, the piece was full of sound. During the first part of that performance, he later said, you could hear the wind outside; during the second, raindrops began falling on the roof; and during the third, the audience themselves made all kinds of interesting sounds as they talked or walked out.

Cage had been thinking about silence for several years. One experience in particular affected him. At Harvard University, he visited a special room designed to absorb all sound, expecting to hear nothing at all. Instead, he heard two sounds, one high and one low, and an engineer told him that these were his own nervous system and his blood moving. Cage concluded that true silence does not exist for a living person. There is always something to hear, if we choose to listen. He was also influenced by the white pictures of his friend Robert Rauschenberg, plain white canvases on which the only images were shadows and dust, and by his study of Zen Buddhism, which encouraged him to accept things as they are rather than to impose his own choices on them.

Understood in this way, 4′33″ is not a piece without sound but a frame. Like the frame around a picture, it tells the audience where to direct its attention. For four and a half minutes, the sounds that people usually ignore, a cough, a passing car, the hum of a light, become the music. Each performance is different, because the sounds of each place and moment are different. The composer has given up control over what is heard, which was precisely the point.

Critics have continued to argue about whether this makes it music. Some see it as a profound lesson about listening, one that has changed how many people think about sound and art. Others see it as an idea rather than a work, interesting to discuss but not worth hearing more than once. Whatever one concludes, it is hard to deny that the piece has been very influential. It is performed by orchestras as well as soloists, and in 2010 a recording of it even reached the British charts.

The debate raises a question that applies to much modern art. If a work consists mainly of an idea, can it be judged in the same way as a work that shows great skill? Perhaps the best answer is to judge each work by what it attempts. Cage did not set out to show that he could play the piano. He set out to change the way people listen, and for many of those who have experienced the piece, he succeeded. Only when the music stops, it seems, do some people start to hear.`,
      grammar: ["inversion-for-effect"],
      names: [
        "Woodstock",
        "New",
        "York",
        "David",
        "Tudor",
        "John",
        "Cage",
        "Harvard",
        "University",
        "Robert",
        "Rauschenberg",
        "Zen",
        "Buddhism",
      ],
      glossed: ["frame", "lid", "stopwatch", "raindrops", "absorb", "canvases", "impose", "hum", "soloists", "profound", "influential"],
      questions: [
        [
          ["What did Cage claim the audience heard during the first performance?", "凯奇说首演时观众听到了什么？"],
          ["The wind, raindrops on the roof and the sounds of the audience", "风声、雨点打在屋顶上的声音和观众发出的声音"],
          [
            ["Nothing at all, because the hall was completely silent", "什么也没有，因为音乐厅完全寂静"],
            ["A recording of piano music", "一段钢琴曲的录音"],
          ],
          [
            '"You could hear the wind outside; during the second, raindrops began falling on the roof; and during the third, the audience themselves made all kinds of interesting sounds."',
            "第一部分能听到外面的风声，第二部分雨点开始落在屋顶上，第三部分观众自己发出了各种有趣的声音。",
          ],
        ],
        [
          ["Why does the writer compare the piece to a frame?", "作者为什么把这首作品比作画框？"],
          ["It directs attention to sounds that people usually ignore", "它把人们的注意力引向平时被忽略的声音"],
          [
            ["It was performed in a room full of paintings", "它是在一间挂满画的房间里演出的"],
            ["It always sounds exactly the same", "它听起来总是完全一样"],
          ],
          [
            '"Like the frame around a picture, it tells the audience where to direct its attention", so "the sounds that people usually ignore... become the music."',
            "就像画周围的框一样，它告诉观众该把注意力放在哪里，于是人们平常忽略的声音就成了音乐。",
          ],
        ],
        [
          ["What does the writer suggest is the best way to judge such a work?", "作者认为评判这类作品的最好办法是什么？"],
          ["By what it attempts to do", "看它试图做什么"],
          [
            ["By how much skill the performer shows", "看演奏者展现了多少技巧"],
            ["By how many times people want to hear it", "看人们想听它多少次"],
          ],
          [
            '"Perhaps the best answer is to judge each work by what it attempts. Cage did not set out to show that he could play the piano."',
            "也许最好的回答是按照每部作品试图做的事来评判它。凯奇并不是要证明他会弹钢琴。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-painter-who-fooled-the-experts",
      title: ["The Painter Who Fooled the Experts", "骗过专家的画家"],
      body: `In 1937, one of the most respected experts on art in the Netherlands, Abraham Bredius, announced the discovery of a lost masterpiece by Johannes Vermeer, the Dutch painter of the seventeenth century who is known for his quiet scenes of daily life, filled with soft light. The painting, Christ at Emmaus, showed Jesus at a table with two followers, and Bredius described it as perhaps the best work Vermeer had ever made. The Boijmans Museum in Rotterdam bought it for a very large sum, and crowds came to see it. Few people noticed that it looked rather different from the other works by Vermeer that were already known.

The painting was a fake. It had been made a few years earlier by Han van Meegeren, a Dutch painter whose own work had once been praised but whom many critics had later dismissed as outdated. According to his own account, he had begun forging in part to get even with the critics by proving that they could not tell a real master from a fake. He also earned a fortune. Over the following years he produced several more pictures in the name of Vermeer and other Dutch masters, and sold them for enormous sums.

Van Meegeren was a man of ingenious technique. He used old canvases, removing the original paint, so that the material would be of the right age. He ground his own colors from the kinds of materials that Vermeer had used. Cleverest of all, he solved the problem that oil paint takes decades to become really hard: he mixed his paints with a type of plastic and baked the finished pictures in an oven, so that they passed the simple tests of how hard the paint was that experts then used. He then rolled the canvases to create the fine cracks that appear on old pictures.

Yet his technique alone does not explain his success. The truth is that his pictures do not look much like Vermeer's to a modern eye, and some of the faces look like those in films made about the same time. Van Meegeren took advantage of a gap in the knowledge of the experts. Vermeer had left very few works, and some experts believed that he must have painted religious scenes early in his career that had been lost. Bredius wanted to find them. Van Meegeren gave the experts exactly what they were hoping to see, and their hope did the rest.

His downfall came in an unexpected way. After the Second World War, one of his pictures was found among the possessions of Hermann Göring, a senior leader of Nazi Germany. Van Meegeren was arrested for having sold a national treasure to the enemy, a crime that could carry a very serious sentence. To defend himself, he confessed that the painting was not a Vermeer at all, because he had painted it himself. At first nobody believed him, so, watched by witnesses, he painted another work in the style of Vermeer. Scientific tests later confirmed his claims. Instead of a traitor, he became, for many Dutch people, a hero who had deceived the enemy. He was convicted of forgery and given a sentence of one year in prison, but he died before serving it, in 1947.

The consequences of the case were felt for decades. It encouraged museums to rely more on scientific tests and less on the eye of a single expert. It also raised a question that continues to trouble the art world. If a painting was admired for years as a masterpiece, did it become worse when its true author was revealed? Its colors and shapes had not changed. What changed was the story attached to it, and for many people, that story is part of what they value in a work of art. Never again would experts look at an old master that had just been discovered with quite the same confidence.`,
      grammar: ["inversion-for-effect"],
      names: [
        "Netherlands",
        "Abraham",
        "Bredius",
        "Johannes",
        "Vermeer",
        "Vermeer's",
        "Dutch",
        "Christ",
        "Emmaus",
        "Jesus",
        "Boijmans",
        "Museum",
        "Rotterdam",
        "Han",
        "van",
        "Meegeren",
        "Hermann",
        "Göring",
        "Nazi",
        "Germany",
        "Van",
      ],
      glossed: [
        "forging",
        "forgery",
        "ingenious",
        "baked",
        "downfall",
        "possessions",
        "confessed",
        "traitor",
        "deceived",
        "convicted",
        "masterpiece",
      ],
      questions: [
        [
          ["Why did van Meegeren bake his pictures in an oven?", "范·米格伦为什么把画放进烤箱里烤？"],
          ["So that the paint would be hard and pass the experts' tests for age", "让颜料变硬，从而通过专家对年代的检测"],
          [
            ["To make the colors brighter", "为了让颜色更鲜艳"],
            ["To remove the original paint from old canvases", "为了去掉旧画布上原来的颜料"],
          ],
          [
            'Oil paint "takes decades to become really hard", so "he mixed his paints with a type of plastic and baked the finished pictures in an oven, so that they passed the simple tests of how hard the paint was."',
            "油画颜料要几十年才能真正变硬，所以他在颜料里混入一种塑料，再把画好的作品放进烤箱烤，让它们通过简单的硬度检测。",
          ],
        ],
        [
          ["According to the writer, what was the real reason the experts were fooled?", "按照作者的说法，专家被骗的真正原因是什么？"],
          ["They were hoping to find lost religious paintings by Vermeer", "他们一直希望找到维米尔遗失的宗教题材画作"],
          [
            ["The fakes looked exactly like Vermeer's other paintings", "这些赝品和维米尔的其他画作一模一样"],
            ["Van Meegeren paid them to approve the paintings", "范·米格伦花钱让他们认可这些画"],
          ],
          [
            '"Van Meegeren gave the experts exactly what they were hoping to see, and their hope did the rest."',
            "范·米格伦恰好给了专家们他们希望看到的东西，剩下的就交给了他们的期望。",
          ],
        ],
        [
          ["Why did van Meegeren confess to forgery?", "范·米格伦为什么承认伪造？"],
          ["To avoid a much more serious charge of selling a national treasure to the enemy", "为了避免更严重的指控：把国宝卖给敌人"],
          [
            ["Because scientists had already proved that the paintings were fakes", "因为科学家已经证明那些画是赝品"],
            ["Because he wanted to give his money back", "因为他想把钱还回去"],
          ],
          [
            'He "was arrested for having sold a national treasure to the enemy", and "to defend himself, he confessed that the painting was not a Vermeer at all."',
            "他因把国宝卖给敌人而被捕；为了替自己辩护，他承认那幅画根本不是维米尔的作品。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-wave-that-crossed-the-world",
      title: ["The Wave That Crossed the World", "跨越世界的浪"],
      body: `Few images are recognized by more people than a great blue wave, curling like a claw above three small boats, while the snowy peak of Mount Fuji appears, tiny and calm, in the distance between the waves. The picture, usually known in English as The Great Wave off Kanagawa, was made around 1831 by the Japanese artist Katsushika Hokusai, who was then more than seventy years old. It was not a unique painting but a print, one of a series called Thirty-Six Views of Mount Fuji, and thousands of copies were produced and sold at low prices to ordinary customers in the city of Edo, now Tokyo.

The process that produced it was a team effort. The artist drew the design in black on thin paper. A skilled carver pasted the drawing onto a block of cherry wood and cut away everything except the lines, destroying the original drawing in the process. Further blocks were carved for each color. A printer then brushed the blocks with color and laid sheets of paper onto them one after another, building up the final image layer by layer. The publisher, who paid for the work and sold the prints, often had as much say as the artist in what was made.

One of the features that made the series popular in Japan was its use of a new blue, Prussian blue, a synthetic color that had been invented in Europe in the eighteenth century and had only recently become cheap enough to import in quantity. Hokusai used it to give his water and sky a depth and a bright quality that the traditional blue colors could not achieve. In this sense, the wave was already the product of exchange between distant cultures, long before it became famous abroad.

For more than two centuries, Japan had kept strict limits on its contact with the outside world. When the country opened its ports to Western trade in the middle of the nineteenth century, Japanese prints began to reach Europe in large numbers, sometimes, according to a popular story, as paper used to wrap goods for export. In Paris, artists who were searching for alternatives to the traditions of European painting were fascinated by what they found. The prints used flat areas of strong color, clear, strong outlines and unusual points of view, such as a scene seen from high above or cut off at the edge, and they found beauty in ordinary subjects and everyday life.

The influence was enormous, and the French even invented a word for the fashion, japonisme. Claude Monet filled his house at Giverny with Japanese prints and built a Japanese bridge in his garden. Vincent van Gogh copied several prints in oil paint and wrote to his brother that all his work was, in a sense, based on Japanese art. The composer Claude Debussy had a copy of The Great Wave on the wall of his study, and its image appeared on the cover of the first printed copy of his orchestral work La Mer, The Sea. Rarely has a picture sold for so little had such a deep influence on the art of another continent.

Today, original impressions of The Great Wave are held in major museums around the world, and they are fragile: because the colors grow weaker in light, they can be displayed only for short periods. Their value has changed beyond recognition. A print that once cost about as much as a bowl of noodles now sells at auction for millions of dollars.

The story raises interesting questions about originality. The wave that Western artists admired as an image of Japan was printed with a European color, made by a team and sold as a cheap product, and yet it is now treated as the unique work of a single genius. Like many famous images, it gathers a new meaning each time it travels.`,
      grammar: ["inversion-for-effect"],
      names: [
        "Mount",
        "Fuji",
        "Kanagawa",
        "Japanese",
        "Katsushika",
        "Hokusai",
        "Edo",
        "Tokyo",
        "Prussian",
        "Europe",
        "European",
        "Western",
        "Paris",
        "French",
        "Claude",
        "Monet",
        "Giverny",
        "Vincent",
        "van",
        "Gogh",
        "Debussy",
        "La",
        "Mer",
      ],
      glossed: [
        "curling",
        "claw",
        "snowy",
        "carver",
        "pasted",
        "cherry",
        "publisher",
        "synthetic",
        "outlines",
        "japonisme",
        "impressions",
        "fragile",
        "originality",
        "orchestral",
        "fascinated",
      ],
      questions: [
        [
          ["What does the second paragraph show about how the print was made?", "第二段说明了这幅版画是怎样制作的？"],
          ["It was the work of a team, not of the artist alone", "它是一个团队的作品，而不只是画家一个人的"],
          [
            ["Hokusai carved and printed every copy himself", "北斋亲自雕刻并印制了每一张"],
            ["It was painted directly onto a piece of wood", "它是直接画在一块木头上的"],
          ],
          [
            '"The process that produced it was a team effort": an artist, "a skilled carver", "a printer" and "the publisher, who paid for the work and sold the prints."',
            "制作它的过程是一项团队工作：有画家、熟练的雕刻师、印刷工，以及出钱并销售版画的出版商。",
          ],
        ],
        [
          ["Why does the writer mention Prussian blue?", "作者为什么提到普鲁士蓝？"],
          ["To show that the wave already combined European and Japanese elements", "为了说明这幅画本身已经融合了欧洲和日本的元素"],
          [
            ["To show that Hokusai preferred traditional colors", "为了说明北斋偏爱传统颜色"],
            ["To explain why the print was expensive", "为了解释这幅版画为什么昂贵"],
          ],
          [
            'Prussian blue "had been invented in Europe", so "in this sense, the wave was already the product of exchange between distant cultures."',
            "普鲁士蓝是在欧洲发明的，所以从这个意义上说，这幅浪已经是遥远文化之间交流的产物。",
          ],
        ],
        [
          ["What does the writer suggest in the last paragraph about the idea of originality?", "作者在最后一段对“原创性”提出了什么看法？"],
          [
            "The print is treated as one genius's unique work, though it was a team-made, cheap product with a foreign color",
            "这幅版画被当作一位天才的独特作品，尽管它是团队制作、用外国颜料的廉价产品",
          ],
          [
            ["Only paintings can be original works of art", "只有绘画才可能是原创艺术作品"],
            ["Hokusai copied the wave from a European painting", "北斋是照着一幅欧洲画作临摹这幅浪的"],
          ],
          [
            'The wave "was printed with a European color, made by a team and sold as a cheap product, and yet it is now treated as the unique work of a single genius."',
            "这幅浪是用欧洲颜料印制、由团队制作、作为廉价商品出售的，如今却被视为一位天才的独特作品。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-exhibition-of-the-rejected",
      title: ["The Exhibition of the Rejected", "落选者沙龙"],
      body: `In France in the nineteenth century, there was one main path to success for a painter: the Salon. Held in Paris, usually every year or two, it was the official exhibition of the Academy of Fine Arts, and it attracted hundreds of thousands of visitors. A jury of established artists decided which works would be shown. To be accepted was to have a chance of reviews, customers and official commissions; to be rejected, especially more than once, could ruin a career. The jury in general preferred large, carefully finished pictures of subjects from history, religion and mythology, painted with smooth surfaces in which the marks of the brush could hardly be seen.

In 1863, the jury was especially severe. Of about five thousand works submitted, it rejected around three thousand, and the protests of the rejected artists became so loud that they reached the Emperor, Napoleon III. After looking at some of the rejected works himself, he made an unusual decision. They would be shown in a separate exhibition, in another part of the same building, so that the public could judge for itself. It became known as the Salon des Refusés, the Exhibition of the Rejected.

Crowds came, but many of them came to laugh. The work that attracted the most attention, and the most mockery, was a large painting by Édouard Manet, now known as Le Déjeuner sur l'herbe, The Lunch on the Grass. It showed two men in modern dress having a picnic in a wood with a woman who had no clothes on, looking out at the viewer with a calm face, while another woman bathed in a stream behind them. Pictures of figures without clothes were common at the Salon, but they were nearly always shown as goddesses or figures from ancient stories. Manet's woman was clearly a contemporary Parisian, and his men were the kind of people the viewers might meet in the street. Critics also complained about the style: the flat light, the careless treatment of the background and the lack of careful finish.

Many of the reviews were scornful, and few people at the time would have predicted how significant the event would be. Looking back, however, experts in history see the exhibition as a turning point. It showed that the official system could be challenged, and that the judgment of a jury was not the only possible verdict on a work of art. Over the following years, a group of younger painters, including Claude Monet, Pierre-Auguste Renoir and Camille Pissarro, grew tired of being rejected by the Salon and decided to organize their own exhibitions. The first, in 1874, included a painting by Monet of the harbor of Le Havre in the morning mist, called Impression, Sunrise. A hostile critic used the title to make fun of the whole group, calling them nothing more than impressionists, and the painters soon accepted the name.

The story is often told as a simple battle between narrow-minded judges and brave artists who were proved right by history. The truth is more complicated. Many of the pictures shown in 1863 have been forgotten, and deserve to be; being rejected was not proof of genius. Several of the painters later admired as rebels continued to submit work to the Salon and were pleased when it was accepted. And some of the artists the jury preferred were very skilled, even if their reputation has since faded.

What the episode does demonstrate is that standards of taste are not fixed. They are made by institutions, critics and audiences, and they can be changed, sometimes by the very people they exclude. Not until the official system lost its monopoly did a wider variety of art find its public.`,
      grammar: ["inversion-for-effect"],
      names: [
        "France",
        "Paris",
        "Salon",
        "Academy",
        "Fine",
        "Arts",
        "Emperor",
        "Napoleon",
        "III",
        "des",
        "Refusés",
        "Édouard",
        "Manet",
        "Manet's",
        "Le",
        "Déjeuner",
        "sur",
        "l'herbe",
        "Parisian",
        "Claude",
        "Monet",
        "Pierre-Auguste",
        "Renoir",
        "Camille",
        "Pissarro",
        "Havre",
        "Impression",
        "Sunrise",
      ],
      glossed: [
        "commissions",
        "mythological",
        "mockery",
        "picnic",
        "bathed",
        "goddesses",
        "contemporary",
        "scornful",
        "impressionists",
        "mist",
        "rebels",
        "monopoly",
        "narrow-minded",
      ],
      questions: [
        [
          ["Why was acceptance by the Salon so important to a painter?", "为什么被沙龙接受对画家如此重要？"],
          [
            "It brought the chance of reviews, buyers and official work, while rejection could ruin a career",
            "它带来获得评论、买家和官方委托的机会，而落选可能毁掉一个人的事业",
          ],
          [
            ["It was the only place where paintings could legally be sold", "那是唯一能合法卖画的地方"],
            ["The Emperor bought every painting that was accepted", "皇帝会买下每一幅入选的画"],
          ],
          [
            '"To be accepted was to have a chance of reviews, customers and official commissions; to be rejected, especially more than once, could ruin a career."',
            "入选意味着有机会获得评论、买家和官方委托；落选，尤其是多次落选，可能毁掉一个人的事业。",
          ],
        ],
        [
          ["What shocked viewers about Manet's painting?", "马奈的画让观众震惊的是什么？"],
          [
            "Its figures were modern people rather than goddesses, and its style looked unfinished",
            "画中人物是现代人而不是女神，而且画法看上去没有完成",
          ],
          [
            ["It was much smaller than other paintings", "它比其他画小得多"],
            ["It showed a religious subject", "它画的是宗教题材"],
          ],
          [
            '"Manet\'s woman was clearly a contemporary Parisian", and critics complained about "the flat light, the careless treatment of the background and the lack of careful finish."',
            "马奈画中的女人显然是当时的巴黎人，评论家还抱怨画面光线平淡、背景处理粗糙、缺乏精细的收尾。",
          ],
        ],
        [
          ["What is the purpose of the fifth paragraph?", "第五段的目的是什么？"],
          ["To complicate the simple story of narrow officials and brave artists", "让“狭隘的官员与勇敢的艺术家”这个简单故事变得复杂"],
          [
            ["To prove that the jury was always right", "证明评审团总是对的"],
            ["To list the prices of the paintings", "列出这些画的价格"],
          ],
          [
            'The paragraph says the simple battle story is not accurate: "The truth is more complicated." It notes that "being rejected was not proof of genius."',
            "这一段指出那个简单的对立故事并不准确，事实要复杂得多，并且落选并不能证明是天才。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-library-in-the-cave",
      title: ["The Library in the Cave", "洞窟里的藏经"],
      body: `Near the oasis town of Dunhuang, at the western end of the Hexi Corridor in Gansu Province, the face of a long cliff is pierced by hundreds of caves. Between the fourth and the fourteenth centuries, Buddhist monks, merchants and local families dug them out of the rock and filled them with statues and pictures painted on the walls, many of them paid for by people traveling on the Silk Road, the network of routes that carried goods and ideas between China and Central Asia. Today the site, known as the Mogao Caves, contains about 735 caves, of which nearly five hundred are decorated, with pictures that cover an area of about forty-five thousand square meters.

In 1900, a Daoist priest called Wang Yuanlu, who had made himself the keeper of the caves and was trying to restore them, noticed a crack in the wall of a passage leading into one of the larger caves. Behind it he found a small room packed from floor to ceiling with documents: many thousands of manuscripts, printed texts, pictures painted on silk and paper, and other objects. The room, now called the Library Cave, had been sealed early in the eleventh century, and everything in it had remained hidden, protected by the dry desert air, for about nine hundred years. Nobody knows for certain why it was sealed; some experts think the documents were being protected from invaders, while others think they were simply old materials that were no longer needed but were too sacred to destroy.

The collection is extraordinary in its variety. Most of the texts are Buddhist scriptures, but there are also contracts, letters, calendars, lists of households, medical texts, poems and exercises copied by students. They are written not only in Chinese but in Tibetan, Sanskrit, Sogdian, Uyghur and other languages, showing how many different groups of people passed through the region. Among them is a copy of the Diamond Sutra, a Buddhist text, printed in the year 868. It is the oldest printed book that carries a date.

The discovery happened at a time when China was weak and foreign explorers were competing to collect the treasures of Central Asia. In 1907, Aurel Stein, a Hungarian-born archaeologist working for the British, persuaded Wang to sell him thousands of documents for a small sum, which Wang intended to use for the restoration of the caves. The Diamond Sutra is now in the British Library in London. Stein was followed by Paul Pelliot from France, who could read Chinese and chose some of the most valuable texts, and later by Japanese, Russian and American expeditions. When the Chinese government finally ordered the remaining documents to be brought to Beijing, many were lost or stolen on the way.

As a result, the documents of a single room are now scattered across museums and libraries in more than a dozen countries. For many Chinese experts, this is a chapter in the history of their heritage that still hurts; the great expert in history Chen Yinke described Dunhuang as a sad page in the history of Chinese learning. Others point out that some documents taken abroad were well preserved and studied, while those that remained were not always safe. Both views can be true at once.

Since 1994, the International Dunhuang Project has been working to bring the collection together in a different way: by taking photos of the documents in the various institutions that hold them and making the images available online for free. Never before have experts been able to compare so easily pages that were separated a century ago. In physical form, the library remains divided, but digitally it can at last be read as a whole.`,
      grammar: ["inversion-for-effect"],
      names: [
        "Dunhuang",
        "Hexi",
        "Corridor",
        "Gansu",
        "Province",
        "Silk",
        "Road",
        "China",
        "Central",
        "Asia",
        "Mogao",
        "Caves",
        "Daoist",
        "Wang",
        "Yuanlu",
        "Library",
        "Cave",
        "Chinese",
        "Tibetan",
        "Sanskrit",
        "Sogdian",
        "Uyghur",
        "Diamond",
        "Sutra",
        "Aurel",
        "Stein",
        "Hungarian-born",
        "Library",
        "London",
        "Paul",
        "Pelliot",
        "France",
        "Japanese",
        "Russian",
        "Beijing",
        "Chen",
        "Yinke",
        "International",
        "Project",
        "Buddhist",
      ],
      glossed: [
        "oasis",
        "cliff",
        "pierced",
        "monks",
        "merchants",
        "priest",
        "manuscripts",
        "sealed",
        "invaders",
        "sacred",
        "scriptures",
        "archaeologist",
        "expeditions",
        "digitally",
      ],
      questions: [
        [
          ["Why had the contents of the Library Cave survived for so long?", "藏经洞里的东西为什么能保存这么久？"],
          ["The room had been sealed and the dry desert air protected them", "这个房间被封了起来，干燥的沙漠空气保护了它们"],
          [
            ["Monks had cared for them every year", "僧人们每年都照看它们"],
            ["They had been printed on metal", "它们是印在金属上的"],
          ],
          [
            'The room "had been sealed early in the eleventh century, and everything in it had remained hidden, protected by the dry desert air, for about nine hundred years."',
            "这个房间在十一世纪初就被封住了，里面的东西在干燥的沙漠空气保护下隐藏了大约九百年。",
          ],
        ],
        [
          ["What does the variety of languages in the documents suggest?", "文献中语言的多样性说明了什么？"],
          ["Many different groups of people passed through the region", "许多不同的民族曾经过这一地区"],
          [
            ["The monks were trying to invent a new language", "僧人们在试图发明一种新语言"],
            ["The documents were all written by foreign explorers", "这些文献都是外国探险者写的"],
          ],
          [
            'The texts are written "in Tibetan, Sanskrit, Sogdian, Uyghur and other languages, showing how many different groups of people passed through the region."',
            "这些文献用藏文、梵文、粟特文、回鹘文等多种文字写成，说明有许多民族曾经过这里。",
          ],
        ],
        [
          ["How does the writer treat the question of the documents taken abroad?", "作者如何看待被带到国外的文献这个问题？"],
          [
            "The writer presents both the sense of loss and the point about preservation, and accepts that both can be true",
            "作者既写出了损失之痛，也写出了文献得到保存这一点，并认为两者可以同时成立",
          ],
          [
            ["The writer argues that the explorers did nothing wrong", "作者认为探险者没有做错任何事"],
            ["The writer ignores the views of Chinese scholars", "作者忽视了中国学者的观点"],
          ],
          [
            'For many Chinese experts this is "a chapter in the history of their heritage that still hurts", while "others point out that some documents taken abroad were well preserved." "Both views can be true at once."',
            "对许多中国学者来说，这是一段令人痛心的历史；也有人指出一些被带到国外的文献得到了很好的保存。两种看法可以同时成立。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-book-that-saved-eighteen-plays",
      title: ["The Book That Saved Eighteen Plays", "保住十八部戏剧的书"],
      body: `When William Shakespeare died in 1616, about half of his plays had never been printed. They existed only as manuscripts and as the working copies used by the company of actors to which he had belonged, the King's Men. Plays at the time were not in general regarded as serious literature, and theatre companies were often reluctant to see their scripts published, since a printed play could be performed by competing companies. Had nothing more been done, much of Shakespeare's work might have been lost forever.

Seven years later, in 1623, two of his fellow actors and old friends, John Heminges and Henry Condell, published a large and expensive volume called Mr. William Shakespeares Comedies, Histories, & Tragedies. It is known today as the First Folio, from the size of its pages, which were made by folding each large sheet of paper only once. It contained thirty-six plays. Eighteen of them, including Macbeth, The Tempest, Twelfth Night, Julius Caesar and As You Like It, had never appeared in print before, and for these plays the Folio is the only early source that survives. Without it, we would probably know them only as titles, if at all.

The editors explained their purpose in a preface written for the great variety of people who would read it. Some of Shakespeare's plays had already been published in small, cheap editions, and several of those, Heminges and Condell claimed, were stolen and damaged copies, spoilt by the frauds of those who had printed them. Their own volume, they said, offered the plays as Shakespeare had conceived them. Modern experts treat that claim with care: some of the earlier editions are now thought to be quite reliable, and the Folio itself contains many errors, made by the men who set the type by hand in the printing house of William Jaggard and his son Isaac. Nevertheless, the editors had access to the company's own copies and to people who had worked with Shakespeare, and their collection remains the foundation of almost every modern printing of the plays.

The volume also gave the world its most famous image of the author. The title page carries an engraving by Martin Droeshout showing a man with a high forehead and a stiff collar. It is not a flattering portrait, and Droeshout was probably too young to have seen Shakespeare himself, but because Shakespeare's friends approved it, it is one of only two likenesses that most experts accept as authentic. Opposite it is a poem by the playwright Ben Jonson, who wrote that Shakespeare was not of an age, but for all time.

About 750 copies were probably printed, and they sold for about a pound each, a large sum at a time when a skilled craftsman might earn less than a shilling a day. Around 235 copies are known to survive. They are among the most valuable printed books in the world: in 2020, a complete copy was sold at auction for about seven and a half million pounds. Because each sheet was corrected by hand while printing was going on, no two copies are exactly the same, and experts have spent careers comparing them.

The story of the First Folio is a reminder that whether great works survive is often a matter of luck and of the devotion of a few individuals. Heminges and Condell were not famous writers; they were actors who had loved their friend and his work. Rarely have two such modest figures done so much for literature. If they had not taken on the expense and labour of collecting his plays, our picture of Shakespeare, and of the English language itself, would be very different and far poorer.`,
      grammar: ["inversion-for-effect"],
      names: [
        "William",
        "Shakespeare",
        "Shakespeare's",
        "Shakespeares",
        "King's",
        "Men",
        "John",
        "Heminges",
        "Henry",
        "Condell",
        "Mr",
        "Comedies",
        "Histories",
        "Tragedies",
        "First",
        "Folio",
        "Macbeth",
        "Tempest",
        "Twelfth",
        "Night",
        "Julius",
        "Caesar",
        "As",
        "You",
        "Like",
        "It",
        "Jaggard",
        "Isaac",
        "Martin",
        "Droeshout",
        "Ben",
        "Jonson",
        "company's",
      ],
      glossed: [
        "manuscripts",
        "scripts",
        "folio",
        "preface",
        "editions",
        "spoilt",
        "frauds",
        "conceived",
        "engraving",
        "forehead",
        "collar",
        "flattering",
        "likenesses",
        "authentic",
        "playwright",
        "craftsman",
        "shilling",
        "devotion",
        "reluctant",
      ],
      questions: [
        [
          ["Why were many of Shakespeare's plays unprinted when he died?", "为什么莎士比亚去世时他的许多剧本还没有印行？"],
          [
            "Plays were not seen as serious literature, and companies did not want rivals to perform them",
            "当时戏剧不被视为严肃文学，剧团也不希望对手演出这些剧本",
          ],
          [
            ["Shakespeare had forbidden anyone to print them", "莎士比亚禁止任何人印行它们"],
            ["Printing had not yet been invented in England", "当时英国还没有印刷术"],
          ],
          [
            '"Plays at the time were not in general regarded as serious literature", and companies were "reluctant to see their scripts published, since a printed play could be performed by competing companies."',
            "当时戏剧一般不被看作严肃文学，剧团也不愿剧本出版，因为印出来的剧本可能被对手剧团拿去演出。",
          ],
        ],
        [
          ["How does the writer treat the editors' claim about earlier editions?", "作者如何看待编者对早期版本的说法？"],
          [
            "With care, because some earlier editions were reliable and the Folio has errors of its own",
            "持谨慎态度，因为有些早期版本是可靠的，而对开本本身也有错误",
          ],
          [
            ["As completely true", "认为完全属实"],
            ["As a deliberate lie by Shakespeare's enemies", "认为是莎士比亚的敌人故意说谎"],
          ],
          [
            '"Modern experts treat that claim with care: some of the earlier editions are now thought to be quite reliable, and the Folio itself contains many errors."',
            "现代学者对这一说法持一定的谨慎态度：一些早期版本现在被认为相当可靠，而对开本本身也有许多错误。",
          ],
        ],
        [
          ["What is the main point of the last paragraph?", "最后一段的主要观点是什么？"],
          ["Great works often survive through luck and the devotion of a few people", "伟大的作品常常靠运气和少数人的付出才得以留存"],
          [
            ["Only famous writers can preserve literature", "只有著名作家才能保存文学作品"],
            ["The First Folio is too expensive to study", "第一对开本太贵，无法研究"],
          ],
          [
            'Whether "great works survive is often a matter of luck and of the devotion of a few individuals." Heminges and Condell "were not famous writers."',
            "伟大作品能否流传下来，往往取决于运气和少数人的付出。赫明斯和康德尔并不是著名作家。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-novel-the-critics-sank",
      title: ["The Novel the Critics Sank", "被评论家击沉的小说"],
      body: `In the autumn of 1851, Herman Melville published his sixth novel, first in London under the title The Whale and a few weeks later in New York as Moby-Dick. Melville was then thirty-two and quite well known. His first books, adventurous stories based on his own years at sea in the South Pacific, had sold well, and the public expected more of the same. What they received was something very different: a long, strange and ambitious book that tells the story of Captain Ahab, who leads the crew of a whaling ship on a voyage to punish the great white whale that once took his leg, but that also contains chapters of scientific description, philosophical thought, dramatic scenes written like a play, and long passages on the whaling industry.

The reviews were mixed, and many were severe. Several critics complained that the book did not know what it wanted to be, a novel of adventure or a work of philosophy, and that its style was overloaded and difficult. One British critic declared that it was neither a novel nor a romance, and that Melville had only himself to blame if his book was ignored. Part of the problem was an accident: the British version had left out the short final section, in which the narrator, Ishmael, explains how he alone survived when the ship was destroyed. Some British critics therefore asked, with good reason, how a story told in the first person could be told at all if the narrator had died.

Not all the reviews were negative. A number praised the power of the writing and the energy of its descriptions of the sea, and some recognized that Melville had attempted something unusual. But the general impression was of a talented writer who had lost his way. Sales were poor. In Melville's lifetime, the book sold only about three thousand copies, and a fire in the warehouse of the firm that published his books in America in 1853 destroyed many of the remaining ones. His later books were even less successful, and he eventually took a job as a customs inspector in New York, a post he held for nineteen years. When he died in 1891, one newspaper notice got the name of his most famous book wrong.

The change came about thirty years after his death. Around 1919, a hundred years after his birth, a number of critics and university teachers, especially in the United States, began to read Moby-Dick again and found in it qualities that the first critics had treated as faults. Its mixture of styles now looked like a daring experiment, its digressions like a deliberate attempt to show the whole world of whaling, and its dark questions about obsession, nature and the limits of human knowledge like a deep response to its time. Within a few decades, it was being taught in universities as one of the great novels in the English language.

It would be easy to conclude that the first critics were simply stupid, but that judgment is too easy. A review describes how a book appears to one person at a particular moment, with the expectations of that moment. The public in 1851 expected a novel to tell a story clearly, and by that standard the book really is difficult. Later generations, influenced by different traditions, including the experiments of modern writers in the twentieth century, approached it with different questions.

The case offers a useful lesson for anyone reading a review. It is worth asking not only whether the critic liked a work, but what standards he or she was applying, and whether those standards suit what the work was trying to do. A good review explains its judgment clearly enough that someone who disagrees can see why. Only then can a review be useful even to someone who reaches a different conclusion.`,
      names: ["Herman", "Melville", "Melville's", "London", "New", "York", "Moby-Dick", "South", "Pacific", "Captain", "Ahab", "Ishmael"],
      glossed: [
        "whaling",
        "philosophical",
        "overloaded",
        "romance",
        "narrator",
        "warehouse",
        "customs",
        "inspector",
        "digressions",
        "deliberate",
      ],
      questions: [
        [
          ["Why did some British reviewers find the ending impossible?", "为什么有些英国评论家认为结尾说不通？"],
          ["The British edition had left out the section explaining how the narrator survived", "英国版漏掉了解释叙述者如何幸存的那一部分"],
          [
            ["Melville had changed the ending after the reviews", "梅尔维尔在评论出来后改了结尾"],
            ["The narrator was a whale", "叙述者是一头鲸"],
          ],
          [
            '"The British version had left out the short final section, in which the narrator, Ishmael, explains how he alone survived when the ship was destroyed."',
            "英国版漏掉了简短的最后一部分，而叙述者以实玛利正是在那里解释了他如何在船毁之后独自幸存。",
          ],
        ],
        [
          [
            "How did later critics view the features that the first critics had criticized?",
            "后来的评论家如何看待最初评论者批评过的那些特点？",
          ],
          ["They saw them as strengths, such as a daring experiment with style", "他们把这些看作优点，比如一种大胆的风格实验"],
          [
            ["They agreed that the book was a failure", "他们同意这本书是失败之作"],
            ["They ignored the style and read only the story", "他们不管风格，只读故事情节"],
          ],
          [
            'Later critics "found in it qualities that the first critics had treated as faults. Its mixture of styles now looked like a daring experiment."',
            "后来的读者在书中发现了最初评论者视为缺点的品质，书中风格的混杂如今看起来是一种大胆的实验。",
          ],
        ],
        [
          ["What does the writer suggest a reader should ask about any review?", "作者建议读者对任何评论都应该问什么？"],
          ["What standards the critic was applying and whether they suit the work", "评论者用的是什么标准，这些标准是否适合这部作品"],
          [
            ["Whether the critic is famous", "评论者是否有名"],
            ["How many copies the book has sold", "这本书卖了多少本"],
          ],
          [
            'It is worth asking "what standards he or she was applying, and whether those standards suit what the work was trying to do."',
            "值得问一问评论者用的是什么标准，以及这些标准是否适合作品想要做到的事。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-army-under-the-fields",
      title: ["The Army Under the Fields", "田野下的军队"],
      body: `In March 1974, during a long drought, a group of farmers in Lintong District, east of the city of Xi'an in Shaanxi Province, were digging a well in search of water. A few meters below the surface, one of them, Yang Zhifa, hit something hard. It turned out to be part of a figure made of baked clay: a head, broken pieces of a body, and fragments of bronze arrows. The farmers reported their find, and archaeologists soon realized that it was part of something enormous. They had found the first of the pits containing what is now known as the Terracotta Army.

The army was made for Qin Shi Huang, who in 221 BCE completed the conquest of the states that had been at war with one another and became the first emperor of a single, united China. He began preparing his tomb soon after he came to the throne as a boy, and according to the great writer of history Sima Qian, writing about a century later, around seven hundred thousand workers were involved in its construction. The army was put in pits about one and a half kilometers east of the burial mound, looking east, as if guarding the emperor against enemies from that direction.

Three main pits have been excavated, and together they are thought to contain around eight thousand soldiers, as well as horses and the remains of wooden chariots. The figures are life-sized, and the variety among them is remarkable. Their height, hair, clothing and armor differ according to rank and type of soldier: standing archers, kneeling archers, infantry, cavalry and officers. No two faces seem exactly the same. Researchers have shown that the bodies were assembled from a small number of standard parts, which were produced in large numbers and then joined together, but that the heads and faces were finished one by one by hand, so that each figure gives the impression of a particular person. Names printed on many of the figures show which group of workers or which master was responsible, a system that allowed the quality of the work to be checked.

When they were made, the figures were painted in bright colors, and they carried real weapons, many of which have survived in good condition. Most of the paint, however, has been lost. When the figures are excavated, the thin layer of lacquer beneath the paint begins to dry and bend in the air within minutes, and the colors flake away. This is one reason why large parts of the site have been left unexcavated. Chinese and foreign scientists have spent decades developing methods to preserve the colors, and archaeologists have chosen to wait rather than risk destroying what they find.

The emperor's own tomb, beneath the mound, has never been opened. Sima Qian described it as a model of the empire, with rivers of mercury flowing through it and crossbows set to fire at intruders. Scientific tests of the soil of the mound have found high levels of mercury, far above normal, suggesting that at least part of his account may be accurate. The decision not to excavate reflects the same care: with present techniques, opening the tomb could destroy as much as it revealed.

The Terracotta Army is now one of the most visited sites in China, and figures from it have been shown in exhibitions around the world. It offers an extraordinary view of the power of the first emperor's state, which could organize vast numbers of workers and impose standard measures across its territory. It is also a reminder of how much may still lie beneath the ground, waiting for a well to be dug in the right place, and for science to find a way to see it without destroying it.`,
      names: [
        "March",
        "Lintong",
        "District",
        "Xi'an",
        "Shaanxi",
        "Province",
        "Yang",
        "Zhifa",
        "Terracotta",
        "Army",
        "Qin",
        "Shi",
        "Huang",
        "BCE",
        "China",
        "Sima",
        "Qian",
        "Chinese",
        "emperor's",
      ],
      glossed: [
        "drought",
        "fragments",
        "bronze",
        "arrows",
        "archaeologists",
        "pits",
        "conquest",
        "tomb",
        "throne",
        "burial",
        "mound",
        "excavated",
        "unexcavated",
        "excavate",
        "chariots",
        "life-sized",
        "armor",
        "archers",
        "kneeling",
        "infantry",
        "cavalry",
        "lacquer",
        "flake",
        "mercury",
        "crossbows",
        "intruders",
      ],
      questions: [
        [
          ["How was the Terracotta Army discovered?", "兵马俑是怎样被发现的？"],
          ["Farmers digging a well during a drought found pieces of a clay figure", "农民在干旱中挖井时发现了陶俑的碎片"],
          [
            ["Archaeologists were searching for the emperor's tomb", "考古学家在寻找皇帝的陵墓"],
            ["A historian's book showed where it was", "一位历史学家的书指明了它的位置"],
          ],
          [
            'During a long drought, farmers "were digging a well in search of water" when one of them "hit something hard. It turned out to be part of a figure made of baked clay."',
            "在长期干旱中，农民打井找水时，其中一人碰到了硬东西，原来那是一个陶俑的一部分。",
          ],
        ],
        [
          ["What does the system of stamped names suggest about how the army was made?", "陶俑上刻印的名字说明了这支军队是怎样制作的？"],
          ["The work was organized so that the quality of each workshop could be checked", "制作有严密的组织，每个作坊的质量都可以被检查"],
          [
            ["Each soldier was a portrait of a real person whose name it carried", "每个兵俑都是刻在上面那个名字的真人的肖像"],
            ["The figures were made by the soldiers themselves", "这些陶俑是士兵们自己做的"],
          ],
          [
            '"Names printed on many of the figures show which group of workers or which master was responsible, a system that allowed the quality of the work to be checked."',
            "许多陶俑上刻印的名字表明哪个作坊或哪位工匠负责，这种制度让工程质量可以被检查。",
          ],
        ],
        [
          ["Why have large parts of the site been left unexcavated?", "为什么遗址的很大一部分没有发掘？"],
          [
            "Excavation would destroy the colors, so archaeologists prefer to wait for better methods",
            "发掘会毁掉彩绘，所以考古学家宁愿等待更好的方法",
          ],
          [
            ["The government has forbidden all further work", "政府禁止一切进一步的工作"],
            ["There is nothing left to find", "已经没有什么可找的了"],
          ],
          [
            'The colors "flake away" in the air, "this is one reason why large parts of the site have been left unexcavated", and "archaeologists have chosen to wait rather than risk destroying what they find."',
            "彩绘一接触空气就会剥落，这是遗址大部分仍未发掘的原因之一，考古学家选择等待，而不愿冒险毁掉发现的东西。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-sails-on-the-harbour",
      title: ["The Sails on the Harbour", "港湾上的风帆"],
      body: `In 1956, the government of New South Wales announced an international competition to design an opera house for Sydney, on a narrow point of land called Bennelong Point that reaches into the harbour. More than two hundred designs arrived from around the world. The winner, announced in January 1957, was an entry by Jørn Utzon, a Danish architect of thirty-eight who was hardly known outside his own country. His designs were little more than sketches, but they showed something nobody had seen before: a cluster of white, curved roofs rising from a massive platform, like sails filling with wind or shells opening on the shore. According to a popular story, his design had first been set aside, and was rescued from the rejected entries by one of the judges, the American architect Eero Saarinen.

The design was beautiful, but nobody knew how to build it. Utzon had not worked out the geometry of the roofs, and the engineers, led by Ove Arup and his firm, spent years trying to find shapes that could be calculated and constructed. Meanwhile, the government, anxious to show progress before an election, insisted that construction begin in 1959, before the design was complete. The platform was built before anyone knew exactly what it would have to support, and parts of it later had to be strengthened.

The solution to the problem of the roofs came in about 1961, and the story told is that Utzon found it while peeling an orange. If every shell were taken from the surface of a single sphere that existed only in the mind, all the curves would be the same, and the roofs could be made from standard pieces, produced in large numbers and lifted into place. The roofs were eventually covered with more than a million tiles, made in Sweden, in white and cream, that keep their colour in the strong Australian sun and are washed clean by the rain.

The difficulties were not only a matter of engineering. The costs rose far beyond the original estimate of seven million Australian dollars, and the project became a subject of bitter political argument. After a change of government in 1965, the new minister responsible for public works, Davis Hughes, raised doubts about Utzon's methods, delayed payments and refused to approve some of his plans. In February 1966, Utzon resigned. He left Australia a few weeks later and never returned to see the building finished. The interiors were completed by a team of Australian architects, in ways that differed considerably from his intentions, and musicians have complained for decades about the sound in some of the halls.

The Sydney Opera House was finally opened by Queen Elizabeth II in October 1973, ten years later than planned, at a total cost of about 102 million dollars, more than fourteen times the first estimate. Yet the building quickly became the symbol not only of Sydney but of the whole country, and in 2007 it was made a World Heritage Site, one of the few such places created during the lifetime of its architect. In later years, there was a reconciliation. In 1999, Utzon was invited to prepare principles to guide future changes to the building, and in 2003 he received the Pritzker Prize, the most respected award in architecture. A room designed again according to his ideas was given the name Utzon Room. He died in 2008, without ever having seen his most famous work with his own eyes.

The story is often used to argue about how public projects should be managed. Were the politicians right to demand control over costs, or did they drive away the one person who understood the design? Seldom has a building so over budget been loved so much afterwards. Perhaps the lesson is that a great public building needs both vision and discipline, and that it is a rare project that manages to keep them together.`,
      names: [
        "New",
        "South",
        "Wales",
        "Sydney",
        "Bennelong",
        "Point",
        "Jørn",
        "Utzon",
        "Utzon's",
        "Danish",
        "Eero",
        "Saarinen",
        "Ove",
        "Arup",
        "Sweden",
        "Australian",
        "Australia",
        "Davis",
        "Hughes",
        "Queen",
        "Elizabeth",
        "II",
        "World",
        "Heritage",
        "Site",
        "Pritzker",
        "Prize",
        "Room",
      ],
      glossed: [
        "sketches",
        "cluster",
        "shell",
        "shells",
        "curved",
        "curves",
        "geometry",
        "peeling",
        "sphere",
        "tiles",
        "interiors",
        "reconciliation",
      ],
      questions: [
        [
          ["Why was the platform built before the design was complete?", "为什么设计还没完成就开始建平台？"],
          ["The government wanted to show progress before an election", "政府想在选举前显示工程有进展"],
          [
            ["Utzon asked for it to be built first", "伍重要求先建平台"],
            ["The engineers had already solved the problem of the roofs", "工程师已经解决了屋顶的问题"],
          ],
          [
            'The government, "anxious to show progress before an election, insisted that construction begin in 1959, before the design was complete."',
            "政府急于在选举前显示进展，坚持在 1959 年动工，而那时设计还没有完成。",
          ],
        ],
        [
          ["How did the idea of a single sphere solve the problem of the roofs?", "单一球体的构想是怎样解决屋顶问题的？"],
          ["All the curves became the same, so the roofs could be made from standard pieces", "所有曲面都一样了，屋顶就可以用标准构件建造"],
          [
            ["It made the roofs much smaller", "它让屋顶小了很多"],
            ["It allowed the roofs to be made of glass", "它让屋顶可以用玻璃建造"],
          ],
          [
            '"If every shell were taken from the surface of a single sphere that existed only in the mind, all the curves would be the same, and the roofs could be made from standard pieces."',
            "如果每个壳面都取自同一个假想球体的表面，所有曲面就都相同，屋顶就能用标准构件建造。",
          ],
        ],
        [
          ["What is the writer's purpose in the last paragraph?", "作者在最后一段的目的是什么？"],
          [
            "To raise the question of how public projects should be managed, without blaming only one side",
            "提出公共项目应该如何管理的问题，而不只是指责某一方",
          ],
          [
            ["To prove that politicians should never control costs", "证明政客永远不应控制成本"],
            ["To argue that the building should not have been built", "论证这座建筑本不该建"],
          ],
          [
            'The writer asks whether politicians were "right to demand control over costs" or whether "they drive away the one person who understood the design", and concludes that a great public building "needs both vision and discipline."',
            "作者问政客要求控制成本是对的，还是赶走了唯一懂得这个设计的人，最后得出结论：伟大的公共建筑既需要远见，也需要约束。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-arts-the-composer-who-could-not-hear-the-applause",
      title: ["The Composer Who Could Not Hear the Applause", "听不见掌声的作曲家"],
      body: `On 7 May 1824, the Kärntnertor Theater in Vienna was full for a concert that the city had been awaiting for years. Ludwig van Beethoven, then fifty-three and regarded by many as the greatest living composer, was to present his first new symphony in more than a decade, together with parts of a large religious work. Standing beside the official conductor, Michael Umlauf, Beethoven gave the tempo at the beginning of each section. He could hear almost nothing. For years, the musicians had been quietly instructed to follow Umlauf rather than the composer.

Beethoven had begun to lose his hearing before the age of thirty. At first he tried to hide it, afraid that a musician who could not hear would lose his reputation and his living. In 1802, at the age of thirty-one, he wrote a long letter to his brothers, now known as the Heiligenstadt Testament, in which he described how his condition had driven him to despair and to withdraw from society. He wrote that only his art had held him back, because it seemed impossible to leave the world before he had produced everything he felt he had in him. The letter was never sent; it was found among his papers after his death.

What followed was one of the most productive periods in the history of music. As his hearing declined, Beethoven composed many of his most celebrated works, and by the time he wrote the Ninth Symphony he was almost completely deaf. He composed in his mind, trying ideas at the piano when he could still feel or faintly hear its sound, and filling sketchbooks with plans and revisions. In his last years, visitors communicated with him by writing in small notebooks, many of which survive and give a remarkable picture of his daily life.

The Ninth Symphony was unusual in many ways. It was longer than almost any symphony that had been written before, and in its final movement Beethoven did something no major composer had done in a symphony: he added singers, both soloists and a full choir. They sing words from a poem by Friedrich Schiller, An die Freude, usually translated as Ode to Joy, which expresses the hope that all people will become brothers. Some in the audience at the time found the addition strange, and critics argued about whether voices belonged in a symphony at all.

The most famous story of the first performance concerns its end. According to several accounts, when the music had finished, Beethoven, still turned toward the orchestra and perhaps a few bars behind in the score, did not realize that the audience was applauding. One of the singers, the young contralto Caroline Unger, turned him around so that he could see the people in the hall, who were clapping, waving their hats and handkerchiefs, so that he could see what he could not hear. The details vary between sources, and some were written down years later, but the essential picture is accepted by most experts.

The symphony has since become significant far beyond the concert hall. Its final melody was adopted as the anthem of the European Union, and it has been performed at moments that were important to the public, including a celebration of the fall of the Berlin Wall in 1989, led by Leonard Bernstein. Its message of human brotherhood has been claimed by many very different causes, which shows how a work of art can take on a meaning that its creator never imagined.

Had Beethoven given up in 1802, as his letter suggests he was tempted to, none of this would exist. His story is often told as one of triumph over disability, and so it is, but it is also a reminder that great works are made through years of patient labor: sketches, revisions and the slow building of ideas that, in his case, he could never hear performed.`,
      grammar: ["inversion-for-effect"],
      names: [
        "Kärntnertor",
        "Theater",
        "Vienna",
        "Ludwig",
        "van",
        "Beethoven",
        "Michael",
        "Umlauf",
        "Heiligenstadt",
        "Testament",
        "Friedrich",
        "Schiller",
        "An",
        "die",
        "Freude",
        "Ode",
        "Caroline",
        "Unger",
        "European",
        "Union",
        "Berlin",
        "Wall",
        "Leonard",
        "Bernstein",
      ],
      glossed: [
        "tempo",
        "conductor",
        "sketches",
        "despair",
        "faintly",
        "sketchbooks",
        "revisions",
        "soloists",
        "contralto",
        "handkerchiefs",
        "anthem",
        "brotherhood",
        "disability",
      ],
      questions: [
        [
          ["Why did the musicians follow Umlauf rather than Beethoven?", "为什么乐手们跟着乌姆劳夫而不是贝多芬？"],
          ["Beethoven could hear almost nothing", "贝多芬几乎什么都听不见"],
          [
            ["Beethoven had arrived late", "贝多芬迟到了"],
            ["Umlauf had written the symphony", "交响曲是乌姆劳夫写的"],
          ],
          [
            '"He could hear almost nothing. For years, the musicians had been quietly instructed to follow Umlauf rather than the composer."',
            "他几乎什么都听不见。多年来，乐手们一直被悄悄告知要跟随乌姆劳夫，而不是作曲家本人。",
          ],
        ],
        [
          [
            "What does the Heiligenstadt Testament reveal about Beethoven in 1802?",
            "《海利根施塔特遗书》揭示了 1802 年的贝多芬怎样的状况？",
          ],
          ["His deafness had brought him to despair, but his art held him back", "耳聋让他陷入绝望，但他的艺术让他坚持了下来"],
          [
            ["He had decided to stop composing", "他决定不再作曲"],
            ["He had already completed the Ninth Symphony", "他已经完成了第九交响曲"],
          ],
          [
            'His condition "had driven him to despair and to withdraw from society", but "only his art had held him back."',
            "他的状况让他陷入绝望、远离社会，但只有艺术让他坚持了下来。",
          ],
        ],
        [
          [
            "What does the writer suggest by saying the symphony has been claimed by many very different causes?",
            "作者说这部交响曲被许多截然不同的事业所借用，意在说明什么？",
          ],
          ["A work of art can take on meanings its creator never imagined", "一件艺术作品可以获得创作者从未想到的意义"],
          [
            ["The symphony has no real meaning", "这部交响曲没有真正的意义"],
            ["Beethoven wrote it for the European Union", "贝多芬是为欧盟写这部作品的"],
          ],
          [
            'This "shows how a work of art can take on a meaning that its creator never imagined."',
            "这说明一件艺术作品可以获得其创作者从未想象过的意义。",
          ],
        ],
      ],
    }),
  ],
};
