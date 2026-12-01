// Grammar: phrases and clauses, and the errors that come with them.

import { type TopicDef, t } from "@ga/content";
import { type ChoiceItem, choiceGenerator, point } from "@ga/subject-english";
import { everyPair, everyTriple } from "../levels/words.ts";
import {
  lateComma,
  moreAppositiveCommas,
  moreAppositiveFinds,
  moreMisplacedFinds,
  moreMisplacedFixes,
  moreParallelFinds,
  moreParallelFixes,
  moreParticipleFinds,
  moreParticipleForms,
  moreRelativeFinds,
  moreRelativeWords,
  moreToActive,
  voiceSentences,
} from "./grammar-clauses-more.ts";

const modifierKindBank: readonly ChoiceItem[] = [
  ["The nervous actor forgot a line.", "nervous", ["actor", "forgot", "line"]],
  ["A heavy rain fell overnight.", "heavy", ["rain", "fell", "overnight"]],
  ["The kind nurse smiled.", "kind", ["nurse", "smiled", "The"]],
  ["We climbed the high hill.", "high", ["climbed", "hill", "We"]],
  ["She wore a bright scarf.", "bright", ["wore", "scarf", "She"]],
  ["The empty bus turned around.", "empty", ["bus", "turned", "around"]],
  ["He told a funny story.", "funny", ["told", "story", "He"]],
  ["The thirsty horses drank.", "thirsty", ["horses", "drank", "The"]],
];

const adverbBank: readonly ChoiceItem[] = [
  ["The choir sang beautifully.", "beautifully", ["choir", "sang", "The"]],
  ["He opened the box slowly.", "slowly", ["opened", "box", "He"]],
  ["They arrived early.", "early", ["They", "arrived"]],
  ["The baby slept soundly.", "soundly", ["baby", "slept", "The"]],
  ["She answered very quickly.", "quickly", ["She", "answered"]],
  ["We often walk to school.", "often", ["We", "walk", "school"]],
  ["The wind blew hard.", "hard", ["wind", "blew", "The"]],
  ["He spoke quietly to the child.", "quietly", ["spoke", "child", "He"]],
];

const adjOrAdvBank: readonly ChoiceItem[] = [
  ["The turtle moved ___.", "slowly", ["slow", "slowness"]],
  ["The turtle is ___.", "slow", ["slowly", "slowness"]],
  ["She plays the piano ___.", "well", ["good", "goodness"]],
  ["She is a ___ singer.", "good", ["well", "goodness"]],
  ["He closed the door ___.", "quietly", ["quiet", "quietness"]],
  ["The room was ___.", "quiet", ["quietly", "quietness"]],
  ["The soup smells ___.", "delicious", ["deliciously", "deliciousness"]],
  ["The team played ___ in the final.", "badly", ["bad", "badness"]],
  ["We felt ___ about the mistake.", "bad", ["badly", "badness"]],
  ["The sun shone ___.", "brightly", ["bright", "brightness"]],
];

const phraseBank: readonly ChoiceItem[] = [
  ["The cat slept under the warm blanket.", "under the warm blanket", ["The cat", "slept under", "the warm"]],
  ["A letter from my aunt arrived today.", "from my aunt", ["A letter", "arrived today", "my aunt arrived"]],
  ["We hiked through the dark forest.", "through the dark forest", ["We hiked", "hiked through the dark forest", "the dark"]],
  ["The book on the top shelf is mine.", "on the top shelf", ["The book on the top shelf", "is mine", "top shelf is"]],
  ["They ate lunch beside the river.", "beside the river", ["They ate", "ate lunch", "lunch beside"]],
  ["The boy with the red hat waved.", "with the red hat", ["The boy with the red hat", "hat waved", "the red"]],
  ["She hid the gift behind the sofa.", "behind the sofa", ["She hid", "the gift", "gift behind"]],
  ["The path to the beach is narrow.", "to the beach", ["The path", "is narrow", "beach is"]],
  ["He ran across the field.", "across the field", ["He ran", "ran across the field", "the field"]],
  ["After the movie, we went home.", "After the movie", ["we went", "went home", "movie, we"]],
];

const phraseJobBank: readonly ChoiceItem[] = [
  ["The dog **in the yard** barked.", "dog", ["barked", "yard"]],
  ["We waited **at the corner**.", "waited", ["We", "corner"]],
  ["The house **on the hill** is empty.", "house", ["empty", "hill"]],
  ["She sang **after dinner**.", "sang", ["She", "dinner"]],
  ["The man **with the cane** smiled.", "man", ["smiled", "cane"]],
  ["The kids played **in the mud**.", "played", ["kids", "mud"]],
  ["A photo **of my grandfather** fell.", "photo", ["fell", "grandfather"]],
  ["He left **before sunrise**.", "left", ["He", "sunrise"]],
];

const fanboysBank: readonly ChoiceItem[] = [
  ["I wanted the blue one, ___ the store only had red.", "but", ["so", "and"]],
  ["The road was wet, ___ we drove slowly.", "so", ["but", "or"]],
  ["You can walk, ___ you can take the bus.", "or", ["so", "but"]],
  ["She plays the piano, ___ her brother plays the guitar.", "and", ["or", "so"]],
  ["He studied all week, ___ he still felt nervous.", "but", ["or", "so"]],
  ["The lamp broke, ___ we fixed it with glue.", "so", ["or", "nor"]],
  ["We can leave now, ___ we can wait for Sam.", "or", ["and", "so"]],
  ["The sky darkened, ___ the wind grew stronger.", "and", ["or", "nor"]],
  ["It was late, ___ nobody wanted to leave.", "but", ["or", "so"]],
  ["I forgot my lunch, ___ I bought a sandwich.", "so", ["or", "nor"]],
];

const conjunctionCommaBank: readonly ChoiceItem[] = [
  ["", "The bell rang, and the students left.", ["The bell rang and, the students left.", "The bell rang, and, the students left."]],
  ["", "I like tea, but my sister prefers milk.", ["I like tea but, my sister prefers milk.", "I like, tea but my sister prefers milk."]],
  ["", "We can stay here, or we can go inside.", ["We can stay here or, we can go inside.", "We can stay, here or we can go inside."]],
  ["", "The rain stopped, so we went outside.", ["The rain stopped so, we went outside.", "The rain, stopped so we went outside."]],
  ["", "Ana sang, and Leo played the guitar.", ["Ana sang and, Leo played the guitar.", "Ana, sang and Leo played the guitar."]],
  ["", "Salt and pepper sat on the table.", ["Salt, and pepper sat on the table.", "Salt and, pepper sat on the table."]],
  ["", "He washed and dried the dishes.", ["He washed, and dried the dishes.", "He washed and, dried the dishes."]],
  [
    "",
    "The car started, but the lights stayed off.",
    ["The car started but, the lights stayed off.", "The car, started but the lights stayed off."],
  ],
];

const runonKinds = ["Correct", "Run-on", "Comma splice"];
const kind = (s: string, k: 0 | 1 | 2): ChoiceItem => [s, runonKinds[k]!, runonKinds.filter((_, i) => i !== k)];

const runonKindBank: readonly ChoiceItem[] = [
  kind("The sun set we drove home.", 1),
  kind("The sun set, we drove home.", 2),
  kind("The sun set, and we drove home.", 0),
  kind("My dog is friendly he loves visitors.", 1),
  kind("My dog is friendly, he loves visitors.", 2),
  kind("My dog is friendly. He loves visitors.", 0),
  kind("The test was hard I finished it anyway.", 1),
  kind("The test was hard, I finished it anyway.", 2),
  kind("The test was hard, but I finished it anyway.", 0),
  kind("We missed the train; we took a bus.", 0),
  kind("It snowed all night the school closed.", 1),
  kind("It snowed all night, the school closed.", 2),
];

const firstSentenceBank: readonly ChoiceItem[] = [
  ["The sun set we drove home.", "set", ["sun", "drove"]],
  ["My dog is friendly he loves visitors.", "friendly", ["dog", "loves"]],
  ["The test was hard I finished it anyway.", "hard", ["test", "finished"]],
  ["It snowed all night the school closed.", "night", ["snowed", "school"]],
  ["We missed the train we took a bus.", "train", ["missed", "took"]],
  ["Mina reads every day she likes mysteries.", "day", ["reads", "likes"]],
  ["The river is low the boats cannot pass.", "low", ["river", "boats"]],
  ["Leo washed the plates Ana dried them.", "plates", ["washed", "dried"]],
  ["The cake looks great it took all day.", "great", ["looks", "took"]],
  ["I called her she did not answer.", "her", ["called", "answer"]],
];

const subordinatorBank: readonly ChoiceItem[] = [
  ["We stayed home because it was snowing.", "because", ["stayed", "home", "snowing"]],
  ["Although the hill was high, she kept running.", "Although", ["high", "kept", "running"]],
  ["Call me when you arrive.", "when", ["Call", "me", "arrive"]],
  ["If it rains, the game will move inside.", "If", ["rains", "game", "inside"]],
  ["He waited until the bus came.", "until", ["waited", "bus", "came"]],
  ["Since the shop was closed, we went home.", "Since", ["shop", "closed", "home"]],
  ["She smiled while she worked.", "while", ["smiled", "she", "worked"]],
  ["Before you leave, turn off the lights.", "Before", ["leave", "turn", "lights"]],
  ["We ate after the guests had gone.", "after", ["ate", "guests", "gone"]],
  ["Unless you hurry, you will be late.", "Unless", ["hurry", "you", "late"]],
];

const subordinatorMeaningBank: readonly ChoiceItem[] = [
  ["The picnic was canceled ___ the storm was coming.", "because", ["although", "unless"]],
  ["___ he was tired, he finished the race.", "Although", ["Because", "Until"]],
  ["We will not start ___ everyone is here.", "until", ["although", "because"]],
  ["Bring a coat ___ it gets cold.", "in case", ["although", "until"]],
  ["___ you finish your work, you may go outside.", "When", ["Although", "Unless"]],
  ["She kept reading ___ the lights went out.", "until", ["although", "if"]],
  ["You will miss the bus ___ you leave now.", "unless", ["because", "while"]],
  ["___ the movie was long, nobody left early.", "Although", ["Because", "Until"]],
  ["The plants died ___ nobody watered them.", "because", ["although", "unless"]],
  ["I listen to music ___ I clean my room.", "while", ["although", "unless"]],
];

const clauseCommaBank: readonly ChoiceItem[] = [
  ["", "Because it rained, we stayed inside.", ["Because it rained we, stayed inside.", "Because, it rained we stayed inside."]],
  ["", "We stayed inside because it rained.", ["We stayed inside, because, it rained.", "We stayed, inside because it rained."]],
  ["", "When the bell rings, line up.", ["When, the bell rings line up.", "When the bell, rings line up."]],
  ["", "Line up when the bell rings.", ["Line up when, the bell rings.", "Line, up when the bell rings."]],
  ["", "If you are hungry, eat an apple.", ["If, you are hungry eat an apple.", "If you are, hungry eat an apple."]],
  ["", "Eat an apple if you are hungry.", ["Eat an apple if, you are hungry.", "Eat, an apple if you are hungry."]],
  ["", "Although he ran, he missed the bus.", ["Although, he ran he missed the bus.", "Although he ran he, missed the bus."]],
  ["", "He missed the bus although he ran.", ["He missed the bus although, he ran.", "He missed, the bus although he ran."]],
];

const relativeWordBank: readonly ChoiceItem[] = [
  ["The girl ___ won the race is my cousin.", "who", ["which", "whose"]],
  ["The bike ___ I fixed is blue.", "that", ["who", "whose"]],
  ["The man ___ dog ran away called the police.", "whose", ["who", "which"]],
  ["My grandmother, ___ lives in Ohio, sent a card.", "who", ["which", "whose"]],
  ["The lake, ___ freezes every winter, is deep.", "which", ["who", "whose"]],
  ["The teacher ___ helped me retired.", "who", ["which", "whose"]],
  ["The student ___ essay won read it aloud.", "whose", ["who", "which"]],
  ["The song ___ she wrote became popular.", "that", ["who", "whose"]],
  ["Our car, ___ is old, still runs well.", "which", ["who", "whose"]],
  ["The doctor ___ office is downtown called me.", "whose", ["who", "which"]],
];

const relativeFindBank: readonly ChoiceItem[] = [
  ["The boy who lives next door plays drums.", "who lives next door", ["The boy who", "plays drums", "next door plays"]],
  ["The cake that Mia baked is gone.", "that Mia baked", ["The cake", "is gone", "Mia baked is"]],
  ["My coat, which is very old, keeps me warm.", "which is very old", ["My coat", "keeps me warm", "is very old, keeps"]],
  ["We met a woman whose son is a pilot.", "whose son is a pilot", ["We met a woman", "a woman whose", "son is"]],
  ["The trail that we chose was steep.", "that we chose", ["The trail", "was steep", "we chose was"]],
  ["The man who fixed the sink left early.", "who fixed the sink", ["The man", "left early", "the sink left"]],
  ["Paris, which I visited once, is beautiful.", "which I visited once", ["Paris", "is beautiful", "visited once, is"]],
  ["The dog that bit me was scared.", "that bit me", ["The dog", "was scared", "me was"]],
];

const appositiveBank: readonly ChoiceItem[] = [
  ["Ms. Reed, the school librarian, ordered new books.", "the school librarian", ["Ms. Reed", "ordered new books", "new books"]],
  ["Our dog, a golden retriever, loves water.", "a golden retriever", ["Our dog", "loves water", "water"]],
  ["Mars, the red planet, has two moons.", "the red planet", ["Mars", "has two moons", "two moons"]],
  ["I read Holes, a novel about a boy at a camp.", "a novel about a boy at a camp", ["I read", "Holes", "a boy"]],
  ["Leo, my best friend, moved away.", "my best friend", ["Leo", "moved away", "away"]],
  ["Cairo, the capital of Egypt, is huge.", "the capital of Egypt", ["Cairo", "is huge", "Egypt"]],
  ["We visited Dr. Lin, our family doctor.", "our family doctor", ["We visited", "Dr. Lin", "family"]],
  [
    "The whale, the largest animal on Earth, eats tiny krill.",
    "the largest animal on Earth",
    ["The whale", "eats tiny krill", "tiny krill"],
  ],
];

const appositiveCommaBank: readonly ChoiceItem[] = [
  ["", "Mr. Cole, our coach, blew the whistle.", ["Mr. Cole our coach, blew the whistle.", "Mr. Cole, our coach blew the whistle."]],
  [
    "",
    "Jupiter, the largest planet, has many moons.",
    ["Jupiter the largest planet, has many moons.", "Jupiter, the largest planet has many moons."],
  ],
  ["", "My aunt, a pilot, flew home.", ["My aunt a pilot, flew home.", "My aunt, a pilot flew home."]],
  ["", "Rex, a small terrier, chased the ball.", ["Rex a small terrier, chased the ball.", "Rex, a small terrier chased the ball."]],
  [
    "",
    "Lima, the capital of Peru, sits near the sea.",
    ["Lima the capital of Peru, sits near the sea.", "Lima, the capital of Peru sits near the sea."],
  ],
  [
    "",
    "The bee, a tireless worker, returned to the hive.",
    ["The bee a tireless worker, returned to the hive.", "The bee, a tireless worker returned to the hive."],
  ],
  ["", "We thanked Ana, the bus driver.", ["We thanked, Ana the bus driver.", "We thanked Ana the, bus driver."]],
  [
    "",
    "Tokyo, a very large city, has busy trains.",
    ["Tokyo a very large city, has busy trains.", "Tokyo, a very large city has busy trains."],
  ],
];

const participleFindBank: readonly ChoiceItem[] = [
  ["Laughing at the joke, Sara dropped her fork.", "Laughing at the joke", ["Sara dropped", "her fork", "dropped her fork"]],
  ["The boy, covered in mud, ran inside.", "covered in mud", ["The boy", "ran inside", "mud, ran"]],
  ["Tired from the hike, we sat down.", "Tired from the hike", ["we sat", "sat down", "the hike, we"]],
  ["The dog chasing the ball fell.", "chasing the ball", ["The dog", "ball fell", "fell"]],
  ["Holding her breath, Mina dived in.", "Holding her breath", ["Mina dived", "dived in", "breath, Mina"]],
  ["The letter, written in pencil, was faded.", "written in pencil", ["The letter", "was faded", "pencil, was"]],
  ["Waving goodbye, the children boarded the bus.", "Waving goodbye", ["the children", "boarded the bus", "the bus"]],
  ["Frozen by fear, the deer stood still.", "Frozen by fear", ["the deer", "stood still", "fear, the"]],
];

