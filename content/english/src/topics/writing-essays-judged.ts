// Writing: the moves of an argument essay, each written by the learner and judged by a model (W5).

import { type CriterionSpec, type Text, type TopicDef, t } from "@ga/content";
import { criterionById, point, type WritingItem, writingGenerator } from "@ga/subject-english";

const criterion = (id: string): CriterionSpec => {
  const found = criterionById(id);
  if (!found) throw new Error(`unknown criterion ${id}`);
  return found;
};

const checkedShown =
  (what: [string, string], checkEn: string, checkZh: string) =>
  (model: string): Text =>
    t(
      `One good ${what[0]}:\n\n> ${model.replaceAll("\n", "\n> ")}\n\n**Check.** ${checkEn}`,
      `一个好的${what[1]}：\n\n> ${model.replaceAll("\n", "\n> ")}\n\n**检验。** ${checkZh}`,
    );

/** thesisBank asks for a one-sentence thesis that answers a question of debate. */
const thesisBank: readonly WritingItem[] = [
  {
    task: "Should schools start later in the morning? Write a thesis statement for an essay that answers this question.",
    model: "Schools should start later in the morning, because teenagers who sleep longer learn better and are safer on the way to school.",
  },
  {
    task: "Should students be allowed to use phones during the school day? Write a thesis statement for an essay that answers this question.",
    model: "Students should not use phones during lessons, since phones pull attention away from learning and make it easier to cheat.",
  },
  {
    task: "Should zoos exist? Write a thesis statement for an essay that answers this question.",
    model: "Well-run zoos should exist, because they protect endangered animals and teach visitors to care about the wild.",
  },
  {
    task: "Should every student learn a second language? Write a thesis statement for an essay that answers this question.",
    model: "Every student should learn a second language, because it opens doors to new people, new jobs and new ways of thinking.",
  },
  {
    task: "Should video games count as a sport? Write a thesis statement for an essay that answers this question.",
    model: "Video games should not count as a sport, because sports demand physical effort that games played in a chair do not.",
  },
  {
    task: "Should towns ban plastic shopping bags? Write a thesis statement for an essay that answers this question.",
    model: "Towns should ban plastic shopping bags, because they pollute rivers and oceans while cloth bags do the same job.",
  },
  {
    task: "Should students grade their teachers? Write a thesis statement for an essay that answers this question.",
    model: "Students should be able to grade their teachers, since honest feedback helps teachers improve and gives students a voice.",
  },
  {
    task: "Should schools serve only healthy food? Write a thesis statement for an essay that answers this question.",
    model: "Schools should serve only healthy food, because a good lunch helps students focus and builds habits that last a lifetime.",
  },
  {
    task: "Should schools have a four-day week? Write a thesis statement for an essay that answers this question.",
    model:
      "Schools should keep a five-day week, because a shorter week would crowd lessons into longer days and leave many parents without care for their children.",
  },
  {
    task: "Should students wear school uniforms? Write a thesis statement for an essay that answers this question.",
    model:
      "Students should wear school uniforms, because uniforms save families money and stop students from being judged by their clothes.",
  },
  {
    task: "Should towns turn empty lots into community gardens? Write a thesis statement for an essay that answers this question.",
    model:
      "Towns should turn empty lots into community gardens, since gardens bring neighbors together and give families fresh, cheap vegetables.",
  },
  {
    task: "Should every class take a field trip each year? Write a thesis statement for an essay that answers this question.",
    model:
      "Every class should take at least one field trip a year, because seeing a museum, farm or river in person makes lessons memorable and sparks new interests.",
  },
  {
    task: "Should libraries stop charging late fees? Write a thesis statement for an essay that answers this question.",
    model:
      "Libraries should stop charging late fees, because the fees keep poorer families from borrowing books and bring in very little money.",
  },

  {
    task: "Should schools teach first aid? Write a thesis statement for an essay that answers this question.",
    model:
      "Every school should teach first aid, because students who know what to do in an emergency can save lives at home, at school and in the street.",
  },
  {
    task: "Should cities make buses and trains free? Write a thesis statement for an essay that answers this question.",
    model:
      "Cities should make buses and trains free, since free public transport would cut traffic, clean the air and help families who cannot afford a car.",
  },
  {
    task: "Should children under thirteen have social media accounts? Write a thesis statement for an essay that answers this question.",
    model:
      "Children under thirteen should not have social media accounts, because they are not ready to protect their privacy or to handle online bullying.",
  },
  {
    task: "Should schools replace paper textbooks with tablets? Write a thesis statement for an essay that answers this question.",
    model:
      "Schools should keep paper textbooks rather than replace them with tablets, since printed books are cheaper to maintain and free students from the distractions of a screen.",
  },
  {
    task: "Should students help write their school's rules? Write a thesis statement for an essay that answers this question.",
    model: "Students should help write their school's rules, because people follow rules they understand and helped to make.",
  },
  {
    task: "Should towns close their main streets to cars one day a month? Write a thesis statement for an essay that answers this question.",
    model:
      "Towns should close their main streets to cars one day a month, since a car-free day brings people together, helps local shops and shows how much cleaner and quieter a town can be.",
  },
  {
    task: "Should schools give less homework? Write a thesis statement for an essay that answers this question.",
    model:
      "Primary schools should give less homework, because young children learn more from play, reading for pleasure and rest than from extra worksheets.",
  },
];

