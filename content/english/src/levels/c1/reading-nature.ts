// The reading unit of the C1 theme Nature and Environment: how life returns after disaster, how species travel,
// spread and disappear, how the air and rivers were measured and cleaned, and how people have cared for the land.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("nature"), "absolute-phrases"]);

/** readingNature is the reading unit of the theme Nature and Environment. */
export const readingNature: ReadingUnitDef = {
  id: "c1-reading-nature",
  title: t("Nature and Environment", "自然与环境"),
  passages: [
    passage({
      id: "c1-nature-life-returns-to-krakatoa",
      title: ["Life Returns to Krakatoa", "生命重返喀拉喀托"],
      body: `On 27 August 1883, the volcanic island of Krakatoa, in the strait between the Indonesian islands of Java and Sumatra, destroyed itself in one of the greatest eruptions in recorded history. The final explosions were heard thousands of kilometers away, on the island of Rodrigues in the Indian Ocean, and the pressure wave they produced was recorded by instruments around the world as it traveled around the planet several times. The eruption and the enormous waves that followed killed more than thirty-six thousand people on the coasts of Java and Sumatra. About two parts in three of the island disappeared, and what remained was buried under many meters of hot volcanic ash.

For scientists, the disaster created a rare opportunity. Whatever plants and animals had lived on Krakatoa before the eruption had almost certainly been destroyed, the ground too hot and buried too deep for anything to survive. The remaining islands were, in effect, a blank surface on which life would have to begin again. By watching what arrived, and in what order, researchers could learn how living things colonize new land.

The first expedition to land on the remains of Krakatoa, in May 1884, found only a single small spider, its silk stretched across the bare ash. Spiders of many kinds travel through the air by releasing long threads of silk and letting the wind carry them, sometimes for hundreds of kilometers, and they are often among the first animals to reach new land. Within three years, a visiting botanist found a thin green film of algae covering parts of the ash, together with eleven species of fern and a few plants with flowers. Ferns produce tiny spores that can travel long distances on the wind, which explains why they arrived so early.

Over the following decades, the order of arrival followed a recognizable pattern. Plants with seeds carried by the wind or the sea came first, many of them growing along the shore, their seeds having drifted across the water from Java or Sumatra, about forty kilometers away. Then came birds and bats, which brought with them the seeds of plants whose fruit they had eaten. Insects arrived on the wind or on pieces of wood drifting in the sea. Reptiles, such as lizards and pythons, probably reached the islands on rafts of vegetation washed out to sea by rivers. Within forty years, a young forest was growing, and within fifty much of the island was covered by trees.

Krakatoa became one of the most important natural laboratories for the study of how species colonize islands. In the decade after 1960, the ecologists Robert MacArthur and Edward Wilson developed a theory of island biogeography, which proposed that the number of species on an island reflects a balance between the arrival of new species and the loss of existing ones. Islands close to the main land receive more arrivals, and larger islands can support more species, so both distance and size matter. Krakatoa, close to two large islands, was recolonized relatively quickly. Yet its forest is still less varied than that of the main land, more than a century later, because species that cannot cross the water easily have still not arrived.

The story did not end quietly. In 1927, a new volcano rose from the sea where Krakatoa had been, and it was given the name Anak Krakatau, the Child of Krakatoa. It has erupted many times since, with the worst damage in December 2018, when part of it collapsed into the sea and caused a wave that killed more than four hundred people. Each eruption destroys some of the life on the new island, and each time the process of colonization begins again.

The history of Krakatoa shows both how easily life is destroyed and how persistent it is. Its forests, built one seed and one spider at a time, are a reminder that it is possible to recover from disaster, but also that it is slow, uneven and dependent on connections to the wider world.`,
      grammar: ["absolute-phrases"],
      names: [
        "Krakatoa",
        "Indonesian",
        "Java",
        "Sumatra",
        "Rodrigues",
        "Indian",
        "Ocean",
        "May",
        "Robert",
        "MacArthur",
        "Edward",
        "Wilson",
        "Anak",
        "Krakatau",
        "Child",
      ],
      glossed: [
        "volcanic",
        "strait",
        "eruptions",
        "explosions",
        "eruption",
        "ash",
        "colonize",
        "colonization",
        "recolonized",
        "expedition",
        "botanist",
        "algae",
        "fern",
        "ferns",
        "spores",
        "reptiles",
        "lizards",
        "pythons",
        "rafts",
        "vegetation",
        "ecologists",
        "biogeography",
        "persistent",
      ],
      questions: [
        [
          ["Why did the eruption create a rare opportunity for scientists?", "为什么这次火山爆发为科学家提供了难得的机会？"],
          [
            "Life on the islands had been wiped out, so they could watch how it returned",
            "岛上的生命被彻底消灭了，他们可以观察生命如何重新出现",
          ],
          [
            ["It allowed them to study how volcanoes are formed", "它让他们能研究火山是如何形成的"],
            ["It created new species that had never existed", "它创造了从未存在过的新物种"],
          ],
          [
            'The islands "were, in effect, a blank surface on which life would have to begin again. By watching what arrived, and in what order, researchers could learn how living things colonize new land."',
            "这些岛实际上成了一块空白的地面，生命必须从头开始。通过观察什么先到、按什么顺序到来，研究者可以了解生物如何在新土地上定居。",
          ],
        ],
        [
          ["Why were spiders and ferns among the first to arrive?", "为什么蜘蛛和蕨类植物是最先到达的生物之一？"],
          ["Both can be carried long distances by the wind", "两者都能被风带到很远的地方"],
          [
            ["Both survived the eruption under the ash", "两者都在火山灰下面熬过了爆发"],
            ["Both were brought by the first expedition", "两者都是第一支考察队带来的"],
          ],
          [
            'Spiders travel "by releasing long threads of silk and letting the wind carry them", and ferns "produce tiny spores that can travel long distances on the wind."',
            "蜘蛛靠吐出长长的丝、让风带着走来旅行，蕨类植物则产生能随风飘到远处的微小孢子。",
          ],
        ],
        [
          [
            "According to the theory of island biogeography, why is Krakatoa's forest still less varied than the mainland's?",
            "按照岛屿生物地理学理论，为什么喀拉喀托的森林仍然不如大陆的森林多样？",
          ],
          ["Some species that cannot easily cross water have not yet arrived", "一些难以越过水面的物种还没有到达"],
          [
            ["The soil of the island is poisonous", "岛上的土壤有毒"],
            ["Scientists have removed many species", "科学家移走了许多物种"],
          ],
          [
            'Its forest "is still less varied than that of the main land... because species that cannot cross the water easily have still not arrived."',
            "它的森林仍然不如大陆的多样，因为那些不容易越过水面的物种还没有到达。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-journey-no-butterfly-completes",
      title: ["The Journey No Butterfly Completes", "没有一只蝴蝶走完的旅程"],
      body: `Every autumn, millions of monarch butterflies leave the northern United States and southern Canada and fly south, some of them traveling more than four thousand kilometers. Their destination remained a puzzle to scientists for an extremely long time. Only in 1975 did a team working with the Canadian zoologist Fred Urquhart, who had spent decades tagging butterflies, finally find it: a small group of mountain forests in central Mexico, at an altitude of about three thousand meters. There, the butterflies gather in enormous numbers on the branches of fir trees, the trees appearing orange under the weight of their bodies, and remain through the winter.

The forests provide exactly the conditions the butterflies need. It is cool enough there for them to slow down their bodies and save energy for months without feeding, but the trees protect them from freezing and from the heavy rain. In spring, they become active again, mate, and begin to fly north. Here the story becomes extraordinary. The butterflies that leave Mexico do not complete the journey. They fly as far as the southern United States, lay their eggs on milkweed, the only plant their caterpillars can eat, and die. Their children continue north, breed and die in turn, and so do their grandchildren. It may take three or four generations, each living only a few weeks, to reach Canada again by summer.

Then, in late summer, a different kind of butterfly is born. This generation does not breed at once. Its members live for up to eight or nine months, long enough to fly all the way to Mexico and spend the winter there. They are the grandchildren of the grandchildren, more or less, of the butterflies that left Mexico in spring. None of them has ever made the journey, and yet they find their way to the same mountain forests, sometimes to the same trees.

How they do so is still being studied. Research has shown that the butterflies use the position of the sun to keep their direction, and that they correct for its movement across the sky using an internal clock found in part in their antennae. Experiments have also suggested that they can sense the earth's magnetic field, which may help them on cloudy days. But no one completely understands how the knowledge of a destination that none of them has seen is passed on from generation to generation.

In recent decades, the number of monarchs spending the winter in Mexico has fallen a great deal. In a good year about thirty years ago, the butterflies covered about eighteen hectares of forest; in some recent winters, they have covered less than one, although numbers vary a great deal from year to year. Scientists point to several causes. Milkweed has disappeared from large areas of farm land in the United States, in part because of the use of chemicals that kill weeds. Some of the forests in Mexico were damaged by illegal logging, though the forests have been better protected since the area became a reserve. Severe weather, including storms and periods of unusual cold, has also killed large numbers.

Many people have responded by planting milkweed in their gardens, schools and parks, creating a chain of small habitats along the migration route. Citizen scientists across North America count butterflies and report what they see, adding to the data that researchers use. Mexico, the United States and Canada have agreed to cooperate to protect the species. Whether these efforts will be enough is not yet clear.

The monarch's migration is a reminder that some natural wonders depend on conditions spread across a whole continent. A single butterfly lives in one place; the migration exists only because forests, fields and gardens thousands of kilometers apart remain suitable, generation after generation.`,
      grammar: ["absolute-phrases"],
      names: ["Canada", "Canadian", "Fred", "Urquhart", "Mexico", "North", "America", "monarch's", "earth's"],
      glossed: [
        "monarch",
        "monarchs",
        "zoologist",
        "tagging",
        "altitude",
        "fir",
        "mate",
        "milkweed",
        "caterpillars",
        "antennae",
        "hectares",
        "weeds",
        "logging",
        "reserve",
        "habitats",
      ],
      questions: [
        [
          ["What is unusual about the generation of butterflies born in late summer?", "夏末出生的那一代蝴蝶有什么不寻常之处？"],
          [
            "They live for many months and fly all the way to Mexico without breeding at once",
            "它们能活好几个月，不立即繁殖，而是一路飞到墨西哥",
          ],
          [
            ["They live for only a few weeks", "它们只活几周"],
            ["They never leave Canada", "它们从不离开加拿大"],
          ],
          [
            '"This generation does not breed at once. Its members live for up to eight or nine months, long enough to fly all the way to Mexico."',
            "这一代不会立刻繁殖，它们能活八九个月，足以一路飞到墨西哥。",
          ],
        ],
        [
          ["What remains unexplained about the migration?", "这种迁徙中还有什么没有得到解释？"],
          ["How the knowledge of a destination none of them has seen is passed on", "它们从未见过的目的地的信息是如何代代相传的"],
          [
            ["How the butterflies use the sun", "蝴蝶如何利用太阳"],
            ["Where the butterflies spend the winter", "蝴蝶在哪里过冬"],
          ],
          [
            '"No one completely understands how the knowledge of a destination that none of them has seen is passed on from generation to generation."',
            "没有人完全明白，那个它们谁也没见过的目的地的信息，是如何一代代传下去的。",
          ],
        ],
        [
          ["What is the writer's point in the last paragraph?", "作者在最后一段的观点是什么？"],
          ["The migration depends on suitable places across a whole continent", "这种迁徙依赖于整个大陆上适宜的地方"],
          [
            ["Monarch butterflies will certainly disappear", "帝王蝶一定会消失"],
            ["Only the forests in Mexico matter", "只有墨西哥的森林才重要"],
          ],
          [
            '"The migration exists only because forests, fields and gardens thousands of kilometers apart remain suitable, generation after generation."',
            "这种迁徙之所以存在，只是因为相隔数千公里的森林、田野和花园一代又一代地保持着适宜的条件。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-book-that-warned-of-a-silent-spring",
      title: ["The Book That Warned of a Silent Spring", "预言寂静春天的书"],
      body: `Rachel Carson's book Silent Spring begins not with data but with a fable. It describes a town in the heart of America where all living things once seemed to live in harmony with their surroundings, until a strange blight crept over the area. The birds disappeared, their songs no longer heard in the mornings; the fish in the streams died; the farm animals sickened. The spring was silent. Carson then explained that no such town existed, but that every one of these disasters had actually happened somewhere, and that the cause was not some strange force but something people had done to themselves.

Carson, born in 1907, was a marine biologist who had worked for the United States Fish and Wildlife Service and had become famous for her books about the sea, written with both scientific accuracy and great beauty. Toward the end of the decade after 1950, she had become very worried about the spreading use of synthetic pesticides, especially DDT. During the Second World War, DDT had been used with great success to control the insects that spread malaria and typhus, and after the war it was sprayed in enormous quantities over farms, forests and towns. It was cheap, it stayed active for a long time and it killed a wide range of insects, and to many people it seemed almost too good to be true.

Carson spent four years collecting evidence, corresponding with scientists and reading research. Her book, published in 1962, argued that these chemicals did not stay where they were sprayed. They persisted in soil and water and built up in the bodies of animals. Small creatures absorbed them, larger animals that ate those creatures accumulated higher concentrations, and the animals at the top of the food chain, including birds of prey, received the highest doses of all. She described cases in which spraying to kill one insect had killed birds, fish and other animals in large numbers. She also warned that insects would develop resistance, so that the chemicals would have less effect over time.

The book was an instant success, and it brought a furious response from parts of the chemical industry. Carson was attacked as hysterical, as an enemy of progress and as someone who wanted to return the world to the age of disease. Some critics raised doubts about her qualifications because she was a woman and did not work at a university. She defended herself in a calm way. She had not argued, she explained, that chemical pesticides must never be used, but that they should be used with care and with knowledge of their effects. During this period she was very ill with cancer, which she kept private, and she died in 1964, less than two years after the book appeared.

What she had warned about was largely confirmed. A committee set up by President John F. Kennedy to examine the issue supported many of her conclusions. Later research showed that DDT made the outer covering of the eggs of some birds, including the bald eagle and the peregrine falcon, so thin that they broke during incubation, and the populations of these birds had fallen dramatically. In 1972, the United States banned the general use of DDT in agriculture, and the eagle, the national symbol, slowly recovered. Many other countries introduced similar restrictions.

The story has continued to be a subject of debate. Some critics have argued that restrictions on DDT made it harder to fight malaria in poor countries. Others reply that DDT was never completely banned for that purpose, and that heavy agricultural use had itself caused mosquitoes to become resistant. The debate shows how difficult it can be to weigh the benefits of a technology against its hidden costs.

Silent Spring is often credited with helping to start the modern movement to protect the environment. Its most important lesson is perhaps less about any single chemical than about a way of thinking: that human actions in nature have consequences that travel far beyond their intended targets, and that those consequences deserve to be studied before, not after, the damage is done.`,
      grammar: ["absolute-phrases"],
      names: [
        "Rachel",
        "Carson",
        "Carson's",
        "Silent",
        "Spring",
        "America",
        "Fish",
        "Wildlife",
        "Service",
        "DDT",
        "Second",
        "World",
        "War",
        "President",
        "John",
        "F",
        "Kennedy",
      ],
      glossed: [
        "fable",
        "harmony",
        "blight",
        "crept",
        "sickened",
        "marine",
        "biologist",
        "synthetic",
        "malaria",
        "typhus",
        "sprayed",
        "spraying",
        "corresponding",
        "persisted",
        "accumulated",
        "concentrations",
        "prey",
        "doses",
        "resistance",
        "resistant",
        "hysterical",
        "incubation",
        "bald",
        "peregrine",
        "falcon",
        "mosquitoes",
        "credited",
      ],
      questions: [
        [
          ["Why does Silent Spring begin with a fable?", "《寂静的春天》为什么以一则寓言开头？"],
          [
            "To make readers imagine the combined effect of disasters that had really happened in different places",
            "让读者想象那些真实发生在不同地方的灾难合在一起会是什么样子",
          ],
          [
            ["Because Carson had no scientific evidence", "因为卡森没有科学证据"],
            ["To describe a real town that had been destroyed", "描述一个真实被毁的小镇"],
          ],
          [
            '"No such town existed, but... every one of these disasters had actually happened somewhere."',
            "这样的小镇并不存在，但其中的每一种灾难都确实在某个地方发生过。",
          ],
        ],
        [
          [
            "According to Carson, why did animals at the top of the food chain receive the highest doses?",
            "按照卡森的说法，为什么食物链顶端的动物受到的剂量最高？",
          ],
          [
            "The chemicals built up as larger animals ate smaller ones that had absorbed them",
            "大动物吃掉吸收了这些化学品的小动物，化学品就在体内不断积累",
          ],
          [
            ["They were sprayed directly from planes", "它们直接被飞机喷洒"],
            ["They drank more water than other animals", "它们比其他动物喝更多的水"],
          ],
          [
            '"Small creatures absorbed them, larger animals that ate those creatures accumulated higher concentrations, and the animals at the top of the food chain... received the highest doses of all."',
            "小生物吸收了它们，吃这些小生物的大动物体内积累了更高的浓度，而食物链顶端的动物受到的剂量最高。",
          ],
        ],
        [
          ["How did Carson respond to the claim that she was an enemy of progress?", "卡森如何回应说她是进步之敌的指责？"],
          ["She said she wanted pesticides used with care, not never used", "她说她希望人们谨慎使用农药，而不是永远不用"],
          [
            ["She admitted that all chemicals should be banned", "她承认所有化学品都应该被禁止"],
            ["She refused to answer her critics", "她拒绝回应批评者"],
          ],
          [
            'She "had not argued... that chemical pesticides must never be used, but that they should be used with care and with knowledge of their effects."',
            "她并没有主张永远不能使用化学农药，而是主张应当谨慎地、在了解其影响的情况下使用。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-toad-that-conquered-a-continent",
      title: ["The Toad That Conquered a Continent", "征服一个大陆的蟾蜍"],
      body: `In June 1935, a small group of about a hundred cane toads arrived in Queensland, in north-eastern Australia, from a research station in Hawaii. The toads, native to Central and South America, had been brought in to solve a problem. Two kinds of beetle were damaging the sugar cane crop, on which much of the economy of the region depended, and the toads, which eat almost any insect they can catch, were expected to control them. The animals were bred in captivity, and within a few months more than three thousand young toads had been released into the cane fields.

The plan failed almost at once. The beetles spent much of their lives high on the cane stalks or under the ground, where the toads could not reach them, and the toads showed little interest in pursuing them. Instead, they ate whatever else was available. They also bred with astonishing speed, a single female producing many thousands of eggs at a time. Some scientists had warned against the release from the beginning, but those in charge did not listen to them.

Over the following decades, the toads spread across northern Australia, moving west and south at an increasing pace. In the early years, they advanced at around ten kilometres a year; by the early twenty-first century, the front of the invasion was moving at more than fifty kilometres a year. Researchers studying the toads at the front discovered why. The toads there had longer legs and were more likely to travel in straight lines than toads in older populations. Because the fastest toads reached new territory first and bred with one another, each generation at the front was, on average, faster than the last. The invasion was increasing its own speed through a kind of evolution in action. By 2009, the toads had crossed into Western Australia, and they now occupy well over a million square kilometres.

The toads have caused serious harm to wildlife. They carry a strong poison in glands on their shoulders, and Australian animals, having evolved without toads, have no defence against it. Predators that try to eat them, including goannas, freshwater crocodiles, some snakes and a small marsupial called the northern quoll, often die within minutes. In some areas, populations of these predators fell by more than ninety percent soon after the toads arrived.

Attempts to stop the spread have had limited success. Volunteers have collected and humanely killed hundreds of thousands of toads, and fences and traps have been tried, but none of these methods has stopped the advance. Researchers have therefore turned to a different strategy: teaching predators to avoid toads. In a technique called taste aversion, small or young toads, or pieces of toad meat containing a harmless chemical that causes nausea, are left in places where quolls or goannas will find them before the main invasion arrives. An animal that eats one feels sick but survives, and learns to leave toads alone. Field trials have shown that quolls taught in this way survive much better than others.

There have also been signs of natural adaptation. In some areas where toads have been present for a long time, the populations of certain snakes have recovered, and some appear to have evolved to avoid toads or to tolerate their poison better. Some birds, such as kites, have learned to turn the toads over and eat only the parts that contain no poison.

The cane toad has become a standard example, taught in schools around the world, of the risks of introducing a species to a new environment. Its story shows how a decision made quickly, with good intentions and too little evidence, can produce consequences that last for generations and that no one can simply undo.`,
      grammar: ["absolute-phrases"],
      names: ["June", "Queensland", "Australia", "Hawaii", "Central", "South", "America", "Western", "Australian"],
      glossed: [
        "cane",
        "toads",
        "toad",
        "beetle",
        "beetles",
        "stalks",
        "bred",
        "captivity",
        "overruled",
        "invasion",
        "glands",
        "goannas",
        "marsupial",
        "quoll",
        "quolls",
        "humanely",
        "aversion",
        "nausea",
        "kites",
        "tolerate",
        "north-eastern",
      ],
      questions: [
        [
          ["Why did the toads fail to control the beetles?", "为什么蟾蜍没能控制住甲虫？"],
          [
            "The beetles lived where the toads could not reach them, and the toads ate other things",
            "甲虫生活在蟾蜍够不着的地方，而蟾蜍去吃别的东西了",
          ],
          [
            ["The toads died soon after they were released", "蟾蜍被放出后很快就死了"],
            ["The beetles were poisonous to the toads", "甲虫对蟾蜍有毒"],
          ],
          [
            'The beetles lived "high on the cane stalks or under the ground, where the toads could not reach them", and the toads "ate whatever else was available."',
            "甲虫生活在甘蔗茎的高处或地下，蟾蜍够不着它们，于是蟾蜍吃起了其他能找到的东西。",
          ],
        ],
        [
          ["Why did the invasion speed up over time?", "为什么入侵速度随时间加快？"],
          [
            "The fastest toads reached new land first and bred together, so each generation at the front was faster",
            "跑得最快的蟾蜍最先到达新地方并相互繁殖，所以前线的每一代都更快",
          ],
          [
            ["People carried the toads in trucks", "人们用卡车运送蟾蜍"],
            ["The weather in Australia became warmer", "澳大利亚的天气变暖了"],
          ],
          [
            '"Because the fastest toads reached new territory first and bred with one another, each generation at the front was, on average, faster than the last."',
            "因为跑得最快的蟾蜍最先到达新地方并彼此繁殖，所以前线的每一代平均都比上一代快。",
          ],
        ],
        [
          ["What is the idea behind taste aversion?", "“条件性味觉厌恶”背后的思路是什么？"],
          [
            "Predators that feel sick after eating a harmless toad bait learn to avoid toads",
            "捕食者吃了无害的蟾蜍诱饵后感到恶心，就学会了避开蟾蜍",
          ],
          [
            ["Toads are made less poisonous by a chemical", "用化学品让蟾蜍的毒性变小"],
            ["Predators are moved to places without toads", "把捕食者转移到没有蟾蜍的地方"],
          ],
          [
            '"An animal that eats one feels sick but survives, and learns to leave toads alone."',
            "吃了诱饵的动物会感到恶心但能活下来，从而学会不去碰蟾蜍。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-mountain-that-lost-its-top",
      title: ["The Mountain That Lost Its Top", "失去山顶的山"],
      body: `For two months in the spring of 1980, Mount St. Helens, a volcano in the Cascade Range of Washington State, gave signs of danger. Small earthquakes shook it hundreds of times a day, steam burst from its summit, and its northern side began to swell out, growing by as much as one and a half meters a day as molten rock pushed up from below. Scientists from the United States Geological Survey watched it with great care, and the authorities closed the area around the mountain to the public. On the morning of 18 May, an earthquake caused the swollen north side to collapse in the largest landslide ever recorded.

The landslide released the pressure inside the mountain, much as removing the cap from a shaken bottle releases what is inside. A blast of hot gas, rock and ash swept out to the side and north at enormous speed, knocking flat about six hundred square kilometers of forest, the trees lying in neat rows, their tops toward the north. A column of ash rose more than twenty kilometers into the air, and ash fell across eleven states. The mountain lost about four hundred meters of its height. Fifty-seven people were killed, including the volcanologist David Johnston, who was watching the mountain from a ridge ten kilometers away. The death toll would almost certainly have been far higher if the area had not been closed.

To many observers, the area to the north looked completely dead, a gray landscape of ash and broken trees. Ecologists who arrived in the following weeks discovered that this was not true. Life had survived in many small places. Gophers and other small animals that had been underground during the blast emerged and began digging, bringing fertile soil up through the ash. Some plants survived beneath patches of late snow that had protected them from the heat. Fish survived in lakes that were still covered with ice. Many of the first new plants grew from these surviving pockets, rather than from seeds blown in from outside.

One of the most important early arrivals was a small plant called the prairie lupine. Lupines can grow in very poor soil because bacteria living in their roots take nitrogen from the air and turn it into a form that plants can use. When the lupines died, they enriched the soil, making it possible for other plants to grow. Elk, large deer that travel over great distances, carried seeds on their coats and in their droppings and helped to spread plants across the landscape. Researchers found that the return of life did not follow a single fixed order, as some textbooks had suggested, but depended a great deal on chance: which organisms happened to survive in which places, and which arrived first.

The eruption also allowed a large natural experiment in how to manage damaged land. Part of the blast zone was protected as a national monument in 1982 and left to recover by itself. In nearby areas owned by timber companies, the fallen trees were removed and new trees were planted in rows. The planted forests grew faster as a source of timber, but the protected area developed a much greater variety of plants and animals, including species that depend on open land and on dead wood. Comparing the two has given scientists valuable evidence about the benefits and costs of letting nature take its own course.

Mount St. Helens has been studied in more detail than almost any other volcano, and the lessons learned there have influenced how scientists monitor volcanoes around the world. It showed that a volcano can explode to the side rather than only upward, and that the warning signs of an eruption can be read, though never with complete confidence.

More than four decades later, much of the area around the mountain is green again, a mixture of young forest, meadows and lakes. The landscape is not what it was before 1980, and it will not be for centuries. But the way it has recovered, beginning from small surviving places rather than from nothing, has changed how ecologists think about damage and renewal.`,
      grammar: ["absolute-phrases"],
      names: ["Mount", "St", "Helens", "Cascade", "Range", "Washington", "State", "Geological", "Survey", "May", "David", "Johnston"],
      glossed: [
        "eruption",
        "molten",
        "swell",
        "swollen",
        "blast",
        "ash",
        "volcanologist",
        "ridge",
        "toll",
        "ecologists",
        "gophers",
        "fertile",
        "patches",
        "prairie",
        "lupine",
        "lupines",
        "enriched",
        "elk",
        "droppings",
        "organisms",
        "timber",
        "monitor",
        "meadows",
        "renewal",
      ],
      questions: [
        [
          ["What would probably have happened if the area had not been closed?", "如果这一地区没有被封闭，可能会发生什么？"],
          ["Far more people would have been killed", "会有多得多的人遇难"],
          [
            ["The eruption would not have happened", "火山就不会爆发"],
            ["The landslide would have been smaller", "滑坡会小一些"],
          ],
          [
            '"The death toll would almost certainly have been far higher if the area had not been closed."',
            "如果该地区没有被封闭，死亡人数几乎肯定会高得多。",
          ],
        ],
        [
          ["What did ecologists discover about the area that looked completely dead?", "生态学家对那片看上去完全死寂的地区有什么发现？"],
          [
            "Life had survived in many small places, and much regrowth came from them",
            "生命在许多小地方幸存了下来，许多新生命就是从那里长出来的",
          ],
          [
            ["Nothing had survived, so all life came from outside", "什么都没有幸存，所以所有生命都来自外面"],
            ["The ash had made the soil richer than before", "火山灰让土壤比以前更肥沃"],
          ],
          [
            '"Life had survived in many small places", and "many of the first new plants grew from these surviving pockets, rather than from seeds blown in from outside."',
            "生命在许多小地方幸存了下来，许多最早的新植物就是从这些幸存的角落里长出来的，而不是来自从外面吹来的种子。",
          ],
        ],
        [
          ["What does the comparison between the protected area and the timber land show?", "保护区和林场土地的对比说明了什么？"],
          [
            "Planted forests grew faster for timber, but the protected area became more varied",
            "人工林作为木材生长得更快，但保护区的物种更加多样",
          ],
          [
            ["The protected area recovered more slowly in every way", "保护区在各方面都恢复得更慢"],
            ["Planting trees always produces more species", "种树总会带来更多的物种"],
          ],
          [
            '"The planted forests grew faster as a source of timber, but the protected area developed a much greater variety of plants and animals."',
            "人工林作为木材来源长得更快，但保护区发展出了种类多得多的植物和动物。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-a-line-that-keeps-rising",
      title: ["A Line That Keeps Rising", "一条不断上升的线"],
      body: `In March 1958, a young American chemist called Charles David Keeling began measuring the amount of carbon dioxide in the air at an observatory near the summit of Mauna Loa, a volcano on the island of Hawaii. The site had been chosen carefully. At more than three thousand meters above the Pacific Ocean, far from cities, factories and forests, the air there was thought to represent the atmosphere of the whole Northern Hemisphere, rather than the local conditions of a particular place.

Keeling was devoted to precision to an unusual degree. Earlier attempts to measure carbon dioxide had produced results that varied so much from place to place and from one method to another that many scientists had doubts about whether a reliable global average could be found at all. Keeling designed his own instruments and insisted on calibrating them again and again against reference gases of known composition. His colleagues sometimes found his standards excessive, but they were the foundation of everything that followed.

Within a few years, his results revealed two patterns. The first was a regular rhythm that repeated every year. Carbon dioxide reached its highest level each May and its lowest each September or October. Keeling realized that he was seeing the planet breathe. In spring and summer, when the vast forests of the Northern Hemisphere are in leaf, plants absorb carbon dioxide from the air as they grow; in autumn and winter, as leaves fall and decay, the gas is released again. Because there is far more land, and therefore far more vegetation, in the Northern Hemisphere than in the Southern, the northern seasons dominate the global pattern.

The second pattern was more worrying. Beneath the rise and fall of each year, the average level was climbing steadily, year after year. In 1958, the concentration was about 315 parts per million, meaning that out of every million molecules of air, about 315 were carbon dioxide. By 2013, it had passed 400 parts per million, and it has continued to rise since. Studies of air bubbles trapped in ancient ice from Antarctica show that the level never rose above about 300 parts per million in the eight hundred thousand years before the industrial age. The cause of the rise has been confirmed by several independent lines of evidence, including the chemical signature of the carbon in the air, which matches carbon from coal, oil and gas: it comes mainly from human activity.

The graph of these results, a zigzag line climbing steadily upward, has become known as the Keeling Curve. It is one of the most important records in modern science, and one of the most often copied. Its power lies in part in how simple it is. Most evidence about climate change requires careful interpretation, but the Keeling Curve shows in a direct way, from the air itself, how human activity is changing the composition of the atmosphere.

The record nearly came to an end several times. Keeling had to struggle again and again for funding, and at various points government agencies considered stopping the work because they seemed to be telling the same story year after year. Keeling argued that the value of such a record depends precisely on its continuity: a long series of careful results without any break can reveal changes that no single study could detect. After his death in 2005, his son Ralph Keeling, also a scientist, took over the work.

The story of the Keeling Curve offers a lesson about how science works. Some of the most important discoveries come not from dramatic experiments but from patient observation, repeated with great care over many decades, by people ready to measure the same thing again and again. Without that patience, one of the clearest signals of how our planet is changing might never have been seen.`,
      grammar: ["absolute-phrases"],
      names: [
        "March",
        "Charles",
        "David",
        "Keeling",
        "Mauna",
        "Loa",
        "Hawaii",
        "Pacific",
        "Ocean",
        "Northern",
        "Hemisphere",
        "Southern",
        "May",
        "September",
        "October",
        "Antarctica",
        "Keeling's",
        "Curve",
        "Ralph",
      ],
      glossed: [
        "curve",
        "dioxide",
        "observatory",
        "precision",
        "calibrating",
        "composition",
        "excessive",
        "decay",
        "concentration",
        "molecules",
        "bubbles",
        "signature",
        "zigzag",
        "funding",
        "continuity",
        "vegetation",
      ],
      questions: [
        [
          ["Why was the summit of Mauna Loa chosen for the measurements?", "为什么选择冒纳罗亚山顶进行测量？"],
          [
            "Its air was far from local sources and could represent the atmosphere of a whole hemisphere",
            "那里的空气远离本地污染源，能代表整个半球的大气",
          ],
          [
            ["It had the highest carbon dioxide in the world", "那里的二氧化碳含量是世界上最高的"],
            ["Keeling lived next to the volcano", "基林就住在火山旁边"],
          ],
          [
            '"Far from cities, factories and forests, the air there was thought to represent the atmosphere of the whole Northern Hemisphere, rather than the local conditions of a particular place."',
            "那里远离城市、工厂和森林，人们认为那里的空气能代表整个北半球的大气，而不是某个特定地方的局部情况。",
          ],
        ],
        [
          ["What explains the rise and fall each year of carbon dioxide?", "什么能解释二氧化碳每年的升降？"],
          [
            "Northern plants absorb it as they grow in summer and release it as leaves decay",
            "北半球的植物夏天生长时吸收它，叶子腐烂时又把它释放出来",
          ],
          [
            ["Factories close every summer", "工厂每年夏天关门"],
            ["The volcano erupts once a year", "火山每年爆发一次"],
          ],
          [
            '"In spring and summer... plants absorb carbon dioxide from the air as they grow; in autumn and winter, as leaves fall and decay, the gas is released again."',
            "春夏时节，植物在生长中从空气里吸收二氧化碳；秋冬时节，树叶落下腐烂，这种气体又被释放出来。",
          ],
        ],
        [
          ["What lesson about science does the writer draw in the last paragraph?", "作者在最后一段得出了什么关于科学的教训？"],
          [
            "Important discoveries can come from patient, careful observation repeated over many years",
            "重要的发现可以来自多年反复进行的耐心而细致的观察",
          ],
          [
            ["Only dramatic experiments lead to discoveries", "只有惊人的实验才能带来发现"],
            ["Measurements should be stopped once they repeat", "一旦测量结果重复就应该停止"],
          ],
          [
            '"Some of the most important discoveries come not from dramatic experiments but from patient observation, repeated with great care over many decades."',
            "一些最重要的发现不是来自惊人的实验，而是来自几十年如一日、极其细致的耐心观察。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-river-that-was-declared-dead",
      title: ["The River That Was Declared Dead", "被宣告死亡的河"],
      body: `In the hot summer of 1858, the River Thames in London smelled so terrible that the period became known as the Great Stink. For decades, the waste of a rapidly growing city had flowed straight into the river through old sewers and drains, and the heat that summer made the smell unbearable. Members of Parliament, whose new building stood beside the river, hung curtains soaked in chemicals over the windows and considered moving elsewhere. Within weeks, Parliament had approved a plan that had been discussed for years without action.

The plan was the work of the engineer Joseph Bazalgette. Over the following years, his workers built more than two thousand kilometres of new sewers, including large tunnels running beside the river, which collected the waste and carried it east, to be released into the Thames far down the river from the city. To house some of these tunnels, broad new embankments were built along the river, with roads and gardens on top. Bazalgette made his main sewers larger than his calculations required on purpose, since he believed that the city would continue to grow. His foresight is one reason why much of his system is still in use today, more than a century and a half later.

The new sewers largely ended the waves of cholera that had killed many thousands of Londoners, but they did not clean the river itself. They simply moved the problem further down the river, where the waste was released without treatment. As London continued to expand in the twentieth century, the river suffered again. The bombing of the Second World War damaged sewers and treatment works, and the growth of industry added chemicals and heat. Bacteria breaking down the huge volume of waste used up the oxygen in the water, and without oxygen fish could not survive. In 1957, scientists from the Natural History Museum carried out a survey of the river through central London and found almost no fish at all. The Thames was declared biologically dead.

The return of life that followed was gradual and owed much to investment that the public rarely saw. Treatment works were built again and made larger so that waste was cleaned before it entered the river, and laws were made stricter to control what industry could release. Within twenty years, fish had begun to return, a salmon caught in 1974 attracting great public attention, and by the end of the century more than a hundred species of fish had been recorded in the tidal Thames. In recent years, a survey by the Zoological Society of London has counted hundreds of seals living in the estuary, and porpoises and even a whale now and then have been seen in the river.

The story is not one of complete success. London's population has grown far beyond anything Bazalgette imagined, and when heavy rain falls, the old system, which carries rain and waste in the same pipes, overflows. To prevent flooding in the streets, the extra water is released into the Thames, huge quantities of untreated waste entering the river in a typical year. To solve this, a new tunnel, the Thames Tideway Tunnel, about twenty-five kilometres long and running deep beneath the river, has been built to catch the overflow and carry it to a treatment works. It is in effect a modern extension of Bazalgette's idea, built on a size he would have recognised.

The history of the Thames shows that damage to the environment is not always permanent. A river that was once an open drain for waste, then pronounced dead, now supports a rich variety of life. But it also shows that recovery requires decades of investment, laws that work and constant maintenance, and that each solution creates conditions to which the next generation must respond.`,
      grammar: ["absolute-phrases"],
      names: [
        "River",
        "Thames",
        "London",
        "Great",
        "Stink",
        "Parliament",
        "Joseph",
        "Bazalgette",
        "Bazalgette's",
        "Londoners",
        "Second",
        "World",
        "War",
        "Natural",
        "History",
        "Museum",
        "Zoological",
        "Society",
        "London's",
        "Tideway",
        "Tunnel",
      ],
      glossed: [
        "recovery",
        "salmon",
        "sewers",
        "drains",
        "unbearable",
        "soaked",
        "embankments",
        "foresight",
        "cholera",
        "biologically",
        "tidal",
        "seals",
        "estuary",
        "porpoises",
        "overflows",
        "overflow",
        "untreated",
        "maintenance",
      ],
      questions: [
        [
          ["What finally made Parliament approve the new sewer plan?", "最终是什么让议会批准了新的下水道计划？"],
          ["The terrible smell of the river in the hot summer of 1858", "1858 年炎热夏天河流散发的可怕气味"],
          [
            ["A report from the Natural History Museum", "自然历史博物馆的一份报告"],
            ["The bombing of the Second World War", "第二次世界大战中的轰炸"],
          ],
          [
            'The river "smelled so terrible that the period became known as the Great Stink", and "within weeks, Parliament had approved a plan that had been discussed for years without action."',
            "那时河水臭得可怕，这段时期被称为“大恶臭”；几周之内，议会就批准了一个讨论多年却一直没有行动的计划。",
          ],
        ],
        [
          ["Why did Bazalgette make his sewers larger than his calculations required?", "巴扎尔杰特为什么把下水道修得比计算所需的更大？"],
          ["He expected the city to keep growing", "他预计城市会继续发展"],
          [
            ["He made a mistake in his calculations", "他的计算出了错"],
            ["Parliament ordered him to do so", "议会命令他这样做"],
          ],
          [
            'Bazalgette "made his main sewers larger than his calculations required on purpose, since he believed that the city would continue to grow."',
            "他有意把主下水道修得比计算所需的更大，因为他认为城市会继续发展。",
          ],
        ],
        [
          ["What is the main point of the last paragraph?", "最后一段的主要观点是什么？"],
          [
            "Damage can be reversed, but recovery needs long investment, laws and maintenance",
            "破坏是可以逆转的，但恢复需要长期投资、法律和维护",
          ],
          [
            ["The Thames is now completely clean", "泰晤士河现在已经完全干净了"],
            ["Environmental damage can never be repaired", "环境破坏永远无法修复"],
          ],
          [
            '"Damage to the environment is not always permanent", but "recovery requires decades of investment, laws that work and constant maintenance."',
            "环境破坏并不总是永久的，但恢复需要几十年的投资、有效的法律和持续的维护。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-network-under-the-forest",
      title: ["The Network Under the Forest", "森林下面的网络"],
      body: `Beneath the floor of almost any forest lies a vast tangle of fine threads, too thin to see one by one, connecting the roots of trees and plants. These threads belong to fungi, organisms that are neither plants nor animals and that include the familiar mushrooms, which are only the visible fruit of a much larger hidden body. Many of these fungi form partnerships with plants, called mycorrhizas, from the Greek words for fungus and root. The fungal threads wrap around or even enter the roots of a plant and spread far out into the soil, where they are much better than roots at collecting water and minerals such as phosphorus. In exchange, the plant supplies the fungus with sugars produced by photosynthesis.

The partnership is ancient and extremely common. Fossils suggest that it existed more than four hundred million years ago, when plants first moved onto land, and that it may have helped them to make that move. Today, around ninety percent of plant species are thought to form such relationships, and many trees cannot grow well without them.

In 1997, the forest ecologist Suzanne Simard, working in British Columbia in Canada, published a study in the journal Nature that attracted wide attention. Using carbon atoms that could be followed, she reported that carbon moved from paper birch trees to Douglas fir trees, apparently through the fungal threads that connected them, and that the direction of the flow changed with the seasons. The journal described the network on its cover as the wood-wide web, and the phrase became famous. Over the following years, Simard and others suggested that the largest, oldest trees in a forest, which she called mother trees, might act as centers of the network, supporting young trees growing in their shade, and even sending resources preferentially to their own offspring.

These ideas spread quickly beyond science, appearing in popular books, documentaries and films. Many people found the image of a cooperative forest, with trees caring for one another through underground connections, very appealing. It offered a picture of nature based not on competition but on community.

In recent years, however, a number of researchers have argued that the popular story has gone far beyond the evidence. In 2023, Justine Karst, Jason Hoeksema and Melanie Jones published a review of the field in which they examined the main claims. They concluded that, while fungal networks certainly exist, it has been demonstrated only rarely that the same fungus connects different trees in the field, and that the evidence that significant resources move through these networks, as opposed to other routes in the soil, is weak and disputed. They found even less support for the idea that mother trees help their own offspring on purpose. They also observed that positive results tended to be cited much more often than negative ones, so that the scientific literature gave a more confident impression than the data justified.

Simard and those who agree with her have defended their work, arguing that the critics have been too strict and that many results point in the same direction. The argument is in part about what counts as enough evidence in a field where experiments are extremely difficult: networks of fungi are invisible, spread through soil that cannot be disturbed without changing it, and vary a great deal from one forest to another.

What is not disputed is that mycorrhizal fungi are essential to the health of forests and that the life of the soil is far richer and more complicated than people once imagined. The debate is a valuable example of science at work. An exciting idea was proposed, caught the attention of the public, and is now being put to stricter tests. Whatever the final answer, the forest floor has become one of the most interesting places in ecology.`,
      grammar: ["absolute-phrases"],
      names: [
        "Greek",
        "Suzanne",
        "Simard",
        "British",
        "Columbia",
        "Canada",
        "Nature",
        "Douglas",
        "Justine",
        "Karst",
        "Jason",
        "Hoeksema",
        "Melanie",
        "Jones",
      ],
      glossed: [
        "web",
        "tangle",
        "fungi",
        "fungus",
        "fungal",
        "organisms",
        "partnerships",
        "mycorrhizas",
        "mycorrhizal",
        "phosphorus",
        "photosynthesis",
        "fossils",
        "ecologist",
        "birch",
        "fir",
        "wood-wide",
        "preferentially",
        "offspring",
        "documentaries",
        "cooperative",
        "rigorously",
      ],
      questions: [
        [
          ["What does each partner gain from the mycorrhizal partnership?", "在菌根共生关系中，双方各得到什么？"],
          ["The plant gets water and minerals; the fungus gets sugars", "植物得到水分和矿物质，真菌得到糖分"],
          [
            ["The plant gets sugars; the fungus gets sunlight", "植物得到糖分，真菌得到阳光"],
            ["Both partners compete for the same water", "双方争夺同样的水分"],
          ],
          [
            'The fungal threads are good "at collecting water and minerals such as phosphorus. In exchange, the plant supplies the fungus with sugars."',
            "真菌菌丝擅长收集水分和磷等矿物质；作为交换，植物向真菌提供糖分。",
          ],
        ],
        [
          ["What did the 2023 review conclude about the popular story?", "2023 年的综述对流行的说法得出了什么结论？"],
          [
            "Networks exist, but evidence that they move significant resources or that mother trees help offspring is weak",
            "网络确实存在，但关于它们大量输送资源、或母树帮助后代的证据很薄弱",
          ],
          [
            ["Fungal networks do not exist at all", "真菌网络根本不存在"],
            ["Every claim about mother trees has been proved", "关于母树的每一个说法都已被证明"],
          ],
          [
            '"While fungal networks certainly exist", the evidence that "significant resources move through these networks... is weak and disputed", and there was "even less support for the idea that mother trees help their own offspring on purpose."',
            "真菌网络确实存在，但关于大量资源通过这些网络流动的证据薄弱且有争议，而母树有意帮助自己后代的说法得到的支持就更少了。",
          ],
        ],
        [
          ["How does the writer present the debate in the last paragraph?", "作者在最后一段如何描述这场争论？"],
          ["As a good example of science testing an exciting idea more carefully", "作为科学更严格地检验一个激动人心的想法的好例子"],
          [
            ["As proof that Simard was dishonest", "作为西马德不诚实的证据"],
            ["As a sign that ecology is not a real science", "作为生态学不是真正科学的标志"],
          ],
          [
            '"The debate is a valuable example of science at work. An exciting idea was proposed, caught the attention of the public, and is now being put to stricter tests."',
            "这场争论是科学运作的一个有价值的例子：一个激动人心的想法被提出，抓住了公众的想象力，现在正在接受更严格的检验。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-fish-that-feed-a-forest",
      title: ["The Fish That Feed a Forest", "养育森林的鱼"],
      body: `Along the coast of the North Pacific, from California to Alaska and across to Japan and Russia, the rivers fill each autumn with salmon returning from the sea. Each fish was born in a stream, sometimes hundreds of kilometers inland, and spent its early life in fresh water before swimming down to the ocean. There it grew for several years, feeding on the rich life of the sea, before making its way back, often to the very stream where it hatched, guided in part by its remarkable sense of smell. For most species of Pacific salmon, the journey ends in death: having laid and fertilized their eggs, the adults die within days or weeks, their bodies drifting in the shallows or lying along the banks.

For a long time, these dead fish were regarded simply as the end of the story. Over the past few decades, however, ecologists have shown that they are also the beginning of another one. Almost all of the material in a returning salmon's body was gathered in the ocean. When millions of fish die in a river system, they deliver an enormous quantity of nutrients from the sea to the land, nutrients that would otherwise flow only in the opposite direction, washed downstream by rain and rivers.

Bears play a central part in moving these nutrients beyond the water. In parts of British Columbia and Alaska, a single bear may catch dozens of salmon in a day during the peak of the run. Bears often carry their catch into the forest to eat it in safety, and they frequently eat only the richest parts, such as the brain and the eggs, leaving the rest. The remains are then eaten by birds, insects and other animals, or decay into the soil. Researchers led by Thomas Reimchen of the University of Victoria estimated that bears along some streams carry about half of the salmon they catch into the forest.

How can scientists be sure that the nutrients in a tree came from fish? The answer lies in a chemical signature. Nitrogen exists in two stable forms, one slightly heavier than the other, and nitrogen from the ocean contains a higher proportion of the heavier form than nitrogen from the land. By measuring that proportion in leaves, wood and insects, researchers can estimate how much of an organism's nitrogen came from the sea. Studies in Alaska and British Columbia have found that in some places a quarter or more of the nitrogen in streamside trees comes from salmon, and that trees near salmon streams can grow much faster than similar trees beside streams without salmon.

The effects spread through the whole ecosystem. Insects that feed on dead salmon are eaten by birds, and studies have found that the number and variety of songbirds can be higher near streams with large salmon runs. Even the young salmon of the next generation benefit, feeding on insects and on material from the bodies of the adults that died before them. The forest, in turn, keeps the streams shaded, cool and stable, conditions that young salmon need. In this sense, the forest and the fish depend on one another.

This understanding has important consequences for how salmon are managed. For a long time, fisheries were managed to ensure that enough fish returned to lay eggs and maintain future populations. If salmon also feed bears, birds and forests, then the number that should be allowed to return may need to be higher than fishing quotas have often assumed. Many salmon populations have declined because of dams, fishing, damage to streams and changes in the ocean, and the loss affects not only the fish but everything connected to them.

The story of the salmon forest is a reminder that ecosystems are rarely as separate as they appear on maps. A tree standing on a riverbank in Alaska may owe part of its growth to food that a fish ate in the middle of the Pacific Ocean, years earlier and thousands of kilometers away.`,
      grammar: ["absolute-phrases"],
      names: [
        "North",
        "Pacific",
        "California",
        "Alaska",
        "Japan",
        "Russia",
        "British",
        "Columbia",
        "Thomas",
        "Reimchen",
        "University",
        "Victoria",
        "salmon's",
        "organism's",
      ],
      glossed: [
        "salmon",
        "hatched",
        "fertilized",
        "shallows",
        "ecologists",
        "nutrients",
        "decay",
        "proportion",
        "streamside",
        "ecosystem",
        "ecosystems",
        "songbirds",
        "fisheries",
        "quotas",
        "riverbank",
        "inland",
        "downstream",
        "stable",
        "shaded",
        "fishing",
        "guided",
      ],
      questions: [
        [
          ["Why are dead salmon important to the land?", "为什么死去的鲑鱼对陆地很重要？"],
          ["They carry nutrients gathered in the ocean onto the land", "它们把在海洋中积累的养分带到陆地上"],
          [
            ["They keep bears away from the forest", "它们让熊远离森林"],
            ["They make the rivers cleaner", "它们让河水更干净"],
          ],
          [
            '"They deliver an enormous quantity of nutrients from the sea to the land, nutrients that would otherwise flow only in the opposite direction."',
            "它们把大量养分从海洋带到陆地，而这些养分本来只会朝相反的方向流动。",
          ],
        ],
        [
          ["How can scientists tell that nitrogen in a tree came from the sea?", "科学家怎样判断树里的氮来自海洋？"],
          ["Ocean nitrogen contains a higher proportion of the heavier form", "海洋中的氮含有更高比例的较重形式"],
          [
            ["Ocean nitrogen has a different color", "海洋中的氮颜色不同"],
            ["Trees near the sea are always taller", "靠近海的树总是更高"],
          ],
          [
            '"Nitrogen from the ocean contains a higher proportion of the heavier form than nitrogen from the land."',
            "来自海洋的氮比来自陆地的氮含有更高比例的较重形式。",
          ],
        ],
        [
          ["What consequence for fisheries does the writer draw?", "作者得出了什么关于渔业管理的结论？"],
          ["More salmon may need to be allowed to return than fishing quotas have assumed", "可能需要让比捕捞配额所设想的更多的鲑鱼洄游"],
          [
            ["Fishing for salmon should be stopped completely", "应该完全停止捕捞鲑鱼"],
            ["Bears should be removed from salmon rivers", "应该把熊从鲑鱼河流中迁走"],
          ],
          [
            '"If salmon also feed bears, birds and forests, then the number that should be allowed to return may need to be higher than fishing quotas have often assumed."',
            "如果鲑鱼还养育着熊、鸟和森林，那么应当允许洄游的数量可能需要比捕捞配额通常假定的更高。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-bird-that-had-nothing-to-fear",
      title: ["The Bird That Had Nothing to Fear", "无所畏惧的鸟"],
      body: `When Dutch ships began stopping at the island of Mauritius in the Indian Ocean at the end of the sixteenth century, the sailors found a large bird that could not fly. It stood about a meter tall, weighed perhaps ten to eighteen kilograms, and had a large hooked beak, small useless wings and a tuft of curly feathers for a tail. The Dutch gave it several names; the one that survived was dodo. Less than a century later, the bird was gone. The last accepted sighting was in 1662, though some researchers believe it may have survived a few decades longer.

The dodo's ancestors were pigeons that had flown to Mauritius millions of years earlier. With no mammals on the island to hunt them, and plenty of fruit and seeds on the ground, they had no need to fly, and over many generations they grew larger and lost the ability. This is a common pattern on remote islands, where birds that arrive without predators often become flightless. It works well until the predators arrive.

The popular story of the dodo's extinction is that hungry sailors killed and ate them all. Sailors certainly did hunt dodos; the birds had no fear of humans and were easily caught. Yet most researchers now think that hunting was not the main cause. Accounts suggest that the meat was not particularly good to eat, and the human population of the island remained small for decades. A more important factor was probably the animals that humans brought with them. Pigs, monkeys, rats and other introduced species spread across the island. They ate the dodo's eggs, which were laid in nests on the ground, and competed with the birds for food. The forests that the dodo depended on were also cleared for timber and farming. A large bird that laid a single egg at a time could not recover from such pressure.

For centuries after it disappeared, the dodo was not well understood. Most of what was known came from short descriptions by travelers and from paintings, many of which were made in Europe by artists who had probably never seen a living bird. These paintings often showed a fat, clumsy creature, and some scientists have suggested that they were based on birds that had been overfed in captivity, or on stuffed specimens prepared badly. The image of the dodo as stupid and ridiculous, deserving its fate, became so common that the phrase dead as a dodo entered the English language. Modern studies of its bones suggest a more active animal, perhaps leaner than the paintings implied, and with a relatively large brain for a pigeon.

Remarkably little physical evidence survives. There is no complete skeleton of a single individual from the seventeenth century, and the only soft tissue from a dodo is a head and a foot kept at the Oxford University Museum of Natural History. In 2005, scientists found a large collection of dodo bones in a marsh on Mauritius, which has allowed researchers to learn much more about the bird's environment and the conditions in which it lived.

The dodo has become a symbol of human-caused extinction, and its story was one of the first to make people realize that species could disappear because of what humans did. It was not the last. Many other island birds, from New Zealand to Hawaii, have since been lost for similar reasons, with introduced predators playing a major part. Today, conservation programs on Mauritius have saved several other native birds from the edge of extinction, including the Mauritius kestrel, whose population fell to just four known wild birds in 1974.

The lesson of the dodo is not simply that people are careless. It is that animals which evolved in isolation can be extremely vulnerable to change, and that the consequences of bringing new species to an island are often greater than anything done by human hands alone.`,
      grammar: ["absolute-phrases"],
      names: [
        "Dutch",
        "Mauritius",
        "Indian",
        "Ocean",
        "dodo's",
        "Europe",
        "Oxford",
        "University",
        "Museum",
        "Natural",
        "History",
        "bird's",
        "New",
        "Zealand",
        "Hawaii",
      ],
      glossed: [
        "dodo",
        "dodos",
        "sailors",
        "hooked",
        "beak",
        "tuft",
        "curly",
        "feathers",
        "sighting",
        "flightless",
        "nests",
        "rats",
        "clumsy",
        "overfed",
        "captivity",
        "stuffed",
        "specimens",
        "ridiculous",
        "leaner",
        "skeleton",
        "tissue",
        "marsh",
        "conservation",
        "kestrel",
        "isolation",
        "vulnerable",
        "human-caused",
        "kilograms",
        "useless",
        "mammals",
        "cleared",
        "farming",
        "travelers",
        "paintings",
        "fate",
        "remarkably",
      ],
      questions: [
        [
          ["Why had the dodo lost the ability to fly?", "渡渡鸟为什么失去了飞行能力？"],
          ["With no predators and plenty of food on the ground, it did not need to fly", "没有天敌，地上又有充足的食物，它不需要飞"],
          [
            ["Sailors had cut its wings", "水手剪掉了它的翅膀"],
            ["It was too heavy from birth", "它生来就太重了"],
          ],
          [
            '"With no mammals on the island to hunt them, and plenty of fruit and seeds on the ground, they had no need to fly."',
            "岛上没有捕食它们的哺乳动物，地上又有充足的果实和种子，所以它们不需要飞。",
          ],
        ],
        [
          [
            "What do most researchers now think was the main cause of the dodo's extinction?",
            "大多数研究者现在认为渡渡鸟灭绝的主要原因是什么？",
          ],
          [
            "Animals brought by humans that ate its eggs and competed for food, together with the loss of forests",
            "人类带来的动物吃掉它的蛋、与它争夺食物，再加上森林的丧失",
          ],
          [
            ["Sailors eating all the birds", "水手把这些鸟全吃光了"],
            ["A sudden change in the climate", "气候的突然变化"],
          ],
          [
            '"Most researchers now think that hunting was not the main cause." Introduced species "ate the dodo\'s eggs... and competed with the birds for food", and the forests "were also cleared."',
            "大多数研究者现在认为捕猎不是主要原因。引入的物种吃掉渡渡鸟的蛋、与它们争夺食物，森林也被砍伐了。",
          ],
        ],
        [
          ["Why does the writer mention the paintings made in Europe?", "作者为什么提到在欧洲创作的那些画？"],
          ["To explain why the popular image of a fat, stupid bird may be wrong", "解释为什么那种又胖又笨的流行形象可能是错的"],
          [
            ["To show that the dodo was a favorite subject of great artists", "说明渡渡鸟是伟大画家喜爱的题材"],
            ["To prove that dodos lived in Europe", "证明渡渡鸟生活在欧洲"],
          ],
          [
            'Many were made "by artists who had probably never seen a living bird", perhaps based on birds "overfed in captivity", while modern studies "suggest a more active animal."',
            "许多画是由可能从未见过活渡渡鸟的画家画的，也许依据的是圈养中喂得过胖的鸟，而现代研究表明它是一种更活跃的动物。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-animal-that-survives-almost-anything",
      title: ["The Animal That Survives Almost Anything", "几乎什么都能熬过去的动物"],
      body: `In 1773, the German pastor Johann August Ephraim Goeze, looking through a microscope at a drop of water, described a tiny creature that walked slowly on eight short legs. Because of its round body and clumsy way of moving, he called it a little water bear. Today these animals are known as tardigrades, from a Latin word meaning slow walkers. Most are less than a millimeter long, and more than a thousand species have been described. They live almost everywhere: in moss and lichens on walls and trees, in the soil, in lakes and the deep sea, from the tropics to Antarctica.

What has made tardigrades famous is their extraordinary ability to survive conditions that would kill almost any other animal. When the moss they live in dries out, a tardigrade does not die. Instead, it pulls in its legs and head and curls into a small, dry ball called a tun, losing almost all of the water in its body. In this state, its metabolism slows to the point where it can barely be detected. It can remain like this for years, and when water returns, it can recover and walk away within hours.

In the dried state, tardigrades have survived tests that seem almost designed to be impossible. In laboratories, some species have survived being cooled to temperatures close to absolute zero, heated briefly to more than one hundred and fifty degrees, exposed to pressures several times greater than those at the bottom of the deepest ocean, and given doses of radiation hundreds of times higher than would kill a human. In 2007, as part of a European experiment, dried tardigrades were carried into orbit around the earth and exposed to the vacuum of space for ten days. Many survived and were later able to produce healthy young.

Such results have led to some exaggerated claims. Tardigrades are sometimes described as indestructible, but they are not. Most of their abilities depend on being dried out first, and active tardigrades, moving and feeding in water, are much more fragile. They do not live forever, and they cannot survive extreme conditions indefinitely. One study found that active tardigrades are surprisingly sensitive to long periods of moderately high temperatures, suggesting that warming in their habitats could pose a real threat. Their toughness is a strategy for waiting out bad times, not a way of thriving in them.

How do they do it? Researchers have found several mechanisms. As they dry, many tardigrades produce special proteins that seem to form a glass-like solid inside their cells, holding other molecules in place and preventing them from being damaged. Some species also produce a sugar called trehalose, which plays a similar role in other organisms that survive drying. In 2016, Japanese researchers discovered a protein in one species that appears to protect its DNA from radiation, apparently by forming a kind of shield around it. When they added the gene for this protein to human cells grown in a laboratory, those cells became noticeably more resistant to X-rays.

These discoveries have practical interest. Scientists are exploring whether proteins from tardigrades could help to preserve vaccines and medicines without refrigeration, which would make them easier to deliver in places where electricity is unreliable. Others are investigating whether similar methods might one day help to protect crops from drought.

The tardigrade is a reminder that some of the most remarkable living things are also among the smallest and least noticed. If Goeze had not looked closely at a drop of water, these animals might have remained unknown for much longer, and with them a set of solutions to problems that humans are still trying to solve.`,
      grammar: ["absolute-phrases"],
      names: ["German", "Johann", "August", "Ephraim", "Goeze", "Latin", "Antarctica", "European", "Japanese", "DNA", "X-rays"],
      glossed: [
        "pastor",
        "clumsy",
        "tardigrades",
        "tardigrade",
        "moss",
        "lichens",
        "tropics",
        "tun",
        "metabolism",
        "absolute",
        "doses",
        "orbit",
        "exaggerated",
        "indestructible",
        "fragile",
        "toughness",
        "thriving",
        "mechanisms",
        "proteins",
        "protein",
        "trehalose",
        "refrigeration",
        "noticeably",
        "resistant",
        "walkers",
        "curls",
        "slows",
        "cooled",
        "briefly",
        "extreme",
        "indefinitely",
        "surprisingly",
        "moderately",
        "glass-like",
        "molecules",
        "forming",
        "shield",
        "closely",
        "unknown",
      ],
      questions: [
        [
          ["What does a tardigrade do when the moss it lives in dries out?", "当它生活的苔藓变干时，水熊虫会怎么做？"],
          ["It curls into a dry ball and slows its body almost to a stop", "它蜷缩成一个干燥的小球，身体活动几乎停止"],
          [
            ["It swims to a nearby lake", "它游到附近的湖里"],
            ["It dies but leaves eggs behind", "它死去，但留下了卵"],
          ],
          [
            'It "curls into a small, dry ball called a tun, losing almost all of the water in its body. In this state, its metabolism slows to the point where it can barely be detected."',
            "它蜷缩成一个叫做“桶状体”的干燥小球，体内几乎所有的水都失去了，在这种状态下，它的新陈代谢慢到几乎检测不到。",
          ],
        ],
        [
          ["Why does the writer say that tardigrades are not indestructible?", "作者为什么说水熊虫并非不可摧毁？"],
          [
            "Their toughness depends mostly on being dried out, and active tardigrades are fragile",
            "它们的顽强主要依赖于干燥状态，活跃的水熊虫很脆弱",
          ],
          [
            ["They are easily killed by radiation", "它们很容易被辐射杀死"],
            ["They cannot survive in water", "它们无法在水中生存"],
          ],
          [
            '"Most of their abilities depend on being dried out first, and active tardigrades, moving and feeding in water, are much more fragile."',
            "它们的大部分能力取决于先变干，而在水中活动和进食的水熊虫要脆弱得多。",
          ],
        ],
        [
          ["What is the purpose of the sixth paragraph?", "第六段的目的是什么？"],
          ["To show how discoveries about tardigrades might be useful to people", "说明关于水熊虫的发现可能对人类有什么用处"],
          [
            ["To warn that tardigrades are dangerous", "警告水熊虫很危险"],
            ["To describe how tardigrades were first discovered", "描述水熊虫最初是如何被发现的"],
          ],
          [
            '"These discoveries have practical interest": proteins could "help to preserve vaccines and medicines without refrigeration."',
            "这些发现具有实际意义：这些蛋白质可能有助于在不冷藏的情况下保存疫苗和药物。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-nature-the-woman-who-planted-trees",
      title: ["The Woman Who Planted Trees", "种树的女人"],
      body: `In 1977, a biologist named Wangari Maathai and a few women planted seven trees in a park in Nairobi, the capital of Kenya. It was a small beginning for what became one of the largest tree-planting movements in the world. Over the following decades, the Green Belt Movement, which she founded, helped women in rural Kenya to plant more than fifty million trees.

Maathai was born in 1940 in a village in the central highlands of Kenya. As a child, she drew water from a stream near her home, where she watched frog eggs in the clear water under a fig tree that her mother had taught her to respect. She was an outstanding student, and in 1960 she was one of about three hundred young Kenyans chosen to study at universities in the United States. She later studied in Germany and returned to Kenya, where in 1971 she became the first woman in East or Central Africa to earn a doctorate. She went on to lead the department of veterinary anatomy at the University of Nairobi.

Through her work with women's organizations, Maathai heard the same complaints again and again from rural women. Their streams were drying up, their food was less secure, and they had to walk further each day to find firewood for cooking. She saw that these problems were connected. Large areas of forest had been cleared for farms and plantations, and without trees to hold it, the soil was washed away by the rain, filling the streams with mud. Her answer was simple: plant trees. Trees would provide firewood and fruit, protect the soil, and help to restore the flow of water.

The method of the movement was practical. Women collected seeds from local trees, raised seedlings in small nurseries and planted them on their farms, in schools and on public land. They were paid a small amount for each seedling that survived, which gave them both an income and a reason to care for the young trees. In the process, many women gained skills, confidence and a sense that they could change their own circumstances. Maathai came to see tree planting as a way of teaching people to take responsibility for their environment and their communities.

That idea brought her into conflict with the government. In the years after 1980, Kenya was ruled by a single party, and public land was often given away to political supporters. Maathai led campaigns against such decisions, the most famous case being in 1989, when she opposed a plan to build a sixty-storey tower in Uhuru Park, one of the few green spaces in central Nairobi. The plan was eventually abandoned after foreign investors withdrew. She was publicly insulted by politicians, arrested several times and, on one occasion in 1992, beaten unconscious by police during a peaceful protest. She continued nonetheless.

When Kenya held free elections in 2002, Maathai was elected to parliament and became a deputy minister for the environment. In 2004, she became the first African woman to receive the Nobel Peace Prize. In choosing her, the Nobel Committee argued that peace depends on the protection of the environment, because conflicts often arise over scarce resources such as land and water. Some commentators questioned whether environmental work belonged under the heading of peace at all, but the decision helped to spread the idea that the health of the land and the stability of societies are linked.

Maathai died in 2011. She liked to tell a story about a hummingbird that, when a great fire burned through a forest, flew back and forth carrying drops of water in its beak while the larger animals watched and asked what difference it could make. The hummingbird answered that it was doing the best it could. For Maathai, the story expressed what she had always believed: that large problems are solved by many people each doing what is within their reach.`,
      grammar: ["absolute-phrases"],
      names: [
        "Wangari",
        "Maathai",
        "Nairobi",
        "Kenya",
        "Kenyans",
        "Green",
        "Belt",
        "Movement",
        "Germany",
        "East",
        "Central",
        "Africa",
        "African",
        "University",
        "Uhuru",
        "Park",
        "Nobel",
        "Peace",
        "Prize",
        "Committee",
        "women's",
      ],
      glossed: [
        "rural",
        "highlands",
        "fig",
        "doctorate",
        "veterinary",
        "anatomy",
        "firewood",
        "plantations",
        "seedlings",
        "seedling",
        "nurseries",
        "sixty-storey",
        "unconscious",
        "nonetheless",
        "deputy",
        "scarce",
        "commentators",
        "hummingbird",
        "tree-planting",
        "named",
        "founded",
        "cleared",
        "ruled",
        "supporters",
        "spaces",
        "publicly",
        "insulted",
        "protection",
        "questioned",
        "environmental",
        "heading",
        "linked",
        "forth",
      ],
      questions: [
        [
          ["What connection did Maathai see between the problems of rural women?", "马塔伊看到了农村妇女的问题之间有什么联系？"],
          ["Cutting down forests had led to soil loss, muddy streams and a lack of firewood", "砍伐森林导致水土流失、溪流浑浊和柴火短缺"],
          [
            ["All the problems were caused by too much rain", "所有问题都是降雨太多造成的"],
            ["The women had moved to the cities", "妇女们搬到了城里"],
          ],
          [
            '"Large areas of forest had been cleared for farms and plantations, and without trees to hold it, the soil was washed away by the rain, filling the streams with mud."',
            "大片森林被砍伐用来开辟农场和种植园，没有树木固土，土壤被雨水冲走，溪流里满是泥浆。",
          ],
        ],
        [
          ["Why were the women paid for each seedling that survived?", "为什么每存活一棵树苗，妇女们就能得到报酬？"],
          ["It gave them an income and a reason to care for the young trees", "这让她们有了收入，也有了照料小树的理由"],
          [
            ["Because the government required it by law", "因为法律有此规定"],
            ["Because the trees were sold abroad", "因为这些树被卖到了国外"],
          ],
          [
            'Payment "gave them both an income and a reason to care for the young trees."',
            "报酬既给了她们收入，也给了她们照料小树的理由。",
          ],
        ],
        [
          ["What argument did the Nobel Committee make in choosing Maathai?", "诺贝尔委员会选择马塔伊时提出了什么论点？"],
          [
            "Peace depends on protecting the environment, since conflicts arise over scarce resources",
            "和平取决于保护环境，因为冲突常因稀缺资源而起",
          ],
          [
            ["Environmental work has nothing to do with peace", "环境工作与和平毫无关系"],
            ["Only governments can protect the environment", "只有政府能保护环境"],
          ],
          [
            'The Committee "argued that peace depends on the protection of the environment, because conflicts often arise over scarce resources such as land and water."',
            "委员会认为和平取决于保护环境，因为冲突常常因土地和水等稀缺资源而产生。",
          ],
        ],
      ],
    }),
  ],
};