const participleFormBank: readonly ChoiceItem[] = [
  ["___ by the noise, the baby woke.", "Startled", ["Startling", "Startle"]],
  ["___ the map, Jo found the trail.", "Reading", ["Read by", "Reads"]],
  ["___ in 1900, the bridge still stands.", "Built", ["Building", "Builds"]],
  ["___ loudly, the crowd stood up.", "Cheering", ["Cheered by", "Cheers"]],
  ["___ with cheese, the pasta smelled great.", "Topped", ["Topping", "Tops"]],
  ["___ to the music, Ben tapped his foot.", "Listening", ["Listened", "Listens"]],
  ["___ by rain, the game ended early.", "Stopped", ["Stopping", "Stops"]],
  ["___ the fence, the cat landed softly.", "Jumping", ["Jumped by", "Jumps"]],
  ["___ in red paper, the gift sat on the table.", "Wrapped", ["Wrapping", "Wraps"]],
  ["___ her notes, Ivy got ready for the test.", "Studying", ["Studied by", "Studies"]],
];

const misplacedBank: readonly ChoiceItem[] = [
  ["", "Running to the bus, I dropped my bag.", ["Running to the bus, my bag dropped.", "My bag dropped, running to the bus."]],
  [
    "",
    "Barking loudly, the dog scared the mail carrier.",
    ["Barking loudly, the mail carrier was scared by the dog.", "The mail carrier, barking loudly, was scared by the dog."],
  ],
  ["", "We saw a deer while driving home.", ["Driving home, a deer was seen.", "We saw a deer driving home."]],
  [
    "",
    "Dad served cold pizza on paper plates.",
    ["Dad served pizza on paper plates that was cold.", "On paper plates, cold, Dad served pizza."],
  ],
  [
    "",
    "Covered in frosting, the cake looked wonderful.",
    ["Covered in frosting, we thought the cake looked wonderful.", "We thought, covered in frosting, the cake looked wonderful."],
  ],
  [
    "",
    "She found a wallet full of cash on the sidewalk.",
    ["She found a wallet on the sidewalk full of cash.", "On the sidewalk full of cash, she found a wallet."],
  ],
  [
    "",
    "Tired from the race, the runners sat down.",
    ["Tired from the race, the chairs were welcome.", "The chairs, tired from the race, were welcome."],
  ],
  [
    "",
    "I gave the bone with the meat on it to the dog.",
    ["I gave the bone to the dog with the meat on it.", "With the meat on it, I gave the bone to the dog."],
  ],
];

const misplacedFindBank: readonly ChoiceItem[] = [
  [
    "",
    "Walking to school, the rain soaked my shoes.",
    ["Walking to school, I got my shoes soaked.", "The rain soaked my shoes as I walked to school."],
  ],
  [
    "",
    "Sleeping on the porch, I saw the old cat.",
    ["I saw the old cat sleeping on the porch.", "The old cat was sleeping on the porch when I saw it."],
  ],
  [
    "",
    "Opening the door, the room smelled of smoke.",
    ["Opening the door, I smelled smoke.", "The room smelled of smoke when I opened the door."],
  ],
  [
    "",
    "After eating lunch, the bus was late.",
    ["After eating lunch, we waited for the late bus.", "The bus was late after we ate lunch."],
  ],
  ["", "Painted bright red, Dad bought the bike.", ["Dad bought the bike painted bright red.", "Dad bought the bright red bike."]],
  ["", "Swimming in the bay, the water felt cold.", ["Swimming in the bay, I felt cold.", "The water felt cold when I swam in the bay."]],
  [
    "",
    "Reading the letter, tears filled her eyes.",
    ["Reading the letter, she began to cry.", "Tears filled her eyes as she read the letter."],
  ],
  [
    "",
    "Hanging on the wall, I noticed the map.",
    ["I noticed the map hanging on the wall.", "The map was hanging on the wall, and I noticed it."],
  ],
];

/** voiceKinds are the voices a sentence can be in, telling apart a passive that names its doer from one that does not. */
const voiceKinds = ["Active", "Passive, naming the doer", "Passive, without the doer"] as const;
const voice = (s: string, active: boolean): ChoiceItem => {
  const kind = active ? 0 : s.includes(" by ") ? 1 : 2;
  return [s, voiceKinds[kind], voiceKinds.filter((_, i) => i !== kind)];
};

const voiceKindBank: readonly ChoiceItem[] = [
  voice("The chef cooked the meal.", true),
  voice("The meal was cooked by the chef.", false),
  voice("The wind knocked down the fence.", true),
  voice("The fence was knocked down by the wind.", false),
  voice("Our class planted a tree.", true),
  voice("A tree was planted by our class.", false),
  voice("The window was broken.", false),
  voice("Rain flooded the road.", true),
  voice("The road was flooded by rain.", false),
  voice("The prize will be given tomorrow.", false),
  voice("The bridge was built a hundred years ago.", false),
  voice("Our letters were mailed this morning.", false),
];

const toActiveBank: readonly ChoiceItem[] = [
  ["The ball was kicked by Sam.", "Sam kicked the ball.", ["The ball kicked Sam.", "Sam was kicked by the ball."]],
  ["The song was sung by the choir.", "The choir sang the song.", ["The song sang the choir.", "The choir was sung by the song."]],
  [
    "The cake was eaten by the children.",
    "The children ate the cake.",
    ["The cake ate the children.", "The children were eaten by the cake."],
  ],
  ["The letter was written by Ana.", "Ana wrote the letter.", ["The letter wrote Ana.", "Ana was written by the letter."]],
  ["The mouse was chased by the cat.", "The cat chased the mouse.", ["The mouse chased the cat.", "The cat was chased by the mouse."]],
  ["The fire was put out by the crew.", "The crew put out the fire.", ["The fire put out the crew.", "The crew was put out by the fire."]],
  ["The bridge was built by workers.", "Workers built the bridge.", ["The bridge built workers.", "Workers were built by the bridge."]],
  ["The test was graded by Mr. Kim.", "Mr. Kim graded the test.", ["The test graded Mr. Kim.", "Mr. Kim was graded by the test."]],
];

const parallelFindBank: readonly ChoiceItem[] = [
  ["", "I like hiking, swimming and biking.", ["I like hiking, swimming and to bike.", "I like to hike, swimming and biking."]],
  ["", "She was tired, hungry and cold.", ["She was tired, hungry and felt cold.", "She was tired, had hunger and cold."]],
  ["", "He wants to read, to write and to draw.", ["He wants to read, writing and to draw.", "He wants reading, to write and to draw."]],
  ["", "The dog ran, jumped and barked.", ["The dog ran, jumped and was barking.", "The dog running, jumped and barked."]],
  [
    "",
    "We cleaned the room and washed the windows.",
    ["We cleaned the room and washing the windows.", "We cleaning the room and washed the windows."],
  ],
  [
    "",
    "My goals are to save money and to travel.",
    ["My goals are to save money and traveling.", "My goals are saving money and to travel."],
  ],
  ["", "The trail is long, steep and rocky.", ["The trail is long, steep and has rocks.", "The trail is long, has steepness and rocky."]],
  ["", "She sings well and dances gracefully.", ["She sings well and is a graceful dancing.", "She sings well and dancing gracefully."]],
];

const parallelFixBank: readonly ChoiceItem[] = [
  ["Tom enjoys reading, painting and to cook.", "cooking", ["to cooks", "cooked"]],
  ["The coach told us to run, to stretch and drinking water.", "to drink water", ["drink waters", "drank water"]],
  ["The room was clean, bright and had space.", "spacious", ["space", "with spacing"]],
  ["She packed, cleaned and was locking the door.", "locked the door", ["locking the door", "locks the door"]],
  ["I want to learn French, visit Paris and eating croissants.", "eat croissants", ["eating croissants", "ate croissants"]],
  ["The movie was long, boring and had confusion.", "confusing", ["confusion", "confuses"]],
  ["He likes soccer, tennis and to swim.", "swimming", ["to swim", "swims"]],
  ["We sang, danced and were laughing.", "laughed", ["laughing", "laughs"]],
];

/** entry returns the entry of a feedback table, failing loudly when a bank uses an option the table does not cover. */
function entry<V>(table: Readonly<Record<string, V>>, key: string): V {
  const found = table[key];
  if (found === undefined) throw new Error(`no feedback for the option "${key}"`);
  return found;
}

type Pair = readonly [en: string, zh: string];

const fromTable = (table: Readonly<Record<string, Pair>>) => (wrong: string) => {
  const [en, zh] = entry(table, wrong);
  return t(en, zh);
};

type WordClass = "noun" | "place" | "verb" | "adjective" | "adverb" | "pronoun" | "article";

const classDescription: Readonly<Record<WordClass, Pair>> = {
  noun: ["is a noun: it names a person, place or thing", "是名词：它为人、地点或事物命名"],
  place: ["names a place", "表示一个地点"],
  verb: ["is a verb: it shows an action or a state", "是动词：它表示动作或状态"],
  adjective: ["is an adjective: it describes a noun", "是形容词：它描述名词"],
  adverb: ["is an adverb: it tells how, when or where", "是副词：它说明方式、时间或地点"],
  pronoun: ["is a pronoun: it stands in for a noun", "是代词：它代替名词"],
  article: ["is an article: it points to a noun but does not describe it", "是冠词：它指向名词，但不描述名词"],
};

const wordClass: Readonly<Record<string, WordClass>> = {
  actor: "noun",
  forgot: "verb",
  line: "noun",
  rain: "noun",
  fell: "verb",
  overnight: "adverb",
  nurse: "noun",
  smiled: "verb",
  The: "article",
  climbed: "verb",
  hill: "noun",
  We: "pronoun",
  wore: "verb",
  scarf: "noun",
  She: "pronoun",
  bus: "noun",
  turned: "verb",
  around: "adverb",
  told: "verb",
  story: "noun",
  He: "pronoun",
  horses: "noun",
  drank: "verb",
  choir: "noun",
  sang: "verb",
  opened: "verb",
  box: "noun",
  They: "pronoun",
  arrived: "verb",
  baby: "noun",
  slept: "verb",
  answered: "verb",
  walk: "verb",
  home: "place",
  school: "noun",
  wind: "noun",
  blew: "verb",
  spoke: "verb",
  child: "noun",
  stayed: "verb",
  snowing: "verb",
  steep: "adjective",
  high: "adjective",
  kept: "verb",
  running: "verb",
  Call: "verb",
  me: "pronoun",
  arrive: "verb",
  rains: "verb",
  game: "noun",
  inside: "adverb",
  waited: "verb",
  came: "verb",
  shop: "noun",
  closed: "adjective",
  she: "pronoun",
  worked: "verb",
  leave: "verb",
  turn: "verb",
  lights: "noun",
  ate: "verb",
  guests: "noun",
  gone: "verb",
  hurry: "verb",
  you: "pronoun",
  late: "adjective",
};

const notThisClass = (target: Pair) => (wrong: string) => {
  const [en, zh] = classDescription[entry(allWordClass, wrong)];
  return t(`“${wrong}” ${en}. ${target[0]}`, `“${wrong}” ${zh}。${target[1]}`);
};

const adjOrAdv = (wrong: string) =>
  wrong.endsWith("ness")
    ? t(
        `“${wrong}” is a noun, the name of a quality. The gap needs a word that describes, not one that names.`,
        `“${wrong}” 是名词，是一种性质的名称。空格需要的是起描述作用的词，而不是名称。`,
      )
    : wrong.endsWith("ly") || wrong === "well"
      ? t(
          `“${wrong}” is an adverb, which tells how an action is done. Check whether the gap describes an action, or the person or thing itself.`,
          `“${wrong}” 是副词，说明动作是怎样做的。看看空格描述的是动作，还是人或事物本身。`,
        )
      : t(
          `“${wrong}” is an adjective, which describes a person or thing. Check whether the gap describes an action, or the person or thing itself.`,
          `“${wrong}” 是形容词，描述人或事物。看看空格描述的是动作，还是人或事物本身。`,
        );

const prepositions = ["under", "through", "beside", "behind", "across", "from", "on", "with", "to", "after"];

const notPhrase = (wrong: string, right: string) =>
  wrong.toLowerCase().endsWith(` ${right.toLowerCase()}`)
    ? t(
        `“${wrong}” holds the phrase but also words before it. A prepositional phrase begins with the preposition itself, so leave out the words in front of it.`,
        `“${wrong}” 包含了这个短语，但也带上了它前面的词。介词短语从介词本身开始，所以要去掉它前面的词。`,
      )
    : wrong.split(/[ ,]+/).some((w) => prepositions.includes(w.toLowerCase()))
      ? t(
          `“${wrong}” has the preposition in the wrong place. A prepositional phrase begins with the preposition and runs to the noun after it.`,
          `“${wrong}” 中介词的位置不对。介词短语以介词开头，一直到它后面的名词。`,
        )
      : t(
          `“${wrong}” has no preposition, a word such as *under*, *from* or *across* that links a noun to the rest of the sentence.`,
          `“${wrong}” 里没有介词，也就是 *under*、*from*、*across* 这类把名词与句子其余部分联系起来的词。`,
        );

const notPhraseTarget = (wrong: string, _right: string, _shown: string, position: number) =>
  position === 1
    ? t(
        `“${wrong}” is inside the phrase itself. A phrase tells about a word outside it: ask which one, or where or when.`,
        `“${wrong}” 在短语内部。短语说明的是它外面的词：问一问是哪一个，或在哪里、什么时候。`,
      )
    : t(
        `“${wrong}” is not what the phrase tells about. Ask whether the phrase says which one of a noun, or where or when an action happens.`,
        `短语说明的不是“${wrong}”。问一问短语说的是某个名词中的哪一个，还是动作在哪里、什么时候发生。`,
      );

const conjunctionMeaning: Readonly<Record<string, Pair>> = {
  and: ["“and” adds one idea to another of the same kind.", "“and” 把同类的意思加在一起。"],
  but: [
    "“but” shows a contrast: the second part goes against what the first leads you to expect.",
    "“but” 表示转折：后半部分与前半部分让人预料的相反。",
  ],
  or: ["“or” offers a choice between two things.", "“or” 表示在两者之间选择。"],
  so: ["“so” shows a result: the second part happens because of the first.", "“so” 表示结果：后半部分因前半部分而发生。"],
  nor: ["“nor” adds a second negative idea after a first one.", "“nor” 在一个否定意思之后再加一个否定意思。"],
};

const notThisConjunction = (wrong: string) => {
  const [en, zh] = entry(conjunctionMeaning, wrong);
  return t(`${en} Check how the two parts of this sentence relate.`, `${zh}看看这句话两部分之间是什么关系。`);
};

const conjunctionComma = (wrong: string, right: string) => {
  const before = /, (and|but|or|so)\b/.test(wrong);
  const after = /\b(and|but|or|so),/.test(wrong);
  if (!right.includes(","))
    return before
      ? t(
          `“${wrong}” puts a comma before *and*, but *and* here joins only two words, not two complete sentences.`,
          `“${wrong}” 在 *and* 前加了逗号，但这里的 *and* 只连接两个词，而不是两个完整的句子。`,
        )
      : t(
          `“${wrong}” puts a comma right after *and*, cutting it off from the word it joins.`,
          `“${wrong}” 在 *and* 后面加了逗号，把它和所连接的词隔开了。`,
        );
  if (before && after)
    return t(
      `“${wrong}” puts a comma on both sides of the conjunction. Only one comma is needed, before it.`,
      `“${wrong}” 在连词两边都加了逗号。只需要一个逗号，放在连词前面。`,
    );
  if (after)
    return t(
      `“${wrong}” puts the comma after the conjunction. A comma that joins two sentences goes before the conjunction.`,
      `“${wrong}” 把逗号放在了连词后面。连接两个句子时，逗号放在连词前面。`,
    );
  return t(
    `“${wrong}” puts the comma inside the first sentence, where it splits words that belong together, and leaves none before the conjunction.`,
    `“${wrong}” 把逗号放在第一个句子里面，拆开了本该连在一起的词，而连词前却没有逗号。`,
  );
};

const runonKindFeedback: Readonly<Record<string, Pair>> = {
  Correct: [
    "A correct sentence separates two complete thoughts with a comma and a conjunction, a semicolon or a period. Check what stands between the two thoughts here.",
    "正确的句子会用逗号加连词、分号或句号隔开两个完整的意思。看看这里两个意思之间是什么。",
  ],
  "Run-on": [
    "A run-on joins two complete sentences with nothing at all between them. Check whether a mark or a word separates the two thoughts here.",
    "连写句把两个完整的句子直接连在一起，中间什么也没有。看看这里两个意思之间有没有标点或词隔开。",
  ],
  "Comma splice": [
    "A comma splice joins two complete sentences with only a comma. Check whether a comma alone, with no joining word, stands between the two thoughts here.",
    "逗号拼接只用一个逗号连接两个完整的句子。看看这里两个意思之间是否只有一个逗号、没有连接词。",
  ],
};

