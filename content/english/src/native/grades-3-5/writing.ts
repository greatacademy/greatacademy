// Grades 3 to 5: writing judged by a model, one kind of paragraph for each of several units: a story, a summary,
// a comparison, causes and effects, and a description (W4).

import { type CriterionSpec, type TopicDef, t } from "@ga/content";
import { criterionById, point, type WritingItem, writingGenerator } from "@ga/subject-english";

const criterion = (id: string): CriterionSpec => {
  const found = criterionById(id);
  if (!found) throw new Error(`unknown criterion ${id}`);
  return found;
};

const checkedParagraph = (checkEn: string, checkZh: string) => (model: string) =>
  t(`One good paragraph:\n\n> ${model}\n\n**Check.** ${checkEn}`, `一个好的段落：\n\n> ${model}\n\n**检验。** ${checkZh}`);

const checkedSummary = (checkEn: string, checkZh: string) => (model: string) =>
  t(`One good summary:\n\n> ${model}\n\n**Check.** ${checkEn}`, `一个好的摘要：\n\n> ${model}\n\n**检验。** ${checkZh}`);

/** storyBank asks for a short story in one paragraph, on the themes of fables and stories of school and home. */
const storyBank: readonly WritingItem[] = [
  {
    task: "Write a short story in one paragraph about a character who loses something important and finds it in a surprising place.",
    model:
      'On the morning of the class trip, Leo could not find his lucky cap. He searched under his bed, behind the sofa and even in the fridge. "We leave in ten minutes!" his mom called. Leo sat on the stairs and sighed. Then he heard a scratching sound from the dog\'s basket. There was Biscuit, curled up asleep with the cap under her nose. Leo laughed, brushed off the dog hair and ran for the bus.',
  },
  {
    task: "Write a short story in one paragraph about a boastful animal who learns a lesson.",
    model:
      'A peacock strutted around the farmyard telling everyone that his feathers were the finest in the land. "No one can match me," he said. One afternoon, a fox crept toward the hens. The plain brown hens hid in the tall grass, but the peacock\'s bright tail shone in the sun, and the fox chased him all the way to the barn. Safe at last, the peacock sat quietly beside the hens. From then on, he never bragged about his feathers again.',
  },
  {
    task: "Write a short story in one paragraph about two friends who disagree and find a way to solve the problem.",
    model:
      'Ana and Rosa had saved their money to buy one game to share, but they could not agree on which one. Ana wanted a puzzle game, and Rosa wanted a racing game. They argued all the way to the store. Standing in front of the shelf, Rosa had an idea. "Let\'s buy the racing game now," she said, "and next month we\'ll get your puzzle." Ana smiled and shook her hand. By the end of the summer, they had both games and were still best friends.',
  },
  {
    task: "Write a short story in one paragraph about a character who is nervous before doing something for the first time.",
    model:
      "Mei's hands shook as she waited behind the curtain for her first piano recital. She could hear the audience whispering and coughing. When her name was called, she walked to the piano and sat down slowly. For a moment, she forgot the first note. Then she remembered her teacher's words: \"Just play the first bar, and the rest will follow.\" She pressed the keys, and the music came back to her. When she finished, the room filled with clapping, and Mei could not stop smiling.",
  },
  {
    task: "Write a short story in one paragraph about a storm that changes a family's plans.",
    model:
      'The Parks had packed the car for a day at the beach when the sky turned dark gray. Thunder rumbled, and rain began to pound on the roof. "So much for the beach," groaned Jun. Instead, his dad spread a blanket on the living room floor, and his mom brought out the picnic basket. They ate sandwiches, played cards and listened to the rain. When the storm passed, Jun said it was the best beach day they had ever had at home.',
  },
  {
    task: "Write a short story in one paragraph about a greedy character who wants more than they need.",
    model:
      "A squirrel named Nutley found a tree full of acorns in the autumn. Instead of sharing, he tried to carry them all to his nest at once. He stuffed his cheeks until they bulged and grabbed three more in his paws. Halfway up the tree, he slipped, and every acorn tumbled to the ground. The other squirrels gathered them up in a moment. That winter, Nutley learned that a full nest is worth less than good neighbors.",
  },
  {
    task: "Write a short story in one paragraph about a character who helps a stranger.",
    model:
      'On her way home from school, Priya saw an old man staring at a map with a puzzled frown. "Are you lost?" she asked. He said he was looking for the library, but every street looked the same to him. Priya was in a hurry, but she walked him three blocks to the library door. The man thanked her and pressed a small paper star into her hand. When she got home, she unfolded it and found a note: "Kindness always finds its way back."',
  },
  {
    task: "Write a short story in one paragraph about a timid character who does something brave.",
    model:
      "Tomas was the quietest boy in his class, and he never raised his hand. During a field trip to the river, a little girl's hat blew into the water and floated toward a fallen branch. Everyone shouted, but no one moved. Tomas took a deep breath, grabbed a long stick and carefully hooked the hat before the current carried it away. The girl hugged her wet hat, and the whole class cheered. For the first time, Tomas did not mind everyone looking at him.",
  },
  {
    task: "Write a short story in one paragraph about a curious character who opens a door they were told to leave closed.",
    model:
      'Grandpa had told Nina never to open the little blue door at the top of the attic stairs. One rainy afternoon, her curiosity was stronger than her promise. She turned the stiff handle, and the door creaked open. Inside, dusty boxes were stacked to the ceiling, and in the middle stood a wooden rocking horse with a faded red saddle. "That was mine when I was your age," said Grandpa behind her. Nina froze, but he only smiled and helped her carry the horse downstairs.',
  },
  {
    task: "Write a short story in one paragraph about a stubborn character who refuses to ask for help.",
    model:
      'Marco was sure he could build the bookshelf by himself. He spread the boards across the floor and ignored the instructions. "Do you want a hand?" his sister asked. "No, I\'ve got it," he said. An hour later, the shelf leaned to one side, and three screws were left over. Marco stared at it for a long time. Finally, he sighed and called his sister. Together they took it apart, followed the steps, and in twenty minutes the shelf stood straight and strong.',
  },
  {
    task: "Write a short story in one paragraph about a loyal friend, animal or person, who keeps a promise.",
    model:
      "Every afternoon, Hana's old dog Mochi waited by the gate for her school bus. One day, a snowstorm closed the roads, and the bus was two hours late. Her parents called Mochi inside, but he would not leave his place by the gate. Snow piled up on his back as he sat and watched the empty road. When the bus finally crept around the corner, Mochi barked and wagged his whole body. Hana knelt in the snow and hugged him, and he licked the snowflakes off her cheeks.",
  },
  {
    task: "Write a short story in one paragraph about a character who makes a mistake and sets it right.",
    model:
      'While playing catch in the yard, Oliver threw the ball too high, and it smashed Mrs. Grant\'s kitchen window. He wanted to run and hide. Instead, he walked to her door with his heart pounding and knocked. "I broke your window," he said quietly. Mrs. Grant frowned at first, but then she thanked him for telling the truth. Oliver spent the next three Saturdays raking her leaves to help pay for the glass, and by the end, they had become good friends.',
  },

  {
    task: "Write a short story in one paragraph about a lazy character who learns the value of hard work.",
    model:
      'All summer, the grasshopper sang and danced while the ant carried seeds to her nest. "Why work so hard on such a lovely day?" the grasshopper laughed. When winter came, snow covered the fields, and the grasshopper had nothing to eat. Shivering, he knocked on the ant\'s door. The ant shared a little of her food, and the grasshopper promised that next summer he would gather seeds too. He kept his word, and he never went hungry again.',
  },
  {
    task: "Write a short story in one paragraph about a character who tells a lie and regrets it.",
    model:
      'When Mom asked who broke the blue vase, Ella pointed at the cat. Whiskers was sent outside for the whole evening, crying at the door. Ella lay in bed feeling sick. The cat had done nothing wrong, and she had blamed him to save herself. Finally, she crept downstairs. "Mom, it was me," she whispered. Her mom hugged her and said she was proud of her for telling the truth. Then Ella went out and carried Whiskers back inside.',
  },
  {
    task: "Write a short story in one paragraph about a small character who outsmarts a big one.",
    model:
      'A hungry lion caught a tiny mouse and was about to eat it. "Please let me go," squeaked the mouse. "One day I will help you." The lion laughed but let it go. A week later, the lion was trapped in a hunter\'s net and roared for help. The mouse heard him and came running. It chewed through the ropes one by one until the lion was free. From then on, the lion never laughed at small creatures again.',
  },
  {
    task: "Write a short story in one paragraph about a character who wishes for something and gets a surprise.",
    model:
      "Every night, Ben wished on a star for a little brother. One morning, his parents sat him down with big smiles. \"You're going to have a sister,\" they said. Ben's face fell. He had wanted someone to play football with. But when baby Rose came home and grabbed his finger with her tiny hand, he forgot all about it. Years later, Rose was the best goalkeeper in the neighborhood, and Ben was her biggest fan.",
  },
  {
    task: "Write a short story in one paragraph about a team that wins because everyone helps.",
    model:
      "The class garden was a mess of weeds, and the flower show was only a week away. Nobody thought they could fix it in time. Then Priya made a plan. Some children pulled weeds, some carried water, and some painted signs. Even the shy boy at the back built a little fence. On the day of the show, their garden was bright with marigolds and sunflowers. When it won first prize, every child cheered, because every child had helped.",
  },
  {
    task: "Write a short story in one paragraph about a character who learns that being different is a good thing.",
    model:
      'Zara the zebra was the only one in her herd with crooked stripes. The other zebras teased her, and she wished she could look like them. One day, a lion crept close to the herd. Everyone ran, but the lion could not tell the zebras apart, except for one. "Follow the crooked stripes!" Zara\'s mother shouted. Zara led the herd to safety across the river. After that, nobody teased her, and Zara was proud of her stripes.',
  },
  {
    task: "Write a short story in one paragraph about a character who is jealous of a friend.",
    model:
      'When Leo\'s best friend, Sam, got a shiny new bike, Leo felt a hot, prickly feeling inside. He stopped calling Sam and played alone in his yard. One afternoon, Sam rode up and stopped at the gate. "I miss you," Sam said. "Want to take turns riding?" Leo felt ashamed. They spent the afternoon racing up and down the street, and Leo realized that having a good friend was much better than having a new bike.',
  },
  {
    task: "Write a short story in one paragraph about an old toy that goes on an adventure.",
    model:
      "Teddy had sat on the shelf for years, watching dust settle on his ears. One windy day, he fell out of the open window and tumbled into the garden. A puppy picked him up and carried him across the park, past the pond and through a hole in the fence. Finally, the puppy dropped him at the feet of a little girl crying on a bench. She hugged Teddy tightly and smiled. For the first time in years, Teddy felt loved.",
  },
];

