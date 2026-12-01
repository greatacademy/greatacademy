// Grade 4: writing judged by a model, a tall tale and a response to a work of art described in words.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "./judged-kit.ts";

/** taleBank asks for a tall tale about a hero with one extraordinary power. */
const taleBank: readonly WritingItem[] = [
  {
    task: "Write a tall tale about a girl who could run faster than anything on Earth.",
    model:
      "Swift Sally was born running, and by the age of three she could outrun the family dog. At seven, she raced the morning train to town and waited at the station for it to arrive. At ten, she ran so fast that she caught up with yesterday and had to wait for today to come back. One summer, a terrible drought dried up the plains, so Sally ran around the world to fetch a rain cloud. She ran so fast dragging it home that it tore into a thousand pieces. That is why, to this day, summer storms come in quick, patchy showers.",
  },
  {
    task: "Write a tall tale about a farmer who was stronger than a hundred oxen.",
    model:
      "Big Bao was so strong that he could plow a whole field with one hand while eating lunch with the other. When his cart got stuck in the mud, he simply carried the cart, the horse and the mud home together. Soon he was lifting barns to sweep under them. One spring, a mountain blocked the river from reaching his village, so Bao grabbed the mountain and pulled it aside like a curtain. He pulled so hard that the mountain cracked down the middle. That crack is the valley the river still runs through today.",
  },
  {
    task: "Write a tall tale about a boy who was taller than any tree.",
    model:
      "Tall Tomas grew so fast that his mother had to cut a hole in the roof for his head. By the time he was six, birds built nests in his hair. By twelve, he could look over the mountains and tell the next village when it was going to rain. One winter night, the moon got caught in the top of a pine tree, and the whole land went dark. Tomas reached up, unhooked the moon and gave it a gentle push back into the sky. He pushed a little too hard, and the moon has been drifting away ever since.",
  },
  {
    task: "Write a tall tale about a cook whose soup was so hot it could melt anything.",
    model:
      "Pepper Pearl made the hottest soup in the West. One spoonful made a cowboy's hat fly off his head. Two spoonfuls made his boots smoke. When Pearl tasted it herself, steam shot out of her ears so hard that it blew the clouds across the sky. One year, winter would not end, and snow piled up to the rooftops. So Pearl cooked a pot of soup as big as a lake and poured it over the hills. The snow melted in an instant, and the hot soup soaked into the ground. That is why hot springs bubble up in those hills to this day.",
  },
  {
    task: "Write a tall tale about a fisherman who caught the biggest fish in the world.",
    model:
      "Captain Marina could catch a fish with a bent pin and a bit of string. At first she caught fish as big as dogs. Then she caught fish as big as boats. One morning, her line pulled so hard that her ship skipped across the waves like a stone. She held on for three days until a whale as big as an island rose out of the sea. Marina wrestled it all afternoon, but at last she let it go out of kindness. The whale was so grateful that it sprayed a fountain of thanks into the air, and whales have been spouting water ever since.",
  },
  {
    task: "Write a tall tale about a girl who could talk to the wind.",
    model:
      "Windy Wen could whisper to the wind, and the wind always listened. When she wanted to fly her kite, a breeze lifted it to the clouds. When she wanted to dry the laundry, a warm gust dried it in a second. Soon she was asking the wind to carry ships across oceans in a single afternoon. One day, Wen sneezed while talking to the wind, and the wind got so confused that it began to spin and spin. It spun so hard that it twisted into the very first tornado. Now Wen always covers her mouth when she sneezes outside.",
  },
  {
    task: "Write a tall tale about a lumberjack who was so big that his footprints became lakes.",
    model:
      "Long ago, a lumberjack named Big Jack was so huge that he used a pine tree as a toothpick. When he was a baby, he needed five cows just for his breakfast milk. As a grown man, he could chop down a whole forest with one swing of his axe. One day he went for a walk across the northern woods. His feet were so heavy that every step sank deep into the ground. When the rain came, his footprints filled with water. That is how the ten thousand lakes of the north were made.",
  },
  {
    task: "Write a tall tale about a cowgirl who could rope anything.",
    model:
      "Lasso Lucy could rope a calf before it knew it was being chased. Soon she was roping whole herds with one throw. By the time she was twelve, she could rope a bird right out of the sky without ruffling a feather. One night, a bright star was falling toward her town, and everyone ran screaming. Lucy swung her rope high, caught the star and tied it to the top of a hill. It glowed there so brightly that the town never needed lamps again. People still call that hill Star Hill.",
  },
  {
    task: "Write a tall tale about a baker who made bread so light it floated.",
    model:
      "Baker Bella made bread so light that she had to tie it to the table with string. Her rolls floated around the kitchen like balloons, and her loaves bumped against the ceiling. One morning, she baked a loaf so fluffy that it lifted her whole shop off the ground. The shop floated over the town, and people climbed ladders to buy their breakfast. When the wind blew her bread across the sky, pieces of it broke off and stayed there. That is why, on sunny days, you can still see soft, white clouds shaped like loaves of bread.",
  },
  {
    task: "Write a tall tale about a boy who could jump higher than mountains.",
    model:
      "Jumping Jamal could jump over the garden fence when he was two. At five, he jumped over the school, and the teachers had to send notes to him by bird. At ten, he jumped so high that he could shake hands with passing airplanes. One day, he jumped higher than ever and landed on top of the tallest mountain with a crash. He landed so hard that he flattened the peak like a pancake. Ever since, that mountain has had a flat top, and people say it is the best place for a picnic.",
  },
  {
    task: "Write a tall tale about a girl who could sing louder than thunder.",
    model:
      "Loud Lena sang so loudly that the windows of her town rattled every morning. When she sang in the bath, fish in the river jumped out to listen. When she sang at school, the bell gave up and stopped ringing. One night, a huge storm rolled in, and the thunder boomed so loudly that no one could sleep. Lena climbed the tallest hill and sang right back at it. Her voice was so loud that the thunder ran away in fright. That is why, even today, thunder always rumbles away into the distance after a storm.",
  },
  {
    task: "Write a tall tale about a gardener who could grow anything overnight.",
    model:
      "Green-Thumb Gus could plant a seed at dinner and pick a tomato by breakfast. Soon his pumpkins grew so big that children used them as houses. His sunflowers grew so tall that they tickled the bottom of the clouds. One year, he planted a single bean, and by morning its stalk reached right up to the moon. Gus climbed it to see the view and sprinkled leftover seeds as he went. The seeds landed on the moon and grew into gray dust plants. That is why the moon is covered with dust to this day.",
  },

  {
    task: "Write a tall tale about a boy who could whistle louder than a train.",
    model:
      "Whistling Will could whistle before he could talk. When he was a baby, his whistle woke up every rooster in the county an hour early. By the time he was eight, trains stopped at the station whenever he whistled, because the drivers thought another train was coming. One foggy night, a ship was lost at sea, heading straight for the rocks. Will stood on the cliff and whistled so loud that the ship heard him from fifty miles away and turned to safety. That is why lighthouses have foghorns today: they are trying to sound like Will.",
  },
  {
    task: "Write a tall tale about a woman who could knit faster than the wind.",
    model:
      "Granny Nell could knit faster than the wind could blow. Her needles moved so quickly that they hummed like bees. In one morning, she knitted sweaters for every sheep in the valley so they would not be cold after shearing. One winter, a blizzard roared down from the north, freezing everything in its path. Granny Nell knitted a scarf so long that it wrapped all the way around the town and kept the storm out. When spring came, she unraveled it, and the loose yarn blew away into the sky. That is why some clouds look soft and woolly.",
  },
  {
    task: "Write a tall tale about a girl who could stretch as tall as she liked.",
    model:
      "Lanky Lou could stretch herself as tall as she pleased. When her kite got stuck in an oak tree, she just stretched up and plucked it out. When the town clock stopped, she stretched up and wound it with her pinky finger. One night, the moon got caught on the top of a mountain and could not move across the sky. Lou stretched higher than the clouds, lifted the moon free and gave it a gentle push. She stretched so far that night that she bumped her head on a star, and that is why some stars still wobble and twinkle.",
  },
  {
    task: "Write a tall tale about a boy who could ride any animal.",
    model:
      "Rodeo Ray could ride anything with legs, wings or fins. At five, he rode the meanest bull in Texas and taught it to dance. At nine, he rode an eagle over the Rocky Mountains and back before breakfast. When a giant whale got stuck in a bay, Ray swam out, climbed on its back and steered it out to sea, holding on to its spout like a saddle horn. He rode it so fast that it splashed water halfway up the coast. That is why the tide still comes in twice a day, trying to catch up with Ray.",
  },
  {
    task: "Write a tall tale about a fisherman whose net was as big as a lake.",
    model:
      "Big Net Bo made his fishing net from a thousand ropes and the hair of a thousand horses. It was so big he needed three villages to help him carry it. When he threw it into the river, it caught every fish for ten miles, and then he gently let them all go except one for dinner. One year, a flood came rushing toward the town. Bo cast his net across the valley and caught the whole flood before it reached a single house. He wrung it out over the dry desert, and that is how the desert got its first oasis.",
  },
  {
    task: "Write a tall tale about a girl who could make the sun rise early.",
    model:
      'Sunny Sue could get the sun up whenever she wanted. She just stood on the hill and called, "Rise and shine!" and up it came. Farmers loved her, because their crops grew twice as fast. But one day, Sue got so excited about her birthday that she called the sun up at midnight. The roosters were confused, the owls were angry, and the whole town wandered around in their pajamas. From then on, Sue promised to let the sun sleep until morning. That is why, on the longest day of summer, the sun still rises very early: it remembers Sue.',
  },
  {
    task: "Write a tall tale about a cook who made pancakes as big as fields.",
    model:
      "Flapjack Fran cooked pancakes on a griddle as big as a farm. She greased it by tying slabs of butter to her boots and skating across it. Each pancake was so huge that it took a hundred hungry lumberjacks a whole week to finish it. One spring, she flipped a pancake so high that it flew over the mountains and landed in the next state, where folks used it as a roof for their barn. When it rained, the syrup dripped down, and that is how maple trees learned to make syrup of their own.",
  },
  {
    task: "Write a tall tale about a boy who never stopped growing.",
    model:
      "Tall Tom grew an inch every hour, even while he slept. By his first birthday, he had to sleep in the barn. By ten, he could see over the mountains and tell his mother when it would rain. When a bridge washed away, Tom lay down across the river so everyone could walk across his back. He grew so tall that he could reach up and polish the stars, which is why they shine so brightly on clear nights. Some people say he is still growing, and that thunder is just Tom bumping his head on the sky.",
  },
];

