// Reading: finding what an informational text says and seeing how it is organized.

import { type TopicDef, t } from "@ga/content";
import { type ChoiceItem, choiceGenerator, point } from "@ga/subject-english";
import {
  causeRecords,
  infoRecords,
  moreCompareWords,
  moreDifferenceBank,
  moreFeatureBank,
  moreFeatureJobBank,
  moreFirstBank,
  moreSignalBank,
  moreSolutionBank,
  type Structure,
} from "./reading-informational-more.ts";

const mainIdeaBank: readonly ChoiceItem[] = [
  [
    "Sea otters often float on their backs. They sleep this way, holding paws so they do not drift apart. They also eat on their backs, using their bellies as tables, and mothers carry their babies on their chests.",
    "Sea otters do many things while floating on their backs.",
    ["Sea otters hold paws when they sleep so they do not drift.", "Sea otters live in the ocean."],
  ],
  [
    "A city park is more than grass and trees. Families have picnics there on weekends. Runners and bikers use its paths every morning. In summer, the park holds free concerts at night.",
    "A city park gives people many ways to spend their time.",
    ["Runners use the park every morning.", "Parks are full of grass and trees, and most towns and cities have at least one of them."],
  ],
  [
    "Camels are well suited to the desert. Their humps store fat that they can live on when food is scarce. Long lashes keep sand out of their eyes, and wide feet keep them from sinking into the sand.",
    "Camels have features that help them live in the desert.",
    ["Camels store fat in their humps.", "Deserts are hot, sandy places where very little rain falls during the year."],
  ],
  [
    "The first bicycles had no pedals. Riders pushed along with their feet. Later bicycles had a huge front wheel that was hard to climb onto. Over many years, bicycles became the safe, simple machines we ride today.",
    "Bicycles changed a great deal over time.",
    ["The first bicycles had no pedals, so riders pushed with their feet.", "Riding a bicycle is good exercise."],
  ],
  [
    "Ants work together in a colony. Some ants gather food and carry it home. Others take care of the eggs and young. Soldier ants guard the nest from enemies.",
    "Each ant in a colony has a job that helps the group.",
    ["Soldier ants guard the nest from enemies day and night.", "Ants are very small insects."],
  ],
  [
    "Recycling paper helps the planet. Fewer trees have to be cut down to make new paper. Less trash ends up in landfills. Making paper from old paper also uses less water and energy.",
    "Recycling paper is good for the environment in several ways.",
    ["Fewer trees are cut down.", "Paper is made from trees, and people use it every day for books, boxes and letters."],
  ],
  [
    "Octopuses are clever animals. They can open jars to reach food inside. Some have escaped from their tanks at night and crawled back before morning. In tests, they learn to solve puzzles quickly.",
    "Octopuses are very intelligent.",
    ["Octopuses can open jars to reach the food inside them.", "Octopuses live in tanks."],
  ],
  [
    "A good night's sleep matters for students. Rested students pay attention better in class. They remember more of what they learn. They are also less likely to get sick.",
    "Sleep helps students in many ways.",
    ["Rested students remember more of what they learn.", "Students go to school during the day."],
  ],
  [
    "Lighthouses kept sailors safe for hundreds of years. Their bright lamps warned ships away from rocks at night. In fog, many lighthouses sounded loud horns. Each one flashed its own pattern, so sailors could tell where they were.",
    "Lighthouses helped protect ships and sailors.",
    ["Lighthouses sounded horns in fog.", "Sailors travel on ships across the oceans, carrying people and goods from one port to another."],
  ],
];

const titleBank: readonly ChoiceItem[] = [
  [
    "Honeybees fly from flower to flower to collect nectar. Back at the hive, they turn the nectar into honey and store it in wax cells for the winter.",
    "How Bees Make Honey",
    ["Flowers of the Summer Field", "Cold Winters"],
  ],
  [
    "Before a storm, gather a flashlight, water and food that does not need cooking. Charge your phone, and keep a radio with fresh batteries nearby.",
    "Getting Ready for a Storm",
    ["The Long History of Radios", "Cooking Without a Stove"],
  ],
  [
    "Penguins cannot fly, but they are fast swimmers. Their wings work like flippers, and their smooth bodies slip easily through the cold water.",
    "Penguins in the Water",
    ["Birds That Fly South", "Cold Places of the World"],
  ],
  [
    "Long ago, people wrote on clay tablets, then on papyrus and later on paper made from rags. Today, many people write on screens.",
    "How Writing Materials Changed",
    ["Making Clay Pots by Hand", "The Best Computer Screens to Buy"],
  ],
  [
    "To plant a seed, make a small hole in the soil, drop the seed in and cover it. Water it gently, and set the pot in a sunny window.",
    "How to Plant a Seed",
    ["Why the Sun Is So Hot", "Kinds of Pots for a Garden"],
  ],
  [
    "Tigers are the largest cats in the world. Each tiger's stripes are different, like a fingerprint, and the stripes help it hide in tall grass.",
    "Facts About Tigers",
    ["Pets That Purr", "The Tall Grasslands of Asia"],
  ],
  [
    "Our school garden grows tomatoes, beans and squash. Every class takes a turn weeding and watering, and the food is served in the lunchroom.",
    "Our School Garden",
    ["Healthy Lunches for Every Day", "How Tomatoes Grow"],
  ],
  [
    "The Moon has no air, so there is no wind or rain to wear away footprints. The marks left by astronauts may last for millions of years.",
    "Footprints That Last on the Moon",
    ["Weather on Earth", "How to Become an Astronaut"],
  ],
  [
    "Some trees live for thousands of years. One bristlecone pine in California is older than the pyramids of Egypt.",
    "Very Old Trees",
    ["The Pyramids of Egypt", "Trees of California"],
  ],
];

const supportBank: readonly ChoiceItem[] = [
  [
    "Main idea: Owls are skilled night hunters.",
    "Their large eyes let in a great deal of light.",
    ["Some owls build their nests inside old barns.", "Owls are a kind of bird."],
  ],
  [
    "Main idea: Walking to school has real benefits.",
    "Walkers get exercise before class begins.",
    ["The school opens at eight o'clock.", "Some students ride the yellow bus to school."],
  ],
  [
    "Main idea: Spiders are useful to people.",
    "They eat insects that damage crops.",
    ["Some people are afraid of spiders.", "Spiders have eight legs and many eyes."],
  ],
  [
    "Main idea: The library is a busy place on Saturdays.",
    "Story hour fills the children's room every week.",
    ["The library was built more than a hundred years ago.", "Books are kept on shelves."],
  ],
  [
    "Main idea: Rain forests are home to many kinds of living things.",
    "Thousands of kinds of insects live in a single patch of forest.",
    ["Rain forests are found near the equator, where it rains often.", "It is hot in the desert."],
  ],
  [
    "Main idea: Dogs can be trained to help people.",
    "Some dogs guide people who cannot see.",
    ["Dogs come in many sizes and colors.", "Cats like to sleep in the sun all day."],
  ],
  [
    "Main idea: Winter can be hard for wild animals.",
    "Food is difficult to find under the snow.",
    ["Children like to build snowmen in the yard.", "Winter comes after autumn."],
  ],
  [
    "Main idea: The old bridge needs to be repaired.",
    "Large cracks run along its sides.",
    ["The bridge crosses a wide, slow river.", "Many people drive cars."],
  ],
  [
    "Main idea: Coral reefs are in danger.",
    "Warmer ocean water is turning many reefs white.",
    ["Coral reefs are bright with many different colors.", "Fish swim in the ocean."],
  ],
];

