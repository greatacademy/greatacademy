// IELTS Writing Task 1 beyond tables, rule-checked: choosing the sentence that reports a stage of a process or a change
// on a map accurately. Each item gives the notes of one stage or change; the right sentence reports them in the right
// voice and tense, one wrong sentence makes the classic slip of form, and one changes a fact.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type SolvedChoice, solvedChoiceGenerator } from "./kit.ts";

/** Reported is one item: the notes, the right sentence, a sentence with a slip of form and a sentence that changes a fact. */
type Reported = readonly [notes: string, right: string, slip: string, changed: string];

const processes: readonly (readonly Reported[])[] = [
  [
    [
      "Making chocolate, stage 1: cocoa pods are picked by hand; stage 2: the beans are taken out and left to ferment for about a week",
      "After the cocoa pods have been picked by hand, the beans are removed and left to ferment for about a week.",
      "After the cocoa pods have picked by hand, the beans remove and leave to ferment for about a week.",
      "After the beans have been left to ferment for about a week, the cocoa pods are picked by hand.",
    ],
    [
      "Making chocolate, stage 3: the beans are dried in the sun for up to two weeks",
      "The beans are then dried in the sun for a period of up to two weeks.",
      "The beans are then drying in the sun for a period of up to two weeks.",
      "The beans are then dried in an oven for a period of up to two weeks.",
    ],
    [
      "Making chocolate, stage 4: the beans are roasted at a high temperature, which develops their flavour",
      "Next, the beans are roasted at a high temperature, which develops their flavour.",
      "Next, the beans roast at a high temperature, which is developed their flavour.",
      "Next, the beans are roasted at a low temperature, which develops their flavour.",
    ],
    [
      "Making chocolate, stage 5: the shells are removed and the inside is ground into a thick paste",
      "Once the shells have been removed, the inside of the bean is ground into a thick paste.",
      "Once the shells have removed, the inside of the bean grinds into a thick paste.",
      "Once the inside of the bean has been ground into a paste, the shells are removed.",
    ],
    [
      "Making chocolate, stage 6: sugar and milk are added, and the mixture is poured into moulds to set",
      "Finally, sugar and milk are added, and the mixture is poured into moulds, where it sets.",
      "Finally, sugar and milk add, and the mixture pours into moulds, where it is set by itself.",
      "Finally, sugar and water are added, and the mixture is poured into moulds, where it sets.",
    ],
  ],
  [
    [
      "Producing silk, stage 1: a moth lays about 500 eggs on mulberry leaves",
      "The life cycle begins when a female moth lays around 500 eggs on mulberry leaves.",
      "The life cycle begins when a female moth is laid around 500 eggs on mulberry leaves.",
      "The life cycle begins when a female moth lays around 50 eggs on mulberry leaves.",
    ],
    [
      "Producing silk, stage 2: the eggs hatch into caterpillars, which feed on the leaves for about a month",
      "The eggs hatch into caterpillars, which feed on the leaves for approximately one month.",
      "The eggs are hatched into caterpillars, which are fed on the leaves for approximately one month by themselves.",
      "The eggs hatch into caterpillars, which feed on the leaves for approximately one year.",
    ],
    [
      "Producing silk, stage 3: each caterpillar spins a cocoon of a single silk thread around itself, which takes three to eight days",
      "Each caterpillar then spins a cocoon of a single thread of silk around itself, a stage that takes three to eight days.",
      "Each caterpillar then is spun a cocoon of a single thread of silk around itself, a stage that takes three to eight days.",
      "Each caterpillar then spins a cocoon of many short threads around itself, a stage that takes three to eight days.",
    ],
    [
      "Producing silk, stage 4: the cocoons are collected and placed in hot water, which loosens the thread",
      "The cocoons are collected and placed in hot water so that the thread is loosened.",
      "The cocoons collect and place in hot water so that the thread loosens it.",
      "The cocoons are collected and placed in cold water so that the thread is loosened.",
    ],
    [
      "Producing silk, stage 5: the thread is unwound, spun into yarn and woven into cloth",
      "The thread is subsequently unwound, spun into yarn and finally woven into cloth.",
      "The thread subsequently unwinds, spins into yarn and finally weaves into cloth.",
      "The thread is subsequently woven into cloth and finally unwound and spun into yarn.",
    ],
  ],
  [
    [
      "Making bricks, stage 1: clay is dug from the ground by a large machine",
      "First, clay is dug from the ground by a large digging machine.",
      "First, clay digs from the ground by a large digging machine.",
      "First, clay is dug from a river bed by hand.",
    ],
    [
      "Making bricks, stage 2: the clay is passed through a roller, then mixed with sand and water",
      "The clay is then passed through a roller before being mixed with sand and water.",
      "The clay then passes through a roller before mixing it with sand and water.",
      "The clay is then mixed with sand and water before being passed through a roller.",
    ],
    [
      "Making bricks, stage 3: the mixture is shaped in moulds or cut into bricks with a wire cutter",
      "The mixture is shaped in moulds or, alternatively, cut into bricks with a wire cutter.",
      "The mixture shapes in moulds or, alternatively, it cuts into bricks with a wire cutter.",
      "The mixture is shaped in moulds and then cut again with a wire cutter.",
    ],
    [
      "Making bricks, stage 4: the bricks are dried in an oven for 24 to 48 hours",
      "The bricks are placed in a drying oven, where they remain for between 24 and 48 hours.",
      "The bricks are placed in a drying oven, where they are remained for between 24 and 48 hours.",
      "The bricks are placed in a drying oven, where they remain for between 24 and 48 days.",
    ],
    [
      "Making bricks, stage 5: they are heated in a kiln to between 870 and 1,300°C and then cooled for up to three days",
      "They are then heated in a kiln to between 870 and 1,300°C, after which they are left to cool for up to three days.",
      "They then heat in a kiln to between 870 and 1,300°C, after which they are left cooling themselves for up to three days.",
      "They are then cooled for up to three days, after which they are heated in a kiln to between 870 and 1,300°C.",
    ],
  ],
  [
    [
      "Rainwater collection, stage 1: rain falls on the roof and runs into a gutter",
      "Rain falling on the roof of the house runs into a gutter.",
      "Rain falling on the roof of the house is run into a gutter.",
      "Rain falling on the garden runs into a gutter.",
    ],
    [
      "Rainwater collection, stage 2: the water passes through a filter that removes leaves and dirt",
      "The water then passes through a filter, which removes leaves and dirt.",
      "The water then is passed through a filter, which is removed leaves and dirt.",
      "The water then passes through a filter, which adds minerals to it.",
    ],
    [
      "Rainwater collection, stage 3: it is stored in an underground tank",
      "It is then stored in a tank located underground.",
      "It then stores in a tank located underground.",
      "It is then stored in a tank located on the roof.",
    ],
    [
      "Rainwater collection, stage 4: when it is needed, a pump sends the water to the toilets and the washing machine",
      "When it is needed, the water is pumped to the toilets and the washing machine.",
      "When it needs, the water pumps to the toilets and the washing machine.",
      "When it is needed, the water is pumped to the kitchen taps for drinking.",
    ],
    [
      "Rainwater collection, stage 5: if the tank is full, extra water flows out through a pipe into the garden",
      "If the tank becomes full, any extra water flows out through a pipe into the garden.",
      "If the tank becomes full, any extra water is flowed out through a pipe into the garden.",
      "If the tank becomes empty, water flows in through a pipe from the garden.",
    ],
  ],
  [
    [
      "Making glass bottles, stage 1: sand, soda ash and limestone are mixed with recycled glass",
      "To begin with, sand, soda ash and limestone are combined with recycled glass.",
      "To begin with, sand, soda ash and limestone combine with recycled glass by the workers.",
      "To begin with, sand, soda ash and limestone are combined with recycled plastic.",
    ],
    [
      "Making glass bottles, stage 2: the mixture is melted in a furnace at about 1,500°C",
      "The mixture is then melted in a furnace at a temperature of approximately 1,500°C.",
      "The mixture then is melting in a furnace at a temperature of approximately 1,500°C.",
      "The mixture is then melted in a furnace at a temperature of approximately 150°C.",
    ],
    [
      "Making glass bottles, stage 3: the liquid glass is cut into pieces, each of which will become one bottle",
      "The liquid glass is cut into pieces, each of which is used to form a single bottle.",
      "The liquid glass cuts into pieces, each of which uses to form a single bottle.",
      "The liquid glass is cut into pieces, each of which is used to form ten bottles.",
    ],
    [
      "Making glass bottles, stage 4: each piece is pressed into a mould, and air is blown in to shape the bottle",
      "Each piece is pressed into a mould, and air is blown into it so that the bottle takes its shape.",
      "Each piece presses into a mould, and air blows into it so that the bottle is taken its shape.",
      "Each piece is pressed into a mould, and water is poured into it so that the bottle takes its shape.",
    ],
    [
      "Making glass bottles, stage 5: the bottles are cooled slowly, checked for faults and packed",
      "Finally, the bottles are cooled slowly, inspected for faults and packed for delivery.",
      "Finally, the bottles cool slowly, inspect for faults and pack for delivery.",
      "Finally, the bottles are cooled quickly in water, inspected for faults and packed for delivery.",
    ],
  ],
  [
    [
      "Making compost, stage 1: kitchen and garden waste is collected in a bin",
      "First of all, waste from the kitchen and the garden is collected in a bin.",
      "First of all, waste from the kitchen and the garden collects in a bin by the family.",
      "First of all, waste from the kitchen and the garden is burned in a bin.",
    ],
    [
      "Making compost, stage 2: the waste is broken down by bacteria and worms, which produces heat",
      "The waste is broken down by bacteria and worms, a process that produces heat.",
      "The waste breaks bacteria and worms down, a process that is produced heat.",
      "The waste is broken down by sunlight, a process that produces heat.",
    ],
    [
      "Making compost, stage 3: the mixture is turned every few weeks to let in air",
      "Every few weeks, the mixture is turned so that air can enter it.",
      "Every few weeks, the mixture turns so that air can be entered it.",
      "Every few months, the mixture is covered so that air cannot enter it.",
    ],
    [
      "Making compost, stage 4: after six to twelve months, the waste has become dark, soft compost",
      "After a period of six to twelve months, the waste has been transformed into dark, soft compost.",
      "After a period of six to twelve months, the waste has transformed into dark, soft compost by the worms.",
      "After a period of six to twelve weeks, the waste has been transformed into pale, hard compost.",
    ],
    [
      "Making compost, stage 5: the compost is spread on the garden, where it adds nutrients to the soil",
      "The finished compost is spread on the garden, where it adds nutrients to the soil.",
      "The finished compost spreads on the garden, where nutrients are added it to the soil.",
      "The finished compost is spread on the garden, where it removes nutrients from the soil.",
    ],
  ],
];