/** taleGrowsBank asks for a tall tale whose exaggeration grows from event to event, in order. */
const taleGrowsBank: readonly WritingItem[] = [
  {
    task: "Write a tall tale about a girl who could carry anything. Make each feat bigger than the one before.",
    model:
      "Mighty Mei could carry anything. First she carried her mother's groceries in one hand. Then she carried the whole market, stalls and all, so it would not get wet in the rain. Next she carried a ship over a mountain when it could not sail around. Finally, when the sun got stuck behind a cloud for a week, Mei climbed up and carried the cloud away on her back. She dropped a few drops on the way, and that is how drizzle came to be.",
  },
  {
    task: "Write a tall tale about a boy whose sneezes were stronger than storms. Make each sneeze bigger than the one before.",
    model:
      "Achoo Arjun had the strongest sneeze in the world. His first sneeze blew out every candle on his birthday cake from across the room. His second sneeze blew his neighbor's laundry into the next town. His third sneeze knocked the apples off every tree in the orchard. Then came the biggest sneeze of all, which blew so hard that it pushed the whole desert sand into hills. Those hills are the sand dunes that still roll across the desert.",
  },
  {
    task: "Write a tall tale about a dog that could dig deeper than anyone. Make each hole deeper than the one before.",
    model:
      "Digger was a dog who loved to dig. On Monday he dug a hole big enough to bury a bone. On Tuesday he dug one big enough to bury a car. On Wednesday he dug so deep that he found a river running underground. By Friday he had dug all the way through the Earth and popped out on the other side, where it was night instead of day. Water poured in after him and filled the hole, and that is how the very first well was made.",
  },
  {
    task: "Write a tall tale about a girl who could swim faster than a fish. Make each swim more amazing than the last.",
    model:
      "Splash Sofia swam faster than the fish in her village pond. Soon she was racing dolphins along the coast and winning. Then she swam across the whole sea before her lunch got cold. One day, she swam so fast around an island that the water began to spin behind her. It spun faster and faster until it became a great whirlpool. Sailors still steer clear of that spinning water, and they call it Sofia's Swirl.",
  },
  {
    task: "Write a tall tale about a man who was so hungry he could eat anything. Make each meal bigger than the one before.",
    model:
      "Hungry Hank was always hungry. For breakfast as a boy, he ate a hundred pancakes. By the time he was grown, he could eat a whole wagon of corn for lunch. Then one supper, he ate an entire orchard of apples, trees and all. Finally, Hank was so hungry that he took a bite out of the side of a mountain. The bite is still there, a great curved cliff, and people call it Hank's Bite.",
  },
  {
    task: "Write a tall tale about a girl who could make anything grow by laughing. Make each laugh do more than the last.",
    model:
      "Giggling Grace could make plants grow just by laughing. A small giggle made the grass grow an inch. A chuckle made a whole tree burst into flowers. A belly laugh made the corn in the fields grow taller than the barn. One day, a traveling clown made her laugh so hard that the whole bare hillside turned into a forest in an afternoon. That is why forests are full of rustling leaves: they are still laughing with Grace.",
  },
  {
    task: "Write a tall tale about a boy who could throw farther than anyone. Make each throw farther than the one before.",
    model:
      "Pitching Pablo could throw a ball across the playground when he was four. At eight, he threw a ball across the river, and it landed in the next village. At twelve, he threw a stone so far that it skipped across the ocean and landed in another country. One night, he threw a ball so hard that it flew into the sky and never came down. It is still up there, glowing, and we call it the evening star.",
  },
  {
    task: "Write a tall tale about a woman who could stay awake forever. Make each night of staying awake more surprising than the last.",
    model:
      "Wide-Awake Wanda never needed to sleep. As a girl, she stayed up all night counting stars, and she counted every one. As a young woman, she stayed awake for a whole year to guard her sheep. Later, she stayed awake so long that the night itself grew tired and wanted to rest. So Wanda made a deal with the night: it could rest for a few hours each morning. That is how dawn came to be, when the night takes its nap.",
  },
  {
    task: "Write a tall tale about a boy whose breath was so cold it froze everything. Make each freeze bigger than the one before.",
    model:
      "Frosty Finn had breath so cold that he froze his soup when he blew on it. When he sighed, the puddles on the road turned to ice. When he yawned, a whole pond froze solid, and the town went skating. One hot summer, he took the deepest breath of his life and blew across a great lake. The water froze so hard that it never thawed again. That lake is the glacier that still lies between the mountains.",
  },
  {
    task: "Write a tall tale about a girl who could paint anything to life. Make each painting more amazing than the last.",
    model:
      "Painter Paz could make her paintings come alive. First she painted a butterfly, and it fluttered off the page. Then she painted a horse, and it galloped out of the room. Next she painted a river, and it flowed right out of the frame and across the floor. Finally, she painted the sky at sunset, and the colors floated up and spread across the real sky. Ever since, sunsets have been painted orange, pink and purple.",
  },
  {
    task: "Write a tall tale about a man who was so strong he could stop rivers. Make each feat bigger than the one before.",
    model:
      "Strong Sven could stop a stream with one boot. Then he blocked a river by lying down across it like a log. Next he held back a flood with his bare hands while the whole village escaped. Finally, when the sea tried to swallow the land, Sven pushed it back with a great shove of his shoulders. He pushed so hard that the land wrinkled up into tall cliffs. Those cliffs still stand along the coast, holding back the sea.",
  },
  {
    task: "Write a tall tale about a girl who could hear sounds from anywhere in the world. Make each sound she heard farther away than the last.",
    model:
      "Listening Lila could hear a mouse sneeze from the bottom of the garden. Soon she could hear the fish talking at the bottom of the lake. Next she could hear people laughing on the other side of the world. One night, she listened so hard that she heard the stars humming to each other. She hummed back, and the stars were so delighted that they began to twinkle. That is why stars have twinkled ever since.",
  },

  {
    task: "Write a tall tale about a boy who could blow the biggest bubbles. Make each bubble bigger than the one before.",
    model:
      "Bubble Ben could blow the biggest bubbles anyone had ever seen. First, he blew a bubble as big as a beach ball, and his little sister rode in it around the yard. Next, he blew one as big as a house, and the whole family floated to the picnic in it. Then he blew a bubble as big as a town and carried everyone across the river when the bridge was closed. Finally, he blew a bubble so huge that it lifted into the sky and wrapped around the whole Earth. That is why the sky looks round and shiny blue.",
  },
  {
    task: "Write a tall tale about a girl who could find anything that was lost. Make each thing she found bigger than the one before.",
    model:
      "Finder Faye could find anything. First, she found her father's glasses, which were on top of his head. Then she found a lost puppy hiding in a haystack three towns away. Next, she found a ship that had been missing for a hundred years at the bottom of the sea, and she pulled it up with a fishing line. Finally, when the Moon went missing one dark night, Faye climbed the tallest hill and found it hiding behind a cloud. She pulled it out by its corner, and that is why we sometimes see only part of the Moon.",
  },
  {
    task: "Write a tall tale about a man who could build anything in a day. Make each thing he built bigger than the one before.",
    model:
      "Hammer Hank could build anything in a day. On Monday, he built a doghouse before breakfast. On Tuesday, he built a whole farmhouse with a red barn. On Wednesday, he built a bridge across the widest river in the land, and he still had time for a nap. On Thursday, he built a staircase all the way up to the clouds so children could pick raindrops. On Friday, he was so tired that he lay down to rest, and his body became the Rocky Mountains. On Saturday, the children used his staircase to bring him a pillow.",
  },
  {
    task: "Write a tall tale about a girl whose giggle made things float. Make each giggle lift something bigger than the last.",
    model:
      "Giggling Grace had a laugh that made things float. When she giggled at breakfast, her cereal floated out of the bowl. When she laughed at a joke in class, every desk rose up to the ceiling. At the county fair, she laughed so hard at a clown that the Ferris wheel floated away like a balloon. One day, a heavy storm cloud sat over town and would not move. Grace told herself her funniest joke, laughed louder than ever, and the cloud floated right off to the sea. Ever since, people say laughter lightens any load.",
  },
  {
    task: "Write a tall tale about a boy who could run in his sleep. Make each sleepwalk longer than the last.",
    model:
      "Sleepy Sam ran whenever he slept. On his first night in a big bed, he ran to the kitchen and back without waking up. A week later, he ran to the next town and was home before his mother woke. By the end of summer, he was running across the whole country every night and leaving footprints that became roads. One night, he ran so far that he went around the world and came back from the other side. Now, when people see a long, straight road, they say Sam must have dreamed it.",
  },
  {
    task: "Write a tall tale about a girl who could talk to plants. Make each conversation do more than the last.",
    model:
      "Leafy Lena could talk to plants. First, she told her mother's tomato plant a joke, and it laughed so hard it grew ten tomatoes overnight. Then she sang to an old apple tree, and it bloomed in the middle of winter. Next, she asked a field of corn to grow taller, and it grew so high that birds built nests on top. Finally, she told the bare desert a story so beautiful that the sand cried with joy, and green grass sprang up everywhere. That is why some deserts bloom with flowers after a rain.",
  },
  {
    task: "Write a tall tale about a cowboy whose lasso was the longest in the West. Make each throw catch something bigger than the last.",
    model:
      "Lasso Larry had a rope longer than any river. First, he roped a runaway calf from the other side of the ranch. Next, he roped a tornado and tied it to a fence post until it calmed down. Then he roped a whole herd of wild horses from a mile away, all at once. Finally, when a comet came speeding toward Earth, Larry swung his lasso, caught its tail and whirled it right back into space. The comet's tail is still a bit crooked from that rope, and you can see it once every seventy-six years.",
  },
  {
    task: "Write a tall tale about a girl who could hold her breath forever. Make each dive deeper than the last.",
    model:
      "Deep-Sea Dora could hold her breath as long as she liked. First, she dove to the bottom of the town pond and brought back a lost ring. Next, she swam to the bottom of the lake and had lunch with a family of turtles. Then she dove to the bottom of the ocean, where she taught an octopus to juggle shells. Finally, she dove so deep that she reached the center of the Earth and warmed her hands by its fire. When she came back up, she was so warm that she heated the whole sea, and that is how warm ocean currents began.",
  },
];

