import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { MeterDialView, Num, QuantityMistake } from "@ga/subject-physics";
import { choiceProblem, meterDials, meterReading, qty, quantityProblem, show, solenoid, springBalance, toQ } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** bankKP makes a knowledge point that asks the situations of a bank. */
const bankKP = (
  id: string,
  title: Text,
  explanation: Text,
  items: readonly Situation[],
  check: Text,
  figures?: readonly Figure[],
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  ...(figures ? { figures } : {}),
  generate: (rng) => fromBank(rng, items, check),
});

/** distinct keeps the mistakes whose values are positive and differ from the answer by more than the checker's tolerance. */
const distinct = (answer: Num, mistakes: readonly QuantityMistake[]): QuantityMistake[] => {
  const a = toQ(answer).toNumber();
  const seen: number[] = [a];
  return mistakes.filter((m) => {
    const v = toQ(m.value).toNumber();
    if (!(v > 0) || seen.some((s) => Math.abs(v - s) <= 0.03 * Math.max(Math.abs(v), Math.abs(s)))) return false;
    seen.push(v);
    return true;
  });
};

const svgOpen = (w: number, h: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">`;
const r2 = (x: number) => Math.round(x * 100) / 100;

// The optical bench: a candle, a convex lens and a screen on a rail marked in centimetres

/** benchX places a mark of the rail, in centimetres from 0 to 100, on the drawing. */
const benchX = (cm: number) => r2(30 + 4.2 * cm);

/** flame draws a candle flame centred at (x, y), pointing up or, for an image on the screen, down. */
const flame = (x: number, y: number, up: boolean, cls: string) => {
  const tip = up ? y - 12 : y + 12;
  const base = up ? y + 6 : y - 6;
  return `<path class="${cls}" d="M ${x} ${tip} Q ${x + 7} ${y} ${x} ${base} Q ${x - 7} ${y} ${x} ${tip} Z" fill="currentColor" fill-opacity="0.3"/>`;
};

/**
 * bench draws an optical bench: a rail with a scale from 0 to 100 cm, ticks every centimetre, longer every five and
 * numbered every ten, a candle at mark a, a convex lens at mark b and a screen at mark c, each on a holder with a
 * pointer to its mark, and the centres of flame, lens and screen at one height. With `image`, the flame's image on
 * the screen, inverted, at the given scale.
 */
function bench(a: number, b: number, c: number, image?: number): string {
  const parts: string[] = [svgOpen(480, 160)];
  const y0 = 120;
  parts.push(`<rect x="24" y="${y0}" width="432" height="10"/>`);
  for (let cm = 0; cm <= 100; cm++) {
    const x = benchX(cm);
    const len = cm % 10 === 0 ? 9 : cm % 5 === 0 ? 6 : 3;
    parts.push(`<line x1="${x}" y1="${y0 + 10}" x2="${x}" y2="${y0 + 10 + len}" stroke-width="${cm % 10 === 0 ? 1.2 : 0.8}"/>`);
    if (cm % 10 === 0) parts.push(`<text x="${x}" y="${y0 + 32}" stroke="none" fill="currentColor" font-size="11">${cm}</text>`);
  }
  const holder = (x: number, top: number) =>
    `<line x1="${x}" y1="${top}" x2="${x}" y2="${y0}"/><rect x="${x - 8}" y="${y0 - 6}" width="16" height="6"/><polygon points="${x},${y0 + 10} ${x - 4},${y0 + 3} ${x + 4},${y0 + 3}" fill="currentColor" stroke="none"/>`;
  const xa = benchX(a);
  const xb = benchX(b);
  const xc = benchX(c);
  parts.push(
    holder(xa, 92),
    `<rect x="${xa - 5}" y="76" width="10" height="16"/>`,
    `<line x1="${xa}" y1="76" x2="${xa}" y2="72"/>`,
    flame(xa, 64, true, "accent"),
  );
  parts.push(
    holder(xb, 110),
    `<path class="accent" d="M ${xb} 30 Q ${xb + 9} 70 ${xb} 110 Q ${xb - 9} 70 ${xb} 30 Z" fill="currentColor" fill-opacity="0.12"/>`,
  );
  parts.push(holder(xc, 108), `<rect class="result" x="${xc - 3}" y="22" width="6" height="86" fill="currentColor" fill-opacity="0.12"/>`);
  parts.push(`<line x1="${xa}" y1="64" x2="${xc}" y2="64" stroke-dasharray="3 4" stroke-opacity="0.5"/>`);
  if (image !== undefined) {
    const s = image;
    const tip = 64 + 12 * s;
    const base = 64 - 6 * s;
    parts.push(
      `<path class="result" d="M ${xc} ${tip} Q ${xc + 7 * s} ${64} ${xc} ${base} Q ${xc - 7 * s} ${64} ${xc} ${tip} Z" fill="currentColor" fill-opacity="0.3"/>`,
    );
  }
  parts.push("</svg>");
  return parts.join("");
}

const benchAlt = (a: number, b: number, c: number, image: boolean) =>
  fig(
    bench(a, b, c, image ? 1 : undefined),
    `An optical bench with a scale from 0 to 100 cm: a lit candle at the ${a} cm mark, a convex lens at the ${b} cm mark and a screen at the ${c} cm mark, the centres of flame, lens and screen at one height${image ? "; on the screen, a sharp inverted image of the flame, the same size as the flame" : ""}.`,
    `光具座，刻度从 0 到 100 cm：点燃的蜡烛在 ${a} cm 刻度处，凸透镜在 ${b} cm 刻度处，光屏在 ${c} cm 刻度处，烛焰、透镜和光屏的中心在同一高度${image ? "；光屏上有烛焰清晰、倒立、等大的像" : ""}。`,
  );

const lensSetupBank: readonly Situation[] = [
  {
    q: t("Before the experiment, how should the flame, the lens and the screen be placed?", "实验前，烛焰、凸透镜和光屏应怎样放置？"),
    a: t("With their centres at about the same height", "使三者的中心大致在同一高度"),
    wrong: [
      {
        text: t("As close together as possible", "尽量靠在一起"),
        why: t("Their distances are what the experiment changes.", "距离正是实验要改变的量。"),
      },
      {
        text: t("With the screen higher than the lens", "光屏比透镜高"),
        why: t("The image would then miss the middle of the screen.", "那样像就不在光屏中央。"),
      },
    ],
    reason: t(
      "Centres at one height put the image in the **middle of the screen**, where it can be seen and measured.",
      "三者中心在同一高度，像才能成在**光屏中央**，便于观察和测量。",
    ),
  },
  {
    q: t(
      "The flame, lens and screen are lined up, but however the screen is moved, the image falls near its top edge. What is the likely cause?",
      "烛焰、透镜和光屏已摆好，但无论怎样移动光屏，像总在光屏上边缘附近。可能的原因是？",
    ),
    a: t("The flame is lower than the lens's centre", "烛焰比透镜中心低"),
    wrong: [
      {
        text: t("The flame is higher than the lens's centre", "烛焰比透镜中心高"),
        why: t("The image is inverted: a high flame gives a low image.", "像是倒立的：烛焰偏高，像就偏低。"),
      },
      {
        text: t("The focal length is too short", "焦距太短"),
        why: t("That changes the distances, not the height.", "焦距影响的是距离，不是高低。"),
      },
    ],
    reason: t(
      "A ray through the optical centre goes straight on, so a flame **below** the axis gives an image **above** it.",
      "过光心的光线方向不变，烛焰在主光轴**下方**，像就在**上方**。",
    ),
  },
  {
    q: t(
      "As the experiment goes on, the candle burns shorter. Which way does its image on the screen move?",
      "实验进行中蜡烛越烧越短，光屏上的像向哪个方向移动？",
    ),
    a: t("Up", "向上"),
    wrong: [
      { text: t("Down", "向下"), why: t("The image is inverted, so it moves against the flame.", "像是倒立的，与烛焰的移动方向相反。") },
      {
        text: t("It does not move", "不移动"),
        why: t("The ray through the optical centre tilts as the flame drops.", "烛焰下降，过光心的光线也随之倾斜。"),
      },
    ],
    reason: t(
      "The flame drops, and the line from it through the optical centre rises on the other side: the image moves **up**. Raise the candle or lower the lens to bring it back.",
      "烛焰下降，从烛焰经过光心的直线在另一侧向上抬起，像**向上**移动。可把蜡烛调高或把透镜调低。",
    ),
  },
  {
    q: t(
      "A student covers the top half of the lens with a card. What happens to the image on the screen?",
      "用卡片遮住凸透镜的上半部分，光屏上的像会怎样？",
    ),
    a: t("It stays whole but becomes dimmer", "像仍完整，但变暗"),
    wrong: [
      {
        text: t("Its lower half disappears", "像的下半部分消失"),
        why: t("Every part of the lens forms the whole image.", "透镜的每一部分都能成完整的像。"),
      },
      {
        text: t("Its top half disappears", "像的上半部分消失"),
        why: t("Light from every point of the flame still passes through the lower half.", "烛焰每一点发出的光仍能通过下半部分透镜。"),
      },
    ],
    reason: t(
      "Light from each point of the flame still reaches its image through the uncovered half; only **less light** arrives, so the image is whole and **dimmer**.",
      "烛焰上每一点的光仍能通过未遮住的部分会聚到像点，只是光**变少**了，所以像完整但**变暗**。",
    ),
  },
  {
    q: t(
      "With the candle at a certain place, no image appears on the screen wherever it is put, though the centres are at one height. Which is a possible reason?",
      "三者中心已在同一高度，蜡烛放在某处时，无论光屏放在哪里都得不到像。可能的原因是？",
    ),
    a: t("The candle is inside the focal length, or at the focus", "蜡烛在一倍焦距以内或恰在焦点上"),
    wrong: [
      {
        text: t("The candle is beyond twice the focal length", "蜡烛在二倍焦距以外"),
        why: t("Then a small real image forms between f and 2f.", "那时在一倍和二倍焦距之间成缩小的实像。"),
      },
      {
        text: t("The room is too bright", "室内太亮"),
        why: t("A bright room makes the image faint, but it still forms.", "室内太亮只会使像不明显，像仍然存在。"),
      },
    ],
    reason: t(
      "Inside $f$ the image is **virtual**, seen through the lens, not caught on a screen; at $f$ the light leaves parallel and forms **no** image.",
      "物体在 $f$ 以内成**虚像**，只能透过透镜看到，光屏承接不到；物体在焦点上，光线平行射出，**不成像**。",
    ),
  },
  {
    q: t("To find the lens's focal length before the experiment, what can a student do?", "实验前要测凸透镜的焦距，可以怎样做？"),
    a: t(
      "Face the lens to the Sun and measure from the lens to the smallest, brightest spot",
      "让透镜正对太阳，测出透镜到最小最亮光斑的距离",
    ),
    wrong: [
      { text: t("Measure the thickness of the lens", "测透镜的厚度"), why: t("The thickness is not the focal length.", "厚度不是焦距。") },
      {
        text: t("Measure from the lens to the first spot that appears", "测透镜到刚出现的光斑的距离"),
        why: t("The spot must be the smallest and brightest, at the focus.", "必须是最小最亮的光斑，那才是焦点。"),
      },
    ],
    reason: t(
      "Sunlight is almost parallel and meets at the **focus**: the smallest, brightest spot. The distance from it to the lens is $f$.",
      "太阳光近似平行光，会聚于**焦点**，即最小最亮的光斑；它到透镜的距离就是 $f$。",
    ),
  },
  {
    q: t("When the screen is moved, how does a student know it is in the right place?", "移动光屏时，怎样判断光屏已在合适位置？"),
    a: t("The image on it is the sharpest", "光屏上的像最清晰"),
    wrong: [
      {
        text: t("The image on it is the largest", "光屏上的像最大"),
        why: t("Farther screens show larger but blurred patches.", "光屏越远，光斑越大但模糊。"),
      },
      {
        text: t("The image on it is the brightest", "光屏上的像最亮"),
        why: t("Brightness is not the test; sharpness is.", "判断依据是清晰，不是亮。"),
      },
    ],
    reason: t(
      "Only at the image distance do the rays from each point meet: there the image is **sharpest**. Move the screen back and forth to find it.",
      "只有在像距处，同一点发出的光才会聚到一点，此时像**最清晰**。应前后移动光屏找到它。",
    ),
  },
  {
    q: t(
      "A sharp image is on the screen. The candle is moved farther from the lens. To get a sharp image again, the screen should be moved",
      "光屏上已有清晰的像。把蜡烛移得离透镜更远，要再得到清晰的像，光屏应",
    ),
    a: t("closer to the lens, and the image becomes smaller", "靠近透镜，像变小"),
    wrong: [
      {
        text: t("farther from the lens, and the image becomes larger", "远离透镜，像变大"),
        why: t("That is for an object moved closer.", "那是物体靠近透镜时的情况。"),
      },
      {
        text: t("nowhere: it stays sharp", "不动，像仍清晰"),
        why: t("The image distance changes with the object distance.", "像距随物距改变。"),
      },
    ],
    reason: t("For a real image, the object **farther**, the image **closer** and **smaller**.", "成实像时，物**远**像**近**像**变小**。"),
  },
  {
    q: t(
      "With the candle and screen fixed and a sharp image on the screen, a student slides only the lens. Can a second sharp image appear?",
      "蜡烛和光屏位置不动，光屏上已有清晰的像，只移动透镜，还能再次在光屏上得到清晰的像吗？",
    ),
    a: t("Yes, where the object and image distances are swapped", "能，在物距和像距互换的位置"),
    wrong: [
      {
        text: t("No, there is only one position", "不能，只有一个位置"),
        why: t("Light paths are reversible, so the swapped position also works.", "光路可逆，物距像距互换后同样成像。"),
      },
      {
        text: t("Yes, anywhere between them", "能，两者之间任何位置都行"),
        why: t("Only two positions give a sharp image.", "只有两个位置能成清晰的像。"),
      },
    ],
    reason: t(
      "Light paths are **reversible**: swapping $u$ and $v$ also satisfies the lens. The second image is the other size, enlarged if the first was reduced.",
      "光路**可逆**：物距与像距互换后仍能成像，第二次像的大小与第一次相反，第一次缩小则第二次放大。",
    ),
  },
  {
    q: t(
      "To see the virtual image when the candle is inside the focal length, where should the student look?",
      "蜡烛在一倍焦距以内时，要观察它的虚像，眼睛应在哪里观察？",
    ),
    a: t("From the screen's side, through the lens towards the candle", "在光屏一侧，透过透镜向蜡烛方向看"),
    wrong: [
      { text: t("At the screen", "看光屏"), why: t("A virtual image cannot be caught on a screen.", "虚像不能用光屏承接。") },
      {
        text: t("From the candle's side, at the lens", "在蜡烛一侧看透镜"),
        why: t("The light goes through the lens to the other side.", "光是穿过透镜射向另一侧的。"),
      },
    ],
    reason: t(
      "The rays spread out on the far side of the lens; an eye there sees them coming from an **upright, enlarged** image behind the lens, as with a magnifier.",
      "光线在透镜另一侧发散，那里的眼睛看到它们好像从透镜后面一个**正立、放大**的像发出，与放大镜相同。",
    ),
  },
  {
    q: t("Why is the experiment done in a dim room?", "为什么实验要在较暗的环境中进行？"),
    a: t("So that the image of the flame on the screen is easier to see", "使光屏上烛焰的像更清楚"),
    wrong: [
      { text: t("So that the lens works", "使透镜能成像"), why: t("The lens forms the image in any light.", "在任何光线下透镜都能成像。") },
      {
        text: t("To make the candle burn longer", "使蜡烛燃烧更久"),
        why: t("The light in the room does not change burning.", "环境明暗不影响燃烧。"),
      },
    ],
    reason: t(
      "The image is fainter than daylight on the screen; dim surroundings make it **stand out**.",
      "像比照在光屏上的日光暗，环境暗一些像才**明显**。",
    ),
  },
  {
    q: t(
      "A student wants the image of the flame on the screen to be larger. With the lens kept in place, what should be done?",
      "要使光屏上烛焰的像变大，透镜位置不变，应怎样做？",
    ),
    a: t(
      "Move the candle closer to the lens, still outside f, and the screen farther away",
      "把蜡烛移近透镜（仍在一倍焦距外），光屏远离透镜",
    ),
    wrong: [
      {
        text: t("Move the candle farther and the screen closer", "蜡烛远离、光屏靠近"),
        why: t("That makes the image smaller.", "那样像变小。"),
      },
      {
        text: t("Move only the screen farther away", "只把光屏移远"),
        why: t("The image is then blurred, not larger.", "那样像会模糊，而不是变大。"),
      },
    ],
    reason: t(
      "Object **closer**, image **farther** and **larger**, so both the candle and the screen must move.",
      "物**近**像**远**像**变大**，所以蜡烛和光屏都要移动。",
    ),
  },
];

const lensSetup = bankKP(
  "setting-up-the-lens-experiment",
  t("Setting up and running the experiment", "实验的调节与操作"),
  t(
    `The experiment is done on an **optical bench**: a candle, a convex lens and a screen on holders along a rail marked in centimetres.

{{figure 0}}

- First find the focal length $f$, for example by focusing sunlight to the smallest, brightest spot.
- Put the **centres** of flame, lens and screen at one height, so that the image falls in the middle of the screen.
- Put the candle at a chosen distance, move the screen until the image is **sharpest**, and record $u$, $v$ and what the image is like; then change $u$.
- Inside $f$ no image reaches the screen: look through the lens from the screen's side.

> **Watch out.** The image is inverted: as the candle burns down, its image moves **up**; and covering part of the lens dims the image but leaves it whole.`,
    `实验在**光具座**上进行：蜡烛、凸透镜和光屏装在支架上，沿标有厘米刻度的导轨排列。

{{figure 0}}

- 先测焦距 $f$，例如让太阳光会聚成最小最亮的光斑。
- 使烛焰、透镜、光屏的**中心**在同一高度，像才能成在光屏中央。
- 把蜡烛放在选定的位置，移动光屏直到像**最清晰**，记下 $u$、$v$ 和像的性质；再改变 $u$。
- 物体在 $f$ 以内时光屏上得不到像，要在光屏一侧透过透镜观察。

> **注意。** 像是倒立的：蜡烛烧短，像向**上**移；遮住透镜的一部分，像变暗但仍完整。`,
  ),
  lensSetupBank,
  t("Picture the ray through the optical centre, which goes straight on.", "想一想过光心、方向不变的那条光线。"),
  [benchAlt(10, 40, 55, false)],
);

const benchCases: readonly { readonly b: number; readonly f: number }[] = [
  { b: 50, f: 10 },
  { b: 45, f: 12 },
  { b: 50, f: 15 },
  { b: 40, f: 8 },
  { b: 55, f: 11 },
  { b: 50, f: 7.5 },
  { b: 48, f: 12.5 },
  { b: 60, f: 9 },
  { b: 42, f: 10 },
  { b: 50, f: 12 },
  { b: 50, f: 6 },
  { b: 52, f: 14 },
];

const lensBench: KnowledgePointDef = {
  id: "focal-length-from-the-optical-bench",
  title: t("The focal length from the bench's marks", "从光具座刻度求焦距"),
  explanation: t(
    `Distances are read from the bench's scale as **differences of marks**: the object distance is the lens's mark minus the candle's, $u = x_\\text{lens} - x_\\text{candle}$, and the image distance $v = x_\\text{screen} - x_\\text{lens}$.

When the sharp image is **the same size** as the flame, the object is at twice the focal length, and so is the image:
$$u = v = 2f.$$
With the candle at $30\\ \\mathrm{cm}$, the lens at $50\\ \\mathrm{cm}$ and an equal image on the screen at $70\\ \\mathrm{cm}$: $u = 20\\ \\mathrm{cm}$, so $f = 10\\ \\mathrm{cm}$.

> **Watch out.** A mark is a position, not a distance: subtract the lens's mark. And $u$ is $2f$, not $f$.`,
    `从光具座刻度读距离，要用**刻度之差**：物距是透镜的刻度减蜡烛的刻度，$u = x_\\text{透镜} - x_\\text{蜡烛}$；像距 $v = x_\\text{光屏} - x_\\text{透镜}$。

光屏上清晰的像与烛焰**等大**时，物体在二倍焦距处，像也在二倍焦距处：
$$u = v = 2f$$
蜡烛在 $30\\ \\mathrm{cm}$、透镜在 $50\\ \\mathrm{cm}$、光屏在 $70\\ \\mathrm{cm}$ 处得到等大的像：$u = 20\\ \\mathrm{cm}$，所以 $f = 10\\ \\mathrm{cm}$。

> **注意。** 刻度是位置，不是距离，要减去透镜的刻度；而且 $u$ 是 $2f$，不是 $f$。`,
  ),
  generate(rng): Problem {
    const c = rng.cycle(benchCases);
    const a = c.b - 2 * c.f;
    const s = c.b + 2 * c.f;
    const f = toQ(c.f);
    const u2 = toQ(2 * c.f);
    return {
      ...quantityProblem({
        prompt: t(
          "In the set-up shown, a sharp image of the flame, inverted and the same size as the flame, is on the screen. What is the focal length of the lens?",
          "如图所示，光屏上得到烛焰清晰、倒立、等大的像。凸透镜的焦距是多少？",
        ),
        answer: f,
        unit: "cm",
        mistakes: distinct(f, [
          { value: u2, why: t("That is the object distance, which is twice the focal length.", "那是物距，等于二倍焦距。") },
          {
            value: toQ(4 * c.f),
            why: t("That is the distance from candle to screen, four times the focal length.", "那是蜡烛到光屏的距离，等于四倍焦距。"),
          },
          { value: toQ(c.b), why: t("That is the lens's mark, a position on the scale.", "那是透镜所在的刻度，是位置。") },
        ]),
        solution: withCheck(
          t(
            `The candle is at $${show(a)}\\ \\mathrm{cm}$ and the lens at $${c.b}\\ \\mathrm{cm}$, so $u = ${c.b} - ${show(a)} = ${show(u2)}\\ \\mathrm{cm}$. An equal image means $u = 2f$, so $f = ${qty(f, "cm")}$.`,
            `蜡烛在 $${show(a)}\\ \\mathrm{cm}$ 处，透镜在 $${c.b}\\ \\mathrm{cm}$ 处，所以 $u = ${c.b} - ${show(a)} = ${show(u2)}\\ \\mathrm{cm}$。成等大的像说明 $u = 2f$，所以 $f = ${qty(f, "cm")}$。`,
          ),
          t(
            `The screen is at $${show(s)}\\ \\mathrm{cm}$: $v = ${show(s)} - ${c.b} = ${show(u2)}\\ \\mathrm{cm} = 2f$ too. ✓`,
            `光屏在 $${show(s)}\\ \\mathrm{cm}$ 处：$v = ${show(s)} - ${c.b} = ${show(u2)}\\ \\mathrm{cm}$，也等于 $2f$。✓`,
          ),
        ),
      }),
      figure: benchAlt(a, c.b, s, true),
    };
  },
};

const lensDataBank: readonly Situation[] = [
  {
    q: t(
      "A lens of focal length $10\\ \\mathrm{cm}$. A student records: $u = 30\\ \\mathrm{cm}$, $v = 15\\ \\mathrm{cm}$; $u = 20\\ \\mathrm{cm}$, $v = 20\\ \\mathrm{cm}$; $u = 15\\ \\mathrm{cm}$, $v = 30\\ \\mathrm{cm}$. What do the data show?",
      "凸透镜焦距 $10\\ \\mathrm{cm}$。某同学记录：$u = 30\\ \\mathrm{cm}$，$v = 15\\ \\mathrm{cm}$；$u = 20\\ \\mathrm{cm}$，$v = 20\\ \\mathrm{cm}$；$u = 15\\ \\mathrm{cm}$，$v = 30\\ \\mathrm{cm}$。数据说明了什么？",
    ),
    a: t("As the object comes closer, the real image moves farther away", "成实像时，物距减小，像距增大"),
    wrong: [
      {
        text: t("The image distance equals the object distance", "像距总等于物距"),
        why: t("Only one row has them equal.", "只有一组相等。"),
      },
      {
        text: t("The image distance does not depend on the object distance", "像距与物距无关"),
        why: t("It changes in every row.", "每组的像距都不同。"),
      },
    ],
    reason: t(
      "Read down the table: $u$ falls from 30 to 15 while $v$ rises from 15 to 30.",
      "从上往下看：$u$ 从 30 减到 15，$v$ 从 15 增到 30。",
    ),
  },
  {
    q: t(
      'With $f = 10\\ \\mathrm{cm}$, a student writes for $u = 25\\ \\mathrm{cm}$: "$v = 17\\ \\mathrm{cm}$, inverted, enlarged, real." Which entry is wrong?',
      "$f = 10\\ \\mathrm{cm}$，某同学对 $u = 25\\ \\mathrm{cm}$ 记录：“$v = 17\\ \\mathrm{cm}$，倒立、放大、实像”。哪一项记错了？",
    ),
    a: t('"Enlarged": the image is reduced', "“放大”：应为缩小"),
    wrong: [
      { text: t('"Inverted"', "“倒立”"), why: t("Every real image of a convex lens is inverted.", "凸透镜成的实像都是倒立的。") },
      { text: t('"Real"', "“实像”"), why: t("Outside f the image is real.", "物体在一倍焦距以外成实像。") },
    ],
    reason: t(
      "$u = 25\\ \\mathrm{cm} > 2f$, so the image is between $f$ and $2f$ and **reduced**; indeed $v = 17\\ \\mathrm{cm} < u$.",
      "$u = 25\\ \\mathrm{cm} > 2f$，像在 $f$ 与 $2f$ 之间，是**缩小**的；而且 $v = 17\\ \\mathrm{cm} < u$。",
    ),
  },
  {
    q: t(
      "In a row of the table the image distance is larger than the object distance. What was the image like?",
      "表中某一组的像距大于物距，这时的像是怎样的？",
    ),
    a: t("Inverted, enlarged and real", "倒立、放大的实像"),
    wrong: [
      {
        text: t("Inverted, reduced and real", "倒立、缩小的实像"),
        why: t("A reduced real image is nearer the lens than the object.", "缩小的实像离透镜比物体近。"),
      },
      {
        text: t("Upright, enlarged and virtual", "正立、放大的虚像"),
        why: t("A virtual image has no image distance on the screen's side.", "虚像不能在光屏一侧测出像距。"),
      },
    ],
    reason: t(
      "For a real image, size goes with distance: $v > u$ means the image is **larger** than the object.",
      "成实像时，像与物的大小之比等于像距与物距之比：$v > u$，像**放大**。",
    ),
  },
  {
    q: t("Why does the student repeat the experiment with lenses of other focal lengths?", "为什么还要换用焦距不同的凸透镜重复实验？"),
    a: t("So that the conclusion is general, not true of one lens only", "使结论具有普遍性，而不只适用于一个透镜"),
    wrong: [
      {
        text: t("To make the average more accurate", "求平均值减小误差"),
        why: t("The rule, not one quantity, is being found.", "这里要找的是规律，而不是测一个量。"),
      },
      { text: t("Because the first lens was faulty", "因为第一个透镜有问题"), why: t("Nothing says it was.", "并无此说明。") },
    ],
    reason: t(
      "An inquiry finds a **rule**; several lenses show the rule holds whatever $f$ is.",
      "探究实验要得出**规律**，换用多个透镜才能说明规律对任意焦距都成立。",
    ),
  },
  {
    q: t(
      "A student finds the screen positions that give a sharp image hard to judge, so the recorded $v$ differs by about $1\\ \\mathrm{cm}$ between tries. What kind of error is this?",
      "某同学觉得像何时最清晰难以判断，几次记录的 $v$ 相差约 $1\\ \\mathrm{cm}$。这属于什么误差？",
    ),
    a: t("A random error, reduced by repeating and averaging", "偶然误差，可多次测量取平均值减小"),
    wrong: [
      {
        text: t("A mistake, so the data must be thrown away", "错误，数据要作废"),
        why: t("Small scatter in a judgement is error, not a mistake.", "判断上的小差异属于误差，不是错误。"),
      },
      {
        text: t("A systematic error, always too large", "系统误差，总是偏大"),
        why: t("The readings scatter both ways.", "读数时大时小。"),
      },
    ],
    reason: t(
      "Judging sharpness scatters the readings **both ways**: a random error, made smaller by repeating.",
      "判断清晰程度使读数**时大时小**，是偶然误差，可多次测量减小。",
    ),
  },
  {
    q: t(
      "With $f = 10\\ \\mathrm{cm}$, at which object distance does the image change from real to virtual?",
      "$f = 10\\ \\mathrm{cm}$，物距为多少时像由实像变为虚像？",
    ),
    a: t("$10\\ \\mathrm{cm}$, at the focus", "$10\\ \\mathrm{cm}$，即焦点处"),
    wrong: [
      {
        text: t("$20\\ \\mathrm{cm}$", "$20\\ \\mathrm{cm}$"),
        why: t("At 2f the image changes from reduced to enlarged.", "二倍焦距处是像由缩小变为放大的分界点。"),
      },
      { text: t("$5\\ \\mathrm{cm}$", "$5\\ \\mathrm{cm}$"), why: t("At 5 cm it is already virtual.", "5 cm 处早已是虚像。") },
    ],
    reason: t(
      "The **focus** divides real from virtual images; **twice the focal length** divides reduced from enlarged.",
      "**焦点**是实像和虚像的分界点，**二倍焦距处**是缩小和放大的分界点。",
    ),
  },
  {
    q: t(
      "A table shows: $u = 40\\ \\mathrm{cm}$, $v = 13.3\\ \\mathrm{cm}$; $u = 24\\ \\mathrm{cm}$, $v = 17.1\\ \\mathrm{cm}$. Which arrangement of an everyday device matches the first row?",
      "表中数据：$u = 40\\ \\mathrm{cm}$，$v = 13.3\\ \\mathrm{cm}$；$u = 24\\ \\mathrm{cm}$，$v = 17.1\\ \\mathrm{cm}$。第一组对应哪种光学仪器？",
    ),
    a: t("A camera", "照相机"),
    wrong: [
      {
        text: t("A projector", "投影仪"),
        why: t("A projector gives an enlarged image, with v larger than u.", "投影仪成放大的像，像距大于物距。"),
      },
      { text: t("A magnifier", "放大镜"), why: t("A magnifier needs the object inside f.", "放大镜要求物体在一倍焦距以内。") },
    ],
    reason: t("$v < u$: a **reduced**, inverted, real image, as in a camera.", "$v < u$，成倒立、**缩小**的实像，与照相机相同。"),
  },
  {
    q: t(
      "At $u = 15\\ \\mathrm{cm}$ a lens gives a sharp image at $v = 30\\ \\mathrm{cm}$. If the candle is put at $30\\ \\mathrm{cm}$, where is the sharp image?",
      "$u = 15\\ \\mathrm{cm}$ 时，像在 $v = 30\\ \\mathrm{cm}$ 处清晰。若把蜡烛放在 $u = 30\\ \\mathrm{cm}$ 处，清晰的像在哪里？",
    ),
    a: t("At $15\\ \\mathrm{cm}$ from the lens, reduced", "距透镜 $15\\ \\mathrm{cm}$ 处，缩小"),
    wrong: [
      {
        text: t("At $30\\ \\mathrm{cm}$ from the lens, equal", "距透镜 $30\\ \\mathrm{cm}$ 处，等大"),
        why: t("Equal size needs u = v.", "等大要求物距等于像距。"),
      },
      {
        text: t("At $60\\ \\mathrm{cm}$, enlarged", "距透镜 $60\\ \\mathrm{cm}$ 处，放大"),
        why: t("Moving the object away brings the image closer.", "物体远离，像靠近。"),
      },
    ],
    reason: t(
      "Light paths are **reversible**: swap $u$ and $v$. The image at $15\\ \\mathrm{cm}$ is smaller than the object at $30\\ \\mathrm{cm}$.",
      "光路**可逆**，物距与像距互换。像距 $15\\ \\mathrm{cm}$ 小于物距 $30\\ \\mathrm{cm}$，像缩小。",
    ),
  },
  {
    q: t(
      'Why is a light-emitting "F" made of small bulbs sometimes used instead of a candle?',
      "为什么有时用发光二极管组成的“F”形光源代替蜡烛？",
    ),
    a: t(
      "It is steady and shows clearly that the image is inverted left to right as well as up and down",
      "它稳定，且能清楚地看出像上下、左右都颠倒",
    ),
    wrong: [
      {
        text: t("A candle does not form an image", "蜡烛不能成像"),
        why: t("A candle forms images; it just flickers and burns down.", "蜡烛能成像，只是会晃动、变短。"),
      },
      { text: t("It is hotter", "它更热"), why: t("Heat does not matter to the image.", "热与成像无关。") },
    ],
    reason: t(
      'A flame flickers and shortens and is the same left and right; an asymmetric "F" stays put and shows the image is **turned round both ways**.',
      "烛焰会晃动、变短，且左右对称；不对称的“F”稳定，能看出像**上下左右都颠倒**。",
    ),
  },
  {
    q: t(
      "A student records only one set of $u$ and $v$ for each kind of image. What is wrong with that?",
      "某同学对每种成像情况只记录了一组 $u$ 和 $v$。这样做有什么不足？",
    ),
    a: t("One set can be a chance result; several are needed for a rule", "一组数据可能有偶然性，要多测几组才能得出规律"),
    wrong: [
      {
        text: t("Nothing: one set is enough", "没有不足，一组就够"),
        why: t("A rule needs several observations.", "得出规律需要多次观察。"),
      },
      { text: t("The values of u were too large", "物距太大"), why: t("The number of sets is the problem.", "问题在于组数太少。") },
    ],
    reason: t("A conclusion needs **several** sets of data, so that it is not a chance result.", "得出结论需要**多组**数据，避免偶然性。"),
  },
  {
    q: t(
      "With $f = 15\\ \\mathrm{cm}$, a student puts the candle at $20\\ \\mathrm{cm}$ but the bench is only $50\\ \\mathrm{cm}$ long beyond the lens. Why may no sharp image be found?",
      "$f = 15\\ \\mathrm{cm}$，蜡烛放在 $u = 20\\ \\mathrm{cm}$ 处，而透镜另一侧光具座只剩 $50\\ \\mathrm{cm}$。为什么可能找不到清晰的像？",
    ),
    a: t("The image is farther than $50\\ \\mathrm{cm}$, off the end of the bench", "像距大于 $50\\ \\mathrm{cm}$，超出了光具座"),
    wrong: [
      { text: t("The image is virtual", "成的是虚像"), why: t("$u > f$, so the image is real.", "$u > f$，成实像。") },
      {
        text: t("The lens is too strong", "透镜太“强”"),
        why: t("The focal length is given; the bench is too short.", "焦距是确定的，问题在光具座不够长。"),
      },
    ],
    reason: t(
      "Just outside $f$ the image is **very far** and much enlarged ($v = 60\\ \\mathrm{cm}$ here), beyond the bench's end.",
      "物体刚在 $f$ 以外时，像距**很大**、像很大（这里 $v = 60\\ \\mathrm{cm}$），超出了光具座。",
    ),
  },
  {
    q: t(
      "After recording a sharp image, a student puts a pair of short-sighted glasses (concave lenses) just in front of the convex lens. To get a sharp image again, the screen must move",
      "记录清晰的像后，在凸透镜前放一副近视眼镜（凹透镜）。要再次得到清晰的像，光屏应",
    ),
    a: t("away from the lens", "远离透镜"),
    wrong: [
      {
        text: t("towards the lens", "靠近透镜"),
        why: t("That is for a convex lens added, as in long-sighted glasses.", "那是加凸透镜（远视镜）的情况。"),
      },
      { text: t("nowhere", "不动"), why: t("The added lens changes where the light meets.", "加了透镜，光的会聚点改变了。") },
    ],
    reason: t("A concave lens **spreads** the light, so it meets **farther** from the lens.", "凹透镜使光**发散**，会聚点**远离**透镜。"),
  },
];

const lensData = bankKP(
  "reading-the-data-of-the-lens-experiment",
  t("The data and conclusions of the experiment", "实验数据与结论"),
  t(
    `The table records, for each object distance $u$, the image distance $v$ and what the image is like. Read it against $f$ and $2f$:

| $u$ | $v$ | image |
| :--- | :--- | :--- |
| $u > 2f$ | $f < v < 2f$ | inverted, reduced, real (camera) |
| $u = 2f$ | $v = 2f$ | inverted, equal, real |
| $f < u < 2f$ | $v > 2f$ | inverted, enlarged, real (projector) |
| $u < f$ | — | upright, enlarged, virtual (magnifier) |

For a real image, the object **closer**, the image **farther** and **larger**; swapping $u$ and $v$ gives another sharp image. Repeat with several values and several lenses so that the conclusion is a rule.

> **Watch out.** "Enlarged" and "reduced" follow from comparing $v$ with $u$, and the focus, not $2f$, separates real from virtual.`,
    `表格记录每个物距 $u$ 对应的像距 $v$ 和像的性质。对照 $f$ 和 $2f$ 来读：

| $u$ | $v$ | 像的性质 |
| :--- | :--- | :--- |
| $u > 2f$ | $f < v < 2f$ | 倒立、缩小、实像（照相机） |
| $u = 2f$ | $v = 2f$ | 倒立、等大、实像 |
| $f < u < 2f$ | $v > 2f$ | 倒立、放大、实像（投影仪） |
| $u < f$ | — | 正立、放大、虚像（放大镜） |

成实像时，物**近**像**远**像**变大**；物距与像距互换，仍能成清晰的像。要多测几组、换几个透镜，结论才是规律。

> **注意。** 放大还是缩小，比较 $v$ 与 $u$ 即可；实像与虚像的分界是焦点，不是 $2f$。`,
  ),
  lensDataBank,
  t("Compare u with f and 2f, and v with u.", "把 u 与 f、2f 比较，再把 v 与 u 比较。"),
);

/** convexLensExperimentMiddle is the topic of the required experiment on the images formed by a convex lens. */
export const convexLensExperimentMiddle: TopicDef = {
  id: "convex-lens-experiment-middle",
  title: t("The Experiment on Images by a Convex Lens", "探究凸透镜成像的规律"),
  summary: t(
    "Set up the optical bench, read distances from its scale, find the focal length from an equal image, and draw the rule from the data.",
    "调节光具座，从刻度读出距离，由等大的像求焦距，从数据得出成像规律。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["images-by-a-convex-lens"],
  encompasses: [],
  intro: t(
    `A candle, a magnifying glass and a sheet of card are enough to see it: move the card and, at one place, a small upside-down flame appears on it, sharp and bright. Move the candle and the sharp place moves too.

The experiment measures where the image forms and what it is like for each object distance, and finds the rule that cameras, projectors and magnifiers all use.`,
    `一支蜡烛、一个放大镜和一张卡片就能看到：移动卡片，在某处会出现一个又小又亮、倒立的烛焰，清晰可见。移动蜡烛，清晰的位置也随之改变。

本实验测出每个物距下像在哪里、像是怎样的，找出照相机、投影仪和放大镜共同遵循的规律。`,
  ),
  knowledgePoints: [lensSetup, lensBench, lensData],
};

// Currents and voltages in series and parallel circuits

const rangeOf = (kind: "A" | "V", range: "small" | "large") =>
  kind === "A" ? (range === "small" ? "0.6" : "3") : range === "small" ? "3" : "15";
const other = (range: "small" | "large") => (range === "small" ? "large" : "small");
const dialAlt = (kind: "A" | "V", views: readonly MeterDialView[], names: readonly [string, string]) => {
  const meter = { A: { en: "ammeter", zh: "电流表" }, V: { en: "voltmeter", zh: "电压表" } }[kind];
  return fig(
    meterDials(views),
    `Two ${meter.en} dials side by side. ${views.map((v, i) => `${i === 0 ? "Left" : "Right"}, ${names[i]}: wired to "−" and "${rangeOf(kind, v.range)}", the needle ${v.divisions} small divisions from zero.`).join(" ")}`,
    `并排的两个${meter.zh}表盘。${views.map((v, i) => `${i === 0 ? "左" : "右"}边为 ${names[i]}：接“−”和“${rangeOf(kind, v.range)}”，指针偏过 ${v.divisions} 小格。`).join("")}`,
  );
};

type Dial = readonly [number, "small" | "large"];
const parallelCases: readonly { readonly main: Dial; readonly branch: Dial }[] = [
  { main: [12, "large"], branch: [25, "small"] },
  { main: [23, "small"], branch: [10, "small"] },
  { main: [20, "large"], branch: [20, "small"] },
  { main: [15, "large"], branch: [15, "small"] },
  { main: [26, "small"], branch: [12, "small"] },
  { main: [9, "large"], branch: [18, "small"] },
  { main: [24, "large"], branch: [10, "large"] },
  { main: [28, "small"], branch: [21, "small"] },
  { main: [11, "large"], branch: [22, "small"] },
  { main: [25, "large"], branch: [25, "small"] },
  { main: [24, "small"], branch: [8, "small"] },
  { main: [14, "large"], branch: [27, "small"] },
];

const parallelCurrents: KnowledgePointDef = {
  id: "currents-in-the-parallel-circuit-experiment",
  title: t("Currents in the parallel circuit", "并联电路中的电流"),
  explanation: t(
    `Lamps $L_1$ and $L_2$ are in parallel. An ammeter is put in turn in the **main line** and in each **branch**. Many readings, with lamps of different ratings, give
$$I = I_1 + I_2:$$
the current in the main line is the sum of the branch currents. In a **series** circuit, by contrast, the ammeter reads the same anywhere: $I = I_1 = I_2$.

Read each dial on the range it is wired to: on $0$–$0.6\\ \\mathrm{A}$ a small division is $0.02\\ \\mathrm{A}$, on $0$–$3\\ \\mathrm{A}$ it is $0.1\\ \\mathrm{A}$. The main line carries the most current, so its meter is often on the larger range: the same needle position then reads **five times** as much.

> **Watch out.** Two needles at the same place on different ranges do not mean equal currents.`,
    `灯 $L_1$、$L_2$ 并联，把电流表依次接在**干路**和各**支路**上。用规格不同的灯多次测量，得到
$$I = I_1 + I_2$$
即干路电流等于各支路电流之和。**串联**电路中则处处相等：$I = I_1 = I_2$。

每个表盘都要按所接的量程读数：$0$～$0.6\\ \\mathrm{A}$ 量程每小格 $0.02\\ \\mathrm{A}$，$0$～$3\\ \\mathrm{A}$ 量程每小格 $0.1\\ \\mathrm{A}$。干路电流最大，干路电流表常接大量程，指针位置相同时读数是小量程的**五倍**。

> **注意。** 两表指针位置相同但量程不同，电流并不相等。`,
  ),
  generate(rng): Problem {
    const c = rng.cycle(parallelCases);
    const I = toQ(meterReading("A", c.main[1], c.main[0]));
    const I1 = toQ(meterReading("A", c.branch[1], c.branch[0]));
    const I2 = I.sub(I1);
    const misread = toQ(meterReading("A", other(c.main[1]), c.main[0])).sub(I1);
    return {
      ...quantityProblem({
        prompt: t(
          "Lamps $L_1$ and $L_2$ are in parallel. The left dial is the ammeter in the main line; the right dial is the ammeter in the branch with $L_1$. What is the current through $L_2$?",
          "灯 $L_1$、$L_2$ 并联。左边是干路上电流表的表盘，右边是 $L_1$ 所在支路上电流表的表盘。通过 $L_2$ 的电流是多少？",
        ),
        answer: I2,
        unit: "A",
        mistakes: distinct(I2, [
          { value: I.add(I1), why: t("The branch currents add up to the main current; subtract.", "各支路电流之和等于干路电流，应相减。") },
          { value: I1, why: t("Branches in parallel need not carry equal currents.", "并联支路的电流不一定相等。") },
          { value: misread, why: t("Read the main ammeter on the range it is wired to.", "干路电流表要按所接量程读数。") },
          { value: I, why: t("That is the main current, through both lamps.", "那是干路电流，是两灯电流之和。") },
        ]),
        solution: withCheck(
          t(
            `The main ammeter is on $0$–$${rangeOf("A", c.main[1])}\\ \\mathrm{A}$: $I = ${qty(I, "A")}$. The branch ammeter is on $0$–$${rangeOf("A", c.branch[1])}\\ \\mathrm{A}$: $I_1 = ${qty(I1, "A")}$. So $I_2 = I - I_1 = ${qty(I2, "A")}$.`,
            `干路电流表接 $0$～$${rangeOf("A", c.main[1])}\\ \\mathrm{A}$ 量程：$I = ${qty(I, "A")}$。支路电流表接 $0$～$${rangeOf("A", c.branch[1])}\\ \\mathrm{A}$ 量程：$I_1 = ${qty(I1, "A")}$。所以 $I_2 = I - I_1 = ${qty(I2, "A")}$。`,
          ),
          t(`$${show(I1)} + ${show(I2)} = ${show(I)}$, the main current. ✓`, `$${show(I1)} + ${show(I2)} = ${show(I)}$，等于干路电流。✓`),
        ),
      }),
      figure: dialAlt(
        "A",
        [
          { kind: "A", divisions: c.main[0], range: c.main[1] },
          { kind: "A", divisions: c.branch[0], range: c.branch[1] },
        ],
        ["A", "A₁"],
      ),
    };
  },
};

const seriesCases: readonly { readonly total: Dial; readonly first: Dial }[] = [
  { total: [12, "large"], first: [25, "small"] },
  { total: [18, "large"], first: [12, "large"] },
  { total: [24, "small"], first: [10, "small"] },
  { total: [20, "large"], first: [20, "small"] },
  { total: [9, "large"], first: [15, "small"] },
  { total: [28, "small"], first: [16, "small"] },
  { total: [24, "large"], first: [14, "large"] },
  { total: [6, "large"], first: [18, "small"] },
  { total: [25, "large"], first: [26, "small"] },
  { total: [12, "large"], first: [12, "small"] },
  { total: [30, "small"], first: [22, "small"] },
  { total: [16, "large"], first: [25, "small"] },
];

const seriesVoltages: KnowledgePointDef = {
  id: "voltages-in-the-series-circuit-experiment",
  title: t("Voltages in the series circuit", "串联电路中的电压"),
  explanation: t(
    `Lamps $L_1$ and $L_2$ are in series. A voltmeter is put in turn across $L_1$, across $L_2$ and across **both**. Many readings, with lamps of different ratings, give
$$U = U_1 + U_2:$$
the voltage across the whole series circuit is the sum of the voltages across its parts. In a **parallel** circuit, by contrast, every branch has the same voltage: $U = U_1 = U_2$.

On $0$–$3\\ \\mathrm{V}$ a small division is $0.1\\ \\mathrm{V}$, on $0$–$15\\ \\mathrm{V}$ it is $0.5\\ \\mathrm{V}$: the same needle position reads five times as much on the larger range.

> **Watch out.** Lamps of the **same** rating give $U_1 = U_2$, which is true only of them; use different lamps so as not to draw a wrong rule.`,
    `灯 $L_1$、$L_2$ 串联，把电压表依次接在 $L_1$ 两端、$L_2$ 两端和**两灯**两端。用规格不同的灯多次测量，得到
$$U = U_1 + U_2$$
即串联电路两端的总电压等于各部分电压之和。**并联**电路中则各支路两端电压相等：$U = U_1 = U_2$。

$0$～$3\\ \\mathrm{V}$ 量程每小格 $0.1\\ \\mathrm{V}$，$0$～$15\\ \\mathrm{V}$ 量程每小格 $0.5\\ \\mathrm{V}$，指针位置相同时，大量程的读数是小量程的五倍。

> **注意。** 两灯规格**相同**时 $U_1 = U_2$，这只是特例；要用规格不同的灯，才不会得出错误的规律。`,
  ),
  generate(rng): Problem {
    const c = rng.cycle(seriesCases);
    const U = toQ(meterReading("V", c.total[1], c.total[0]));
    const U1 = toQ(meterReading("V", c.first[1], c.first[0]));
    const U2 = U.sub(U1);
    const misread = toQ(meterReading("V", other(c.total[1]), c.total[0])).sub(U1);
    return {
      ...quantityProblem({
        prompt: t(
          "Lamps $L_1$ and $L_2$ are in series. The left dial is a voltmeter across both lamps; the right dial is a voltmeter across $L_1$. What is the voltage across $L_2$?",
          "灯 $L_1$、$L_2$ 串联。左边是接在两灯两端的电压表的表盘，右边是接在 $L_1$ 两端的电压表的表盘。$L_2$ 两端的电压是多少？",
        ),
        answer: U2,
        unit: "V",
        mistakes: distinct(U2, [
          { value: U.add(U1), why: t("The parts' voltages add up to the total; subtract.", "各部分电压之和等于总电压，应相减。") },
          { value: U1, why: t("Lamps in series need not have equal voltages.", "串联的两灯电压不一定相等。") },
          { value: misread, why: t("Read the left voltmeter on the range it is wired to.", "左边的电压表要按所接量程读数。") },
          { value: U, why: t("That is across both lamps.", "那是两灯两端的总电压。") },
        ]),
        solution: withCheck(
          t(
            `Across both lamps, on $0$–$${rangeOf("V", c.total[1])}\\ \\mathrm{V}$: $U = ${qty(U, "V")}$. Across $L_1$, on $0$–$${rangeOf("V", c.first[1])}\\ \\mathrm{V}$: $U_1 = ${qty(U1, "V")}$. So $U_2 = U - U_1 = ${qty(U2, "V")}$.`,
            `两灯两端，$0$～$${rangeOf("V", c.total[1])}\\ \\mathrm{V}$ 量程：$U = ${qty(U, "V")}$。$L_1$ 两端，$0$～$${rangeOf("V", c.first[1])}\\ \\mathrm{V}$ 量程：$U_1 = ${qty(U1, "V")}$。所以 $U_2 = U - U_1 = ${qty(U2, "V")}$。`,
          ),
          t(`$${show(U1)} + ${show(U2)} = ${show(U)}$, the total. ✓`, `$${show(U1)} + ${show(U2)} = ${show(U)}$，等于总电压。✓`),
        ),
      }),
      figure: dialAlt(
        "V",
        [
          { kind: "V", divisions: c.total[0], range: c.total[1] },
          { kind: "V", divisions: c.first[0], range: c.first[1] },
        ],
        ["V", "V₁"],
      ),
    };
  },
};

const circuitMethodBank: readonly Situation[] = [
  {
    q: t(
      "In the series circuit experiment a student uses two identical lamps and finds $U_1 = U_2$. What is wrong with concluding that series lamps always share the voltage equally?",
      "串联电路实验中，某同学用两个相同的灯，测得 $U_1 = U_2$。由此得出“串联各灯电压总相等”有什么问题？",
    ),
    a: t("Identical lamps are a special case; lamps of different ratings must be tried", "相同的灯是特例，要换用规格不同的灯"),
    wrong: [
      {
        text: t("Nothing: the conclusion is right", "没有问题，结论正确"),
        why: t("Different lamps take different voltages.", "规格不同的灯分得的电压不同。"),
      },
      {
        text: t("The voltmeter should have been on the larger range", "电压表应接大量程"),
        why: t("The range is not the problem.", "问题不在量程。"),
      },
    ],
    reason: t(
      "The rule must hold for **any** lamps; identical ones hide the general rule $U = U_1 + U_2$.",
      "规律必须对**任意**灯成立，相同的灯掩盖了一般规律 $U = U_1 + U_2$。",
    ),
  },
  {
    q: t("Why is the experiment repeated several times with different lamps?", "为什么要换用不同规格的灯多次实验？"),
    a: t("To find a general rule and avoid a chance result", "为了得出普遍规律，避免偶然性"),
    wrong: [
      {
        text: t("To average the readings and reduce error", "取平均值减小误差"),
        why: t("The aim is a rule, not one quantity's value.", "目的是找规律，不是测一个量。"),
      },
      {
        text: t("Because a lamp may burn out", "因为灯可能烧坏"),
        why: t("That is not the reason for repeating.", "这不是重复实验的理由。"),
      },
    ],
    reason: t(
      "An inquiry repeats under **different conditions** so that its conclusion is general.",
      "探究实验要在**不同条件**下重复，使结论具有普遍性。",
    ),
  },
  {
    q: t(
      'After measuring the voltage across $L_1$ with the voltmeter\'s "−" at point A and "+" at point B, a student moves only the wire from A to C to measure across $L_2$ (C being beyond $L_2$, so the meter is across BC). What happens?',
      "测完 $L_1$ 两端电压（“−”接 A、“+”接 B）后，某同学只把接 A 的导线改接到 C，想测 $L_2$ 两端电压（电压表接在 B、C 间）。会出现什么情况？",
    ),
    a: t("The needle turns backwards: the terminals are reversed", "指针反偏：正负接线柱接反了"),
    wrong: [
      { text: t("It reads correctly", "能正确读数"), why: t('Current now enters at "−".', "现在电流从“−”接线柱流入了。") },
      {
        text: t("The lamp goes out", "灯熄灭"),
        why: t("A voltmeter across a lamp does not stop its current.", "电压表并联在灯两端不会使灯熄灭。"),
      },
    ],
    reason: t(
      'B is the higher-potential end of $L_1$ but the lower end of $L_2$\'s connection here, so current enters the "−" terminal and the needle **turns backwards**.',
      "B 对 $L_1$ 是电流流入端，此时对 $L_2$ 的接法却使电流从“−”接线柱流入，指针**反偏**。",
    ),
  },
  {
    q: t(
      "Before closing the switch, the student does not know how large the current will be. Which range of the ammeter should be used first?",
      "闭合开关前不知道电流大小，电流表应先用哪个量程？",
    ),
    a: t("The larger range, tried by a quick touch of the switch", "大量程，并用开关“试触”"),
    wrong: [
      {
        text: t("The smaller range, for accuracy", "小量程，读数更准"),
        why: t("A large current could damage it.", "电流过大会损坏电表。"),
      },
      { text: t("Either; it does not matter", "随便哪个都行"), why: t("The wrong one can damage the meter.", "选错可能损坏电表。") },
    ],
    reason: t(
      "**Try** on the larger range; if the needle moves little, change to the smaller range for a more precise reading.",
      "先用大量程**试触**，若偏转很小再换用小量程，读数更精确。",
    ),
  },
  {
    q: t(
      "When the switch is closed, the ammeter's needle swings hard to the right past the last mark. What is the likely cause?",
      "闭合开关，电流表指针迅速向右偏过最大刻度。可能的原因是？",
    ),
    a: t("The range is too small", "量程选小了"),
    wrong: [
      {
        text: t("The terminals are reversed", "正负接线柱接反"),
        why: t("Reversed terminals make it turn backwards.", "接反时指针向左反偏。"),
      },
      {
        text: t("The range is too large", "量程选大了"),
        why: t("A too-large range gives too small a deflection.", "量程过大，偏转会很小。"),
      },
    ],
    reason: t(
      "A needle **past the scale** means the current exceeds the range: use the larger one.",
      "指针**超过最大刻度**，说明电流超过量程，应换大量程。",
    ),
  },
  {
    q: t(
      "Before the switch is closed, the ammeter's needle is a little left of zero. What should be done?",
      "闭合开关前，电流表指针在零刻度线左侧一点。应怎样处理？",
    ),
    a: t("Turn the zero adjuster until the needle is on zero", "调节调零螺丝使指针指零"),
    wrong: [
      {
        text: t("Swap the terminals", "交换正负接线柱"),
        why: t("No current flows yet; the meter is not zeroed.", "此时没有电流，是没有调零。"),
      },
      { text: t("Subtract nothing; it does not matter", "不用管"), why: t("Every reading would then be wrong.", "那样每个读数都有误差。") },
    ],
    reason: t("With no current the needle must read zero: **zero** the meter first.", "没有电流时指针应指零，要先**调零**。"),
  },
  {
    q: t(
      'In the parallel circuit, the current in the $L_1$ branch is $0.3\\ \\mathrm{A}$ and in the $L_2$ branch $0.3\\ \\mathrm{A}$. A student concludes "branch currents are always equal". Why is this unsound?',
      "并联电路中，$L_1$ 支路电流 $0.3\\ \\mathrm{A}$，$L_2$ 支路电流 $0.3\\ \\mathrm{A}$。某同学得出“各支路电流总相等”，为什么不可靠？",
    ),
    a: t(
      "The two lamps were probably identical; with different lamps the branch currents differ",
      "两灯可能规格相同；换用不同的灯，支路电流就不同",
    ),
    wrong: [
      { text: t("Because the ammeter was not zeroed", "因为电流表没调零"), why: t("Nothing says so.", "并无此说明。") },
      {
        text: t("It is sound: parallel branches share current equally", "可靠，并联支路电流相等"),
        why: t("Parallel branches share the voltage, not the current.", "并联支路电压相等，电流不一定相等。"),
      },
    ],
    reason: t(
      "Equal branch currents come from **equal lamps**; the general rule is $I = I_1 + I_2$.",
      "支路电流相等是因为**灯相同**；一般规律是 $I = I_1 + I_2$。",
    ),
  },
  {
    q: t(
      "To measure the current in the main line of a parallel circuit, where is the ammeter put?",
      "要测并联电路干路中的电流，电流表应接在哪里？",
    ),
    a: t("In series, between the battery and the junction where the branches split", "串联在电源与分支点之间"),
    wrong: [
      { text: t("In series with $L_1$", "与 $L_1$ 串联"), why: t("That measures one branch.", "那测的是一条支路。") },
      {
        text: t("Across the battery", "并联在电源两端"),
        why: t("An ammeter across the battery short-circuits it.", "电流表并联在电源两端会造成短路。"),
      },
    ],
    reason: t(
      "An ammeter goes **in series** with what it measures; the main current flows before the branches split.",
      "电流表要与被测部分**串联**，干路电流在分支之前。",
    ),
  },
  {
    q: t(
      "In the series circuit, a student puts the ammeter first between the battery and $L_1$, then between $L_1$ and $L_2$, then after $L_2$. The readings are $0.24$, $0.24$ and $0.24\\ \\mathrm{A}$. What do they show?",
      "串联电路中，电流表先后接在电源与 $L_1$ 之间、$L_1$ 与 $L_2$ 之间、$L_2$ 之后，读数都是 $0.24\\ \\mathrm{A}$。说明了什么？",
    ),
    a: t("The current is the same everywhere in a series circuit", "串联电路中各处电流相等"),
    wrong: [
      {
        text: t("The lamps use up no current", "灯不消耗电流"),
        why: t("True, but the data show more: the same current everywhere.", "数据说明的是各处电流相同。"),
      },
      {
        text: t("The lamps are identical", "两灯规格相同"),
        why: t("Series currents are equal whatever the lamps.", "无论灯是否相同，串联电流都相等。"),
      },
    ],
    reason: t(
      "In a series circuit there is **one path**, so the same current flows through every point, whatever the lamps.",
      "串联电路只有**一条路径**，无论灯是否相同，各处电流都相等。",
    ),
  },
  {
    q: t(
      "In the parallel circuit, a voltmeter across $L_1$ reads $2.8\\ \\mathrm{V}$ and across $L_2$ also $2.8\\ \\mathrm{V}$, though the lamps differ. What does this show?",
      "并联电路中，$L_1$ 两端电压 $2.8\\ \\mathrm{V}$，$L_2$ 两端也是 $2.8\\ \\mathrm{V}$，两灯规格不同。说明了什么？",
    ),
    a: t("Branches in parallel have the same voltage", "并联电路各支路两端电压相等"),
    wrong: [
      {
        text: t("The lamps have the same resistance", "两灯电阻相同"),
        why: t("The lamps differ; the voltage is shared by the connection.", "两灯不同，电压相等是并联连接决定的。"),
      },
      {
        text: t("The voltmeter is faulty", "电压表坏了"),
        why: t("Equal readings are what parallel branches give.", "并联支路电压本来就相等。"),
      },
    ],
    reason: t(
      "Each branch connects across the **same two points**, so each has the same voltage.",
      "各支路都接在**同样两点**之间，电压相等。",
    ),
  },
  {
    q: t(
      "With the switch closed in the series circuit, both lamps are out; the voltmeter across $L_1$ reads nearly the battery's voltage. What is the fault?",
      "串联电路闭合开关后两灯都不亮，电压表接在 $L_1$ 两端示数接近电源电压。故障是？",
    ),
    a: t("$L_1$ is broken (open)", "$L_1$ 断路"),
    wrong: [
      {
        text: t("$L_1$ is short-circuited", "$L_1$ 短路"),
        why: t("Then $L_2$ would light and $L_1$ would read zero.", "那样 $L_2$ 会亮，$L_1$ 两端电压为零。"),
      },
      {
        text: t("$L_2$ is broken", "$L_2$ 断路"),
        why: t("Then the voltmeter across $L_1$ would read zero.", "那样接在 $L_1$ 两端的电压表示数为零。"),
      },
    ],
    reason: t(
      "With $L_1$ open, the voltmeter is connected to the battery through $L_2$ and reads almost the **whole voltage**.",
      "$L_1$ 断路时，电压表通过 $L_2$ 接在电源两端，示数接近**电源电压**。",
    ),
  },
  {
    q: t(
      "Why are the measurements recorded in a table with columns for each part and the whole?",
      "为什么要把各部分和整体的测量值记在表格的不同列中？",
    ),
    a: t("So that the parts can be compared with the whole in every run", "便于在每次实验中比较各部分与整体的关系"),
    wrong: [
      { text: t("Because the teacher asks", "因为老师要求"), why: t("A table has a purpose: comparison.", "表格的作用是便于比较。") },
      {
        text: t("To make the numbers more accurate", "使数据更准确"),
        why: t("A table organizes data; it does not change them.", "表格只是整理数据，不改变数据。"),
      },
    ],
    reason: t(
      "A table puts $I_1$, $I_2$ and $I$ (or $U_1$, $U_2$ and $U$) **side by side** so the rule shows in each row.",
      "表格把 $I_1$、$I_2$、$I$（或 $U_1$、$U_2$、$U$）**并列**，每一行都能看出规律。",
    ),
  },
];

const circuitMethod = bankKP(
  "method-of-the-circuit-experiments",
  t("Method, faults and conclusions", "实验方法、故障与结论"),
  t(
    `The two experiments find:
- **series**: the current is the same everywhere, $I = I_1 = I_2$, and the voltages add, $U = U_1 + U_2$;
- **parallel**: the currents add, $I = I_1 + I_2$, and every branch has the same voltage, $U = U_1 = U_2$.

Good method:
- zero the meter; try the larger range first; current enters at "+";
- use lamps of **different** ratings and repeat, so the rule is general and not a chance result;
- an ammeter goes in series, a voltmeter across.

> **Watch out.** Moving one lead of a voltmeter from one lamp to the next can reverse its terminals.`,
    `两个实验得出：
- **串联**：电流处处相等，$I = I_1 = I_2$；总电压等于各部分电压之和，$U = U_1 + U_2$；
- **并联**：干路电流等于各支路电流之和，$I = I_1 + I_2$；各支路两端电压相等，$U = U_1 = U_2$。

正确的方法：
- 电表要调零；先用大量程试触；电流从“+”接线柱流入；
- 用**规格不同**的灯多次实验，使规律具有普遍性，避免偶然性；
- 电流表串联，电压表并联。

> **注意。** 电压表只改接一根导线去测另一盏灯，可能使正负接线柱接反。`,
  ),
  circuitMethodBank,
  t("Ask whether the result would hold with any other lamps.", "想一想换成其他的灯结果是否仍成立。"),
);

/** seriesAndParallelExperimentMiddle is the topic of the required experiment on the currents and voltages of series and parallel circuits. */
export const seriesAndParallelExperimentMiddle: TopicDef = {
  id: "series-and-parallel-experiment-middle",
  title: t("The Experiment on Series and Parallel Circuits", "探究串联电路和并联电路中电流、电压的特点"),
  summary: t(
    "Read ammeters and voltmeters in series and parallel circuits, find the missing current or voltage, and judge the method and faults of the experiments.",
    "读出串、并联电路中电流表和电压表的示数，求出未知的电流或电压，判断实验方法与故障。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["voltage-middle"],
  encompasses: [],
  intro: t(
    `Two lamps, a battery, a switch and some wires can be joined in two ways: one after the other, or side by side. A meter moved around each circuit tells how the current divides and how the voltage is shared.

Each experiment is done several times with different lamps, so that what it finds is a rule of the circuit, not of one pair of lamps.`,
    `两盏灯、电池、开关和几根导线可以有两种连接方式：一个接一个，或者并排连接。把电表接到电路的不同位置，就能知道电流怎样分配、电压怎样分担。

每个实验都要换用不同规格的灯做多次，得出的才是电路的规律，而不只是某一对灯的情况。`,
  ),
  knowledgePoints: [parallelCurrents, seriesVoltages, circuitMethod],
};

// What decides the direction of an induced current

/**
 * coilFigure draws the induction experiment: a vertical coil with a bar magnet above it, N pole down, moving down
 * into it, and leads from the coil's ends to a centre-zero galvanometer with "+" and "−" terminals.
 */
function coilFigure(): string {
  const p: string[] = [svgOpen(420, 230)];
  const cx = 130;
  for (let i = 0; i <= 7; i++) {
    const y = 110 + i * 13;
    p.push(
      `<path d="M ${cx - 42} ${y} A 42 8 0 0 0 ${cx + 42} ${y}"/>`,
      `<path d="M ${cx - 42} ${y} A 42 8 0 0 1 ${cx + 42} ${y}" stroke-dasharray="3 3" stroke-opacity="0.5"/>`,
    );
  }
  p.push(`<line x1="${cx - 42}" y1="110" x2="${cx - 42}" y2="201"/><line x1="${cx + 42}" y1="110" x2="${cx + 42}" y2="201"/>`);
  p.push(`<rect x="${cx - 14}" y="12" width="28" height="36" fill="currentColor" fill-opacity="0.05"/>`);
  p.push(`<rect class="accent" x="${cx - 14}" y="48" width="28" height="36" fill="currentColor" fill-opacity="0.25"/>`);
  p.push(
    `<text x="${cx}" y="35" stroke="none" fill="currentColor">S</text><text x="${cx}" y="71" stroke="none" fill="currentColor">N</text>`,
  );
  p.push(
    `<g class="action" stroke-width="2"><line x1="${cx + 30}" y1="30" x2="${cx + 30}" y2="68"/><polygon points="${cx + 30},78 ${cx + 25},68 ${cx + 35},68" fill="currentColor" stroke="none"/></g>`,
  );
  p.push(`<text x="${cx + 44}" y="56" stroke="none" fill="currentColor" font-style="italic">v</text>`);
  const gx = 320;
  const gy = 115;
  p.push(`<polyline points="${cx + 42},110 ${cx + 70},110 ${cx + 70},200 ${gx - 20},200 ${gx - 20},${gy + 56}"/>`);
  p.push(`<polyline points="${cx + 42},201 ${cx + 42},222 ${gx + 20},222 ${gx + 20},${gy + 56}"/>`);
  p.push(`<circle cx="${gx}" cy="${gy}" r="40"/>`, `<rect x="${gx - 36}" y="${gy + 38}" width="72" height="16"/>`);
  for (let k = -4; k <= 4; k++) {
    const a = (k * 12 * Math.PI) / 180;
    const x1 = r2(gx + 30 * Math.sin(a));
    const y1 = r2(gy + 10 - 30 * Math.cos(a));
    const x2 = r2(gx + (k === 0 ? 22 : 25) * Math.sin(a));
    const y2 = r2(gy + 10 - (k === 0 ? 22 : 25) * Math.cos(a));
    p.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="1"/>`);
  }
  p.push(`<line class="result" x1="${gx}" y1="${gy + 10}" x2="${gx}" y2="${gy - 22}" stroke-width="2"/>`);
  p.push(`<circle cx="${gx}" cy="${gy + 10}" r="2.5" fill="currentColor"/>`);
  p.push(`<text x="${gx}" y="${gy + 30}" stroke="none" fill="currentColor" font-style="italic">G</text>`);
  p.push(
    `<circle cx="${gx - 20}" cy="${gy + 56}" r="3" fill="currentColor"/><circle cx="${gx + 20}" cy="${gy + 56}" r="3" fill="currentColor"/>`,
  );
  p.push(
    `<text x="${gx - 34}" y="${gy + 74}" stroke="none" fill="currentColor">+</text><text x="${gx + 34}" y="${gy + 74}" stroke="none" fill="currentColor">−</text>`,
  );
  p.push("</svg>");
  return p.join("");
}

const coilAlt = fig(
  coilFigure(),
  "The induction experiment: a bar magnet, N pole down, moves down into a vertical coil, arrow v. Leads from the coil's two ends go to a galvanometer with its zero in the middle of the scale and terminals marked + and −.",
  "电磁感应实验：条形磁体 N 极朝下，沿箭头 v 向下插入竖直放置的线圈。线圈两端的导线接到零点在刻度中央的灵敏电流计上，接线柱标有 + 和 −。",
);

const calibrationBank: readonly Situation[] = [
  {
    q: t(
      "Before the magnet is moved, why must the student find which way the needle turns for a known current?",
      "移动磁体之前，为什么要先弄清电流方向与指针偏转方向的关系？",
    ),
    a: t("So that the needle's deflection tells the direction of the induced current", "这样才能由指针偏转判断感应电流的方向"),
    wrong: [
      {
        text: t("To check that the galvanometer is zeroed", "检查电流计是否调零"),
        why: t("Zeroing is a different check.", "调零是另一回事。"),
      },
      {
        text: t("To measure the size of the induced current", "测感应电流的大小"),
        why: t("The experiment is about direction.", "本实验研究的是方向。"),
      },
    ],
    reason: t(
      'The needle only says "left" or "right"; the calibration turns that into "current entering + " or "entering −".',
      "指针只显示“左偏”或“右偏”，只有先确定偏转方向与电流方向的关系，才能知道电流从哪个接线柱流入。",
    ),
  },
  {
    q: t(
      "To find which way the needle turns, a student connects a dry cell to the galvanometer. What must be in the circuit as well?",
      "为了确定指针偏转方向，用一节干电池接电流计时，电路中还必须串联什么？",
    ),
    a: t("A large protective resistor, and the switch only touched briefly", "一个阻值很大的保护电阻，并且只能试触"),
    wrong: [
      {
        text: t("Nothing else", "不需要别的"),
        why: t("A cell alone would drive far too large a current through the sensitive meter.", "只接电池，电流会远超灵敏电流计的量程。"),
      },
      { text: t("An ammeter in parallel", "并联一个电流表"), why: t("That does not limit the current.", "那并不能限制电流。") },
    ],
    reason: t(
      "A galvanometer measures tiny currents; a **large resistor** in series keeps the current small, and a brief touch limits the risk.",
      "灵敏电流计只能通过很小的电流，要串联**大电阻**限流，并采用试触。",
    ),
  },
  {
    q: t(
      "Besides the needle's rule, what else must be known to find the direction of the coil's magnetic field from the needle?",
      "除了指针的偏转规律，要由指针判断线圈中感应电流的磁场方向，还必须知道什么？",
    ),
    a: t("Which way the wire is wound on the coil", "线圈导线的绕向"),
    wrong: [
      { text: t("The number of turns", "线圈匝数"), why: t("The turns change the size, not the direction.", "匝数影响大小，不影响方向。") },
      { text: t("The magnet's mass", "磁体的质量"), why: t("Mass does not decide the direction.", "质量与方向无关。") },
    ],
    reason: t(
      "The current's direction in the wire gives the coil's field only through the **winding**, by the right-hand rule.",
      "要由导线中的电流方向判断线圈的磁场方向，必须知道**绕向**，再用安培定则。",
    ),
  },
  {
    q: t("Why is a galvanometer with its zero in the middle of the scale used?", "为什么要用零刻度在中央的灵敏电流计？"),
    a: t("Its needle can turn either way, showing either direction of current", "指针可以向两侧偏转，能显示两种电流方向"),
    wrong: [
      { text: t("It is more accurate", "它更准确"), why: t("The middle zero is about direction.", "零点在中央是为了显示方向。") },
      { text: t("It can measure larger currents", "它能测更大的电流"), why: t("It measures tiny currents.", "它测的是微小电流。") },
    ],
    reason: t(
      "The induced current reverses from run to run; a **centre-zero** meter shows both directions.",
      "感应电流方向会改变，**零点在中央**的电流计能显示两个方向。",
    ),
  },
  {
    q: t(
      'In the calibration, current entering the "+" terminal turns the needle to the right. During a run the needle turns left. What does this say?',
      "试触时，电流从“+”接线柱流入，指针向右偏。某次实验中指针向左偏，说明什么？",
    ),
    a: t('The induced current enters the galvanometer at "−"', "感应电流从“−”接线柱流入电流计"),
    wrong: [
      {
        text: t('The induced current enters at "+"', "感应电流从“+”接线柱流入"),
        why: t("That turns the needle right.", "那会使指针右偏。"),
      },
      { text: t("There is no current", "没有电流"), why: t("A deflection means a current.", "指针偏转说明有电流。") },
    ],
    reason: t(
      "The needle turns the **other way** from the calibration, so the current enters the **other** terminal.",
      "偏转方向与试触时**相反**，电流从**另一个**接线柱流入。",
    ),
  },
  {
    q: t("Why is the experiment done with the magnet moved quickly in and out?", "为什么实验中要较快地插入和拔出磁体？"),
    a: t("A faster change of flux gives a larger current and a clearer deflection", "磁通量变化越快，感应电流越大，偏转越明显"),
    wrong: [
      {
        text: t("A fast magnet changes the direction", "快速运动会改变电流方向"),
        why: t("The speed changes the size, not the direction.", "速度影响大小，不影响方向。"),
      },
      {
        text: t("A slow magnet gives no current", "慢了就没有电流"),
        why: t("Any change of flux gives a current; slow gives a small one.", "只要磁通量变化就有电流，慢只是电流小。"),
      },
    ],
    reason: t(
      "The emf grows with the **rate** of change of flux; quick motion makes the needle move clearly.",
      "感应电动势与磁通量的**变化率**有关，快速运动使偏转明显。",
    ),
  },
  {
    q: t("With the magnet held still inside the coil, the needle reads zero. Why?", "磁体静止在线圈中时，指针指零。为什么？"),
    a: t("The flux through the coil is not changing", "穿过线圈的磁通量不变"),
    wrong: [
      {
        text: t("The field inside the coil is zero", "线圈中磁场为零"),
        why: t("The field is strong there; it is just steady.", "线圈中磁场很强，只是不变。"),
      },
      { text: t("The circuit is open", "电路断开了"), why: t("It is the same closed circuit as before.", "电路仍是闭合的。") },
    ],
    reason: t(
      "A current is induced only while the flux **changes**; a steady flux, however large, induces nothing.",
      "只有磁通量**变化**时才产生感应电流；磁通量再大，不变也没有电流。",
    ),
  },
  {
    q: t("A student records each run in a table. Which columns does the table need?", "每次实验都记入表格。表格需要哪些项目？"),
    a: t(
      "The magnet's pole and motion, the needle's direction, the current's direction in the coil and the directions of the magnet's field and the induced field",
      "磁体的磁极和运动情况、指针偏转方向、线圈中电流方向、磁体磁场方向和感应电流磁场方向",
    ),
    wrong: [
      {
        text: t("Only the needle's direction", "只记指针偏转方向"),
        why: t("The rule relates the induced field to the change of the magnet's field.", "规律要把感应电流的磁场与原磁场的变化联系起来。"),
      },
      {
        text: t("The size of the deflection and the speed", "偏转大小和速度"),
        why: t("This experiment is about direction.", "本实验研究的是方向。"),
      },
    ],
    reason: t(
      "The rule appears only when the **induced field** is set beside the **change** of the magnet's field in every run.",
      "只有把每次的**感应电流磁场**与原磁场的**变化**并列，才能看出规律。",
    ),
  },
  {
    q: t(
      "Why is the coil's induced current turned into a magnetic field in the analysis, rather than left as a current?",
      "分析时，为什么要把线圈中的感应电流转化为它的磁场来看？",
    ),
    a: t("So that it can be compared with the magnet's field and its change", "以便与磁体的磁场及其变化相比较"),
    wrong: [
      { text: t("Because the current cannot be measured", "因为电流无法测量"), why: t("The galvanometer shows it.", "电流计能显示电流。") },
      { text: t("Because the field is larger", "因为磁场更大"), why: t("Size is not the reason.", "与大小无关。") },
    ],
    reason: t(
      'Currents and fields are different things; turning the current into a **field** puts both on the same footing, and the rule "the induced field opposes the change" appears.',
      "电流和磁场不是同一类量，把感应电流转化为**磁场**，才能与原磁场比较，得出“感应电流的磁场阻碍原磁场变化”的规律。",
    ),
  },
  {
    q: t("The galvanometer is placed far from the magnet. Why?", "为什么要把电流计放得离磁体远一些？"),
    a: t("So that the magnet's field does not move the needle directly", "避免磁体的磁场直接使指针偏转"),
    wrong: [
      { text: t("So that the wires are longer", "使导线更长"), why: t("Longer wires are not the aim.", "导线长不是目的。") },
      {
        text: t("To reduce the induced current", "减小感应电流"),
        why: t("The distance does not change the coil's current.", "距离不影响线圈中的电流。"),
      },
    ],
    reason: t(
      "A galvanometer contains a magnet and coil of its own; a nearby **magnet** would disturb it.",
      "电流计内部有磁体和线圈，附近的**磁体**会干扰它。",
    ),
  },
  {
    q: t(
      "In one run the needle hardly moves though the magnet is pushed in. Which is a likely cause?",
      "某次快速插入磁体，指针几乎不动。可能的原因是？",
    ),
    a: t("A loose connection, leaving the circuit open", "接线松动，电路断开"),
    wrong: [
      { text: t("The magnet was pushed in too fast", "磁体插入太快"), why: t("Faster gives a larger current.", "越快电流越大。") },
      { text: t("The coil has too many turns", "线圈匝数太多"), why: t("More turns give more emf.", "匝数多，电动势更大。") },
    ],
    reason: t(
      "An induced current needs a **closed** circuit; check every connection first.",
      "感应电流要求电路**闭合**，应先检查各接线处。",
    ),
  },
  {
    q: t(
      "Instead of moving the magnet, a student keeps the magnet still and lifts the coil away from it. Does the needle move?",
      "不动磁体，而把线圈从磁体处拿开，指针会偏转吗？",
    ),
    a: t("Yes, as when the magnet is pulled out", "会，与拔出磁体时相同"),
    wrong: [
      { text: t("No, the magnet must move", "不会，必须是磁体动"), why: t("Only relative motion counts.", "只看相对运动。") },
      {
        text: t("Yes, as when the magnet is pushed in", "会，与插入磁体时相同"),
        why: t("The flux decreases here, as in pulling out.", "这时磁通量减小，与拔出相同。"),
      },
    ],
    reason: t(
      "The flux through the coil **decreases** either way: only the **relative** motion matters.",
      "两种情况穿过线圈的磁通量都**减小**，只看**相对**运动。",
    ),
  },
];

const calibration = bankKP(
  "preparing-the-induced-current-experiment",
  t("Preparing the experiment and reading the needle", "实验准备与指针的判读"),
  t(
    `A coil is joined to a **centre-zero galvanometer**, and a bar magnet is moved into and out of it.

{{figure 0}}

Before the runs:
- **calibrate** the needle: with a dry cell and a large protective resistor, touch the circuit briefly and note which way the needle turns when current enters "+";
- note the coil's **winding**, so that the current's direction gives the coil's field by the right-hand rule;
- keep the galvanometer away from the magnet.

In each run record the magnet's pole and motion, the needle, the current in the coil, the magnet's field through the coil and whether its flux grows or shrinks, and the field of the induced current.

> **Watch out.** No current flows while the magnet rests in the coil: only a **changing** flux induces a current.`,
    `线圈接在**零刻度在中央的灵敏电流计**上，把条形磁体插入或拔出线圈。

{{figure 0}}

实验前：
- **确定偏转规律**：用一节干电池串联大电阻，试触，记下电流从“+”流入时指针偏向哪一侧；
- 弄清线圈的**绕向**，才能由电流方向用安培定则判断线圈的磁场方向；
- 电流计要远离磁体。

每次实验记录磁体的磁极和运动、指针偏转、线圈中电流的方向、穿过线圈的原磁场方向及磁通量增大还是减小，以及感应电流的磁场方向。

> **注意。** 磁体静止在线圈中时没有电流：只有**变化**的磁通量才产生感应电流。`,
  ),
  calibrationBank,
  t("Ask what the needle by itself can and cannot tell.", "想一想指针本身能说明什么、不能说明什么。"),
  [coilAlt],
);

type Pole = "n" | "s" | "none";
const poleCategories: Record<Pole, Category> = {
  n: {
    name: t("An N pole at the coil's top end", "线圈上端为 N 极"),
    not: t("Here the induced field does not point up out of the coil's top.", "这里感应电流的磁场在线圈上端不是向外（向上）的。"),
  },
  s: {
    name: t("An S pole at the coil's top end", "线圈上端为 S 极"),
    not: t("Here the induced field does not point down into the coil's top.", "这里感应电流的磁场在线圈上端不是向里（向下）的。"),
  },
  none: {
    name: t("No induced current", "没有感应电流"),
    not: t("Here the flux through the coil changes, so a current flows.", "这里穿过线圈的磁通量在变化，有感应电流。"),
  },
};

const poleCases: readonly Case<Pole>[] = [
  {
    q: t("A magnet's N pole is pushed down into the coil from above.", "磁体的 N 极从上方向下插入线圈。"),
    k: "n",
    reason: t(
      "The downward flux grows; the induced field points **up**, making the top an **N** pole that repels the approaching N.",
      "向下的磁通量增大，感应电流的磁场向**上**，上端为 **N** 极，排斥靠近的 N 极。",
    ),
  },
  {
    q: t("A magnet's N pole, resting in the coil's top, is pulled up and out.", "放在线圈上端的磁体 N 极向上拔出。"),
    k: "s",
    reason: t(
      "The downward flux shrinks; the induced field points **down** to keep it, making the top an **S** pole that attracts the leaving N.",
      "向下的磁通量减小，感应电流的磁场向**下**，上端为 **S** 极，吸引离开的 N 极。",
    ),
  },
  {
    q: t("A magnet's S pole is pushed down into the coil from above.", "磁体的 S 极从上方向下插入线圈。"),
    k: "s",
    reason: t(
      "The magnet's field near its S pole points up into the S; upward flux grows, so the induced field points **down**: the top is an **S** pole, repelling the S.",
      "S 极附近磁场指向 S 极，即穿过线圈向上，向上的磁通量增大，感应电流的磁场向**下**，上端为 **S** 极，排斥 S 极。",
    ),
  },
  {
    q: t("A magnet's S pole, resting in the coil's top, is pulled up and out.", "放在线圈上端的磁体 S 极向上拔出。"),
    k: "n",
    reason: t(
      "Upward flux shrinks; the induced field points **up** to keep it: the top is an **N** pole, attracting the leaving S.",
      "向上的磁通量减小，感应电流的磁场向**上**，上端为 **N** 极，吸引离开的 S 极。",
    ),
  },
  {
    q: t("A magnet rests inside the coil, N pole down.", "磁体 N 极朝下，静止在线圈中。"),
    k: "none",
    reason: t("The flux is steady: **no** current.", "磁通量不变，**没有**感应电流。"),
  },
  {
    q: t(
      "The magnet is held still above the coil, N pole down, and the coil is lifted up towards it.",
      "磁体 N 极朝下静止在线圈上方，把线圈向上移近磁体。",
    ),
    k: "n",
    reason: t(
      "Relative to the coil the N pole approaches, as if pushed in: the top is an **N** pole.",
      "相对线圈，N 极在靠近，与插入相同，上端为 **N** 极。",
    ),
  },
  {
    q: t(
      "The magnet is held still above the coil, S pole down, and the coil is moved down away from it.",
      "磁体 S 极朝下静止在线圈上方，把线圈向下移离磁体。",
    ),
    k: "n",
    reason: t(
      "Relative to the coil the S pole recedes: upward flux shrinks, the induced field points **up**: an **N** pole at the top.",
      "相对线圈，S 极在远离，向上的磁通量减小，感应电流的磁场向**上**，上端为 **N** 极。",
    ),
  },
  {
    q: t("The magnet, N pole down, and the coil move down together at the same speed.", "磁体（N 极朝下）与线圈以相同速度一起向下运动。"),
    k: "none",
    reason: t("There is no relative motion and the flux does not change: **no** current.", "没有相对运动，磁通量不变，**没有**感应电流。"),
  },
  {
    q: t("A magnet's N pole is pushed up into the coil from below.", "磁体的 N 极从下方向上插入线圈。"),
    k: "s",
    reason: t(
      "Upward flux from the N pole grows; the induced field points **down**, out of the bottom as an N pole to repel it, so the top is an **S** pole.",
      "N 极向上插入，向上的磁通量增大，感应电流的磁场向**下**，下端为 N 极排斥磁体，上端为 **S** 极。",
    ),
  },
  {
    q: t("A magnet's S pole is pushed up into the coil from below.", "磁体的 S 极从下方向上插入线圈。"),
    k: "n",
    reason: t(
      "The field near the S pole points down into it, so downward flux grows; the induced field points **up**: the bottom is an S pole repelling it and the top an **N** pole.",
      "S 极附近磁场指向 S 极，向下的磁通量增大，感应电流的磁场向**上**，下端为 S 极排斥磁体，上端为 **N** 极。",
    ),
  },
  {
    q: t(
      "A magnet, N pole down, falls right through the coil; consider the moment it is entering the top.",
      "磁体 N 极朝下穿过线圈下落，考虑它刚进入线圈上端时。",
    ),
    k: "n",
    reason: t(
      "Entering, the downward flux grows: the top is an **N** pole, slowing the fall.",
      "进入时向下的磁通量增大，上端为 **N** 极，阻碍下落。",
    ),
  },
  {
    q: t(
      "A magnet, N pole down, falls right through the coil; consider the moment it is leaving the bottom.",
      "磁体 N 极朝下穿过线圈下落，考虑它正从线圈下端离开时。",
    ),
    k: "s",
    reason: t(
      "Leaving, the downward flux shrinks; the induced field points **down**: the top is an **S** pole, the bottom an N pole attracting the leaving S end.",
      "离开时向下的磁通量减小，感应电流的磁场向**下**，上端为 **S** 极，下端为 N 极吸引离开的 S 端。",
    ),
  },
];

const inducedPole: KnowledgePointDef = {
  id: "field-of-the-induced-current",
  title: t("The field of the induced current", "感应电流的磁场方向"),
  explanation: t(
    `From the needle and the winding, each run gives the direction of the **induced current's field** in the coil. Set beside the magnet's field, the runs show:
- when the flux through the coil **grows**, the induced field points **against** the magnet's field;
- when it **shrinks**, the induced field points **along** it;
- when it does not change, there is no current.

Seen as poles: the coil's end facing an **approaching** magnet takes the **same** pole and repels it; the end facing a **leaving** magnet takes the **opposite** pole and attracts it. Lenz's law sums it up: the induced current's field **opposes the change** of flux.

> **Watch out.** "Opposes the change" is not "opposes the field": a shrinking flux is kept up, not cancelled.`,
    `由指针偏转和绕向，每次实验都能得出线圈中**感应电流磁场**的方向。与原磁场比较，各次实验说明：
- 穿过线圈的磁通量**增大**时，感应电流的磁场与原磁场方向**相反**；
- 磁通量**减小**时，两者方向**相同**；
- 磁通量不变时，没有感应电流。

从磁极看：磁体**靠近**时，线圈对着它的一端是**同名**磁极，相互排斥；磁体**远离**时，那一端是**异名**磁极，相互吸引。楞次定律概括为：感应电流的磁场总要**阻碍引起感应电流的磁通量的变化**。

> **注意。** “阻碍变化”不是“阻碍原磁场”：磁通量减小时，感应电流的磁场是维持它，而不是抵消它。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      poleCategories,
      poleCases,
      t(
        "Does the flux grow or shrink? The coil's facing end repels an approaching pole and attracts a leaving one.",
        "磁通量是增大还是减小？线圈对着磁体的一端：来则排斥，去则吸引。",
      ),
    ),
};

const conclusionBank: readonly Situation[] = [
  {
    q: t(
      "In four runs, the induced field is opposite to the magnet's field whenever the magnet goes in and the same whenever it comes out. What is the conclusion?",
      "四次实验中，磁体插入时感应电流的磁场总与原磁场相反，拔出时总相同。结论是什么？",
    ),
    a: t("The induced current's field opposes the change of the flux", "感应电流的磁场阻碍磁通量的变化"),
    wrong: [
      {
        text: t("The induced field always opposes the magnet's field", "感应电流的磁场总与原磁场相反"),
        why: t("On pulling out it is the same as the magnet's.", "拔出时两者方向相同。"),
      },
      {
        text: t("The induced field depends only on the pole used", "感应电流的磁场只与所用磁极有关"),
        why: t("In and out with the same pole give opposite fields.", "同一磁极插入和拔出时方向相反。"),
      },
    ],
    reason: t(
      "Growing flux, opposite field; shrinking flux, same field: both **oppose the change**. This is Lenz's law.",
      "增大时反向、减小时同向，都在**阻碍变化**，这就是楞次定律。",
    ),
  },
  {
    q: t("Pushing the magnet into the coil, the student feels a slight push back. Why?", "把磁体插入线圈时，手感到有一点阻力。为什么？"),
    a: t("The coil's facing end is the same pole as the magnet and repels it", "线圈对着磁体的一端与磁体是同名磁极，相互排斥"),
    wrong: [
      {
        text: t("The coil is made of iron", "线圈是铁做的"),
        why: t("The coil is copper; the force comes from the current.", "线圈是铜线，力来自感应电流。"),
      },
      {
        text: t("Air resistance in the coil", "线圈中的空气阻力"),
        why: t("Air resistance is tiny and does not depend on the circuit.", "空气阻力很小，且与电路无关。"),
      },
    ],
    reason: t(
      "The induced current makes the coil a magnet that **repels** the approaching pole: the opposition is felt as a force.",
      "感应电流使线圈成为磁体，**排斥**靠近的磁极，阻碍表现为力。",
    ),
  },
  {
    q: t(
      "If the coil's circuit is broken, does the student still feel the push back when the magnet goes in?",
      "若线圈电路断开，插入磁体时还会感到阻力吗？",
    ),
    a: t("No: there is an emf but no current, so no force", "不会：有感应电动势但没有电流，就没有力"),
    wrong: [
      {
        text: t("Yes, the same", "会，一样"),
        why: t("The force comes from the current, which needs a closed circuit.", "力来自电流，电流需要闭合电路。"),
      },
      { text: t("Yes, larger", "会，更大"), why: t("Without a current there is no force at all.", "没有电流就没有力。") },
    ],
    reason: t(
      "An **open** coil still has an emf, but no current flows and so no magnetic force acts.",
      "电路**断开**时仍有感应电动势，但没有电流，就没有磁场力。",
    ),
  },
  {
    q: t("Where does the electrical energy of the induced current come from?", "感应电流的电能从哪里来？"),
    a: t("From the work the hand does against the opposing force", "来自手克服阻碍作用所做的功"),
    wrong: [
      {
        text: t("From the magnet's magnetism, which weakens", "来自磁体的磁性，磁性会减弱"),
        why: t("The magnet is not used up.", "磁体并不会被消耗。"),
      },
      { text: t("From the galvanometer", "来自电流计"), why: t("The meter has no source.", "电流计没有电源。") },
    ],
    reason: t(
      "Lenz's law is energy conservation: the hand does **work** against the repulsion, and that work becomes electrical energy.",
      "楞次定律体现了能量守恒：手克服排斥力**做功**，转化为电能。",
    ),
  },
  {
    q: t(
      "Suppose the induced field **helped** the change instead of opposing it. What would follow?",
      "假如感应电流的磁场不是阻碍而是“帮助”磁通量的变化，会怎样？",
    ),
    a: t(
      "A magnet nudged into the coil would be pulled in faster and faster, making energy from nothing",
      "磁体稍一插入就会被越吸越快，凭空产生能量",
    ),
    wrong: [
      { text: t("Nothing different", "没有区别"), why: t("The force on the magnet would reverse.", "磁体受力方向会相反。") },
      {
        text: t("The current would be zero", "电流为零"),
        why: t("There would be a current, and it would feed itself.", "仍有电流，而且会自我加强。"),
      },
    ],
    reason: t(
      "It would violate **conservation of energy**; so the induced current must oppose.",
      "那会违反**能量守恒定律**，所以感应电流必然阻碍变化。",
    ),
  },
  {
    q: t("Which short phrase sums up the forces between the coil and the magnet?", "哪句话概括了线圈与磁体之间的相互作用？"),
    a: t('"Repel what comes, attract what goes"', "“来拒去留”"),
    wrong: [
      { text: t('"Attract what comes, repel what goes"', "“来吸去推”"), why: t("That would help the motion.", "那是帮助运动。") },
      { text: t('"Always repel"', "“总是排斥”"), why: t("A leaving magnet is attracted.", "磁体离开时是吸引。") },
    ],
    reason: t(
      "An approaching magnet is **repelled**, a leaving one **attracted**: both oppose the relative motion.",
      "靠近时**排斥**，远离时**吸引**，都阻碍相对运动。",
    ),
  },
  {
    q: t("Which short phrase sums up the fields?", "哪句话概括了磁场之间的关系？"),
    a: t('"Opposite when growing, the same when shrinking"', "“增反减同”"),
    wrong: [
      {
        text: t('"The same when growing, opposite when shrinking"', "“增同减反”"),
        why: t("That would help the change.", "那是帮助变化。"),
      },
      { text: t('"Always opposite"', "“总是相反”"), why: t("A shrinking flux gives the same direction.", "磁通量减小时方向相同。") },
    ],
    reason: t(
      "Growing flux, induced field **opposite**; shrinking, the **same**.",
      "磁通量增大时感应电流的磁场与原磁场**相反**，减小时**相同**。",
    ),
  },
  {
    q: t(
      "A student pushes the N pole in quickly and then slowly. What is the same in both runs?",
      "先快后慢两次插入 N 极，两次实验中什么相同？",
    ),
    a: t("The direction of the deflection", "指针偏转的方向"),
    wrong: [
      { text: t("The size of the deflection", "偏转的大小"), why: t("Faster gives a larger current.", "越快电流越大。") },
      { text: t("Nothing", "都不同"), why: t("The flux grows both times, so the direction is the same.", "两次磁通量都增大，方向相同。") },
    ],
    reason: t(
      "The **direction** depends on whether the flux grows or shrinks; the **speed** changes only the size.",
      "**方向**取决于磁通量增大还是减小，**快慢**只影响大小。",
    ),
  },
  {
    q: t(
      "To show that the conclusion does not depend on the pole, which runs must the table include?",
      "要说明结论与磁极无关，表格中必须包括哪些实验？",
    ),
    a: t("Runs with the N pole and with the S pole, each pushed in and pulled out", "N 极和 S 极各插入、拔出一次"),
    wrong: [
      {
        text: t("The N pole pushed in four times", "N 极插入四次"),
        why: t("That tests neither the other pole nor pulling out.", "既没有检验另一极，也没有检验拔出。"),
      },
      { text: t("Only the S pole pulled out", "只拔出 S 极"), why: t("One run cannot give a general rule.", "一次实验不能得出普遍规律。") },
    ],
    reason: t(
      "Four runs, **both poles**, **in and out**, cover every combination of the field's direction and the change.",
      "**两种磁极**、**插入和拔出**共四次，覆盖了原磁场方向与变化的所有组合。",
    ),
  },
  {
    q: t(
      "In the experiment the coil's field is found from the current by the right-hand rule. Which rule then gives the current's direction from a known change, in reverse?",
      "实验中用安培定则由电流判断线圈的磁场。反过来，已知磁通量变化求电流方向时，应怎样做？",
    ),
    a: t(
      "Find the induced field by Lenz's law, then the current from it by the right-hand rule",
      "先用楞次定律判断感应电流的磁场，再用安培定则判断电流方向",
    ),
    wrong: [
      {
        text: t("Use the left-hand rule on the magnet", "对磁体用左手定则"),
        why: t("The left-hand rule gives forces on currents.", "左手定则判断的是通电导线受的力。"),
      },
      { text: t('The current always enters at "+"', "电流总从“+”流入"), why: t("That depends on the change.", "这取决于磁通量的变化。") },
    ],
    reason: t(
      "**Lenz's law** gives the induced field; the **right-hand rule** turns it into the current's direction around the coil.",
      "先由**楞次定律**确定感应电流的磁场，再由**安培定则**确定线圈中电流方向。",
    ),
  },
  {
    q: t(
      "A ring of aluminium hangs on a thread. A magnet's N pole is pushed towards it quickly. What does the ring do?",
      "用细线悬挂一个铝环，把磁体 N 极迅速靠近它。铝环会怎样？",
    ),
    a: t("Swings away from the magnet", "向远离磁体的方向摆动"),
    wrong: [
      { text: t("Swings towards the magnet", "向磁体方向摆动"), why: t("That is for a magnet moved away.", "那是磁体远离时的情况。") },
      {
        text: t("Stays still: aluminium is not magnetic", "不动：铝不是磁性材料"),
        why: t("The induced current, not iron, makes the force.", "力来自感应电流，与是否铁质无关。"),
      },
    ],
    reason: t('The ring\'s current **repels** the approaching pole: "repel what comes".', "铝环中的感应电流**排斥**靠近的磁极，“来拒”。"),
  },
  {
    q: t(
      "A ring of aluminium with a cut in it hangs on a thread. A magnet is pushed quickly towards it. What happens?",
      "用细线悬挂一个有缺口的铝环，把磁体迅速靠近它。会怎样？",
    ),
    a: t("Nothing: no current flows round a cut ring", "几乎不动：有缺口的环中没有感应电流"),
    wrong: [
      { text: t("It swings away", "向远离磁体方向摆动"), why: t("That needs a current round the ring.", "那需要环中有电流。") },
      { text: t("It swings towards the magnet", "向磁体方向摆动"), why: t("Without a current there is no force.", "没有电流就没有力。") },
    ],
    reason: t(
      "The cut leaves the ring **open**: an emf but **no current**, so no force.",
      "缺口使环**不闭合**，有电动势但**没有电流**，不受力。",
    ),
  },
];

const inductionConclusions = bankKP(
  "conclusions-of-the-induced-current-experiment",
  t("Conclusions: Lenz's law", "实验结论：楞次定律"),
  t(
    `The runs give **Lenz's law**: the induced current flows so that its magnetic field **opposes the change** of the flux that produces it.
- For fields: **opposite when growing, the same when shrinking**.
- For forces between coil and magnet: **repel what comes, attract what goes**.
- Opposing means work must be done to move the magnet; that work becomes the electrical energy, as **conservation of energy** requires.

To use it: find how the flux changes, the direction of the induced field by Lenz's law, then the current by the right-hand rule.

> **Watch out.** An open circuit has an emf but no current, and so no opposing force.`,
    `各次实验得出**楞次定律**：感应电流具有这样的方向，即感应电流的磁场总要**阻碍**引起感应电流的磁通量的**变化**。
- 从磁场看：**增反减同**。
- 从线圈与磁体的相互作用看：**来拒去留**。
- 阻碍意味着移动磁体要做功，这些功转化为电能，符合**能量守恒定律**。

应用时：先判断磁通量怎样变化，由楞次定律确定感应电流的磁场方向，再用安培定则确定电流方向。

> **注意。** 电路断开时有感应电动势但没有电流，也就没有阻碍的力。`,
  ),
  conclusionBank,
  t("Ask what change of flux the induced current is opposing.", "想一想感应电流阻碍的是怎样的磁通量变化。"),
);

/** inducedCurrentDirectionExperiment is the topic of the required experiment on what decides the direction of an induced current. */
export const inducedCurrentDirectionExperiment: TopicDef = {
  id: "induced-current-direction-experiment",
  title: t("Experiment: The Direction of an Induced Current", "探究影响感应电流方向的因素"),
  summary: t(
    "Prepare the coil-and-magnet experiment, find the field of the induced current in each run, and draw Lenz's law from the results.",
    "做好线圈与磁体实验的准备，判断每次实验中感应电流的磁场方向，从结果得出楞次定律。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lenzs-law"],
  encompasses: [],
  intro: t(
    `Push a magnet into a coil and the galvanometer's needle kicks one way; pull it out and the needle kicks the other way; turn the magnet round and both reverse. There must be a rule behind the four results.

The experiment records each run carefully: the magnet's pole, its motion, the needle and the coil's winding. Turning the induced current into the field it makes, the rule appears: the coil always fights the change.`,
    `把磁体插入线圈，电流计指针向一侧偏；拔出，向另一侧偏；把磁体调头，两者又都反过来。四种结果背后一定有规律。

实验仔细记录每一次的磁极、运动、指针偏转和线圈绕向。把感应电流转化为它产生的磁场，规律就出现了：线圈总在阻碍变化。`,
  ),
  knowledgePoints: [calibration, inducedPole, inductionConclusions],
};

// Linearizing data in an experiment

const axesBank: readonly Situation[] = [
  {
    q: t(
      "To find $g$ from the period $T$ of a pendulum of length $L$, $T = 2\\pi\\sqrt{L/g}$, which graph is a straight line through the origin?",
      "要由单摆周期 $T$ 与摆长 $L$ 求 $g$，$T = 2\\pi\\sqrt{L/g}$，作哪个图像是过原点的直线？",
    ),
    a: t("$T^2$ against $L$", "$T^2$–$L$ 图像"),
    wrong: [
      { text: t("$T$ against $L$", "$T$–$L$ 图像"), why: t("T grows as the square root of L: a curve.", "T 随 L 的平方根变化，是曲线。") },
      { text: t("$T$ against $1/L$", "$T$–$1/L$ 图像"), why: t("T grows with L, not with 1/L.", "T 随 L 增大，不随 1/L 增大。") },
    ],
    reason: t(
      "Squaring: $T^2 = \\dfrac{4\\pi^2}{g}L$, a line through the origin of slope $4\\pi^2/g$.",
      "两边平方：$T^2 = \\dfrac{4\\pi^2}{g}L$，是过原点的直线，斜率为 $4\\pi^2/g$。",
    ),
  },
  {
    q: t(
      "A ball is dropped from rest and the distance $d$ it falls in time $t$ is measured. Which graph is a straight line through the origin?",
      "小球由静止下落，测出下落距离 $d$ 与时间 $t$。作哪个图像是过原点的直线？",
    ),
    a: t("$d$ against $t^2$", "$d$–$t^2$ 图像"),
    wrong: [
      { text: t("$d$ against $t$", "$d$–$t$ 图像"), why: t("d grows as t squared: a parabola.", "d 与 t 的平方成正比，是抛物线。") },
      {
        text: t("$\\sqrt{d}$ against $t^2$", "$\\sqrt{d}$–$t^2$ 图像"),
        why: t("The square root of d goes with t, not t squared.", "$\\sqrt{d}$ 与 t 成正比，不是与 t² 成正比。"),
      },
    ],
    reason: t(
      "$d = \\tfrac12 g t^2$: plotting $d$ against $t^2$ gives a line of slope $g/2$.",
      "$d = \\tfrac12 g t^2$，作 $d$–$t^2$ 图像得到斜率为 $g/2$ 的直线。",
    ),
  },
  {
    q: t(
      "A mass $m$ on a spring of constant $k$ oscillates with period $T = 2\\pi\\sqrt{m/k}$. To find $k$ from several masses, which graph should be plotted?",
      "弹簧振子周期 $T = 2\\pi\\sqrt{m/k}$。用不同质量求 $k$，应作哪个图像？",
    ),
    a: t("$T^2$ against $m$", "$T^2$–$m$ 图像"),
    wrong: [
      { text: t("$T$ against $m$", "$T$–$m$ 图像"), why: t("That is a curve.", "那是曲线。") },
      {
        text: t("$T$ against $m^2$", "$T$–$m^2$ 图像"),
        why: t("T goes with the square root of m, not m squared.", "T 与 m 的平方根成正比。"),
      },
    ],
    reason: t("$T^2 = \\dfrac{4\\pi^2}{k}m$: a line of slope $4\\pi^2/k$.", "$T^2 = \\dfrac{4\\pi^2}{k}m$，斜率为 $4\\pi^2/k$ 的直线。"),
  },
  {
    q: t(
      "A cart is pulled by a constant force $F$; its mass $m$ is changed by adding blocks and its acceleration $a$ measured. Which graph shows the relation as a straight line?",
      "用恒力 $F$ 拉小车，增加砝码改变其质量 $m$，测出加速度 $a$。作哪个图像能使关系成为直线？",
    ),
    a: t("$a$ against $1/m$", "$a$–$1/m$ 图像"),
    wrong: [
      { text: t("$a$ against $m$", "$a$–$m$ 图像"), why: t("a falls as 1/m: a hyperbola.", "a 与 1/m 成正比，a–m 是双曲线。") },
      { text: t("$a$ against $m^2$", "$a$–$m^2$ 图像"), why: t("Nothing in a = F/m involves m squared.", "a = F/m 中没有 m²。") },
    ],
    reason: t(
      "$a = F\\cdot\\dfrac{1}{m}$: a line through the origin of slope $F$.",
      "$a = F\\cdot\\dfrac{1}{m}$，过原点、斜率为 $F$ 的直线。",
    ),
  },
  {
    q: t(
      "A ball rolls from rest down a ramp, dropping a height $h$; its speed $v$ at the bottom is measured with a photogate. If energy is conserved, which graph is a straight line through the origin?",
      "小球从静止沿斜面滚下，下降高度 $h$，用光电门测出底端速度 $v$。若机械能守恒，作哪个图像是过原点的直线？",
    ),
    a: t("$v^2$ against $h$", "$v^2$–$h$ 图像"),
    wrong: [
      { text: t("$v$ against $h$", "$v$–$h$ 图像"), why: t("v grows as the square root of h.", "v 与 h 的平方根成正比。") },
      { text: t("$v$ against $h^2$", "$v$–$h^2$ 图像"), why: t("It is v squared that goes with h.", "与 h 成正比的是 v²。") },
    ],
    reason: t(
      "Energy gives $v^2 \\propto h$; a straight $v^2$–$h$ line through the origin supports conservation.",
      "由能量守恒，$v^2 \\propto h$；$v^2$–$h$ 图像为过原点的直线即支持守恒。",
    ),
  },
  {
    q: t(
      "The force between two charged spheres is measured at several separations $r$, expecting $F = k\\dfrac{q_1q_2}{r^2}$. Which graph tests this as a straight line?",
      "测量两个带电小球在不同距离 $r$ 时的作用力，预期 $F = k\\dfrac{q_1q_2}{r^2}$。作哪个图像能以直线检验它？",
    ),
    a: t("$F$ against $1/r^2$", "$F$–$1/r^2$ 图像"),
    wrong: [
      {
        text: t("$F$ against $1/r$", "$F$–$1/r$ 图像"),
        why: t("That is a line only for an inverse first power.", "只有 F 与 1/r 成正比时才是直线。"),
      },
      { text: t("$F$ against $r^2$", "$F$–$r^2$ 图像"), why: t("F falls as r grows.", "F 随 r 增大而减小。") },
    ],
    reason: t(
      "$F$ is proportional to $1/r^2$, so $F$ against $1/r^2$ is a line through the origin.",
      "$F$ 与 $1/r^2$ 成正比，$F$–$1/r^2$ 图像为过原点的直线。",
    ),
  },
  {
    q: t(
      "A spring is stretched by hanging weights $F$; its length $\\ell$ (not its extension) is recorded. What does the graph of $\\ell$ against $F$ look like?",
      "在弹簧下挂不同重物 $F$，记录弹簧的长度 $\\ell$（不是伸长量）。$\\ell$–$F$ 图像是怎样的？",
    ),
    a: t("A straight line whose intercept is the natural length", "直线，纵截距为弹簧原长"),
    wrong: [
      {
        text: t("A straight line through the origin", "过原点的直线"),
        why: t("At F = 0 the length is the natural length, not zero.", "F = 0 时长度为原长，不为零。"),
      },
      { text: t("A curve", "曲线"), why: t("Length is natural length plus F/k: linear.", "长度等于原长加 F/k，是线性的。") },
    ],
    reason: t(
      "$\\ell = \\ell_0 + \\dfrac{F}{k}$: slope $1/k$, intercept $\\ell_0$.",
      "$\\ell = \\ell_0 + \\dfrac{F}{k}$，斜率 $1/k$，截距 $\\ell_0$。",
    ),
  },
  {
    q: t(
      "A ball on a string moves in a horizontal circle of fixed radius $r$; the tension $F$ is measured at several speeds $v$. Which graph is a straight line through the origin?",
      "细线拉着小球在半径 $r$ 一定的水平圆周上运动，测出不同速度 $v$ 时的拉力 $F$。作哪个图像是过原点的直线？",
    ),
    a: t("$F$ against $v^2$", "$F$–$v^2$ 图像"),
    wrong: [
      { text: t("$F$ against $v$", "$F$–$v$ 图像"), why: t("F grows as v squared.", "F 与 v² 成正比。") },
      { text: t("$F$ against $1/v$", "$F$–$1/v$ 图像"), why: t("F grows with v.", "F 随 v 增大。") },
    ],
    reason: t("$F = \\dfrac{m}{r}v^2$: a line of slope $m/r$.", "$F = \\dfrac{m}{r}v^2$，斜率为 $m/r$ 的直线。"),
  },
  {
    q: t(
      "Why is a straight-line graph preferred to a curve when a constant is to be found from the data?",
      "要由数据求一个常量时，为什么要设法作成直线图像，而不用曲线？",
    ),
    a: t(
      "A line can be fitted by eye or by rule, and its slope gives the constant from all the points",
      "直线容易拟合，由斜率能利用全部数据求出常量",
    ),
    wrong: [
      {
        text: t("A curve cannot be drawn through data", "数据点不能画成曲线"),
        why: t("It can, but a curve's shape is hard to judge.", "可以画，但曲线的形状难以判断。"),
      },
      {
        text: t("A straight line removes all errors", "直线能消除一切误差"),
        why: t("It averages random errors but cannot remove a systematic one.", "它能平均偶然误差，但不能消除系统误差。"),
      },
    ],
    reason: t(
      "Whether points lie on a **line** is easy to see, and the **slope** of the best line uses every point at once.",
      "数据点是否在**直线**上一目了然，最佳直线的**斜率**利用了全部数据。",
    ),
  },
  {
    q: t(
      "The intensity $I$ of light from a small bulb is measured at distances $d$. To test $I \\propto 1/d^2$, which graph should be plotted?",
      "测量小灯泡在不同距离 $d$ 处的光强 $I$。要检验 $I \\propto 1/d^2$，应作哪个图像？",
    ),
    a: t("$I$ against $1/d^2$", "$I$–$1/d^2$ 图像"),
    wrong: [
      { text: t("$I$ against $d$", "$I$–$d$ 图像"), why: t("That is a curve that does not test the power.", "那是曲线，无法检验幂次。") },
      { text: t("$I$ against $d^2$", "$I$–$d^2$ 图像"), why: t("I falls as d grows.", "I 随 d 增大而减小。") },
    ],
    reason: t(
      "If $I = \\dfrac{C}{d^2}$, then $I$ against $1/d^2$ is a line through the origin.",
      "若 $I = \\dfrac{C}{d^2}$，则 $I$–$1/d^2$ 图像为过原点的直线。",
    ),
  },
  {
    q: t(
      "A block slides to rest from speed $v$ over a distance $s$ on a rough floor. To find the coefficient of friction, which graph should be plotted?",
      "物块以速度 $v$ 在粗糙地面上滑行距离 $s$ 后停下。要求动摩擦因数，应作哪个图像？",
    ),
    a: t("$v^2$ against $s$", "$v^2$–$s$ 图像"),
    wrong: [
      { text: t("$v$ against $s$", "$v$–$s$ 图像"), why: t("v goes with the square root of s.", "v 与 s 的平方根成正比。") },
      { text: t("$s$ against $1/v$", "$s$–$1/v$ 图像"), why: t("s grows with v.", "s 随 v 增大。") },
    ],
    reason: t("$v^2 = 2\\mu g s$: the slope is $2\\mu g$.", "$v^2 = 2\\mu g s$，斜率为 $2\\mu g$。"),
  },
  {
    q: t(
      "A cart's acceleration $a$ is measured for several hanging masses, the cart's mass fixed. The $a$–$F$ graph is a straight line that crosses the $F$-axis to the right of the origin. What does this show?",
      "小车质量不变，改变所挂重物测加速度 $a$。$a$–$F$ 图像是直线，但与 $F$ 轴的交点在原点右侧。说明什么？",
    ),
    a: t("Friction was not balanced: a small force is needed before the cart moves", "没有平衡摩擦力：拉力要超过一定值小车才运动"),
    wrong: [
      {
        text: t("Newton's second law fails", "牛顿第二定律不成立"),
        why: t("The line is still straight; something is unaccounted for.", "图像仍是直线，只是有未考虑的因素。"),
      },
      {
        text: t("Friction was over-balanced", "平衡摩擦力过度"),
        why: t("That gives an intercept on the a-axis.", "那会使图像与 a 轴有截距。"),
      },
    ],
    reason: t(
      "$a = \\dfrac{F - f}{m}$: the line crosses the $F$-axis at $F = f$, the **unbalanced friction**.",
      "$a = \\dfrac{F - f}{m}$，图像与 $F$ 轴交于 $F = f$，即**未平衡的摩擦力**。",
    ),
  },
];

const linearAxes = bankKP(
  "choosing-what-to-plot",
  t("Choosing what to plot", "选择作图的坐标"),
  t(
    `A relation such as $T = 2\\pi\\sqrt{L/g}$ is a curve on a $T$–$L$ graph. **Linearize** it: rearrange it into the form
$$y = (\\text{slope})\\,x + (\\text{intercept})$$
and plot the $y$ and $x$ it suggests. Squaring gives $T^2 = \\dfrac{4\\pi^2}{g}L$: plot $T^2$ against $L$, a line through the origin of slope $4\\pi^2/g$.
- A square root on one side: square that side.
- An inverse, $a = F/m$: plot against $1/m$.
- A square, $d = \\tfrac12gt^2$: plot against $t^2$.

A straight line is easy to judge and its slope uses every point; the slope then gives the constant.

> **Watch out.** The quantity measured may carry an offset, such as a spring's length instead of its extension: the line then has an intercept.`,
    `像 $T = 2\\pi\\sqrt{L/g}$ 这样的关系，在 $T$–$L$ 图像上是曲线。要**化曲为直**：把关系整理成
$$y = (\\text{斜率})\\,x + (\\text{截距})$$
的形式，按它的 $y$ 和 $x$ 作图。两边平方得 $T^2 = \\dfrac{4\\pi^2}{g}L$：作 $T^2$–$L$ 图像，是过原点、斜率为 $4\\pi^2/g$ 的直线。
- 一边有平方根：把那一边平方。
- 反比，如 $a = F/m$：对 $1/m$ 作图。
- 平方，如 $d = \\tfrac12gt^2$：对 $t^2$ 作图。

直线容易判断，斜率利用了全部数据，由斜率可求出常量。

> **注意。** 测量的量可能带有固定的偏差，例如测的是弹簧长度而不是伸长量，这时直线有截距。`,
  ),
  axesBank,
  t("Rearrange the relation into y = slope × x + intercept.", "把关系整理成 y = 斜率 × x + 截距 的形式。"),
);

type SlopeKind = "drop" | "ramp" | "spring" | "cart" | "pendulum" | "springT";
const slopeCases: readonly { readonly kind: SlopeKind; readonly s: number }[] = [
  { kind: "drop", s: 4.9 },
  { kind: "spring", s: 0.025 },
  { kind: "pendulum", s: 4.03 },
  { kind: "cart", s: 2 },
  { kind: "ramp", s: 19.4 },
  { kind: "springT", s: 0.2 },
  { kind: "drop", s: 4.86 },
  { kind: "spring", s: 0.0125 },
  { kind: "pendulum", s: 4.1 },
  { kind: "cart", s: 1.25 },
  { kind: "ramp", s: 19.8 },
  { kind: "springT", s: 0.79 },
];

const slopeQuantity: KnowledgePointDef = {
  id: "a-quantity-from-the-slope",
  title: t("A quantity from the slope", "由斜率求物理量"),
  explanation: t(
    `Once the graph is a line, match its equation to $y = (\\text{slope})\\,x$ and solve for the constant:

| plotted | relation | constant |
| :--- | :--- | :--- |
| $d$ against $t^2$ | $d = \\tfrac12 g t^2$ | $g = 2 \\times \\text{slope}$ |
| $v^2$ against $h$ | $v^2 = 2gh$ | $g = \\text{slope}/2$ |
| $T^2$ against $L$ | $T^2 = \\dfrac{4\\pi^2}{g}L$ | $g = 4\\pi^2/\\text{slope}$ |
| $x$ against $F$ | $x = F/k$ | $k = 1/\\text{slope}$ |

The slope has units, those of $y$ over those of $x$; they carry through to the answer. A slope of $4.0\\ \\mathrm{s^2/m}$ for $T^2$ against $L$ gives $g = 4\\pi^2/4.0 = 9.87\\ \\mathrm{m/s^2}$.

> **Watch out.** Which quantity is on which axis decides whether the constant is the slope or its reciprocal.`,
    `图像成为直线后，把它的方程与 $y = (\\text{斜率})\\,x$ 对照，解出常量：

| 作图 | 关系 | 常量 |
| :--- | :--- | :--- |
| $d$–$t^2$ | $d = \\tfrac12 g t^2$ | $g = 2 \\times \\text{斜率}$ |
| $v^2$–$h$ | $v^2 = 2gh$ | $g = \\text{斜率}/2$ |
| $T^2$–$L$ | $T^2 = \\dfrac{4\\pi^2}{g}L$ | $g = 4\\pi^2/\\text{斜率}$ |
| $x$–$F$ | $x = F/k$ | $k = 1/\\text{斜率}$ |

斜率有单位，即纵轴单位除以横轴单位，要带到答案中。$T^2$–$L$ 图像斜率为 $4.0\\ \\mathrm{s^2/m}$ 时，$g = 4\\pi^2/4.0 = 9.87\\ \\mathrm{m/s^2}$。

> **注意。** 哪个量在纵轴、哪个量在横轴，决定了常量是斜率还是斜率的倒数。`,
  ),
  generate(rng): Problem {
    const c = rng.cycle(slopeCases);
    const s = c.s;
    const fourPi2 = 4 * Math.PI * Math.PI;
    const k = (
      {
        drop: {
          en: "A ball is dropped from rest, and a graph of the distance fallen $d$ against $t^2$ is a straight line through the origin",
          zh: "小球由静止下落，下落距离 $d$ 与 $t^2$ 的图像是过原点的直线",
          slope: `${s}\\ \\mathrm{m/s^2}`,
          ask: { en: "the acceleration of free fall $g$", zh: "重力加速度 $g$" },
          answer: 2 * s,
          unit: "m/s^2",
          rel: { en: "$d = \\tfrac12 g t^2$, so the slope is $g/2$", zh: "$d = \\tfrac12 g t^2$，斜率为 $g/2$" },
          calc: `g = 2 \\times ${s}`,
          wrong: [s, s / 2],
        },
        ramp: {
          en: "A ball falls from rest through heights $h$, its speed $v$ measured by a photogate; the graph of $v^2$ against $h$ is a straight line through the origin",
          zh: "小球由静止下落不同高度 $h$，用光电门测速度 $v$；$v^2$–$h$ 图像是过原点的直线",
          slope: `${s}\\ \\mathrm{m/s^2}`,
          ask: { en: "the acceleration of free fall $g$", zh: "重力加速度 $g$" },
          answer: s / 2,
          unit: "m/s^2",
          rel: { en: "$v^2 = 2gh$, so the slope is $2g$", zh: "$v^2 = 2gh$，斜率为 $2g$" },
          calc: `g = \\dfrac{${s}}{2}`,
          wrong: [s, 2 * s],
        },
        spring: {
          en: "Weights $F$ hang on a spring, and the graph of its extension $x$ against $F$ is a straight line through the origin",
          zh: "在弹簧下挂不同重物 $F$，伸长量 $x$ 与 $F$ 的图像是过原点的直线",
          slope: `${s}\\ \\mathrm{m/N}`,
          ask: { en: "the spring constant $k$", zh: "劲度系数 $k$" },
          answer: 1 / s,
          unit: "N/m",
          rel: { en: "$x = F/k$, so the slope is $1/k$", zh: "$x = F/k$，斜率为 $1/k$" },
          calc: `k = \\dfrac{1}{${s}}`,
          wrong: [s, 100 * s],
        },
        cart: {
          en: "A cart's acceleration $a$ is measured for several pulling forces $F$, friction balanced; the graph of $a$ against $F$ is a straight line through the origin",
          zh: "已平衡摩擦力，测出小车在不同拉力 $F$ 下的加速度 $a$；$a$–$F$ 图像是过原点的直线",
          slope: `${s}\\ \\mathrm{kg^{-1}}`,
          ask: { en: "the cart's mass $m$", zh: "小车质量 $m$" },
          answer: 1 / s,
          unit: "kg",
          rel: { en: "$a = F/m$, so the slope is $1/m$", zh: "$a = F/m$，斜率为 $1/m$" },
          calc: `m = \\dfrac{1}{${s}}`,
          wrong: [s, 9.8 / s],
        },
        pendulum: {
          en: "The period $T$ of a pendulum is measured for several lengths $L$; the graph of $T^2$ against $L$ is a straight line through the origin",
          zh: "测出单摆在不同摆长 $L$ 下的周期 $T$；$T^2$–$L$ 图像是过原点的直线",
          slope: `${s}\\ \\mathrm{s^2/m}`,
          ask: { en: "the acceleration of free fall $g$", zh: "重力加速度 $g$" },
          answer: fourPi2 / s,
          unit: "m/s^2",
          rel: { en: "$T^2 = \\dfrac{4\\pi^2}{g}L$, so the slope is $4\\pi^2/g$", zh: "$T^2 = \\dfrac{4\\pi^2}{g}L$，斜率为 $4\\pi^2/g$" },
          calc: `g = \\dfrac{4\\pi^2}{${s}}`,
          wrong: [1 / s, (2 * Math.PI) / s],
        },
        springT: {
          en: "A spring oscillator's period $T$ is measured for several masses $m$; the graph of $T^2$ against $m$ is a straight line through the origin",
          zh: "测出弹簧振子在不同质量 $m$ 下的周期 $T$；$T^2$–$m$ 图像是过原点的直线",
          slope: `${s}\\ \\mathrm{s^2/kg}`,
          ask: { en: "the spring constant $k$", zh: "劲度系数 $k$" },
          answer: fourPi2 / s,
          unit: "N/m",
          rel: { en: "$T^2 = \\dfrac{4\\pi^2}{k}m$, so the slope is $4\\pi^2/k$", zh: "$T^2 = \\dfrac{4\\pi^2}{k}m$，斜率为 $4\\pi^2/k$" },
          calc: `k = \\dfrac{4\\pi^2}{${s}}`,
          wrong: [1 / s, (2 * Math.PI) / s],
        },
      } as const
    )[c.kind];
    const answer = toQ(k.answer.toPrecision(6));
    const [w1 = 1, w2 = 1] = k.wrong;
    return quantityProblem({
      prompt: t(`${k.en}, of slope $${k.slope}$. What is ${k.ask.en}?`, `${k.zh}，斜率为 $${k.slope}$。${k.ask.zh}是多少？`),
      answer,
      unit: k.unit,
      sigFigs: 3,
      mistakes: distinct(answer, [
        {
          value: toQ(w1.toPrecision(6)),
          why: t("Match the graph's equation to y = slope × x before solving.", "先把图像的方程与 y = 斜率 × x 对照，再求解。"),
        },
        { value: toQ(w2.toPrecision(6)), why: t("Check which quantity is on which axis.", "看清哪个量在纵轴、哪个在横轴。") },
      ]),
      solution: withCheck(
        t(`${k.rel.en}. So $${k.calc} = ${qty(answer, k.unit, 3)}$.`, `${k.rel.zh}。所以 $${k.calc} = ${qty(answer, k.unit, 3)}$。`),
        t(
          `The units of the slope, put into the formula, give the unit of ${k.ask.en}. ✓`,
          `把斜率的单位代入公式，得到的正是${k.ask.zh}的单位。✓`,
        ),
      ),
    });
  },
};

const errorsBank: readonly Situation[] = [
  {
    q: t(
      "In a pendulum experiment the student measures $L$ from the support to the **top** of the bob. How does the $T^2$–$L$ line change, and is $g$ from its slope affected?",
      "单摆实验中，摆长 $L$ 量到了摆球**顶端**。$T^2$–$L$ 图像怎样变化？由斜率求的 $g$ 受影响吗？",
    ),
    a: t(
      "It is shifted, crossing the $L$-axis at minus the radius; the slope and $g$ are unchanged",
      "图像平移，与 $L$ 轴交于负的半径处；斜率和 $g$ 不变",
    ),
    wrong: [
      {
        text: t("The slope grows and $g$ comes out too small", "斜率变大，g 偏小"),
        why: t("Every L is short by the same amount: a shift, not a change of slope.", "每个 L 都少了同样的量，只是平移，斜率不变。"),
      },
      { text: t("Nothing changes", "没有任何变化"), why: t("The line no longer passes through the origin.", "图像不再过原点。") },
    ],
    reason: t(
      "A constant offset in $x$ **moves** the line but does not **tilt** it; the slope method is immune to it, while one reading would not be.",
      "$x$ 的恒定偏差使直线**平移**而不**倾斜**，用斜率求值不受影响，用单组数据则会受影响。",
    ),
  },
  {
    q: t(
      "Why is $g$ found from the slope of the best line rather than from a single pair of readings?",
      "为什么要用最佳直线的斜率求 $g$，而不用单独一组数据？",
    ),
    a: t("The line averages the random errors of all the points", "直线平均了所有数据点的偶然误差"),
    wrong: [
      {
        text: t("A single pair cannot be put into the formula", "单组数据不能代入公式"),
        why: t("It can; it is just less reliable.", "可以代入，只是不够可靠。"),
      },
      {
        text: t("The line removes systematic errors", "直线能消除系统误差"),
        why: t("A systematic error that tilts every point stays.", "使所有点同样倾斜的系统误差仍然存在。"),
      },
    ],
    reason: t(
      "Each point has **random** error; the best line through all of them averages it out.",
      "每个点都有**偶然**误差，穿过所有点的最佳直线把它们平均了。",
    ),
  },
  {
    q: t(
      "One point lies far from the line through all the others. What should the student do first?",
      "有一个数据点远离其他点所在的直线。应先怎样做？",
    ),
    a: t("Check it, and repeat that measurement if possible", "检查这个点，最好重新测量"),
    wrong: [
      {
        text: t("Draw the line through that point", "让直线穿过这个点"),
        why: t("One odd point should not decide the line.", "一个异常点不应决定直线。"),
      },
      { text: t("Delete all the data", "删去全部数据"), why: t("The other points agree with each other.", "其他点彼此一致。") },
    ],
    reason: t(
      "An **outlier** is likely a mistake in that reading; repeat it rather than let it pull the line.",
      "**异常点**很可能是那次读数出错，应重测，而不是让它影响直线。",
    ),
  },
  {
    q: t(
      "To time a pendulum, a student times 20 swings and divides by 20 rather than timing one. Why?",
      "测单摆周期时，计时 20 次全振动再除以 20，而不是只测一次。为什么？",
    ),
    a: t("The reaction-time error is shared over 20 periods, making the period more precise", "反应时间的误差被 20 个周期分摊，周期更精确"),
    wrong: [
      {
        text: t("One swing is too fast to see", "一次摆动太快看不清"),
        why: t("The reason is the timing error, not seeing.", "原因在于计时误差，不是看不清。"),
      },
      {
        text: t("The period changes from swing to swing", "每次摆动的周期不同"),
        why: t("For small swings the period is constant.", "小角度摆动时周期不变。"),
      },
    ],
    reason: t(
      "A fixed timing error of about $0.2\\ \\mathrm{s}$ divided by 20 is only $0.01\\ \\mathrm{s}$ per period.",
      "约 $0.2\\ \\mathrm{s}$ 的计时误差除以 20，每个周期只有 $0.01\\ \\mathrm{s}$。",
    ),
  },
  {
    q: t(
      "In the dropped-ball experiment, the timer starts a little late every time. What does this do to the $d$–$t^2$ graph?",
      "落体实验中，每次都晚一点开始计时。这对 $d$–$t^2$ 图像有什么影响？",
    ),
    a: t(
      "Every time is too short, so the points do not lie on a line through the origin: a systematic error",
      "每个时间都偏小，数据点不在过原点的直线上：系统误差",
    ),
    wrong: [
      {
        text: t("A random scatter about the line", "数据在直线两侧随机分布"),
        why: t("The error is always the same way.", "误差总是同一方向。"),
      },
      {
        text: t("No effect, since the slope is used", "没有影响，因为用的是斜率"),
        why: t("t is squared, so a fixed error in t does not simply shift t².", "t 要平方，t 的恒定误差不会只使 t² 平移。"),
      },
    ],
    reason: t(
      "An error always in **one direction** is **systematic**; repeating does not reduce it. Here it bends the points away from the ideal line.",
      "总是**同一方向**的误差是**系统误差**，多次测量不能减小；这里它使数据点偏离理想直线。",
    ),
  },
  {
    q: t(
      'In an AP free-response question, a student is asked to "describe a procedure". What must the description include?',
      "AP 简答题要求“描述实验步骤”。描述中必须包括什么？",
    ),
    a: t(
      "What is varied, what is measured and with what, what is kept constant, and how the data are analysed",
      "改变什么量、用什么测什么量、控制什么量不变，以及怎样处理数据",
    ),
    wrong: [
      {
        text: t("Only the formula used", "只写所用的公式"),
        why: t("A procedure says what is done and measured.", "步骤要说明做什么、测什么。"),
      },
      {
        text: t("Only the expected answer", "只写预期的答案"),
        why: t("The procedure, not the answer, is asked.", "问的是步骤，不是答案。"),
      },
    ],
    reason: t(
      "A procedure names the **independent** and **dependent** variables, the **instruments**, the **controls** and the **analysis**, such as which graph and what its slope gives.",
      "步骤要说明**自变量**和**因变量**、**测量工具**、**控制的变量**和**数据处理**，例如作什么图、斜率代表什么。",
    ),
  },
  {
    q: t(
      "A student wants to know how the period of a pendulum depends on its mass. What must be kept the same?",
      "要研究单摆周期与摆球质量的关系，必须保持什么不变？",
    ),
    a: t("The length and the amplitude", "摆长和振幅"),
    wrong: [
      { text: t("The mass", "摆球质量"), why: t("The mass is what is varied.", "质量是要改变的量。") },
      { text: t("Nothing", "什么都不用控制"), why: t("Other changes would confuse the result.", "其他量变化会干扰结论。") },
    ],
    reason: t(
      "Vary **one** quantity, keep the others **constant**: control of variables.",
      "只改变**一个**量，保持其他量**不变**：控制变量。",
    ),
  },
  {
    q: t(
      "The $T^2$–$m$ line of a spring oscillator does not pass through the origin but crosses the $T^2$-axis above it. What is the most likely reason?",
      "弹簧振子的 $T^2$–$m$ 图像不过原点，与 $T^2$ 轴交于原点上方。最可能的原因是？",
    ),
    a: t("The spring's own mass also oscillates and was not included", "弹簧自身也有质量参与振动，未计入"),
    wrong: [
      { text: t("Air resistance", "空气阻力"), why: t("Small damping hardly changes the period.", "小阻尼几乎不影响周期。") },
      {
        text: t("The spring constant changes with mass", "劲度系数随质量变化"),
        why: t("A straight line shows k is constant.", "图像是直线，说明 k 不变。"),
      },
    ],
    reason: t(
      "The moving mass is $m + m_\\text{eff}$, so $T^2 = \\dfrac{4\\pi^2}{k}(m + m_\\text{eff})$: an **intercept** on the $T^2$-axis; the slope still gives $k$.",
      "参与振动的质量是 $m + m_\\text{eff}$，所以 $T^2 = \\dfrac{4\\pi^2}{k}(m + m_\\text{eff})$，在 $T^2$ 轴上有**截距**，斜率仍给出 $k$。",
    ),
  },
  {
    q: t(
      "A student fits a line to five points that clearly curve upward. What should be concluded?",
      "五个数据点明显向上弯曲，某同学仍用直线拟合。应得出什么结论？",
    ),
    a: t("The chosen axes do not linearize the relation; try another pair", "所选的坐标没有使关系线性化，应换一组坐标"),
    wrong: [
      {
        text: t("The slope still gives the constant", "斜率仍能给出常量"),
        why: t("A line through curved data has no meaning.", "用直线拟合弯曲的数据没有意义。"),
      },
      {
        text: t("Every point is a mistake", "每个点都错了"),
        why: t("A smooth curve points to the wrong axes, not to mistakes.", "平滑的弯曲说明坐标选错了，不是数据错了。"),
      },
    ],
    reason: t(
      "A **systematic curve** means the relation is not the one assumed; change what is plotted.",
      "**系统性的弯曲**说明关系与假设不符，要改变作图的坐标。",
    ),
  },
  {
    q: t(
      "Which change most reduces the percentage uncertainty in the length of a pendulum measured with a metre rule?",
      "用米尺测摆长，怎样做最能减小摆长的百分比不确定度？",
    ),
    a: t("Using longer pendulums", "使用更长的摆"),
    wrong: [
      {
        text: t("Using heavier bobs", "使用更重的摆球"),
        why: t("Mass does not change the length's uncertainty.", "质量不影响长度的不确定度。"),
      },
      {
        text: t("Using shorter pendulums", "使用更短的摆"),
        why: t("A fixed uncertainty is a larger fraction of a short length.", "固定的不确定度在短长度中占比更大。"),
      },
    ],
    reason: t(
      "The rule's uncertainty is fixed, about $1\\ \\mathrm{mm}$; on a **longer** length it is a **smaller** percentage.",
      "米尺的不确定度大约固定为 $1\\ \\mathrm{mm}$，长度**越长**，百分比**越小**。",
    ),
  },
  {
    q: t(
      "The slope of a $T^2$–$L$ graph is computed from two points on the best line. Which two should be used?",
      "由 $T^2$–$L$ 最佳直线求斜率，应选直线上的哪两个点？",
    ),
    a: t("Two points on the line, far apart", "直线上相距较远的两点"),
    wrong: [
      {
        text: t("The first two data points", "前两个数据点"),
        why: t("Data points may lie off the line, and they are close together.", "数据点可能不在直线上，且相距很近。"),
      },
      { text: t("Two points close together", "相距很近的两点"), why: t("Reading errors then matter more.", "读图误差影响更大。") },
    ],
    reason: t(
      "Points **on the line** use the fit; **far apart**, the reading errors are a small part of the rise and run.",
      "取**直线上**的点才利用了拟合；**相距远**，读图误差在差值中占比小。",
    ),
  },
  {
    q: t(
      "A student measures the bob's period with a photogate instead of a stopwatch. Which kind of error does this mostly reduce?",
      "改用光电门代替秒表测摆球的周期，主要减小了哪种误差？",
    ),
    a: t("The random error of human reaction time", "人的反应时间带来的偶然误差"),
    wrong: [
      {
        text: t("The error from measuring the length", "测摆长的误差"),
        why: t("The photogate times; it does not measure length.", "光电门计时，不测长度。"),
      },
      {
        text: t("The error from air resistance", "空气阻力引起的误差"),
        why: t("The timing method does not change the air.", "计时方式不影响空气阻力。"),
      },
    ],
    reason: t(
      "A photogate starts and stops itself, removing the scatter of **reaction time**.",
      "光电门自动计时，消除了**反应时间**带来的分散。",
    ),
  },
];

const interceptErrors = bankKP(
  "intercepts-and-errors-in-a-linear-graph",
  t("Intercepts, outliers and errors", "截距、异常点与误差"),
  t(
    `A real graph is a **best-fit line** through scattered points:
- **random** errors scatter points both ways; the line averages them, which is why the slope beats one reading;
- a **constant offset** in a measured quantity shifts the line, giving an **intercept**, but leaves the slope, and the constant from it, unchanged;
- an error that grows with the quantity **tilts** the line and spoils the slope;
- a point far off the line is an **outlier**: check and repeat it;
- points that curve steadily mean the axes do not linearize the relation.

In a procedure, name what is varied, what is measured and with what, what is held constant, and how the slope is used.

> **Watch out.** Take the slope from two points on the line far apart, not from two data points.`,
    `实际的图像是穿过分散数据点的**最佳拟合直线**：
- **偶然**误差使数据点时大时小，直线把它们平均了，所以用斜率比用单组数据好；
- 被测量有**恒定偏差**时，直线平移，出现**截距**，但斜率以及由斜率求出的常量不变；
- 随测量值增大的误差会使直线**倾斜**，影响斜率；
- 远离直线的点是**异常点**，要检查并重测；
- 数据点持续弯曲，说明所选坐标没有使关系线性化。

描述实验步骤时，要说明改变什么量、用什么测什么量、控制什么量不变、斜率怎样使用。

> **注意。** 求斜率要取直线上相距较远的两点，不要取两个数据点。`,
  ),
  errorsBank,
  t("Ask whether the error moves the line, tilts it or scatters the points.", "想一想误差是使直线平移、倾斜，还是使数据点分散。"),
);

/** linearizingExperimentalData is the topic of linearizing the data of an experiment and using the slope, as the experimental questions of the AP courses ask. */
export const linearizingExperimentalData: TopicDef = {
  id: "linearizing-experimental-data",
  title: t("Linearizing Experimental Data", "实验数据的线性化处理"),
  summary: t(
    "Choose the axes that make a relation a straight line, find a constant from the slope, and judge intercepts, outliers and errors.",
    "选择使关系成为直线的坐标，由斜率求常量，判断截距、异常点和误差。",
  ),
  strand: "methods",
  prerequisites: ["errors-in-measurement", "simple-pendulum", "mass-on-a-spring"],
  encompasses: [],
  intro: t(
    `The period of a pendulum grows with its length, but not in proportion: double the length and the period grows by only about 40%. Plotted directly, the data make a curve, and a curve is hard to judge.

Plot the square of the period instead and the points fall on a straight line whose slope gives $g$. Choosing what to plot so that a law becomes a line, and reading the line's slope and intercept, is the heart of analysing an experiment.`,
    `单摆的周期随摆长增大，但不成正比：摆长加倍，周期只增大约 40%。直接作图得到的是曲线，难以判断。

改为对周期的平方作图，数据点就落在一条直线上，斜率给出 $g$。选择合适的坐标使规律成为直线，并读出直线的斜率和截距，是处理实验数据的核心。`,
  ),
  knowledgePoints: [linearAxes, slopeQuantity, interceptErrors],
};

// What the buoyant force depends on

/** inner takes the drawing out of a self-contained SVG, to place it in a larger one. */
const inner = (svg: string) => svg.slice(svg.indexOf(">") + 1, svg.lastIndexOf("</svg>"));

/**
 * weighing draws two spring balances with a scale from 0 to 5 N in fifths of a newton: on the left a block hangs in
 * air, on the right the same block hangs fully immersed in a beaker of liquid, clear of its bottom and sides.
 */
function weighing(air: number, liquid: number): string {
  const scale = { min: 0, max: 5, minor: 0.2, every: 1 };
  const left = inner(springBalance({ ...scale, reading: air, load: true }));
  const right = inner(springBalance({ ...scale, reading: liquid, load: true }));
  const beaker = `<rect x="36" y="284" width="76" height="61" fill="currentColor" fill-opacity="0.12" stroke="none"/><line x1="36" y1="284" x2="112" y2="284" stroke-width="1"/><path d="M 36 268 V 345 H 112 V 268"/>`;
  return `${svgOpen(320, 352)}<g font-size="12">${left}</g><g font-size="12" transform="translate(170 0)">${right}${beaker}</g></svg>`;
}

const weighingCases: readonly (readonly [number, number])[] = [
  [3.8, 3.4],
  [4.6, 3],
  [3, 2.2],
  [5, 2.8],
  [2.6, 2],
  [4.4, 3],
  [4, 3],
  [4.2, 1.8],
  [3.6, 2.4],
  [4.8, 3],
  [3.4, 1.4],
  [4.6, 2],
];

const buoyancyReadings: KnowledgePointDef = {
  id: "buoyant-force-from-two-readings",
  title: t("The buoyant force from two readings", "由两次示数求浮力"),
  explanation: t(
    `Hang the body from a spring balance and read its weight $G$ **in air**. Lower it into the liquid and read $F$ while it hangs **still**, clear of the bottom and sides. The liquid holds up part of the weight:
$$F_\\text{b} = G - F.$$
With $G = 4.0\\ \\mathrm{N}$ in air and $F = 3.2\\ \\mathrm{N}$ in water, $F_\\text{b} = 0.8\\ \\mathrm{N}$.

Read each balance as a scale: here a numbered mark every newton and five spaces to each, so one space is $0.2\\ \\mathrm{N}$.

> **Watch out.** The reading in the liquid is not the buoyant force; the buoyant force is the **drop** in the reading. Weigh in air first: a wet body weighs a little more.`,
    `把物体挂在弹簧测力计下，先在**空气中**读出重力 $G$；再把它浸入液体，在它**静止**、不碰容器底和壁时读出示数 $F$。液体托住了一部分重力：
$$F_\\text{浮} = G - F$$
空气中 $G = 4.0\\ \\mathrm{N}$，水中 $F = 3.2\\ \\mathrm{N}$，则 $F_\\text{浮} = 0.8\\ \\mathrm{N}$。

读数时看清分度值：这里每 1 N 标一个数字，分成 5 小格，每小格 $0.2\\ \\mathrm{N}$。

> **注意。** 液体中的示数不是浮力，示数**减小的量**才是浮力。要先在空气中测重力，物体沾水后会略重一些。`,
  ),
  generate(rng): Problem {
    const [g, f] = rng.cycle(weighingCases);
    const G = toQ(g.toFixed(1));
    const F = toQ(f.toFixed(1));
    const B = G.sub(F);
    return {
      ...quantityProblem({
        prompt: t(
          "The left balance holds a block in air; the right holds the same block fully immersed in water. What is the buoyant force on the block?",
          "左边的测力计在空气中挂着一个物块，右边的测力计挂着同一物块浸没在水中。物块受到的浮力是多少？",
        ),
        answer: B,
        unit: "N",
        mistakes: distinct(B, [
          {
            value: F,
            why: t("That is the balance's reading in water, not the buoyant force.", "那是物块在水中时测力计的示数，不是浮力。"),
          },
          { value: G, why: t("That is the block's weight.", "那是物块的重力。") },
          { value: G.add(F), why: t("The liquid holds part of the weight up: subtract.", "液体托住了一部分重力，应相减。") },
        ]),
        solution: withCheck(
          t(
            `In air the balance reads $G = ${qty(G, "N")}$; in water $F = ${qty(F, "N")}$. So $F_\\text{b} = G - F = ${qty(B, "N")}$.`,
            `空气中示数 $G = ${qty(G, "N")}$，水中示数 $F = ${qty(F, "N")}$。所以 $F_\\text{浮} = G - F = ${qty(B, "N")}$。`,
          ),
          t(
            `In water the balance and the liquid share the weight: $${show(F)} + ${show(B)} = ${show(G)}$. ✓`,
            `水中测力计的拉力与浮力共同承担重力：$${show(F)} + ${show(B)} = ${show(G)}$。✓`,
          ),
        ),
      }),
      figure: fig(
        weighing(g, f),
        "Two spring balances with scales from 0 to 5 N, numbered every newton, five small spaces to each newton. On the left a block hangs in air; on the right the same block hangs fully under the surface of the water in a beaker, clear of its bottom and sides.",
        "两个弹簧测力计，刻度从 0 到 5 N，每 1 N 标一个数字，每 1 N 分成 5 小格。左边挂着的物块在空气中；右边挂着的同一物块浸没在烧杯的水面以下，不碰烧杯底和壁。",
      ),
    };
  },
};

type Factor = "volume" | "depth" | "liquid" | "material" | "unfair";
const factorCategories: Record<Factor, Category> = {
  volume: {
    name: t("The volume of the body under the liquid", "物体排开液体的体积"),
    not: t("Here the immersed volume is the same in both.", "这里两次物体浸入液体的体积相同。"),
  },
  depth: {
    name: t("The depth of a fully immersed body", "浸没后物体所处的深度"),
    not: t("Here the depth is not what differs.", "这里改变的不是深度。"),
  },
  liquid: {
    name: t("The density of the liquid", "液体的密度"),
    not: t("Here the liquid is the same in both.", "这里两次用的是同一种液体。"),
  },
  material: {
    name: t("The density of the body itself", "物体自身的密度"),
    not: t("Here the same body is used in both.", "这里两次用的是同一个物体。"),
  },
  unfair: {
    name: t("Nothing: more than one thing changes", "无法判断：同时改变了不止一个量"),
    not: t("Here only one thing changes, so the comparison is fair.", "这里只改变了一个量，比较是合理的。"),
  },
};

const factorCases: readonly Case<Factor>[] = [
  {
    q: t(
      "The same block hangs in water, first a quarter under the surface, then half, then fully. Which factor does the comparison test?",
      "同一物块挂在水中，先浸入四分之一，再浸入一半，再浸没。这组比较检验的是哪个因素？",
    ),
    k: "volume",
    reason: t("Same block, same liquid: only the **immersed volume** changes.", "同一物块、同种液体，只改变了**排开液体的体积**。"),
  },
  {
    q: t(
      "A tall block is lowered into water and read when $2\\ \\mathrm{cm}$ of it is under and when $6\\ \\mathrm{cm}$ is under, its top still above the surface. Which factor does the comparison test?",
      "把一个高物块放入水中，分别在浸入 $2\\ \\mathrm{cm}$ 和 $6\\ \\mathrm{cm}$ 时读数，物块顶部仍露出水面。这组比较检验的是哪个因素？",
    ),
    k: "volume",
    reason: t(
      "Both the depth of its bottom and the volume under change together here, but before full immersion the extra depth **is** extra volume: this tests the immersed volume.",
      "未浸没时，物体底部的深度增大就是浸入的体积增大，检验的是**排开液体的体积**。",
    ),
  },
  {
    q: t(
      "Two aluminium blocks, one twice the size of the other, are each fully immersed in water. Which factor does the comparison test?",
      "两个铝块，一个体积是另一个的两倍，分别浸没在水中。这组比较检验的是哪个因素？",
    ),
    k: "volume",
    reason: t(
      "Same material, same liquid, both fully under: the **volume** displaced differs.",
      "材料相同、液体相同、都浸没，不同的是**排开液体的体积**。",
    ),
  },
  {
    q: t(
      "The same block, fully immersed in water, is read $3\\ \\mathrm{cm}$ below the surface and again $10\\ \\mathrm{cm}$ below it. Which factor does the comparison test?",
      "同一物块浸没在水中，分别在水面下 $3\\ \\mathrm{cm}$ 和 $10\\ \\mathrm{cm}$ 处读数。这组比较检验的是哪个因素？",
    ),
    k: "depth",
    reason: t(
      "Same block, same liquid, fully immersed both times: only the **depth** changes.",
      "同一物块、同种液体、都浸没，只改变了**深度**。",
    ),
  },
  {
    q: t(
      "The same block, fully immersed in salt water, is read just below the surface and again near the bottom, not touching it. Which factor does the comparison test?",
      "同一物块浸没在盐水中，分别在刚没过水面处和接近杯底（不接触）处读数。这组比较检验的是哪个因素？",
    ),
    k: "depth",
    reason: t("Fully immersed both times in the same liquid: the **depth** is what changes.", "两次都浸没在同种液体中，改变的是**深度**。"),
  },
  {
    q: t(
      "The same block is read fully immersed in water and then fully immersed in salt water. Which factor does the comparison test?",
      "同一物块先浸没在水中读数，再浸没在盐水中读数。这组比较检验的是哪个因素？",
    ),
    k: "liquid",
    reason: t("Same block, fully immersed both times: only the **liquid** changes.", "同一物块、都浸没，只改变了**液体**。"),
  },
  {
    q: t(
      "The same block is read fully immersed in water and then fully immersed in alcohol. Which factor does the comparison test?",
      "同一物块先浸没在水中读数，再浸没在酒精中读数。这组比较检验的是哪个因素？",
    ),
    k: "liquid",
    reason: t("Only the liquid, and so its **density**, differs.", "只有液体不同，也就是液体的**密度**不同。"),
  },
  {
    q: t(
      "The same block is read half immersed in water and then half immersed in cooking oil. Which factor does the comparison test?",
      "同一物块先一半浸入水中读数，再一半浸入食用油中读数。这组比较检验的是哪个因素？",
    ),
    k: "liquid",
    reason: t(
      "The immersed volume is the same, half each time; only the **liquid** differs.",
      "浸入的体积相同，都是一半，只有**液体**不同。",
    ),
  },
  {
    q: t(
      "A copper block and an aluminium block of the same volume are each fully immersed in water. Which factor does the comparison test?",
      "体积相同的铜块和铝块分别浸没在水中。这组比较检验的是哪个因素？",
    ),
    k: "material",
    reason: t(
      "Same volume, same liquid, both fully under: only the **body's own density** differs.",
      "体积相同、液体相同、都浸没，只有**物体自身的密度**不同。",
    ),
  },
  {
    q: t(
      "An iron cylinder and a plastic cylinder of the same size, with weights inside the plastic one so that it sinks, are each fully immersed in water. Which factor does the comparison test?",
      "大小相同的铁圆柱和塑料圆柱（塑料圆柱内装重物使其下沉）分别浸没在水中。这组比较检验的是哪个因素？",
    ),
    k: "material",
    reason: t(
      "Same volume, same liquid: the bodies differ only in their **own density**.",
      "体积相同、液体相同，两物体只是**自身密度**不同。",
    ),
  },
  {
    q: t(
      "A block read half immersed in water is compared with the same block read fully immersed in salt water. Which factor does the comparison test?",
      "把同一物块一半浸入水中的读数与浸没在盐水中的读数相比较。这组比较检验的是哪个因素？",
    ),
    k: "unfair",
    reason: t(
      "Both the immersed volume and the liquid change: **no** single factor is tested.",
      "排开液体的体积和液体都改变了，**无法**检验某一个因素。",
    ),
  },
  {
    q: t(
      "A large block fully immersed in water is compared with a small block fully immersed in alcohol. Which factor does the comparison test?",
      "把浸没在水中的大物块与浸没在酒精中的小物块相比较。这组比较检验的是哪个因素？",
    ),
    k: "unfair",
    reason: t("The volume and the liquid both differ: the comparison is **not fair**.", "体积和液体都不同，比较**不合理**。"),
  },
];

const buoyancyFactors: KnowledgePointDef = {
  id: "controlled-variables-in-the-buoyancy-experiment",
  title: t("Controlling variables", "控制变量"),
  explanation: t(
    `Several things might change the buoyant force: how much of the body is under the liquid, how deep it is, which liquid it is in, what the body is made of. To test **one**, change only that one and keep the others the same:
- **immersed volume**: the same body, the same liquid, more or less of it under;
- **depth**: the same body, fully under, at different depths;
- **liquid**: the same body, fully under, in water, salt water, alcohol;
- **the body's own density**: bodies of the same volume but different materials, fully under the same liquid.

> **Watch out.** Before a body is fully under, going deeper also puts more of it under: that tests the volume, not the depth. A comparison in which two things change tests nothing.`,
    `可能影响浮力的因素有：物体浸入液体的多少、所处的深度、液体的种类、物体的材料。要检验**一个**因素，只改变它，其余保持不变：
- **排开液体的体积**：同一物体、同种液体，浸入得多或少；
- **深度**：同一物体浸没，在不同深度；
- **液体**：同一物体浸没在水、盐水、酒精中；
- **物体自身的密度**：体积相同、材料不同的物体，浸没在同种液体中。

> **注意。** 物体浸没之前，往下放同时也使浸入的体积增大，检验的是体积而不是深度。同时改变两个量的比较，什么也检验不了。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      factorCategories,
      factorCases,
      t("List what changes between the two readings and what stays the same.", "列出两次读数之间什么变了、什么没变。"),
    ),
};

const buoyancyDataBank: readonly Situation[] = [
  {
    q: t(
      "A block weighs $3.0\\ \\mathrm{N}$ in air. Fully immersed in water, the balance reads $2.2\\ \\mathrm{N}$ at a depth of $4\\ \\mathrm{cm}$ and $2.2\\ \\mathrm{N}$ at $9\\ \\mathrm{cm}$. What do the readings show?",
      "物块在空气中重 $3.0\\ \\mathrm{N}$。浸没在水中，深度 $4\\ \\mathrm{cm}$ 时示数 $2.2\\ \\mathrm{N}$，深度 $9\\ \\mathrm{cm}$ 时示数仍为 $2.2\\ \\mathrm{N}$。读数说明了什么？",
    ),
    a: t("Once fully immersed, the buoyant force does not depend on depth", "浸没后浮力与深度无关"),
    wrong: [
      {
        text: t("The buoyant force grows with depth", "浮力随深度增大"),
        why: t("The readings are equal at both depths.", "两个深度的示数相同。"),
      },
      { text: t("There is no buoyant force", "没有浮力"), why: t("The reading dropped by 0.8 N.", "示数减小了 0.8 N。") },
    ],
    reason: t(
      "$F_\\text{b} = 3.0 - 2.2 = 0.8\\ \\mathrm{N}$ at both depths: **no** dependence on depth once fully under.",
      "两个深度的浮力都是 $3.0 - 2.2 = 0.8\\ \\mathrm{N}$，浸没后浮力与深度**无关**。",
    ),
  },
  {
    q: t(
      "A block weighing $3.0\\ \\mathrm{N}$ reads $2.8\\ \\mathrm{N}$ a quarter under water, $2.6\\ \\mathrm{N}$ half under and $2.2\\ \\mathrm{N}$ fully under. What do the readings show?",
      "重 $3.0\\ \\mathrm{N}$ 的物块浸入水中四分之一时示数 $2.8\\ \\mathrm{N}$，一半时 $2.6\\ \\mathrm{N}$，浸没时 $2.2\\ \\mathrm{N}$。读数说明了什么？",
    ),
    a: t("The more of the body is under, the larger the buoyant force", "排开液体的体积越大，浮力越大"),
    wrong: [
      {
        text: t("The buoyant force falls as the body goes in", "浸入越多浮力越小"),
        why: t("The reading falls, so the buoyant force grows.", "示数减小，说明浮力增大。"),
      },
      {
        text: t("The buoyant force depends on depth only", "浮力只与深度有关"),
        why: t("Before full immersion depth and volume change together.", "浸没前深度和体积同时变化。"),
      },
    ],
    reason: t(
      "Buoyant forces $0.2$, $0.4$, $0.8\\ \\mathrm{N}$: they grow with the **immersed volume**.",
      "浮力分别为 $0.2$、$0.4$、$0.8\\ \\mathrm{N}$，随**排开液体的体积**增大。",
    ),
  },
  {
    q: t(
      "A block weighing $3.0\\ \\mathrm{N}$ reads $2.2\\ \\mathrm{N}$ fully in water and $2.0\\ \\mathrm{N}$ fully in salt water. What do the readings show?",
      "重 $3.0\\ \\mathrm{N}$ 的物块浸没在水中示数 $2.2\\ \\mathrm{N}$，浸没在盐水中示数 $2.0\\ \\mathrm{N}$。读数说明了什么？",
    ),
    a: t("The denser liquid gives the larger buoyant force", "液体密度越大，浮力越大"),
    wrong: [
      {
        text: t("Water gives the larger buoyant force", "水中的浮力更大"),
        why: t("The reading is lower in salt water, so its buoyant force is larger.", "盐水中示数更小，浮力更大。"),
      },
      { text: t("The liquid makes no difference", "液体种类没有影响"), why: t("The readings differ.", "两次示数不同。") },
    ],
    reason: t(
      "$0.8\\ \\mathrm{N}$ in water, $1.0\\ \\mathrm{N}$ in salt water: the **denser** liquid pushes up more.",
      "水中浮力 $0.8\\ \\mathrm{N}$，盐水中 $1.0\\ \\mathrm{N}$，**密度大**的液体浮力大。",
    ),
  },
  {
    q: t(
      "A copper block and an aluminium block of the same volume, fully in water, lose $0.5\\ \\mathrm{N}$ and $0.5\\ \\mathrm{N}$ of their readings. What does this show?",
      "体积相同的铜块和铝块浸没在水中，示数都减小了 $0.5\\ \\mathrm{N}$。说明了什么？",
    ),
    a: t("The buoyant force does not depend on the body's own density", "浮力与物体自身的密度无关"),
    wrong: [
      {
        text: t("Heavier bodies feel larger buoyant forces", "越重的物体浮力越大"),
        why: t("Copper is heavier, yet the forces are equal.", "铜块更重，但浮力相等。"),
      },
      {
        text: t("Copper and aluminium weigh the same", "铜块和铝块一样重"),
        why: t("They do not; their losses are what is equal.", "它们不一样重，相等的是示数的减小量。"),
      },
    ],
    reason: t(
      "Equal volumes in the same liquid give **equal** buoyant forces, whatever the material.",
      "同种液体中排开相同体积，浮力**相等**，与材料无关。",
    ),
  },
  {
    q: t(
      "During a reading the block touches the bottom of the beaker. How does this affect the buoyant force worked out from the reading?",
      "读数时物块碰到了烧杯底。这对由示数算出的浮力有什么影响？",
    ),
    a: t("It comes out too large: the bottom also holds the block up", "算出的浮力偏大：杯底也托住了物块"),
    wrong: [
      { text: t("It comes out too small", "偏小"), why: t("The bottom's push lowers the reading further.", "杯底的支持力使示数更小。") },
      { text: t("No effect", "没有影响"), why: t("Part of the weight is now on the bottom.", "部分重力由杯底承担了。") },
    ],
    reason: t(
      "The bottom pushes up too, so the reading drops more and $G - F$ is **too large**.",
      "杯底也有向上的支持力，示数更小，$G - F$ **偏大**。",
    ),
  },
  {
    q: t(
      "A student first measures the block in water, then takes it out and weighs it in air. How does this affect the buoyant force found?",
      "某同学先测物块在水中的示数，再取出在空气中测重力。这对求出的浮力有什么影响？",
    ),
    a: t("Too large: the wet block weighs a little more", "偏大：物块沾了水，重力测量值偏大"),
    wrong: [
      { text: t("Too small", "偏小"), why: t("Water on the block adds to G.", "沾的水使 G 偏大。") },
      { text: t("No effect", "没有影响"), why: t("The water clinging to it is weighed too.", "附着的水也被称进去了。") },
    ],
    reason: t(
      "Weigh in **air first**: water clinging to the block raises $G$, and so $G - F$.",
      "应**先在空气中**测重力；物块沾水使 $G$ 偏大，$G - F$ 也偏大。",
    ),
  },
  {
    q: t("Before weighing, the spring balance should be zeroed", "称量前，弹簧测力计应"),
    a: t("held upright, as it will be used", "在竖直方向调零，与使用时一致"),
    wrong: [
      {
        text: t("lying flat on the table", "平放在桌上调零"),
        why: t("The spring's own weight then pulls differently.", "那样弹簧自重的影响与竖直使用时不同。"),
      },
      {
        text: t("only if the pointer is far off", "指针偏差很大时才调"),
        why: t("Any offset enters every reading.", "任何偏差都会进入每次读数。"),
      },
    ],
    reason: t("Zero it in the **direction of use**, vertical here.", "要在**使用的方向**上调零，这里是竖直方向。"),
  },
  {
    q: t("Why must the block hang still before the reading in the liquid is taken?", "为什么要在物块静止时读液体中的示数？"),
    a: t("Only then are the forces on it balanced, so that $G = F + F_\\text{b}$", "只有静止时受力平衡，才有 $G = F + F_\\text{浮}$"),
    wrong: [
      {
        text: t("A moving block has no buoyant force", "运动的物块不受浮力"),
        why: t("It does; the balance just does not show it correctly.", "受浮力，只是示数不准。"),
      },
      { text: t("To let the water warm up", "让水变暖"), why: t("Temperature has nothing to do with it.", "与温度无关。") },
    ],
    reason: t(
      "$F_\\text{b} = G - F$ comes from **balanced** forces, true only while the block is still.",
      "$F_\\text{浮} = G - F$ 来自**受力平衡**，只有静止时成立。",
    ),
  },
  {
    q: t(
      "A student concludes from one block that the buoyant force grows with depth, having read it at depths before it was fully under. What was the mistake?",
      "某同学在物块浸没之前改变深度读数，得出“浮力随深度增大”。错在哪里？",
    ),
    a: t("Going deeper also put more of the block under: the volume changed too", "深度增大的同时浸入的体积也增大了"),
    wrong: [
      {
        text: t("Nothing: buoyancy grows with depth", "没有错，浮力就是随深度增大"),
        why: t("After full immersion it stays the same.", "浸没后浮力不再变化。"),
      },
      {
        text: t("The balance was misread", "测力计读错了"),
        why: t("The readings could be right; the reasoning is wrong.", "读数可能没错，错的是推理。"),
      },
    ],
    reason: t(
      "Two variables changed together; test depth only **after** the body is fully under.",
      "两个量同时变化；要在**浸没后**再研究深度。",
    ),
  },
  {
    q: t("Why is the experiment repeated with several blocks and liquids?", "为什么要用多个物块和多种液体重复实验？"),
    a: t("So that the conclusion is general, not true of one block only", "使结论具有普遍性"),
    wrong: [
      {
        text: t("To average away the buoyant force", "把浮力平均掉"),
        why: t("Repeating looks for a rule, not to remove the force.", "重复是为了找规律。"),
      },
      { text: t("Because one block always gives a wrong reading", "因为一个物块读数总是错的"), why: t("Nothing says so.", "并无此说明。") },
    ],
    reason: t("A rule must hold for **many** bodies and liquids.", "规律要对**多种**物体和液体都成立。"),
  },
  {
    q: t(
      "Once the block is fully under water, how does its buoyant force just below the surface compare with that deeper down?",
      "物块浸没后，刚没过水面时的浮力与在更深处时相比怎样？",
    ),
    a: t("The same", "相同"),
    wrong: [
      {
        text: t("Smaller near the surface", "靠近水面时更小"),
        why: t("Fully immersed, the displaced volume is the same everywhere.", "浸没后排开液体的体积处处相同。"),
      },
      {
        text: t("Larger near the surface", "靠近水面时更大"),
        why: t("Depth does not change the displaced volume.", "深度不改变排开液体的体积。"),
      },
    ],
    reason: t(
      "The top and bottom pressures both grow with depth, by the **same** amount: their difference stays the same.",
      "上下表面的压强随深度增加**相同**的量，压力差不变。",
    ),
  },
  {
    q: t("What do the experiments show the buoyant force depends on?", "实验表明浮力的大小与什么有关？"),
    a: t("The volume of liquid displaced and the density of the liquid", "排开液体的体积和液体的密度"),
    wrong: [
      {
        text: t("The depth and the weight of the body", "深度和物体的重力"),
        why: t("Neither changes the force once the body is fully under.", "浸没后这两者都不影响浮力。"),
      },
      {
        text: t("The body's density and shape", "物体的密度和形状"),
        why: t("Equal volumes of different materials feel equal forces.", "体积相同、材料不同的物体浮力相等。"),
      },
    ],
    reason: t(
      "Only the **volume displaced** and the **liquid's density** matter, which leads to Archimedes' principle.",
      "只与**排开液体的体积**和**液体的密度**有关，由此得出阿基米德原理。",
    ),
  },
];

const buoyancyConclusions = bankKP(
  "conclusions-of-the-buoyancy-experiment",
  t("Data, errors and conclusions", "数据、误差与结论"),
  t(
    `Record each run in a table: the body, the liquid, how much is under and at what depth, the reading in air $G$, the reading in the liquid $F$, and $F_\\text{b} = G - F$. The runs show the buoyant force
- grows with the **volume of liquid displaced**;
- grows with the **density of the liquid**;
- does **not** depend on depth once the body is fully under, nor on the body's own density or weight.

Errors to avoid: the body touching the bottom or sides; weighing the wet body in air after the liquid; reading while it swings; a balance zeroed lying flat.

> **Watch out.** Before full immersion, depth and immersed volume change together: that is why buoyancy seems to grow with depth.`,
    `把每次实验记入表格：物体、液体、浸入多少、深度、空气中示数 $G$、液体中示数 $F$、$F_\\text{浮} = G - F$。实验表明浮力
- 随**排开液体的体积**增大而增大；
- 随**液体的密度**增大而增大；
- 浸没后与深度**无关**，也与物体自身的密度、重力无关。

要避免的误差：物体碰到容器底或壁；先测液体中再测空气中（物体沾水）；物体晃动时读数；测力计平放调零。

> **注意。** 浸没前，深度和浸入的体积同时变化，所以会误以为浮力随深度增大。`,
  ),
  buoyancyDataBank,
  t("Work out G − F for each reading and see which change moves it.", "算出每次的 G − F，看哪个量的改变使它变化。"),
);

/** buoyancyExperimentMiddle is the topic of the required experiment on what the buoyant force depends on. */
export const buoyancyExperimentMiddle: TopicDef = {
  id: "buoyancy-experiment-middle",
  title: t("The Experiment on What Buoyancy Depends On", "探究浮力大小与哪些因素有关"),
  summary: t(
    "Find buoyant forces from spring-balance readings in air and in liquids, control variables, and draw what the buoyant force depends on from the data.",
    "由弹簧测力计在空气中和液体中的示数求浮力，控制变量，从数据得出浮力的大小与哪些因素有关。",
  ),
  strand: "mechanics",
  prerequisites: ["buoyancy-by-weighing"],
  encompasses: [],
  intro: t(
    `Lower a stone on a spring balance into water and the reading drops, a little at first, then more, and then not at all however deep it goes. Put it in salt water and the reading drops further.

The experiment measures the buoyant force by weighing, changes one thing at a time, and finds which things matter and which do not.`,
    `把挂在弹簧测力计下的石块慢慢放入水中，示数先略减小，再减小得更多，浸没后无论多深都不再变化；放入盐水中，示数减小得更多。

本实验用称重法测浮力，每次只改变一个量，找出哪些因素影响浮力，哪些不影响。`,
  ),
  knowledgePoints: [buoyancyReadings, buoyancyFactors, buoyancyConclusions],
};

// The magnetic field outside a current-carrying solenoid

type Spot = "left" | "right" | "above" | "below";
const spots: Record<Spot, readonly [number, number]> = { left: [45, 130], right: [440, 130], above: [240, 32], below: [240, 228] };

/** compass draws a small compass at (x, y) whose needle's N half, filled, points left (−1) or right (+1). */
const compass = (x: number, y: number, d: 1 | -1) =>
  `<circle cx="${x}" cy="${y}" r="13"/><polygon class="accent" points="${x + 9 * d},${y} ${x},${y - 3} ${x},${y + 3}" fill="currentColor" stroke="none"/><polygon points="${x - 9 * d},${y} ${x},${y - 3} ${x},${y + 3}"/>`;

/** coilOnCard places the solenoid drawing, its ends labelled, on a card 480 wide and 260 high, its axis at y = 130. */
const coilOnCard = (ends: readonly [string, string], current?: "up" | "down") =>
  `<rect x="6" y="6" width="468" height="248" rx="4" stroke-width="1"/><g transform="translate(60 40)">${inner(solenoid({ ends, ...(current ? { current } : {}) }))}</g>`;

/**
 * filingsFigure draws the experiment: a solenoid through a card, current up its front turns so that its N pole is on
 * the left, iron filings lying along lines that loop from one end to the other outside the coil and run out along the
 * axis, and four small compasses, beyond each end and above and below the middle, their N ends filled.
 */
function filingsFigure(): string {
  const lines = [
    "M 130 118 C 70 10, 410 10, 350 118",
    "M 130 142 C 70 250, 410 250, 350 142",
    "M 132 110 C 110 60, 370 60, 348 110",
    "M 132 150 C 110 200, 370 200, 348 150",
    "M 120 130 H 64",
    "M 360 130 H 422",
  ]
    .map((d) => `<path d="${d}" stroke-width="1" stroke-dasharray="2 4"/>`)
    .join("");
  const [l, r, a, b] = [spots.left, spots.right, spots.above, spots.below];
  return `${svgOpen(480, 260)}${coilOnCard(["", ""], "up")}${lines}${compass(l[0], l[1], -1)}${compass(r[0], r[1], -1)}${compass(a[0], a[1], 1)}${compass(b[0], b[1], 1)}</svg>`;
}

const filingsAlt = fig(
  filingsFigure(),
  "A solenoid through a horizontal card, the arrows on its front turns pointing up. Iron filings on the card lie in lines that leave one end of the coil, loop round above and below it and enter the other end, and run straight out along the axis beyond both ends. Four small compasses: beyond the left end and beyond the right end their N ends point left; above and below the middle of the coil their N ends point right.",
  "螺线管穿过水平放置的硬纸板，前面导线上的箭头向上。纸板上的铁屑排成从线圈一端出来、在上方和下方绕到另一端进入的曲线，并沿轴线从两端向外延伸。四个小磁针：在左端外侧和右端外侧的，N 极都指向左；在线圈中部上方和下方的，N 极都指向右。",
);

const filingsBank: readonly Situation[] = [
  {
    q: t(
      "Why is the card tapped gently after the iron filings are sprinkled on it, with the current on?",
      "通电后撒上铁屑，为什么要轻敲纸板？",
    ),
    a: t("So that the filings, freed from friction, turn to lie along the field", "减小摩擦，使铁屑能转动并沿磁场方向排列"),
    wrong: [
      { text: t("To magnetize the coil", "使线圈磁化"), why: t("The current does that.", "是电流使线圈产生磁场。") },
      {
        text: t("To spread the filings evenly over the card", "把铁屑铺均匀"),
        why: t("Even spreading is not the aim; lining up is.", "目的不是铺匀，而是让铁屑排列起来。"),
      },
    ],
    reason: t(
      "Each filing becomes a tiny magnet, but friction holds it; tapping lets it **turn along the field**.",
      "每粒铁屑被磁化成小磁针，但受摩擦不易转动，轻敲使它们**沿磁场方向排列**。",
    ),
  },
  {
    q: t("What does the pattern of iron filings outside the solenoid look like?", "螺线管外部铁屑的分布像什么？"),
    a: t("The pattern round a bar magnet", "条形磁体周围的铁屑分布"),
    wrong: [
      {
        text: t("Circles round each turn of wire only", "只围绕每匝导线的圆"),
        why: t("The turns' fields add into one pattern like a bar magnet's.", "各匝的磁场叠加成与条形磁体相似的分布。"),
      },
      {
        text: t("Straight parallel lines everywhere", "到处都是平行直线"),
        why: t("Outside, the lines loop from end to end.", "外部的磁感线从一端绕到另一端。"),
      },
    ],
    reason: t(
      "Outside, a current-carrying solenoid's field is **like a bar magnet's**, with poles at its ends.",
      "通电螺线管外部的磁场与**条形磁体**的相似，两端相当于两个磁极。",
    ),
  },
  {
    q: t("Can the iron filings show which way the field points?", "铁屑能显示磁场的方向吗？"),
    a: t("No: they show its shape; small compasses show its direction", "不能：铁屑只显示分布，方向要用小磁针判断"),
    wrong: [
      {
        text: t("Yes, they point from N to S", "能，它们从 N 指向 S"),
        why: t("A filing has no marked end; it lies along the line either way.", "铁屑两端没有区别，只能沿线排列。"),
      },
      {
        text: t("Yes, the thick end points to N", "能，粗的一端指向 N"),
        why: t("Filings have no thick end that means anything.", "铁屑没有可区分方向的一端。"),
      },
    ],
    reason: t(
      "A filing lines up **along** the field but has no N mark; a compass needle's **N end** gives the direction.",
      "铁屑只能**沿**磁场排列，没有 N 极标记；小磁针 **N 极**的指向才是磁场方向。",
    ),
  },
  {
    q: t("With the current off, which way do the small compasses on the card point?", "断开电流时，纸板上的小磁针指向哪里？"),
    a: t("All north, along the Earth's field", "都指向南北方向（地磁场）"),
    wrong: [
      { text: t("Towards the coil", "指向线圈"), why: t("With no current the coil has no field.", "没有电流，线圈没有磁场。") },
      { text: t("In any direction they were left", "停在任意方向"), why: t("The Earth's field turns them.", "地磁场会使它们转动。") },
    ],
    reason: t(
      "Without the coil's field only the **Earth's** acts; check this before switching on, so that a turn shows the coil's field.",
      "没有线圈的磁场时只受**地磁场**作用；通电前先观察，通电后的偏转才能说明线圈的磁场。",
    ),
  },
  {
    q: t("When the current is reversed, what happens to the compasses and to the filings?", "改变电流方向后，小磁针和铁屑会怎样？"),
    a: t("Every compass turns round; the pattern of filings stays the same", "每个小磁针都反向，铁屑的分布不变"),
    wrong: [
      {
        text: t("The filings rearrange; the compasses stay", "铁屑重新排列，小磁针不变"),
        why: t("The shape stays; the direction reverses.", "分布不变，方向反向。"),
      },
      { text: t("Nothing changes", "都不变"), why: t("The poles swap, so the compasses turn.", "磁极互换，小磁针转向。") },
    ],
    reason: t(
      "Reversing the current **swaps the poles**: the field keeps its shape but points the other way.",
      "改变电流方向使**磁极互换**，磁场分布不变而方向相反。",
    ),
  },
  {
    q: t("Why is the switch closed only briefly in this experiment?", "为什么实验中开关只短时间闭合？"),
    a: t("The coil has little resistance; a long current heats it and drains the battery", "线圈电阻小，长时间通电会发热、耗电"),
    wrong: [
      { text: t("The field takes a long time to build up", "磁场需要很长时间才建立"), why: t("It appears at once.", "磁场是立即产生的。") },
      { text: t("The filings would melt", "铁屑会熔化"), why: t("They do not get hot enough.", "不会热到那种程度。") },
    ],
    reason: t(
      "A low-resistance coil across a battery is close to a **short circuit**: keep the current on only while looking.",
      "电阻很小的线圈接在电源上接近**短路**，只在观察时通电。",
    ),
  },
  {
    q: t("Why are several small compasses used rather than one large one?", "为什么用多个小磁针，而不用一个大磁针？"),
    a: t(
      "Small ones show the direction at many points at once without disturbing the field much",
      "小磁针能同时显示多处的方向，对磁场影响小",
    ),
    wrong: [
      {
        text: t("A large compass would not move", "大磁针不会转动"),
        why: t("It moves, but shows only one place.", "大磁针会转，只是只能显示一处。"),
      },
      { text: t("Small ones are stronger magnets", "小磁针磁性更强"), why: t("Size is not about strength here.", "这里与磁性强弱无关。") },
    ],
    reason: t(
      "The field differs from place to place: **small** compasses at **many** points map it.",
      "各处磁场方向不同，要在**多处**放**小**磁针。",
    ),
  },
  {
    q: t(
      "What else, besides the current's direction, decides which end of the solenoid is N?",
      "除了电流方向，还有什么决定螺线管哪端是 N 极？",
    ),
    a: t("The way the wire is wound", "导线的绕向"),
    wrong: [
      { text: t("The number of turns", "匝数"), why: t("Turns change the strength, not the poles.", "匝数影响磁性强弱，不影响极性。") },
      {
        text: t("The size of the current", "电流大小"),
        why: t("Size changes the strength, not the poles.", "电流大小影响强弱，不影响极性。"),
      },
    ],
    reason: t(
      "The poles follow the current **round** the coil, set by both the current's direction and the **winding**.",
      "磁极由电流**环绕**的方向决定，即由电流方向和**绕向**共同决定。",
    ),
  },
  {
    q: t("Inside the coil, which way does the field point?", "螺线管内部的磁场方向是怎样的？"),
    a: t("From the S end to the N end", "从 S 极指向 N 极"),
    wrong: [
      {
        text: t("From the N end to the S end", "从 N 极指向 S 极"),
        why: t("That is outside; inside the lines return.", "那是外部，内部的磁感线回到 N 极。"),
      },
      { text: t("There is no field inside", "内部没有磁场"), why: t("The field inside is the strongest.", "内部磁场最强。") },
    ],
    reason: t(
      "Field lines are **closed**: out of N, round outside to S, and back **inside** from S to N.",
      "磁感线是**闭合**的：从 N 极出来，经外部到 S 极，再从**内部**由 S 极回到 N 极。",
    ),
  },
  {
    q: t("Why is the coil set up with its axis pointing east–west?", "为什么常让螺线管的轴线沿东西方向放置？"),
    a: t(
      "So that the compasses on its axis, pointing north before, turn clearly when the current is on",
      "这样轴线上原本指向南北的小磁针通电后偏转明显",
    ),
    wrong: [
      {
        text: t("The coil works only east–west", "线圈只有东西放置才起作用"),
        why: t("It works in any direction.", "任何方向都会产生磁场。"),
      },
      {
        text: t("To avoid the Earth's field entirely", "完全避开地磁场"),
        why: t("The Earth's field is always there.", "地磁场总是存在的。"),
      },
    ],
    reason: t(
      "Along an east–west axis the coil's field is **across** the Earth's, so a deflection is easy to see.",
      "轴线沿东西方向时，线圈的磁场与地磁场**垂直**，偏转容易看出。",
    ),
  },
  {
    q: t(
      "How can the experiment show that the field's direction depends on the current's direction?",
      "怎样用实验说明磁场方向与电流方向有关？",
    ),
    a: t(
      "Swap the battery's leads, keeping the coil the same, and see the compasses reverse",
      "只对调电源的正负极，线圈不变，观察小磁针是否反向",
    ),
    wrong: [
      { text: t("Use a stronger battery", "换更强的电池"), why: t("That changes the size, not the direction.", "那只改变电流大小。") },
      { text: t("Add more turns", "增加匝数"), why: t("That changes the strength, not the direction.", "那只改变强弱。") },
    ],
    reason: t(
      "Change **only** the current's direction (control of variables) and watch the needles.",
      "**只**改变电流方向（控制变量），观察小磁针。",
    ),
  },
  {
    q: t(
      "A solenoid hung freely by a thread, with current on, comes to rest. How does it lie?",
      "把通电螺线管用细线悬挂，使其能自由转动，静止时怎样？",
    ),
    a: t("Along north–south, its N end to the north, like a compass", "沿南北方向，N 极指北，像指南针一样"),
    wrong: [
      { text: t("In any direction", "任意方向"), why: t("It is a magnet, turned by the Earth's field.", "它是磁体，受地磁场作用。") },
      { text: t("East–west", "东西方向"), why: t("A magnet lines up north–south.", "磁体静止时沿南北方向。") },
    ],
    reason: t(
      "A current-carrying solenoid **is** a magnet, so it points like a compass.",
      "通电螺线管**就是**一个磁体，会像指南针一样指南北。",
    ),
  },
];

const filingsMethod = bankKP(
  "filings-and-compasses-round-a-solenoid",
  t("Iron filings and compasses", "铁屑和小磁针"),
  t(
    `The solenoid is threaded through a card. With the current on:
- sprinkle **iron filings** on the card and tap it gently: they line up along the field and show its **shape**, the same as round a bar magnet;
- put **small compasses** round it: the N end of each needle shows the field's **direction** there.

{{figure 0}}

Outside, the field runs from the N end round to the S end; inside, from S back to N. Reverse the current and every compass turns round while the filings keep their pattern.

Good practice: look at the compasses with the current off first (they point north); close the switch only briefly; change one thing at a time.

> **Watch out.** Filings show the shape of a field but not its direction.`,
    `把螺线管穿过一块硬纸板，通电后：
- 在纸板上撒**铁屑**并轻敲，铁屑沿磁场排列，显示磁场的**分布**，与条形磁体的相同；
- 在周围放**小磁针**，每个磁针 N 极的指向就是该处磁场的**方向**。

{{figure 0}}

外部磁场从 N 极绕到 S 极，内部从 S 极回到 N 极。改变电流方向，每个小磁针都反向，铁屑的分布不变。

正确的做法：通电前先看小磁针（指向南北）；开关只短时间闭合；每次只改变一个量。

> **注意。** 铁屑只能显示磁场的分布，不能显示方向。`,
  ),
  filingsBank,
  t("Ask what filings can show and what only a compass can.", "想一想铁屑能显示什么，什么只有小磁针能显示。"),
  [filingsAlt],
);

interface CompassCase {
  readonly ends: readonly [string, string];
  readonly current?: "up" | "down";
  /** nLeft says, when no current is drawn, whether the left end is given as the N pole. */
  readonly nLeft?: boolean;
  readonly spot: Spot;
}
const compassCases: readonly CompassCase[] = [
  { ends: ["A", "B"], current: "up", spot: "left" },
  { ends: ["A", "B"], current: "up", spot: "above" },
  { ends: ["C", "D"], current: "down", spot: "right" },
  { ends: ["C", "D"], current: "down", spot: "below" },
  { ends: ["E", "F"], current: "up", spot: "right" },
  { ends: ["A", "B"], current: "down", spot: "left" },
  { ends: ["C", "D"], current: "up", spot: "below" },
  { ends: ["E", "F"], current: "down", spot: "above" },
  { ends: ["A", "B"], nLeft: true, spot: "right" },
  { ends: ["C", "D"], nLeft: false, spot: "above" },
  { ends: ["E", "F"], nLeft: false, spot: "left" },
  { ends: ["A", "B"], nLeft: true, spot: "below" },
];

const spotName: Record<Spot, Text> = {
  left: t("beyond the left end, on the axis", "左端外侧的轴线上"),
  right: t("beyond the right end, on the axis", "右端外侧的轴线上"),
  above: t("above the middle of the coil", "线圈中部的上方"),
  below: t("below the middle of the coil", "线圈中部的下方"),
};

const compassDirections: KnowledgePointDef = {
  id: "compass-needles-round-a-solenoid",
  title: t("Which way the compasses point", "小磁针的指向"),
  explanation: t(
    `Find the poles first, by the **right-hand grip rule**: fingers along the current in the front turns, thumb towards N. Then follow the field lines:
- **beyond either end**, on the axis, the field points **away from N** and **towards S**: beyond the N end it points outwards, beyond the S end inwards, towards the coil;
- **beside the coil**, above or below its middle, the field runs **from the N end towards the S end**, opposite to the field inside;
- a compass's **N end** points along the field.

So with the N pole on the left, compasses beyond both ends point left, and compasses above and below point right.

> **Watch out.** Beyond the S end the needle points towards the coil, not away from it: its N end is pulled by the coil's S pole.`,
    `先用**安培定则**判断磁极：四指顺着前面导线中电流的方向，大拇指指向 N 极。再沿磁感线判断：
- **两端外侧**的轴线上，磁场**背离 N 极**、**指向 S 极**：N 极外侧向外，S 极外侧指向线圈；
- **线圈旁边**（中部上方或下方），磁场**从 N 极一端指向 S 极一端**，与内部方向相反；
- 小磁针 **N 极**的指向就是磁场方向。

所以 N 极在左端时，两端外侧的小磁针都指向左，上方和下方的都指向右。

> **注意。** S 极外侧的小磁针 N 极指向线圈，而不是背离线圈：它被线圈的 S 极吸引。`,
  ),
  generate(rng): Problem {
    const c = rng.cycle(compassCases);
    const [l, r] = c.ends;
    const nLeft = c.current ? c.current === "up" : (c.nLeft ?? true);
    const nEnd = nLeft ? l : r;
    const onAxis = c.spot === "left" || c.spot === "right";
    const pointsLeft = nLeft === onAxis;
    const left = t("To the left", "向左");
    const right = t("To the right", "向右");
    const [x, y] = spots[c.spot];
    const marker = `<circle cx="${x}" cy="${y}" r="13" stroke-dasharray="3 3"/><text x="${x}" y="${y + 5}" stroke="none" fill="currentColor" font-style="italic">P</text>`;
    const given = c.current
      ? t(`The arrows show the current in the front turns of solenoid ${l}${r}.`, `箭头表示螺线管 ${l}${r} 前面导线中的电流方向。`)
      : t(`End ${nEnd} of solenoid ${l}${r} is its N pole.`, `螺线管 ${l}${r} 的 ${nEnd} 端是 N 极。`);
    const why = c.current
      ? t(
          `By the right-hand grip rule, fingers ${c.current}ward along the front turns, the thumb points to end ${nEnd}: the N pole.`,
          `由安培定则，四指顺着前面导线向${c.current === "up" ? "上" : "下"}，大拇指指向 ${nEnd} 端，${nEnd} 端为 N 极。`,
        )
      : t(`End ${nEnd} is the N pole.`, `${nEnd} 端为 N 极。`);
    const field = onAxis
      ? t(
          `P lies on the axis beyond end ${c.spot === "left" ? l : r}; there the field points away from the N end and towards the S end, so **to the ${pointsLeft ? "left" : "right"}**.`,
          `P 在 ${c.spot === "left" ? l : r} 端外侧的轴线上，那里的磁场背离 N 极、指向 S 极，所以**向${pointsLeft ? "左" : "右"}**。`,
        )
      : t(
          `P lies beside the coil; outside, the field runs from the N end ${nEnd} towards the S end, so **to the ${pointsLeft ? "left" : "right"}**.`,
          `P 在线圈旁边，外部磁场从 N 极 ${nEnd} 端指向 S 极一端，所以**向${pointsLeft ? "左" : "右"}**。`,
        );
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `${given.en} A small compass is placed at P, ${spotName[c.spot].en}. Which way does the N end of its needle point when the current flows?`,
          `${given["zh-CN"]}在${spotName[c.spot]["zh-CN"]}的 P 处放一个小磁针。通电时小磁针的 N 极指向哪里？`,
        ),
        correct: pointsLeft ? left : right,
        wrong: [
          {
            text: pointsLeft ? right : left,
            why: onAxis
              ? t("On the axis beyond an end, the field leaves N and heads for S.", "两端外侧的轴线上，磁场背离 N 极、指向 S 极。")
              : t("Beside the coil the field runs from N to S, against the field inside.", "线圈旁边磁场从 N 极指向 S 极，与内部相反。"),
          },
        ],
        order: [left, right],
        solution: withCheck(
          t(`${why.en} ${field.en}`, `${why["zh-CN"]}${field["zh-CN"]}`),
          t(
            "The needle's N end lies along the field line through P, as in the pattern of filings. ✓",
            "小磁针 N 极沿过 P 点的磁感线方向，与铁屑的分布一致。✓",
          ),
        ),
      }),
      figure: fig(
        `${svgOpen(480, 260)}${coilOnCard(c.ends, c.current)}${marker}</svg>`,
        `A solenoid with ends ${l} (left) and ${r} (right)${c.current ? `; arrows on the front turns point ${c.current}` : ""}. A dashed circle marked P shows where a small compass is put, ${spotName[c.spot].en}.`,
        `螺线管左端为 ${l}，右端为 ${r}${c.current ? `；前面导线上的箭头向${c.current === "up" ? "上" : "下"}` : ""}。标有 P 的虚线圆表示小磁针的位置：${spotName[c.spot]["zh-CN"]}。`,
      ),
    };
  },
};