/** outlineBank asks for the plan of an argument: a thesis, reasons and the evidence for each. */
const outlineBank: readonly WritingItem[] = [
  {
    task: "Write an outline for an essay on whether students should have a longer summer break. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Students should not have a longer summer break.\n1. Students forget what they learned. Evidence: teachers spend the first weeks of autumn reviewing old lessons.\n2. Many families cannot pay for care. Example: parents who work all day must find someone to watch their children.\n3. A shorter break with more short holidays keeps students rested all year. Example: some schools give a week off every two months.",
  },
  {
    task: "Write an outline for an essay on whether cities should build more bicycle lanes. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Cities should build more bicycle lanes.\n1. Bike lanes make cycling safer. Evidence: separated lanes keep riders away from fast traffic.\n2. More cyclists mean cleaner air. Example: every trip by bike is a trip without car fumes.\n3. Cycling keeps people healthy. Example: riding to work gives adults exercise without extra time.",
  },
  {
    task: "Write an outline for an essay on whether students should do community service. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Every student should do some community service.\n1. It helps people in need. Example: students can read to children at the library or clean up a park.\n2. It teaches responsibility. Evidence: volunteers must show up on time and finish what they start.\n3. It helps students find interests. Example: a student who helps at an animal shelter may want to become a vet.",
  },
  {
    task: "Write an outline for an essay on whether homework should be banned in primary school. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Homework in primary school should be limited, not banned.\n1. A little practice at home helps skills stick. Example: reading for twenty minutes each night builds fluency.\n2. Too much homework takes time from play and family. Evidence: young children also learn by playing and talking.\n3. Short homework teaches good habits. Example: packing a bag and finishing a task on time.",
  },
  {
    task: "Write an outline for an essay on whether schools should teach cooking. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Schools should teach every student to cook.\n1. Cooking is a skill for life. Example: everyone needs to feed themselves after leaving home.\n2. Cooking teaches healthy eating. Evidence: people who cook eat less fast food.\n3. Cooking uses other subjects. Example: measuring uses fractions, and recipes use reading.",
  },
  {
    task: "Write an outline for an essay on whether museums should be free. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Museums should be free for everyone.\n1. Free entry lets every family learn. Example: a family with little money can visit as often as a rich one.\n2. More visitors come. Evidence: when a museum drops its price, crowds usually grow.\n3. Museums hold treasures that belong to the public. Example: many works were given to the nation.",
  },
  {
    task: "Write an outline for an essay on whether pets should be allowed in classrooms. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: A class pet is good for students.\n1. Caring for a pet teaches responsibility. Example: students take turns feeding the fish and cleaning its tank.\n2. A pet can calm a classroom. Evidence: many teachers say students are quieter when watching an animal.\n3. A pet makes science real. Example: students can observe how a hamster eats, sleeps and grows.",
  },
  {
    task: "Write an outline for an essay on whether students should learn to code. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Every student should learn some coding.\n1. Coding teaches clear thinking. Example: a program only works when each step is in the right order.\n2. Many future jobs will use computers. Evidence: doctors, farmers and artists already use software every day.\n3. Coding lets students build things. Example: a student can make a simple game to share with friends.",
  },
  {
    task: "Write an outline for an essay on whether students should wear school uniforms. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Students should wear school uniforms.\n1. Uniforms save families money. Example: a few uniform shirts cost less than a closet of fashionable clothes.\n2. Uniforms reduce teasing about clothes. Evidence: students cannot be judged by brand names when everyone dresses alike.\n3. Uniforms make mornings easier. Example: no one has to decide what to wear before school.",
  },
  {
    task: "Write an outline for an essay on whether towns should build more public parks. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Towns should build more public parks.\n1. Parks give children a safe place to play. Example: a playground keeps children away from busy streets.\n2. Parks help people stay healthy. Evidence: people who live near a park walk and exercise more often.\n3. Parks bring neighbors together. Example: summer concerts and picnics let people meet each other.",
  },
  {
    task: "Write an outline for an essay on whether schools should offer more art classes. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Schools should offer more art classes.\n1. Art lets students express ideas in new ways. Example: a student who struggles to write may tell a story in a painting.\n2. Art teaches patience and problem solving. Evidence: finishing a sculpture means fixing mistakes and trying again.\n3. Many jobs use art skills. Example: designers, architects and game makers all draw and plan visually.",
  },
  {
    task: "Write an outline for an essay on whether families should limit screen time on weekends. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Families should limit screen time on weekends.\n1. Less screen time leaves room for being outdoors. Example: a family can go for a bike ride instead of watching shows all morning.\n2. Families talk more without screens. Evidence: meals without phones are full of conversation.\n3. Rested eyes and minds start the week better. Example: children who play outside on Sunday sleep better before school.",
  },
  {
    task: "Write an outline for an essay on whether students should help choose the books they read in class. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Students should help choose some of the books they read in class.\n1. Choice makes students want to read. Example: a student who loves sports may finally finish a novel about a team.\n2. Students learn to judge books. Evidence: comparing several books before voting means reading descriptions and samples carefully.\n3. Teachers still guide the choice. Example: the class can vote from a list the teacher has approved.",
  },

  {
    task: "Write an outline for an essay on whether schools should teach first aid. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Every school should teach first aid.\n1. Emergencies can happen anywhere. Example: a classmate might choke at lunch or faint during sport.\n2. Quick help saves lives. Evidence: a person whose heart stops has the best chance if someone starts CPR within minutes.\n3. The skills last a lifetime. Example: a student who learns first aid at twelve can still use it as a parent.",
  },
  {
    task: "Write an outline for an essay on whether cities should make buses and trains free. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Cities should make buses and trains free.\n1. Free transport takes cars off the road. Example: drivers who no longer pay fares may leave their cars at home.\n2. Cleaner air improves health. Evidence: fewer cars mean less smoke and fewer breathing problems.\n3. It helps families with little money. Example: a worker could save the cost of a monthly ticket.",
  },
  {
    task: "Write an outline for an essay on whether children under thirteen should have social media accounts. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Children under thirteen should not have social media accounts.\n1. Young children may share private information. Example: a child might post a photo that shows their school or home.\n2. Online bullying is hard to escape. Evidence: messages can arrive at any hour, even at night.\n3. Children need time for other activities. Example: hours spent scrolling could be spent playing outside or reading.",
  },
  {
    task: "Write an outline for an essay on whether schools should replace paper textbooks with tablets. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Schools should not replace paper textbooks with tablets.\n1. Tablets are expensive to buy and repair. Example: a broken screen can cost more than a new book.\n2. Screens bring distractions. Evidence: students can switch to games or videos in a second.\n3. Many students read better on paper. Example: it is easier to flip back to an earlier page in a book.",
  },
  {
    task: "Write an outline for an essay on whether students should help write their school's rules. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Students should help write their school's rules.\n1. Students follow rules they helped to make. Example: a class that agrees on a noise rule reminds itself to keep it.\n2. It teaches how democracy works. Evidence: students practice debating, voting and compromise.\n3. Students notice problems adults miss. Example: they know which corners of the playground need more supervision.",
  },
  {
    task: "Write an outline for an essay on whether towns should close their main streets to cars one day a month. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Towns should close their main streets to cars one day a month.\n1. A car-free day brings people together. Example: families can walk, cycle and meet neighbors in the street.\n2. It helps local shops. Evidence: people on foot stop and browse more than people driving past.\n3. It shows how clean and quiet a town can be. Example: residents notice birds and fresh air instead of traffic.",
  },
  {
    task: "Write an outline for an essay on whether primary schools should give less homework. Give a thesis, two or three reasons, and evidence or an example for each.",
    model:
      "Thesis: Primary schools should give less homework.\n1. Young children need time to play. Example: building, drawing and outdoor games teach skills too.\n2. Too much homework causes stress. Evidence: some children cry or argue with parents over long assignments.\n3. Reading for pleasure is more useful. Example: twenty minutes with a favorite book builds vocabulary better than a worksheet.",
  },
];