const notTheBreak = (wrong: string, _right: string, _shown: string, position: number) =>
  position === 0
    ? t(
        `“${wrong}” comes too early: the words after it still belong to the first thought. The break comes just before a new subject.`,
        `“${wrong}” 太靠前了：它后面的词仍属于第一个意思。断开的地方就在新的主语之前。`,
      )
    : t(
        `“${wrong}” is already in the second sentence, after its new subject. The first sentence ends before that subject.`,
        `“${wrong}” 已经在第二个句子里，位于新主语之后。第一个句子在那个主语之前就结束了。`,
      );

const subordinatorFeedback: Readonly<Record<string, Pair>> = {
  although: ["“although” signals a contrast: the rest happens in spite of it.", "“although” 表示让步：尽管如此，另一部分仍然发生。"],
  because: ["“because” gives a reason: the rest happens as a result of it.", "“because” 表示原因：另一部分因它而发生。"],
  unless: ["“unless” means *if not*: the rest happens only if this does not.", "“unless” 意思是“如果不”：只有它不发生时，另一部分才发生。"],
  until: ["“until” means *up to the time when*: the rest lasts until this happens.", "“until” 意思是“直到”：另一部分一直持续到它发生。"],
  if: ["“if” sets a condition: the rest happens only when this is true.", "“if” 表示条件：只有它成立时，另一部分才发生。"],
  while: ["“while” means *at the same time as*.", "“while” 意思是“与此同时”。"],
};

const notThisSubordinator = (wrong: string) => {
  const [en, zh] = entry(subordinatorFeedback, wrong.toLowerCase());
  return t(`${en} Check how the two ideas of this sentence relate.`, `${zh}看看这句话中两个意思是什么关系。`);
};

const clauseComma = (wrong: string, right: string) =>
  right.includes(",")
    ? t(
        `“${wrong}” puts the comma inside a clause, splitting words that belong together. The comma goes where the opening clause ends.`,
        `“${wrong}” 把逗号放在了从句或主句内部，拆开了本该连在一起的词。逗号应放在句首从句结束的地方。`,
      )
    : t(
        `“${wrong}” adds a comma that splits words that belong together. A clause at the end of a sentence takes no comma before it.`,
        `“${wrong}” 加的逗号拆开了本该连在一起的词。从句放在句末时，前面不加逗号。`,
      );

const relativeWords = ["who", "which", "that", "whose"];

const notRelativeClause = (wrong: string, right: string, shown: string) => {
  if (wrong.split(" ").some((w) => relativeWords.includes(w.toLowerCase())) && !wrong.startsWith(right.split(" ")[0]!))
    return t(
      `“${wrong}” starts before the relative word. The clause begins with *who*, *which*, *that* or *whose*.`,
      `“${wrong}” 在关系词之前就开始了。关系从句以 *who*、*which*、*that* 或 *whose* 开头。`,
    );
  if (shown.replace(right, "").includes(wrong))
    return t(
      `“${wrong}” belongs to the main sentence, outside the clause that describes the noun.`,
      `“${wrong}” 属于主句，不在修饰名词的从句里。`,
    );
  return t(
    `“${wrong}” does not cover the clause exactly. It starts at the relative word and stops where the main sentence picks up again.`,
    `“${wrong}” 没有准确地覆盖从句。从句从关系词开始，到主句重新接上的地方为止。`,
  );
};

const relativeWordFeedback: Readonly<Record<string, Pair>> = {
  who: ["“who” stands for a person.", "“who” 指人。"],
  which: ["“which” stands for a thing, and does not show ownership.", "“which” 指物，并且不表示所属。"],
  whose: ["“whose” shows ownership, so a noun that belongs to someone follows it.", "“whose” 表示所属，后面跟着属于某人的名词。"],
};

const notThisRelative = (wrong: string) => {
  const [en, zh] = entry(relativeWordFeedback, wrong);
  return t(
    `${en} Check whether the noun is a person or a thing, and whether something that belongs to it follows the gap.`,
    `${zh}看看名词是人还是物，以及空格后面是否跟着属于它的东西。`,
  );
};

const notAppositive = (wrong: string, right: string, shown: string) => {
  if (wrong.includes(right))
    return t(
      `“${wrong}” takes in the noun as well as its appositive. The appositive is only the phrase that renames the noun, not the noun itself.`,
      `“${wrong}” 把名词和它的同位语都选上了。同位语只是为名词换个说法的那个短语，不包括名词本身。`,
    );
  if (shown.includes(`${wrong}, ${right}`))
    return t(
      `“${wrong}” is the noun being renamed. The appositive is the phrase beside it that gives it another name.`,
      `“${wrong}” 是被换个说法的名词。同位语是它旁边给它换个名称的短语。`,
    );
  if (right.includes(wrong))
    return t(
      `“${wrong}” is only part of the appositive. Take the whole phrase that renames the noun.`,
      `“${wrong}” 只是同位语的一部分。要选出为名词换个说法的整个短语。`,
    );
  return t(
    `“${wrong}” belongs to the main sentence: it tells what happens, not another name for the noun.`,
    `“${wrong}” 属于主句：它说明发生了什么，而不是名词的另一个名称。`,
  );
};

const appositiveComma = (wrong: string, right: string, _shown: string, position: number) => {
  if (right.split(",").length === 2)
    return t(
      `“${wrong}” puts the comma in the wrong place, splitting words that belong together. The comma goes just before the appositive.`,
      `“${wrong}” 的逗号位置不对，拆开了本该连在一起的词。逗号应放在同位语前面。`,
    );
  if (position === 2)
    return t(
      `“${wrong}” puts the closing comma one word too late, after the verb, so it splits the verb from the rest of the sentence. The comma goes right after the appositive.`,
      `“${wrong}” 把后一个逗号放晚了一个词，放在了动词后面，把动词和句子其余部分隔开了。逗号应紧跟在同位语后面。`,
    );
  return position === 0
    ? t(
        `“${wrong}” leaves out the comma before the appositive, so the phrase is not set off from the noun it renames.`,
        `“${wrong}” 漏掉了同位语前面的逗号，同位语就没有与它所说明的名词隔开。`,
      )
    : t(
        `“${wrong}” leaves out the comma after the appositive, so the phrase runs into the rest of the sentence.`,
        `“${wrong}” 漏掉了同位语后面的逗号，同位语就和句子的其余部分连在了一起。`,
      );
};

const notParticipialPhrase = (wrong: string, right: string, shown: string) =>
  shown.replace(right, "").includes(wrong)
    ? t(
        `“${wrong}” belongs to the main sentence. A participial phrase begins with a verb form such as *laughing* or *covered* and describes a noun.`,
        `“${wrong}” 属于主句。分词短语以 *laughing* 或 *covered* 这样的动词形式开头，修饰名词。`,
      )
    : t(
        `“${wrong}” runs across the edge of the phrase. The phrase begins with its *-ing* or *-ed* form and stops where the main sentence starts.`,
        `“${wrong}” 越过了短语的边界。分词短语从 *-ing* 或 *-ed* 形式开始，到主句开始的地方为止。`,
      );

const participleForm = (wrong: string) => {
  if (wrong.endsWith(" by"))
    return t(
      `“${wrong}” makes the noun the one acted on, yet here the noun after the comma does the action.`,
      `“${wrong}” 让名词成了承受动作的一方，可这里逗号后的名词是动作的发出者。`,
    );
  if (wrong.endsWith("ing"))
    return t(
      `“${wrong}” means the noun does the action, yet here the noun after the comma is the one acted on.`,
      `“${wrong}” 表示名词发出动作，可这里逗号后的名词是承受动作的一方。`,
    );
  if (wrong.endsWith("ed"))
    return t(
      `“${wrong}” means the noun was acted on, yet here the noun after the comma does the action.`,
      `“${wrong}” 表示名词承受了动作，可这里逗号后的名词是动作的发出者。`,
    );
  if (wrong.endsWith("s"))
    return t(
      `“${wrong}” is a verb with *-s*, which needs a subject of its own. A phrase that describes a noun needs an *-ing* or *-ed* form.`,
      `“${wrong}” 是带 *-s* 的动词，需要自己的主语。修饰名词的短语需要 *-ing* 或 *-ed* 形式。`,
    );
  return t(
    `“${wrong}” is the plain form of the verb. A phrase that describes a noun needs an *-ing* or *-ed* form.`,
    `“${wrong}” 是动词原形。修饰名词的短语需要 *-ing* 或 *-ed* 形式。`,
  );
};

const clearModifier = (wrong: string) =>
  t(
    `In “${wrong}”, every describing phrase sits next to the word it describes, so this sentence has no modifier problem.`,
    `在“${wrong}”中，每个修饰短语都紧挨它所修饰的词，所以这句话的修饰语没有问题。`,
  );

const misplacedModifier = (wrong: string) =>
  t(
    `In “${wrong}”, a describing phrase sits next to the wrong word, so it seems to describe something it does not.`,
    `在“${wrong}”中，修饰短语挨着的词不对，看起来像在修饰它本不修饰的东西。`,
  );

const voiceFeedback: Readonly<Record<string, Pair>> = {
  Active: [
    "In the active voice the subject does the action. Check whether the subject here does something or has something done to it.",
    "主动语态中主语发出动作。看看这里的主语是在做某事，还是被做了某事。",
  ],
  "Passive, naming the doer": [
    "A passive sentence that names the doer does so after *by*, as in *by the chef*. Check whether the subject receives the action, and whether *by* names who did it.",
    "点出动作发出者的被动句会在 *by* 后面说出它，比如 *by the chef*。看看主语是否承受动作，以及 *by* 是否说出了是谁做的。",
  ],
  "Passive, without the doer": [
    "A passive sentence without the doer never says who did the action. Check whether the subject receives the action, and whether a *by* phrase names who did it.",
    "不点出动作发出者的被动句不会说明是谁做的。看看主语是否承受动作，以及有没有 *by* 短语说出是谁做的。",
  ],
};

const notActiveVersion = (wrong: string, _right: string, _shown: string, position: number) =>
  position === 0
    ? t(
        `“${wrong}” is active, but it makes the receiver of the action the doer, which changes the meaning.`,
        `“${wrong}” 是主动形式，但它把动作的承受者变成了发出者，意思变了。`,
      )
    : t(`“${wrong}” is still passive, and it swaps who does what.`, `“${wrong}” 仍是被动形式，而且颠倒了谁做了什么。`);

const notParallel = (wrong: string) =>
  t(
    `In “${wrong}”, one item has a different form from the others, so the pattern breaks.`,
    `在“${wrong}”中，有一项的形式与其他项不同，模式被打破了。`,
  );

const stillNotParallel = (wrong: string, _right: string, shown: string) =>
  shown.includes(wrong)
    ? t(
        `“${wrong}” keeps the kind of words that broke the pattern in the first place. Look at the form of the other items.`,
        `“${wrong}” 保留了原本打破模式的那类词。看看其他各项的形式。`,
      )
    : t(`“${wrong}” still has a different form from the other items in the list.`, `“${wrong}” 的形式仍与列表中的其他项不同。`);

// More items, built from hand-written cores by deterministic templates.

const upper = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/** describedScenes are sentences in four parts: adjective, noun, verb and the object noun. */
const describedScenes: readonly (readonly [adjective: string, noun: string, verb: string, object: string])[] = [
  ["proud", "captain", "steered", "ship"],
  ["sleepy", "cat", "watched", "birds"],
  ["muddy", "boots", "left", "prints"],
  ["clever", "student", "solved", "puzzle"],
  ["old", "tractor", "pulled", "wagon"],
  ["hungry", "bear", "found", "honey"],
  ["patient", "teacher", "answered", "question"],
  ["bright", "lamp", "lit", "room"],
  ["tiny", "ant", "carried", "crumb"],
  ["loud", "drum", "shook", "floor"],
  ["cheerful", "clerk", "wrapped", "present"],
  ["gentle", "giant", "lifted", "boulder"],
  ["rusty", "key", "opened", "chest"],
  ["brave", "knight", "guarded", "gate"],
  ["noisy", "crow", "stole", "bread"],
  ["careful", "driver", "passed", "truck"],
  ["fresh", "paint", "covered", "wall"],
  ["wise", "owl", "studied", "forest"],
  ["shiny", "coin", "caught", "light"],
  ["busy", "chef", "chopped", "onions"],
  ["quiet", "librarian", "stamped", "cards"],
  ["sticky", "jam", "coated", "spoon"],
];
const modifierKindMore: readonly ChoiceItem[] = describedScenes.map(([a, n, v, o]) => [`The ${a} ${n} ${v} the ${o}.`, a, [n, v, o]]);

/** actionScenes are sentences in three parts: noun, verb and adverb. */
const actionScenes: readonly (readonly [noun: string, verb: string, adverb: string])[] = [
  ["swimmer", "dove", "gracefully"],
  ["puppy", "barked", "excitedly"],
  ["owl", "hooted", "softly"],
  ["crowd", "waited", "patiently"],
  ["students", "listened", "carefully"],
  ["kettle", "whistled", "loudly"],
  ["snow", "fell", "silently"],
  ["guard", "spoke", "firmly"],
  ["dancer", "spun", "quickly"],
  ["rabbit", "hopped", "away"],
  ["mechanic", "worked", "tirelessly"],
  ["boat", "rocked", "gently"],
  ["twins", "argued", "constantly"],
  ["traveler", "returned", "yesterday"],
  ["thief", "crept", "quietly"],
  ["sun", "rose", "early"],
  ["children", "played", "outside"],
  ["clock", "ticked", "steadily"],
  ["visitors", "arrived", "today"],
  ["batter", "swung", "hard"],
  ["eagle", "soared", "high"],
  ["audience", "clapped", "politely"],
];
const adverbMore: readonly ChoiceItem[] = actionScenes.map(([n, v, d]) => [`The ${n} ${v} ${d}.`, d, [n, v, "The"]]);

/** formTriples are an adjective, its adverb and its noun, each with a sentence for the adverb and one for the adjective. */
const formTriples: readonly (readonly [adjective: string, adverb: string, noun: string, forAdverb: string, forAdjective: string])[] = [
  ["careful", "carefully", "carefulness", "Mia carried the eggs ___.", "Mia is a ___ driver."],
  ["happy", "happily", "happiness", "The children laughed ___.", "The children looked ___."],
  ["kind", "kindly", "kindness", "The nurse spoke ___ to us.", "The nurse was ___."],
  ["soft", "softly", "softness", "The music played ___.", "The blanket feels ___."],
  ["calm", "calmly", "calmness", "Dad answered ___.", "The lake was ___ this morning."],
  ["polite", "politely", "politeness", "Leo asked ___ for water.", "Leo is always ___."],
  ["neat", "neatly", "neatness", "She wrote her name ___.", "Her handwriting is ___."],
  ["eager", "eagerly", "eagerness", "The puppy waited ___ for dinner.", "The puppy seemed ___."],
  ["sweet", "sweetly", "sweetness", "The bird sang ___.", "The peaches taste ___."],
  ["loud", "loudly", "loudness", "The fans cheered ___.", "The fans were ___."],
];
const adjOrAdvMore: readonly ChoiceItem[] = formTriples.flatMap(([adj, adv, noun, forAdv, forAdj]): ChoiceItem[] => [
  [forAdv, adv, [adj, noun]],
  [forAdj, adj, [adv, noun]],
]);

const phraseMore: readonly ChoiceItem[] = [
  ["The fox hid behind the old barn.", "behind the old barn", ["The fox", "hid behind the old barn", "the old"]],
  ["A girl with long braids smiled.", "with long braids", ["A girl", "braids smiled", "long braids"]],
  ["We walked across the wooden bridge.", "across the wooden bridge", ["We walked", "walked across", "the wooden"]],
  ["The vase on the windowsill broke.", "on the windowsill", ["The vase on the windowsill", "windowsill broke", "vase on"]],
  ["Ben swam to the floating dock.", "to the floating dock", ["Ben swam", "swam to", "the floating"]],
  ["A postcard from Paris came today.", "from Paris", ["A postcard", "came today", "Paris came"]],
  ["The train rushed through the tunnel.", "through the tunnel", ["The train", "rushed through the tunnel", "train rushed"]],
  ["My shoes are under the bed.", "under the bed", ["My shoes", "are under", "shoes are"]],
  ["The baby sat beside her brother.", "beside her brother", ["The baby", "sat beside her brother", "her brother"]],
  ["After the concert, we ate pizza.", "After the concert", ["we ate", "ate pizza", "concert, we"]],
  ["The man with the camera waved.", "with the camera", ["The man with the camera", "camera waved", "the man with"]],
  ["Ducks paddled across the pond.", "across the pond", ["Ducks paddled", "paddled across", "the pond"]],
  ["The note from my teacher was short.", "from my teacher", ["The note from my teacher", "was short", "teacher was"]],
  ["The kite drifted behind the trees.", "behind the trees", ["The kite", "drifted behind", "kite drifted"]],
  ["Pia rode her bike to the library.", "to the library", ["Pia rode", "her bike to the library", "bike to"]],
  ["The keys on the hook are mine.", "on the hook", ["The keys", "are mine", "hook are"]],
  ["A deer ran through the meadow.", "through the meadow", ["A deer", "ran through the meadow", "the meadow"]],
  ["We played chess after dinner.", "after dinner", ["We played", "played chess", "chess after"]],
  ["The puppy curled up beside the fire.", "beside the fire", ["The puppy", "curled up", "up beside"]],
  ["The bucket under the sink is cracked.", "under the sink", ["The bucket under the sink", "is cracked", "sink is"]],
];

