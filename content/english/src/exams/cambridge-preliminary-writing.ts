// Cambridge B1 Preliminary Writing, judged by a model: Part 1, an email of about 100 words that answers an email and
// the four notes written on it, and Part 2, an article or a story of about 100 words. The test lets the candidate
// choose between the article and the story; here each task is one or the other. Every task and model answer is
// written for this course in the words of B1.

import { type TopicDef, t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { judgedExamTopic } from "./kit.ts";

/** email builds a Part 1 task from the writer, their email and the four notes on it. */
function email(from: string, text: string, notes: readonly [string, string, string, string], model: string): WritingItem {
  const quoted = text
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
  return {
    task: `Read this email from your English-speaking friend ${from} and the notes you have made.\n\n${quoted}\n\n**Your notes:**\n\n- ${notes.join("\n- ")}\n\nWrite your email to ${from}, using all the notes. Write about 100 words.`,
    model,
  };
}

/** article builds a Part 2 article task from where it appears and the questions it answers. */
function article(where: string, questions: string, model: string): WritingItem {
  return {
    task: `You see this announcement ${where}.\n\n${questions}\n\nWrite your article in about 100 words.`,
    model,
  };
}

/** story builds a Part 2 story task from its first sentence. */
function story(opening: string, model: string): WritingItem {
  return {
    task: `Your English teacher has asked you to write a story. Your story must begin with this sentence:\n\n*${opening}*\n\nWrite your story in about 100 words.`,
    model,
  };
}

const emails: readonly WritingItem[] = [
  email(
    "Sam",
    "Hi! I'm so happy you're coming to stay with us next month. (Me too!)\nWould you like to go to the beach or visit the city while you're here? (Tell Sam)\nWhat kind of food do you like? (Explain)\nWhat should I tell my parents about your arrival? (Give details)",
    ["Me too!", "Tell Sam", "Explain", "Give details"],
    "Hi Sam,\n\nThanks for your email. I'm really excited too, and I can't wait to meet your family!\n\nI'd love to visit the city, because I've seen photos of the old castle and the market and they look amazing. We can go to the beach another time.\n\nI eat almost everything, but my favorite food is fish. I don't really like very spicy food, though.\n\nPlease tell your parents that my train arrives at half past four on Friday the 12th. My mom will call them the day before to check everything.\n\nSee you soon,\nLin",
  ),
  email(
    "Alex",
    "Our school is starting a new club and I'm helping to choose what kind. (Great!)\nWhat club would you join? (Suggest)\nHow often should it meet? (Say)\nCould you help me make some posters? (Yes, because…)",
    ["Great!", "Suggest", "Say", "Yes, because…"],
    "Hi Alex,\n\nThat's great news! It's nice that the students can choose.\n\nI think a photography club would be really popular. Lots of people take photos on their phones, but nobody teaches us how to take good ones.\n\nOnce a week is enough, maybe on Wednesday after school, because most people are free then and it isn't too much.\n\nOf course I'll help with the posters, because I love drawing and I've got lots of colored pens at home. Shall we do them together at the library on Saturday?\n\nBest wishes,\nMei",
  ),
  email(
    "Jordan",
    "I've just heard you won the school writing competition! (Thanks!)\nWhat was your story about? (Tell Jordan)\nHow did you feel when you heard? (Explain)\nShall we celebrate this weekend? (Suggest…)",
    ["Thanks!", "Tell Jordan", "Explain", "Suggest…"],
    "Hi Jordan,\n\nThanks for your message! I still can't believe it.\n\nMy story was about a girl who finds an old map in her grandfather's garden and follows it across the village. In the end, the treasure is a box of letters from his childhood.\n\nWhen my teacher told me, I was so surprised that I didn't say anything for a few seconds. Then I called my parents straight away, and they were really proud.\n\nLet's celebrate on Saturday! We could go bowling and then have pizza at the new place near the station.\n\nSee you,\nTao",
  ),
  email(
    "Chris",
    "I'm going to start running to get fitter. (Good idea!)\nDo you do any sport? (Yes, tell Chris)\nWhat advice can you give me? (Give advice)\nWould you like to run with me sometimes? (Say when)",
    ["Good idea!", "Yes, tell Chris", "Give advice", "Say when"],
    "Hi Chris,\n\nThat's a really good idea! Running is cheap and you can do it anywhere.\n\nI play basketball twice a week for my school team, and I go swimming on Sundays with my sister.\n\nMy advice is to start slowly. Run for ten minutes the first time and add a few minutes every week. Also, buy some good shoes, because your feet will thank you!\n\nI'd love to run with you. How about Tuesday and Thursday mornings before school? We could meet at the park gate at seven.\n\nBye for now,\nRui",
  ),
  email(
    "Taylor",
    "My family is moving to a new town next month. (Oh no!)\nI'm worried about making new friends. (Give advice)\nWill you visit me? (Yes, say when)\nWhat should we do on your visit? (Suggest)",
    ["Oh no!", "Give advice", "Yes, say when", "Suggest"],
    "Hi Taylor,\n\nOh no, I'm sad that you're moving! I'll really miss you at school.\n\nDon't worry too much about friends. Join a club or a sports team as soon as you can, because it's the easiest way to meet people with the same interests. Just be yourself and smile!\n\nOf course I'll visit you. My parents said I can come for a weekend in the summer holidays, maybe in July.\n\nWhen I come, you could show me around your new town. We could find the best café and go for a bike ride.\n\nTake care,\nYan",
  ),
  email(
    "Robin",
    "I'm planning a surprise party for my mom's 40th birthday. (Lovely!)\nWhat present should I buy her? (Suggest)\nCan you help on the day? (Yes, say how)\nWhat food should we have? (Tell Robin)",
    ["Lovely!", "Suggest", "Yes, say how", "Tell Robin"],
    "Hi Robin,\n\nWhat a lovely idea! Your mom will be so happy.\n\nShe loves her garden, so why don't you buy her a nice plant or some tools? Or you could make a photo book of the family. That would be very special.\n\nI'd be happy to help on the day. I could come early and put up the decorations, and I can keep her busy outside while everyone arrives.\n\nFor the food, I think a buffet is best: sandwiches, salads and lots of fruit. And of course a big chocolate cake!\n\nLove,\nJia",
  ),
  email(
    "Jamie",
    "We're doing a project about different countries at school. (Interesting!)\nWhat's the most famous festival in your country? (Describe)\nWhat do people eat then? (Tell Jamie)\nCan you send me some photos? (Yes, say when)",
    ["Interesting!", "Describe", "Tell Jamie", "Yes, say when"],
    "Hi Jamie,\n\nThat sounds like an interesting project!\n\nThe most famous festival in China is the Spring Festival, which is our New Year. It usually comes in January or February. Families get together, and there are fireworks and red decorations everywhere.\n\nOn New Year's Eve we eat a big dinner. In the north, people make dumplings together, and in many places there is always fish, because the word sounds like the word for \"more\".\n\nI'll send you some photos of my family's dinner this weekend, when I'm at my grandparents' house.\n\nBest wishes,\nHao",
  ),
  email(
    "Pat",
    "I've got a new puppy! (Wow!)\nWhat name should I give him? (Suggest)\nHave you ever had a pet? (Tell Pat)\nDo you want to meet him? (Yes, say when)",
    ["Wow!", "Suggest", "Tell Pat", "Yes, say when"],
    "Hi Pat,\n\nWow, a puppy! You're so lucky. I've always wanted a dog.\n\nYou said he's brown and white, so what about Cookie? Or Max is a good name, because it's short and easy for him to learn.\n\nI've never had a dog, but I had two goldfish when I was younger. They weren't very exciting, but I liked watching them swim around.\n\nI'd love to meet him! Could I come to your house on Sunday afternoon? We could take him for a walk in the park, if he's old enough.\n\nSee you,\nNing",
  ),
  email(
    "Lee",
    "My cousin and I want to go camping this summer. Would you like to come? (Yes!)\nWhere should we go? (Suggest)\nWhat should we take? (Tell Lee)\nWhen are you free? (Say)",
    ["Yes!", "Suggest", "Tell Lee", "Say"],
    "Hi Lee,\n\nYes, I'd love to come! I've only been camping once, but it was great fun.\n\nWhat about the campsite by the lake near Green Hill? It has showers and a small shop, and we can go swimming and fishing there.\n\nWe should take warm clothes, because it gets cold at night, and a good flashlight. Don't forget something for insects too. I can bring my family's big tent and a camping stove.\n\nI'm free for the whole of August, apart from the first weekend, when we're visiting my grandparents.\n\nSpeak soon,\nKai",
  ),
  email(
    "Morgan",
    "I'm going to visit your city for three days next spring. (Great!)\nWhere should I stay? (Suggest)\nWhat's the best thing to see? (Tell Morgan)\nCan we meet? (Yes, say where)",
    ["Great!", "Suggest", "Tell Morgan", "Yes, say where"],
    "Hi Morgan,\n\nThat's great! Spring is the best time to come, because it's warm but not too hot.\n\nI think you should stay near the old town. There are lots of small hotels there, and you can walk to most places.\n\nThe best thing to see is the river at night. You can take a boat trip, and all the bridges and buildings are lit up. It's really beautiful.\n\nOf course we can meet! Let's have lunch at the noodle restaurant by the main square. It's easy to find, and the food is the best in town.\n\nSee you in spring,\nWen",
  ),
  email(
    "Sky",
    "I'm thinking of learning a musical instrument. (Good idea!)\nWhich instrument do you think I should learn? (Suggest)\nHow did you learn to play the piano? (Explain)\nCan we play together one day? (Yes, because…)",
    ["Good idea!", "Suggest", "Explain", "Yes, because…"],
    "Hi Sky,\n\nThat's a really good idea! Playing music is one of my favorite things.\n\nI think you should try the guitar. It's not too expensive, you can carry it anywhere, and you can play lots of songs with just a few chords.\n\nI started piano lessons when I was seven. I had a teacher once a week, and my mom made me practice for twenty minutes every day. I didn't always enjoy it then, but now I'm glad she did!\n\nYes, let's play together, because music is much more fun with friends. We could even start a band!\n\nBest wishes,\nQing",
  ),
  email(
    "Dana",
    "There's a big talent show at my school and I want to enter. (Do it!)\nWhat do you think I should do in the show? (Suggest)\nI'm nervous about it. (Give advice)\nCan you come and watch? (Say)",
    ["Do it!", "Suggest", "Give advice", "Say"],
    "Hi Dana,\n\nYou should definitely do it! You're so talented.\n\nI think you should sing. Your voice is lovely, and everyone enjoyed it when you sang at your birthday party. Choose a song you really like, because then it will be easier.\n\nIt's normal to feel nervous. Practice a lot in front of your family, and on the day, take a few deep breaths before you go on stage. Try to look at a friendly face in the audience.\n\nI'm afraid I can't come, because I've got a basketball match that evening. Please ask someone to film it for me!\n\nGood luck,\nBo",
  ),
  email(
    "Ash",
    "My grandparents are coming to stay and I need to give them my bedroom. (Kind!)\nWhere do you think I should sleep? (Suggest)\nWhat can I do with them while they're here? (Give ideas)\nCan you come over one evening? (Yes, say when)",
    ["Kind!", "Suggest", "Give ideas", "Yes, say when"],
    "Hi Ash,\n\nThat's really kind of you! Your grandparents are lucky.\n\nWhy don't you sleep on the sofa in the living room? Or you could put a mattress in your brother's room for a few nights. It might even be fun.\n\nYou could take them to the new park by the river, because there are lots of benches and a nice café. Old photo albums are good too: grandparents love telling stories about the past.\n\nI'd love to come over. Is Thursday evening OK? I could bring a board game for everyone to play.\n\nSee you,\nLan",
  ),
  email(
    "Casey",
    "I want to raise some money for the animal shelter in our town. (Brilliant!)\nHow could I do it? (Suggest)\nWould you help me? (Yes, say how)\nWhen should we start? (Say)",
    ["Brilliant!", "Suggest", "Yes, say how", "Say"],
    "Hi Casey,\n\nWhat a brilliant idea! The shelter does important work and always needs money.\n\nYou could have a cake sale at school, or organize a sponsored walk. People pay a little for every kilometer you walk, so you can raise quite a lot.\n\nOf course I'll help. I'm good at baking, so I could make cookies for the sale, and I can design the posters on my computer.\n\nLet's start soon, maybe next week, because we need time to ask the head teacher and tell everyone about it.\n\nTalk soon,\nXin",
  ),
  email(
    "Jesse",
    "I'm going to a new school next term and I need some advice. (OK)\nWhat should I do on the first day? (Give advice)\nHow did you feel when you changed schools? (Explain)\nShall we meet before term starts? (Yes, suggest…)",
    ["OK", "Give advice", "Explain", "Yes, suggest…"],
    "Hi Jesse,\n\nOf course I'll give you some advice!\n\nOn the first day, arrive early so you can find your classroom without hurrying. Say hello to the people next to you and ask them questions, because most people like talking about themselves.\n\nWhen I changed schools, I was quite scared at first. I didn't know anyone, and the building seemed huge. But after about two weeks, I had a group of friends and I felt at home.\n\nLet's meet before term starts! How about the café near the library next Saturday morning?\n\nGood luck,\nYi",
  ),
  email(
    "Rory",
    "I've just finished reading a great book and I want to tell you about it. (Please do!)\nHave you read anything good lately? (Tell Rory)\nDo you prefer books or films? (Explain why)\nShall we start a book club? (Yes, say how)",
    ["Please do!", "Tell Rory", "Explain why", "Yes, say how"],
    "Hi Rory,\n\nPlease tell me about it! I'm always looking for something new to read.\n\nI've just read a story about a boy who sails around the world with his father. It was full of storms and adventures, and I couldn't stop reading it.\n\nI prefer books, because I can imagine the people and places myself. Films are good too, but they finish too quickly.\n\nA book club is a great idea! We could ask four or five friends, choose one book each month and meet at someone's house to talk about it.\n\nHappy reading,\nYu",
  ),
  email(
    "Avery",
    "Our class is going on a trip next month, and we can choose where. (Lucky!)\nWhere do you think we should go? (Suggest)\nHow should we travel? (Say)\nWhat did you do on your last school trip? (Tell Avery)",
    ["Lucky!", "Suggest", "Say", "Tell Avery"],
    "Hi Avery,\n\nYou're so lucky! We never get to choose our trips.\n\nI think you should go to the science museum in the city. It has lots of things you can touch and try, and there's a space show that everyone loves.\n\nThe train is the best way to travel, because it's fast and you can talk to your friends on the way. A bus can get stuck in traffic.\n\nOn our last trip we went to a farm. We fed the animals and learned how cheese is made. The best part was holding a baby goat!\n\nBest wishes,\nZhen",
  ),
  email(
    "Quinn",
    "I'm trying to use my phone less. (Good for you!)\nHow much time do you spend on your phone? (Tell Quinn)\nWhat can I do instead? (Suggest)\nShall we try a phone-free weekend together? (Yes, because…)",
    ["Good for you!", "Tell Quinn", "Suggest", "Yes, because…"],
    "Hi Quinn,\n\nGood for you! I think lots of us should do the same.\n\nTo be honest, I spend about two hours a day on my phone, mostly watching videos and sending messages. It's too much, especially in the evenings.\n\nInstead, you could read, go for a walk, or learn something new like cooking or drawing. Leaving your phone in another room really helps.\n\nYes, let's try a phone-free weekend together, because it will be easier if we do it at the same time. We can meet up and do something outside instead.\n\nSee you soon,\nHui",
  ),
  email(
    "Blake",
    "I'm visiting your country in the winter! (Fantastic!)\nWhat clothes should I bring? (Tell Blake)\nWhat's the weather like then? (Explain)\nWhat can we do together? (Suggest)",
    ["Fantastic!", "Tell Blake", "Explain", "Suggest"],
    "Hi Blake,\n\nThat's fantastic news! I'm so happy you're coming.\n\nYou should bring a warm coat, a hat and gloves, and some boots that don't let water in. Bring a few sweaters too, because you can take them off inside.\n\nIn my city, the winter is very cold and dry. It's often below zero, and sometimes it snows, but the sky is usually blue and sunny.\n\nWe could go ice skating on the lake in the park, which is really fun. We could also visit the ice festival, where people make amazing buildings out of ice.\n\nSee you soon,\nDong",
  ),
  email(
    "Eden",
    "I want to cook a special dinner for my family. (Nice!)\nWhat should I make? (Suggest)\nIs it easy to make? (Explain)\nDo you like cooking? (Tell Eden)",
    ["Nice!", "Suggest", "Explain", "Tell Eden"],
    "Hi Eden,\n\nWhat a nice thing to do for your family!\n\nWhy don't you make a stir-fry with chicken and vegetables? It's healthy and colorful, and you can serve it with rice or noodles.\n\nIt's quite easy. You just need to cut everything into small pieces before you start, and then it only takes about ten minutes to cook. The most important thing is to keep the pan very hot.\n\nI love cooking! I usually make breakfast for my family on Sundays, and my pancakes are famous in our house.\n\nEnjoy your dinner,\nRong",
  ),
];

const part2: readonly WritingItem[] = [
  article(
    "on an English-language website for young people",
    "**Articles wanted: My favorite place**\n\nWhere is your favorite place? What do you do there? Why is it special to you?\n\nThe best articles will be published on our website.",
    "My Favorite Place\n\nMy favorite place is a small hill behind my grandparents' village. From the top, you can see the fields, the river and, on a clear day, the mountains far away.\n\nWhen I visit my grandparents, I walk up the hill every evening with my grandfather. We sit on an old stone and watch the sun go down. Sometimes we talk about his life, and sometimes we just listen to the birds.\n\nIt's special to me because it's so quiet. In the city there is always noise, but on the hill I can think clearly. It's where I feel most like myself.",
  ),
  article(
    "in an English-language magazine for teenagers",
    "**Articles wanted: Sport and me**\n\nWhat sport do you enjoy doing or watching? Why do you like it? Should everyone do sport?\n\nWrite an article answering these questions.",
    "Why I Love Table Tennis\n\nMany people think table tennis is just a game for the garden, but it's one of the fastest sports in the world. I've played it since I was eight, and I train three times a week.\n\nI love it because you need to think quickly. The ball moves so fast that you have to read your opponent's body before they hit it. It's also a sport you can play with anyone, young or old.\n\nI think everyone should do some sport, but it doesn't have to be competitive. A walk, a dance class or a swim all keep your body and mind healthy.",
  ),
  article(
    "on your school's English website",
    "**Articles wanted: Technology in our lives**\n\nWhich piece of technology could you not live without? Why? Is there any technology you think we use too much?\n\nWe will put the best articles on our website.",
    "My Laptop and Me\n\nThe piece of technology I couldn't live without is my laptop. I use it for my homework, to video call my cousins abroad and to make music, which is my hobby.\n\nWithout it, I'd have to go to the library for everything, and I'd lose touch with my family in other countries. It has also taught me so much: I learned to edit videos by watching free lessons online.\n\nHowever, I think we use our phones too much. At dinner, my family used to look at screens instead of talking. Now we have a rule: no phones at the table, and our meals are much happier.",
  ),
  article(
    "in an English-language magazine",
    "**Articles wanted: A person I admire**\n\nWho is a person you admire? It can be someone famous or someone you know. Why do you admire them?\n\nWrite an article telling us about this person.",
    "My Aunt, the Nurse\n\nThe person I admire most is my aunt, who is a nurse in a children's hospital. She works long hours, often at night, but she never complains.\n\nI admire her because she is so patient. When I visited her hospital, I saw her calm a frightened little boy by telling him a funny story. Ten minutes later, he was laughing.\n\nShe also never stops learning. Last year, at the age of forty-five, she finished a course to become a specialist nurse.\n\nShe has taught me that kindness and hard work are more important than money or fame.",
  ),
  article(
    "on an English-language website",
    "**Articles wanted: A perfect weekend**\n\nWhat would your perfect weekend be like? Where would you go, and who would you be with? What would you do?\n\nWrite an article answering these questions.",
    "My Perfect Weekend\n\nMy perfect weekend would start on Friday evening with pizza and a film with my family. Nobody would have any homework, and nobody would need to get up early on Saturday.\n\nOn Saturday, I'd go to the seaside with my two best friends. We'd swim, play volleyball on the beach and eat ice cream as the sun went down.\n\nOn Sunday, I'd sleep late and then spend the afternoon reading in the garden while my dad cooked his famous noodles.\n\nIt doesn't sound very exciting, but for me, the perfect weekend is simple: good friends, good food and lots of time.",
  ),
  article(
    "in an English-language magazine for young people",
    "**Articles wanted: Learning languages**\n\nWhy do you think people learn other languages? What is the best way to learn one? Is it difficult?\n\nWrite an article answering these questions.",
    "Learning Languages\n\nPeople learn languages for many reasons: for work, for travel or to make friends in other countries. I'm learning English because I want to study abroad one day.\n\nIn my opinion, the best way to learn is to use the language every day, even for ten minutes. I watch cartoons in English, and I write my shopping list in English too. Talking to people helps most, because you learn real language and you lose your fear.\n\nIs it difficult? Sometimes. Grammar can be confusing, and remembering new words takes time. But every small success, like understanding a song, makes it worth it.",
  ),
  article(
    "on an English-language website about the environment",
    "**Articles wanted: Helping our planet**\n\nWhat do you do to help the environment? What more could young people do? Is it too late to make a difference?\n\nThe best articles will appear on our website.",
    "Small Steps for Our Planet\n\nI try to help the environment in small ways. I walk or cycle to school, I always carry a water bottle, and I turn off lights when I leave a room.\n\nYoung people could do even more. We could start recycling groups at school, plant trees in our neighborhoods and tell our families about saving energy. We have more power than we think, especially when we work together.\n\nSome people say it's too late, but I don't agree. Every tree we plant and every plastic bag we don't use makes a difference. If millions of people take small steps, the result is huge.",
  ),
  article(
    "in your school's English magazine",
    "**Articles wanted: The best day of my life**\n\nWhat was the best day of your life? What happened? Why was it so special?\n\nWrite an article telling us about it.",
    "The Best Day of My Life\n\nThe best day of my life was the day my baby sister was born. I was nine, and I'd waited for months.\n\nIt was a rainy morning, and my grandmother woke me up very early to say that my mom was in hospital. We went together in a taxi. When I finally held my sister, she opened her eyes and looked straight at me. I felt like the most important person in the world.\n\nIt was special because my life changed that day. I wasn't just a son any more; I was a big brother, and I still am.",
  ),
  article(
    "on an English-language website for students",
    "**Articles wanted: Food in my country**\n\nWhat is a typical dish in your country? How is it made? When do people eat it?\n\nWrite an article telling us about it.",
    "Hot Pot: A Meal to Share\n\nOne of the most popular dishes in my country is hot pot. A pot of soup sits in the middle of the table and boils on a small cooker.\n\nEveryone cooks their own food in the soup: thin slices of meat, vegetables, tofu and noodles. Then you dip it in a sauce that you mix yourself. The soup can be spicy or mild, and many restaurants serve both in one pot.\n\nPeople eat hot pot all year, but it's most popular in winter, when it's cold outside. It's perfect for family dinners and parties, because the meal is long and everyone talks while they cook.",
  ),
  article(
    "in an English-language magazine for teenagers",
    "**Articles wanted: Hobbies**\n\nWhat is your favorite hobby? How did you start it? Would you recommend it to other people?\n\nWrite an article answering these questions.",
    "My Hobby: Drawing Comics\n\nMy favorite hobby is drawing comics. I make up stories about a cat who solves mysteries, and I share them with my friends every week.\n\nI started when I was ten. I was ill at home for a week and very bored, so my dad gave me a notebook and some pens. By the end of the week, I had drawn my first ten pages.\n\nI'd definitely recommend it. You don't need to be a great artist; stick people can tell a good story too! It's cheap, you can do it anywhere, and it helps you relax after a long day at school.",
  ),
  story(
    "When Maya opened the door, she couldn't believe what she saw.",
    'When Maya opened the door, she couldn\'t believe what she saw. Her living room was full of balloons, and all her friends were standing there, shouting "Surprise!"\n\nIt was her birthday, but she had thought everyone had forgotten. All day at school, nobody had said a word, and she had come home feeling quite sad.\n\nHer best friend Ella ran over and hugged her. "We planned it for weeks," she laughed. "It was so hard to keep the secret!"\n\nThey ate cake, played games and danced until late. It was the best birthday Maya had ever had.',
  ),
  story(
    "It was the last day of the holidays, and Leo was bored.",
    "It was the last day of the holidays, and Leo was bored. His friends were all away, and there was nothing on TV.\n\nHe decided to clean his room. Under his bed, he found an old box that he didn't remember. Inside there were some photos and a letter from his grandfather, who had died when Leo was very small.\n\nIn the letter, his grandfather wrote about a tree he had planted in the park on the day Leo was born. Leo ran to the park and, after a long search, he found it: a tall, strong tree with a small sign that had his name on it.",
  ),
  story(
    "As soon as the bus left, Sara realized she had made a mistake.",
    'As soon as the bus left, Sara realized she had made a mistake. Her bag, with her phone and her money inside, was still on the seat.\n\nShe started to run after the bus, but it was too fast. She stopped, out of breath, and didn\'t know what to do.\n\nThen an old man came out of a shop. "Are you all right?" he asked. When she explained, he called the bus company on his phone.\n\nTwenty minutes later, the bus came back on its next trip. The driver smiled and handed her the bag. Nothing was missing, and Sara thanked them both again and again.',
  ),
  story(
    "Tom looked at the sky and knew the storm was coming.",
    'Tom looked at the sky and knew the storm was coming. He was halfway up the mountain with his older sister, Kate, and the clouds were getting darker.\n\n"We need to go back now," said Kate. They turned around and walked as fast as they could. Soon the rain started, and the path became slippery.\n\nThen they saw a small wooden hut by the path. They ran inside just as the thunder began. For an hour, they sat there, eating chocolate and telling jokes while the storm passed.\n\nWhen the sun came out again, they walked home safely. It was an adventure they would never forget.',
  ),
  story(
    "The phone rang in the middle of the night.",
    'The phone rang in the middle of the night. Anna woke up and looked at the clock: it was three in the morning.\n\nIt was her uncle, calling from Canada. He had forgotten about the time difference! He sounded very excited. "I\'m sorry," he said, "but I couldn\'t wait. I\'m getting married, and I want you all to come to the wedding!"\n\nAnna woke up her parents, and soon the whole family was sitting in the kitchen, drinking hot chocolate and talking about the trip.\n\nNobody went back to sleep that night, but nobody minded at all.',
  ),
  story(
    "Ben had practiced for months, and now the big day had arrived.",
    "Ben had practiced for months, and now the big day had arrived. It was the final of the school piano competition, and the hall was full.\n\nWhen he sat down at the piano, his hands were shaking. For a moment, he couldn't remember how the music started. Then he saw his grandmother in the front row. She smiled and nodded.\n\nBen took a deep breath and began to play. Soon he forgot the audience and just enjoyed the music.\n\nHe didn't win first prize; he came second. But when everyone stood up and clapped, he felt like a winner anyway.",
  ),
  story(
    "Nobody knew where the little dog had come from.",
    "Nobody knew where the little dog had come from. One morning, it was just sitting outside the school gate, looking hungry and cold.\n\nLucy, who was in my class, gave it half of her sandwich. After that, the dog followed her everywhere. The teachers tried to send it away, but it always came back.\n\nIn the end, our head teacher called the animal shelter. They found a chip in its neck with its owner's details. It had run away from a farm twenty kilometers away!\n\nThe farmer came to collect it the next day, and he gave Lucy a big box of chocolates to say thank you.",
  ),
  story(
    "I knew it was going to be a strange day when I missed the bus.",
    "I knew it was going to be a strange day when I missed the bus. I had to walk to school, and on the way, it started to rain.\n\nWhen I arrived, wet and late, the school was completely empty. There were no students, no teachers, nobody. I was confused until I checked my phone: it was a holiday, and I had forgotten!\n\nI started walking home, feeling silly. Then I met my friend Jack outside the bakery. He laughed when I told him, and he bought me a hot chocolate.\n\nIn the end, my strange day turned into a really nice one.",
  ),
  story(
    "The old house at the end of the street had been empty for years.",
    'The old house at the end of the street had been empty for years. All the children in the neighborhood said it was full of ghosts.\n\nOne day, my friend Sam and I saw a light in one of the windows. We were scared but curious, so we walked slowly up to the door and knocked.\n\nA young woman opened it, covered in paint. "Hello!" she said. "I\'ve just bought this house, and I\'m making it into an art studio."\n\nShe showed us around, and she even let us paint a wall. Now, every Saturday, we go there for art lessons. There are no ghosts, only lots of color.',
  ),
  story(
    "Lily picked up the envelope and saw her name on it.",
    'Lily picked up the envelope and saw her name on it. It was from the city zoo, where she had applied for a summer job.\n\nHer hands were shaking as she opened it. She had wanted to work with animals since she was little, and this was her first real chance.\n\nShe read the first line and screamed. Her mom ran in from the kitchen, thinking something terrible had happened. "I got it!" Lily shouted. "I\'m going to help look after the penguins!"\n\nThat summer was the best of her life, and it was the start of her dream to become a vet.',
  ),
];

/** petEmail is Part 1 of B1 Preliminary Writing: an email of about 100 words that answers an email and four notes. */
export const petEmail: TopicDef = judgedExamTopic({
  id: "pet-writing-email",
  title: t("An Email with Notes", "根据批注回复邮件"),
  summary: t(
    "Write an email of about 100 words in reply to a friend's email, answering the four notes written on it, as in Part 1 of B1 Preliminary Writing.",
    "按照 B1 Preliminary 写作第 1 部分的形式，回复朋友的一封邮件，写到邮件上的四条批注，约 100 词。",
  ),
  intro: t(
    "A friend writes to say they are moving to a new town, and beside their email you have made four notes: *Oh no!*, *Give advice*, *Yes, say when*, *Suggest*. Part 1 of B1 Preliminary asks for a reply of about 100 words that answers every note, in paragraphs and in a friendly tone.",
    "朋友来信说要搬到别的城市，你在信旁写了四条批注：*Oh no!*、*Give advice*、*Yes, say when*、*Suggest*。B1 Preliminary 第 1 部分要求写一封约 100 词的回信，分段、语气友好，并回应每一条批注。",
  ),
  prerequisites: ["key-writing-message", "writing-an-informal-email"],
  encompasses: [
    { topic: "key-writing-message", weight: 0.3 },
    { topic: "writing-an-informal-email", weight: 0.3 },
  ],
  criteria: ["pet-email-notes", "pet-organized"],
  point: {
    id: "pet-writing-email",
    title: t("An email with notes", "根据批注回复邮件"),
    explanation: t(
      "Read the email and the four notes, and plan a short paragraph for each note, in the same order. A note such as *Great!* asks you to react, *Suggest* asks for an idea with *Why don't you ...?* or *You could ...*, *Explain* asks for a reason with *because*, and *Yes, say when* asks you to agree and give a day or time. Begin with *Hi Sam,* and a sentence that thanks them or reacts, and end with *See you soon,* or *Best wishes,* and your name. Add a detail or a reason to each answer, so that the email reaches about 100 words.\n\n> **Watch out.** Each note is one point the examiner checks: a reply that forgets one, or answers *Say when* without a day or time, has not done the task, however good its English.",
      "先读邮件和四条批注，按顺序为每条批注安排一小段。*Great!* 这类批注要你表达反应；*Suggest* 要你提出建议，用 *Why don't you ...?* 或 *You could ...*；*Explain* 要你用 *because* 说明原因；*Yes, say when* 要你答应并给出日期或时间。开头写 *Hi Sam,* 和一句感谢或回应的话，结尾写 *See you soon,* 或 *Best wishes,* 和你的名字。每个回答都加一个细节或理由，邮件就能写到约 100 词。\n\n> **注意。** 每条批注都是阅卷人要检查的一个要点：漏掉一条，或者回答 *Say when* 却没给出日期或时间，英语再好也没有完成任务。",
    ),
  },
  question: t("Write the email the task asks for.", "按要求写出这封邮件。"),
  bank: emails,
  limits: { minWords: 80, maxChars: 1100 },
  xp: 10,
  what: t("email", "邮件"),
  check: t(
    "Confirm you wrote about 100 words, answered all four notes in order with a detail for each, and began and ended the email as a friend would.",
    "核对是否写了约 100 词、按顺序回应了四条批注并各有细节，以及邮件开头和结尾是否像写给朋友的。",
  ),
});

/** petPart2 is Part 2 of B1 Preliminary Writing: an article that answers its questions, or a story from a given first sentence. */
export const petPart2: TopicDef = judgedExamTopic({
  id: "pet-writing-article-or-story",
  title: t("An Article or a Story", "文章或故事"),
  summary: t(
    "Write an article that answers the questions of an announcement, or a story that begins with a given sentence, in about 100 words, as in Part 2 of B1 Preliminary Writing.",
    "按照 B1 Preliminary 写作第 2 部分的形式，写一篇回答启事问题的文章，或者一个以给定句子开头的故事，约 100 词。",
  ),
  intro: t(
    "A magazine asks *What is your favorite hobby? How did you start it? Would you recommend it?*, or your teacher gives you the first line of a story: *The phone rang in the middle of the night.* Part 2 of B1 Preliminary offers both and asks for one, of about 100 words, written for its reader.",
    "杂志问 *What is your favorite hobby? How did you start it? Would you recommend it?*，或者老师给出故事的第一句：*The phone rang in the middle of the night.* B1 Preliminary 第 2 部分两者都给出，要求选写一篇，约 100 词，写给它的读者看。",
  ),
  prerequisites: ["writing-an-article", "writing-a-story"],
  encompasses: [
    { topic: "writing-an-article", weight: 0.3 },
    { topic: "writing-a-story", weight: 0.3 },
  ],
  criteria: ["pet-part2-task", "pet-organized"],
  point: {
    id: "pet-writing-article-or-story",
    title: t("An article or a story", "文章或故事"),
    explanation: t(
      "For an article, give it a title, answer every question in the announcement, usually one paragraph each, and talk to the reader: give examples, reasons and your opinion, and finish with a sentence that sums up. For a story, begin with the exact sentence you are given, keep the same person and place, and tell what happens next in the past tense: a problem or a surprise, what the people did and said, and an ending. Link the ideas with *because*, *however*, *then*, *suddenly* and *in the end*.\n\n> **Watch out.** A story must start with the given sentence word for word and follow on from it, and an article must answer all its questions: a good text on something else does not do the task.",
      "写文章时，加一个标题，回答启事里的每个问题，通常每个问题一段，并且对读者说话：举例子、讲理由、说观点，最后用一句话总结。写故事时，一字不差地用给定的句子开头，人物和地点保持一致，用过去时讲接下来发生的事：一个问题或意外，人物做了什么、说了什么，以及结局。用 *because*、*however*、*then*、*suddenly*、*in the end* 把意思连起来。\n\n> **注意。** 故事必须一字不差地以给定句子开头并接着写下去，文章必须回答全部问题：写得再好，内容跑题就没有完成任务。",
    ),
  },
  question: t("Write the article or story the task asks for.", "按要求写出这篇文章或故事。"),
  bank: part2,
  limits: { minWords: 80, maxChars: 1100 },
  xp: 10,
  what: t("text", "文章"),
  check: t(
    "Confirm you wrote about 100 words, answered every question of the article or began the story with the given sentence, and joined the ideas in paragraphs.",
    "核对是否写了约 100 词、文章是否回答了每个问题或故事是否以给定句子开头，以及是否分段连贯。",
  ),
});
