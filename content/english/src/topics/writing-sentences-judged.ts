// Writing: sentences written by the learner and judged by a model for their meaning (W2).

import { type CriterionSpec, type TopicDef, t } from "@ga/content";
import { criterionById, point, type WritingItem, writingGenerator } from "@ga/subject-english";

const criterion = (id: string): CriterionSpec => {
  const found = criterionById(id);
  if (!found) throw new Error(`unknown criterion ${id}`);
  return found;
};

const limits = { minWords: 6, maxChars: 300 };

const checkedShown = (checkEn: string, checkZh: string) => (model: string) =>
  t(`One good sentence:\n\n> ${model}\n\n**Check.** ${checkEn}`, `一个好的句子：\n\n> ${model}\n\n**检验。**${checkZh}`);

/** becauseBank asks for a reason that explains a short sentence. */
const becauseBank: readonly WritingItem[] = [
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Maya wore her raincoat.",
    model: "Maya wore her raincoat because dark clouds were filling the sky.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The baby started to cry.",
    model: "The baby started to cry because the loud thunder woke him up.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The store closed early.",
    model: "The store closed early because a storm was coming.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Leo practiced the piano every evening.",
    model: "Leo practiced the piano every evening because his concert was only a week away.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The plants on the windowsill grew tall.",
    model: "The plants on the windowsill grew tall because they got sunlight all day.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "We could not play outside at break.",
    model: "We could not play outside at break because the field was covered in mud.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The bridge was closed to cars.",
    model: "The bridge was closed to cars because workers were repairing a crack.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Grandpa keeps a flashlight by his bed.",
    model: "Grandpa keeps a flashlight by his bed because the power sometimes goes out at night.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The dog hid under the bed.",
    model: "The dog hid under the bed because the fireworks outside were so loud.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Our class cheered.",
    model: "Our class cheered because the principal gave us an extra recess.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Grandpa put on his reading glasses.",
    model: "Grandpa put on his reading glasses because the letters on the map were tiny.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The pond froze solid.",
    model: "The pond froze solid because the temperature stayed below zero all week.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Sofia packed an extra sandwich.",
    model: "Sofia packed an extra sandwich because her friend often forgets his lunch.",
  },

  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The library was very quiet.",
    model: "The library was very quiet because everyone was studying for exams.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Grandpa fixed the old fence.",
    model: "Grandpa fixed the old fence because the goats kept getting into the garden.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The cat hid under the bed.",
    model: "The cat hid under the bed because the vacuum cleaner was so loud.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "We moved our picnic indoors.",
    model: "We moved our picnic indoors because a cold wind started to blow.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Ava put on her glasses.",
    model: "Ava put on her glasses because she could not read the sign across the room.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "The farmer woke up early.",
    model: "The farmer woke up early because the cows needed milking before sunrise.",
  },
  {
    task: "Expand this sentence with because and a reason of your own.",
    source: "Our class cheered loudly.",
    model: "Our class cheered loudly because we had won the reading contest.",
  },
];

/** butBank asks for a contrast or a limit that follows a short sentence. */
const butBank: readonly WritingItem[] = [
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The test was long.",
    model: "The test was long, but most of the questions were easy.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "Our team played well.",
    model: "Our team played well, but we still lost by one goal.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The puppy is small.",
    model: "The puppy is small, but he can pull hard on his leash.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "I studied for the spelling quiz.",
    model: "I studied for the spelling quiz, but I forgot how to spell one word.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The museum was crowded.",
    model: "The museum was crowded, but we still saw the dinosaur bones up close.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The soup smelled delicious.",
    model: "The soup smelled delicious, but it was far too hot to eat.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "Sara wanted to join the swim team.",
    model: "Sara wanted to join the swim team, but practice was at the same time as her music lessons.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The old car is slow.",
    model: "The old car is slow, but it has never broken down.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The puppy was tiny.",
    model: "The puppy was tiny, but it barked louder than any dog on the street.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "We left home early.",
    model: "We left home early, but heavy traffic made us late anyway.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The soup smelled delicious.",
    model: "The soup smelled delicious, but it was far too salty to eat.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "Ben wanted to play outside.",
    model: "Ben wanted to play outside, but his homework was not finished yet.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The old bike was rusty.",
    model: "The old bike was rusty, but it still rode smoothly down the hill.",
  },

  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The puppy was small.",
    model: "The puppy was small, but it could run faster than any of us.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "Sam wanted to go swimming.",
    model: "Sam wanted to go swimming, but the pool was closed for repairs.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The mountain path was steep.",
    model: "The mountain path was steep, but the view from the top was worth it.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "Lena studied hard for the quiz.",
    model: "Lena studied hard for the quiz, but she still missed two questions.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The old car was rusty.",
    model: "The old car was rusty, but its engine still ran smoothly.",
  },
  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "We waited for the bus.",
    model: "We waited for the bus, but it never came.",
  },

  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "The gift box was very big.",
    model: "The gift box was very big, but there was only a tiny ring inside.",
  },

  {
    task: "Expand this sentence with but and a contrast of your own.",
    source: "My brother is very young.",
    model: "My brother is very young, but he can already read short books.",
  },
];

