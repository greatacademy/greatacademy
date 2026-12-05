// The reading unit of the C1 theme Physical Sciences and Technology: thought experiments, the discovery of atoms and
// elements, electricity and new materials, and the machines and networks built from them.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("matter"), "faulty-predication"]);

/** readingMatter is the reading unit of the theme Physical Sciences and Technology. */
export const readingMatter: ReadingUnitDef = {
  id: "c1-reading-matter",
  title: t("Physical Sciences and Technology", "物质科学与技术"),
  passages: [
    passage({
      id: "c1-matter-riding-on-a-beam-of-light",
      title: ["Riding on a Beam of Light", "骑在一束光上"],
      body: `When Albert Einstein was about sixteen years old, he asked himself a strange question. What would a ray of light look like if he could travel beside it at the same speed? He later wrote that the question had stayed with him for ten years and that it contained the seed of his theory of special relativity. The question could not be answered with any experiment that existed at the time. It had to be answered by thinking.

Einstein's question is an example of a thought experiment: an imagined situation, worked out carefully in the mind, that tests what a theory says. A thought experiment does not produce new data. Instead, it follows the rules of a theory to their consequences, and asks whether those consequences make sense. If they lead to a contradiction, then something in the theory must be wrong.

Here is the problem the young Einstein found. In the nineteenth century, James Clerk Maxwell had shown that light is a wave in electric and magnetic fields, and that it travels at a fixed speed. If you could ride beside a ray of light, you would see the wave standing still, like a frozen pattern of ripples on water. But Maxwell's equations did not allow such a thing to exist. A light wave, according to the theory, must always move. Either the equations were wrong, or something was wrong with the assumption that you could catch up with light at all.

For years Einstein could not resolve the puzzle. The answer came to him in 1905, in a paper that changed physics. He proposed two principles. The first was that the laws of physics are the same for everyone who is moving at a steady speed. The second was that the speed of light is the same for every such observer, however fast that observer is moving. You can never catch up with a ray of light, because, however fast you travel, it will still move away from you at the same speed.

This sounds impossible, and in everyday life it would be. If you run at ten kilometers an hour beside a train moving at a hundred, the train moves away from you at ninety. But Einstein followed his two principles carefully, and they led him to remarkable conclusions. If the speed of light is the same for everyone, then time and space cannot be the same for everyone. A clock that is moving relative to you runs more slowly than one that is still, and a moving object is shorter in the direction of its motion. Two events that happen at the same moment for one observer may happen at different moments for another. These effects are far too small to notice at ordinary speeds, which is why nobody had noticed them before; they become important only at speeds close to that of light.

Strange as they are, these predictions have been confirmed many times. Particles created high in the atmosphere live long enough to reach the ground only because their internal clocks run slow at their enormous speed. The satellites of navigation systems carry precise clocks that must be corrected for the effects of relativity, or the positions they calculate would be wrong by several kilometers within a single day.

Einstein used thought experiments throughout his career, imagining people in falling lifts, trains hit by lightning and clocks carried on journeys. He respected them because they made him treat simple principles as serious and follow them wherever they led, even when the destination seemed silly. The method has a lesson that goes beyond physics. Sometimes the most useful question is not what we can measure, but what would follow if what we believe were true, and whether we would accept it.`,
      names: ["Albert", "Einstein", "Einstein's", "James", "Clerk", "Maxwell", "Maxwell's"],
      glossed: ["ripples", "observer", "particles", "satellites"],
      questions: [
        [
          ["What is a thought experiment, according to the passage?", "按照文章的说法，什么是思想实验？"],
          [
            "An imagined situation that follows a theory to its consequences to see whether they make sense",
            "一种想象的情境，沿着理论推出其结果，看这些结果是否说得通",
          ],
          [
            ["An experiment that produces new data in a laboratory", "在实验室中产生新数据的实验"],
            ["A guess about the results of a future experiment", "对未来实验结果的猜测"],
          ],
          [
            'It is "an imagined situation, worked out carefully in the mind, that tests what a theory says." It "does not produce new data."',
            "思想实验是在头脑中仔细推演的想象情境，用来检验理论的说法，它并不产生新数据。",
          ],
        ],
        [
          ["Why did Einstein's question about riding beside light create a problem?", "为什么爱因斯坦关于与光并行的问题造成了难题？"],
          ["Maxwell's equations did not allow a light wave that stood still", "麦克斯韦方程组不允许存在静止的光波"],
          [
            ["Nobody knew how fast light travels", "没有人知道光的速度"],
            ["Light was thought to be made of particles, not waves", "人们认为光是由粒子而非波构成的"],
          ],
          [
            'Riding beside light, "you would see the wave standing still... But Maxwell\'s equations did not allow such a thing to exist."',
            "与光同速时，你会看到静止的光波，但麦克斯韦方程组不允许这种东西存在。",
          ],
        ],
        [
          ["Why does the writer mention a runner beside a train?", "作者为什么提到在火车旁边跑步的人？"],
          [
            "To contrast everyday experience of speed with Einstein's principle about light",
            "为了把日常对速度的经验与爱因斯坦关于光的原理进行对比",
          ],
          [
            ["To prove that trains move faster than light", "为了证明火车比光跑得快"],
            ["To show that Einstein's principle is wrong", "为了说明爱因斯坦的原理是错的"],
          ],
          [
            'The principle "sounds impossible, and in everyday life it would be": a train at a hundred moves away from a runner at ninety, but light always moves away "at the same speed."',
            "这一原理听起来不可能，日常生活中也确实如此：火车会以九十的速度离开跑步的人，但光总是以相同的速度离开。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-demon-who-sorted-molecules",
      title: ["The Demon Who Sorted Molecules", "给分子分类的小妖"],
      body: `In 1867, the Scottish scientist James Clerk Maxwell described, in a letter to a friend, a tiny imagined creature that seemed to break one of the most fundamental laws of nature. The creature later became known as Maxwell's demon, and for more than a century scientists argued about why it could not do what it appeared to do.

The law in question is the second law of thermodynamics. In its simplest form, it says that heat flows by itself only from hotter things to colder ones, never the other way. A cup of hot tea left on a table becomes as cool as the room; the room never heats the tea to boiling. In general, the law says that disorder in a closed system tends to increase. You can mix milk into tea, but no amount of mixing will separate them again.

Maxwell's thought experiment goes like this. Imagine a box of gas divided into two halves by a wall, with a small door in it. At first, the gas in both halves is at the same temperature. Temperature, however, is only an average: some molecules are moving quickly and others slowly. Now imagine a tiny being who watches the molecules approaching the door. When a fast molecule approaches from the left, the demon opens the door and lets it through; when a slow one approaches from the right, the demon lets that one through too. Otherwise the door stays shut. Gradually, the fast molecules collect on the right and the slow ones on the left. The right side becomes hot and the left side cold, although no work appears to have been done. Heat has flowed from cold to hot, against the second law.

Maxwell did not believe that the law could actually be broken. His purpose was to show that it was a law of statistics, true for enormous numbers of molecules, rather than an absolute rule like the laws of motion. But his demon raised a deep question: if the law really holds, what stops the demon?

The first important answer came in 1929 from the Hungarian scientist Leo Szilard. He showed that the demon has to measure each molecule to know whether it is fast or slow, and he suggested that gaining this information must itself cost energy, enough to balance what the demon gains. This was a deep idea: it connected physics with information, which until then had seemed to have nothing to do with heat.

The story took a further turn after 1960. Rolf Landauer, a scientist working at IBM, showed in 1961 that measuring could, in principle, be done with almost no cost. The true cost lay elsewhere. A demon with a limited memory must eventually forget what it has measured in order to make room for new results, and Landauer showed that erasing information always releases a minimum amount of heat. Building on this, Charles Bennett argued in 1982 that it is the demon's need to clear its memory that saves the second law. The idea that forgetting has a physical cost is now called Landauer's principle, and in 2012 a team of scientists in France measured that tiny amount of heat for the first time.

The demon has therefore had a strange career. Invented to make a point about gases, it ended up showing that information is physical: it is kept in matter, and handling it follows the laws of physics. This insight matters today in the design of computers, since every computer erases information all the time and therefore produces heat. A thought experiment about a box of gas, imagined in a letter more than one hundred and fifty years ago, still helps engineers understand the limits of the machines on our desks.`,
      names: [
        "Scottish",
        "James",
        "Clerk",
        "Maxwell",
        "Maxwell's",
        "Hungarian",
        "Leo",
        "Szilard",
        "Rolf",
        "Landauer",
        "IBM",
        "Charles",
        "Bennett",
        "Landauer's",
        "France",
        "demon's",
      ],
      glossed: ["demon", "thermodynamics", "molecules", "molecule", "erasing", "erases"],
      questions: [
        [
          ["What does the second law of thermodynamics say, in its simplest form?", "热力学第二定律最简单的形式是什么？"],
          ["Heat flows by itself only from hotter things to colder ones", "热量只会自发地从较热的物体流向较冷的物体"],
          [
            ["Heat flows equally in both directions", "热量在两个方向上同等地流动"],
            ["Cold things always become colder", "冷的东西总是会变得更冷"],
          ],
          [
            '"In its simplest form, it says that heat flows by itself only from hotter things to colder ones, never the other way."',
            "它最简单的形式是：热量只会自发地从较热的物体流向较冷的物体，绝不会反过来。",
          ],
        ],
        [
          ["What was Maxwell's purpose in imagining the demon?", "麦克斯韦设想这个小妖的目的是什么？"],
          [
            "To show that the second law is a law of statistics rather than an absolute rule",
            "为了说明第二定律是统计规律，而不是绝对的规则",
          ],
          [
            ["To prove that the second law could be broken in practice", "为了证明第二定律在实际中可以被打破"],
            ["To design a machine that would heat houses for free", "为了设计一台能免费给房屋供暖的机器"],
          ],
          [
            '"Maxwell did not believe that the law could actually be broken. His purpose was to show that it was a law of statistics... rather than an absolute rule."',
            "麦克斯韦并不相信这条定律真的能被打破，他的目的是说明它是一条统计规律，而不是绝对的规则。",
          ],
        ],
        [
          ["According to Landauer and Bennett, what finally saves the second law?", "按照兰道尔和贝内特的观点，最终是什么挽救了第二定律？"],
          ["Erasing information from the demon's memory always releases heat", "从小妖的记忆中抹去信息总会释放热量"],
          [
            ["Measuring each molecule takes a great deal of energy", "测量每个分子都需要大量能量"],
            ["The door between the two halves cannot be opened", "两半之间的门无法打开"],
          ],
          [
            'Measuring "could, in principle, be done with almost no cost." Instead, "erasing information always releases a minimum amount of heat", and "it is the demon\'s need to clear its memory that saves the second law."',
            "测量原则上几乎不需要代价；真正的代价在于抹去信息总会释放最少量的热，正是小妖需要清空记忆才挽救了第二定律。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-newtons-cannon-on-a-mountain",
      title: ["Newton's Cannon on a Mountain", "牛顿山顶上的大炮"],
      body: `Why does the Moon not fall to Earth? Today the question may sound naive, but in the seventeenth century it was one of the great puzzles of science. An apple falls from a tree; the Moon stays in the sky. It seemed natural to assume that objects on Earth and objects in the sky followed different laws. Isaac Newton's achievement was to show that they follow the same one, and one of the ways he explained it was a simple thought experiment.

Imagine, Newton wrote, a cannon put on top of a very high mountain, so high that it rises above the air, which would otherwise slow the cannonball down. The cannon fires a ball horizontally. Pulled by gravity, the ball bends down toward the earth and hits the ground some distance away. Now imagine shooting it with more force, so that it leaves the cannon faster. It travels further before landing. Fire it faster still, and it lands further again, perhaps on the other side of the world.

But the Earth is round. As the ball travels, the ground beneath it bends away. At a certain speed, the ball falls toward the ground at exactly the same rate as the ground bends away beneath it. It keeps falling, but it never lands. It travels all the way around the Earth and returns to the mountain from behind. If nothing makes it slower, it will circle the planet for ever. The ball is in orbit.

This is the key insight. An object in orbit is not free of gravity; it is falling all the time, but moving to the side so fast that it keeps missing the ground. The Moon, Newton argued, is doing exactly what the cannonball would do. It is falling toward the Earth all the time, pulled by the same force that pulls the apple, but its motion to the side carries it around the planet instead of into it.

Newton went further and checked the idea with numbers. He knew roughly how far away the Moon is, about sixty times the radius of the Earth, and how long it takes to go around the Earth, about twenty-seven days. From these figures he could calculate how far the Moon falls toward the Earth each second. He found that it was about 3,600 times less than the distance an apple falls in its first second near the ground, and 3,600 is sixty times sixty. Gravity, in other words, becomes weaker with distance in a precise way: twice as far away, it is four times weaker. The same law, applied with the same rule, explained both the apple and the Moon, and it went on to explain the orbits of the planets around the Sun and the paths of comets.

The drawing of the cannon on the mountain appeared in a book that Newton wrote for a general audience, published in 1728, the year after his death. For more than two centuries it remained an imagined experiment, since no cannon could ever shoot a ball fast enough. The speed needed for a low orbit is close to eight kilometers per second, more than twenty times the speed of sound. In October 1957, however, a Soviet rocket carried a small metal ball called Sputnik to exactly such a speed, and it became the first object made by human beings to orbit the Earth.

Today thousands of satellites follow Newton's path. They carry telephone calls, measure the weather and guide ships and cars. Each of them is, in a sense, a cannonball shot from a very high mountain, falling all the time and never arriving. The idea that made them possible was first worked out with nothing more than a pen, a drawing and a mind ready to ask what would happen if the cannon shot its ball a little faster.`,
      names: ["Moon", "Earth", "Isaac", "Newton", "Newton's", "October", "Soviet", "Sputnik", "Sun"],
      glossed: ["cannon", "cannonball", "horizontally", "orbit", "orbits", "radius", "comets", "satellites"],
      questions: [
        [
          ["Why does Newton imagine a mountain so high that it rises above the air?", "牛顿为什么设想一座高到超出大气层的山？"],
          ["So that the air would not slow the cannonball down", "这样空气就不会让炮弹减速"],
          [
            ["So that the cannonball would weigh less", "这样炮弹就会更轻"],
            ["So that the cannon could be seen from far away", "这样从远处就能看到大炮"],
          ],
          [
            'The mountain is "so high that it rises above the air, which would otherwise slow the cannonball down."',
            "这座山高到超出了大气层，否则空气会让炮弹减速。",
          ],
        ],
        [
          ["According to the passage, why does an object in orbit not land?", "按照文章的说法，为什么轨道上的物体不会落地？"],
          [
            "It moves to the side so fast that the ground curves away as fast as it falls",
            "它横向移动得如此之快，以致地面弯离的速度和它下落的速度一样快",
          ],
          [
            ["It has escaped from the pull of gravity", "它已经摆脱了引力的作用"],
            ["The air above the mountain holds it up", "山顶上方的空气托住了它"],
          ],
          [
            'An object in orbit "is not free of gravity; it is falling all the time, but moving to the side so fast that it keeps missing the ground."',
            "轨道上的物体并没有摆脱引力，它一直在下落，只是横向运动太快，所以总是落不到地面。",
          ],
        ],
        [
          ["What was the purpose of Newton's calculation with the figure 3,600?", "牛顿用数字 3,600 进行计算的目的是什么？"],
          [
            "To show that one law of gravity, weakening with distance, explained both the apple and the Moon",
            "为了说明同一条随距离减弱的引力定律既能解释苹果，也能解释月亮",
          ],
          [
            ["To measure how far away the Moon is", "为了测量月亮有多远"],
            ["To prove that the Moon is sixty times heavier than an apple", "为了证明月亮比苹果重六十倍"],
          ],
          [
            'The Moon falls "about 3,600 times less" than an apple, and 3,600 is sixty times sixty, so "the same law, applied with the same rule, explained both the apple and the Moon."',
            "月亮每秒下落的距离约是苹果的三千六百分之一，而 3,600 等于六十乘六十，所以同一条定律解释了苹果和月亮。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-elements-that-glowed",
      title: ["The Elements That Glowed", "发光的元素"],
      body: `In 1896, the French scientist Henri Becquerel discovered by chance that salts of uranium gave off invisible rays that could make a plate of film darker, even when it was wrapped in black paper and kept in the dark. Most scientists regarded this as a curiosity. A young Polish student in Paris, Marie Skłodowska Curie, saw it as a subject for her research for an advanced degree, and in doing so she began a line of work that would change both physics and chemistry.

Curie's first important step was to measure the rays precisely, using an instrument that her husband, Pierre Curie, and his brother had invented. She found that the strength of the rays depended only on the amount of uranium present, regardless of whether it was dry or wet, pure or combined with other elements, hot or cold. This led her to a brave conclusion. The rays could not be the result of a chemical reaction between atoms; they must come from inside the atoms themselves. At a time when many scientists still thought of atoms as tiny, solid and fixed for ever, this was a new and shocking idea. She gave the phenomenon a name: radioactivity.

She then studied other materials and found that a mineral called pitchblende, from which uranium was extracted, was far more radioactive than its uranium alone could explain. Something else in it must be much stronger. Pierre abandoned his own research to join her, and in 1898 they announced the discovery of two new elements. The first they called polonium, after Marie's native Poland, which at that time did not exist as an independent country. The second they called radium, from the Latin word for ray.

Announcing an element was one thing; proving it to the satisfaction of chemists was another. Chemists wanted to see a pure sample and to measure its atomic weight. Radium existed in pitchblende in extremely small quantities, so the Curies obtained several tons of waste from a mine in Bohemia and set to work in a shed with poor equipment and a leaking roof. Marie did much of the heavy work herself, mixing large containers of boiling material with an iron stick. After nearly four years, in 1902, she had obtained about a tenth of a gram of pure radium chloride, enough to measure its atomic weight. In the evenings, the couple sometimes returned to the shed to look at the faint blue light of their samples in the dark.

Recognition followed. In 1903, Marie and Pierre Curie shared the Nobel Prize in Physics with Becquerel, and Marie became the first woman to receive the prize. Pierre died in a street accident in 1906, and Marie took over his position at the university, becoming the first woman to teach there. In 1911, she received a second Nobel Prize, this time in Chemistry, for the discovery of polonium and radium. She remains the only person to have won Nobel Prizes in two different sciences.

The new elements were soon put to use, particularly in medicine, where radiation was used to treat cancer. But their dangers were understood only slowly. The Curies themselves suffered from burns and were often very tired, and Marie carried test tubes of radioactive material in the pocket of her coat. She died in 1934 of a disease of the blood that was very probably caused by her long exposure to radiation. Her notebooks are still so radioactive that they are kept in boxes made of lead, and visitors who wish to read them must wear special clothing for their safety.

Curie's career shows how careful measuring can lead to a revolutionary idea. She did not set out to transform the understanding of the atom. She set out to measure some faint rays precisely, and she followed the numbers where they led.`,
      names: [
        "French",
        "Henri",
        "Becquerel",
        "Polish",
        "Paris",
        "Marie",
        "Skłodowska",
        "Curie",
        "Curie's",
        "Pierre",
        "Curies",
        "Marie's",
        "Poland",
        "Latin",
        "Bohemia",
        "Nobel",
        "Prize",
        "Prizes",
        "Physics",
        "Chemistry",
      ],
      glossed: [
        "uranium",
        "radioactivity",
        "radioactive",
        "pitchblende",
        "polonium",
        "radium",
        "radium chloride",
        "chloride",
        "radiation",
        "phenomenon",
      ],
      questions: [
        [
          ["Why did Curie conclude that the rays came from inside the atoms?", "居里为什么断定射线来自原子内部？"],
          [
            "Their strength depended only on the amount of uranium, whatever its chemical state",
            "射线的强度只取决于铀的含量，与它的化学状态无关",
          ],
          [
            ["The rays were stronger when the uranium was heated", "铀被加热时射线更强"],
            ["She could see the rays with a microscope", "她用显微镜看到了射线"],
          ],
          [
            'The strength "depended only on the amount of uranium present, regardless of whether it was dry or wet, pure or combined", so the rays "could not be the result of a chemical reaction."',
            "射线强度只取决于铀的含量，无论干湿、纯净与否，所以射线不可能来自化学反应，而必定来自原子内部。",
          ],
        ],
        [
          ["Why did the Curies need several tons of waste from a mine?", "居里夫妇为什么需要好几吨矿渣？"],
          ["Radium was present in pitchblende in extremely small amounts", "镭在沥青铀矿中的含量极少"],
          [
            ["They wanted to sell the waste to other chemists", "他们想把矿渣卖给其他化学家"],
            ["Uranium could only be found in waste", "铀只能在废料中找到"],
          ],
          [
            '"Radium existed in pitchblende in extremely small quantities", and chemists "wanted to see a pure sample."',
            "镭在沥青铀矿中含量极少，而化学家要求看到纯样品，所以需要大量原料。",
          ],
        ],
        [
          ["What is the main point of the last paragraph?", "最后一段的主要观点是什么？"],
          ["Careful measurement, followed honestly, can lead to a revolutionary idea", "细致的测量，若如实追随，可以带来革命性的观念"],
          [
            ["Curie planned from the start to transform physics", "居里从一开始就计划改变物理学"],
            ["Radiation is too dangerous to be studied", "辐射太危险，不能研究"],
          ],
          [
            '"Curie\'s career shows how careful measuring can lead to a revolutionary idea. She did not set out to transform the understanding of the atom."',
            "居里的经历说明细致的测量可以带来革命性的观念；她并不是一开始就打算改变人们对原子的认识。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-particles-that-bounced-back",
      title: ["The Particles That Bounced Back", "被弹回来的粒子"],
      body: `At the beginning of the twentieth century, scientists knew that atoms were not the solid balls, impossible to divide, that they had once been imagined to be. In 1897, J. J. Thomson in Cambridge had discovered the electron, a particle with far less weight than any atom and carrying a negative charge. Since atoms as a whole have no charge, they must also contain positive charge to balance the electrons. Thomson suggested that an atom was a ball of positive charge with electrons scattered through it, a picture often compared to a pudding with fruit spread through it.

In 1909, in a laboratory at the University of Manchester, two young researchers working under Ernest Rutherford put this picture to the test. Hans Geiger, a German scientist, and Ernest Marsden, an undergraduate student of only twenty, shot alpha particles, tiny particles with a positive charge given off by materials such as radium, at a sheet of gold foil only a few hundred atoms thick. Behind the foil was a screen that produced a tiny flash of light wherever a particle hit it. Working in a dark room, they counted the flashes through a microscope, one by one, for hours at a time.

If Thomson's model was correct, the alpha particles should have passed straight through the foil, with only small changes of direction, because the positive charge in each atom was spread too thin to deflect them strongly. Most of them did exactly that. But a very small number, roughly one in eight thousand, were deflected through large angles, and some bounced almost straight back to the source. Rutherford later said that it was the most incredible event of his life, and he compared it to shooting a heavy gun at a sheet of tissue paper and seeing the ball come back.

It took Rutherford until 1911 to work out what the result meant. The only way a particle could be turned back so suddenly was if it had met something very small, very heavy and strongly charged. He concluded that almost all the mass of an atom, and all its positive charge, must be concentrated in a tiny central core, which he called the nucleus. The electrons moved around it at a great distance. Rutherford calculated that the nucleus was many thousands of times smaller than the atom itself. If an atom were the size of a football stadium, its nucleus would be about the size of a small insect at the centre. Most of the atom, and therefore most of all ordinary matter, was empty space. That was why nearly all the particles passed straight through.

This was a shocking change in the picture of matter, and it also created a new problem. According to the physics of the time, electrons travelling around a nucleus should lose energy all the time and fall into it within a tiny part of a second. Atoms should be unstable. In 1913, the Danish scientist Niels Bohr, who had worked with Rutherford in Manchester, proposed that electrons could only occupy certain fixed orbits, a step that helped to found the new science of quantum mechanics.

The experiment is often taught as a model of good science. Its result was unexpected, and the researchers did not ignore it or explain it away; they paid serious attention to the rare large deflections, even though they were only a tiny part of the total. A careless observer might have dismissed them as errors. Rutherford recognised that a few results that do not fit can matter more than thousands that do. Later, as director of the Cavendish Laboratory in Cambridge, he went on to train a whole generation of scientists, and the nucleus he discovered became the centre of physics in the twentieth century.`,
      grammar: ["faulty-predication"],
      names: [
        "J",
        "Thomson",
        "Thomson's",
        "Cambridge",
        "University",
        "Manchester",
        "Ernest",
        "Rutherford",
        "Hans",
        "Geiger",
        "German",
        "Marsden",
        "Danish",
        "Niels",
        "Bohr",
        "Cavendish",
        "Laboratory",
      ],
      glossed: ["alpha", "foil", "pudding", "nucleus", "orbits", "deflections", "undergraduate", "quantum", "mechanics"],
      questions: [
        [
          ["What did Thomson's model predict for the alpha particles?", "汤姆森的模型对阿尔法粒子的预测是什么？"],
          ["They would pass straight through with only small changes of direction", "它们会直接穿过，方向只有微小变化"],
          [
            ["Most of them would bounce straight back", "大多数会被直接弹回"],
            ["They would all be stopped by the gold", "它们全都会被金箔挡住"],
          ],
          [
            '"If Thomson\'s model was correct, the alpha particles should have passed straight through the foil, with only small changes of direction."',
            "如果汤姆森的模型正确，阿尔法粒子应当直接穿过金箔，方向只有微小变化。",
          ],
        ],
        [
          ["Why did most of the particles pass straight through the foil?", "为什么大多数粒子直接穿过了金箔？"],
          ["Most of an atom is empty space, with its mass in a tiny nucleus", "原子大部分是空的，质量集中在极小的原子核里"],
          [
            ["Gold atoms have no positive charge", "金原子没有正电荷"],
            ["The foil had holes in it", "金箔上有洞"],
          ],
          [
            '"Most of the atom, and therefore most of all ordinary matter, was empty space. That was why nearly all the particles passed straight through."',
            "原子的大部分是空的，所以几乎所有粒子都直接穿了过去。",
          ],
        ],
        [
          ["What lesson does the writer draw from the experiment in the last paragraph?", "作者在最后一段从这个实验中得出了什么启示？"],
          ["A few results that do not fit a theory can matter more than many that do", "少数不符合理论的结果可能比大量符合的结果更重要"],
          [
            ["Rare results are usually errors and should be ignored", "罕见的结果通常是错误，应当忽略"],
            ["Experiments should always confirm existing models", "实验总是应该证实现有模型"],
          ],
          [
            'The researchers "paid serious attention to the rare large deflections", and "Rutherford recognised that a few results that do not fit can matter more than thousands that do."',
            "研究人员认真对待了罕见的大角度偏转；卢瑟福认识到，少数不符合的结果可能比成千上万个符合的结果更重要。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-bookbinders-apprentice",
      title: ["The Bookbinder's Apprentice", "装订学徒"],
      body: `Michael Faraday was born in 1791 into a poor family in London. His father was a blacksmith who was often ill, and Faraday left school at about thirteen with only the most basic education. He became an apprentice to a bookbinder, and it was there, among the books he was binding, that his education really began. He read whatever passed through the shop, including an article on electricity in a reference book and a popular book on chemistry, and he began to carry out simple experiments in the evenings.

In 1812, a customer gave him tickets to hear the chemist Humphry Davy lecture at the Royal Institution, a centre for scientific research and public lectures in London. Faraday took careful notes, copied them out in a neat hand, bound them into a book and sent them to Davy, asking for a job. A few months later, when an assistant was dismissed, Davy hired him. It was the start of a career of more than forty years at the Institution.

Faraday never learned advanced algebra or calculus, and this affected the way he thought. Rather than writing equations, he imagined forces in his mind as lines spreading through space around a magnet or an electric current, and he designed experiments to test what those pictures suggested. In 1821, he built a device in which a wire carrying a current turned around a magnet without stopping: the first conversion of electric energy into steady motion, the principle behind every electric motor.

His most important discovery came ten years later. Scientists already knew that an electric current could produce magnetism. Faraday wondered whether the opposite was possible: could magnetism produce electricity? After many failed attempts, he found the answer in 1831. A magnet resting beside a coil of wire produced nothing, but when the magnet was moved into or out of the coil, a brief current flowed. It was not magnetism itself that produced electricity, but its change. This effect, called electromagnetic induction, is the principle behind the generators in almost every power station in the world. When we switch on a light today, the electricity has usually been produced by a magnet turning inside a coil of wire, exactly as Faraday's experiments suggested.

Faraday was also a gifted speaker and teacher. In 1825, he began the Christmas Lectures at the Royal Institution, a series of talks on science for young people that continues to this day and is now broadcast on television. His most famous series, The Chemical History of a Candle, given in 1848 and repeated in 1860, used a single candle to explain combustion, the air, water and the chemistry of breathing. It is still read and performed.

He was a very religious man and a modest one. He is reported to have refused a knighthood, and he twice declined to become president of the Royal Society, preferring, it seems, to remain plain Mr. Faraday. He also refused to help the British government develop poison gas for use in war, on moral grounds. In his later years, his memory failed, and he gradually withdrew from research.

His ideas outlived him in a remarkable way. James Clerk Maxwell, who had a great mathematical gift, took Faraday's pictures of lines of force and translated them into precise equations, showing in 1865 that light itself is a wave of electric and magnetic fields. Maxwell later wrote with great respect of Faraday's way of thinking, which he believed was mathematical in substance even though it contained no symbols. The boy who had read science in the gaps between binding books had helped to lay the foundations of the modern world, from electric motors to the understanding of light.`,
      names: [
        "Michael",
        "Faraday",
        "Faraday's",
        "London",
        "Humphry",
        "Davy",
        "Royal",
        "Institution",
        "Christmas",
        "Lectures",
        "Chemical",
        "History",
        "Candle",
        "Society",
        "Mr",
        "British",
        "James",
        "Clerk",
        "Maxwell",
      ],
      glossed: [
        "bookbinder",
        "binding",
        "bound",
        "blacksmith",
        "coil",
        "induction",
        "electromagnetic",
        "generators",
        "combustion",
        "knighthood",
      ],
      questions: [
        [
          ["How did Faraday get his job with Humphry Davy?", "法拉第是如何得到为汉弗莱·戴维工作的机会的？"],
          [
            "He sent Davy a bound book of careful notes on his lectures and asked for a job",
            "他把自己整理装订好的戴维讲座笔记寄给戴维，请求一份工作",
          ],
          [
            ["He won a competition at the Royal Institution", "他在皇家研究院赢得了一场比赛"],
            ["His father knew Davy from the shop", "他的父亲在店里认识了戴维"],
          ],
          [
            '"Faraday took careful notes, copied them out in a neat hand, bound them into a book and sent them to Davy, asking for a job."',
            "法拉第认真记了笔记，誊写整齐后装订成册寄给戴维，请求一份工作。",
          ],
        ],
        [
          ["What did Faraday discover in 1831?", "法拉第在 1831 年发现了什么？"],
          ["A changing magnetic field could produce an electric current", "变化的磁场能产生电流"],
          [
            ["A resting magnet produces a steady current", "静止的磁铁会产生稳定的电流"],
            ["Electric currents can produce magnetism", "电流能产生磁性"],
          ],
          [
            '"It was not magnetism itself that produced electricity, but its change." That electric currents produce magnetism was "already" known.',
            "产生电的不是磁性本身，而是磁性的变化；电流能产生磁性在当时已为人所知。",
          ],
        ],
        [
          [
            "How, according to the passage, did Faraday's lack of mathematics affect his work?",
            "按照文章的说法，法拉第缺乏数学训练对他的工作有什么影响？",
          ],
          [
            "It led him to think in pictures of lines of force, which Maxwell later turned into equations",
            "这使他用力线的图像思考，后来麦克斯韦把这些图像变成了方程",
          ],
          [
            ["It prevented him from making any important discoveries", "这使他无法做出任何重要发现"],
            ["It made him refuse to work with mathematicians", "这使他拒绝与数学家合作"],
          ],
          [
            'He "imagined forces in his mind as lines", and Maxwell "took Faraday\'s pictures of lines of force and translated them into precise equations."',
            "他在脑海中把力想象成线；后来麦克斯韦把法拉第的力线图像转化成了精确的方程。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-switch-that-replaced-the-tube",
      title: ["The Switch That Replaced the Tube", "取代电子管的开关"],
      body: `Every phone, computer and digital device in the world depends on a component so small that billions of them fit on a single chip: the transistor. It is essentially a switch with no moving parts, able to turn an electric current on and off, or to make a weak signal stronger. A modern processor may contain many billions of transistors, each switching billions of times a second. Yet the first transistor, built in 1947, was an awkward object about the size of a thumb, held together with a paper clip.

Before the transistor, electronic devices depended on vacuum tubes: glass tubes from which the air had been removed, containing a heated metal element. They worked, but they had serious disadvantages. They were large, they used a great deal of power, they gave off a great deal of heat, and they burned out like electric lamps. ENIAC, one of the first electronic computers, completed in the United States in 1945, contained about eighteen thousand tubes, filled a large room and consumed as much electricity as a small town. Tubes failed so often that engineers spent much of their time finding and replacing them.

At Bell Telephone Laboratories in New Jersey, a team led by William Shockley was looking for a replacement. The telephone company needed amplifiers that were smaller and more reliable than tubes. The team focused on semiconductors, materials such as germanium and silicon, which conduct electricity better than an insulator but less well than a metal, and whose behavior can be controlled by adding tiny amounts of other elements.

In December 1947, two members of the team, the theorist John Bardeen and the experimental scientist Walter Brattain, succeeded. They pushed two gold contacts, very close together, against a piece of germanium, and found that a small current through one contact could control a much larger current through the other. The device amplified a signal about a hundred times. Shockley, who had not been present at the decisive experiment and was reportedly frustrated, soon designed an improved version that was easier to manufacture. The three men shared the Nobel Prize in Physics in 1956.

At first, transistors were expensive, and their first widespread uses were in devices to help people hear and, from 1954, in small portable radios. Their real potential was realized when engineers found ways to build many transistors and the connections between them on a single piece of silicon. In 1958 and 1959, Jack Kilby at Texas Instruments and Robert Noyce at Fairchild Semiconductor, each working alone, developed the integrated circuit, or chip. From then on, transistors could be made smaller and smaller, and more of them could be put on each chip.

In 1965, Gordon Moore, who later helped to start the company Intel, observed that the number of components on a chip had been doubling roughly every year, and predicted that the trend would continue. He later revised the rate to about every two years. The prediction, known as Moore's law, held for about half a century, and it drove an enormous fall in the cost of computing. In recent years, however, progress has become slower, because transistors have become so small that their parts are only a few dozen atoms across, and the physical limits are near.

The story of the transistor shows how a discovery that looks modest can change the world when it meets the right problem and the right people. Nobody at Bell Labs in 1947 imagined smartphones. They were trying to improve telephone networks. The most important consequences of their work were unforeseen, as the consequences of basic research often are.`,
      names: [
        "ENIAC",
        "United",
        "States",
        "Bell",
        "Telephone",
        "Laboratories",
        "Labs",
        "New",
        "Jersey",
        "William",
        "Shockley",
        "December",
        "John",
        "Bardeen",
        "Walter",
        "Brattain",
        "Nobel",
        "Prize",
        "Physics",
        "Jack",
        "Kilby",
        "Texas",
        "Instruments",
        "Robert",
        "Noyce",
        "Fairchild",
        "Semiconductor",
        "Gordon",
        "Moore",
        "Intel",
        "Moore's",
      ],
      glossed: ["transistor", "transistors", "semiconductors", "germanium", "silicon", "processor", "integrated", "circuit"],
      questions: [
        [
          ["What were the main disadvantages of vacuum tubes?", "电子管的主要缺点是什么？"],
          ["They were large, used much power, produced heat and often failed", "它们体积大、耗电多、发热严重而且经常损坏"],
          [
            ["They could not amplify a signal", "它们无法放大信号"],
            ["They were too small to handle", "它们太小，难以操作"],
          ],
          [
            'Tubes "were large, they used a great deal of power, they gave off a great deal of heat, and they burned out like electric lamps."',
            "电子管体积大、耗电多、发热多，还会像灯泡一样烧坏。",
          ],
        ],
        [
          ["What made the transistor's real potential possible?", "是什么让晶体管的真正潜力得以发挥？"],
          ["Building many transistors and their connections on a single piece of silicon", "在一块硅片上制造许多晶体管及其连接"],
          [
            ["Making each transistor larger and stronger", "把每个晶体管做得更大更结实"],
            ["Using gold instead of germanium", "用金代替锗"],
          ],
          [
            '"Their real potential was realized when engineers found ways to build many transistors and the connections between them on a single piece of silicon."',
            "当工程师找到办法在一块硅片上制造许多晶体管和它们之间的连接时，晶体管的真正潜力才得以发挥。",
          ],
        ],
        [
          ["What point does the writer make in the last paragraph?", "作者在最后一段提出了什么观点？"],
          ["The most important results of basic research are often not foreseen", "基础研究最重要的成果常常无法预见"],
          [
            ["Bell Labs planned to invent the smartphone", "贝尔实验室计划发明智能手机"],
            ["Basic research rarely leads to anything useful", "基础研究很少带来有用的东西"],
          ],
          [
            '"Nobody at Bell Labs in 1947 imagined smartphones... The most important consequences of their work were unforeseen, as the consequences of basic research often are."',
            "1947 年贝尔实验室没有人想到智能手机；他们工作最重要的影响是无法预见的，基础研究常常如此。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-table-with-gaps",
      title: ["The Table with Gaps", "留有空格的表"],
      body: `By the middle of the nineteenth century, chemists had identified about sixty elements, the basic substances from which all matter is made. They knew a great deal about each one: its weight relative to other elements, how it combined with others, whether it was a metal or not. What they lacked was a system. The elements seemed to be a random collection, and several chemists had tried, without great success, to find an order in them.

In 1869, Dmitri Mendeleev, a professor of chemistry in St. Petersburg, was writing a textbook and needed a logical way to present the elements to his students. According to a famous story, he wrote the name and properties of each element on a separate card and arranged them again and again, as if playing a game of patience. Whether or not the story is exactly true, the result was a table in which the elements were arranged in order of their atomic weight, with elements that had similar properties falling into the same column. Lithium, sodium and potassium, for example, all soft metals that react strongly with water, appeared one beneath another.

Mendeleev was not the only chemist to notice such patterns. What distinguished his table was his confidence in it. Where the pattern seemed to break, he did not abandon it. In some cases, he concluded that the accepted atomic weight of an element must be wrong, and he moved the element to the position its properties suggested. In other places, he left gaps. These, he argued, belonged to elements that existed but had not yet been discovered, and he went further, predicting their properties in detail from the positions of the gaps.

For one gap, below aluminum, he predicted an element with an atomic weight of about 68 and a density of about 5.9 grams per cubic centimeter, which would melt at a low temperature. In 1875, the French chemist Paul-Émile Lecoq de Boisbaudran discovered a new element, which he called gallium, using a method that analyzed the light given off by heated substances. Its properties fit Mendeleev's predictions very well, except for its density, which Lecoq de Boisbaudran measured as 4.7. Mendeleev wrote to tell him that his result must be wrong, and that his sample was probably not pure. Lecoq de Boisbaudran purified it, measured again, and found a density of 5.9.

Two more of Mendeleev's predicted elements were found over the next eleven years: scandium in 1879 and germanium in 1886, both with properties very close to those he had described. These successes transformed the periodic table from a convenient arrangement into a strong theory, and Mendeleev became one of the most famous scientists in the world.

Yet the table also had puzzles that Mendeleev could not solve. In a few places, ordering by atomic weight put elements in the wrong columns, and Mendeleev had to exchange them by hand. The explanation came only in 1913, when the young British scientist Henry Moseley showed, using X-rays, that the true basis of the order is not the weight of an atom but the number of protons at its center. With this change, the exceptions disappeared.

The periodic table remains the central organizing principle of chemistry, and it continues to grow: new elements have been created in laboratories, and the seventh row was completed in 2016. Its history illustrates something important about science. A good theory does not merely describe what is already known. It makes predictions that can turn out to be false, and its strength is shown when they turn out to be true.`,
      names: [
        "Dmitri",
        "Mendeleev",
        "Mendeleev's",
        "St",
        "Petersburg",
        "French",
        "Paul-Émile",
        "Lecoq",
        "de",
        "Boisbaudran",
        "British",
        "Henry",
        "Moseley",
      ],
      glossed: ["lithium", "sodium", "aluminum", "gallium", "scandium", "germanium", "periodic", "density", "cubic", "patience"],
      questions: [
        [
          ["What did Mendeleev do where the pattern in his table seemed to break?", "当表中的规律似乎被打破时，门捷列夫是怎么做的？"],
          ["He corrected doubtful atomic weights and left gaps for undiscovered elements", "他修正可疑的原子量，并为未发现的元素留下空格"],
          [
            ["He removed those elements from the table", "他把这些元素从表中删去"],
            ["He gave up the table and started again", "他放弃了这张表，重新开始"],
          ],
          [
            'He "concluded that the accepted atomic weight of an element must be wrong" in some cases, and "in other places, he left gaps" for elements "not yet... discovered."',
            "他在有些地方断定公认的原子量是错的，在另一些地方留下空格，给尚未发现的元素。",
          ],
        ],
        [
          ["What does the story of gallium's density show?", "镓的密度这件事说明了什么？"],
          ["Mendeleev's theory was strong enough to correct a measurement", "门捷列夫的理论有足够的把握去纠正一次测量"],
          [
            ["Mendeleev's predictions were usually wrong", "门捷列夫的预测通常是错的"],
            ["Lecoq de Boisbaudran refused to measure it again", "勒科克·德布瓦博德朗拒绝重新测量"],
          ],
          [
            'Mendeleev said the measured density of 4.7 "must be wrong"; when the sample was purified, "a density of 5.9" was found, as he had predicted.',
            "门捷列夫说测得的 4.7 一定有误；样品提纯后测得的密度正是他预测的 5.9。",
          ],
        ],
        [
          ["According to the last paragraph, what shows the strength of a theory?", "按照最后一段，什么能显示一个理论的力量？"],
          ["Predictions that could be false turning out to be true", "可能出错的预测最终被证明是正确的"],
          [
            ["Describing what is already known", "描述已经知道的东西"],
            ["Being accepted by famous scientists", "被著名科学家接受"],
          ],
          [
            '"A good theory does not merely describe what is already known. It makes predictions that can turn out to be false, and its strength is shown when they turn out to be true."',
            "好的理论不仅描述已知的东西，还会作出可能被证伪的预测；当预测被证实时，理论的力量就显现出来。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-a-fiber-stronger-than-steel",
      title: ["A Fiber Stronger Than Steel", "比钢更强的纤维"],
      body: `In 1964, the chemical company DuPont was worried about a coming shortage of oil, and it asked its researchers to look for a light, strong fiber that could be used to reinforce the rubber wheels of cars, reducing their weight and reducing the amount of fuel that cars needed. Among the researchers given the task was Stephanie Kwolek, a chemist who had joined the company almost twenty years earlier. She had first wanted to become a doctor and had taken the job to save money for medical school, but she found the work so interesting that she stayed.

Kwolek was working with substances called polymers, made of long chains of atoms, which are the building blocks of plastic and of synthetic fiber such as nylon. To make a fiber, a polymer is usually dissolved or melted and then pushed through tiny holes in a device called a spinneret, rather like water through the holes of a shower head, to produce long thin threads. In 1965, she dissolved a particular polymer and obtained a solution that looked wrong. A good solution for making threads was usually clear and thick, like syrup. Hers was thin, cloudy and slightly white like milk, and when it was mixed it shone in an unusual way.

Many chemists would have thrown it away, assuming that it was contaminated. Kwolek was curious. She filtered the solution and found that it was not contaminated at all. She then asked the man in charge of the spinneret, Charles Smullen, to turn it into a fiber. He refused at first, worried that the cloudy liquid contained particles that would block the tiny holes of his machine. She persuaded him, and the solution passed easily through the machine. The new fiber was stiff and strong beyond all expectation. Kwolek checked it many times, in part because she did not trust the results and did not want to be embarrassed by announcing a mistake.

The explanation, worked out later, was that the molecules in her unusual solution were stiff and rod-like, and they made lines in the same direction, rather like logs carried down a river. When the solution was made into threads, the molecules stayed aligned along the length of the fiber, which gave it extraordinary strength. The material, sold from 1971 under the name Kevlar, is about five times as strong as steel of the same weight. It also resists heat and does not melt.

Kevlar was indeed used in the wheels of cars, but it found many other uses that nobody had planned. It became the basis of the special jackets that protect police officers around the world, and it is used in strong gloves and hard hats, in the cables that hold bridges, in the hulls of boats, in sports equipment such as rackets and skis, and in the cables of glass fibre that carry the internet. Kwolek received many honors and became one of the first women admitted to the National Inventors Hall of Fame. She did not receive any royalties from the invention, which belonged to her employer.

For the rest of her career, and long after she retired, she encouraged young people, and girls in particular, to study science, often by visiting schools and demonstrating experiments. When asked about her discovery, she emphasized that it had depended on careful observation and on being ready to investigate something unexpected rather than ignore it. A cloudy liquid that looked like a failure turned out to be the beginning of a new material. Her story is a reminder that in science the results that do not look right are sometimes the most valuable of all.`,
      names: ["DuPont", "Stephanie", "Kwolek", "Charles", "Smullen", "Kevlar", "National", "Inventors", "Hall", "Fame"],
      glossed: [
        "dissolved",
        "molecules",
        "polymer",
        "polymers",
        "synthetic",
        "spinneret",
        "syrup",
        "contaminated",
        "aligned",
        "hulls",
        "rackets",
        "royalties",
        "rod-like",
      ],
      questions: [
        [
          ["Why did DuPont want a new fiber in 1964?", "1964 年杜邦公司为什么想要一种新纤维？"],
          [
            "To make car wheels with less weight that would save fuel during an expected oil shortage",
            "为了在预期的石油短缺中制造更轻、更省油的汽车轮胎",
          ],
          [
            ["To make special jackets for police officers", "为了给警察制造防护背心"],
            ["To replace steel in bridges", "为了在桥梁中取代钢材"],
          ],
          [
            'DuPont "was worried about a coming shortage of oil" and wanted a fiber "to reinforce the rubber wheels of cars, reducing their weight and reducing the amount of fuel that cars needed." Jackets for the police came later, and "nobody had planned" them.',
            "杜邦担心石油短缺，想要一种纤维来加固轮胎、使其更轻更省油；防护背心等用途是后来才有的，事先无人计划。",
          ],
        ],
        [
          ["Why did Charles Smullen at first refuse to spin the solution?", "查尔斯·斯穆伦起初为什么拒绝纺这种溶液？"],
          ["He feared that particles in the cloudy liquid would block his machine", "他担心浑浊液体中的颗粒会堵住机器"],
          [
            ["He believed the solution was too thick", "他认为溶液太稠"],
            ["He did not have permission from the company", "他没有得到公司的许可"],
          ],
          [
            'He was "worried that the cloudy liquid contained particles that would block the tiny holes of his machine."',
            "他担心浑浊的液体中含有颗粒，会堵住机器上的小孔。",
          ],
        ],
        [
          ["What does the writer suggest is the main lesson of Kwolek's discovery?", "作者认为克沃勒克的发现最主要的启示是什么？"],
          ["Results that look wrong deserve investigation rather than being thrown away", "看起来不对的结果值得研究，而不是被扔掉"],
          [
            ["Chemists should always follow their instructions exactly", "化学家应当始终严格按指示办事"],
            ["Inventors should always own their inventions", "发明者应当总是拥有自己的发明"],
          ],
          [
            'The discovery "depended on careful observation and on being ready to investigate something unexpected rather than ignore it"; "the results that do not look right are sometimes the most valuable of all."',
            "这项发现依赖细致的观察和愿意研究意外现象而非忽视它；看起来不对的结果有时最有价值。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-dish-in-the-sheep-paddock",
      title: ["The Dish in the Sheep Paddock", "羊圈里的天线"],
      body: `On 21 July 1969, about six hundred million people around the world watched television pictures, in black and white, of Neil Armstrong taking his first step onto the surface of the Moon. Few of them knew that most of what they saw had travelled through a large radio telescope standing in a sheep paddock outside the small country town of Parkes, in New South Wales, Australia.

The Parkes telescope had been completed in 1961. Its dish, sixty-four metres across, was one of the largest dishes in the world that could be moved to point at the sky, and it had been designed to study the stars, collecting faint radio waves from distant galaxies. Those who built it had not imagined that it would one day carry television from the Moon. But the American space agency, NASA, needed stations spread around the globe so that at least one of them could always see the Moon as the Earth turned. At the time planned for the moonwalk, the Moon would be above Australia, and Parkes had the large dish needed to receive the weak signal clearly. NASA arranged to use it as one of three stations receiving the broadcast, along with its own stations at Goldstone in California and at Honeysuckle Creek, near Canberra.

The schedule of the mission changed at the last minute. Armstrong and Buzz Aldrin reached the Moon earlier than planned and decided to leave the lunar module several hours earlier than expected, before the Moon had risen high enough over Parkes for the dish to point at it. The telescope could not be turned low enough to see objects close to the edge of the sky. To make matters worse, a severe wind storm hit the site on the day, with gusts far stronger than the dish was designed to survive. The director, John Bolton, decided to keep the dish working despite the risk, as the structure pulled against the wind.

As it happened, the Moon rose into the view of the telescope just as Armstrong began to climb down the steps of the lunar module. For the first few minutes, the pictures broadcast to the world came from Goldstone and from Honeysuckle Creek, whose smaller dish could see the Moon. Then, because the pictures from Parkes were clearer, NASA switched to them, and Parkes carried the television signal for most of the remaining two and a half hours of the moonwalk.

The story was largely forgotten for many years, in part because the work at Honeysuckle Creek and Parkes was easily confused and in part because nobody involved thought it remarkable at the time. It became famous in Australia in 2000, when a comedy film, The Dish, told a slightly fictionalised version of it, adding invented drama that, as the real staff of the telescope have said, did not happen. The film made the telescope a national symbol and brought many tourists to Parkes.

The telescope is still in use today, more than sixty years after it was built, and it has had a long and distinguished scientific career quite apart from the Moon landing. It has helped to discover a large portion of the pulsars known to scientists, the rapidly rotating remains of collapsed stars, and in 2007 data from Parkes led to the discovery of the first fast radio burst, a brief and strong flash of radio waves from far beyond our galaxy whose cause is still being studied. Those who built it have been proved right in a way they could hardly have expected: an instrument designed for the patient, careful study of the stars turned out also to be the right tool at one of the most watched moments in history.`,
      names: [
        "July",
        "Neil",
        "Armstrong",
        "Moon",
        "Parkes",
        "New",
        "South",
        "Wales",
        "Australia",
        "American",
        "NASA",
        "Earth",
        "Goldstone",
        "California",
        "Honeysuckle",
        "Creek",
        "Canberra",
        "Buzz",
        "Aldrin",
        "John",
        "Bolton",
        "Dish",
      ],
      glossed: ["paddock", "galaxies", "galaxy", "moonwalk", "lunar", "module", "gusts", "pulsars", "fictionalised"],
      questions: [
        [
          ["Why was the Parkes telescope needed for the broadcast?", "为什么转播需要帕克斯望远镜？"],
          [
            "The Moon would be above Australia, and Parkes had a large dish to receive the weak signal",
            "届时月亮正在澳大利亚上空，而帕克斯有能接收微弱信号的大型天线",
          ],
          [
            ["It had been built especially for the Moon landing", "它是专门为登月而建造的"],
            ["It was the only radio telescope in the world", "它是世界上唯一的射电望远镜"],
          ],
          [
            '"At the time planned for the moonwalk, the Moon would be above Australia, and Parkes had the large dish needed to receive the weak signal clearly." It "had been designed to study the stars."',
            "按计划，月球行走时月亮正在澳大利亚上空，而帕克斯拥有接收微弱信号所需的大天线；它原本是为天文研究而设计的。",
          ],
        ],
        [
          ["Why did the first few minutes of pictures not come from Parkes?", "为什么最初几分钟的画面不是来自帕克斯？"],
          ["The Moon had not yet risen high enough for the dish to point at it", "月亮还没有升到天线能对准的高度"],
          [
            ["The wind had damaged the dish", "大风损坏了天线"],
            ["The staff at Parkes were not ready", "帕克斯的工作人员还没准备好"],
          ],
          [
            'The astronauts left the module "before the Moon had risen high enough over Parkes for the dish to point at it", so the first minutes came from Goldstone and Honeysuckle Creek.',
            "宇航员提前走出登月舱，那时月亮在帕克斯上空还不够高，天线无法对准，所以最初几分钟的画面来自戈德斯通和金银花溪。",
          ],
        ],
        [
          ["What is the writer's attitude toward the film The Dish?", "作者对电影《天线》持什么态度？"],
          ["It made the telescope famous, but it was not completely accurate", "它让望远镜出了名，但内容并不完全准确"],
          [
            ["It was a careful documentary with no invented parts", "它是一部严谨的纪录片，没有虚构内容"],
            ["It harmed the reputation of the telescope", "它损害了望远镜的声誉"],
          ],
          [
            'The film "told a slightly fictionalised version", "adding invented drama" that did not happen, but it "made the telescope a national symbol."',
            "这部电影略带虚构，加入了并未发生的情节，但让望远镜成了国家象征。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-concrete-that-heals-itself",
      title: ["The Concrete That Heals Itself", "能自我修复的混凝土"],
      body: `In the center of Rome stands the Pantheon, a temple completed around the year 125 under the emperor Hadrian. Its great dome, more than forty-three meters across, is made of concrete without any steel inside it, and it is still the largest dome of its kind in the world. It has stood for almost nineteen hundred years. Many modern concrete structures, by contrast, begin to crack and crumble within fifty or a hundred years. How did Roman engineers make a material that has survived so long?

Concrete is a mixture of stones or sand held together by a material that becomes hard when mixed with water. Modern concrete usually uses a binder called Portland cement, invented in Britain in the nineteenth century. Roman concrete used lime, made by heating limestone, mixed with volcanic ash. The best ash came from the area around the Bay of Naples, near the town of Pozzuoli, and the Roman engineer Vitruvius described its remarkable qualities in the first century BC.

One of the most unexpected properties of Roman concrete was that it became stronger in salty sea water. The Romans built harbors and breakwaters by pouring their concrete straight into the sea, and many of these structures survive along the coasts of the Mediterranean, while modern concrete in sea water is usually damaged within decades. In 2017, a team led by the geologist Marie Jackson of the University of Utah published an explanation. Sea water slowly passing through the concrete dissolved parts of the volcanic ash and allowed rare minerals to grow inside it, filling cracks and holding the material together more strongly over time. Rather than being damaged by the sea, the concrete was slowly strengthened by it.

Another puzzle concerned small white lumps of lime found throughout Roman concrete. For a long time, researchers assumed that they were a sign of careless mixing or cheap materials. In 2023, a team led by Admir Masic at the Massachusetts Institute of Technology proposed a different explanation. They argued that the Romans had mixed the lime into their concrete while it was very hot, a method known as hot mixing, which left these lumps behind. When a crack later appeared in the concrete and water entered it, the water dissolved some of the lime in the lumps, which then became hard again and closed the crack. To test the idea, the researchers made concrete using the same method, cracked it on purpose, and allowed water to run through the cracks. Within two weeks, the cracks had closed, while samples made without the lumps did not repair themselves.

These discoveries have attracted interest from engineers today, for good reason. The production of cement is responsible for about eight percent of the emissions of carbon dioxide in the world, so a concrete that survives longer and needs less repair could bring benefits to the environment as well as to the economy. Researchers are now studying whether some Roman methods can be adapted for modern construction.

There are limits to the comparison, however. Roman concrete is considerably weaker than modern concrete under pressure, and it sets much more slowly, which would make it impractical for many modern structures. Modern concrete is usually reinforced with steel bars, which allow it to be used in tall towers and long bridges, but the steel can rust, which causes the concrete around it to crack. The Pantheon has survived in part because it contains no steel to rust. The lesson is not that ancient engineers were cleverer than modern ones, but that they solved a different problem. They built for centuries, and we, more often, have built for speed.`,
      names: [
        "Rome",
        "Pantheon",
        "Hadrian",
        "Portland",
        "Britain",
        "Roman",
        "Romans",
        "Bay",
        "Naples",
        "Pozzuoli",
        "Vitruvius",
        "BC",
        "Mediterranean",
        "Marie",
        "Jackson",
        "University",
        "Utah",
        "Admir",
        "Masic",
        "Massachusetts",
        "Institute",
        "Technology",
      ],
      glossed: [
        "dissolved",
        "ash",
        "cement",
        "dome",
        "crumble",
        "binder",
        "limestone",
        "lime",
        "volcanic",
        "breakwaters",
        "geologist",
        "lumps",
        "emissions",
        "dioxide",
        "rust",
      ],
      questions: [
        [
          [
            "What happened to Roman concrete in seawater, according to Marie Jackson's team?",
            "按照玛丽·杰克逊团队的研究，罗马混凝土在海水中发生了什么？",
          ],
          ["Minerals grew inside it, filling cracks and making it stronger", "矿物在其内部生长，填补裂缝，使它更坚固"],
          [
            ["It slowly dissolved and fell apart", "它慢慢溶解并崩塌"],
            ["It stayed exactly the same for centuries", "它几个世纪都完全没有变化"],
          ],
          [
            'Sea water "allowed rare minerals to grow inside it, filling cracks and holding the material together more strongly over time."',
            "海水让稀有矿物在混凝土内部生长，填补裂缝，使材料随着时间越来越紧密。",
          ],
        ],
        [
          ["How did the team at MIT test their idea about the white lumps?", "麻省理工学院的团队如何检验他们关于白色颗粒的设想？"],
          [
            "They made concrete with the same method, cracked it and let water run through",
            "他们用同样的方法制作混凝土，把它弄裂，再让水流过裂缝",
          ],
          [
            ["They studied the walls of the Pantheon", "他们研究了万神殿的墙壁"],
            ["They removed all the lumps from Roman samples", "他们去掉了罗马样品中所有的颗粒"],
          ],
          [
            'They "made concrete using the same method, cracked it on purpose, and allowed water to run through the cracks. Within two weeks, the cracks had closed."',
            "他们用同样的方法制作混凝土，故意让它开裂，再让水流过裂缝；两周内裂缝就闭合了。",
          ],
        ],
        [
          ["What is the writer's conclusion in the last paragraph?", "作者在最后一段得出了什么结论？"],
          [
            "Roman and modern builders solved different problems, one for long life and one for speed and strength",
            "罗马建造者和现代建造者解决的是不同的问题，一个追求长久，一个追求速度和强度",
          ],
          [
            ["Roman builders were cleverer than modern engineers", "罗马建造者比现代工程师更聪明"],
            ["Modern concrete should be replaced with Roman concrete everywhere", "各地都应该用罗马混凝土取代现代混凝土"],
          ],
          [
            '"The lesson is not that ancient engineers were cleverer than modern ones, but that they solved a different problem. They built for centuries, and we, more often, have built for speed."',
            "作者认为启示不在于古人比现代工程师更聪明，而在于他们解决的是不同的问题：他们为几百年而建，我们更多是为速度而建。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-matter-the-first-message-on-the-network",
      title: ["The First Message on the Network", "网络上的第一条消息"],
      body: `On the evening of 29 October 1969, a student programmer, Charley Kline, sat at a computer terminal at the University of California, Los Angeles, and tried to log in to a computer about five hundred kilometers away, at the Stanford Research Institute. A colleague at the other end was on the telephone to confirm what arrived. Kline typed the letter L, and the other end confirmed it. He typed O, and that arrived too. Then he typed G, and the computer at Stanford crashed. The first message ever sent over the network that became the internet was therefore lo. About an hour later, after the problem was fixed, the full login succeeded.

The network was called ARPANET, after the Advanced Research Projects Agency of the United States Department of Defense, which paid for it. Its main purpose was practical: computers were extremely expensive, and researchers at universities paid by the agency wanted to share them. A popular story says that the network was designed to survive a nuclear attack. That is not quite accurate. The idea behind its design had been developed in part with such resilience in mind, but the people who built ARPANET have said that their own aim was to share computing resources.

The key idea was a method called packet switching, developed after 1960 by Paul Baran in the United States and by Donald Davies at the National Physical Laboratory in Britain, who gave it its name, each working alone. In a telephone network of the time, a call needed a steady connection between two points for its whole length. In packet switching, a message is divided into small pieces called packets, each with a label that shows its destination. The packets travel apart through the network, perhaps by different routes, and are put back together at the other end. If one route is busy or broken, packets can go another way. This makes much more efficient use of the connections, which can carry packets from many messages at once.

ARPANET grew slowly at first. By the end of 1969, it connected four computers; by 1973, about forty. The people who used it soon discovered that what they cared about most was not sharing computers but sending messages to one another. In 1971, the engineer Ray Tomlinson sent the first electronic mail between two computers on the network and chose the @ sign to separate the name of a person from the name of the computer. Within a few years, email made up most of the traffic on the network.

As other networks appeared, a new problem arose: they could not communicate with one another. After 1973, Vint Cerf and Robert Kahn designed a set of rules, called TCP/IP, which allowed any network to exchange packets with any other, making a network of networks. On 1 January 1983, ARPANET switched to these rules, and that date is often described as the birth of the internet. In 1989, Tim Berners-Lee, working at the European research center CERN, proposed the World Wide Web, a system of pages joined by links that made the internet easy for ordinary people to use.

Looking back, what stands out is how little the people who first built it could foresee. They designed a network for a few dozen researchers who trusted one another, so they did not build security into its foundations; that is one reason why protecting the internet against misuse remains so difficult today. They also chose open designs that anyone could build on, and this open quality is what allowed the network to grow into something none of them had planned. The first message was a mistake, cut short by a crash. It was, perhaps, an appropriate beginning for a system that has always grown in unexpected ways.`,
      names: [
        "October",
        "Charley",
        "Kline",
        "University",
        "California",
        "Los",
        "Angeles",
        "Stanford",
        "Research",
        "Institute",
        "L",
        "O",
        "G",
        "ARPANET",
        "Advanced",
        "Projects",
        "Agency",
        "United",
        "States",
        "Department",
        "Defense",
        "Paul",
        "Baran",
        "Donald",
        "Davies",
        "National",
        "Physical",
        "Laboratory",
        "Britain",
        "Ray",
        "Tomlinson",
        "Vint",
        "Cerf",
        "Robert",
        "Kahn",
        "TCP",
        "IP",
        "January",
        "Tim",
        "Berners-Lee",
        "European",
        "CERN",
        "World",
        "Wide",
        "Web",
      ],
      glossed: ["lo", "packet", "packets", "resilience", "terminal"],
      questions: [
        [
          ["What was the main purpose of ARPANET, according to the people who built it?", "按照建造者的说法，阿帕网的主要目的是什么？"],
          ["To let researchers share expensive computers", "让研究人员共享昂贵的计算机"],
          [
            ["To survive a nuclear attack", "在核攻击中幸存"],
            ["To sell computers to ordinary people", "向普通人出售计算机"],
          ],
          [
            '"Computers were extremely expensive, and researchers... wanted to share them." The builders "have said that their own aim was to share computing resources."',
            "计算机极其昂贵，研究人员希望共享它们；建造者们说他们的目标是共享计算资源。",
          ],
        ],
        [
          ["How is packet switching different from a telephone call of the time?", "分组交换与当时的电话通话有什么不同？"],
          ["Messages are divided into packets that can travel by different routes", "消息被分成小包，可以通过不同的路线传输"],
          [
            ["It needs a continuous connection between two points", "它需要两点之间保持持续连接"],
            ["It can only carry one message at a time", "它一次只能传送一条消息"],
          ],
          [
            '"A message is divided into small pieces called packets... The packets travel apart through the network, perhaps by different routes."',
            "消息被分成称为数据包的小块，各自通过网络传输，可能走不同的路线。",
          ],
        ],
        [
          ["Why does the writer call the first message 'an appropriate beginning'?", "作者为什么称第一条消息是“恰当的开端”？"],
          [
            "Like the message, the internet has always developed in ways nobody planned",
            "就像那条消息一样，互联网一直以无人预料的方式发展",
          ],
          [
            ["Because the first message was carefully planned", "因为第一条消息是精心计划的"],
            ["Because crashes are still common on the internet", "因为互联网上仍经常发生崩溃"],
          ],
          [
            'The first message "was a mistake, cut short by a crash", which suits "a system that has always grown in unexpected ways."',
            "第一条消息因崩溃而中断，是个意外，这正适合一个总是以意想不到的方式发展的系统。",
          ],
        ],
      ],
    }),
  ],
};