const solenoidConclusionBank: readonly Situation[] = [
  {
    q: t("What do the filings and compasses show about the field outside the solenoid?", "铁屑和小磁针说明通电螺线管外部的磁场怎样？"),
    a: t("It is like a bar magnet's, with the poles at the ends", "与条形磁体的磁场相似，两端是磁极"),
    wrong: [
      {
        text: t("It is like a single straight wire's", "与一根直导线的磁场相似"),
        why: t("A straight wire's lines are circles round it.", "直导线的磁感线是围绕它的同心圆。"),
      },
      { text: t("It is uniform everywhere", "处处均匀"), why: t("The filings crowd at the ends.", "两端铁屑最密。") },
    ],
    reason: t("Outside, the pattern and the compasses match a **bar magnet's**.", "外部的分布和小磁针指向都与**条形磁体**的相同。"),
  },
  {
    q: t("What does reversing the current show?", "改变电流方向说明了什么？"),
    a: t("The poles of the solenoid depend on the direction of the current", "螺线管的极性与电流方向有关"),
    wrong: [
      {
        text: t("The field's strength depends on the current", "磁场强弱与电流有关"),
        why: t("The direction, not the strength, was changed.", "改变的是方向，不是大小。"),
      },
      {
        text: t("The field's shape depends on the current's direction", "磁场分布与电流方向有关"),
        why: t("The filings' pattern stays the same.", "铁屑的分布不变。"),
      },
    ],
    reason: t(
      "The compasses all turn round: the **poles swap** when the current reverses.",
      "小磁针全部反向，电流方向改变时**磁极互换**。",
    ),
  },
  {
    q: t("Which rule sums up how the poles follow the current?", "哪条规则概括了磁极与电流方向的关系？"),
    a: t("The right-hand grip rule: fingers with the current, thumb to N", "安培定则：四指指向电流方向，大拇指指向 N 极"),
    wrong: [
      {
        text: t("The left-hand rule", "左手定则"),
        why: t("That gives the force on a current in a field.", "左手定则判断通电导线在磁场中的受力。"),
      },
      {
        text: t("The poles are always at the battery's + end", "N 极总在电源正极一端"),
        why: t("The winding matters as well.", "还与绕向有关。"),
      },
    ],
    reason: t(
      "Gripping with the **right hand**, fingers along the current, the **thumb** points to N.",
      "用**右手**握住螺线管，四指指向电流方向，**大拇指**指向 N 极。",
    ),
  },
  {
    q: t(
      "Two identical tubes are wound with wire in opposite senses and joined to the battery the same way. What do the compasses show?",
      "在两个相同的管子上按相反的绕向绕线，按同样方式接在电源上。小磁针会显示什么？",
    ),
    a: t("Opposite poles at the same ends", "同一端的磁极相反"),
    wrong: [
      {
        text: t("The same poles", "磁极相同"),
        why: t("Opposite windings send the current round the opposite way.", "绕向相反，电流环绕方向相反。"),
      },
      {
        text: t("No field in one of them", "其中一个没有磁场"),
        why: t("Both carry current, so both have fields.", "两个都通电，都有磁场。"),
      },
    ],
    reason: t(
      "With the leads the same, the opposite **winding** reverses the current's sense round the coil, and so the poles.",
      "接线相同而**绕向**相反，电流环绕方向相反，磁极也相反。",
    ),
  },
  {
    q: t("Where are the filings crowded most densely?", "铁屑在哪里最密集？"),
    a: t("Near the two ends of the solenoid", "螺线管两端附近"),
    wrong: [
      {
        text: t("Beside the middle of the coil, outside", "线圈中部外侧"),
        why: t("The field is weakest there outside.", "外部中间磁场较弱。"),
      },
      { text: t("Evenly everywhere", "各处一样"), why: t("The field is not uniform outside.", "外部磁场不均匀。") },
    ],
    reason: t(
      "As with a bar magnet, the field outside is **strongest at the poles**, the ends.",
      "与条形磁体一样，外部磁场在**两极（两端）**最强。",
    ),
  },
  {
    q: t(
      "A compass beyond the right end of a solenoid points towards the coil. Which end is the right end?",
      "螺线管右端外侧的小磁针 N 极指向线圈。右端是什么极？",
    ),
    a: t("An S pole", "S 极"),
    wrong: [
      { text: t("An N pole", "N 极"), why: t("A needle's N end is pulled towards an S pole.", "小磁针 N 极被 S 极吸引。") },
      { text: t("It cannot be told", "无法判断"), why: t("The needle's N end shows the field.", "小磁针 N 极指示了磁场方向。") },
    ],
    reason: t("Unlike poles attract: the needle's N end points **towards an S pole**.", "异名磁极相互吸引，N 极指向**S 极**。"),
  },
  {
    q: t("Why is the experiment done with several compasses in different places rather than one?", "为什么要在不同位置放多个小磁针？"),
    a: t("To find the direction all round the coil and see the whole pattern", "为了知道线圈周围各处的方向，看出整体分布"),
    wrong: [
      { text: t("To make the field stronger", "使磁场更强"), why: t("Compasses do not strengthen the coil.", "小磁针不会使磁场变强。") },
      { text: t("Because one compass would break", "因为一个会坏"), why: t("Nothing says so.", "并无此说明。") },
    ],
    reason: t(
      "The direction **changes from place to place**; many compasses show it everywhere at once.",
      "磁场方向**各处不同**，多个小磁针能同时显示。",
    ),
  },
  {
    q: t("With the same current, how could the filings' pattern be made clearer?", "电流不变时，怎样使铁屑的分布更明显？"),
    a: t("Use more turns, or put an iron core in the coil", "增加匝数或插入铁芯"),
    wrong: [
      {
        text: t("Reverse the current", "改变电流方向"),
        why: t("That reverses the direction, not the strength.", "那只改变方向，不改变强弱。"),
      },
      { text: t("Use a longer card", "用更长的纸板"), why: t("The card does not change the field.", "纸板不改变磁场。") },
    ],
    reason: t(
      "More **turns** or an **iron core** strengthens the field, as in an electromagnet.",
      "增加**匝数**或插入**铁芯**能增强磁场，这就是电磁铁。",
    ),
  },
  {
    q: t(
      "A student sees a compass beside the coil turn when the switch closes, but places it so close to an iron table leg that it points there with the current off too. What is wrong?",
      "某同学发现小磁针靠近铁质桌腿，断电时也指向桌腿。有什么问题？",
    ),
    a: t("The iron disturbs the compass; the experiment needs to be away from iron", "铁会干扰小磁针，实验要远离铁质物体"),
    wrong: [
      {
        text: t("Nothing; iron does not affect compasses", "没有问题，铁不影响小磁针"),
        why: t("A compass is attracted to iron.", "小磁针会被铁吸引。"),
      },
      { text: t("The coil is broken", "线圈断了"), why: t("The compass misbehaves with the current off.", "断电时小磁针就不正常。") },
    ],
    reason: t(
      "Nearby **iron** pulls the needle; keep magnets and iron away so only the coil's field shows.",
      "附近的**铁**会吸引小磁针，要远离磁体和铁，只让线圈的磁场起作用。",
    ),
  },
  {
    q: t(
      "Inside the coil a compass's N end points to the right. Which end of the coil is the N pole?",
      "螺线管内部的小磁针 N 极指向右。螺线管哪端是 N 极？",
    ),
    a: t("The right end", "右端"),
    wrong: [
      { text: t("The left end", "左端"), why: t("Inside, the field points towards N.", "内部磁场指向 N 极。") },
      { text: t("Neither", "都不是"), why: t("A current-carrying solenoid has two poles.", "通电螺线管有两个磁极。") },
    ],
    reason: t("Inside, the field runs **from S to N**, so N is the end it points to.", "内部磁场**从 S 极指向 N 极**，指向的一端是 N 极。"),
  },
  {
    q: t("What does the experiment show that a bar magnet cannot do?", "这个实验说明通电螺线管有什么条形磁体没有的特点？"),
    a: t("Its poles can be swapped, and its field switched off, by the current", "它的磁极能随电流改变，磁场能随电流通断"),
    wrong: [
      { text: t("It has no poles", "它没有磁极"), why: t("It has poles like a bar magnet.", "它像条形磁体一样有磁极。") },
      { text: t("Its field is not like a magnet's", "它的磁场与磁体的不同"), why: t("Outside it is the same shape.", "外部分布相同。") },
    ],
    reason: t(
      "The current **controls** the field: on, off and reversed. This is the idea behind electromagnets.",
      "电流可以**控制**磁场的有无和方向，这正是电磁铁的原理。",
    ),
  },
  {
    q: t("How should the observations be recorded?", "观察结果应怎样记录？"),
    a: t(
      "A sketch of the filings and the compasses for each direction of current, with the current and the poles marked",
      "对每种电流方向画出铁屑分布和小磁针指向，标出电流方向和磁极",
    ),
    wrong: [
      {
        text: t("Only whether the compasses moved", "只记小磁针是否转动"),
        why: t("The directions are what the experiment is about.", "实验关心的是方向。"),
      },
      {
        text: t("The reading of an ammeter", "电流表的示数"),
        why: t("The size of the current is not studied here.", "本实验不研究电流大小。"),
      },
    ],
    reason: t(
      "Sketches with the **current** and **poles** marked let the two runs be compared and the rule drawn.",
      "标出**电流方向**和**磁极**的示意图，便于比较两次实验、得出规律。",
    ),
  },
];