/** artBank asks for a response to a work of art described in words. */
const artBank: readonly WritingItem[] = [
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a small fishing boat on a stormy sea at night. Huge dark-green waves rise around the boat, and white foam sprays into the air. A single yellow lantern glows at the front of the boat. In the top corner, the moon peeks out between black clouds.",
    model:
      "This painting shows a tiny fishing boat caught in a wild storm at night. Towering dark-green waves curl around it, and white foam explodes into the air. I think it is a painting about courage. The waves are so much bigger than the boat that it seems almost lost, yet the single yellow lantern keeps glowing at its front. The moon peeking between the black clouds also gives me hope that the storm will end. To me, the painting says that even a small light can stand up to a great darkness.",
  },
  {
    task: "Write a paragraph that responds to this sculpture: describe what it shows, say what you think of it and explain why.",
    source:
      "A bronze sculpture of an old woman sitting on a bench, feeding pigeons. She leans forward with a gentle smile, and one bird stands on her open hand. Her coat is patched at the elbows. Real people often sit beside the sculpture in the park.",
    model:
      "This bronze sculpture shows an old woman on a park bench, leaning forward to feed the pigeons. One bird stands on her open hand, and her coat is patched at the elbows. I think the sculpture is warm and welcoming. Her gentle smile and the bird resting on her hand show that she is kind and patient. The patches on her coat suggest that she does not have much, but she still shares what she has. Because people sit beside her on the real bench, the sculpture feels like a friend in the park.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a crowded city market in bright colors. Stalls are piled with red tomatoes, orange pumpkins and purple grapes. People in colorful clothes bargain and laugh. A boy in the front holds up a yellow balloon. The sky above is a clear, bright blue.",
    model:
      "This painting shows a busy city market full of people and bright food. The stalls overflow with red tomatoes, orange pumpkins and purple grapes, and the people bargain and laugh in colorful clothes. I think the painting is joyful. The bright colors fill every corner, so the market feels alive and noisy even though it is only paint. The boy holding up his yellow balloon looks so happy that I wanted to smile too. The clear blue sky makes the whole scene feel like a perfect day. It is a celebration of a crowded, cheerful place.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of an empty kitchen in the early morning. Pale gray light comes through a small window onto a wooden table. On the table are one cup, one plate and a single chair pushed in. The walls are a faded blue, and the clock on the wall shows six o'clock.",
    model:
      "This painting shows an empty kitchen in the pale light of early morning. On the wooden table there is just one cup, one plate and one chair, and the clock shows six o'clock. I think it is a quiet, lonely painting. Because there is only one of everything, it seems that a person lives here alone. The gray light and the faded blue walls make the room feel cool and still. Even so, I like how calm it is. The painting made me imagine who drinks from that cup each morning.",
  },
  {
    task: "Write a paragraph that responds to this sculpture: describe what it shows, say what you think of it and explain why.",
    source:
      "A tall sculpture made of shiny steel in the shape of a tree. Its branches twist upward, and instead of leaves, it has hundreds of small mirrors. When the sun shines, the mirrors throw spots of light across the square around it.",
    model:
      "This sculpture is a tall steel tree with twisting branches and hundreds of small mirrors instead of leaves. When the sun shines, the mirrors scatter spots of light across the square. I think it is a clever and playful sculpture. A real tree gives shade, but this one gives light, which turns the idea of a tree upside down. The twisting branches make it look as if it is growing toward the sky. I would love to stand under it on a sunny day and watch the light dance around me.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a field of sunflowers under a stormy sky. The sunflowers are bright yellow, and they all face the same way. Above them, the sky is dark purple, and a bolt of lightning cuts down in the distance. A small red farmhouse stands at the edge of the field.",
    model:
      "This painting shows a field of bright yellow sunflowers under a dark purple, stormy sky. Lightning strikes in the distance, and a small red farmhouse sits at the edge of the field. I find the painting exciting because of its contrast. The cheerful yellow flowers look even brighter against the gloomy sky, as if they are glowing. All the sunflowers face the same way, which makes them look brave, like soldiers waiting for the storm. The tiny farmhouse made me worry about the people inside. It is a painting full of tension.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a girl reading a book in a window seat. Rain streaks the glass behind her. She is wrapped in a green blanket, and a gray cat sleeps on her feet. A cup of tea steams on the windowsill. The room is lit by a warm orange lamp.",
    model:
      "This painting shows a girl curled up in a window seat with a book, while rain streaks the glass behind her. She is wrapped in a green blanket, a gray cat sleeps on her feet and a cup of tea steams beside her. I think it is the coziest painting I have seen. The cold rain outside makes the warm orange lamplight inside feel even more comforting. The sleeping cat and the steaming tea show that she is in no hurry at all. The painting makes me want to find a book and a blanket of my own.",
  },
  {
    task: "Write a paragraph that responds to this sculpture: describe what it shows, say what you think of it and explain why.",
    source:
      "A stone sculpture of a horse rearing up on its back legs. Its mane flies back as if in a strong wind, and its mouth is open. The stone is rough and gray, and the horse is twice the size of a real one. It stands on a high base in the middle of a town square.",
    model:
      "This stone sculpture shows a huge horse rearing up on its back legs in the middle of a town square. Its mane streams back and its mouth is open, as if it is neighing. I think the sculpture is powerful. Even though it is made of hard, rough stone, the flying mane makes it look full of movement, as if it might leap off its base. Because it is twice the size of a real horse and stands up high, people have to look up at it. It makes the whole square feel strong and proud.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting made only of shapes: large red circles, small blue squares and thin black lines that cross the canvas. The shapes overlap in some places. The background is plain white. The painting is called Music.",
    model:
      "This painting is made only of shapes: large red circles, small blue squares and thin black lines crossing a plain white background. At first I did not understand it, but the title, Music, changed my mind. I think it shows how music feels. The big red circles are like loud drumbeats, and the small blue squares are like quick, quiet notes. The black lines look like the lines of a melody moving across the page. Where the shapes overlap, it feels like many instruments playing together. It is a painting you can almost hear.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a grandfather teaching a boy to fly a kite on a beach. The kite is shaped like a red fish. The grandfather points to the sky while the boy holds the string with both hands. Their footprints trail behind them in the sand. The sea is calm and silver.",
    model:
      "This painting shows a grandfather teaching a boy to fly a red fish-shaped kite on a beach. The grandfather points to the sky while the boy grips the string with both hands. I think the painting is about passing something on. The grandfather's pointing hand shows that he is teaching, and the boy's tight grip shows how hard he is trying. The footprints trailing behind them tell me they have walked a long way together. The calm silver sea makes the moment feel peaceful. It reminds me of the things my own grandmother has taught me.",
  },
  {
    task: "Write a paragraph that responds to this sculpture: describe what it shows, say what you think of it and explain why.",
    source:
      "A sculpture of a giant hand rising out of a lake. Only the fingers and the palm show above the water. The hand is made of white stone, and birds often rest on the fingertips. In the morning, mist hangs around it.",
    model:
      "This sculpture is a giant white stone hand rising out of a lake, with only its palm and fingers above the water. Birds rest on its fingertips, and mist hangs around it in the morning. I think it is mysterious and a little magical. It looks as though a giant is lying under the lake and reaching up to the sky. The morning mist makes it seem like something from a dream. I like that the birds use it as a perch, because it makes the hand seem gentle instead of scary.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a snowy village at night. Small houses with glowing yellow windows sit along a winding road. Smoke curls from every chimney. A family walks up the road carrying a lantern, and the stars above are tiny white dots.",
    model:
      "This painting shows a snowy village at night, with little houses along a winding road and yellow light glowing from every window. Smoke curls from the chimneys, and a family walks up the road with a lantern. I think the painting feels warm, even though it shows snow. The glowing windows and curling smoke tell me that every house has a fire inside. The family with the lantern seems to be walking home, which makes the scene feel safe and happy. The tiny stars above add a quiet sparkle. It is a peaceful winter evening.",
  },

  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a busy train station. Steam rises from a black engine, and people hug each other on the platform. In the front, a small girl holds a suitcase almost as big as she is and looks up at a tall clock.",
    model:
      "This painting shows a busy train station full of steam, travelers and people hugging goodbye. In the front, a small girl holds a huge suitcase and looks up at a tall clock. I think this painting is about the excitement and worry of starting a journey. The suitcase is almost as big as she is, which makes me think she is going somewhere important, maybe alone for the first time. The clock makes me feel that time is running out before the train leaves. The painting reminds me of how big and new the world can feel.",
  },
  {
    task: "Write a paragraph that responds to this sculpture: describe what it shows, say what you think of it and explain why.",
    source:
      "A wooden sculpture of an elephant mother and her calf walking side by side. The calf's trunk is curled around the mother's tail. The wood is smooth and warm brown.",
    model:
      "This sculpture shows a mother elephant and her calf walking together. The little calf holds on to its mother's tail with its curled trunk. I think this sculpture is gentle and loving. The way the calf holds on shows how much it trusts its mother to lead the way. The smooth, warm brown wood makes the elephants look soft and safe, not big and scary. The sculpture makes me think about the people who look after me and how I hold on to them when I am unsure.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a quiet pond at sunset. A heron stands on one leg in the shallow water. The sky and the water are both orange and purple, and it is hard to tell where one ends and the other begins.",
    model:
      "This painting shows a calm pond at sunset with a heron standing on one leg in the water. The orange and purple sky is reflected so perfectly that the sky and pond seem to blend together. I think this is a very peaceful painting. The heron stands perfectly still, as if it is waiting for the day to end. Because the sky and water mix together, the whole picture feels like a dream. Looking at it makes me want to slow down and be quiet for a moment.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a family eating dinner around a round table. Steam rises from bowls of noodles. A grandmother laughs with her head thrown back, and a baby reaches for a spoon.",
    model:
      "This painting shows a family sharing a meal of noodles around a round table. The grandmother is laughing with her head thrown back, and a baby reaches for a spoon. I think this painting is full of happiness. The steam rising from the bowls makes the meal look warm and delicious. The grandmother's big laugh makes me feel like someone just told a funny story. The round table lets everyone see each other's faces. The painting shows that sharing food is about sharing time with the people you love.",
  },
  {
    task: "Write a paragraph that responds to this sculpture: describe what it shows, say what you think of it and explain why.",
    source: "A sculpture made of hundreds of old keys welded together into the shape of a bird spreading its wings.",
    model:
      "This sculpture shows a bird spreading its wings, but it is made entirely of hundreds of old keys. I think it is a clever and meaningful sculpture. Keys usually lock and unlock doors, so a bird made of keys makes me think of freedom, as if the bird has unlocked a cage and is about to fly away. The old keys might once have opened many different homes, so the bird could also be carrying lots of memories. I like how the artist turned ordinary objects into something that seems ready to soar.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a girl standing alone at the edge of a playground while other children play together in the background. She holds one end of a jump rope, and the other end lies on the ground.",
    model:
      "This painting shows a girl standing by herself at the edge of a playground while other children play behind her. She holds one end of a jump rope, but the other end lies on the ground. I think this painting is sad but also hopeful. The rope lying on the ground shows that she needs someone to play with, because you cannot jump rope alone. But she is still holding her end, as if she is waiting for someone to pick up the other one. The painting makes me want to be the person who picks it up.",
  },
  {
    task: "Write a paragraph that responds to this painting: describe what it shows, say what you think of it and explain why.",
    source:
      "A painting of a busy beehive. Golden honeycomb fills the picture, and dozens of bees crawl over it. One bee in the center carries a tiny drop of nectar.",
    model:
      "This painting shows a close view of a beehive, with golden honeycomb and many busy bees. In the center, one bee carries a tiny drop of nectar. I think this painting is about teamwork. All the bees are working at the same time, and each one has a job. The bee with the nectar shows that even the smallest effort adds to something bigger, like the honey filling the comb. The warm golden colors make the hive look cozy and rich. It makes me admire how much tiny creatures can build together.",
  },
  {
    task: "Write a paragraph that responds to this sculpture: describe what it shows, say what you think of it and explain why.",
    source:
      "A sculpture of a boy sitting on a rock, reading a book. The book is open, and paper birds seem to fly out of its pages into the air above him.",
    model:
      "This sculpture shows a boy reading on a rock while paper birds fly out of his open book. I think this is a magical sculpture about the power of reading. The birds flying out of the pages show how stories can carry your imagination far away. The boy is sitting still, but his mind seems to be flying with the birds. I love that the birds are made of paper, just like the pages of a book. The sculpture reminds me of how I feel when a good story takes me somewhere new.",
  },
];