/** soBank asks for a result that follows from a short sentence. */
const soBank: readonly WritingItem[] = [
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The road was covered in ice.",
    model: "The road was covered in ice, so the buses drove very slowly.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "Nadia forgot her lunch at home.",
    model: "Nadia forgot her lunch at home, so her friend shared a sandwich with her.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The library got a hundred new books.",
    model: "The library got a hundred new books, so the librarians built another shelf.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "It had not rained for two months.",
    model: "It had not rained for two months, so the town asked people to save water.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The power went out during dinner.",
    model: "The power went out during dinner, so we lit candles and ate in the dark.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "Ben missed the last bus.",
    model: "Ben missed the last bus, so he called his mother to pick him up.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The class wanted to help the animal shelter.",
    model: "The class wanted to help the animal shelter, so they collected old blankets and towels.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "My little sister is afraid of the dark.",
    model: "My little sister is afraid of the dark, so she sleeps with a night light.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The power went out.",
    model: "The power went out, so we read our books by candlelight.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "Mia forgot her umbrella.",
    model: "Mia forgot her umbrella, so she was soaked by the time she got home.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The library had a new mystery book.",
    model: "The library had a new mystery book, so I put my name on the waiting list.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The river rose after the storm.",
    model: "The river rose after the storm, so the park by the bank was closed.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "Our team practiced every afternoon.",
    model: "Our team practiced every afternoon, so we were ready for the final game.",
  },

  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The river flooded the bridge.",
    model: "The river flooded the bridge, so we had to take the long road around.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "Omar lost his house key.",
    model: "Omar lost his house key, so he waited on the porch until his mother came home.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The movie was sold out.",
    model: "The movie was sold out, so we went to the park instead.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The plants did not get any water.",
    model: "The plants did not get any water, so their leaves turned brown.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The baby was sleeping.",
    model: "The baby was sleeping, so we whispered in the kitchen.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "Our teacher was sick today.",
    model: "Our teacher was sick today, so a substitute read us a story.",
  },
  {
    task: "Expand this sentence with so and a result of your own.",
    source: "The batteries in the flashlight died.",
    model: "The batteries in the flashlight died, so we lit a candle.",
  },
];

/** pairBank asks for two sentences joined into one in any way that keeps their meaning. */
const pairBank: readonly WritingItem[] = [
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The kite rose high into the sky. The wind was strong.",
    model: "Because the wind was strong, the kite rose high into the sky.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "Mr. Diaz teaches science. He grows tomatoes in the school garden.",
    model: "Mr. Diaz, who teaches science, grows tomatoes in the school garden.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The river flooded the fields. The farmers lost their crops.",
    model: "The river flooded the fields, so the farmers lost their crops.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "Rosa is my cousin. She won the spelling contest.",
    model: "Rosa, my cousin, won the spelling contest.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The movie was long. We enjoyed every minute of it.",
    model: "Although the movie was long, we enjoyed every minute of it.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The bakery opens at six. It sells fresh bread.",
    model: "The bakery, which opens at six, sells fresh bread.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "We waited for the rain to stop. Then we walked home.",
    model: "After the rain stopped, we walked home.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The museum has a whale skeleton. The skeleton hangs from the ceiling.",
    model: "The museum has a whale skeleton that hangs from the ceiling.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The library was quiet. Ben could hear the clock ticking.",
    model: "The library was so quiet that Ben could hear the clock ticking.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "Dr. Lin is our dentist. She plays the violin in a band.",
    model: "Dr. Lin, our dentist, plays the violin in a band.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The path was icy. We walked to school carefully.",
    model: "Because the path was icy, we walked to school carefully.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "My uncle fixed the old bike. The bike had a flat tire.",
    model: "My uncle fixed the old bike, which had a flat tire.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The test was hard. Most of the class passed it.",
    model: "Although the test was hard, most of the class passed it.",
  },

  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The snow was deep. We walked to school anyway.",
    model: "Although the snow was deep, we walked to school anyway.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "Ella found a shell. It was shaped like a fan.",
    model: "Ella found a shell shaped like a fan.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The bell rang. The students lined up.",
    model: "When the bell rang, the students lined up.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "My uncle is a pilot. He flies to Japan every month.",
    model: "My uncle, a pilot, flies to Japan every month.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The bread was stale. We fed it to the ducks.",
    model: "The bread was stale, so we fed it to the ducks.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "Ben likes soccer. His sister likes basketball.",
    model: "Ben likes soccer, but his sister likes basketball.",
  },
  {
    task: "Combine these sentences into one sentence. Use any way you have learned, and keep their meaning.",
    source: "The lamp went out. A storm cut the power.",
    model: "The lamp went out because a storm cut the power.",
  },
];

