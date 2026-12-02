// Grade 4, SL.4.4: report on a topic in an organized manner, with facts and descriptive details that support the main
// ideas, at an understandable pace. The learner presents from notes sorted into points, as an outline gives them.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Present a report on how the heart works.",
    source:
      "Main idea: the heart pumps blood all around the body.\nPoint 1, what it is: a muscle about the size of a fist, with four chambers\nPoint 2, what it does: pushes blood through blood vessels, carrying oxygen\nPoint 3, how hard it works: beats about 100,000 times a day",
    model:
      "Your heart is a pump that sends blood all around your body. Let me explain how it works. First, what is the heart? It is a muscle about the size of your fist, and inside it has four rooms called chambers. Second, what does it do? Each time it squeezes, it pushes blood through tubes called blood vessels. The blood carries oxygen to every part of you. Third, the heart works very hard. It beats about 100,000 times every single day, even while you sleep. So the next time you feel your heartbeat, remember the tireless pump inside your chest.",
  },
  {
    task: "Present a report on wind energy.",
    source:
      "Main idea: wind can make electricity.\nPoint 1, how: wind turns the blades of a turbine, which spins a generator\nPoint 2, good side: wind will not run out and makes no smoke\nPoint 3, problem: when the wind stops, the turbines stop",
    model:
      "Did you know that wind can light up your house? My report is about wind energy. First, here is how it works. Wind pushes the huge blades of a wind turbine and makes them turn. The turning blades spin a machine called a generator, and the generator makes electricity. Next, wind energy has a big good side. Wind will never run out, and turbines make no smoke. However, there is a problem. When the wind stops blowing, the turbines stop too, so we need other kinds of power as well. Wind energy is clean, but it works best as one part of a team.",
  },
  {
    task: "Present a report on earthquakes.",
    source:
      "Main idea: earthquakes happen when parts of the Earth's crust move.\nPoint 1, cause: the crust is broken into huge plates that slowly move; when they slip, the ground shakes\nPoint 2, measuring: scientists use instruments called seismometers\nPoint 3, staying safe: buildings can be made to sway without falling",
    model:
      "Imagine the ground under your feet suddenly shaking. That is an earthquake, and my report explains why it happens. First, the cause. The Earth's outer layer, the crust, is broken into giant pieces called plates. The plates move very slowly. When two plates get stuck and then suddenly slip, the ground shakes. Second, scientists measure earthquakes with instruments called seismometers, which record how strong the shaking is. Third, people can stay safer. Engineers design buildings that sway instead of falling down. Earthquakes are powerful, but understanding them helps keep people safe.",
  },
  {
    task: "Present a report on how a boy became a knight in the Middle Ages.",
    source:
      "Main idea: becoming a knight took many years of training.\nPoint 1, page: began at about age seven, serving in a lord's castle\nPoint 2, squire: at about fourteen, cared for a knight's armor and horse and learned to fight\nPoint 3, knight: at about twenty-one, was knighted and promised to follow the code of chivalry",
    model:
      "In the Middle Ages, nobody became a knight overnight. It took about fourteen years of training. The first step was being a page. At about age seven, a boy went to live in a lord's castle, where he served meals and learned good manners. The second step was being a squire. At about fourteen, he took care of a knight's armor and horse and learned to fight with a sword. The last step came at about twenty-one, when he was knighted. He promised to follow the code of chivalry, to be brave, loyal and fair. Becoming a knight was a long journey.",
  },
  {
    task: "Present a report on how castles were built to keep people safe.",
    source:
      "Main idea: every part of a castle was made for defense.\nPoint 1, place and walls: often built on hills, with thick stone walls\nPoint 2, water and gate: a moat around it and a drawbridge that could be raised\nPoint 3, last safe place: the keep, the strongest tower",
    model:
      "A castle was more than a big house. Every part of it was built to keep people safe. First, think about where castles stood. Many were built on hills, so guards could see enemies coming from far away. Their stone walls were very thick and hard to break. Second, many castles had a moat, a ditch filled with water, all around them. The only way in was a drawbridge, which could be pulled up. Third, if enemies got inside, people ran to the keep, the strongest tower of the castle. From the hill to the keep, castles were built for defense.",
  },
  {
    task: "Present a report on the Silk Road.",
    source:
      "Main idea: the Silk Road connected faraway lands.\nPoint 1, what it was: a network of trade routes between China and the Mediterranean Sea\nPoint 2, goods: silk, spices and paper traveled, often by camel caravans\nPoint 3, ideas: religions, inventions and stories traveled too",
    model:
      "Long ago, a road made of many roads tied the world together. It was called the Silk Road. First, what was it? The Silk Road was a network of trade routes that stretched from China all the way to the Mediterranean Sea. Second, traders carried goods along it. Silk, spices and paper moved across deserts and mountains, often on the backs of camels in long caravans. Third, it was not only goods that traveled. Ideas, religions, inventions and stories spread along the routes too. The Silk Road shows how trade brought people and ideas together.",
  },
  {
    task: "Present a report on glaciers.",
    source:
      "Main idea: glaciers are slow rivers of ice that shape the land.\nPoint 1, how they form: where more snow falls than melts, it packs into ice\nPoint 2, how they move: they slide slowly downhill, carving valleys\nPoint 3, why they matter: most of the world's fresh water is frozen in glaciers and ice sheets",
    model:
      "What is a river that flows so slowly you cannot see it move? It is a glacier, and glaciers shape our land. First, here is how a glacier forms. In some cold places, more snow falls each winter than melts each summer. Year after year, the snow packs down into thick ice. Second, glaciers move. Their great weight makes them slide slowly downhill, and as they go, they scrape the ground and carve deep valleys. Third, glaciers matter to us all, because most of the world's fresh water is frozen in glaciers and ice sheets. Glaciers are slow, but they are mighty.",
  },
  {
    task: "Present a report on the human skeleton.",
    source:
      "Main idea: the skeleton holds us up and protects us.\nPoint 1, how many bones: an adult has 206; babies are born with more, which join together\nPoint 2, biggest and smallest: the thigh bone is the longest; the smallest is in the ear\nPoint 3, protection: the skull guards the brain and the ribs guard the heart and lungs",
    model:
      "Without bones, you would flop like a jellyfish. My report is about the human skeleton. First, how many bones do you have? An adult has 206 bones. Babies are born with even more, but some of them join together as they grow. Second, bones come in all sizes. The longest bone is the thigh bone, and the smallest is a tiny bone inside your ear. Third, the skeleton protects you. Your skull is like a helmet for your brain, and your ribs make a cage around your heart and lungs. Your skeleton keeps you standing tall and safe.",
  },
  {
    task: "Present a report on solar energy.",
    source:
      "Main idea: sunlight can be turned into electricity.\nPoint 1, how: solar panels change sunlight into electricity\nPoint 2, good side: sunlight is free and will not run out\nPoint 3, problem and fix: panels make no power at night, so batteries store extra power",
    model:
      "Every day, the Sun sends us more energy than we could ever use. My report is about solar energy. First, how do we catch it? Solar panels, like the ones you see on some roofs, change sunlight straight into electricity. Second, solar energy has a big good side. Sunlight is free, and it will not run out. However, there is one problem. Solar panels make no power at night. To fix this, people use batteries that store extra power during the day. With panels and batteries together, sunshine can power a home day and night.",
  },
  {
    task: "Present a report on coral reefs.",
    source:
      "Main idea: coral reefs are busy underwater cities built by tiny animals.\nPoint 1, builders: corals are tiny animals that build hard skeletons\nPoint 2, biggest reef: the Great Barrier Reef near Australia is over 2,000 kilometers long\nPoint 3, in danger: water that gets too warm makes corals turn white and can kill them",
    model:
      "Under warm, clear seas there are cities full of color. They are coral reefs, and my report is about them. First, who builds a reef? Not people, but tiny animals called corals. They build hard skeletons, and over many years the skeletons pile up into a reef. Second, the biggest reef in the world is the Great Barrier Reef near Australia. It is over 2,000 kilometers long, longer than many countries are wide. Third, reefs are in danger. When ocean water gets too warm, corals turn white and can die. Coral reefs are beautiful, and they need our care.",
  },
  {
    task: "Present a report on fossils.",
    source:
      "Main idea: fossils tell us about life long ago.\nPoint 1, what they are: remains or traces of living things from long ago, such as bones, shells or footprints\nPoint 2, how they form: buried in mud or sand that slowly turns into rock\nPoint 3, who studies them: scientists called paleontologists",
    model:
      "How do we know what dinosaurs looked like? We learn from fossils. My report explains what fossils are. First, a fossil is what is left of a plant or animal from long ago. It can be a bone or a shell, or even a footprint. Second, here is how a fossil forms. A living thing dies and gets buried in mud or sand. Over millions of years, the mud slowly turns into rock, and the shape is saved inside. Third, the scientists who study fossils are called paleontologists. Fossils are like clues that let us read the story of the Earth.",
  },
  {
    task: "Present a report on the printing press.",
    source:
      "Main idea: the printing press changed how people shared knowledge.\nPoint 1, before: books were copied by hand, which took months\nPoint 2, the invention: around 1450 in Germany, Johannes Gutenberg printed with movable metal letters\nPoint 3, after: books became cheaper and more people learned to read",
    model:
      "One invention changed the way the whole world learned. It was the printing press. First, think about books before it. Each book was copied by hand, letter by letter, and one book could take months to finish. Books were rare and very expensive. Second, around 1450 in Germany, a man named Johannes Gutenberg built a printing press with movable metal letters. It could print many pages quickly. Third, everything changed after that. Books became cheaper, so more people could buy them and learn to read. The printing press helped knowledge spread faster than ever before.",
  },
  {
    task: "Present a report on why recycling matters.",
    source:
      "Main idea: recycling turns old things into new things and saves resources.\nPoint 1, cans: aluminum cans can be recycled again and again\nPoint 2, paper: recycling paper means fewer trees are cut down\nPoint 3, energy: making a can from old cans uses far less energy than from new metal",
    model:
      "What happens to a can after you throw it away? If you recycle it, it can come back as a new can. My report is about why recycling matters. First, aluminum cans can be recycled again and again, without ever wearing out. Second, recycling paper helps forests, because fewer trees need to be cut down to make new paper. Third, recycling saves energy. Making a can from old cans uses far less energy than making one from brand new metal. When we recycle, we save metal, trees and energy, so recycling is worth the effort.",
  },
  {
    task: "Present a report on tornadoes.",
    source:
      "Main idea: tornadoes are the most violent winds on Earth.\nPoint 1, what they are: spinning columns of air that reach from a thunderstorm to the ground\nPoint 2, where: the United States has more tornadoes than any other country\nPoint 3, safety: during a warning, go to a basement or an inside room without windows",
    model:
      "A tornado is the most violent wind on Earth. My report explains what tornadoes are and how to stay safe. First, a tornado is a spinning column of air that stretches from a thunderstorm cloud all the way down to the ground. Its winds can tear roofs off houses. Second, tornadoes happen in many places, but the United States has more of them than any other country. Third, if there is a tornado warning, you should go to a basement or to an inside room with no windows. Tornadoes are dangerous, but knowing what to do keeps people safe.",
  },
  {
    task: "Present a report on the planet Saturn.",
    source:
      "Main idea: Saturn is a giant planet full of surprises.\nPoint 1, place and size: sixth planet from the Sun and the second largest\nPoint 2, rings: made of pieces of ice and rock\nPoint 3, moons: it has many moons; Titan is the biggest",
    model:
      "Saturn may be the most beautiful planet in our solar system, and it is full of surprises. First, where is it? Saturn is the sixth planet from the Sun, and it is the second largest planet, after Jupiter. Second, Saturn is famous for its rings. They look solid, but they are really made of countless pieces of ice and rock, some as small as dust and some as big as houses. Third, Saturn has many moons. The biggest one is called Titan. With its giant size, shining rings and many moons, Saturn is a planet worth studying.",
  },
  {
    task: "Present a report on how bees help plants.",
    source:
      "Main idea: bees help plants make fruit and seeds.\nPoint 1, pollen: bees carry pollen from flower to flower\nPoint 2, fruit: pollen helps flowers turn into fruit and seeds\nPoint 3, our food: many of the fruits and vegetables we eat need pollinators like bees",
    model:
      "Bees do much more than make honey. They help plants grow fruit. First, when a bee visits a flower to drink nectar, yellow dust called pollen sticks to its fuzzy body. When it flies to the next flower, it carries the pollen along. Second, that pollen is what a flower needs to make fruit and seeds. Without it, an apple blossom would never become an apple. Third, this matters for our food. Many fruits and vegetables we eat, like apples, cherries and cucumbers, need pollinators like bees. So the next time you see a bee, thank it for your lunch.",
  },
  {
    task: "Present a report on how your body digests food.",
    source:
      "Main idea: digestion breaks food down so the body can use it.\nPoint 1, mouth: teeth chew and saliva starts breaking food down\nPoint 2, stomach: muscles squeeze and acids break food down more\nPoint 3, small intestine: a long tube, about 6 meters, where nutrients pass into the blood",
    model:
      "Where does your sandwich go after you swallow it? It takes a long trip through your body called digestion. First, digestion starts in your mouth. Your teeth chew the food into small pieces, and your saliva starts breaking it down. Second, the food slides down to your stomach. There, strong muscles squeeze it, and acids break it into a thick soup. Third, the food moves into the small intestine, a long tube of about six meters. Here, the good parts, called nutrients, pass into your blood. Digestion turns your lunch into energy for your whole body.",
  },
  {
    task: "Present a report on the migration of monarch butterflies.",
    source:
      "Main idea: monarch butterflies make one of the longest trips of any insect.\nPoint 1, the trip: in fall, monarchs from Canada and the United States fly to the mountains of Mexico, up to about 4,800 kilometers\nPoint 2, winter: millions cluster together on fir trees\nPoint 3, return: the trip back north takes several generations",
    model:
      "A butterfly weighs less than a paper clip, yet monarchs make one of the longest trips of any insect. First, the trip. Every fall, monarchs from Canada and the United States fly south to the mountains of Mexico. Some fly up to about 4,800 kilometers. Second, when they arrive, millions of monarchs cluster together on fir trees to stay warm all winter. The trees look orange with butterflies. Third, in spring they head back north, but no single butterfly finishes the round trip. It takes several generations. The monarch migration is one of nature's great wonders.",
  },
  {
    task: "Present a report on lighthouses.",
    source:
      "Main idea: lighthouses keep ships safe.\nPoint 1, purpose: tall towers with bright lights that warn ships of rocks and show the way to harbor\nPoint 2, signals: each lighthouse has its own pattern of flashes\nPoint 3, keepers: keepers once tended the lamps; today most lighthouses run on their own",
    model:
      "On a dark, stormy night at sea, a single light can save a ship. That light comes from a lighthouse. First, a lighthouse is a tall tower with a bright light on top. It warns sailors about dangerous rocks and shows them the way into the harbor. Second, every lighthouse has its own pattern of flashes, so sailors can tell which one they are looking at. Third, lighthouse keepers once lived in the towers and kept the lamps burning all night. Today most lighthouses run on their own. For hundreds of years, lighthouses have guided sailors home.",
  },
  {
    task: "Present a report on the invention of paper.",
    source:
      "Main idea: paper was invented in China and spread around the world.\nPoint 1, before paper: people in China wrote on bamboo strips and silk\nPoint 2, invention: around the year 105, Cai Lun improved paper made from tree bark, rags and plants\nPoint 3, spread: papermaking traveled west along trade routes to the Middle East and Europe",
    model:
      "Look at the page in front of you. Paper seems simple, but its story began in China about two thousand years ago. First, before paper, people in China wrote on strips of bamboo, which were heavy, or on silk, which cost a lot. Second, around the year 105, an official named Cai Lun improved a way to make paper from tree bark, old rags and plants. It was light and cheap. Third, over hundreds of years, papermaking traveled west along trade routes to the Middle East and then to Europe. That invention from China changed writing everywhere.",
  },
];