/** artDetailsBank asks for a response to a work of art whose opinion rests on details of the work. */
const artDetailsBank: readonly WritingItem[] = [
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a lighthouse on a rocky island. Its beam of light stretches across a dark sea toward a small ship. The sky is full of heavy gray clouds, but a thin line of pink shows at the horizon.",
    model:
      "This painting shows a lighthouse on a rocky island, sending its beam across a dark sea toward a small ship. I think the painting is hopeful. First, the beam reaches all the way to the ship, as if the lighthouse is guiding it safely home. Second, although the sky is heavy with gray clouds, a thin line of pink shows at the horizon, which tells me that morning is coming. Together, these details turn a gloomy scene into one about safety and new beginnings.",
  },
  {
    task: "Write a paragraph about this sculpture. Say what you think of it, and point to at least two details of the sculpture that show why.",
    source:
      "A small clay sculpture of two children sharing an umbrella. The umbrella is tipped toward the smaller child, and the bigger child's shoulder is wet. Both are laughing.",
    model:
      "This clay sculpture shows two children laughing as they share an umbrella. I think it is a sculpture about kindness. The umbrella is tipped toward the smaller child, so the bigger child is giving up some of the shelter. Because of this, the bigger child's shoulder is wet, but they are still laughing, which shows they do not mind. These small details make a simple scene into a lesson about caring for others.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a city street at rush hour. Dozens of people in gray coats hurry in the same direction, looking at the ground. In the middle, one girl in a yellow raincoat stands still, looking up at a bird on a lamppost.",
    model:
      "This painting shows a crowded city street where dozens of people in gray coats rush in the same direction. I think the painting is telling us to slow down. All the hurrying people look at the ground, so they miss what is around them. In the middle, one girl in a bright yellow raincoat stands still and looks up at a bird on a lamppost. Her yellow coat makes her stand out from the gray crowd, just as her curiosity does. The painting made me want to look up more often.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a garden in autumn. A huge orange maple tree drops its leaves onto a stone path. An empty swing hangs from one branch. A rake leans against the tree, and a small pile of leaves lies beside it.",
    model:
      "This painting shows an autumn garden with a huge orange maple tree dropping its leaves onto a stone path. I think the painting feels a little sad. The empty swing hanging from the branch makes me wonder who used to play on it and where they have gone. The rake leaning against the tree and the small, unfinished pile of leaves suggest that someone stopped working and left. Even with its bright orange colors, the garden seems to be waiting for someone to come back.",
  },
  {
    task: "Write a paragraph about this sculpture. Say what you think of it, and point to at least two details of the sculpture that show why.",
    source:
      "A metal sculpture of a giant bicycle made of old spoons, forks and keys welded together. It stands outside a recycling center. Its wheels really turn when the wind blows.",
    model:
      "This sculpture is a giant bicycle built from old spoons, forks and keys welded together. I think it is a clever and fun sculpture. Because it is made of things people threw away, it shows that old objects can become something new, which is perfect for a place outside a recycling center. Its wheels really turn in the wind, so it seems to be moving even though no one is riding it. The sculpture makes recycling look exciting.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a lion resting in tall golden grass at sunset. The lion's eyes are half closed, and its tail curls lazily. Behind it, the sun is a huge orange circle sinking below the horizon. Two small birds sit on a branch nearby.",
    model:
      "This painting shows a lion resting in tall golden grass as the sun sets behind it. I think the painting is peaceful rather than frightening. The lion's half-closed eyes and lazily curled tail show that it is relaxed and sleepy. The two small birds sitting calmly on a nearby branch are not afraid of it at all. The huge orange sun sinking below the horizon gives the whole scene a warm, drowsy glow. It shows a wild animal at a quiet moment.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a classroom on the last day of school. Paper airplanes fly through the air, and children throw their hats up. The teacher stands at the front, smiling, with a paper airplane stuck in her hair. Sunlight floods through the open windows.",
    model:
      "This painting shows a classroom on the last day of school, full of flying paper airplanes and tossed hats. I think it is a wonderfully happy painting. The sunlight flooding through the open windows makes it feel like the first day of summer. The funniest detail is the teacher, who is smiling even with a paper airplane stuck in her hair, so I can tell she is enjoying the moment too. The hats in the air show how free and excited the children feel.",
  },
  {
    task: "Write a paragraph about this sculpture. Say what you think of it, and point to at least two details of the sculpture that show why.",
    source:
      "A wooden sculpture of an owl carved from a single tree stump. Its huge eyes are made of polished amber that shines in the light. Its wings are folded, and every feather is carved one by one.",
    model:
      "This sculpture is an owl carved from a single tree stump. I think it is a beautiful piece of work. Its huge amber eyes shine in the light, which makes the owl look wise and alive, as if it is watching me. Every feather on its folded wings is carved one by one, which shows how patient and careful the artist must have been. Because it was made from a stump, the owl seems to have grown right out of the forest.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a train crossing a high bridge over a deep valley. White steam pours from the engine. Far below, a river winds between green hills, and a tiny village sits by the water. People wave from the train's windows.",
    model:
      "This painting shows a train crossing a high bridge over a deep green valley. I think it captures the excitement of a journey. The white steam pouring from the engine shows that the train is moving fast. The people waving from the windows look happy to be going somewhere new. Far below, the tiny village and the winding river show just how high up the bridge is, which made me feel a little dizzy. The painting makes me want to take a trip.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a forest at night, lit only by fireflies. Hundreds of tiny green-yellow lights float between dark trees. A fox sits in a clearing, looking up at them. The moon is hidden.",
    model:
      "This painting shows a dark forest lit only by hundreds of fireflies. I think it is magical. Because the moon is hidden, the tiny green-yellow lights are the only brightness, so they look like stars that have come down to the ground. The fox sitting in the clearing and looking up at them seems as amazed as I am. These details make an ordinary forest feel like a place in a fairy tale.",
  },
  {
    task: "Write a paragraph about this sculpture. Say what you think of it, and point to at least two details of the sculpture that show why.",
    source:
      "A sculpture of a whale made of thousands of plastic bottles collected from beaches. It is as long as a bus and hangs from the ceiling of a museum hall. Light shines through the bottles, making blue shadows on the floor.",
    model:
      "This sculpture is a whale as long as a bus, made from thousands of plastic bottles collected from beaches. I think it is both beautiful and serious. The light shining through the bottles makes blue shadows on the floor, as if the hall were under the sea. But the fact that every bottle came from a beach reminds us how much plastic ends up in the ocean, where real whales live. The sculpture makes people stop, look and think about what they throw away.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a girl standing at the top of a high diving board. Below her, the pool is bright blue. Her toes curl over the edge, and her arms are held out to the sides. In the stands, a small crowd watches.",
    model:
      "This painting shows a girl at the top of a high diving board, with a bright blue pool far below. I think the painting is full of suspense. Her toes curling over the edge show that she is nervous and holding on. Her arms held out to the sides make it look as though she is about to jump or is trying to keep her balance. The watching crowd adds to the pressure. I wanted to know whether she jumped.",
  },

  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of an old fisherman mending a net on a dock at dawn. His hands are rough and wrinkled. Beside him, a young boy watches closely, holding a piece of the net.",
    model:
      "This painting shows an old fisherman mending his net at dawn while a young boy watches. I think the painting is about passing knowledge from one generation to the next. First, the fisherman's rough, wrinkled hands show that he has done this work for many years. Second, the boy is holding a piece of the net, which tells me he is learning to do it himself. The early morning light also makes it feel like a new beginning. Together, these details show how skills are handed down.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a garden after a storm. Broken branches lie on the ground, but one red tulip stands straight up. Drops of water shine on its petals in the sunlight.",
    model:
      "This painting shows a garden that has just been hit by a storm. I think it is a painting about strength. First, broken branches lie all over the ground, which shows how fierce the storm was. Second, in the middle of the damage, one red tulip still stands straight up. The water drops shining on its petals in the sunlight make it look proud, as if it survived the storm. These details show that even something small and delicate can be strong.",
  },
  {
    task: "Write a paragraph about this sculpture. Say what you think of it, and point to at least two details of the sculpture that show why.",
    source:
      "A metal sculpture of a dancer frozen in the middle of a spin. Her skirt flares out, and thin wires curl around her like ribbons of wind.",
    model:
      "This sculpture shows a dancer caught in the middle of a spin. I think the sculpture is full of energy, even though it cannot move. First, her skirt flares out wide, just as a real skirt does when someone turns quickly. Second, thin wires curl around her like ribbons of wind, which makes it look as if the air is moving with her. These details make the hard metal seem light and alive, and I can almost hear the music she is dancing to.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a classroom at the end of the day. The chairs are on the desks, and the board still has math problems on it. A single lunchbox has been left behind under a desk.",
    model:
      "This painting shows an empty classroom at the end of the school day. I think it feels quiet and a little lonely. First, the chairs are already turned up on the desks, which shows that everyone has gone home. Second, a single lunchbox has been left behind under one desk, which makes me wonder about the child who forgot it. The math problems still on the board remind me of the noisy day that just ended. These details make the silence of the room feel even bigger.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of two old friends playing chess in a park. One man is smiling, with his hand over a piece. The other leans forward with his chin on his fist, thinking hard. Autumn leaves fall around them.",
    model:
      "This painting shows two old friends playing chess in a park. I think the painting is about friendship and enjoying time together. First, one man is smiling with his hand over a chess piece, as if he has just thought of a clever move. Second, his friend leans forward with his chin on his fist, thinking hard, so I can tell the game is close. The falling autumn leaves suggest that they have been friends for many years. These details make the scene feel warm and peaceful.",
  },
  {
    task: "Write a paragraph about this sculpture. Say what you think of it, and point to at least two details of the sculpture that show why.",
    source:
      "A stone sculpture of a mother holding a baby high above her head. The mother's face is turned up, smiling, and the baby's arms are stretched wide.",
    model:
      "This sculpture shows a mother lifting her baby high above her head. I think it is a joyful sculpture about love. First, the mother's face is turned up toward the baby, and she is smiling, which shows how proud and happy she is. Second, the baby's arms are stretched wide, as if the baby is flying or reaching for the sky. Even though the sculpture is made of heavy stone, these details make it feel light and full of happiness.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a narrow street in the rain at night. Shop windows glow yellow, and their light reflects in puddles on the street. A person with a red umbrella walks away from the viewer.",
    model:
      "This painting shows a narrow street on a rainy night. I think the painting is calm and a little mysterious. First, the glowing yellow shop windows reflect in the puddles, so the whole street shines even in the dark. Second, a person with a red umbrella is walking away, and I cannot see their face, which makes me wonder where they are going. The red umbrella stands out against the dark colors. These details make an ordinary rainy night feel beautiful.",
  },
  {
    task: "Write a paragraph about this painting. Say what you think of it, and point to at least two details of the painting that show why.",
    source:
      "A painting of a tiny boat with a white sail on a huge, calm blue sea. There is no land in sight, and a few seagulls fly overhead.",
    model:
      "This painting shows a tiny sailboat alone on a huge, calm sea. I think it is a painting about adventure and freedom. First, there is no land anywhere in sight, which makes me feel that the sailor has gone far away to explore. Second, the sea is calm and blue, so the journey looks peaceful rather than scary. The seagulls flying overhead make me think land might be closer than it seems. These details make me want to set sail and discover something new.",
  },
];