/** sceneBank asks for a story that shows what happens through dialogue and detail. */
const sceneBank: readonly WritingItem[] = [
  {
    task: "Write a short story in one paragraph about a pet who gets into trouble. Use at least one line of dialogue.",
    model:
      'When I came home from school, our kitten Pepper was sitting in the middle of a white cloud. She had knocked over the flour bag, and her black fur was dusted from nose to tail. "Pepper!" I cried. She blinked at me and sneezed, which sent a puff of flour into the air. I scooped her up and carried her to the sink. By dinner, Pepper was clean and fluffy again, and the kitchen floor was the cleanest it had ever been.',
  },
  {
    task: "Write a short story in one paragraph about a character who tries to cook something for the first time. Show what the character does and feels.",
    model:
      "Sam wanted to surprise his mom with pancakes on her birthday. He cracked two eggs, and one shell fell into the bowl, so he fished it out with a spoon. The first pancake stuck to the pan and tore in half. Sam felt like giving up. He turned the heat down, added more butter and tried again. This time the pancake slid around the pan, golden and round. When his mom came downstairs, a tall, slightly crooked stack was waiting for her.",
  },
  {
    task: "Write a short story in one paragraph about a character who finds a strange object in the garden. Use dialogue or details to show what happens.",
    model:
      'While digging a hole for her tomato plant, Lucy\'s shovel hit something hard. She brushed away the dirt and found a small metal box with a rusty lock. "Dad, come quick!" she called. Together they pried it open with a screwdriver. Inside lay a faded photo of a girl standing in the same garden, holding the same box. On the back were the words "Hidden by Ellen, 1952." Lucy decided to write her own note and bury the box again for the next child to find.',
  },
  {
    task: "Write a short story in one paragraph about a character who is lost in a crowded place. Show what the character sees and feels.",
    model:
      "One minute Ben was holding his sister's hand at the busy market, and the next minute she was gone. Tall people pushed past him, and the smell of fried fish and oranges filled the air. His heart pounded. He remembered what his parents always said: stand still and look for a worker. He spotted a woman in a red apron behind the fruit stall and told her his sister's name. A few minutes later, his sister came running, and Ben hugged her so hard that her shopping bag fell.",
  },
  {
    task: "Write a short story in one paragraph about a character who has to keep a secret. Use at least one line of dialogue.",
    model:
      'Grace knew about the surprise party for her brother, and keeping quiet was the hardest thing she had ever done. At breakfast, he asked, "Why is everyone acting so strange?" Grace stuffed a big piece of toast into her mouth so she would not have to answer. All day she avoided him and hummed loudly whenever he came near. That evening, when the lights flicked on and everyone shouted "Surprise!", her brother turned to her and laughed. "So that\'s why you were humming all day!"',
  },
  {
    task: "Write a short story in one paragraph about a character who wins or loses a race. Show how the character feels.",
    model:
      'The whistle blew, and Kiara shot off the starting line. For the first lap, she stayed right behind the leader, her breath coming fast and her legs burning. On the last turn, her shoe came loose, and two runners passed her. She crossed the line in fourth place and stared at the ground. Then her coach jogged over and said, "You ran your best time ever." Kiara looked at the clock, saw her time and felt a slow smile spread across her face.',
  },
  {
    task: "Write a short story in one paragraph about a character who meets a new neighbor. Use dialogue or details to show what happens.",
    model:
      'A moving truck pulled up next door, and a boy about my age climbed out holding a fishbowl. "Is there a park around here?" he asked, looking around nervously. I told him about the pond at the end of our street where turtles sun themselves on logs. His face lit up, and he set the fishbowl carefully on the steps. That afternoon, we sat on the bank and counted eleven turtles. By the end of the week, he was not my new neighbor anymore; he was my friend.',
  },
  {
    task: "Write a short story in one paragraph about a character who makes a mistake and fixes it. Show what the character does and feels.",
    model:
      'Jack was throwing a ball against the wall when it bounced off and knocked his grandmother\'s blue vase off the shelf. It cracked into three pieces. His stomach twisted, and for a second he thought about hiding them under the sofa. Instead, he carried the pieces to the kitchen. "I broke your vase, Grandma. I\'m sorry," he said quietly. She looked at the pieces and then at him. "Thank you for telling me," she said. That afternoon, they glued the vase back together, and Grandma said it looked even more special with its cracks.',
  },
  {
    task: "Write a short story in one paragraph about a character who hears a strange noise at night. Use at least one line of dialogue.",
    model:
      'Late one night, Lucy woke to a scratching sound inside her bedroom wall. She pulled the blanket up to her nose and listened. Scratch, scratch, then a tiny squeak. "Dad," she whispered loudly, "there\'s something in the wall!" Her dad came in with a flashlight and pressed his ear to the wallpaper. Then he grinned. "I think a mouse has moved in," he said. The next morning they set a kind trap, and by the weekend the little mouse was living happily in the woods behind the house.',
  },
  {
    task: "Write a short story in one paragraph about a race or contest that does not go as planned. Show what the character thinks and feels.",
    model:
      "Ravi had practiced for the school race every day for a month. When the whistle blew, he shot ahead of everyone, his legs pumping and the wind in his face. Halfway around the track, his shoelace came untied, and he stumbled onto the grass. His face burned as the other runners passed him. For a second he wanted to stay down. Then he tied the lace tight, stood up and ran as hard as he could. He finished fifth, but the crowd cheered louder for him than for the winner.",
  },
  {
    task: "Write a short story in one paragraph about a child who visits a grandparent and learns something new. Use at least one line of dialogue.",
    model:
      "On Saturdays, Ellie visited her grandmother, who lived in a small house full of plants. This time Grandma handed her a lump of soft clay. \"Today I'll teach you to make a bowl,\" she said. Ellie pressed her thumbs into the clay, but the sides kept flopping over. Grandma laughed and placed her wrinkled hands over Ellie's. Slowly, round and round, the walls rose. When the bowl was finished, it was a little lopsided, but Ellie thought it was the most beautiful thing she had ever made.",
  },
  {
    task: "Write a short story in one paragraph about a character who gets lost in a busy place. Show what the character sees and feels.",
    model:
      "At the crowded market, Leo let go of his mom's hand for just a moment to look at a cage of chirping birds. When he turned around, she was gone. Strangers pushed past him with baskets of fruit, and the smell of fried fish filled the air. His throat felt tight, and his eyes stung. Then he remembered what his mom had told him: stay where you are and find someone at a stall. He asked the fruit seller for help, and a few minutes later his mom came running, her arms open wide.",
  },

  {
    task: "Write a short story in one paragraph about a character who finds a lost dog. Use at least one line of dialogue.",
    model:
      'On the way home from school, Nina heard a whimper behind a hedge. A small brown dog was shivering there, its collar caught on a branch. Nina gently freed it and read the tag. "Your name is Max, and you live on Pine Street," she said. Max wagged his tail as if he understood. When Nina knocked on the door, a little boy burst into tears of joy and hugged the dog so tightly that Max squeaked.',
  },
  {
    task: "Write a short story in one paragraph about a character who builds something with a parent. Show what the character does and feels.",
    model:
      "Rosa and her mom spent all Saturday building a birdhouse. Rosa held the boards steady while her mom hammered, and her arms ached from holding so still. When they painted it blue, Rosa got more paint on her shirt than on the wood. Finally, they hung it on the apple tree. Rosa sat by the window for an hour, her nose pressed to the glass, until a little sparrow landed on the roof. She felt as if her heart might burst.",
  },
  {
    task: "Write a short story in one paragraph about a character who is afraid of the dark. Use at least one line of dialogue.",
    model:
      'When the power went out, Theo froze in the middle of the hallway. The darkness seemed to press against him from every side. "Mom?" he whispered. A soft light appeared at the top of the stairs. His mom held a candle and smiled. "Come and see," she said. They sat on the floor and made shadow animals on the wall: a rabbit, a bird and a wobbly elephant. By the time the lights came back on, Theo was almost disappointed.',
  },
  {
    task: "Write a short story in one paragraph about a character who loses a tooth at a funny time. Show what the character does and feels.",
    model:
      "In the middle of the school play, Ava's wobbly tooth finally fell out. She was a talking tree, and she had just opened her mouth to say her line. The tooth landed right on the stage in front of the audience. Ava's cheeks turned hot, and she wanted to hide behind her cardboard branches. Then she grinned a gappy grin and said her line anyway. The audience laughed and clapped louder than for anyone else.",
  },
  {
    task: "Write a short story in one paragraph about a character who wants to join a game but is too shy. Use dialogue or details to show what happens.",
    model:
      'Every break, Omar watched the other children play tag, wishing he could join. He stood by the wall, kicking a stone and pretending not to care. One day, the ball from the game rolled to his feet. He picked it up, and a girl ran over. "Thanks! Do you want to play?" she asked. Omar nodded before he could change his mind. By the end of break, he was out of breath and laughing, and he had three new friends.',
  },
  {
    task: "Write a short story in one paragraph about a character who has a very unlucky morning. Show what the character thinks and feels.",
    model:
      'Everything went wrong for Kai on Monday morning. His alarm did not ring, so he woke up late. He poured cereal and found there was no milk. Then he stepped in a puddle and soaked his sock. Could this day get any worse? he thought. When he finally reached school, his teacher smiled and said, "Good news, Kai. You won the poetry contest!" Kai laughed out loud. Maybe Monday was not so bad after all.',
  },
  {
    task: "Write a short story in one paragraph about a character who gets a surprise visit. Use at least one line of dialogue.",
    model:
      'Lily was doing her homework when the doorbell rang. She opened the door and screamed. Her cousin Mia, who lived across the ocean, stood there with a huge suitcase. "Surprise!" Mia shouted. Lily threw her arms around her, and they hugged until they both fell into the hallway laughing. That night, they stayed up late under a blanket fort, whispering stories and giggling until Lily\'s dad told them for the third time to go to sleep.',
  },
  {
    task: "Write a short story in one paragraph about a character who tries a new food for the first time. Show what the character does and feels.",
    model:
      "Jonah stared at the green slimy thing on his plate. His grandmother said it was seaweed and that it was delicious, but Jonah was not so sure. He poked it with his fork and wrinkled his nose. Finally, he closed his eyes and took a tiny bite. It was salty and crunchy, a bit like the sea. To his surprise, he liked it. He took another bite, then another, and his grandmother laughed and gave him more.",
  },
];

