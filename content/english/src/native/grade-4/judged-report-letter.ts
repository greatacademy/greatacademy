// Grade 4: writing judged by a model, a report of two paragraphs on a biome and a persuasive letter about saving energy.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "./judged-kit.ts";
import { after } from "./prior.ts";

/** reportBank asks for a report of two paragraphs under headings, each paragraph on one part of a biome. */
const reportBank: readonly WritingItem[] = [
  {
    task: "Write a report of two paragraphs about the desert. Give the first paragraph the heading Desert Plants and the second the heading Desert Animals.",
    model:
      "Desert Plants\nThe desert is one of the driest places on Earth, but many plants live there. A cactus stores water in its thick stem, and its sharp spines protect it from thirsty animals. Some desert plants have roots that spread wide just under the ground to catch every drop of rain.\n\nDesert Animals\nDesert animals have their own ways to survive the heat. Many are nocturnal, which means they are active at night. For example, the fennec fox sleeps in a cool burrow all day and hunts after sunset. Plants and animals alike have found clever ways to live where water is scarce.",
  },
  {
    task: "Write a report of two paragraphs about the rainforest. Give the first paragraph the heading The Canopy and the second the heading The Forest Floor.",
    model:
      "The Canopy\nThe rainforest has several layers, and the busiest is the canopy. The canopy is the thick roof of leaves formed by the treetops. Monkeys, parrots and tree frogs live here, and many of them never touch the ground.\n\nThe Forest Floor\nFar below, the forest floor is dark and damp, because the canopy blocks most of the sunlight. Fallen leaves rot quickly and feed the soil. Ants, beetles and large animals such as tapirs search for food among the roots. From top to bottom, every layer of the rainforest is full of life.",
  },
  {
    task: "Write a report of two paragraphs about the tundra. Give the first paragraph the heading Land and Weather and the second the heading Life on the Tundra.",
    model:
      "Land and Weather\nThe tundra is a cold, treeless land near the Arctic. Its winters are long and dark, and its summers last only about two months. Under the surface lies permafrost, ground that stays frozen all year, so tall trees cannot put down deep roots.\n\nLife on the Tundra\nEven so, many living things make the tundra their home. Low plants such as mosses and lichens grow close to the ground, out of the wind. Caribou travel across the tundra in huge herds, and arctic foxes grow thick white fur for winter. Life on the tundra is hard, but it is never empty.",
  },
  {
    task: "Write a report of two paragraphs about the polar oceans. Give the first paragraph the heading Ice and Water and the second the heading Animals of the Ice.",
    model:
      "Ice and Water\nThe polar oceans lie at the top and the bottom of the Earth. Much of their surface freezes into sea ice in winter. Huge icebergs, which are mountains of ice that break off glaciers, float in the water, and most of each iceberg is hidden below the surface.\n\nAnimals of the Ice\nMany animals depend on the ice. Seals rest on floating ice and dive for fish. Polar bears hunt the seals, and a layer of blubber, or thick fat, keeps them warm. Without the ice, these animals would lose their home.",
  },
  {
    task: "Write a report of two paragraphs about the savanna. Give the first paragraph the heading Wet and Dry Seasons and the second the heading Grazers and Hunters.",
    model:
      "Wet and Dry Seasons\nThe savanna is a wide grassland with only a few trees, found in places such as East Africa. It has two seasons. In the wet season, heavy rain makes the grass grow tall and green. In the dry season, there is almost no rain for months, and the rivers shrink.\n\nGrazers and Hunters\nThe grass feeds huge herds of grazers, animals that eat grass, such as zebras and wildebeest. Lions and cheetahs hunt these grazers. When the dry season comes, many herds travel hundreds of kilometers to find water. The seasons shape every part of life on the savanna.",
  },
  {
    task: "Write a report of two paragraphs about mountains. Give the first paragraph the heading Climbing Higher and the second the heading Living Up High.",
    model:
      "Climbing Higher\nThe higher you climb a mountain, the colder it gets. Forests grow on the lower slopes, but above a certain height, called the tree line, trees cannot grow. Near the top there is only rock, snow and thin air with less oxygen.\n\nLiving Up High\nAnimals that live high in the mountains are built for the cold. Mountain goats have hooves that grip steep rock, and snow leopards have thick fur and wide paws that work like snowshoes. From the forests below to the icy peaks, a mountain holds many different worlds.",
  },
  {
    task: "Write a report of two paragraphs about coral reefs. Give the first paragraph the heading What a Reef Is and the second the heading Life on the Reef.",
    model:
      "What a Reef Is\nA coral reef looks like rock, but it is built by tiny animals called corals. Each coral makes a hard skeleton, and over thousands of years these skeletons pile up into a reef. Reefs grow in warm, clear, shallow seas, such as the waters off Australia.\n\nLife on the Reef\nReefs cover only a small part of the ocean, yet about a quarter of all sea creatures live on them. Clownfish hide in sea anemones, and sea turtles feed on the sponges. A healthy reef is one of the most crowded places on the planet.",
  },
  {
    task: "Write a report of two paragraphs about temperate forests. Give the first paragraph the heading Four Seasons and the second the heading Getting Ready for Winter.",
    model:
      "Four Seasons\nTemperate forests grow in places with four seasons, such as much of Europe and North America. Many of their trees are deciduous, which means they lose their leaves in autumn. In spring, new leaves grow, and the forest turns green again.\n\nGetting Ready for Winter\nWhen winter comes, the animals of the forest find ways to survive. Squirrels bury nuts to eat later, some birds fly south, and bears sleep through the coldest months. Each season brings changes, and the forest and its animals change with it.",
  },
  {
    task: "Write a report of two paragraphs about wetlands. Give the first paragraph the heading What Wetlands Are and the second the heading Why Wetlands Matter.",
    model:
      "What Wetlands Are\nA wetland is land that is covered with shallow water for at least part of the year. Marshes, swamps and bogs are all kinds of wetlands. Reeds, grasses and water lilies grow there, and frogs, herons and turtles find food among them.\n\nWhy Wetlands Matter\nWetlands help people too. They soak up heavy rain like a sponge, which helps to stop floods. They also clean water as it slowly flows through their plants. For example, one wetland in Florida cleans water for thousands of homes. Protecting wetlands protects the animals and the towns around them.",
  },
  {
    task: "Write a report of two paragraphs about the taiga, the great northern forest. Give the first paragraph the heading Trees of the Taiga and the second the heading Animals of the Taiga.",
    model:
      "Trees of the Taiga\nThe taiga is the largest forest on land, stretching across Russia, Canada and Scandinavia. Most of its trees are conifers, such as pines and spruces, which keep their needles all year. Their cone shape lets heavy snow slide off without breaking the branches.\n\nAnimals of the Taiga\nThe animals of the taiga must survive long, snowy winters. Moose wade through deep snow on their long legs, and lynx hunt snowshoe hares, which turn white in winter to hide. The taiga is cold and quiet, but it is home to many hardy animals.",
  },
  {
    task: "Write a report of two paragraphs about the Sahara. Give the first paragraph the heading Sand and Sun and the second the heading People of the Sahara.",
    model:
      "Sand and Sun\nThe Sahara is the largest hot desert in the world, about the size of the United States. In the day, the temperature can climb above forty degrees. Some of its sand dunes are taller than a forty-story building, and they slowly move with the wind.\n\nPeople of the Sahara\nPeople have lived in the Sahara for thousands of years. Some are herders who move with their camels and goats from one oasis to the next. An oasis is a place in the desert where water comes up from under the ground. Life in the Sahara depends on finding water.",
  },
  {
    task: "Write a report of two paragraphs about grasslands. Give the first paragraph the heading A Sea of Grass and the second the heading Animals of the Grasslands.",
    model:
      "A Sea of Grass\nGrasslands are wide, flat lands where grass grows instead of trees. They get more rain than deserts but not enough for forests. The prairies of North America and the steppes of Asia are both grasslands, and in summer their grass can grow taller than a child.\n\nAnimals of the Grasslands\nMany animals live among the grass. Prairie dogs dig long tunnels under the ground, and hawks circle above, watching for them. Long ago, millions of bison grazed the prairies. Grasslands may look empty, but they are full of life.",
  },

  {
    task: "Write a report of two paragraphs about the ocean shore. Give the first paragraph the heading Tides and the second the heading Tide Pools.",
    model:
      "Tides\nThe ocean shore changes twice every day because of tides. A tide is the rise and fall of the sea. At high tide, waves cover the sand and rocks. At low tide, the water pulls back and leaves wet beaches behind.\n\nTide Pools\nWhen the tide goes out, small pools of seawater stay trapped between the rocks. These tide pools are home to crabs, sea stars and tiny fish. Sea anemones close up like flowers to keep from drying out. A tide pool is like a little ocean that waits for the sea to return.",
  },
  {
    task: "Write a report of two paragraphs about caves. Give the first paragraph the heading How Caves Form and the second the heading Life in the Dark.",
    model:
      "How Caves Form\nMany caves form when rainwater slowly dissolves rock called limestone. Over thousands of years, the water carves tunnels and rooms under the ground. Drips of water leave behind minerals that grow into icicle shapes called stalactites.\n\nLife in the Dark\nDeep inside a cave, there is no sunlight at all. Some cave fish have no eyes because they do not need them. Bats sleep in caves during the day and fly out at night to hunt insects. Even in total darkness, caves are full of life.",
  },
  {
    task: "Write a report of two paragraphs about rivers. Give the first paragraph the heading Where Rivers Begin and the second the heading Where Rivers End.",
    model:
      "Where Rivers Begin\nMost rivers begin high in the mountains. Melting snow and rain trickle down the slopes and join together into small streams. As more streams meet, the water grows into a river that flows downhill.\n\nWhere Rivers End\nAt the end of its journey, a river reaches a lake or the sea. This place is called the mouth of the river. There, the river drops the sand and mud it has carried, which can build new land called a delta. A river is always moving from its start to its end.",
  },
  {
    task: "Write a report of two paragraphs about the Arctic tundra in summer. Give the first paragraph the heading Long Days and the second the heading Summer Visitors.",
    model:
      "Long Days\nIn the Arctic summer, the sun shines almost all day and night. The top layer of frozen ground melts, and small flowers and mosses grow quickly. The tundra turns green for only a few short weeks.\n\nSummer Visitors\nMany animals travel to the tundra in summer. Caribou walk hundreds of miles to eat the fresh plants. Birds such as geese fly in to build nests and raise their chicks. When the cold returns, most of these visitors leave again.",
  },
  {
    task: "Write a report of two paragraphs about volcanic islands. Give the first paragraph the heading How the Islands Grew and the second the heading Plants Arrive.",
    model:
      "How the Islands Grew\nSome islands are the tops of volcanoes that rose from the ocean floor. Hot melted rock, called lava, poured out again and again. It cooled and hardened until it built a mountain tall enough to rise above the waves. Hawaii was made this way.\n\nPlants Arrive\nAt first, a volcanic island is bare black rock. Then seeds arrive, carried by wind, waves and birds. Ferns and grasses grow in the cracks, and slowly soil forms. After many years, the island becomes green and full of life.",
  },
  {
    task: "Write a report of two paragraphs about ponds. Give the first paragraph the heading Plants of the Pond and the second the heading Animals of the Pond.",
    model:
      "Plants of the Pond\nA pond is a small body of still water. Water lilies float on top with their wide, flat leaves. Tall reeds and cattails grow along the edges, and tiny green plants called algae drift in the water.\n\nAnimals of the Pond\nMany animals make their home in or near a pond. Frogs lay eggs that hatch into tadpoles. Dragonflies zoom above the water, and ducks paddle on the surface. A pond is a busy place for plants and animals alike.",
  },
  {
    task: "Write a report of two paragraphs about the African rainforest. Give the first paragraph the heading Layers of Trees and the second the heading Gorillas of the Forest.",
    model:
      "Layers of Trees\nThe rainforest of central Africa grows in layers. Giant trees reach high above the rest, and below them the thick canopy blocks most of the sunlight. On the dark forest floor, only plants that need little light can grow.\n\nGorillas of the Forest\nMountain and lowland gorillas live in this forest. They eat leaves, stems and fruit, and they build new nests to sleep in every night. Gorillas live in family groups led by a large male called a silverback. The forest gives them all the food and shelter they need.",
  },
  {
    task: "Write a report of two paragraphs about glaciers. Give the first paragraph the heading What a Glacier Is and the second the heading Glaciers Shape the Land.",
    model:
      "What a Glacier Is\nA glacier is a huge, slow river of ice. It forms when snow piles up year after year and presses down into ice. Glaciers are found on high mountains and near the North and South Poles.\n\nGlaciers Shape the Land\nAs a glacier moves, it scrapes the ground beneath it. It carries rocks and pushes soil along. Over thousands of years, glaciers carved deep valleys and left behind lakes when they melted. Many lakes we see today were made by glaciers.",
  },
];