const phraseJobMore: readonly ChoiceItem[] = [
  ["The girl **with the kite** laughed.", "girl", ["laughed", "kite"]],
  ["We swam **in the lake**.", "swam", ["We", "lake"]],
  ["The bread **on the counter** is fresh.", "bread", ["fresh", "counter"]],
  ["He napped **after lunch**.", "napped", ["He", "lunch"]],
  ["The store **across the street** sells toys.", "store", ["sells", "street"]],
  ["They hid **behind the shed**.", "hid", ["They", "shed"]],
  ["The picture **above the fireplace** fell.", "picture", ["fell", "fireplace"]],
  ["Mom jogs **before breakfast**.", "jogs", ["Mom", "breakfast"]],
  ["The bench **under the tree** is wet.", "bench", ["wet", "tree"]],
  ["The cat sleeps **on the sofa**.", "sleeps", ["cat", "sofa"]],
  ["A friend **from Spain** visited.", "friend", ["visited", "Spain"]],
  ["We camped **near the river**.", "camped", ["We", "river"]],
  ["The boy **in the blue coat** waved.", "boy", ["waved", "coat"]],
  ["She studied **during the storm**.", "studied", ["She", "storm"]],
  ["The road **to the farm** is muddy.", "road", ["muddy", "farm"]],
  ["The birds flew **over the hill**.", "flew", ["birds", "hill"]],
  ["The lamp **beside the bed** flickered.", "lamp", ["flickered", "bed"]],
  ["Leo practiced **at the gym**.", "practiced", ["Leo", "gym"]],
  ["The cookies **in the jar** are gone.", "cookies", ["gone", "jar"]],
  ["The plane landed **at noon**.", "landed", ["plane", "noon"]],
  ["The jacket **with the hood** is mine.", "jacket", ["mine", "hood"]],
  ["Grandma knits **by the window**.", "knits", ["Grandma", "window"]],
];

const fanboysMore: readonly ChoiceItem[] = [
  ["The movie was long, ___ it was exciting.", "but", ["so", "or"]],
  ["I was thirsty, ___ I drank some water.", "so", ["but", "or"]],
  ["Do you want soup, ___ would you like salad?", "or", ["so", "but"]],
  ["Max plays soccer, ___ his sister plays tennis.", "and", ["so", "or"]],
  ["The shop was closed, ___ we came back later.", "so", ["or", "but"]],
  ["She trained hard, ___ she did not win.", "but", ["so", "or"]],
  ["We can paint the room blue, ___ we can paint it green.", "or", ["so", "but"]],
  ["The dog barked, ___ the cat hissed.", "and", ["or", "so"]],
  ["The map was old, ___ it was still useful.", "but", ["so", "or"]],
  ["The bus was late, ___ we walked to school.", "so", ["or", "nor"]],
  ["You can call me, ___ you can send a note.", "or", ["so", "but"]],
  ["He does not eat meat, ___ does he eat fish.", "nor", ["and", "so"]],
  ["The sun came out, ___ the snow began to melt.", "so", ["or", "nor"]],
  ["My cousin lives far away, ___ we talk every week.", "but", ["so", "or"]],
  ["The kitten was tiny, ___ it was very brave.", "but", ["so", "or"]],
  ["Grandpa cooked dinner, ___ I set the table.", "and", ["or", "nor"]],
  ["The ice was thin, ___ nobody skated on it.", "so", ["but", "or"]],
  ["Shall we take the train, ___ shall we drive?", "or", ["so", "nor"]],
  ["She did not like the play, ___ did her friends.", "nor", ["but", "so"]],
  ["The garden is small, ___ it grows lots of beans.", "but", ["or", "so"]],
];

/** compounds are two complete thoughts that can be joined: first, conjunction, second, a word early in the first and a word late in the second. */
const compounds: readonly (readonly [first: string, conjunction: string, second: string, early: string, late: string])[] = [
  ["The lights went out", "and", "the room went dark", "lights", "dark"],
  ["I knocked twice", "but", "nobody answered", "knocked", "answered"],
  ["We could bake cookies", "or", "we could make muffins", "bake", "make"],
  ["The road was flooded", "so", "the bus took another way", "road", "bus"],
  ["Mia drew the map", "and", "Sam wrote the clues", "drew", "wrote"],
  ["The puppy is small", "but", "it eats a lot", "puppy", "eats"],
  ["You can sit here", "or", "you can stand by the door", "sit", "stand"],
  ["The milk was sour", "so", "I poured it out", "milk", "poured"],
  ["The wind howled", "and", "the windows rattled", "wind", "rattled"],
  ["Dad called the shop", "but", "the line was busy", "called", "busy"],
  ["The game ended early", "so", "we went for ice cream", "game", "went"],
  ["Nina fed the fish", "and", "Omar walked the dog", "fed", "walked"],
  ["The phone rang", "and", "Grandma answered it", "phone", "answered"],
  ["The soup was hot", "so", "we waited a minute", "soup", "waited"],
  ["Kai lost his ticket", "but", "the guard let him in", "lost", "let"],
  ["The stars came out", "and", "the owls began to hoot", "stars", "began"],
  ["Our team scored late", "so", "the fans cheered", "team", "cheered"],
  ["The box was heavy", "but", "Ava lifted it", "box", "lifted"],
  ["We packed our bags", "and", "Dad loaded the car", "packed", "loaded"],
  ["The trail was steep", "so", "we rested often", "trail", "rested"],
];
const lastWord = (s: string) => s.split(" ").at(-1)!;
const runOn = ([first, , second]: (typeof compounds)[number]) => `${first} ${second}.`;

const conjunctionCommaMore: readonly ChoiceItem[] = [
  ...compounds.slice(0, 14).map(([first, conjunction, second]): ChoiceItem => {
    const words = first.split(" ");
    const k = words.length > 3 ? 2 : 1;
    return [
      "",
      `${first}, ${conjunction} ${second}.`,
      [`${first} ${conjunction}, ${second}.`, `${words.slice(0, k).join(" ")}, ${words.slice(k).join(" ")} ${conjunction} ${second}.`],
    ];
  }),
  ...[
    ["Cats", "dogs ran across the yard."],
    ["She laughed", "cried at the movie."],
    ["We need flour", "sugar for the cake."],
    ["He swept", "mopped the floor."],
    ["The bread was warm", "soft."],
    ["Rice", "beans filled the pot."],
    ["Bring a pen", "a notebook."],
    ["The kids jumped", "shouted."],
  ].map(([a, b]): ChoiceItem => ["", `${a} and ${b}`, [`${a}, and ${b}`, `${a} and, ${b}`]]),
];

const runonKindMore: readonly ChoiceItem[] = compounds.map((c, j) => {
  const [first, conjunction, second] = c;
  const k = (j % 3) as 0 | 1 | 2;
  if (k === 1) return kind(runOn(c), 1);
  if (k === 2) return kind(`${first}, ${second}.`, 2);
  return kind(j % 2 === 0 ? `${first}, ${conjunction} ${second}.` : `${first}. ${upper(second)}.`, 0);
});

const firstSentenceMore: readonly ChoiceItem[] = compounds.map((c) => [runOn(c), lastWord(c[0]), [c[3], c[4]]]);

const subordinatorMore: readonly ChoiceItem[] = [
  ["We waited inside until the rain stopped.", "until", ["waited", "inside", "rain"]],
  ["Because the floor was wet, Ana slipped.", "Because", ["floor", "wet", "slipped"]],
  ["Ring the bell when you get there.", "when", ["Ring", "bell", "get"]],
  ["If you finish early, read a book.", "If", ["finish", "early", "read"]],
  ["Although Max was tired, he kept dancing.", "Although", ["tired", "kept", "dancing"]],
  ["The dog sleeps while we eat.", "while", ["dog", "sleeps", "eat"]],
  ["Since you asked, I will tell you.", "Since", ["asked", "tell", "I"]],
  ["Wash your hands before you eat dinner.", "before", ["Wash", "hands", "dinner"]],
  ["After the guests left, we cleaned up.", "After", ["guests", "left", "cleaned"]],
  ["Unless it snows, school will open.", "Unless", ["snows", "school", "open"]],
  ["She hummed while she painted.", "while", ["hummed", "painted", "she"]],
  ["We stayed late because the show was fun.", "because", ["stayed", "show", "fun"]],
  ["When the whistle blew, the players stopped.", "When", ["whistle", "blew", "players"]],
  ["I will wait until you return.", "until", ["wait", "I", "return"]],
  ["Although the soup was cold, Leo ate it.", "Although", ["soup", "cold", "ate"]],
  ["If the store is open, buy milk.", "If", ["store", "open", "buy"]],
  ["The baby cried because she was hungry.", "because", ["baby", "cried", "hungry"]],
  ["Before the sun rose, the farmer milked the cows.", "Before", ["sun", "rose", "farmer"]],
  ["Since the bridge was closed, we took a ferry.", "Since", ["bridge", "took", "ferry"]],
  ["Tell me if you need help.", "if", ["Tell", "me", "help"]],
];

/** moreWordClass gives the class of every wrong option in the added items. */
const moreWordClass: Readonly<Record<string, WordClass>> = {
  ...Object.fromEntries(
    describedScenes.flatMap(([, n, v, o]) => [
      [n, "noun"],
      [v, "verb"],
      [o, "noun"],
    ]),
  ),
  ...Object.fromEntries(
    actionScenes.flatMap(([n, v]) => [
      [n, "noun"],
      [v, "verb"],
    ]),
  ),
  ...Object.fromEntries(
    "rain floor bell dog hands dinner guests show whistle players soup store baby sun farmer bridge ferry help"
      .split(" ")
      .map((w) => [w, "noun"]),
  ),
  ...Object.fromEntries(
    "slipped Ring get finish read dancing sleeps eat asked tell Wash left cleaned snows hummed painted wait return buy cried rose took Tell"
      .split(" ")
      .map((w) => [w, "verb"]),
  ),
  ...Object.fromEntries("wet tired open fun cold hungry".split(" ").map((w) => [w, "adjective"])),
  early: "adverb",
  I: "pronoun",
};

const subordinatorMeaningMore: readonly ChoiceItem[] = [
  ["We stayed indoors ___ it was raining.", "because", ["although", "until"]],
  ["___ the test was hard, Mia passed it.", "Although", ["Because", "Unless"]],
  ["Keep stirring ___ the sauce gets thick.", "until", ["although", "because"]],
  ["___ you water the seeds, they will not grow.", "Unless", ["Because", "While"]],
  ["You may play outside ___ you finish your chores.", "after", ["although", "unless"]],
  ["The phone rang ___ I was in the shower.", "while", ["because", "unless"]],
  ["___ it is sunny tomorrow, we will go to the beach.", "If", ["Although", "Until"]],
  ["Dan was late ___ his alarm did not ring.", "because", ["although", "while"]],
  ["___ she was scared, she climbed the ladder.", "Although", ["Because", "If"]],
  ["Stay on the path ___ you see the red sign.", "until", ["although", "because"]],
  ["The cake will burn ___ you take it out soon.", "unless", ["because", "while"]],
  ["He reads comics ___ he waits for the bus.", "while", ["although", "unless"]],
  ["We cannot go in ___ the doors open.", "until", ["because", "if"]],
  ["___ you are cold, put on a sweater.", "If", ["Although", "Until"]],
  ["The streets were wet ___ it had rained all night.", "because", ["although", "unless"]],
  ["___ the dog barked loudly, the baby kept sleeping.", "Although", ["Because", "If"]],
  ["Bring an umbrella ___ it rains.", "in case", ["although", "until"]],
  ["Turn off the stove ___ you leave the kitchen.", "before", ["although", "unless"]],
  ["I hum ___ I walk to school.", "while", ["because", "unless"]],
  ["The team won ___ their best player was sick.", "although", ["because", "if"]],
];

/** clausePairs are a subordinating conjunction, its clause, and the main clause. */
const clausePairs: readonly (readonly [subordinator: string, clause: string, main: string])[] = [
  ["When", "the movie ended", "we clapped"],
  ["Because", "the road was wet", "the bus moved slowly"],
  ["If", "you see Ana", "give her this note"],
  ["Although", "the water was cold", "we swam anyway"],
  ["After", "the rain stopped", "the birds sang"],
  ["Before", "you cross the street", "look both ways"],
  ["Since", "the store was closed", "we went home"],
  ["While", "Dad cooked dinner", "I set the table"],
  ["Unless", "you hurry", "you will miss the train"],
  ["Until", "the bell rings", "stay in your seat"],
  ["As soon as", "the doors opened", "the crowd rushed in"],
];
const clauseCommaMore: readonly ChoiceItem[] = clausePairs.flatMap(([sub, clause, main]): ChoiceItem[] => {
  const [head, ...rest] = main.split(" ");
  const low = sub.toLowerCase();
  return [
    ["", `${sub} ${clause}, ${main}.`, [`${sub}, ${clause} ${main}.`, `${sub} ${clause} ${head}, ${rest.join(" ")}.`]],
    ["", `${upper(main)} ${low} ${clause}.`, [`${upper(main)} ${low}, ${clause}.`, `${upper(head!)}, ${rest.join(" ")} ${low} ${clause}.`]],
  ];
});

/** framePeople are a name, its pronoun, its past and present forms of be, for sentences built from frames. */
const framePeople: readonly (readonly [name: string, pronoun: string, was: string, is: string])[] = [
  ["Mia", "she", "was", "is"],
  ["Tom", "he", "was", "is"],
  ["My parents", "they", "were", "are"],
  ["Ben", "he", "was", "is"],
  ["The twins", "they", "were", "are"],
  ["Grandma", "she", "was", "is"],
  ["Our teacher", "she", "was", "is"],
  ["Leo", "he", "was", "is"],
];
/** inner writes a word from the start of a sentence as it reads inside one: names keep their capital. */
const inner = (s: string) => (/^(Mia|Tom|Ben|Leo|Grandma)\b/u.test(s) ? s : s[0]!.toLowerCase() + s.slice(1));
const fillPerson = (frame: string, [name, pronoun, was, is]: (typeof framePeople)[number]) =>
  upper(
    frame
      .replace(/^\{S\}/u, name)
      .replaceAll("{S}", inner(name))
      .replaceAll("{p}", pronoun)
      .replaceAll("{was}", was)
      .replaceAll("{is}", is),
  );

/** conjunctionFrames are sentences about a person with a gap for a coordinating conjunction, the right one and two wrong ones. */
const conjunctionFrames: readonly (readonly [frame: string, right: string, wrong: readonly [string, string]])[] = [
  ["{S} {was} tired, ___ {p} went to bed early.", "so", ["but", "or"]],
  ["{S} {was} tired, ___ {p} kept working.", "but", ["so", "or"]],
  ["{S} can walk, ___ {p} can take the bus.", "or", ["so", "nor"]],
  ["{S} missed the bus, ___ {p} walked to school.", "so", ["or", "nor"]],
  ["{S} studied hard, ___ {p} failed the test.", "but", ["so", "or"]],
  ["{S} did not eat breakfast, ___ did {p} eat lunch.", "nor", ["and", "so"]],
  ["{S} found a coin, ___ {p} gave it to the teacher.", "and", ["or", "nor"]],
  ["{S} felt sick, ___ {p} stayed at home.", "so", ["but", "or"]],
  ["{S} {was} hungry, ___ the fridge was empty.", "but", ["so", "or"]],
  ["Should {p} take the train, ___ should {p} drive?", "or", ["so", "nor"]],
  ["{S} {was} not at school, ___ {was} {p} at home.", "nor", ["and", "so"]],
  ["{S} washed the dishes, ___ {p} dried them.", "and", ["or", "nor"]],
];
const fanboysFrames: readonly ChoiceItem[] = everyPair(conjunctionFrames, framePeople).map(
  ([[frame, right, wrong], who]): ChoiceItem => [fillPerson(frame, who), right, wrong],
);