/** evidenceBank asks for a paragraph that makes a point, uses evidence from a source, and explains it. */
const evidenceBank: readonly WritingItem[] = [
  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should have more recess. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "In one school, teachers tried giving students a fifteen-minute break every hour. After a term, they noticed that students fidgeted less in class and finished more of their work. Teachers also reported fewer arguments in the hallways. Students said the breaks helped them clear their heads before the next lesson.",
    model:
      'More recess helps students focus in class. In one school that gave students a fifteen-minute break every hour, teachers saw that students "fidgeted less in class and finished more of their work." This shows that a short break is not time taken away from learning. Instead, it gives students the energy to pay attention when they return, so lessons get more done.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that towns should plant more trees. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "On a hot afternoon, scientists measured the temperature of two streets in the same city. The street lined with tall trees was about five degrees cooler than the street with none. The shaded street's sidewalks were also cooler to the touch, and fewer people there ran their air conditioners.",
    model:
      'Trees keep a town cooler in the summer. Scientists found that a street lined with tall trees was "about five degrees cooler" than a bare street in the same city. Five degrees can be the difference between a pleasant walk and a dangerous one. Because fewer people on the shaded street needed air conditioners, trees also save energy and money.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that students should learn to play an instrument. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "A music teacher followed two groups of students for three years. One group took weekly lessons on an instrument and practiced at home. By the end, the students in this group were better at remembering long lists and staying with a hard task. Many of them also said practicing had taught them to be patient.",
    model:
      'Learning an instrument builds habits that help in every subject. A teacher who followed students for three years found that those who practiced an instrument became "better at remembering long lists and staying with a hard task." Remembering and sticking with hard work are exactly what math, science and reading demand. So the patience a student learns at the piano follows them into the classroom.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that families should eat dinner together. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "A survey asked hundreds of students how often they ate dinner with their families. Students who ate together at least five nights a week were more likely to say they could talk to their parents about a problem. They also tried more kinds of vegetables than students who usually ate alone.",
    model:
      'Family dinners help children talk to their parents. In a survey, students who ate with their families at least five nights a week were "more likely to say they could talk to their parents about a problem." Sitting at the same table every evening gives children a regular, easy time to speak. When something goes wrong, they already have the habit of sharing.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should keep their libraries open after classes. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "When one school began opening its library for two hours after the last bell, about sixty students came each day. Many said they had no quiet place to work at home. The librarian noticed that more students handed in research projects on time that year.",
    model:
      'An open library after school gives students a place to work. When one school kept its library open for two extra hours, about sixty students came each day, and many said they "had no quiet place to work at home." For these students, the library is not a bonus but the only place to study. That year, more projects came in on time, which shows how much the space helped.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that people should walk more instead of driving short distances. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "Doctors say that adults should be active for at least thirty minutes on most days. In one town, almost half of all car trips are shorter than two kilometers, a distance most people can walk in about twenty-five minutes.",
    model:
      'Walking short trips is an easy way to stay healthy. Doctors advise adults to be active for "at least thirty minutes on most days," yet almost half of the car trips in one town are under two kilometers. A walk of that length takes about twenty-five minutes, so replacing one short drive a day would almost meet the doctors\' advice. People could get healthier without finding extra time to exercise.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should grow vegetable gardens. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "After one school planted a vegetable garden, teachers kept track of what students ate at lunch. Students who had helped in the garden were twice as likely to take a salad as those who had not. Several said they wanted to taste the carrots and beans they had grown themselves.",
    model:
      'A school garden gets students to eat more vegetables. At one school, students who helped in the garden were "twice as likely to take a salad" as those who did not. Growing food seems to change how students feel about it: a carrot they planted is something they are curious to taste. A garden teaches healthy eating in a way no poster can.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that people should spend less time on screens before bed. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "Researchers asked two groups of teenagers to change their evening habits for a month. One group put their phones away an hour before bed; the other kept using them. The first group fell asleep about twenty minutes sooner on average and said they felt more awake in the morning.",
    model:
      'Putting screens away before bed helps people sleep. In one study, teenagers who put their phones away an hour before bed "fell asleep about twenty minutes sooner" than those who kept using them. Twenty minutes each night adds up to more than two hours of sleep a week. Since that group also felt more awake in the morning, a simple habit could improve the whole next day.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should start a reading buddy program. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "At one school, older students spent twenty minutes a week reading with first graders. By spring, most of the first graders could read more words than the year before, and their teachers said they were more eager to pick up books. The older students said they felt proud and grown up.",
    model:
      'A reading buddy program helps young students learn to read. At one school, first graders who read with older students each week were "more eager to pick up books," and most could read more words by spring. Young children copy the people they look up to, so seeing an older student enjoy a book makes reading seem worth doing. The program teaches skills and builds a love of reading at the same time.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that towns should add more crosswalks near schools. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "After a town painted new crosswalks and added signs near its three schools, police counted the cars that stopped for walkers. Before the change, about four drivers in ten stopped. A year later, nearly nine in ten did. No child was hit by a car near the schools that year.",
    model:
      'Crosswalks near schools make drivers more careful. After one town added crosswalks and signs, the share of drivers who stopped for walkers rose from "about four drivers in ten" to "nearly nine in ten." A clear crosswalk tells drivers exactly where to expect children, so they slow down before it is too late. Since no child was hit near the schools that year, the paint and signs may have saved lives.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that students should take short movement breaks during class. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "A teacher began asking her class to stand and stretch for two minutes every half hour. She kept a record of how many students were off task. Before the breaks, about a third of the class drifted off by the end of each lesson. After a month of breaks, only a few did.",
    model:
      'Short movement breaks keep students on task. One teacher found that before she added two-minute stretches, "about a third of the class drifted off" by the end of each lesson, but afterward only a few did. Sitting still for a long time makes the body restless and the mind wander. Two minutes of stretching costs almost nothing and gives back attention for the rest of the lesson.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that cities should put water fountains in parks. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "A city put new water fountains in five of its busiest parks. Park workers found that the bins near the fountains filled with far fewer plastic bottles over the summer. Families also said they stayed longer at the park because they no longer had to leave to buy drinks.",
    model:
      'Water fountains in parks cut down on plastic waste. When a city added fountains to five busy parks, the bins nearby filled with "far fewer plastic bottles" over the summer. Each person who drinks from a fountain is one less person buying a bottle that might end up as litter. Fountains also keep families in the park longer, so they help people enjoy the outdoors and protect it at once.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should teach students how to swim. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "A coastal town began giving every eight-year-old ten free swimming lessons. Before the program, many children in the town could not swim, even though the beach was close by. Five years later, lifeguards reported that they had to rescue far fewer children from the water.",
    model:
      'Swimming lessons keep children safe near water. After a coastal town gave every eight-year-old ten free lessons, lifeguards reported that they had to rescue "far fewer children" from the water. A child who can swim can reach the shore or stay afloat until help arrives. In a town so close to the sea, a few lessons can be the difference between a scare and a tragedy.',
  },

  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should teach first aid. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "A secondary school added a one-hour first aid lesson to every class each term. Two years later, a fourteen-year-old student saw a man collapse at a bus stop. She called an ambulance and started chest compressions until help arrived. Doctors said her quick action probably saved his life.",
    model:
      'Teaching first aid at school gives students skills that can save lives. At one school that added a first aid lesson each term, a fourteen-year-old student "called an ambulance and started chest compressions" when a man collapsed at a bus stop, and doctors said she "probably saved his life." This shows that even short lessons stay with students and prepare them to act calmly. Without that training, she might have stood by, unsure what to do.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that cities should make public transport free. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "When one city made its buses free, the number of passengers rose by almost a third in the first year. Traffic counts on the main road into the city center fell, and shop owners reported that more people were coming into town on weekends. The city paid for the buses by charging more for parking.",
    model:
      'Free buses can take cars off the road. When one city stopped charging fares, the number of passengers "rose by almost a third in the first year," and traffic on the main road into the center fell. This suggests that many drivers will choose the bus when price is no longer a barrier. Fewer cars mean less congestion and cleaner air for everyone who lives in the city.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that children should spend more time reading for pleasure. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "A study followed thousands of children from age five to sixteen. Those who read for fun several times a week did better in tests of vocabulary, spelling and even mathematics than those who rarely read. The difference was larger than the difference made by their parents' education.",
    model:
      'Reading for pleasure helps children succeed at school. A study that followed thousands of children found that those who read for fun several times a week "did better in tests of vocabulary, spelling and even mathematics." Remarkably, this effect was larger than the effect of their parents\' education. This means that a habit any child can build, picking up a book for fun, can matter more than the advantages they are born with.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should provide free breakfast. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "When a school district began serving free breakfast in classrooms, attendance rose and fewer students visited the school nurse with headaches or stomachaches in the morning. Teachers said students were calmer and more ready to work by the first lesson.",
    model:
      'Free breakfast helps students start the day ready to learn. After one district began serving breakfast in classrooms, "attendance rose" and fewer students went to the nurse with headaches or stomachaches. These results show that hunger was keeping some children out of class or making them feel unwell. A simple meal removed that barrier, so students could focus on their lessons instead of their empty stomachs.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that towns should hold car-free days. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "On the first car-free Sunday in a small town, the main street filled with families on bicycles and children drawing with chalk on the road. Air pollution on the street dropped by nearly half during the day. Cafes and shops along the street reported some of their busiest trading of the year.",
    model:
      "Car-free days make towns healthier and livelier places. During one town's first car-free Sunday, air pollution on the main street \"dropped by nearly half,\" and families filled the road on bicycles. This shows how much of a town's dirty air comes from traffic and how quickly it can improve. The busy cafes and shops also show that people are happy to spend time in a street when it belongs to them instead of to cars.",
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that students should have a voice in school rules. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "At one middle school, a student council was invited to rewrite the rules about phones and behavior in the corridors. The students held class meetings and wrote a shorter, clearer list. In the following term, teachers recorded forty percent fewer rule-breaking incidents than in the same term the year before.",
    model:
      'When students help write the rules, they are more likely to follow them. At one middle school where the student council rewrote the rules after class meetings, teachers recorded "forty percent fewer rule-breaking incidents" the next term. This suggests that students respect rules they understand and feel they own. Instead of seeing the rules as something forced on them, they saw them as their own agreement.',
  },
  {
    task: "Using the passage, write a body paragraph for an essay arguing that schools should limit homework for young children. Make a point, use evidence from the passage, and explain how it supports your point.",
    source:
      "Researchers compared primary schools that gave daily homework with schools that gave almost none. After three years, there was no clear difference in the children's test results. However, parents at the schools with daily homework reported more arguments at home and more children who said they disliked school.",
    model:
      'Daily homework does little to help young children and can make them unhappy. Researchers comparing primary schools found "no clear difference" in test results between schools that gave daily homework and those that gave almost none. At the same time, families with daily homework reported "more arguments at home." This shows that the homework was not improving learning but was damaging children\'s feelings about school, so the cost outweighs the benefit.',
  },
];