const solenoidConclusions = bankKP(
  "conclusions-of-the-solenoid-field-experiment",
  t("Conclusions of the experiment", "实验结论"),
  t(
    `The experiment finds:
- outside, a current-carrying solenoid's field is **like a bar magnet's**, its ends being the poles, the filings densest there;
- the poles depend on the **direction of the current** round the coil, and so on the current and the **winding**;
- reversing the current **swaps the poles**: every compass turns round, the filings' pattern stays.

The **right-hand grip rule** sums it up: grip the coil with the right hand, fingers along the current, and the thumb points to the N pole.

> **Watch out.** Keep iron and other magnets away, and check the compasses with the current off: they should all point north.`,
    `实验得出：
- 通电螺线管外部的磁场与**条形磁体**的相似，两端是磁极，那里铁屑最密；
- 磁极与线圈中**电流的环绕方向**有关，即与电流方向和**绕向**有关；
- 改变电流方向，**磁极互换**：小磁针全部反向，铁屑的分布不变。

**安培定则**概括为：用右手握住螺线管，四指指向电流方向，大拇指所指的一端是 N 极。

> **注意。** 要远离铁和其他磁体；通电前先检查小磁针，它们都应指向南北。`,
  ),
  solenoidConclusionBank,
  t("Find the poles first, then follow the field lines from N to S outside.", "先判断磁极，再沿外部磁感线从 N 极到 S 极。"),
);