/** taleArtTopics4 are the judged writing topics of grade 4 for a tall tale and a response to art. */
export const taleArtTopics4: readonly TopicDef[] = [
  {
    id: "writing-a-tall-tale",
    title: t("Writing a Tall Tale", "写荒诞故事"),
    summary: t(
      "Write a tall tale about a hero with one extraordinary power, with exaggeration that grows from event to event, events in order and an ending that explains something in nature or the world.",
      "写一个荒诞故事：主人公有一种非凡的本领，夸张一件比一件大，事件按顺序发展，结尾解释自然或世界中某样东西的由来。",
    ),
    intro: t(
      "In a tall tale, a girl born running does not merely win a race—she outruns the morning train, catches up with yesterday, and drags a rain cloud home so fast it shreds into summer showers. Bigger and bigger feats plus a playful “that is why...” ending make a tall tale sparkle.",
      "在荒诞故事里，天生善跑的女孩不只是赢得赛跑——她跑赢早班火车、追上昨天，还把雨云拉回家拉成零星阵雨。层层升级的夸张加上风趣的“这就是为什么……”结尾，才写出地道的荒诞故事。",
    ),
    prerequisites: ["writing-a-narrative-paragraph", "showing-not-telling"],
    encompasses: [{ topic: "showing-not-telling", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g4-talltale-hero", "g4-talltale-exaggeration", "g35-narrative-sequence", "g4-talltale-ending"].map(criterion),
    knowledgePoints: [
      point(
        "a-hero-and-an-ending-that-explains",
        t("A Hero and an Ending That Explains", "主人公和解释由来的结尾"),
        t(
          "A **tall tale** begins with a hero who has one amazing power: *Swift Sally was born running.* It ends by explaining, playfully, how something in the world came to be: *That is why summer storms come in quick, patchy showers.* The power of the hero is what makes the ending happen.\n\n> **Watch out.** Do not just stop after one funny feat—connect your hero's power directly to a playful ending that explains something in nature or the world.",
          "**荒诞故事**以一个拥有一种惊人本领的主人公开头：*Swift Sally was born running.* 结尾用风趣的方式解释世界上某样东西的由来：*That is why summer storms come in quick, patchy showers.* 正是主人公的本领带来了这个结尾。\n\n> **注意。** 不要写完一件趣事就草草收尾——要把主人公的非凡本领直接连到一个风趣解释自然或世界由来的结尾上。",
        ),
        writingGenerator(
          t(
            "Write a tall tale in English, with a hero who has one amazing power and an ending that explains something.",
            "用英语写一个荒诞故事，主人公有一种惊人的本领，结尾解释某样东西的由来。",
          ),
          taleBank,
          ["g4-talltale-hero", "g4-talltale-ending", "g35-narrative-sequence"],
          { minWords: 70, maxChars: 2000 },
          checkedPiece(
            "Check that your tale introduces one extraordinary hero, keeps events in clear order, and ends by playfully explaining how something in the world came to be.",
            "检查你的故事写出了主人公的一项非凡本领、事件顺序清楚，并且结尾风趣地解释了自然或世界中某样东西的由来。",
          ),
        ),
      ),
      point(
        "exaggeration-that-grows",
        t("Exaggeration That Grows", "越来越大的夸张"),
        t(
          "In a tall tale the exaggeration **grows**. Each feat is bigger than the one before: first the hero carries the groceries, then the whole market, then a ship over a mountain. Words such as *first*, *then*, *next* and *finally* keep the events in order as they climb toward the biggest feat of all.\n\n> **Watch out.** Do not put the biggest feat first—build from a small start to an impossible climax so the humor keeps climbing.",
          "荒诞故事中的夸张是**越来越大**的。每件壮举都比前一件更大：主人公先是提起买的东西，然后扛起整个市场，接着把一艘船搬过山去。*first*、*then*、*next*、*finally* 这样的词让事件按顺序推进，一直推向最大的壮举。\n\n> **注意。** 不要一开头就把最夸张的事写出来——要从小处起笔、一步步升级到最惊人的高潮。",
        ),
        writingGenerator(
          t(
            "Write a tall tale in English in which each feat is bigger than the one before.",
            "用英语写一个荒诞故事，每件壮举都比前一件更大。",
          ),
          taleGrowsBank,
          ["g4-talltale-exaggeration", "g35-narrative-sequence", "g4-talltale-hero"],
          { minWords: 60, maxChars: 2000 },
          checkedPiece(
            "List your hero's feats in order from first to last and verify that each one is bigger and more outrageous than the one before.",
            "按先后顺序列出主人公的几件壮举，确认每一件都比前一件更大、更夸张。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-response-to-art",
    title: t("Writing a Response to a Work of Art", "写艺术作品赏析"),
    summary: t(
      "Write a paragraph about a painting or sculpture described in words: what it shows, in precise words, what you think of it, details of the work that support your opinion, and a closing.",
      "就一件用文字描述的绘画或雕塑写一个段落：用准确的词语写出它表现了什么，说出你的看法，用作品的细节支持你的观点，并写一个结尾。",
    ),
    intro: t(
      "A great response to a painting does more than say *I like it*: it paints the scene in precise words (*towering dark-green waves*, *a single yellow lantern*) and points straight to those details to explain what the artwork makes you think or feel.",
      "好的艺术赏析不只是说 *I like it*：它用精准的词描绘画面（如 *towering dark-green waves*、*a single yellow lantern*），并紧扣这些细节说明作品带给你的感受与看法。",
    ),
    prerequisites: ["writing-a-descriptive-paragraph", "writing-an-opinion-paragraph"],
    encompasses: [
      { topic: "writing-a-descriptive-paragraph", weight: 0.2 },
      { topic: "writing-an-opinion-paragraph", weight: 0.2 },
    ],
    xp: 22,
    strand: "writing",
    criteria: ["g35-describe-precise", "w4-states-opinion", "g4-art-details-support", "w4-concludes"].map(criterion),
    knowledgePoints: [
      point(
        "describing-a-work-and-your-view",
        t("Describing a Work and Your View", "描述作品和你的看法"),
        t(
          "A response to art does two things. It **describes** the work in precise words, *towering dark-green waves*, not just *big waves*. And it gives the writer's **opinion**: *I think it is a painting about courage.* It ends with a sentence that sums up what the work means to the writer.\n\n> **Watch out.** Do not only summarize what is in the picture without sharing your own view—and do not give a view without describing the work first.",
          "艺术作品赏析要做两件事：用准确的词语**描述**作品，写 *towering dark-green waves*，而不只是 *big waves*；并且说出写作者的**看法**：*I think it is a painting about courage.* 最后用一个句子总结这件作品对写作者的意义。\n\n> **注意。** 不要只描述画面却不写自己的看法，也不要只写看法却不先描绘作品。",
        ),
        writingGenerator(
          t("Write a paragraph in English that responds to the work of art described below.", "用英语写一个段落，赏析下面描述的艺术作品。"),
          artBank,
          ["g35-describe-precise", "w4-states-opinion", "w4-concludes"],
          { minWords: 60, maxChars: 2000 },
          checkedPiece(
            "Check that your paragraph describes the work with precise words, clearly states your opinion, explains why, and closes with a summing-up sentence.",
            "检查你的段落用精准词语描述了作品、清楚表达了个人看法并说明原因，最后以总结句收尾。",
          ),
        ),
      ),
      point(
        "details-that-support-your-view",
        t("Details That Support Your View", "支持看法的细节"),
        t(
          "An opinion about art is convincing when it points to the **work itself**. Do not only say *I like it*: say what in the work makes you think so. *The umbrella is tipped toward the smaller child, so the bigger child's shoulder is wet* explains why the sculpture is about kindness.\n\n> **Watch out.** Stick to details actually present in the description—do not invent colors or objects that the source never mentions.",
          "对艺术作品的看法要有说服力，就要指向**作品本身**。不要只说 *I like it*，要说出作品中是什么让你这样想。*The umbrella is tipped toward the smaller child, so the bigger child's shoulder is wet* 说明了为什么这件雕塑表现的是善良。\n\n> **注意。** 紧扣材料中真实给出的细节——不要凭空编造原文没提到的颜色或物体。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English about the work of art described below, supporting your view with its details.",
            "用英语就下面描述的艺术作品写一个段落，用作品的细节支持你的看法。",
          ),
          artDetailsBank,
          ["g4-art-details-support", "w4-states-opinion", "w4-concludes"],
          { minWords: 60, maxChars: 2000 },
          checkedPiece(
            "Count at least two specific details from the artwork description that back up your opinion, and verify your closing sentence ties them together.",
            "数一数你在段落里至少引用了作品描述中的两个具体细节来支持看法，并确认结尾句收束了全段。",
          ),
        ),
      ),
    ],
  },
];
