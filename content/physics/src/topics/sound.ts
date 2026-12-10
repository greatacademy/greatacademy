import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, qty, quantityProblem, show, waveforms } from "@ga/subject-physics";

/** Situation is one case of a bank of choice questions: its question, the right answer, the wrong answers with why each is wrong, and the reasoning that leads to the answer. */
export interface Situation {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly { readonly text: Text; readonly why: Text }[];
  readonly reason: Text;
}

/** withCheck joins a reasoning and a check into a solution of two paragraphs. */
export const withCheck = (reason: Text, check: Text): Text =>
  t(`${reason.en}\n\n**Check.** ${check.en}`, `${reason["zh-CN"]}\n\n**检验。** ${check["zh-CN"]}`);

/** fromBank asks the situation of a bank that the seed selects, its options shuffled, with the check shared by the bank. */
export function fromBank(rng: Rng, items: readonly Situation[], check: Text): Problem {
  const s = rng.cycle(items);
  return choiceProblem(rng, { prompt: s.q, correct: s.a, wrong: s.wrong, solution: withCheck(s.reason, check) });
}

/** Category is one answer of a sorting question, with what tells it apart, said to a learner who chose it wrongly. */
export interface Category {
  readonly name: Text;
  readonly not: Text;
}

/** Case is one thing to sort into a category, by its key, with the reasoning. */
export interface Case<K extends string> {
  readonly q: Text;
  readonly k: K;
  readonly reason: Text;
}

/** classify asks which category the case the seed selects belongs to, with every category an option in a fixed order. */
export function classify<K extends string>(rng: Rng, categories: Record<K, Category>, cases: readonly Case<K>[], check: Text): Problem {
  const c = rng.cycle(cases);
  const keys = Object.keys(categories) as K[];
  return choiceProblem(rng, {
    prompt: c.q,
    correct: categories[c.k].name,
    wrong: keys.filter((k) => k !== c.k).map((k) => ({ text: categories[k].name, why: categories[k].not })),
    order: keys.map((k) => categories[k].name),
    solution: withCheck(c.reason, check),
  });
}

const vAir = Q.of(340);
const vWater = Q.of(1500);
const vSteel = Q.of(5200);

// How sound is produced

/** Vibrator is a source of sound and the part of it that vibrates. */
const vibrators: readonly { source: Text; part: Text }[] = [
  { source: t("a guitar being played", "正在弹奏的吉他"), part: t("its strings", "琴弦") },
  { source: t("a drum being beaten", "正在被敲击的鼓"), part: t("its drumhead", "鼓面") },
  { source: t("a person speaking", "正在说话的人"), part: t("the vocal cords", "声带") },
  { source: t("a flute being played", "正在吹奏的笛子"), part: t("the column of air inside it", "笛管内的空气柱") },
  { source: t("a buzzing bee", "嗡嗡飞着的蜜蜂"), part: t("its wings", "翅膀") },
  { source: t("a ringing bell", "正在响的铃"), part: t("the metal of the bell", "铃的金属外壳") },
  { source: t("a loudspeaker playing music", "正在播放音乐的扬声器"), part: t("its cone", "纸盆") },
  { source: t("a struck tuning fork", "被敲击的音叉"), part: t("its prongs", "叉股") },
  { source: t("a violin being bowed", "正在用弓拉的小提琴"), part: t("its strings", "琴弦") },
  { source: t("a whistle being blown", "正在吹的哨子"), part: t("the air inside it", "哨子里的空气") },
  { source: t("a chirping cricket", "鸣叫的蟋蟀"), part: t("its wings rubbing together", "相互摩擦的翅膀") },
  { source: t("a struck gong", "被敲响的锣"), part: t("the metal disc of the gong", "锣面") },
];

const nothingVibrates = t("Nothing vibrates; the sound is simply given off", "没有物体振动，声音是直接发出来的");

const vibratingSource: KnowledgePointDef = {
  id: "the-vibrating-part",
  title: t("What vibrates", "什么在振动"),
  explanation: t(
    `Every sound is made by something **vibrating**: moving quickly to and fro about one place. A guitar string, a drumhead, the vocal cords in your throat and the air inside a flute all vibrate when they sound. A body that is making a sound is called a **sound source**.

> **Watch out.** Look for the part that actually moves to and fro. In a flute or a whistle it is the air inside, not the tube; in a person it is the vocal cords, not the mouth.`,
    `声音是由物体的**振动**产生的：物体在某一位置附近快速地来回运动。吉他的琴弦、鼓面、喉咙里的声带、笛子里的空气柱，发声时都在振动。正在发声的物体叫做**声源**。

> **注意。** 要找出真正在来回运动的部分。笛子、哨子发声时振动的是里面的空气，而不是管子；人说话时振动的是声带，而不是嘴巴。`,
  ),
  generate(rng) {
    const v = rng.cycle(vibrators);
    const others = rng.shuffle(vibrators.filter((o) => o.part.en !== v.part.en)).slice(0, 2);
    return choiceProblem(rng, {
      prompt: t(`What vibrates to make the sound of ${v.source.en}?`, `${v.source["zh-CN"]}，发声时振动的是什么？`),
      correct: v.part,
      wrong: [
        ...others.map((o) => ({
          text: o.part,
          why: t(`That is what vibrates in ${o.source.en}.`, `那是${o.source["zh-CN"]}发声时振动的部分。`),
        })),
        { text: nothingVibrates, why: t("Every sound is made by something vibrating.", "声音都是由物体振动产生的。") },
      ],
      solution: withCheck(
        t(
          `Sound is made by vibration. In ${v.source.en}, the part moving quickly to and fro is **${v.part.en}**.`,
          `声音是由物体振动产生的。${v.source["zh-CN"]}，快速来回运动的是**${v.part["zh-CN"]}**。`,
        ),
        t("Stop that part vibrating, and the sound stops.", "让这一部分停止振动，声音也就停止了。"),
      ),
    });
  },
};

const stoppers: readonly Text[] = [
  t("a ringing bell", "正在响的铃"),
  t("a sounding cymbal", "正在响的钹"),
  t("a struck gong", "被敲响的锣"),
  t("a plucked guitar string", "被拨动的吉他弦"),
  t("a sounding tuning fork", "正在发声的音叉"),
  t("a beaten drumhead", "被敲响的鼓面"),
  t("a ringing triangle", "正在响的三角铁"),
  t("a twanging steel ruler", "正在发声的钢尺"),
  t("a sounding piano string", "正在发声的钢琴弦"),
  t("a ringing wine glass", "正在发声的玻璃杯"),
];

const vibrationStops: KnowledgePointDef = {
  id: "when-vibration-stops",
  title: t("When the vibration stops", "振动停止，发声停止"),
  explanation: t(
    `Since sound comes from vibration, when the vibration stops, the sound stops. A drummer presses a hand on a cymbal to silence it at once; touching a ringing bell does the same. The sound already sent out still travels on for a moment, but no new sound is made.

> **Watch out.** The hand does not "catch" or "block" the sound: it stops the body vibrating, and so stops it producing sound.`,
    `声音由振动产生，振动停止，发声也就停止。鼓手用手按住钹，钹声马上消失；用手按住正在响的铃，也是一样。已经发出的声音还会传播一会儿，但不再产生新的声音。

> **注意。** 手并没有"挡住"或"吸收"声音，而是使物体停止了振动，所以它不再发声。`,
  ),
  generate(rng) {
    const s = rng.cycle(stoppers);
    const stops = t("its vibration stops", "它停止了振动");
    return choiceProblem(rng, {
      prompt: t(
        `You press your hand firmly on ${s.en}, and its sound stops almost at once. Why?`,
        `用手紧紧按住${s["zh-CN"]}，声音几乎立刻消失了。这是为什么？`,
      ),
      correct: stops,
      wrong: [
        {
          text: t("the hand blocks the sound from reaching the air", "手挡住了声音，使它传不到空气中"),
          why: t("Sound is made by vibration; the hand stops the vibration itself.", "声音由振动产生，手使振动停止了。"),
        },
        {
          text: t("the hand absorbs all the sound inside the object", "手吸收了物体里的全部声音"),
          why: t("No sound is stored inside: it is made only while the body vibrates.", "物体里并没有储存声音：只有在振动时才发声。"),
        },
        {
          text: t("the sound travels away through the hand faster", "声音通过手更快地传走了"),
          why: t(
            "Pressing it does not speed the sound up; it stops the vibration that makes it.",
            "按住它不会让声音传得更快，而是使产生声音的振动停止。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Sound is made by vibration. Pressing a hand on ${s.en} stops it moving to and fro, so **its vibration stops** and it makes no more sound.`,
          `声音是由物体振动产生的。用手按住${s["zh-CN"]}，它就不能来回运动，**振动停止**，于是不再发声。`,
        ),
        t(
          "Let go while it is still vibrating and it sounds again; once still, it is silent.",
          "如果它还在振动时就松手，它会继续发声；一旦静止，它就不再发声。",
        ),
      ),
    });
  },
};

const showing: readonly { what: Text; shows: Text }[] = [
  {
    what: t("A sounding tuning fork is touched to the surface of water, and water splashes up.", "把正在发声的音叉接触水面，水花四溅。"),
    shows: t("the prongs of the fork", "音叉的叉股"),
  },
  {
    what: t("Grains of rice on a drumhead jump up and down while the drum is beaten.", "敲鼓时，鼓面上的米粒上下跳动。"),
    shows: t("the drumhead", "鼓面"),
  },
  {
    what: t(
      "A ping-pong ball hung on a thread is pushed away again and again when it touches a sounding tuning fork.",
      "用细线悬挂的乒乓球接触正在发声的音叉时，被一次次弹开。",
    ),
    shows: t("the prongs of the fork", "音叉的叉股"),
  },
  {
    what: t("You feel a buzzing in your throat with your fingers while you hum.", "哼歌时，用手指摸喉咙，感到在颤动。"),
    shows: t("the vocal cords", "声带"),
  },
  {
    what: t("Bits of paper dance on the cone of a loudspeaker that is playing music.", "播放音乐时，扬声器纸盆上的小纸屑在跳动。"),
    shows: t("the cone of the loudspeaker", "扬声器的纸盆"),
  },
  {
    what: t(
      "A spot of light reflected from a small mirror stuck on a drum shakes while the drum sounds.",
      "在鼓面上贴一块小平面镜，鼓发声时镜子反射的光点在晃动。",
    ),
    shows: t("the drumhead", "鼓面"),
  },
  {
    what: t(
      "Sand sprinkled on a metal plate jumps about when the plate is made to sound.",
      "在金属板上撒些沙子，使金属板发声，沙子跳动起来。",
    ),
    shows: t("the metal plate", "金属板"),
  },
  {
    what: t(
      "Water in a glass ripples when a wet finger rubbed round its rim makes it sing.",
      "用湿手指摩擦杯口使玻璃杯发声时，杯里的水面泛起波纹。",
    ),
    shows: t("the wall of the glass", "玻璃杯壁"),
  },
  {
    what: t("A light foam ball resting on a bell bounces while the bell rings.", "放在铃上的轻泡沫小球，在铃响时不停跳动。"),
    shows: t("the bell", "铃"),
  },
  {
    what: t("The surface of a bowl of soup near a loud speaker trembles while music plays.", "音乐响起时，音箱旁边碗里的汤面在颤动。"),
    shows: t("the cone of the loudspeaker", "音箱的纸盆"),
  },
];

const showingVibration: KnowledgePointDef = {
  id: "making-small-vibrations-visible",
  title: t("Making small vibrations visible", "把微小的振动显示出来"),
  explanation: t(
    `The vibrations of a sound source are often too small or too fast to see. Experiments make them visible by letting the vibrating body move something light: water splashes from a tuning fork, rice jumps on a drum, a ping-pong ball bounces off a fork. This way of showing a quantity that is hard to observe by an effect that is easy to observe is called **conversion**.

> **Watch out.** The water, rice or ball is not the sound source; it only shows that the body it touches is vibrating.`,
    `声源的振动往往很微小或很快，不容易直接看到。实验中让振动的物体带动轻小的物体，就能把振动显示出来：音叉溅起水花，鼓面上的米粒跳动，乒乓球被音叉弹开。这种用容易观察的现象来显示不易观察的物理量的方法，叫做**转换法**。

> **注意。** 水、米粒、乒乓球本身不是声源，它们只是显示出与之接触的物体在振动。`,
  ),
  generate(rng) {
    const s = rng.cycle(showing);
    const right = t(`that ${s.shows.en} is vibrating`, `${s.shows["zh-CN"]}在振动`);
    return choiceProblem(rng, {
      prompt: t(`${s.what.en} What does this show?`, `${s.what["zh-CN"]}这说明了什么？`),
      correct: right,
      wrong: [
        {
          text: t("that sound can travel through a vacuum", "声音可以在真空中传播"),
          why: t("Nothing here is in a vacuum; the movement shows a vibration.", "这里没有真空，跳动显示的是振动。"),
        },
        {
          text: t("that the light object is the sound source", "轻小物体就是声源"),
          why: t("The light object only moves because the body it touches vibrates.", "轻小物体是被接触的物体带动的，它不是声源。"),
        },
        {
          text: t("that sound travels faster in solids", "声音在固体中传得更快"),
          why: t("The experiment says nothing about speed; it shows a vibration.", "这个实验与传播速度无关，它显示的是振动。"),
        },
      ],
      solution: withCheck(
        t(
          `The light object moves because the body it touches is moving to and fro. So this shows **${right.en}**: the vibration is made visible by conversion.`,
          `轻小物体之所以跳动，是因为与它接触的物体在来回运动。所以这说明**${right["zh-CN"]}**：用转换法把振动显示了出来。`,
        ),
        t("When the sound stops, the movement stops too, as a vibration should.", "声音停止时，跳动也停止了，正符合振动产生声音。"),
      ),
    });
  },
};

/** soundProduction teaches that sound is made by vibration. */
export const soundProduction: TopicDef = {
  id: "how-sound-is-produced",
  title: t("How Sound Is Produced", "声音的产生"),
  summary: t(
    "Name the vibrating part of a sound source, explain why stopping the vibration stops the sound, and read experiments that show small vibrations.",
    "说出声源中振动的部分，解释振动停止发声也停止，读懂显示微小振动的实验。",
  ),
  strand: "waves-and-optics",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `Put your fingers on your throat and hum: you feel it buzzing. Touch a loudspeaker playing loud music: it trembles. Every sound we hear is made by something **vibrating**, moving quickly to and fro.

Some vibrations are easy to see, like a plucked rubber band; others are too small or too fast, and experiments make them visible with water, rice or a light ball.

In this lesson we find what vibrates in different sound sources, and see why stopping the vibration stops the sound.`,
    `把手指放在喉咙上哼歌，会感到喉咙在颤动；摸一摸正在大声播放音乐的音箱，它在颤抖。我们听到的一切声音，都是由物体**振动**，也就是快速地来回运动产生的。

有的振动很容易看到，比如被拨动的橡皮筋；有的太微小或太快，实验中借助水、米粒或轻小的球把它显示出来。

这节课找出各种声源中振动的部分，并理解为什么振动停止，发声也停止。`,
  ),
  knowledgePoints: [vibratingSource, vibrationStops, showingVibration],
};

// How sound travels

const media = {
  medium: {
    name: t("Yes: it is a medium, and sound travels through solids, liquids and gases", "能：它是介质，声音能在固体、液体和气体中传播"),
    not: t("Sound needs a medium, and there is none here: no solid, liquid or gas.", "声音的传播需要介质，这里没有任何固体、液体或气体。"),
  },
  vacuum: {
    name: t("No: sound cannot travel through a vacuum", "不能：声音不能在真空中传播"),
    not: t("Solids, liquids and gases all carry sound.", "固体、液体和气体都能传声。"),
  },
} as const;