/** summaryBank asks for a summary of a short source, on the themes of water, plants, weather and the earth. */
const summaryBank: readonly WritingItem[] = [
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Most of the water on Earth is salty ocean water. Only a small part is fresh water, and most of that is frozen in ice near the poles or hidden under the ground. The fresh water in rivers and lakes is only a tiny share of all the water on the planet. People, animals and plants on land must all share it. That is why it is important not to waste or pollute fresh water.",
    model:
      "Only a small part of Earth's water is fresh, and most of that is frozen or underground. Because living things on land must share the little fresh water that is easy to reach, it should not be wasted or polluted.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "A seed holds a tiny plant and a store of food. When the soil is warm and damp, the seed takes in water and swells until its coat splits. First a root pushes down into the soil. Then a shoot grows up toward the light. Once the first leaves open, the young plant can make its own food from sunlight, air and water, and it no longer needs the food stored in the seed.",
    model:
      "When a seed gets warmth and water, it swells and splits open. A root grows down and a shoot grows up, and once its leaves open, the plant can make its own food instead of using the food stored in the seed.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Ancient Egypt was a desert land, but the Nile River made life possible there. Every summer, the river flooded and spread a layer of rich black mud over the fields. When the water went down, farmers planted wheat and barley in the mud. They dug canals to carry water to fields farther from the river. Because of the Nile, Egypt could grow enough food to feed its cities and its builders.",
    model:
      "The Nile River made farming possible in the Egyptian desert. Its yearly flood left rich mud where farmers grew crops, and canals carried the water farther, so Egypt could grow enough food for its people.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "A thunderstorm begins when warm, damp air rises quickly. As the air goes up, it cools, and its water vapor turns into the drops of a tall cloud. Inside the cloud, drops and bits of ice are tossed up and down by strong winds, and they build up electric charges. Lightning is a giant spark that jumps when the charges grow too large. The thunder we hear is the sound of air heated so fast by the lightning that it bursts outward.",
    model:
      "Thunderstorms form when warm, damp air rises, cools and builds a tall cloud. Winds in the cloud build up electric charges that are released as lightning, and the sudden heating of the air by the lightning makes thunder.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Many animals survive the cold of winter in different ways. Some, such as geese, migrate to warmer places where they can find food. Others, such as bears and some bats, hibernate: they sleep through the coldest months while their bodies slow down to save energy. Still others stay active, growing thicker fur or storing food in the autumn so they can eat through the winter.",
    model:
      "Animals survive winter in different ways. Some migrate to warmer places, some hibernate to save energy, and others stay active by growing thicker fur or storing food.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Your heart is a muscle about the size of your fist. Every time it beats, it squeezes blood into tubes that carry it all around your body. The blood brings oxygen and food to every cell and carries away waste. Then it travels back to the heart and is pumped to the lungs, where it picks up fresh oxygen. Your heart does this about one hundred thousand times a day without ever stopping to rest.",
    model:
      "The heart is a muscle that pumps blood around the body without resting. The blood carries oxygen and food to every cell, takes away waste, and returns to the heart to be sent to the lungs for more oxygen.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Mountains, valleys and canyons do not stay the same forever. Rain, wind and ice slowly break rock into smaller pieces. Rivers carry the pieces away and drop them somewhere else, sometimes hundreds of miles downstream. Over millions of years, this wearing away can cut deep canyons and turn sharp, tall mountains into low, rounded hills.",
    model:
      "Landforms slowly change as rain, wind and ice break down rock and rivers carry the pieces away. Over millions of years, this can carve deep canyons and wear tall mountains down into hills.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "The moon does not make its own light. It shines because sunlight bounces off its surface. As the moon travels around the earth, we see different amounts of its sunlit side. When the side facing us is dark, we call it a new moon. When the whole side facing us is lit, we see a full moon. The moon goes through all of its shapes, called phases, in about a month.",
    model:
      "The moon shines by reflecting sunlight. As it travels around the earth, we see different amounts of its lit side, from a dark new moon to a bright full moon, in a cycle of phases that takes about a month.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Many animals sleep through the winter. This deep sleep is called hibernation. Before winter comes, a bear eats as much as it can and stores the extra food as fat. Then it finds a den in a cave or a hollow log. While it sleeps, its heart beats slowly and its body uses very little energy, so the fat can last for months. When spring arrives, the bear wakes up thin and hungry.",
    model:
      "Some animals, such as bears, survive the winter by hibernating. A bear eats a lot and stores fat before winter, then sleeps in a den while its body works slowly, so the fat lasts until it wakes in spring.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Your heart is a muscle about the size of your fist. It beats all day and all night, even while you sleep. Each beat pushes blood through tubes called blood vessels to every part of your body. The blood carries oxygen from your lungs and food from your stomach to your cells. Then it comes back to the heart to be pumped out again. When you run or play, your heart beats faster to deliver more oxygen.",
    model:
      "The heart is a muscle that never stops pumping blood through the body. The blood carries oxygen and food to every cell, and the heart beats faster when the body needs more oxygen, such as during exercise.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "The moon does not make its own light. Instead, it reflects light from the sun. As the moon travels around the earth, we see different amounts of its sunlit side. When the side facing us is dark, we call it a new moon. Over about two weeks, more and more of the lit side shows, until we see a full moon. Then the lit part shrinks again. The whole cycle takes about a month.",
    model:
      "The moon shines because it reflects sunlight. As it circles the earth, we see more or less of its lit side, so it changes from a new moon to a full moon and back again in about a month.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "A hurricane is a huge, spinning storm that forms over warm ocean water. Warm, wet air rises from the sea and forms tall clouds. As more air rushes in to take its place, the storm begins to spin. Hurricanes bring strong winds, heavy rain and high waves. When a hurricane reaches land, it can knock down trees, flood streets and damage houses. Once it moves over land, it loses the warm water that feeds it and slowly dies down.",
    model:
      "A hurricane is a spinning storm that grows over warm ocean water. It brings strong winds, heavy rain and high waves that can cause great damage on land, but it weakens once it leaves the warm water behind.",
  },

  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Clouds are made of tiny drops of water or bits of ice floating in the air. They form when warm, damp air rises and cools. As the air cools, the water vapor in it turns into drops. When the drops join together and grow heavy, they fall as rain, snow or hail. That is why dark, heavy clouds often mean that rain is on the way.",
    model:
      "Clouds form when warm, damp air rises and cools, turning water vapor into tiny drops or bits of ice. When these drops join and become heavy, they fall as rain, snow or hail.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Volcanoes can be dangerous, but they also help the land. When a volcano erupts, lava and ash spread over the ground. Over many years, the ash breaks down and becomes very rich soil. Farmers in many countries grow crops on the slopes of old volcanoes because the soil is so good. Some islands, such as Hawaii, were made entirely by volcanoes.",
    model:
      "Although volcanoes can be dangerous, their ash slowly turns into very rich soil that farmers use to grow crops. Volcanoes can even build whole islands, such as Hawaii.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Cactus plants are well suited to life in the desert. Their thick stems store water for many months. Instead of wide leaves, they have sharp spines, which lose very little water and keep hungry animals away. Their roots spread out just under the ground, so they can quickly soak up rain when it falls. Some cactuses can live for more than a hundred years.",
    model:
      "Cactuses survive in the desert because their thick stems store water and their spines lose little water and protect them from animals. Their shallow, wide roots soak up rain quickly, and some cactuses live for over a hundred years.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "A compost heap turns kitchen and garden waste into food for plants. People add fruit peels, vegetable scraps, grass and dead leaves. Tiny living things such as worms and bacteria slowly break the waste down. After several months, it becomes dark, crumbly compost. Gardeners mix it into the soil to help their plants grow, and less rubbish goes to the dump.",
    model:
      "In a compost heap, worms and bacteria slowly break down kitchen and garden waste into dark, crumbly compost. Gardeners use it to feed their plants, and it also reduces the amount of rubbish sent to the dump.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Lightning is a giant spark of electricity in the sky. Inside a storm cloud, bits of ice bump into each other and build up an electric charge. When the charge becomes strong enough, it jumps to another cloud or to the ground as a flash of lightning. The lightning heats the air so quickly that the air bursts outward, making the loud sound we call thunder.",
    model:
      "Lightning is a huge spark that forms when bits of ice in a storm cloud build up an electric charge. It heats the air so fast that the air bursts outward, which causes thunder.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Coral reefs are sometimes called the rainforests of the sea. They are built by tiny animals called coral polyps, which make hard skeletons that pile up over thousands of years. Reefs are home to about a quarter of all the kinds of fish in the ocean. However, reefs are in danger because the sea is getting warmer and more polluted, which can make the coral turn white and die.",
    model:
      "Coral reefs are built over thousands of years by tiny animals and are home to about a quarter of all ocean fish. Warmer, more polluted seas now threaten reefs by making the coral turn white and die.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Glaciers are huge rivers of ice that move very slowly. They form in cold places where more snow falls each winter than melts each summer. Over many years, the snow is pressed down into thick ice. Because glaciers are so heavy, they slide downhill, scraping the land and carving out deep valleys. Many lakes and valleys we see today were shaped by glaciers long ago.",
    model:
      "Glaciers form when snow builds up over many years and is pressed into thick ice. As these heavy rivers of ice slowly slide downhill, they carve out valleys and lakes.",
  },
  {
    task: "Summarize this passage in two or three sentences.",
    source:
      "Wind can be a useful source of energy. For hundreds of years, people used windmills to grind grain and pump water. Today, tall wind turbines turn the moving air into electricity. Wind energy does not pollute the air, and the wind will never run out. However, turbines only work well in windy places, and some people think they spoil the view.",
    model:
      "People have long used wind to grind grain and pump water, and today wind turbines turn it into clean electricity that will never run out. Turbines, however, need windy places, and some people dislike how they look.",
  },
];