const maps: readonly (readonly Reported[])[] = [
  [
    [
      "A town centre, 2000 → now: car park → shopping centre",
      "The car park has been replaced by a shopping centre.",
      "The car park has replaced a shopping centre.",
      "The shopping centre has been replaced by a car park.",
    ],
    [
      "A town centre, 2000 → now: main street open to cars → main street for pedestrians only",
      "The main street, which was previously open to cars, has been pedestrianised.",
      "The main street, which was previously open to cars, has pedestrianised.",
      "The main street, which was previously for pedestrians only, has been opened to cars.",
    ],
    [
      "A town centre, 2000 → now: post office in the north → still there",
      "The post office in the north has remained unchanged.",
      "The post office in the north has been remained unchanged.",
      "The post office in the north has been moved to the south.",
    ],
    [
      "A town centre, 2000 → now: bus station east of the square → moved to the west of the square",
      "The bus station has been moved from the east of the square to the west.",
      "The bus station has moved from the east of the square to the west by the council itself.",
      "The bus station has been moved from the west of the square to the east.",
    ],
    [
      "A town centre, 2000 → now: no trees → trees planted along both sides of the main street",
      "Trees have been planted along both sides of the main street.",
      "Trees have planted along both sides of the main street.",
      "Trees have been cut down along both sides of the main street.",
    ],
  ],
  [
    [
      "An island, before → after becoming a holiday resort: no buildings → huts for visitors in the west",
      "Huts for visitors have been built in the west of the island.",
      "Huts for visitors have built in the west of the island.",
      "Huts for visitors have been built in the east of the island.",
    ],
    [
      "An island, before → after: no way to arrive by boat → a pier on the south coast",
      "A pier has been constructed on the south coast so that boats can arrive.",
      "A pier has constructed on the south coast so that boats can be arrived.",
      "A pier has been constructed on the north coast so that boats can arrive.",
    ],
    [
      "An island, before → after: the beach → kept as it was, but now used for swimming",
      "The beach has been left largely untouched, but it is now used for swimming.",
      "The beach has left largely untouched, but it now uses for swimming.",
      "The beach has been built over, and it is no longer used for swimming.",
    ],
    [
      "An island, before → after: trees across the island → trees remain, with a footpath through them",
      "The trees have been retained, and a footpath has been laid through them.",
      "The trees have retained, and a footpath has laid through them.",
      "The trees have been removed, and a road has been laid in their place.",
    ],
    [
      "An island, before → after: nothing in the centre → a reception and restaurant in the centre",
      "A reception building and a restaurant have been added in the centre of the island.",
      "A reception building and a restaurant have added in the centre of the island.",
      "A reception building and a restaurant have been added on the coast of the island.",
    ],
  ],
  [
    [
      "A school, 1995 → today: playing field → science building",
      "Part of the playing field has been converted into a science building.",
      "Part of the playing field has converted into a science building.",
      "The science building has been converted into part of the playing field.",
    ],
    [
      "A school, 1995 → today: a small library → enlarged to twice its size",
      "The library has been extended to twice its original size.",
      "The library has extended to twice its original size by the school.",
      "The library has been reduced to half its original size.",
    ],
    [
      "A school, 1995 → today: a staff car park at the front → turned into a garden",
      "The staff car park at the front of the school has made way for a garden.",
      "The staff car park at the front of the school has been made way for a garden.",
      "The garden at the front of the school has made way for a staff car park.",
    ],
    [
      "A school, 1995 → today: one entrance on the main road → a second entrance on the side street",
      "A second entrance has been opened on the side street, in addition to the one on the main road.",
      "A second entrance has opened by the school on the side street, in addition to the one on the main road.",
      "The entrance on the main road has been closed and moved to the side street.",
    ],
    [
      "A school, 1995 → today: the dining hall → still in the same place",
      "The dining hall, however, has stayed in the same place.",
      "The dining hall, however, has been stayed in the same place.",
      "The dining hall, however, has been relocated next to the library.",
    ],
  ],
  [
    [
      "A harbour, 1950 → today: warehouses → flats and offices",
      "The old warehouses have been converted into flats and offices.",
      "The old warehouses have converted into flats and offices.",
      "The old flats and offices have been converted into warehouses.",
    ],
    [
      "A harbour, 1950 → today: a fish market on the quay → demolished; an open square in its place",
      "The fish market on the quay has been demolished, and an open square has been created in its place.",
      "The fish market on the quay has demolished, and an open square has created in its place.",
      "The fish market on the quay has been enlarged, and an open square has been created beside it.",
    ],
    [
      "A harbour, 1950 → today: a railway line along the quay → removed; now a cycle path",
      "The railway line that ran along the quay has been removed and replaced by a cycle path.",
      "The railway line that ran along the quay has removed and replaced a cycle path.",
      "The cycle path that ran along the quay has been removed and replaced by a railway line.",
    ],
    [
      "A harbour, 1950 → today: a small museum of the sea → opened in the old customs house",
      "The old customs house now houses a small museum of the sea.",
      "The old customs house is now housed a small museum of the sea.",
      "The old customs house has been demolished to build a museum of the sea.",
    ],
    [
      "A harbour, 1950 → today: the lighthouse at the end of the pier → still standing",
      "The lighthouse at the end of the pier is still standing.",
      "The lighthouse at the end of the pier is still stood by.",
      "The lighthouse at the end of the pier has been moved inland.",
    ],
  ],
  [
    [
      "A park, the plan for 2030: the lake → will be made larger",
      "The lake is going to be enlarged.",
      "The lake is going to enlarge by the city.",
      "The lake is going to be filled in.",
    ],
    [
      "A park, the plan for 2030: a children's playground → will be built beside the lake",
      "A children's playground will be built beside the lake.",
      "A children's playground will build beside the lake.",
      "A children's playground will be built far from the lake, near the car park.",
    ],
    [
      "A park, the plan for 2030: the car park at the entrance → will be removed; parking will move to the street",
      "The car park at the entrance is due to be removed, with parking moving to the street.",
      "The car park at the entrance is due to remove, with parking moved to the street by itself.",
      "The car park at the entrance is due to be doubled in size.",
    ],
    [
      "A park, the plan for 2030: a café → will open in the old gardener's house",
      "A café will open in what is currently the gardener's house.",
      "A café will be opened itself in what is currently the gardener's house.",
      "A café will open in a new building beside the gardener's house, which will be demolished.",
    ],
    [
      "A park, the plan for 2030: the tennis courts → will stay as they are",
      "The tennis courts will be kept as they are.",
      "The tennis courts will keep as they are.",
      "The tennis courts will be replaced by a football pitch.",
    ],
  ],
  [
    [
      "A village, 1980 → today: fields south of the river → a housing estate",
      "The fields to the south of the river have been developed into a housing estate.",
      "The fields to the south of the river have developed into a housing estate by builders.",
      "The fields to the north of the river have been developed into a housing estate.",
    ],
    [
      "A village, 1980 → today: a narrow bridge → replaced by a wider bridge for two lanes of traffic",
      "The narrow bridge has been replaced by a wider one that carries two lanes of traffic.",
      "The narrow bridge has replaced a wider one that carries two lanes of traffic.",
      "The wide bridge has been replaced by a narrower one that carries one lane of traffic.",
    ],
    [
      "A village, 1980 → today: a farm in the east → now a nature reserve",
      "The farm in the east has been turned into a nature reserve.",
      "The farm in the east has turned a nature reserve.",
      "The nature reserve in the east has been turned into a farm.",
    ],
    [
      "A village, 1980 → today: one shop → still the only shop, now with a post office inside it",
      "The village still has only one shop, which now contains a post office.",
      "The village still has only one shop, which is now contained a post office.",
      "The village now has several shops, one of which contains a post office.",
    ],
    [
      "A village, 1980 → today: no school → a primary school built next to the church",
      "A primary school has been built next to the church.",
      "A primary school has built next to the church.",
      "A primary school has been built on the site of the church.",
    ],
  ],
];