/** counterclaimBank asks for a paragraph that states an opposing view fairly and answers it. */
const counterclaimBank: readonly WritingItem[] = [
  {
    task: "Your essay argues that schools should start later in the morning. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some people argue that a later start would push the end of the school day too late for sports and jobs. This is a fair worry, since practice and part-time work often begin right after school. However, students who are well rested play better and work more safely, and many schools that start later have simply moved practice back by an hour. The benefits of sleep outweigh the trouble of changing a schedule.",
  },
  {
    task: "Your essay argues that students should not use phones during lessons. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Critics say that phones are useful tools for looking up facts and taking photos of the board. It is true that a phone can help a student learn. Yet the same phone also brings games, messages and videos that are hard to ignore. Schools can provide computers for research when a lesson needs them, without the distractions a personal phone carries.",
  },
  {
    task: "Your essay argues that towns should ban plastic shopping bags. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some shoppers say that plastic bags are cheap and convenient, and a ban would make shopping harder. Plastic bags are certainly easy to carry and cost very little. Even so, their real cost comes later, when they clog drains and harm animals in rivers and oceans. Once people get used to bringing cloth bags, shopping is just as easy as before.",
  },
  {
    task: "Your essay argues that every student should learn a second language. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Others believe that time spent on a second language would be better spent on math or science. Those subjects matter, and school time is limited. However, learning a language also trains memory and attention, skills that help in math and science too. A second language does not take away from other subjects; it supports them.",
  },
  {
    task: "Your essay argues that zoos should exist. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some people argue that keeping wild animals in cages is cruel. In the past, many zoos did keep animals in small, bare spaces. Still, good zoos today give animals large habitats and care from trained vets. They also breed endangered animals that might otherwise disappear from the world entirely.",
  },
  {
    task: "Your essay argues that schools should serve only healthy food. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Critics say students will refuse healthy food and go hungry instead. It is true that some students like sweets and fried food better. However, schools that serve healthy meals often find that students get used to them within weeks, especially when the food is cooked well. A school's job is to help students grow, and that includes what they eat.",
  },
  {
    task: "Your essay argues that students should be able to grade their teachers. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some teachers worry that students would give low grades to teachers who are strict or give a lot of homework. This could happen, since students do not always enjoy what is good for them. However, the grades could ask about clear things, such as whether lessons are explained well, and a school would look at the patterns across many students. Honest answers from a whole class are hard to ignore and easy to learn from.",
  },
  {
    task: "Your essay argues that video games should not count as a sport. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Supporters of video games point out that top players train for hours, compete in teams and win prizes, just like athletes. They are right that gaming takes skill and practice. Yet chess also takes skill and practice, and few people call it a sport. What makes a sport is physical effort, and sitting in a chair moving a controller does not demand the strength or fitness that running or swimming does.",
  },
  {
    task: "Your essay argues that students should wear school uniforms. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some students argue that uniforms take away their chance to show who they are. Clothes can be a way to express personality, and that matters at this age. However, students can still show who they are through their ideas, their friendships and the clubs they join. Uniforms only remove the pressure to buy expensive clothes, not the chance to be an individual.",
  },
  {
    task: "Your essay argues that libraries should stop charging late fees. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some people say that without late fees, borrowers will keep books for months and others will never get a turn. It is true that fees remind people to bring books back. Yet libraries that dropped their fees have found that many lost books came back, along with readers who had stayed away because they owed money. A friendly reminder can do the job of a fine without driving families away.",
  },
  {
    task: "Your essay argues that every class should take a field trip each year. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Critics point out that field trips cost money and take a whole day away from lessons. Buses and tickets are not free, and teachers must plan carefully. Even so, a single trip to a museum or a farm can teach more about a subject than a week of reading about it. Many places also offer free visits for schools, so the cost need not be high.",
  },
  {
    task: "Your essay argues that towns should turn empty lots into community gardens. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some people believe empty lots should be sold to builders so the town can earn money. A town does need money for roads and schools. However, a garden gives back in other ways: it feeds families, brings neighbors together and makes the area more pleasant to live in. A town is richer when its people are healthier and closer.",
  },
  {
    task: "Your essay argues that students should help choose the books they read in class. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some teachers worry that students would pick only easy or silly books. That could happen if students had no guidance at all. But students can choose from a list of strong books the teacher has already approved. This way, students feel ownership of their reading, and teachers still make sure every book is worth the class's time.",
  },

  {
    task: "Your essay argues that schools should teach first aid. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some people argue that first aid is too serious a subject for children and should be left to trained adults. It is true that children cannot replace doctors or paramedics. However, first aid is about the simple steps that keep someone alive until help arrives, such as calling for an ambulance or placing a person on their side. Children are often the first on the scene, so they need these skills as much as anyone.",
  },
  {
    task: "Your essay argues that cities should make buses and trains free. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Opponents argue that free public transport would cost cities too much money. This is a fair concern, because fares pay for drivers, fuel and repairs. However, cities already spend large sums on roads, traffic police and the health problems caused by pollution. If free transport takes cars off the road, some of these costs will fall, and the money can come from parking charges paid by drivers who still choose to drive.",
  },
  {
    task: "Your essay argues that children under thirteen should not have social media accounts. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some say that social media helps children keep in touch with friends and family. That is true, especially for families who live far apart. Yet children can stay in contact through supervised messaging apps or video calls with their parents nearby. These offer the benefits of connection without exposing young children to strangers, advertising and public comments.",
  },
  {
    task: "Your essay argues that schools should keep paper textbooks rather than switch to tablets. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Supporters of tablets point out that one device can hold hundreds of books and is lighter to carry. This is a real advantage for students with heavy bags. However, tablets break, need charging and must be replaced every few years, and they tempt students with games and messages. Schools could solve the weight problem more cheaply by keeping a second set of textbooks in classrooms.",
  },
  {
    task: "Your essay argues that students should help write their school's rules. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Critics worry that students would make rules that are too easy on themselves. It is understandable that adults fear students would vote to abolish homework or detentions. In practice, though, schools that involve students usually find that they take the task seriously and often suggest stricter rules than teachers expect. Teachers can also keep the final decision, so student input improves the rules without removing adult responsibility.",
  },
  {
    task: "Your essay argues that towns should close their main streets to cars one day a month. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Some shop owners argue that closing the street to cars will keep customers away. This is a reasonable fear, since many shoppers drive into town. However, towns that have tried car-free days often report busier shops, because people on foot walk slowly, look in windows and stop for coffee. Clear signs and extra parking at the edge of town can also help drivers reach the center easily.",
  },
  {
    task: "Your essay argues that primary schools should give less homework. Write a paragraph that states a counterclaim fairly and then rebuts it.",
    model:
      "Many parents believe homework teaches young children discipline and good study habits. Discipline is certainly important. However, children can learn responsibility through other activities, such as looking after a pet, practicing a sport or reading a book of their choice each night. These habits build discipline without the stress and arguments that long homework often brings.",
  },
];

/** introBank asks for an introduction that catches the reader's interest and ends on a thesis. */
const introBank: readonly WritingItem[] = [
  {
    task: "Write the introduction of an essay arguing that cities should build more bicycle lanes.",
    model:
      "Every morning, thousands of cars crawl through city traffic, each carrying just one person. Many of those trips are short enough to make by bike, yet riders often feel unsafe on busy roads. Cities should build more bicycle lanes, because safe lanes would cut traffic, clean the air and help people stay healthy.",
  },
  {
    task: "Write the introduction of an essay arguing that students should do community service.",
    model:
      "Imagine a park full of litter, and then imagine it clean after one afternoon of work by a class of students. Small acts like this change neighborhoods. Every student should do some community service, because it helps people in need, teaches responsibility and helps students discover what they care about.",
  },
  {
    task: "Write the introduction of an essay arguing that museums should be free.",
    model:
      "A painting that hangs in a national museum may have been seen by millions, but many families have never stood in front of it. For them, the price of a ticket is a wall. Museums should be free for everyone, because the treasures they hold belong to the public and should be open to all.",
  },
  {
    task: "Write the introduction of an essay arguing that schools should teach cooking.",
    model:
      "Most students leave school able to solve equations, but many cannot cook a simple meal. As a result, they rely on fast food and snacks. Schools should teach every student to cook, because it is a skill for life that also teaches healthy eating and puts other subjects to use.",
  },
  {
    task: "Write the introduction of an essay arguing that schools should start later in the morning.",
    model:
      "At seven in the morning, many teenagers are sitting in class with their eyes half closed. Their bodies are still asking for sleep. Schools should start later, because students who sleep longer learn better, feel better and travel to school more safely.",
  },
  {
    task: "Write the introduction of an essay arguing that towns should plant more trees.",
    model:
      "On the hottest day of summer, people cross the street to walk in the shade of a single tree. That shade is more than a comfort. Towns should plant more trees, because trees cool streets, clean the air and make neighborhoods better places to live.",
  },
  {
    task: "Write the introduction of an essay arguing that every student should learn a second language.",
    model:
      "Hello, hola, nǐ hǎo: one greeting can open a conversation with someone from the other side of the world. Yet many students finish school able to speak only one language. Every student should learn a second language, because it opens doors to new people, new jobs and new ways of thinking.",
  },
  {
    task: "Write the introduction of an essay arguing that towns should ban plastic shopping bags.",
    model:
      "A plastic bag is used for about twenty minutes, but it can last in the ocean for hundreds of years. Every week, a single town throws away thousands of them. Towns should ban plastic shopping bags, because they pollute rivers and seas while cloth bags do the same job without the harm.",
  },
  {
    task: "Write the introduction of an essay arguing that students should wear school uniforms.",
    model:
      "Every morning, some students spend more time choosing their clothes than eating breakfast, and some are teased for what they wear by lunchtime. Clothes should not decide how a student is treated. Students should wear school uniforms, because uniforms save families money, reduce teasing and make mornings simpler.",
  },
  {
    task: "Write the introduction of an essay arguing that towns should build more public parks.",
    model:
      "On a sunny Saturday, the only open space in many neighborhoods is a parking lot. Children play on the sidewalk, and adults have nowhere to walk. Towns should build more public parks, because parks give children a safe place to play, help people stay healthy and bring neighbors together.",
  },
  {
    task: "Write the introduction of an essay arguing that libraries should stop charging late fees.",
    model:
      "A ten-year-old returns a book two weeks late and owes more than her allowance, so she stops going to the library. Small fines can keep readers away for good. Libraries should stop charging late fees, because the fees shut out the families who need libraries most and earn very little money.",
  },
  {
    task: "Write the introduction of an essay arguing that schools should offer more art classes.",
    model:
      "Ask students to name their favorite part of the school week, and many will name the one hour they spend painting or building. Yet art is often the first class to be cut. Schools should offer more art classes, because art helps students express ideas, teaches patience and prepares them for many jobs.",
  },
  {
    task: "Write the introduction of an essay arguing that every class should take a field trip each year.",
    model:
      "Reading about a river is one thing; standing in it and catching a tiny fish in a net is another. Some lessons only come alive outside the classroom. Every class should take at least one field trip a year, because seeing things in person makes learning memorable and sparks new interests.",
  },

  {
    task: "Write the introduction of an essay arguing that schools should teach first aid.",
    model:
      "A man collapses at a bus stop, and the only person nearby is a teenager on the way home from school. What happens next may depend on whether that student has ever learned first aid. Every school should teach first aid, because students who know what to do in an emergency can save lives.",
  },
  {
    task: "Write the introduction of an essay arguing that cities should make buses and trains free.",
    model:
      "Every morning, long lines of cars wait at traffic lights while half-empty buses pass by. For many people, the cost of a ticket is one reason to drive instead. Cities should make buses and trains free, because free public transport would cut traffic, clean the air and help families who struggle to pay.",
  },
  {
    task: "Write the introduction of an essay arguing that children under thirteen should not have social media accounts.",
    model:
      "Many ten-year-olds now carry a phone, and many of them want the same apps as their older brothers and sisters. Yet these apps were designed for adults. Children under thirteen should not have social media accounts, because they are not ready to protect their privacy or to deal with online bullying.",
  },
  {
    task: "Write the introduction of an essay arguing that schools should keep paper textbooks.",
    model:
      "In many classrooms, the rustle of turning pages has been replaced by the glow of screens. Tablets may seem modern, but they are not always better. Schools should keep paper textbooks, because printed books are cheaper, last longer and help students concentrate.",
  },
  {
    task: "Write the introduction of an essay arguing that students should help write their school's rules.",
    model:
      "Most school rules are written by adults and simply handed to students on the first day. It is no surprise that many students see them as unfair. Students should help write their school's rules, because people respect rules they understand and helped to create.",
  },
  {
    task: "Write the introduction of an essay arguing that towns should close their main streets to cars one day a month.",
    model:
      "Imagine walking down the middle of your town's main street, hearing birds instead of engines. For one day, the road belongs to people. Towns should close their main streets to cars one day a month, because car-free days bring neighbors together, help local shops and clean the air.",
  },
  {
    task: "Write the introduction of an essay arguing that primary schools should give less homework.",
    model:
      "At eight o'clock in the evening, many seven-year-olds are still at the kitchen table, struggling with worksheets while their parents grow frustrated. Is this really how young children learn best? Primary schools should give less homework, because children benefit more from play, reading for pleasure and rest.",
  },
];