/** compareBank asks for a paragraph comparing two things from notes, on the themes of the units. */
const compareBank: readonly WritingItem[] = [
  {
    task: "Use these notes to write a paragraph that compares a farming village by the Nile long ago with a farm today.",
    source:
      "Nile village: crops grew in mud left by the yearly flood; farmers used oxen and wooden plows; wheat and barley. Farm today: crops still need water and good soil; farmers use tractors and pumps; many kinds of crops.",
    model:
      "A farming village by the Nile long ago and a farm today are alike in some ways and different in others. Both depend on water and good soil, and both grow grain such as wheat. However, the Egyptian farmers waited for the yearly flood to water their fields, while farmers today can pump water whenever they need it. Long ago, oxen pulled wooden plows, but today tractors do most of the heavy work.",
  },
  {
    task: "Use these notes to write a paragraph that compares a frog and a toad.",
    source:
      "Frog: smooth, wet skin; long legs for jumping; lives near water. Toad: dry, bumpy skin; short legs for walking and small hops; can live farther from water. Both: amphibians; lay eggs in water; eat insects.",
    model:
      "Frogs and toads look alike, but they are not the same. Both are amphibians that lay their eggs in water and eat insects. A frog has smooth, wet skin, while a toad's skin is dry and bumpy. Frogs have long legs for big jumps, but toads have short legs and mostly walk or make small hops. Unlike frogs, toads can live far from water.",
  },
  {
    task: "Use these notes to write a paragraph that compares a desert and a rainforest.",
    source:
      "Desert: very little rain; hot days, cold nights; plants such as cactuses store water. Rainforest: rain almost every day; warm and wet all year; tall trees and thick plants. Both: home to many animals that have adapted to the place.",
    model:
      "A desert and a rainforest are very different places, though they have one thing in common. Both are home to animals and plants that have adapted to their surroundings. A desert gets very little rain, but a rainforest gets rain almost every day. Desert days are hot and nights are cold, while a rainforest stays warm and wet all year. Desert plants such as cactuses store water, whereas rainforest plants grow tall and thick.",
  },
  {
    task: "Use these notes to write a paragraph that compares the sun and the moon.",
    source:
      "Sun: a star; makes its own light and heat; far bigger than the earth. Moon: a ball of rock; reflects light from the sun; much smaller than the earth; travels around the earth. Both: look about the same size in our sky; affect life on earth.",
    model:
      "The sun and the moon look about the same size in our sky, but they are very different. Both affect life on earth: the sun gives us heat, and the moon pulls the tides. However, the sun is a star that makes its own light, while the moon is a ball of rock that only reflects sunlight. The sun is far bigger than the earth, but the moon is much smaller and travels around our planet.",
  },
  {
    task: "Use these notes to write a paragraph that compares a hurricane and a blizzard.",
    source:
      "Hurricane: forms over warm ocean water; heavy rain and very strong winds; late summer and autumn. Blizzard: forms in cold air; heavy snow and strong winds; winter. Both: dangerous storms; strong winds; people are told to stay inside.",
    model:
      "Hurricanes and blizzards are both dangerous storms, but they happen in different conditions. Both bring strong winds, and in both, people are told to stay indoors. A hurricane forms over warm ocean water, while a blizzard forms in cold air. A hurricane brings heavy rain in late summer and autumn, but a blizzard brings heavy snow in winter.",
  },
  {
    task: "Use these notes to write a paragraph that compares bones and muscles.",
    source:
      "Bones: hard; hold the body up; protect organs such as the brain and heart. Muscles: soft and stretchy; pull on bones to make the body move; can get tired. Both: needed for moving; grow stronger with exercise; need food to stay healthy.",
    model:
      "Bones and muscles work together, but they do different jobs. Both are needed to move, and both grow stronger when we exercise. Bones are hard, while muscles are soft and can stretch. Bones hold the body up and protect organs like the heart, but muscles pull on the bones to make the body move. Unlike bones, muscles can get tired after a lot of work.",
  },
  {
    task: "Use these notes to write a paragraph that compares a volcano and an earthquake.",
    source:
      "Volcano: melted rock comes up through an opening; can build a mountain; lava, ash and gas. Earthquake: the ground suddenly shakes; rocks slip along a crack; can break roads and buildings. Both: caused by movement deep inside the earth; often happen near the edges of the earth's plates.",
    model:
      "Volcanoes and earthquakes are both caused by movement deep inside the earth, and both often happen near the edges of its plates. However, they change the land in different ways. A volcano lets melted rock come up through an opening, and over time its lava and ash can build a mountain. An earthquake, on the other hand, is a sudden shaking of the ground when rocks slip along a crack, and it can break roads and buildings in seconds.",
  },
  {
    task: "Use these notes to write a paragraph that compares a scribe in ancient Egypt with a writer today.",
    source:
      "Scribe: wrote on papyrus with a reed pen; trained for many years; wrote records, letters and laws for others. Writer today: types on a computer or writes on paper; anyone can learn to write; writes for many reasons. Both: use writing to keep records and share ideas; important jobs.",
    model:
      "A scribe in ancient Egypt and a writer today both use writing to keep records and share ideas. Still, their work is very different. A scribe wrote on papyrus with a reed pen, while today most writers type on a computer. Scribes trained for many years, and few people could read or write, but today almost anyone can learn. Scribes mostly wrote for others, whereas writers today write for many reasons of their own.",
  },
  {
    task: "Use these notes to write a paragraph that compares the sun and the moon.",
    source:
      "Sun: a star; makes its own light and heat; very far away; huge. Moon: a ball of rock; reflects the sun's light; much closer to Earth; much smaller. Both: seen in our sky; seem to rise and set; help us measure time.",
    model:
      "The sun and the moon both shine in our sky, but they are very different. Both seem to rise in the east and set in the west, and people have used both to measure days and months. However, the sun is a star that makes its own light and heat, while the moon is a ball of rock that only reflects sunlight. The sun is also much bigger and much farther away than the moon, which looks about the same size only because it is so close to us.",
  },
  {
    task: "Use these notes to write a paragraph that compares a bat and a bird.",
    source:
      "Bat: a mammal; has fur; wings made of skin; most fly at night; babies are born alive and drink milk. Bird: has feathers; wings covered in feathers; most fly by day; lays eggs. Both: can fly; many eat insects; some travel long distances.",
    model:
      "Bats and birds can both fly, but they belong to different groups of animals. Both have wings, many of both eat insects, and some of each travel long distances. However, a bat is a mammal with fur, while a bird has feathers. A bat's wings are made of thin skin stretched between its fingers, but a bird's wings are covered with feathers. Also, most bats fly at night, while most birds fly during the day. Unlike birds, which lay eggs, bats give birth to live babies that drink milk.",
  },
  {
    task: "Use these notes to write a paragraph that compares your heart and your lungs.",
    source:
      "Heart: a muscle; pumps blood; beats about 100,000 times a day. Lungs: two spongy organs; take in air; we breathe about 20,000 times a day. Both: in the chest; protected by the ribs; work faster during exercise; work together to bring oxygen to the body.",
    model:
      "The heart and the lungs are two organs that work as a team. Both sit inside the chest, where the ribs protect them, and both work faster when we run or play. However, they have different jobs. The lungs are two spongy organs that take in air, while the heart is a single muscle that pumps blood. The lungs put oxygen into the blood, and then the heart sends that blood all around the body.",
  },
  {
    task: "Use these notes to write a paragraph that compares a volcano and an earthquake.",
    source:
      "Volcano: melted rock comes out of an opening; builds mountains and new land; can sometimes be seen coming. Earthquake: the ground shakes when rocks deep underground slip; lasts seconds or minutes; comes with almost no warning. Both: caused by forces inside the earth; can damage buildings; common near the edges of the earth's plates.",
    model:
      "Volcanoes and earthquakes are both caused by powerful forces deep inside the earth. Both happen most often near the edges of the earth's plates, and both can damage buildings and hurt people. However, a volcano lets melted rock escape through an opening, while an earthquake makes the ground shake when rocks underground suddenly slip. A volcano can build new mountains and land, but an earthquake usually lasts only seconds or minutes. Unlike some eruptions, earthquakes come with almost no warning.",
  },

  {
    task: "Use these notes to write a paragraph that compares a crocodile and an alligator.",
    source:
      "Crocodile: long, pointed snout; teeth show when mouth is closed; lives in salt water and fresh water. Alligator: wide, rounded snout; teeth hidden when mouth is closed; lives mostly in fresh water. Both: reptiles; strong jaws; lay eggs.",
    model:
      "Crocodiles and alligators look alike, but there are ways to tell them apart. Both are reptiles with powerful jaws, and both lay eggs. However, a crocodile has a long, pointed snout, while an alligator's snout is wide and rounded. When a crocodile closes its mouth, you can still see its teeth, but an alligator's teeth are hidden. Also, crocodiles can live in salt water, whereas alligators mostly stay in fresh water.",
  },
  {
    task: "Use these notes to write a paragraph that compares a river and a lake.",
    source:
      "River: water flows in one direction; starts in hills or mountains; ends in the sea or a lake. Lake: water mostly stays still; surrounded by land; can be fed by rivers. Both: fresh water; homes for fish and birds.",
    model:
      "A river and a lake are both bodies of fresh water, but they behave differently. Both are home to fish, frogs and water birds. However, the water in a river is always moving in one direction, while the water in a lake mostly stays still. A river starts high in the hills and travels down to the sea or a lake. In contrast, a lake is surrounded by land, and rivers often flow into it.",
  },
  {
    task: "Use these notes to write a paragraph that compares a mummy in ancient Egypt and a statue in a museum today.",
    source:
      "Mummy: body kept with salt and cloth; buried in a tomb; meant for the afterlife. Statue today: made of stone or metal; shown in a museum; meant for people to see. Both: help us remember people from the past.",
    model:
      "A mummy from ancient Egypt and a statue in a museum today are very different, but they share one purpose. Both help people remember someone from the past. However, a mummy was a real body, dried with salt and wrapped in cloth, while a statue is carved from stone or made of metal. Mummies were hidden away in tombs to help the dead in the afterlife. In contrast, statues are placed in museums so that many people can see them.",
  },
  {
    task: "Use these notes to write a paragraph that compares a penguin and an eagle.",
    source:
      "Penguin: cannot fly; swims fast with flippers; lives near cold seas; eats fish. Eagle: flies high; sharp eyes see far; lives in mountains and forests; eats small animals. Both: birds with feathers; lay eggs.",
    model:
      "Penguins and eagles are both birds, but they live very different lives. Both have feathers and lay eggs. However, an eagle soars high in the sky, while a penguin cannot fly at all. Instead, the penguin uses its flippers to swim quickly through cold seas to catch fish. An eagle lives in mountains and forests and uses its sharp eyes to spot small animals from far away.",
  },
  {
    task: "Use these notes to write a paragraph that compares summer and winter.",
    source:
      "Summer: long, warm days; trees full of leaves; people swim and play outside. Winter: short, cold days; many trees bare; people stay inside or play in snow. Both: seasons that come every year.",
    model:
      "Summer and winter are both seasons that come every year, but they feel very different. In summer, the days are long and warm, and the trees are full of green leaves. People like to swim and play outside until late in the evening. In winter, however, the days are short and cold, and many trees are bare. People spend more time inside, although some enjoy building snowmen and sledding.",
  },
  {
    task: "Use these notes to write a paragraph that compares a spider and an insect.",
    source:
      "Spider: eight legs; two body parts; no wings; spins webs. Insect: six legs; three body parts; many have wings; some make nests. Both: small; have no backbone; many eat other bugs.",
    model:
      "Spiders and insects are both small creatures without backbones, but they are not the same kind of animal. A spider has eight legs and a body in two parts, while an insect has six legs and a body in three parts. Many insects have wings, but spiders never do. Spiders spin sticky webs to catch their food, whereas some insects, such as bees and ants, build nests.",
  },
  {
    task: "Use these notes to write a paragraph that compares your eyes and your ears.",
    source:
      "Eyes: let you see; take in light; can close with eyelids. Ears: let you hear; take in sound; always open. Both: send messages to the brain; help keep you safe.",
    model:
      "Your eyes and your ears are both sense organs that send messages to your brain. Both help to keep you safe by warning you about danger. However, your eyes take in light so that you can see, while your ears take in sound so that you can hear. You can close your eyes with your eyelids when you want to sleep. Your ears, on the other hand, are always open, so a loud noise can wake you up.",
  },
  {
    task: "Use these notes to write a paragraph that compares a castle long ago and a house today.",
    source:
      "Castle: thick stone walls; towers and a moat; built to keep enemies out; cold and dark inside. House today: brick or wood; windows and doors; built for comfort; heating and lights. Both: places where people live and feel safe.",
    model:
      "A castle from long ago and a house today were both built to give people a safe place to live. However, a castle had thick stone walls, tall towers and a moat to keep enemies out. Inside, it was often cold and dark. A house today, by contrast, is usually made of brick or wood and has big windows. Instead of protection from armies, it is built for comfort, with heating, lights and running water.",
  },
  {
    task: "Use these notes to write a paragraph that compares rain and snow.",
    source:
      "Rain: drops of water; falls when air is warm enough; makes puddles; flows away quickly. Snow: ice crystals; falls when air is freezing; covers the ground in white; melts slowly. Both: come from clouds; give water to the land.",
    model:
      "Rain and snow both fall from clouds and give the land the water it needs. However, rain is made of drops of liquid water, while snow is made of tiny ice crystals. Rain falls when the air is warm enough, but snow falls only when the air is freezing. Rain makes puddles and flows away quickly. In contrast, snow covers the ground in a white blanket and melts slowly, sometimes over many weeks.",
  },

  {
    task: "Use these notes to write a paragraph that compares a shark and a dolphin.",
    source:
      "Shark: a fish; breathes through gills; moves its tail side to side. Dolphin: a mammal; breathes air through a blowhole; moves its tail up and down; feeds milk to its babies. Both: live in the sea; fast swimmers; eat fish.",
    model:
      "Sharks and dolphins both live in the sea, swim fast and eat fish, but they are very different animals. A shark is a fish, so it breathes through gills under the water. A dolphin, however, is a mammal and must come to the surface to breathe air through the blowhole on its head. Sharks swing their tails from side to side, while dolphins move theirs up and down. Also, mother dolphins feed their babies milk, but sharks do not.",
  },
];