const summaryBank: readonly ChoiceItem[] = [
  [
    "Monarch butterflies travel a very long way each autumn. Millions fly from Canada and the United States to forests in Mexico. There they rest on trees through the winter. In spring, they head north again.",
    "Monarch butterflies fly south to Mexico for the winter and return north in spring.",
    [
      "Monarch butterflies rest on trees.",
      "Monarch butterflies make the most beautiful journey of any insect, flying all the way to Mexico.",
    ],
  ],
  [
    "Glass is made from sand. The sand is heated until it melts into a hot liquid. Workers shape the liquid by blowing or pressing it. When it cools, it hardens into glass.",
    "Glass is made by melting sand, shaping it and letting it cool.",
    ["Glass breaks easily.", "Glass is made from melted sand, and glass bowls are much prettier than plastic ones."],
  ],
  [
    "Earthworms help gardens. Their tunnels let air and water reach plant roots. They eat dead leaves and leave behind waste that makes the soil rich.",
    "Earthworms improve garden soil with their tunnels and waste.",
    ["Earthworms live underground.", "Earthworms are slimy and unpleasant, but every garden should have lots of them in its soil."],
  ],
  [
    "The Wright brothers built bicycles before they built airplanes. They studied how birds fly and tested gliders for years. In 1903, their airplane made the first powered flight.",
    "After years of study and testing, the Wright brothers made the first powered airplane flight.",
    ["The Wright brothers built and sold bicycles in a shop before they ever flew.", "Birds fly by flapping their wings."],
  ],
  [
    "Many birds build nests to protect their eggs. Robins shape cups of mud and grass. Some swallows use mud alone. Eagles pile up sticks into huge nests high in trees.",
    "Different birds build different kinds of nests to protect their eggs.",
    ["Eagles build nests in trees.", "Eagles build the best nests of all, piling up sticks into huge nests high in the trees."],
  ],
  [
    "Before refrigerators, people kept food cold with ice. Workers cut blocks of ice from frozen lakes in winter. They stored the ice in sawdust so it lasted into summer.",
    "Before refrigerators, people cut and stored lake ice to keep food cold.",
    ["Lakes freeze in winter, and people skate on the ice in many towns.", "Sawdust comes from wood."],
  ],
  [
    "Volunteers cleaned up the beach on Saturday. They picked up bottles, bags and old fishing nets. By noon, they had filled forty bags of trash.",
    "Volunteers removed forty bags of trash from the beach on Saturday.",
    ["Fishing nets are made of rope.", "The beach is a fun place to visit, and everyone should help clean it up on Saturdays."],
  ],
  [
    "Hummingbirds are the smallest birds. Their wings beat so fast that they hum. They can fly backward and hover in place while they drink nectar from flowers.",
    "Hummingbirds are tiny birds with wings that let them hum, hover and fly backward.",
    ["Hummingbirds drink nectar from flowers, and some visit feeders that people hang.", "Many birds visit flowers in gardens."],
  ],
];

const featureBank: readonly ChoiceItem[] = [
  ["You want to know what the word *larva* means in a science book.", "the glossary", ["the table of contents", "a caption"]],
  ["You want to find which page tells about frogs in a book about animals.", "the index", ["the glossary", "a heading"]],
  ["You want to see the names of a book's chapters in order.", "the table of contents", ["the index", "a caption"]],
  ["You want to know what a photo in an article shows.", "the caption", ["the glossary", "the table of contents"]],
  ["You want to know what a section of an article will be about before you read it.", "the heading", ["the index", "the glossary"]],
  ["You want to see where the rivers of a country are.", "a map", ["a heading", "the glossary"]],
  ["You want to compare the heights of five mountains at a glance.", "a chart", ["a caption", "the table of contents"]],
  ["You want to see the parts of a flower with their names.", "a labeled diagram", ["the index", "a heading"]],
  ["You want to know when each event in a history book happened, in order.", "a timeline", ["the glossary", "a caption"]],
];

const featureJobBank: readonly ChoiceItem[] = [
  [
    "glossary",
    "It gives the meanings of special words in the book.",
    ["It lists the chapters in order.", "It tells what a picture shows."],
  ],
  [
    "index",
    "It lists topics in alphabetical order with the pages where they appear.",
    ["It gives the meanings of words.", "It names the parts of a drawing."],
  ],
  [
    "table of contents",
    "It lists the chapters or sections and the pages where they begin.",
    ["It gives the meanings of special words.", "It shows events in time order."],
  ],
  ["caption", "It explains what a photo or picture shows.", ["It lists the pages of a topic.", "It gives the title of the whole book."]],
  ["heading", "It tells what the section below it is about.", ["It explains what a photo shows.", "It gives the meaning of a word."]],
  [
    "bold print",
    "It makes an important word stand out, often one in the glossary.",
    ["It shows where a chapter begins.", "It tells when events happened."],
  ],
  [
    "timeline",
    "It shows events in the order they happened, with their dates.",
    ["It shows where places are.", "It lists the chapters of a book."],
  ],
  [
    "labeled diagram",
    "It shows the parts of something, with their names.",
    ["It gives the dates of events.", "It lists topics in alphabetical order."],
  ],
  ["map", "It shows where places are and how they are arranged.", ["It explains what a word means.", "It shows events in time order."]],
];

const signalBank: readonly ChoiceItem[] = [
  ["First, crack the eggs into a bowl. ___, stir in the milk.", "Next", ["Because", "However"]],
  ["We packed the car in the morning. ___, we drove to the lake.", "Then", ["Unlike", "Although"]],
  ["The caterpillar ate for weeks. ___, it made a chrysalis.", "After that", ["For example", "Instead"]],
  ["Mix the paint and test the color. ___, paint the wall.", "Finally", ["But", "Since"]],
  ["___ the bell rang, the students lined up at the door.", "As soon as", ["Unless", "However"]],
  ["Read the directions carefully ___ you begin the test.", "before", ["because", "unlike"]],
  ["The seed sprouted in March. ___, it was taller than the fence.", "By August", ["For example", "On the other hand"]],
  ["She brushed her teeth. ___, she climbed into bed.", "Afterward", ["Similarly", "Because"]],
  ["___ the bread is in the oven, set a timer for twenty minutes.", "Once", ["Although", "Like"]],
];

const firstBank: readonly ChoiceItem[] = [
  [
    "After the rain stopped, the children ran outside. Before that, they had played games inside all morning. Later, they found worms on the sidewalk.",
    "The children played games inside.",
    ["The children ran outside.", "The children found worms."],
  ],
  [
    "Maya mailed the letter on Friday. She had written it on Wednesday and bought a stamp on Thursday.",
    "Maya wrote the letter.",
    ["Maya bought a stamp.", "Maya mailed the letter."],
  ],
  [
    "The frog laid its eggs in the pond. The eggs hatched into tadpoles. Weeks later, the tadpoles grew legs.",
    "The frog laid eggs.",
    ["The tadpoles grew legs.", "The eggs hatched."],
  ],
  [
    "Before the game, the team stretched. During the game, Leo scored twice. After the game, everyone ate pizza.",
    "The team stretched.",
    ["Leo scored twice.", "Everyone ate pizza."],
  ],
  [
    "By the time Dad got home, the soup was ready. Sam had chopped the carrots an hour earlier and then put them in the pot.",
    "Sam chopped the carrots.",
    ["Dad got home.", "The soup was ready."],
  ],
  [
    "The museum opened in 1950. Ten years before, the city had bought the land. In 1975, a new wing was added.",
    "The city bought the land.",
    ["The museum opened.", "A new wing was added."],
  ],
  [
    "We watched the sunset from the hill. Earlier, we had hiked up the trail and set up our tent at the top.",
    "We hiked up the trail.",
    ["We set up our tent.", "We watched the sunset."],
  ],
  [
    "Grandma planted the apple tree when Mom was a girl. Now the tree is tall, and we pick apples from it every fall.",
    "Grandma planted the tree.",
    ["We pick apples.", "The tree grew tall."],
  ],
  [
    "When the power came back on, the lights flickered. The storm had knocked out the power three hours before, while we were eating dinner.",
    "The storm knocked out the power.",
    ["The power came back on.", "The lights flickered."],
  ],
];