/** reportFactsBank asks for a report of two paragraphs that develops its points with facts and a definition or an example. */
const reportFactsBank: readonly WritingItem[] = [
  {
    task: "Write a report of two paragraphs about how animals survive in the Arctic, each under a heading. Use at least one definition or example.",
    model:
      "Staying Warm\nThe Arctic is one of the coldest places on Earth, and its animals have special ways to keep warm. Polar bears have blubber, a thick layer of fat under the skin, and fur that traps heat. Arctic foxes curl their bushy tails over their noses when they sleep.\n\nFinding Food\nFood is hard to find in the long Arctic winter. Polar bears wait beside holes in the ice for seals to come up to breathe. Some animals, such as snow geese, fly south when winter comes. Every Arctic animal has a plan for surviving the cold.",
  },
  {
    task: "Write a report of two paragraphs about rainforest plants, each under a heading. Use at least one definition or example.",
    model:
      "Reaching for Light\nIn the rainforest, plants compete for sunlight. Tall trees grow up to sixty meters to reach it. Vines climb up their trunks, and epiphytes, which are plants that grow on other plants, sit high on the branches. Orchids, for example, cling to tree bark.\n\nPlants That Help People\nMany rainforest plants are useful to people. Chocolate comes from the seeds of the cacao tree, and rubber comes from the sap of the rubber tree. Some medicines are also made from rainforest plants. When rainforests are cut down, these useful plants are lost too.",
  },
  {
    task: "Write a report of two paragraphs about how desert animals find water, each under a heading. Use at least one definition or example.",
    model:
      "Water from Food\nIn the desert, rain may not fall for months, so animals must find water in other ways. Many get it from their food. The kangaroo rat, for example, almost never drinks; it gets nearly all its water from the seeds it eats.\n\nSaving Water\nDesert animals are also good at saving water. Camels can lose a lot of water without getting sick and then drink more than a hundred liters at once. Many animals are nocturnal, which means they come out at night, when it is cooler and they lose less water. Saving water keeps them alive.",
  },
  {
    task: "Write a report of two paragraphs about life in the ocean's deep sea, each under a heading. Use at least one definition or example.",
    model:
      "A Dark, Cold World\nThe deep sea begins about two hundred meters below the surface, where sunlight cannot reach. The water is very cold, and the weight of the water above presses down hard. No plants can grow there because there is no light.\n\nMaking Their Own Light\nMany deep-sea animals make their own light. This is called bioluminescence. The anglerfish, for example, has a glowing lure on its head that attracts smaller fish close enough to eat. In a world without sunlight, light is a powerful tool.",
  },
  {
    task: "Write a report of two paragraphs about why the rainforest is important, each under a heading. Use at least one definition or example.",
    model:
      "A Home for Living Things\nRainforests cover a small part of the Earth, but about half of the world's plants and animals live in them. A single tree in the Amazon can be home to hundreds of kinds of insects. Many animals, such as jaguars and sloths, live nowhere else.\n\nHelping the Whole Planet\nRainforests also help everyone on Earth. Their trees take in carbon dioxide and give out oxygen, the gas we need to breathe. They also make rain that falls far away. Protecting rainforests helps to protect the whole planet.",
  },
  {
    task: "Write a report of two paragraphs about how cactuses survive, each under a heading. Use at least one definition or example.",
    model:
      "Storing Water\nA cactus is a plant that is built to store water. When it rains, its roots soak up as much water as they can, and the cactus stores it in its thick, swollen stem. The giant saguaro, for example, can hold hundreds of liters.\n\nProtecting Itself\nA cactus also protects the water it has saved. Instead of leaves, it has spines, which are sharp, thin needles that lose very little water and keep thirsty animals away. A waxy skin keeps the water inside. With these tricks, a cactus can live for years in the dry desert.",
  },
  {
    task: "Write a report of two paragraphs about animals that migrate, each under a heading. Use at least one definition or example.",
    model:
      "What Migration Is\nTo migrate means to travel from one place to another as the seasons change. Many animals migrate to find food, warmth or a safe place to have their young. Some journeys are short, but others cross whole oceans.\n\nAmazing Journeys\nSome migrations are very long. The arctic tern, for example, flies from the Arctic to the Antarctic and back every year, about seventy thousand kilometers. Wildebeest on the savanna travel in huge herds following the rain. These journeys are some of the greatest in the animal world.",
  },
  {
    task: "Write a report of two paragraphs about how a desert changes between day and night, each under a heading. Use at least one definition or example.",
    model:
      "The Burning Day\nIn the day, the desert sun beats down on the sand. With no clouds to block it, the ground can grow hot enough to burn bare feet. Most animals hide in burrows or in the shade of rocks until the heat passes.\n\nThe Cold Night\nAt night, the desert cools quickly, because there are no clouds to hold in the heat. In some deserts, the temperature drops below freezing. This is when nocturnal animals, animals that are active at night, come out. Scorpions, owls and foxes hunt under the stars.",
  },
  {
    task: "Write a report of two paragraphs about how people live in cold climates, each under a heading. Use at least one definition or example.",
    model:
      "Homes for the Cold\nPeople who live in cold places build homes that keep the heat in. In the Arctic, the Inuit once built igloos, which are domes made of blocks of snow. Snow traps air, so an igloo stays much warmer inside than outside.\n\nClothes and Food\nWarm clothes are just as important. Coats of animal fur and boots of sealskin keep out the wind and the wet. People also eat foods rich in fat, such as fish and seal meat, which give the body energy to stay warm. In every way, life is shaped by the cold.",
  },
  {
    task: "Write a report of two paragraphs about the animals of the rainforest canopy, each under a heading. Use at least one definition or example.",
    model:
      "Moving Through the Trees\nThe canopy is the thick layer of treetops in a rainforest, and many animals never leave it. Spider monkeys swing from branch to branch using their long tails like an extra arm. Flying frogs glide between trees on wide, webbed feet.\n\nFinding Food High Up\nThe canopy is full of food. Fruit, nuts and flowers grow in the sunlight at the top of the trees. Toucans use their huge, light beaks to pick fruit, and sloths chew leaves slowly all day. For these animals, the treetops are both a home and a pantry.",
  },
  {
    task: "Write a report of two paragraphs about permafrost, each under a heading. Use at least one definition or example.",
    model:
      "Frozen Ground\nPermafrost is ground that stays frozen for at least two years in a row. It lies under much of the tundra in places such as Alaska, Canada and Siberia. In summer, only the top layer of soil thaws, and the ground below stays as hard as stone.\n\nWhy Permafrost Matters\nPermafrost holds ancient things. Scientists have found the frozen bodies of woolly mammoths in it, kept for thousands of years. As the Earth grows warmer, some permafrost is melting, and roads and houses built on it can crack and sink. What happens to permafrost affects people and the whole planet.",
  },
  {
    task: "Write a report of two paragraphs about how plants of the tundra survive, each under a heading. Use at least one definition or example.",
    model:
      "Staying Small\nThe tundra is cold and windy, so its plants stay small. Most grow close to the ground, out of the strongest wind. Lichens, which are made of a fungus and a tiny plant living together, cover the rocks like crusts of paint.\n\nA Short Summer\nTundra plants must grow quickly in the short summer. For about two months, the sun shines almost all day and night. Flowers such as the arctic poppy bloom fast and turn to follow the sun. By the time the snow returns, their seeds are ready for the next year.",
  },

  {
    task: "Write a report of two paragraphs about how bears get ready for winter, each under a heading. Use at least one definition or example.",
    model:
      "Eating a Lot\nIn autumn, bears eat as much food as they can. They munch on berries, nuts and fish. A brown bear can gain more than a kilogram of weight a day. This extra fat will keep the bear alive during the winter.\n\nSleeping Through the Cold\nWhen the snow comes, bears crawl into a den, such as a cave or a hollow log. They go into a deep sleep called hibernation, which means resting for a long time while the body slows down. Their hearts beat more slowly, and they do not eat for months.",
  },
  {
    task: "Write a report of two paragraphs about how ocean animals hide, each under a heading. Use at least one definition or example.",
    model:
      "Changing Colors\nMany ocean animals hide by blending in. This is called camouflage, which means having colors or shapes that match the surroundings. For example, an octopus can change the color of its skin in less than a second to look like rock or sand.\n\nHiding in Plain Sight\nOther animals use their shape to stay safe. A leafy sea dragon looks like floating seaweed. Flatfish lie on the sea floor and cover themselves with sand. Hiding helps these animals escape hungry predators.",
  },
  {
    task: "Write a report of two paragraphs about how volcanoes affect people, each under a heading. Use at least one definition or example.",
    model:
      "Danger From Volcanoes\nWhen a volcano erupts, it can be very dangerous. Lava can burn homes, and clouds of ash can cover whole towns. For example, in the year 79, the volcano Vesuvius buried the Roman city of Pompeii under ash.\n\nGifts From Volcanoes\nVolcanoes also help people. Volcanic ash makes soil rich, so farmers can grow good crops nearby. Some countries, such as Iceland, use the heat underground to warm homes. This kind of energy is called geothermal energy, which means heat from inside the Earth.",
  },
  {
    task: "Write a report of two paragraphs about why bees are important, each under a heading. Use at least one definition or example.",
    model:
      "Making Food Grow\nBees are important because they pollinate plants. To pollinate means to carry pollen from one flower to another so the plant can make fruit and seeds. Apples, almonds and strawberries all need bees to grow.\n\nBees in Danger\nToday, many bees are in trouble. Some chemicals used on farms can harm them, and there are fewer wild flowers for them to visit. People can help by planting flowers and not using sprays in their gardens. Without bees, many of our favorite foods would disappear.",
  },
  {
    task: "Write a report of two paragraphs about how penguins live in Antarctica, each under a heading. Use at least one definition or example.",
    model:
      "Built for the Cold\nAntarctica is the coldest place on Earth, but emperor penguins live there all year. They have thick feathers and a layer of fat to keep warm. In fierce storms, they stand close together in a big group called a huddle and take turns in the warm middle.\n\nRaising Chicks\nEmperor penguin fathers keep the egg warm on their feet for about two months while the mothers hunt at sea. When the mothers return, they feed the chicks with fish. Working together helps the penguins survive the freezing winter.",
  },
  {
    task: "Write a report of two paragraphs about how a desert oasis supports life, each under a heading. Use at least one definition or example.",
    model:
      "What an Oasis Is\nAn oasis is a green place in the desert where there is water. The water usually comes from under the ground and bubbles up as a spring. Date palms and other plants grow around it.\n\nA Place to Stop\nFor thousands of years, oases have been important to travelers. Camel caravans crossing the Sahara stopped at oases to drink and rest. Birds and animals visit them too. In a land of sand, an oasis is a place where life gathers.",
  },
  {
    task: "Write a report of two paragraphs about how earthworms help the soil, each under a heading. Use at least one definition or example.",
    model:
      "Moving Through Soil\nEarthworms spend their lives tunneling through the soil. Their tunnels let air and water reach the roots of plants. A single field can hold more than a million earthworms. They are like tiny farmers working underground.\n\nMaking Soil Rich\nEarthworms eat dead leaves and bits of plants. What comes out of their bodies is called castings, which are full of nutrients that help plants grow. For example, gardeners often add worms to compost to turn kitchen scraps into rich soil.",
  },
  {
    task: "Write a report of two paragraphs about how mangrove forests protect coasts, each under a heading. Use at least one definition or example.",
    model:
      "Trees in Salt Water\nMangroves are trees that grow along tropical coasts in salty water. Their roots stick up out of the mud like stilts. These roots hold the trees steady when the tide comes in and goes out.\n\nShields for the Shore\nMangrove forests protect the coast from storms. Their thick roots slow down big waves and stop the land from washing away. This is called preventing erosion, which means stopping land from being worn away. Fish and crabs also shelter among the roots.",
  },
];

