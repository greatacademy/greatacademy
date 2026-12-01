// Grade 7: writing judged by a model, part one: an informative essay organized by category, historical fiction, a
// report with data and a cause-and-effect essay.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { after } from "../grade-5/links.ts";
import { checkedPiece, criterion } from "../grade-5/writing-judged-a.ts";

/** limits are the length limits of a grade 7 essay. */
const limits = { minWords: 120, maxChars: 3600 };

/** informBank gives notes, sorted by category, for an informative essay. */
const informBank: readonly WritingItem[] = [
  {
    task: "Write an informative essay about Iceland from these notes. Land: island near the Arctic Circle; volcanoes and glaciers; hot springs. History: settled by Vikings in 874; one of the oldest parliaments, the Althing, in 930. Daily life: fishing and tourism are big industries; most homes heated by hot water from the ground; long summer days and long winter nights.",
    model:
      "Iceland is a small island country near the Arctic Circle with a fiery landscape, a long history and an unusual way of life. This essay looks at its land, its history and the daily life of its people.\n\nIceland's land is shaped by fire and ice. Active volcanoes rise beside huge glaciers, and hot springs bubble up across the island.\n\nIceland also has a long history. Vikings settled the island in 874, and in 930 they founded the Althing, one of the oldest parliaments in the world.\n\nToday, daily life depends on the island's resources. Fishing and tourism are its largest industries. Because the ground is so hot, most homes are heated by water piped up from below. People also live with extremes of light: summer days are very long, and winter nights are long too.\n\nFrom its volcanoes to its parliament, Iceland shows how a people can build a lasting home in a harsh but beautiful place.",
  },
  {
    task: "Write an informative essay about honeybees from these notes. Body: six legs, four wings; pollen baskets on back legs; stinger only in females. Work: workers collect nectar and pollen; make honey and wax; guard the hive; dance to show where flowers are. Importance: pollinate about a third of the crops people eat; numbers falling because of disease and pesticides.",
    model:
      "Honeybees are small insects with a big job. To understand them, it helps to look at their bodies, the work they do and why they matter to people.\n\nA honeybee's body is built for its work. It has six legs and four wings, and its back legs carry small pollen baskets for bringing pollen home. Only female bees have stingers.\n\nInside and outside the hive, worker bees are always busy. They collect nectar and pollen from flowers, turn nectar into honey and make wax to build the comb. Some workers guard the entrance. When a bee finds good flowers, it performs a dance that shows the others where to fly.\n\nHoneybees matter far beyond the hive. They pollinate about a third of the crops people eat, from apples to almonds. Sadly, their numbers are falling because of disease and pesticides.\n\nHoneybees may be tiny, but our food supply depends on the work of their busy bodies.",
  },
  {
    task: "Write an informative essay about the Great Wall of China from these notes. Building: built over about 2,000 years; earth, stone and brick; workers included soldiers, farmers and prisoners. Purpose: protect against raids from the north; watchtowers sent smoke and fire signals. Today: over 20,000 km including all its parts; millions of visitors; parts crumbling and being repaired.",
    model:
      "The Great Wall of China is one of the largest structures ever built. This essay explains how it was built, why it was built and what has become of it today.\n\nThe wall was not built all at once. Over about 2,000 years, different rulers added sections made of packed earth, stone and brick. Soldiers, farmers and even prisoners did the heavy work.\n\nThe wall had a clear purpose: to protect China from raids by peoples from the north. Watchtowers stood along its length, and guards sent warnings to one another with signals of smoke by day and fire by night.\n\nToday, the wall and all its parts stretch more than 20,000 kilometers. Millions of people visit it each year. However, some sections are crumbling, so workers are repairing them to keep them standing.\n\nBuilt by many hands over many centuries, the Great Wall remains a symbol of China's long history and its effort to defend itself.",
  },
  {
    task: "Write an informative essay about the Amazon rain forest from these notes. Place: northern South America, mostly in Brazil; Amazon River runs through it; rain almost every day. Life: about one in ten known species; jaguars, sloths, river dolphins; tall trees form a canopy. Threats: cleared for farms, cattle and roads; fires; scientists warn it could turn to grassland.",
    model:
      "The Amazon is the largest rain forest on Earth. This essay describes where it is, the life it holds and the dangers it faces.\n\nThe Amazon covers much of northern South America, and most of it lies in Brazil. The mighty Amazon River winds through the forest, and rain falls almost every day, keeping the air hot and wet.\n\nThis wet forest is full of life. About one in ten of all known species live there, including jaguars, slow-moving sloths and pink river dolphins. Tall trees grow so close together that their tops form a roof called the canopy, where many animals spend their lives.\n\nYet the forest is in danger. People clear it for farms, cattle and roads, and fires burn large areas each year. Scientists warn that if too much is lost, parts of the Amazon could turn into dry grassland.\n\nThe Amazon is a treasure of life, and its future depends on the choices people make now.",
  },
  {
    task: "Write an informative essay about the planet Mars from these notes. Surface: red because of iron dust; tallest volcano in the solar system, Olympus Mons; huge canyon. Climate: thin air of carbon dioxide; average about -60°C; dust storms that cover the planet. Exploration: rovers such as Curiosity and Perseverance; found signs of ancient rivers; plans to send people.",
    model:
      "Mars, the fourth planet from the Sun, has fascinated people for centuries. This essay explores its surface, its climate and how humans are exploring it.\n\nThe surface of Mars is red because its soil and rocks are covered in iron dust, much like rust. It is home to Olympus Mons, the tallest volcano in the solar system, and to a canyon far larger than any on Earth.\n\nThe climate of Mars is harsh. Its thin air is made mostly of carbon dioxide, so people could not breathe it. The average temperature is about minus 60 degrees Celsius, and dust storms sometimes grow until they cover the whole planet.\n\nHumans have explored Mars with robot rovers such as Curiosity and Perseverance. These machines have found signs that rivers once flowed there long ago. Space agencies now plan to send people.\n\nCold and dusty today, Mars may hold clues to its watery past and could one day be visited by human explorers.",
  },
  {
    task: "Write an informative essay about ancient Egypt from these notes. Land: desert on both sides of the Nile; yearly flood left rich soil. Government: ruled by pharaohs, seen as gods; officials collected taxes in grain. Beliefs: many gods, such as Ra; life after death; mummies and pyramids built for pharaohs.",
    model:
      "Ancient Egypt was one of the world's first great civilizations. Its story can be told through its land, its government and its beliefs.\n\nThe land of Egypt was mostly desert, but the Nile River ran through it. Each year the river flooded and left behind rich soil, so farmers could grow crops in a narrow green strip along its banks.\n\nEgypt was ruled by pharaohs, kings whom the people believed were gods. Under them, officials collected taxes, which were often paid in grain from the farms.\n\nThe Egyptians' beliefs shaped much of their lives. They worshipped many gods, such as Ra, the sun god. They also believed in a life after death. For this reason, they preserved bodies as mummies and built huge pyramids as tombs for their pharaohs.\n\nThe gift of the Nile, the power of the pharaohs and a deep faith in life after death together made ancient Egypt a civilization that is still remembered today.",
  },
  {
    task: "Write an informative essay about the octopus from these notes. Body: eight arms with suckers; three hearts; blue blood; no bones, can squeeze through tiny gaps. Defense: changes color and texture; squirts ink; can lose an arm and regrow it. Intelligence: solves puzzles; opens jars; recognizes people.",
    model:
      "The octopus is one of the strangest and smartest animals in the sea. This essay looks at its body, how it defends itself and its surprising intelligence.\n\nAn octopus's body is unlike ours. It has eight arms covered in suckers, three hearts and blood that is blue. Because it has no bones, it can squeeze through a gap not much larger than its eye.\n\nThe octopus has many ways to stay safe. It can change the color and even the texture of its skin to match rocks or coral. If a predator comes close, it squirts a cloud of ink and escapes. It can even lose an arm and grow a new one.\n\nMost surprising of all is the octopus's mind. In tests, octopuses solve puzzles and unscrew jars to reach food inside. Some can even tell different people apart.\n\nWith its flexible body, clever defenses and sharp mind, the octopus shows that intelligence can take many forms.",
  },
  {
    task: "Write an informative essay about Japan from these notes. Land: four main islands and thousands of smaller ones; mountains cover most of the land; earthquakes are common. Economy: makes cars and electronics; little farmland, so imports much food. Culture: cherry blossom festivals; sushi and rice; respect for elders and good manners.",
    model:
      "Japan is an island nation in East Asia known for its mountains, its industry and its traditions. This essay describes its land, its economy and its culture.\n\nJapan is made up of four main islands and thousands of smaller ones. Mountains cover most of the land, so cities crowd onto the narrow plains by the sea. Earthquakes are common because the islands sit where plates of the Earth's crust meet.\n\nJapan's economy is one of the largest in the world. Its factories make cars and electronics that are sold everywhere. However, because there is little flat farmland, Japan imports much of its food.\n\nJapanese culture blends old and new. Every spring, people gather for festivals under the cherry blossoms. Meals often include rice and fish, such as sushi. Good manners and respect for elders are important in daily life.\n\nThough small and mountainous, Japan has become a powerful nation that still treasures its traditions.",
  },
  {
    task: "Write an informative essay about volcanoes from these notes. Formation: form where plates meet or over hot spots; magma rises through cracks. Kinds: shield volcanoes with gentle slopes, like in Hawaii; cone volcanoes with steep sides and explosive eruptions. Effects: lava and ash destroy towns; ash makes soil rich for farming; new land forms.",
    model:
      "Volcanoes are openings in the Earth's crust where melted rock escapes. This essay explains how they form, the kinds of volcanoes there are and the effects they have.\n\nVolcanoes form in places where the Earth is especially hot. Many rise where the plates of the crust meet; others sit over hot spots deep below. In both cases, magma, or melted rock, pushes up through cracks until it bursts out.\n\nNot all volcanoes look alike. Shield volcanoes, like those in Hawaii, have wide, gentle slopes built by runny lava. Cone volcanoes have steep sides, and their eruptions are often explosive.\n\nThe effects of volcanoes are both harmful and helpful. Lava and ash can bury roads and destroy whole towns. Yet the ash breaks down into rich soil, so farmers often grow crops on volcanic land. Eruptions can even build new land, as islands rise from the sea.\n\nVolcanoes destroy, but they also create, shaping the planet we live on.",
  },
  {
    task: "Write an informative essay about the Maya from these notes. Cities: in southern Mexico and Central America; stone pyramids and palaces; ball courts. Knowledge: a calendar of 365 days; writing with glyphs; used the number zero. Farming: maize, beans and squash; terraces on hills; many cities left by about 900 CE, possibly due to drought.",
    model:
      "The Maya built one of the great civilizations of the Americas. This essay examines their cities, their knowledge and their farming.\n\nMaya cities rose in what is now southern Mexico and Central America. In them stood tall stone pyramids, royal palaces and courts where people played a ball game with religious meaning.\n\nThe Maya were also skilled thinkers. They made a calendar of 365 days, wrote with picture-like signs called glyphs and used the number zero, an idea many peoples did not have.\n\nAll of this rested on farming. The Maya grew maize, beans and squash, and they cut flat terraces into hillsides to farm steep land. By about 900 CE, however, people had left many of their cities, perhaps because long droughts made farming fail.\n\nThe cities, ideas and fields of the Maya show a people of great skill whose achievements still amaze us today.",
  },
  {
    task: "Write an informative essay about polar bears from these notes. Body: largest land predator; thick fur and fat; black skin absorbs heat. Hunting: wait at holes in the sea ice for seals; can smell a seal from far away; swim long distances. Threats: sea ice melting earlier each year; harder to hunt; fewer cubs survive.",
    model:
      "The polar bear is the king of the Arctic. This essay looks at its body, how it hunts and the threats it now faces.\n\nThe polar bear is the largest predator that lives on land. Its body is built for cold: thick fur and a layer of fat keep it warm, and its black skin soaks up heat from the sun.\n\nPolar bears hunt mainly seals. A bear waits patiently beside a hole in the sea ice where a seal comes up to breathe. Its sense of smell is so strong that it can detect a seal from far away, and it can swim long distances between pieces of ice.\n\nToday, polar bears face a serious problem. The sea ice is melting earlier each year, so bears have less time and space to hunt. Hungry mothers raise fewer cubs, and fewer of them survive.\n\nThe polar bear is perfectly made for the ice, which is why losing that ice puts its future at risk.",
  },
  {
    task: "Write an informative essay about ancient Rome from these notes. Government: began as a kingdom, then a republic with senators, then an empire ruled by emperors. Building: roads, aqueducts and arches; concrete; the Colosseum. Legacy: Latin became Italian, Spanish and French; laws and ideas of a republic still used.",
    model:
      "Ancient Rome grew from a small city into a vast empire. This essay explores its government, its buildings and what it left behind.\n\nRome's government changed over time. It began as a kingdom, then became a republic in which elected senators made decisions. Later, it became an empire ruled by powerful emperors.\n\nThe Romans were brilliant builders. They laid roads that crossed their lands, built aqueducts that carried water to cities and used arches to make strong bridges. They also invented a kind of concrete, which they used in great buildings such as the Colosseum, where crowds watched games.\n\nRome's legacy lives on. The Latin language grew into Italian, Spanish and French. Many countries still follow Roman ideas about law, and the idea of a republic, with leaders chosen by citizens, shapes governments today.\n\nAlthough the empire fell long ago, Rome's government, buildings and language still shape the modern world.",
  },

  {
    task: "Write an informative essay about the human heart from these notes. Structure: a muscle about the size of a fist; four chambers, two atria and two ventricles; valves keep blood moving one way. Work: beats about 100,000 times a day; right side pumps blood to the lungs; left side pumps it to the body. Health: exercise makes it stronger; smoking and too much salt harm it.",
    model:
      "The human heart is a small but tireless muscle that keeps every part of the body alive. This essay looks at how the heart is built, how it works and how people can keep it healthy.\n\nThe heart is a muscle about the size of a fist. Inside, it has four chambers: two upper ones called atria and two lower ones called ventricles. Between them are valves, which act like one-way doors and keep the blood moving in the right direction.\n\nThe heart works without stopping. It beats about 100,000 times a day. Its right side pumps blood to the lungs, where the blood picks up oxygen. Its left side then pumps that fresh blood out to the rest of the body.\n\nLike any muscle, the heart can grow stronger or weaker. Regular exercise makes it stronger, while smoking and eating too much salt can harm it.\n\nIn short, the heart is a simple pump with an enormous job, and the choices people make every day help decide how well it does that job.",
  },
  {
    task: "Write an informative essay about Antarctica from these notes. Land: the coldest, windiest and driest continent; about 98 percent covered by ice; the ice is up to 4.8 kilometers thick. Life: penguins, seals and whales live on the coasts and in the sea; almost no land animals. People: no permanent residents; scientists live at research stations; protected by a treaty for peace and science since 1959.",
    model:
      "Antarctica, at the bottom of the world, is a land of extremes. This essay describes its land, the life it supports and the people who visit it.\n\nAntarctica is the coldest, windiest and driest continent on Earth. About 98 percent of it is covered by ice, and in some places the ice is up to 4.8 kilometers thick. Because so little snow or rain falls inland, much of it is actually a desert.\n\nDespite these conditions, Antarctica is full of life along its edges. Penguins, seals and whales live on the coasts and in the rich, cold sea. Inland, however, there are almost no land animals, because nothing can find food on the ice.\n\nNo one lives in Antarctica permanently. Instead, scientists from many countries stay for months at research stations, studying the ice, the weather and the animals. Since 1959, a treaty has protected the continent and set it aside for peace and science.\n\nAntarctica is harsh and empty, but its ice holds clues about Earth's past, and its treaty shows how nations can share a place instead of fighting over it.",
  },
  {
    task: "Write an informative essay about the Vikings from these notes. Who: seafaring people from Norway, Denmark and Sweden, about 790 to 1066. Ships: longships with oars and a square sail; shallow enough to sail up rivers. Life: most were farmers, fishers and traders; raided coasts of Britain and France; settled Iceland and Greenland; reached North America about 1000.",
    model:
      "The Vikings were seafaring people from Scandinavia who left their mark across much of Europe and beyond. This essay looks at who they were, the ships they built and how they lived.\n\nThe Vikings came from the lands that are now Norway, Denmark and Sweden. Their age lasted from about 790 to 1066.\n\nTheir greatest invention was the longship. These narrow ships could be rowed with oars or pushed by a square sail. They were also shallow, so they could sail far up rivers as well as across the open sea, which let the Vikings travel deep into other lands.\n\nAlthough the Vikings are famous for raids, most of them were farmers, fishers and traders. Some did raid the coasts of Britain and France. Others settled new lands, including Iceland and Greenland, and around the year 1000, Vikings reached North America, centuries before most Europeans.\n\nIn short, the Vikings were raiders, but they were also explorers, farmers and traders, and their ships carried them farther than almost any other people of their time.",
  },
  {
    task: "Write an informative essay about sharks from these notes. Body: skeleton of cartilage, not bone; rows of teeth that are replaced all their lives; sense tiny electric signals from other animals. Kinds: more than 500 kinds; the whale shark is the largest fish and eats plankton; the dwarf lantern shark is about 20 centimeters long. Danger: attacks on people are rare; people kill millions of sharks a year by fishing.",
    model:
      "Sharks have swum in the oceans for millions of years, and they are among the most misunderstood animals on Earth. This essay looks at their bodies, the many kinds of sharks and the real danger between sharks and people.\n\nA shark's body is built differently from most fish. Its skeleton is made of cartilage, the same bendy material found in human ears, instead of bone. It has rows of teeth, and when one falls out, another moves forward to replace it, throughout the shark's life. Sharks can even sense the tiny electric signals given off by other animals' muscles.\n\nThere are more than 500 kinds of sharks. The whale shark is the largest fish in the world, yet it eats only tiny plankton. At the other extreme, the dwarf lantern shark is only about 20 centimeters long.\n\nMany people fear sharks, but attacks on people are rare. In fact, the danger runs the other way: people kill millions of sharks every year by fishing.\n\nSharks are not monsters. They are ancient, varied animals that need more protection from people than people need from them.",
  },
  {
    task: "Write an informative essay about the Inca Empire from these notes. Place: along the Andes Mountains in South America; capital at Cusco; largest empire in the Americas in the 1400s. Achievements: about 40,000 kilometers of roads; rope bridges over canyons; terraces for farming on steep slopes; Machu Picchu. Records: no writing; used knotted strings called quipu to record numbers.",
    model:
      "In the 1400s, the Inca built the largest empire in the Americas, high in the mountains of South America. This essay describes where the Inca lived, what they built and how they kept records.\n\nThe Inca Empire stretched along the Andes Mountains, one of the longest mountain ranges in the world. Its capital was the city of Cusco, and by the 1400s it was the largest empire anywhere in the Americas.\n\nThe Inca were remarkable builders. They made about 40,000 kilometers of roads to connect their lands, and they hung rope bridges across deep canyons. To grow food on steep mountainsides, they cut terraces, flat steps of land, into the slopes. Their mountain city of Machu Picchu still stands today.\n\nSurprisingly, the Inca had no system of writing. Instead, they recorded numbers with quipu, sets of knotted strings. The color of each string and the position of each knot stood for different amounts.\n\nThe Inca showed that a great empire could be built in some of the hardest land on Earth, held together by roads, clever farming and knots of string.",
  },
  {
    task: "Write an informative essay about hurricanes from these notes. Formation: form over warm ocean water; warm, wet air rises and makes clouds; Earth's spin makes the storm turn; calm center called the eye. Danger: winds over 119 kilometers an hour; heavy rain and flooding; storm surge floods coasts. Safety: forecasts give days of warning; families should have a plan and a kit; leave when told to.",
    model:
      "Hurricanes are among the most powerful storms on Earth. This essay explains how they form, why they are dangerous and how people can stay safe.\n\nHurricanes form over warm ocean water. Warm, wet air rises from the sea, cools and forms towering clouds. As more air rushes in, Earth's spin makes the whole storm turn. At the center is a calm area called the eye, surrounded by the fiercest winds.\n\nThese storms are dangerous in several ways. Their winds blow at more than 119 kilometers an hour, strong enough to tear off roofs. They bring heavy rain that causes flooding. Worst of all, they push the sea onto the land in a storm surge, which can flood whole coastal towns.\n\nFortunately, people can prepare. Forecasters now track hurricanes and give several days of warning. Families should have a plan and a safety kit with water, food and medicine, and they should leave when officials tell them to.\n\nHurricanes cannot be stopped, but with good warnings and careful planning, people can protect themselves from them.",
  },
  {
    task: "Write an informative essay about the Moon from these notes. Facts: about a quarter as wide as Earth; about 384,000 kilometers away; no air and no liquid water. Phases: the Moon does not make light; it reflects sunlight; we see different amounts of its lit side as it circles Earth, about every 29.5 days. Effects: its gravity pulls on the oceans and causes tides; twelve astronauts walked on it between 1969 and 1972.",
    model:
      "The Moon is Earth's closest neighbor and the brightest object in the night sky. This essay looks at what the Moon is like, why it seems to change shape and how it affects Earth.\n\nThe Moon is about a quarter as wide as Earth and about 384,000 kilometers away. It has no air and no liquid water, so its surface is silent, dusty and covered with craters.\n\nThe Moon does not make its own light. Instead, it reflects light from the Sun. As the Moon circles Earth, about every 29.5 days, we see different amounts of its sunlit side. These changing shapes, from a thin crescent to a full Moon, are called phases.\n\nThe Moon also affects life on Earth. Its gravity pulls on the oceans and causes the tides, the daily rise and fall of the sea. It is also the only other world people have visited: twelve astronauts walked on it between 1969 and 1972.\n\nThough it seems quiet and far away, the Moon shapes our nights, our oceans and our history of exploration.",
  },
  {
    task: "Write an informative essay about the Olympic Games from these notes. History: began in ancient Greece about 776 BCE, at Olympia; held for more than 1,000 years; restarted in 1896 in Athens. Today: Summer and Winter Games, each every four years; more than 200 countries take part. Symbols: five rings for five regions of the world; the Olympic flame is lit in Olympia and carried to the host city.",
    model:
      "The Olympic Games bring together athletes from around the world. This essay looks at their history, how they work today and the symbols that represent them.\n\nThe Olympics began in ancient Greece around 776 BCE, at a place called Olympia. The ancient Games were held for more than 1,000 years before they ended. Then, in 1896, they were restarted in Athens as the modern Olympic Games.\n\nToday, there are two kinds of Games, the Summer Games and the Winter Games. Each is held every four years, and more than 200 countries send athletes to compete in sports from swimming to skiing.\n\nThe Olympics also have famous symbols. The flag shows five linked rings, which stand for five regions of the world joined together. Before each Games, the Olympic flame is lit at Olympia in Greece and carried by runners all the way to the host city, linking the modern Games to the ancient ones.\n\nIn short, the Olympics connect athletes not only across countries but also across almost three thousand years of history.",
  },
];