const causeBank: readonly ChoiceItem[] = [
  ["The road was icy, so the buses ran late.", "The road was icy.", ["The buses ran late.", "The buses were new."]],
  ["Because Ben forgot his umbrella, he got soaked on the way home.", "Ben forgot his umbrella.", ["Ben got soaked.", "Ben walked home."]],
  [
    "The plants on the windowsill wilted since no one had watered them.",
    "No one had watered the plants.",
    ["The plants wilted.", "The plants were on the windowsill."],
  ],
  [
    "As a result of the heavy rain, the river flooded the fields.",
    "There was heavy rain.",
    ["The river flooded the fields.", "The fields were planted."],
  ],
  [
    "The crowd cheered loudly when the runner crossed the finish line.",
    "The runner crossed the finish line.",
    ["The crowd cheered.", "The crowd was large."],
  ],
  ["Due to a broken pipe, the school closed early.", "A pipe broke.", ["The school closed early.", "The school is old."]],
  [
    "The milk went sour because it was left out all day.",
    "The milk was left out all day.",
    ["The milk went sour.", "The milk was in a glass."],
  ],
  ["The wind blew hard, and the old fence fell over.", "The wind blew hard.", ["The fence fell over.", "The fence was painted."]],
  [
    "Since the store had a sale, the line stretched around the block.",
    "The store had a sale.",
    ["The line stretched around the block.", "The store was on a corner."],
  ],
];

const effectBank: readonly ChoiceItem[] = [
  [
    "Beavers build dams across streams. The water backs up behind the dam and forms a pond. Fish, frogs and birds then move in.",
    "A pond forms, and new animals move in.",
    ["Beavers build dams.", "The stream gets faster."],
  ],
  [
    "Last spring, the town planted trees along Main Street. Now the street is shady and cooler in summer.",
    "The street is shadier and cooler.",
    ["The town planted trees.", "The street gets hotter."],
  ],
  [
    "Lena practiced the piano every day for a month. At the recital, she played her piece without a mistake.",
    "She played without a mistake at the recital.",
    ["She practiced every day.", "She forgot her piece."],
  ],
  [
    "A volcano erupted on the island. Ash covered the fields, and farmers could not plant crops that year.",
    "Farmers could not plant crops that year.",
    ["The volcano erupted.", "The fields grew more crops."],
  ],
  [
    "The class left the hamster's cage open. By morning, the hamster was hiding behind the bookshelf.",
    "The hamster got out and hid behind the bookshelf.",
    ["The class left the cage open.", "The hamster stayed in its cage."],
  ],
  [
    "There was no rain for three months. The lake shrank, and boats could no longer reach the dock.",
    "The lake shrank, and boats could not reach the dock.",
    ["There was no rain.", "The lake overflowed."],
  ],
  [
    "The library started staying open until nine. Many more students now come in the evening to study.",
    "More students come to study in the evening.",
    ["The library stays open later.", "The library closes earlier."],
  ],
  [
    "A storm knocked down power lines. Homes in the valley had no electricity for two days.",
    "Homes had no electricity for two days.",
    ["A storm knocked down power lines.", "The valley got new power lines."],
  ],
  [
    "Jon left his bike out in the rain all week. Its chain turned orange with rust.",
    "The chain rusted.",
    ["Jon left his bike out.", "The chain got cleaner."],
  ],
];

const compareWordBank: readonly ChoiceItem[] = [
  ["Frogs have smooth, wet skin. ___, toads have dry, bumpy skin.", "In contrast", ["Similarly", "Next"]],
  ["Lions live in groups. ___, wolves live and hunt in packs.", "Likewise", ["However", "First"]],
  ["___ her brother, Ana loves spicy food.", "Unlike", ["Because of", "After"]],
  ["Both cats ___ dogs can be trained to come when called.", "and", ["but", "so"]],
  ["Summer days are long, ___ winter days are short.", "while", ["because", "and then"]],
  ["Bats fly at night. Owls, ___, hunt after dark.", "too", ["instead", "first"]],
  ["The first test was easy. The second, ___, was very hard.", "however", ["also", "next"]],
  ["Just ___ a camera, the eye has a lens that focuses light.", "like", ["unlike", "because"]],
  [
    "Paper bags break down quickly. Plastic bags, ___, can last for hundreds of years.",
    "on the other hand",
    ["in the same way", "as a result"],
  ],
];

/** alikeWords are the answers of compareWordBank that show likeness. */
const alikeWords = new Set([
  "Likewise",
  "and",
  "too",
  "like",
  ...moreCompareWords.filter(([, alike]) => alike).map(([[, right]]) => right),
]);

const differenceBank: readonly ChoiceItem[] = [
  [
    "Alligators and crocodiles are both large reptiles that live near water. Alligators have wide, rounded snouts. Crocodiles have long, pointed snouts.",
    "the shape of their snouts",
    ["where they live", "whether they are reptiles"],
  ],
  [
    "Both oranges and lemons are citrus fruits with thick peels. Oranges taste sweet, while lemons taste sour.",
    "how they taste",
    ["the kind of fruit they are", "the thickness of their peels"],
  ],
  [
    "Rabbits and hares look alike, with long ears and strong back legs. Rabbits are born without fur, but hares are born with fur and open eyes.",
    "what they are like at birth",
    ["the length of their ears", "the strength of their legs"],
  ],
  [
    "Both the Arctic and the Antarctic are icy and cold. The Arctic is an ocean surrounded by land, but the Antarctic is land surrounded by ocean.",
    "whether they are land or ocean",
    ["how cold they are", "whether they are icy"],
  ],
  [
    "Butterflies and moths both have wings covered in tiny scales. Most butterflies fly during the day, while most moths fly at night.",
    "the time of day they fly",
    ["what covers their wings", "whether they have wings"],
  ],
  [
    "Both the violin and the cello have four strings and are played with a bow. A violin is held under the chin, while a cello stands on the floor.",
    "how they are held",
    ["the number of strings", "whether a bow is used"],
  ],
  [
    "Both bees and wasps can sting. Bees have fuzzy bodies and collect pollen, while wasps have smooth bodies and hunt other insects.",
    "what their bodies are like and what they eat",
    ["whether they can sting", "whether they are insects"],
  ],
  [
    "Mars and Earth both have seasons and polar ice caps. Earth has thick air and liquid oceans, but Mars has thin air and no oceans.",
    "their air and water",
    ["whether they have seasons", "whether they have ice caps"],
  ],
];