const slipWhy = t(
  "This sentence gets the form wrong: a stage that happens to something needs the passive (*is dried*, *has been replaced by*), while something that acts by itself keeps the active (*hatch*, *remain*, *flows*). Check who or what does the action.",
  "这个句子的形式错了：某物被处理的阶段要用被动语态（*is dried*、*has been replaced by*），而自己发生的动作仍用主动语态（*hatch*、*remain*、*flows*）。要核对动作由谁或什么完成。",
);
const changedWhy = t(
  "This sentence is well formed, but it changes a fact of the notes: the order of the stages, a figure, a place or the direction of the change. Compare it with the notes word by word.",
  "这个句子形式正确，却改变了笔记中的事实：阶段的顺序、数字、地点或变化的方向。要逐词和笔记对照。",
);

/** items makes the bank items of a list of reported stages or changes, with the solution of each. */
function items(reported: readonly Reported[], how: { readonly en: string; readonly zh: string }): readonly SolvedChoice[] {
  return reported.map(([notes, right, slip, changed]) => ({
    shown: notes,
    right,
    wrong: [slip, changed],
    whyNot: [slipWhy, changedWhy],
    solution: t(
      `**${right}** ${how.en} It keeps every fact of the notes. Of the others, one makes a slip of voice or tense, and one changes a fact.\n\n**Check.** Ask what happens to what, then compare the order, figures and places with the notes.`,
      `**${right}** ${how.zh}它保留了笔记中的每一个事实。其余选项中，一个在语态或时态上出了错，一个改变了事实。\n\n**检验。** 先问什么对什么做了什么，再把顺序、数字和地点与笔记对照。`,
    ),
  }));
}