/** historicalBank gives the facts of a moment in history for a story. */
const historicalBank: readonly WritingItem[] = [
  {
    task: "Write a short historical fiction story set in Pompeii in 79 CE. Facts to keep: Mount Vesuvius erupted in August; ash and stones fell for hours; many people fled toward the sea. Invent a young character and show one tense scene.",
    model:
      'Livia was sweeping the bakery floor when the ground shook. Outside, a black cloud climbed above Vesuvius, spreading like a pine tree.\n\n"Father!" she called. He came out from behind the brick oven, his hands white with flour, and stared at the sky.\n\nBy afternoon, ash was falling like gray snow. Small stones rattled on the clay roof tiles. Livia wrapped a wet cloth over her mouth, as her mother had told her, and tied up their few coins in a leather pouch.\n\n"To the sea," her father said. "The boats are our only chance."\n\nThey joined the crowd pushing down the narrow street, past the fountains and the painted shop signs. A cart had overturned, and its donkey brayed in fear. Livia held her little brother\'s hand so tightly her fingers ached.\n\nAt the shore, the water heaved. A fisherman waved them toward his boat. As it pulled away, Livia looked back at the city vanishing into darkness and promised never to forget it.',
  },
  {
    task: "Write a short historical fiction story set on the Oregon Trail in 1846. Facts to keep: families traveled in covered wagons pulled by oxen; river crossings were dangerous; the journey took about five months. Invent a character and show one tense scene.",
    model:
      'The river was wider than any Eliza had ever seen, brown and fast from the spring rains.\n\n"We\'ll float the wagon across," Pa said, tightening the ropes around the canvas cover. The oxen stamped and snorted at the edge of the water.\n\nEliza climbed onto the wagon seat beside her mother, clutching the tin box that held their flour money. For four months they had crossed prairies and hills, and now this river stood between them and Oregon.\n\nPa cracked the whip. The oxen waded in. Cold water swirled around the wheels, and the wagon lurched. Then it began to tilt.\n\n"Hold on!" Ma cried.\n\nA barrel of salted pork slid off the back and spun away. Eliza leaned hard against the high side, her heart pounding. Slowly, the oxen found their footing on the far bank and dragged the wagon out, dripping.\n\nThat night, by the campfire, Pa counted what they had lost. It was only a barrel. Eliza knew they had been lucky.',
  },
  {
    task: "Write a short historical fiction story set in London during the Great Fire of 1666. Facts to keep: the fire began in a bakery on Pudding Lane in September; wooden houses burned quickly; people pulled down houses to stop the fire. Invent a character and show one tense scene.",
    model:
      'Thomas woke to shouting and the smell of smoke. Through the small window, the sky over Pudding Lane glowed orange.\n\n"Fire at the baker\'s!" a man yelled in the street below.\n\nThomas pulled on his breeches and ran down the creaking stairs. The wooden houses leaned so close together that flames leapt easily from roof to roof. People were throwing their belongings into carts: chairs, pewter plates, bundles of clothes.\n\nNear the church, a group of men were swinging hooks and ropes at the front of a house.\n\n"Help us, boy!" one shouted. "If we pull this one down, the fire will have nothing to eat!"\n\nThomas grabbed a rope. Together they heaved. Beams cracked, and the front of the house crashed into the street in a cloud of dust.\n\nThe heat burned his face, but the flames stopped at the gap. For the first time that night, Thomas felt a small spark of hope that his own street might be saved.',
  },
  {
    task: "Write a short historical fiction story set during the first flight of the Wright brothers at Kitty Hawk in December 1903. Facts to keep: the flight lasted 12 seconds; it was cold and windy; only a few people watched. Invent a character who watches and show the scene.",
    model:
      'The wind off the ocean was so cold that Sam\'s fingers had gone numb inside his wool gloves. He was one of only five people standing on the sand that December morning.\n\nThe strange machine sat on its wooden rail, its cloth wings trembling in the wind. Orville Wright lay flat on the lower wing, gripping the controls. His brother Wilbur stood beside it, steadying the tip.\n\n"Do you think it\'ll fly?" Sam whispered to the man next to him.\n\n"Most likely it\'ll crash," the man muttered.\n\nThe engine coughed, then roared. The propellers spun. The machine slid along the rail, faster and faster. Then, suddenly, there was air beneath it.\n\nSam forgot to breathe. The flyer rose, wobbled and moved forward above the sand for twelve long seconds before it bumped back down.\n\nNobody spoke at first. Then Wilbur grinned. Sam knew he had just seen something the world would never forget.',
  },
  {
    task: "Write a short historical fiction story set on the Titanic on the night of April 14, 1912. Facts to keep: the ship hit an iceberg near midnight; there were not enough lifeboats; women and children were put in the boats first. Invent a character and show one tense scene.",
    model:
      'Clara was asleep in the narrow bunk when a long shudder ran through the ship. Then everything went quiet; the engines had stopped.\n\nShe pulled on her coat and climbed to the deck with her mother. The air was freezing, and the stars were brighter than she had ever seen them. Sailors were uncovering the white lifeboats.\n\n"Women and children first!" an officer called.\n\nClara\'s father kissed her forehead. "Go with your mother. I\'ll follow on the next boat."\n\nBut Clara had heard a sailor whisper that there were not enough boats for everyone. She grabbed her father\'s sleeve.\n\n"Come with us," she begged.\n\n"I will find you," he said gently, and lifted her into the boat.\n\nAs the lifeboat was lowered, it swung and scraped against the ship\'s side. Clara watched her father\'s face grow smaller among the crowd at the rail. In the dark water, the lights of the great ship were slowly tilting toward the sea.',
  },
  {
    task: "Write a short historical fiction story set in a Chinese village along the Silk Road around 750 CE. Facts to keep: camel caravans carried silk west and brought glass and horses east; traders rested at oases; travel was dangerous because of deserts and bandits. Invent a character and show one tense scene.",
    model:
      'Mei had waited all spring for the caravan. When the bells of the camels finally sounded at the edge of the oasis, she ran out past the mud-brick walls to see.\n\nThe traders were dusty and thin. One camel was missing its load.\n\n"Bandits," the leader said, lowering himself onto a mat beside the well. "Two days east of here. They took a whole bale of silk."\n\nMei\'s father, who wove the silk, went pale. That bale had been his whole winter\'s work.\n\nThat night, as the oil lamps flickered, a stranger in a fur hat came to their door. He carried a bundle wrapped in cloth.\n\n"I found this in the sand," he said. "The bandits dropped it as they ran from our horses."\n\nIt was the silk, torn at one corner but whole. Mei\'s father bowed low. In return, he gave the stranger a cup of tea and a place by the fire, and Mei listened to tales of the far west until dawn.',
  },
  {
    task: "Write a short historical fiction story set during the California Gold Rush in 1849. Facts to keep: thousands of people rushed to California after gold was found; miners panned for gold in streams; prices in mining towns were very high. Invent a character and show one tense scene.",
    model:
      'For three weeks, Jacob had swirled his tin pan in the icy stream and found nothing but sand.\n\nThat morning, his money ran out. A sack of flour in town cost more than his father had earned in a month back in Ohio. If he found no gold today, he would have to sell his mule.\n\nHe dipped the pan into the water once more and shook it slowly, letting the gravel wash over the edge. Something glinted.\n\nJacob held his breath. He tilted the pan toward the sun. There, caught in the black sand, lay three yellow flakes and one small nugget, no bigger than a pea.\n\n"Gold," he whispered.\n\nBehind him, boots crunched on the stones. A big man with a beard was watching from the bank.\n\n"Find something, boy?"\n\nJacob closed his hand around the nugget. "Just sand," he said, and slipped it into his boot. That night, he slept with the boot under his head.',
  },
  {
    task: "Write a short historical fiction story set in a medieval castle under siege in 1300. Facts to keep: attackers used catapults to throw stones; defenders shot arrows through narrow windows; food ran short during long sieges. Invent a character and show one tense scene.",
    model:
      'On the fortieth day of the siege, Alys counted the sacks in the storeroom by the light of a rush candle. Only six were left.\n\nOutside the walls, the enemy\'s catapult creaked and thudded. A stone smashed into the tower, and dust drifted down from the beams.\n\nAlys climbed the spiral stairs to the wall walk, where her brother Will stood at a narrow window with his bow.\n\n"How long can we last?" she asked.\n\n"Two weeks," he said. "Maybe less."\n\nThat night, Alys noticed something the guards had missed. In the moat below, a small boat was sliding silently toward the water gate. Inside it were sacks.\n\nShe ran for the captain. The gate was opened just wide enough, and a fisherman from the village handed up bread, dried fish and a message: the king\'s army was three days away.\n\nAlys carried the first loaf to the great hall herself, and for the first time in weeks, the castle cheered.',
  },
  {
    task: "Write a short historical fiction story set in Boston on December 16, 1773, the night of the Boston Tea Party. Facts to keep: colonists angry about a tax on tea; men disguised themselves and dumped 342 chests of tea into the harbor; no one was hurt. Invent a character and show one tense scene.",
    model:
      'Hannah peered around the corner of the print shop, her breath steaming in the cold. Down at Griffin\'s Wharf, three ships rocked in the dark water.\n\nShe was supposed to be home by now, but her brother Daniel had slipped out with charcoal on his face and a blanket around his shoulders, and she had followed him.\n\nMen with blackened faces swarmed onto the ships. She heard the splintering of wood as axes split open the chests. Then, one after another, the chests went over the side, and the harbor filled with floating tea.\n\nA soldier\'s lantern swung into the street behind her. Hannah pressed herself into the doorway, her heart racing. If he found her, he might ask whose sister she was.\n\nThe lantern stopped. Then it moved on.\n\nLater, Daniel crept home, smelling of salt and tea leaves. "Three hundred and forty-two chests," he whispered, "and not one person hurt." Hannah never told anyone she had watched.',
  },
  {
    task: "Write a short historical fiction story set in Egypt around 2560 BCE, during the building of the Great Pyramid. Facts to keep: thousands of workers moved huge stone blocks; blocks were dragged on sledges; workers lived in villages near the pyramid and were given bread and beer. Invent a character and show one tense scene.",
    model:
      'Nebi wiped the sweat from his eyes and pulled again. The rope burned his palms. In front of him, the great limestone block sat on its wooden sledge like a sleeping giant.\n\n"Water!" the overseer shouted. A boy poured water onto the sand in front of the sledge, and twenty men heaved together. The block slid forward a little.\n\nThe ramp grew steeper as it rose. Halfway up, one of the ropes snapped with a crack like a whip.\n\nThe sledge jerked sideways. Men leapt out of the way. Nebi threw his weight onto the remaining rope, and others grabbed it beside him. For a long moment, the block hung at the edge of the ramp.\n\nThen, slowly, it settled back.\n\nThat evening, in the workers\' village, Nebi sat with his crew and ate his ration of bread and drank his beer. His hands were raw, but the stone was in its place, and the pyramid had grown one block taller.',
  },
  {
    task: "Write a short historical fiction story set in Paris in July 1789, at the storming of the Bastille. Facts to keep: crowds were angry about hunger and high bread prices; they attacked the Bastille prison to seize gunpowder; the Bastille fell on July 14. Invent a character and show one tense scene.",
    model:
      'For a week, Marie\'s family had eaten nothing but thin soup. Bread cost more than her father earned in a day.\n\nOn the morning of July 14, the streets of Paris filled with people carrying pikes, old muskets and kitchen knives. Marie squeezed through the crowd to find her father.\n\n"To the Bastille!" someone shouted. "They have gunpowder there!"\n\nThe old prison rose ahead, its stone towers dark against the summer sky. Smoke drifted from the walls as the guards fired. The crowd surged forward and fell back, again and again.\n\nThen a cheer rose. Men had cut the chains of the drawbridge. It crashed down, and the crowd poured across.\n\nMarie found her father at last, his face black with smoke but smiling.\n\n"It has fallen," he said, hugging her. "Paris has taken the Bastille."\n\nThat night, Marie wondered whether this meant there would finally be bread.',
  },
  {
    task: "Write a short historical fiction story set during the Underground Railroad in the 1850s. Facts to keep: enslaved people escaped north with help from people who hid them in safe houses; they often traveled at night; the North Star helped them find their way. Invent a character and show one tense scene.",
    model:
      'Ruth lay still in the hidden room beneath the barn floor, listening. Above her, boots thumped across the boards.\n\n"Nobody here but my cows," said Mr. Hale, the farmer who had taken her in.\n\nThe slave catcher\'s voice was rough. "I\'ll be back tomorrow, and I\'ll bring dogs."\n\nRuth did not breathe until the hoofbeats faded. Then the trapdoor creaked open, and Mrs. Hale handed down a bundle of bread and cheese.\n\n"You must go tonight," she whispered. "Follow the creek to the big oak, then keep the North Star ahead of you. A lantern in the window of a white house will mean you are safe."\n\nThat night, Ruth crept out under a sky full of stars. She found the bright one at the end of the Little Dipper\'s handle, just as her mother had taught her long ago.\n\nWhen she saw the lantern glowing in a distant window just before dawn, she cried for the first time in many weeks.',
  },

  {
    task: "Write a short historical fiction story set in the Chicago fire of October 1871. Facts to keep: the fire started on a dry, windy night; most buildings were made of wood; people fled toward Lake Michigan; about a third of the city burned. Invent a character and show one tense scene.",
    model:
      'The wind had been blowing for days, and every board in the city was dry as paper. When Tomas woke, the sky outside his window was orange.\n\n"Fire!" someone shouted in the street. "It\'s coming this way!"\n\nTomas shook his little sister awake and grabbed the bundle of blankets by the door. Outside, the air was hot and full of sparks. The wooden sidewalks were already smoking, and a church roof two streets away had caught like a torch.\n\n"To the lake!" his mother called. "Stay together!"\n\nThey ran with the crowd, past horses rearing in fear and wagons piled high with furniture. A burning shingle landed at Tomas\'s feet. He stamped on it and kept running, pulling his sister by the hand.\n\nAt last, they reached the shore of Lake Michigan. Hundreds of families stood in the cold water up to their knees, watching the city glow.\n\nBy morning, a third of Chicago was gone. But as Tomas counted the faces of his family, all of them sooty and safe, he knew that the most important things had not burned.',
  },
  {
    task: "Write a short historical fiction story set in the Dust Bowl in Oklahoma in 1935. Facts to keep: farmland had dried out in a long drought; huge dust storms, called black blizzards, turned day into night; families put wet cloths over windows; many families left for California. Invent a character and show one tense scene.",
    model:
      'The afternoon sky turned brown, then black. Ruth was feeding the chickens when she saw it: a wall of dust taller than any building, rolling across the dry fields toward the farm.\n\n"Inside!" her father shouted from the barn. "Now!"\n\nRuth dropped the feed pail and ran. The wind hit her before she reached the porch, stinging her face with sand. Behind her, the chickens squawked and scattered.\n\nInside, her mother was already pressing wet sheets against the window frames. Ruth grabbed a rag, soaked it in the water bucket and tied it over her nose and mouth. The house went dark as midnight, though it was only three o\'clock. Dust hissed against the walls and crept under the door.\n\nFor hours, they sat together at the kitchen table, coughing quietly, listening to the storm.\n\nWhen it finally passed, Ruth\'s father opened the door. Their fields had vanished under drifts of dust. He stood there a long time. That night, Ruth heard her parents talking about California.',
  },
  {
    task: "Write a short historical fiction story set in a Japanese fishing village in 1854, when American ships arrived. Facts to keep: the American commodore Matthew Perry arrived with steam-powered warships; Japan had been closed to most foreign trade for over 200 years; the ships made black smoke; people were amazed and afraid. Invent a character and show one tense scene.",
    model:
      'Kenji was mending a net on the beach when his uncle grabbed his arm and pointed out to sea.\n\nOn the horizon, four ships were moving straight toward the bay. They had no sails up, yet they were moving against the wind. Black smoke poured from tall chimneys in their middles.\n\n"Ships that burn," someone whispered. The other fishermen had stopped working. Kenji\'s heart pounded. For more than two hundred years, Japan had kept nearly all foreign ships away. No one in the village had ever seen anything like these.\n\nThe ships came closer, enormous and dark, with cannons along their sides. A deep boom echoed across the water, and the women on the shore cried out.\n\n"Is it war?" Kenji asked.\n\nHis uncle did not answer. He only held Kenji\'s shoulder tightly as a small boat lowered from the nearest ship and began rowing toward the land.\n\nKenji did not know it yet, but he was watching his country\'s world change forever.',
  },
  {
    task: "Write a short historical fiction story set during the first ascent of Mount Everest in May 1953. Facts to keep: Edmund Hillary and Tenzing Norgay reached the summit on May 29; they used oxygen tanks; a rock step near the top was very hard to climb; a large team carried supplies up the mountain. Invent a character and show one tense scene.",
    model:
      'Pemba had carried supplies up the mountain for weeks, and now he could only wait. From the high camp, he watched two tiny figures inching up the ridge toward the top of the world.\n\nThe wind screamed across the snow. Pemba pulled his hood tighter and checked the oxygen tanks stacked beside the tent. The climbers had taken all they could carry. If anything went wrong up there, no one could reach them in time.\n\nHe lifted the binoculars. The two figures had stopped at a wall of rock near the top. One of them, Tenzing, was holding the rope while Hillary wedged himself into a crack and pushed upward, inch by inch.\n\n"Come on," Pemba whispered.\n\nFor a long time, nothing moved. Then the first climber reached the top of the step and pulled the second one up behind him.\n\nHours later, the two climbers stumbled into camp, exhausted. Tenzing met Pemba\'s eyes and smiled.\n\n"We stood on the top," he said. On May 29, 1953, the whole team had climbed Everest together.',
  },
  {
    task: "Write a short historical fiction story set on the morning of the San Francisco earthquake, April 18, 1906. Facts to keep: the earthquake struck at 5:12 in the morning; buildings collapsed; broken gas lines started fires that burned for days; soldiers helped people leave the city. Invent a character and show one tense scene.",
    model:
      "At 5:12 in the morning, Eliza's bed began to slide across the floor.\n\nShe woke to a roar like a train passing through the house. The walls shook, pictures crashed down, and the window shattered. She grabbed the bedpost and held on.\n\nThen, as suddenly as it had started, the shaking stopped. In the silence, she heard her father calling her name.\n\nThey stumbled down the stairs and out into the street in their nightclothes. The house across the road had collapsed into a pile of bricks. Neighbors were digging through it with their bare hands, calling out names.\n\nThen Eliza smelled something sharp. \"Gas,\" her father said, his face pale. Down the hill, a thin line of smoke was already rising.\n\nBy afternoon, fires were spreading across the city. Soldiers marched down the street, telling families to leave. Eliza carried the only thing she had saved, her grandmother's quilt, as they joined the long line of people walking toward the hills.\n\nBehind them, San Francisco burned for three days.",
  },
  {
    task: "Write a short historical fiction story set in the first days of Apollo 13, April 1970. Facts to keep: an oxygen tank exploded on the way to the Moon; the crew said 'Houston, we've had a problem'; the astronauts used the lunar module as a lifeboat; it became very cold inside. Invent a character and show one tense scene.",
    model:
      'In Mission Control, Maria was fifteen years old and the youngest person in the room, helping her father carry coffee for the night shift. She had expected a quiet evening.\n\nThen the speaker crackled. "Houston, we\'ve had a problem."\n\nThe room froze. Engineers leaned toward their screens. Numbers that should have been steady were dropping fast. An oxygen tank had exploded, two hundred thousand miles from Earth.\n\nMaria\'s father set down his cup without a word and went to his station. All around her, people began talking at once, then stopped as the flight director raised his hand.\n\n"Work the problem," he said calmly. "What do we have that\'s still good?"\n\nSomeone answered: the lunar module. It was built to land on the Moon, not to keep three people alive for days, but it was all they had.\n\nMaria stood against the wall, holding the empty coffee tray, as the engineers worked through the night. On the screen, the crew reported that it was getting colder inside the spacecraft.\n\nNo one in the room went home.',
  },
  {
    task: "Write a short historical fiction story set at the opening of the Brooklyn Bridge in May 1883. Facts to keep: it was the longest suspension bridge in the world; the work took 14 years; many workers were hurt or killed; huge crowds crossed it on the first day; some people feared it would fall. Invent a character and show one tense scene.",
    model:
      'The crowd on the Brooklyn Bridge was so thick that Michael could barely see the sky. Thousands of people were pressing forward, all wanting to be among the first to cross the longest suspension bridge in the world.\n\nHis grandfather walked slowly beside him, his hand on Michael\'s shoulder. Grandfather had worked on the bridge for years, deep in the river, digging the foundations. Michael knew he had friends who had been hurt in that work. Some had never come home.\n\nHalfway across, the bridge moved. Just a little, a slight sway in the wind, but someone screamed.\n\n"It\'s falling!" a man shouted. People began to push and shove. Michael was knocked sideways and nearly lost his grandfather in the crush.\n\n"Steady!" Grandfather called, gripping the railing. "It\'s supposed to move! It\'s built to bend!"\n\nSlowly, the panic faded. People laughed nervously and walked on.\n\nWhen they reached the far side, Grandfather looked back at the great stone towers. "Fourteen years," he said quietly. "And she holds."',
  },
  {
    task: "Write a short historical fiction story set in Berlin on the night the Wall opened, November 9, 1989. Facts to keep: the wall had divided East and West Berlin since 1961; guards had shot people trying to cross; an announcement said people could cross; crowds gathered at the gates and guards finally opened them. Invent a character and show one tense scene.",
    model:
      'Anja had lived her whole life beside the Wall. From her bedroom window in East Berlin, she could see the gray concrete and the guard towers, and beyond them, the lights of the West, where her aunt lived.\n\nThat night, her father burst through the door. "They said on television that we can cross!"\n\nAnja did not believe it. People had been shot trying to cross that wall. But her father was already pulling on his coat.\n\nAt the Bornholmer Street checkpoint, thousands of people had gathered in the cold. They were chanting, "Open the gate!" The guards stood behind the barrier, looking nervous and confused. One of them kept picking up a telephone and putting it down again.\n\nAnja held her father\'s hand tightly. What if the guards did not open it? What if they started shooting?\n\nThe crowd pushed closer. Then, just before midnight, a guard stepped forward and lifted the barrier.\n\nA roar went up. People surged through, crying and hugging strangers. Anja walked into West Berlin for the first time, and the first thing she did was look back.',
  },
];

