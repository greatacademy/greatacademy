// Grade 6, SL.6.4: present claims and findings, sequencing ideas logically and using pertinent descriptions, facts and
// details to accentuate the main ideas. The learner presents a claim from notes of findings.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Present a claim and the findings that support it: why did Roman roads last so long?",
    source:
      "Findings:\n- built in layers: large stones, then gravel, then sand, with paving stones on top\n- the surface was curved so rain ran off to the sides\n- the Romans built more than 80,000 kilometers of paved roads\n- some Roman roads are still used today",
    model:
      "My claim is that Roman roads lasted so long because they were built with careful engineering. Let me show you why. First, Roman roads were not just stones laid on dirt. They were built in layers: large stones at the bottom, then gravel, then sand, with flat paving stones on top. Each layer made the road stronger. Next, the Romans planned for rain. They curved the surface, so water ran off to the sides instead of soaking in and cracking the road. The results speak for themselves. The Romans built more than 80,000 kilometers of paved roads, and some are still used today. In short, smart engineering is the reason Roman roads have lasted for two thousand years.",
  },
  {
    task: "Present a claim and the findings that support it: do the continents move?",
    source:
      "Findings:\n- the coasts of South America and Africa fit together like puzzle pieces\n- fossils of the same ancient reptile are found on both continents\n- in 1912 Alfred Wegener said the continents were once joined\n- new sea floor forms at ridges in the middle of the oceans",
    model:
      "My claim is that the continents move, and that they were once joined together. The first clue is their shape. If you look at a map, the coasts of South America and Africa fit together like puzzle pieces. The second clue comes from fossils. Fossils of the same ancient reptile are found on both continents, and it could not have swum across an ocean. In 1912, a scientist named Alfred Wegener put these clues together and said the continents were once one land. Later, scientists found that new sea floor forms at ridges in the middle of the oceans, slowly pushing the continents apart. All of this evidence shows that the ground under us is always moving.",
  },
  {
    task: "Present a claim and the findings that support it: are all living things made of cells?",
    source:
      "Findings:\n- in 1665 Robert Hooke looked at cork under a microscope and named the tiny boxes cells\n- every living thing studied since is made of one or more cells\n- plant cells have walls and parts that capture sunlight\n- animal cells have no cell walls",
    model:
      "My claim is that all living things, from bacteria to blue whales, are made of cells. This idea began in 1665. A scientist named Robert Hooke looked at a thin slice of cork under a microscope and saw tiny boxes. He called them cells. Since then, every living thing scientists have studied has turned out to be made of one or more cells. Cells are not all the same, though. Plant cells have stiff walls and parts that capture sunlight, while animal cells have no walls at all. Still, both are cells. In conclusion, the cell is the basic building block of every living thing.",
  },
  {
    task: "Present a claim and the findings that support it: why did ancient Egypt grow up along the Nile?",
    source:
      "Findings:\n- the Nile flooded every year and left rich, dark soil\n- farmers grew wheat and barley in that soil\n- Egyptians based their calendar on the flood\n- most of Egypt is desert",
    model:
      "My claim is that ancient Egypt could only have grown up where it did, along the Nile River. To understand why, picture the land. Most of Egypt is desert, where almost nothing grows. But every year the Nile flooded its banks, and when the water went down, it left behind rich, dark soil. In that soil, farmers grew wheat and barley, enough to feed cities. The flood was so important that the Egyptians based their calendar on it. Their year was organized around when the river rose and fell. In short, the Nile turned a desert into a land of farms, and that made ancient Egypt possible.",
  },
  {
    task: "Present a claim and the findings that support it: why was writing invented in Mesopotamia?",
    source:
      "Findings:\n- writing called cuneiform appeared there over 5,000 years ago\n- it was pressed into wet clay with a reed, making wedge-shaped marks\n- the first texts were records of grain, animals and trade\n- scribes trained for years to learn it",
    model:
      "My claim is that writing was invented in Mesopotamia to keep track of business. The evidence starts with the oldest texts. Over 5,000 years ago, people there pressed a reed into wet clay to make wedge-shaped marks. This writing is called cuneiform. When scholars read the first texts, they found that they were not stories or poems. They were records of grain, animals and trade, like receipts. As cities grew, there was simply too much to remember. Writing became so important that scribes trained for years to learn it. So, writing began as a tool for counting, and only later became a tool for stories.",
  },
  {
    task: "Present a claim and the findings that support it: does sleep help you learn?",
    source:
      "Findings:\n- during sleep, the brain stores what was learned that day\n- teenagers need about 8 to 10 hours of sleep a night\n- people who miss sleep have trouble paying attention\n- many teenagers get less sleep than they need",
    model:
      "My claim is that sleep is one of the best study tools there is. First, consider what happens while you sleep. Your brain is not resting. It is busy storing the things you learned that day, so they are there when you need them. Second, consider what happens without sleep. People who miss sleep have trouble paying attention, so they learn less the next day too. Teenagers need about 8 to 10 hours a night, but many get much less than that. Putting these findings together, a student who stays up late to study may actually remember less. Getting enough sleep helps you learn.",
  },
  {
    task: "Present a claim and the findings that support it: is food waste a serious problem?",
    source:
      "Findings:\n- about one third of the food produced in the world is lost or wasted\n- growing food uses water, land and energy\n- food that rots in landfills gives off gases that warm the planet\n- compost turns food scraps into soil for gardens",
    model:
      "My claim is that food waste is a serious problem, but one we can help solve. Here are the findings. About one third of all the food produced in the world is lost or wasted. That is not just wasted food. Growing it used water, land and energy, so all of that is wasted too. It gets worse. When food rots in landfills, it gives off gases that warm the planet. However, there is good news. Food scraps can be turned into compost, rich soil for gardens. If our school composted its lunch scraps, we would waste less. Food waste is a big problem, and small steps can make a difference.",
  },
  {
    task: "Present a claim and the findings that support it: does exercise help students in school?",
    source:
      "Findings:\n- children and teens should be active for about 60 minutes a day\n- activity makes the heart and muscles stronger\n- active students often pay attention better in class\n- many students sit for most of the school day",
    model:
      "My claim is that exercise helps students do better in school, not only in sports. To begin with, health experts say children and teens should be active for about 60 minutes every day. Activity makes the heart and muscles stronger, and a healthy body supports a healthy brain. More importantly, active students often pay better attention in class. After running around, it is easier to sit and focus. Yet many students sit for most of the school day. These findings suggest that schools should build movement into every day, with recess and active breaks. Exercise is not a break from learning. It helps learning happen.",
  },
  {
    task: "Present a claim and the findings that support it: did the modern Olympics keep ideas from the ancient games?",
    source:
      "Findings:\n- the ancient games were held at Olympia in Greece from 776 BCE, every four years\n- the modern games began in Athens in 1896\n- the modern games are still held every four years\n- the Olympic flame is lit at Olympia",
    model:
      "My claim is that the modern Olympics kept many ideas from the ancient games of Greece. First, look at where it all started. The ancient games were held at Olympia, in Greece, beginning in 776 BCE, and they took place every four years. When the modern games began in 1896, they were held in Athens, in Greece, on purpose. Next, look at the schedule. Like the ancient games, the modern Olympics are held every four years. Finally, there is the flame. Before each Olympics, the Olympic flame is lit at Olympia and carried to the host city. From place to schedule to flame, the modern Olympics honor the ancient ones.",
  },
  {
    task: "Present a claim and the findings that support it: are earthworms important for gardens?",
    source:
      "Findings:\n- worm tunnels let air and water into the soil\n- worm castings, their waste, are rich in food for plants\n- worms eat dead leaves and break them down\n- Charles Darwin studied earthworms for years and wrote a book about them",
    model:
      "My claim is that earthworms are some of the most important workers in a garden. The first reason is their tunnels. As worms dig, they make tunnels that let air and water reach the roots of plants. The second reason is what they eat. Worms eat dead leaves and break them down. What comes out, called worm castings, is rich in the food that plants need. Even the famous scientist Charles Darwin thought worms mattered. He studied them for years and wrote a whole book about them. So, the next time you see a worm, remember that it is helping the garden grow.",
  },
  {
    task: "Present a claim and the findings that support it: where does the oxygen we breathe come from?",
    source:
      "Findings:\n- plants use sunlight, water and carbon dioxide to make food and give off oxygen\n- this process is called photosynthesis\n- tiny plant-like living things in the ocean, called phytoplankton, also do it\n- scientists estimate that ocean phytoplankton make about half of Earth's oxygen",
    model:
      "When you think of oxygen, you probably think of trees. My claim is that the ocean gives us about as much oxygen as the land. Let us start with how oxygen is made. Plants use sunlight, water and carbon dioxide to make their food, and they give off oxygen. This is called photosynthesis. But plants on land are not the only ones that do it. The ocean is full of tiny plant-like living things called phytoplankton. Scientists estimate that phytoplankton make about half of all the oxygen on Earth. In other words, every other breath you take may come from the sea.",
  },
  {
    task: "Present a claim and the findings that support it: is washing hands one of the best ways to stop illness?",
    source:
      "Findings:\n- washing with soap for about 20 seconds removes germs\n- in 1847 the doctor Ignaz Semmelweis had doctors wash their hands, and far fewer mothers died\n- germs spread when we touch our faces\n- hand washing costs very little",
    model:
      "My claim is that washing your hands is one of the best ways to stop illness. History gives us strong evidence. In 1847, a doctor named Ignaz Semmelweis noticed that many mothers in his hospital were dying of fever. He made doctors wash their hands, and far fewer mothers died. Today we know why. Germs spread when we touch something and then touch our faces. Washing with soap for about 20 seconds removes those germs. Best of all, hand washing costs very little. Something so simple can save lives, and that is why it matters so much.",
  },
  {
    task: "Present a claim and the findings that support it: why did the first cities grow up near rivers?",
    source:
      "Findings:\n- rivers gave water for drinking and for crops\n- rivers were roads for boats carrying goods\n- early cities grew along the Tigris and Euphrates, the Nile, the Indus and the Yellow River\n- floods left fertile soil",
    model:
      "My claim is that the first cities grew near rivers because rivers gave people everything they needed. Look at the map of early cities. They grew along the Tigris and Euphrates, the Nile, the Indus and the Yellow River. That is no accident. First, rivers gave water for drinking and for watering crops. Second, when rivers flooded, they left fertile soil, so farmers could grow more food than they needed. Extra food meant more people could live together in one place. Third, rivers were like roads. Boats carried goods between towns. Water, food and trade all came from rivers, and so did the first cities.",
  },
  {
    task: "Present a claim and the findings that support it: why do people live near volcanoes?",
    source:
      "Findings:\n- volcanic ash adds minerals that make soil rich\n- farms grow on the slopes of volcanoes such as Mount Etna in Italy\n- millions of people live near active volcanoes\n- scientists watch volcanoes to warn people before eruptions",
    model:
      "It seems strange that anyone would choose to live near a volcano. My claim is that people do it for one main reason: the soil. When a volcano erupts, its ash falls on the land and adds minerals, and over time that makes the soil very rich. That is why farms cover the slopes of volcanoes like Mount Etna in Italy. As a result, millions of people around the world live near active volcanoes. The danger is real, but people are not left unprotected. Scientists watch volcanoes closely so they can warn people before an eruption. Rich soil and careful watching explain why people live in the shadow of volcanoes.",
  },
  {
    task: "Present a claim and the findings that support it: should every cyclist wear a helmet?",
    source:
      "Findings:\n- a helmet absorbs the force of a hit to the head\n- studies find that helmets greatly lower the risk of serious head injury\n- a head injury can affect a person for life\n- a helmet must fit snugly to work",
    model:
      "My claim is that every cyclist, of every age, should wear a helmet. Let me explain the evidence. A helmet works by absorbing the force of a hit, so less of it reaches your head. Studies of bike crashes find that helmets greatly lower the risk of a serious head injury. That matters, because a head injury can affect a person for the rest of their life. There is one condition, though. A helmet only works if it fits snugly and is buckled. A loose helmet can slip off. In conclusion, a helmet that fits is a small thing that protects something very big.",
  },
  {
    task: "Present a claim and the findings that support it: should people stop using screens before bed?",
    source:
      "Findings:\n- the body makes a substance called melatonin that helps us feel sleepy\n- light from screens can delay melatonin\n- videos and games keep the brain excited\n- experts suggest turning off screens about an hour before bed",
    model:
      "My claim is that people should put away their screens about an hour before bed. Here is why. At night, your body makes a substance called melatonin, which helps you feel sleepy. But light from phones and tablets can delay melatonin, so your body thinks it is still daytime. On top of that, videos and games keep your brain excited, which makes it even harder to fall asleep. That is why experts suggest turning off screens about an hour before bed. Reading a paper book or talking with your family is a better way to wind down. Less screen time at night means better sleep.",
  },
  {
    task: "Present a claim and the findings that support it: is fresh water rarer than it seems?",
    source:
      "Findings:\n- about 97 percent of Earth's water is salty ocean water\n- only about 3 percent is fresh water\n- most fresh water is frozen in ice or deep underground\n- less than 1 percent of Earth's water is easy for people to use",
    model:
      "Our planet looks blue from space, so it seems we have plenty of water. My claim is that fresh water is much rarer than it seems. Here are the numbers. About 97 percent of Earth's water is salty ocean water, which we cannot drink. Only about 3 percent is fresh. And most of that fresh water is frozen in ice or hidden deep underground. In the end, less than 1 percent of all the water on Earth is easy for people to use. That small amount has to be shared by every person, farm and factory. That is why saving fresh water matters so much.",
  },
  {
    task: "Present a claim and the findings that support it: were Roman engineers skilled at moving water?",
    source:
      "Findings:\n- aqueducts carried water from the hills to cities\n- they used gravity, sloping very gently downhill the whole way\n- the city of Rome was served by eleven aqueducts\n- one ancient aqueduct still feeds the Trevi Fountain in Rome",
    model:
      "My claim is that Roman engineers were masters at moving water. Their aqueducts are the proof. An aqueduct was a channel that carried water from the hills to a city, sometimes for many kilometers. The Romans had no pumps, so they used gravity. They built each aqueduct to slope very gently downhill the whole way, so the water kept flowing without spilling over or stopping. This took careful measuring over long distances. The city of Rome alone was served by eleven aqueducts. Amazingly, one ancient aqueduct still feeds the Trevi Fountain today. That kind of lasting work shows how skilled Roman engineers were.",
  },
  {
    task: "Present a claim and the findings that support it: was democracy in ancient Athens a democracy for everyone?",
    source:
      "Findings:\n- Athens began its democracy about 2,500 years ago\n- citizens voted on laws themselves, in a large assembly\n- women could not vote\n- enslaved people and foreigners could not vote",
    model:
      "Ancient Athens is called the birthplace of democracy. My claim is that it was an important beginning, but it was not a democracy for everyone. On one hand, Athens did something new. About 2,500 years ago, its citizens began voting on laws themselves, gathered in a large assembly. Ordinary citizens had a real voice. On the other hand, many people were left out. Women could not vote. Enslaved people could not vote, and neither could foreigners who lived in the city. So only a small part of the people of Athens had a say. Athenian democracy planted an idea, but it took centuries for that idea to include everyone.",
  },
  {
    task: "Present a claim and the findings that support it: does reading for fun make you a stronger reader?",
    source:
      "Findings:\n- studies link reading for fun with stronger reading skills\n- reading builds vocabulary, because books use words we rarely say\n- 20 minutes a day adds up to over 120 hours a year\n- readers choose more books when they enjoy reading",
    model:
      "My claim is that reading for fun is one of the best ways to become a stronger reader. Studies link reading for fun with stronger reading skills. One reason is vocabulary. Books use many words we rarely say out loud, so readers meet new words all the time. Another reason is time. Just 20 minutes a day adds up to over 120 hours in a year, and that is a lot of practice. Finally, enjoyment keeps it going. When people enjoy reading, they choose more books, and the more they read, the better they get. So, reading for fun is not just fun. It builds strong readers.",
  },
];