/** letterBank asks for a persuasive letter asking for one change that saves energy. */
const letterBank: readonly WritingItem[] = [
  {
    task: "Write a letter to your principal asking the school to turn off computers at the end of every school day.",
    model:
      "Dear Principal Lee,\n\nI am writing to ask that our school turn off all its computers at the end of every school day. Right now, many computers in the library stay on all night. First, this wastes energy: one school in our town saved four hundred dollars a year by switching its computers off. Second, the saved money could buy new books. Our class would be happy to make reminder signs.\n\nThank you for considering my idea.\n\nYours sincerely,\nMaya Chen",
  },
  {
    task: "Write a letter to your town council asking it to replace the old streetlights with LED lights.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask you to replace the old streetlights on Main Street with LED lights. LED lights use much less electricity than old bulbs, so the town would spend less on its energy bill. They also last about twenty-five times longer, so workers would not need to change them so often. That money could be used for our parks.\n\nThank you for reading my letter. I hope you will vote for this change.\n\nSincerely,\nLeo Martins",
  },
  {
    task: "Write a letter to your principal asking for solar panels on the school roof.",
    model:
      "Dear Mrs. Okafor,\n\nI would like to ask you to put solar panels on our school roof. Our roof is large and flat, and it gets sun all day. Solar panels turn sunlight into electricity without making any smoke, so our school would be cleaner. A school near ours saved a third of its electricity bill after it added panels. Students could also learn about energy by watching how much power the panels make.\n\nThank you for your time.\n\nYours sincerely,\nAisha Patel",
  },
  {
    task: "Write a letter to your principal asking the school to keep classroom doors and windows closed when the heating is on.",
    model:
      "Dear Principal Garcia,\n\nI am writing to ask that every class keep its doors and windows closed when the heating is on. In our building, many windows stay open on cold days, and the warm air escapes outside. This means the heaters must work harder and use more energy. If we kept the windows shut, the school would save money and our rooms would stay warmer. My class could check the windows at the end of each day.\n\nThank you for listening.\n\nSincerely,\nTom Becker",
  },
  {
    task: "Write a letter to your town council asking for a safe bike path to the school, so fewer families drive.",
    model:
      "Dear Town Council,\n\nI am asking you to build a safe bike path from the park to our school. Every morning, about two hundred cars drive children to school, and each one burns fuel. Many families have told our class they would cycle if there were a safe path. A bike path would save fuel, cut down on smoke near the school and help children get exercise.\n\nThank you for thinking about my request. I hope to ride my bike to school soon.\n\nSincerely,\nNina Kowalski",
  },
  {
    task: "Write a letter to your principal asking the school to switch off the lights in empty classrooms.",
    model:
      "Dear Mr. Thompson,\n\nI am writing to ask that we switch off the lights whenever a classroom is empty. During lunch and recess, many rooms stay lit with no one inside. Lights left on in empty rooms can waste about a tenth of a school's electricity. If every class chose one student to turn off the lights, we could save energy and money without any cost at all. My class would be glad to start first.\n\nThank you for your help.\n\nYours sincerely,\nSam Ito",
  },
  {
    task: "Write a letter to your town council asking it to put timers on the lights of the town library.",
    model:
      "Dear Members of the Council,\n\nI would like to ask you to put timers on the lights of our town library. When I walk past at night, the lights are often still on long after the library has closed. A timer would turn them off automatically at closing time. This would save electricity every night of the year and lower the library's bills, so there would be more money for new books.\n\nThank you for reading my idea.\n\nSincerely,\nGrace Mbeki",
  },
  {
    task: "Write a letter to your principal asking for a school recycling program for cans and paper.",
    model:
      "Dear Principal Novak,\n\nI am writing to ask you to start a recycling program for cans and paper at our school. Right now, all our cans and paper go into the trash. Making a can from recycled metal uses far less energy than making a new one. Our cafeteria throws away about a hundred cans every day, so recycling them would save a lot of energy. My class could collect the bins every Friday.\n\nThank you for considering my request.\n\nYours sincerely,\nOmar Haddad",
  },
  {
    task: "Write a letter to your principal asking the school to replace old light bulbs with LED bulbs.",
    model:
      "Dear Mrs. Fischer,\n\nI am writing to ask that our school replace its old light bulbs with LED bulbs. Old bulbs turn most of their energy into heat instead of light, which wastes electricity. LED bulbs use much less energy and last many years longer. Although they cost a little more at first, they save money over time. Changing the bulbs in just our hallway would make a real difference.\n\nThank you for your time and attention.\n\nSincerely,\nBen Adeyemi",
  },
  {
    task: "Write a letter to your town council asking it to plant trees around the town's buildings to keep them cool in summer.",
    model:
      "Dear Town Council,\n\nI am writing to ask you to plant trees around the town hall and the library. In summer, these buildings run their air conditioners all day, which uses a lot of electricity. Trees give shade, and the ground under a tree can be ten degrees cooler than in the sun. With more shade, the buildings would need less cooling and the town would save energy.\n\nThank you for considering my idea. Our class would love to help plant the trees.\n\nSincerely,\nLily Ramos",
  },
  {
    task: "Write a letter to your principal asking students to walk or cycle to school one day each week.",
    model:
      "Dear Principal Wright,\n\nI am writing to ask that our school hold a Walk to School Day every Wednesday. Many families drive to school, even when they live only a few blocks away. Each car trip burns fuel and adds smoke to the air near our gate. If even half the families walked one day a week, we would save hundreds of car trips every month. Walking is also good exercise for students.\n\nThank you for reading my letter.\n\nYours sincerely,\nKai Andersen",
  },
  {
    task: "Write a letter to your town council asking it to add insulation to the old community center.",
    model:
      "Dear Members of the Town Council,\n\nI am asking you to add insulation to the walls and roof of the community center. In winter, the building is always cold, even with the heaters on all day. Insulation keeps heat inside a building, so the heaters would not have to work so hard. A house with good insulation can use about half as much energy for heating. This change would save money and make the center warmer for everyone.\n\nThank you for your time.\n\nSincerely,\nRosa Lindqvist",
  },

  {
    task: "Write a letter to your principal asking for a school vegetable garden that uses rainwater.",
    model:
      "Dear Principal Ortiz,\n\nI am writing to ask that our school build a small vegetable garden watered with rainwater. First, we could collect rain from the roof in barrels instead of using tap water, which saves water and the energy used to pump it. Second, students would learn how food grows and could eat fresh vegetables at lunch. My class would be glad to plant the seeds and look after the garden.\n\nThank you for considering my idea.\n\nYours sincerely,\nLeo Park",
  },
  {
    task: "Write a letter to your town council asking it to switch off the lights in empty office buildings at night.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to make sure the lights in empty office buildings are switched off at night. When I walk home with my family in the evening, many offices are lit up with no one inside. This wastes a lot of electricity. Turning the lights off would save money and make the night sky darker, which also helps birds that fly at night. Please think about asking building owners to use timers.\n\nThank you for considering my idea.\n\nYours sincerely,\nAisha Rahman",
  },
  {
    task: "Write a letter to your principal asking the school to use reusable water bottles instead of plastic ones.",
    model:
      "Dear Principal Novak,\n\nI am writing to ask that our school stop selling plastic water bottles and give every student a reusable one. Making plastic bottles uses a lot of energy and oil, and most of them are thrown away after one drink. If we fill reusable bottles at water fountains, we would make much less rubbish. Our class could design a school logo to print on the new bottles.\n\nThank you for considering my idea.\n\nYours sincerely,\nSam Okafor",
  },
  {
    task: "Write a letter to your town council asking it to add more bike racks in the town center.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to put more bike racks in the town center. Many families would cycle to the shops, but there is nowhere safe to lock a bike. More bike racks would encourage people to leave their cars at home. This would save fuel and make the air cleaner. I think the square by the library would be a perfect place to start.\n\nThank you for considering my idea.\n\nYours sincerely,\nHana Sato",
  },
  {
    task: "Write a letter to your principal asking the school to close the curtains on hot afternoons instead of turning on the air conditioning.",
    model:
      "Dear Principal Adams,\n\nI am writing to ask that teachers close the curtains on hot afternoons before turning on the air conditioning. The sun shines straight into our classrooms after lunch and makes them very warm. Closed curtains keep out much of that heat, so the air conditioners would not need to work so hard. This would save a lot of electricity in summer. Students could take turns being the class curtain helper.\n\nThank you for considering my idea.\n\nYours sincerely,\nDiego Ramos",
  },
  {
    task: "Write a letter to your town council asking it to start a used clothes swap day.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to hold a clothes swap day in the town hall once a month. Making new clothes uses a lot of water and energy. At a swap day, families could bring clothes that no longer fit and take home ones they need. This would save money and keep clothes out of the rubbish. My family would be happy to help set up the tables.\n\nThank you for considering my idea.\n\nYours sincerely,\nNora Kim",
  },
  {
    task: "Write a letter to your principal asking the school to print on both sides of the paper.",
    model:
      "Dear Principal Fischer,\n\nI am writing to ask that our school print on both sides of every sheet of paper. Our school uses many boxes of paper each month. Printing on both sides would cut the paper we use almost in half. Making paper takes trees, water and energy, so using less helps the planet and saves the school money. Our class could put reminder notes beside every printer.\n\nThank you for considering my idea.\n\nYours sincerely,\nBen Walker",
  },
  {
    task: "Write a letter to your town council asking it to replace the old school buses with electric buses.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to replace our old school buses with electric buses when they need to be changed. The old buses are noisy and blow out dark smoke at the bus stop. Electric buses make no smoke and are much quieter. They are also cheaper to run because electricity costs less than diesel fuel. Cleaner buses would mean healthier air for every student who waits at the stop.\n\nThank you for considering my idea.\n\nYours sincerely,\nPriya Nair",
  },
];