/** dataBank gives data for a short report. */
const dataBank: readonly WritingItem[] = [
  {
    task: "Write a short report on wolves in Yellowstone from these data. Wolves: 1995, 14 brought back; 2000, 119; 2005, 118; 2015, 98. Elk: 1995, 17,000; 2005, 9,500; 2015, 5,000. Note: other things also changed, such as hunting and harsh winters.",
    model:
      "In 1995, scientists brought 14 wolves back to Yellowstone National Park. This report looks at how the number of wolves and elk has changed since then.\n\nThe wolves grew quickly at first. Their number rose from 14 in 1995 to 119 in 2000. After that, it leveled off and then fell slightly, to 98 in 2015.\n\nAt the same time, the number of elk dropped sharply. In 1995, there were about 17,000 elk. By 2015, there were only 5,000, less than a third as many as twenty years before.\n\nThe data show that elk fell as wolves rose, since wolves hunt elk. However, these numbers do not prove that wolves were the only cause. Hunting and harsh winters also changed during these years and may have reduced the elk as well.\n\nIn short, the return of the wolves came with a large drop in elk, but scientists need more evidence to know how much of that drop the wolves caused.",
  },
  {
    task: "Write a short report on screen time from these survey data of 200 students. Average hours of screen time a day: ages 10–11, 3 hours; ages 12–13, 5 hours; ages 14–15, 6 hours. Average hours of sleep: ages 10–11, 9.5; ages 12–13, 8.5; ages 14–15, 7.5.",
    model:
      "A survey of 200 students asked how many hours they spend on screens and how many hours they sleep. This report describes what the answers show.\n\nScreen time rose with age. Students aged 10 and 11 used screens for 3 hours a day. Students aged 12 and 13 used them for 5 hours, and students aged 14 and 15 used them for 6 hours, twice as long as the youngest group.\n\nSleep went the other way. The youngest students slept 9.5 hours a night, but the oldest slept only 7.5 hours, two hours less.\n\nSo, in this survey, older students had more screen time and less sleep. However, the survey does not show that screens caused the loss of sleep. Older students may also have more homework, earlier school start times or different body clocks.\n\nThe data show a clear pattern between age, screens and sleep, but a careful study would be needed to learn whether one causes the other.",
  },
  {
    task: "Write a short report on a town's recycling from these data. Tons recycled: 2019, 400; 2020, 450; 2021, 900; 2022, 950. Tons of trash sent to the dump: 2019, 3,000; 2020, 2,950; 2021, 2,500; 2022, 2,450. Note: new blue bins were given to every home in early 2021.",
    model:
      "This report examines how much the town recycled and how much trash it sent to the dump from 2019 to 2022.\n\nRecycling grew slowly at first, from 400 tons in 2019 to 450 tons in 2020. Then it jumped to 900 tons in 2021, twice as much as the year before, and rose a little more to 950 tons in 2022.\n\nMeanwhile, trash sent to the dump fell. It went from 3,000 tons in 2019 to 2,450 tons in 2022, a drop of 550 tons.\n\nThe biggest change came in 2021, the same year every home received a new blue bin. This timing suggests the bins may have helped people recycle more. Still, the data alone cannot prove it; other changes, such as new rules or school campaigns, might also have played a part.\n\nOverall, the town now recycles more than twice as much as it did in 2019 and sends less trash to the dump, and the new bins are one likely reason.",
  },
  {
    task: "Write a short report on a lake's water level from these data. Water level (meters above a marker): 2010, 12; 2013, 10; 2016, 7; 2019, 5; 2022, 6. Rainfall (cm per year): 2010, 80; 2013, 60; 2016, 45; 2019, 40; 2022, 55.",
    model:
      "This report looks at changes in the water level of the lake and in yearly rainfall from 2010 to 2022.\n\nFrom 2010 to 2019, the lake fell steadily. Its level dropped from 12 meters above the marker to just 5 meters, less than half of what it had been. In 2022, it rose again slightly, to 6 meters.\n\nRainfall followed a similar pattern. It fell from 80 centimeters a year in 2010 to 40 centimeters in 2019, which is half as much. Then it rose to 55 centimeters in 2022.\n\nThe lake was lowest when rain was lowest, and both rose a little in 2022. This pattern suggests that less rain helped lower the lake. However, the data do not include other possible causes, such as people taking more water for farms or hotter summers that dry the lake faster.\n\nThe lake and the rain moved together over these twelve years, but more information is needed to explain the lake's fall completely.",
  },
  {
    task: "Write a short report on a school's lunch survey from these data. Students choosing each lunch in September: pizza 120, salad bar 30, soup 50. In March, after the salad bar added new choices: pizza 90, salad bar 75, soup 35.",
    model:
      "This report compares what students chose for lunch in September and in March, after the salad bar added new choices.\n\nIn September, pizza was by far the most popular lunch. A total of 120 students chose it, four times as many as the 30 who chose the salad bar. Soup was in the middle, with 50 students.\n\nBy March, the picture had changed. The salad bar rose from 30 students to 75, which is two and a half times as many. Pizza fell from 120 to 90, and soup fell from 50 to 35.\n\nThe salad bar grew after it added new choices, so the new choices may have attracted students. However, other things might explain part of the change. For example, students may eat differently in spring, or the pizza may have changed.\n\nIn March, pizza was still the top choice, but the salad bar had more than doubled its share of students, a sign that variety can change what people eat.",
  },
  {
    task: "Write a short report on bicycle use in a city from these data. Daily bike trips: 2015, 2,000; 2017, 2,200; 2019, 5,000; 2021, 6,000. Kilometers of bike lanes: 2015, 10; 2017, 12; 2019, 40; 2021, 50.",
    model:
      "This report describes how daily bike trips and bike lanes in the city changed between 2015 and 2021.\n\nIn 2015, people made about 2,000 bike trips a day. That number grew only slightly by 2017, to 2,200. Then it more than doubled, reaching 5,000 trips in 2019 and 6,000 in 2021, three times the number in 2015.\n\nBike lanes grew in a similar way. The city had 10 kilometers of lanes in 2015 and 12 in 2017. By 2019, it had 40 kilometers, and by 2021, it had 50, five times as many as at the start.\n\nThe largest jump in bike trips came at the same time as the largest jump in bike lanes. This suggests that new lanes encouraged more people to ride. Even so, the data cannot rule out other reasons, such as rising fuel prices or more people moving to the city.\n\nIn short, as the city built more lanes, many more people chose to ride, although the lanes may not be the only reason.",
  },
  {
    task: "Write a short report on a garden experiment from these data. Average tomato harvest per plant (kg): no compost, 2; some compost, 3.5; lots of compost, 4. Number of plants in each group: 5.",
    model:
      "This report describes an experiment that tested whether compost affects the size of a tomato harvest. Three groups of five plants each were given no compost, some compost or lots of compost.\n\nThe plants with no compost produced an average of 2 kilograms of tomatoes each. Plants with some compost produced 3.5 kilograms, which is 1.5 kilograms more. Plants with lots of compost produced 4 kilograms, twice as much as the plants with none.\n\nThe data show that more compost went with a bigger harvest. However, the gain grew smaller as more compost was added: the jump from some compost to lots of compost was only half a kilogram.\n\nBecause each group had only five plants, the results could be affected by chance, such as one plant getting more sun. The experiment should be repeated with more plants before drawing a firm conclusion.\n\nIn this test, compost helped the tomatoes, but adding a lot more did not help much more than adding some.",
  },
  {
    task: "Write a short report on library visits from these data. Monthly visits: January, 3,000; April, 2,500; July, 4,500; October, 2,800. Note: the library runs a summer reading program in July.",
    model:
      "This report looks at how many people visited the library in four months of the year.\n\nVisits were fairly steady for most of the year. The library had 3,000 visits in January, fell to 2,500 in April and had 2,800 in October.\n\nJuly was very different. That month, visits rose to 4,500, which is 2,000 more than in April and almost twice as many.\n\nJuly is also the month of the library's summer reading program, so the program may explain much of the rise. However, the data do not prove this. In July, schools are closed, so children have more free time, and families may visit for other reasons, such as escaping the heat.\n\nTo find out how much the program itself matters, the library could count how many July visitors take part in it.\n\nOverall, July is the busiest month by far, and the reading program is a likely, but not certain, reason.",
  },
  {
    task: "Write a short report on a store's sales of umbrellas from these data. Umbrellas sold: March, 80; April, 150; May, 60; June, 20. Rainy days: March, 8; April, 15; May, 6; June, 2.",
    model:
      "This report compares the number of umbrellas a store sold with the number of rainy days in four spring and summer months.\n\nUmbrella sales were highest in April, when the store sold 150. In March, it sold 80, and in May, 60. June had the fewest sales, only 20, which is less than a seventh of April's.\n\nRainy days followed the same pattern. April had 15 rainy days, the most of the four months. March had 8, May had 6 and June had just 2.\n\nThe store sold the most umbrellas in the wettest month and the fewest in the driest. It makes sense that people buy umbrellas when it rains, so the data suggest a strong link. Still, other things could matter, such as a sale on umbrellas in April or fewer shoppers in June.\n\nIn these four months, umbrella sales rose and fell with the rain, which could help the store plan how many umbrellas to order.",
  },
  {
    task: "Write a short report on a river's fish population from these data. Fish counted in a section of river: 2000, 1,200; 2005, 600; 2010, 300; 2015, 700; 2020, 1,100. Note: a factory upstream closed in 2010.",
    model:
      "This report examines fish counts in one section of the river between 2000 and 2020.\n\nFrom 2000 to 2010, the fish population fell sharply. It dropped from 1,200 to 600 in 2005, half as many, and then to 300 in 2010, only a quarter of the number in 2000.\n\nAfter 2010, the population recovered. It rose to 700 in 2015 and to 1,100 in 2020, almost back to where it started.\n\nA factory upstream closed in 2010, the same year the fish began to return. This timing suggests that the factory may have been harming the river, perhaps with waste. However, the data alone do not prove this. Fishing rules, water temperature or other changes could also have helped the fish recover.\n\nThe fish fell for ten years and then returned after the factory closed, a pattern that scientists could test by checking the water for pollution.",
  },
  {
    task: "Write a short report on a class's reading from these data. Average pages read per week: Term 1, 40; Term 2, 45; Term 3, 90. Note: in Term 3, students could choose their own books.",
    model:
      "This report looks at how many pages students in the class read each week during three terms.\n\nIn Term 1, students read an average of 40 pages a week. In Term 2, this rose only slightly, to 45 pages.\n\nTerm 3 was very different. Students read 90 pages a week, twice as many as in Term 2 and more than twice as many as in Term 1.\n\nTerm 3 was also when students were allowed to choose their own books. The large jump suggests that choosing books may have made students want to read more. However, the data cannot prove this alone. Term 3 might have had more free time, longer days or a reading contest that also encouraged students.\n\nTo be more certain, the class could compare its results with another class that did not get to choose its books.\n\nIn short, reading doubled in the term when students chose their own books, which is a promising sign that choice matters.",
  },
  {
    task: "Write a short report on electricity use in a home from these data. Kilowatt-hours used: January, 900; April, 500; July, 1,000; October, 550. Note: the home has electric heating and air conditioning.",
    model:
      "This report describes how much electricity one home used in four months of the year.\n\nUse was highest in July, at 1,000 kilowatt-hours, and almost as high in January, at 900. In the spring and fall, use was much lower: 500 kilowatt-hours in April and 550 in October.\n\nThis means the home used about twice as much electricity in July as in April.\n\nThe home has both electric heating and air conditioning. The high months are the coldest and hottest times of the year, when the heating or the air conditioning would run the most. This suggests that heating and cooling explain most of the difference. However, the data do not show this directly; the family might also have been home more in those months.\n\nTo learn more, the family could measure how much electricity the heater and the air conditioner use on their own.\n\nOverall, the home used the most electricity in winter and summer, probably because of heating and cooling.",
  },

  {
    task: "Write a short report on a school's attendance from these data. Average daily attendance (percent): September, 96; November, 93; January, 88; March, 94. Note: a flu outbreak spread through the school in January.",
    model:
      "This report looks at how average daily attendance at our school changed between September and March.\n\nAttendance began the year high. In September, an average of 96 percent of students came to school each day. It dipped slightly to 93 percent in November.\n\nThe sharpest change came in January, when attendance fell to 88 percent, the lowest point of the year. That is eight points below September. By March, however, attendance had recovered to 94 percent, close to where it started.\n\nThe note explains a likely reason for the January drop: a flu outbreak spread through the school that month. It makes sense that sick students would stay home. However, the data alone do not prove that the flu was the only cause. Winter weather or family holidays could also have kept some students away, and the data do not show why each student was absent.\n\nOverall, attendance stayed above 88 percent all year, and it bounced back quickly after its lowest point.",
  },
  {
    task: "Write a short report on a city's air quality from these data. Days of unhealthy air per year: 2000, 60; 2005, 45; 2010, 30; 2015, 20; 2020, 12. Note: the city added electric buses starting in 2008 and closed a coal power plant in 2014.",
    model:
      "This report examines how many days of unhealthy air the city had each year from 2000 to 2020.\n\nThe overall trend is clear: the air got much cleaner. In 2000, the city had 60 days of unhealthy air. By 2020, it had only 12, a drop of 80 percent.\n\nThe decline was steady. Unhealthy days fell to 45 in 2005, to 30 in 2010 and to 20 in 2015. The largest drop happened between 2000 and 2005, when the number fell by 15 days, but every five-year period showed improvement.\n\nThe notes suggest two possible reasons. The city began adding electric buses in 2008, and it closed a coal power plant in 2014. Both changes would reduce pollution. However, the air was already improving before 2008, so other causes must also have played a part, such as cleaner cars or new laws. The data show that the air got better, but not exactly how much each change helped.\n\nIn short, the city cut its unhealthy air days from 60 to 12 over twenty years.",
  },
  {
    task: "Write a short report on a bake sale from these data. Items sold: cookies 120 at 50 cents each; brownies 80 at 1 dollar each; cupcakes 40 at 2 dollars each. Items brought: cookies 150; brownies 80; cupcakes 60.",
    model:
      "This report looks at the results of our class bake sale, including how much each item earned and how much was left over.\n\nCookies sold in the greatest numbers. We sold 120 of them, but at 50 cents each, they earned 60 dollars. Brownies sold 80 at 1 dollar each, earning 80 dollars. Cupcakes sold only 40, but at 2 dollars each, they also earned 80 dollars. In total, the sale earned 220 dollars.\n\nThe data also show which items ran out. All 80 brownies were sold, so we could probably have sold more. In contrast, 30 cookies and 20 cupcakes were left unsold, which means we brought more than people wanted.\n\nThese numbers suggest that brownies were the most popular item. However, the data cannot tell us why. Perhaps buyers liked the price, or perhaps the brownies were simply placed at the front of the table.\n\nNext time, we should bring more brownies and fewer cookies and cupcakes.",
  },
  {
    task: "Write a short report on a pet shelter's adoptions from these data. Animals adopted per month: January, 20; February, 18; May, 35; June, 40; December, 55. Note: the shelter lowered adoption fees in May and held a holiday adoption event in December.",
    model:
      "This report looks at how many animals our local shelter placed in new homes in five months of the year.\n\nAdoptions started the year low. Twenty animals were adopted in January and 18 in February, the lowest number in the data.\n\nIn the spring, adoptions rose sharply. In May, they nearly doubled to 35, and in June, they reached 40. By December, they had reached 55, almost three times the number in February.\n\nThe notes offer possible explanations. The shelter lowered its adoption fees in May, which is when adoptions first jumped. It also held a holiday adoption event in December, the month with the most adoptions. These changes probably helped. However, the data do not prove it. More families may also adopt pets in spring and summer, when the weather is better, or as holiday gifts in December, even without special events.\n\nOverall, adoptions grew strongly during the year, and both lower fees and special events seem worth trying again.",
  },
  {
    task: "Write a short report on a student's sleep and test scores from these data. Hours of sleep the night before each test: Test 1, 6 hours; Test 2, 9 hours; Test 3, 7 hours; Test 4, 9 hours. Scores: Test 1, 72; Test 2, 90; Test 3, 80; Test 4, 88.",
    model:
      "This report looks at whether the amount of sleep a student got before four tests seemed to be related to the scores.\n\nThe data show a clear pattern. On the two nights the student slept 9 hours, the scores were the highest: 90 on Test 2 and 88 on Test 4. On the night the student slept only 6 hours, the score was the lowest, 72. With 7 hours of sleep, the score was in the middle, at 80.\n\nIn other words, as sleep went up, scores generally went up too. The difference between the best and worst result was 18 points.\n\nHowever, these data have limits. There are only four tests, which is a very small number. The tests may also have covered different topics, and some may simply have been easier than others. The student may have studied more before some tests as well. So the data suggest a link between sleep and scores, but they do not prove that sleep caused the higher scores.\n\nStill, the pattern is a good reason to get a full night's sleep before a test.",
  },
  {
    task: "Write a short report on a bird count in a park from these data. Birds counted in the spring count: 2016, 45 kinds; 2018, 42 kinds; 2020, 38 kinds; 2022, 50 kinds. Note: the park planted native trees and bushes in 2020.",
    model:
      "This report looks at the number of kinds of birds counted in the park during its spring bird count between 2016 and 2022.\n\nAt first, the number fell. In 2016, counters found 45 kinds of birds. That dropped to 42 in 2018 and to 38 in 2020, the lowest number in the data.\n\nThen the trend reversed. In 2022, counters found 50 kinds of birds, which was 12 more than in 2020 and the highest number in any year.\n\nThe note explains that the park planted native trees and bushes in 2020. Since native plants give birds food and places to nest, this change could explain the jump. However, the data cannot prove this on their own. The weather on the counting day, the number of volunteers or changes in nearby areas could also affect how many kinds of birds are found. With only four counts, it is also too early to know whether the rise will last.\n\nOverall, the number of bird kinds fell for four years and then rose to a new high after the planting.",
  },
  {
    task: "Write a short report on a town's water use from these data. Liters of water used per person per day: 2018, 300; 2019, 290; 2020, 220; 2021, 210. Note: the town gave free low-flow showerheads and set watering rules for lawns in 2020.",
    model:
      "This report looks at how much water each person in the town used per day between 2018 and 2021.\n\nWater use fell over the four years. In 2018, each person used 300 liters a day. In 2019, that fell only slightly, to 290 liters.\n\nThe biggest change came in 2020, when use dropped to 220 liters a day, a fall of 70 liters in a single year. In 2021, it fell a little more, to 210 liters, which is 90 liters less than in 2018.\n\nThe note explains that in 2020, the town gave out free low-flow showerheads and set rules for watering lawns. The timing fits: the large drop happened in the same year. However, the data do not show exactly how much each change saved. Other things could also matter, such as a rainy summer, when people would water their lawns less anyway.\n\nIn short, water use per person fell by almost a third, with the largest drop in the year the town made its changes.",
  },
  {
    task: "Write a short report on ticket sales at a school play from these data. Tickets sold: Thursday, 80; Friday, 150; Saturday afternoon, 200; Saturday evening, 120. Seats in the hall: 200.",
    model:
      "This report looks at ticket sales for the four performances of our school play.\n\nSales were lowest at the start. Only 80 tickets were sold for Thursday, which means the hall was less than half full. Friday was much stronger, with 150 tickets.\n\nThe Saturday afternoon show was the most popular. All 200 seats were sold, so the hall was completely full and some people may have been turned away. The Saturday evening show sold 120 tickets, fewer than Friday.\n\nAltogether, 550 tickets were sold, out of 800 possible seats across all four shows.\n\nThe data suggest that families prefer weekend afternoons. However, the numbers do not tell us why. Families with young children may like an earlier time, or some people may have had other plans on Saturday evening. We also do not know how well each show was advertised.\n\nFor the next play, the school could consider adding a second Saturday afternoon show and cutting the Thursday one.",
  },
];