/** conclusionBank asks for a conclusion that restates a thesis in new words and leaves a final thought. */
const conclusionBank: readonly WritingItem[] = [
  {
    task: "Write the conclusion of an essay whose thesis is: Cities should build more bicycle lanes, because safe lanes cut traffic, clean the air and keep people healthy.",
    model:
      "Bicycle lanes are a small change to a street that can make a big change to a city. They take cars off the road, leave the air cleaner and turn a daily trip into exercise. If cities want to be healthier places to live, painting a few lines on the road is a good place to start.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Every student should do some community service, because it helps people, teaches responsibility and helps students find their interests.",
    model:
      "Community service gives as much to students as it gives to the people they help. Volunteers learn to keep their promises, and some find the work they want to do for life. A few hours a month could turn a school full of students into a town full of helpers.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Schools should start later in the morning, because rested students learn better and are safer on the way to school.",
    model:
      "Starting school an hour later would cost little and give students the sleep their bodies need. Rested students pay more attention in class and travel more safely in daylight. It is time for schools to build their schedules around how students actually learn best.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Museums should be free for everyone, because their treasures belong to the public.",
    model:
      "When a museum opens its doors for free, it tells every family that history and art belong to them too. More people visit, more children are inspired, and the treasures do the job they were saved for. A free museum is an investment in everyone's education.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Schools should serve only healthy food, because good lunches help students focus and build lasting habits.",
    model:
      "What students eat at noon shapes how they learn in the afternoon and how they eat for the rest of their lives. Healthy school meals give them energy now and good habits later. Schools teach students so much already; teaching them to eat well should be part of the lesson.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Every student should learn a second language, because it opens doors to new people, jobs and ways of thinking.",
    model:
      "A second language is more than a school subject; it is a key to other people and places. It helps students find work, make friends across borders and think in new ways. In a world that grows more connected every year, no student should be left with only one key.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Towns should ban plastic shopping bags, because they pollute rivers and oceans while cloth bags do the same job.",
    model:
      "Plastic bags are convenient for a few minutes and harmful for centuries. A ban would keep them out of our rivers and seas, and cloth bags would carry our shopping just as well. The habit of bringing a bag is easy to learn, and the water we save it for is not easy to clean.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Towns should plant more trees, because trees cool streets, clean the air and make neighborhoods better places to live.",
    model:
      "A tree planted today will shade a sidewalk for a hundred years. Along the way, it will cool hot streets, clean the air and give every neighborhood a little more life. Towns that plant trees now are giving a gift to people who have not even been born yet.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Students should wear school uniforms, because uniforms save money, reduce teasing and make mornings simpler.",
    model:
      "Uniforms take one worry off every student's mind. Families spend less, no one is judged by a label, and mornings start calmly. When clothes stop being a contest, students can turn their attention to what school is really for: learning.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Libraries should stop charging late fees, because the fees shut out families who need libraries most.",
    model:
      "A library is supposed to be open to everyone, and a fine of a few coins should not change that. Without late fees, more books come home and more children come back. The best way to protect a library's books is to make sure they are being read.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Towns should build more public parks, because parks give children safe places to play, keep people healthy and bring neighbors together.",
    model:
      "A park is one of the few places where anyone can go, for free, to play, rest or meet a neighbor. More parks would mean safer children, healthier adults and friendlier streets. A town that plants grass and swings today is building a better place to grow up.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Schools should offer more art classes, because art helps students express ideas, teaches patience and prepares them for many jobs.",
    model:
      "Art is not a break from learning; it is another way of learning. Students who paint and build learn to share ideas, fix mistakes and see problems from new angles. Giving art more time in the school week would give every student another way to shine.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Every class should take a field trip each year, because seeing things in person makes learning memorable.",
    model:
      "Years after they leave school, many adults still remember the day they visited a farm or a science museum. A single trip can turn a page in a textbook into something real. One day out of the classroom each year is a small price for a lesson that lasts a lifetime.",
  },

  {
    task: "Write the conclusion of an essay whose thesis is: Every school should teach first aid, because emergencies can happen anywhere and quick help saves lives.",
    model:
      "Emergencies rarely give warning, and they do not wait for an adult to arrive. A few hours of first aid lessons can turn a frightened bystander into someone who knows exactly what to do. If schools teach these skills, the next person who collapses at a bus stop may be saved by a student.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Cities should make buses and trains free, because free transport cuts traffic, cleans the air and helps families with little money.",
    model:
      "Free public transport is more than a gift to passengers; it is an investment in the whole city. Fewer cars mean cleaner air and quieter streets, and families can spend their money on other needs. A city that removes the price of a ticket opens its streets to everyone.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Children under thirteen should not have social media accounts, because they cannot yet protect their privacy or handle online bullying.",
    model:
      "Childhood is short, and the online world will still be there when children are older. Waiting a few years gives them time to grow up, learn about privacy and build confidence offline. Protecting young children from social media is not about saying no forever, but about saying not yet.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Schools should keep paper textbooks, because printed books are cheaper, last longer and help students concentrate.",
    model:
      "Technology has an important place in schools, but it does not need to replace everything. A paper textbook costs less, never runs out of battery and keeps a student's attention on the page. Sometimes the simplest tool is still the best one for learning.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Students should help write their school's rules, because people follow rules they understand and helped to make.",
    model:
      "Rules work best when the people who follow them believe in them. By giving students a voice, schools can create rules that are fairer, clearer and more widely respected. In doing so, they also teach students how to take part in a democracy.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Towns should close their main streets to cars one day a month, because car-free days bring people together, help shops and clean the air.",
    model:
      "One day a month is a small change, but it can show a whole town what its streets could be. Neighbors meet, shops fill and the air smells fresh. A car-free day may be the first step toward a town designed for people instead of traffic.",
  },
  {
    task: "Write the conclusion of an essay whose thesis is: Primary schools should give less homework, because young children learn more from play, reading for pleasure and rest.",
    model:
      "Young children have their whole school careers ahead of them, and there will be plenty of time for homework later. In the early years, play, books and family time build the curiosity and energy they need to learn. Giving them back their evenings may be the best lesson of all.",
  },
];