const mediumCases: readonly Case<keyof typeof media>[] = [
  {
    q: t("Can the sound of footsteps on a river bank reach the fish in the water?", "岸上的脚步声能传到水中的鱼那里吗？"),
    k: "medium",
    reason: t("The sound travels through the ground and the water, both media: **yes**.", "声音经过地面和水传播，它们都是介质：**能**。"),
  },
  {
    q: t(
      "Can two astronauts on the Moon, where there is no air, talk face to face without radios?",
      "在没有空气的月球上，两名航天员不用无线电，面对面能直接交谈吗？",
    ),
    k: "vacuum",
    reason: t(
      "There is no air between them to carry sound, so they need radios: **no**.",
      "他们之间没有空气传播声音，所以必须用无线电：**不能**。",
    ),
  },
  {
    q: t("Can you hear a train coming by putting your ear to the steel rail?", "把耳朵贴在钢轨上，能听到远处驶来的火车吗？"),
    k: "medium",
    reason: t("Steel is a solid and carries sound well: **yes**.", "钢是固体，能很好地传声：**能**。"),
  },
  {
    q: t(
      "As the air is pumped out of a glass jar with a ringing bell inside, can the sound go on reaching you if the jar were completely emptied of air?",
      "把正在响的闹钟放在玻璃罩内，逐渐抽出空气。如果罩内的空气被完全抽尽，声音还能传出来吗？",
    ),
    k: "vacuum",
    reason: t(
      "With no air left, nothing carries the sound across the jar: **no**. The sound grows fainter as the air is removed.",
      "罩内没有空气，就没有介质把声音传出来：**不能**。抽气时声音越来越小，就说明了这一点。",
    ),
  },
  {
    q: t("Can a swimmer under water hear a bell rung under water?", "潜水的人在水下能听到水下敲响的铃声吗？"),
    k: "medium",
    reason: t("Water is a liquid medium: **yes**.", "水是液体，是介质：**能**。"),
  },
  {
    q: t("Can sound from an explosion on the Sun reach the Earth through space?", "太阳上爆炸的声音能穿过太空传到地球吗？"),
    k: "vacuum",
    reason: t("Space between the Sun and the Earth is almost a vacuum: **no**.", "太阳和地球之间的太空几乎是真空：**不能**。"),
  },
  {
    q: t(
      "Can you hear a friend tapping on the far end of a long wooden table with your ear pressed on it?",
      "把耳朵贴在长木桌一端，能听到朋友在另一端轻敲桌子的声音吗？",
    ),
    k: "medium",
    reason: t("Wood is a solid medium: **yes**.", "木头是固体，是介质：**能**。"),
  },
  {
    q: t("Can the noise of a neighbour's music come through a concrete wall?", "邻居的音乐声能透过混凝土墙传过来吗？"),
    k: "medium",
    reason: t("Concrete is a solid, and solids carry sound: **yes**.", "混凝土是固体，固体能传声：**能**。"),
  },
  {
    q: t(
      "Can an astronaut outside a space station hear a hammer striking its hull, through the empty space around it?",
      "在空间站外的航天员，能通过周围的太空听到锤子敲击舱壁的声音吗？",
    ),
    k: "vacuum",
    reason: t(
      "Empty space carries no sound: **no**, though with a helmet pressed on the hull it could come through the metal.",
      "太空中没有介质：**不能**。但如果头盔贴在舱壁上，声音可以经金属传过来。",
    ),
  },
  {
    q: t("Can whales hear each other's calls across many kilometres of ocean?", "鲸能听到远在许多千米之外的同伴在海洋中的叫声吗？"),
    k: "medium",
    reason: t("Sea water carries sound, and well: **yes**.", "海水能传声，而且传得很好：**能**。"),
  },
];

