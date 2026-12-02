// Grade 3, SL.3.4: report on a topic with appropriate facts and relevant, descriptive details, at an understandable pace.
// The learner reports from a card of notes, as a class report is given.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Give a short report on octopuses.",
    source:
      "Notes on octopuses:\n- eight arms covered in suckers\n- three hearts and blue blood\n- can change color to hide\n- squirt ink to escape",
    model:
      "My report is about octopuses. An octopus has eight arms, and each arm is covered in suckers that grab food. It also has three hearts, and its blood is blue. Octopuses are great at hiding. They can change color to match the rocks around them. If a hungry fish comes close, an octopus squirts dark ink and swims away. Octopuses are some of the cleverest animals in the sea.",
  },
  {
    task: "Give a short report on the Moon.",
    source:
      "Notes on the Moon:\n- about 384,000 kilometers from Earth\n- no air to breathe\n- craters made by rocks crashing into it\n- shines by reflecting light from the Sun",
    model:
      "Today I will tell you about the Moon. The Moon is about 384,000 kilometers away from Earth. There is no air on the Moon, so astronauts must wear space suits to breathe. Its ground is covered with round holes called craters. They were made when rocks from space crashed into it. The Moon does not make its own light. It shines because it reflects light from the Sun. The Moon is our closest neighbor in space.",
  },
  {
    task: "Give a short report on penguins.",
    source:
      "Notes on penguins:\n- birds that cannot fly\n- wings work like flippers for swimming\n- emperor penguins live in Antarctica\n- emperor father keeps the egg warm on his feet for about two months",
    model:
      "My report is on penguins. Penguins are birds, but they cannot fly. Instead, their wings work like flippers, so they are fast swimmers. Emperor penguins live in Antarctica, where it is freezing cold. The father emperor penguin has a special job. He holds the egg on his feet and covers it with a warm fold of skin for about two months. Penguins are amazing birds that are made for the water.",
  },
  {
    task: "Give a short report on volcanoes.",
    source:
      "Notes on volcanoes:\n- openings in the Earth's crust\n- melted rock: magma underground, lava when it comes out\n- can throw out ash and gas\n- the islands of Hawaii were made by volcanoes",
    model:
      "I am going to tell you about volcanoes. A volcano is an opening in the Earth's crust. Deep underground there is melted rock called magma. When it comes out of a volcano, it is called lava, and it is hot enough to burn trees. Volcanoes can also throw out clouds of ash and gas. Some volcanoes even make new land. The islands of Hawaii were made by volcanoes. Volcanoes show that the Earth is always changing.",
  },
  {
    task: "Give a short report on camels.",
    source:
      "Notes on camels:\n- can go about a week without drinking\n- humps store fat, not water\n- long eyelashes keep out sand\n- wide feet do not sink in sand",
    model:
      "My report is about camels. Camels live in the desert, and they can go about a week without drinking water. Many people think their humps are full of water, but the humps really store fat. Camels have long eyelashes that keep sand out of their eyes during windy storms. Their feet are wide and flat, so they do not sink in the soft sand. Camels are built for life in the desert.",
  },
  {
    task: "Give a short report on how a butterfly grows.",
    source:
      "Notes on butterflies:\n- four stages: egg, caterpillar, chrysalis, adult\n- caterpillars eat leaves and grow fast\n- inside the chrysalis, the body changes\n- butterflies taste with their feet",
    model:
      "Today my report is about how a butterfly grows. A butterfly has four stages. First, it is a tiny egg on a leaf. Next, a caterpillar hatches. It eats leaves all day and grows very fast. Then it makes a hard shell called a chrysalis. Inside, its whole body changes. Finally, an adult butterfly comes out and opens its wings. Here is a fun fact: butterflies taste with their feet! A butterfly's life is full of changes.",
  },
  {
    task: "Give a short report on the water cycle.",
    source:
      "Notes on the water cycle:\n- the Sun heats water and it evaporates\n- water vapor cools and forms clouds\n- water falls as rain or snow\n- water flows into rivers and oceans and starts again",
    model:
      "My report is about the water cycle. The water cycle is how water moves around the Earth. First, the Sun heats water in lakes and oceans, and it turns into a gas called water vapor. Next, the vapor rises and cools, and it forms clouds. Then the water falls back down as rain or snow. Last, it flows into rivers and oceans, and the cycle starts again. The same water goes around and around forever.",
  },
  {
    task: "Give a short report on elephants.",
    source:
      "Notes on elephants:\n- the largest animals on land\n- a trunk has about 40,000 muscles\n- flap their big ears to cool off\n- herds are led by the oldest female",
    model:
      "I will tell you about elephants. Elephants are the largest animals that live on land. Their trunks are amazing. A trunk has about 40,000 muscles, so an elephant can pick up a peanut or pull down a tree branch. Elephants flap their huge ears to cool off on hot days. They live in groups called herds, and the oldest female leads the way. Elephants are strong, smart and caring animals.",
  },
  {
    task: "Give a short report on sharks.",
    source:
      "Notes on sharks:\n- skeletons made of cartilage, not bone\n- lose teeth and grow new ones all their lives\n- the whale shark is the biggest fish\n- the whale shark eats tiny plankton",
    model:
      "My report is about sharks. A shark's skeleton is not made of bone. It is made of cartilage, the same bendy stuff that is in your ears. Sharks lose their teeth all the time, but new ones grow in, all their lives. The biggest fish in the world is a shark called the whale shark. Even though it is huge, it eats tiny plankton. Sharks are not all the same, and many of them are gentle.",
  },
  {
    task: "Give a short report on frogs.",
    source:
      "Notes on frogs:\n- life cycle: egg, tadpole, frog\n- tadpoles breathe with gills\n- adult frogs can also breathe through their skin\n- many catch insects with a sticky tongue",
    model:
      "Today I will report on frogs. A frog starts its life as an egg in the water. Then it hatches into a tadpole with a long tail. A tadpole breathes with gills, like a fish. Slowly it grows legs and loses its tail, and it becomes a frog. Adult frogs have lungs, but they can also breathe through their skin. Many frogs catch insects with a long, sticky tongue. Frogs live two lives, one in water and one on land.",
  },
  {
    task: "Give a short report on the Sun.",
    source:
      "Notes on the Sun:\n- a star, the closest one to Earth\n- about 150 million kilometers away\n- its light takes about 8 minutes to reach us\n- Earth goes around it once a year",
    model:
      "My report is about the Sun. The Sun is a star. It is the closest star to Earth, so it looks much bigger and brighter than the others. The Sun is about 150 million kilometers away. That is so far that its light takes about eight minutes to reach us. The Earth travels around the Sun, and one trip takes a whole year. Without the Sun, there would be no light or warmth on Earth.",
  },
  {
    task: "Give a short report on bats.",
    source:
      "Notes on bats:\n- the only mammals that can really fly\n- many find food by echolocation, hearing echoes of their calls\n- most eat insects\n- some eat fruit and spread seeds",
    model:
      "I am going to tell you about bats. Bats are the only mammals that can really fly. Many bats hunt at night by using echolocation. That means they make high calls and listen for the echoes that bounce back from bugs. Most bats eat insects, and one bat can eat lots of mosquitoes in a night. Other bats eat fruit and drop the seeds, which helps new plants grow. Bats are helpful animals.",
  },
  {
    task: "Give a short report on rainforests.",
    source:
      "Notes on rainforests:\n- rain falls almost every day\n- more than half of the world's kinds of plants and animals live there\n- layers: forest floor, understory, canopy, emergent layer\n- the Amazon is the largest rainforest",
    model:
      "My report is about rainforests. In a rainforest, it rains almost every day, so everything is green and wet. More than half of all the kinds of plants and animals in the world live in rainforests. A rainforest has layers. The forest floor is dark, the understory is shady, the canopy is a thick roof of leaves, and the tallest trees poke out on top. The biggest rainforest is the Amazon. Rainforests are full of life.",
  },
  {
    task: "Give a short report on spiders.",
    source:
      "Notes on spiders:\n- eight legs, so they are not insects\n- make silk in their bodies\n- not all spiders build webs\n- jumping spiders pounce on their food",
    model:
      "Today my report is about spiders. Spiders have eight legs, so they are not insects. Insects have only six. Spiders make silk inside their bodies, and many use it to build sticky webs to catch flies. But not all spiders build webs. Jumping spiders sneak up on bugs and pounce on them, like tiny cats. Spiders may look scary, but they help us by eating lots of pests.",
  },
  {
    task: "Give a short report on dolphins.",
    source:
      "Notes on dolphins:\n- mammals that breathe air through a blowhole\n- live in groups called pods\n- talk with clicks and whistles\n- rest one half of the brain at a time",
    model:
      "My report is about dolphins. Dolphins live in the ocean, but they are mammals, not fish. They breathe air through a blowhole on top of their heads. Dolphins live in groups called pods, and they talk to each other with clicks and whistles. They even sleep in a special way. They rest one half of their brain at a time, so they can keep swimming and breathing. Dolphins are smart and friendly animals.",
  },
  {
    task: "Give a short report on the Great Wall of China.",
    source:
      "Notes on the Great Wall:\n- built over many hundreds of years\n- thousands of kilometers long\n- made of stone, brick and packed earth\n- soldiers in towers sent signals with smoke",
    model:
      "I will tell you about the Great Wall of China. The Great Wall was built over many hundreds of years, and it is thousands of kilometers long. Workers made it out of stone, brick and packed earth. It was built to keep out armies from the north. Along the wall there are towers. Soldiers in the towers sent messages with smoke, so news could travel fast. The Great Wall is one of the biggest things people ever built.",
  },
  {
    task: "Give a short report on maple syrup.",
    source:
      "Notes on maple syrup:\n- made from the sap of sugar maple trees\n- sap is collected in early spring\n- about 40 liters of sap make 1 liter of syrup\n- the sap is boiled until it is thick",
    model:
      "My report is about maple syrup. Maple syrup comes from sugar maple trees. In early spring, people tap a small hole in the tree and collect a clear, watery juice called sap. Then they boil the sap for a long time until it turns thick and sweet. It takes about 40 liters of sap to make just one liter of syrup. That is why syrup costs so much. Next time you eat pancakes, think of the trees.",
  },
  {
    task: "Give a short report on hummingbirds.",
    source:
      "Notes on hummingbirds:\n- the smallest birds\n- wings can beat about 50 to 80 times a second\n- can fly backward\n- drink nectar from flowers",
    model:
      "Today I will report on hummingbirds. Hummingbirds are the smallest birds in the world. Their wings beat so fast, about 50 to 80 times a second, that they make a humming sound. That is how they got their name. Hummingbirds can hover in one spot, and they can even fly backward. They drink sweet nectar from flowers with their long beaks. Hummingbirds are tiny, but they are amazing flyers.",
  },
  {
    task: "Give a short report on deserts.",
    source:
      "Notes on deserts:\n- get less than 25 centimeters of rain a year\n- can be hot or cold\n- Antarctica is the largest desert\n- cactuses store water in their stems",
    model:
      "My report is about deserts. A desert is a place that gets less than 25 centimeters of rain in a whole year. Most people think deserts are hot and sandy, but some deserts are cold. In fact, the largest desert in the world is Antarctica, which is covered in ice. Plants in hot deserts have tricks to live. A cactus stores water in its thick stem. Deserts are dry, but they are full of surprises.",
  },
  {
    task: "Give a short report on owls.",
    source:
      "Notes on owls:\n- most hunt at night\n- can turn their heads about three quarters of the way around\n- soft feathers let them fly without a sound\n- swallow small prey whole and cough up pellets",
    model:
      "I am going to tell you about owls. Most owls hunt at night. Their eyes cannot move, so they turn their heads instead, about three quarters of the way around. Owls have soft, fluffy feathers, so they fly without making a sound. A mouse never hears them coming. Owls swallow small animals whole. Later, they cough up the bones and fur in a little ball called a pellet. Owls are quiet, clever hunters.",
  },
];