/** framedCompounds are the plain frames as two complete thoughts and a conjunction, for the comma before it. */
const framedCompounds: readonly (readonly [first: string, conjunction: string, second: string])[] = everyPair(
  conjunctionFrames.filter(([frame]) => !/\?$|did \{p\}|\{was\} \{p\}/u.test(frame)),
  framePeople,
).map(([[frame, right], who]) => {
  const [first, second] = fillPerson(frame, who).split(", ___ ") as [string, string];
  return [first, right, second.slice(0, -1)] as const;
});
const conjunctionCommaFrames: readonly ChoiceItem[] = framedCompounds.map(([first, conjunction, second]): ChoiceItem => {
  const words = first.split(" ");
  const k = words.length > 3 ? 2 : 1;
  return [
    "",
    `${first}, ${conjunction} ${second}.`,
    [`${first} ${conjunction}, ${second}.`, `${words.slice(0, k).join(" ")}, ${words.slice(k).join(" ")} ${conjunction} ${second}.`],
  ];
});

/** runonKindFrames are every framed compound as a run-on, a comma splice and a correct sentence. */
const runonKindFrames: readonly ChoiceItem[] = framedCompounds.flatMap(([first, conjunction, second]): ChoiceItem[] => [
  kind(`${first} ${second}.`, 1),
  kind(`${first}, ${second}.`, 2),
  kind(`${first}, ${conjunction} ${second}.`, 0),
]);
/** firstSentenceFrames are the framed compounds as run-ons, with a word too early and a word too late as wrong breaks. */
const firstSentenceFrames: readonly ChoiceItem[] = framedCompounds.map(([first, , second]): ChoiceItem => {
  const words = first.split(" ");
  return [`${first} ${second}.`, lastWord(first), [words.at(-2)!, lastWord(second)]];
});

/** framedRelatives are sentences with a relative clause: noun, relative word, clause, rest, and whether the clause only adds information. */
const framedRelatives: readonly (readonly [string, "who" | "that" | "which" | "whose", string, string, boolean])[] = [
  ...everyTriple(
    ["The girl", "The man", "The woman", "The boy", "The teacher", "The doctor", "The nurse"],
    ["lives next door", "helped me", "found my keys", "sings in the choir", "sits by the window", "called you"],
    ["is my cousin", "waved at us", "says hello every day", "is very kind"],
  ).map(([noun, clause, rest]) => [noun, "who", clause, rest, false] as const),
  ...everyTriple(
    ["The bag", "The bike", "The phone", "The book", "The lamp", "The jacket"],
    ["I bought", "Mia lent me", "we found in the park", "Dad fixed", "you wanted"],
    ["is on the table", "is in my room", "is under the bed"],
  ).map(([noun, clause, rest]) => [noun, "that", clause, rest, false] as const),
  ...everyTriple(
    ["The boy", "The woman", "The man", "The girl", "The teacher"],
    ["bike was stolen", "dog ran away", "car broke down", "phone rang", "bag was lost"],
    ["called the police", "looked upset", "asked for help"],
  ).map(([noun, clause, rest]) => [noun, "whose", clause, rest, false] as const),
  ...everyTriple(
    ["My bike", "Our old car", "This bag", "My laptop", "The blue lamp"],
    ["is quite old", "was a gift", "cost a lot", "I bought last year"],
    ["is my favorite", "is still in good shape"],
  ).map(([noun, clause, rest]) => [noun, "which", clause, rest, true] as const),
];
const relativeWrongs: Readonly<Record<string, readonly [string, string]>> = {
  who: ["which", "whose"],
  that: ["who", "whose"],
  which: ["who", "whose"],
  whose: ["who", "which"],
};
const relativeOf = (noun: string, word: string, clause: string, rest: string, adds: boolean) =>
  adds ? `${noun}, ${word} ${clause}, ${rest}.` : `${noun} ${word} ${clause} ${rest}.`;
/** relativeWordFrames and relativeFindFrames ask for the relative word, and for the clause, of the framed relatives. */
const relativeWordFrames: readonly ChoiceItem[] = framedRelatives.map(
  ([noun, word, clause, rest, adds]): ChoiceItem => [relativeOf(noun, "___", clause, rest, adds), word, [...relativeWrongs[word]!]],
);
const relativeFindFrames: readonly ChoiceItem[] = framedRelatives.map(
  ([noun, word, clause, rest, adds]): ChoiceItem => [
    relativeOf(noun, word, clause, rest, adds),
    `${word} ${clause}`,
    [noun, rest, `${clause.split(" ").slice(-2).join(" ")}${adds ? "," : ""} ${rest.split(" ")[0]}`],
  ],
);

/** voiceDoers are a doer as it reads inside a sentence, and whether it is plural. */
const voiceDoers: readonly (readonly [string, boolean])[] = [
  ["Sam", false],
  ["Mia", false],
  ["the children", true],
  ["my mother", false],
  ["the teacher", false],
  ["our neighbors", true],
  ["Grandpa", false],
];
/** voiceActs are a verb in the past, its participle and what it was done to. */
const voiceActs: readonly (readonly [string, string, string])[] = [
  ["painted", "painted", "the fence"],
  ["cleaned", "cleaned", "the room"],
  ["wrote", "written", "the letter"],
  ["opened", "opened", "the window"],
  ["found", "found", "the map"],
  ["cooked", "cooked", "the dinner"],
  ["fixed", "fixed", "the bike"],
  ["washed", "washed", "the car"],
  ["broke", "broken", "the vase"],
  ["sold", "sold", "the house"],
];
const voicePairs = everyPair(voiceDoers, voiceActs);
/** voiceKindFrames are every doer and act as an active sentence, a passive naming the doer, and a passive without it. */
const voiceKindFrames: readonly ChoiceItem[] = voicePairs
  .slice(0, 40)
  .flatMap(([[doer], [past, participle, object]]): ChoiceItem[] => [
    voice(`${upper(doer)} ${past} ${object}.`, true),
    voice(`${upper(object)} was ${participle} by ${doer}.`, false),
    voice(`${upper(object)} was ${participle}.`, false),
  ]);
/** toActiveFrames ask for the active version of a passive naming the doer, with the roles swapped in the wrong ones. */
const toActiveFrames: readonly ChoiceItem[] = voicePairs.map(
  ([[doer, plural], [past, participle, object]]): ChoiceItem => [
    `${upper(object)} was ${participle} by ${doer}.`,
    `${upper(doer)} ${past} ${object}.`,
    [`${upper(object)} ${past} ${doer}.`, `${upper(doer)} ${plural ? "were" : "was"} ${participle} by ${object}.`],
  ],
);

/** clauseFrames are a subordinating conjunction, a clause and a main clause about a person, the name in whichever comes first. */
const clauseFrames: readonly (readonly [sub: string, clause: string, main: string, wrong: readonly [string, string, string]])[] = [
  ["When", "{S} got home", "{p} made some tea", ["got", "home", "tea"]],
  ["Because", "{S} {was} late", "{p} ran to the bus stop", ["late", "ran", "bus"]],
  ["Although", "{S} {was} tired", "{p} finished the work", ["tired", "finished", "work"]],
  ["After", "{S} ate lunch", "{p} went for a walk", ["ate", "lunch", "walk"]],
  ["Before", "{S} left the house", "{p} locked the door", ["left", "house", "door"]],
  ["If", "{S} {is} free tomorrow", "{p} will help us", ["free", "tomorrow", "help"]],
  ["While", "{S} waited for the bus", "{p} read a book", ["waited", "bus", "book"]],
  ["Since", "{S} had no money", "{p} stayed at home", ["had", "money", "stayed"]],
  ["As soon as", "{S} saw the dog", "{p} smiled", ["saw", "dog", "smiled"]],
];
const swapNames = (frame: string) => frame.replaceAll("{S}", "\u0000").replaceAll("{p}", "{S}").replaceAll("\u0000", "{p}");
const clauseCommaFrames: readonly ChoiceItem[] = everyPair(clauseFrames, framePeople).map(([[sub, clause, main], who], k): ChoiceItem => {
  if (k % 2 === 0) {
    const c = inner(fillPerson(clause, who));
    const m = inner(fillPerson(main, who));
    const [head, ...rest] = m.split(" ");
    return ["", `${sub} ${c}, ${m}.`, [`${sub}, ${c} ${m}.`, `${sub} ${c} ${head}, ${rest.join(" ")}.`]];
  }
  const m = fillPerson(swapNames(main), who);
  const c = inner(fillPerson(swapNames(clause), who));
  const [head, ...rest] = m.split(" ");
  const low = sub.toLowerCase();
  return ["", `${m} ${low} ${c}.`, [`${m} ${low}, ${c}.`, `${head}, ${rest.join(" ")} ${low} ${c}.`]];
});
const subordinatorFrames: readonly ChoiceItem[] = everyPair(clauseFrames, framePeople).map(
  ([[sub, clause, main, wrong], who], k): ChoiceItem => {
    const sentence =
      k % 2 === 0
        ? `${sub} ${inner(fillPerson(clause, who))}, ${inner(fillPerson(main, who))}.`
        : `${fillPerson(swapNames(main), who)} ${sub.toLowerCase()} ${inner(fillPerson(swapNames(clause), who))}.`;
    return [sentence, k % 2 === 0 ? sub : sub.toLowerCase(), wrong];
  },
);

/** meaningFrames are sentences about a person with a gap for a subordinating conjunction, the right one and two wrong ones. */
const meaningFrames: readonly (readonly [frame: string, right: string, wrong: readonly [string, string]])[] = [
  ["{S} stayed indoors ___ it was raining.", "because", ["although", "until"]],
  ["___ the test was hard, {S} passed it.", "Although", ["Because", "Unless"]],
  ["{S} waited at the door ___ the bell rang.", "until", ["although", "because"]],
  ["{S} will miss the bus ___ {p} hurries.", "unless", ["because", "while"]],
  ["{S} hummed a song ___ {p} cooked.", "while", ["because", "unless"]],
  ["___ it is sunny tomorrow, {S} will go to the beach.", "If", ["Although", "Until"]],
  ["{S} washed {p} hands ___ {p} ate.", "before", ["although", "unless"]],
  ["{S} went to bed ___ the film ended.", "after", ["although", "unless"]],
  ["{S} smiled ___ {p} {was} very nervous.", "although", ["because", "if"]],
  ["{S} could not sleep ___ the room was too hot.", "because", ["although", "unless"]],
];
const subordinatorMeaningFrames: readonly ChoiceItem[] = everyPair(meaningFrames, framePeople)
  .filter(([[frame], [, pronoun]]) => !(frame.includes("hurries") && pronoun === "they"))
  .map(
    ([[frame, right, wrong], who]): ChoiceItem => [
      fillPerson(frame, who).replace(
        /\b(she|he|they) hands\b/u,
        (_, p: string) => `${{ she: "her", he: "his", they: "their" }[p as "she"]} hands`,
      ),
      right,
      wrong,
    ],
  );

/** frameWordClass gives the class of every wrong option in the sentences built from frames. */
const frameWordClass: Readonly<Record<string, WordClass>> = {
  ...Object.fromEntries("home tea bus work lunch walk house door book money dog".split(" ").map((w) => [w, "noun"])),
  ...Object.fromEntries("got ran finished ate left waited had stayed saw smiled help".split(" ").map((w) => [w, "verb"])),
  late: "adjective",
  tired: "adjective",
  free: "adjective",
  tomorrow: "adverb",
};

// Crossed items: frames, people and phrases multiply the scenes above into a hundred items or more for each bank.

/** sceneFrames open a scene with a phrase whose noun is the last word, so that noun can serve as a wrong option. */
const sceneFrames: readonly (readonly [opening: string, noun: string])[] = [
  ["In the story", "story"],
  ["In the film", "film"],
  ["In my dream", "dream"],
  ["In the picture book", "book"],
  ["In the video", "video"],
];
const modifierKindCross: readonly ChoiceItem[] = sceneFrames.flatMap(([opening], f) =>
  describedScenes.map(
    ([a, n, v, o], i): ChoiceItem => [`${opening}, the ${a} ${n} ${v} the ${o}.`, a, (i + f) % 2 === 0 ? [n, v, o] : [o, n, v]],
  ),
);
const adverbCross: readonly ChoiceItem[] = sceneFrames.flatMap(([opening, noun]) =>
  actionScenes.map(([n, v, d]): ChoiceItem => [`${opening}, the ${n} ${v} ${d}.`, d, [n, v, noun]]),
);
/** sceneFrameClass gives the class of the nouns in the scene frames. */
const sceneFrameClass: Readonly<Record<string, WordClass>> = Object.fromEntries(sceneFrames.map(([, noun]) => [noun, "noun"]));

/** formPeople take turns as the subject of the adjective and adverb items. */
const formPeople = ["The new student", "My grandfather", "Our neighbor", "The little girl", "The coach", "Aunt May"] as const;
/** formActs are an adjective, its adverb and its noun, with a predicate for the adverb and one for the adjective. */
const formActs: readonly (readonly [adjective: string, adverb: string, noun: string, forAdverb: string, forAdjective: string])[] = [
  ["careful", "carefully", "carefulness", "checked the answers ___", "is always ___"],
  ["quiet", "quietly", "quietness", "closed the door ___", "was ___ all morning"],
  ["happy", "happily", "happiness", "hummed ___ in the kitchen", "looked ___ in the kitchen"],
  ["calm", "calmly", "calmness", "spoke ___ to the crowd", "felt ___ before the race"],
  ["polite", "politely", "politeness", "thanked the driver ___", "was ___ to the driver"],
  ["neat", "neatly", "neatness", "folded the shirts ___", "keeps the room ___"],
  ["eager", "eagerly", "eagerness", "opened the letter ___", "seemed ___ to begin"],
  ["sad", "sadly", "sadness", "waved ___ at the station", "looked ___ at the station"],
  ["kind", "kindly", "kindness", "offered help ___", "was ___ to everyone"],
  ["loud", "loudly", "loudness", "laughed ___ at the joke", "got ___ at the party"],
  ["rude", "rudely", "rudeness", "interrupted ___", "was ___ at dinner"],
  ["gentle", "gently", "gentleness", "patted the horse ___", "was ___ with the horse"],
  ["glad", "gladly", "gladness", "agreed ___ to help", "was ___ to help"],
  ["clever", "cleverly", "cleverness", "solved the riddle ___", "seemed ___ in class"],
  ["cheerful", "cheerfully", "cheerfulness", "greeted everyone ___", "stayed ___ all day"],
  ["nervous", "nervously", "nervousness", "tapped the table ___", "felt ___ before the test"],
  ["serious", "seriously", "seriousness", "listened ___ to the news", "looked ___ during the news"],
  ["lazy", "lazily", "laziness", "stretched ___ on the couch", "felt ___ on the couch"],
  ["fair", "fairly", "fairness", "shared the cake ___", "was ___ about the cake"],
  ["quick", "quickly", "quickness", "answered ___", "was ___ to answer"],
  ["weak", "weakly", "weakness", "smiled ___ from the bed", "felt ___ in bed"],
  ["clumsy", "clumsily", "clumsiness", "dropped the plates ___", "was ___ with the plates"],
  ["slow", "slowly", "slowness", "walked ___ up the hill", "was ___ on the hill"],
];
const adjOrAdvCross: readonly ChoiceItem[] = formActs.flatMap(([adj, adv, noun, forAdv, forAdj], i) =>
  [0, 1, 2].flatMap((j): ChoiceItem[] => {
    const who = formPeople[(i + 2 * j) % formPeople.length]!;
    return [
      [`${who} ${forAdv}.`, adv, [adj, noun]],
      [`${who} ${forAdj}.`, adj, [adv, noun]],
    ];
  }),
);

/** movers are people and animals that go somewhere; moves are a verb and the phrase that follows it. */
const movers = [
  "The tired hikers",
  "My little cousin",
  "Our new puppy",
  "A young deer",
  "Grandpa Joe",
  "The two boys",
  "The black cat",
  "The lost tourist",
  "The twins",
  "A tiny mouse",
] as const;
const moves: readonly (readonly [verb: string, phrase: string])[] = [
  ["walked", "across the bridge"],
  ["rested", "under the old oak"],
  ["hid", "behind the shed"],
  ["waited", "beside the gate"],
  ["ran", "through the tall grass"],
  ["stopped", "near the river"],
  ["slept", "on the porch"],
  ["climbed", "over the fence"],
  ["wandered", "into the garden"],
  ["sat", "by the fire"],
  ["stood", "at the corner"],
  ["came", "from the forest"],
];
const phraseCross: readonly ChoiceItem[] = everyPair(movers, moves).map(
  ([who, [verb, phrase]]): ChoiceItem => [
    `${who} ${verb} ${phrase}.`,
    phrase,
    [who, `${verb} ${phrase}`, phrase.split(" ").slice(1).join(" ")],
  ],
);