/** causeBank asks for a paragraph explaining causes and effects from notes, on the themes of the earth and the weather. */
const causeBank: readonly WritingItem[] = [
  {
    task: "Use these notes to write a paragraph that explains how a river can carve a canyon.",
    source:
      "river flows over rock for millions of years; water carries sand and pebbles; they scrape the riverbed; rock slowly worn away; deep canyon",
    model:
      "A river can carve a deep canyon if it has enough time. As the water flows, it carries sand and pebbles that scrape against the riverbed. Because this scraping goes on day after day, the rock is slowly worn away. Over millions of years, the riverbed sinks deeper and deeper, and as a result, the river ends up at the bottom of a canyon.",
  },
  {
    task: "Use these notes to write a paragraph that explains what happens when a volcano erupts.",
    source:
      "pressure builds as magma rises; magma bursts out as lava; ash fills the sky; lava and ash bury nearby land; new rock forms as lava cools",
    model:
      "A volcano erupts when magma deep underground pushes its way up. As the magma rises, pressure builds until it bursts out of the top as lava. The eruption also throws ash high into the sky. Because lava and ash pour over the land, nearby fields and houses can be buried. When the lava cools, it hardens into new rock, so an eruption can change the shape of the land.",
  },
  {
    task: "Use these notes to write a paragraph that explains the effects of a long drought.",
    source: "no rain for months; rivers and reservoirs shrink; crops wilt; farmers lose their harvest; animals travel to find water",
    model:
      "A long drought causes problems for people and animals. When no rain falls for months, rivers and reservoirs shrink. As a result, there is not enough water for crops, so they wilt and die. Farmers lose their harvest, which means less food reaches the markets. Wild animals are affected too, because they must travel long distances to find water.",
  },
  {
    task: "Use these notes to write a paragraph that explains why we have seasons.",
    source:
      "earth tilted on its axis; part of the year our half leans toward the sun; sunlight more direct and days longer; summer; leans away; winter",
    model:
      "We have seasons because the earth is tilted on its axis. For part of the year, our half of the earth leans toward the sun. This causes the sunlight to hit us more directly, and the days are longer, so the weather is warm and we have summer. Half a year later, our half leans away from the sun. As a result, the sunlight is weaker and the days are shorter, which brings winter.",
  },
  {
    task: "Use these notes to write a paragraph that explains how cutting down a forest can cause floods.",
    source:
      "tree roots hold soil and soak up water; forest cut down; rain runs straight off the bare ground; soil washes into rivers; rivers overflow",
    model:
      "Cutting down a forest can lead to floods. In a forest, tree roots hold the soil in place and soak up rainwater. When the trees are cut down, the rain runs straight off the bare ground instead of sinking in. This runoff carries soil into the rivers, which fill up faster than before. As a result, the rivers can overflow their banks during a heavy storm.",
  },
  {
    task: "Use these notes to write a paragraph that explains what happens to your body when you exercise.",
    source: "muscles need more oxygen; you breathe faster; heart beats faster to pump blood; body heats up; you sweat to cool down",
    model:
      "Exercise causes several changes in your body. When you run or jump, your muscles work hard, so they need more oxygen. Because of this, you breathe faster, and your heart beats faster to pump oxygen-rich blood to them. All this work also heats your body up. As a result, you begin to sweat, and the sweat cools you as it dries.",
  },
  {
    task: "Use these notes to write a paragraph that explains how the yearly flood of the Nile helped Egypt.",
    source: "summer rains far to the south; Nile rises and floods its banks; leaves rich black mud; fertile fields; enough food for cities",
    model:
      "The yearly flood of the Nile was the reason Egypt could feed its people. Each summer, heavy rains fell far to the south, and as a result the river rose and spread over its banks. When the water went down, it left behind a layer of rich black mud. This mud made the fields fertile, so farmers could grow plenty of wheat and barley. Because of the flood, Egypt had enough food for its growing cities.",
  },
  {
    task: "Use these notes to write a paragraph that explains why some birds migrate in the autumn.",
    source:
      "days get shorter and colder; insects and seeds become hard to find; birds fly to warmer places; find food all winter; return in spring",
    model:
      "Many birds migrate in the autumn because their food runs out. As the days grow shorter and colder, insects disappear and seeds become hard to find. Since the birds cannot find enough to eat, they fly to warmer places far away. There, they can find food all winter. When spring returns and food is plentiful again, they fly back home.",
  },
  {
    task: "Use these notes to write a paragraph that explains why we have day and night.",
    source:
      "the earth spins on its axis once every 24 hours; one side faces the sun and has daylight; the other side faces away and is dark; as the earth turns, places move from light into dark",
    model:
      "We have day and night because the earth spins like a top. It turns all the way around once every twenty-four hours. The side of the earth that faces the sun gets sunlight, so it has day. At the same time, the other side faces away from the sun, so it is dark there. As the earth keeps turning, each place moves from sunlight into darkness and back again, which is why day always follows night.",
  },
  {
    task: "Use these notes to write a paragraph that explains why bees matter to flowers and to people.",
    source:
      "bees visit flowers for nectar; pollen sticks to their hairy bodies; they carry pollen to other flowers; flowers make seeds and fruit; people get fruit, vegetables and honey",
    model:
      "Bees are important because they help flowers make seeds. When a bee visits a flower to drink nectar, pollen sticks to its hairy body. As the bee flies to the next flower, it carries the pollen along, and some of it rubs off. This lets the flower make seeds and fruit. As a result, people can enjoy apples, berries and many vegetables, and the bees make honey too.",
  },
  {
    task: "Use these notes to write a paragraph that explains what happens to your body when you exercise.",
    source:
      "muscles need more oxygen; you breathe faster and deeper; heart beats faster to send blood; body gets warm; you sweat to cool down",
    model:
      "When you exercise, your body has to work harder. Your muscles need more oxygen, so you start to breathe faster and more deeply. Your heart also beats faster because it must pump the oxygen-filled blood to your muscles quickly. All this work makes your body warm. To cool down, your skin begins to sweat, and as the sweat dries, it carries heat away.",
  },
  {
    task: "Use these notes to write a paragraph that explains why some animals have camouflage.",
    source:
      "predators hunt by sight; animals with colors like their surroundings are hard to see; they are less likely to be eaten; predators with camouflage can sneak up on prey",
    model:
      "Many animals have camouflage because it helps them survive. Most predators find their food by looking for it. An animal whose colors match the leaves, sand or snow around it is hard to see, so it is less likely to be caught and eaten. Camouflage helps hunters too. Because a striped tiger blends into the tall grass, it can sneak close to its prey before the prey notices it.",
  },

  {
    task: "Use these notes to write a paragraph that explains how a rainbow forms.",
    source:
      "sun shines after rain; light passes through raindrops; drops bend the light; white light splits into colors; arc of seven colors",
    model:
      "A rainbow forms when sunlight and rain meet. After a shower, millions of raindrops still hang in the air. When the sun shines through them, each drop bends the light. Because white light is really made of many colors, the bending splits it apart. As a result, we see a bright arc of red, orange, yellow, green, blue, indigo and violet across the sky.",
  },
  {
    task: "Use these notes to write a paragraph that explains why ice floats on water.",
    source:
      "water freezes into ice; ice takes up more space than water; ice is lighter for its size; ice stays on top; fish can live under frozen lakes",
    model:
      "Ice floats on water because of a surprising change that happens when water freezes. As water turns to ice, it spreads out and takes up more space. This makes ice lighter than the same amount of liquid water, so it rises to the top. Because of this, lakes freeze from the top down, and fish can keep swimming in the water underneath all winter.",
  },
  {
    task: "Use these notes to write a paragraph that explains how plastic in the sea harms animals.",
    source:
      "plastic thrown away reaches rivers and the sea; turtles think bags are jellyfish; birds eat bits of plastic; animals get tangled in nets; many become sick or die",
    model:
      "Plastic that people throw away can do great harm to animals in the sea. Rivers carry bags, bottles and wrappers into the ocean. There, sea turtles mistake floating bags for jellyfish and swallow them. Seabirds eat small bits of plastic that look like food, and seals and fish get tangled in old nets. As a result, many sea animals become sick or die.",
  },
  {
    task: "Use these notes to write a paragraph that explains why leaves change color in autumn.",
    source:
      "days get shorter and cooler; trees stop making green chlorophyll; green fades; yellow and orange colors show; leaves fall to save water",
    model:
      "Leaves change color in autumn because trees get ready for winter. As the days grow shorter and cooler, trees stop making chlorophyll, the green substance that helps them make food. When the green fades, yellow and orange colors that were hidden in the leaves begin to show. Soon after, the leaves fall, which helps the tree save water through the cold months.",
  },
  {
    task: "Use these notes to write a paragraph that explains what happens when a tsunami reaches land.",
    source:
      "earthquake under the sea pushes water up; huge wave races across the ocean; water near the shore pulls back; giant wave rushes onto land; floods towns",
    model:
      "A tsunami can cause terrible damage when it reaches land. It begins when an earthquake under the sea suddenly pushes up a huge amount of water. The wave races across the ocean faster than a jet plane. As it nears the coast, the water first pulls back from the beach. Then a giant wall of water rushes onto the land, flooding towns and sweeping away buildings.",
  },
  {
    task: "Use these notes to write a paragraph that explains how earthworms help the soil.",
    source:
      "earthworms dig tunnels; air and water reach the roots; they eat dead leaves; leave waste that feeds plants; healthier soil and stronger plants",
    model:
      "Earthworms are small, but they do important work for the soil. As they wriggle underground, they dig tunnels that let air and water reach plant roots. They also eat dead leaves and other rotting plants. The waste they leave behind is full of food for plants. Because of earthworms, the soil stays healthy and plants grow stronger.",
  },
  {
    task: "Use these notes to write a paragraph that explains why we should wash our hands before eating.",
    source:
      "hands touch many things; germs too small to see stick to them; germs get into food and mouth; can make us sick; soap washes germs away",
    model:
      "Washing your hands before eating helps keep you healthy. During the day, your hands touch doors, desks, money and pets. Tiny germs, too small to see, stick to your skin. If you eat without washing, the germs can get onto your food and into your mouth, which can make you sick. Washing with soap and water removes the germs, so you can enjoy your meal safely.",
  },
  {
    task: "Use these notes to write a paragraph that explains how a caterpillar becomes a butterfly.",
    source:
      "caterpillar hatches from an egg; eats leaves and grows; makes a chrysalis; body changes inside; butterfly comes out with wings",
    model:
      "A caterpillar goes through an amazing change to become a butterfly. First, it hatches from a tiny egg on a leaf. It eats and eats until it grows much bigger. Then it hangs upside down and makes a hard shell called a chrysalis. Inside, its body completely changes shape. Finally, the chrysalis cracks open, and a butterfly climbs out and spreads its wings.",
  },
  {
    task: "Use these notes to write a paragraph that explains why the desert is hot by day and cold at night.",
    source:
      "few clouds in the desert; sun heats the sand strongly by day; dry air holds little heat; at night heat escapes into the sky; temperature drops quickly",
    model:
      "The desert is very hot in the day and cold at night for one main reason: there are few clouds. During the day, nothing blocks the sunshine, so the sand heats up quickly. However, the dry desert air cannot hold much heat. When the sun sets, the heat escapes straight up into the clear sky. As a result, the temperature drops quickly, and nights can be freezing.",
  },
];