const needsMedium: KnowledgePointDef = {
  id: "sound-needs-a-medium",
  title: t("Sound needs a medium", "声音的传播需要介质"),
  explanation: t(
    `Sound travels from the source to our ears through a material, called a **medium**: gases such as air, liquids such as water, and solids such as wood and steel all carry sound. Sound **cannot travel through a vacuum**: as air is pumped out of a jar holding a ringing bell, the sound grows fainter and fainter.

> **Watch out.** Light crosses a vacuum but sound does not: we see the Sun but cannot hear it, and astronauts on the Moon talk by radio.`,
    `声音从声源传到我们耳朵，要经过某种物质，这种物质叫做**介质**：气体（如空气）、液体（如水）、固体（如木头、钢铁）都能传声。**真空不能传声**：把正在响的闹钟放在玻璃罩内，逐渐抽出空气，声音会越来越小。

> **注意。** 光能在真空中传播，声音却不能：我们看得见太阳，却听不到它；月球上的航天员要用无线电交谈。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      media,
      mediumCases,
      t(
        "Ask whether there is any solid, liquid or gas all the way between the source and the listener.",
        "看从声源到听者之间，是否一路都有固体、液体或气体。",
      ),
    ),
};

const speeds = [
  { en: "air", zh: "空气", v: vAir },
  { en: "water", zh: "水", v: vWater },
  { en: "steel", zh: "钢铁", v: vSteel },
] as const;

const travelTime: KnowledgePointDef = {
  id: "time-for-sound-to-travel",
  title: t("Distance, speed and time of sound", "声音传播的路程、速度和时间"),
  explanation: t(
    `Sound takes time to travel. Its speed depends on the medium: about $340\\ \\mathrm{m/s}$ in air at $15\\ ^{\\circ}\\mathrm{C}$, about $1500\\ \\mathrm{m/s}$ in water and about $5200\\ \\mathrm{m/s}$ in steel, so in general it is fastest in solids and slowest in gases. As for any steady motion,

$$s = vt, \\qquad t = \\frac{s}{v}.$$

We see lightning at once, because light is so fast, but hear its thunder later; $3\\ \\mathrm{s}$ later means the flash was about $340 \\times 3 = 1020\\ \\mathrm{m}$ away.

> **Watch out.** Use the speed in the medium the sound travels through, and keep the units together: metres, seconds and metres per second.`,
    `声音的传播需要时间。声速与介质有关：$15\\ ^{\\circ}\\mathrm{C}$ 的空气中约 $340\\ \\mathrm{m/s}$，水中约 $1500\\ \\mathrm{m/s}$，钢铁中约 $5200\\ \\mathrm{m/s}$。一般来说，声音在固体中传得最快，在气体中最慢。与其他匀速运动一样，

$$s = vt, \\qquad t = \\frac{s}{v}.$$

闪电一出现我们就看见了，因为光速极快，雷声却要过一会儿才听到；如果 $3\\ \\mathrm{s}$ 后听到雷声，闪电处约在 $340 \\times 3 = 1020\\ \\mathrm{m}$ 外。

> **注意。** 要用声音所在介质中的声速；单位要配套：米、秒、米每秒。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["thunder", "time", "thunder", "time", "time"] as const);
    if (kind === "thunder") {
      const tt = Q.parse(rng.cycle(["2", "3", "4", "5", "6", "1.5", "2.5", "8"]));
      const s = vAir.mul(tt);
      return quantityProblem({
        prompt: t(
          `You see a flash of lightning and hear its thunder $${qty(tt, "s")}$ later. Taking the speed of sound in air as $${qty(vAir, "m/s")}$ and the time light takes as negligible, how far away was the lightning?`,
          `看到闪电后 $${qty(tt, "s")}$ 听到雷声。声音在空气中的速度取 $${qty(vAir, "m/s")}$，光传播的时间忽略不计，闪电处离你多远？`,
        ),
        answer: s,
        unit: "m",
        mistakes: [
          {
            value: vAir.div(tt),
            why: t("Distance is speed times time, not speed divided by time.", "路程等于速度乘以时间，而不是速度除以时间。"),
          },
          {
            value: s.div(Q.of(2)),
            why: t(
              "The thunder travels from the lightning to you once; there is no echo to halve.",
              "雷声只从闪电处传到你这里一次，不是回声，不用除以 2。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Light arrives almost at once, so the $${qty(tt, "s")}$ is the time the thunder took to reach you:

$$s = vt = ${show(vAir)} \\times ${show(tt)} = ${qty(s, "m")}.$$`,
            `光几乎瞬间到达，所以 $${qty(tt, "s")}$ 就是雷声传到你这里所用的时间：

$$s = vt = ${show(vAir)} \\times ${show(tt)} = ${qty(s, "m")}.$$`,
          ),
          t(
            `$${show(s)} \\div ${show(vAir)} = ${show(tt)}\\ \\mathrm{s}$, the delay heard. ✓`,
            `$${show(s)} \\div ${show(vAir)} = ${show(tt)}\\ \\mathrm{s}$，正是听到的时间差。✓`,
          ),
        ),
      });
    }
    const m = rng.cycle(speeds);
    const s = Q.of(rng.cycle([680, 1020, 1700, 3400, 5100, 2550, 510, 6800]));
    const tt = s.div(m.v);
    return quantityProblem({
      prompt: t(
        `Sound travels at $${qty(m.v, "m/s")}$ in ${m.en}. How long does it take to travel $${qty(s, "m")}$ through ${m.en}?`,
        `声音在${m.zh}中的速度为 $${qty(m.v, "m/s")}$。声音在${m.zh}中传播 $${qty(s, "m")}$ 需要多长时间？`,
      ),
      answer: tt,
      unit: "s",
      mistakes: [
        {
          value: s.mul(m.v),
          why: t("Time is distance divided by speed: $t = \\frac{s}{v}$.", "时间等于路程除以速度：$t = \\frac{s}{v}$。"),
        },
        {
          value: m.v.div(s),
          why: t("Divide the distance by the speed, not the speed by the distance.", "是路程除以速度，而不是速度除以路程。"),
        },
      ],
      solution: withCheck(
        t(
          `The sound moves at a steady $${qty(m.v, "m/s")}$ through ${m.en}, so

$$t = \\frac{s}{v} = \\frac{${show(s)}}{${show(m.v)}} ${approx(tt)} ${qty(tt, "s")}.$$`,
          `声音在${m.zh}中以 $${qty(m.v, "m/s")}$ 匀速传播，所以

$$t = \\frac{s}{v} = \\frac{${show(s)}}{${show(m.v)}} ${approx(tt)} ${qty(tt, "s")}.$$`,
        ),
        t(
          `In $${show(tt)}\\ \\mathrm{s}$ at $${show(m.v)}\\ \\mathrm{m/s}$ the sound goes about $${show(tt.mul(m.v))}\\ \\mathrm{m}$. ✓`,
          `以 $${show(m.v)}\\ \\mathrm{m/s}$ 传播 $${show(tt)}\\ \\mathrm{s}$，路程约为 $${show(tt.mul(m.v))}\\ \\mathrm{m}$。✓`,
        ),
      ),
    });
  },
};

const twoKnocks: KnowledgePointDef = {
  id: "two-sounds-through-a-pipe",
  title: t("Two sounds through a long pipe", "长铁管传来的两次声音"),
  explanation: t(
    `Knock once on one end of a long steel pipe, and a listener at the other end hears **two** knocks: the first through the steel, which is faster, the second through the air. The gap between them is the difference of the two travel times:

$$\\Delta t = \\frac{L}{v_{\\text{air}}} - \\frac{L}{v_{\\text{steel}}}.$$

For a pipe $340\\ \\mathrm{m}$ long, the air takes $1\\ \\mathrm{s}$ and the steel about $0.065\\ \\mathrm{s}$, so the knocks are about $0.935\\ \\mathrm{s}$ apart.

> **Watch out.** Work out each time separately and subtract; do not subtract the speeds first. The first knock heard is the one through the steel.`,
    `在长钢管的一端敲一下，在另一端的人会听到**两次**敲击声：第一次来自钢管，因为钢中声速大；第二次来自空气。两次声音的时间间隔是两段传播时间之差：

$$\\Delta t = \\frac{L}{v_{\\text{空气}}} - \\frac{L}{v_{\\text{钢}}}.$$

钢管长 $340\\ \\mathrm{m}$ 时，空气中用时 $1\\ \\mathrm{s}$，钢中约 $0.065\\ \\mathrm{s}$，两次声音相隔约 $0.935\\ \\mathrm{s}$。

> **注意。** 要分别求出两个时间再相减，不能先把速度相减。先听到的是经钢管传来的声音。`,
  ),
  generate(rng) {
    const L = Q.of(rng.cycle([170, 340, 510, 680, 884, 1020, 1360, 255, 425, 1700]));
    const tAir = L.div(vAir);
    const tSteel = L.div(vSteel);
    const dt = tAir.sub(tSteel);
    return quantityProblem({
      prompt: t(
        `One end of a steel pipe $${qty(L, "m")}$ long is struck once, and a listener at the other end hears two sounds. Taking the speed of sound as $${qty(vAir, "m/s")}$ in air and $${qty(vSteel, "m/s")}$ in steel, how long after the first sound does the second arrive?`,
        `在一根长 $${qty(L, "m")}$ 的钢管一端敲击一下，在另一端的人听到两次声音。声音在空气中的速度取 $${qty(vAir, "m/s")}$，在钢铁中取 $${qty(vSteel, "m/s")}$。两次声音相隔多长时间？`,
      ),
      answer: dt,
      unit: "s",
      mistakes: [
        {
          value: tAir,
          why: t(
            "This is the time through the air alone; subtract the time through the steel.",
            "这只是声音在空气中传播的时间，还要减去在钢中传播的时间。",
          ),
        },
        {
          value: L.div(vSteel.sub(vAir)),
          why: t(
            "Find each travel time and subtract them; subtracting the speeds does not give the gap.",
            "要分别求两个传播时间再相减；把速度相减得不到时间差。",
          ),
        },
        {
          value: tAir.add(tSteel),
          why: t("The gap is the difference of the two times, not their sum.", "时间间隔是两个时间之差，而不是之和。"),
        },
      ],
      solution: withCheck(
        t(
          `Through the air the sound takes $\\frac{${show(L)}}{${show(vAir)}} ${approx(tAir)} ${qty(tAir, "s")}$; through the steel $\\frac{${show(L)}}{${show(vSteel)}} ${approx(tSteel)} ${qty(tSteel, "s")}$, so the steel sound comes first. The gap is

$$\\Delta t ${approx(dt)} ${show(tAir)} - ${show(tSteel)} ${approx(dt)} ${qty(dt, "s")}.$$`,
          `声音在空气中用时 $\\frac{${show(L)}}{${show(vAir)}} ${approx(tAir)} ${qty(tAir, "s")}$，在钢中用时 $\\frac{${show(L)}}{${show(vSteel)}} ${approx(tSteel)} ${qty(tSteel, "s")}$，所以先听到钢管传来的声音。时间间隔为

$$\\Delta t ${approx(dt)} ${show(tAir)} - ${show(tSteel)} ${approx(dt)} ${qty(dt, "s")}.$$`,
        ),
        t(
          "The gap is a little less than the time through air, since steel carries the sound almost at once by comparison. ✓",
          "时间间隔略小于空气中的传播时间，因为相比之下钢管几乎立刻就把声音传到了。✓",
        ),
      ),
    });
  },
};

/** soundTravel teaches that sound needs a medium and how fast it travels in air, water and steel. */
export const soundTravel: TopicDef = {
  id: "how-sound-travels",
  title: t("How Sound Travels", "声音的传播"),
  summary: t(
    "Decide whether sound can travel through a material or a vacuum, and use the speed of sound in air, water and steel.",
    "判断声音能否在某种物质或真空中传播，用空气、水和钢铁中的声速进行计算。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["how-sound-is-produced", "average-speed"],
  encompasses: [],
  intro: t(
    `A sound made in one place is heard in another, so something must carry it. That something is the **medium**: air, water, the ground, a wall. Where there is no medium, as in the near-vacuum of space, no sound gets through.

Sound does not arrive instantly. In air it covers about $340\\ \\mathrm{m}$ each second, which is why thunder follows lightning and why a starter's gun is heard a little late at the far end of a track. In water it is faster, and in steel faster still.

In this lesson we decide when sound can travel, and calculate distances and times with the speed of sound.`,
    `在一处发出的声音能在另一处听到，一定有什么东西把它传了过去，那就是**介质**：空气、水、大地、墙壁。没有介质的地方，比如近乎真空的太空，声音就传不过去。

声音也不是一发出就到达。在空气中它每秒大约传播 $340\\ \\mathrm{m}$，所以先看到闪电后听到雷声，跑道终点的计时员听到发令枪声也要晚一点。声音在水中传得更快，在钢铁中更快。

这节课判断声音能否传播，并用声速计算路程和时间。`,
  ),
  knowledgePoints: [needsMedium, travelTime, twoKnocks],
};

// Echoes

const echoDistance: KnowledgePointDef = {
  id: "distance-from-an-echo",
  title: t("Distance from an echo", "利用回声测距离"),
  explanation: t(
    `Sound that meets a large obstacle such as a cliff or a wall is reflected back: an **echo**. The echo goes to the obstacle **and back**, so in the time $t$ between the shout and its echo, the sound travels twice the distance $d$ to the obstacle:

$$2d = vt, \\qquad d = \\frac{vt}{2}.$$

An echo heard $2\\ \\mathrm{s}$ after a shout comes from a cliff $\\frac{340 \\times 2}{2} = 340\\ \\mathrm{m}$ away.

> **Watch out.** Halve the distance the sound travels: it is a round trip. The ear can tell an echo from the original sound only if it arrives at least $0.1\\ \\mathrm{s}$ later, so the obstacle must be at least $17\\ \\mathrm{m}$ away; nearer, the echo just makes the sound seem louder.`,
    `声音遇到悬崖、墙壁等较大的障碍物会被反射回来，这就是**回声**。回声要到障碍物**再返回**，所以从喊声到听到回声的时间 $t$ 内，声音传播的路程是到障碍物距离 $d$ 的两倍：

$$2d = vt, \\qquad d = \\frac{vt}{2}.$$

喊话后 $2\\ \\mathrm{s}$ 听到回声，悬崖离人 $\\frac{340 \\times 2}{2} = 340\\ \\mathrm{m}$。

> **注意。** 声音走的是往返路程，要除以 2。回声比原声晚到 $0.1\\ \\mathrm{s}$ 以上，人耳才能把它们区分开，所以障碍物至少要在 $17\\ \\mathrm{m}$ 外；距离更近时，回声与原声混在一起，使原声听起来更响亮。`,
  ),
  generate(rng) {
    const askTime = rng.cycle([false, true, false, false, true]);
    const where = rng.cycle([
      t("a cliff", "悬崖"),
      t("the wall of a tall building", "高楼的墙壁"),
      t("a mountain across a valley", "山谷对面的山"),
      t("the far wall of a large empty hall", "空旷大厅另一端的墙壁"),
    ]);
    if (askTime) {
      const d = Q.of(rng.cycle([34, 85, 170, 255, 340, 510, 680, 102]));
      const tt = Q.of(2).mul(d).div(vAir);
      return quantityProblem({
        prompt: t(
          `A student stands $${qty(d, "m")}$ from ${where.en} and claps once. Taking the speed of sound as $${qty(vAir, "m/s")}$, how long after the clap is the echo heard?`,
          `某同学站在离${where["zh-CN"]} $${qty(d, "m")}$ 处拍一下手。声速取 $${qty(vAir, "m/s")}$，拍手后多长时间听到回声？`,
        ),
        answer: tt,
        unit: "s",
        mistakes: [
          { value: d.div(vAir), why: t("The echo goes there and back: the sound travels $2d$.", "回声要往返：声音传播的路程是 $2d$。") },
          { value: vAir.div(d), why: t("Time is distance divided by speed.", "时间等于路程除以速度。") },
        ],
        solution: withCheck(
          t(
            `The clap travels to ${where.en} and back, $2 \\times ${show(d)} = ${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$:

$$t = \\frac{2d}{v} = \\frac{${show(d.mul(Q.of(2)))}}{${show(vAir)}} ${approx(tt)} ${qty(tt, "s")}.$$`,
            `拍手声传到${where["zh-CN"]}再返回，路程为 $2 \\times ${show(d)} = ${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$：

$$t = \\frac{2d}{v} = \\frac{${show(d.mul(Q.of(2)))}}{${show(vAir)}} ${approx(tt)} ${qty(tt, "s")}.$$`,
          ),
          t(
            `$\\frac{${show(vAir)} \\times ${show(tt)}}{2} ${approx(d)} ${show(d)}\\ \\mathrm{m}$, the distance to ${where.en}. ✓`,
            `$\\frac{${show(vAir)} \\times ${show(tt)}}{2} ${approx(d)} ${show(d)}\\ \\mathrm{m}$，正是到${where["zh-CN"]}的距离。✓`,
          ),
        ),
      });
    }
    const tt = Q.parse(rng.cycle(["2", "3", "4", "1.5", "5", "0.6", "2.5", "1.2"]));
    const d = vAir.mul(tt).div(Q.of(2));
    return quantityProblem({
      prompt: t(
        `A hiker shouts towards ${where.en} and hears the echo $${qty(tt, "s")}$ later. Taking the speed of sound as $${qty(vAir, "m/s")}$, how far away is ${where.en}?`,
        `一位登山者朝${where["zh-CN"]}大喊一声，$${qty(tt, "s")}$ 后听到回声。声速取 $${qty(vAir, "m/s")}$，${where["zh-CN"]}离他多远？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        { value: vAir.mul(tt), why: t("This is the round trip; the obstacle is half as far.", "这是往返的路程，障碍物的距离是它的一半。") },
        { value: vAir.div(tt), why: t("Distance is speed times time.", "路程等于速度乘以时间。") },
      ],
      solution: withCheck(
        t(
          `In $${qty(tt, "s")}$ the sound goes to ${where.en} and back, $${show(vAir)} \\times ${show(tt)} = ${show(vAir.mul(tt))}\\ \\mathrm{m}$. The distance is half of that:

$$d = \\frac{vt}{2} = \\frac{${show(vAir)} \\times ${show(tt)}}{2} = ${qty(d, "m")}.$$`,
          `在 $${qty(tt, "s")}$ 内，声音到${where["zh-CN"]}再返回，共传播 $${show(vAir)} \\times ${show(tt)} = ${show(vAir.mul(tt))}\\ \\mathrm{m}$。距离是它的一半：

$$d = \\frac{vt}{2} = \\frac{${show(vAir)} \\times ${show(tt)}}{2} = ${qty(d, "m")}.$$`,
        ),
        t(
          `There and back, $2 \\times ${show(d)} = ${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$, takes $${show(d.mul(Q.of(2)).div(vAir))}\\ \\mathrm{s}$. ✓`,
          `往返 $2 \\times ${show(d)} = ${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$，用时 $${show(d.mul(Q.of(2)).div(vAir))}\\ \\mathrm{s}$。✓`,
        ),
      ),
    });
  },
};

const hearingEcho: KnowledgePointDef = {
  id: "hearing-an-echo-apart",
  title: t("When an echo can be heard apart", "什么时候能听到回声"),
  explanation: t(
    `The ear can hear an echo as a separate sound only if it arrives at least $0.1\\ \\mathrm{s}$ after the original. In $0.1\\ \\mathrm{s}$ sound in air travels $34\\ \\mathrm{m}$, there and back, so the obstacle must be at least $17\\ \\mathrm{m}$ away. In a small room the echo comes back sooner, mixes with the original sound and makes it seem louder; that is why speech sounds fuller indoors than in an open field.

> **Watch out.** The $17\\ \\mathrm{m}$ is the distance to the obstacle, half of the $34\\ \\mathrm{m}$ round trip.`,
    `只有当回声比原声晚到 $0.1\\ \\mathrm{s}$ 以上时，人耳才能把它与原声区分开。$0.1\\ \\mathrm{s}$ 内声音在空气中往返共传播 $34\\ \\mathrm{m}$，所以障碍物至少要在 $17\\ \\mathrm{m}$ 外。在小房间里，回声很快返回，与原声混在一起，使原声听起来更响亮；所以在屋里说话比在空旷的田野里听起来更响。

> **注意。** $17\\ \\mathrm{m}$ 是到障碍物的距离，是往返路程 $34\\ \\mathrm{m}$ 的一半。`,
  ),
  generate(rng) {
    const d = Q.of(rng.cycle([5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 3]));
    const tt = Q.of(2).mul(d).div(vAir);
    const apart = d.cmp(Q.of(17)) >= 0;
    const yes = t("Yes: the echo arrives at least 0.1 s after the clap", "能：回声比拍手声晚到 0.1 s 以上");
    const no = t("No: the echo arrives within 0.1 s and mixes with the clap", "不能：回声在 0.1 s 内返回，与拍手声混在一起");
    const never = t("No: walls do not reflect sound", "不能：墙壁不会反射声音");
    return choiceProblem(rng, {
      prompt: t(
        `A student claps once, standing $${qty(d, "m")}$ from a large flat wall. Taking the speed of sound as $${qty(vAir, "m/s")}$, can the student hear the echo as a separate sound?`,
        `某同学站在离一堵高大平整的墙 $${qty(d, "m")}$ 处拍一下手。声速取 $${qty(vAir, "m/s")}$，他能把回声与原声区分开吗？`,
      ),
      correct: apart ? yes : no,
      wrong: [
        apart
          ? { text: no, why: t("Work out the time there and back and compare it with 0.1 s.", "算出往返时间，再与 0.1 s 比较。") }
          : { text: yes, why: t("Work out the time there and back and compare it with 0.1 s.", "算出往返时间，再与 0.1 s 比较。") },
        {
          text: never,
          why: t("A large hard wall reflects sound well; that is how echoes form.", "高大坚硬的墙能很好地反射声音，回声就是这样形成的。"),
        },
      ],
      order: [yes, no, never],
      solution: withCheck(
        t(
          `The echo travels to the wall and back, $${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$, taking $t = \\frac{${show(d.mul(Q.of(2)))}}{${show(vAir)}} ${approx(tt)} ${qty(tt, "s")}$. That is ${apart ? "at least" : "less than"} $0.1\\ \\mathrm{s}$, so **${apart ? "yes" : "no"}**.`,
          `回声往返路程为 $${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$，用时 $t = \\frac{${show(d.mul(Q.of(2)))}}{${show(vAir)}} ${approx(tt)} ${qty(tt, "s")}$，${apart ? "不少于" : "少于"} $0.1\\ \\mathrm{s}$，所以**${apart ? "能" : "不能"}**。`,
        ),
        t(
          `The wall is ${apart ? "at least" : "nearer than"} $17\\ \\mathrm{m}$ away, which agrees. ✓`,
          `墙${apart ? "至少在" : "在"} $17\\ \\mathrm{m}$ ${apart ? "外" : "以内"}，结论一致。✓`,
        ),
      ),
    });
  },
};

const carHorn: KnowledgePointDef = {
  id: "echo-from-a-moving-car",
  title: t("An echo heard from a moving car", "行驶的汽车鸣笛听到回声"),
  explanation: t(
    `A car driving towards a cliff sounds its horn and the driver hears the echo $t$ seconds later. During that time the sound goes to the cliff and back, $v_{\\text{sound}}t$, while the car moves $v_{\\text{car}}t$ towards the cliff. Together they cover **twice** the distance $d$ from the cliff at the moment the horn sounded:

$$v_{\\text{sound}}t + v_{\\text{car}}t = 2d, \\qquad d = \\frac{(v_{\\text{sound}} + v_{\\text{car}})t}{2}.$$

> **Watch out.** Draw the paths: the sound's path and the car's path add up to twice the starting distance. The car is nearer the cliff when it hears the echo, by $v_{\\text{car}}t$.`,
    `汽车向着悬崖行驶时鸣笛，司机在 $t$ 秒后听到回声。这段时间内，声音到悬崖再返回，路程为 $v_{\\text{声}}t$；汽车向悬崖前进了 $v_{\\text{车}}t$。两段路程之和等于鸣笛时汽车到悬崖距离 $d$ 的**两倍**：

$$v_{\\text{声}}t + v_{\\text{车}}t = 2d, \\qquad d = \\frac{(v_{\\text{声}} + v_{\\text{车}})t}{2}.$$

> **注意。** 画出路线图：声音的路程与汽车的路程之和是起始距离的两倍。听到回声时，汽车离悬崖近了 $v_{\\text{车}}t$。`,
  ),
  generate(rng) {
    const vc = Q.of(rng.cycle([10, 15, 20, 12, 25, 30]));
    const tt = Q.of(rng.cycle([2, 3, 4, 5, 6]));
    const d = vAir.add(vc).mul(tt).div(Q.of(2));
    const askNow = rng.cycle([false, false, true]);
    const now = d.sub(vc.mul(tt));
    const answer = askNow ? now : d;
    return quantityProblem({
      prompt: t(
        `A car drives straight towards a cliff at $${qty(vc, "m/s")}$ and sounds its horn. The driver hears the echo $${qty(tt, "s")}$ later. Taking the speed of sound as $${qty(vAir, "m/s")}$, how far was the car from the cliff ${askNow ? "when the driver heard the echo" : "when the horn sounded"}?`,
        `汽车以 $${qty(vc, "m/s")}$ 的速度向着悬崖匀速直线行驶，途中鸣笛，$${qty(tt, "s")}$ 后司机听到回声。声速取 $${qty(vAir, "m/s")}$，${askNow ? "听到回声时" : "鸣笛时"}汽车离悬崖多远？`,
      ),
      answer,
      unit: "m",
      mistakes: [
        {
          value: vAir.mul(tt).div(Q.of(2)),
          why: t(
            "The car also moves towards the cliff: add its distance to the sound's before halving.",
            "汽车也在向悬崖前进：要把它的路程加到声音的路程上再除以 2。",
          ),
        },
        {
          value: vAir.add(vc).mul(tt),
          why: t("The two paths together are twice the distance: halve their sum.", "两段路程之和是距离的两倍：要除以 2。"),
        },
        {
          value: askNow ? d : now,
          why: askNow
            ? t("This is the distance when the horn sounded; the car has since moved closer.", "这是鸣笛时的距离，此后汽车又靠近了。")
            : t(
                "This is the distance when the echo was heard; the question asks about the moment of the horn.",
                "这是听到回声时的距离，题目问的是鸣笛时。",
              ),
        },
      ],
      solution: withCheck(
        t(
          `In $${qty(tt, "s")}$ the sound travels $${show(vAir)} \\times ${show(tt)} = ${show(vAir.mul(tt))}\\ \\mathrm{m}$ and the car $${show(vc)} \\times ${show(tt)} = ${show(vc.mul(tt))}\\ \\mathrm{m}$. Together they make twice the distance at the moment of the horn:

$$d = \\frac{${show(vAir.mul(tt))} + ${show(vc.mul(tt))}}{2} = ${qty(d, "m")}.$$${
            askNow
              ? `

When the echo is heard the car has moved $${show(vc.mul(tt))}\\ \\mathrm{m}$ closer: $${show(d)} - ${show(vc.mul(tt))} = ${qty(now, "m")}$.`
              : ""
          }`,
          `在 $${qty(tt, "s")}$ 内，声音传播 $${show(vAir)} \\times ${show(tt)} = ${show(vAir.mul(tt))}\\ \\mathrm{m}$，汽车行驶 $${show(vc)} \\times ${show(tt)} = ${show(vc.mul(tt))}\\ \\mathrm{m}$。两者之和是鸣笛时距离的两倍：

$$d = \\frac{${show(vAir.mul(tt))} + ${show(vc.mul(tt))}}{2} = ${qty(d, "m")}.$$${
            askNow
              ? `

听到回声时汽车又前进了 $${show(vc.mul(tt))}\\ \\mathrm{m}$：$${show(d)} - ${show(vc.mul(tt))} = ${qty(now, "m")}$。`
              : ""
          }`,
        ),
        t(
          `The sound goes $${show(d)}\\ \\mathrm{m}$ out and $${show(now)}\\ \\mathrm{m}$ back, $${show(d.add(now))}\\ \\mathrm{m}$ in all, which is $${show(vAir)} \\times ${show(tt)}$. ✓`,
          `声音去程 $${show(d)}\\ \\mathrm{m}$，回程 $${show(now)}\\ \\mathrm{m}$，共 $${show(d.add(now))}\\ \\mathrm{m}$，正是 $${show(vAir)} \\times ${show(tt)}$。✓`,
        ),
      ),
    });
  },
};

/** echoes teaches the echo as reflected sound and distances found from it. */
export const echoes: TopicDef = {
  id: "echoes",
  title: t("Echoes", "回声"),
  summary: t(
    "Find distances and times from echoes, decide when an echo can be heard apart, and solve the echo heard from a moving car.",
    "利用回声求距离和时间，判断能否听到回声，解决行驶的汽车鸣笛听到回声的问题。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["how-sound-travels"],
  encompasses: [{ topic: "how-sound-travels", weight: 0.3 }],
  intro: t(
    `Shout across a valley and a moment later the valley shouts back: an **echo**, sound reflected by the far side. Because the echo has gone there and back, its delay tells us how far away the reflecting surface is.

This simple idea measures distances we cannot pace out: the width of a valley, the depth of the sea, the distance of a wall in the dark.

In this lesson we find distances and times from echoes, decide when an echo can be heard at all, and handle a car that moves while its echo is on its way.`,
    `在山谷里大喊一声，过一会儿对面的山"回答"了你，这就是**回声**，是被对面山坡反射回来的声音。回声往返了一趟，所以从它迟到的时间可以算出反射面有多远。

这个简单的想法可以测量我们无法步测的距离：山谷的宽度、海的深度、黑暗中墙壁的远近。

这节课利用回声求距离和时间，判断能否听到回声，并处理回声传播时汽车也在运动的问题。`,
  ),
  knowledgePoints: [echoDistance, hearingEcho, carHorn],
};

// Pitch and frequency

const flappers = [
  { en: "A mosquito's wings", zh: "蚊子的翅膀", n: [1200, 1500, 1800, 2400], s: [2, 3, 4] },
  { en: "A bee's wings", zh: "蜜蜂的翅膀", n: [600, 900, 1200, 1320], s: [2, 3, 4] },
  { en: "A butterfly's wings", zh: "蝴蝶的翅膀", n: [12, 15, 18, 24], s: [2, 3, 4] },
  { en: "A tuning fork's prongs", zh: "音叉的叉股", n: [512, 768, 1024, 880], s: [2, 4] },
  { en: "A guitar string", zh: "吉他弦", n: [330, 440, 660, 880], s: [2, 4] },
] as const;

const frequencyKp: KnowledgePointDef = {
  id: "frequency-of-a-vibration",
  title: t("Frequency", "频率"),
  explanation: t(
    `The number of vibrations a body makes each second is its **frequency** $f$, measured in **hertz** ($\\mathrm{Hz}$): $1\\ \\mathrm{Hz}$ is one vibration per second. If $n$ vibrations take a time $t$,

$$f = \\frac{n}{t}.$$

The frequency of a sound sets its **pitch**: the higher the frequency, the higher the pitch. A mosquito's wings beat hundreds of times a second and whine at a high pitch; a bee's beat fewer times and hum lower.

> **Watch out.** Divide the number of vibrations by the time in **seconds**, not the other way round.`,
    `物体每秒振动的次数叫做**频率** $f$，单位是**赫兹**（$\\mathrm{Hz}$）：$1\\ \\mathrm{Hz}$ 表示每秒振动一次。如果振动 $n$ 次用时 $t$，

$$f = \\frac{n}{t}.$$

声音的频率决定**音调**：频率越高，音调越高。蚊子的翅膀每秒振动几百次，发出尖细的嗡嗡声；蜜蜂翅膀振动得慢一些，声音就低一些。

> **注意。** 用振动次数除以以**秒**为单位的时间，不要颠倒。`,
  ),
  generate(rng) {
    const fl = rng.cycle(flappers);
    const n = Q.of(rng.pick(fl.n));
    const s = Q.of(rng.pick(fl.s));
    const f = n.div(s);
    return quantityProblem({
      prompt: t(
        `${fl.en} vibrate $${show(n)}$ times in $${qty(s, "s")}$. What is the frequency?`,
        `${fl.zh}在 $${qty(s, "s")}$ 内振动了 $${show(n)}$ 次，频率是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        { value: n, why: t("Divide by the time: frequency is vibrations **per second**.", "要除以时间：频率是**每秒**振动的次数。") },
        {
          value: s.div(n),
          why: t(
            "This is the time for one vibration; frequency is vibrations divided by time.",
            "这是振动一次的时间；频率是次数除以时间。",
          ),
        },
        { value: n.mul(s), why: t("Divide the vibrations by the time, do not multiply.", "要用次数除以时间，而不是相乘。") },
      ],
      solution: withCheck(
        t(
          `Frequency is the number of vibrations each second:

$$f = \\frac{n}{t} = \\frac{${show(n)}}{${show(s)}} ${approx(f)} ${qty(f, "Hz")}.$$`,
          `频率是每秒振动的次数：

$$f = \\frac{n}{t} = \\frac{${show(n)}}{${show(s)}} ${approx(f)} ${qty(f, "Hz")}.$$`,
        ),
        t(
          `At $${show(f)}$ vibrations each second, $${show(s)}\\ \\mathrm{s}$ give $${show(f.mul(s))}$ vibrations. ✓`,
          `每秒振动 $${show(f)}$ 次，$${show(s)}\\ \\mathrm{s}$ 内共振动 $${show(f.mul(s))}$ 次。✓`,
        ),
      ),
    });
  },
};

const pitchCats = {
  higher: {
    name: t("higher", "变高"),
    not: t("Ask whether the vibrating part now vibrates faster or slower.", "想一想：振动的部分现在振动得更快还是更慢？"),
  },
  lower: {
    name: t("lower", "变低"),
    not: t("Ask whether the vibrating part now vibrates faster or slower.", "想一想：振动的部分现在振动得更快还是更慢？"),
  },
  same: {
    name: t("unchanged", "不变"),
    not: t("This change alters how fast the part vibrates, so the pitch changes.", "这一改变会影响振动的快慢，所以音调会变。"),
  },
} as const;

const pitchCases: readonly Case<keyof typeof pitchCats>[] = [
  {
    q: t("A guitarist tightens a string. How does its pitch change?", "吉他手把琴弦拧紧，音调如何变化？"),
    k: "higher",
    reason: t(
      "A tighter string vibrates faster, at a higher frequency: the pitch is **higher**.",
      "琴弦越紧，振动越快，频率越高：音调**变高**。",
    ),
  },
  {
    q: t(
      "A player presses a violin string against the fingerboard, so that a shorter part vibrates. How does its pitch change?",
      "演奏者用手指按住小提琴弦，使振动部分变短，音调如何变化？",
    ),
    k: "higher",
    reason: t("A shorter string vibrates faster: the pitch is **higher**.", "弦越短，振动越快：音调**变高**。"),
  },
  {
    q: t(
      "A ruler pressed on a desk is plucked, then pushed out so that a longer part sticks out over the edge and is plucked equally hard. How does the pitch change?",
      "把钢尺按在桌面上拨动，再让它伸出桌边的部分更长，用同样的力拨动，音调如何变化？",
    ),
    k: "lower",
    reason: t("A longer free part vibrates more slowly: the pitch is **lower**.", "伸出的部分越长，振动越慢：音调**变低**。"),
  },
  {
    q: t(
      "You tap a glass bottle, then pour more water into it and tap it again. How does the pitch change?",
      "敲击玻璃瓶，再往瓶里多倒些水后敲击，音调如何变化？",
    ),
    k: "lower",
    reason: t(
      "Tapping makes the bottle and water vibrate; with more water there is more to move, so it vibrates more slowly: the pitch is **lower**.",
      "敲击时振动的是瓶和水，水越多越难振动，振动越慢：音调**变低**。",
    ),
  },
  {
    q: t(
      "You blow across the mouth of a bottle, then pour in more water and blow again. How does the pitch change?",
      "对着瓶口吹气，再往瓶里多倒些水后吹，音调如何变化？",
    ),
    k: "higher",
    reason: t(
      "Blowing makes the air column above the water vibrate; more water leaves a shorter column, which vibrates faster: the pitch is **higher**.",
      "吹气时振动的是水面上方的空气柱，水越多空气柱越短，振动越快：音调**变高**。",
    ),
  },
  {
    q: t(
      "A guitarist plucks the same string harder, without changing its length or tightness. How does its pitch change?",
      "吉他手用更大的力拨同一根弦，弦的长短和松紧都不变，音调如何变化？",
    ),
    k: "same",
    reason: t(
      "Plucking harder makes the vibration larger, so the sound is louder, but not faster: the pitch is **unchanged**.",
      "用力拨弦使振幅变大，声音更响，但振动的快慢不变：音调**不变**。",
    ),
  },
  {
    q: t(
      "Of two guitar strings of the same length and tightness, a thicker one is plucked instead of a thinner one. How does the pitch change?",
      "长短和松紧相同的两根吉他弦，改拨较粗的那根，音调如何变化？",
    ),
    k: "lower",
    reason: t("A thicker string vibrates more slowly: the pitch is **lower**.", "弦越粗，振动越慢：音调**变低**。"),
  },
  {
    q: t("A guitarist loosens a string. How does its pitch change?", "吉他手把琴弦拧松，音调如何变化？"),
    k: "lower",
    reason: t("A looser string vibrates more slowly: the pitch is **lower**.", "琴弦越松，振动越慢：音调**变低**。"),
  },
  {
    q: t(
      "A singer moves farther from the audience but sings the same note. How does the pitch they hear change?",
      "歌手离听众远了一些，唱的还是同一个音，听众听到的音调如何变化？",
    ),
    k: "same",
    reason: t(
      "Distance makes the sound quieter but does not change the frequency: the pitch is **unchanged**.",
      "距离使声音变小，但不改变频率：音调**不变**。",
    ),
  },
  {
    q: t(
      "A trombone player pulls the slide in, making the air column inside shorter. How does the pitch change?",
      "长号手把滑管推进去，使管内空气柱变短，音调如何变化？",
    ),
    k: "higher",
    reason: t("A shorter air column vibrates faster: the pitch is **higher**.", "空气柱越短，振动越快：音调**变高**。"),
  },
  {
    q: t("A drummer tightens the skin of a drum. How does its pitch change?", "鼓手把鼓皮绷得更紧，音调如何变化？"),
    k: "higher",
    reason: t("A tighter drumhead vibrates faster: the pitch is **higher**.", "鼓皮越紧，振动越快：音调**变高**。"),
  },
  {
    q: t(
      "A loudspeaker playing a steady note is turned up louder. How does the pitch change?",
      "扬声器播放一个稳定的音，把音量调大，音调如何变化？",
    ),
    k: "same",
    reason: t(
      "Turning up the volume makes the cone vibrate with a larger amplitude, not faster: the pitch is **unchanged**.",
      "调大音量使纸盆振幅变大，并没有振动得更快：音调**不变**。",
    ),
  },
];

const whatSetsPitch: KnowledgePointDef = {
  id: "what-sets-the-pitch",
  title: t("What sets the pitch", "影响音调的因素"),
  explanation: t(
    `Pitch depends on how fast the source vibrates. For a string, the pitch is higher when it is **shorter**, **thinner** or **tighter**. For a column of air, as in a flute or a bottle you blow across, a **shorter** column gives a higher pitch. A body that is heavier to move, such as a bottle holding more water when tapped, vibrates more slowly and sounds lower.

> **Watch out.** Find what is vibrating first. Tapping a bottle vibrates the glass and the water; blowing across it vibrates the air above the water, so adding water makes one lower and the other higher. Striking harder changes the loudness, not the pitch.`,
    `音调由声源振动的快慢决定。对于弦，弦越**短**、越**细**、越**紧**，音调越高。对于空气柱，比如笛子或对着瓶口吹气，空气柱越**短**，音调越高。越难振动的物体，比如装了更多水的瓶子被敲击时，振动越慢，音调越低。

> **注意。** 先弄清楚是什么在振动。敲瓶子时振动的是瓶和水，对着瓶口吹气时振动的是水面上方的空气柱，所以加水后，前者音调变低，后者音调变高。用力敲击改变的是响度，而不是音调。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      pitchCats,
      pitchCases,
      t(
        "Faster vibration means higher frequency and higher pitch; a change that does not alter the speed of vibration leaves the pitch alone.",
        "振动越快，频率越高，音调越高；不影响振动快慢的改变，音调不变。",
      ),
    ),
};

const comparePitch: KnowledgePointDef = {
  id: "comparing-pitches",
  title: t("Comparing pitches", "比较音调的高低"),
  explanation: t(
    `To compare the pitches of two sounds, compare their frequencies: work out the number of vibrations each makes **per second**, then the one with the larger frequency has the higher pitch. Counting vibrations over different times is not enough.

> **Watch out.** More vibrations do not mean a higher pitch if they take longer: compare $\\frac{n}{t}$, not $n$.`,
    `比较两个声音的音调，就要比较它们的频率：分别算出**每秒**振动的次数，频率大的音调高。只比较不同时间内的振动次数是不够的。

> **注意。** 振动次数多，如果用的时间也长，音调不一定高：要比较 $\\frac{n}{t}$，而不是 $n$。`,
  ),
  generate(rng) {
    const pairs = [
      [300, 2, 500, 4],
      [600, 3, 700, 5],
      [440, 1, 900, 3],
      [250, 1, 600, 2],
      [800, 4, 450, 2],
      [1200, 6, 500, 2],
      [150, 3, 100, 1],
      [360, 2, 540, 3],
      [960, 3, 1000, 4],
      [100, 2, 210, 3],
      [520, 4, 260, 2],
    ] as const;
    const [n1, t1, n2, t2] = rng.cycle(pairs);
    const f1 = Q.of(n1, t1);
    const f2 = Q.of(n2, t2);
    const cmp = f1.cmp(f2);
    const a = t("A", "A");
    const b = t("B", "B");
    const same = t("they are the same", "一样高");
    const correct = cmp > 0 ? a : cmp < 0 ? b : same;
    const byCount = n1 > n2 ? a : b;
    return choiceProblem(rng, {
      prompt: t(
        `Source A vibrates $${n1}$ times in $${t1}\\ \\mathrm{s}$; source B vibrates $${n2}$ times in $${t2}\\ \\mathrm{s}$. Which sound has the higher pitch?`,
        `声源 A 在 $${t1}\\ \\mathrm{s}$ 内振动 $${n1}$ 次，声源 B 在 $${t2}\\ \\mathrm{s}$ 内振动 $${n2}$ 次。哪个声音的音调高？`,
      ),
      correct,
      wrong: [a, b, same]
        .filter((x) => x !== correct)
        .map((x) => ({
          text: x,
          why:
            x === byCount && x !== correct
              ? t("Compare vibrations per second, not the total counts.", "要比较每秒振动的次数，而不是总次数。")
              : t("Work out both frequencies and compare them.", "分别算出两个频率再比较。"),
        })),
      order: [a, b, same],
      solution: withCheck(
        t(
          `Compare the frequencies: $f_A = \\frac{${n1}}{${t1}} ${approx(f1)} ${qty(f1, "Hz")}$ and $f_B = \\frac{${n2}}{${t2}} ${approx(f2)} ${qty(f2, "Hz")}$. The higher frequency has the higher pitch, so the answer is **${correct.en}**.`,
          `比较频率：$f_A = \\frac{${n1}}{${t1}} ${approx(f1)} ${qty(f1, "Hz")}$，$f_B = \\frac{${n2}}{${t2}} ${approx(f2)} ${qty(f2, "Hz")}$。频率高的音调高，所以答案是**${correct["zh-CN"]}**。`,
        ),
        t("Both were turned into vibrations per second before comparing. ✓", "比较之前，两者都化成了每秒振动的次数。✓"),
      ),
    });
  },
};

/** pitchAndFrequency teaches frequency in hertz and how it sets the pitch. */
export const pitchAndFrequency: TopicDef = {
  id: "pitch-and-frequency",
  title: t("Pitch and Frequency", "音调与频率"),
  summary: t(
    "Find the frequency of a vibration, say how the length, thickness and tightness of a string or the length of an air column change the pitch, and compare pitches.",
    "求振动的频率，说出弦的长短、粗细、松紧和空气柱的长短如何影响音调，并比较音调的高低。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["how-sound-is-produced"],
  encompasses: [],
  intro: t(
    `A whistle sounds high and a drum sounds low. What makes the difference is how fast the source vibrates: the number of vibrations each second, the **frequency**, measured in hertz. High frequency means high **pitch**.

Musicians change pitch all the time: they tighten strings, press them shorter, or change the length of the air column in a pipe.

In this lesson we calculate frequencies, see what makes the pitch of a string or an air column rise or fall, and compare pitches.`,
    `哨子的声音尖细，鼓的声音低沉。区别在于声源振动的快慢：每秒振动的次数，也就是**频率**，单位是赫兹。频率高，**音调**就高。

演奏者时时都在改变音调：拧紧琴弦，按短琴弦，改变管内空气柱的长短。

这节课计算频率，了解弦和空气柱的音调怎样升高或降低，并比较音调的高低。`,
  ),
  knowledgePoints: [frequencyKp, whatSetsPitch, comparePitch],
};

// Loudness and amplitude

const louderCats = {
  louder: {
    name: t("louder", "变大"),
    not: t(
      "Ask whether the amplitude, or the share of the sound reaching the ear, grows or shrinks.",
      "想一想：振幅或传到耳朵的声音是变大还是变小？",
    ),
  },
  quieter: {
    name: t("quieter", "变小"),
    not: t(
      "Ask whether the amplitude, or the share of the sound reaching the ear, grows or shrinks.",
      "想一想：振幅或传到耳朵的声音是变大还是变小？",
    ),
  },
  same: {
    name: t("unchanged", "不变"),
    not: t(
      "This change alters the amplitude or how the sound spreads, so the loudness changes.",
      "这一改变会影响振幅或声音的分散程度，所以响度会变。",
    ),
  },
} as const;

const louderCases: readonly Case<keyof typeof louderCats>[] = [
  {
    q: t("A drum is struck harder. How does the loudness change?", "用更大的力敲鼓，响度如何变化？"),
    k: "louder",
    reason: t("A harder blow gives a larger amplitude: **louder**.", "用力越大，振幅越大：响度**变大**。"),
  },
  {
    q: t("You walk away from a playing radio. How does the loudness you hear change?", "你离开正在播放的收音机，听到的响度如何变化？"),
    k: "quieter",
    reason: t("The farther from the source, the more the sound has spread out: **quieter**.", "离声源越远，声音越分散：响度**变小**。"),
  },
  {
    q: t(
      "A cheerleader shouts through a cone-shaped megaphone instead of with bare hands. How does the loudness heard in front change?",
      "拉拉队员改用喇叭形的话筒喊话，前方听到的响度如何变化？",
    ),
    k: "louder",
    reason: t(
      "The cone keeps the sound from spreading out, sending more of it forward: **louder**.",
      "喇叭减少了声音的分散，使更多声音传向前方：响度**变大**。",
    ),
  },
  {
    q: t("A guitar string is plucked more gently. How does the loudness change?", "更轻地拨动吉他弦，响度如何变化？"),
    k: "quieter",
    reason: t("A gentler pluck gives a smaller amplitude: **quieter**.", "拨得越轻，振幅越小：响度**变小**。"),
  },
  {
    q: t(
      "A guitarist tightens a string a little and plucks it exactly as hard as before. How does its loudness change?",
      "吉他手把琴弦拧紧一些，用与原来同样大小的力拨动，响度如何变化？",
    ),
    k: "same",
    reason: t(
      "Tightening changes the pitch, not the amplitude of an equally hard pluck: loudness is **unchanged**.",
      "拧紧琴弦改变的是音调，用同样的力弹奏，振幅不变：响度**不变**。",
    ),
  },
  {
    q: t(
      "A doctor listens through a stethoscope instead of with an ear held near the chest. How does the loudness of the heartbeat change?",
      "医生改用听诊器听心跳，而不是把耳朵靠近胸口，听到的心跳响度如何变化？",
    ),
    k: "louder",
    reason: t("The tube keeps the sound from spreading out: **louder**.", "听诊器的管子减少了声音的分散：响度**变大**。"),
  },
  {
    q: t("A gong is struck less hard. How does the loudness change?", "敲锣的力变小了，响度如何变化？"),
    k: "quieter",
    reason: t("A smaller amplitude: **quieter**.", "振幅变小：响度**变小**。"),
  },
  {
    q: t("The volume of a loudspeaker is turned up. How does the loudness change?", "把扬声器的音量调大，响度如何变化？"),
    k: "louder",
    reason: t("The cone vibrates with a larger amplitude: **louder**.", "纸盆的振幅变大：响度**变大**。"),
  },
  {
    q: t(
      "A tuning fork is struck equally hard each time, but a higher-pitched fork is used. How does the loudness change?",
      "每次都用同样的力敲击，但换用一个音调更高的音叉，响度如何变化？",
    ),
    k: "same",
    reason: t(
      "Pitch depends on frequency, loudness on amplitude; an equal blow gives about the same loudness: **unchanged**.",
      "音调由频率决定，响度由振幅决定；敲击的力相同，响度基本**不变**。",
    ),
  },
  {
    q: t(
      "A teacher moves closer to the back row of the classroom while speaking equally loudly. How does the loudness heard there change?",
      "老师用同样大的声音讲话，并走近教室后排，后排听到的响度如何变化？",
    ),
    k: "louder",
    reason: t("The nearer the source, the less the sound has spread: **louder**.", "离声源越近，声音越集中：响度**变大**。"),
  },
  {
    q: t(
      "A bell rings inside a glass jar as some of the air is pumped out. How does the loudness change?",
      "玻璃罩内的电铃在响，抽出罩内部分空气，响度如何变化？",
    ),
    k: "quieter",
    reason: t("Less air carries less sound out of the jar: **quieter**.", "罩内空气变少，传出的声音变少：响度**变小**。"),
  },
  {
    q: t("A violinist bows a string harder. How does the loudness change?", "小提琴手更用力地拉弦，响度如何变化？"),
    k: "louder",
    reason: t("Harder bowing gives a larger amplitude: **louder**.", "用力越大，振幅越大：响度**变大**。"),
  },
];

const whatSetsLoudness: KnowledgePointDef = {
  id: "what-sets-the-loudness",
  title: t("What sets the loudness", "影响响度的因素"),
  explanation: t(
    `How loud a sound is, its **loudness**, depends on the **amplitude** of the vibration, how far the body moves to each side: the larger the amplitude, the louder the sound. Loudness also depends on the distance from the source, since sound spreads out as it travels, and on how much it spreads: a megaphone or a stethoscope keeps it together.

> **Watch out.** Striking harder makes a sound louder but leaves its pitch alone; loudness is amplitude, pitch is frequency.`,
    `声音的强弱叫做**响度**，它与振动的**振幅**有关，振幅是物体振动时偏离原来位置的最大距离：振幅越大，响度越大。响度还与距声源的远近有关，因为声音在传播中会分散；也与声音的分散程度有关：喇叭、听诊器能减少声音的分散。

> **注意。** 用力敲击使声音更响，但不改变音调：响度看振幅，音调看频率。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      louderCats,
      louderCases,
      t(
        "Larger amplitude, a nearer listener or less spreading make the sound louder; a change of pitch alone does not.",
        "振幅越大、离得越近、声音越集中，响度越大；只改变音调不影响响度。",
      ),
    ),
};

/** Wave pair is two traces on an oscilloscope, and the question asked about them. */
const wavePairs = [
  { a: [1, 3], b: [0.5, 3], ask: "louder" },
  { a: [0.6, 2], b: [0.6, 4], ask: "higher" },
  { a: [0.9, 5], b: [0.9, 2], ask: "higher" },
  { a: [0.4, 3], b: [0.9, 3], ask: "louder" },
  { a: [0.8, 3], b: [0.4, 6], ask: "higher" },
  { a: [0.8, 3], b: [0.4, 6], ask: "louder" },
  { a: [0.5, 4], b: [1, 2], ask: "louder" },
  { a: [0.5, 4], b: [1, 2], ask: "higher" },
  { a: [0.7, 3], b: [0.7, 3], ask: "higher" },
  { a: [0.3, 2], b: [0.9, 5], ask: "higher" },
  { a: [1, 4], b: [1, 4], ask: "louder" },
  { a: [0.9, 2], b: [0.5, 2], ask: "louder" },
] as const;

const readingWaves: KnowledgePointDef = {
  id: "reading-waveforms",
  title: t("Reading waveforms", "从波形图比较音调和响度"),
  explanation: t(
    `An oscilloscope draws a sound as a wave, with time running across the screen. Two things can be read from it:

- the **height** of the wave is the amplitude: a taller wave is a **louder** sound;
- the **number of waves** across the same width is the frequency: more waves packed in means a **higher** pitch.

> **Watch out.** Compare traces drawn on the same time scale. Height says nothing about pitch, and crowding says nothing about loudness.`,
    `示波器把声音画成波形，横向表示时间。从波形中可以读出两件事：

- 波形的**高低**表示振幅：波形越高，响度越**大**；
- 相同宽度内**波的个数**表示频率：波越密，音调越**高**。

> **注意。** 要在相同的时间刻度下比较。波形的高低与音调无关，疏密与响度无关。`,
  ),
  generate(rng) {
    const w = rng.cycle(wavePairs);
    const [a1, c1] = w.a;
    const [a2, c2] = w.b;
    const louder = w.ask === "louder";
    const x1 = louder ? a1 : c1;
    const x2 = louder ? a2 : c2;
    const A = t("A", "A");
    const B = t("B", "B");
    const same = t("they are the same", "一样");
    const correct = x1 > x2 ? A : x1 < x2 ? B : same;
    const prop = louder ? t("louder", "响度大") : t("higher in pitch", "音调高");
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The waveforms of two sounds, A and B, are shown on the same scale. Which sound is ${prop.en}?`,
          `图中是声音 A、B 在相同刻度下的波形。哪个声音${prop["zh-CN"]}？`,
        ),
        correct,
        wrong: [A, B, same]
          .filter((x) => x !== correct)
          .map((x) => ({
            text: x,
            why: louder
              ? t("Loudness is read from the height of the wave, its amplitude.", "响度看波形的高低，即振幅。")
              : t("Pitch is read from how many waves fit across the screen, the frequency.", "音调看相同宽度内波的个数，即频率。"),
          })),
        order: [A, B, same],
        solution: withCheck(
          louder
            ? t(
                `Loudness depends on amplitude, the height of the wave. ${a1 === a2 ? "The two waves are equally tall" : `Wave ${a1 > a2 ? "A" : "B"} is taller`}, so the answer is **${correct.en}**.`,
                `响度由振幅，即波形的高低决定。${a1 === a2 ? "两个波形一样高" : `波形 ${a1 > a2 ? "A" : "B"} 更高`}，所以答案是**${correct["zh-CN"]}**。`,
              )
            : t(
                `Pitch depends on frequency, the number of waves across the same time. A shows ${c1} waves and B shows ${c2}, so the answer is **${correct.en}**.`,
                `音调由频率，即相同时间内波的个数决定。A 有 ${c1} 个波，B 有 ${c2} 个波，所以答案是**${correct["zh-CN"]}**。`,
              ),
          louder
            ? t("The number of waves was not used: it would tell the pitch instead.", "没有用到波的个数：那是用来判断音调的。")
            : t("The heights were not used: they would tell the loudness instead.", "没有用到波形的高低：那是用来判断响度的。"),
        ),
      }),
      figure: {
        svg: waveforms([
          { label: "A", amplitude: a1, cycles: c1 },
          { label: "B", amplitude: a2, cycles: c2 },
        ]),
        alt: t(
          `Two waveforms: A with amplitude ${a1} and ${c1} waves across the screen, B with amplitude ${a2} and ${c2} waves.`,
          `两个波形：A 的振幅为 ${a1}，屏幕上有 ${c1} 个波；B 的振幅为 ${a2}，有 ${c2} 个波。`,
        ),
      },
    };
  },
};

const levels = [
  { what: t("leaves rustling in a gentle breeze", "微风中树叶的沙沙声"), db: 20 },
  { what: t("a quiet library", "安静的图书馆"), db: 40 },
  { what: t("normal conversation", "正常的交谈"), db: 60 },
  { what: t("busy street traffic", "繁忙街道的交通噪声"), db: 80 },
  { what: t("a pneumatic drill nearby", "附近的风镐"), db: 100 },
  { what: t("a jet engine close by", "近处的喷气式飞机发动机"), db: 130 },
  { what: t("a whisper", "耳语"), db: 30 },
  { what: t("a lawn mower", "割草机"), db: 90 },
  { what: t("a loud rock concert near the stage", "摇滚音乐会舞台附近"), db: 110 },
  { what: t("the faintest sound a person can hear", "人耳刚能听到的最微弱的声音"), db: 0 },
] as const;

const decibels: KnowledgePointDef = {
  id: "loudness-in-decibels",
  title: t("Loudness in decibels", "用分贝表示声音的强弱"),
  explanation: t(
    `The level of a sound is measured in **decibels** ($\\mathrm{dB}$). $0\\ \\mathrm{dB}$ is the faintest sound a person with good hearing can just hear. To protect hearing, sounds should not exceed $90\\ \\mathrm{dB}$; for work and study, not $70\\ \\mathrm{dB}$; for rest and sleep, not $50\\ \\mathrm{dB}$.

> **Watch out.** $0\\ \\mathrm{dB}$ does not mean there is no sound at all: it is the threshold of hearing.`,
    `声音的强弱用**分贝**（$\\mathrm{dB}$）来表示。$0\\ \\mathrm{dB}$ 是听力正常的人刚能听到的最微弱的声音。为了保护听力，声音不能超过 $90\\ \\mathrm{dB}$；为了保证工作和学习，不能超过 $70\\ \\mathrm{dB}$；为了保证休息和睡眠，不能超过 $50\\ \\mathrm{dB}$。

> **注意。** $0\\ \\mathrm{dB}$ 并不是没有声音，而是人耳刚能听到的声音。`,
  ),
  generate(rng) {
    const l = rng.cycle(levels);
    const options = [0, 20, 30, 40, 60, 80, 90, 100, 110, 130];
    const near = options.filter((x) => x !== l.db).sort((x, y) => Math.abs(x - l.db) - Math.abs(y - l.db) || x - y);
    const far = rng.shuffle(near.slice(3)).slice(0, 1);
    const picks = [near[0] ?? 0, near[2] ?? 0, ...far];
    const label = (x: number) => t(`about ${x} dB`, `约 ${x} dB`);
    const correct = label(l.db);
    const wrongs = picks.map((x) => ({
      text: label(x),
      why: t(
        x > l.db ? "That is louder than this sound is." : "That is quieter than this sound is.",
        x > l.db ? "这比该声音更响。" : "这比该声音更弱。",
      ),
    }));
    const all = [correct, ...wrongs.map((w) => w.text)].sort(
      (p, q) => Number.parseInt(p.en.slice(6), 10) - Number.parseInt(q.en.slice(6), 10),
    );
    return choiceProblem(rng, {
      prompt: t(`Which is the most likely sound level of ${l.what.en}?`, `${l.what["zh-CN"]}的强弱最可能是多少？`),
      correct,
      wrong: wrongs,
      order: all,
      solution: withCheck(
        t(
          `Place it against known levels: a whisper is about $30\\ \\mathrm{dB}$, conversation about $60\\ \\mathrm{dB}$, and above $90\\ \\mathrm{dB}$ hearing can be damaged. ${l.what.en[0]?.toUpperCase()}${l.what.en.slice(1)} is **about ${l.db} dB**.`,
          `与熟悉的声音比较：耳语约 $30\\ \\mathrm{dB}$，正常交谈约 $60\\ \\mathrm{dB}$，超过 $90\\ \\mathrm{dB}$ 会损害听力。${l.what["zh-CN"]}**约 ${l.db} dB**。`,
        ),
        t(
          l.db > 90
            ? "It is above 90 dB, loud enough to harm hearing, as expected."
            : l.db <= 50
              ? "It is within the 50 dB fit for rest, as expected of a quiet sound."
              : "It lies between the levels for rest and for hearing damage, as expected.",
          l.db > 90
            ? "超过 90 dB，足以损害听力，符合实际。"
            : l.db <= 50
              ? "不超过适宜休息的 50 dB，符合安静的声音。"
              : "介于适宜休息和损害听力的标准之间，符合实际。",
        ),
      ),
    });
  },
};

/** loudnessAndAmplitude teaches loudness, amplitude, waveforms and the decibel. */
export const loudnessAndAmplitude: TopicDef = {
  id: "loudness-and-amplitude",
  title: t("Loudness and Amplitude", "响度与振幅"),
  summary: t(
    "Say how amplitude, distance and spreading change loudness, read pitch and loudness from waveforms, and place sounds in decibels.",
    "说出振幅、距离和分散程度如何影响响度，从波形图读出音调和响度，并用分贝估计声音的强弱。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["pitch-and-frequency"],
  encompasses: [],
  intro: t(
    `A gentle tap and a hard blow on the same drum give the same note, but one is quiet and one is loud. The difference is the **amplitude**, how far the drumhead moves as it vibrates. Loudness also falls as we move away from the source and the sound spreads out.

An oscilloscope shows both properties at once: the height of the wave is the loudness, the crowding of the waves the pitch. Sound levels are measured in decibels, and levels above about $90\\ \\mathrm{dB}$ can damage hearing.

In this lesson we see what makes a sound louder or quieter, read waveforms, and estimate sound levels.`,
    `同一面鼓，轻轻一敲和用力一击，音调相同，但一个轻一个响。区别在于**振幅**，即鼓面振动的幅度。离声源越远，声音越分散，响度也越小。

示波器能同时显示这两种性质：波形的高低表示响度，疏密表示音调。声音的强弱用分贝表示，超过约 $90\\ \\mathrm{dB}$ 的声音会损害听力。

这节课了解什么使声音变响或变弱，读懂波形图，并估计声音的强弱。`,
  ),
  knowledgePoints: [whatSetsLoudness, readingWaves, decibels],
};

// Timbre

const traits = {
  pitch: {
    name: t("pitch", "音调"),
    not: t("Pitch is how high or low a sound is, set by its frequency.", "音调是声音的高低，由频率决定。"),
  },
  loudness: {
    name: t("loudness", "响度"),
    not: t("Loudness is how strong a sound is, set by its amplitude and the distance.", "响度是声音的强弱，由振幅和距离决定。"),
  },
  timbre: {
    name: t("timbre", "音色"),
    not: t(
      "Timbre is the quality that tells one source from another, set by the material and structure of the source.",
      "音色是区分不同声源的特色，由发声体的材料和结构决定。",
    ),
  },
} as const;

const traitCases: readonly Case<keyof typeof traits>[] = [
  {
    q: t(
      "You recognise a friend's voice on the phone before they say who they are. Which property of sound lets you?",
      "朋友打来电话，还没报名字你就听出是谁。你是根据声音的哪个特性？",
    ),
    k: "timbre",
    reason: t("Each voice has its own quality: **timbre**.", "每个人的声音都有自己的特色：**音色**。"),
  },
  {
    q: t("A soprano sings and a bass sings. Which property mainly differs?", "女高音和男低音歌唱，主要是声音的哪个特性不同？"),
    k: "pitch",
    reason: t('"High" and "low" voices differ in frequency: **pitch**.', '"高音""低音"是频率不同：**音调**。'),
  },
  {
    q: t('"Please speak more quietly in the library." Which property should change?', '"在图书馆里请小声说话。"要改变的是声音的哪个特性？'),
    k: "loudness",
    reason: t("Quietly means with less strength: **loudness**.", "小声是指声音的强弱：**响度**。"),
  },
  {
    q: t(
      "You can tell a piano from a violin playing the same note equally loudly. Which property tells them apart?",
      "钢琴和小提琴以同样的响度演奏同一个音，你仍能分辨出来。依据的是声音的哪个特性？",
    ),
    k: "timbre",
    reason: t("Same pitch, same loudness, different instruments: **timbre**.", "音调、响度都相同，乐器不同：**音色**。"),
  },
  {
    q: t(
      "A guitarist turns a peg to tune a string to the right note. Which property is being adjusted?",
      "吉他手转动琴轴调音，使琴弦发出准确的音。调节的是声音的哪个特性？",
    ),
    k: "pitch",
    reason: t("Tuning changes the tightness and so the frequency: **pitch**.", "调音改变弦的松紧，从而改变频率：**音调**。"),
  },
  {
    q: t('"Turn the volume up, I can\'t hear!" Which property is to change?', '"把音量调大点，我听不清！"要改变的是声音的哪个特性？'),
    k: "loudness",
    reason: t("Volume is the strength of the sound: **loudness**.", "音量是指声音的强弱：**响度**。"),
  },
  {
    q: t(
      "A voice-activated lock opens only for its owner's voice. Which property does it check?",
      "声纹锁只有听到主人的声音才能打开。它识别的是声音的哪个特性？",
    ),
    k: "timbre",
    reason: t("Each person's voice has its own quality: **timbre**.", "每个人声音的特色不同：**音色**。"),
  },
  {
    q: t('"His voice is so loud it shakes the roof": which property is described?', '"他的声音震耳欲聋"，描述的是声音的哪个特性？'),
    k: "loudness",
    reason: t("It describes how strong the sound is: **loudness**.", "描述的是声音很强：**响度**。"),
  },
  {
    q: t(
      "A boy's voice deepens as he grows up. Which property of his voice changes?",
      "男孩长大后变声，嗓音变得低沉。改变的是声音的哪个特性？",
    ),
    k: "pitch",
    reason: t("A deeper voice has a lower frequency: **pitch**.", "低沉的嗓音频率低：**音调**。"),
  },
  {
    q: t(
      "You can tell which bird is singing in the woods without seeing it. Which property do you use?",
      "在树林里不用看就能听出是哪种鸟在叫。依据的是声音的哪个特性？",
    ),
    k: "timbre",
    reason: t("Each kind of bird sounds different: **timbre**.", "不同的鸟叫声各有特色：**音色**。"),
  },
  {
    q: t(
      '"Low voices, please: the baby is asleep." In Chinese "低声" here means which property?',
      '"请低声说话，宝宝睡着了。"这里的"低"指的是声音的哪个特性？',
    ),
    k: "loudness",
    reason: t('Here "low" means quiet, not deep: **loudness**.', '这里的"低"是指声音小，而不是音调低：**响度**。'),
  },
  {
    q: t(
      'A singer is praised because the notes are "so high". Which property is meant?',
      '称赞歌手"这个音唱得真高"，指的是声音的哪个特性？',
    ),
    k: "pitch",
    reason: t("A high note has a high frequency: **pitch**.", "高音是频率高：**音调**。"),
  },
];

const threeTraits: KnowledgePointDef = {
  id: "pitch-loudness-or-timbre",
  title: t("Pitch, loudness or timbre", "音调、响度还是音色"),
  explanation: t(
    `A sound has three properties:

- **pitch**, how high or low it is, set by the frequency;
- **loudness**, how strong it is, set by the amplitude and the distance;
- **timbre**, its quality, set by the material and structure of the source, which lets us tell a piano from a violin or one voice from another even at the same pitch and loudness.

> **Watch out.** Everyday words mislead. "Speak low" usually means quietly (loudness), while "a high note" means pitch. "Loud" is never pitch.`,
    `声音有三个特性：

- **音调**：声音的高低，由频率决定；
- **响度**：声音的强弱，由振幅和距离决定；
- **音色**：声音的品质与特色，由发声体的材料和结构决定。即使音调和响度相同，我们也能凭音色分辨钢琴和小提琴，分辨不同人的声音。

> **注意。** 日常说法容易混淆："低声细语"的"低"通常指声音小（响度），"高音"指的是音调。"响亮"一定是响度。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      traits,
      traitCases,
      t(
        "Ask whether the sounds differ in how high, how strong, or in what kind of source made them.",
        "想一想：声音的区别在于高低、强弱，还是发声体本身的特色。",
      ),
    ),
};

/** WaveCase is a pair of traces that differ in one property only, the recording they come from, and the overtones that shape them. */
const waveCases = [
  { k: "timbre", a: [0.9, 3, []], b: [0.9, 3, [0.5, 0.3]], from: t("a tuning fork and a violin", "音叉和小提琴") },
  { k: "pitch", a: [0.8, 2, [0.4]], b: [0.8, 4, [0.4]], from: t("two keys of a piano", "钢琴的两个琴键") },
  { k: "loudness", a: [0.9, 3, [0.3, 0.2]], b: [0.45, 3, [0.3, 0.2]], from: t("a drum struck twice", "鼓被敲击两次") },
  { k: "timbre", a: [0.8, 4, [0.4]], b: [0.8, 4, [0, 0.5, 0, 0.3]], from: t("a flute and a trumpet", "长笛和小号") },
  { k: "pitch", a: [0.7, 5, []], b: [0.7, 3, []], from: t("two tuning forks", "两个音叉") },
  { k: "loudness", a: [0.4, 2, [0.6]], b: [0.9, 2, [0.6]], from: t("a singer holding one note", "歌手唱同一个音") },
  { k: "timbre", a: [0.7, 2, [0.3, 0.2, 0.1]], b: [0.7, 2, [0.2, 0.4]], from: t("two pupils singing the same note", "两位同学唱同一个音") },
  { k: "pitch", a: [0.9, 3, [0.45, 0.15]], b: [0.9, 6, [0.45, 0.15]], from: t("two strings of a guitar", "吉他的两根弦") },
  {
    k: "loudness",
    a: [0.8, 4, []],
    b: [0.5, 4, []],
    from: t("a loudspeaker before and after the volume is changed", "扬声器调节音量前后"),
  },
  { k: "timbre", a: [0.85, 3, [0, 0.33, 0, 0.2]], b: [0.85, 3, [0.5, 0, 0.25]], from: t("a clarinet and a guitar", "单簧管和吉他") },
  {
    k: "pitch",
    a: [0.6, 4, [0.3]],
    b: [0.6, 2, [0.3]],
    from: t("a bottle with more and with less water, tapped", "装水多少不同的两个瓶子被敲击时"),
  },
  {
    k: "loudness",
    a: [0.5, 5, [0.2, 0.2]],
    b: [0.95, 5, [0.2, 0.2]],
    from: t("a guitar string plucked gently and then hard", "吉他弦先轻拨后重拨"),
  },
] as const;

const timbreFromWaves: KnowledgePointDef = {
  id: "timbre-from-waveforms",
  title: t("Timbre in a waveform", "从波形图看音色"),
  explanation: t(
    `Different instruments playing the same note at the same loudness give waveforms with the same number of waves and the same height, but different **shapes**. The shape of the wave is the timbre: a tuning fork gives a smooth wave, a violin or a voice a more complicated one. So a waveform shows all three properties: the number of waves is the pitch, the height the loudness, the shape the timbre.

> **Watch out.** Check the number of waves and the height first: if the number differs, the pitch differs; if the height differs, the loudness differs. Only when both match is the difference one of timbre.`,
    `不同乐器以相同的响度演奏同一个音，波形中波的个数相同、高低相同，但**形状**不同。波形的形状反映了音色：音叉的波形很光滑，小提琴或人声的波形则复杂得多。所以波形图能显示声音的三个特性：波的个数表示音调，高低表示响度，形状表示音色。

> **注意。** 先看波的个数和高低：个数不同，音调就不同；高低不同，响度就不同。只有这两者都相同时，区别才在音色。`,
  ),
  generate(rng) {
    const w = rng.cycle(waveCases);
    const [a1, c1, o1] = w.a;
    const [a2, c2, o2] = w.b;
    const correct = traits[w.k].name;
    const why = {
      pitch: t(
        `Count the waves: A shows ${c1} and B ${c2}, so ${c1 === c2 ? "the pitch is the same" : "the pitch differs"}.`,
        `数一数：A 有 ${c1} 个波，B 有 ${c2} 个，${c1 === c2 ? "音调相同" : "音调不同"}。`,
      ),
      loudness: t(
        `Compare the heights: ${a1 === a2 ? "they are equal, so the loudness is the same" : "they differ, so the loudness differs"}.`,
        `比较高低：${a1 === a2 ? "一样高，响度相同" : "高低不同，响度不同"}。`,
      ),
      timbre: t(
        `Compare the shapes: ${w.k === "timbre" ? "they differ" : "they are the same, so the timbre is the same"}.`,
        `比较形状：${w.k === "timbre" ? "形状不同" : "形状相同，音色相同"}。`,
      ),
    } as const;
    const keys = ["pitch", "loudness", "timbre"] as const;
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The waveforms of two sounds A and B from ${w.from.en} are shown on the same scale. In which property do they differ?`,
          `图中是${w.from["zh-CN"]}发出的两个声音 A、B 在相同刻度下的波形。它们的哪个特性不同？`,
        ),
        correct,
        wrong: keys.filter((k) => k !== w.k).map((k) => ({ text: traits[k].name, why: why[k] })),
        order: keys.map((k) => traits[k].name),
        solution: withCheck(
          t(
            `A shows ${c1} waves and B ${c2}, so the pitch is ${c1 === c2 ? "the same" : "different"}; their heights are ${a1 === a2 ? "equal" : "different"}, so the loudness is ${a1 === a2 ? "the same" : "different"}; their shapes are ${w.k === "timbre" ? "different" : "the same"}. They differ in **${correct.en}**.`,
            `A 有 ${c1} 个波，B 有 ${c2} 个，音调${c1 === c2 ? "相同" : "不同"}；高低${a1 === a2 ? "相同" : "不同"}，响度${a1 === a2 ? "相同" : "不同"}；形状${w.k === "timbre" ? "不同" : "相同"}。它们的**${correct["zh-CN"]}**不同。`,
          ),
          t(`This fits ${w.from.en}.`, `这与${w.from["zh-CN"]}的情形相符。`),
        ),
      }),
      figure: {
        svg: waveforms([
          { label: "A", amplitude: a1, cycles: c1, overtones: o1 },
          { label: "B", amplitude: a2, cycles: c2, overtones: o2 },
        ]),
        alt: t(
          `Two waveforms: A with ${c1} waves, B with ${c2} waves, ${a1 === a2 ? "equally tall" : "of different heights"}, ${w.k === "timbre" ? "of different shapes" : "of the same shape"}.`,
          `两个波形：A 有 ${c1} 个波，B 有 ${c2} 个波，${a1 === a2 ? "高低相同" : "高低不同"}，${w.k === "timbre" ? "形状不同" : "形状相同"}。`,
        ),
      },
    };
  },
};

/** timbre teaches timbre and telling the three properties of sound apart. */
export const timbre: TopicDef = {
  id: "timbre",
  title: t("Timbre", "音色"),
  summary: t(
    "Tell pitch, loudness and timbre apart in everyday descriptions and in waveforms.",
    "在日常描述和波形图中区分音调、响度和音色。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["loudness-and-amplitude"],
  encompasses: [{ topic: "loudness-and-amplitude", weight: 0.2 }],
  intro: t(
    `A flute and a violin can play the same note, equally loudly, and still we know at once which is which. The property that tells them apart is **timbre**, the quality of a sound, which comes from the material and structure of the source.

With timbre, a sound has three properties: pitch, loudness and timbre. Everyday language mixes them up, so it pays to ask each time whether two sounds differ in how high, how strong, or in what kind they are.

In this lesson we tell the three properties apart in words and in waveforms.`,
    `长笛和小提琴可以用同样的响度演奏同一个音，我们仍然能一下子分辨出来。区分它们的是**音色**，即声音的品质与特色，它由发声体的材料和结构决定。

加上音色，声音有三个特性：音调、响度和音色。日常用语常把它们混在一起，所以每次都要想一想：两个声音的区别在于高低、强弱，还是种类。

这节课在文字描述和波形图中区分这三个特性。`,
  ),
  knowledgePoints: [threeTraits, timbreFromWaves],
};

// Hearing range

const bands = {
  infra: { name: t("infrasound, below 20 Hz", "次声波，低于 20 Hz"), not: t("Infrasound is below 20 Hz.", "次声波的频率低于 20 Hz。") },
  audible: {
    name: t("audible to people, 20 Hz to 20 000 Hz", "人耳能听到，20 Hz 到 20000 Hz"),
    not: t("People hear only from 20 Hz to 20 000 Hz.", "人耳只能听到 20 Hz 到 20000 Hz 的声音。"),
  },
  ultra: {
    name: t("ultrasound, above 20 000 Hz", "超声波，高于 20000 Hz"),
    not: t("Ultrasound is above 20 000 Hz.", "超声波的频率高于 20000 Hz。"),
  },
} as const;

const bandCases: readonly Case<keyof typeof bands>[] = [
  {
    q: t("A sound has a frequency of $5\\ \\mathrm{Hz}$. Which kind is it?", "某声音的频率为 $5\\ \\mathrm{Hz}$，它属于哪一类？"),
    k: "infra",
    reason: t(
      "$5\\ \\mathrm{Hz}$ is below $20\\ \\mathrm{Hz}$: **infrasound**.",
      "$5\\ \\mathrm{Hz}$ 低于 $20\\ \\mathrm{Hz}$：**次声波**。",
    ),
  },
  {
    q: t(
      "A bat's call has a frequency of $50\\,000\\ \\mathrm{Hz}$. Which kind is it?",
      "蝙蝠叫声的频率为 $50000\\ \\mathrm{Hz}$，它属于哪一类？",
    ),
    k: "ultra",
    reason: t(
      "$50\\,000\\ \\mathrm{Hz}$ is above $20\\,000\\ \\mathrm{Hz}$: **ultrasound**.",
      "$50000\\ \\mathrm{Hz}$ 高于 $20000\\ \\mathrm{Hz}$：**超声波**。",
    ),
  },
  {
    q: t("A tuning fork sounds at $440\\ \\mathrm{Hz}$. Which kind is it?", "音叉发出 $440\\ \\mathrm{Hz}$ 的声音，它属于哪一类？"),
    k: "audible",
    reason: t(
      "$440\\ \\mathrm{Hz}$ lies between $20$ and $20\\,000\\ \\mathrm{Hz}$: **audible**.",
      "$440\\ \\mathrm{Hz}$ 在 $20$ 与 $20000\\ \\mathrm{Hz}$ 之间：**人耳能听到**。",
    ),
  },
  {
    q: t(
      "An earthquake gives off sound at about $2\\ \\mathrm{Hz}$. Which kind is it?",
      "地震时发出约 $2\\ \\mathrm{Hz}$ 的声波，它属于哪一类？",
    ),
    k: "infra",
    reason: t("Below $20\\ \\mathrm{Hz}$: **infrasound**.", "低于 $20\\ \\mathrm{Hz}$：**次声波**。"),
  },
  {
    q: t(
      "A medical B-scan uses sound at $3 \\times 10^{6}\\ \\mathrm{Hz}$. Which kind is it?",
      "医院的 B 超使用频率为 $3 \\times 10^{6}\\ \\mathrm{Hz}$ 的声波，它属于哪一类？",
    ),
    k: "ultra",
    reason: t("Far above $20\\,000\\ \\mathrm{Hz}$: **ultrasound**.", "远高于 $20000\\ \\mathrm{Hz}$：**超声波**。"),
  },
  {
    q: t(
      "A mosquito's whine is about $600\\ \\mathrm{Hz}$. Which kind is it?",
      "蚊子嗡嗡声的频率约为 $600\\ \\mathrm{Hz}$，它属于哪一类？",
    ),
    k: "audible",
    reason: t("Between $20$ and $20\\,000\\ \\mathrm{Hz}$: **audible**.", "在 $20$ 与 $20000\\ \\mathrm{Hz}$ 之间：**人耳能听到**。"),
  },
  {
    q: t(
      "A dog whistle sounds at $25\\,000\\ \\mathrm{Hz}$. Which kind is it?",
      "驯狗哨发出 $25000\\ \\mathrm{Hz}$ 的声音，它属于哪一类？",
    ),
    k: "ultra",
    reason: t(
      "Above $20\\,000\\ \\mathrm{Hz}$: **ultrasound**, which is why people do not hear it.",
      "高于 $20000\\ \\mathrm{Hz}$：**超声波**，所以人听不到。",
    ),
  },
  {
    q: t(
      "An elephant's rumble is about $14\\ \\mathrm{Hz}$. Which kind is it?",
      "大象发出约 $14\\ \\mathrm{Hz}$ 的低沉叫声，它属于哪一类？",
    ),
    k: "infra",
    reason: t("Below $20\\ \\mathrm{Hz}$: **infrasound**.", "低于 $20\\ \\mathrm{Hz}$：**次声波**。"),
  },
  {
    q: t(
      "A piano's highest note is about $4200\\ \\mathrm{Hz}$. Which kind is it?",
      "钢琴最高音的频率约为 $4200\\ \\mathrm{Hz}$，它属于哪一类？",
    ),
    k: "audible",
    reason: t("Within $20$ to $20\\,000\\ \\mathrm{Hz}$: **audible**.", "在 $20$ 到 $20000\\ \\mathrm{Hz}$ 之内：**人耳能听到**。"),
  },
  {
    q: t(
      "A butterfly's wings beat about $8$ times a second. Which kind is the sound they make?",
      "蝴蝶的翅膀每秒振动约 $8$ 次，它发出的声音属于哪一类？",
    ),
    k: "infra",
    reason: t(
      "$8\\ \\mathrm{Hz}$ is below $20\\ \\mathrm{Hz}$: **infrasound**, which is why we cannot hear a butterfly fly.",
      "$8\\ \\mathrm{Hz}$ 低于 $20\\ \\mathrm{Hz}$：**次声波**，所以我们听不到蝴蝶飞行的声音。",
    ),
  },
  {
    q: t(
      "An ultrasonic cleaner works at $40\\,000\\ \\mathrm{Hz}$. Which kind is its sound?",
      "超声波清洗器的工作频率为 $40000\\ \\mathrm{Hz}$，它发出的声音属于哪一类？",
    ),
    k: "ultra",
    reason: t("Above $20\\,000\\ \\mathrm{Hz}$: **ultrasound**.", "高于 $20000\\ \\mathrm{Hz}$：**超声波**。"),
  },
  {
    q: t(
      "A bee's wings beat about $300$ times a second. Which kind is the sound?",
      "蜜蜂的翅膀每秒振动约 $300$ 次，它发出的声音属于哪一类？",
    ),
    k: "audible",
    reason: t(
      "$300\\ \\mathrm{Hz}$ is within the range: **audible**, the familiar hum.",
      "$300\\ \\mathrm{Hz}$ 在范围之内：**人耳能听到**，就是熟悉的嗡嗡声。",
    ),
  },
];

const whichBand: KnowledgePointDef = {
  id: "audible-ultrasound-or-infrasound",
  title: t("Audible, ultrasound or infrasound", "可听声、超声波还是次声波"),
  explanation: t(
    `People hear sounds with frequencies from about $20\\ \\mathrm{Hz}$ to $20\\,000\\ \\mathrm{Hz}$. Sound above $20\\,000\\ \\mathrm{Hz}$ is **ultrasound**, and sound below $20\\ \\mathrm{Hz}$ is **infrasound**; we cannot hear either, though many animals can.

> **Watch out.** "Ultra" is above and "infra" below. A body vibrating fewer than $20$ times a second, such as a butterfly's wings, makes infrasound, which is why we do not hear it.`,
    `人耳能听到的声音频率范围约为 $20\\ \\mathrm{Hz}$ 到 $20000\\ \\mathrm{Hz}$。高于 $20000\\ \\mathrm{Hz}$ 的声叫做**超声波**，低于 $20\\ \\mathrm{Hz}$ 的声叫做**次声波**。人耳听不到它们，但许多动物能听到。

> **注意。** "超"是高于，"次"是低于。每秒振动不到 $20$ 次的物体，比如蝴蝶的翅膀，发出的是次声波，所以我们听不到。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      bands,
      bandCases,
      t("Compare the frequency with the human range of 20 Hz to 20 000 Hz.", "把频率与人耳的听觉范围 20 Hz 到 20000 Hz 比较。"),
    ),
};

const animals = [
  { en: "a dog", zh: "狗", lo: 15, hi: 50000 },
  { en: "a cat", zh: "猫", lo: 60, hi: 65000 },
  { en: "a bat", zh: "蝙蝠", lo: 1000, hi: 120000 },
  { en: "a dolphin", zh: "海豚", lo: 150, hi: 150000 },
  { en: "a person", zh: "人", lo: 20, hi: 20000 },
] as const;

const hearingRanges: KnowledgePointDef = {
  id: "hearing-ranges-of-animals",
  title: t("Hearing ranges of animals", "动物的听觉范围"),
  explanation: t(
    `Each kind of animal hears its own range of frequencies. A dog hears from about $15$ to $50\\,000\\ \\mathrm{Hz}$, a cat from $60$ to $65\\,000\\ \\mathrm{Hz}$, a bat from $1000$ to $120\\,000\\ \\mathrm{Hz}$, a dolphin from $150$ to $150\\,000\\ \\mathrm{Hz}$, and a person from $20$ to $20\\,000\\ \\mathrm{Hz}$. A sound is heard only if its frequency lies within the listener's range.

> **Watch out.** Check both ends of the range: a bat hears ultrasound but cannot hear a $500\\ \\mathrm{Hz}$ note, which is below its lower limit.`,
    `不同动物的听觉频率范围不同。狗约为 $15$ 到 $50000\\ \\mathrm{Hz}$，猫约为 $60$ 到 $65000\\ \\mathrm{Hz}$，蝙蝠约为 $1000$ 到 $120000\\ \\mathrm{Hz}$，海豚约为 $150$ 到 $150000\\ \\mathrm{Hz}$，人约为 $20$ 到 $20000\\ \\mathrm{Hz}$。只有频率在听者范围之内的声音，才能被听到。

> **注意。** 范围的两端都要检查：蝙蝠能听到超声波，却听不到 $500\\ \\mathrm{Hz}$ 的声音，因为它低于蝙蝠听觉的下限。`,
  ),
  generate(rng) {
    const f = rng.cycle([16, 18, 40, 100, 500, 300, 30000, 55000, 70000, 130000, 800, 25000]);
    const hearers = animals.filter((a) => f >= a.lo && f <= a.hi);
    const deaf = animals.filter((a) => !(f >= a.lo && f <= a.hi));
    const table = t(
      `Hearing ranges: dog $15$–$50\\,000\\ \\mathrm{Hz}$, cat $60$–$65\\,000\\ \\mathrm{Hz}$, bat $1000$–$120\\,000\\ \\mathrm{Hz}$, dolphin $150$–$150\\,000\\ \\mathrm{Hz}$, person $20$–$20\\,000\\ \\mathrm{Hz}$.`,
      `听觉范围：狗 $15$–$50000\\ \\mathrm{Hz}$，猫 $60$–$65000\\ \\mathrm{Hz}$，蝙蝠 $1000$–$120000\\ \\mathrm{Hz}$，海豚 $150$–$150000\\ \\mathrm{Hz}$，人 $20$–$20000\\ \\mathrm{Hz}$。`,
    );
    const askHear = hearers.length > 0 && (deaf.length === 0 || rng.cycle([true, false, true]));
    const pool = askHear ? hearers : deaf;
    const other = askHear ? deaf : hearers;
    const pick = rng.cycle(pool);
    const wrongs = rng.shuffle(other).slice(0, 3);
    const name = (a: (typeof animals)[number]) => t(a.en, a.zh);
    const answer = name(pick);
    return choiceProblem(rng, {
      prompt: t(
        `${table.en} A sound of $${f}\\ \\mathrm{Hz}$ is made. Which of these ${askHear ? "can" : "cannot"} hear it?`,
        `${table["zh-CN"]}发出一个 $${f}\\ \\mathrm{Hz}$ 的声音，下列哪一个${askHear ? "能" : "不能"}听到它？`,
      ),
      correct: answer,
      wrong: wrongs.map((a) => ({
        text: name(a),
        why: askHear
          ? t(
              `$${f}\\ \\mathrm{Hz}$ is outside its range of $${a.lo}$ to $${a.hi}\\ \\mathrm{Hz}$.`,
              `$${f}\\ \\mathrm{Hz}$ 不在它的 $${a.lo}$ 到 $${a.hi}\\ \\mathrm{Hz}$ 范围内。`,
            )
          : t(
              `$${f}\\ \\mathrm{Hz}$ lies inside its range of $${a.lo}$ to $${a.hi}\\ \\mathrm{Hz}$.`,
              `$${f}\\ \\mathrm{Hz}$ 在它的 $${a.lo}$ 到 $${a.hi}\\ \\mathrm{Hz}$ 范围内。`,
            ),
      })),
      solution: withCheck(
        t(
          `Compare $${f}\\ \\mathrm{Hz}$ with each range. ${pick.en[0]?.toUpperCase()}${pick.en.slice(1)} hears $${pick.lo}$ to $${pick.hi}\\ \\mathrm{Hz}$, so $${f}\\ \\mathrm{Hz}$ is ${askHear ? "inside" : "outside"} its range: the answer is **${pick.en}**.`,
          `把 $${f}\\ \\mathrm{Hz}$ 与各个范围比较。${pick.zh}的听觉范围是 $${pick.lo}$ 到 $${pick.hi}\\ \\mathrm{Hz}$，$${f}\\ \\mathrm{Hz}$ ${askHear ? "在" : "不在"}其中：答案是**${pick.zh}**。`,
        ),
        t(`Each other option was checked against both ends of its range. ✓`, `其他选项也都对照了范围的上下限。✓`),
      ),
    });
  },
};

/** hearingRange teaches the range of human hearing, ultrasound and infrasound. */
export const hearingRange: TopicDef = {
  id: "hearing-range-ultrasound-and-infrasound",
  title: t("The Range of Hearing: Ultrasound and Infrasound", "人耳的听觉范围：超声波和次声波"),
  summary: t(
    "Sort sounds into audible, ultrasound and infrasound by frequency, and decide which animals can hear a sound.",
    "按频率把声音分为可听声、超声波和次声波，并判断哪些动物能听到某个声音。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["pitch-and-frequency"],
  encompasses: [],
  intro: t(
    `A dog pricks up its ears at a whistle we cannot hear; a butterfly flaps its wings in silence. Our ears respond only to frequencies from about $20$ to $20\\,000\\ \\mathrm{Hz}$. Above that is **ultrasound**, below it **infrasound**.

Animals hear different ranges: bats and dolphins use ultrasound to find their way, and elephants call to each other with infrasound across great distances.

In this lesson we sort sounds by frequency and decide who can hear them.`,
    `狗会对一种我们听不到的哨声竖起耳朵，蝴蝶扇动翅膀却悄无声息。人耳只能听到频率约为 $20$ 到 $20000\\ \\mathrm{Hz}$ 的声音。高于这个范围的是**超声波**，低于的是**次声波**。

不同动物的听觉范围不同：蝙蝠和海豚用超声波辨别方向，大象用次声波远距离交流。

这节课按频率给声音分类，并判断谁能听到它们。`,
  ),
  knowledgePoints: [whichBand, hearingRanges],
};

// Noise and its control

const controls = {
  source: {
    name: t("at the source", "在声源处减弱"),
    not: t("Controlling at the source stops the noise being made in the first place.", "在声源处减弱，是使噪声根本不产生或少产生。"),
  },
  path: {
    name: t("along its path", "在传播过程中减弱"),
    not: t(
      "Controlling along the path blocks or absorbs the noise between source and listener.",
      "在传播过程中减弱，是在声源和人耳之间阻挡或吸收噪声。",
    ),
  },
  ear: {
    name: t("at the ear", "在人耳处减弱"),
    not: t("Controlling at the ear protects the listener's ears themselves.", "在人耳处减弱，是保护听者的耳朵。"),
  },
} as const;

const controlCases: readonly Case<keyof typeof controls>[] = [
  {
    q: t(
      "A motorcycle is fitted with a silencer on its exhaust. Where is the noise reduced?",
      "摩托车的排气管上装有消声器。这是在哪里减弱噪声？",
    ),
    k: "source",
    reason: t("The silencer reduces the noise as it is made: **at the source**.", "消声器使噪声在产生时就减小：**在声源处减弱**。"),
  },
  {
    q: t(
      "Sound barriers are built along a motorway past a housing estate. Where is the noise reduced?",
      "高速公路经过住宅区的路段两侧建有隔音墙。这是在哪里减弱噪声？",
    ),
    k: "path",
    reason: t(
      "The barriers stand between the traffic and the homes: **along its path**.",
      "隔音墙在车辆与住宅之间：**在传播过程中减弱**。",
    ),
  },
  {
    q: t("Workers at an airport wear ear defenders. Where is the noise reduced?", "机场的工作人员戴着耳罩。这是在哪里减弱噪声？"),
    k: "ear",
    reason: t("The defenders protect the ears themselves: **at the ear**.", "耳罩保护的是耳朵本身：**在人耳处减弱**。"),
  },
  {
    q: t("Car horns are banned near a school. Where is the noise reduced?", "学校附近禁止鸣笛。这是在哪里减弱噪声？"),
    k: "source",
    reason: t("No horn sounds at all: **at the source**.", "根本不鸣笛：**在声源处减弱**。"),
  },
  {
    q: t(
      "Trees are planted in a belt between a factory and a village. Where is the noise reduced?",
      "在工厂和村庄之间种植林带。这是在哪里减弱噪声？",
    ),
    k: "path",
    reason: t(
      "The trees absorb and scatter the noise on its way: **along its path**.",
      "树木在噪声传播途中吸收和反射噪声：**在传播过程中减弱**。",
    ),
  },
  {
    q: t(
      "A student puts in earplugs to sleep near a noisy road. Where is the noise reduced?",
      "住在吵闹马路边的学生戴上耳塞睡觉。这是在哪里减弱噪声？",
    ),
    k: "ear",
    reason: t("Earplugs protect the ears: **at the ear**.", "耳塞保护的是耳朵：**在人耳处减弱**。"),
  },
  {
    q: t(
      "Double-glazed windows are fitted in a flat beside a railway. Where is the noise reduced?",
      "铁路旁的住户安装了双层玻璃窗。这是在哪里减弱噪声？",
    ),
    k: "path",
    reason: t(
      "The windows block the noise between the trains and the room: **along its path**.",
      "双层玻璃窗在火车和房间之间阻挡噪声：**在传播过程中减弱**。",
    ),
  },
  {
    q: t(
      "Rubber pads are put under the feet of a washing machine to stop it rattling. Where is the noise reduced?",
      "在洗衣机脚下垫上橡胶垫，防止它震动作响。这是在哪里减弱噪声？",
    ),
    k: "source",
    reason: t("The machine itself rattles less: **at the source**.", "洗衣机本身的振动减小了：**在声源处减弱**。"),
  },
  {
    q: t(
      "A cinema's walls are covered with soft, sound-absorbing material. Where is the noise for neighbours reduced?",
      "电影院的墙壁贴上松软的吸音材料。这是在哪里减弱对邻居的噪声？",
    ),
    k: "path",
    reason: t("The material absorbs sound before it leaves: **along its path**.", "吸音材料在声音传出前将其吸收：**在传播过程中减弱**。"),
  },
  {
    q: t(
      "A machine operator in a factory wears earmuffs. Where is the noise reduced?",
      "工厂里的机床操作工戴着防噪声耳罩。这是在哪里减弱噪声？",
    ),
    k: "ear",
    reason: t("The earmuffs protect the operator's ears: **at the ear**.", "耳罩保护的是工人的耳朵：**在人耳处减弱**。"),
  },
  {
    q: t(
      "A quieter electric motor replaces a noisy diesel engine in a bus. Where is the noise reduced?",
      "公交车用安静的电动机代替嘈杂的柴油发动机。这是在哪里减弱噪声？",
    ),
    k: "source",
    reason: t("Less noise is made: **at the source**.", "产生的噪声变少：**在声源处减弱**。"),
  },
  {
    q: t("Library users are asked to keep their voices down. Where is the noise reduced?", "图书馆要求读者小声说话。这是在哪里减弱噪声？"),
    k: "source",
    reason: t("Less noise is made in the first place: **at the source**.", "从源头上少产生噪声：**在声源处减弱**。"),
  },
];

const noiseControl: KnowledgePointDef = {
  id: "three-ways-to-control-noise",
  title: t("Three ways to control noise", "控制噪声的三种途径"),
  explanation: t(
    `Noise can be reduced in three places:

- **at the source**, so that less is made: silencers, banning horns, quieter machines;
- **along its path**, between source and listener: sound barriers, belts of trees, double glazing, sound-absorbing walls;
- **at the ear**: earplugs and ear defenders.

> **Watch out.** Ask where the measure acts. A barrier near the road still acts on the path, not the source, because the traffic makes just as much noise.`,
    `减弱噪声有三种途径：

- **在声源处减弱**，使噪声少产生：消声器、禁止鸣笛、使用低噪声机器；
- **在传播过程中减弱**，在声源与听者之间：隔音墙、林带、双层玻璃窗、吸音墙面；
- **在人耳处减弱**：耳塞、耳罩。

> **注意。** 要看措施作用在哪里。隔音墙即使紧挨着公路，也是在传播过程中减弱，因为车辆产生的噪声并没有减少。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      controls,
      controlCases,
      t(
        "Ask whether the measure makes less noise, stops it on its way, or protects the ear.",
        "想一想：措施是少产生噪声、在途中阻挡噪声，还是保护耳朵。",
      ),
    ),
};

const limits = [
  { en: "rest and sleep", zh: "休息和睡眠", max: 50 },
  { en: "work and study", zh: "工作和学习", max: 70 },
  { en: "protecting hearing", zh: "保护听力", max: 90 },
] as const;

const noiseLimits: KnowledgePointDef = {
  id: "noise-limits",
  title: t("Limits for noise", "噪声的等级标准"),
  explanation: t(
    `Noise is any sound that disturbs people's rest, study or work, or is too loud for their hearing. The limits are:

- for **rest and sleep**, no more than $50\\ \\mathrm{dB}$;
- for **work and study**, no more than $70\\ \\mathrm{dB}$;
- to **protect hearing**, no more than $90\\ \\mathrm{dB}$.

> **Watch out.** The stricter the need for quiet, the lower the limit. A level fit for study may still be too loud for sleep.`,
    `凡是妨碍人们正常休息、学习和工作的声音，以及对人们要听的声音产生干扰的声音，都属于噪声。标准是：

- 为保证**休息和睡眠**，不超过 $50\\ \\mathrm{dB}$；
- 为保证**工作和学习**，不超过 $70\\ \\mathrm{dB}$；
- 为**保护听力**，不超过 $90\\ \\mathrm{dB}$。

> **注意。** 越需要安静，标准越低。适合学习的声音，可能对睡眠来说仍然太吵。`,
  ),
  generate(rng) {
    const lim = rng.cycle(limits);
    const db = rng.cycle([35, 45, 55, 60, 65, 75, 80, 85, 95, 100, 48, 72]);
    const ok = db <= lim.max;
    const yes = t("Yes: it is within the limit", "符合：在标准之内");
    const no = t("No: it is above the limit", "不符合：超过了标准");
    return choiceProblem(rng, {
      prompt: t(
        `A place measures $${db}\\ \\mathrm{dB}$. Is that quiet enough for ${lim.en}?`,
        `某处的声音强弱为 $${db}\\ \\mathrm{dB}$。这符合${lim.zh}的要求吗？`,
      ),
      correct: ok ? yes : no,
      wrong: [
        {
          text: ok ? no : yes,
          why: t(
            `The limit for ${lim.en} is $${lim.max}\\ \\mathrm{dB}$; compare with it.`,
            `${lim.zh}的标准是 $${lim.max}\\ \\mathrm{dB}$，要与它比较。`,
          ),
        },
      ],
      order: [yes, no],
      solution: withCheck(
        t(
          `For ${lim.en} the level must not exceed $${lim.max}\\ \\mathrm{dB}$. Here it is $${db}\\ \\mathrm{dB}$, ${ok ? "not above" : "above"} the limit, so **${ok ? "yes" : "no"}**.`,
          `${lim.zh}要求不超过 $${lim.max}\\ \\mathrm{dB}$。这里是 $${db}\\ \\mathrm{dB}$，${ok ? "没有超过" : "超过了"}标准，所以**${ok ? "符合" : "不符合"}**。`,
        ),
        t(
          `The three limits are 50, 70 and 90 dB, for sleep, study and hearing. ✓`,
          `三个标准依次是 50、70、90 dB，对应睡眠、学习和保护听力。✓`,
        ),
      ),
    });
  },
};

/** noiseControl teaches what noise is, its limits and the three ways to control it. */
export const noiseAndItsControl: TopicDef = {
  id: "noise-and-its-control",
  title: t("Noise and Its Control", "噪声的危害和控制"),
  summary: t(
    "Judge whether a sound level is within the limits for sleep, study and hearing, and sort measures against noise by where they act.",
    "判断声音强弱是否符合睡眠、学习和保护听力的标准，按作用的位置给减弱噪声的措施分类。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["loudness-and-amplitude"],
  encompasses: [],
  intro: t(
    `Traffic, building sites and loud music can keep people awake, spoil their concentration and, over time, damage their hearing. Sound that does this is **noise**, and towns set limits on it.

Noise can be fought at three points: where it is made, on its way, and at the ear. A silencer, a sound barrier and a pair of earplugs each act at a different one.

In this lesson we compare sound levels with the limits and sort measures against noise.`,
    `交通、工地和大声的音乐会让人难以入睡、无法集中精力，久而久之还会损害听力。这样的声音就是**噪声**，城市对它有一定的标准。

噪声可以在三个环节加以控制：产生的地方、传播的途中和人耳处。消声器、隔音墙和耳塞分别作用在不同的环节。

这节课把声音的强弱与标准比较，并给减弱噪声的措施分类。`,
  ),
  knowledgePoints: [noiseControl, noiseLimits],
};

// Uses of sound

const usesCats = {
  information: {
    name: t("sound carries information", "声可以传递信息"),
    not: t(
      "Information is when the sound tells us something, such as where or what an object is.",
      "传递信息是指声音告诉我们某些情况，比如物体在哪里、是什么样子。",
    ),
  },
  energy: {
    name: t("sound carries energy", "声可以传递能量"),
    not: t(
      "Energy is when the sound does something to an object: moves, shakes, breaks or cleans it.",
      "传递能量是指声音对物体产生作用：使它运动、振动、破碎或被清洗。",
    ),
  },
} as const;

const usesCases: readonly Case<keyof typeof usesCats>[] = [
  {
    q: t("A ship uses sonar to find the depth of the sea. What does this show?", "轮船用声呐探测海的深度。这说明了什么？"),
    k: "information",
    reason: t("The echo tells the depth: **sound carries information**.", "回声告诉了我们海深：**声可以传递信息**。"),
  },
  {
    q: t(
      "A hospital breaks up kidney stones with ultrasound, without surgery. What does this show?",
      "医院不用开刀，用超声波击碎人体内的结石。这说明了什么？",
    ),
    k: "energy",
    reason: t("The ultrasound shatters the stones: **sound carries energy**.", "超声波击碎了结石：**声可以传递能量**。"),
  },
  {
    q: t("A doctor examines a baby in the womb with a B-scan. What does this show?", "医生用 B 超检查胎儿的情况。这说明了什么？"),
    k: "information",
    reason: t("The echoes form a picture of the baby: **sound carries information**.", "回声形成了胎儿的图像：**声可以传递信息**。"),
  },
  {
    q: t("Glasses are cleaned by ultrasound in an optician's shop. What does this show?", "眼镜店用超声波清洗眼镜。这说明了什么？"),
    k: "energy",
    reason: t("The ultrasound shakes the dirt loose: **sound carries energy**.", "超声波使污垢振动脱落：**声可以传递能量**。"),
  },
  {
    q: t(
      "A candle flame in front of a loudspeaker flickers when music plays. What does this show?",
      "扬声器前的烛焰随着音乐跳动。这说明了什么？",
    ),
    k: "energy",
    reason: t("The sound moves the flame: **sound carries energy**.", "声音使烛焰晃动：**声可以传递能量**。"),
  },
  {
    q: t(
      "A buyer taps a watermelon to judge whether it is ripe. What does this show?",
      "买西瓜时，拍一拍听声音判断西瓜是否成熟。这说明了什么？",
    ),
    k: "information",
    reason: t("The sound tells how ripe it is: **sound carries information**.", "声音告诉我们西瓜是否熟了：**声可以传递信息**。"),
  },
  {
    q: t(
      "A bat finds insects in the dark by the echoes of its calls. What does this show?",
      "蝙蝠在黑暗中靠叫声的回声找到昆虫。这说明了什么？",
    ),
    k: "information",
    reason: t("The echoes tell where the insects are: **sound carries information**.", "回声告诉蝙蝠昆虫在哪里：**声可以传递信息**。"),
  },
  {
    q: t(
      "A loud blast nearby makes windows rattle and even break. What does this show?",
      "附近的爆炸声使窗户玻璃震动甚至破碎。这说明了什么？",
    ),
    k: "energy",
    reason: t("The sound shakes and breaks the glass: **sound carries energy**.", "声音使玻璃振动甚至破碎：**声可以传递能量**。"),
  },
  {
    q: t(
      "A railway worker taps the wheels of a train and listens for a crack. What does this show?",
      "铁路工人用锤子敲击火车车轮，听声音判断是否有裂纹。这说明了什么？",
    ),
    k: "information",
    reason: t(
      "The sound tells whether the wheel is cracked: **sound carries information**.",
      "声音告诉工人车轮有没有裂纹：**声可以传递信息**。",
    ),
  },
  {
    q: t(
      "Ultrasound is used to break up liquids into a fine mist in a humidifier. What does this show?",
      "加湿器用超声波把水打散成细小的水雾。这说明了什么？",
    ),
    k: "energy",
    reason: t("The ultrasound breaks the water into droplets: **sound carries energy**.", "超声波把水打成细小的水滴：**声可以传递能量**。"),
  },
  {
    q: t("Thunder warns hikers that a storm is coming. What does this show?", "雷声提醒登山者暴风雨要来了。这说明了什么？"),
    k: "information",
    reason: t("The thunder tells of the storm: **sound carries information**.", "雷声告诉人们暴风雨要来了：**声可以传递信息**。"),
  },
  {
    q: t(
      "Ultrasound is used to weld plastic parts together by shaking them hot. What does this show?",
      "用超声波使塑料零件振动发热而焊接在一起。这说明了什么？",
    ),
    k: "energy",
    reason: t("The ultrasound heats and joins the parts: **sound carries energy**.", "超声波使零件发热并焊接起来：**声可以传递能量**。"),
  },
];

const infoOrEnergy: KnowledgePointDef = {
  id: "information-or-energy",
  title: t("Sound carries information and energy", "声传递信息和能量"),
  explanation: t(
    `We use sound in two ways. Sound can **carry information**: echoes tell a ship the depth of the sea, a B-scan shows a baby, a tap tells whether a melon is ripe. Sound can also **carry energy**: ultrasound cleans glasses and breaks up kidney stones, and a loud sound can shake a flame or break a window.

> **Watch out.** Ask what the sound is used for: if it tells us something, it carries information; if it does something to an object, it carries energy.`,
    `声的利用有两个方面。声可以**传递信息**：回声告诉轮船海有多深，B 超显示胎儿的情况，拍一拍能听出西瓜熟没熟。声也可以**传递能量**：超声波能清洗眼镜、击碎结石，很响的声音能使烛焰晃动、震碎玻璃。

> **注意。** 看声音被用来做什么：如果它告诉我们某些情况，就是传递信息；如果它对物体产生作用，就是传递能量。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      usesCats,
      usesCases,
      t(
        "Ask whether the sound tells us something or does something to an object.",
        "想一想：声音是告诉我们某些情况，还是对物体产生了作用。",
      ),
    ),
};

const sonar: KnowledgePointDef = {
  id: "sonar-depth",
  title: t("Sonar", "声呐"),
  explanation: t(
    `**Sonar** sends pulses of ultrasound into the water and times their echoes. Ultrasound is used because it travels in a narrow beam and is reflected well. As with any echo, the pulse goes there and back:

$$d = \\frac{vt}{2},$$

with $v \\approx 1500\\ \\mathrm{m/s}$ in sea water. An echo $4\\ \\mathrm{s}$ after the pulse means a depth of $\\frac{1500 \\times 4}{2} = 3000\\ \\mathrm{m}$.

> **Watch out.** Use the speed of sound in water, not in air, and halve the round trip. Sonar cannot measure the distance to the Moon: there is no medium in space.`,
    `**声呐**向水中发出超声波脉冲，测出回声到达的时间。之所以用超声波，是因为它方向性好，容易反射。与回声测距一样，脉冲要往返一趟：

$$d = \\frac{vt}{2},$$

海水中 $v \\approx 1500\\ \\mathrm{m/s}$。发出脉冲后 $4\\ \\mathrm{s}$ 收到回声，海深为 $\\frac{1500 \\times 4}{2} = 3000\\ \\mathrm{m}$。

> **注意。** 要用声音在水中的速度，而不是空气中的；往返的路程要除以 2。声呐不能测地球到月球的距离，因为太空中没有介质。`,
  ),
  generate(rng) {
    const what = rng.cycle([
      t("the sea floor", "海底"),
      t("a shoal of fish below a fishing boat", "渔船下方的鱼群"),
      t("a sunken ship on the sea bed", "海底的沉船"),
      t("the bottom of a deep lake", "深湖的湖底"),
    ]);
    const tt = Q.parse(rng.cycle(["4", "6", "2", "0.4", "8", "1.2", "3", "0.08", "5", "0.2"]));
    const d = vWater.mul(tt).div(Q.of(2));
    return quantityProblem({
      prompt: t(
        `A ship's sonar sends an ultrasound pulse straight down and receives its echo from ${what.en} $${qty(tt, "s")}$ later. Taking the speed of sound in water as $${qty(vWater, "m/s")}$, how far below the ship is ${what.en}?`,
        `船上的声呐竖直向下发出超声波，$${qty(tt, "s")}$ 后收到${what["zh-CN"]}反射的回声。声音在水中的速度取 $${qty(vWater, "m/s")}$，${what["zh-CN"]}在船下多深处？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        { value: vWater.mul(tt), why: t("The pulse goes down and back up: halve the distance.", "超声波往返一趟：要除以 2。") },
        {
          value: vAir.mul(tt).div(Q.of(2)),
          why: t("The sound travels through water, at about 1500 m/s.", "声音在水中传播，速度约为 1500 m/s。"),
        },
      ],
      solution: withCheck(
        t(
          `The pulse travels down to ${what.en} and back in $${qty(tt, "s")}$, so the depth is half the distance covered:

$$d = \\frac{vt}{2} = \\frac{${show(vWater)} \\times ${show(tt)}}{2} = ${qty(d, "m")}.$$`,
          `超声波在 $${qty(tt, "s")}$ 内到${what["zh-CN"]}再返回，深度是这段路程的一半：

$$d = \\frac{vt}{2} = \\frac{${show(vWater)} \\times ${show(tt)}}{2} = ${qty(d, "m")}.$$`,
        ),
        t(
          `Down and back, $2 \\times ${show(d)}\\ \\mathrm{m}$ at $${show(vWater)}\\ \\mathrm{m/s}$ takes $${show(tt)}\\ \\mathrm{s}$. ✓`,
          `往返 $2 \\times ${show(d)}\\ \\mathrm{m}$，以 $${show(vWater)}\\ \\mathrm{m/s}$ 传播需 $${show(tt)}\\ \\mathrm{s}$。✓`,
        ),
      ),
    });
  },
};

const batEcho: KnowledgePointDef = {
  id: "echolocation-of-a-bat",
  title: t("Echolocation", "回声定位"),
  explanation: t(
    `A bat flying in the dark gives out short calls of ultrasound and listens for their echoes from insects and obstacles. The delay of an echo tells how far away the object is; this is **echolocation**. Delays are short, a few thousandths of a second, so they are given in milliseconds: $1\\ \\mathrm{ms} = 0.001\\ \\mathrm{s}$.

> **Watch out.** Change milliseconds to seconds before using $v = 340\\ \\mathrm{m/s}$, and halve the round trip.`,
    `蝙蝠在黑暗中飞行时，发出短促的超声波，再根据昆虫和障碍物反射回来的回声判断它们的位置，这叫做**回声定位**。回声的时间很短，只有千分之几秒，常用毫秒表示：$1\\ \\mathrm{ms} = 0.001\\ \\mathrm{s}$。

> **注意。** 用 $v = 340\\ \\mathrm{m/s}$ 计算之前，先把毫秒化成秒；往返路程要除以 2。`,
  ),
  generate(rng) {
    const ms = Q.of(rng.cycle([10, 20, 5, 30, 4, 50, 25, 15, 8, 40]));
    const s = ms.div(Q.of(1000));
    const d = vAir.mul(s).div(Q.of(2));
    const obstacle = rng.cycle([t("a moth", "一只飞蛾"), t("a wall of the cave", "洞壁"), t("a branch", "一根树枝")]);
    return quantityProblem({
      prompt: t(
        `A bat hears the echo of its ultrasound call from ${obstacle.en} $${show(ms)}\\ \\mathrm{ms}$ after making it. Taking the speed of sound as $${qty(vAir, "m/s")}$, how far away is ${obstacle.en}?`,
        `蝙蝠发出超声波后 $${show(ms)}\\ \\mathrm{ms}$ 听到${obstacle["zh-CN"]}反射的回声。声速取 $${qty(vAir, "m/s")}$，${obstacle["zh-CN"]}离蝙蝠多远？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        { value: vAir.mul(s), why: t("The call goes there and back: halve the distance.", "叫声往返一趟：要除以 2。") },
        {
          value: vAir.mul(ms).div(Q.of(2)),
          why: t("Change the milliseconds to seconds first: divide by 1000.", "先把毫秒化成秒：除以 1000。"),
        },
      ],
      solution: withCheck(
        t(
          `$${show(ms)}\\ \\mathrm{ms} = ${qty(s, "s")}$. In that time the call goes to ${obstacle.en} and back, so

$$d = \\frac{vt}{2} = \\frac{${show(vAir)} \\times ${show(s)}}{2} ${approx(d)} ${qty(d, "m")}.$$`,
          `$${show(ms)}\\ \\mathrm{ms} = ${qty(s, "s")}$。在这段时间内叫声到${obstacle["zh-CN"]}再返回，所以

$$d = \\frac{vt}{2} = \\frac{${show(vAir)} \\times ${show(s)}}{2} ${approx(d)} ${qty(d, "m")}.$$`,
        ),
        t(
          `A few metres or less, as expected for an echo after a few hundredths of a second. ✓`,
          `几米以内，与千分之几秒到百分之几秒的回声相符。✓`,
        ),
      ),
    });
  },
};

/** usesOfSound teaches sound carrying information and energy, sonar and echolocation. */
export const usesOfSound: TopicDef = {
  id: "uses-of-sound",
  title: t("Uses of Sound", "声的利用"),
  summary: t(
    "Tell when sound carries information and when energy, and find distances with sonar and echolocation.",
    "判断声是在传递信息还是传递能量，用声呐和回声定位求距离。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["echoes", "hearing-range-ultrasound-and-infrasound"],
  encompasses: [{ topic: "echoes", weight: 0.3 }],
  intro: t(
    `Sound is useful as well as pleasant. Ships map the sea floor with **sonar**, doctors look at unborn babies with ultrasound, and bats hunt in the dark by their echoes: in each, sound **carries information**.

Sound also **carries energy**. Ultrasound shakes dirt off glasses and breaks up kidney stones, and a loud enough sound can shatter a window.

In this lesson we sort uses of sound, and find distances with sonar and echolocation.`,
    `声音不仅悦耳，而且有用。轮船用**声呐**探测海底，医生用超声波检查胎儿，蝙蝠靠回声在黑暗中捕食：在这些例子中，声**传递信息**。

声还能**传递能量**。超声波能清除眼镜上的污垢、击碎结石，足够响的声音甚至能震碎窗户。

这节课给声的利用分类，并用声呐和回声定位求距离。`,
  ),
  knowledgePoints: [infoOrEnergy, sonar, batEcho],
};