/** placePhrases tell where, so they can describe a thing or an action. */
const placePhrases = ["on the table", "by the door", "in the hall", "under the stairs", "near the window"] as const;
const things = ["box", "bag", "lamp", "chair", "basket", "bottle"] as const;
const thingStates: readonly (readonly [predicate: string, word: string])[] = [
  ["is new", "new"],
  ["is broken", "broken"],
  ["looks old", "looks"],
  ["is empty", "empty"],
  ["belongs to me", "belongs"],
];
const doers = ["We", "They", "She", "He", "Mom", "Dad"] as const;
const doings = ["waited", "rested", "read", "played", "talked", "slept"] as const;
const timePhrases = ["after dinner", "before school", "during the storm", "in the hall", "by the door", "near the window"] as const;
const phraseJobCross: readonly ChoiceItem[] = [
  ...everyPair(things, placePhrases).flatMap(([thing, phrase], k) =>
    [0, 2].map((j): ChoiceItem => {
      const [predicate, word] = thingStates[(k + j) % thingStates.length]!;
      return [`The ${thing} **${phrase}** ${predicate}.`, thing, [word, lastWord(phrase)]];
    }),
  ),
  ...everyPair(doers, doings).flatMap(([who, verb], k) =>
    [0, 3].map((j): ChoiceItem => {
      const phrase = timePhrases[(k + j) % timePhrases.length]!;
      return [`${who} ${verb} **${phrase}**.`, verb, [who, lastWord(phrase)]];
    }),
  ),
];

/** allWordClass is the class of every word used as a wrong option. */
const allWordClass: Readonly<Record<string, WordClass>> = { ...wordClass, ...moreWordClass, ...frameWordClass, ...sceneFrameClass };

