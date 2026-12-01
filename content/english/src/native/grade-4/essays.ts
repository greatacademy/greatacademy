// Grade 4: the long pieces of the grade. A report of one page (W.4.2, W.4.6), the essay of the grade, of at least 250
// words with an introduction, three sections under headings and a conclusion, written over as many sessions as it
// takes; and a short research project (W.4.7, W.4.8) that answers a question from three sources and lists them.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "./judged-kit.ts";
import { after } from "./prior.ts";

/** PAGE_REPORT are the criteria of the report of one page. */
const PAGE_REPORT = ["g4-page-report-frame", "g4-page-report-sections", "g4-report-facts"];

/** RESEARCH are the criteria of the short research project. */
const RESEARCH = ["g4-research-aspects", "g4-research-source-list", "g3-facts-from-notes"];

/** pageReportBank asks for a report of one page under three given headings. */
const pageReportBank: readonly WritingItem[] = [
  {
    task: "Write a report of one page about volcanoes. Give it an introduction, three sections with the headings How a Volcano Forms, When a Volcano Erupts and Living Near a Volcano, and a conclusion.",
    model:
      "Volcanoes are some of the most powerful things on Earth. A volcano is an opening in the ground where hot melted rock comes out. This report explains how volcanoes form, what happens when they erupt, and how people live near them.\n\nHow a Volcano Forms\nDeep under the ground, it is so hot that some rock melts. This melted rock is called magma. Magma is lighter than the solid rock around it, so it slowly pushes upward. When it finds a crack, it rises to the surface. Each time a volcano erupts, layers of rock and ash pile up, and over many years they build a mountain.\n\nWhen a Volcano Erupts\nWhen magma reaches the surface, it is called lava. Some volcanoes let lava flow out slowly, like thick red rivers. Others explode and throw ash, gas and rocks high into the sky. For example, Mount St. Helens in the United States exploded in 1980 and blew away the whole top of the mountain. Ash from an eruption can cover towns many kilometers away.\n\nLiving Near a Volcano\nEven so, millions of people live near volcanoes. The ash makes the soil very rich, so farmers can grow good crops. Scientists called volcanologists watch volcanoes closely. They measure small earthquakes and gases that can warn that an eruption is coming, so people have time to leave.\n\nIn conclusion, volcanoes form from magma deep underground, and their eruptions can be gentle or terribly strong. People live near them because of the rich soil, and scientists help keep them safe.",
  },
  {
    task: "Write a report of one page about the human heart. Give it an introduction, three sections with the headings The Parts of the Heart, How Blood Travels and Keeping the Heart Healthy, and a conclusion.",
    model:
      "Your heart is about the size of your fist, but it works every second of your life. The heart is a muscle that pumps blood around the body. This report tells about the parts of the heart, how blood travels, and how to keep the heart healthy.\n\nThe Parts of the Heart\nThe heart has four rooms called chambers. The two top chambers are called atria, and the two bottom chambers are called ventricles. Between the chambers are valves, which are like little doors. They open to let blood through and then shut so it cannot flow backward. The steady sound of a heartbeat is the sound of these valves closing.\n\nHow Blood Travels\nBlood moves through tubes called blood vessels. Arteries carry blood away from the heart, and veins carry it back. First, the heart sends blood to the lungs, where it picks up oxygen. Then the blood comes back to the heart, which pumps it out to the rest of the body. A child's heart beats about 70 to 100 times a minute when resting.\n\nKeeping the Heart Healthy\nLike any muscle, the heart grows stronger with exercise. Running, swimming and playing games make the heart work hard in a good way. Eating fruit, vegetables and whole grains also helps. Getting enough sleep gives the heart time to rest.\n\nIn conclusion, the heart is a strong pump with four chambers and valves that keep blood moving the right way. It sends blood to the lungs and the body, and exercise, good food and sleep keep it healthy.",
  },
  {
    task: "Write a report of one page about castles in the Middle Ages. Give it an introduction, three sections with the headings Why Castles Were Built, Parts of a Castle and Life Inside, and a conclusion.",
    model:
      "In the Middle Ages, more than five hundred years ago, castles stood on hills across Europe. A castle was a strong building that was both a home and a fort. This report explains why castles were built, what their parts were, and what life was like inside.\n\nWhy Castles Were Built\nKings and lords built castles to protect their land. From a castle, a lord could guard the farms and villages around it. When enemies came, the people could hide behind its thick walls. A castle also showed everyone how rich and powerful its owner was.\n\nParts of a Castle\nMany castles were surrounded by a moat, which is a deep ditch often filled with water. To get in, people crossed a drawbridge that could be pulled up in an attack. The outer walls had towers where guards kept watch. At the center stood the keep, the strongest tower, where the lord and his family lived.\n\nLife Inside\nA castle was busy and crowded. Cooks made meals in large kitchens, and blacksmiths made tools and armor. The great hall was where everyone ate and where the lord held feasts. Castles were cold and dark inside, because windows were small to keep out arrows. In winter, people hung thick cloths called tapestries on the walls to keep the rooms a little warmer.\n\nIn conclusion, castles were built to protect the land and show power. Moats, drawbridges, walls and keeps kept enemies out, and inside, many people lived and worked together in a cold but busy home.",
  },
  {
    task: "Write a report of one page about the Silk Road. Give it an introduction, three sections with the headings A Long Road, Goods for Trade and Ideas on the Move, and a conclusion.",
    model:
      "Long ago, there was no single road from China to Europe, but traders still made the trip. The Silk Road was the name for a group of trade routes that linked China with lands far to the west. This report tells about the road itself, the goods that were traded, and the ideas that traveled along it.\n\nA Long Road\nThe Silk Road was thousands of kilometers long. It crossed high mountains and wide deserts, such as the Gobi Desert. Few traders went the whole way. Instead, goods passed from one trader to the next at busy market towns. Travelers often rode camels, which can go for days without water, and they moved in large groups called caravans to stay safe from robbers.\n\nGoods for Trade\nThe road got its name from silk, a soft, shiny cloth from China. People in Rome and Persia paid high prices for it. Traders also carried tea, paper and fine pottery west. In return, horses, glass, gold and silver came east to China.\n\nIdeas on the Move\nThe Silk Road carried more than things. Travelers shared their beliefs, stories and inventions. Buddhism spread from India into China along these routes. The ways to make paper moved west, and new foods such as grapes came to China.\n\nIn conclusion, the Silk Road was a long and hard set of routes across mountains and deserts. Traders carried silk, tea and paper one way and horses and gold the other, and along with the goods, ideas spread between faraway peoples.",
  },
  {
    task: "Write a report of one page about the rainforest. Give it an introduction, three sections with the headings Where Rainforests Are, Layers of the Forest and Why Rainforests Matter, and a conclusion.",
    model:
      "A tropical rainforest is a thick, warm forest where it rains almost every day. Rainforests are full of more kinds of plants and animals than any other place on land. This report explains where rainforests are, how the forest is built in layers, and why rainforests matter to the whole world.\n\nWhere Rainforests Are\nTropical rainforests grow near the equator, the imaginary line around the middle of the Earth. There it is hot all year long. The largest rainforest is the Amazon in South America. Others grow in Central Africa and Southeast Asia. Some rainforests get more than two meters of rain each year.\n\nLayers of the Forest\nA rainforest has layers, like the floors of a building. The tallest trees poke out at the top in the emergent layer, where eagles fly. Below them is the canopy, a thick roof of leaves where monkeys and parrots live. Under the canopy is the understory, a shady place with young trees and frogs. At the bottom, the forest floor is dark and damp, and fallen leaves rot quickly there.\n\nWhy Rainforests Matter\nRainforests help the whole planet. Their trees take in carbon dioxide and give off oxygen. Many medicines first came from rainforest plants. But people are cutting down rainforests for wood and farmland, and many animals are losing their homes.\n\nIn conclusion, rainforests grow near the equator, where it is hot and wet. They have four layers full of life, and they help the planet, so it is important to protect them.",
  },
  {
    task: "Write a report of one page about honeybees. Give it an introduction, three sections with the headings Life in the Hive, Making Honey and Why We Need Bees, and a conclusion.",
    model:
      "Honeybees are small insects, but they do very big jobs. They live together in large groups and make the honey that people eat. This report tells about life in the hive, how bees make honey, and why people need bees.\n\nLife in the Hive\nA honeybee hive can hold tens of thousands of bees. Each hive has one queen, who lays all the eggs. Most of the bees are workers, and they are all female. Young workers clean the hive and feed the babies, while older workers fly out to find food. The few male bees are called drones.\n\nMaking Honey\nWorker bees visit flowers and drink a sweet juice called nectar. They carry the nectar back to the hive in a special stomach. Inside the hive, bees pass the nectar from one to another and fan it with their wings until most of the water dries up. Then the thick, sweet honey is stored in wax cells called honeycomb. The bees eat this honey in winter, when there are no flowers.\n\nWhy We Need Bees\nAs bees move from flower to flower, yellow dust called pollen sticks to their bodies and rubs off on the next flower. This is called pollination, and it helps plants make fruit and seeds. Apples, almonds and many other foods depend on bees. Sadly, the number of bees has been falling in many places.\n\nIn conclusion, honeybees live in busy hives, turn nectar into honey, and help plants grow food. Protecting them helps protect our food too.",
  },
  {
    task: "Write a report of one page about the Moon. Give it an introduction, three sections with the headings What the Moon Is Like, The Phases of the Moon and Visiting the Moon, and a conclusion.",
    model:
      "On a clear night, the Moon is the brightest thing in the sky. The Moon is a ball of rock that travels around the Earth. This report tells what the Moon is like, why its shape seems to change, and how people have visited it.\n\nWhat the Moon Is Like\nThe Moon is much smaller than the Earth, about one quarter as wide. It has no air and no liquid water, so nothing can live there. Its surface is covered in grey dust and rocks and marked by craters, which are holes made when space rocks crashed into it. The Moon does not make its own light. It shines because sunlight bounces off it.\n\nThe Phases of the Moon\nThe Moon seems to change shape during the month. These shapes are called phases. As the Moon travels around the Earth, we see different amounts of its sunny side. At the new moon, we cannot see it at all. Then it grows into a thin crescent, then a half moon, and then a full moon. A whole cycle takes about twenty-nine and a half days.\n\nVisiting the Moon\nIn 1969, the American astronauts Neil Armstrong and Buzz Aldrin became the first people to walk on the Moon. Twelve people walked there between 1969 and 1972. They brought back rocks for scientists to study. Today, several countries, including China, have sent robots to explore the Moon.\n\nIn conclusion, the Moon is a dusty, airless ball of rock that shines with sunlight. Its phases change during the month, and people and robots have traveled there to learn more about it.",
  },
  {
    task: "Write a report of one page about the Great Wall of China. Give it an introduction, three sections with the headings Building the Wall, Guarding the Wall and The Wall Today, and a conclusion.",
    model:
      "The Great Wall of China is one of the most famous buildings in the world. It is a long line of walls and towers across northern China. This report explains how the wall was built, how soldiers guarded it, and what the wall is like today.\n\nBuilding the Wall\nThe wall was not built all at once. More than two thousand years ago, rulers began to build walls to keep out raiders from the north. Later rulers joined some of these walls and built new ones. Workers used whatever was nearby, such as packed earth, stone and wood. Much of the wall that visitors see today was built of brick and stone during the Ming dynasty, about five hundred years ago. All of its parts together stretch for thousands of kilometers.\n\nGuarding the Wall\nSoldiers lived in watchtowers along the wall. From the towers, they could see enemies coming from far away. To send a warning, they lit fires. Smoke was used in the day and flames at night, and the signal passed from tower to tower faster than a horse could run.\n\nThe Wall Today\nToday, the Great Wall no longer guards China, but millions of people visit it every year. Some parts, such as the wall near Beijing, have been repaired. Other parts are crumbling because of wind, rain and time. In 1987 the wall was named a World Heritage Site, a place important to all people.\n\nIn conclusion, the Great Wall was built over many centuries to protect China. Soldiers in its towers sent warnings with fire and smoke, and today it is a treasure that people work to protect.",
  },
];