/** setBank asks for three or more short sentences folded into one. */
const setBank: readonly WritingItem[] = [
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The dog barked. The dog was brown. It barked at the mail carrier.",
    model: "The brown dog barked at the mail carrier.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "Ms. Patel is our principal. She rang the bell. She rang it at noon.",
    model: "Ms. Patel, our principal, rang the bell at noon.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The bus was late. It was snowing. We missed the first class.",
    model: "Because it was snowing, the bus was late, and we missed the first class.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "Tom found a wallet. The wallet was on the sidewalk. He took it to the police station.",
    model: "Tom found a wallet on the sidewalk and took it to the police station.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The lake freezes in winter. People skate on it. The lake is near our house.",
    model: "People skate on the lake near our house when it freezes in winter.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "Ana painted a picture. The picture showed the sea. She gave it to her grandmother.",
    model: "Ana painted a picture of the sea and gave it to her grandmother.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The owl hunts at night. It has very good eyesight. It flies without a sound.",
    model: "The owl, which has very good eyesight, flies without a sound when it hunts at night.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The game was cancelled. The field was flooded. The players went home.",
    model: "The game was cancelled because the field was flooded, so the players went home.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The girl ran across the field. She was tall. She ran to catch the ball.",
    model: "The tall girl ran across the field to catch the ball.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "Mr. Okafor is a baker. He gave us a loaf. The loaf was warm.",
    model: "Mr. Okafor, a baker, gave us a warm loaf.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The light went out. There was a storm. We lit candles.",
    model: "When the light went out during the storm, we lit candles.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "Lucy wrote a letter. She wrote it to her pen pal. Her pen pal lives in Peru.",
    model: "Lucy wrote a letter to her pen pal, who lives in Peru.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The turtle crawled onto the rock. The turtle was old. It warmed itself in the sun.",
    model: "The old turtle crawled onto the rock and warmed itself in the sun.",
  },

  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The bird sang. The bird was tiny. It sang from the top of the fence.",
    model: "The tiny bird sang from the top of the fence.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "Mr. Lee is our coach. He blew his whistle. He blew it twice.",
    model: "Mr. Lee, our coach, blew his whistle twice.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The children ran. They ran to the beach. They were excited.",
    model: "The excited children ran to the beach.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "Rosa baked a cake. It was a chocolate cake. She baked it for her brother's birthday.",
    model: "Rosa baked a chocolate cake for her brother's birthday.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The bus was crowded. It was late. It arrived at noon.",
    model: "The crowded bus arrived late, at noon.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "A fox crept into the yard. The fox was red. It crept in at night.",
    model: "A red fox crept into the yard at night.",
  },
  {
    task: "Combine these sentences into one sentence that keeps all of their meaning.",
    source: "The museum opened a new room. The room is full of dinosaur bones. It opened last week.",
    model: "Last week the museum opened a new room full of dinosaur bones.",
  },
];

const combineCriteria = ["w2-keeps-meaning", "w2-one-sentence"];

/**
 * judgedSentenceTopics are the sentences a learner writes in their own words,
 * judged by a model for what they mean. A learner for whom no route qualifies does not get them.
 */