/** talkGrade3 is the talk of grade 3: giving a short report. */
export const talkGrade3: TalkSpec = {
  id: "giving-a-short-report",
  title: t("Giving a Short Report", "做简短报告"),
  summary: t(
    "Give a short report aloud from notes: name the topic, tell three facts with a detail, and close.",
    "根据笔记开口做简短报告：说出话题，讲三个事实并加一个细节，再收尾。",
  ),
  intro: t(
    "Grace has a card of notes on sea turtles and turns it into a report: *My report is about sea turtles. They have lived on Earth for millions of years. A mother turtle lays her eggs in the sand at night. The babies hatch and race to the sea. Sea turtles can live a very long time. They are ancient travelers of the ocean.* She **names the topic**, gives **facts** from her notes, adds a **detail** that helps you picture one, and **closes**. Now you will give a report from notes.",
    "格蕾丝有一张关于海龟的笔记卡，她把它变成了一份报告：*My report is about sea turtles. They have lived on Earth for millions of years. A mother turtle lays her eggs in the sand at night. The babies hatch and race to the sea. Sea turtles can live a very long time. They are ancient travelers of the ocean.* 她**说出话题**，讲出笔记里的**事实**，加一个让人能想象的**细节**，然后**收尾**。现在你根据笔记来做报告。",
  ),
  prerequisites: ["taking-notes-from-a-text", "choosing-a-closing-sentence"],
  criteria: ["talk-g3-topic", "talk-g3-facts", "talk-g3-details", "talk-g3-close"],
  kp: {
    id: "report-from-notes",
    title: t("A Report from Notes", "根据笔记做报告"),
    explanation: t(
      "Notes are short; a report speaks in whole sentences. Begin by naming the topic: *My report is about camels.* Turn each note into a sentence: *humps store fat* becomes *Their humps store fat, not water.* Add a detail that explains a fact or helps a listener picture it: *Their feet are wide, so they do not sink in the sand.* Close with one sentence about the topic as a whole: *Camels are built for the desert.* Speak at a steady pace, not too fast.\n\n> **Watch out.** Reading the notes word for word, *wide feet, long eyelashes*, is not a report. Each note needs to become a sentence a listener can follow.",
      "笔记很短；报告要用完整的句子说。先说出话题：*My report is about camels.* 把每条笔记变成一句话：*humps store fat* 变成 *Their humps store fat, not water.* 加一个能解释事实、或让人想象出来的细节：*Their feet are wide, so they do not sink in the sand.* 最后用一句话总括整个话题：*Camels are built for the desert.* 语速平稳，不要太快。\n\n> **注意。** 照着笔记一个词一个词地念，比如 *wide feet, long eyelashes*，不算报告。每条笔记都要变成听的人跟得上的一句话。",
    ),
  },
  question: t(
    "Give your report aloud in English, using the notes. Name the topic, tell at least three facts, add a detail, and close.",
    "用英语根据笔记开口做报告。说出话题，至少讲三个事实，加一个细节，再收尾。",
  ),
  bank,
  limits: talkLimits(40, 60),
  check: [
    "Did you name the topic, turn at least three notes into sentences, add a detail that explains one, and close with a sentence about the whole topic?",
    "你说出话题了吗？把至少三条笔记变成句子了吗？加了一个解释事实的细节吗？用一句总括全题的话收尾了吗？",
  ],
  anchor: "taking-notes-from-a-text",
};
