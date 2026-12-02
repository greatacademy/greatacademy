// Grade 1, SL.1.4: describe a person, place, thing or event with relevant details, and say how you feel about it.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Describe a toy you like. Say what it looks like, what it does, and how you feel about it.",
    model:
      "I want to tell you about my teddy bear. He is brown and very soft. He has one button eye and a red bow. I hug him every night, and he makes me feel safe.",
  },
  {
    task: "Describe a park or a playground you know. Say what is there and how you feel about it.",
    model:
      "I like the park near my house. It has a tall green slide and two swings. There is a big tree with lots of shade. I feel happy there because I can run fast.",
  },
  {
    task: "Describe a pet or an animal you know. Say how it looks, what it does, and how you feel about it.",
    model:
      "My cat is named Pepper. She is gray with white paws. She purrs when I pet her, and she sleeps in the sun all day. I love her because she is so soft and calm.",
  },
  {
    task: "Describe your favorite food. Say how it looks, tastes or smells, and how you feel about it.",
    model:
      "My favorite food is pancakes. They are round and golden brown. They smell sweet when they cook, and they taste even better with syrup. I feel so happy on pancake mornings.",
  },
  {
    task: "Describe a day at the beach, a lake or a river. Say what you saw, heard or did, and how you felt.",
    model:
      "One day I went to the beach. The sand was hot, and the waves were loud and splashy. I found a white shell with pink lines. I felt excited and a little sleepy at the end.",
  },
  {
    task: "Describe your classroom. Say what is in it and how you feel there.",
    model:
      "My classroom has blue tables and a soft rug for reading. There is a fish tank by the window with two orange fish. I like the reading corner best. I feel calm when I am there.",
  },
  {
    task: "Describe a person who helps you. Say what they look like, what they do, and how you feel about them.",
    model:
      "My grandma helps me every day. She has short white hair and wears big glasses. She reads me stories and makes soup when I am sick. I feel loved when she hugs me.",
  },
  {
    task: "Describe a rainy day. Say what you see, hear and feel.",
    model:
      "On a rainy day, the sky is dark gray. The rain taps on the window, tap, tap, tap. Puddles grow on the sidewalk. I like to jump in them with my yellow boots, and it makes me laugh.",
  },
  {
    task: "Describe a birthday party you remember. Say what was there and how you felt.",
    model:
      "I remember my cousin's birthday party. There were red and blue balloons everywhere. The cake was chocolate with seven candles. We played games and sang loud songs. I felt excited all day long.",
  },
  {
    task: "Describe a bug or a small animal you have seen. Say how it looks, how it moves, and what you think of it.",
    model:
      "I saw a ladybug in the garden. It was small and red with black spots. It walked slowly up a green leaf, and then it opened its wings and flew away. I think ladybugs are so cute.",
  },
  {
    task: "Describe a game you like to play. Say how you play it and how you feel when you play.",
    model:
      "I like to play tag with my friends. One person is it and chases everyone. You run and run so you do not get tagged. It makes my heart beat fast, and I always feel happy and silly.",
  },
  {
    task: "Describe snow or a cold day. Say what you see, hear and feel.",
    model:
      "On a snowy day, everything is white and quiet. The snow crunches under my boots. My nose and fingers get cold, so I wear my warm red mittens. I love making a snowman with my brother.",
  },
  {
    task: "Describe a garden or a plant you know. Say how it looks or smells and how you feel about it.",
    model:
      "My mom has a garden behind our house. It has tall sunflowers and red tomatoes. The flowers smell sweet, and bees buzz around them. I feel proud when I help water the plants.",
  },
  {
    task: "Describe a book you like. Say what it is about, what the pictures look like, and how it makes you feel.",
    model:
      "I like a book about a little bear who gets lost. The pictures are bright and full of trees. The bear is brown and small, and he finds his mom at the end. The book makes me feel happy and warm.",
  },
  {
    task: "Describe your bedroom. Say what is in it and how you feel there.",
    model:
      "My bedroom has green walls and a small bed. There is a lamp shaped like a moon on my table. My toys are in a big wooden box. I feel cozy in my room, especially at night.",
  },
  {
    task: "Describe a fair, a market or a busy place you have been to. Say what you saw and heard and how you felt.",
    model:
      "I went to a big market with my dad. It was very busy and loud. People were selling red apples, fresh bread and pretty flowers. I could smell popcorn too. I felt excited because there was so much to see.",
  },
  {
    task: "Describe a friend. Say what they look like, what you do together, and how you feel about them.",
    model:
      "My friend Sam has curly hair and a big smile. We build towers with blocks and read comics together. Sam always shares snacks with me. I feel lucky to have such a kind friend.",
  },
  {
    task: "Describe a holiday or a special day you like. Say what happens and how you feel.",
    model:
      "My favorite special day is New Year. We eat noodles and dumplings with my whole family. At night there are bright fireworks that go boom. I feel happy and a little sleepy when it is over.",
  },
  {
    task: "Describe a vehicle you like, such as a train, a bus or a truck. Say how it looks and sounds and why you like it.",
    model:
      "I like fire trucks the best. They are big and bright red with a long ladder on top. Their sirens are very loud, and their lights flash. I like them because they help people stay safe.",
  },
  {
    task: "Describe the sky at night. Say what you see and how it makes you feel.",
    model:
      "At night the sky is dark blue and black. I can see the round, white moon and lots of tiny stars. Sometimes a plane blinks across the sky. Looking at the night sky makes me feel calm and quiet.",
  },
];