export const judgedSentenceTopics: readonly TopicDef[] = [
  {
    id: "expanding-ideas-in-your-own-words",
    title: t("Expanding Ideas in Your Own Words", "用自己的话扩展想法"),
    summary: t(
      "Finish sentences with a reason, a contrast or a result of your own, after because, but or so.",
      "在 because、but 或 so 之后，自己写出原因、转折或结果。",
    ),
    intro: t(
      "Take a plain sentence like *The store closed early.* With *because*, you explain why; with *but*, you add a surprise; with *so*, you show what happened next. Writing your own ending tests whether the logic really connects.",
      "拿 *The store closed early.* 这句短话来说：用 *because* 说明原因，用 *but* 写出意外，用 *so* 写出结果。亲自动笔补完后半句，能检验前后逻辑是否真的连得上。",
    ),
    prerequisites: ["expanding-with-because-but-so"],
    encompasses: [{ topic: "expanding-with-because-but-so", weight: 0.5 }],
    xp: 12,
    criteria: ["w2-because-reason", "w2-but-contrast", "w2-so-result"].map(criterion),
    knowledgePoints: [
      point(
        "a-reason-after-because",
        t("A Reason after Because", "because 之后给出原因"),
        t(
          "After *because*, write something that really explains the first part. Ask yourself: *why* did it happen? *The dog barked because it heard a knock at the door* explains the barking. *The dog barked because it is brown* does not: being brown is no reason to bark.\n\n> **Watch out.** Do not write a random fact or a result after *because*—your ending must truly answer *why* the first part happened.",
          "在 *because* 之后，写出真正能解释前半句的内容。问问自己：它*为什么*会发生？*The dog barked because it heard a knock at the door* 解释了狗为什么叫。*The dog barked because it is brown* 则不能：毛是棕色的并不是狗叫的理由。\n\n> **注意。**不要在 *because* 后面写无关事实或结果——后半句必须真正回答前半句“为什么”发生。",
        ),
        writingGenerator(
          t("Write one sentence in English.", "用英语写一个句子。"),
          becauseBank,
          ["w2-because-reason"],
          limits,
          checkedShown(
            "Ask *why?* after the opening sentence—your *because* clause should give a real cause that makes sense.",
            "对着前半句问一句“为什么？”——你写的 *because* 从句应该给出说得通的真正原因。",
          ),
        ),
      ),
      point(
        "a-contrast-after-but",
        t("A Contrast after But", "but 之后给出转折"),
        t(
          "After *but*, write something that goes against what the first part leads the reader to expect, or that limits it. *The hill was steep, but we reached the top* surprises the reader. *The hill was steep, but it was tall* does not contrast: both parts point the same way.\n\nPut a comma before *but* when it joins two complete sentences.\n\n> **Watch out.** Both halves cannot point in the same direction—after *, but*, the second half must push back against or surprise the first.",
          "在 *but* 之后，写出与前半句让读者预期的相反、或对它加以限制的内容。*The hill was steep, but we reached the top* 出乎读者意料。*The hill was steep, but it was tall* 没有转折：两部分指向同一个方向。\n\n*but* 连接两个完整句子时，前面加逗号。\n\n> **注意。**前后两半不能朝同一个方向说——*, but* 后面的内容必须与前半句形成反差或限制。",
        ),
        writingGenerator(
          t("Write one sentence in English.", "用英语写一个句子。"),
          butBank,
          ["w2-but-contrast"],
          limits,
          checkedShown(
            "Check two things: is there a comma before *but*, and does the second half genuinely contrast with or limit the first half?",
            "检查两件事：*but* 前面有没有逗号？后半句是不是真的与前半句形成了转折或限制？",
          ),
        ),
      ),
      point(
        "a-result-after-so",
        t("A Result after So", "so 之后给出结果"),
        t(
          "After *so*, write what happened *because of* the first part. *The milk was sour, so we poured it out* gives a result. *The milk was sour, so it was old* gives a reason instead, and a reason belongs after *because*.\n\nPut a comma before *so* when it joins two complete sentences.\n\n> **Watch out.** Do not mix up *so* and *because*—the event after *, so* must happen *after* and *as a result of* the first part.",
          "在 *so* 之后，写出*因为*前半句而发生的事。*The milk was sour, so we poured it out* 给出了结果。*The milk was sour, so it was old* 给出的却是原因，而原因应该放在 *because* 之后。\n\n*so* 连接两个完整句子时，前面加逗号。\n\n> **注意。**不要把 *so* 和 *because* 弄混——*, so* 后面的事必须是由前半句引发的结果。",
        ),
        writingGenerator(
          t("Write one sentence in English.", "用英语写一个句子。"),
          soBank,
          ["w2-so-result"],
          limits,
          checkedShown(
            "Check the comma before *so* and test the order of events: first the opening fact happens, and *as a result*, your ending happens.",
            "检查 *so* 前面的逗号，再核对因果顺序：先发生前半句的事，*因此*才发生你写的后半句。",
          ),
        ),
      ),
    ],
  },
  {
    id: "combining-sentences-in-your-own-words",
    title: t("Combining Sentences in Your Own Words", "用自己的方式合并句子"),
    summary: t(
      "Choose a way to join short sentences into one, and keep everything they mean.",
      "自己选择方法把几个短句合成一句，并保留它们的全部意思。",
    ),
    intro: t(
      "Two choppy sentences — *The train arrived late. We missed the opening song* — hide how they connect. Choosing the right link turns them into one smooth sentence: *Because the train arrived late, we missed the opening song.*",
      "两个零碎的短句——*The train arrived late. We missed the opening song*——掩盖了它们之间的联系。选对连接方式就能把它们合成一句流畅的话：*Because the train arrived late, we missed the opening song.*",
    ),
    prerequisites: ["combining-with-appositives"],
    encompasses: [
      { topic: "combining-with-conjunctions", weight: 0.3 },
      { topic: "combining-with-relative-clauses", weight: 0.3 },
      { topic: "combining-with-appositives", weight: 0.2 },
    ],
    xp: 12,
    criteria: combineCriteria.map(criterion),
    knowledgePoints: [
      point(
        "choosing-a-way-to-combine",
        t("Choosing a Way to Combine", "选择合并的方法"),
        t(
          "You know several ways to join two sentences: a conjunction such as *so*, *because* or *although*; a clause with *who*, *which* or *that*; or an appositive. Choose the one that shows how the ideas relate.\n\n*The wind was strong. The kite rose high* shows a cause, so *because* fits: *Because the wind was strong, the kite rose high.* *Mr. Diaz teaches science. He grows tomatoes* adds information about a person, so a clause fits: *Mr. Diaz, who teaches science, grows tomatoes.*\n\nCheck your sentence: nothing important is lost, and nothing new is added.\n\n> **Watch out.** Do not just glue two full sentences together with a comma — that creates a comma splice. Pick a conjunction, a relative clause, or an appositive that actually links the ideas.",
          "你已经会几种连接两个句子的方法：用 *so*、*because*、*although* 这样的连词；用 *who*、*which*、*that* 引导的从句；或者用同位语。选择最能表明两个意思之间关系的那一种。\n\n*The wind was strong. The kite rose high* 表示因果，所以用 *because*：*Because the wind was strong, the kite rose high.* *Mr. Diaz teaches science. He grows tomatoes* 是补充关于一个人的信息，所以用从句：*Mr. Diaz, who teaches science, grows tomatoes.*\n\n检查你的句子：没有丢掉重要的内容，也没有加入新的内容。\n\n> **注意。**不要只用一个逗号把两个完整句子硬粘在一起，那样会造成逗号拼接错句；要选用真正能表达逻辑关系的连词、定语从句或同位语。",
        ),
        writingGenerator(
          t("Write one sentence in English.", "用英语写一个句子。"),
          pairBank,
          combineCriteria,
          limits,
          checkedShown(
            "Break the combined sentence back into its pieces: every fact from both original sentences should still be there, joined by a link that matches their relationship (cause, contrast, or extra detail).",
            "把合并后的句子拆回原来的信息点：两个原句里的事实都应完整保留，而且连接方式要与它们的逻辑关系（因果、转折或补充说明）一致。",
          ),
        ),
      ),
      point(
        "folding-several-sentences",
        t("Folding Several Sentences into One", "把几个句子压缩成一句"),
        t(
          "When three short sentences talk about the same thing, the repeated words can go. Keep the main sentence, and fold the others into it as a describing word, a phrase or a clause.\n\n*The cat slept. The cat was gray. It slept on the porch* becomes *The gray cat slept on the porch.* Every fact is still there: the cat, its color, and where it slept.\n\n> **Watch out.** Do not drop a detail just to make the sentence shorter, and check that every modifier sits next to the word it actually describes.",
          "三个短句说的是同一件事时，重复的词可以去掉。保留主要的句子，把其他句子压缩成一个修饰词、一个短语或一个从句放进去。\n\n*The cat slept. The cat was gray. It slept on the porch* 变成 *The gray cat slept on the porch.* 每个事实都还在：猫、它的颜色，以及它睡在哪里。\n\n> **注意。**不要为了句子简短而漏掉任何一个细节，并确认每个修饰成分都紧挨着它真正修饰的词。",
        ),
        writingGenerator(
          t("Write one sentence in English.", "用英语写一个句子。"),
          setBank,
          combineCriteria,
          limits,
          checkedShown(
            "Count the facts from the short source sentences and tick off each one in the combined sentence; every detail should appear once without repeating the same noun over and over.",
            "逐条核对原短句里的每个事实，在合并后的句子里一一勾选；每个细节都应保留一次，而不再反复重复同一个名词。",
          ),
        ),
      ),
    ],
  },
];