const structureBank: readonly ChoiceItem[] = [
  [
    "First, the farmer plows the field. Next, she plants the seeds in rows. After several weeks of watering, she finally harvests the corn.",
    "sequence",
    ["compare and contrast", "problem and solution"],
  ],
  [
    "Too many cars crowded the streets near the school every morning. To fix this, the town started a walking group led by parents. Now far fewer cars come.",
    "problem and solution",
    ["sequence", "description"],
  ],
  [
    "Because the winter was very dry, the forest floor was covered with dead leaves. As a result, a small spark started a large fire.",
    "cause and effect",
    ["compare and contrast", "description"],
  ],
  [
    "Both ponds and lakes are bodies of still water. However, lakes are deeper, and sunlight cannot reach their bottoms, while it reaches the bottom of a pond.",
    "compare and contrast",
    ["sequence", "cause and effect"],
  ],
  [
    "The giant panda has thick black-and-white fur. Its round face has black patches around the eyes. It has strong jaws and a special thumb for gripping bamboo.",
    "description",
    ["problem and solution", "sequence"],
  ],
  [
    "Our classroom was too noisy for reading. We decided to make a quiet corner with pillows and a rug, and now students read there in peace.",
    "problem and solution",
    ["cause and effect", "compare and contrast"],
  ],
  [
    "Heavy rains fell for a week. The soil on the hill became soaked, so a large section slid down and blocked the road.",
    "cause and effect",
    ["description", "sequence"],
  ],
  [
    "Cats sleep much of the day, while dogs are usually awake when their owners are. Cats often like to be alone, but most dogs enjoy company.",
    "compare and contrast",
    ["description", "problem and solution"],
  ],
  [
    "The Statue of Liberty stands on an island in New York Harbor. It is made of copper that has turned green. The statue holds a torch in her raised right hand.",
    "description",
    ["cause and effect", "sequence"],
  ],
];

const structureWhy = new Map<string, string>([
  ["sequence", "It tells steps or events in order, with words such as *first, next* and *finally*."],
  ["problem and solution", "It names a problem and then tells how it was solved."],
  ["cause and effect", "It tells why something happened, with words such as *because* and *as a result*."],
  ["compare and contrast", "It tells how two things are alike and different, with words such as *both, however* and *while*."],
  ["description", "It tells what something is like, detail by detail, with no order of time or reasons."],
]);
const structureWhyZh = new Map<string, string>([
  ["sequence", "它按顺序讲述步骤或事件，用了 *first, next, finally* 这样的词。"],
  ["problem and solution", "它先提出一个问题，再说明怎样解决。"],
  ["cause and effect", "它说明事情发生的原因，用了 *because, as a result* 这样的词。"],
  ["compare and contrast", "它说明两样东西的异同，用了 *both, however, while* 这样的词。"],
  ["description", "它一个细节一个细节地描述某样东西，没有时间顺序，也没有因果。"],
]);

const solutionBank: readonly ChoiceItem[] = [
  [
    "Deer kept eating the vegetables in the Parks' garden. Mr. Park built a tall fence around it, and the vegetables grew safely all summer.",
    "Building a tall fence",
    ["Planting more vegetables", "Feeding the deer"],
  ],
  [
    "The class pet fish kept getting sick because the tank was dirty. The students made a chart so that a different pair cleaned the tank each week.",
    "Taking turns cleaning the tank with a chart",
    ["Buying a new fish for the tank every few weeks", "Moving the tank"],
  ],
  [
    "Many people in the village had to walk hours to get water. Volunteers dug a well in the center of the village, so water was close to every home.",
    "Digging a well in the village",
    ["Walking for hours", "Buying bottled water from a truck in the next town"],
  ],
  [
    "Lucy kept forgetting her homework at home. She began packing her bag every night before bed and setting it by the door.",
    "Packing her bag each night",
    ["Asking for more time", "Doing her homework at school"],
  ],
  [
    "The playground got so muddy after rain that no one could play. The school spread wood chips over the dirt, and the mud stayed underneath.",
    "Spreading wood chips over the dirt",
    ["Closing the playground", "Waiting for it to dry"],
  ],
  [
    "Birds kept flying into the library's big glass windows. The librarians stuck bird shapes on the glass so the birds could see it and fly around.",
    "Putting bird shapes on the windows",
    ["Removing the windows", "Feeding the birds far from the building every morning"],
  ],
  [
    "The team's old bus broke down before every away game. The families held a bake sale and raised enough money to repair it.",
    "Holding a bake sale to pay for repairs",
    ["Canceling the away games", "Walking to the games"],
  ],
  [
    "Sam's little brother could not reach the sink to wash his hands. Sam and his dad built a sturdy wooden step for him.",
    "Building a wooden step",
    ["Washing his hands for him", "Moving the sink"],
  ],
];

const structures: readonly Structure[] = ["sequence", "problem and solution", "cause and effect", "compare and contrast", "description"];

const recordMainIdea = infoRecords.map((r): ChoiceItem => [r.text, r.main, [r.detail, r.general]]);
const recordTitle = infoRecords.map((r): ChoiceItem => [r.text, r.title, [...r.badTitles]]);
const recordSupport = infoRecords.map((r): ChoiceItem => [`Main idea: ${r.main}`, r.detail, [r.general, r.aside]]);
const recordSummary = infoRecords.map((r): ChoiceItem => [r.text, r.summary, [r.detail, r.opinion]]);
const recordStructure = infoRecords.map((r, i): ChoiceItem => {
  const others = structures.filter((s) => s !== r.structure);
  return [r.text, r.structure, [others[i % 4]!, others[(i + 1) % 4]!]];
});
const recordCause = causeRecords.map(([text, cause, effect, detail]): ChoiceItem => [text, cause, [effect, detail]]);
const recordEffect = causeRecords.map(([text, cause, effect, , opposite]): ChoiceItem => [text, effect, [cause, opposite]]);

/** Say gives the feedback for a wrong option, in English and Chinese. */
type Say = (wrong: string, right: string, shown: string, position: number) => readonly [string, string];

const pick = (
  question: [string, string],
  bank: readonly ChoiceItem[],
  en: (right: string) => string,
  zh: (right: string) => string,
  not: Say,
) =>
  choiceGenerator(
    t(question[0], question[1]),
    bank,
    (right) => t(en(right), zh(right)),
    (wrong, right, shown, position) => t(...not(wrong, right, shown, position)),
  );

/** meaning looks up the feedback for a wrong label; a label with no entry is a mistake in the bank. */
const meaning =
  (says: Readonly<Record<string, readonly [string, string]>>): Say =>
  (wrong) => {
    const said = says[wrong];
    if (!said) throw new Error(`no feedback for the label ${wrong}`);
    return said;
  };

const mainIdeaNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [
        `*${wrong}* is one detail from the paragraph. The main idea is what all the details together are about.`,
        `*${wrong}* 只是段落里的一个细节。主旨是所有细节合起来讲的内容。`,
      ]
    : [
        `*${wrong}* is a general fact that the paragraph does not explain. Its details add up to something more specific.`,
        `*${wrong}* 是段落并没有展开说明的泛泛事实。段落的细节合起来讲的是更具体的内容。`,
      ];

const titleNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [
        `“${wrong}” matches only one small part of the text, not what the whole paragraph is about.`,
        `“${wrong}”只对应文中的一小部分，不能概括整段文字。`,
      ]
    : [
        `“${wrong}” points to a related or outside subject instead of the main idea of this text.`,
        `“${wrong}”指向的是相关或题外的话题，而不是这段文字的主旨。`,
      ];

const supportNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [
        `“${wrong}” is a general fact about the topic, but it does not prove the main idea.`,
        `“${wrong}”只是关于这个话题的一般事实，并不能证明主旨。`,
      ]
    : [
        `“${wrong}” may be true on its own, yet it drifts away from the main idea instead of backing it up.`,
        `“${wrong}”本身也许是真的，但它偏离了主旨，没有起到支持作用。`,
      ];

const summaryNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [
        `“${wrong}” gives only one small detail and leaves out the rest of the text.`,
        `“${wrong}”只说了其中一个小细节，漏掉了全文的其他要点。`,
      ]
    : [
        `“${wrong}” adds an opinion or outside idea that the text does not state—a summary sticks to the text's key points.`,
        `“${wrong}”加入了原文没有的个人看法或题外内容——概括只能忠实保留原文要点。`,
      ];

const featureNot = meaning({
  "the table of contents": [
    "**The table of contents** lists the chapters in order with their first pages. It does not explain words, pictures or exact topics.",
    "**the table of contents（目录）**按顺序列出章节和起始页码，不解释词语、图片或具体的话题。",
  ],
  "a caption": [
    "**A caption** only explains the photo or picture it sits under.",
    "**a caption（图片说明）**只解释它下面或旁边的那张照片或图画。",
  ],
  "the glossary": [
    "**The glossary** gives the meanings of special words, and nothing else.",
    "**the glossary（词汇表）**只给出专门词语的意思。",
  ],
  "a heading": ["**A heading** only tells what the one section below it is about.", "**a heading（小标题）**只说明它下面那一节讲什么。"],
  "the index": [
    "**The index** lists topics in alphabetical order with their pages. It does not show the chapters in order or explain words.",
    "**the index（索引）**按字母顺序列出话题和页码，不按顺序列章节，也不解释词语。",
  ],
});

/** featureName names the feature an item asks about, whether it is shown alone or with the book it belongs to. */
const featureName = (shown: string) => (shown.includes(",") ? shown.slice(0, shown.indexOf(",")) : `the ${shown}`);

const featureJobNot: Say = (wrong, _right, shown, position) =>
  position === 0
    ? [
        `“${wrong}” describes a different text feature's job, not what ${featureName(shown)} is for.`,
        `“${wrong}”描述的是另一种文本特征的作用，而不是 ${featureName(shown)} 的用途。`,
      ]
    : [
        `That is not what ${featureName(shown)} does—“${wrong}” belongs to another part of a book.`,
        `这不是 ${featureName(shown)} 的功能——“${wrong}”属于书里的另一部分。`,
      ];

const signalNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [
        `*${wrong}* does not show time order—it links ideas in a different way (such as a reason or contrast).`,
        `*${wrong}* 不表示时间顺序——它表示的是其他关系（如原因或对比）。`,
      ]
    : [
        `Putting *${wrong}* in the blank breaks the sequence; look for a word that tells *when* the next step happens.`,
        `把 *${wrong}* 填进空格会打断顺序；要找说明下一步“何时”发生的词。`,
      ];

const firstNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [
        `“${wrong}” happened later in time—check words like *before*, *earlier*, and *had* to see what came first.`,
        `“${wrong}”在时间上发生得更晚——留意 *before*、*earlier* 和 *had*，找出最先发生的事。`,
      ]
    : [
        `“${wrong}” was not the first event; trace the timeline backward from the earliest clue in the passage.`,
        `“${wrong}”不是最先发生的事件；根据文中最早的时间线索往回推一遍。`,
      ];

const causeNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [`*${wrong}* is the effect, what happened. The cause is why it happened.`, `*${wrong}* 是结果，即发生了什么。原因是它为什么会发生。`]
    : [
        `*${wrong}* is a detail of the sentence, but it did not make anything happen.`,
        `*${wrong}* 是句子里的一个细节，但它没有导致任何事情发生。`,
      ];

const effectNot: Say = (wrong, _right, _shown, position) =>
  position === 0
    ? [
        `*${wrong}* is the cause, what started things. The effect is what happened because of it.`,
        `*${wrong}* 是原因，是事情的起点。结果是因此发生的事。`,
      ]
    : [
        `*${wrong}* is the opposite of what the text tells. Reread what happened after the cause.`,
        `*${wrong}* 与文中所说的正好相反。重读原因之后发生了什么。`,
      ];

const compareWordNot = meaning(
  Object.fromEntries([
    ...["Similarly", "also", "in the same way"].map((w) => [
      w,
      [
        `*${w}* shows that two things are alike, but the sentences here tell how they differ.`,
        `*${w}* 表示两样东西相似，而这里的句子讲的是它们的不同。`,
      ],
    ]),
    ...["However", "but", "unlike", "instead"].map((w) => [
      w,
      [
        `*${w}* shows a difference, but the sentences here tell how two things are alike.`,
        `*${w}* 表示不同，而这里的句子讲的是两样东西的相似之处。`,
      ],
    ]),
    ...["Next", "First", "After", "and then", "first", "next"].map((w) => [
      w,
      [`*${w}* tells time order, not how two things compare.`, `*${w}* 表示时间顺序，而不是两样东西的比较。`],
    ]),
    ...["Because of", "so", "because", "as a result"].map((w) => [
      w,
      [`*${w}* tells a cause or an effect, not how two things compare.`, `*${w}* 表示原因或结果，而不是两样东西的比较。`],
    ]),
  ]),
);

const differenceNot: Say = (wrong) => [
  `*${wrong}* is something the two share, not a difference. Look for the words that show a contrast, such as *but* or *while*.`,
  `*${wrong}* 是两者的共同点，而不是不同点。找找表示对比的词，比如 *but* 或 *while*。`,
];

const solutionNot: Say = (wrong) => [
  `*${wrong}* is not what the people in the text did. Find the action someone took, and what changed after it.`,
  `*${wrong}* 不是文中的人所做的事。找出有人采取的行动，以及之后发生了什么变化。`,
];