/** describeBank asks for a description, on the themes of the night sky, nature and places. */
const describeBank: readonly WritingItem[] = [
  {
    task: "Write a paragraph that describes the night sky on a clear night far from city lights.",
    model:
      "On a clear night far from the city, the sky is a deep, endless black. Thousands of stars glitter like spilled sugar on a dark tablecloth. The Milky Way stretches across the sky in a pale, misty band. Crickets chirp in the grass, and the cool air smells of pine. Lying on my back on the scratchy blanket, I feel tiny under so much sky.",
  },
  {
    task: "Imagine you are an astronaut standing on the moon. Write a paragraph that describes what you see and feel.",
    model:
      "Standing on the moon, I look out over a gray, silent desert. The ground is covered in fine dust as soft as flour, and my boots leave deep prints in it. Craters of every size dot the land like holes in a sponge. Above me, the sky is pitch black, and the earth hangs in it like a blue and white marble. Inside my helmet, all I can hear is the slow sound of my own breathing.",
  },
  {
    task: "Write a paragraph that describes a garden in spring.",
    model:
      "In spring, our garden wakes up in a burst of color. Yellow tulips stand in straight rows like soldiers, and pink blossoms cover the old apple tree. Bees buzz from flower to flower, their legs dusted with pollen. The soil is dark and damp, and it smells fresh after the morning rain. When I kneel to pull a weed, the cool grass tickles my knees.",
  },
  {
    task: "Write a paragraph that describes a thunderstorm as you watch it from a window.",
    model:
      "From my bedroom window, I watched the thunderstorm roll in. The sky turned the color of a bruise, and the trees bent and twisted in the wind. Suddenly, a jagged flash of lightning lit up the whole street. A second later, thunder cracked so loudly that the glass shook under my fingers. Then the rain came down in heavy sheets, drumming on the roof like a thousand tiny fists.",
  },
  {
    task: "Write a paragraph that describes the inside of an ancient Egyptian tomb as an archaeologist might see it.",
    model:
      "The tomb was dark, cool and silent as the archaeologist stepped inside. Her flashlight slid over walls covered in bright paintings of birds, boats and kings. The air smelled of dust and old stone. In the center of the room stood a golden coffin, its painted eyes staring calmly up at the ceiling. When she brushed her fingers across a carved hieroglyph, it felt smooth and cold, like ice.",
  },
  {
    task: "Write a paragraph that describes a busy market.",
    model:
      "The market on Saturday morning is loud, crowded and full of color. Piles of red tomatoes and bright green peppers fill the wooden stalls. Sellers shout out their prices, and a radio plays music somewhere in the crowd. The smell of fresh bread mixes with the sharp smell of fish on ice. Every few steps, someone bumps my elbow with a heavy shopping bag.",
  },
  {
    task: "Write a paragraph that describes a beach on a hot summer day.",
    model:
      "On a hot summer day, the beach shimmers in the sun. The sand burns the soles of my feet, so I hop quickly toward the water. Waves crash and then hiss as they slide back over the pebbles. Gulls cry overhead, and the salty wind tugs at my towel. When I finally dive in, the cold water is a shock, like jumping into a glass of lemonade full of ice.",
  },
  {
    task: "Write a paragraph that describes a forest in autumn.",
    model:
      "In autumn, the forest glows with red, orange and gold. Dry leaves crunch under my boots like cornflakes with every step. A cold breeze shakes the branches, and leaves spin slowly down around me. The air smells of damp earth and wood smoke from a far-off chimney. Somewhere high above, a woodpecker taps on a tree like someone knocking on a door.",
  },
  {
    task: "Write a paragraph that describes a busy market or shop you know.",
    model:
      "On Saturday mornings, the market on our street is packed with people and noise. Sellers shout prices over the rumble of carts, and a radio plays music from the fish stall. Piles of shiny red peppers and green beans sit beside baskets of sweet-smelling peaches. The air is warm and smells of fresh bread and frying onions. When I hold a ripe mango, its skin feels smooth and soft, like a ripe pear in my hand.",
  },
  {
    task: "Write a paragraph that describes the beach on a hot summer day.",
    model:
      "On a hot summer day, the beach shimmers under a bright white sun. The sand is so hot that it burns the soles of my feet, so I hop like a frog toward the water. Waves crash and hiss as they slide back over the pebbles. Seagulls cry overhead, and the wind tastes of salt. When I finally dive in, the cold water wraps around me like a cool blanket.",
  },
  {
    task: "Write a paragraph that describes a thunderstorm as it arrives.",
    model:
      "The thunderstorm arrives slowly and then all at once. First, the sky turns the color of an old bruise, and the air grows thick and still. A cold gust of wind sends leaves skittering down the street. Then a flash of lightning cracks the sky in two, and thunder booms like a giant drum. Fat raindrops splatter on the hot pavement, and the air fills with the sharp, clean smell of rain.",
  },
  {
    task: "Imagine you are standing beside a waterfall. Write a paragraph that describes what you see, hear and feel.",
    model:
      "Standing beside the waterfall, I can barely hear my own voice. The water roars as it tumbles over the cliff and crashes onto the rocks below. A cool, fine mist drifts up and dampens my face and arms. Where the sunlight hits the spray, a small rainbow glows in the air. The rocks under my feet are slippery and covered with soft green moss, as slick as soap.",
  },

  {
    task: "Write a paragraph that describes a kitchen when a meal is being cooked.",
    model:
      "The kitchen is warm and full of noise when dinner is cooking. A big pot of soup bubbles on the stove, and steam fogs up the window. Onions sizzle in a pan, filling the air with a sweet, sharp smell that makes my stomach rumble. Knives tap on the cutting board as my dad chops carrots into orange coins. Everyone keeps peeking under the lids, hoping it is almost ready.",
  },
  {
    task: "Write a paragraph that describes a snowy morning in your neighborhood.",
    model:
      "On a snowy morning, my street looks like a new place. A thick white blanket covers the cars, the fences and the roofs. Everything is quiet, as if the snow has swallowed all the sounds. The air is so cold that it stings my cheeks, and my breath puffs out in little clouds. The only marks in the snow are the tiny footprints of a bird hopping along the wall.",
  },
  {
    task: "Write a paragraph that describes a classroom on the first day of school.",
    model:
      "On the first day of school, the classroom smells of new books and fresh paint. Bright posters cover the walls, and each desk has a name card waiting on it. Sunlight pours through the tall windows onto the shiny floor. Some children chat loudly with old friends, while others sit quietly, twisting their fingers. At the front, our teacher smiles and writes her name in big letters on the board.",
  },
  {
    task: "Write a paragraph that describes a playground at the end of a busy day.",
    model:
      "At the end of the day, the playground is suddenly still. The swings sway gently in the breeze, as if someone has just jumped off. A forgotten red jumper hangs over the climbing frame. Candy wrappers and leaves skitter across the ground. The setting sun turns the slide gold, and the only sound is a dog barking somewhere far away.",
  },
  {
    task: "Imagine you are exploring a cave. Write a paragraph that describes what you see, hear and feel.",
    model:
      "Inside the cave, it is so dark that I can only see what my flashlight shows. The walls are wet and shiny, and strange stone icicles hang from the ceiling. Somewhere deep inside, water drips slowly, plip, plip, plip, and each drop echoes. The air is cold and smells of damp earth. When I touch the rock, it feels smooth and slippery, and a shiver runs down my back.",
  },
  {
    task: "Write a paragraph that describes a farm early in the morning.",
    model:
      "Early in the morning, the farm is just waking up. A rooster crows from the top of the fence, and the cows moo softly in the barn. Mist hangs low over the fields, and the grass is wet with dew that soaks my boots. The air smells of hay and fresh earth. In the distance, the farmer's tractor rumbles to life, ready for a long day of work.",
  },
  {
    task: "Write a paragraph that describes a fireworks display at night.",
    model:
      "The fireworks begin with a loud bang that makes everyone jump. A golden flower bursts open in the black sky, and sparkles rain down slowly. Then come bright red stars, green spirals and white flashes that light up the faces in the crowd. The air smells of smoke, and every boom shakes my chest. When the last huge burst fades, everyone cheers and claps.",
  },
  {
    task: "Write a paragraph that describes an old attic full of forgotten things.",
    model:
      "The attic is dusty and dim, lit only by one small round window. Old boxes are stacked high against the sloping walls, and a rocking chair sits in the corner with a torn blanket on it. Cobwebs stretch between the wooden beams. When I lift the lid of a trunk, the smell of old paper and mothballs drifts out. Inside lie faded photographs, a broken clock and a pair of tiny shoes.",
  },
];