/** letterFactsBank asks for a persuasive letter whose reasons are backed by facts, written for its reader. */
const letterFactsBank: readonly WritingItem[] = [
  {
    task: "Write a letter to your principal asking the school to unplug machines such as printers and chargers over the weekend. Back your reasons with facts.",
    model:
      "Dear Principal Brown,\n\nI am writing to ask that our school unplug its printers, chargers and other machines every Friday afternoon. Many machines use electricity even when they are switched off but still plugged in. Our class counted forty such machines in the school. Unplugging them for the weekend would save energy for two whole days each week, and the money saved could pay for art supplies.\n\nThank you for considering my request.\n\nYours sincerely,\nEmma Laurent",
  },
  {
    task: "Write a letter to your town council asking it to build wind turbines on the hill outside town. Back your reasons with facts.",
    model:
      "Dear Town Council,\n\nI am writing to ask you to build wind turbines on Windy Hill. The hill is the windiest place in our area, which makes it a good place for turbines. One large turbine can make enough electricity for about a thousand homes, and it makes no smoke. Our town could make its own clean energy instead of buying it from far away.\n\nThank you for reading my letter. I hope you will think about this idea.\n\nSincerely,\nDiego Silva",
  },
  {
    task: "Write a letter to your principal asking the school to set the heating one degree lower in winter. Back your reasons with facts.",
    model:
      "Dear Mr. Kim,\n\nI would like to ask that our school set the heating one degree lower this winter. Many classrooms are so warm that students take off their sweaters. Turning the heat down by just one degree can cut heating costs by about a tenth. That would save a lot of energy over a whole winter, and we would still be comfortable in our sweaters.\n\nThank you for thinking about my suggestion.\n\nYours sincerely,\nHana Sato",
  },
  {
    task: "Write a letter to your town council asking for more buses on the route to the school. Back your reasons with facts.",
    model:
      "Dear Members of the Council,\n\nI am writing to ask for more buses on Route 4, which goes past our school. The buses now come only once an hour, so most families drive instead. Our class did a survey and found that sixty families would take the bus if it came every twenty minutes. One full bus can take about forty cars off the road, which saves fuel and keeps the air cleaner.\n\nThank you for your time.\n\nSincerely,\nAva Johnson",
  },
  {
    task: "Write a letter to your principal asking the school to use natural light in classrooms on sunny days. Back your reasons with facts.",
    model:
      "Dear Principal Diaz,\n\nI am writing to ask that classrooms open their blinds and switch off the lights on sunny days. Our classrooms have big windows, but the blinds are usually closed and the lights are on. Lighting can use about a quarter of a school's electricity. Using sunlight instead would save energy, and some studies show that students feel more awake in natural light.\n\nThank you for reading my letter.\n\nYours sincerely,\nEli Cohen",
  },
  {
    task: "Write a letter to your town council asking it to fix the leaking pipes at the town pool, which waste heated water. Back your reasons with facts.",
    model:
      "Dear Town Council,\n\nI am writing to ask you to fix the leaking pipes at the town pool. The pool's water is heated, so every leak wastes both water and the energy used to warm it. A lifeguard told our class that the pool loses about a thousand liters a day. Fixing the pipes would save energy and money, and the pool could stay open longer.\n\nThank you for considering this. I hope the repairs can happen soon.\n\nSincerely,\nLucas Moreau",
  },
  {
    task: "Write a letter to your principal asking the school to start an energy team of students. Back your reasons with facts.",
    model:
      "Dear Mrs. Hughes,\n\nI am writing to ask you to start an energy team of students at our school. The team could check that lights, computers and heaters are turned off when they are not needed. In a school in our city, an energy team like this cut the electricity bill by nearly a fifth in one year. Our team would also teach other students how to save energy at home.\n\nThank you for your time.\n\nYours sincerely,\nZara Ahmed",
  },
  {
    task: "Write a letter to your town council asking it to turn off the fountain lights in the park after midnight. Back your reasons with facts.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask that the lights of the park fountain be turned off after midnight. The park closes at ten o'clock, so no one is there to see them. Yet the lights stay on until morning, every night of the year. That is more than two thousand hours of wasted light each year. A simple timer would fix this and save the town money.\n\nThank you for reading my letter.\n\nSincerely,\nPriya Sharma",
  },
  {
    task: "Write a letter to your principal asking the school to install water-saving taps that turn off by themselves. Back your reasons with facts.",
    model:
      "Dear Principal Evans,\n\nI am writing to ask that our school install taps that turn off by themselves. Many taps in our washrooms are left running, and the hot water also uses energy to heat. A tap that runs for one minute can waste about ten liters of water. Taps that shut off on their own would save water and the energy needed to warm it.\n\nThank you for considering my request.\n\nYours sincerely,\nMax Weber",
  },
  {
    task: "Write a letter to your town council asking it to put solar panels on the roof of the town library. Back your reasons with facts.",
    model:
      "Dear Town Council,\n\nI am writing to ask you to put solar panels on the roof of the town library. The library has a large, sunny roof that faces south, which is the best direction for panels. Solar panels make clean electricity from sunlight and cost almost nothing to run once they are in place. The library could also use the panels to teach visitors about clean energy.\n\nThank you for your time. I hope you will consider my idea.\n\nSincerely,\nOlivia Park",
  },
  {
    task: "Write a letter to your principal asking the school to use a clothesline instead of the dryer for the sports team's towels. Back your reasons with facts.",
    model:
      "Dear Mr. Ali,\n\nI am writing to ask that our school dry the sports team's towels on a clothesline instead of in the dryer. The dryer runs for hours every week, and dryers are among the machines that use the most electricity. On sunny days, towels dry outside in about two hours for free. A clothesline behind the gym would save energy and money all spring and summer.\n\nThank you for reading my letter.\n\nYours sincerely,\nJada Wilson",
  },
  {
    task: "Write a letter to your town council asking it to hold a yearly Energy Saving Week in town. Back your reasons with facts.",
    model:
      "Dear Members of the Council,\n\nI am writing to ask you to hold an Energy Saving Week in our town every spring. During the week, families could try to turn off lights, walk instead of drive and unplug machines. In another town, an event like this helped families cut their energy use by about a tenth that week, and many kept the habits afterward. It would also bring the town together.\n\nThank you for considering my idea.\n\nSincerely,\nNoah Bennett",
  },

  {
    task: "Write a letter to your principal asking the school to switch to LED lights in the gym. Back your reasons with facts.",
    model:
      "Dear Principal Morris,\n\nI am writing to ask that our school replace the old lights in the gym with LED lights. LED lights use about three quarters less electricity than old bulbs, and they can last more than ten times longer. Our gym has sixty lights that are on for most of the day, so the savings would be large. The money saved could buy new sports equipment.\n\nThank you for considering my idea.\n\nYours sincerely,\nOliver Grant",
  },
  {
    task: "Write a letter to your town council asking it to plant a row of trees along Main Street. Back your reasons with facts.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to plant a row of trees along Main Street. Trees give shade, and shady streets can be several degrees cooler in summer. Cooler streets mean that shops and homes need less air conditioning. One large tree can also soak up a lot of carbon dioxide every year.\n\nThank you for considering my idea.\n\nYours sincerely,\nLucia Fernandez",
  },
  {
    task: "Write a letter to your principal asking the school to start a walking school bus. Back your reasons with facts.",
    model:
      "Dear Principal Hughes,\n\nI am writing to ask that our school start a walking school bus, where a group of children walks to school together with a parent. In our class survey, more than half of us live less than one kilometer from school, yet most of us arrive by car. Every car trip burns fuel and adds smoke to the air. Walking together is safe, healthy and free.\n\nThank you for considering my idea.\n\nYours sincerely,\nKai Thompson",
  },
  {
    task: "Write a letter to your town council asking it to put recycling bins in every park. Back your reasons with facts.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to put recycling bins in every park. Last Saturday, my family counted thirty cans and bottles in the rubbish bins at River Park. Recycling one aluminum can saves enough energy to run a television for about three hours. With recycling bins, all those cans could be used again.\n\nThank you for considering my idea.\n\nYours sincerely,\nMei Lin",
  },
  {
    task: "Write a letter to your principal asking the school to turn the computer screens off during lunch. Back your reasons with facts.",
    model:
      "Dear Principal Evans,\n\nI am writing to ask that every class turn off its computer screens during the lunch break. A computer screen left on uses energy even when no one is looking at it. Our school has more than one hundred screens, and lunch lasts an hour. Switching them off every day would save hundreds of hours of electricity in a single school year.\n\nThank you for considering my idea.\n\nYours sincerely,\nJacob Silva",
  },
  {
    task: "Write a letter to your town council asking it to light the sports field with solar lights. Back your reasons with facts.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to use solar-powered lights at the town sports field. Solar lights collect energy from the sun during the day and shine at night without using electricity from the grid. They need no cables, so they are cheaper to put in. Many towns already use them in parks and on paths.\n\nThank you for considering my idea.\n\nYours sincerely,\nAmara Osei",
  },
  {
    task: "Write a letter to your principal asking the school to collect rainwater for the toilets. Back your reasons with facts.",
    model:
      "Dear Principal Wright,\n\nI am writing to ask that our school collect rainwater from the roof and use it to flush the toilets. Flushing toilets uses a large part of the water a school needs every day. Our town gets plenty of rain, and a big roof can collect thousands of liters in a single storm. Using rainwater would save clean drinking water and lower the school's water bill.\n\nThank you for considering my idea.\n\nYours sincerely,\nFelix Wagner",
  },
  {
    task: "Write a letter to your town council asking it to start a shared bicycle program. Back your reasons with facts.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask the council to start a shared bicycle program in our town. In cities that have shared bikes, many short trips are made by bike instead of by car. A car trip of three kilometers burns fuel and makes air pollution, but a bike trip makes none. Shared bikes would also help people who cannot afford their own.\n\nThank you for considering my idea.\n\nYours sincerely,\nZara Ahmed",
  },
];