/** clauseTopics are the topics of phrases and clauses. */
export const clauseTopics: readonly TopicDef[] = [
  {
    id: "adjectives-and-adverbs",
    title: t("Adjectives and Adverbs", "形容词和副词"),
    summary: t("Adjectives describe nouns; adverbs describe verbs and more.", "形容词修饰名词；副词修饰动词等。"),
    intro: t(
      "Compare *a quiet room* with *She closed the door quietly*: *quiet* describes the noun *room*, whereas *quietly* describes the action *closed*. Choosing between an adjective and an adverb depends on what the word describes.",
      "对比 *a quiet room* 和 *She closed the door quietly*：*quiet* 修饰名词 *room*，而 *quietly* 修饰动作 *closed*。该用形容词还是副词，取决于它修饰的对象。",
    ),
    prerequisites: ["adjectives-that-compare"],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "adjectives",
        t("Adjectives", "形容词"),
        t(
          "An **adjective** describes a noun. It answers *what kind?*, *which one?* or *how many?*: a *tall* tree, *that* house, *three* bikes. It usually sits right before the noun, or after a verb such as *is*: *The tree is tall.*\n\n> **Watch out.** Do not pick the noun itself or a word that tells *when* or *where* an action happened—an adjective describes a noun.",
          "**形容词**（adjective）修饰名词，回答“什么样的”“哪一个”“多少个”：a *tall* tree、*that* house、*three* bikes。它通常紧靠名词之前，或在 *is* 这类动词之后：*The tree is tall.*\n\n> **注意。**不要错选名词本身，也不要选说明动作何时何地的词——形容词是用来修饰名词的。",
        ),
        choiceGenerator(
          t("Which word is an adjective?", "哪个词是形容词？"),
          [...modifierKindBank, ...modifierKindMore, ...modifierKindCross],
          (right) =>
            t(
              `**${right}** describes a noun, so it is an adjective.\n\n**Check.** Find the noun next to **${right}**—**${right}** tells *what kind* of noun it is.`,
              `**${right}** 修饰名词，所以是形容词。\n\n**检验。**找到 **${right}** 旁边的名词——**${right}** 正是在说明它是“什么样的”。`,
            ),
          notThisClass([
            "An adjective describes a noun, such as *tall* in *the tall tree*.",
            "形容词描述名词，例如 *the tall tree* 中的 *tall*。",
          ]),
        ),
      ),
      point(
        "adverbs",
        t("Adverbs", "副词"),
        t(
          "An **adverb** usually describes a verb. It answers *how?*, *when?*, *where?* or *how often?*: she spoke *softly*, they left *early*, we *often* walk. Many adverbs end in *-ly*, though not all: *fast*, *hard* and *soon* are adverbs too.\n\n> **Watch out.** Not every adverb ends in *-ly*—words like *early*, *often*, and *hard* are adverbs too because they tell when, how often, or how the verb happens.",
          "**副词**（adverb）通常修饰动词，回答“怎样”“何时”“何地”“多频繁”：she spoke *softly*、they left *early*、we *often* walk。许多副词以 *-ly* 结尾，但并非全部：*fast*、*hard*、*soon* 也是副词。\n\n> **注意。**不是所有副词都以 *-ly* 结尾——*early*、*often*、*hard* 也是副词，因为它们说明动词发生的时间、频率或方式。",
        ),
        choiceGenerator(
          t("Which word is an adverb?", "哪个词是副词？"),
          [...adverbBank, ...adverbMore, ...adverbCross],
          (right) =>
            t(
              `**${right}** tells how, when or how often the action happens, so it is an adverb.\n\n**Check.** Pair **${right}** with the verb in the sentence—it answers *how*, *when*, or *how often* that action happens.`,
              `**${right}** 说明动作的方式、时间或频率，所以是副词。\n\n**检验。**把 **${right}** 和句中的动词配在一起——它回答的正是这个动作“怎样”“何时”或“多频繁”发生。`,
            ),
          notThisClass([
            "An adverb tells how, when or how often an action happens, such as *softly* or *often*.",
            "副词说明动作的方式、时间或频率，例如 *softly* 或 *often*。",
          ]),
        ),
      ),
      point(
        "choosing-the-form",
        t("Choosing Between Them", "在两者之间选择"),
        t(
          "Ask what the word describes. If it describes a noun, use the adjective: *a slow turtle*. If it describes an action, use the adverb: *it moved slowly*. After verbs of being or sensing, such as *is*, *feels* and *smells*, use an adjective, since it describes the subject: *The soup smells good.*\n\n*Good* is an adjective, and its adverb is *well*: *a good singer sings well*.\n\n> **Watch out.** Watch linking verbs like *is*, *was*, *feels*, *looks*, and *smells*—they take an adjective describing the subject (*The soup smells delicious*), not an *-ly* adverb.",
          "问一问这个词修饰什么。修饰名词时用形容词：*a slow turtle*。修饰动作时用副词：*it moved slowly*。在 *is*、*feels*、*smells* 这类表示状态或感觉的动词后用形容词，因为它描述的是主语：*The soup smells good.*\n\n*Good* 是形容词，对应的副词是 *well*：*a good singer sings well*。\n\n> **注意。**留意 *is*、*was*、*feels*、*looks*、*smells* 这类连系动词——它们后面接修饰主语的形容词（*The soup smells delicious*），而不是 *-ly* 副词。",
        ),
        choiceGenerator(
          t("Which word completes the sentence?", "哪个词能补全句子？"),
          [...adjOrAdvBank, ...adjOrAdvMore, ...adjOrAdvCross],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} Decide whether the word describes a noun or an action.\n\n**Check.** Ask what **${right}** modifies here—${right.endsWith("ly") || right === "well" ? "it tells *how* the verb's action is done, so the adverb form fits." : "it describes the person or thing itself (not an action), so the adjective form fits."}`,
              `${shown.replace("___", `**${right}**`)} 判断这个词修饰的是名词还是动作。\n\n**检验。**问一问 **${right}** 修饰的是什么——${right.endsWith("ly") || right === "well" ? "它说明动作是“怎样”做的，所以用副词。" : "它描述的是人或事物本身，所以用形容词。"}`,
            ),
          adjOrAdv,
        ),
      ),
    ],
  },
  {
    id: "prepositional-phrases",
    title: t("Prepositional Phrases", "介词短语"),
    summary: t("A preposition and its noun add where, when or which one.", "介词和名词一起补充地点、时间或“哪一个”。"),
    intro: t(
      "In *The kite above the trees dipped toward the lake*, both *above the trees* and *toward the lake* are prepositional phrases. Each begins with a preposition and ends with a noun, telling which one or where.",
      "在 *The kite above the trees dipped toward the lake* 中，*above the trees* 和 *toward the lake* 都是介词短语。它们都以介词开头、以名词结尾，分别说明“哪一个”或“在哪里”。",
    ),
    prerequisites: ["adjectives-and-adverbs"],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "finding-phrases",
        t("Finding the Phrase", "找出短语"),
        t(
          "A **prepositional phrase** starts with a preposition, such as *in, on, under, from, with, to, after, across*, and ends with a noun or pronoun: *under the warm blanket*, *from my aunt*.\n\nThe subject of a sentence is never inside one of these phrases, which helps with finding it.\n\n> **Watch out.** Do not stop early after a preposition or pull in the main verb—a prepositional phrase runs from the preposition to its noun or pronoun and stops there.",
          "**介词短语**（prepositional phrase）以介词开头，如 *in, on, under, from, with, to, after, across*，以名词或代词结尾：*under the warm blanket*、*from my aunt*。\n\n句子的主语绝不会在这种短语之内，这有助于找主语。\n\n> **注意。**不要在介词后面截断，也不要把主句动词卷进来——介词短语从介词开始，到它所带的名词或代词为止。",
        ),
        choiceGenerator(
          t("Which words form a prepositional phrase?", "哪些词构成介词短语？"),
          [...phraseBank, ...phraseMore, ...phraseCross],
          (right) =>
            t(
              `**${right}** starts with a preposition and ends with a noun.\n\n**Check.** Check both ends of **${right}**: the first word is a preposition, the last word is its object noun or pronoun, and there is no main verb inside.`,
              `**${right}** 以介词开头，以名词结尾。\n\n**检验。**检查 **${right}** 的头尾：开头是介词，结尾是它所带的名词或代词，中间不包含主句动词。`,
            ),
          notPhrase,
        ),
      ),
      point(
        "what-the-phrase-describes",
        t("What the Phrase Describes", "短语修饰什么"),
        t(
          "A prepositional phrase works like an adjective or an adverb. In *The dog in the yard barked*, the phrase tells which dog, so it describes the noun *dog*. In *We waited at the corner*, it tells where we waited, so it describes the verb *waited*.\n\n> **Watch out.** Do not pick a noun *inside* the phrase itself—ask which word *outside* the phrase it tells more about.",
          "介词短语的作用类似形容词或副词。在 *The dog in the yard barked* 中，短语说明是哪只狗，所以修饰名词 *dog*。在 *We waited at the corner* 中，它说明在哪里等，所以修饰动词 *waited*。\n\n> **注意。**不要选短语*内部*的名词——要问它进一步说明的是短语*外面*的哪个词。",
        ),
        choiceGenerator(
          t("Which word does the phrase in bold describe?", "粗体短语修饰哪个词？"),
          [...phraseJobBank, ...phraseJobMore, ...phraseJobCross],
          (right) =>
            t(
              `The phrase tells more about **${right}**.\n\n**Check.** Pair **${right}** directly with the bold phrase—together they answer *which one*, *where*, *when*, or *how*.`,
              `这个短语进一步说明 **${right}**。\n\n**检验。**把 **${right}** 和粗体短语直接连起来读——它们合在一起正好回答“哪一个”“在哪里”“什么时候”或“怎样”。`,
            ),
          notPhraseTarget,
        ),
      ),
    ],
  },
  {
    id: "coordinating-conjunctions",
    title: t("Coordinating Conjunctions", "并列连词"),
    summary: t("And, but, or and so join equal ideas, each with its own meaning.", "and、but、or、so 连接地位相等的内容，各有含义。"),
    intro: t(
      "*The road was wet, so we drove slowly* shows a result, while *You can walk, or you can take the bus* offers a choice. Coordinating conjunctions join equal parts and signal how they connect.",
      "*The road was wet, so we drove slowly* 表示结果，而 *You can walk, or you can take the bus* 表示选择。并列连词把地位相等的两部分连起来，并标明它们之间的关系。",
    ),
    prerequisites: ["complete-sentences-and-fragments"],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "choosing-the-conjunction",
        t("Choosing the Right Conjunction", "选择合适的连词"),
        t(
          "**Coordinating conjunctions** join words or sentences of equal weight. Each one shows a different relationship: *and* adds, *but* contrasts, *or* offers a choice, and *so* gives a result.\n\n*It rained, so we stayed in* is a result. *It rained, but we went out* is a surprise. The word you choose changes what you say.\n\n> **Watch out.** Do not mix up *but* and *so*—*but* introduces a surprise or contrast, while *so* introduces an expected result.",
          "**并列连词**（coordinating conjunction）连接分量相等的词或句子。它们表示不同的关系：*and* 表示递进，*but* 表示转折，*or* 表示选择，*so* 表示结果。\n\n*It rained, so we stayed in* 是结果。*It rained, but we went out* 出乎意料。选择的词决定了你表达的意思。\n\n> **注意。**不要混淆 *but* 和 *so*——*but* 引出意外或转折，而 *so* 引出顺理成章的结果。",
        ),
        choiceGenerator(
          t("Which word best completes the sentence?", "哪个词最适合补全句子？"),
          [...fanboysBank, ...fanboysMore, ...fanboysFrames],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} The two parts of the sentence relate in the way **${right}** shows.\n\n**Check.** Read the two halves without the gap—ask whether the second half adds (*and*), contrasts (*but*), offers a choice (*or*), or gives a result (*so*).`,
              `${shown.replace("___", `**${right}**`)} 句子两部分的关系正是 **${right}** 所表示的。\n\n**检验。**把前后两半分别读一遍——看后半句是补充（*and*）、转折（*but*）、选择（*or*）还是结果（*so*）。`,
            ),
          notThisConjunction,
        ),
      ),
      point(
        "comma-with-conjunction",
        t("The Comma Before a Conjunction", "连词前的逗号"),
        t(
          "When a conjunction joins two complete sentences, put a comma before it: *The bell rang, and the students left.*\n\nWhen it joins only words or phrases, no comma is needed: *He washed and dried the dishes.* To test it, check whether each side could stand alone as a sentence.\n\n> **Watch out.** Put the comma *before* the conjunction, never after it—and skip the comma altogether if the second half cannot stand alone as a sentence.",
          "连词连接两个完整句子时，在它前面加逗号：*The bell rang, and the students left.*\n\n只连接词或短语时，不需要逗号：*He washed and dried the dishes.* 检查时看两边能否各自独立成句。\n\n> **注意。**逗号要放在连词*前面*，不能放在后面——如果后半部分不能独立成句，则不要加逗号。",
        ),
        choiceGenerator(
          t("Choose the correct sentence.", "选出正确的句子。"),
          [...conjunctionCommaBank, ...conjunctionCommaMore, ...conjunctionCommaFrames],
          (right) =>
            t(
              `**${right}** The comma goes before the conjunction only when both sides could stand alone.\n\n**Check.** Cover the conjunction and test both sides: ${right.includes(",") ? "each side has its own subject and verb, so one comma sits right before the conjunction." : "the two parts are not two full sentences, so no comma is needed."}`,
              `**${right}** 只有两边都能独立成句时，才在连词前加逗号。\n\n**检验。**遮住连词看两边：${right.includes(",") ? "两边各有主语和动词，所以连词前加一个逗号。" : "两边不是两个完整句子，所以不加逗号。"}`,
            ),
          conjunctionComma,
        ),
      ),
    ],
  },
  {
    id: "run-ons-and-comma-splices",
    title: t("Run-ons and Comma Splices", "连写句和逗号拼接"),
    summary: t("Recognize two sentences joined with too little between them.", "识别两个句子之间连接不当的错误。"),
    intro: t(
      "*The bell rang we lined up* jams two full sentences together with nothing between them, and *The bell rang, we lined up* tries to hold them with only a comma. Spotting the boundary between two complete thoughts is the first step to fixing both errors.",
      "*The bell rang we lined up* 把两个完整句子硬挤在一起，中间什么都没有；*The bell rang, we lined up* 只用了一个逗号去撑住两句话。找出两个完整意思之间的分界点，是改正这两类错误的第一步。",
    ),
    prerequisites: ["coordinating-conjunctions"],
    encompasses: [{ topic: "coordinating-conjunctions", weight: 0.3 }],
    xp: 8,
    knowledgePoints: [
      point(
        "recognizing",
        t("Recognizing the Errors", "识别错误"),
        t(
          "Two complete sentences cannot simply run together. A **run-on** has nothing between them: *The sun set we drove home.* A **comma splice** has only a comma: *The sun set, we drove home.*\n\nBoth are correct with a period, with a semicolon, or with a comma and a conjunction: *The sun set, and we drove home.*\n\n> **Watch out.** A comma alone cannot join two complete sentences—if each side can stand on its own and there is only a comma between them, it is a comma splice.",
          "两个完整句子不能直接连在一起。**连写句**（run-on）中间什么都没有：*The sun set we drove home.* **逗号拼接**（comma splice）中间只有逗号：*The sun set, we drove home.*\n\n用句号、分号，或者逗号加连词都是正确的：*The sun set, and we drove home.*\n\n> **注意。**单靠一个逗号不能连接两个完整句子——如果两边都能独立成句、中间却只有逗号，那就是逗号拼接。",
        ),
        choiceGenerator(
          t("What is this?", "这属于哪一种？"),
          [...runonKindBank, ...runonKindMore, ...runonKindFrames],
          (right, shown) =>
            t(
              `**${right}**. Find where the first complete sentence ends, then look at what comes between it and the next: ${shown}\n\n**Check.** ${right === "Run-on" ? "Read until the first full thought ends—the next subject starts right away with no punctuation or joining word." : right === "Comma splice" ? "Check both sides of the comma—each side can stand alone as a sentence, with no conjunction after the comma." : "Check the join between the ideas—it uses proper punctuation or a comma plus a conjunction, so the sentence is correct."}`,
              `答案是 **${right}**。找到第一个完整句子结束的地方，再看它与下一句之间有什么：${shown}\n\n**检验。**${right === "Run-on" ? "读到第一个完整意思结束处——紧接着就是新主语，中间既没有标点也没有连词。" : right === "Comma splice" ? "检查逗号两边——两边都能各自独立成句，而逗号后没有并列连词。" : "检查两部分之间的连接——用了正确的标点或“逗号加连词”，所以句子正确。"}`,
            ),
          fromTable(runonKindFeedback),
        ),
      ),
      point(
        "finding-the-break",
        t("Finding the Break", "找到断开的地方"),
        t(
          "To find where a run-on breaks, read from the start until you have a subject and a verb that could stand alone. The next subject begins a new sentence: in *The sun set we drove home*, *The sun set* is complete, and *we* starts the next sentence.\n\n> **Watch out.** Do not stop in the middle of the first thought, and do not include the *new* subject at the end of the first sentence.",
          "要找到连写句断开的地方，就从头读，直到出现一个能独立成句的主语和动词。下一个主语开始新的句子：在 *The sun set we drove home* 中，*The sun set* 已经完整，*we* 开始下一句。\n\n> **注意。**不要在第一句话还没说完时断开，也不要把下一句的新主语算进第一句里。",
        ),
        choiceGenerator(
          t("This is a run-on. Which word ends the first complete sentence?", "这是一个连写句。哪个词结束了第一个完整句子？"),
          [...firstSentenceBank, ...firstSentenceMore, ...firstSentenceFrames],
          (right, shown) =>
            t(
              `The first sentence ends at **${right}**, and a new subject follows it: ${shown}\n\n**Check.** Place a period right after **${right}** and read both halves—each half now stands on its own as a complete sentence.`,
              `第一句在 **${right}** 处结束，后面跟着新的主语：${shown}\n\n**检验。**在 **${right}** 后面加上句号，把前后两半分别读一遍——两半现在都能各自独立成句。`,
            ),
          notTheBreak,
        ),
      ),
    ],
  },
  {
    id: "subordinating-conjunctions",
    title: t("Subordinating Conjunctions", "从属连词"),
    summary: t("Because, although, when and if make one idea depend on another.", "because、although、when、if 让一个意思依赖另一个。"),
    intro: t(
      "*Although the hill was high, she kept running* links two clauses by showing contrast, and puts a comma right after the opening dependent clause. Subordinating conjunctions tell how one idea depends on another.",
      "*Although the hill was high, she kept running* 用从属连词标出转折，并在句首从句后面加上逗号。从属连词用来表明一个意思如何依赖另一个意思。",
    ),
    prerequisites: ["coordinating-conjunctions"],
    encompasses: [],
    xp: 12,
    knowledgePoints: [
      point(
        "finding-subordinators",
        t("Finding the Conjunction", "找出连词"),
        t(
          "A **subordinating conjunction** begins a clause that cannot stand alone. Common ones are *because, although, when, while, if, unless, since, before, after, until*.\n\nIn *We left because it rained*, *because it rained* depends on the main sentence, *We left*.\n\n> **Watch out.** Do not pick a verb or noun inside the dependent clause—the subordinating conjunction is the joining word right at the start of that clause.",
          "**从属连词**（subordinating conjunction）引导不能独立成句的从句。常见的有 *because, although, when, while, if, unless, since, before, after, until*。\n\n在 *We left because it rained* 中，*because it rained* 依赖主句 *We left*。\n\n> **注意。**不要错选从句里的动词或名词——从属连词是位于从句最开头的那个连接词。",
        ),
        choiceGenerator(
          t("Which word is the subordinating conjunction?", "哪个词是从属连词？"),
          [...subordinatorBank, ...subordinatorMore, ...subordinatorFrames],
          (right) =>
            t(
              `**${right}** begins the clause that cannot stand alone.\n\n**Check.** Cover the clause starting with **${right}**—the remaining part of the sentence still makes complete sense on its own.`,
              `**${right}** 引导不能独立成句的从句。\n\n**检验。**遮住以 **${right}** 开头的从句——句子剩下的部分依然能独立成句。`,
            ),
          notThisClass([
            "A subordinating conjunction, such as *because* or *when*, begins a clause and makes it depend on the rest.",
            "从属连词（如 *because*、*when*）引导从句，使它依赖句子的其余部分。",
          ]),
        ),
      ),
      point(
        "meaning-of-subordinators",
        t("What Each One Means", "各自的含义"),
        t(
          "Each conjunction states a relationship. *Because* and *since* give a reason. *Although* marks a surprise or a contrast. *When, while, before, after* and *until* show time. *If* and *unless* set a condition: *unless* means *if not*.\n\n> **Watch out.** Remember that *unless* means *if not*—test your choice by reading both clauses together to see whether the logic holds.",
          "每个连词都表示一种关系。*because* 和 *since* 说明原因。*although* 表示出乎意料或对比。*when, while, before, after, until* 表示时间。*if* 和 *unless* 表示条件：*unless* 的意思是 *if not*。\n\n> **注意。**记住 *unless* 的意思是“如果不”（*if not*）——把前后两句连起来读一遍，确认逻辑通顺。",
        ),
        choiceGenerator(
          t("Which word best completes the sentence?", "哪个词最适合补全句子？"),
          [...subordinatorMeaningBank, ...subordinatorMeaningMore, ...subordinatorMeaningFrames],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} This word shows how the two ideas relate.\n\n**Check.** Read the completed sentence aloud—**${right}** matches the exact link (reason, contrast, time, or condition) between the two clauses.`,
              `${shown.replace("___", `**${right}**`)} 这个词表明两个意思之间的关系。\n\n**检验。**把补全后的句子读一遍——**${right}** 正好符合前后两个分句之间的逻辑关系（原因、对比、时间或条件）。`,
            ),
          notThisSubordinator,
        ),
      ),
      point(
        "comma-with-clauses",
        t("Where the Comma Goes", "逗号的位置"),
        t(
          "When the dependent clause comes first, put a comma after it: *Because it rained, we stayed inside.* When the main sentence comes first, you usually need no comma: *We stayed inside because it rained.*\n\n> **Watch out.** Never put a comma right after the subordinating word itself (*Because, it rained*), and leave out the comma when the main clause comes first.",
          "从句在前时，在它后面加逗号：*Because it rained, we stayed inside.* 主句在前时，通常不需要逗号：*We stayed inside because it rained.*\n\n> **注意。**千万不要把逗号放在从属连词紧后面（*Because, it rained*），主句在前时也通常不加逗号。",
        ),
        choiceGenerator(
          t("Choose the correct sentence.", "选出正确的句子。"),
          [...clauseCommaBank, ...clauseCommaMore, ...clauseCommaFrames],
          (right) =>
            t(
              `**${right}** ${right.includes(",") ? "A comma follows a dependent clause that opens the sentence." : "When the main clause comes first, no comma is needed before the dependent clause."}\n\n**Check.** Look at which clause comes first: ${right.includes(",") ? "the dependent clause opens the sentence, so one comma sits right where it ends." : "the main clause opens the sentence, so the two clauses join cleanly with no comma."}`,
              `**${right}** ${right.includes(",") ? "从句放在句首时，后面要加逗号。" : "主句在前时，从句前面不需要加逗号。"}\n\n**检验。**看哪个分句在前：${right.includes(",") ? "从句在句首，所以紧跟从句末尾加一个逗号。" : "主句在句首，所以两个分句直接相连，不加逗号。"}`,
            ),
          clauseComma,
        ),
      ),
    ],
  },
  {
    id: "relative-clauses",
    title: t("Relative Clauses", "关系从句"),
    summary: t("Who, which, that and whose add information about a noun.", "who、which、that、whose 为名词补充信息。"),
    intro: t(
      "In *The trail that winds past the falls is steep*, the clause *that winds past the falls* zooms in on which trail we mean. Relative clauses begin with *who*, *which*, *that*, or *whose* and sit right beside the noun they describe.",
      "在 *The trail that winds past the falls is steep* 中，*that winds past the falls* 锁定了我们说的是哪条小路。关系从句以 *who*、*which*、*that* 或 *whose* 开头，紧跟所修饰的名词。",
    ),
    prerequisites: ["subordinating-conjunctions", "pronoun-antecedent-agreement"],
    encompasses: [{ topic: "subordinating-conjunctions", weight: 0.2 }],
    xp: 12,
    knowledgePoints: [
      point(
        "finding-relative-clauses",
        t("Finding the Clause", "找出从句"),
        t(
          "A **relative clause** describes a noun and begins with a word like *who, which, that* or *whose*. In *The boy who lives next door plays drums*, the clause *who lives next door* tells which boy.\n\nThe clause sits right after the noun it describes, and the sentence still has its own main verb, here *plays*.\n\n> **Watch out.** Stop the clause *before* the main verb of the sentence—do not pull the main verb into the relative clause.",
          "**关系从句**（relative clause）修饰名词，以 *who, which, that, whose* 等词开头。在 *The boy who lives next door plays drums* 中，从句 *who lives next door* 说明是哪个男孩。\n\n从句紧跟它所修饰的名词，句子仍有自己的主要动词，这里是 *plays*。\n\n> **注意。** 关系从句到主句谓语动词*之前*就结束了——不要把主句的主要动词也划进关系从句里。",
        ),
        choiceGenerator(
          t("Which words form the relative clause?", "哪些词构成关系从句？"),
          [...relativeFindBank, ...moreRelativeFinds, ...relativeFindFrames],
          (right) =>
            t(
              `**${right}** begins with a relative word and describes the noun before it.\n\n**Check.** Remove **${right}** from the sentence—the remaining words still have a complete subject and main verb.`,
              `**${right}** 以关系词开头，修饰它前面的名词。\n\n**检验。** 把 **${right}** 从原句抽掉——剩下的部分仍有完整的主语和主要动词。`,
            ),
          notRelativeClause,
        ),
      ),
      point(
        "choosing-relative-words",
        t("Who, Which, That or Whose", "选择 who、which、that 或 whose"),
        t(
          "Use *who* for people and *which* or *that* for things. Use *whose* to show that something belongs to the noun: *the man whose dog ran away*.\n\nWhen the clause merely adds extra information and has commas around it, use *which* for things, not *that*: *The lake, which freezes every winter, is deep.*\n\n> **Watch out.** Check two things in order: does the blank show *ownership* (*whose*), and if not, is it a person (*who*) or a thing (*which/that*, with *which* after a comma)?",
          "人用 *who*，物用 *which* 或 *that*。表示所属用 *whose*：*the man whose dog ran away*。\n\n当从句只是补充信息、两边有逗号时，指物要用 *which*，不用 *that*：*The lake, which freezes every winter, is deep.*\n\n> **注意。** 按顺序查两项：空格后是否紧跟名词表示*所属*（用 *whose*）；如果不是，再看指人（*who*）还是指物（逗号后用 *which*）。",
        ),
        choiceGenerator(
          t("Which word completes the sentence?", "哪个词能补全句子？"),
          [...relativeWordBank, ...moreRelativeWords, ...relativeWordFrames],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} Look at what the word refers to, and whether it shows ownership.\n\n**Check.** Check the noun right before **${right}** and the word right after it—**${right}** matches the referent (person, thing, or owner) and any comma rule.`,
              `${shown.replace("___", `**${right}**`)} 看这个词指代什么，以及是否表示所属。\n\n**检验。** 看 **${right}** 前面的名词和后面的词——**${right}** 正好符合指代对象（人、物或所属）及逗号规则。`,
            ),
          notThisRelative,
        ),
      ),
    ],
  },
  {
    id: "appositives",
    title: t("Appositives", "同位语"),
    summary: t("A noun phrase beside a noun renames it and is set off by commas.", "紧挨名词的名词短语为其换个说法，并用逗号隔开。"),
    intro: t(
      "In *Ada Lovelace, an early mathematician, wrote notes on computing*, the phrase *an early mathematician* sits right beside *Ada Lovelace* and renames her without needing *who was*.",
      "在 *Ada Lovelace, an early mathematician, wrote notes on computing* 中，*an early mathematician* 紧挨人名，不用 *who was* 就直接为她换了个说法，这就是同位语。",
    ),
    prerequisites: ["relative-clauses"],
    encompasses: [],
    xp: 8,
    knowledgePoints: [
      point(
        "finding-appositives",
        t("Finding the Appositive", "找出同位语"),
        t(
          "An **appositive** is a noun phrase placed beside a noun to rename it: *Mars, the red planet, has two moons.* Here *the red planet* is another name for Mars.\n\nIt works like a relative clause with *who is* or *which is* removed, so it adds detail in fewer words.\n\n> **Watch out.** An appositive is a *noun phrase* (not a verb phrase or prepositional phrase alone)—you should be able to put it in place of the noun it renames.",
          "**同位语**（appositive）是紧挨名词、为它换个说法的名词短语：*Mars, the red planet, has two moons.* 这里 *the red planet* 是火星的另一种说法。\n\n它就像去掉 *who is* 或 *which is* 的关系从句，用更少的词补充细节。\n\n> **注意。** 同位语必须是*名词短语*（不是动词短语或单独的介词短语）——它能直接替换前面被说明的名词。",
        ),
        choiceGenerator(
          t("Which words form the appositive?", "哪些词构成同位语？"),
          [...appositiveBank, ...moreAppositiveFinds],
          (right) =>
            t(
              `**${right}** renames the noun beside it. You could put it in place of that noun, and the sentence would still be about the same thing.\n\n**Check.** Delete **${right}** and its commas—the main sentence stays grammatically complete, proving **${right}** is the renaming phrase.`,
              `**${right}** 为它旁边的名词换了个说法。用它替换那个名词，句子说的仍是同一样东西。\n\n**检验。** 删去 **${right}** 及其逗号——主句依然语法完整，证实 **${right}** 正是同位语。`,
            ),
          notAppositive,
        ),
      ),
      point(
        "appositive-commas",
        t("Commas Around an Appositive", "同位语两边的逗号"),
        t(
          "An appositive that adds extra information is set off with commas. If it falls in the middle of a sentence, it needs **two** commas, one on each side: *My aunt, a pilot, flew home.* If it ends the sentence, one comma is enough: *We thanked Ana, the bus driver.*\n\n> **Watch out.** Check *both* ends of a mid-sentence appositive—a single comma on only one side breaks the sentence in half.",
          "补充信息的同位语要用逗号隔开。如果它在句子中间，就需要**两个**逗号，两边各一个：*My aunt, a pilot, flew home.* 如果它在句末，一个逗号就够了：*We thanked Ana, the bus driver.*\n\n> **注意。** 位于句中的同位语要检查*两端*——只在一边加逗号会把主语和谓语硬生生拆开。",
        ),
        choiceGenerator(
          t("Choose the correct sentence.", "选出正确的句子。"),
          [
            ...appositiveCommaBank.map(
              ([shown, right, wrong]): ChoiceItem =>
                right.split(",").length === 3 ? [shown, right, [...wrong, lateComma(right)]] : [shown, right, wrong],
            ),
            ...moreAppositiveCommas,
          ],
          (right) =>
            t(
              `**${right}** The commas mark off the appositive from the rest of the sentence.\n\n**Check.** Lift out the comma-bounded phrase in **${right}**—what remains reads smoothly with no stray comma left behind.`,
              `**${right}** 逗号把同位语与句子其他部分隔开。\n\n**检验。** 把 **${right}** 中逗号隔开的短语拿掉——剩下的句子通顺完整，没有多余的孤立逗号。`,
            ),
          appositiveComma,
        ),
      ),
    ],
  },
  {
    id: "participial-phrases",
    title: t("Participial Phrases", "分词短语"),
    summary: t("Verb forms ending in -ing or -ed can describe a noun.", "以 -ing 或 -ed 结尾的动词形式可以修饰名词。"),
    intro: t(
      "In *Waving from the pier, Marco spotted the ferry*, *Waving from the pier* is a **participial phrase**: it starts with a verb form (*Waving*), acts like an adjective describing *Marco*, and leaves *spotted* as the main verb.",
      "在 *Waving from the pier, Marco spotted the ferry* 中，*Waving from the pier* 是**分词短语**：它以动词形式（*Waving*）开头，像形容词一样修饰 *Marco*，而句子的主要动词仍是 *spotted*。",
    ),
    prerequisites: ["relative-clauses", "simple-verb-tenses"],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "finding-participles",
        t("Finding the Phrase", "找出短语"),
        t(
          "A **participial phrase** starts with a verb form, usually ending in *-ing* or *-ed*, and describes a noun: *Laughing at the joke, Sara dropped her fork.* The phrase tells more about Sara.\n\nIt is not the main verb. The sentence still needs one, here *dropped*.\n\n> **Watch out.** Do not pick the sentence's *main verb*—a participial phrase can be removed and the main clause still stands on its own.",
          "**分词短语**（participial phrase）以动词形式开头，通常以 *-ing* 或 *-ed* 结尾，用来修饰名词：*Laughing at the joke, Sara dropped her fork.* 这个短语进一步说明 Sara。\n\n它不是主要动词。句子仍然需要主要动词，这里是 *dropped*。\n\n> **注意。** 不要把句子的*主要动词*当成分词短语——去掉分词短语后，主句依然能独立成立。",
        ),
        choiceGenerator(
          t("Which words form the participial phrase?", "哪些词构成分词短语？"),
          [...participleFindBank, ...moreParticipleFinds],
          (right) =>
            t(
              `**${right}** begins with a verb form and describes a noun in the sentence.\n\n**Check.** Remove **${right}** from the sentence—a complete main clause remains, and **${right}** clearly modifies its noun.`,
              `**${right}** 以动词形式开头，修饰句中的名词。\n\n**检验。** 把 **${right}** 从句中去掉——剩下的主句依然完整，且 **${right}** 清楚地修饰了主句中的名词。`,
            ),
          notParticipialPhrase,
        ),
      ),
      point(
        "choosing-participles",
        t("-ing or -ed", "用 -ing 还是 -ed"),
        t(
          "Use the *-ing* form when the noun is doing the action: *Reading the map, Jo found the trail*, since Jo reads. Use the *-ed* form (or an irregular form such as *built*) when something is done to the noun: *Built in 1900, the bridge still stands*, since someone built the bridge.\n\n> **Watch out.** Always check the *noun right after the comma* (or right beside the phrase) and ask: is it *doing* the action (*-ing*) or *receiving* it (*-ed* / past participle)?",
          "名词是动作的发出者时用 *-ing* 形式：*Reading the map, Jo found the trail*，因为 Jo 在看地图。名词是动作的承受者时用 *-ed* 形式（或 *built* 这类不规则形式）：*Built in 1900, the bridge still stands*，因为桥是被人建造的。\n\n> **注意。** 盯紧逗号后（或紧挨短语）的*名词*，问一句：它是*发出*动作（用 *-ing*），还是*承受*动作（用 *-ed* 或过去分词）？",
        ),
        choiceGenerator(
          t("Which word completes the sentence?", "哪个词能补全句子？"),
          [...participleFormBank, ...moreParticipleForms],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} Ask whether the noun does the action or receives it.\n\n**Check.** Turn the phrase into a short test clause with that noun as subject—it confirms **${right}** matches active (*-ing*) vs. passive (*-ed*/past participle) meaning.`,
              `${shown.replace("___", `**${right}**`)} 问一问名词是发出动作还是承受动作。\n\n**检验。** 用这个名词作主语把短语还原成一个小句子——正好验证 **${right}** 符合主动（*-ing*）或被动（*-ed*/过去分词）关系。`,
            ),
          participleForm,
        ),
      ),
    ],
  },
  {
    id: "misplaced-modifiers",
    title: t("Misplaced Modifiers", "错位修饰语"),
    summary: t("A modifier belongs right next to what it describes.", "修饰语要紧挨它所修饰的内容。"),
    intro: t(
      "*Covered in melted cheese, Leo ate the pizza* accidentally says Leo was covered in cheese. Keeping every descriptive phrase right beside the noun it actually modifies prevents unintended comedy and keeps sentences crystal clear.",
      "*Covered in melted cheese, Leo ate the pizza* 无意间把句意写成了“浑身沾满奶酪的 Leo 吃了披萨”。让每个修饰短语紧挨它真正修饰的名词，就能避免歧义，让句子清晰准确。",
    ),
    prerequisites: ["participial-phrases"],
    encompasses: [{ topic: "participial-phrases", weight: 0.3 }],
    xp: 10,
    knowledgePoints: [
      point(
        "spotting-problems",
        t("Spotting the Problem", "发现问题"),
        t(
          "An opening phrase describes whatever comes right after its comma. So *Walking to school, the rain soaked my shoes* says that the rain was walking. That is a **dangling modifier**: the person actually walking is not in the sentence as the subject.\n\nCheck by asking who does the action in the opening phrase, then see whether that word follows the comma.\n\n> **Watch out.** Do not let your brain auto-correct what the writer *meant*—read literally what noun sits right next to the modifier.",
          "开头的短语修饰紧跟逗号之后的内容。所以 *Walking to school, the rain soaked my shoes* 说的是雨在走路。这就是**悬垂修饰语**（dangling modifier）：真正走路的人没有作为主语出现。\n\n检查时问一问开头短语的动作是谁做的，再看这个词是否紧跟逗号。\n\n> **注意。** 不要靠脑补替作者“圆场”——按字面检查紧挨修饰语的名词到底能不能做那个动作。",
        ),
        choiceGenerator(
          t("Which sentence has a modifier problem?", "哪个句子的修饰语有问题？"),
          [...misplacedFindBank, ...moreMisplacedFinds],
          (right) =>
            t(
              `**${right}** The word right after the comma cannot do the action in the opening phrase.\n\n**Check.** Pair the opening phrase in **${right}** directly with the subject after the comma—it creates an impossible or unintended image.`,
              `**${right}** 紧跟逗号的词不可能做开头短语中的动作。\n\n**检验。** 把 **${right}** 的开头短语直接配给逗号后的主语——读起来会变成荒谬或偏离原意的画面。`,
            ),
          clearModifier,
        ),
      ),
      point(
        "placing-modifiers",
        t("Placing a Modifier", "放置修饰语"),
        t(
          "Keep a modifier beside the word it describes. *She found a wallet on the sidewalk full of cash* puts the cash on the sidewalk; *She found a wallet full of cash on the sidewalk* says what was meant.\n\nFor an opening phrase, make the doer of its action the subject of the sentence.\n\n> **Watch out.** Check *every* descriptive phrase in the sentence, not just the beginning—a trailing phrase like *with a red hat* or *full of cash* can also attach to the wrong noun.",
          "让修饰语紧挨它所修饰的词。*She found a wallet on the sidewalk full of cash* 听起来像人行道上满是现金；*She found a wallet full of cash on the sidewalk* 才是本意。\n\n对开头的短语，要让其动作的发出者成为句子的主语。\n\n> **注意。** 检查句中的*每一处*修饰短语，而不只看句首——放在句尾的短语如果离得太远，同样会挂错名词。",
        ),
        choiceGenerator(
          t("Which sentence is clear?", "哪个句子意思清楚？"),
          [...misplacedBank, ...moreMisplacedFixes],
          (right) =>
            t(
              `**${right}** Each modifier sits beside the word it describes.\n\n**Check.** Draw an imaginary arrow from the modifier in **${right}** to the nearest noun—it points straight to the intended target with no silly mismatch.`,
              `**${right}** 每个修饰语都紧挨它所修饰的词。\n\n**检验。** 从 **${right}** 的修饰语画一条箭头指向离它最近的名词——正好对准想要修饰的对象，没有歧义。`,
            ),
          misplacedModifier,
        ),
      ),
    ],
  },
  {
    id: "active-and-passive-voice",
    title: t("Active and Passive Voice", "主动语态和被动语态"),
    summary: t("Whether the subject acts or is acted on, and when each one fits.", "主语是发出动作还是承受动作，以及何时使用。"),
    intro: t(
      "*The pitcher threw the curveball* puts the doer in charge; *The curveball was thrown by the pitcher* puts the receiver up front. Telling **active** from **passive** voice—and knowing how to flip between them—makes your sentences sharper.",
      "*The pitcher threw the curveball* 让动作发出者打头阵，而 *The curveball was thrown by the pitcher* 把承受者放在前面。分清**主动语态**和**被动语态**并能自如转换，能让句子更有力。",
    ),
    prerequisites: ["subject-verb-agreement"],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "telling-voice",
        t("Telling Them Apart", "区分两者"),
        t(
          "In the **active voice**, the subject performs the action: *The chef cooked the meal.* In the **passive voice**, the subject receives the action: *The meal was cooked by the chef.*\n\nA passive verb always pairs a form of *be* (*is*, *was*, *were*, *will be*, *has been*) with a past participle (*was cooked*, *will be given*), and the doer can even be omitted: *The window was broken.*\n\n> **Watch out.** Do not call every past-tense sentence passive—*The chef cooked the meal* has no form of *be*, so it is active.",
          "在**主动语态**中，主语发出动作：*The chef cooked the meal.* 在**被动语态**中，主语承受动作：*The meal was cooked by the chef.*\n\n被动动词总由 *be* 动词（*is*、*was*、*were*、*will be*、*has been*）加过去分词构成（*was cooked*、*will be given*），动作发出者甚至可以省略：*The window was broken.*\n\n> **注意。** 别把一般过去时当成被动语态——*The chef cooked the meal* 里没有 *be* 动词，它是主动语态。",
        ),
        choiceGenerator(
          t(
            "Is this sentence active or passive, and if passive, does it name the doer?",
            "这句话是主动还是被动？如果是被动，是否点出了动作发出者？",
          ),
          [...voiceKindBank, ...voiceSentences.map(([sentence, active]) => voice(sentence, active)), ...voiceKindFrames],
          (right) =>
            t(
              `The voice is **${right}**.\n\n**Check.** Find the subject and main verb: ${
                right === "active"
                  ? "the subject itself performs the action, with no passive *be* + past participle"
                  : right.includes("without")
                    ? "the verb uses *be* + past participle so the subject receives the action, and no *by*-phrase names who did it"
                    : "the verb uses *be* + past participle so the subject receives the action, and a *by*-phrase names the doer"
              }.`,
              `答案是 **${right}**。\n\n**检验。** 找到主语和谓语动词：${
                right === "active"
                  ? "主语亲自发出动作，没有 *be* + 过去分词的被动结构"
                  : right.includes("without")
                    ? "谓语是 *be* + 过去分词，主语承受动作，且句中没有 *by* 短语交代动作发出者"
                    : "谓语是 *be* + 过去分词，主语承受动作，并由 *by* 短语点出了动作发出者"
              }。`,
            ),
          fromTable(voiceFeedback),
        ),
      ),
      point(
        "making-active",
        t("Changing to Active", "改为主动"),
        t(
          "To convert a passive sentence to **active voice**, move the doer (after *by*) to the front as the subject, drop the passive *be*, and keep the **same tense**: *The ball was kicked by Sam* → *Sam kicked the ball.*\n\nActive sentences are shorter and more direct, though passive voice still fits when the doer is unknown or unimportant.\n\n> **Watch out.** Check two things after flipping: keep the original tense (*was kicked* → *kicked*, not *kicks*), and make sure the true doer—not the receiver—is now the subject.",
          "把被动句改为**主动语态**时，把 *by* 后面的动作发出者移到句首作主语，去掉被动的 *be*，同时**保持原时态**：*The ball was kicked by Sam* → *Sam kicked the ball.*\n\n主动句更简短直接；只有在动作发出者未知或不重要时，被动语态才更合适。\n\n> **注意。** 改完后核对两点：保持原时态不变（*was kicked* → *kicked*，不能变成 *kicks*），并且确认现在作主语的是真正的动作发出者。",
        ),
        choiceGenerator(
          t("Which sentence is the active version?", "哪句是主动形式？"),
          [...toActiveBank, ...moreToActive, ...toActiveFrames],
          (right) =>
            t(
              `The active version is: **${right}** The doer now leads the sentence as subject while keeping the original tense and meaning.\n\n**Check.** Ask *Who did the action?* and *When did it happen?* In **${right}**, that exact doer is the subject and the verb tense matches the original sentence.`,
              `主动形式是：**${right}** 动作发出者移到句首作主语，同时保留了原时态和原意。\n\n**检验。** 问两个问题：*谁发出的动作？**什么时候发生的？*在 **${right}** 中，正是动作发出者作主语，动词时态也与原句一致。`,
            ),
          notActiveVersion,
        ),
      ),
    ],
  },
  {
    id: "parallel-structure",
    title: t("Parallel Structure", "平行结构"),
    summary: t("Items in a list or pair take the same grammatical form.", "并列的各项要用相同的语法形式。"),
    intro: t(
      "*The fox leaped the fence, crossed the road, and vanished into the pines* flows smoothly because all three verbs match in form—whereas *and vanishing into the pines* trips the reader. Matching grammatical forms across a list or pair is called **parallel structure**.",
      "*The fox leaped the fence, crossed the road, and vanished into the pines* 读起来一气呵成，因为三个动词形式完全一致；若写成 *and vanishing into the pines* 就会绊住读者。让并列各项保持相同语法形式，就是**平行结构**。",
    ),
    prerequisites: ["coordinating-conjunctions"],
    encompasses: [{ topic: "coordinating-conjunctions", weight: 0.2 }],
    xp: 10,
    knowledgePoints: [
      point(
        "recognizing-parallel",
        t("Recognizing Parallel Structure", "识别平行结构"),
        t(
          "Items joined in a list or pair should share the **same grammatical form**. *I like hiking, swimming, and biking* is **parallel** (three *-ing* forms); *I like hiking, swimming, and to bike* breaks the pattern on the last item.\n\n> **Watch out.** Check the *last* item after *and* or *or*—that is where most parallel-structure breaks hide.",
          "并列列举或成对连接的各项应保持**相同的语法形式**。*I like hiking, swimming, and biking* 是**平行结构**（三个 *-ing* 形式）；*I like hiking, swimming, and to bike* 在最后一项打破了整齐模式。\n\n> **注意。** 重点盯住 *and* 或 *or* 后面的*最后一项*——平行结构最常在那里突然变调。",
        ),
        choiceGenerator(
          t("Which sentence is parallel?", "哪个句子是平行结构？"),
          [...parallelFindBank, ...moreParallelFinds],
          (right) =>
            t(
              `The parallel sentence is: **${right}** Every item in the list or pair uses the exact same grammatical pattern.\n\n**Check.** Stack the joined items vertically in your head—each begins with the same form (all *-ing*, all *to* + verb, all adjectives, or all nouns), with no odd item out.`,
              `符合平行结构的句子是：**${right}** 并列各项采用了完全一致的语法形式。\n\n**检验。** 在脑中把并列各项竖排对齐——每一项都用同一结构（全 *-ing*、全 *to* + 动词、全形容词或全名词），没有突兀的一项。`,
            ),
          notParallel,
        ),
      ),
      point(
        "fixing-parallel",
        t("Fixing a Break in the Pattern", "修复被打破的模式"),
        t(
          "To fix a broken list, identify the pattern shared by the first items and rewrite the odd item to match. In *The room was clean, bright, and had space*, the first two items are adjectives (*clean*, *bright*), so the third becomes an adjective too: **spacious**.\n\n> **Watch out.** Do not pick a replacement that merely sounds smooth on its own—make sure its part of speech or verb form matches the earlier items in the list.",
          "修复打破平行的列举时，先认出前面几项共有的语法形式，再把格格不入的那一项改写一致。在 *The room was clean, bright, and had space* 中，前两项是形容词（*clean*、*bright*），所以第三项也改成形容词 **spacious**。\n\n> **注意。** 别只看替换词单独读起来顺不顺——必须确保它的词性或动词形式与前面各项完全对齐。",
        ),
        choiceGenerator(
          t("Which words should replace the last item in the list?", "应该用哪些词替换列表中的最后一项？"),
          [...parallelFixBank, ...moreParallelFixes],
          (right) =>
            t(
              `**${right}** restores the parallel pattern by matching the grammatical form of the earlier items.\n\n**Check.** Read the first item and **${right}** side by side after the opening words of the sentence: both fit the exact same grammatical slot.`,
              `**${right}** 与前面各项的语法形式一致，恢复了平行结构。\n\n**检验。** 把句首词分别直接连到第一项和 **${right}** 上读一遍：两项占据完全相同的语法位置。`,
            ),
          stillNotParallel,
        ),
      ),
    ],
  },
];