/** talkGrade4 is the talk of grade 4: presenting an organized report. */
export const talkGrade4: TalkSpec = {
  id: "presenting-a-report-grade-4",
  title: t("Presenting a Report", "做报告"),
  summary: t(
    "Present a report aloud from an outline: state the main idea, take the points in order, support each with facts, and conclude.",
    "根据提纲开口做报告：说出中心意思，按顺序讲各个要点，每个要点用事实支持，最后总结。",
  ),
  intro: t(
    "Kai presents on volcanoes: *Volcanoes can build new land. First, melted rock rises from deep underground. Second, when it bursts out as lava, it cools into hard rock. Third, layer after layer piles up, and the islands of Hawaii grew this way. Volcanoes are destroyers, but they are builders too.* He states his **main idea**, takes his **points in order** with **first**, **second** and **third**, supports each with a **fact**, and ends with a **conclusion** that comes back to the main idea. Now you will present a report from an outline.",
    "凯讲火山：*Volcanoes can build new land. First, melted rock rises from deep underground. Second, when it bursts out as lava, it cools into hard rock. Third, layer after layer piles up, and the islands of Hawaii grew this way. Volcanoes are destroyers, but they are builders too.* 他先说出**中心意思**，用 **first**、**second**、**third** **按顺序讲要点**，每个要点都有**事实**支持，最后用回到中心意思的**结论**收尾。现在你根据提纲来做报告。",
  ),
  prerequisites: ["outlining-a-report", "choosing-a-hook"],
  criteria: ["talk-g4-main-idea", "talk-g4-organized", "talk-g4-support", "talk-g4-conclusion"],
  kp: {
    id: "point-by-point",
    title: t("Point by Point", "一个要点一个要点地讲"),
    explanation: t(
      "Open with a hook and your main idea: *Without bones, you would flop like a jellyfish. My report is about the skeleton.* Then take the points of your outline one at a time, and tell the listener when you move on: **first**, **second**, **next**, **third**. Back up each point with a fact or a detail from your notes: *An adult has 206 bones.* End with a conclusion that comes back to your main idea in new words: *Your skeleton keeps you standing tall and safe.*\n\n> **Watch out.** A listener cannot look back the way a reader can. If you jump between points, or mix two points in one, they lose the thread, so finish one point before you start the next.",
      "开头用一句吸引人的话引出中心意思：*Without bones, you would flop like a jellyfish. My report is about the skeleton.* 然后按提纲一个要点一个要点地讲，换要点时告诉听众：**first**、**second**、**next**、**third**。每个要点都用笔记里的事实或细节支持：*An adult has 206 bones.* 最后的结论换一种说法回到中心意思：*Your skeleton keeps you standing tall and safe.*\n\n> **注意。** 听的人不能像读者那样往回看。如果你在要点之间跳来跳去，或者把两个要点混在一起，他们就跟不上了，所以讲完一个要点再讲下一个。",
    ),
  },
  question: t(
    "Present your report aloud in English from the outline: state the main idea, take each point in order with a fact, and conclude.",
    "用英语根据提纲开口做报告：说出中心意思，按顺序讲每个要点并给出事实，最后总结。",
  ),
  bank,
  limits: talkLimits(60, 75),
  check: [
    "Did you state the main idea, take the points one at a time with words like first and second, back each with a fact, and end by coming back to the main idea?",
    "你说出中心意思了吗？用 first、second 这样的词一个一个讲要点了吗？每个要点都有事实支持吗？最后回到中心意思了吗？",
  ],
  anchor: "outlining-a-report",
};