const processHow = {
  en: "A process reports what happens to the material, so its stages take the passive in the present simple, while what acts by itself stays active.",
  zh: "流程报告的是材料经历了什么，所以各阶段用一般现在时的被动语态，自己发生的动作仍用主动语态。",
};
const mapHow = {
  en: "A map compares two times, so its changes take the present perfect, often in the passive (or *will* and *is due to* for a plan), and *A has been replaced by B* means B now stands where A stood.",
  zh: "地图比较两个时间，所以变化多用现在完成时，常用被动语态（规划则用 *will* 和 *is due to*）；*A has been replaced by B* 的意思是现在 B 在原来 A 的位置上。",
};

/** describingProcessesAndMaps is the IELTS topic of reporting a stage of a process or a change on a map. */
export const describingProcessesAndMaps: TopicDef = examTopic({
  id: "ielts-describing-processes-and-maps",
  title: t("Describing Processes and Maps", "描述流程与地图"),
  summary: t(
    "Choose the sentence that reports a stage of a process or a change between two maps accurately, as Task 1 asks beyond tables and charts.",
    "选出准确报告流程中某一阶段或两张地图之间某一变化的句子，这是 Task 1 在表格和图表之外的要求。",
  ),
  intro: t(
    "Task 1 may show a diagram of how something is made or two maps of the same place. Each asks for its own grammar: a process is told in the passive, a change on a map in the present perfect, and a single wrong word, such as *has replaced* for *has been replaced by*, turns a report upside down.",
    "Task 1 可能给出一张制作流程图，或同一地点的两张地图。两者各有语法要求：流程用被动语态叙述，地图上的变化用现在完成时；一个词用错，比如把 *has been replaced by* 写成 *has replaced*，报告的意思就完全颠倒了。",
  ),
  strand: "writing",
  prerequisites: ["ielts-describing-data", "passive-with-modals-and-perfect-forms"],
  encompasses: [
    { topic: "ielts-describing-data", weight: 0.3 },
    { topic: "passive-with-modals-and-perfect-forms", weight: 0.3 },
  ],
  xp: 14,
  points: [
    point(
      "ielts-describing-a-process",
      t("A stage of a process", "流程中的一个阶段"),
      t(
        "A process diagram shows what happens to a material, so describe it in the **present simple passive**: *the beans **are roasted***, *the clay **is passed** through a roller*. Keep the active for what acts by itself: *the eggs **hatch***, *the water **flows***. Link the stages with *first*, *then*, *once this has been done*, *after which* and *finally*, and keep every figure and the order of the diagram.\n\n> **Watch out.** *The beans roast* or *the cocoons collect* makes the material do the work; *the eggs are hatched* makes something else do what happens by itself.",
        "流程图展示材料经历了什么，所以用**一般现在时的被动语态**描述：*the beans **are roasted***、*the clay **is passed** through a roller*。自己发生的动作仍用主动语态：*the eggs **hatch***、*the water **flows***。用 *first*、*then*、*once this has been done*、*after which* 和 *finally* 连接各阶段，并保留图中的每个数字和顺序。\n\n> **注意。** 写成 *The beans roast* 或 *the cocoons collect*，就成了材料自己在干活；写成 *the eggs are hatched*，又把自己发生的事说成了被别的东西做的。",
      ),
      solvedChoiceGenerator(
        t(
          "Which sentence reports this stage of the process accurately, in the right form?",
          "哪个句子用正确的形式准确报告了流程中的这一阶段？",
        ),
        interleave(processes.map((p) => items(p, processHow))),
      ),
    ),
    point(
      "ielts-describing-a-map",
      t("A change on a map", "地图上的一个变化"),
      t(
        "Two maps of the same place compare two times, so report each change in the **present perfect**, usually passive: *the car park **has been replaced by** a shopping centre*, *trees **have been planted***. Useful verbs are *converted into*, *extended*, *demolished*, *relocated*, *made way for*, and *remained unchanged* for what did not change. A plan for the future takes *will be* or *is due to be*.\n\n> **Watch out.** *A has been replaced by B* means B now stands where A was; *A has replaced B* means the opposite. And *remain* and *stay* are never passive.",
        "同一地点的两张地图比较的是两个时间，所以每个变化用**现在完成时**报告，通常用被动语态：*the car park **has been replaced by** a shopping centre*、*trees **have been planted***。常用的动词有 *converted into*、*extended*、*demolished*、*relocated*、*made way for*，没变的用 *remained unchanged*。未来的规划用 *will be* 或 *is due to be*。\n\n> **注意。** *A has been replaced by B* 意思是 B 现在在原来 A 的位置上；*A has replaced B* 意思正好相反。*remain* 和 *stay* 不能用被动语态。",
      ),
      solvedChoiceGenerator(
        t(
          "Which sentence reports this change on the map accurately, in the right form?",
          "哪个句子用正确的形式准确报告了地图上的这一变化？",
        ),
        interleave(maps.map((m) => items(m, mapHow))),
      ),
    ),
  ],
});
