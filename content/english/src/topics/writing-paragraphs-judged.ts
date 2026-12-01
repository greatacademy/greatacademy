// Writing: paragraphs written by the learner and judged by a model, one move at a time (W4).

import { type CriterionSpec, type TopicDef, t } from "@ga/content";
import { criterionById, point, type WritingItem, writingGenerator } from "@ga/subject-english";

const criterion = (id: string): CriterionSpec => {
  const found = criterionById(id);
  if (!found) throw new Error(`unknown criterion ${id}`);
  return found;
};

/** fromNotesBank asks for a paragraph built from notes: the topic sentence states what the notes add up to. */
const fromNotesBank: readonly WritingItem[] = [
  {
    task: "Turn these notes into a paragraph about why the school garden is useful.",
    source: "grows beans and tomatoes for lunch; students learn how plants grow; a quiet place to read at break",
    model:
      "Our school garden is useful in more ways than one. It grows beans and tomatoes that the kitchen serves at lunch. Students also learn how plants grow by caring for them. At break, it is a quiet place to sit and read.",
  },
  {
    task: "Turn these notes into a paragraph about why bicycles are good for a town.",
    source: "no fumes; take up little space on the road; riders get exercise on the way to work",
    model:
      "Bicycles make a town a better place to live. Unlike cars, they give off no fumes, so the air stays cleaner. They take up little space, which keeps the roads clear. Riders also get exercise on their way to work.",
  },
  {
    task: "Turn these notes into a paragraph about why the library is a good place to study.",
    source: "quiet rooms; free computers and printers; librarians help find books",
    model:
      "The library is one of the best places to study. Its rooms are quiet, so it is easy to think. It has free computers and printers for homework. If you are stuck, the librarians will help you find the right book.",
  },
  {
    task: "Turn these notes into a paragraph about why dogs need daily walks.",
    source: "use up energy; stay at a healthy weight; meet other dogs and people",
    model:
      "Dogs need a walk every day. A walk uses up their energy, so they are calmer at home. It also keeps them at a healthy weight. On the way, they meet other dogs and people, which helps them stay friendly.",
  },
  {
    task: "Turn these notes into a paragraph about how a rainy day can be fun.",
    source: "board games with family; baking bread; jumping in puddles in boots",
    model:
      "A rainy day can be a lot of fun. My family plays board games at the kitchen table. Sometimes we bake bread and eat it warm. When the rain slows down, we put on our boots and jump in the puddles.",
  },
  {
    task: "Turn these notes into a paragraph about why breakfast matters.",
    source: "energy for the morning; easier to pay attention in class; less snacking before lunch",
    model:
      "Eating breakfast makes a real difference to the day. It gives you energy for the whole morning. With food in your body, it is easier to pay attention in class. You are also less likely to snack on sweets before lunch.",
  },
  {
    task: "Turn these notes into a paragraph about why trees are good for a street.",
    source: "shade in summer; homes for birds; roots hold the soil when it rains",
    model:
      "Trees do a lot of good on a street. In summer, they give shade, so the sidewalk stays cool. Birds build their nests in the branches. When it rains hard, the roots hold the soil in place.",
  },
  {
    task: "Turn these notes into a paragraph about why learning to swim is important.",
    source: "safer near rivers and pools; good exercise for the whole body; can join friends at the beach",
    model:
      "Everyone should learn to swim. A swimmer is much safer near rivers, lakes and pools. Swimming is also good exercise, because it works the whole body. And a swimmer can join friends at the beach instead of watching from the sand.",
  },
  {
    task: "Turn these notes into a paragraph about why owls are good hunters.",
    source: "see well in the dark; fly almost silently; sharp claws to grip prey",
    model:
      "Owls are skilled hunters of the night. Their large eyes let them see well even when it is very dark. Soft feathers allow them to fly almost without a sound, so their prey does not hear them coming. Once they swoop down, their sharp claws hold on tight.",
  },
  {
    task: "Turn these notes into a paragraph about why reading aloud is helpful.",
    source: "practice saying new words; hear how sentences should sound; share stories with others",
    model:
      "Reading aloud helps readers in several ways. It gives them practice saying new words instead of skipping over them. When they hear their own voice, they learn how sentences should sound. Reading aloud is also a way to share a good story with friends or family.",
  },
  {
    task: "Turn these notes into a paragraph about why trees matter in a city.",
    source: "give shade on hot days; clean the air; homes for birds and squirrels",
    model:
      "Trees make a big difference in a city. On hot days, they give shade that keeps streets and houses cooler. Their leaves help clean the air that people breathe. Trees also give birds and squirrels a place to live among the buildings.",
  },
  {
    task: "Turn these notes into a paragraph about why a class pet teaches students.",
    source: "students take turns feeding it; learn what animals need; learn to be gentle and patient",
    model:
      "A class pet can teach students many lessons. Students take turns feeding it, so everyone shares the job. They learn what an animal needs to stay healthy, such as fresh water and a clean cage. Caring for the pet also teaches them to be gentle and patient.",
  },

  {
    task: "Turn these notes into a paragraph about why bees are important.",
    source: "carry pollen from flower to flower; help fruit and vegetables grow; make honey",
    model:
      "Bees are much more important than their small size suggests. As they fly from flower to flower, they carry pollen that plants need to make seeds. Without this help, many fruits and vegetables would not grow. On top of all that, bees make the honey we spread on our toast.",
  },
  {
    task: "Turn these notes into a paragraph about why a school bus is useful.",
    source: "picks up many children at once; fewer cars near the school; driver knows the safe route",
    model:
      "A school bus is a useful way to get to school. It picks up many children at once, so families do not each need to drive. That means fewer cars crowd the road near the school. The driver also knows the safest route and drives it every day.",
  },
  {
    task: "Turn these notes into a paragraph about why playing a musical instrument is good for you.",
    source: "practice builds patience; music trains memory; playing with others teaches teamwork",
    model:
      "Playing a musical instrument is good for you in several ways. Practicing a hard piece day after day builds patience. Remembering notes and rhythms trains your memory. When you play in a band or orchestra, you also learn to work as part of a team.",
  },
  {
    task: "Turn these notes into a paragraph about why snow days are exciting.",
    source: "school is closed; build snowmen and have snowball fights; drink hot chocolate afterwards",
    model:
      "Snow days are some of the most exciting days of winter. When school is closed, the whole day is suddenly free. Children rush outside to build snowmen and have snowball fights. Afterwards, everyone comes in to warm up with a mug of hot chocolate.",
  },
  {
    task: "Turn these notes into a paragraph about why camels can live in the desert.",
    source: "store fat in their humps; can go days without water; wide feet do not sink in sand",
    model:
      "Camels are well suited to life in the desert. They store fat in their humps, which gives them energy when food is hard to find. They can go for days without drinking water. Their wide, flat feet also keep them from sinking into the soft sand.",
  },
  {
    task: "Turn these notes into a paragraph about why sleep matters for students.",
    source: "the brain stores what you learned; you feel less grumpy; your body grows and heals",
    model:
      "Getting enough sleep matters a great deal for students. While you sleep, your brain stores what you learned during the day. A good night's rest also makes you less grumpy in the morning. In addition, sleep is when your body grows and heals.",
  },
  {
    task: "Turn these notes into a paragraph about why a map is useful on a hike.",
    source: "shows the trails; warns of steep hills and rivers; helps you find the way back",
    model:
      "A map is one of the most useful things to carry on a hike. It shows which trails lead where, so you can choose the right one. It also warns you about steep hills and rivers ahead. Most importantly, a map helps you find your way back if you get lost.",
  },
  {
    task: "Turn these notes into a paragraph about why children should wear helmets when cycling.",
    source: "protects the head in a fall; required by law in many places; bright colors help drivers see you",
    model:
      "Every child should wear a helmet when riding a bike. If you fall, a helmet protects your head from serious injury. In many places, wearing one is also the law. A brightly colored helmet has another advantage: it helps drivers see you on the road.",
  },
];