/** solenoidFieldExperimentMiddle is the topic of the required experiment on the direction of the magnetic field outside a current-carrying solenoid. */
export const solenoidFieldExperimentMiddle: TopicDef = {
  id: "solenoid-field-experiment-middle",
  title: t("The Experiment on the Field of a Solenoid", "探究通电螺线管外部磁场的方向"),
  summary: t(
    "Map the field outside a current-carrying solenoid with iron filings and compasses, reverse the current, and find the poles by the right-hand grip rule.",
    "用铁屑和小磁针显示通电螺线管外部的磁场，改变电流方向，用安培定则判断磁极。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["current-and-magnetism-middle"],
  encompasses: [],
  intro: t(
    `Thread a coil of wire through a card, sprinkle iron filings around it and switch on: the filings jump into curves that look just like those round a bar magnet. Small compasses round the coil show which way the curves run.

Reverse the current and every compass swings round. The experiment finds how the coil's poles depend on the current, the rule we use to find them.`,
    `把线圈穿过硬纸板，在周围撒上铁屑，接通电流，铁屑立刻排成与条形磁体周围非常相似的曲线；线圈周围的小磁针显示曲线的方向。

改变电流方向，每个小磁针都转了过来。本实验找出线圈的磁极怎样由电流决定，也就是判断磁极的规则。`,
  ),
  knowledgePoints: [filingsMethod, compassDirections, solenoidConclusions],
};