/** causeBank gives the notes of a chain of causes and effects. */
const causeBank: readonly WritingItem[] = [
  {
    task: "Write a cause-and-effect essay from these notes. The invention of the printing press, about 1450: books could be made quickly and cheaply; more people could buy books; more people learned to read; ideas spread faster across Europe; new ideas in science and religion challenged old beliefs.",
    model:
      "Around 1450, Johannes Gutenberg built a printing press. His invention started a chain of effects that changed Europe.\n\nThe first effect was on books themselves. Before the press, every book was copied by hand, which took months. With movable type, a printer could make hundreds of copies in the same time, so books became much cheaper.\n\nBecause books were cheaper, many more people could afford them. This, in turn, gave people a reason to learn to read, and the number of readers grew.\n\nAs more people read, ideas spread faster than ever before. A new idea printed in one city could reach many other cities within weeks.\n\nFinally, this rapid spread of ideas allowed new thinking in science and religion to challenge old beliefs. Scholars could share discoveries, and readers could question what they had been told.\n\nIn this way, one machine led to cheaper books, more readers and faster ideas, and together these helped bring a new age to Europe.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. Cutting down a forest on a hillside: tree roots no longer hold the soil; rain washes soil down the hill; the river below fills with mud; fish lose clean water to lay eggs; fishing villages catch fewer fish.",
    model:
      "Cutting down a forest on a hillside may seem to affect only the trees, but it sets off a chain of effects that reaches far beyond the hill.\n\nThe first change happens underground. Tree roots hold soil in place like a net. When the trees are cut, the roots die, and the soil is left loose.\n\nAs a result, when heavy rain falls, it washes the loose soil down the slope. Without trees to slow the water, the hillside wears away quickly.\n\nThis soil does not disappear. It flows into the river below, which becomes thick with mud.\n\nThe muddy water then harms the fish. Many fish need clean gravel to lay their eggs, and mud covers it, so fewer young fish survive.\n\nFinally, people feel the effect. Fishing villages along the river catch fewer fish, and families lose food and income.\n\nOne decision on a hillside can, link by link, reach the dinner tables of villages miles away.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A long drought in a farming region: crops fail; food prices rise; families spend more on food and less on other things; local shops sell less; some shops close and workers lose jobs.",
    model:
      "A drought is a long period with little rain. In a farming region, a drought can set off a chain of effects that touches almost everyone.\n\nThe chain begins in the fields. Without enough water, crops wither and fail, and farmers harvest far less than usual.\n\nBecause there is less food to sell, food prices rise. A loaf of bread or a bag of rice suddenly costs more.\n\nFamilies must then spend more of their money on food. As a result, they have less left over for other things, such as clothes, tools or a meal out.\n\nThis drop in spending hurts local shops. With fewer customers, the shops sell less and earn less money.\n\nFinally, some shops cannot survive. They close their doors, and the people who worked there lose their jobs, which means those families have even less to spend.\n\nIn this way, a lack of rain does not stay in the fields; it moves through the whole town, from farm to family to shop.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. The building of the railroad across the United States, finished 1869: travel across the country took days instead of months; goods could be shipped cheaply; towns grew along the tracks; more settlers moved west; Native American lands and buffalo herds were lost.",
    model:
      "In 1869, workers finished the first railroad across the United States. This achievement led to a series of effects that reshaped the country.\n\nThe most direct effect was on travel. Before the railroad, crossing the country by wagon took months. By train, it took only about a week.\n\nBecause trains could carry heavy loads quickly, shipping goods became much cheaper. Farmers could send grain east, and factories could send tools west.\n\nThis trade helped towns spring up along the tracks. Stations became places to buy, sell and store goods, and they grew into busy towns.\n\nThese new towns, along with cheap travel, drew more settlers west. Families who once feared the long journey could now make it easily.\n\nHowever, this flood of settlers had a terrible cost. As settlers moved onto the land and hunters killed the buffalo herds, Native American nations lost their homes and their main source of food.\n\nThe railroad brought speed and growth to the nation, but its chain of effects also brought great loss to the peoples already living in the West.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. Removing sea otters from a coast by hunting: sea urchins, which otters eat, multiply; urchins eat the kelp forests; kelp disappears; fish that live in the kelp lose their homes; the coast has fewer kinds of life.",
    model:
      "Sea otters may look like playful animals, but along some coasts they hold an entire ecosystem together. When hunters removed them, a chain of effects followed.\n\nThe first effect was on the sea urchins. Sea otters eat urchins, so when the otters were gone, nothing kept the urchins in check, and their numbers grew quickly.\n\nThe urchins then turned to their favorite food: kelp, the tall seaweed that forms underwater forests. Huge numbers of urchins chewed through the kelp at its base.\n\nAs a result, the kelp forests disappeared. Where tall forests once swayed, there were now bare rocks covered in urchins.\n\nThis loss harmed many other creatures. Fish, crabs and snails that had lived and hidden in the kelp lost their homes and food.\n\nIn the end, the coast had far fewer kinds of life than before.\n\nThe story of the sea otter shows how losing one animal can, step by step, empty a whole underwater forest.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A new highway built around a small town: drivers no longer pass through the town center; fewer people stop at the diner and gas station; these businesses earn less; some close; the town center becomes quiet and empty.",
    model:
      "When a new highway was built around a small town, it was meant to make travel faster. It did, but it also started a chain of effects in the town itself.\n\nFirst, the flow of traffic changed. Drivers who once had to drive through the town center now sped past it on the highway.\n\nBecause fewer cars came through, fewer people stopped. The diner that had been busy with travelers at lunchtime now had empty tables, and the gas station saw far fewer customers.\n\nThese businesses soon began to earn less money. They had to cut their hours and let some workers go.\n\nEventually, some of them could not stay open. The diner closed, and the gas station shut its pumps.\n\nAs one business after another closed, the town center became quiet and empty, with fewer reasons for anyone to visit.\n\nThe highway saved drivers a few minutes, but by sending them around the town, it slowly drained the life from its center.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. The arrival of smartphones: people could get news anywhere, anytime; fewer people bought printed newspapers; newspapers earned less from sales and ads; many newspapers cut reporters or closed; some towns had no local news reporting.",
    model:
      "Smartphones changed the way people get information, and one of the biggest effects was on newspapers.\n\nThe chain began with convenience. With a smartphone, people could read the news anywhere and at any time, often for free.\n\nAs a result, fewer people bought printed newspapers. Why pay for yesterday's paper when today's news was already in your pocket?\n\nThis drop in readers led to a drop in money. Newspapers earned less from selling copies, and businesses paid less to place ads in them, since fewer people would see the ads.\n\nWith less money coming in, many newspapers had to cut costs. They let reporters go, and some newspapers closed altogether.\n\nThe final effect was felt in many towns. Without a local paper, no one was reporting on the town council, the schools or local events, so people knew less about their own community.\n\nThe smartphone gave people more news than ever before, yet its chain of effects left some towns with no news of their own.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. The Black Death in Europe, 1347–1351: about a third of people died; there were fewer workers; workers could ask for higher wages; peasants gained more freedom; the old system of lords and peasants weakened.",
    model:
      "The Black Death was a terrible disease that swept across Europe between 1347 and 1351. Beyond its huge death toll, it set off a chain of effects that changed society.\n\nThe first effect was the loss of life. About a third of Europe's people died, and whole villages were left nearly empty.\n\nWith so many dead, there were far fewer workers. Fields went unplowed, and lords could not find enough people to farm their land.\n\nBecause workers were now scarce, those who survived could ask for higher wages. If one lord refused to pay, a peasant could often find another who would.\n\nThis new bargaining power gave peasants more freedom. Many left the lands they had been tied to and moved where pay was better.\n\nOver time, these changes weakened the old system in which peasants worked for lords in return for protection.\n\nIn this way, a disease that brought death and fear also helped loosen the ties that had held peasants in place for centuries.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A city plants many trees along its streets: streets become shadier; pavement and buildings stay cooler in summer; people use less air conditioning; electricity bills fall; the city produces less pollution from power plants.",
    model:
      "When a city plants many trees along its streets, the benefits go far beyond beauty. The trees start a chain of effects that reaches all the way to the air.\n\nThe first effect is shade. As the trees grow, their leaves block the summer sun from the sidewalks and roads.\n\nBecause of this shade, the pavement and buildings stay cooler. Dark streets that once soaked up heat all day now stay several degrees cooler.\n\nIn cooler homes and offices, people do not need to run their air conditioning as much. They can open windows or turn the air conditioning down.\n\nAs a result, people use less electricity, and their electricity bills fall.\n\nFinally, when the whole city uses less electricity, power plants burn less fuel. This means they release less pollution into the air.\n\nPlanting a tree seems like a small act, but across a whole city, it can lead, step by step, to lower bills and cleaner air.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A school moves its start time an hour later: students get more sleep; they are more alert in class; grades improve; fewer students are late or absent; after-school activities end later, which some families find harder.",
    model:
      "When a school moved its start time one hour later, it started a chain of effects, most of them good, but not all.\n\nThe first effect was on sleep. Teenagers' bodies tend to fall asleep late, so starting an hour later let students sleep longer in the morning.\n\nWith more sleep, students were more alert in class. They could pay attention and remember more of what they heard.\n\nBecause they were learning better, their grades improved over the year.\n\nThe later start also meant fewer students were late or absent. Getting out of bed was simply easier at the new time.\n\nHowever, the change had a cost too. Since school ended later, sports and clubs also ended later, and some families found it harder to fit in work, dinner and homework.\n\nMoving the bell one hour set off a chain of better sleep, sharper minds and higher grades, though families had to adjust their evenings to make it work.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. The Dust Bowl in the 1930s: farmers plowed up the prairie grass; a long drought began; dry soil blew away in huge dust storms; crops and farms were ruined; thousands of families moved west to California.",
    model:
      "In the 1930s, the southern Great Plains of the United States became known as the Dust Bowl. A chain of causes and effects turned rich farmland into a land of dust.\n\nThe chain began with farming. Farmers plowed up the deep-rooted prairie grass to plant wheat. That grass had held the soil in place for thousands of years.\n\nThen a long drought began. Without rain, the wheat died, and the plowed land was left bare and dry.\n\nBecause nothing held it down, the dry soil was picked up by the strong winds of the plains. Huge dust storms rolled across the land, sometimes turning day into night.\n\nThese storms ruined crops and buried fences, machines and even houses. Many farms became worthless, and families could no longer earn a living.\n\nAs a result, thousands of families packed what they could and moved west to California, hoping to find work.\n\nThe Dust Bowl shows how removing the grass, combined with drought, could drive a whole region from its land.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. Rabbits brought to Australia in 1859: they had no natural predators; they bred very quickly; they ate grass and crops; farmers lost crops and sheep had less food; soil wore away where plants were eaten.",
    model:
      "In 1859, a farmer released a few dozen rabbits in Australia for hunting. That small act began a chain of effects that became one of the country's worst environmental problems.\n\nThe chain began with a lack of enemies. In Australia, the rabbits had no natural predators like the foxes and hawks of Europe, so almost nothing killed them.\n\nBecause they were safe, and because rabbits breed very quickly, their numbers exploded. Within decades, there were millions of them.\n\nThese millions of rabbits ate huge amounts of grass and crops. Fields that farmers had planted were stripped bare.\n\nAs a result, farmers lost their harvests, and sheep had far less grass to eat.\n\nThe damage did not stop at the farms. Where the rabbits ate every plant, nothing held the soil, so it wore away in wind and rain.\n\nA few rabbits, released without thought, led step by step to empty fields, hungry sheep and damaged land across a continent.",
  },

  {
    task: "Write a cause-and-effect essay from these notes. The invention of the refrigerator for homes, 1920s and after: food stayed fresh for days; families shopped less often; fewer people got sick from spoiled food; ice delivery businesses closed; frozen foods became popular.",
    model:
      "In the 1920s, refrigerators began to appear in ordinary homes. This one machine set off a chain of changes in how families ate and shopped.\n\nThe first effect was simple: food stayed fresh much longer. Milk, meat and vegetables that once spoiled in a day or two could now last for several days.\n\nBecause food lasted longer, families no longer had to shop every day. They could buy more at once and store it at home, which saved time.\n\nKeeping food cold also made people healthier. Fewer people got sick from eating spoiled food, especially in hot summers.\n\nHowever, not everyone benefited. Before refrigerators, people kept food cool with blocks of ice delivered to their homes. As refrigerators spread, these ice delivery businesses lost their customers and closed.\n\nFinally, refrigerators with freezers made a new kind of food popular: frozen food, which could be stored for months.\n\nIn short, one invention changed what people ate, how they shopped and even which jobs existed.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A factory closes in a small town: hundreds of workers lose their jobs; families have less money to spend; local stores and restaurants lose customers; some families move away to find work; the school has fewer students.",
    model:
      "When the only large factory in a small town closes, the effects spread far beyond the factory gates.\n\nThe first and most direct effect is that hundreds of workers lose their jobs. Many of them have worked there for years, and they now have no steady pay.\n\nAs a result, families have much less money to spend. They stop eating out, put off buying new clothes and cut back on everything except what they truly need.\n\nThis, in turn, hurts other businesses. Local stores and restaurants depend on the factory workers as customers. With fewer people spending, they earn less, and some may have to close too.\n\nMeanwhile, some families decide to move away to find work in other towns. Each family that leaves takes its spending with it, and the town's population shrinks.\n\nFinally, the school feels the change, because there are fewer students in its classrooms.\n\nIn this way, the closing of a single factory can change an entire town, showing how closely the parts of a community are connected.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. Wolves returned to Yellowstone National Park in 1995: wolves hunted elk; elk stopped grazing near rivers where they could be trapped; willows and young trees grew back along the rivers; beavers returned to use the trees; beaver dams made ponds for fish and birds.",
    model:
      "In 1995, wolves were brought back to Yellowstone National Park after being absent for about 70 years. Their return started a surprising chain of effects.\n\nThe first effect was on the elk, which wolves hunt. With wolves around again, elk had to be careful.\n\nAs a result, the elk changed their behavior. They stopped grazing in open places near rivers, where wolves could trap them.\n\nBecause the elk were no longer eating everything along the riverbanks, willows and young trees there began to grow back.\n\nThis, in turn, brought back beavers, which use these trees for food and for building. Soon beavers were working along the rivers again.\n\nFinally, the beavers built dams, which created ponds. These ponds became new homes for fish and birds.\n\nIn short, the return of one predator changed the behavior of the elk, the plants along the rivers and even the animals living in the water. The story shows how every part of a natural system is linked.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. The opening of the Panama Canal, 1914: ships no longer had to sail around South America; trips between the Atlantic and Pacific became thousands of kilometers shorter; shipping costs fell; trade between the two coasts grew; Panama became an important center of world trade.",
    model:
      "In 1914, the Panama Canal opened, cutting a water path across the narrow land of Panama. Its effects reached around the world.\n\nThe most direct effect was on ship routes. Before the canal, ships traveling between the Atlantic and Pacific Oceans had to sail all the way around the southern tip of South America. With the canal, they could cut straight across.\n\nAs a result, these trips became thousands of kilometers shorter. A journey that once took weeks could be finished much faster.\n\nShorter trips meant lower costs. Ships used less fuel and paid crews for fewer days, so shipping goods became cheaper.\n\nBecause shipping was cheaper, trade grew. Goods moved more easily between the east and west coasts of the Americas, and between Europe and Asia.\n\nFinally, Panama itself changed. Thousands of ships passing through every year made the small country an important center of world trade.\n\nIn short, a canal less than 100 kilometers long changed the way the whole world moved its goods.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A town builds a new public library: more children borrow books; reading scores at local schools rise; adults use computers to look for jobs; the library becomes a meeting place for clubs and classes; the neighborhood around it gets new cafés and shops.",
    model:
      "When a town builds a new public library, the benefits can reach far beyond the bookshelves.\n\nThe first effect is that more children borrow books. A bright, welcoming building with a large children's section draws families in.\n\nAs children read more, their skills improve. Over time, reading scores at local schools rise, because practice outside school supports learning inside it.\n\nThe library also helps adults. Many people do not have computers at home, so they use the library's computers to search and apply for jobs. Some find work as a result.\n\nIn addition, the library becomes a meeting place. Clubs, classes and community groups use its rooms, and neighbors who might never have met start to know each other.\n\nFinally, all these visitors bring life to the neighborhood. New cafés and shops open nearby to serve the people coming and going.\n\nIn short, a library is not only a place to borrow books. It can improve learning, help people find jobs and bring a whole neighborhood back to life.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. The arrival of the cotton gin in 1793: cotton could be cleaned of seeds much faster; growing cotton became very profitable; planters in the American South grew much more cotton; slavery expanded as planters forced more enslaved people to work the fields; the South depended more and more on cotton.",
    model:
      "In 1793, Eli Whitney invented the cotton gin, a machine that removed seeds from cotton. It was meant to save labor, but its effects were tragic.\n\nThe first effect was on speed. Before the gin, workers had to pull the sticky seeds out of cotton by hand, which was very slow. The machine could clean cotton many times faster.\n\nAs a result, growing cotton became very profitable. Planters could now sell far more cotton than before.\n\nThis led planters in the American South to grow much more cotton, clearing new land for huge fields.\n\nHowever, cotton still had to be planted and picked by hand. Planters forced more and more enslaved people to work in the fields, and slavery expanded instead of fading away.\n\nFinally, the South came to depend more and more on cotton, which tied its economy even more tightly to slavery.\n\nIn short, a machine that saved work in one step greatly increased forced labor in all the others. The cotton gin shows that an invention's effects can be very different from what its inventor intended.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A country builds a large dam on a river: a big lake forms behind it; the dam makes electricity for cities; farmers downstream get water for crops all year; villages in the valley are flooded and people must move; fish can no longer swim upstream to lay eggs.",
    model:
      "When a country builds a large dam across a river, it changes the river and the lives of everyone along it, in both helpful and harmful ways.\n\nThe first effect is that water backs up behind the dam, forming a big lake where a valley used to be.\n\nThe water rushing through the dam is used to make electricity. As a result, cities can get power without burning coal or oil.\n\nThe dam also helps farmers downstream. Because water can be released when it is needed, they get water for their crops all year, even in dry seasons.\n\nHowever, the new lake has costs. Villages in the valley are flooded, and the people who lived there must move away from their homes and land.\n\nFinally, the dam blocks fish. Many kinds of fish swim upstream to lay their eggs, but they cannot get past the wall, so their numbers fall.\n\nIn short, a dam brings power and water to many people, but it also takes homes and harms wildlife. Its effects must be weighed carefully before it is built.",
  },
  {
    task: "Write a cause-and-effect essay from these notes. A student starts reading for twenty minutes every night: their vocabulary grows; they read faster and understand more; schoolwork in every subject becomes easier; grades improve; they feel more confident and choose harder books.",
    model:
      "Reading for just twenty minutes a night may seem like a small habit, but it can start a chain of positive effects.\n\nThe first effect is on vocabulary. Books use many words that people do not hear in everyday conversation, so a student who reads every night meets new words all the time and slowly learns them.\n\nAs a result of this practice, the student reads faster and understands more. Each night's reading makes the next night's reading a little easier.\n\nThis, in turn, helps in every subject, not only English. Science textbooks, history articles and even math word problems all require reading, so schoolwork becomes easier.\n\nBecause schoolwork is easier, grades improve. The student spends less time struggling to understand instructions and more time learning.\n\nFinally, success builds confidence. The student begins to feel like a strong reader and chooses harder, longer books, which keeps the cycle going.\n\nIn short, twenty minutes a night can grow into better grades and greater confidence, showing how small habits can lead to large results.",
  },
];