/** detailBank asks for a paragraph that backs its point with specific details, examples or facts. */
const detailBank: readonly WritingItem[] = [
  {
    task: "Write a paragraph about a place you like to visit. Give at least one specific detail that shows why you like it.",
    model:
      "I love visiting my grandmother's farm. Every morning I help her collect eggs from the twelve hens in the barn. In the afternoon we pick apples from the old tree by the gate, and she turns them into a pie.",
  },
  {
    task: "Write a paragraph about a skill you have learned. Give at least one specific example of how you learned it.",
    model:
      "Last year I learned to ride a bike. At first I fell off every time I tried to turn. My older brother held the back of the seat and ran beside me down our street. After two weeks, I could ride all the way to the park alone.",
  },
  {
    task: "Write a paragraph about an animal you find interesting. Give at least one specific fact about it.",
    model:
      "Octopuses are some of the smartest animals in the sea. They can change the color of their skin in less than a second to hide from danger. Some have even learned to open jars to reach the food inside.",
  },
  {
    task: "Write a paragraph about a good friend. Give at least one specific example of something your friend did.",
    model:
      "My friend Sam is always kind to others. When a new student joined our class, Sam sat with her at lunch every day. He also showed her where the music room was and helped her with the math homework.",
  },
  {
    task: "Write a paragraph about your favorite season. Give at least one specific detail about it.",
    model:
      "Autumn is my favorite season. The trees on my street turn bright red and orange. On cool evenings, my family drinks hot cocoa on the porch and watches the leaves fall.",
  },
  {
    task: "Write a paragraph about a meal you enjoy. Give at least one specific detail about how it is made or eaten.",
    model:
      "My favorite meal is the soup my father makes on Sundays. He cooks carrots, onions and noodles in a big pot for two hours. We eat it with fresh bread, and there is always enough left for Monday's lunch.",
  },
  {
    task: "Write a paragraph about a time you helped someone. Give at least one specific detail about what you did.",
    model:
      "Last winter I helped my neighbor when the snow was deep. She is eighty years old and could not reach her car. I shoveled a path from her door to the street, and she gave me a cup of tea when I finished.",
  },
  {
    task: "Write a paragraph about a book or a story you enjoyed. Give at least one specific detail from it.",
    model:
      "I enjoyed a story about a girl who builds a boat. She uses old doors and a bedsheet for the sail. When a storm comes, she has to fix a hole in the boat while the waves splash over her.",
  },
  {
    task: "Write a paragraph about your favorite time of year. Give at least one specific detail that shows why you like it.",
    model:
      "Autumn is my favorite time of year. The maple tree in our yard turns bright orange, and I rake the leaves into a huge pile to jump in. On cool evenings, my dad makes apple cider that fills the whole kitchen with the smell of cinnamon.",
  },
  {
    task: "Write a paragraph about a person who helps you. Give at least one specific example of how that person helps.",
    model:
      "My older cousin Rosa helps me more than anyone. When I was stuck on fractions last month, she drew pizzas on a napkin to show me how halves and quarters work. Now she quizzes me every Sunday before dinner.",
  },
  {
    task: "Write a paragraph about a meal you enjoy. Give at least one specific detail about how it looks, smells or tastes.",
    model:
      "My favorite meal is the noodle soup my grandmother makes. The broth is golden and smells of ginger and garlic. She adds soft eggs and green onions on top, and the first spoonful always warms me up on a cold day.",
  },
  {
    task: "Write a paragraph about a game you like to play. Give at least one specific example of a time you played it.",
    model:
      "I love playing tag with my friends at the park. Last Saturday, I hid behind the slide while Omar searched for me, then dashed to the big oak tree, which was our safe base. Everyone laughed when he tripped over his own shoelace trying to catch me.",
  },

  {
    task: "Write a paragraph about a holiday you enjoy. Give at least one specific detail about how you celebrate it.",
    model:
      "My favorite holiday is New Year's Eve. My whole family gathers at my aunt's house, and we cook dumplings together at the kitchen table. At midnight we go out onto the balcony to watch the fireworks light up the sky over the river.",
  },
  {
    task: "Write a paragraph about a sport you like. Give at least one specific example of a time you played it.",
    model:
      "I love playing basketball. Last Saturday my team was losing by one point with ten seconds left. I passed the ball to my friend Leo, and he scored just as the buzzer sounded. We cheered so loudly that the coach covered his ears.",
  },
  {
    task: "Write a paragraph about something you are proud of. Give at least one specific detail about what you did.",
    model:
      "I am proud that I finished reading my first long book. It had over two hundred pages, and at first I read only five pages a night. By the end I was reading a whole chapter before bed. When I closed the last page, I ran to tell my mom.",
  },
  {
    task: "Write a paragraph about a room in your home. Give at least one specific detail about what is in it.",
    model:
      "My favorite room at home is the kitchen. A big wooden table stands in the middle, and a blue bowl of oranges always sits on it. In the morning, sunlight comes through the window over the sink and makes the whole room feel warm.",
  },
  {
    task: "Write a paragraph about an interesting trip. Give at least one specific detail about something you saw.",
    model:
      "Last summer we took a trip to the seaside. On the second day, we walked along the rocks when the tide was out. In a small pool, I saw a bright orange starfish holding onto a stone. I watched it for a long time before we went back.",
  },
  {
    task: "Write a paragraph about a family member. Give at least one specific example of something you do together.",
    model:
      "My grandfather is one of my favorite people. Every Sunday we walk to the park together and feed the ducks with old bread. He tells me stories about when he was a boy, like the time he fell into the pond trying to catch a frog.",
  },
  {
    task: "Write a paragraph about a toy or object you treasure. Give at least one specific detail about it.",
    model:
      "My most treasured object is a small wooden box my uncle made for me. It has my name carved on the lid and smells like pine. Inside, I keep shells from the beach and a ticket from my first concert.",
  },
  {
    task: "Write a paragraph about a rainy day. Give at least one specific detail about what you did.",
    model:
      "Last Sunday it rained all day, so we stayed inside. My sister and I built a fort out of blankets and chairs in the living room. We took a flashlight inside and read comic books while the rain drummed on the windows.",
  },
];