/** researchBank gives a research question with three sources, each with its author, title and year. */
const researchBank: readonly WritingItem[] = [
  {
    task: "Research question: What do sea turtles need to survive? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Reyes, Ana. *Turtles of the Sea*. 2019. Sea turtles live in warm oceans. Green sea turtles eat sea grass, and leatherbacks eat jellyfish.\n\nSource 2: Moss, Daniel. *Beaches and Nests*. 2021. A mother turtle crawls onto a sandy beach to dig a nest and lay about 100 eggs. When the babies hatch, they follow the light of the sky over the sea down to the water.\n\nSource 3: Park, Grace. *Oceans in Danger*. 2020. Turtles often eat floating plastic bags by mistake, because the bags look like jellyfish. Bright lights from beach hotels can lead baby turtles the wrong way.",
    model:
      "Sea turtles have lived in the oceans for millions of years. To survive, they need food, safe beaches and clean water.\n\nFirst, sea turtles need the right food in warm oceans. Ana Reyes explains that green sea turtles eat sea grass, while leatherbacks eat jellyfish.\n\nSecond, they need safe beaches. According to Daniel Moss, a mother turtle digs a nest in the sand and lays about 100 eggs. When the babies hatch, they follow the light over the sea to find the water. Grace Park warns that bright lights from beach hotels can lead the babies the wrong way, so dark beaches are safer.\n\nThird, turtles need clean oceans. Park writes that turtles often eat plastic bags by mistake, because the bags look like jellyfish, their food.\n\nIn short, sea turtles need food, dark and safe beaches, and oceans without plastic.\n\nSources\nMoss, Daniel. *Beaches and Nests*. 2021.\nPark, Grace. *Oceans in Danger*. 2020.\nReyes, Ana. *Turtles of the Sea*. 2019.",
  },
  {
    task: "Research question: How did people in ancient Egypt build the pyramids? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Hassan, Omar. *Kings of the Nile*. 2018. The pyramids were tombs for kings called pharaohs. The Great Pyramid was built about 4,500 years ago.\n\nSource 2: Lee, Mary. *Stone by Stone*. 2020. Workers cut huge stone blocks with copper tools. They dragged the blocks on wooden sleds, and they poured water on the sand in front so the sleds slid more easily.\n\nSource 3: Brown, Tom. *The Workers' Town*. 2017. The builders were not slaves but paid workers. They lived in a town near the pyramids, where they ate bread and fish and had doctors.",
    model:
      "The pyramids of Egypt are among the oldest and biggest buildings in the world. This report tells why they were built, how the stones were moved, and who did the work.\n\nThe pyramids had a special purpose. Omar Hassan explains that they were tombs for kings called pharaohs. The Great Pyramid was built about 4,500 years ago.\n\nMoving the stones was the hardest part. According to Mary Lee, workers cut huge blocks of stone with copper tools. They dragged the blocks on wooden sleds and poured water on the sand in front, which made the sleds slide more easily.\n\nThe workers themselves were well cared for. Tom Brown writes that the builders were paid workers, not slaves. They lived in a town near the pyramids, ate bread and fish, and even had doctors.\n\nIn short, the pyramids were tombs built by paid workers who moved giant stones with simple tools and clever ideas.\n\nSources\nBrown, Tom. *The Workers' Town*. 2017.\nHassan, Omar. *Kings of the Nile*. 2018.\nLee, Mary. *Stone by Stone*. 2020.",
  },
  {
    task: "Research question: How do bats find their way in the dark? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Kim, Sarah. *Creatures of the Night*. 2019. Most bats hunt insects at night. One small bat can eat hundreds of mosquitoes in an hour.\n\nSource 2: Okafor, James. *Sound Pictures*. 2021. Many bats make high squeaks that people cannot hear. The sound bounces off objects and comes back as an echo. From the echo, the bat can tell where an insect is and how big it is. This is called echolocation.\n\nSource 3: Lopez, Maria. *Bats Are Not Blind*. 2018. Bats are not blind. Fruit bats have large eyes and a strong sense of smell, which they use to find ripe fruit.",
    model:
      "Bats fly and hunt at night, when it is too dark for most animals to see. This report tells how bats find their food and their way in the dark.\n\nMany bats hunt insects at night. Sarah Kim explains that one small bat can eat hundreds of mosquitoes in an hour.\n\nTo find insects, many bats use sound. According to James Okafor, these bats make high squeaks that people cannot hear. The sound bounces off objects and comes back as an echo. From the echo, a bat can tell where an insect is and even how big it is. This is called echolocation.\n\nOther bats use their eyes and noses. Maria Lopez writes that bats are not blind at all. Fruit bats have large eyes and a strong sense of smell, which help them find ripe fruit.\n\nIn short, some bats find their way by listening to echoes, and others by seeing and smelling.\n\nSources\nKim, Sarah. *Creatures of the Night*. 2019.\nLopez, Maria. *Bats Are Not Blind*. 2018.\nOkafor, James. *Sound Pictures*. 2021.",
  },
  {
    task: "Research question: How did Marie Curie change science? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Novak, Eva. *A Girl from Warsaw*. 2016. Marie Curie was born in Poland in 1867. Women could not go to university there, so she moved to Paris to study.\n\nSource 2: Dubois, Paul. *Glowing Rocks*. 2019. Curie studied rocks that gave off invisible rays. She named this radioactivity, and she discovered two new elements, polonium and radium.\n\nSource 3: Grant, Helen. *Prize Winners*. 2021. Curie was the first woman to win a Nobel Prize, and the first person to win two. Her work later helped doctors use X-rays to see inside the body.",
    model:
      "Marie Curie was a scientist whose discoveries changed the world. This report tells about her early life, her discoveries and why her work still matters.\n\nCurie had to work hard just to study. Eva Novak explains that she was born in Poland in 1867. Women could not go to university there, so she moved to Paris.\n\nIn Paris, she made great discoveries. According to Paul Dubois, she studied rocks that gave off invisible rays. She named this radioactivity, and she found two new elements, polonium and radium.\n\nHer work was honored and put to use. Helen Grant writes that Curie was the first woman to win a Nobel Prize and the first person to win two. Grant adds that her work later helped doctors use X-rays to see inside the body.\n\nIn short, Marie Curie overcame unfair rules, discovered radioactivity and new elements, and helped medicine.\n\nSources\nDubois, Paul. *Glowing Rocks*. 2019.\nGrant, Helen. *Prize Winners*. 2021.\nNovak, Eva. *A Girl from Warsaw*. 2016.",
  },
  {
    task: "Research question: Why do leaves change color in the fall? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Green, Lily. *How Leaves Work*. 2018. Leaves are green because of chlorophyll. Chlorophyll helps the leaf use sunlight to make food for the tree.\n\nSource 2: Walsh, Peter. *The Turning Year*. 2020. In the fall, days get shorter and colder, and trees stop making chlorophyll. As the green fades, yellow and orange colors that were hidden in the leaf all along begin to show.\n\nSource 3: Ito, Ken. *Red Maples*. 2019. Some trees, such as red maples, make a new red color in the fall when sugar is trapped in their leaves. Sunny days and cool nights make the reds brightest.",
    model:
      "Every fall, many trees turn bright yellow, orange and red. This report explains why leaves are green in summer and why they change color in the fall.\n\nIn summer, leaves are green. Lily Green explains that leaves have chlorophyll, which helps them use sunlight to make food for the tree. Chlorophyll is what makes them green.\n\nIn the fall, the green goes away. According to Peter Walsh, days get shorter and colder, and trees stop making chlorophyll. As the green fades, yellow and orange colors that were hiding in the leaf all along can finally be seen.\n\nSome trees also make new colors. Ken Ito writes that trees such as red maples make a red color in the fall when sugar is trapped in their leaves. Sunny days and cool nights make the reds brightest.\n\nIn short, leaves change color because the green fades, showing hidden yellows and oranges, and some trees add new reds.\n\nSources\nGreen, Lily. *How Leaves Work*. 2018.\nIto, Ken. *Red Maples*. 2019.\nWalsh, Peter. *The Turning Year*. 2020.",
  },
  {
    task: "Research question: How do people get clean water from a river? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Chen, Wei. *From River to Tap*. 2020. Many cities take their water from rivers or lakes. Pipes carry the water to a treatment plant.\n\nSource 2: Adams, Ruth. *Cleaning Water*. 2019. At the plant, a chemical is added that makes dirt stick together in clumps. The clumps sink to the bottom. Then the water passes through layers of sand and gravel, which catch smaller bits.\n\nSource 3: Singh, Ravi. *Safe to Drink*. 2021. Last, a small amount of chlorine is added to kill germs. The clean water is stored in tanks and sent through pipes to homes.",
    model:
      "When you turn on a tap, clean water comes out. This report explains where that water comes from and how it is made clean and safe to drink.\n\nThe water starts in nature. Wei Chen explains that many cities take water from rivers or lakes. Pipes carry the water to a treatment plant.\n\nAt the plant, the dirt is taken out. According to Ruth Adams, a chemical is added that makes dirt stick together in clumps, and the clumps sink to the bottom. Then the water passes through layers of sand and gravel, which catch smaller bits.\n\nNext, the water is made safe. Ravi Singh writes that a small amount of chlorine is added to kill germs. The clean water is stored in tanks and then sent through pipes to homes.\n\nIn short, river water is cleaned in steps: clumps sink, sand filters it, and chlorine kills germs before it reaches our taps.\n\nSources\nAdams, Ruth. *Cleaning Water*. 2019.\nChen, Wei. *From River to Tap*. 2020.\nSingh, Ravi. *Safe to Drink*. 2021.",
  },
  {
    task: "Research question: How do wolves live and hunt together? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Berg, Anna. *Wild Dogs of the North*. 2017. Wolves live in family groups called packs. A pack is usually a mother, a father and their young.\n\nSource 2: Torres, Luis. *The Hunt*. 2020. Wolves hunt large animals such as deer and elk together. They follow a herd, find a weak or old animal, and take turns chasing it until it is tired.\n\nSource 3: Hill, Megan. *Voices in the Night*. 2019. Wolves howl to call their pack together and to warn other packs to stay out of their land. A howl can be heard ten kilometers away.",
    model:
      "Wolves are wild animals that rarely live alone. This report tells how wolves live in families, how they hunt and how they talk to each other.\n\nWolves live in family groups. Anna Berg explains that a group of wolves is called a pack. A pack is usually a mother, a father and their young.\n\nThe pack hunts as a team. According to Luis Torres, wolves hunt large animals such as deer and elk. They follow a herd, find a weak or old animal, and take turns chasing it until it is tired.\n\nWolves also use their voices. Megan Hill writes that wolves howl to call their pack together and to warn other packs to stay out of their land. A howl can be heard ten kilometers away.\n\nIn short, wolves live as families, hunt as a team and howl to keep the pack together and others away.\n\nSources\nBerg, Anna. *Wild Dogs of the North*. 2017.\nHill, Megan. *Voices in the Night*. 2019.\nTorres, Luis. *The Hunt*. 2020.",
  },
  {
    task: "Research question: How was paper invented and how did it spread? Write a short report from the sources, and end with a list of your sources.",
    source:
      "Source 1: Wang, Ming. *Before Books*. 2018. Before paper, people in China wrote on strips of bamboo, which were heavy, or on silk, which was very costly.\n\nSource 2: Liu, Hong. *Cai Lun's Gift*. 2020. Around the year 105, an official named Cai Lun improved paper-making. He mashed tree bark, old rags and fishing nets in water, spread the mix thin and let it dry.\n\nSource 3: Ross, John. *The Paper Road*. 2019. The secret of making paper slowly spread west along trade routes. It reached the Arab world in the 700s and Europe hundreds of years later.",
    model:
      "Paper is everywhere today, but it was once a new invention. This report tells why people needed paper, how it was made and how it spread.\n\nPeople needed something better to write on. Ming Wang explains that before paper, people in China wrote on strips of bamboo, which were heavy, or on silk, which cost a lot.\n\nThen paper-making got much better. According to Hong Liu, an official named Cai Lun improved paper-making around the year 105. He mashed tree bark, old rags and fishing nets in water, spread the mix thin and let it dry.\n\nAfter that, paper spread around the world. John Ross writes that the secret slowly traveled west along trade routes. It reached the Arab world in the 700s and Europe hundreds of years later.\n\nIn short, paper was a light, cheap way to write, made better in China and carried along trade routes to the world.\n\nSources\nLiu, Hong. *Cai Lun's Gift*. 2020.\nRoss, John. *The Paper Road*. 2019.\nWang, Ming. *Before Books*. 2018.",
  },
];