/** revisionBank gives a weak paragraph, names its problem, and asks for a revision that fixes it. */
const revisionBank: readonly WritingItem[] = [
  {
    task: "This body paragraph gives no evidence for its point. Revise it so that it supports the point with a specific example or fact.",
    source:
      "Recycling is good for the environment. It helps the planet a lot. Everyone should do it because it is good. The environment needs our help.",
    model:
      "Recycling is good for the environment. Recycling one ton of paper saves trees that would otherwise be cut down, and recycled aluminum cans can be back on a shop shelf within weeks. Every bottle and can we recycle is one less piece of trash buried in the ground. Small choices like these add up to a cleaner planet.",
  },
  {
    task: "This body paragraph wanders off its point. Revise it so that every sentence supports the topic sentence.",
    source:
      "Dogs make loyal companions. My dog waits by the door every day until I come home from school. My cousin has a parrot that can say ten words. When I am sad, my dog sits beside me. Parrots can live for fifty years.",
    model:
      "Dogs make loyal companions. My dog waits by the door every day until I come home from school. When I am sad, he sits beside me and rests his head on my knee. Wherever I go in the house, he follows, as if he wants to make sure I am never alone.",
  },
  {
    task: "This body paragraph repeats its evidence without explaining it. Revise it so that it explains how the evidence supports the point.",
    source:
      "Students should get more sleep. A study found that students who slept nine hours did better on tests. Students who slept nine hours did better on tests than students who slept six hours. That is what the study found.",
    model:
      "Students should get more sleep. A study found that students who slept nine hours did better on tests than those who slept six. This suggests that sleep is not wasted time: the brain uses it to store what was learned during the day. A student who stays up late to study may actually remember less than one who goes to bed.",
  },
  {
    task: "This body paragraph has no clear topic sentence. Revise it so that it opens with a sentence stating its main point.",
    source:
      "Many students walk to school along Main Street. There is no crosswalk near the school gate. Last month, a car almost hit a student there. Cars often drive fast on that road.",
    model:
      "Our town needs a crosswalk at the school gate on Main Street. Many students walk to school along this road, where cars often drive fast. There is no crosswalk near the gate, and last month a car almost hit a student. A crosswalk would make the walk to school safe for everyone.",
  },
  {
    task: "This body paragraph uses only vague words. Revise it so that it uses specific, precise words and details.",
    source:
      "The field trip was really good. We saw a lot of nice things at the place. The stuff there was interesting. Everyone had a good time.",
    model:
      "Our field trip to the science museum was the best day of the year. We touched a meteorite that fell to Earth thousands of years ago and watched a robot arm build a tower of blocks. In the planetarium, the whole sky turned to stars above our heads. On the bus home, no one could stop talking about what we had seen.",
  },
  {
    task: "This body paragraph gives its ideas in a confusing order. Revise it so that the ideas follow a clear order with transitions.",
    source:
      "Finally, we put the tent up. We drove for three hours to reach the campsite. Before leaving, we packed the car. We chose a flat spot near the lake when we arrived.",
    model:
      "Our camping trip began early in the morning. First, we packed the car with the tent, food and sleeping bags. Then we drove for three hours to reach the campsite. When we arrived, we chose a flat spot near the lake. Finally, we put the tent up just before the sun went down.",
  },
  {
    task: "This body paragraph has no closing sentence and stops suddenly. Revise it so that it ends by bringing the reader back to its point.",
    source:
      "Our town should open a skate park. Right now, skaters use the parking lot behind the shops, where cars come and go. A skate park would give them a safe place with ramps built for skating.",
    model:
      "Our town should open a skate park. Right now, skaters use the parking lot behind the shops, where cars come and go all day. A skate park would give them a safe place with ramps built for skating, away from traffic. Building one would protect young people and give them a place in the town that is truly theirs.",
  },
  {
    task: "This body paragraph gives an opinion with no reasons. Revise it so that it supports the opinion with at least two reasons.",
    source:
      "I think our school should have a music club. A music club would be great. Lots of schools have clubs. We should definitely have one.",
    model:
      "Our school should start a music club. Many students play instruments at home but have no one to play with, and a club would let them form bands and learn from each other. Concerts by the club could also raise money for new instruments for the school. A music club would give students a place to share a talent that now stays hidden.",
  },
  {
    task: "This body paragraph gives no evidence for its point. Revise it so that it supports the point with a specific example or fact.",
    source: "Exercise is good for students. It helps them in many ways. Students who exercise feel better. Everyone should exercise more.",
    model:
      "Exercise is good for students. A short run or a game of soccer gets the heart pumping, which sends more blood and oxygen to the brain. Many students find that after recess they can sit still and focus on a hard problem for longer. Even twenty minutes of activity a day can make a student feel calmer and more alert.",
  },
  {
    task: "This body paragraph wanders off its point. Revise it so that every sentence supports the topic sentence.",
    source:
      "Our school needs a bigger cafeteria. At lunch, many students have to stand because there are not enough seats. The gym was painted blue last summer. The line for food is so long that some students only have ten minutes to eat. I like the pizza on Fridays.",
    model:
      "Our school needs a bigger cafeteria. At lunch, many students have to stand because there are not enough seats. The line for food is so long that some students have only ten minutes left to eat. A larger room with more tables and a second serving line would give everyone a seat and enough time for a real meal.",
  },
  {
    task: "This body paragraph repeats its evidence without explaining it. Revise it so that it explains how the evidence supports the point.",
    source:
      "Students should read more books. Students who read more books know more words. Reading more books means knowing more words. That is why students should read.",
    model:
      "Students should read more books. Students who read often know more words, because every book shows words in sentences that make their meanings clear. A larger vocabulary helps in every subject, from understanding a science question to writing a strong essay. Reading for fun, then, is also a way of getting better at school.",
  },
  {
    task: "This body paragraph has no clear topic sentence. Revise it so that it opens with a sentence stating its main point.",
    source:
      "The town pool closes at five o'clock. Most parents finish work after five. Many children cannot get to the pool on weekdays. In summer, it stays light until nine.",
    model:
      "The town pool should stay open later in the summer. Right now it closes at five o'clock, but most parents finish work after that, so many children cannot get there on weekdays. Since it stays light until nine, keeping the pool open a few more hours would let families swim together in the evening.",
  },
  {
    task: "This body paragraph uses only vague words. Revise it so that it uses specific, precise words and details.",
    source: "The storm was really bad. Lots of things happened. Some stuff got broken. It was very scary.",
    model:
      "The storm that hit our town last spring was the worst in twenty years. Wind tore shingles off roofs and snapped a huge oak tree in front of the library. Rain flooded the basement of the bakery, and the power was out for two days. We spent the first night huddled in the hallway, listening to branches crash against the windows.",
  },

  {
    task: "This body paragraph gives its ideas in a confusing order. Revise it so that the ideas follow a clear order with transitions.",
    source:
      "Then we mixed the flour and the eggs. The cake came out of the oven golden and tall. First we bought the ingredients at the shop. We put the tin in the oven for forty minutes. Baking a cake with my dad is my favorite weekend activity.",
    model:
      "Baking a cake with my dad is my favorite weekend activity. First, we walk to the shop to buy the ingredients. Back home, we mix the flour and the eggs in a big bowl. Next, we pour the batter into a tin and bake it for forty minutes. Finally, the cake comes out of the oven golden and tall, and the whole kitchen smells sweet.",
  },
  {
    task: "This body paragraph has no closing sentence and stops suddenly. Revise it so that it ends by bringing the reader back to its point.",
    source:
      "Our school should plant more trees around the playground. In summer, there is almost no shade, and students sit inside at break to avoid the heat. Trees would give cool places to rest. They would also make the playground greener and attract birds.",
    model:
      "Our school should plant more trees around the playground. In summer, there is almost no shade, and students sit inside at break to avoid the heat. Trees would give cool places to rest. They would also make the playground greener and attract birds. A few trees planted now would make our playground a place students want to be on every hot day for years to come.",
  },
  {
    task: "This body paragraph gives an opinion with no reasons. Revise it so that it supports the opinion with at least two reasons.",
    source:
      "I think every town should have a public swimming pool. A pool would be really great. Everyone would like it. Towns without pools are missing out.",
    model:
      "I think every town should have a public swimming pool. First, a pool gives children a safe place to learn to swim, a skill that can save their lives near rivers or the sea. Second, swimming is excellent exercise for people of every age, including older people with sore joints. A public pool would keep the whole town healthier and safer.",
  },
  {
    task: "This body paragraph gives no evidence for its point. Revise it so that it supports the point with a specific example or fact.",
    source:
      "Walking to school is good for children. It is better than going by car. Children who walk benefit a lot. Everyone should try it.",
    model:
      "Walking to school is good for children. A twenty-minute walk each way gives a child forty minutes of exercise before the day is over, which is more than half of what doctors recommend. Children who walk also arrive more alert, because the fresh air and movement wake them up. Swapping the car for a walk is an easy way to build a healthy habit.",
  },
  {
    task: "This body paragraph wanders off its point. Revise it so that every sentence supports the topic sentence.",
    source:
      "Libraries are important for every community. They lend books for free to anyone with a card. My favorite book is about a dragon who learns to fly. Libraries also offer computers for people who do not have one at home. Dragons appear in stories from many countries.",
    model:
      "Libraries are important for every community. They lend books for free to anyone with a card, so even families with little money can read. Libraries also offer computers for people who do not have one at home, which helps them apply for jobs or finish homework. In these ways, a library gives everyone the same chance to learn.",
  },
  {
    task: "This body paragraph repeats its evidence without explaining it. Revise it so that it explains how the evidence supports the point.",
    source:
      "Schools should have longer lunch breaks. A survey found that half of students do not finish their lunch. Half of students leave food on their plates. Many students cannot eat all their lunch in time.",
    model:
      "Schools should have longer lunch breaks. A survey found that half of students do not finish their lunch because the break is too short. This matters because students who leave lunch hungry find it harder to concentrate in the afternoon. A few extra minutes would let them eat properly and return to class with the energy they need to learn.",
  },
  {
    task: "This body paragraph uses only vague words. Revise it so that it uses specific, precise words and details.",
    source:
      "The concert was amazing. The music was nice and the people were great. There were lots of cool things to see. It was a really fun time.",
    model:
      "The school concert was the best evening of the year. The orchestra opened with a fast, joyful march, and the trumpets were so loud that the windows hummed. Parents filled every seat and clapped along to the final song. When the lights came up, my little sister was still dancing in the aisle.",
  },
];

const thesisCriteria = ["w5-thesis-position", "w5-thesis-reasons"];
const outlineCriteria = ["w5-outline-thesis", "w5-outline-reasons", "w5-outline-evidence"];
const evidenceCriteria = ["w4-topic-sentence", "w5-uses-source", "w5-explains-evidence"];
const counterCriteria = ["w5-states-counterclaim", "w5-rebuts"];
const introCriteria = ["w5-intro-hook", "w5-intro-thesis"];
const conclusionCriteria = ["w5-conclusion-restates", "w5-conclusion-final-thought"];
const revisionCriteria = ["w5-revision-fixes", "w5-revision-keeps-point"];

/**
 * judgedEssayTopics are the moves of an argument essay, each written and judged
 * on its own, so that every one can be judged reliably. A learner for whom no
 * route qualifies does not get them.
 */