/** fullBank asks for a whole paragraph: a topic sentence, details that support it, and a closing sentence. */
const fullBank: readonly WritingItem[] = [
  {
    task: "Write a paragraph that explains why students should have time to play outside during the school day.",
    model:
      "Students should have time to play outside every school day. Running and climbing give their bodies exercise they cannot get at a desk. Fresh air helps them feel awake, and many teachers notice that classes are calmer after break. A little time outside makes the whole day go better.",
  },
  {
    task: "Write a paragraph that explains why it is good to have a pet.",
    model:
      "Having a pet is good for a family. A pet teaches children to be responsible, because it must be fed and cared for every day. Pets are also great company: my cat sits beside me when I do my homework. For these reasons, a pet can make a home happier.",
  },
  {
    task: "Write a paragraph that explains how to get ready for a test.",
    model:
      "Getting ready for a test takes a plan. First, start studying a few days early instead of the night before. Next, go over your notes and practice the problems you found hardest. Finally, get a good night's sleep. If you follow these steps, you will feel calm on the day of the test.",
  },
  {
    task: "Write a paragraph that explains why people should recycle.",
    model:
      "People should recycle whatever they can. Recycling paper means fewer trees have to be cut down. Glass and metal can be melted and used again, so less of them ends up buried in the ground. When everyone recycles, we waste less and keep our land cleaner.",
  },
  {
    task: "Write a paragraph that explains why reading every day is a good habit.",
    model:
      "Reading every day is a habit worth having. Each book teaches you new words, so your writing improves. Stories also let you see the world through other people's eyes. Even twenty minutes a day can make you a better reader, writer and thinker.",
  },
  {
    task: "Write a paragraph that explains what makes a good teammate.",
    model:
      "A good teammate thinks about the whole team. In a soccer game, a good teammate passes the ball to a player who is open instead of always trying to score. A good teammate also cheers for others after a mistake. In the end, teams with players like this usually play better together.",
  },
  {
    task: "Write a paragraph that explains why it helps to keep your room tidy.",
    model:
      "Keeping your room tidy makes life easier. When everything has its place, you can find your shoes and books quickly in the morning. A clean floor is also safer, because there is nothing to trip over. A few minutes of tidying each day saves a lot of time later.",
  },
  {
    task: "Write a paragraph that explains why families should eat dinner together.",
    model:
      "Families should try to eat dinner together. At the table, everyone can share what happened during the day. Children learn to listen and take turns speaking. Even a short meal together each evening helps a family stay close.",
  },
  {
    task: "Write a paragraph that explains why it is important to drink water every day.",
    model:
      "Drinking water every day keeps our bodies working well. Water helps carry food and air to every part of the body. It also keeps us cool when we run and play in the heat. Without enough water, people feel tired and get headaches. A full water bottle is one of the simplest ways to stay healthy.",
  },
  {
    task: "Write a paragraph that explains why students should learn to cook.",
    model:
      "Every student should learn to cook a few simple meals. Cooking teaches useful skills, such as measuring and following steps in order. It also helps students choose healthy food instead of snacks. When I made pancakes for my family, I learned how much work goes into breakfast. Knowing how to cook is a skill that lasts a lifetime.",
  },
  {
    task: "Write a paragraph that explains why it is good to visit a museum.",
    model:
      "Visiting a museum is a great way to learn. Museums let people see real objects, like dinosaur bones and old coins, instead of only pictures. Guides and signs explain the history behind each object. On my class trip, I stood next to a whale skeleton longer than our bus. A museum turns facts into something you can see for yourself.",
  },
  {
    task: "Write a paragraph that explains why recycling matters.",
    model:
      "Recycling matters because it helps protect the planet. When we recycle bottles and cans, they can be made into new things instead of filling landfills. Recycling paper means fewer trees are cut down. Our school collects enough cans each month to fill three big bins. Small habits like these add up to a cleaner world.",
  },

  {
    task: "Write a paragraph that explains why it is important to be kind to others.",
    model:
      "Being kind to others is important for everyone. A kind word can cheer up someone who is having a bad day. Kindness also helps people trust each other, so friendships grow stronger. When we are kind, others are more likely to be kind back, and the whole class becomes a happier place.",
  },
  {
    task: "Write a paragraph that explains why children should help with chores at home.",
    model:
      "Children should help with chores at home. Doing chores teaches them skills they will need as adults, such as cooking and cleaning. It also shares the work, so parents are not doing everything alone. Most of all, helping at home shows children that they are an important part of the family.",
  },
  {
    task: "Write a paragraph that explains why it is good to learn a second language.",
    model:
      "Learning a second language is a good idea for many reasons. It lets you talk with people from other countries and make new friends. It also helps you understand other cultures, their stories and their food. In the future, knowing two languages can even help you find a good job.",
  },
  {
    task: "Write a paragraph that explains why we should protect wild animals.",
    model:
      "We should protect wild animals for several reasons. Every animal plays a part in nature, so losing one can harm many others. Some animals, like bees, help us grow food. Wild animals are also amazing to learn about, and future children deserve the chance to see them too.",
  },
  {
    task: "Write a paragraph that explains why exercise is good for children.",
    model:
      "Exercise is good for children in many ways. It makes their hearts and muscles stronger. Running and playing also help them sleep better at night. Exercise is good for the mind as well, because it helps children feel happy and ready to learn.",
  },
  {
    task: "Write a paragraph that explains why it is important to listen carefully in class.",
    model:
      "Listening carefully in class is very important. When you listen, you understand the lesson the first time, so homework is easier. You also hear the teacher's instructions and know exactly what to do. Finally, listening to classmates shows respect and helps you learn from their ideas.",
  },
  {
    task: "Write a paragraph that explains why turning off lights saves more than money.",
    model:
      "Turning off the lights when you leave a room does more than save money. It uses less electricity, so power plants burn less fuel and make less pollution. It also helps bulbs last longer. A small habit like this helps both your family and the planet.",
  },
  {
    task: "Write a paragraph that explains why gardens are good for neighborhoods.",
    model:
      "Gardens make neighborhoods better places to live. They add color and beauty to the streets. Gardens give birds and insects a place to live and find food. They also bring neighbors together, because people stop to talk, share vegetables and help each other.",
  },
];