/** reportLetterTopics4 are the judged writing topics of grade 4 for a report and a persuasive letter. */
export const reportLetterTopics4: readonly TopicDef[] = [
  {
    id: "writing-a-two-paragraph-report",
    title: t("Writing a Report of Two Paragraphs", "写两段式报告"),
    summary: t(
      "Write a report of two paragraphs on a biome, each under a heading, with facts grouped by paragraph, a definition or an example, and a closing sentence.",
      "写一篇关于某种生物群落的两段式报告：每段有小标题，事实按段落分组，包含一个定义或例子，并有结尾句。",
    ),
    intro: t(
      "A two-paragraph report on deserts splits its facts cleanly: *Desert Plants* holds cactuses and roots, while *Desert Animals* holds nocturnal hunters like the fennec fox. Clear headings and concrete facts or definitions help readers learn fast.",
      "一篇关于沙漠的两段式报告会把事实清楚地分成两块：*Desert Plants* 写仙人掌与根系，*Desert Animals* 写耳廓狐等夜行动物。清晰的小标题加上具体事实或定义，能让读者一目了然。",
    ),
    prerequisites: after("writing-a-fact-paragraph", "choosing-headings", "ordering-paragraphs"),
    encompasses: [
      { topic: "choosing-headings", weight: 0.2 },
      { topic: "ordering-paragraphs", weight: 0.2 },
    ],
    xp: 22,
    strand: "writing",
    criteria: ["g4-report-topic", "g4-report-grouped", "g4-report-facts", "g4-report-close"].map(criterion),
    knowledgePoints: [
      point(
        "two-paragraphs-under-headings",
        t("Two Paragraphs Under Headings", "小标题下的两个段落"),
        t(
          "A report of two paragraphs splits its topic into two parts. Each paragraph gets a **heading** that names its part, *Desert Plants* and *Desert Animals*, and keeps to it: a fact about animals does not belong in the paragraph about plants. The report opens by naming its topic and ends with a sentence that closes it.\n\n> **Watch out.** Do not let facts wander across headings—re-read each sentence and confirm it belongs under the heading above it.",
          "两段式报告把话题分成两部分。每一段都有一个说明这一部分内容的**小标题**，比如 *Desert Plants* 和 *Desert Animals*，并且只讲这一部分：关于动物的事实不应该放在讲植物的那一段。报告开头点明话题，结尾用一个句子收束。\n\n> **注意。** 不要让事实跑串到另一段——逐句重读，确认每句话都属于它上面的那个小标题。",
        ),
        writingGenerator(
          t("Write a report of two paragraphs in English, each under its heading.", "用英语写一篇两段式报告，每段都写在小标题下面。"),
          reportBank,
          ["g4-report-topic", "g4-report-grouped", "g4-report-close"],
          { minWords: 80, maxChars: 2400 },
          checkedPiece(
            "Verify that your report has two separate headings, that every fact sits under its matching heading, and that the final sentence closes the whole topic.",
            "核对你的报告有两个独立小标题、每条事实都放在对应小标题下，并且最后一句收束了整篇话题。",
          ),
        ),
      ),
      point(
        "facts-definitions-and-examples-in-a-report",
        t("Facts, Definitions and Examples in a Report", "报告中的事实、定义和例子"),
        t(
          "A report teaches. It gives **specific facts**, such as names and numbers, instead of only general statements. When it uses a word the reader may not know, it gives a **definition**: *Permafrost is ground that stays frozen all year.* When a point needs to be clear, it gives an **example**: *The arctic tern, for example, flies seventy thousand kilometers a year.*\n\n> **Watch out.** Do not drop a technical term like *blubber* or *bioluminescence* without explaining it—pair it with a short definition or concrete example.",
          "报告是用来传授知识的。它给出**具体的事实**，比如名称和数字，而不只是笼统的说法。用到读者可能不认识的词时，要给出**定义**：*Permafrost is ground that stays frozen all year.* 需要把观点说清楚时，要举**例子**：*The arctic tern, for example, flies seventy thousand kilometers a year.*\n\n> **注意。** 不要甩出 *blubber*、*bioluminescence* 这类专业词却不解释——给它配上一句简短定义或具体例子。",
        ),
        writingGenerator(
          t(
            "Write a report of two paragraphs in English, each under a heading of your own, with facts and at least one definition or example.",
            "用英语写一篇两段式报告，每段有你自己拟的小标题，包含事实和至少一个定义或例子。",
          ),
          reportFactsBank,
          ["g4-report-facts", "g4-report-grouped", "g4-report-close"],
          { minWords: 80, maxChars: 2400 },
          checkedPiece(
            "Underline at least one specific fact and at least one definition or example in your draft, and confirm both paragraphs stay under their own headings.",
            "在草稿中标出至少一条具体事实和至少一个定义或例子，并确认两段各自紧扣自己的小标题。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-persuasive-letter",
    title: t("Writing a Persuasive Letter", "写说服信"),
    summary: t(
      "Write a letter to a principal or a town council asking for one change that saves energy, with the request stated clearly, reasons backed by facts and a tone that suits the reader.",
      "给校长或镇议会写一封信，请求做出一项节约能源的改变：清楚地提出请求，用事实支持理由，语气适合读信的人。",
    ),
    intro: t(
      "Writing to a town council about switching to LED streetlights is very different from texting a friend: you open with a respectful greeting, state your request right away, and back it with real facts that make your case hard to ignore.",
      "给镇议会写信建议改用 LED 路灯，和给朋友发消息大不相同：开头用礼貌的称呼，开门见山提出请求，再用实打实的事实支撑理由，让对方难以忽视。",
    ),
    prerequisites: after("writing-a-friendly-letter", "writing-an-opinion-paragraph", "supporting-reasons-with-facts"),
    encompasses: [
      { topic: "writing-an-opinion-paragraph", weight: 0.3 },
      { topic: "supporting-reasons-with-facts", weight: 0.2 },
    ],
    xp: 22,
    strand: "writing",
    criteria: ["g4-letter-request", "w4-gives-reasons", "g4-letter-facts", "g4-letter-audience"].map(criterion),
    knowledgePoints: [
      point(
        "asking-for-one-change",
        t("Asking for One Change", "请求一项改变"),
        t(
          "A persuasive letter asks its reader to **do one thing**. Say it near the start, plainly: *I am writing to ask that our school turn off its computers every night.* Then give at least two reasons. Write as a letter, with a greeting (*Dear Principal Lee,*) and a closing (*Yours sincerely,*), and keep a polite tone: you are asking, not ordering.\n\n> **Watch out.** Do not use slang or bossy commands (*You have to do this right now!*)—a polite, formal letter is far more likely to persuade a principal or council.",
          "说服信请求读信的人**做一件事**。在开头附近直截了当地说出来：*I am writing to ask that our school turn off its computers every night.* 然后给出至少两个理由。要写成信的样子，有称呼（*Dear Principal Lee,*）和结尾敬语（*Yours sincerely,*），语气要礼貌：你是在请求，不是在命令。\n\n> **注意。** 不要用俚语或命令口吻（如 *You have to do this right now!*）——礼貌而正式的信件更能打动校长或议会。",
        ),
        writingGenerator(
          t(
            "Write a persuasive letter in English that asks for one change and gives your reasons.",
            "用英语写一封说服信，请求一项改变并给出理由。",
          ),
          letterBank,
          ["g4-letter-request", "w4-gives-reasons", "g4-letter-audience"],
          { minWords: 70, maxChars: 2000 },
          checkedPiece(
            "Check that your letter includes a formal greeting and closing, states one clear request near the start, gives at least two reasons, and keeps a polite tone throughout.",
            "检查你的信包含正式称呼和结尾敬语，开头附近清楚提出一项请求，给出至少两个理由，且全文语气礼貌得体。",
          ),
        ),
      ),
      point(
        "reasons-backed-by-facts",
        t("Reasons Backed by Facts", "用事实支持的理由"),
        t(
          "A principal or a council is persuaded by **facts**, not by how strongly you feel. Back a reason with a number, a fact or an example: *One school in our town saved four hundred dollars a year by switching off its computers.* Even a fact you found yourself, such as a count your class made, makes a reason stronger.\n\n> **Watch out.** Do not mistake another opinion (*It would be awesome*) for a fact—include a concrete number, observation, or real-world result.",
          "校长或议会是被**事实**说服的，而不是被你的感受有多强烈说服的。用数字、事实或例子支持理由：*One school in our town saved four hundred dollars a year by switching off its computers.* 哪怕是你自己找到的事实，比如全班做的一次统计，也能让理由更有力。\n\n> **注意。** 不要把另一句看法（如 *It would be awesome*）当成事实——要写出具体的数字、观察结果或真实案例。",
        ),
        writingGenerator(
          t("Write a persuasive letter in English that backs its reasons with facts.", "用英语写一封说服信，用事实支持你的理由。"),
          letterFactsBank,
          ["g4-letter-facts", "g4-letter-request", "g4-letter-audience"],
          { minWords: 70, maxChars: 2000 },
          checkedPiece(
            "Point to at least one checkable fact, number, or example in your letter that proves your reason, and confirm the greeting, request, and closing suit your reader.",
            "在信中标出至少一条可核实的事实、数字或例证来支撑理由，并确认称呼、请求和结尾都符合收信人身份。",
          ),
        ),
      ),
    ],
  },
];