export const judgedEssayTopics: readonly TopicDef[] = [
  {
    id: "writing-a-thesis-statement",
    title: t("Writing a Thesis Statement", "写论点句"),
    summary: t(
      "Answer a question of debate in one sentence that takes a side and says why.",
      "用一句话回答一个有争议的问题：表明立场，并说明理由。",
    ),
    intro: t(
      "Before writing an argument essay, distill your entire case into one compass sentence: a **thesis statement** that takes a clear stand and previews the reasons you will prove.",
      "动笔写议论文之前，先把整篇论证浓缩成一句指南针式的**论点句**：鲜明表明立场，并预告你将要证明的主要理由。",
    ),
    prerequisites: ["claims", "writing-an-opinion-paragraph"],
    encompasses: [{ topic: "claims", weight: 0.4 }],
    xp: 14,
    criteria: thesisCriteria.map(criterion),
    knowledgePoints: [
      point(
        "a-position-and-its-reasons",
        t("A Position and Its Reasons", "立场及其理由"),
        t(
          "The **thesis statement** is the single sentence an argument essay sets out to prove. It takes a side someone could reasonably disagree with and previews the main reasons.\n\n*Phones are common in schools* is only a fact. *Phones should be banned in lessons, because they distract students and make cheating easy* takes a side and names two distinct reasons—each ready to become a body paragraph.\n\n> **Watch out.** Do not announce your essay (*In this essay I will argue…*) or sit on the fence (*Phones have good and bad sides*)—state your stand and your reasons directly in one sentence.",
          "**论点句**（thesis statement）是整篇议论文要证明的那一句话：表明一个合理可辩的立场，并点出主要理由。\n\n*Phones are common in schools* 只是事实。*Phones should be banned in lessons, because they distract students and make cheating easy* 既亮明立场又给出两条不同理由，每条都能展开成一个主体段落。\n\n> **注意。** 不要写报幕句（*In this essay I will argue…*），也不要骑墙（*Phones have good and bad sides*）——用一句话直接说清立场和理由。",
        ),
        writingGenerator(
          t(
            "Write one sentence in English that takes a side on the question and names your main reasons.",
            "用英语写一句话：对这个问题表明立场，并点出你的主要理由。",
          ),
          thesisBank,
          thesisCriteria,
          { minWords: 10, maxChars: 400 },
          checkedShown(
            ["thesis statement", "论点句"],
            "Confirm your draft is a single sentence that takes one clear side (debatable, not a plain fact) and names at least two distinct reasons after *because* or *since*.",
            "核对你的句子：只有一句完整的话，表明清晰可争辩的立场（而非纯事实），并在 *because* 或 *since* 后点出至少两条不同的理由。",
          ),
        ),
      ),
    ],
  },
  {
    id: "outlining-an-argument",
    title: t("Outlining an Argument", "列论证提纲"),
    summary: t(
      "Plan an essay before drafting it: a thesis, the reasons that support it, and evidence for each reason.",
      "动笔前先规划文章：论点、支持它的理由，以及每个理由的论据。",
    ),
    intro: t(
      "Drafting without a plan often leads to repeating the same point twice or running out of proof halfway through. **Outlining an argument** maps your thesis, two or three distinct reasons, and concrete evidence for each before you write paragraph one.",
      "不列提纲直接动笔，常会把同一个理由说两遍，或者写到一半拿不出证据。**列论证提纲**让你在写第一段之前就排好论点、两三条不同理由和各自对应的论据。",
    ),
    prerequisites: ["writing-a-thesis-statement", "evidence"],
    encompasses: [
      { topic: "writing-a-thesis-statement", weight: 0.3 },
      { topic: "evidence", weight: 0.3 },
    ],
    xp: 16,
    criteria: outlineCriteria.map(criterion),
    knowledgePoints: [
      point(
        "planning-the-reasons",
        t("Planning Reasons and Evidence", "规划理由和论据"),
        t(
          "An outline is the skeleton of your essay. Put your **thesis** at the top, list two or three distinct **reasons** underneath, and pair each reason with specific **evidence**—a fact, real-world example, or expert finding.\n\nIf a reason has no evidence you can name (*1. Cooking saves money → Evidence: ?*), the outline catches that gap before you waste time drafting.\n\n> **Watch out.** Check that your reasons do not repeat the same idea in different words, and that *every* reason has its own matching evidence underneath it.",
          "提纲是文章的骨架。顶部写**论点**，下面列出两三条彼此不同的**理由**，每条理由下再配上具体的**论据**——事实、现实事例或专家发现。\n\n如果某条理由配不出论据（*1. Cooking saves money → Evidence: ?*），提纲能让你在动笔前就发现缺口。\n\n> **注意。** 检查各条理由有没有换词重复，并确认*每一条*理由下面都配有对口的论据。",
        ),
        writingGenerator(
          t(
            "Write an outline in English: a thesis, two or three reasons, and evidence or an example under each reason.",
            "用英语写一份提纲：论点、两三个理由，以及每个理由下面的论据或例子。",
          ),
          outlineBank,
          outlineCriteria,
          { minWords: 40, maxChars: 2000 },
          checkedShown(
            ["outline", "提纲"],
            "Check that your outline has a clear thesis at the top, two or three distinct reasons, and a specific fact or example paired directly under every single reason.",
            "核对你的提纲：顶部有清晰论点，下面有两三条互不重复的理由，且每一条理由下面都直接配有具体事实或例子。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-an-evidence-paragraph",
    title: t("Writing a Body Paragraph with Evidence", "写有论据的主体段落"),
    summary: t(
      "Make a point, support it with evidence from a source, and explain how the evidence proves the point.",
      "提出观点，用来源中的论据支持它，并解释论据怎样证明观点。",
    ),
    intro: t(
      "Dropping a quotation into a paragraph and walking away leaves readers wondering *So what?* A strong **evidence paragraph** follows three steps—state your point, cite the source, and explain how that evidence proves your point.",
      "把引文往段落里一放就不管，读者只会纳闷“那又怎样？”。有力的**论据段落**要走齐三步：提出分论点、引用来源证据、解释证据如何证明分论点。",
    ),
    prerequisites: ["outlining-an-argument", "reasoning"],
    encompasses: [
      { topic: "reasoning", weight: 0.4 },
      { topic: "outlining-an-argument", weight: 0.2 },
    ],
    xp: 20,
    criteria: evidenceCriteria.map(criterion),
    knowledgePoints: [
      point(
        "point-evidence-explanation",
        t("Point, Evidence, Explanation", "观点、论据、解释"),
        t(
          "A strong body paragraph moves in three beats: open with a **point** supporting the thesis, bring in **evidence** from the source (quoted accurately or paraphrased closely), and **explain** how that evidence proves the point.\n\nStopping at *The study found that students slept better* leaves the work unfinished—bridge the gap with *This shows that…*, *Because of this…*, or *This matters because…*.\n\n> **Watch out.** Do not end your paragraph right after the quotation—always add at least one or two sentences of your own explaining *why* that evidence proves your topic sentence.",
          "有力的主体段落分三拍推进：开头提出支持总论点的**分论点**，接着引入来源中的**论据**（准确引用或贴切转述），最后**解释**这条论据为什么能证明分论点。\n\n只写到 *The study found that students slept better* 就停笔是不够的——要用 *This shows that…*、*Because of this…* 或 *This matters because…* 把逻辑桥搭完整。\n\n> **注意。** 不要在引文结束处直接收尾——务必补上一两句自己的分析，说明这条论据*为什么*能证明主题句。",
        ),
        writingGenerator(
          t(
            "Read the passage, then write a body paragraph in English: a point, evidence from the passage, and an explanation of how the evidence supports the point.",
            "阅读文段，然后用英语写一个主体段落：观点、来自文段的论据，以及论据怎样支持观点的解释。",
          ),
          evidenceBank,
          evidenceCriteria,
          { minWords: 50, maxChars: 2000 },
          checkedShown(
            ["body paragraph", "主体段落"],
            "Check all three beats in order: a clear opening point, accurate evidence drawn from the passage, and your own explanation connecting that evidence back to the point.",
            "按顺序核对三拍：开头有清晰分论点，中间准确引用或转述了文段论据，结尾用自己的话解释了论据如何证明分论点。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-counterclaim-paragraph",
    title: t("Writing a Counterclaim Paragraph", "写反方观点段落"),
    summary: t(
      "State the strongest view against your own fairly, then answer it with a reason.",
      "公正地陈述反对你的最有力的观点，再用理由回应它。",
    ),
    intro: t(
      "When readers see that you understand their biggest objection—and still have a convincing answer—they trust your argument far more. A **counterclaim paragraph** presents the opposing view fairly, pivots, and rebuts it with reason or evidence.",
      "当读者看到你理解他们最大的顾虑、并且还能给出令人信服的回应时，他们会更信任你的论证。**反方观点段落**先公正陈述对立看法，再转折并用理由或论据加以反驳。",
    ),
    prerequisites: ["counterclaims-and-rebuttals", "writing-an-evidence-paragraph"],
    encompasses: [
      { topic: "counterclaims-and-rebuttals", weight: 0.4 },
      { topic: "writing-an-evidence-paragraph", weight: 0.2 },
    ],
    xp: 20,
    criteria: counterCriteria.map(criterion),
    knowledgePoints: [
      point(
        "answering-the-other-side",
        t("Answering the Other Side", "回应另一方"),
        t(
          "Start by stating the opposing side fairly using frames like *Some people argue*, *Critics say*, or *Others believe*—and you may concede what is reasonable in it (*It is true that a phone can help a student look up facts*).\n\nThen pivot with *However*, *Yet*, or *Even so* and deliver a **reason or evidence** showing why your claim still wins.\n\n> **Watch out.** Do not caricature the other side (*Only foolish people think…*) and do not merely dismiss it (*They are wrong*)—state their best objection fairly and answer it with substance.",
          "先用 *Some people argue*、*Critics say* 或 *Others believe* 公正引出反方看法，也可以适度承认其中合理之处（*It is true that a phone can help a student look up facts*）。\n\n接着用 *However*、*Yet* 或 *Even so* 转折，摆出**理由或论据**说明为什么己方论点依然更有力。\n\n> **注意。** 既不要把对方丑化成稻草人（*Only foolish people think…*），也不要只丢一句“他们错了”——先公正呈现对方最有力的顾虑，再拿出实质理由回应。",
        ),
        writingGenerator(
          t(
            "Write a paragraph in English that states a counterclaim fairly and then rebuts it with a reason or evidence.",
            "用英语写一个段落：公正地陈述一个反方观点，再用理由或论据反驳它。",
          ),
          counterclaimBank,
          counterCriteria,
          { minWords: 45, maxChars: 2000 },
          checkedShown(
            ["paragraph", "段落"],
            "Check that your paragraph names a genuine opposing view fairly, uses a clear pivot (*However*, *Yet*, *Even so*), and answers that specific objection with a reason or evidence.",
            "核对段落三要素：公正说出了真实存在的反对观点，使用了清晰的转折词（*However*、*Yet*、*Even so*），并针对那个具体顾虑给出了理由或论据。",
          ),
        ),
      ),
    ],
  },
  {
    id: "introductions-and-conclusions",
    title: t("Introductions and Conclusions", "开头与结尾"),
    summary: t(
      "Open an essay by drawing the reader in and stating the thesis; close it by restating the thesis and leaving a final thought.",
      "开头吸引读者并提出论点；结尾重申论点，并留下最后的思考。",
    ),
    intro: t(
      "An essay's first paragraph and last paragraph are its doorway in and doorway out. On a topic like building protected bike lanes, the opening draws the reader onto a crowded street before naming the thesis, while the closing echoes that claim in fresh words and leaves the reader picturing a safer commute.",
      "文章的第一段和最后一段是入口与出口。以修建独立自行车道为例，开头先把读者带进拥挤的街道再亮出论点，结尾则换一种说法呼应论点，并让读者看到更安全的通勤图景。",
    ),
    prerequisites: ["writing-a-thesis-statement"],
    encompasses: [{ topic: "writing-a-thesis-statement", weight: 0.4 }],
    xp: 18,
    criteria: [...introCriteria, ...conclusionCriteria].map(criterion),
    knowledgePoints: [
      point(
        "writing-an-introduction",
        t("Writing an Introduction", "写开头"),
        t(
          "An introduction moves from the reader's world to the essay's claim. It opens with a **hook**: a striking fact, a short scene, or a question that makes the reader care. A sentence or two of background follows. The thesis comes last, so the reader ends the introduction knowing exactly what the essay will prove.\n\nAvoid announcing the essay, as in *In this essay I will talk about bikes*: start with the subject itself.\n\n> **Watch out.** Do not bury the thesis in the middle of the paragraph or skip the background between the hook and the claim; the reader needs a smooth bridge into your position.",
          "开头把读者从他们的世界带到文章的论点。它以一个**引子**（hook）开始：一个惊人的事实、一个简短的场景，或一个让读者关心的问题。接着用一两句交代背景。论点放在最后，让读者读完开头就确切知道文章要证明什么。\n\n不要宣布式开头，例如 *In this essay I will talk about bikes*：要直接从话题本身写起。\n\n> **注意。**不要把论点埋在段落中间，也不要省去引子与论点之间的背景过渡；读者需要一座平顺的桥走向你的立场。",
        ),
        writingGenerator(
          t(
            "Write the introduction in English: a hook, a little background, and a thesis at the end.",
            "用英语写开头：引子、少量背景，最后是论点。",
          ),
          introBank,
          introCriteria,
          { minWords: 35, maxChars: 1500 },
          checkedShown(
            ["introduction", "开头"],
            "Read the first and last sentences side by side: the first should pull the reader into the topic without saying 'In this essay', and the last should state the thesis clearly enough to guide the whole essay.",
            "把第一句和最后一句并排读一遍：第一句应直接把读者带入话题而非说“在这篇文章里”，最后一句则应清楚亮出统领全文的论点。",
          ),
        ),
      ),
      point(
        "writing-a-conclusion",
        t("Writing a Conclusion", "写结尾"),
        t(
          "A conclusion moves the other way, from the essay back to the reader's world. It restates the thesis **in new words** and sums up the reasons briefly, without new evidence. Then it leaves a **final thought**: why the issue matters, what should happen next, or what the future could look like.\n\nCopying the thesis word for word, or ending with *That is the end of my essay*, wastes the last thing the reader sees.\n\n> **Watch out.** Do not introduce a brand-new statistic or reason in the conclusion; new evidence belongs in a body paragraph, not at the exit.",
          "结尾方向相反，从文章回到读者的世界。它**换一种说法**重申论点，并简要总结理由，不再加入新的论据。然后留下**最后的思考**：这个问题为什么重要、接下来应该怎么做，或者未来可能是什么样子。\n\n逐字照抄论点，或以 *That is the end of my essay* 收尾，都浪费了读者最后看到的地方。\n\n> **注意。**不要在结尾里突然加入全新的数据或理由；新论据应该放在主体段落，而不是出口处。",
        ),
        writingGenerator(
          t(
            "Write the conclusion in English: restate the thesis in new words, then leave a final thought.",
            "用英语写结尾：换一种说法重申论点，然后留下最后的思考。",
          ),
          conclusionBank,
          conclusionCriteria,
          { minWords: 35, maxChars: 1500 },
          checkedShown(
            ["conclusion", "结尾"],
            "Compare the conclusion with the prompt's thesis: the claim should be rephrased rather than copied word for word, no new argument should appear, and the last sentence should look outward to why the issue matters.",
            "把结尾和题干里的论点对照一遍：观点应换用新措辞而不是逐字照抄，不要冒出新论据，最后一句应向外延伸，点明这件事为何重要。",
          ),
        ),
      ),
    ],
  },
  {
    id: "revising-a-draft",
    title: t("Revising a Draft", "修改草稿"),
    summary: t(
      "Find what a draft paragraph is missing and rewrite it so it does its job, keeping its point.",
      "找出草稿段落缺少什么，改写它使其发挥作用，同时保留它的观点。",
    ),
    intro: t(
      "Suppose a draft paragraph argues for a school garden, then suddenly spends two sentences complaining about cafeteria pizza. Fixing commas will not save it — revising means cutting the drift, adding the missing explanation, and rebuilding the paragraph so every sentence backs the main point.",
      "假如一段草稿在论证修建校园菜园，却突然用两句话抱怨食堂的披萨。只改逗号救不了它——修改意味着删去跑题的内容、补上缺失的解释，并重新组织段落，让每一句都服务于核心观点。",
    ),
    prerequisites: ["writing-an-evidence-paragraph"],
    encompasses: [{ topic: "writing-an-evidence-paragraph", weight: 0.3 }],
    xp: 20,
    criteria: revisionCriteria.map(criterion),
    knowledgePoints: [
      point(
        "fixing-what-is-missing",
        t("Fixing What Is Missing", "补上缺少的部分"),
        t(
          "Revising is more than fixing spelling. Read the draft as a stranger would, and ask what stops it from working: no clear topic sentence, a sentence off the point, evidence with no explanation, vague words, or ideas out of order. Then rewrite to fix that problem, while keeping the paragraph's point.\n\nA revision may add, cut, move or replace whole sentences. Correcting a few words is editing, and it rarely fixes a paragraph that does not work.\n\n> **Watch out.** Do not just swap a few synonyms and leave the named flaw untouched — and do not throw away the draft's original claim while fixing it.",
          "修改不只是改拼写。像陌生人一样读草稿，问问是什么让它不起作用：没有清楚的主题句、有离题的句子、论据没有解释、用词含糊，或者顺序混乱。然后改写以解决这个问题，同时保留段落的观点。\n\n修改可以增加、删去、移动或替换整个句子。只改几个词是校对，很少能挽救一个不起作用的段落。\n\n> **注意。**不要只换几个近义词而把指出的毛病原样留着，也不要在修改时把草稿原本的观点丢掉。",
        ),
        writingGenerator(
          t(
            "Read the draft paragraph, then rewrite it in English so that it fixes the problem named.",
            "阅读草稿段落，然后用英语改写它，解决所指出的问题。",
          ),
          revisionBank,
          revisionCriteria,
          { minWords: 35, maxChars: 2000 },
          checkedShown(
            ["revision", "修改稿"],
            "Check the revision against two tests: first, confirm the draft's original main point is still intact; second, verify that the specific flaw named in the prompt is completely gone.",
            "用两条标准检验修改稿：第一，确认草稿原本的核心观点仍然保留；第二，确认题干指出的那处毛病已经彻底解决。",
          ),
        ),
      ),
    ],
  },
];