/** opinionBank asks for a paragraph that states an opinion and backs it with reasons. */
const opinionBank: readonly WritingItem[] = [
  {
    task: "Should every school have a library? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Every school should have a library. A library gives students books they might not have at home. It is also a quiet place to study and do research. For these reasons, a school without a library is missing something important.",
  },
  {
    task: "Is it better to have a cat or a dog? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I think a dog is a better pet than a cat. A dog gets you outside, because it needs a walk every day. Dogs can also learn tricks and play games such as fetch. That is why a dog makes the best friend.",
  },
  {
    task: "Should students wear uniforms to school? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Students should not have to wear uniforms. Choosing their own clothes lets students show who they are. Uniforms can also cost families extra money, since they are only worn at school. Students can dress well without being told exactly what to wear.",
  },
  {
    task: "Is summer or winter the better season? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Summer is the better season. The days are long, so there is more time to play outside after dinner. There is no school, which means families can travel together. Winter has its fun, but summer gives us more freedom.",
  },
  {
    task: "Should children learn to cook? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Every child should learn to cook. Cooking teaches you to measure, follow steps and be careful with heat. It also means you can make a healthy meal for yourself instead of eating snacks. Learning to cook is a skill you will use for the rest of your life.",
  },
  {
    task: "Is it better to read a book or watch the movie of it? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Reading the book is better than watching the movie. A book has room for more of the story, so you learn what the characters think. When you read, you also picture the places in your own way. The movie can be fun, but the book usually tells the whole story.",
  },
  {
    task: "Should our town build a new park or a new swimming pool? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Our town should build a new park. A park is free, so every family can use it. It can be enjoyed all year, while a pool is closed for most of the winter. A park would bring the most people together.",
  },
  {
    task: "Should students have homework on weekends? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Students should not get homework on weekends. Weekends are a time to rest, so students come back to school ready to learn. They also need time for sports, hobbies and their families. A free weekend makes for a better school week.",
  },
  {
    task: "Should students have homework on weekends? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Students should not have homework on weekends. Weekends are a time to rest so that they come back to school ready to learn. Families also need time together for trips, chores and games. For these reasons, weekends should stay free of homework.",
  },
  {
    task: "Is it better to live in the city or the countryside? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I think it is better to live in the countryside. The air is cleaner, and there is plenty of space to run and explore. It is also quieter, so it is easier to sleep and think. That is why the countryside is the best place to live.",
  },
  {
    task: "Should every student learn to swim? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "Every student should learn to swim. Swimming is an important safety skill near lakes, rivers and pools. It is also great exercise that people can enjoy their whole lives. For these reasons, swimming lessons should be part of growing up.",
  },
  {
    task: "Is summer or winter the better season? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "In my opinion, summer is the better season. The long, warm days give us more time to play outside. There is also no school, so families can travel and visit relatives. That is why summer beats winter every year.",
  },

  {
    task: "Should children have a bedtime on weekends? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I think children should have a bedtime on weekends too. Getting enough sleep every night keeps them healthy and in a good mood. A regular bedtime also makes Monday mornings much easier. For these reasons, bedtime should not disappear on Saturday and Sunday.",
  },
  {
    task: "Is it better to travel by train or by plane? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "In my opinion, traveling by train is better than flying. On a train, you can watch the countryside go by and walk around whenever you like. Trains also produce much less pollution than planes. That is why I would choose the train whenever the trip is not too long.",
  },
  {
    task: "Should students be allowed to bring phones to school? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I believe students should not bring phones into class. Phones distract students from their lessons, even when they are only buzzing in a bag. Without phones, students also talk and play with each other more at break. For these reasons, phones should stay at home or in a locker.",
  },
  {
    task: "Is it better to play a team sport or an individual sport? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I think team sports are better than individual sports. In a team, you learn to work with others and share both wins and losses. Team sports are also more fun, because you make friends while you play. That is why I would always choose soccer over running alone.",
  },
  {
    task: "Should every classroom have a class pet? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "In my opinion, every classroom should have a class pet. Caring for a pet teaches students to be responsible, since they must feed it and clean its home. A pet also makes the classroom feel calm and friendly. For these reasons, a hamster or fish would be a great addition to any class.",
  },
  {
    task: "Is it better to read paper books or e-books? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I prefer paper books to e-books. Turning real pages feels more special, and you can see how far you have read. Paper books also do not need batteries or hurt your eyes like a bright screen. That is why paper books are my choice for reading.",
  },
  {
    task: "Should school start later in the morning? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I think school should start later in the morning. Many students are still sleepy at eight o'clock and cannot concentrate well. An extra hour of sleep would help them feel healthier and learn more. For these reasons, a later start would make school better for everyone.",
  },
  {
    task: "Is it better to have a big family or a small family? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "In my opinion, a big family is better than a small one. With many brothers and sisters, there is always someone to play with. Big families also help each other with chores and problems. That is why I think growing up in a big family is a lot of fun.",
  },
  {
    task: "Should children be paid for doing chores? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I do not think children should be paid for doing chores. Chores are part of being in a family, and parents are not paid for cooking or cleaning. Paying children might also make them refuse to help unless they get money. For these reasons, chores should be done without pay.",
  },
  {
    task: "Is it better to go to the beach or to the mountains on holiday? Write a paragraph that gives your opinion and at least two reasons.",
    model:
      "I would rather go to the mountains than to the beach. In the mountains, you can hike, see waterfalls and breathe fresh, cool air. It is also much quieter than a crowded beach in summer. That is why the mountains are my favorite place for a holiday.",
  },
];