/** talkGrade6 is the talk of grade 6: presenting claims and findings. */
export const talkGrade6: TalkSpec = {
  id: "presenting-claims-and-findings",
  title: t("Presenting Claims and Findings", "陈述观点与发现"),
  summary: t(
    "Present a claim aloud with the findings that support it, in an order where each part builds on the one before, and conclude.",
    "开口陈述一个观点和支持它的发现，前后衔接、层层递进，最后得出结论。",
  ),
  intro: t(
    "Leo presents: *My claim is that the Great Wall was built over many centuries, not all at once. The first walls went up more than two thousand years ago. Later dynasties joined and extended them. The parts tourists visit today were mostly built hundreds of years after that. So the Wall is the work of many ages.* He states his **claim**, gives **findings** in an order where **each builds on the last**, and draws a **conclusion** from them. Now you will present a claim and its findings.",
    "利奥陈述：*My claim is that the Great Wall was built over many centuries, not all at once. The first walls went up more than two thousand years ago. Later dynasties joined and extended them. The parts tourists visit today were mostly built hundreds of years after that. So the Wall is the work of many ages.* 他先说出**观点**，再按**层层递进**的顺序给出**发现**，最后由它们得出**结论**。现在你来陈述一个观点和它的发现。",
  ),
  prerequisites: ["choosing-relevant-reasons", "transitions-between-ideas"],
  criteria: ["talk-g6-claim", "talk-g6-evidence", "talk-g6-sequence", "talk-g6-conclusion"],
  kp: {
    id: "claim-then-findings",
    title: t("A Claim, Then the Findings", "先说观点，再讲发现"),
    explanation: t(
      "Begin with your claim, the one sentence you want listeners to remember: *My claim is that Roman roads lasted because of careful engineering.* Then give the findings that support it, in an order that builds: how the roads were made, then why that design worked, then the results. Use pertinent details, the ones that bear on the claim, and leave out the rest. Tie each finding to the claim as you go: *Each layer made the road stronger.* End with a conclusion that follows from what you showed: *Smart engineering is why they lasted.*\n\n> **Watch out.** A finding that is true but beside the point weakens a talk. If the claim is about why roads lasted, how long it took to march on them does not belong.",
      "先说出你的观点，也就是你希望听众记住的那一句话：*My claim is that Roman roads lasted because of careful engineering.* 然后按递进的顺序给出支持它的发现：路是怎样修的，这种设计为什么管用，最后是结果。选用切题的细节，也就是和观点有关的，其余的不要。边讲边把每个发现和观点联系起来：*Each layer made the road stronger.* 最后得出一个由你所讲内容推出的结论：*Smart engineering is why they lasted.*\n\n> **注意。** 一个发现即使是真的，只要偏离主题，就会削弱演讲。如果观点是道路为什么耐用，那么在路上行军要走多久就不该放进来。",
    ),
  },
  question: t(
    "Present your claim aloud in English with the findings that support it, in an order that builds, and conclude.",
    "用英语开口陈述你的观点和支持它的发现，层层递进，最后得出结论。",
  ),
  bank,
  limits: talkLimits(80, 90),
  check: [
    "Did you state your claim first, give pertinent findings in an order where each builds on the one before, and end with a conclusion that follows from them?",
    "你一开始就说出观点了吗？给出的发现切题、而且层层递进吗？最后的结论是由这些发现推出来的吗？",
  ],
  anchor: "choosing-relevant-reasons",
};