/** writingTopics35 are the topics of writing judged by a model added for grades 3 to 5. */
export const writingTopics35: readonly TopicDef[] = [
  {
    id: "writing-a-narrative-paragraph",
    title: t("Writing a Story in a Paragraph", "用一个段落写故事"),
    summary: t(
      "Tell a short story: introduce a character and a situation, tell the events in order, show what happens, and bring it to an end.",
      "讲一个小故事：介绍人物和情境，按顺序讲述事件，展现发生了什么，并给故事一个结尾。",
    ),
    intro: t(
      "Even a single paragraph can tell a complete story: Leo loses his lucky cap ten minutes before the class trip, hunts everywhere, and spots the family dog curled up asleep right on top of it. A clear beginning, middle, and end—plus vivid details or dialogue—bring the moment to life.",
      "哪怕只有一个段落也能讲完一个精彩的小故事：出发去研学前十分钟，Leo 找不到幸运帽，找遍家里后发现小狗正趴在帽子上打盹。清晰的开头、经过、结尾，再加上细节或对话，故事立刻鲜活起来。",
    ),
    prerequisites: ["writing-a-paragraph", "punctuating-dialogue", "verb-tense-consistency"],
    encompasses: [
      { topic: "punctuating-dialogue", weight: 0.2 },
      { topic: "verb-tense-consistency", weight: 0.2 },
      { topic: "choosing-transitions", weight: 0.2 },
    ],
    xp: 20,
    strand: "writing",
    criteria: ["g35-narrative-situation", "g35-narrative-sequence", "g35-narrative-ending", "g35-narrative-shows"].map(criterion),
    knowledgePoints: [
      point(
        "beginning-middle-end",
        t("Beginning, Middle and End", "开头、经过和结尾"),
        t(
          "A story, even a short one, has three parts. The **beginning** introduces a character and a situation: *On the morning of the class trip, Leo could not find his lucky cap.* The **middle** tells what happens, in order, often as the character tries to solve a problem. The **end** shows how things turn out or what the character learned.\n\nWords such as *then, at last, a few minutes later* and *that evening* help the reader follow the events, and a story told in the past tense stays in the past tense.\n\n> **Watch out.** Do not leave the problem hanging—bring the events to a clear ending and keep your verb tense steady throughout.",
          "故事哪怕很短，也有三个部分。**开头**介绍人物和情境：*On the morning of the class trip, Leo could not find his lucky cap.* **经过**按顺序讲述发生的事，常常是人物想办法解决一个问题。**结尾**说明事情的结果或人物学到了什么。\n\n*then, at last, a few minutes later, that evening* 这样的词帮助读者跟上事件；用过去时讲的故事要一直用过去时。\n\n> **注意。** 别把问题悬在半空——要交代清楚结局，并保持全文时态一致。",
        ),
        writingGenerator(
          t(
            "Write a short story in English in one paragraph, with a beginning, a middle and an end.",
            "用英语写一个段落的小故事，要有开头、经过和结尾。",
          ),
          storyBank,
          ["g35-narrative-situation", "g35-narrative-sequence", "g35-narrative-ending"],
          { minWords: 50, maxChars: 1800 },
          checkedParagraph(
            "Check that your paragraph introduces a character and problem at the start, moves through events in clear order, ends with a resolution, and stays in one verb tense.",
            "检查你的段落开头交代了人物和难题、中间按顺序推进、结尾给出结果，且全文时态一致。",
          ),
        ),
      ),
      point(
        "showing-what-happens",
        t("Showing What Happens", "展现发生了什么"),
        t(
          'A story comes alive when it **shows** instead of only telling. *Mei was nervous* tells. *Mei\'s hands shook as she waited behind the curtain* shows, and the reader feels it too.\n\nTwo tools do most of the showing: **details** of what a character does, sees, thinks or feels, and **dialogue**, the words a character says, in quotation marks: *"We leave in ten minutes!" his mom called.*\n\n> **Watch out.** Do not just list events like a schedule (*First he did A, then B, then C*)—add sensory details or a line of dialogue so readers picture the scene.',
          '故事要生动，就要**展现**，而不只是叙述。*Mei was nervous* 是叙述；*Mei\'s hands shook as she waited behind the curtain* 是展现，读者也能感受到。\n\n展现主要靠两样工具：人物所做、所见、所想、所感的**细节**，以及放在引号里的人物说的话，即**对话**：*"We leave in ten minutes!" his mom called.*\n\n> **注意。** 不要像记流水账一样罗列事件——加入感官细节或一句对话，让读者在脑中看到画面。',
        ),
        writingGenerator(
          t(
            "Write a short story in English in one paragraph. Show what happens with dialogue or details, not only a list of events.",
            "用英语写一个段落的小故事。用对话或细节展现发生了什么，而不只是罗列事件。",
          ),
          sceneBank,
          ["g35-narrative-shows", "g35-narrative-sequence"],
          { minWords: 50, maxChars: 1800 },
          checkedParagraph(
            "Point to at least one vivid action detail or correctly punctuated line of dialogue in your draft that shows how the character feels without merely naming it.",
            "在草稿里标出至少一处生动的动作细节或标点规范的对话，确认它展现出了人物的感受，而不是干巴巴地直说。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-summary",
    title: t("Writing a Summary", "写摘要"),
    summary: t(
      "Retell the main idea and the most important points of a text, briefly and in your own words, without adding your opinion.",
      "用自己的话简要复述文本的主旨和最重要的要点，不加入自己的观点。",
    ),
    intro: t(
      "A five-sentence passage about Earth's fresh water can be boiled down to two crisp sentences: very little water is fresh and accessible, so living things on land must protect it. A good summary captures the main idea and key points in your own words.",
      "一段关于地球淡水的五句话短文，可以浓缩成简洁的两句：可供陆地生物使用的淡水极少，因此必须珍惜保护。好摘要用自己的话抓住主旨和核心要点。",
    ),
    prerequisites: ["supporting-details", "writing-a-paragraph"],
    encompasses: [
      { topic: "supporting-details", weight: 0.3 },
      { topic: "main-idea", weight: 0.2 },
    ],
    xp: 18,
    strand: "writing",
    criteria: ["g35-summary-main-idea", "g35-summary-key-points", "g35-summary-own-words", "g35-summary-no-opinion"].map(criterion),
    knowledgePoints: [
      point(
        "main-idea-and-key-points",
        t("The Main Idea and the Key Points", "主旨和要点"),
        t(
          "A **summary** is a short retelling of a text. It begins with the **main idea**, what the whole text is about, and adds only the **most important points** that support it. Small details, examples and numbers are usually left out.\n\nA summary reports what the text says, not what you think of it: *I think this is interesting* does not belong in a summary.\n\n> **Watch out.** Keep your summary shorter than the source and strip out personal opinions (*I think*, *amazing*) as well as minor examples.",
          "**摘要**是对文本的简短复述。它以**主旨**开头，即整篇文本讲的是什么，再只补充支持主旨的**最重要的要点**。细小的细节、例子和数字通常省略。\n\n摘要转述的是文本说了什么，而不是你怎么看它：*I think this is interesting* 不应出现在摘要里。\n\n> **注意。** 摘要必须比原文短，去掉个人评价（*I think*、*amazing*）和细枝末节的例子。",
        ),
        writingGenerator(
          t("Read the passage and write a summary of it in English.", "阅读这段文字，用英语为它写一个摘要。"),
          summaryBank,
          ["g35-summary-main-idea", "g35-summary-key-points", "g35-summary-no-opinion"],
          { minWords: 25, maxChars: 900 },
          checkedSummary(
            "Verify that your summary states the main idea and key points in two or three sentences, stays shorter than the passage, and includes no personal opinion.",
            "核对你的摘要用两三句话概括了主旨和核心要点、比原文更短，且没有夹带个人看法。",
          ),
        ),
      ),
      point(
        "in-your-own-words",
        t("In Your Own Words", "用自己的话"),
        t(
          "Copying sentences from a text is not summarizing. To put a text in your own words, read it, look away, and say what it is about as you would to a friend. Then write that down and check it against the text.\n\nYou may keep the special words of the subject, such as *evaporation* or *pharaoh*, but the sentences should be yours, and shorter than the original.\n\n> **Watch out.** Swapping only one or two words out of an original sentence is still copying—rebuild the sentence in your own structure while keeping the facts accurate.",
          "从文本中抄句子不是写摘要。要用自己的话表达，先读文本，然后不看它，像对朋友讲那样说出它讲了什么，再写下来，并和原文核对。\n\n可以保留学科的专门用词，如 *evaporation* 或 *pharaoh*，但句子要是你自己的，而且比原文短。\n\n> **注意。** 只换掉原句里一两个词仍然算照抄——要在准确保留事实的前提下，用自己的句式重新组织。",
        ),
        writingGenerator(
          t("Read the passage and write a summary of it in English, in your own words.", "阅读这段文字，用你自己的英语为它写一个摘要。"),
          summaryBank,
          ["g35-summary-own-words", "g35-summary-main-idea"],
          { minWords: 25, maxChars: 900 },
          checkedSummary(
            "Compare your summary line by line against the source: the sentences should be freshly worded in your own phrasing while keeping every main fact accurate.",
            "把你的摘要与原文逐句对照：既用自己的新句式表达，又准确保留了所有主要事实。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-compare-and-contrast-paragraph",
    title: t("Writing a Compare-and-Contrast Paragraph", "写比较对照段落"),
    summary: t(
      "Name two things, show how they are alike and how they differ, and connect the points with words of comparison.",
      "点明两个事物，说明它们的相同点和不同点，并用表示比较的词把各点连接起来。",
    ),
    intro: t(
      "Sharks and dolphins both swim swiftly through the ocean, yet sharks breathe through gills while dolphins surface for air. A compare-and-contrast paragraph sets two subjects side by side using signal words for likenesses and differences.",
      "鲨鱼和海豚都能在海里快速游动，但鲨鱼用鳃呼吸，而海豚要浮出水面换气。比较对照段落用信号词把两个事物的相同点与不同点并排讲清楚。",
    ),
    prerequisites: ["compare-and-contrast-in-texts", "writing-a-paragraph"],
    encompasses: [
      { topic: "compare-and-contrast-in-texts", weight: 0.3 },
      { topic: "writing-a-paragraph", weight: 0.3 },
    ],
    xp: 20,
    strand: "writing",
    criteria: ["g35-compare-names-both", "g35-compare-likeness", "g35-compare-difference", "g35-compare-signals"].map(criterion),
    knowledgePoints: [
      point(
        "alike-and-different",
        t("Alike and Different", "相同与不同"),
        t(
          "A compare-and-contrast paragraph opens by naming the two things: *Frogs and toads look alike, but they are not the same.* Then it gives at least one way they are **alike** and at least one way they are **different**.\n\nSignal words show the reader which is which. For likenesses: *both, also, like, too, similarly*. For differences: *but, however, while, unlike, on the other hand, whereas*. Each difference compares the same feature of both: *A frog has smooth skin, while a toad's skin is bumpy.*\n\n> **Watch out.** Do not write only about how the two things are different—include at least one shared trait, and compare the *same* feature on each side when stating a difference.",
          "比较对照段落开头先点明两个事物：*Frogs and toads look alike, but they are not the same.* 然后至少写出一个**相同点**和一个**不同点**。\n\n信号词告诉读者哪是相同、哪是不同。表示相同：*both, also, like, too, similarly*。表示不同：*but, however, while, unlike, on the other hand, whereas*。每个不同点都比较两者的同一个方面：*A frog has smooth skin, while a toad's skin is bumpy.*\n\n> **注意。** 不要只写不同点——至少写出一个共同点，而且写不同点时要拿两者的*同一个方面*来对比。",
        ),
        writingGenerator(
          t(
            "Use the notes to write a paragraph in English that compares the two things: how they are alike and how they differ.",
            "根据笔记用英语写一个段落，比较这两个事物：它们的相同点和不同点。",
          ),
          compareBank,
          ["g35-compare-names-both", "g35-compare-likeness", "g35-compare-difference", "g35-compare-signals"],
          { minWords: 45, maxChars: 1600 },
          checkedParagraph(
            "Check that your opening names both subjects, your paragraph includes at least one likeness and one matched difference, and you used signal words such as *both*, *while*, or *unlike*.",
            "检查首句点明了两个对象、段落同时包含至少一个相同点和一个对应维度的不同点，并使用了 *both*、*while* 或 *unlike* 等比较信号词。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-cause-and-effect-paragraph",
    title: t("Writing a Cause-and-Effect Paragraph", "写因果段落"),
    summary: t(
      "Explain what makes something happen and what happens as a result, linking each cause to its effect.",
      "说明是什么使某事发生、结果又发生了什么，把每个原因和它的结果联系起来。",
    ),
    intro: t(
      "When months pass with no rain, rivers shrink, crops wilt, and wild animals trek farther to drink. A cause-and-effect paragraph explains *how* each step triggers the next using clear signal words like *because*, *so*, and *as a result*.",
      "连续数月无雨，河流干涸、庄稼枯萎、野生动物被迫远行找水。因果段落用 *because*、*so*、*as a result* 等信号词，把一步如何引发下一步讲清楚。",
    ),
    prerequisites: ["cause-and-effect-in-texts", "writing-a-paragraph"],
    encompasses: [
      { topic: "cause-and-effect-in-texts", weight: 0.3 },
      { topic: "writing-a-paragraph", weight: 0.3 },
    ],
    xp: 20,
    strand: "writing",
    criteria: ["g35-cause-names-cause", "g35-cause-names-effect", "g35-cause-explains-link", "g35-cause-signals"].map(criterion),
    knowledgePoints: [
      point(
        "cause-to-effect",
        t("From Cause to Effect", "从原因到结果"),
        t(
          "A **cause** is what makes something happen; an **effect** is what happens as a result. A cause-and-effect paragraph names the cause, names the effects, and explains **how** one leads to the other. *The drought dried up the rivers* only names them; *Because no rain fell for months, the rivers shrank, so there was not enough water for the crops* explains the chain.\n\nSignal words link the steps: *because, since, so, as a result, therefore, this causes, which means*.\n\n> **Watch out.** Do not just list the notes as separate facts—use cause-and-effect signal words to show *how* each cause produces its effect.",
          "**原因**是使某事发生的事；**结果**是因此发生的事。因果段落要点明原因、点明结果，并解释一个**怎样**导致另一个。*The drought dried up the rivers* 只是点明了二者；*Because no rain fell for months, the rivers shrank, so there was not enough water for the crops* 才解释了这条链条。\n\n信号词把各步连接起来：*because, since, so, as a result, therefore, this causes, which means*。\n\n> **注意。** 不要把笔记拆成互不相连的零散事实——要用因果信号词把每个原因怎样导致结果串联起来。",
        ),
        writingGenerator(
          t(
            "Use the notes to write a paragraph in English that explains the causes and effects.",
            "根据笔记用英语写一个段落，解释其中的原因和结果。",
          ),
          causeBank,
          ["g35-cause-names-cause", "g35-cause-names-effect", "g35-cause-explains-link", "g35-cause-signals"],
          { minWords: 45, maxChars: 1600 },
          checkedParagraph(
            "Check that your paragraph names the cause and effects from the notes, explains how each step leads to the next, and uses at least two cause-and-effect signal words.",
            "检查你的段落写出了笔记中的原因和结果、讲清了每一步如何引发下一步，并使用了至少两个因果信号词。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-descriptive-paragraph",
    title: t("Writing a Descriptive Paragraph", "写描写段落"),
    summary: t(
      "Paint a picture in words: name the subject, use details of several senses, and choose precise words and comparisons.",
      "用文字描绘画面：点明描写对象，运用多种感官的细节，选择准确的词语和比喻。",
    ),
    intro: t(
      "Instead of saying *The autumn forest was nice*, picture dry leaves crunching underfoot, crisp wood smoke in the air, and maples glowing red and gold. A descriptive paragraph blends multiple senses and precise words to paint a vivid scene.",
      "与其说“秋天的森林很好看”，不如写出脚下咔嚓作响的落叶、空气中淡淡的柴烟味和红金相间的枫树。描写段落结合多种感官和精准用词，把画面立在读者眼前。",
    ),
    prerequisites: ["similes-and-metaphors", "order-of-adjectives", "writing-a-paragraph"],
    encompasses: [
      { topic: "similes-and-metaphors", weight: 0.2 },
      { topic: "adjectives-and-adverbs", weight: 0.2 },
      { topic: "writing-a-paragraph", weight: 0.2 },
    ],
    xp: 20,
    strand: "writing",
    criteria: ["g35-describe-subject", "g35-describe-senses", "g35-describe-precise", "g35-describe-stays"].map(criterion),
    knowledgePoints: [
      point(
        "senses-and-precise-words",
        t("The Senses and Precise Words", "感官和准确的词语"),
        t(
          "A description helps the reader see, hear, touch, smell and taste a place or a thing. Open by naming it: *In autumn, the forest glows with red, orange and gold.* Then add details of at least two **senses**: *dry leaves crunch under my boots; the air smells of wood smoke.*\n\nChoose **precise** words over vague ones: *crunch* instead of *make a noise*, *glitter* instead of *shine*. A **simile** compares with *like* or *as*: *stars glitter like spilled sugar.* Keep every sentence on the subject you are describing.\n\n> **Watch out.** Do not rely on sight alone or vague words like *nice* and *good*—include at least two different senses and concrete, specific verbs or adjectives.",
          "描写帮助读者看到、听到、摸到、闻到、尝到一个地方或一件事物。开头先点明描写对象：*In autumn, the forest glows with red, orange and gold.* 然后加入至少两种**感官**的细节：*dry leaves crunch under my boots; the air smells of wood smoke.*\n\n选择**准确**的词，而不是笼统的词：用 *crunch* 而不是 *make a noise*，用 *glitter* 而不是 *shine*。**明喻**用 *like* 或 *as* 作比较：*stars glitter like spilled sugar.* 每个句子都要围绕所描写的对象。\n\n> **注意。** 不要只写视觉或滥用 *nice*、*good* 这类空泛词——至少调用两种感官，并用具体精准的动词和形容词。",
        ),
        writingGenerator(
          t(
            "Write a descriptive paragraph in English. Use details of at least two senses and precise words.",
            "用英语写一个描写段落。运用至少两种感官的细节和准确的词语。",
          ),
          describeBank,
          ["g35-describe-subject", "g35-describe-senses", "g35-describe-precise", "g35-describe-stays"],
          { minWords: 45, maxChars: 1600 },
          checkedParagraph(
            "Verify your opening names the subject, spot details appealing to at least two different senses, replace any vague words (*nice*, *big*) with precise ones, and check that every sentence stays on topic.",
            "核对首句点明了描写对象、至少包含两种感官细节、把 *nice*/*big* 等笼统词换成精准用词，并确认每句都紧扣主题。",
          ),
        ),
      ),
    ],
  },
];