/** stepsBank asks for a paragraph that explains how to do something, step by step. */
const stepsBank: readonly WritingItem[] = [
  {
    task: "Write a paragraph that explains how to make a sandwich.",
    model:
      "Making a sandwich is easy if you follow a few steps. First, take two slices of bread and lay them on a plate. Next, spread butter or mayonnaise on one side of each slice. Then add cheese, lettuce and tomato to one slice. Finally, put the other slice on top and cut the sandwich in half.",
  },
  {
    task: "Write a paragraph that explains how to plant a seed.",
    model:
      "Planting a seed takes only a few minutes. First, fill a small pot with soil. Next, push a hole into the soil about as deep as your fingertip. Then drop the seed into the hole and cover it gently. Finally, water the soil and put the pot in a sunny window.",
  },
  {
    task: "Write a paragraph that explains how to brush your teeth.",
    model:
      "Brushing your teeth well keeps them healthy. First, wet your toothbrush and squeeze on a small amount of toothpaste. Next, brush the front, back and top of every tooth in small circles. After two minutes, spit out the toothpaste and rinse your mouth with water. Finally, rinse your brush and put it away to dry.",
  },
  {
    task: "Write a paragraph that explains how to wrap a present.",
    model:
      "You can wrap a present in a few simple steps. First, place the box upside down on a sheet of wrapping paper. Next, cut the paper so it is big enough to cover all sides. Then fold the paper around the box and tape it closed. Last, fold in the ends, tape them down, and add a bow on top.",
  },
  {
    task: "Write a paragraph that explains how to get ready for school in the morning.",
    model:
      "A good morning routine makes it easy to get to school on time. First, get out of bed as soon as the alarm rings. Then wash your face, brush your teeth and get dressed. After that, eat a healthy breakfast. Finally, check that your homework is in your bag before you leave.",
  },
  {
    task: "Write a paragraph that explains how to make a paper airplane.",
    model:
      "Making a paper airplane takes just one sheet of paper. First, fold the paper in half the long way and open it again. Next, fold the two top corners down to the middle line. Then fold the new edges to the middle once more. Finally, fold the plane in half, fold down the wings, and it is ready to fly.",
  },
  {
    task: "Write a paragraph that explains how to wash your hands properly.",
    model:
      "Washing your hands the right way stops germs from spreading. First, wet your hands under clean running water. Next, rub soap over your palms, the backs of your hands and between your fingers for twenty seconds. Then rinse off all the soap. Finally, dry your hands with a clean towel.",
  },
  {
    task: "Write a paragraph that explains how to care for a goldfish.",
    model:
      "Caring for a goldfish is simple but takes some attention. First, keep the fish in a large tank with clean water, not a small bowl. Next, feed it a pinch of fish food once or twice a day. Every week, change part of the water so it stays fresh. If you follow these steps, your goldfish can live for many years.",
  },
  {
    task: "Write a paragraph that explains how to brush your teeth.",
    model:
      "Brushing your teeth well takes only a few steps. First, wet your toothbrush and squeeze on a small amount of toothpaste. Next, brush the front, back and top of every tooth in small circles. Then gently brush your tongue to clean away germs. Finally, rinse your mouth and your brush with water.",
  },
  {
    task: "Write a paragraph that explains how to wrap a present.",
    model:
      "Wrapping a present is easy when you go step by step. First, place the box in the middle of a sheet of wrapping paper. Next, fold the paper over the box and tape it closed. Then fold in the ends like an envelope and tape them down. Finally, add a bow and a card with the person's name.",
  },
  {
    task: "Write a paragraph that explains how to make a paper airplane.",
    model:
      "You can make a paper airplane in a few simple steps. First, fold a sheet of paper in half the long way and then open it again. Next, fold the top two corners down to the center line. Then fold the new edges to the center once more and fold the plane in half. Finally, fold each wing down and give the plane a gentle throw.",
  },
  {
    task: "Write a paragraph that explains how to wash your hands.",
    model:
      "Washing your hands properly keeps germs away. First, wet your hands with clean, warm water. Next, rub soap over your palms, the backs of your hands and between your fingers. Then keep scrubbing for about twenty seconds. Finally, rinse off the soap and dry your hands with a clean towel.",
  },

  {
    task: "Write a paragraph that explains how to set the table for dinner.",
    model:
      "Setting the table for dinner is simple if you go step by step. First, place a plate in front of each chair. Next, put a fork on the left side of each plate. Then put a knife and a spoon on the right side. Finally, set a glass above the knife and add a napkin beside the fork.",
  },
  {
    task: "Write a paragraph that explains how to make a cup of hot chocolate.",
    model:
      "Making a cup of hot chocolate is easy. First, ask an adult to help you heat a cup of milk. Next, stir in two spoons of cocoa powder and one spoon of sugar. Then keep stirring until the powder has dissolved. Finally, let it cool a little and add a marshmallow on top.",
  },
  {
    task: "Write a paragraph that explains how to feed a pet cat.",
    model:
      "Feeding a pet cat takes only a few steps. First, wash the cat's bowl with warm water. Next, measure out the right amount of food from the bag or tin. Then put the bowl in the same quiet place as always. Finally, fill a second bowl with fresh water so your cat can drink.",
  },
  {
    task: "Write a paragraph that explains how to pack a school bag.",
    model:
      "Packing your school bag the night before saves time in the morning. First, check your timetable to see which lessons you have. Next, put in the books and notebooks for those lessons. Then add your pencil case, water bottle and any homework. Finally, zip up the bag and leave it by the door.",
  },
  {
    task: "Write a paragraph that explains how to make your bed.",
    model:
      "Making your bed only takes a minute. First, pull the bottom sheet tight so there are no wrinkles. Next, pull the blanket or duvet up to the top of the bed. Then smooth it out with your hands. Finally, fluff up the pillow and place it neatly at the head of the bed.",
  },
  {
    task: "Write a paragraph that explains how to draw a simple cat.",
    model:
      "Drawing a simple cat is fun and easy. First, draw a circle for the head. Next, add two triangles on top for the ears. Then draw a bigger oval below the head for the body. After that, add eyes, a nose and whiskers to the face. Finally, draw a long curved tail.",
  },
  {
    task: "Write a paragraph that explains how to water a houseplant.",
    model:
      "Watering a houseplant the right way keeps it healthy. First, push your finger into the soil to check if it is dry. If it is, fill a watering can with room-temperature water. Next, pour the water slowly around the base of the plant. Finally, stop when water starts to drip from the bottom of the pot.",
  },
  {
    task: "Write a paragraph that explains how to make a fruit salad.",
    model:
      "Making a fruit salad is quick and healthy. First, wash all the fruit carefully. Next, ask an adult to help you peel and cut it into small pieces. Then put all the pieces into a big bowl. Finally, squeeze a little orange juice over the top and stir gently.",
  },
  {
    task: "Write a paragraph that explains how to tie your shoelaces.",
    model:
      "Tying your shoelaces takes practice, but the steps are simple. First, cross the two laces and pull one under the other to make a knot. Next, make a loop with one lace. Then wrap the other lace around the loop. Finally, push it through the hole and pull both loops tight.",
  },
  {
    task: "Write a paragraph that explains how to clean up after painting.",
    model:
      "Cleaning up after painting is an important part of the job. First, put the lids back on all the paint pots. Next, rinse your brushes in water until it runs clear. Then wipe the table with a damp cloth. Finally, lay your painting somewhere flat to dry.",
  },
  {
    task: "Write a paragraph that explains how to plant a tree.",
    model:
      "Planting a tree is hard work, but the steps are clear. First, choose a sunny spot with plenty of space. Next, dig a hole twice as wide as the tree's roots. Then place the tree in the hole and fill it back in with soil. Finally, press the soil down and water the tree well.",
  },
];