/** informationalReadingTopics are the topics of reading informational texts: main ideas, features and structures. */
export const informationalReadingTopics: readonly TopicDef[] = [
  {
    id: "main-idea",
    title: t("Main Idea", "主旨"),
    summary: t("What a paragraph is mostly about, and the title that fits it.", "段落主要讲什么，以及适合它的标题。"),
    intro: t(
      "A paragraph about sea otters describes how they sleep, eat, and carry babies—all while floating on their backs. Finding the main idea means seeing the one big point that ties every sentence together, and choosing a title that names it.",
      "一段写海獭的文字讲到它们漂在背上睡觉、吃东西、抱着幼崽。找主旨就是要看出把每一句话串联起来的那个中心意思，并选出一个能概括全文的标题。",
    ),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "main-idea-of-a-paragraph",
        t("The Main Idea of a Paragraph", "段落的主旨"),
        t(
          "The **main idea** is what a paragraph is mostly about. Every sentence should connect to it. To find it, ask what all the sentences have in common. A single detail is too narrow to be the main idea, and a general fact about the subject is too broad, because it could fit many other paragraphs.\n\n> **Watch out.** Do not pick a sentence just because it appears in the paragraph—one detail is too narrow, and a broad fact about the topic is too wide.",
          "**主旨**是段落主要讲的内容，每个句子都应与它相关。要找主旨，就问所有句子有什么共同点。单个细节太窄，不能作为主旨；关于这个话题的一般事实又太宽，因为它也适用于许多别的段落。\n\n> **注意。**不要只因为某句话在段中出现过就选它——单个细节太窄，泛泛的事实又太宽。",
        ),
        pick(
          ["What is the main idea of this paragraph?", "这段话的主旨是什么？"],
          [...mainIdeaBank, ...recordMainIdea],
          (right) =>
            `**${right}** Every sentence in the paragraph connects to this big idea.\n\n**Check.** Test each sentence of the paragraph against **${right}**—every detail fits under it, not just one sentence.`,
          (right) =>
            `**${right}** 段落里的每个句子都指向这个中心意思。\n\n**检验。**把段落里的每一句逐一对照 **${right}**——每个细节都归属于它，而不只是其中一句。`,
          mainIdeaNot,
        ),
      ),
      point(
        "choosing-a-title",
        t("Choosing a Title", "选择标题"),
        t(
          "A good title names the main idea in a few words. Choose the one that covers the whole text. A title about only one detail leaves the rest out, and a title about a related subject points the reader somewhere else.\n\n> **Watch out.** A word from the passage can show up in a wrong title—make sure the title fits the *whole* paragraph, not just one word in it.",
          "好标题用几个词点出主旨。选择能概括全文的那一个。只关于一个细节的标题漏掉了其余内容；关于相关话题的标题会把读者引向别处。\n\n> **注意。**错误标题里也可能出现文中的词——要确认标题概括的是*整段话*，而不只是里面的某一个词。",
        ),
        pick(
          ["Which title fits this text best?", "哪个标题最适合这段文字？"],
          [...titleBank, ...recordTitle],
          (right) =>
            `**${right}** names what the whole text is about.\n\n**Check.** Imagine seeing **${right}** at the top of a page—every sentence in the passage belongs right under that heading.`,
          (right) =>
            `**${right}** 点出了全文讲的内容。\n\n**检验。**想象 **${right}** 印在文章最上方——段里的每一句话都正好属于这个标题下面。`,
          titleNot,
        ),
      ),
    ],
  },
  {
    id: "supporting-details",
    title: t("Supporting Details and Summaries", "支持细节与概括"),
    summary: t(
      "Details that back up a main idea, and a summary that keeps only the important points.",
      "支持主旨的细节，以及只保留要点的概括。",
    ),
    intro: t(
      "If the main idea is *Owls are skilled night hunters*, the detail *Their large eyes let in a great deal of light* backs it up—while *Owls are a kind of bird* does not. Good readers separate strong supporting details from side facts and sum up a text in a single clean sentence.",
      "如果主旨是 *Owls are skilled night hunters*，那么 *Their large eyes let in a great deal of light* 就能证明它，而 *Owls are a kind of bird* 不能。好读者既能挑出真正支持主旨的细节，也能用简练的话概括全文。",
    ),
    prerequisites: ["main-idea"],
    encompasses: [{ topic: "main-idea", weight: 0.3 }],
    xp: 12,
    knowledgePoints: [
      point(
        "finding-support",
        t("Finding Support", "找出支持的细节"),
        t(
          "A **supporting detail** gives a fact, reason or example that shows the main idea is true. A sentence can be true and about the same subject and still not support the idea: *Owls are a kind of bird* is true, but it does not show that owls are skilled hunters.\n\n> **Watch out.** Do not pick a sentence just because it is true or mentions the same animal or place—ask whether it *proves* the main idea.",
          "**支持细节**提供能证明主旨的事实、理由或例子。一个句子可能是真的、也和同一话题有关，却不支持主旨：*Owls are a kind of bird* 是真的，但它并不能说明猫头鹰是熟练的猎手。\n\n> **注意。**不要只因为一句话是真的或提到了同一个话题就选它——要问它能不能*证明*主旨。",
        ),
        pick(
          ["Which detail supports the main idea?", "哪个细节支持这个主旨？"],
          [...supportBank, ...recordSupport],
          (right) =>
            `“${right}” gives concrete evidence that the main idea is true.\n\n**Check.** Read the main idea and then add *because* + “${right}”—it directly explains or proves the point.`,
          (right) => `“${right}”给出了证明主旨的具体依据。\n\n**检验。**把主旨和“${right}”用“因为”连起来读——它直接解释或证明了这个观点。`,
          supportNot,
        ),
      ),
      point(
        "best-summary",
        t("The Best Summary", "最好的概括"),
        t(
          "A **summary** tells the most important points of a text in a few words of your own. It covers the whole text, not just one part, and it leaves out small details and your opinions.\n\n> **Watch out.** Reject any summary that sneaks in opinion words (*most beautiful*, *best of all*) or mentions only one sentence from the passage.",
          "**概括**用自己的话简短说出文本最重要的内容。它涵盖全文而不只是一部分，并省去小细节和个人看法。\n\n> **注意。**排除夹带个人看法（如 *most beautiful*、*best of all*）或只挑出文中一句话的选项。",
        ),
        pick(
          ["Which is the best summary of this text?", "哪一项是对这段文字最好的概括？"],
          [...summaryBank, ...recordSummary],
          (right) =>
            `“${right}” captures the key points of the whole text briefly and without opinions.\n\n**Check.** Check two things: does it cover the beginning, middle, and end of the passage, and is it free of personal opinions? Yes to both.`,
          (right) =>
            `“${right}”简短概括了全文的要点，而且不带个人看法。\n\n**检验。**检查两件事：它是不是涵盖了一头一尾的主要内容？里面是不是没有个人评价？两项都符合。`,
          summaryNot,
        ),
      ),
    ],
  },
  {
    id: "text-features",
    title: t("Text Features", "文本特征"),
    summary: t(
      "Glossaries, indexes, captions, headings, maps and charts, and what each is for.",
      "词汇表、索引、图注、标题、地图和图表，以及它们各自的用途。",
    ),
    intro: t(
      "Need to look up the word *larva* in a science book? Flip to the glossary. Need the exact page about frogs? Check the index. Nonfiction text features are built-in shortcuts that help you find information fast.",
      "在科学书里想查 *larva* 的意思？翻到词汇表。想找讲青蛙的页码？查索引。说明文里的各种文本特征就像内置的快捷工具，能帮你迅速找到信息。",
    ),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "where-to-look",
        t("Where to Look", "到哪里找"),
        t(
          "Books and articles have parts that help you find information. The **table of contents** lists chapters in order at the front; the **index** lists topics alphabetically at the back; the **glossary** gives the meanings of special words. A **caption** explains a picture, and a **heading** names a section. Maps, charts, diagrams and timelines show information as pictures.\n\n> **Watch out.** Do not mix up the **table of contents** (chapters in order at the front), the **index** (alphabetical topics with page numbers at the back), and the **glossary** (word meanings).",
          "书和文章有帮助你查找信息的部分。**目录**在书前按顺序列出章节；**索引**在书后按字母顺序列出话题；**词汇表**解释专门词语的意思。**图注**说明图片，**小标题**点明一节的内容。地图、图表、示意图和时间线用图来展示信息。\n\n> **注意。**不要混淆**目录**（书前按顺序列章节）、**索引**（书后按字母列话题和页码）和**词汇表**（查词义）。",
        ),
        pick(
          ["Which text feature should you use?", "你应该使用哪种文本特征？"],
          [...featureBank, ...moreFeatureBank],
          (right) =>
            `Use **${right}**. It is built for exactly this kind of search.\n\n**Check.** Match what you need (a word meaning, a page number, chapter order, a picture note, or visual data) directly to **${right}**.`,
          (right) =>
            `用 **${right}**。它正是为这类查找而设的。\n\n**检验。**把你要找的信息（词义、页码、章节顺序、图片说明或图示数据）直接对照 **${right}** 的用途。`,
          featureNot,
        ),
      ),
      point(
        "what-a-feature-does",
        t("What Each Feature Does", "每种特征的作用"),
        t(
          "Each feature has one job. Telling them apart saves time: to learn a word, go to the glossary; to find a page, go to the index; to see what a section covers, read its heading.\n\n> **Watch out.** Match the feature's exact job—a **caption** explains a photo, whereas a **heading** names a section of text.",
          "每种特征都有自己的作用。分清它们能节省时间：查词义去词汇表，找页码去索引，想知道一节讲什么就看它的小标题。\n\n> **注意。**分清每种特征的准确作用——**图注**说明照片或插图，**小标题**点明一节文字的主题。",
        ),
        pick(
          ["What does this text feature do?", "这种文本特征有什么作用？"],
          [...featureJobBank, ...moreFeatureJobBank],
          (right) =>
            `${right}\n\n**Check.** Picture opening a nonfiction book to this feature—its layout does exactly this job and not the jobs of the other two choices.`,
          (right) => `${right}\n\n**检验。**想象在科普书里翻到这个部分——它的样子正好完成这项工作，而不是另外两个选项说的事。`,
          featureJobNot,
        ),
      ),
    ],
  },
  {
    id: "sequence-in-texts",
    title: t("Sequence", "顺序"),
    summary: t("Words that show time order, and working out what happened first.", "表示时间顺序的词，以及判断先发生了什么。"),
    intro: t(
      "*Maya mailed the letter on Friday. She had written it on Wednesday and bought a stamp on Thursday.* Even when a writer tells events out of order, time words like *before*, *earlier*, and *had* let you put them back in true time order.",
      "*Maya mailed the letter on Friday. She had written it on Wednesday and bought a stamp on Thursday.* 即使作者没有按先后顺序讲述，*before*、*earlier*、*had* 这样的时间词也能帮你还原真正的先后顺序。",
    ),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "time-order-words",
        t("Time-Order Words", "表示时间顺序的词"),
        t(
          "Writers show the order of steps and events with words such as *first, next, then, after that, before, once, as soon as* and *finally*. Words such as *because* show a reason and *however* shows a contrast, so they do not fit where an order of time is meant.\n\n> **Watch out.** Check what the blank connects—do not pick a reason word (*because*) or a contrast word (*however*, *although*) when the sentence is moving from one step in time to the next.",
          "作者用 *first, next, then, after that, before, once, as soon as, finally* 这样的词表示步骤和事件的顺序。*because* 表示原因，*however* 表示转折，所以在需要表示时间顺序的地方不合适。\n\n> **注意。**看清空格前后是什么关系——句子在按时间推进时，不要选表示原因（*because*）或转折（*however*、*although*）的词。",
        ),
        pick(
          ["Which word or words complete the sequence?", "哪个词能补全这个顺序？"],
          [...signalBank, ...moreSignalBank],
          (right) =>
            `**${right}** shows the order of time between the two steps.\n\n**Check.** Read both sentences with **${right}** in the blank—it tells *when* the next event happens, not why or in contrast.`,
          (right) =>
            `**${right}** 表示两步之间的时间顺序。\n\n**检验。**把 **${right}** 填进空格把两句连起来读——它说明下一步“何时”发生，而不是原因或转折。`,
          signalNot,
        ),
      ),
      point(
        "what-happened-first",
        t("What Happened First", "先发生了什么"),
        t(
          "Events are not always told in the order they happened. Words such as *before, earlier, had* and *ago* can point back to something that came first: in *We ate lunch. Earlier, we had gone swimming*, the swimming came first even though it is told second.\n\n> **Watch out.** Do not automatically pick the first event mentioned in the first sentence—always look for flashbacks signaled by *earlier*, *before that*, or *had*.",
          "事件并不总按发生的顺序讲述。*before, earlier, had, ago* 这样的词可以指回先发生的事：在 *We ate lunch. Earlier, we had gone swimming* 中，游泳先发生，尽管它在后面才讲。\n\n> **注意。**不要想当然地选第一句最先提到的事——一定要留意 *earlier*、*before that* 或 *had* 引出的倒叙。",
        ),
        pick(
          ["Which of these happened first?", "下面哪件事最先发生？"],
          [...firstBank, ...moreFirstBank],
          (right) =>
            `“${right}” came first in time.\n\n**Check.** Put all three events on a mental timeline using time words like *before*, *earlier*, and *had*—this event sits at the very start.`,
          (right) => `“${right}”在时间上最先发生。\n\n**检验。**用 *before*、*earlier*、*had* 等线索在脑中画一条时间线——这件事排在最前面。`,
          firstNot,
        ),
      ),
    ],
  },
  {
    id: "cause-and-effect-in-texts",
    title: t("Cause and Effect", "因果"),
    summary: t("Finding why something happened and what happened because of it.", "找出事情发生的原因和由此产生的结果。"),
    intro: t(
      "When a storm knocks down power lines, homes lose electricity for two days: the storm is the **cause**, and losing electricity is the **effect**. Spotting what made something happen—and what followed—helps you follow any explanation.",
      "暴风雨刮倒电线，山谷里的房子停电两天：暴风雨是**原因**，停电是**结果**。分清是什么引起事情、又带来了什么后果，就能读懂各种说明文字。",
    ),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "finding-the-cause",
        t("Finding the Cause", "找出原因"),
        t(
          "A **cause** is why something happens; an **effect** is what happens. Words such as *because, since, due to* and *as a result of* come right before a cause, while *so* comes right before an effect. The cause is not always told first: in *The milk went sour because it was left out*, the cause comes second.\n\n> **Watch out.** Do not swap cause and effect—ask *why did it happen?* to find the cause, even if it appears at the end of the sentence.",
          "**原因**是事情为什么发生，**结果**是发生了什么。*because, since, due to, as a result of* 这样的词后面紧跟原因，而 *so* 后面紧跟结果。原因不一定先讲：在 *The milk went sour because it was left out* 中，原因在后。\n\n> **注意。**不要把原因和结果颠倒——问一句“它为什么会发生？”找到的就是原因，哪怕它写在句末。",
        ),
        pick(
          ["What is the cause?", "原因是什么？"],
          [...causeBank, ...recordCause],
          (right) =>
            `“${right}” is the cause—it is what made the other event happen.\n\n**Check.** Test it with *Because “${right.replace(/\.$/, "")}” …*—the rest of the sentence follows naturally as the result.`,
          (right) =>
            `“${right}”是原因——正是它导致了另一件事的发生。\n\n**检验。**用“因为${right.replace(/\.$/, "")}，所以……”套进原句——另一件事正好顺理成章地作为结果接在后面。`,
          causeNot,
        ),
      ),
      point(
        "finding-the-effect",
        t("Finding the Effect", "找出结果"),
        t(
          "To find an effect, ask *what happened because of this?* One cause can lead to an effect, and that effect can be the cause of another, like a row of falling dominoes. The effect must follow from the cause in the text, not just come after it.\n\n> **Watch out.** Do not pick the starting cause itself—look for what changed *as a result* of it.",
          "要找结果，就问 *因为这件事，发生了什么？* 一个原因导致一个结果，这个结果又可能是另一件事的原因，就像一排倒下的多米诺骨牌。结果必须是文中由原因引起的，而不只是在它之后发生。\n\n> **注意。**不要选成了开头的原因本身——要找*因此*发生的变化。",
        ),
        pick(
          ["What is the effect?", "结果是什么？"],
          [...effectBank, ...recordEffect],
          (right) =>
            `“${right}” is the effect—it happened as a result of what came first.\n\n**Check.** Ask *what happened because of the first event?* The passage directly answers: “${right}”`,
          (right) =>
            `“${right}”是结果——它是由前面那件事引发的。\n\n**检验。**问一句“因为第一件事，后来发生了什么？”原文直接回答：“${right}”`,
          effectNot,
        ),
      ),
    ],
  },
  {
    id: "compare-and-contrast-in-texts",
    title: t("Compare and Contrast", "比较与对比"),
    summary: t(
      "Words that show likeness and difference, and finding how two things differ.",
      "表示相同和不同的词，以及找出两样东西的差异。",
    ),
    intro: t(
      "*Both* frogs and toads lay eggs in water, *whereas* frogs usually have smooth skin and toads have bumpy skin. Signal words point straight to likenesses and differences as you read.",
      "*Both* frogs and toads lay eggs in water, *whereas* frogs usually have smooth skin and toads have bumpy skin。信号词能帮你一眼分辨文中是在写相同点还是不同点。",
    ),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "alike-and-different-words",
        t("Words for Alike and Different", "表示相同和不同的词"),
        t(
          "Words such as *both, like, likewise, similarly* and *too* show that things are alike. Words such as *unlike, but, however, while, in contrast* and *on the other hand* show that they differ. Read both sides of the blank to see which is meant.\n\n> **Watch out.** Do not pick a time or cause word (like *next* or *because*)—first decide whether the two sides match or contrast.",
          "*both, like, likewise, similarly, too* 这样的词表示相同。*unlike, but, however, while, in contrast, on the other hand* 这样的词表示不同。读空格两边的内容，看看要表达的是哪一种。\n\n> **注意。**不要误选表示时间或原因的词（如 *next*、*because*）——先判断空格两边是相同还是相反。",
        ),
        pick(
          ["Which word or words complete the sentence?", "哪个词能补全句子？"],
          [...compareWordBank, ...moreCompareWords.map(([item]) => item)],
          (right) =>
            alikeWords.has(right)
              ? `**${right}** fits, because the two parts of the sentence tell how things are alike.\n\n**Check.** Compare both sides of the blank—they share the same trait, which matches a likeness word like **${right}**.`
              : `**${right}** fits, because the two parts of the sentence tell how things differ.\n\n**Check.** Compare both sides of the blank—they point in opposite directions, which matches a contrast word like **${right}**.`,
          (right) =>
            alikeWords.has(right)
              ? `**${right}** 合适，因为句子两部分说的是相同之处。\n\n**检验。**对照空格两边——两者拥有相同的特点，正符合表示相同的词 **${right}**。`
              : `**${right}** 合适，因为句子两部分说的是不同之处。\n\n**检验。**对照空格两边——两者指向相反的特点，正符合表示对比的词 **${right}**。`,
          compareWordNot,
        ),
      ),
      point(
        "finding-a-difference",
        t("Finding a Difference", "找出不同之处"),
        t(
          "A comparison often tells how two things are alike first and then how they differ. Keep the two lists apart: a way in which both things are the same cannot be a difference.\n\n> **Watch out.** Do not pick a true fact from the text if it applies to *both* subjects—the answer must be a point where the two do *not* match.",
          "比较时往往先讲两样东西的相同之处，再讲不同之处。把两类内容分开：两者相同的方面不可能是差异。\n\n> **注意。**就算某个选项符合原文，只要它对*两者*都成立，就不是不同之处——答案必须是两者不一致的地方。",
        ),
        pick(
          ["According to the text, how are the two things different?", "根据文中所说，这两样东西有什么不同？"],
          [...differenceBank, ...moreDifferenceBank],
          (right) =>
            `They differ in **${right}**.\n\n**Check.** Test **${right}** against both subjects in the text—it splits them apart, whereas the other options hold true for both.`,
          (right) =>
            `它们的不同在于 **${right}**。\n\n**检验。**把 **${right}** 对照文中的两个对象——它把两者区分开了，而其他选项对两者都同样成立。`,
          differenceNot,
        ),
      ),
    ],
  },
  {
    id: "text-structures",
    title: t("Text Structures", "文本结构"),
    summary: t(
      "Sequence, cause and effect, compare and contrast, problem and solution, and description.",
      "顺序、因果、比较与对比、问题与解决、描述。",
    ),
    intro: t(
      "An article about volcanoes might list eruption steps in order (sequence), explain why magma rises (cause and effect), or compare shield and cinder-cone volcanoes (compare and contrast). Recognizing a text's structure helps you predict and organize what you read.",
      "同样写火山的文章，可能按喷发步骤展开（顺序）、解释岩浆为何上升（因果），或对比不同火山（比较与对比）。认出文本结构，能帮你更快梳理文章脉络。",
    ),
    prerequisites: ["sequence-in-texts", "cause-and-effect-in-texts", "compare-and-contrast-in-texts"],
    encompasses: [
      { topic: "sequence-in-texts", weight: 0.2 },
      { topic: "cause-and-effect-in-texts", weight: 0.2 },
      { topic: "compare-and-contrast-in-texts", weight: 0.2 },
    ],
    xp: 12,
    knowledgePoints: [
      point(
        "naming-the-structure",
        t("Naming the Structure", "判断结构"),
        t(
          "Informational texts are built in a few common ways. **Sequence** tells events or steps in order. **Cause and effect** tells why things happen. **Compare and contrast** tells how things are alike and different. **Problem and solution** names a problem and how it was solved. **Description** tells what something is like, one detail after another. The signal words you already know point to the structure.\n\n> **Watch out.** Do not pick *sequence* just because a text has two events—look at the *main job* of the whole passage (explaining *why*, comparing two things, solving a trouble, or listing traits).",
          "说明性文本有几种常见的结构。**顺序**按次序讲事件或步骤。**因果**讲事情为什么发生。**比较与对比**讲事物的异同。**问题与解决**提出问题并说明如何解决。**描述**一个细节接一个细节地说明事物的样子。你已经学过的信号词能指明结构。\n\n> **注意。** 不要只因文中有先后两件事就选“顺序”——要看整段文字的*主要组织方式*（是讲原因、做对比、解决问题，还是列举特征）。",
        ),
        choiceGenerator(
          t("Which structure does this text use?", "这段文字用的是哪种结构？"),
          [...structureBank, ...recordStructure],
          (right) =>
            t(
              `**${right}**. ${structureWhy.get(right) ?? ""}\n\n**Check.** Scan the passage for its signal words and ask what the whole paragraph mainly does—both point to **${right}**.`,
              `**${right}**。${structureWhyZh.get(right) ?? ""}\n\n**检验。** 找出文中的信号词，再问整段话主要在干什么——两方面都指向 **${right}**。`,
            ),
          (wrong) =>
            t(
              `A **${wrong}** text would do this: ${structureWhy.get(wrong) ?? ""} Check whether this text really does.`,
              `**${wrong}** 结构的文本会这样写：${structureWhyZh.get(wrong) ?? ""}看看这段文字是否真是如此。`,
            ),
        ),
      ),
      point(
        "problem-and-solution",
        t("Problem and Solution", "问题与解决"),
        t(
          "In a problem-and-solution text, first find the problem: what was wrong or hard? Then find what someone **did** about it. The solution is an action that makes the problem go away, not a part of the problem itself.\n\n> **Watch out.** Do not pick a sentence that only repeats the trouble or states a wish—the solution must be the concrete *action* taken to fix the problem.",
          "在问题与解决结构的文本中，先找出问题：什么不对劲或有困难？再找出有人**做了**什么。解决办法是让问题消失的行动，而不是问题本身的一部分。\n\n> **注意。** 不要选只是重复困难或表达愿望的选项——解决办法必须是为消除问题而采取的具体*行动*。",
        ),
        pick(
          ["What was the solution to the problem?", "问题是怎样解决的？"],
          [...solutionBank, ...moreSolutionBank],
          (right) =>
            `**${right}** is what was done, and it made the problem go away.\n\n**Check.** Ask: after **${right}** happened, did the original trouble get fixed? Yes—that confirms it is the solution.`,
          (right) =>
            `**${right}** 是采取的行动，它解决了问题。\n\n**检验。** 问一句：采取 **${right}** 之后，原来的麻烦解决了吗？解决了——这证实它就是解决办法。`,
          solutionNot,
        ),
      ),
    ],
  },
];