/** writingJudgedTopics7a are the first writing topics of grade 7 judged by a model. */
export const writingJudgedTopics7a: readonly TopicDef[] = [
  {
    id: "writing-an-informative-essay",
    title: t("Writing an Informative Essay", "写说明性文章"),
    summary: t(
      "Write an informative essay from notes sorted by category: an introduction that previews the categories, a paragraph for each one and a conclusion that ties them together.",
      "根据按类别整理的笔记写一篇说明性文章：引言预告各个类别，每个类别一段，结论把它们联系在一起。",
    ),
    intro: t(
      "Dumping twenty facts about a country into one wall of text loses the reader. Sorting notes into clean categories—previewed in the introduction, unpacked one paragraph at a time, and tied together at the end—turns raw notes into a sharp **informative essay**.",
      "把关于一个国家的二十条事实堆成一整块文字，只会让读者看晕。把笔记按清晰类别分好——引言预告、每段专讲一类、结尾收束——才能把零散笔记写成条理分明的**说明性文章**。",
    ),
    prerequisites: after("organizing-by-category", "writing-an-informative-paragraph"),
    encompasses: [{ topic: "organizing-by-category", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g7-inform-preview", "g7-inform-categories", "g6-facts-from-notes", "w4-concludes"].map(criterion),
    knowledgePoints: [
      point(
        "previewing-the-categories",
        t("Previewing the Categories", "预告各个类别"),
        t(
          "An informative essay opens by introducing its subject and **previewing its categories** in order: *This essay looks at its land, its history, and the daily life of its people.* Each body paragraph then follows that exact order and opens with a topic sentence naming its category.\n\n> **Watch out.** Keep the body paragraphs in the *same* order as your introduction preview—if your intro lists *land, history, daily life*, do not jump straight to *daily life* in paragraph two.",
          "说明性文章开头先点明主题，并按顺序列出**各个类别的预告**：*This essay looks at its land, its history, and the daily life of its people.* 随后的每个主体段严格按同一顺序展开，并以点明该类别的主题句开头。\n\n> **注意。** 主体段的顺序要和引言预告完全一致——如果引言预告的是*地理、历史、日常生活*，第二段就不要先写*日常生活*。",
        ),
        writingGenerator(
          t(
            "Write an informative essay in English from the notes, with an introduction that previews the categories and a paragraph for each.",
            "根据笔记用英语写一篇说明性文章，引言要预告各个类别，每个类别写一段。",
          ),
          informBank,
          ["g7-inform-preview", "g7-inform-categories", "g6-facts-from-notes"],
          limits,
          checkedPiece(
            "Check your introduction's preview list against your body paragraphs: every category appears in the exact same order, and each paragraph opens with a clear topic sentence.",
            "对照引言中的类别预告和主体段落：每个类别按完全一致的顺序出现，且每段都以清晰的主题句开头。",
          ),
        ),
      ),
      point(
        "keeping-each-paragraph-focused",
        t("Keeping Each Paragraph Focused", "让每一段集中于一点"),
        t(
          "Keep every body paragraph strictly inside its own category: a fact about Viking history belongs in the history paragraph, never in the geography paragraph. Put the notes' facts accurately into your own words, and finish with a conclusion that draws all categories into one closing insight.\n\n> **Watch out.** Do not copy note fragments word for word or leave a stray fact sitting in the wrong category paragraph.",
          "每个主体段落只放属于本类别的事实：关于维京历史的事实应放在历史段，不能混进地理段。用自己的话准确转述笔记事实，并在结尾把各个类别收束成一个整体认识。\n\n> **注意。** 既不要逐字照搬笔记片段，也不要把某条事实误放进别的类别段落。",
        ),
        writingGenerator(
          t(
            "Write an informative essay in English from the notes, keeping each paragraph to one category and ending with a conclusion.",
            "根据笔记用英语写一篇说明性文章，每段只写一个类别，并以结论结束。",
          ),
          informBank,
          ["g7-inform-categories", "g6-facts-from-notes", "w4-concludes"],
          limits,
          checkedPiece(
            "Read each body paragraph alone and confirm every fact belongs strictly to that paragraph's category, uses your own wording accurately, and leads into a unifying conclusion.",
            "逐段单读每个主体段，确认每条事实都严格归属本段类别、用自己的话准确表达，并自然引出收束全文的结论。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-historical-fiction",
    title: t("Writing Historical Fiction", "写历史小说"),
    summary: t(
      "Write a short story set at a real moment in history: an invented character facing a problem in a scene, with details true to the period and the real events kept accurate.",
      "写一个以真实历史时刻为背景的短篇故事：一个虚构人物在一个场景中面对问题，细节符合那个时代，真实事件保持准确。",
    ),
    intro: t(
      "A young apprentice hurrying through Pompeii's narrow stone streets on an August morning in 79 CE is invented, yet the volcano, the forum, and the clay bread ovens are real. **Historical fiction** blends an invented character's drama with accurate history.",
      "公元 79 年八月清晨穿行在庞贝狭窄石街上的年轻学徒是虚构的，但火山、广场和陶土烤炉都是真实的。**历史小说**把虚构人物的命运放进准确的历史现场。",
    ),
    prerequisites: after("using-period-details", "pacing-a-story"),
    encompasses: [{ topic: "using-period-details", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g7-hist-period", "g7-hist-facts", "g7-hist-scene"].map(criterion),
    knowledgePoints: [
      point(
        "a-character-in-a-real-moment",
        t("A Character in a Real Moment", "真实时刻中的人物"),
        t(
          "Historical fiction places an **invented character** inside a **real historical event**. Keep every given historical fact—date, place, and real outcome—completely accurate, and invent only the character, their choices, dialogue, and feelings inside one tense scene with a clear turning point.\n\n> **Watch out.** Never alter the real historical event to make your character's life easier—let your character react to history as it actually happened.",
          "历史小说把**虚构人物**置于**真实历史事件**之中。日期、地点和历史走向等既定事实必须严格准确，只虚构人物、对话、心理和抉择，写成一个有动作、有转折的紧张场景。\n\n> **注意。** 绝不要为了迁就剧情而改动真实历史事件——让你的人物在真实发生的历史里作出反应。",
        ),
        writingGenerator(
          t(
            "Write a short historical fiction story in English, keeping the facts given and showing a character facing a problem in one scene.",
            "用英语写一篇历史小说短篇，保留所给的事实，并在一个场景中展现一个面对问题的人物。",
          ),
          historicalBank,
          ["g7-hist-facts", "g7-hist-scene", "g7-hist-period"],
          limits,
          checkedPiece(
            "Check your draft against the prompt's historical notes: every real date, place, and event stays accurate, while an invented character faces a concrete problem through action and dialogue.",
            "对照题干的历史背景核查草稿：所有真实年代、地点和事件准确无误，同时虚构人物通过动作和对话面对具体困境。",
          ),
        ),
      ),
      point(
        "bringing-the-period-to-life",
        t("Bringing the Period to Life", "让时代鲜活起来"),
        t(
          "Ground your scene in **period-accurate details**: real clothing, tools, food, lighting, buildings, and transport. A girl in ancient Pompeii sweeps beside a brick oven and ties coins in a leather pouch—she never glances at a wristwatch or flips a light switch.\n\n> **Watch out.** Audit every object and phrase for anachronisms (modern gadgets, slang, or materials that did not exist in that century) and replace any that slip in.",
          "用**符合时代的细节**让场景立起来：当时真实的衣着、工具、食物、照明、建筑和交通方式。古庞贝的女孩在砖炉旁扫地、把钱币装进皮袋，绝不会看手表或按电灯开关。\n\n> **注意。** 逐一排查文中的物品和说法，把那个年代还不存在的现代物件、材料或流行语全部清理掉。",
        ),
        writingGenerator(
          t(
            "Write a short historical fiction story in English, using at least three details that fit the period.",
            "用英语写一篇历史小说短篇，至少使用三个符合那个时代的细节。",
          ),
          historicalBank,
          ["g7-hist-period", "g7-hist-scene", "g7-hist-facts"],
          limits,
          checkedPiece(
            "Underline at least three concrete period details (clothing, tools, lighting, food, or transport) in your story and verify that nothing modern slipped into the scene.",
            "在故事里标出至少三个具体的时代细节（衣着、工具、照明、食物或交通），并确认没有混入任何现代物件。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-report-with-data",
    title: t("Writing a Report with Data", "写数据报告"),
    summary: t(
      "Write a short report from data: the trends with exact numbers, comparisons between amounts and a conclusion that claims no more than the data show.",
      "根据数据写一篇简短的报告：用精确数字说明趋势，比较不同的数量，结论不超出数据所能证明的范围。",
    ),
    intro: t(
      "Numbers on a table do not speak until a writer names the trend, cites exact figures, compares amounts accurately, and stays honest about what the table *cannot* prove. That discipline defines a **report with data**.",
      "表格里的数字不会自己开口，需要作者点明趋势、引用精确数值、准确比较数量，同时诚实说明数据*不能*证明什么——这就是**数据报告**的核心要求。",
    ),
    prerequisites: after("reporting-numbers-from-a-graph", "correlation-or-cause"),
    encompasses: [{ topic: "reporting-numbers-from-a-graph", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g7-data-accurate", "g7-data-compares", "g7-data-limits"].map(criterion),
    knowledgePoints: [
      point(
        "reporting-the-numbers",
        t("Reporting the Numbers", "报告数字"),
        t(
          "A clear data report states each **trend** and backs it with **exact values** from the dataset: *The wolf population rose from 14 in 1995 to 119 in 2000.* Make precise **comparisons** (*twice as many*, *nearly half*, *2,000 more*) and double-check every subtraction or ratio.\n\n> **Watch out.** Do not replace exact figures with vague words like *a lot* or *went way up*, and check your arithmetic before claiming *twice* or *half*.",
          "清晰的数据报告先点明**趋势**，再用数据表中的**精确数值**支撑：*The wolf population rose from 14 in 1995 to 119 in 2000.* 用准确的词作**比较**（*twice as many*、*nearly half*、*2,000 more*），动笔前核对好每一次加减和倍数计算。\n\n> **注意。** 不要用 *a lot*、*went way up* 等模糊词替代精确数字，写 *twice* 或 *half* 前先验算一遍。",
        ),
        writingGenerator(
          t(
            "Write a short report in English from the data, naming the trends with exact numbers and comparing amounts.",
            "根据数据用英语写一篇简短的报告，用精确数字说出趋势并比较数量。",
          ),
          dataBank,
          ["g7-data-accurate", "g7-data-compares", "g7-data-limits"],
          limits,
          checkedPiece(
            "Verify every number and comparison in your draft directly against the prompt's data table, confirming no figure was misread and every calculation holds.",
            "把草稿中的每一个数字和比较结果逐一与题干数据表核对，确认没有抄错数字，且倍数或差值计算正确。",
          ),
        ),
      ),
      point(
        "what-the-data-can-and-cannot-show",
        t("What the Data Can and Cannot Show", "数据能说明什么、不能说明什么"),
        t(
          "When two variables rise or fall together, report the link without overclaiming **cause**. State what the pattern suggests, then note at least one other factor that could help explain it: *Elk numbers fell as wolves rose; however, hunting and severe winters also changed.* Keep your conclusion strictly within the data.\n\n> **Watch out.** Avoid words like *proves* when you only have observational numbers—use measured phrasing like *suggests* or *is linked to* and acknowledge possible outside factors.",
          "当两个量同时升降时，要如实报告关联，切忌轻率断定**因果**。先说明数据呈现出什么规律，再指出至少一个可能影响结果的外部因素：*Elk numbers fell as wolves rose; however, hunting and severe winters also changed.* 结论绝不越出数据边界。\n\n> **注意。** 面对观察数据时避免使用 *proves* 这类绝对字眼——改用 *suggests*、*is linked to* 等谨慎措辞，并说明其他可能因素。",
        ),
        writingGenerator(
          t(
            "Write a short report in English from the data, with a conclusion that says what the data suggest and what they cannot prove.",
            "根据数据用英语写一篇简短的报告，结论要说明数据暗示了什么、不能证明什么。",
          ),
          dataBank,
          ["g7-data-limits", "g7-data-accurate", "g7-data-compares"],
          limits,
          checkedPiece(
            "Check your conclusion: it clearly separates what the numbers show from what they cannot prove, names a possible other factor, and avoids absolute words like *proves*.",
            "核对结尾段：清楚区分数据能说明什么和不能证明什么，点出了至少一个其他可能因素，没有滥用 *proves* 这类绝对词。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-cause-and-effect-essay",
    title: t("Writing a Cause-and-Effect Essay", "写因果文章"),
    summary: t(
      "Write an essay that traces a chain of causes and effects, each link supported with a fact and joined by words that show how one thing led to the next.",
      "写一篇追溯因果链的文章，每个环节都有事实支持，并用表示前因后果的词连接起来。",
    ),
    intro: t(
      "Real-world events rarely stop at one cause and one result—clearing a hillside forest loosens soil, silts up rivers, and harms fish downstream. A **cause-and-effect essay** traces that whole chain link by link.",
      "现实中的事件很少只停在一因一果——砍掉山坡森林会冲松泥土、淤塞河流、危及下游鱼群。**因果文章**正是把整条连锁反应一环扣一环地讲清楚。",
    ),
    prerequisites: after("writing-a-cause-and-effect-paragraph", "cause-and-effect-in-history"),
    encompasses: [{ topic: "writing-a-cause-and-effect-paragraph", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g7-cause-chain", "g7-cause-evidence", "g35-cause-signals", "w4-concludes"].map(criterion),
    knowledgePoints: [
      point(
        "tracing-the-chain",
        t("Tracing the Chain", "追溯因果链"),
        t(
          "In a **causal chain**, each effect becomes the cause of the next step. Walk through the chain in chronological order—one link per paragraph or section—and bind the links with clear signal phrases such as *as a result*, *because of this*, *this, in turn,* and *finally*.\n\n> **Watch out.** Do not skip a middle link in the chain or scramble the order—the reader should be able to follow Step 1 → Step 2 → Step 3 without guessing.",
          "在**因果链**中，前一步的结果会成为下一步的原因。按时间顺序逐环推进——每段或每节写清一个环节——并用 *as a result*、*because of this*、*this, in turn,*、*finally* 等信号词把链条扣紧。\n\n> **注意。** 不要跳过中间环节或打乱先后顺序——让读者无需猜测就能顺着“第一步 → 第二步 → 第三步”一路读懂。",
        ),
        writingGenerator(
          t(
            "Write a cause-and-effect essay in English from the notes, tracing the chain of events link by link.",
            "根据笔记用英语写一篇因果文章，逐个环节追溯事件的因果链。",
          ),
          causeBank,
          ["g7-cause-chain", "g35-cause-signals", "g7-cause-evidence"],
          limits,
          checkedPiece(
            "Trace the sequence of events across your paragraphs: each link follows in order, uses a clear cause-and-effect transition, and leaves no missing step in the chain.",
            "顺着段落检查事件链条：各环节按顺序衔接，使用了清晰的因果过渡词，中间没有断档。",
          ),
        ),
      ),
      point(
        "explaining-each-link",
        t("Explaining Each Link", "解释每个环节"),
        t(
          "Naming two events is not enough—explain **how** the cause produces the effect using concrete facts from the notes: *Tree roots hold soil in place like a net. When the trees are cut, the roots die, and the soil washes away.* Close with a conclusion looking back across the entire chain.\n\n> **Watch out.** Check that every paragraph explains the *mechanism* connecting cause to effect instead of merely listing events in time order.",
          "只把两件事的名字报出来还不够——要用笔记中的具体事实解释原因**如何**产生结果：*Tree roots hold soil in place like a net. When the trees are cut, the roots die, and the soil washes away.* 结尾回顾整条链条作总结。\n\n> **注意。** 检查每一段是否讲清了前因引发后果的*作用机制*，而不只是按时间流水账罗列事件。",
        ),
        writingGenerator(
          t(
            "Write a cause-and-effect essay in English from the notes, explaining how each cause led to its effect and ending with a conclusion.",
            "根据笔记用英语写一篇因果文章，解释每个原因如何导致其结果，并以结论结束。",
          ),
          causeBank,
          ["g7-cause-evidence", "g7-cause-chain", "w4-concludes"],
          limits,
          checkedPiece(
            "Check each link in your essay: confirm you explained *how* the cause produced the effect with a concrete fact from the notes, and that your conclusion sums up the whole chain.",
            "逐环核对文章：确认每处都借助笔记中的具体事实解释了前因*如何*引发后果，且结尾总结了整条因果链。",
          ),
        ),
      ),
    ],
  },
];