/** essayTopics4 are the long pieces of grade 4: a report of one page, the essay, and a short research project. */
export const essayTopics4: readonly TopicDef[] = [
  {
    id: "writing-a-one-page-report",
    title: t("Writing a Report of One Page", "写一页的报告"),
    summary: t(
      "Write a report of at least 250 words, about a page, with an introduction, three sections under headings and a conclusion.",
      "写一篇至少 250 词、约一页的报告，有引言、三个带小标题的部分和结论。",
    ),
    intro: t(
      "A report of two paragraphs grows into a report of a page: an **introduction** that names the topic and its three parts, a **section** under a heading for each part, and a **conclusion** that sums up. A page takes more than one sitting, so your draft is kept each time you stop.",
      "两段式报告可以扩展成一页的报告：用**引言**点明话题和它的三个部分，每个部分写成带小标题的一**节**，再用**结论**总结。一页的报告不是一次写得完的，所以每次停下时，草稿都会保存。",
    ),
    prerequisites: after("writing-a-two-paragraph-report", "outlining-a-report"),
    encompasses: [{ topic: "writing-a-two-paragraph-report", weight: 0.3 }],
    xp: 60,
    strand: "writing",
    essay: true,
    criteria: PAGE_REPORT.map(criterion),
    knowledgePoints: [
      point(
        "a-report-in-sections",
        t("A Report in Sections", "分节写报告"),
        t(
          "Plan the page first: write the three headings, and under each one list the facts that belong there. Then write an **introduction** of two or three sentences that says what the topic is and what the report will cover. Write each **section** under its heading, starting with a sentence that names its part and adding facts, a definition or an example. Last, write a **conclusion** that sums up all three sections in a few sentences.\n\n> **Watch out.** A section that wanders into another heading's facts loses the reader: check each sentence against its heading.",
          "先计划这一页：写下三个小标题，在每个小标题下列出属于它的事实。然后写两三句**引言**，说明话题是什么、报告会讲哪些内容。在每个小标题下写一**节**，先用一句话点明这一部分，再加上事实、定义或例子。最后写**结论**，用几句话总结三个部分。\n\n> **注意。** 一节如果跑到另一个小标题的事实上，读者就会糊涂：逐句对照小标题检查。",
        ),
        writingGenerator(
          t(
            "Write a report of one page in English under the headings given, in at least 250 words.",
            "按照给出的小标题，用英语写一篇一页的报告，至少 250 词。",
          ),
          pageReportBank,
          PAGE_REPORT,
          { minWords: 250, maxChars: 3000 },
          checkedPiece(
            "Check that the introduction names the three parts, that every sentence of each section belongs under its heading, and that the conclusion sums up all three.",
            "检查引言点明了三个部分、每节的每句话都属于它的小标题，并且结论总结了全部三个部分。",
          ),
        ),
      ),
    ],
  },
  {
    id: "a-short-research-project-grade-4",
    title: t("A Short Research Project", "简短的研究项目"),
    summary: t(
      "Answer a research question from three sources, one side of the topic to a paragraph, and end with a list of the sources.",
      "根据三份资料回答一个研究问题，每段写话题的一个方面，最后列出资料来源。",
    ),
    intro: t(
      "A research question has sides: *What do sea turtles need?* asks about food, beaches and clean water. Each source helps with one side or another. A good report gives each side a paragraph, says whose fact it is, *According to Daniel Moss, …*, and ends with the list of sources so a reader can find them.",
      "一个研究问题有几个方面：*海龟需要什么？*问的是食物、海滩和干净的水。每份资料帮助回答其中某个方面。好的报告每个方面写一段，说明事实出自谁，*According to Daniel Moss, …*，最后列出资料来源，方便读者查找。",
    ),
    prerequisites: after("a-short-research-project-grade-3", "listing-sources"),
    encompasses: [{ topic: "listing-sources", weight: 0.2 }],
    xp: 30,
    strand: "writing",
    criteria: RESEARCH.map(criterion),
    knowledgePoints: [
      point(
        "sides-of-a-question",
        t("Sides of a Question", "问题的几个方面"),
        t(
          "Read the question and decide what its sides are. Sort the facts from the sources under those sides, then give each side a paragraph. Name the author whose fact you use, *Ana Reyes explains that …*, and put the fact in your own words; where two sources speak to the same side, use both. End with a sentence that answers the question, then a list headed *Sources*, each entry with the author, the title and the year, in alphabetical order by last name.\n\n> **Watch out.** Do not write one paragraph per source: one source may help with two sides, and one side may need two sources.",
          "读问题，想一想它有哪几个方面。把资料中的事实按这些方面分类，每个方面写一段。用到谁的事实就说出作者，*Ana Reyes explains that …*，并用自己的话写出事实；如果两份资料讲的是同一个方面，就两份都用上。最后用一句话回答问题，再列出以 *Sources* 为标题的资料来源，每条写明作者、书名和年份，按姓的字母顺序排列。\n\n> **注意。** 不要一份资料写一段：一份资料可能帮助回答两个方面，一个方面也可能需要两份资料。",
        ),
        writingGenerator(
          t(
            "Write a short research report in English that answers the question from the sources, in at least 130 words, and end with a list of your sources.",
            "用英语写一篇简短的研究报告，根据资料回答问题，至少 130 词，最后列出资料来源。",
          ),
          researchBank,
          RESEARCH,
          { minWords: 130, maxChars: 2400 },
          checkedPiece(
            "Check that each paragraph covers one side of the question, that you name the author of each fact, and that your list of sources is in alphabetical order.",
            "检查每段只讲问题的一个方面、每个事实都说明了作者，并且资料来源按字母顺序排列。",
          ),
        ),
      ),
    ],
  },
];