const notesCriteria = ["w4-topic-sentence", "w4-supports-point", "w4-answers-prompt"];
const detailCriteria = ["w4-topic-sentence", "w4-gives-detail", "w4-answers-prompt"];
const fullCriteria = ["w4-topic-sentence", "w4-supports-point", "w4-gives-detail", "w4-concludes"];
const reasonsCriteria = ["w4-states-opinion", "w4-gives-reasons", "w4-answers-prompt"];
const opinionCriteria = ["w4-states-opinion", "w4-gives-reasons", "w4-supports-point", "w4-concludes"];
const stepsCriteria = ["w4-topic-sentence", "w4-in-order", "w4-uses-transitions", "w4-answers-prompt"];

const checkedParagraph = (checkEn: string, checkZh: string) => (model: string) =>
  t(`One good paragraph:\n\n> ${model}\n\n**Check.** ${checkEn}`, `一个好的段落：\n\n> ${model}\n\n**检验。**${checkZh}`);

/**
 * judgedParagraphTopics are the paragraphs a learner writes, judged by a model
 * against yes-or-no criteria. A learner for whom no route qualifies does not get them.
 */
export const judgedParagraphTopics: readonly TopicDef[] = [
  {
    id: "writing-a-paragraph",
    title: t("Writing a Paragraph", "写一个段落"),
    summary: t(
      "Write paragraphs of your own: a topic sentence, details that support it, and a closing sentence.",
      "自己动笔写段落：主题句、支持它的细节和结尾句。",
    ),
    intro: t(
      "A strong paragraph has three working parts: a topic sentence that announces the point, concrete details that show it, and a closing sentence that wraps it up in fresh words. Putting all three together turns scattered notes into clear writing.",
      "一个好段落由三部分协同完成：点明要点的主题句、支撑观点的具体细节，以及换种说法收束的结尾句。把这三部分组合起来，零散的笔记就成了清楚流畅的段落。",
    ),
    prerequisites: ["removing-off-topic-sentences", "choosing-transitions"],
    encompasses: [
      { topic: "identifying-topic-sentences", weight: 0.5 },
      { topic: "removing-off-topic-sentences", weight: 0.3 },
    ],
    xp: 20,
    criteria: [...new Set([...notesCriteria, ...detailCriteria, ...fullCriteria])].map(criterion),
    knowledgePoints: [
      point(
        "from-notes",
        t("From Notes to a Paragraph", "把笔记写成段落"),
        t(
          "Notes list facts; a paragraph makes a point with them. Before you write, ask what the notes add up to, and say that in your first sentence: that is the **topic sentence**. Then turn each note into a full sentence that supports it.\n\nNotes: *rain all week; the river rose; the bridge closed*. Topic sentence: *The storm caused trouble across town.* Each note then becomes a sentence that shows the trouble.\n\n> **Watch out.** Do not just copy the notes with periods—write an opening topic sentence that ties all the notes together first.",
          "笔记罗列事实；段落用事实来说明一个观点。动笔之前先想一想：这些笔记合起来说明了什么？把它写成第一句，这就是**主题句**（topic sentence）。然后把每条笔记写成支持它的完整句子。\n\n笔记：*rain all week; the river rose; the bridge closed*。主题句：*The storm caused trouble across town.* 接着每条笔记都写成一个说明这些麻烦的句子。\n\n> **注意。**不要只是给笔记加上句号——先写一句能把所有笔记串起来的主题句。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English. Open with a topic sentence, then use every note to support it.",
            "用英语写一个段落。以主题句开头，再用每一条笔记来支持它。",
          ),
          fromNotesBank,
          notesCriteria,
          { minWords: 25, maxChars: 1200 },
          checkedParagraph(
            "Check off every note against your paragraph: your first sentence should state the main point, and every note should appear as a complete supporting sentence.",
            "对照笔记逐条核对你的段落：第一句应点明中心，每条笔记都应写成支持它的完整句子。",
          ),
        ),
      ),
      point(
        "specific-details",
        t("Giving Specific Details", "给出具体细节"),
        t(
          "A point is believed when it is shown. General words such as *nice*, *fun* or *good* tell the reader little; a specific detail, example or fact shows them. *The park is fun* is general. *The park has a zip line that runs over the pond* is specific.\n\nAfter your topic sentence, give at least one detail the reader could picture or check.\n\n> **Watch out.** If your middle sentences only repeat *it is great* or *I like it a lot*, replace them with concrete names, numbers, actions, or sights.",
          "观点要靠展示才能让人信服。*nice*、*fun*、*good* 这样笼统的词告诉读者的很少；具体的细节、例子或事实才能展示观点。*The park is fun* 是笼统的说法，*The park has a zip line that runs over the pond* 才具体。\n\n在主题句之后，至少给出一个读者能想象出来或能核实的细节。\n\n> **注意。**如果中间的句子只是反复说 *it is great* 或 *I like it a lot*，把它们换成具体的名字、数字、动作或画面。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English. Open with a topic sentence and support it with specific details.",
            "用英语写一个段落。以主题句开头，用具体细节来支持它。",
          ),
          detailBank,
          detailCriteria,
          { minWords: 30, maxChars: 1200 },
          checkedParagraph(
            "Point to at least one concrete detail or example in your paragraph that a reader could actually picture or check.",
            "在你的段落里指出至少一个具体细节或例子，确认读者真的能想象出来或核实它。",
          ),
        ),
      ),
      point(
        "closing-sentence",
        t("Closing the Paragraph", "写好结尾句"),
        t(
          "A paragraph that stops after its last detail feels cut off. A **closing sentence** brings the reader back to the point: it sums it up, or says why it matters, in new words rather than repeating the topic sentence.\n\nTopic sentence: *Our town needs a new library.* Closing sentence: *A new library would give everyone in town a place to learn.*\n\n> **Watch out.** Do not copy your topic sentence word for word, and do not introduce a brand-new topic in the final line.",
          "一个段落在最后一个细节后戛然而止，会显得没有写完。**结尾句**（closing sentence）把读者带回要点：用新的说法总结要点或说明它为何重要，而不是重复主题句。\n\n主题句：*Our town needs a new library.* 结尾句：*A new library would give everyone in town a place to learn.*\n\n> **注意。**不要一字不差地照抄主题句，也不要在最后一句另起新话题。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English with a topic sentence, details that support it, and a closing sentence.",
            "用英语写一个段落，包括主题句、支持它的细节和结尾句。",
          ),
          fullBank,
          fullCriteria,
          { minWords: 35, maxChars: 1500 },
          checkedParagraph(
            "Compare your first and last sentences: the last sentence should echo your main idea in fresh words without adding a new topic.",
            "对照你的第一句和最后一句：最后一句应换种说法呼应主题，不再引入新话题。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-an-opinion-paragraph",
    title: t("Writing an Opinion Paragraph", "写观点段落"),
    summary: t(
      "State what you think in the first sentence, back it with reasons, and close by bringing the reader back to your opinion.",
      "在第一句说出你的看法，用理由支持它，结尾再把读者带回你的观点。",
    ),
    intro: t(
      "To convince a reader that every school should have a library, state your stand clearly in sentence one, give two distinct reasons, and finish by tying back to your opinion. Clear structure turns a personal view into a persuasive paragraph.",
      "想说服读者“每所学校都应该有图书馆”，第一句要亮明立场，接着给出两条各不相同的理由，最后收回到你的观点。清晰的结构能把个人想法变成有说服力的段落。",
    ),
    prerequisites: ["writing-a-paragraph"],
    encompasses: [{ topic: "writing-a-paragraph", weight: 0.4 }],
    xp: 20,
    criteria: [...new Set([...reasonsCriteria, ...opinionCriteria])].map(criterion),
    knowledgePoints: [
      point(
        "opinion-and-reasons",
        t("An Opinion and Its Reasons", "观点和理由"),
        t(
          "An **opinion** is what you think, and other people may think differently: *Dogs make better pets than cats.* State it plainly in your first sentence, so the reader knows where you stand.\n\nThen give **reasons**: why do you think so? Each reason should be different. *Dogs are fun* and *Dogs are enjoyable* are one reason said twice. *Dogs get you outside every day* and *Dogs can learn tricks* are two.\n\n> **Watch out.** Check that your two reasons are truly *different*—rewording the same reason twice counts as only one.",
          "**观点**（opinion）是你的看法，别人可能看法不同：*Dogs make better pets than cats.* 在第一句就明确说出来，让读者知道你的立场。\n\n然后给出**理由**（reason）：你为什么这样想？每条理由应当不同。*Dogs are fun* 和 *Dogs are enjoyable* 是同一条理由说了两遍；*Dogs get you outside every day* 和 *Dogs can learn tricks* 才是两条。\n\n> **注意。**核对你的两条理由是不是真的*不同*——把同一条理由换个词说两遍，只算一条。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English. State your opinion in the first sentence, then give at least two different reasons.",
            "用英语写一个段落。在第一句说出你的观点，再给出至少两条不同的理由。",
          ),
          opinionBank,
          reasonsCriteria,
          { minWords: 30, maxChars: 1200 },
          checkedParagraph(
            "Check that your first sentence states a clear side, and count at least two distinct reasons—not the same idea phrased twice.",
            "确认第一句明确亮出了立场，再数一数是不是有至少两条各不相同的理由，而不是同一条说两遍。",
          ),
        ),
      ),
      point(
        "closing-an-opinion",
        t("Closing an Opinion Paragraph", "观点段落的结尾"),
        t(
          "An opinion paragraph ends by bringing the reader back to the opinion, now that the reasons have been given. Use new words rather than copying the first sentence, and words such as *For these reasons* or *That is why* can lead into it.\n\nOpinion: *Every school should have a garden.* Closing: *For these reasons, a garden is worth the space it takes.*\n\nKeep every sentence on your opinion: a sentence about something else weakens the paragraph.\n\n> **Watch out.** Do not switch sides at the end or leave the paragraph without a closing sentence that returns to your opinion.",
          "观点段落在给出理由之后，结尾要把读者带回观点。用新的说法，而不是照抄第一句；可以用 *For these reasons* 或 *That is why* 这样的词引出结尾。\n\n观点：*Every school should have a garden.* 结尾：*For these reasons, a garden is worth the space it takes.*\n\n每个句子都要围绕你的观点：写别的事情的句子会削弱段落。\n\n> **注意。**结尾不要改变立场，也不要写完理由就戛然而止——用新说法收回到你的观点。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English that states your opinion, supports it with at least two reasons, and ends with a closing sentence.",
            "用英语写一个段落：说出你的观点，用至少两条理由支持它，并以结尾句收束。",
          ),
          opinionBank,
          opinionCriteria,
          { minWords: 35, maxChars: 1500 },
          checkedParagraph(
            "Read your opening opinion and your closing sentence together—both should take the same stand, with the closing summing it up in fresh words.",
            "把开头的观点句和结尾句放在一起读——两句立场一致，结尾换了新的说法收束全段。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-how-to-paragraph",
    title: t("Writing a How-To Paragraph", "写操作步骤段落"),
    summary: t(
      "Explain how to do something: name the task, give the steps in order, and connect them with transitions.",
      "说明怎样做一件事：点明任务，按顺序写出步骤，并用过渡词把它们连接起来。",
    ),
    intro: t(
      "Explaining how to make a sandwich or wash your hands only works when every step comes in the exact order someone must follow. Naming the task first and linking the steps with *first*, *next*, *then*, and *finally* keeps your reader on track.",
      "讲怎样做三明治或洗手，只有每一步都按实际先后顺序来写，读者才能照做成功。先点明任务，再用 *first*、*next*、*then*、*finally* 串联步骤，读起来就一目了然。",
    ),
    prerequisites: ["writing-a-paragraph"],
    encompasses: [
      { topic: "writing-a-paragraph", weight: 0.3 },
      { topic: "ordering-sentences-in-a-paragraph", weight: 0.3 },
      { topic: "choosing-transitions", weight: 0.2 },
    ],
    xp: 20,
    criteria: stepsCriteria.map(criterion),
    knowledgePoints: [
      point(
        "steps-in-order",
        t("Steps in Order", "按顺序写步骤"),
        t(
          "A how-to paragraph opens by naming the task: *Planting a seed takes only a few minutes.* Then it gives the steps in the order the reader must do them. A step out of order can spoil the task: you cannot water a seed you have not planted yet.\n\n**Transitions** show the reader where each step begins: *first*, *next*, *then*, *after that*, *finally*.\n\n> **Watch out.** Imagine someone following your instructions literally—do not skip a needed step or put a step before what it requires.",
          "操作步骤段落开头先点明任务：*Planting a seed takes only a few minutes.* 然后按读者要做的顺序写出步骤。步骤顺序错了，事情就可能做不成：种子还没种下，就没法浇水。\n\n**过渡词**（transition）告诉读者每一步从哪里开始：*first*、*next*、*then*、*after that*、*finally*。\n\n> **注意。**想象有人一字不差地照着你的步骤做——不要漏掉关键一步，也不要把后面的步骤写到前面。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English. Name the task in the first sentence, then give the steps in order with transition words.",
            "用英语写一个段落。在第一句点明任务，再用过渡词按顺序写出步骤。",
          ),
          stepsBank,
          stepsCriteria,
          { minWords: 35, maxChars: 1500 },
          checkedParagraph(
            "Walk through your paragraph as if doing the task for the first time: does sentence one name the task, are the steps in true order, and do transitions (*first, next, then, finally*) mark them?",
            "假装自己是第一次做这件事，顺着段落走一遍：第一句点明任务了吗？步骤顺序对吗？用上 *first、next、then、finally* 这样的过渡词了吗？",
          ),
        ),
      ),
    ],
  },
];