/** talkGrade1 is the talk of grade 1: describing with details. */
export const talkGrade1: TalkSpec = {
  id: "describing-with-details",
  title: t("Describing with Details", "用细节描述"),
  summary: t(
    "Say aloud what you are describing, give two or more details about it, and say how you feel about it.",
    "开口说出你在描述什么，讲出两个或更多细节，再说说你对它的感受。",
  ),
  intro: t(
    "Lily talks about her kite: *I want to tell you about my kite. It is red and shaped like a fish. It has a long blue tail that waves in the wind. I feel happy when it flies high.* First she says **what** she describes, then gives **details** about how it looks and moves, and last says how she **feels**. Now you will describe something out loud.",
    "莉莉讲她的风筝：*I want to tell you about my kite. It is red and shaped like a fish. It has a long blue tail that waves in the wind. I feel happy when it flies high.* 她先说出要描述**什么**，再讲它的样子、怎么动这些**细节**，最后说出自己的**感受**。现在你来开口描述一样东西。",
  ),
  prerequisites: ["adding-a-describing-word", "words-for-feelings-and-senses"],
  criteria: ["talk-g1-names", "talk-g1-details", "talk-g1-feeling"],
  kp: {
    id: "describe-out-loud",
    title: t("Describe Out Loud", "开口描述"),
    explanation: t(
      "Start by naming what you describe: *I want to tell you about my cat.* Then give details, one in each sentence: how it **looks** (*She is gray with white paws*), how it **sounds** or **feels** (*She is soft*), what it **does** (*She sleeps in the sun*). End with how you feel: *I love her because she is calm.* Speak in whole sentences, loud enough to be heard.\n\n> **Watch out.** *It is nice* and *It is good* tell how you feel, but they are not details. A detail is something a listener could picture: a color, a size, a sound, an action.",
      "先说出你要描述什么：*I want to tell you about my cat.* 然后讲细节，一句讲一个：它**看起来**怎样（*She is gray with white paws*），**听起来**或**摸起来**怎样（*She is soft*），它会**做**什么（*She sleeps in the sun*）。最后说出你的感受：*I love her because she is calm.* 说完整的句子，声音要让人听得见。\n\n> **注意。** *It is nice* 和 *It is good* 说的是感受，不是细节。细节是听的人能在脑子里想出来的东西：颜色、大小、声音、动作。",
    ),
  },
  question: t(
    "Say your description aloud in English. Tell what it is, give two details, and say how you feel about it.",
    "用英语开口描述。说出它是什么，讲两个细节，再说说你的感受。",
  ),
  bank,
  limits: talkLimits(15, 30),
  check: [
    "Did you say what you were describing, give two details a listener could picture, and say how you feel about it?",
    "你说出了描述的是什么吗？讲了两个听的人能想象出来的细节吗？说了你的感受吗？",
  ],
  anchor: "adding-a-describing-word",
};
