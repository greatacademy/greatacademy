import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { decimal, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string): Q => {
  const [m = "", e] = String(x).split("e");
  return e === undefined ? Q.parse(m) : Q.parse(m).mul(Q.of(10).pow(Number(e)));
};
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const seg = (x1: number, y1: number, x2: number, y2: number, extra = "") =>
  `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}"${extra}/>`;
/** arrowTo draws an arrow from (x1, y1) with its head at (x2, y2). */
const arrowTo = (x1: number, y1: number, x2: number, y2: number, cls = "accent") => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const [dx, dy] = [(x2 - x1) / len, (y2 - y1) / len];
  const [bx, by] = [x2 - dx * 9, y2 - dy * 9];
  return `<g class="${cls}" stroke-width="2">${seg(x1, y1, bx, by)}<polygon points="${r2(x2)},${r2(y2)} ${r2(bx - dy * 4)},${r2(by + dx * 4)} ${r2(bx + dy * 4)},${r2(by - dx * 4)}" fill="currentColor" stroke="none"/></g>`;
};

/** bankKP makes a knowledge point that asks the situations of a bank. */
const bankKP = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

/** sortKP makes a knowledge point that sorts cases into categories. */
const sortKP = <K extends string>(
  id: string,
  title: Text,
  explanation: Text,
  categories: Record<K, Category>,
  cases: readonly Case<K>[],
  check: Text,
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => classify(rng, categories, cases, check),
});

// The experiments on reflection and on the plane mirror

const reflectionBank: readonly Situation[] = [
  {
    q: t(
      "In the reflection experiment, why is the card set up standing at right angles to the mirror?",
      "探究光的反射定律时，为什么纸板要与平面镜垂直放置？",
    ),
    a: t("So that the reflected ray runs along the card and can be seen on it", "使反射光线沿纸板传播，能在纸板上显示出来"),
    wrong: [
      {
        text: t("To make the reflection stronger", "为了使反射光更强"),
        why: t("The card does not change the reflection.", "纸板不改变反射的强弱。"),
      },
      { text: t("To keep the mirror from moving", "为了固定平面镜"), why: t("It is there to show the rays.", "纸板的作用是显示光路。") },
    ],
    reason: t(
      "The normal is perpendicular to the mirror; only a card containing it shows **both** rays. Tilted, the reflected ray leaves the card.",
      "法线与镜面垂直，只有包含法线的纸板才能同时显示**两条**光线；纸板倾斜时，反射光线不在纸板上。",
    ),
  },
  {
    q: t("Why is the card's surface made rough?", "为什么纸板的表面要做得粗糙？"),
    a: t("Diffuse reflection lets the path be seen from every direction", "发生漫反射，从各个方向都能看到光路"),
    wrong: [
      {
        text: t("To reflect the laser like a mirror", "像镜子一样反射激光"),
        why: t("A smooth card would send light one way only.", "光滑的纸板只向一个方向反射。"),
      },
      { text: t("So that it does not slip", "为了防滑"), why: t("It is about seeing the rays.", "这是为了看清光路。") },
    ],
    reason: t(
      "A rough card **scatters** the light grazing it, so the path is visible to everyone.",
      "粗糙的纸板把掠过的光**向各个方向反射**，各处的同学都能看到光路。",
    ),
  },
  {
    q: t(
      "The half of the card holding the reflected ray is folded back, and the ray can no longer be seen on it. What does that show?",
      "把显示反射光线的那半边纸板向后折，在它上面看不到反射光线了。这说明什么？",
    ),
    a: t("The reflected ray, the incident ray and the normal lie in one plane", "反射光线、入射光线和法线在同一平面内"),
    wrong: [
      {
        text: t("The reflected ray has disappeared", "反射光线消失了"),
        why: t("It is still there, just off the card.", "反射光线仍然存在，只是不在纸板上。"),
      },
      {
        text: t("The angle of reflection equals the angle of incidence", "反射角等于入射角"),
        why: t("Folding tests the plane, not the angles.", "折纸板检验的是共面，不是角的大小。"),
      },
    ],
    reason: t(
      "The ray stays in the plane of the other two, which the folded half has left: the three are **coplanar**.",
      "反射光线仍在入射光线和法线所在的平面内，折过去的半边纸板离开了这个平面：三线**共面**。",
    ),
  },
  {
    q: t(
      "A student records angles of reflection of 70°, 60° and 50° for angles of incidence of 20°, 30° and 40°. What went wrong?",
      "某同学测得入射角为 20°、30°、40° 时，反射角分别为 70°、60°、50°。哪里出了错？",
    ),
    a: t("The angle was measured between the ray and the mirror, not the normal", "量的是反射光线与镜面的夹角，而不是与法线的夹角"),
    wrong: [
      {
        text: t("The law of reflection does not hold here", "这里反射定律不成立"),
        why: t("Each pair adds to 90°: a measuring slip.", "每组都相加为 90°，是测量出错。"),
      },
      { text: t("The mirror was not flat", "镜面不平"), why: t("That would not give exact complements.", "那不会恰好得到余角。") },
    ],
    reason: t(
      "Each reading is $90^{\\circ}$ minus the true one: it was measured from the **mirror**, not the **normal**.",
      "每个读数都等于 $90^{\\circ}$ 减去正确值：是从**镜面**量起的，不是从**法线**量起的。",
    ),
  },
  {
    q: t("Why is the experiment repeated with several angles of incidence?", "为什么要改变入射角多做几次实验？"),
    a: t("To find a general rule rather than a chance result", "为了得出普遍规律，避免偶然性"),
    wrong: [
      {
        text: t("To take the average and reduce error", "为了求平均值减小误差"),
        why: t("The angles differ; averaging them means nothing.", "各次入射角不同，求平均值没有意义。"),
      },
      { text: t("To make the light brighter", "为了使光更亮"), why: t("Repeating does not change the light.", "多次实验不改变光的亮度。") },
    ],
    reason: t("One pair of equal angles could be chance; **many** pairs show a law.", "一组角相等可能是巧合，**多组**相等才说明是规律。"),
  },
  {
    q: t(
      "A laser is shone back along the old reflected ray. Where does the new reflected ray go?",
      "让激光逆着原来的反射光线射向镜面，新的反射光线沿什么方向射出？",
    ),
    a: t("Back along the old incident ray", "沿原来入射光线的反方向射出"),
    wrong: [
      {
        text: t("Along the old reflected ray", "沿原来的反射光线"),
        why: t("That would send it back the way it came.", "那等于原路返回到激光笔。"),
      },
      {
        text: t("Along the normal", "沿法线"),
        why: t("Only a ray along the normal comes back along it.", "只有沿法线入射的光才沿法线返回。"),
      },
    ],
    reason: t("In reflection the **light path is reversible**.", "在反射现象中，**光路是可逆的**。"),
  },
  {
    q: t(
      "The laser shines straight down the normal onto the mirror. What is the angle of reflection?",
      "激光沿法线垂直射向镜面，反射角是多大？",
    ),
    a: t("0°", "0°"),
    wrong: [
      { text: t("90°", "90°"), why: t("That is the angle with the mirror, not the normal.", "那是光线与镜面的夹角，不是与法线的夹角。") },
      { text: t("180°", "180°"), why: t("Angles are measured from the normal, up to 90°.", "反射角从法线量起，不超过 90°。") },
    ],
    reason: t(
      "Along the normal, the angle of incidence is $0^{\\circ}$, so the angle of reflection is $0^{\\circ}$: the light comes straight back.",
      "沿法线入射时入射角为 $0^{\\circ}$，反射角也为 $0^{\\circ}$，光沿原路返回。",
    ),
  },
  {
    q: t("The angle of incidence is increased. What happens to the angle of reflection?", "入射角增大时，反射角怎样变化？"),
    a: t("It increases by the same amount", "随之增大，增大的度数相同"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("The two stay equal.", "两角始终相等。") },
      { text: t("It stays the same", "不变"), why: t("It follows the angle of incidence.", "反射角随入射角变化。") },
    ],
    reason: t("The angle of reflection always **equals** the angle of incidence.", "反射角始终**等于**入射角。"),
  },
  {
    q: t(
      "Why should the conclusion be written “the angle of reflection equals the angle of incidence” and not the other way round?",
      "为什么结论要说“反射角等于入射角”，而不说“入射角等于反射角”？",
    ),
    a: t("The reflected ray is caused by the incident ray, so it depends on it", "反射光线是由入射光线决定的，因果关系不能颠倒"),
    wrong: [
      {
        text: t("The two sentences mean different numbers", "两种说法数值不同"),
        why: t("The numbers are equal either way.", "数值上一样。"),
      },
      { text: t("It is only a habit of language", "只是语言习惯"), why: t("It states cause and effect.", "它说明因果关系。") },
    ],
    reason: t(
      "Without an incident ray there is no reflected ray: the **reflection** follows the **incidence**.",
      "没有入射光线就没有反射光线：**反射**随**入射**而定。",
    ),
  },
  {
    q: t("What is the protractor on the card for?", "纸板上的量角器有什么作用？"),
    a: t("To measure the angles of incidence and reflection", "测量入射角和反射角"),
    wrong: [
      { text: t("To check the mirror is vertical", "检查镜面是否竖直"), why: t("It measures the rays' angles.", "它测量的是光线的角度。") },
      {
        text: t("To measure the distance to the mirror", "测量到镜面的距离"),
        why: t("A protractor measures angles.", "量角器测量的是角度。"),
      },
    ],
    reason: t("The two angles are compared by **measuring** them from the normal.", "两个角要从法线量起，**测量**后比较。"),
  },
  {
    q: t("In a bright room the laser's path on the card is hard to see. What helps?", "在明亮的教室里纸板上的光路看不清。怎样改进？"),
    a: t("Darken the room", "使环境暗一些"),
    wrong: [
      { text: t("Use a smoother card", "换用更光滑的纸板"), why: t("Then the light would scatter less.", "那样漫反射更弱。") },
      { text: t("Move the laser farther away", "把激光笔移远些"), why: t("That makes the spot fainter.", "那样光更暗。") },
    ],
    reason: t("The path stands out against a **darker** background.", "在**较暗**的环境中光路更明显。"),
  },
  {
    q: t(
      "A student marks the rays on the card with a few dots and joins them with a ruler. Why?",
      "同学在纸板上沿光线描几个点，再用直尺连起来。为什么？",
    ),
    a: t("To record the path of light, which travels in straight lines", "记录光路：光沿直线传播"),
    wrong: [
      { text: t("To make the light brighter", "使光更亮"), why: t("The dots only record the path.", "描点只是记录光路。") },
      { text: t("To find the normal", "找出法线"), why: t("The normal is drawn at right angles to the mirror.", "法线是垂直镜面画出的。") },
    ],
    reason: t(
      "Light goes in **straight lines**, so two dots fix each ray; the angles are then measured from the lines.",
      "光沿**直线**传播，两点确定一条光线，再从画出的线上量角。",
    ),
  },
];

const reflectionExperiment = bankKP(
  "the-reflection-experiment-with-a-card",
  t("The experiment on the law of reflection", "探究光的反射定律"),
  t(
    `A laser shines along a card standing upright on a plane mirror; the card can fold along the normal ON.
- The card is **perpendicular** to the mirror and **rough**, so both rays show on it from every side.
- Folding half of it back hides the reflected ray: the rays and the normal are **in one plane**.
- Angles are measured from the **normal**; repeating with several angles gives a general rule: the angle of reflection **equals** the angle of incidence.
- Shining back along the reflected ray sends light back along the incident ray: the path is **reversible**.

> **Watch out.** An angle measured from the mirror is the complement of the true one; the law speaks of angles to the normal.`,
    `激光沿竖直立在平面镜上的纸板射向镜面，纸板可沿法线 ON 折转。
- 纸板与镜面**垂直**且表面**粗糙**，从各个方向都能看到两条光线。
- 把一半纸板向后折，看不到反射光线：反射光线、入射光线和法线**在同一平面内**。
- 从**法线**量角，改变入射角多次实验，得出普遍规律：反射角**等于**入射角。
- 逆着反射光线射入，光沿入射光线射出：光路**可逆**。

> **注意。** 从镜面量出的角是真正角度的余角；反射定律说的是光线与法线的夹角。`,
  ),
  reflectionBank,
  t("Ask what each step of the setup lets you see or measure.", "想一想装置的每一步让你看到或测出了什么。"),
);

const mirrorBank: readonly Situation[] = [
  {
    q: t("Why is a sheet of glass used instead of a plane mirror?", "为什么用玻璃板代替平面镜？"),
    a: t("Its image can be seen while seeing through it to locate the image", "既能成像，又能透过它看到后面，便于确定像的位置"),
    wrong: [
      {
        text: t("Glass gives a brighter image", "玻璃板成的像更亮"),
        why: t("Its image is fainter than a mirror's.", "玻璃板成的像比平面镜暗。"),
      },
      { text: t("Glass gives a real image", "玻璃板成实像"), why: t("It is still a virtual image.", "成的仍是虚像。") },
    ],
    reason: t(
      "A mirror hides what is behind it; glass lets you **find where the image is**.",
      "平面镜挡住后面的物体，玻璃板能让人**确定像的位置**。",
    ),
  },
  {
    q: t("Why is a thin sheet of glass better than a thick one?", "为什么选用薄玻璃板而不用厚玻璃板？"),
    a: t("A thick sheet gives two images, one from each surface", "厚玻璃板的两个表面各成一个像，出现重影"),
    wrong: [
      { text: t("Thin glass is clearer to see through", "薄玻璃更透明"), why: t("The trouble is the double image.", "问题在于重影。") },
      { text: t("Thick glass is too heavy to stand", "厚玻璃太重立不住"), why: t("It is about the images.", "这与成像有关。") },
    ],
    reason: t(
      "Both faces reflect; the farther apart they are, the farther apart the **two images**.",
      "两个表面都反射，两面相距越远，**两个像**离得越远。",
    ),
  },
  {
    q: t("Why are the two candles chosen exactly alike?", "为什么要选用两支完全相同的蜡烛？"),
    a: t("To compare the image's size with the object's", "为了比较像与物的大小"),
    wrong: [
      { text: t("To make the image brighter", "使像更亮"), why: t("The second candle is not lit.", "第二支蜡烛不点燃。") },
      { text: t("To find the image distance", "为了测像距"), why: t("Its size is what matters.", "相同是为了比较大小。") },
    ],
    reason: t(
      "If the unlit candle **coincides** with the image, the image is the same size as the lit one: **equivalent substitution**.",
      "未点燃的蜡烛与像**完全重合**，说明像与物等大：**等效替代法**。",
    ),
  },
  {
    q: t(
      "A screen is put where the image is. Nothing appears on it. What does that show?",
      "在像的位置放一个光屏，光屏上看不到像。这说明什么？",
    ),
    a: t("The image is virtual", "平面镜成的是虚像"),
    wrong: [
      { text: t("The image is too faint", "像太暗了"), why: t("A real image would show however faint.", "实像再暗也能呈现在光屏上。") },
      { text: t("The screen is in the wrong place", "光屏放错了位置"), why: t("It is at the image.", "光屏就在像的位置。") },
    ],
    reason: t("No light actually meets there: the image is **virtual**.", "没有实际光线会聚到那里：成的是**虚像**。"),
  },
  {
    q: t(
      "However the unlit candle is moved, it never matches the image. What is the likely cause?",
      "无论怎样移动未点燃的蜡烛，都不能与像重合。可能的原因是什么？",
    ),
    a: t("The glass is not perpendicular to the table", "玻璃板没有与桌面垂直"),
    wrong: [
      { text: t("The candles are too far apart", "两支蜡烛离得太远"), why: t("Distance can be adjusted.", "距离可以调整。") },
      { text: t("The room is too dark", "环境太暗"), why: t("Darkness helps.", "暗一些反而更好。") },
    ],
    reason: t(
      "A tilted glass puts the image **above or below** the table, where the candle cannot reach.",
      "玻璃板倾斜时像在桌面的**上方或下方**，蜡烛无法与之重合。",
    ),
  },
  {
    q: t("From which side should you look to see the image?", "应从哪一侧观察像？"),
    a: t("From the side of the lit candle", "从点燃蜡烛的一侧"),
    wrong: [
      { text: t("From behind the glass", "从玻璃板后面"), why: t("The reflected light comes to the candle's side.", "反射光在蜡烛一侧。") },
      {
        text: t("From either side", "从哪一侧都可以"),
        why: t("Only the candle's side receives reflected light.", "只有蜡烛一侧能接收到反射光。"),
      },
    ],
    reason: t(
      "The image is seen by **reflected** light, which returns to the lit candle's side.",
      "像是由**反射光**形成的，反射光回到点燃蜡烛的一侧。",
    ),
  },
  {
    q: t("Why is the experiment better done in a darker room?", "为什么实验最好在较暗的环境中进行？"),
    a: t("The candle's image stands out more clearly", "蜡烛的像更清晰"),
    wrong: [
      { text: t("The image is larger", "像更大"), why: t("The size does not change.", "像的大小不变。") },
      { text: t("The candle burns longer", "蜡烛燃烧更久"), why: t("It is about seeing the image.", "这是为了看清像。") },
    ],
    reason: t(
      "The candle is bright against a **dim** background, so its faint image shows well.",
      "在**较暗**的背景中，明亮的蜡烛和它的像更清楚。",
    ),
  },
  {
    q: t("The lit candle is moved away from the glass. What happens to its image?", "把点燃的蜡烛远离玻璃板，它的像怎样变化？"),
    a: t("It moves away too and stays the same size", "像也远离玻璃板，大小不变"),
    wrong: [
      { text: t("It gets smaller", "像变小"), why: t("It only looks smaller from farther away.", "只是看起来小，实际大小不变。") },
      { text: t("It moves toward the glass", "像靠近玻璃板"), why: t("Image and object stay equally far.", "像距始终等于物距。") },
    ],
    reason: t("The image is always the **same size**, and as far behind as the object is in front.", "像与物**大小相等**，像距等于物距。"),
  },
  {
    q: t("What is the ruler on the table for?", "桌面上的刻度尺有什么作用？"),
    a: t("To measure the distances of the object and the image from the glass", "测量物和像到玻璃板的距离"),
    wrong: [
      { text: t("To measure the candles' heights", "测量蜡烛的高度"), why: t("Size is compared by matching.", "大小靠重合来比较。") },
      { text: t("To keep the glass upright", "使玻璃板竖直"), why: t("It measures distances.", "它用来测距离。") },
    ],
    reason: t(
      "Comparing the two **distances** shows that the image is as far behind as the object is in front.",
      "比较两个**距离**，得出像距等于物距。",
    ),
  },
  {
    q: t("Why is the candle put at several distances?", "为什么要把蜡烛放在几个不同位置多次实验？"),
    a: t("To make the conclusion general", "使结论具有普遍性"),
    wrong: [
      { text: t("To average the image distances", "求像距的平均值"), why: t("The distances differ on purpose.", "各次距离本来就不同。") },
      { text: t("To find the focal length", "测焦距"), why: t("A plane mirror has none.", "平面镜没有焦距。") },
    ],
    reason: t("One position might be chance; **several** show the rule.", "一个位置可能是巧合，**多个位置**才能得出规律。"),
  },
  {
    q: t(
      "A piece of card is put just behind the glass, between it and the image. Can the image still be seen?",
      "在玻璃板后面紧贴着放一块纸板，挡在玻璃板与像之间。还能看到像吗？",
    ),
    a: t("Yes, it is formed by light reflected on the front side", "能，像是玻璃板前面的反射光形成的"),
    wrong: [
      {
        text: t("No, the card blocks the image's light", "不能，纸板挡住了像发出的光"),
        why: t("No light comes from the image's place.", "像的位置并没有光发出。"),
      },
      { text: t("Only half of it", "只能看到一半"), why: t("The reflection is in front.", "反射发生在玻璃板前面。") },
    ],
    reason: t(
      "A virtual image is where reflected rays **seem** to come from; nothing behind the glass matters.",
      "虚像是反射光线反向延长线的交点，玻璃板后面的东西不影响它。",
    ),
  },
  {
    q: t("Which method does using the unlit candle to stand for the image use?", "用未点燃的蜡烛代替像，用的是什么方法？"),
    a: t("Equivalent substitution", "等效替代法"),
    wrong: [
      { text: t("Controlling variables", "控制变量法"), why: t("No factor is being held fixed.", "这里并没有控制某个因素不变。") },
      { text: t("Conversion", "转换法"), why: t("The candle stands in for the image itself.", "蜡烛直接代替了像。") },
    ],
    reason: t(
      "The second candle **takes the place** of the image, to find its position and size.",
      "第二支蜡烛**代替**了像，用来确定像的位置和大小。",
    ),
  },
];

const mirrorExperiment = bankKP(
  "the-plane-mirror-experiment-with-glass",
  t("The experiment on images in a plane mirror", "探究平面镜成像的特点"),
  t(
    `A lit candle stands in front of a thin sheet of glass held upright on the table; an identical unlit candle is moved behind it until it seems to be lit.
- **Glass** in place of a mirror lets you see behind it and find the image; **thin** glass avoids a double image.
- **Identical** candles compare sizes: the unlit one stands in for the image (**equivalent substitution**).
- A **screen** at the image shows nothing: the image is **virtual**.
- A ruler shows the image as far behind the glass as the candle is in front, at several positions.

> **Watch out.** If the glass is not perpendicular to the table, no candle can ever match the image.`,
    `点燃的蜡烛立在竖直放置的薄玻璃板前，把一支相同的未点燃的蜡烛在后面移动，直到它看起来也被点燃。
- 用**玻璃板**代替平面镜，能看到后面，便于确定像的位置；用**薄**玻璃板避免重影。
- 用两支**相同**的蜡烛比较大小，未点燃的蜡烛代替像（**等效替代法**）。
- 在像的位置放**光屏**，光屏上没有像：成的是**虚像**。
- 用刻度尺在几个位置测量，像距等于物距。

> **注意。** 玻璃板不与桌面垂直时，无论怎样移动蜡烛都不能与像重合。`,
  ),
  mirrorBank,
  t("Ask what each piece of the setup lets you find.", "想一想每个器材帮助我们确定了什么。"),
);

const glassCases: readonly { readonly kind: "move" | "thick" | "speed"; readonly a: number; readonly b: number }[] = [
  { kind: "move", a: 10, b: 3 },
  { kind: "thick", a: 4, b: 0 },
  { kind: "speed", a: 2, b: 0 },
  { kind: "move", a: 15, b: -5 },
  { kind: "thick", a: 3, b: 0 },
  { kind: "speed", a: 5, b: 0 },
  { kind: "move", a: 8, b: 4 },
  { kind: "thick", a: 5, b: 0 },
  { kind: "speed", a: 1.5, b: 0 },
  { kind: "move", a: 20, b: -6 },
  { kind: "thick", a: 2, b: 0 },
  { kind: "speed", a: 4, b: 0 },
];

const glassNumbers: KnowledgePointDef = {
  id: "distances-in-the-plane-mirror-experiment",
  title: t("Distances in the plane mirror experiment", "平面镜成像实验中的距离"),
  explanation: t(
    `The image is as far **behind** the reflecting surface as the object is in front of it, so
- the object and its image are $2d$ apart when the object is $d$ from the glass;
- moving the object $x$ toward or away from the glass changes that gap by $2x$, and an object moving at $v$ toward the glass closes on its image at $2v$;
- a glass sheet of thickness $t$ reflects from both faces; the two images are $2t$ apart.

> **Watch out.** "Distance between the candle and its image" is twice the distance to the glass, not once.`,
    `像到反射面的距离等于物到反射面的距离，所以
- 物距为 $d$ 时，物与像相距 $2d$；
- 物体向玻璃板移近或移远 $x$，物与像的距离改变 $2x$；物体以速度 $v$ 靠近玻璃板时，像相对物体以 $2v$ 靠近；
- 厚度为 $t$ 的玻璃板两个表面都成像，两个像相距 $2t$。

> **注意。** “蜡烛与像之间的距离”是物距的两倍，不是物距本身。`,
  ),
  generate(rng) {
    const c = rng.cycle(glassCases);
    if (c.kind === "move") {
      const d = n(c.a).add(n(c.b));
      const ans = d.mul(n(2));
      const away = c.b > 0;
      const x = Math.abs(c.b);
      return quantityProblem({
        prompt: t(
          `A candle stands $${c.a}\\ \\mathrm{cm}$ in front of the thin glass sheet. It is moved $${x}\\ \\mathrm{cm}$ ${away ? "away from" : "toward"} the glass. How far apart are the candle and its image now?`,
          `蜡烛立在薄玻璃板前 $${c.a}\\ \\mathrm{cm}$ 处。把它${away ? "远离" : "靠近"}玻璃板移动 $${x}\\ \\mathrm{cm}$。此时蜡烛与它的像相距多少？`,
        ),
        answer: ans,
        unit: "cm",
        mistakes: [
          {
            value: d,
            why: t(
              "That is the distance to the glass; the image is as far again behind it.",
              "那是蜡烛到玻璃板的距离，像在玻璃板后面同样远处。",
            ),
          },
          { value: n(c.a).mul(n(2)), why: t("The candle has moved; use its new distance.", "蜡烛已经移动了，要用新的距离。") },
        ],
        solution: withCheck(
          t(
            `The candle is now $${c.a} ${away ? "+" : "-"} ${x} = ${show(d)}\\ \\mathrm{cm}$ from the glass, and its image as far behind, so they are $2 \\times ${show(d)} = ${qty(ans, "cm")}$ apart.`,
            `蜡烛现在到玻璃板的距离为 $${c.a} ${away ? "+" : "-"} ${x} = ${show(d)}\\ \\mathrm{cm}$，像在后面同样远处，二者相距 $2 \\times ${show(d)} = ${qty(ans, "cm")}$。`,
          ),
          t(
            `Half of $${show(ans)}$ is $${show(d)}$, the candle's distance to the glass. ✓`,
            `$${show(ans)}$ 的一半是 $${show(d)}$，等于蜡烛到玻璃板的距离。✓`,
          ),
        ),
      });
    }
    if (c.kind === "thick") {
      const ans = n(c.a).mul(n(2));
      return quantityProblem({
        prompt: t(
          `A glass sheet $${c.a}\\ \\mathrm{mm}$ thick is used, and two images of the candle are seen, one from each face. How far apart are the two images?`,
          `实验中用了厚 $${c.a}\\ \\mathrm{mm}$ 的玻璃板，看到蜡烛的两个像，分别由两个表面形成。两个像相距多少？`,
        ),
        answer: ans,
        unit: "mm",
        mistakes: [
          {
            value: n(c.a),
            why: t(
              "Each image is as far behind its face as the candle is in front: the gap doubles.",
              "每个像到对应表面的距离等于蜡烛到该表面的距离，所以间隔加倍。",
            ),
          },
          { value: n(c.a).div(n(2)), why: t("The gap is twice the thickness, not half.", "间隔是厚度的两倍，不是一半。") },
        ],
        solution: withCheck(
          t(
            `If the candle is $d$ from the front face, it is $d + ${c.a}$ from the back face. The images are $d$ and $d + ${c.a}$ behind those faces, that is $2d$ and $2d + ${2 * c.a}$ from the candle: $${qty(ans, "mm")}$ apart.`,
            `设蜡烛到前表面距离为 $d$，则到后表面为 $d + ${c.a}$。两个像到蜡烛的距离分别为 $2d$ 和 $2d + ${2 * c.a}$，相距 $${qty(ans, "mm")}$。`,
          ),
          t(
            `The gap does not depend on $d$, only on the thickness: $2 \\times ${c.a} = ${show(ans)}$. ✓`,
            `间隔与 $d$ 无关，只取决于厚度：$2 \\times ${c.a} = ${show(ans)}$。✓`,
          ),
        ),
      });
    }
    const ans = n(c.a).mul(n(2));
    return quantityProblem({
      prompt: t(
        `The candle is pushed toward the glass at $${c.a}\\ \\mathrm{cm/s}$. How fast does it approach its own image?`,
        `蜡烛以 $${c.a}\\ \\mathrm{cm/s}$ 的速度向玻璃板移动。蜡烛靠近自己的像的速度是多少？`,
      ),
      answer: ans,
      unit: "cm/s",
      mistakes: [
        {
          value: n(c.a),
          why: t(
            "That is its speed toward the glass; the image comes toward the glass too.",
            "那是蜡烛靠近玻璃板的速度，像也在靠近玻璃板。",
          ),
        },
        { value: n(0), why: t("The image moves, but toward the candle, not with it.", "像在运动，但方向是朝向蜡烛。") },
      ],
      solution: withCheck(
        t(
          `Each second the candle is $${c.a}\\ \\mathrm{cm}$ nearer the glass and so is the image, so the gap shrinks by $${show(ans)}\\ \\mathrm{cm}$: $${qty(ans, "cm/s")}$.`,
          `每秒蜡烛靠近玻璃板 $${c.a}\\ \\mathrm{cm}$，像也靠近 $${c.a}\\ \\mathrm{cm}$，二者距离每秒减小 $${show(ans)}\\ \\mathrm{cm}$：$${qty(ans, "cm/s")}$。`,
        ),
        t(
          `The gap is $2d$; if $d$ falls by $${c.a}$ each second, $2d$ falls by $${show(ans)}$. ✓`,
          `间距为 $2d$；$d$ 每秒减小 $${c.a}$，$2d$ 每秒减小 $${show(ans)}$。✓`,
        ),
      ),
    });
  },
};

/** reflectionAndMirrorExperimentsMiddle is the topic of the experiments on the law of reflection and on images in a plane mirror. */
export const reflectionAndMirrorExperimentsMiddle: TopicDef = {
  id: "reflection-and-mirror-experiments-middle",
  title: t("Experiments on Reflection and Plane Mirrors", "探究光的反射定律和平面镜成像特点"),
  summary: t(
    "Explain each part of the experiments on the law of reflection and on images in a plane mirror, and work out distances between a candle and its images.",
    "解释探究光的反射定律和平面镜成像特点两个实验中各个步骤的作用，计算蜡烛与像之间的距离。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["plane-mirror-images"],
  encompasses: [],
  intro: t(
    `Two experiments of grade 8 turn the rules of reflection from statements into things seen on a desk: a laser on a folding card, and a candle behind a sheet of glass.

Each piece of equipment is there for a reason, the rough card, the thin glass, the second candle, and exam questions ask exactly what each one is for, and what goes wrong without it.`,
    `八年级的两个实验把反射规律从结论变成了桌上看得见的现象：可折转纸板上的激光，以及玻璃板后面的蜡烛。

每一件器材都有它的道理——粗糙的纸板、薄玻璃板、第二支蜡烛——考题问的正是它们各自的作用，以及缺了它们会出什么问题。`,
  ),
  knowledgePoints: [reflectionExperiment, mirrorExperiment, glassNumbers],
};

// The experiments on pressure

const spongeBank: readonly Situation[] = [
  {
    q: t(
      "In the experiment on what decides the effect of a pressing force, how is the effect shown?",
      "探究影响压力作用效果的因素时，压力的作用效果是怎样显示的？",
    ),
    a: t("By how deeply the sponge is pressed in", "海绵的凹陷程度"),
    wrong: [
      {
        text: t("By the weight of the small table", "小桌的重力"),
        why: t("That is the force, not its effect.", "那是压力，不是作用效果。"),
      },
      { text: t("By the area of the tabletop", "桌面的面积"), why: t("That is one of the factors.", "那是影响因素之一。") },
    ],
    reason: t(
      "A deeper dent means a larger effect: an unseen quantity shown by a visible one, **conversion**.",
      "凹陷越深，作用效果越明显：用看得见的现象反映看不见的量，即**转换法**。",
    ),
  },
  {
    q: t("Why is a sponge used rather than a wooden board?", "为什么用海绵而不用木板？"),
    a: t("A sponge dents visibly; a board hardly changes", "海绵形变明显，木板几乎不形变"),
    wrong: [
      { text: t("A sponge is lighter", "海绵更轻"), why: t("Its weight does not matter.", "海绵的重力无关。") },
      { text: t("A board is too smooth", "木板太光滑"), why: t("Friction plays no part.", "这里与摩擦无关。") },
    ],
    reason: t(
      "The effect must be **easy to see**; a soft sponge shows it, a hard board does not.",
      "作用效果要**便于观察**，软海绵形变明显，硬木板看不出。",
    ),
  },
  {
    q: t(
      "The table stands on its legs, first alone and then with a weight on it. The dent deepens. What does that show?",
      "小桌腿朝下放在海绵上，先不放砝码，再放上砝码，凹陷变深。这说明什么？",
    ),
    a: t("With the same area, a larger force has a larger effect", "受力面积相同时，压力越大，作用效果越明显"),
    wrong: [
      {
        text: t("With the same force, a smaller area has a larger effect", "压力相同时，受力面积越小，效果越明显"),
        why: t("The area did not change here.", "这里受力面积没有变。"),
      },
      {
        text: t("The effect depends only on the area", "作用效果只与受力面积有关"),
        why: t("Only the force changed, and the effect changed.", "只改变了压力，效果就变了。"),
      },
    ],
    reason: t("Only the **force** changed: a larger force, a deeper dent.", "只改变了**压力**：压力越大，凹陷越深。"),
  },
  {
    q: t(
      "The same table with the same weight is turned upside down onto its top. The dent is shallower. What does that show?",
      "同一张小桌上放同样的砝码，把小桌倒放（桌面朝下），凹陷变浅。这说明什么？",
    ),
    a: t("With the same force, a larger area has a smaller effect", "压力相同时，受力面积越大，作用效果越不明显"),
    wrong: [
      { text: t("A larger force has a smaller effect", "压力越大，效果越不明显"), why: t("The force is the same.", "压力没有变。") },
      {
        text: t("Turning it over lessens its weight", "倒放使重力变小"),
        why: t("Weight does not depend on how it stands.", "重力与放法无关。"),
      },
    ],
    reason: t("Only the **area** changed: spread over more area, the force dents less.", "只改变了**受力面积**：面积越大，凹陷越浅。"),
  },
  {
    q: t(
      "A student compares the table on its legs without a weight with the table upside down with a weight, and concludes the area does not matter. What is wrong?",
      "某同学比较“桌腿朝下、不放砝码”和“桌面朝下、放砝码”两次实验，得出作用效果与受力面积无关。错在哪里？",
    ),
    a: t("Both the force and the area changed", "压力和受力面积同时改变了"),
    wrong: [
      { text: t("Nothing: the conclusion is right", "没有错，结论正确"), why: t("The area clearly matters.", "受力面积显然有影响。") },
      { text: t("A sponge is the wrong material", "海绵选错了"), why: t("The sponge is fine.", "海绵没有问题。") },
    ],
    reason: t(
      "To study one factor, hold the other **fixed**: **controlling variables**.",
      "研究一个因素时，要保持另一个因素**不变**：**控制变量法**。",
    ),
  },
  {
    q: t(
      "What physical quantity was introduced to describe the effect of a pressing force?",
      "为了描述压力的作用效果，物理学中引入了哪个物理量？",
    ),
    a: t("Pressure", "压强"),
    wrong: [
      { text: t("Force", "力"), why: t("The force alone does not decide the effect.", "单看压力不能决定作用效果。") },
      { text: t("Density", "密度"), why: t("Density is mass per volume.", "密度是质量与体积之比。") },
    ],
    reason: t("**Pressure** $p = F/S$ takes both factors into account.", "**压强** $p = F/S$ 同时考虑了两个因素。"),
  },
  {
    q: t(
      "A brick lies flat on the sponge, then stands on its end. Which dents the sponge more?",
      "一块砖先平放在海绵上，再竖放。哪种放法使海绵凹陷得更深？",
    ),
    a: t("Standing on its end", "竖放"),
    wrong: [
      { text: t("Lying flat", "平放"), why: t("Lying flat spreads its weight over the largest face.", "平放时重力分布在最大的面上。") },
      { text: t("Both the same", "一样深"), why: t("The area differs.", "受力面积不同。") },
    ],
    reason: t("Same weight, **smallest** area: the largest pressure.", "压力相同，受力面积**最小**时压强最大。"),
  },
  {
    q: t(
      "Why can the dent in a sponge not be used to compare these effects with those on sand?",
      "为什么不能用海绵的凹陷程度与沙子的凹陷程度比较压力的作用效果？",
    ),
    a: t("Different materials dent differently under the same pressure", "不同材料在相同压强下的形变程度不同"),
    wrong: [
      { text: t("Sand is heavier", "沙子更重"), why: t("Its weight is not the point.", "与沙子的重力无关。") },
      {
        text: t("They can be compared directly", "可以直接比较"),
        why: t("Only the same material makes a fair comparison.", "只有用同一种材料才能比较。"),
      },
    ],
    reason: t("The dent shows pressure only on **one and the same** material.", "只有在**同一种**材料上，凹陷程度才能反映压强。"),
  },
  {
    q: t("Which change dents the sponge more under the table on its legs?", "小桌腿朝下放在海绵上，下列哪种做法使海绵凹陷得更深？"),
    a: t("Adding another weight", "再加一个砝码"),
    wrong: [
      { text: t("Turning the table over", "把小桌倒放"), why: t("That spreads the force.", "那会增大受力面积。") },
      { text: t("Putting a board under the legs", "在桌腿下垫一块木板"), why: t("That spreads the force too.", "那也增大了受力面积。") },
    ],
    reason: t("A **larger force** on the same area deepens the dent.", "受力面积不变，**压力越大**，凹陷越深。"),
  },
  {
    q: t("Which everyday choice uses “a larger area makes a smaller effect”?", "下列哪项利用了“受力面积越大，压力作用效果越不明显”？"),
    a: t("Wide straps on a school bag", "书包带做得宽"),
    wrong: [
      { text: t("A sharp knife edge", "刀刃磨得锋利"), why: t("That makes the effect larger.", "那是增大作用效果。") },
      { text: t("A pointed nail", "钉子做得尖"), why: t("That too concentrates the force.", "那也是集中压力。") },
    ],
    reason: t(
      "Wide straps spread the bag's weight over **more area**: less pressure on the shoulders.",
      "宽书包带使压力分布在**更大面积**上，肩膀受到的压强小。",
    ),
  },
  {
    q: t("Which everyday choice uses “a smaller area makes a larger effect”?", "下列哪项利用了“受力面积越小，压力作用效果越明显”？"),
    a: t("A sharp needle tip", "针尖做得很尖"),
    wrong: [
      { text: t("Broad tracks on a tractor", "拖拉机装履带"), why: t("That spreads the weight.", "那是分散压力。") },
      { text: t("A wide foundation for a building", "房屋的地基做得宽"), why: t("That lowers the pressure.", "那是减小压强。") },
    ],
    reason: t("A tiny tip concentrates the force on a **small area**.", "很尖的针尖把压力集中在**很小的面积**上。"),
  },
  {
    q: t(
      "The force on the sponge is doubled and the area is doubled too. How does the dent compare?",
      "海绵受到的压力加倍，受力面积也加倍。凹陷程度怎样？",
    ),
    a: t("About the same", "大致相同"),
    wrong: [
      { text: t("Twice as deep", "加深一倍"), why: t("The area doubled too.", "受力面积也加倍了。") },
      { text: t("Half as deep", "变浅一半"), why: t("The force doubled too.", "压力也加倍了。") },
    ],
    reason: t("$F/S$ is **unchanged**, so the pressure and the dent stay the same.", "$F/S$ **不变**，压强不变，凹陷程度相同。"),
  },
];

const spongeExperiment = bankKP(
  "effect-of-a-pressing-force-on-a-sponge",
  t("The effect of a pressing force on a sponge", "探究影响压力作用效果的因素"),
  t(
    `A small table with weights stands on a sponge, on its legs or upside down.
- The **depth of the dent** shows the effect (**conversion**); a sponge dents visibly where a board would not.
- Same area, larger force: deeper. Same force, larger area: shallower (**controlling variables**: change one factor at a time).
- The two are combined in **pressure**, $p = \\dfrac{F}{S}$.

> **Watch out.** Two runs that change both the force and the area prove nothing about either.`,
    `把放有砝码的小桌放在海绵上，桌腿朝下或桌面朝下。
- 用海绵的**凹陷程度**显示作用效果（**转换法**）；海绵形变明显，木板则看不出。
- 受力面积相同时，压力越大越明显；压力相同时，受力面积越大越不明显（**控制变量法**，每次只改变一个因素）。
- 两个因素合在一起就是**压强**，$p = \\dfrac{F}{S}$。

> **注意。** 压力和受力面积同时改变的两次实验，不能说明其中任何一个因素的影响。`,
  ),
  spongeBank,
  t("Find which factor changed between the runs, and keep the rest fixed.", "找出两次实验中改变的因素，其余因素应保持不变。"),
);

const gaugeBank: readonly Situation[] = [
  {
    q: t("How does the U-tube pressure gauge show the pressure at its probe?", "U 形管压强计怎样显示探头处的压强？"),
    a: t("By the difference in height of the liquid in its two arms", "U 形管两侧液面的高度差"),
    wrong: [
      { text: t("By the depth of the probe", "探头的深度"), why: t("That is a factor, not the reading.", "那是影响因素，不是显示方式。") },
      {
        text: t("By how much the rubber film bulges", "橡皮膜凸起的程度"),
        why: t("It is the liquid in the tube that is read.", "读的是 U 形管中的液面。"),
      },
    ],
    reason: t(
      "The larger the pressure on the film, the **larger the height difference**: conversion.",
      "橡皮膜受到的压强越大，**高度差越大**：转换法。",
    ),
  },
  {
    q: t(
      "Before the experiment, the film is pressed lightly with a finger, and the levels in the U-tube hardly move. What is wrong?",
      "实验前用手指轻按橡皮膜，U 形管两侧液面几乎不动。出了什么问题？",
    ),
    a: t("The gauge leaks air", "压强计漏气"),
    wrong: [
      {
        text: t("The finger pressed too lightly", "手指按得太轻"),
        why: t("Even a light press moves a sealed gauge.", "气密性好的压强计轻按也会有明显变化。"),
      },
      {
        text: t("The liquid in the U-tube is too dense", "U 形管中的液体密度太大"),
        why: t("It would still move noticeably.", "液面仍会有明显变化。"),
      },
    ],
    reason: t(
      "A **sealed** gauge passes the push to the liquid; if the levels barely move, air is escaping.",
      "**气密性好**的压强计会把压力传到液面；液面几乎不动，说明漏气。",
    ),
  },
  {
    q: t(
      "Before the probe goes into the water, the two levels in the U-tube are unequal. What should be done?",
      "探头放入水中之前，U 形管两侧液面不相平。应怎样处理？",
    ),
    a: t("Take off the rubber tube and fit it again", "取下软管重新安装"),
    wrong: [
      {
        text: t("Pour out some liquid from the higher side", "从高的一侧倒出一些液体"),
        why: t("The difference comes from trapped air pressure.", "高度差是管内气压造成的。"),
      },
      {
        text: t("Start anyway and subtract the difference", "直接开始，最后减去高度差"),
        why: t("The trapped air changes the readings unevenly.", "封闭气体会使读数不准。"),
      },
    ],
    reason: t(
      "Refitting lets the trapped air come to **atmospheric pressure**, so the levels even out.",
      "重新安装使管内气压等于**大气压**，两侧液面相平。",
    ),
  },
  {
    q: t(
      "The probe is turned to face up, down and sideways at one depth, and the height difference stays the same. What does that show?",
      "探头在同一深度朝上、朝下、朝侧面，高度差不变。这说明什么？",
    ),
    a: t("At one depth, the pressure is the same in every direction", "同一深度，液体向各个方向的压强相等"),
    wrong: [
      { text: t("Liquid pressure acts only downward", "液体压强只向下"), why: t("It acts sideways and up too.", "向侧面和向上也有压强。") },
      { text: t("The probe is broken", "探头坏了"), why: t("The equal readings are the result.", "读数相等正是实验结论。") },
    ],
    reason: t("Liquids press **in every direction**, equally at the same depth.", "液体向**各个方向**都有压强，同一深度各方向相等。"),
  },
  {
    q: t(
      "The probe is lowered deeper into the water, and the height difference grows. What does that show?",
      "把探头在水中放得更深，高度差变大。这说明什么？",
    ),
    a: t("In one liquid, pressure increases with depth", "同种液体中，深度越大，压强越大"),
    wrong: [
      { text: t("Pressure depends on the amount of water", "压强与水的多少有关"), why: t("The water did not change.", "水的多少没有变。") },
      { text: t("Pressure depends on the direction", "压强与方向有关"), why: t("Only the depth changed.", "只改变了深度。") },
    ],
    reason: t("Only the **depth** changed, and the pressure rose with it.", "只改变了**深度**，压强随之增大。"),
  },
  {
    q: t(
      "The probe is moved from water to salt water at the same depth, and the height difference grows. What does that show?",
      "探头在相同深度从水中移到盐水中，高度差变大。这说明什么？",
    ),
    a: t("At the same depth, a denser liquid has a greater pressure", "深度相同时，液体密度越大，压强越大"),
    wrong: [
      { text: t("Salt dissolves the film", "盐溶解了橡皮膜"), why: t("The film is unharmed.", "橡皮膜没有损坏。") },
      {
        text: t("Pressure depends only on depth", "压强只与深度有关"),
        why: t("The depth was the same, yet it changed.", "深度相同，压强却变了。"),
      },
    ],
    reason: t("Only the **density** changed: $p = \\rho g h$.", "只改变了**液体密度**：$p = \\rho g h$。"),
  },
  {
    q: t(
      "Probes at the same depth in a narrow tube and a wide tank of water give the same height difference. What does that show?",
      "探头在细管和宽水槽的水中同一深度，高度差相同。这说明什么？",
    ),
    a: t("Liquid pressure does not depend on the container's shape", "液体压强与容器的形状无关"),
    wrong: [
      {
        text: t("More water gives more pressure", "水越多压强越大"),
        why: t("The tank holds more yet reads the same.", "水槽中水多，读数却相同。"),
      },
      { text: t("The narrow tube's pressure is larger", "细管中压强更大"), why: t("The readings are equal.", "两次读数相等。") },
    ],
    reason: t(
      "Only **density and depth** matter, not the amount or shape of the liquid.",
      "只与**液体密度和深度**有关，与液体多少、容器形状无关。",
    ),
  },
  {
    q: t("When the U-tube is in use, is it a communicating vessel?", "U 形管压强计使用时，它是连通器吗？"),
    a: t("No: one arm is closed off by the tube to the probe", "不是，一端通过软管与探头相连，是封闭的"),
    wrong: [
      {
        text: t("Yes, it is a U-tube", "是，因为它是 U 形管"),
        why: t("A communicating vessel is open at both tops.", "连通器上端都要开口。"),
      },
      {
        text: t("Only when the levels are equal", "液面相平时是"),
        why: t("One end is sealed in either case.", "无论如何有一端是封闭的。"),
      },
    ],
    reason: t("A communicating vessel is **open at both ends**; this one is not.", "连通器的各部分**上端开口**，压强计不是。"),
  },
  {
    q: t(
      "To make small differences of pressure easier to see, which liquid is better in the U-tube?",
      "为了使压强的微小差别更容易看出，U 形管中应装哪种液体？",
    ),
    a: t("A liquid of smaller density", "密度较小的液体"),
    wrong: [
      {
        text: t("A liquid of larger density", "密度较大的液体"),
        why: t("It would rise less for the same pressure.", "同样的压强下它升高得更少。"),
      },
      { text: t("It does not matter", "无所谓"), why: t("The height difference depends on the density.", "高度差与液体密度有关。") },
    ],
    reason: t(
      "$\\Delta h = \\dfrac{\\Delta p}{\\rho g}$: a **lighter** liquid gives a **larger** difference.",
      "$\\Delta h = \\dfrac{\\Delta p}{\\rho g}$：密度**越小**，高度差**越大**。",
    ),
  },
  {
    q: t("From where is the probe's depth measured?", "探头的深度是从哪里量起的？"),
    a: t("From the free surface of the liquid down to the probe", "从液面竖直向下到探头"),
    wrong: [
      {
        text: t("From the bottom of the container up", "从容器底向上"),
        why: t("That is the height above the bottom.", "那是到容器底的高度。"),
      },
      {
        text: t("Along the tube from the U-tube", "沿软管从 U 形管量起"),
        why: t("Depth is measured in the liquid.", "深度是在液体中量的。"),
      },
    ],
    reason: t("**Depth** is the vertical distance below the **free surface**.", "**深度**是从**自由液面**到该点的竖直距离。"),
  },
  {
    q: t(
      "Which method is used when the probe's depth is kept fixed while the liquid is changed?",
      "保持探头深度不变而改变液体种类，用的是什么方法？",
    ),
    a: t("Controlling variables", "控制变量法"),
    wrong: [
      { text: t("Conversion", "转换法"), why: t("That is how the pressure is shown.", "转换法指的是显示压强的方式。") },
      { text: t("Equivalent substitution", "等效替代法"), why: t("Nothing stands in for anything.", "没有用一个量代替另一个量。") },
    ],
    reason: t("One factor changes, the other is held: **controlling variables**.", "只改变一个因素，另一个保持不变：**控制变量法**。"),
  },
  {
    q: t(
      "The probe goes deeper and the height difference does not change at all. What is the likely cause?",
      "探头越放越深，高度差却始终不变。可能的原因是什么？",
    ),
    a: t("The gauge leaks", "压强计漏气"),
    wrong: [
      { text: t("Pressure does not depend on depth", "压强与深度无关"), why: t("It does.", "压强与深度有关。") },
      { text: t("The water is too shallow", "水太浅"), why: t("Any depth would change the reading.", "深度变化总会改变读数。") },
    ],
    reason: t("A working gauge **must** respond to depth; no response means a leak.", "正常的压强计**一定**随深度变化；没有变化说明漏气。"),
  },
];

const gaugeExperiment = bankKP(
  "the-u-tube-pressure-gauge-experiment",
  t("The experiment on liquid pressure", "探究液体压强与哪些因素有关"),
  t(
    `A probe with a rubber film is joined by a tube to a U-tube of coloured water.
- The **height difference** in the U-tube shows the pressure on the film (conversion). Check first that it is **airtight**: press the film and the levels should move clearly; unequal levels before starting mean refitting the tube.
- Same depth, any direction: **equal**. Deeper: **larger**. Denser liquid at the same depth: **larger**. The container's shape and the amount of liquid: **no effect**.
- Change one factor at a time (controlling variables).

> **Watch out.** In use the U-tube is **not** a communicating vessel: one arm is sealed by the tube to the probe.`,
    `带橡皮膜的探头通过软管与装有红墨水的 U 形管相连。
- U 形管两侧液面的**高度差**反映橡皮膜受到的压强（转换法）。实验前先检查**气密性**：按压橡皮膜，液面应明显变化；开始前液面不相平，要取下软管重新安装。
- 同一深度各方向压强**相等**；深度越大压强**越大**；深度相同时液体密度越大压强**越大**；与容器形状和液体多少**无关**。
- 每次只改变一个因素（控制变量法）。

> **注意。** 压强计使用时**不是**连通器：一端通过软管与探头相连，是封闭的。`,
  ),
  gaugeBank,
  t("Ask which factor changed, and what the height difference did.", "看哪个因素改变了，高度差怎样变化。"),
);

const gaugeCases: readonly { readonly ask: "dh" | "rho" | "h"; readonly h: number; readonly rho: number; readonly dh: number }[] = [
  { ask: "dh", h: 10, rho: 1300, dh: 13 },
  { ask: "rho", h: 10, rho: 1200, dh: 12 },
  { ask: "h", h: 15, rho: 800, dh: 12 },
  { ask: "dh", h: 8, rho: 1100, dh: 8.8 },
  { ask: "rho", h: 20, rho: 800, dh: 16 },
  { ask: "h", h: 12, rho: 1250, dh: 15 },
  { ask: "dh", h: 6, rho: 1200, dh: 7.2 },
  { ask: "rho", h: 15, rho: 1100, dh: 16.5 },
  { ask: "h", h: 25, rho: 900, dh: 22.5 },
  { ask: "dh", h: 20, rho: 900, dh: 18 },
  { ask: "rho", h: 8, rho: 1250, dh: 10 },
  { ask: "h", h: 20, rho: 1100, dh: 22 },
];

/** gaugeFigure draws a beaker with the probe at depth h and the U-tube with its height difference. */
const gaugeFigure = (hText: string, dhText: string, liquid: string): Figure => {
  const body = [
    // The beaker and its liquid.
    seg(30, 60, 30, 210),
    seg(30, 210, 170, 210),
    seg(170, 210, 170, 60),
    `<rect x="31" y="90" width="138" height="119" fill="currentColor" fill-opacity="0.08" stroke="none"/>`,
    seg(30, 90, 170, 90, ' stroke-dasharray="4 3"'),
    label(100, 200, liquid),
    // The probe and its tube.
    `<rect x="55" y="150" width="30" height="14" rx="3"/>`,
    seg(70, 150, 70, 40),
    seg(70, 40, 250, 40),
    seg(250, 40, 250, 90),
    // Depth bracket.
    seg(110, 90, 110, 157, ' stroke-width="1"'),
    seg(104, 90, 116, 90, ' stroke-width="1"'),
    seg(104, 157, 116, 157, ' stroke-width="1"'),
    label(120, 128, hText, "start"),
    // The U-tube.
    seg(240, 90, 240, 220),
    seg(260, 90, 260, 210),
    seg(300, 60, 300, 210),
    seg(320, 60, 320, 220),
    `<path d="M240 220 Q240 240 260 240 L300 240 Q320 240 320 220"/>`,
    `<path d="M260 210 Q260 222 272 222 L288 222 Q300 222 300 210"/>`,
    `<rect x="241" y="150" width="18" height="70" fill="currentColor" fill-opacity="0.25" stroke="none"/>`,
    `<rect x="301" y="110" width="18" height="110" fill="currentColor" fill-opacity="0.25" stroke="none"/>`,
    seg(240, 150, 340, 150, ' stroke-width="1" stroke-dasharray="4 3"'),
    seg(300, 110, 340, 110, ' stroke-width="1" stroke-dasharray="4 3"'),
    seg(335, 110, 335, 150, ' stroke-width="1"'),
    label(342, 134, dhText, "start"),
    label(280, 262, "U"),
  ].join("");
  return fig(
    svg(400, 280, body),
    `A beaker of liquid with a gauge probe at depth ${hText} below the surface, joined by a tube to a U-tube of water whose two levels differ by ${dhText}.`,
    `烧杯中，压强计探头位于液面下 ${hText} 处，通过软管与装水的 U 形管相连，U 形管两侧液面高度差为 ${dhText}。`,
  );
};

const gaugeNumbers: KnowledgePointDef = {
  id: "reading-the-u-tube-pressure-gauge",
  title: t("Reading the U-tube pressure gauge", "压强计的高度差与液体压强"),
  explanation: t(
    `If the film's own stiffness is neglected, the pressure at the probe equals the pressure the U-tube's height difference holds up:
$$\\rho_{\\text{liquid}} g h = \\rho_{\\text{water}} g \\Delta h,\\qquad \\Delta h = \\dfrac{\\rho_{\\text{liquid}}}{\\rho_{\\text{water}}} h.$$
A probe $10\\ \\mathrm{cm}$ deep in salt water of $1.2 \\times 10^{3}\\ \\mathrm{kg/m^3}$ gives $\\Delta h = 1.2 \\times 10 = 12\\ \\mathrm{cm}$ of water. The same relation finds an unknown density from $\\Delta h$ and $h$.

> **Watch out.** $h$ is the probe's depth below the surface of the liquid in the beaker; $\\Delta h$ is the difference between the two water levels in the U-tube.`,
    `不计橡皮膜本身的影响时，探头处液体的压强等于 U 形管中高度差产生的压强：
$$\\rho_{\\text{液}} g h = \\rho_{\\text{水}} g \\Delta h,\\qquad \\Delta h = \\dfrac{\\rho_{\\text{液}}}{\\rho_{\\text{水}}} h$$
探头在密度为 $1.2 \\times 10^{3}\\ \\mathrm{kg/m^3}$ 的盐水中深 $10\\ \\mathrm{cm}$，则 $\\Delta h = 1.2 \\times 10 = 12\\ \\mathrm{cm}$（水柱）。同样的关系也可以由 $\\Delta h$ 和 $h$ 求出未知液体的密度。

> **注意。** $h$ 是探头到烧杯中液面的深度，$\\Delta h$ 是 U 形管中两侧水面的高度差。`,
  ),
  generate(rng) {
    const c = rng.cycle(gaugeCases);
    const H = n(c.h);
    const rho = n(c.rho);
    const DH = n(c.dh);
    const ratio = rho.div(n(1000));
    const known = (x: "dh" | "rho" | "h") => c.ask !== x;
    const lines = {
      en: [
        known("h") ? `the probe is $${c.h}\\ \\mathrm{cm}$ deep` : "",
        known("rho") ? `the liquid's density is $${c.rho}\\ \\mathrm{kg/m^3}$` : "",
        known("dh") ? `the water levels in the U-tube differ by $${show(DH)}\\ \\mathrm{cm}$` : "",
      ]
        .filter((s) => s !== "")
        .join(" and "),
      zh: [
        known("h") ? `探头深 $${c.h}\\ \\mathrm{cm}$` : "",
        known("rho") ? `液体密度为 $${c.rho}\\ \\mathrm{kg/m^3}$` : "",
        known("dh") ? `U 形管两侧水面高度差为 $${show(DH)}\\ \\mathrm{cm}$` : "",
      ]
        .filter((s) => s !== "")
        .join("，"),
    };
    const ask = {
      dh: t("What is the height difference of the water in the U-tube?", "U 形管两侧水面的高度差是多少？"),
      rho: t("What is the density of the liquid?", "液体的密度是多少？"),
      h: t("How deep is the probe?", "探头在液面下多深？"),
    }[c.ask];
    const answer = c.ask === "dh" ? DH : c.ask === "rho" ? rho : H;
    const unit = c.ask === "rho" ? "kg/m^3" : "cm";
    const mistakes =
      c.ask === "dh"
        ? [
            { value: H, why: t("Only for water in the beaker is Δh equal to the depth.", "只有烧杯中也是水时，高度差才等于深度。") },
            {
              value: H.div(ratio),
              why: t("A denser liquid gives a larger difference, not a smaller one.", "液体密度越大，高度差越大，不是越小。"),
            },
          ]
        : c.ask === "rho"
          ? [
              { value: n(1000).mul(H).div(DH), why: t("The ratio is upside down: ρ = ρ_water·Δh/h.", "比例颠倒了：ρ = ρ水·Δh/h。") },
              { value: n(1000), why: t("The liquid in the beaker need not be water.", "烧杯中的液体不一定是水。") },
            ]
          : [
              { value: DH, why: t("The depth equals Δh only in water.", "只有在水中深度才等于高度差。") },
              { value: DH.mul(ratio), why: t("Divide by the density ratio, do not multiply.", "要除以密度之比，不是乘以。") },
            ];
    const shown = c.ask === "dh" ? "?" : `${show(DH)} cm`;
    const hShown = c.ask === "h" ? "h" : `${c.h} cm`;
    return {
      ...quantityProblem({
        prompt: t(
          `A U-tube gauge filled with water measures the pressure in a liquid; ${lines.en}. Neglecting the film, ${ask.en.charAt(0).toLowerCase()}${ask.en.slice(1)}`,
          `用装水的 U 形管压强计测液体内部的压强：${lines.zh}。不计橡皮膜的影响，${ask["zh-CN"]}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `The two pressures are equal: $\\rho g h = \\rho_{\\text{water}} g \\Delta h$, so $\\rho h = 1000\\ \\mathrm{kg/m^3} \\times \\Delta h$. With $h = ${c.h}\\ \\mathrm{cm}$, $\\rho = ${c.rho}\\ \\mathrm{kg/m^3}$ and $\\Delta h = ${show(DH)}\\ \\mathrm{cm}$, the answer is $${qty(answer, unit)}$.`,
            `两处压强相等：$\\rho g h = \\rho_{\\text{水}} g \\Delta h$，即 $\\rho h = 1000\\ \\mathrm{kg/m^3} \\times \\Delta h$。由 $h = ${c.h}\\ \\mathrm{cm}$、$\\rho = ${c.rho}\\ \\mathrm{kg/m^3}$、$\\Delta h = ${show(DH)}\\ \\mathrm{cm}$，答案为 $${qty(answer, unit)}$。`,
          ),
          t(
            `$${c.rho} \\times ${c.h} = ${show(rho.mul(H))}$ and $1000 \\times ${show(DH)} = ${show(DH.mul(n(1000)))}$: equal. ✓`,
            `$${c.rho} \\times ${c.h} = ${show(rho.mul(H))}$，$1000 \\times ${show(DH)} = ${show(DH.mul(n(1000)))}$，二者相等。✓`,
          ),
        ),
      }),
      figure: gaugeFigure(hShown, shown === "?" ? "Δh" : shown, c.ask === "rho" ? "ρ" : `${c.rho} kg/m³`),
    };
  },
};

/** pressureExperimentsMiddle is the topic of the experiments on the effect of a pressing force and on liquid pressure. */
export const pressureExperimentsMiddle: TopicDef = {
  id: "pressure-experiments-middle",
  title: t("Experiments on Pressure", "压强的探究实验"),
  summary: t(
    "Explain the experiments on what decides the effect of a pressing force and on liquid pressure, and relate the U-tube gauge's reading to the depth and density of the liquid.",
    "解释探究压力作用效果和液体压强的两个实验，由 U 形管压强计的高度差求液体的深度和密度。",
  ),
  strand: "mechanics",
  prerequisites: ["liquid-pressure-middle"],
  encompasses: [],
  intro: t(
    `Pressure cannot be seen, so both experiments make it visible: a sponge dents under a small table, and coloured water climbs one arm of a U-tube.

Reading them well means knowing what each dent or height stands for, changing one factor at a time, and checking that the gauge does not leak before trusting it.`,
    `压强看不见，两个实验都设法让它显现出来：小桌压在海绵上留下凹陷，U 形管中的红墨水在一侧升高。

读懂它们，要知道凹陷和高度差各代表什么，每次只改变一个因素，并在相信压强计之前先检查它是否漏气。`,
  ),
  knowledgePoints: [spongeExperiment, gaugeExperiment, gaugeNumbers],
};

// The experiment on the balance of a lever

const leverSetupBank: readonly Situation[] = [
  {
    q: t(
      "Before hanging any weights, the lever's left end dips. Which way should the balance nuts be turned?",
      "挂钩码前，杠杆左端下沉。平衡螺母应向哪边调？",
    ),
    a: t("To the right", "向右调"),
    wrong: [
      { text: t("To the left", "向左调"), why: t("That would make the left end dip more.", "那样左端会更低。") },
      {
        text: t("Hang a weight on the right instead", "改为在右边挂钩码"),
        why: t("Weights are not used to level the empty lever.", "不能用钩码调节空杠杆的平衡。"),
      },
    ],
    reason: t(
      "Move the nuts toward the **higher** end: the left dips, so turn them **right**.",
      "平衡螺母向**上翘**的一端调：左端下沉，向**右**调。",
    ),
  },
  {
    q: t("Why is the empty lever first made to balance horizontally?", "为什么实验前要先使空杠杆在水平位置平衡？"),
    a: t("So that its own weight has no moment about the pivot", "使杠杆自身的重力对支点不产生力矩的影响"),
    wrong: [
      { text: t("So that it looks tidy", "为了美观"), why: t("It has a physical reason.", "有物理上的原因。") },
      { text: t("To make it lighter", "为了使杠杆变轻"), why: t("Its weight does not change.", "杠杆的重力不变。") },
    ],
    reason: t(
      "Balanced empty, the lever's weight acts **through the pivot**, so it does not affect the results.",
      "空杠杆平衡时，它的重力**作用线过支点**，不影响实验结果。",
    ),
  },
  {
    q: t("Why is the lever made to balance horizontally with the weights hung on it?", "挂上钩码后，为什么要使杠杆在水平位置平衡？"),
    a: t("The arms can then be read straight off the lever", "便于从杠杆上直接读出力臂"),
    wrong: [
      {
        text: t("Only a horizontal lever can balance", "只有水平的杠杆才能平衡"),
        why: t("A lever can rest in balance at a tilt.", "杠杆倾斜时也可以平衡。"),
      },
      { text: t("So that the weights do not slide off", "防止钩码滑落"), why: t("It is about measuring the arms.", "这是为了测量力臂。") },
    ],
    reason: t(
      "Hanging weights pull **vertically**; with the lever horizontal, each arm is the distance **along the lever**.",
      "钩码的拉力**竖直向下**，杠杆水平时，力臂就等于**沿杠杆**的距离。",
    ),
  },
  {
    q: t(
      "During the experiment the lever tips after the weights are hung. Should the balance nuts be turned?",
      "实验中挂上钩码后杠杆不平衡。可以调节平衡螺母吗？",
    ),
    a: t("No: move the weights or change their number", "不可以，应移动钩码或改变钩码个数"),
    wrong: [
      {
        text: t("Yes, that is what the nuts are for", "可以，平衡螺母就是用来调平衡的"),
        why: t("Only before the weights are hung.", "只能在挂钩码之前调。"),
      },
      { text: t("Yes, but only slightly", "可以，但只能稍微调"), why: t("Any turn changes the lever itself.", "稍微调也会改变杠杆本身。") },
    ],
    reason: t(
      "Turning the nuts would add a moment of its own and spoil the comparison of $F_1 l_1$ with $F_2 l_2$.",
      "调节平衡螺母会引入新的力矩，使 $F_1 l_1$ 与 $F_2 l_2$ 的比较失去意义。",
    ),
  },
  {
    q: t("Why is the pivot placed at the lever's middle?", "为什么把支点放在杠杆的中点？"),
    a: t("To remove the effect of the lever's own weight", "消除杠杆自重对实验的影响"),
    wrong: [
      {
        text: t("To make the arms equal in every run", "使每次力臂都相等"),
        why: t("The arms are changed in each run.", "每次实验力臂都不同。"),
      },
      { text: t("To save effort", "为了省力"), why: t("The experiment is not about saving effort.", "实验不是为了省力。") },
    ],
    reason: t(
      "With the pivot at its middle, a uniform lever's weight acts **at the pivot**: no moment.",
      "支点在中点时，均匀杠杆的重力**作用在支点上**，不产生力矩。",
    ),
  },
  {
    q: t(
      "A spring balance pulling at the right is tilted away from the vertical, the lever staying horizontal. What happens to its reading?",
      "右边的弹簧测力计由竖直方向倾斜拉，杠杆仍在水平位置平衡。测力计的示数怎样变化？",
    ),
    a: t("It increases", "变大"),
    wrong: [
      { text: t("It decreases", "变小"), why: t("The arm got shorter, not longer.", "力臂变短了。") },
      { text: t("It does not change", "不变"), why: t("The moment arm changed.", "力臂改变了。") },
    ],
    reason: t(
      "Tilted, its line of action passes **closer to the pivot**: a shorter arm needs a **larger** force.",
      "倾斜后拉力的作用线**离支点更近**，力臂变短，所需的拉力**变大**。",
    ),
  },
  {
    q: t(
      "A student does one run, finds 2 N × 10 cm = 4 N × 5 cm, and stops. What is wrong?",
      "某同学做了一次实验，得到 2 N × 10 cm = 4 N × 5 cm，就得出了结论。有什么问题？",
    ),
    a: t("One run may be chance: repeat with other forces and arms", "一次实验具有偶然性，应改变力和力臂多做几次"),
    wrong: [
      { text: t("The numbers are wrong", "数据算错了"), why: t("2 × 10 = 4 × 5.", "2 × 10 = 4 × 5，计算无误。") },
      {
        text: t("The units should be metres", "单位应该用米"),
        why: t("Any length unit works if used on both sides.", "两边用同一长度单位即可。"),
      },
    ],
    reason: t("A rule needs **several** runs with different values.", "得出规律需要用不同数据**多次**实验。"),
  },
  {
    q: t(
      "From the data 1 N × 20 cm = 2 N × 10 cm, a student concludes “force + arm on one side equals force + arm on the other”. Why is that wrong?",
      "某同学由 1 N × 20 cm = 2 N × 10 cm 的数据得出“动力 + 动力臂 = 阻力 + 阻力臂”。为什么错？",
    ),
    a: t("Forces and lengths are different quantities and cannot be added", "力和长度是不同的物理量，不能相加"),
    wrong: [
      {
        text: t("The sums are not equal", "两边之和不相等"),
        why: t("21 ≠ 12, but the deeper problem is adding unlike quantities.", "21 ≠ 12，但根本问题是不同的量不能相加。"),
      },
      { text: t("It should be force − arm", "应该是力减力臂"), why: t("Subtracting is just as meaningless.", "相减同样没有意义。") },
    ],
    reason: t("Only the **product** $F l$ has a meaning: $F_1 l_1 = F_2 l_2$.", "只有**乘积** $F l$ 有意义：$F_1 l_1 = F_2 l_2$。"),
  },
  {
    q: t("What is the law of the lever found by this experiment?", "这个实验得出的杠杆平衡条件是什么？"),
    a: t("Effort × effort arm = load × load arm", "动力 × 动力臂 = 阻力 × 阻力臂"),
    wrong: [
      { text: t("Effort = load", "动力 = 阻力"), why: t("Only when the arms are equal.", "只有力臂相等时才成立。") },
      { text: t("Effort arm = load arm", "动力臂 = 阻力臂"), why: t("The arms may differ.", "力臂可以不相等。") },
    ],
    reason: t("$F_1 l_1 = F_2 l_2$.", "$F_1 l_1 = F_2 l_2$。"),
  },
  {
    q: t(
      "Why is it better to use a spring balance pulling vertically than one pulling at an angle?",
      "为什么用弹簧测力计竖直拉比斜着拉好？",
    ),
    a: t("Its arm can then be read on the lever", "竖直拉时力臂可以直接从杠杆上读出"),
    wrong: [
      {
        text: t("A slanting pull cannot balance the lever", "斜着拉不能使杠杆平衡"),
        why: t("It can, with a larger force.", "能平衡，只是拉力更大。"),
      },
      {
        text: t("A slanting pull damages the balance", "斜着拉会损坏测力计"),
        why: t("It is about measuring the arm.", "这与测量力臂有关。"),
      },
    ],
    reason: t("A vertical force on a horizontal lever has its **arm along the lever**.", "竖直的力作用在水平杠杆上，**力臂就在杠杆上**。"),
  },
  {
    q: t(
      "The lever balances with weights on both sides. Both sets are moved one grid farther from the pivot. Does it stay balanced?",
      "两边挂着钩码，杠杆平衡。把两边的钩码都向外移动一格，杠杆还平衡吗？",
    ),
    a: t("Only if both sides carry the same weight", "只有两边钩码一样重时才平衡"),
    wrong: [
      {
        text: t("Yes, always", "总是平衡"),
        why: t("Equal shifts add unequal moments if the weights differ.", "钩码重不同时，增加的力矩不同。"),
      },
      { text: t("No, never", "总不平衡"), why: t("With equal weights the moments still match.", "钩码重相同时力矩仍相等。") },
    ],
    reason: t(
      "Each side gains its weight × one grid; equal only if the **weights are equal**.",
      "每边增加的力矩是“钩码重 × 一格”，只有**钩码重相等**时才相等。",
    ),
  },
  {
    q: t("A lever at rest but tilted, with weights hung on it: is it in balance?", "挂上钩码后杠杆静止在倾斜位置。杠杆平衡吗？"),
    a: t("Yes: at rest means balanced", "平衡，静止就是平衡状态"),
    wrong: [
      {
        text: t("No, only a horizontal lever is balanced", "不平衡，只有水平才是平衡"),
        why: t("Balance means at rest or turning steadily.", "平衡指静止或匀速转动。"),
      },
      { text: t("Only if the weights are equal", "钩码相等时才平衡"), why: t("It is at rest, so it is balanced.", "静止就是平衡。") },
    ],
    reason: t(
      "A lever is in balance whenever it is **at rest**; horizontal is chosen only to read the arms.",
      "杠杆**静止**就处于平衡状态；要求水平只是为了便于测力臂。",
    ),
  },
];

const leverSetup = bankKP(
  "setting-up-the-lever-experiment",
  t("Setting up the lever experiment", "探究杠杆平衡条件的实验操作"),
  t(
    `A uniform lever pivoted at its middle carries hooked weights; its grid marks give the arms.
- Before the weights go on, turn the **balance nuts** toward the **raised** end until the empty lever is horizontal: its weight then has no effect.
- With the weights on, make it balance **horizontally** by moving or changing the weights, never the nuts; vertical pulls then have their arms **along the lever**.
- Repeat with different forces and arms to find a general rule: $F_1 l_1 = F_2 l_2$.

> **Watch out.** A spring balance pulling at a slant has a shorter arm than the grid distance, so it reads **more**.`,
    `均匀杠杆以中点为支点，挂上钩码，杠杆上的刻度给出力臂。
- 挂钩码前，把**平衡螺母**向**上翘**的一端调，使空杠杆在水平位置平衡，消除杠杆自重的影响。
- 挂上钩码后，靠移动钩码或改变钩码个数使杠杆在**水平**位置平衡，不能再调平衡螺母；竖直方向的力的力臂就在**杠杆上**。
- 改变力和力臂多次实验，得出普遍规律：$F_1 l_1 = F_2 l_2$。

> **注意。** 弹簧测力计斜着拉时，力臂小于刻度上的距离，示数会**变大**。`,
  ),
  leverSetupBank,
  t("Ask what each step does for the moments about the pivot.", "想一想每一步对支点两侧力矩的作用。"),
);

type Tip = "left" | "right" | "level";
const tipCategories: Record<Tip, Category> = {
  left: {
    name: t("The left end goes down", "左端下沉"),
    not: t("Compare the products: the left one is not the larger here.", "比较乘积：这里左边的乘积并不更大。"),
  },
  right: {
    name: t("The right end goes down", "右端下沉"),
    not: t("Compare the products: the right one is not the larger here.", "比较乘积：这里右边的乘积并不更大。"),
  },
  level: { name: t("It stays balanced", "仍然平衡"), not: t("The two products are not equal here.", "这里两边的乘积不相等。") },
};
/** tipCase builds a case from the weights and grids on each side after a change. */
const tipCase = (desc: Text, l: readonly [number, number], r: readonly [number, number]): Case<Tip> => {
  const [lm, rm] = [l[0] * l[1], r[0] * r[1]];
  const k: Tip = lm > rm ? "left" : lm < rm ? "right" : "level";
  return {
    q: desc,
    k,
    reason: t(
      `After the change: left $${l[0]} \\times ${l[1]} = ${lm}$, right $${r[0]} \\times ${r[1]} = ${rm}$ (weights × grids). ${k === "level" ? "Equal: **still balanced**." : `The ${k} side's product is **larger**, so the ${k} end goes down.`}`,
      `变化后：左边 $${l[0]} \\times ${l[1]} = ${lm}$，右边 $${r[0]} \\times ${r[1]} = ${rm}$（钩码数 × 格数）。${k === "level" ? "相等：**仍然平衡**。" : `${k === "left" ? "左" : "右"}边乘积**更大**，${k === "left" ? "左" : "右"}端下沉。`}`,
    ),
  };
};
const tipCases: readonly Case<Tip>[] = [
  tipCase(
    t(
      "2 weights at 3 grids on the left balance 3 weights at 2 grids on the right. One weight is added to each side.",
      "左边 3 格处挂 2 个钩码，右边 2 格处挂 3 个钩码，杠杆平衡。两边各加挂 1 个钩码。",
    ),
    [3, 3],
    [4, 2],
  ),
  tipCase(
    t(
      "2 weights at 3 grids on the left balance 3 weights at 2 grids on the right. One weight is taken off each side.",
      "左边 3 格处挂 2 个钩码，右边 2 格处挂 3 个钩码，杠杆平衡。两边各取下 1 个钩码。",
    ),
    [1, 3],
    [2, 2],
  ),
  tipCase(
    t(
      "2 weights at 3 grids on the left balance 3 weights at 2 grids on the right. Both sets move one grid toward the pivot.",
      "左边 3 格处挂 2 个钩码，右边 2 格处挂 3 个钩码，杠杆平衡。两边钩码都向支点移近一格。",
    ),
    [2, 2],
    [3, 1],
  ),
  tipCase(
    t(
      "2 weights at 3 grids on the left balance 3 weights at 2 grids on the right. Both sets move one grid away from the pivot.",
      "左边 3 格处挂 2 个钩码，右边 2 格处挂 3 个钩码，杠杆平衡。两边钩码都向外移动一格。",
    ),
    [2, 4],
    [3, 3],
  ),
  tipCase(
    t(
      "4 weights at 2 grids on the left balance 2 weights at 4 grids on the right. Both sets move one grid away from the pivot.",
      "左边 2 格处挂 4 个钩码，右边 4 格处挂 2 个钩码，杠杆平衡。两边钩码都向外移动一格。",
    ),
    [4, 3],
    [2, 5],
  ),
  tipCase(
    t(
      "4 weights at 2 grids on the left balance 2 weights at 4 grids on the right. Each side's weights are doubled.",
      "左边 2 格处挂 4 个钩码，右边 4 格处挂 2 个钩码，杠杆平衡。两边钩码个数都加倍。",
    ),
    [8, 2],
    [4, 4],
  ),
  tipCase(
    t(
      "4 weights at 2 grids on the left balance 2 weights at 4 grids on the right. Two weights are added to each side.",
      "左边 2 格处挂 4 个钩码，右边 4 格处挂 2 个钩码，杠杆平衡。两边各加挂 2 个钩码。",
    ),
    [6, 2],
    [4, 4],
  ),
  tipCase(
    t(
      "3 weights at 4 grids on the left balance 4 weights at 3 grids on the right. One weight is taken off each side.",
      "左边 4 格处挂 3 个钩码，右边 3 格处挂 4 个钩码，杠杆平衡。两边各取下 1 个钩码。",
    ),
    [2, 4],
    [3, 3],
  ),
  tipCase(
    t(
      "3 weights at 4 grids on the left balance 4 weights at 3 grids on the right. Both sets move one grid toward the pivot.",
      "左边 4 格处挂 3 个钩码，右边 3 格处挂 4 个钩码，杠杆平衡。两边钩码都向支点移近一格。",
    ),
    [3, 3],
    [4, 2],
  ),
  tipCase(
    t(
      "1 weight at 4 grids on the left balances 2 weights at 2 grids on the right. The left weight moves out one grid and one weight is added on the right.",
      "左边 4 格处挂 1 个钩码，右边 2 格处挂 2 个钩码，杠杆平衡。左边钩码外移一格，右边加挂 1 个钩码。",
    ),
    [1, 5],
    [3, 2],
  ),
  tipCase(
    t(
      "1 weight at 4 grids on the left balances 2 weights at 2 grids on the right. The right weights move out two grids and one weight is added on the left.",
      "左边 4 格处挂 1 个钩码，右边 2 格处挂 2 个钩码，杠杆平衡。右边钩码外移两格，左边加挂 1 个钩码。",
    ),
    [2, 4],
    [2, 4],
  ),
  tipCase(
    t(
      "3 weights at 2 grids on the left balance 2 weights at 3 grids on the right. One weight from the left is moved to the right side's hook.",
      "左边 2 格处挂 3 个钩码，右边 3 格处挂 2 个钩码，杠杆平衡。把左边的 1 个钩码移到右边的钩码处。",
    ),
    [2, 2],
    [3, 3],
  ),
];

const leverTip = sortKP(
  "which-way-the-lever-tips",
  t("Which way the lever tips", "杠杆向哪边倾斜"),
  t(
    `With equal weights $G$ and equal grids $l$, each side's moment is (number of weights) × (number of grids) × $Gl$, so only the products need comparing.
- After a change, work out each side's **new** product.
- The side with the **larger** product goes down; equal products keep the lever balanced.

For example, 2 weights at 3 grids balance 3 weights at 2 grids. Add one to each side: $3 \\times 3 = 9$ against $4 \\times 2 = 8$, so the left goes down.

> **Watch out.** Adding the same number of weights, or moving both sets the same number of grids, does **not** keep a lever balanced unless the two sides were alike.`,
    `钩码都相同（重 $G$），每格长 $l$，每边的力矩等于钩码数 × 格数 × $Gl$，所以只需比较乘积。
- 变化后，算出每边**新的**乘积。
- 乘积**大**的一边下沉；乘积相等时杠杆仍平衡。

例如，3 格处 2 个钩码与 2 格处 3 个钩码平衡。两边各加 1 个：$3 \\times 3 = 9$ 对 $4 \\times 2 = 8$，左端下沉。

> **注意。** 两边加同样多的钩码，或都移动同样多的格，杠杆**不一定**仍平衡，除非两边原来完全对称。`,
  ),
  tipCategories,
  tipCases,
  t("Multiply weights by grids on each side after the change, then compare.", "算出变化后每边的“钩码数 × 格数”，再比较。"),
);

const pullCases: readonly {
  readonly w: number;
  readonly a: number;
  readonly b: number;
  readonly slant: boolean;
  readonly side: "same" | "other";
}[] = [
  { w: 2, a: 3, b: 2, slant: false, side: "other" },
  { w: 3, a: 2, b: 4, slant: false, side: "other" },
  { w: 4, a: 3, b: 4, slant: true, side: "other" },
  { w: 2, a: 4, b: 2, slant: false, side: "same" },
  { w: 3, a: 4, b: 3, slant: true, side: "other" },
  { w: 1, a: 4, b: 1, slant: false, side: "other" },
  { w: 4, a: 2, b: 4, slant: false, side: "same" },
  { w: 2, a: 2, b: 2, slant: true, side: "other" },
  { w: 3, a: 3, b: 2, slant: false, side: "other" },
  { w: 2, a: 3, b: 3, slant: true, side: "other" },
  { w: 3, a: 1, b: 2, slant: false, side: "same" },
  { w: 1, a: 5, b: 2, slant: true, side: "other" },
];

/** leverFigure draws the lever with its grid, the weights on the left and the spring balance's pull. */
const leverFigure = (w: number, a: number, b: number, slant: boolean, side: "same" | "other"): Figure => {
  const o = 200;
  const g = 30;
  const y = 90;
  const parts: string[] = [];
  parts.push(`<rect x="${o - 5 * g - 6}" y="${y - 5}" width="${10 * g + 12}" height="10" rx="2"/>`);
  for (let i = -5; i <= 5; i++) if (i !== 0) parts.push(seg(o + i * g, y - 5, o + i * g, y + 5, ' stroke-width="1"'));
  parts.push(`<circle cx="${o}" cy="${y}" r="4" fill="currentColor" stroke="none"/>`);
  parts.push(seg(o, y, o, 30), seg(o - 30, 30, o + 30, 30, ' stroke-width="3"'));
  parts.push(label(o + 12, y + 22, "O"));
  // The weights hang below the left side.
  const wx = o - a * g;
  parts.push(seg(wx, y + 5, wx, y + 18));
  for (let i = 0; i < w; i++)
    parts.push(`<rect x="${wx - 8}" y="${y + 18 + i * 18}" width="16" height="15" rx="2" fill="currentColor" fill-opacity="0.25"/>`);
  // The spring balance's pull.
  const px = side === "other" ? o + b * g : o - b * g;
  const up = side === "same";
  const len = 70;
  const ang = slant ? (60 * Math.PI) / 180 : Math.PI / 2;
  const dx = slant ? Math.cos(ang) * len * (side === "other" ? 1 : -1) : 0;
  const dy = Math.sin(ang) * len * (up ? -1 : 1);
  parts.push(arrowTo(px, y, px + dx, y + dy));
  parts.push(label(px + dx + (dx >= 0 ? 10 : -10), y + dy + (up ? -6 : 14), "F", dx >= 0 ? "start" : "end"));
  if (slant) {
    parts.push(seg(px, y, px, y + (up ? -60 : 60), ' stroke-width="1" stroke-dasharray="4 3"'));
    parts.push(label(px + 6 * (side === "other" ? 1 : -1), y + (up ? -40 : 52), "30°", side === "other" ? "start" : "end"));
  }
  return fig(
    svg(400, 200, parts.join("")),
    `A lever pivoted at O, marked in equal grids, five on each side. ${w} hooked weights hang ${a} grids left of O; a spring balance pulls ${up ? "up" : "down"} ${b} grids ${side === "other" ? "right" : "left"} of O${slant ? ", at 30° to the vertical" : ", vertically"}.`,
    `杠杆以 O 为支点，两边各有五个等距的格。O 左边第 ${a} 格处挂 ${w} 个钩码；弹簧测力计在 O ${side === "other" ? "右" : "左"}边第 ${b} 格处${slant ? "沿与竖直方向成 30° 的方向" : "竖直"}向${up ? "上" : "下"}拉。`,
  );
};

const leverPull: KnowledgePointDef = {
  id: "spring-balance-on-a-lever",
  title: t("The spring balance's reading on a lever", "杠杆上弹簧测力计的示数"),
  explanation: t(
    `Each hooked weight is $0.5\\ \\mathrm{N}$ and each grid is the same length. For the lever to balance horizontally,
$$F \\times l_F = G \\times l_G.$$
- A vertical pull on the **other** side of the pivot pulls **down**; on the **same** side as the weights it pulls **up**. Either way its arm is its number of grids.
- A pull at $30^{\\circ}$ to the vertical has the arm $b\\cos 30^{\\circ}$; at $60^{\\circ}$ to the **lever** this is the same, and so the reading is larger than a vertical pull's.

> **Watch out.** The arm is the perpendicular distance from O to the line of the force, not the grid distance, whenever the pull slants.`,
    `每个钩码重 $0.5\\ \\mathrm{N}$，每格长度相同。杠杆在水平位置平衡时，
$$F \\times l_F = G \\times l_G$$
- 竖直拉的测力计若在支点**另一侧**，要向**下**拉；若与钩码在**同一侧**，要向**上**拉。力臂都等于它所在的格数。
- 拉力与竖直方向成 $30^{\\circ}$ 时，力臂为 $b\\cos 30^{\\circ}$，所以示数比竖直拉时大。

> **注意。** 拉力倾斜时，力臂是支点 O 到力的作用线的垂直距离，不是所在的格数。`,
  ),
  generate(rng) {
    const c = rng.cycle(pullCases);
    const G = n(c.w).mul(n("0.5"));
    const moment = G.mul(n(c.a));
    const slantArm = Math.sqrt(3) / 2;
    const value = c.slant ? moment.toNumber() / (c.b * slantArm) : moment.div(n(c.b)).toNumber();
    const vertical = moment.div(n(c.b));
    const answer = decimal(value);
    const where =
      c.side === "other" ? t("on the other side of the pivot", "在支点另一侧") : t("on the same side as the weights", "与钩码在支点同一侧");
    return {
      ...quantityProblem({
        prompt: t(
          `Each weight is $0.5\\ \\mathrm{N}$. ${c.w} weights hang ${c.a} grids left of the pivot. A spring balance ${c.b} grids from the pivot, ${where.en}, pulls ${c.slant ? "at 30° to the vertical" : "vertically"} so that the lever balances horizontally. What does the balance read?`,
          `每个钩码重 $0.5\\ \\mathrm{N}$。支点左边第 ${c.a} 格处挂 ${c.w} 个钩码。弹簧测力计${where["zh-CN"]}、距支点 ${c.b} 格，${c.slant ? "沿与竖直方向成 30° 的方向" : "竖直"}拉，使杠杆在水平位置平衡。测力计的示数是多少？`,
        ),
        answer,
        unit: "N",
        mistakes: c.slant
          ? [
              { value: vertical, why: t("That is the vertical pull; slanting shortens the arm.", "那是竖直拉时的示数；斜拉时力臂变短。") },
              {
                value: decimal(vertical.toNumber() * slantArm),
                why: t("The arm is multiplied by cos 30°, so the force is divided by it.", "力臂乘以 cos 30°，所以力要除以它。"),
              },
            ]
          : [
              { value: G.mul(n(c.b)).div(n(c.a)), why: t("The ratio is upside down: F = G·l_G/l_F.", "比例颠倒了：F = G·l_G/l_F。") },
              { value: G, why: t("The arms differ, so the forces differ.", "力臂不等，两个力也不等。") },
            ],
        solution: withCheck(
          t(
            `The weights total $G = ${c.w} \\times 0.5 = ${show(G)}\\ \\mathrm{N}$ at ${c.a} grids: a moment of $${show(moment)}$ N·grid. ${c.slant ? `The slanting pull's arm is $${c.b}\\cos 30^{\\circ} = ${(c.b * slantArm).toFixed(3)}$ grids` : `The pull's arm is ${c.b} grids`}, so $F = ${qty(answer, "N")}$.`,
            `钩码共重 $G = ${c.w} \\times 0.5 = ${show(G)}\\ \\mathrm{N}$，在第 ${c.a} 格，力矩为 $${show(moment)}$ N·格。${c.slant ? `斜拉时力臂为 $${c.b}\\cos 30^{\\circ} = ${(c.b * slantArm).toFixed(3)}$ 格` : `拉力的力臂为 ${c.b} 格`}，所以 $F = ${qty(answer, "N")}$。`,
          ),
          t(
            `$${show(answer)} \\times ${c.slant ? (c.b * slantArm).toFixed(3) : c.b} \\approx ${show(moment)}$, the weights' moment. ✓`,
            `$${show(answer)} \\times ${c.slant ? (c.b * slantArm).toFixed(3) : c.b} \\approx ${show(moment)}$，等于钩码的力矩。✓`,
          ),
        ),
      }),
      figure: leverFigure(c.w, c.a, c.b, c.slant, c.side),
    };
  },
};

/** leverExperimentMiddle is the topic of the experiment on the balance of a lever. */
export const leverExperimentMiddle: TopicDef = {
  id: "lever-experiment-middle",
  title: t("The Experiment on the Balance of a Lever", "探究杠杆的平衡条件"),
  summary: t(
    "Explain how the lever experiment is set up, predict which way a lever tips after its weights are changed, and find a spring balance's reading on a balanced lever.",
    "解释探究杠杆平衡条件实验的操作，判断改变钩码后杠杆向哪边倾斜，求杠杆平衡时弹簧测力计的示数。",
  ),
  strand: "mechanics",
  prerequisites: ["levers-middle"],
  encompasses: [],
  intro: t(
    `A metre-long bar on a stand, a box of identical hooked weights and a spring balance are enough to find the law of the lever. The care is all in the details: level the empty lever first, keep it horizontal so the arms can be read, and never touch the balance nuts once the weights are on.

With the law in hand, a lever becomes arithmetic: count weights, count grids, multiply.`,
    `一根带刻度的杠杆、一盒相同的钩码和一个弹簧测力计，就能得出杠杆的平衡条件。功夫全在细节：先调平空杠杆，挂上钩码后保持水平以便读出力臂，挂钩码后不能再调平衡螺母。

掌握了平衡条件，杠杆问题就成了算术：数钩码、数格子、相乘。`,
  ),
  knowledgePoints: [leverSetup, leverTip, leverPull],
};

// The properties of materials and new materials

type Property = "hardness" | "elasticity" | "conductor" | "thermal" | "magnetic" | "transparent";
const propertyCategories: Record<Property, Category> = {
  hardness: {
    name: t("Hardness", "硬度"),
    not: t("Think about whether it resists scratching and denting.", "想一想它是否耐刻划、不易凹陷。"),
  },
  elasticity: { name: t("Elasticity", "弹性"), not: t("Think about whether it springs back to its shape.", "想一想它是否能恢复原状。") },
  conductor: {
    name: t("Electrical conductivity", "导电性"),
    not: t("Think about whether current flowing through it matters here.", "想一想这里是否与电流通过有关。"),
  },
  thermal: {
    name: t("Thermal conductivity", "导热性"),
    not: t("Think about whether heat passing through it matters here.", "想一想这里是否与热量传递有关。"),
  },
  magnetic: {
    name: t("Magnetism", "磁性"),
    not: t("Think about whether attraction by a magnet matters here.", "想一想这里是否与磁体的吸引有关。"),
  },
  transparent: {
    name: t("Transparency", "透光性"),
    not: t("Think about whether light passing through matters here.", "想一想这里是否与光的透过有关。"),
  },
};
const propertyCase = (en: string, zh: string, k: Property, ren: string, rzh: string): Case<Property> => ({
  q: t(en, zh),
  k,
  reason: t(ren, rzh),
});
const propertyCases: readonly Case<Property>[] = [
  propertyCase(
    "A glass cutter's tip is made of diamond.",
    "划玻璃的刀头用金刚石制成。",
    "hardness",
    "Diamond is **harder** than glass, so it scratches it.",
    "金刚石的**硬度**比玻璃大，能划破玻璃。",
  ),
  propertyCase(
    "Electric wires have copper cores.",
    "电线的线芯用铜制成。",
    "conductor",
    "Copper **conducts electricity** well.",
    "铜的**导电性**好。",
  ),
  propertyCase(
    "Cooking pots are made of iron or aluminium.",
    "炒锅用铁或铝制成。",
    "thermal",
    "The metal passes **heat** quickly to the food.",
    "金属**导热性**好，热量很快传给食物。",
  ),
  propertyCase(
    "A pot's handle is made of wood or plastic.",
    "锅柄用木头或塑料制成。",
    "thermal",
    "Wood and plastic conduct **heat** poorly, so the handle stays cool.",
    "木头和塑料**导热性**差，锅柄不烫手。",
  ),
  propertyCase(
    "A trampoline's bed is stretched rubber-backed fabric.",
    "蹦床的床面用有弹性的材料制成。",
    "elasticity",
    "It springs back and throws the jumper up: **elasticity**.",
    "床面能恢复原状把人弹起：**弹性**。",
  ),
  propertyCase(
    "A fridge door seal holds itself closed with a magnetic strip.",
    "冰箱门的密封条里有磁条，能吸住门。",
    "magnetic",
    "The strip is **attracted** to the steel frame.",
    "磁条**吸引**钢制门框。",
  ),
  propertyCase("Windows are made of glass.", "窗户用玻璃制成。", "transparent", "Glass lets **light through**.", "玻璃**透光**。"),
  propertyCase(
    "Plugs have plastic cases around their copper pins.",
    "插头的铜插脚外面包着塑料外壳。",
    "conductor",
    "Plastic does **not conduct**, which protects the user.",
    "塑料**不导电**，保护使用者。",
  ),
  propertyCase(
    "A spring balance uses a steel spring.",
    "弹簧测力计用钢制弹簧。",
    "elasticity",
    "The spring returns to its length when unloaded: **elasticity**.",
    "弹簧卸去拉力后恢复原长：**弹性**。",
  ),
  propertyCase(
    "Drill bits are made of very hard steel alloys.",
    "钻头用很硬的合金钢制成。",
    "hardness",
    "The bit must be **harder** than what it drills.",
    "钻头的**硬度**要比被钻的材料大。",
  ),
  propertyCase(
    "Scrap iron is sorted from rubbish with a large electromagnet.",
    "用大电磁铁从垃圾中分拣出废铁。",
    "magnetic",
    "Iron is **attracted** by a magnet; most other rubbish is not.",
    "铁能被磁体**吸引**，其他垃圾大多不能。",
  ),
  propertyCase(
    "Car headlamps are covered with clear plastic.",
    "汽车前灯罩用透明塑料制成。",
    "transparent",
    "The cover must let the **light through**.",
    "灯罩要让**光透过**。",
  ),
];

const propertiesKP = sortKP(
  "which-property-of-a-material-is-used",
  t("Which property of a material is used", "利用了材料的哪种属性"),
  t(
    `Materials are chosen for their **properties**:
- **hardness** (resisting scratches), **elasticity** (springing back),
- **electrical conductivity** and **thermal conductivity** (letting current or heat through, or not),
- **magnetism** (being attracted by a magnet), **transparency** (letting light through).

Ask what the object must do, then which property makes the material good at it.

> **Watch out.** A pot uses metal because it conducts **heat**, not electricity; a plug's case uses plastic because it does **not** conduct electricity — a poor conductor can be just what is wanted.`,
    `材料是根据它的**属性**来选用的：
- **硬度**（耐刻划）、**弹性**（能恢复原状），
- **导电性**和**导热性**（是否容易让电流或热量通过），
- **磁性**（能否被磁体吸引）、**透光性**（能否让光透过）。

先想物体要起什么作用，再想材料的哪种属性满足这一要求。

> **注意。** 锅用金属是因为它**导热**好，不是因为导电；插头外壳用塑料是因为它**不导电**——“差”的性质也正是需要的。`,
  ),
  propertyCategories,
  propertyCases,
  t("Ask what the object must do, then which property does it.", "先想物体要起什么作用，再想是哪种属性。"),
);

const newMaterialsBank: readonly Situation[] = [
  {
    q: t("What is a semiconductor?", "什么是半导体？"),
    a: t("A material whose conductivity lies between conductors and insulators", "导电性能介于导体和绝缘体之间的材料"),
    wrong: [
      { text: t("Half of a conductor", "导体的一半"), why: t("“Semi” refers to how well it conducts.", "“半”指导电能力。") },
      { text: t("A conductor at very low temperature", "极低温度下的导体"), why: t("That describes a superconductor.", "那是超导体。") },
    ],
    reason: t(
      "Silicon and germanium conduct **between** metals and insulators, and their conduction is easily controlled.",
      "硅、锗的导电性能**介于**导体和绝缘体之间，而且容易控制。",
    ),
  },
  {
    q: t("What is special about a diode?", "二极管有什么特点？"),
    a: t("It lets current through in one direction only", "单向导电性"),
    wrong: [
      { text: t("It has no resistance", "没有电阻"), why: t("It conducts one way, with some resistance.", "它单向导电，有一定电阻。") },
      { text: t("It stores charge", "能储存电荷"), why: t("That is a capacitor.", "那是电容器。") },
    ],
    reason: t("A semiconductor **diode** conducts one way and blocks the other.", "半导体**二极管**具有**单向导电性**。"),
  },
  {
    q: t("What is a light-emitting diode (LED) made of?", "发光二极管（LED）是用什么材料制成的？"),
    a: t("Semiconductors", "半导体"),
    wrong: [
      { text: t("Superconductors", "超导体"), why: t("Superconductors need very low temperatures.", "超导体需要极低的温度。") },
      { text: t("A heated tungsten wire", "加热的钨丝"), why: t("That is a filament lamp.", "那是白炽灯。") },
    ],
    reason: t(
      "LEDs are **semiconductor** devices that turn electric energy straight into light.",
      "LED 是**半导体**器件，把电能直接转化为光能。",
    ),
  },
  {
    q: t("What is superconductivity?", "什么是超导现象？"),
    a: t("Some materials' resistance becoming zero below a certain temperature", "某些材料在温度降到一定值时电阻变为零"),
    wrong: [
      {
        text: t("Conducting extremely well at high temperature", "在高温下导电极好"),
        why: t("It appears only at low temperatures.", "只在低温下出现。"),
      },
      { text: t("Conducting in one direction only", "单向导电"), why: t("That is a diode.", "那是二极管。") },
    ],
    reason: t(
      "Below its **critical temperature**, a superconductor's resistance is **zero**.",
      "温度低于**临界温度**时，超导体的电阻为**零**。",
    ),
  },
  {
    q: t("Why would superconducting power lines save energy?", "为什么用超导材料输电能节约能源？"),
    a: t("With no resistance, no heat is produced in the lines", "电阻为零，导线不发热"),
    wrong: [
      {
        text: t("They carry a higher voltage", "能输送更高的电压"),
        why: t("The saving comes from zero resistance.", "节能来自电阻为零。"),
      },
      { text: t("They are lighter", "更轻"), why: t("Weight is not the saving.", "节能与重量无关。") },
    ],
    reason: t(
      "Heat in a wire is $I^2Rt$; with $R = 0$ **no energy is lost** as heat.",
      "导线发热 $Q = I^2Rt$，$R = 0$ 时**没有电能转化为内能**。",
    ),
  },
  {
    q: t("Could a superconductor be used for the heating wire of an electric kettle?", "能用超导材料做电热水壶的电热丝吗？"),
    a: t("No: with no resistance it would produce no heat", "不能，电阻为零时不能发热"),
    wrong: [
      { text: t("Yes, it would heat faster", "能，加热更快"), why: t("Zero resistance gives zero heat.", "电阻为零就不发热。") },
      { text: t("Yes, if the voltage were higher", "能，只要电压更高"), why: t("Heating needs resistance.", "发热需要电阻。") },
    ],
    reason: t(
      "A heating element works **because** of its resistance; a superconductor has none.",
      "电热丝**靠电阻**发热，超导体没有电阻。",
    ),
  },
  {
    q: t("What is the size range of nanomaterials?", "纳米材料的尺度在什么范围？"),
    a: t("From about 1 nm to 100 nm", "约 1 nm 到 100 nm"),
    wrong: [
      { text: t("From about 1 mm to 100 mm", "约 1 mm 到 100 mm"), why: t("That is everyday size.", "那是日常尺度。") },
      { text: t("Smaller than an atom", "比原子还小"), why: t("A nanometre is a few atoms across.", "1 nm 约有几个原子那么大。") },
    ],
    reason: t(
      "$1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$; nanomaterials have structures of **1–100 nm**.",
      "$1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$，纳米材料的结构尺度为 **1～100 nm**。",
    ),
  },
  {
    q: t("Which of these uses a nanomaterial?", "下列哪项应用了纳米材料？"),
    a: t("Self-cleaning glass and stain-resistant fabric", "自清洁玻璃和防污面料"),
    wrong: [
      { text: t("A copper electric wire", "铜导线"), why: t("Ordinary copper is not nanostructured.", "普通铜导线不是纳米材料。") },
      { text: t("A steel spring", "钢弹簧"), why: t("Ordinary steel is not nanostructured.", "普通钢不是纳米材料。") },
    ],
    reason: t("Nanostructured surfaces repel **water and dirt**.", "纳米结构的表面能**排斥水和污渍**。"),
  },
  {
    q: t("Chips in phones and computers are mainly made of which material?", "手机和电脑中的芯片主要是用什么材料制成的？"),
    a: t("Semiconductors such as silicon", "硅等半导体材料"),
    wrong: [
      { text: t("Superconductors", "超导材料"), why: t("Chips work at room temperature.", "芯片在常温下工作。") },
      { text: t("Copper", "铜"), why: t("Copper is only used to connect them.", "铜只用于连线。") },
    ],
    reason: t("Integrated circuits are built on **silicon**, a semiconductor.", "集成电路做在**硅**片上，硅是半导体。"),
  },
  {
    q: t(
      "Which property of a semiconductor makes it useful in a light sensor or thermistor?",
      "光敏电阻、热敏电阻利用了半导体的什么性质？",
    ),
    a: t("Its resistance changes strongly with light or temperature", "电阻随光照或温度显著变化"),
    wrong: [
      { text: t("It has zero resistance", "电阻为零"), why: t("That is a superconductor.", "那是超导体。") },
      { text: t("It is magnetic", "有磁性"), why: t("Magnetism plays no part.", "与磁性无关。") },
    ],
    reason: t(
      "A semiconductor's conduction is **sensitive** to light and heat, so it can sense them.",
      "半导体的导电性能对光和热**很敏感**，可以用来感知它们。",
    ),
  },
  {
    q: t("What stops superconductors being used everywhere today?", "目前超导材料为什么还没有广泛应用？"),
    a: t("Most need very low temperatures, which are costly to keep", "大多需要极低的温度，维持低温成本高"),
    wrong: [
      { text: t("They do not conduct", "它们不导电"), why: t("They conduct perfectly.", "它们导电性极好。") },
      { text: t("They waste a lot of energy as heat", "发热浪费能量"), why: t("They produce no heat.", "它们不发热。") },
    ],
    reason: t(
      "The **cooling** is the obstacle; room-temperature superconductors are still being sought.",
      "难点在于**低温**；常温超导材料仍在研究中。",
    ),
  },
  {
    q: t("Superconducting magnets are used in which of these?", "超导磁体用于下列哪项？"),
    a: t("Magnetic levitation trains and hospital MRI scanners", "磁悬浮列车和医院的核磁共振成像仪"),
    wrong: [
      { text: t("Electric heaters", "电暖器"), why: t("Heaters need resistance.", "电暖器需要电阻发热。") },
      { text: t("Fuses", "保险丝"), why: t("A fuse must heat and melt.", "保险丝要发热熔断。") },
    ],
    reason: t(
      "With no resistance, huge currents make **strong magnetic fields** without heating.",
      "电阻为零，大电流产生**强磁场**而不发热。",
    ),
  },
];

const newMaterialsKP = bankKP(
  "semiconductors-superconductors-and-nanomaterials",
  t("Semiconductors, superconductors and nanomaterials", "半导体、超导体和纳米材料"),
  t(
    `- **Semiconductors** (silicon, germanium) conduct between conductors and insulators, and their conduction is easily changed by light, heat or impurities. Diodes conduct **one way**; LEDs, chips, light and heat sensors are semiconductor devices.
- **Superconductors** have **zero resistance** below a critical temperature: no heat in power lines and strong magnets for maglev and MRI, but useless for anything that must heat up.
- **Nanomaterials** have structures of $1$–$100\\ \\mathrm{nm}$, with new properties such as self-cleaning surfaces.

> **Watch out.** A superconductor is not “a very good semiconductor”: one has zero resistance at low temperature, the other conducts in between and is easily controlled.`,
    `- **半导体**（硅、锗）的导电性能介于导体和绝缘体之间，容易受光照、温度和杂质的影响。二极管具有**单向导电性**；LED、芯片、光敏和热敏电阻都是半导体器件。
- **超导体**在临界温度以下**电阻为零**：用于输电不发热，用作强磁体可用于磁悬浮列车和核磁共振，但不能用来做需要发热的器件。
- **纳米材料**的结构尺度为 $1$～$100\\ \\mathrm{nm}$，具有自清洁等新性能。

> **注意。** 超导体不是“导电很好的半导体”：一个在低温下电阻为零，一个导电性能介于导体和绝缘体之间且易于控制。`,
  ),
  newMaterialsBank,
  t(
    "Ask whether the use needs zero resistance, controllable conduction or tiny structures.",
    "想一想这项用途需要的是零电阻、可控的导电性能还是极小的结构。",
  ),
);

type Conductor = "conductor" | "semiconductor" | "insulator" | "superconductor";
const conductorCategories: Record<Conductor, Category> = {
  conductor: { name: t("Conductor", "导体"), not: t("It does not conduct easily in the ordinary way.", "它不是在普通条件下容易导电的。") },
  semiconductor: {
    name: t("Semiconductor", "半导体"),
    not: t("Its conduction is not between conductors and insulators.", "它的导电性能不介于导体和绝缘体之间。"),
  },
  insulator: { name: t("Insulator", "绝缘体"), not: t("It conducts too well to be an insulator.", "它的导电性能不差，不是绝缘体。") },
  superconductor: { name: t("Superconductor", "超导体"), not: t("Its resistance is not zero here.", "这里它的电阻不为零。") },
};
const cc = (en: string, zh: string, k: Conductor, ren: string, rzh: string): Case<Conductor> => ({ q: t(en, zh), k, reason: t(ren, rzh) });
const conductorCases: readonly Case<Conductor>[] = [
  cc(
    "Copper at room temperature",
    "常温下的铜",
    "conductor",
    "Metals conduct easily but still have some resistance.",
    "金属容易导电，但仍有电阻。",
  ),
  cc("Pure silicon in a chip", "芯片中的纯硅", "semiconductor", "Silicon is the most common semiconductor.", "硅是最常用的半导体。"),
  cc("Dry rubber", "干燥的橡胶", "insulator", "Rubber hardly conducts.", "橡胶几乎不导电。"),
  cc(
    "Mercury cooled below −269 °C",
    "冷却到 −269 °C 以下的水银",
    "superconductor",
    "Below its critical temperature its resistance vanishes.",
    "低于临界温度时它的电阻消失。",
  ),
  cc("Germanium", "锗", "semiconductor", "Germanium conducts between metals and insulators.", "锗的导电性能介于导体和绝缘体之间。"),
  cc("Glass at room temperature", "常温下的玻璃", "insulator", "Glass does not conduct at room temperature.", "常温下玻璃不导电。"),
  cc("Salt water", "盐水", "conductor", "Its ions carry current.", "盐水中的离子能导电。"),
  cc(
    "A niobium–titanium wire in liquid helium in an MRI magnet",
    "核磁共振磁体中浸在液氦里的铌钛合金导线",
    "superconductor",
    "Kept below its critical temperature, it has zero resistance.",
    "保持在临界温度以下，电阻为零。",
  ),
  cc("The material of an LED", "发光二极管的材料", "semiconductor", "LEDs are semiconductor devices.", "LED 是半导体器件。"),
  cc("Plastic", "塑料", "insulator", "Plastic does not conduct.", "塑料不导电。"),
  cc("Graphite in a pencil", "铅笔芯中的石墨", "conductor", "Graphite conducts electricity.", "石墨能导电。"),
  cc(
    "Aluminium at room temperature",
    "常温下的铝",
    "conductor",
    "A metal at room temperature conducts with some resistance.",
    "常温下的金属能导电，有电阻。",
  ),
];

const conductorKP = sortKP(
  "conductors-semiconductors-insulators-and-superconductors",
  t("Conductors, semiconductors, insulators and superconductors", "导体、半导体、绝缘体和超导体"),
  t(
    `Materials are grouped by how they conduct:
- **conductors**: metals, graphite, salt water — easily, with some resistance;
- **insulators**: rubber, plastic, glass, dry air — hardly at all;
- **semiconductors**: silicon, germanium — in between, and easily controlled;
- **superconductors**: certain materials **cooled below a critical temperature** — with zero resistance.

> **Watch out.** Whether a material is a superconductor depends on its temperature: mercury at room temperature is an ordinary conductor.`,
    `材料按导电性能分为：
- **导体**：金属、石墨、盐水——容易导电，有电阻；
- **绝缘体**：橡胶、塑料、玻璃、干燥空气——几乎不导电；
- **半导体**：硅、锗——介于二者之间，易于控制；
- **超导体**：某些材料**冷却到临界温度以下**——电阻为零。

> **注意。** 是否超导取决于温度：常温下的水银只是普通导体。`,
  ),
  conductorCategories,
  conductorCases,
  t("Ask how easily it conducts, and at what temperature.", "看它导电的难易程度，以及处于什么温度。"),
);

/** propertiesOfMaterialsMiddle is the topic of the properties of materials and of new materials. */
export const propertiesOfMaterialsMiddle: TopicDef = {
  id: "properties-of-materials-middle",
  title: t("Properties of Materials and New Materials", "物质的属性与新材料"),
  summary: t(
    "Tell which property of a material a use relies on, and describe semiconductors, superconductors and nanomaterials and their uses.",
    "判断一种用途利用了材料的哪种属性，了解半导体、超导体和纳米材料及其应用。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-middle"],
  encompasses: [],
  intro: t(
    `Why is a wire copper, its coating plastic, a pot iron and its handle wood? Each material is chosen for a property: hardness, elasticity, conducting electricity or heat, magnetism or letting light through.

New materials add new properties: semiconductors whose conduction can be switched, superconductors with no resistance at all, and nanomaterials built a few atoms at a time.`,
    `为什么导线用铜、外皮用塑料，锅用铁而锅柄用木头？每种材料都是按某种属性选用的：硬度、弹性、导电性、导热性、磁性或透光性。

新材料带来新的属性：导电性能可以控制的半导体、完全没有电阻的超导体，以及由几个原子大小的结构组成的纳米材料。`,
  ),
  knowledgePoints: [propertiesKP, newMaterialsKP, conductorKP],
};

// From atoms to the universe

const atomBank: readonly Situation[] = [
  {
    q: t("Who discovered the electron, showing that atoms can be divided?", "谁发现了电子，说明原子是可分的？"),
    a: t("Thomson", "汤姆孙"),
    wrong: [
      { text: t("Rutherford", "卢瑟福"), why: t("Rutherford found the nucleus.", "卢瑟福发现了原子核。") },
      { text: t("Newton", "牛顿"), why: t("Newton worked on motion and light.", "牛顿研究运动和光。") },
    ],
    reason: t("In 1897 **Thomson** found the electron, much lighter than any atom.", "1897 年**汤姆孙**发现了电子，它比任何原子都轻得多。"),
  },
  {
    q: t("What model of the atom did Rutherford propose?", "卢瑟福提出了怎样的原子模型？"),
    a: t("A tiny central nucleus with electrons moving around it", "原子中心有很小的原子核，电子绕核运动"),
    wrong: [
      {
        text: t("A solid ball that cannot be divided", "不可再分的实心球"),
        why: t("The electron had already shown atoms can be divided.", "电子的发现已经说明原子可分。"),
      },
      {
        text: t("Electrons spread evenly through a positive ball", "电子均匀嵌在带正电的球里"),
        why: t("That was Thomson's model, which Rutherford replaced.", "那是汤姆孙的模型，被卢瑟福取代。"),
      },
    ],
    reason: t(
      "This is the **nuclear model**: like planets round the Sun, electrons move round the nucleus.",
      "这就是**核式结构模型**：像行星绕太阳，电子绕原子核运动。",
    ),
  },
  {
    q: t("What is the nucleus made of?", "原子核由什么组成？"),
    a: t("Protons and neutrons", "质子和中子"),
    wrong: [
      { text: t("Protons and electrons", "质子和电子"), why: t("Electrons move outside the nucleus.", "电子在原子核外运动。") },
      { text: t("Electrons only", "只有电子"), why: t("The nucleus carries positive charge.", "原子核带正电。") },
    ],
    reason: t(
      "The nucleus holds **protons** (positive) and **neutrons** (no charge).",
      "原子核由**质子**（带正电）和**中子**（不带电）组成。",
    ),
  },
  {
    q: t("Why is a whole atom normally uncharged?", "为什么整个原子通常不显电性？"),
    a: t("The nucleus's positive charge equals the electrons' negative charge", "原子核所带正电荷与核外电子所带负电荷数量相等"),
    wrong: [
      {
        text: t("It has no charged particles", "原子里没有带电的粒子"),
        why: t("Protons and electrons are charged.", "质子和电子都带电。"),
      },
      { text: t("The neutrons cancel the charge", "中子抵消了电荷"), why: t("Neutrons are uncharged.", "中子不带电。") },
    ],
    reason: t("The positive and negative charges are **equal**, so they cancel.", "正、负电荷**等量**，对外不显电性。"),
  },
  {
    q: t("When a rubbed glass rod becomes positive, what has happened?", "玻璃棒摩擦后带正电，发生了什么？"),
    a: t("It lost electrons", "它失去了电子"),
    wrong: [
      { text: t("It gained protons", "它得到了质子"), why: t("Protons stay in the nuclei.", "质子在原子核里，不会转移。") },
      { text: t("It made new positive charge", "产生了新的正电荷"), why: t("Rubbing only moves charge.", "摩擦只是转移电荷。") },
    ],
    reason: t(
      "Only **electrons** move in rubbing; losing them leaves the glass positive.",
      "摩擦时转移的是**电子**，失去电子的玻璃棒带正电。",
    ),
  },
  {
    q: t("Where is nearly all of an atom's mass?", "原子的质量几乎全部集中在哪里？"),
    a: t("In the nucleus", "原子核"),
    wrong: [
      { text: t("In the electrons", "电子"), why: t("Electrons are very light.", "电子质量很小。") },
      {
        text: t("Spread evenly through the atom", "均匀分布在整个原子中"),
        why: t("The nucleus is tiny but heavy.", "原子核很小，却集中了几乎全部质量。"),
      },
    ],
    reason: t("Protons and neutrons are each about **1800 times** an electron's mass.", "质子和中子的质量都约为电子的 **1800 倍**。"),
  },
  {
    q: t("Compared with the whole atom, how big is the nucleus?", "与整个原子相比，原子核有多大？"),
    a: t("Very small: the atom is mostly empty space", "很小，原子内部大部分是空的"),
    wrong: [
      {
        text: t("About half the atom", "约占原子的一半"),
        why: t("It is about a hundred-thousandth across.", "原子核直径只有原子的十万分之一左右。"),
      },
      { text: t("It fills the atom", "充满整个原子"), why: t("Electrons move far outside it.", "电子在离核很远处运动。") },
    ],
    reason: t(
      "The nucleus is about $10^{-15}\\ \\mathrm{m}$ across, the atom about $10^{-10}\\ \\mathrm{m}$.",
      "原子核直径约 $10^{-15}\\ \\mathrm{m}$，原子直径约 $10^{-10}\\ \\mathrm{m}$。",
    ),
  },
  {
    q: t("Are protons and neutrons the smallest particles?", "质子和中子是最小的粒子吗？"),
    a: t("No, they are made of smaller particles called quarks", "不是，它们由更小的夸克组成"),
    wrong: [
      { text: t("Yes, nothing is smaller", "是，没有更小的了"), why: t("Quarks are smaller.", "夸克更小。") },
      { text: t("They are made of electrons", "它们由电子组成"), why: t("Electrons are not inside them.", "它们里面没有电子。") },
    ],
    reason: t("Each proton or neutron is made of three **quarks**.", "每个质子或中子由三个**夸克**组成。"),
  },
  {
    q: t("What does the scattering of alpha particles by thin gold foil show?", "α 粒子穿过金箔的散射实验说明了什么？"),
    a: t("The positive charge and mass are packed in a tiny nucleus", "原子的正电荷和质量集中在很小的原子核上"),
    wrong: [
      {
        text: t("Gold atoms are solid throughout", "金原子是实心的"),
        why: t("Most particles passed straight through.", "大多数粒子直接穿过了。"),
      },
      { text: t("Electrons are positive", "电子带正电"), why: t("Electrons are negative.", "电子带负电。") },
    ],
    reason: t(
      "Most passed straight through, but **a few bounced back**: they hit something small, heavy and positive.",
      "大多数粒子直接穿过，**少数被反弹**：它们撞上了很小、很重、带正电的核。",
    ),
  },
  {
    q: t("Which of these is arranged from small to large?", "下列哪组按从小到大排列？"),
    a: t("Electron, atom, molecule", "电子、原子、分子"),
    wrong: [
      { text: t("Atom, electron, molecule", "原子、电子、分子"), why: t("An electron is part of an atom.", "电子是原子的一部分。") },
      { text: t("Molecule, atom, nucleus", "分子、原子、原子核"), why: t("That runs large to small.", "那是从大到小。") },
    ],
    reason: t("Molecules are made of **atoms**, atoms of a nucleus and **electrons**.", "分子由**原子**组成，原子由原子核和**电子**组成。"),
  },
  {
    q: t("Which particle carries negative charge?", "哪种粒子带负电？"),
    a: t("The electron", "电子"),
    wrong: [
      { text: t("The proton", "质子"), why: t("It is positive.", "质子带正电。") },
      { text: t("The neutron", "中子"), why: t("It is neutral.", "中子不带电。") },
    ],
    reason: t("**Electrons** are negative, protons positive, neutrons uncharged.", "**电子**带负电，质子带正电，中子不带电。"),
  },
  {
    q: t("Why is the nuclear model of the atom compared to the solar system?", "为什么把原子的核式结构比作太阳系？"),
    a: t("A heavy centre with light bodies moving around it", "中心有一个很重的核，轻的粒子绕它运动"),
    wrong: [
      {
        text: t("Atoms are as big as the solar system", "原子和太阳系一样大"),
        why: t("It is a likeness of shape, not size.", "只是结构相似，不是大小相同。"),
      },
      {
        text: t("Electrons give off light like the Sun", "电子像太阳一样发光"),
        why: t("The likeness is in the arrangement.", "相似在于结构。"),
      },
    ],
    reason: t(
      "Nucleus ↔ Sun, electrons ↔ planets: a **model** that makes the structure easy to picture.",
      "原子核↔太阳，电子↔行星：一个便于想象结构的**模型**。",
    ),
  },
];

const atomKP = bankKP(
  "the-nuclear-model-of-the-atom-middle",
  t("The nuclear model of the atom", "原子的核式结构"),
  t(
    `- Matter is made of molecules, molecules of **atoms**.
- **Thomson** discovered the **electron** (negative): atoms can be divided.
- **Rutherford**, from alpha particles scattered by gold foil, proposed the **nuclear model**: a tiny positive **nucleus** holding nearly all the mass, with electrons moving around it, like planets round the Sun.
- The nucleus is made of **protons** (positive) and **neutrons** (uncharged), and these of **quarks**.
- An atom is neutral: the nucleus's positive charge equals the electrons' negative charge. Rubbing moves **electrons** only.

> **Watch out.** The electrons are outside the nucleus; it holds protons and neutrons only.`,
    `- 物质由分子组成，分子由**原子**组成。
- **汤姆孙**发现了带负电的**电子**：原子是可分的。
- **卢瑟福**根据 α 粒子穿过金箔的散射实验提出**核式结构模型**：原子中心有很小的带正电的**原子核**，集中了几乎全部质量，电子绕核运动，就像行星绕太阳。
- 原子核由**质子**（带正电）和**中子**（不带电）组成，它们又由**夸克**组成。
- 原子呈电中性：原子核所带正电荷与核外电子的负电荷等量。摩擦起电转移的只是**电子**。

> **注意。** 电子在原子核外，原子核里只有质子和中子。`,
  ),
  atomBank,
  t("Picture the tiny heavy nucleus and the electrons around it.", "想象中心很小、很重的原子核和绕它运动的电子。"),
);

type Scale = "subatomic" | "molecular" | "solar" | "beyond";
const scaleCategories: Record<Scale, Category> = {
  subatomic: { name: t("Smaller than an atom", "比原子小"), not: t("It is not a part of an atom.", "它不是原子的组成部分。") },
  molecular: { name: t("Atoms and molecules", "原子和分子"), not: t("It is not a single atom or molecule.", "它不是单个原子或分子。") },
  solar: { name: t("Within the solar system", "太阳系内"), not: t("It is not a body of our solar system.", "它不是太阳系中的天体。") },
  beyond: { name: t("Beyond the solar system", "太阳系以外"), not: t("It is not outside our solar system.", "它不在太阳系以外。") },
};
const sc = (en: string, zh: string, k: Scale, ren: string, rzh: string): Case<Scale> => ({ q: t(en, zh), k, reason: t(ren, rzh) });
const scaleCases: readonly Case<Scale>[] = [
  sc("A quark", "夸克", "subatomic", "Quarks make up protons and neutrons.", "夸克组成质子和中子。"),
  sc("An electron", "电子", "subatomic", "Electrons move around the nucleus inside the atom.", "电子在原子内绕核运动。"),
  sc("A gold nucleus", "金原子核", "subatomic", "The nucleus is a tiny part of the atom.", "原子核是原子中很小的一部分。"),
  sc("A water molecule", "水分子", "molecular", "Two hydrogen atoms and one oxygen atom.", "由两个氢原子和一个氧原子组成。"),
  sc(
    "A hydrogen atom",
    "氢原子",
    "molecular",
    "The smallest atom, about $10^{-10}\\ \\mathrm{m}$ across.",
    "最小的原子，直径约 $10^{-10}\\ \\mathrm{m}$。",
  ),
  sc("An oxygen molecule", "氧分子", "molecular", "Two oxygen atoms.", "由两个氧原子组成。"),
  sc("The Moon", "月球", "solar", "Earth's satellite.", "地球的卫星。"),
  sc("Jupiter", "木星", "solar", "A planet orbiting the Sun.", "绕太阳运行的行星。"),
  sc("The Sun", "太阳", "solar", "The star at the centre of the solar system.", "太阳系中心的恒星。"),
  sc("The Andromeda galaxy", "仙女座星系", "beyond", "A galaxy far beyond the Milky Way.", "银河系以外的星系。"),
  sc(
    "Proxima Centauri, the nearest star to the Sun",
    "离太阳最近的恒星比邻星",
    "beyond",
    "Even the nearest star is about 4.2 light-years away.",
    "最近的恒星也有约 4.2 光年远。",
  ),
  sc(
    "The centre of the Milky Way",
    "银河系的中心",
    "beyond",
    "The solar system is one of many star systems in the Milky Way, far from its centre.",
    "太阳系只是银河系中众多恒星系统之一，离银心很远。",
  ),
];

const scaleKP = sortKP(
  "from-the-microscopic-to-the-cosmic",
  t("From the microscopic to the cosmic", "从微观到宇观"),
  t(
    `From small to large:
- **inside the atom**: quarks, electrons, protons and neutrons, nuclei ($\\sim 10^{-15}\\ \\mathrm{m}$);
- **atoms and molecules** ($\\sim 10^{-10}\\ \\mathrm{m}$);
- everyday objects;
- the **solar system**: the Sun, its planets and their moons;
- **beyond**: other stars, the Milky Way (a galaxy of hundreds of billions of stars) and other galaxies, measured in **light-years**.

> **Watch out.** The Sun is a star but belongs **to** the solar system; every other star is beyond it, even the nearest.`,
    `从小到大：
- **原子内部**：夸克、电子、质子和中子、原子核（约 $10^{-15}\\ \\mathrm{m}$）；
- **原子和分子**（约 $10^{-10}\\ \\mathrm{m}$）；
- 日常物体；
- **太阳系**：太阳、行星及其卫星；
- **太阳系以外**：其他恒星、银河系（有数千亿颗恒星的星系）和其他星系，用**光年**度量。

> **注意。** 太阳是恒星，但它**属于**太阳系；其他恒星都在太阳系以外，哪怕是最近的那颗。`,
  ),
  scaleCategories,
  scaleCases,
  t("Place it on the ladder from quarks to galaxies.", "把它放到从夸克到星系的尺度阶梯上。"),
);

const ratioCases: readonly {
  readonly a: string;
  readonly b: string;
  readonly A: readonly [string, string];
  readonly B: readonly [string, string];
}[] = [
  {
    a: "1e-10",
    b: "1e-15",
    A: ["an atom, about $10^{-10}\\ \\mathrm{m}$ across", "原子，直径约 $10^{-10}\\ \\mathrm{m}$"],
    B: ["its nucleus, about $10^{-15}\\ \\mathrm{m}$ across", "原子核，直径约 $10^{-15}\\ \\mathrm{m}$"],
  },
  {
    a: "6e-5",
    b: "2e-8",
    A: ["a hair $60\\ \\mu\\mathrm{m}$ thick", "直径 $60\\ \\mu\\mathrm{m}$ 的头发"],
    B: ["a nanoparticle $20\\ \\mathrm{nm}$ across", "直径 $20\\ \\mathrm{nm}$ 的纳米颗粒"],
  },
  {
    a: "1.4e9",
    b: "1.28e7",
    A: ["the Sun, about $1.4 \\times 10^{9}\\ \\mathrm{m}$ across", "太阳，直径约 $1.4 \\times 10^{9}\\ \\mathrm{m}$"],
    B: ["the Earth, about $1.28 \\times 10^{7}\\ \\mathrm{m}$ across", "地球，直径约 $1.28 \\times 10^{7}\\ \\mathrm{m}$"],
  },
  {
    a: "1.5e11",
    b: "3.75e8",
    A: ["the Earth–Sun distance, about $1.5 \\times 10^{11}\\ \\mathrm{m}$", "日地距离，约 $1.5 \\times 10^{11}\\ \\mathrm{m}$"],
    B: ["the Earth–Moon distance, about $3.75 \\times 10^{8}\\ \\mathrm{m}$", "地月距离，约 $3.75 \\times 10^{8}\\ \\mathrm{m}$"],
  },
  {
    a: "8e-6",
    b: "1e-7",
    A: ["a red blood cell $8\\ \\mu\\mathrm{m}$ across", "直径 $8\\ \\mu\\mathrm{m}$ 的红细胞"],
    B: ["a virus $100\\ \\mathrm{nm}$ across", "直径 $100\\ \\mathrm{nm}$ 的病毒"],
  },
  {
    a: "1e5",
    b: "4",
    A: ["the Milky Way, about $10^{5}$ light-years across", "银河系，直径约 $10^{5}$ 光年"],
    B: ["the distance to the nearest star, about 4 light-years", "到最近恒星的距离，约 4 光年"],
  },
  {
    a: "2.5e6",
    b: "1e5",
    A: ["the distance to the Andromeda galaxy, about $2.5 \\times 10^{6}$ light-years", "到仙女座星系的距离，约 $2.5 \\times 10^{6}$ 光年"],
    B: ["the Milky Way's diameter, about $10^{5}$ light-years", "银河系的直径，约 $10^{5}$ 光年"],
  },
  {
    a: "1.5e-10",
    b: "6e-15",
    A: ["a carbon atom, about $1.5 \\times 10^{-10}\\ \\mathrm{m}$ across", "碳原子，直径约 $1.5 \\times 10^{-10}\\ \\mathrm{m}$"],
    B: ["a carbon nucleus, about $6 \\times 10^{-15}\\ \\mathrm{m}$ across", "碳原子核，直径约 $6 \\times 10^{-15}\\ \\mathrm{m}$"],
  },
  {
    a: "4.5e12",
    b: "1.5e11",
    A: [
      "Neptune's distance from the Sun, about $4.5 \\times 10^{12}\\ \\mathrm{m}$",
      "海王星到太阳的距离，约 $4.5 \\times 10^{12}\\ \\mathrm{m}$",
    ],
    B: [
      "the Earth's distance from the Sun, about $1.5 \\times 10^{11}\\ \\mathrm{m}$",
      "地球到太阳的距离，约 $1.5 \\times 10^{11}\\ \\mathrm{m}$",
    ],
  },
  {
    a: "100",
    b: "1e-10",
    A: ["a football pitch $100\\ \\mathrm{m}$ long", "长 $100\\ \\mathrm{m}$ 的足球场"],
    B: ["an atom $10^{-10}\\ \\mathrm{m}$ across", "直径 $10^{-10}\\ \\mathrm{m}$ 的原子"],
  },
  {
    a: "6e-5",
    b: "5e-9",
    A: ["a hair $60\\ \\mu\\mathrm{m}$ thick", "直径 $60\\ \\mu\\mathrm{m}$ 的头发"],
    B: ["a transistor on a chip $5\\ \\mathrm{nm}$ wide", "芯片上宽 $5\\ \\mathrm{nm}$ 的晶体管"],
  },
  {
    a: "1.28e7",
    b: "1.6",
    A: ["the Earth, $1.28 \\times 10^{7}\\ \\mathrm{m}$ across", "直径 $1.28 \\times 10^{7}\\ \\mathrm{m}$ 的地球"],
    B: ["a person $1.6\\ \\mathrm{m}$ tall", "身高 $1.6\\ \\mathrm{m}$ 的人"],
  },
];

const scaleRatioKP: KnowledgePointDef = {
  id: "comparing-sizes-in-powers-of-ten",
  title: t("Comparing sizes in powers of ten", "用 10 的幂比较大小"),
  explanation: t(
    `Sizes from nuclei to galaxies span more than forty powers of ten, so they are written in **scientific notation**. To compare two, put them in the **same unit** and divide:
$$\\frac{6 \\times 10^{-5}\\ \\mathrm{m}}{2 \\times 10^{-8}\\ \\mathrm{m}} = 3 \\times 10^{3}.$$
Divide the leading numbers and **subtract** the powers. Recall $1\\ \\mu\\mathrm{m} = 10^{-6}\\ \\mathrm{m}$ and $1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$.

> **Watch out.** Before dividing, turn μm and nm into metres; $60\\ \\mu\\mathrm{m}$ over $20\\ \\mathrm{nm}$ is not $3$.`,
    `从原子核到星系，尺度跨越四十多个数量级，所以用**科学记数法**表示。比较两个尺度时，先化成**同一单位**，再相除：
$$\\frac{6 \\times 10^{-5}\\ \\mathrm{m}}{2 \\times 10^{-8}\\ \\mathrm{m}} = 3 \\times 10^{3}$$
前面的数相除，10 的指数**相减**。注意 $1\\ \\mu\\mathrm{m} = 10^{-6}\\ \\mathrm{m}$，$1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$。

> **注意。** 相除前要把 μm、nm 化成米；$60\\ \\mu\\mathrm{m}$ 除以 $20\\ \\mathrm{nm}$ 不等于 $3$。`,
  ),
  generate(rng) {
    const c = rng.cycle(ratioCases);
    const ans = n(c.a).div(n(c.b));
    return quantityProblem({
      prompt: t(`How many times as large as ${c.B[0]} is ${c.A[0]}?`, `${c.A[1]}，是${c.B[1]}的多少倍？`),
      answer: ans,
      unit: "",
      mistakes: [
        { value: n(c.b).div(n(c.a)), why: t("That is the ratio the other way round.", "比反了。") },
        { value: ans.mul(n(10)), why: t("Recount the powers of ten: subtract the exponents.", "重新数一数 10 的幂：指数相减。") },
        { value: ans.div(n(1000)), why: t("Turn both into the same unit before dividing.", "相除前先化成同一单位。") },
      ],
      solution: withCheck(
        t(
          `In the same unit, $\\dfrac{${show(n(c.a))}}{${show(n(c.b))}} = ${show(ans)}$.`,
          `化成同一单位后，$\\dfrac{${show(n(c.a))}}{${show(n(c.b))}} = ${show(ans)}$。`,
        ),
        t(`$${show(ans)} \\times ${show(n(c.b))} = ${show(n(c.a))}$. ✓`, `$${show(ans)} \\times ${show(n(c.b))} = ${show(n(c.a))}$。✓`),
      ),
    });
  },
};

/** atomsAndTheUniverseMiddle is the topic of the structure of the atom and the scales from particles to galaxies. */
export const atomsAndTheUniverseMiddle: TopicDef = {
  id: "atoms-and-the-universe-middle",
  title: t("From Atoms to the Universe", "从原子到宇宙"),
  summary: t(
    "Describe the nuclear model of the atom, place particles and celestial bodies on the scale from quarks to galaxies, and compare sizes in powers of ten.",
    "描述原子的核式结构，把粒子和天体放到从夸克到星系的尺度上，用 10 的幂比较大小。",
  ),
  strand: "modern",
  prerequisites: ["electric-charge-middle"],
  encompasses: [],
  intro: t(
    `Rubbing a rod moves electrons, but what is an electron, and where does it live? A century of experiments built the answer: a tiny heavy nucleus with electrons around it, and inside the nucleus protons, neutrons and quarks.

Looking outward instead, the Earth circles one star among hundreds of billions in the Milky Way, itself one galaxy among many. Powers of ten keep both ends of the ladder on one page.`,
    `摩擦起电转移的是电子，可电子是什么，它在哪里？一个世纪的实验给出了答案：中心是很小、很重的原子核，电子绕核运动；原子核里有质子、中子，再往里是夸克。

向外看，地球绕着银河系数千亿颗恒星中的一颗运行，银河系又只是众多星系之一。用 10 的幂，就能把这条阶梯的两端写在同一页上。`,
  ),
  knowledgePoints: [atomKP, scaleKP, scaleRatioKP],
};

// Dimensional analysis

/** dim writes a dimension such as M L T^-2 as LaTeX. */
const dim = (m: number, l: number, tt: number, extra = ""): string => {
  const part = (s: string, p: number) => (p === 0 ? "" : p === 1 ? `\\mathsf{${s}}` : `\\mathsf{${s}}^{${p}}`);
  return `$[${[part("M", m), part("L", l), part("T", tt), extra].filter((x) => x !== "").join("\\,")}]$`;
};
const dims = (m: number, l: number, tt: number): Text => t(dim(m, l, tt), dim(m, l, tt));

const dimensionBank: readonly Situation[] = [
  {
    q: t("What are the dimensions of force?", "力的量纲是什么？"),
    a: dims(1, 1, -2),
    wrong: [
      {
        text: dims(1, 1, -1),
        why: t("That is momentum: $F = ma$ has one more $\\mathsf{T}^{-1}$.", "那是动量：$F = ma$ 还要多一个 $\\mathsf{T}^{-1}$。"),
      },
      { text: dims(1, 2, -2), why: t("That is energy.", "那是能量。") },
    ],
    reason: t(
      "$F = ma$: $\\mathsf{M} \\cdot \\mathsf{L}\\mathsf{T}^{-2}$.",
      "$F = ma$：$\\mathsf{M} \\cdot \\mathsf{L}\\mathsf{T}^{-2}$。",
    ),
  },
  {
    q: t("What are the dimensions of energy?", "能量的量纲是什么？"),
    a: dims(1, 2, -2),
    wrong: [
      { text: dims(1, 1, -2), why: t("That is force; work is force × distance.", "那是力；功等于力乘距离。") },
      { text: dims(1, 2, -3), why: t("That is power.", "那是功率。") },
    ],
    reason: t(
      "$W = Fd$ or $E_k = \\tfrac12 mv^2$: $\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}$.",
      "$W = Fd$ 或 $E_k = \\tfrac12 mv^2$：$\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}$。",
    ),
  },
  {
    q: t("What are the dimensions of power?", "功率的量纲是什么？"),
    a: dims(1, 2, -3),
    wrong: [
      { text: dims(1, 2, -2), why: t("That is energy; power is energy per time.", "那是能量；功率是单位时间的能量。") },
      { text: dims(1, 1, -3), why: t("Energy has $\\mathsf{L}^2$.", "能量含 $\\mathsf{L}^2$。") },
    ],
    reason: t("$P = E/t$: $\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-3}$.", "$P = E/t$：$\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-3}$。"),
  },
  {
    q: t("What are the dimensions of pressure?", "压强的量纲是什么？"),
    a: dims(1, -1, -2),
    wrong: [
      { text: dims(1, 1, -2), why: t("That is force; divide by an area.", "那是力，还要除以面积。") },
      { text: dims(1, -3, 0), why: t("That is density.", "那是密度。") },
    ],
    reason: t(
      "$p = F/A$: $\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2} / \\mathsf{L}^2$.",
      "$p = F/A$：$\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2} / \\mathsf{L}^2$。",
    ),
  },
  {
    q: t("What are the dimensions of momentum?", "动量的量纲是什么？"),
    a: dims(1, 1, -1),
    wrong: [
      { text: dims(1, 1, -2), why: t("That is force.", "那是力。") },
      { text: dims(1, 2, -1), why: t("That is angular momentum.", "那是角动量。") },
    ],
    reason: t("$p = mv$: $\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-1}$.", "$p = mv$：$\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-1}$。"),
  },
  {
    q: t(
      "What are the dimensions of the gravitational constant $G$ in $F = Gm_1m_2/r^2$?",
      "$F = Gm_1m_2/r^2$ 中引力常量 $G$ 的量纲是什么？",
    ),
    a: dims(-1, 3, -2),
    wrong: [
      { text: dims(1, 1, -2), why: t("That is force itself.", "那是力本身。") },
      {
        text: dims(-2, 3, -2),
        why: t(
          "$m_1m_2$ is $\\mathsf{M}^2$, and force has one $\\mathsf{M}$: one power is left.",
          "$m_1m_2$ 为 $\\mathsf{M}^2$，力含一个 $\\mathsf{M}$，只剩一次方。",
        ),
      },
    ],
    reason: t(
      "$G = Fr^2/(m_1m_2)$: $\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}\\,\\mathsf{L}^2/\\mathsf{M}^2$.",
      "$G = Fr^2/(m_1m_2)$：$\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}\\,\\mathsf{L}^2/\\mathsf{M}^2$。",
    ),
  },
  {
    q: t("What are the dimensions of a spring constant $k$?", "弹簧劲度系数 $k$ 的量纲是什么？"),
    a: dims(1, 0, -2),
    wrong: [
      { text: dims(1, 1, -2), why: t("That is force; divide by a length.", "那是力，还要除以长度。") },
      { text: dims(1, 2, -2), why: t("That is energy.", "那是能量。") },
    ],
    reason: t(
      "$k = F/x$: $\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}/\\mathsf{L}$.",
      "$k = F/x$：$\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}/\\mathsf{L}$。",
    ),
  },
  {
    q: t("What are the dimensions of density?", "密度的量纲是什么？"),
    a: dims(1, -3, 0),
    wrong: [
      { text: dims(1, -1, -2), why: t("That is pressure.", "那是压强。") },
      { text: dims(1, 3, 0), why: t("Volume divides, not multiplies.", "体积在分母上。") },
    ],
    reason: t("$\\rho = m/V$: $\\mathsf{M}\\mathsf{L}^{-3}$.", "$\\rho = m/V$：$\\mathsf{M}\\mathsf{L}^{-3}$。"),
  },
  {
    q: t("What are the dimensions of acceleration?", "加速度的量纲是什么？"),
    a: dims(0, 1, -2),
    wrong: [
      { text: dims(0, 1, -1), why: t("That is speed.", "那是速度。") },
      { text: dims(1, 1, -2), why: t("That is force.", "那是力。") },
    ],
    reason: t("$a = \\Delta v/\\Delta t$: $\\mathsf{L}\\mathsf{T}^{-2}$.", "$a = \\Delta v/\\Delta t$：$\\mathsf{L}\\mathsf{T}^{-2}$。"),
  },
  {
    q: t("What are the dimensions of impulse?", "冲量的量纲是什么？"),
    a: dims(1, 1, -1),
    wrong: [
      { text: dims(1, 1, -2), why: t("Impulse is force × time.", "冲量是力乘时间。") },
      { text: dims(1, 1, -3), why: t("Multiply by time, do not divide.", "要乘以时间，不是除以。") },
    ],
    reason: t(
      "$F\\Delta t$: $\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}\\cdot\\mathsf{T}$, the same as momentum.",
      "$F\\Delta t$：$\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}\\cdot\\mathsf{T}$，与动量相同。",
    ),
  },
  {
    q: t("What are the dimensions of torque?", "力矩的量纲是什么？"),
    a: dims(1, 2, -2),
    wrong: [
      { text: dims(1, 1, -2), why: t("Torque is force × arm.", "力矩是力乘力臂。") },
      { text: dims(1, 2, -1), why: t("That is angular momentum.", "那是角动量。") },
    ],
    reason: t(
      "$\\tau = rF$: $\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}$, the same as energy, though they are different quantities.",
      "$\\tau = rF$：$\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}$，与能量相同，但两者是不同的物理量。",
    ),
  },
  {
    q: t("What are the dimensions of frequency?", "频率的量纲是什么？"),
    a: dims(0, 0, -1),
    wrong: [
      { text: dims(0, 0, 1), why: t("That is a time; frequency is per time.", "那是时间；频率是单位时间的次数。") },
      { text: dims(0, 1, -1), why: t("That is speed.", "那是速度。") },
    ],
    reason: t("$f = 1/T$: $\\mathsf{T}^{-1}$.", "$f = 1/T$：$\\mathsf{T}^{-1}$。"),
  },
];

const dimensionsKP = bankKP(
  "dimensions-of-mechanical-quantities",
  t("Dimensions of mechanical quantities", "力学量的量纲"),
  t(
    `Every mechanical quantity is built from **mass** $\\mathsf{M}$, **length** $\\mathsf{L}$ and **time** $\\mathsf{T}$. Its **dimensions** follow from a defining equation:
- speed $[\\mathsf{L}\\mathsf{T}^{-1}]$, acceleration $[\\mathsf{L}\\mathsf{T}^{-2}]$;
- force $F = ma$: $[\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}]$; energy $W = Fd$: $[\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}]$; power $[\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-3}]$;
- pressure $F/A$: $[\\mathsf{M}\\mathsf{L}^{-1}\\mathsf{T}^{-2}]$.

Numbers such as $\\tfrac12$, $2\\pi$ and angles have **no** dimensions.

> **Watch out.** Torque and energy share the dimensions $[\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}]$; equal dimensions do not make two quantities the same.`,
    `每个力学量都由**质量** $\\mathsf{M}$、**长度** $\\mathsf{L}$ 和**时间** $\\mathsf{T}$ 组成，它的**量纲**由定义式得出：
- 速度 $[\\mathsf{L}\\mathsf{T}^{-1}]$，加速度 $[\\mathsf{L}\\mathsf{T}^{-2}]$；
- 力 $F = ma$：$[\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-2}]$；能量 $W = Fd$：$[\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}]$；功率 $[\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-3}]$；
- 压强 $F/A$：$[\\mathsf{M}\\mathsf{L}^{-1}\\mathsf{T}^{-2}]$。

$\\tfrac12$、$2\\pi$ 等纯数和角度**没有**量纲。

> **注意。** 力矩和能量的量纲都是 $[\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}]$；量纲相同并不说明是同一个物理量。`,
  ),
  dimensionBank,
  t("Write a defining equation and replace each quantity by its dimensions.", "写出定义式，把每个量换成它的量纲。"),
);

type Consistency = "consistent" | "inconsistent";
const consistencyCategories: Record<Consistency, Category> = {
  consistent: {
    name: t("Dimensionally consistent", "量纲一致"),
    not: t("Compare the dimensions of each term: they differ.", "比较各项的量纲：它们不同。"),
  },
  inconsistent: { name: t("Dimensionally wrong", "量纲不一致"), not: t("Every term has the same dimensions.", "各项量纲都相同。") },
};
const cons = (eq: string, k: Consistency, ren: string, rzh: string): Case<Consistency> => ({
  q: t(
    `Is the equation $${eq}$ dimensionally consistent? ($x$ a distance, $v$ a speed, $a$ an acceleration, $t$ a time, $m$ a mass, $g$ the acceleration of gravity, $h$ and $L$ lengths)`,
    `方程 $${eq}$ 的量纲是否一致？（$x$ 为距离，$v$ 为速度，$a$ 为加速度，$t$ 为时间，$m$ 为质量，$g$ 为重力加速度，$h$、$L$ 为长度）`,
  ),
  k,
  reason: t(ren, rzh),
});
const consistencyCases: readonly Case<Consistency>[] = [
  cons(
    "x = v_0 t + \\tfrac12 a t^2",
    "consistent",
    "Each term is a length: $\\mathsf{L}\\mathsf{T}^{-1}\\mathsf{T}$ and $\\mathsf{L}\\mathsf{T}^{-2}\\mathsf{T}^2$.",
    "每一项都是长度：$\\mathsf{L}\\mathsf{T}^{-1}\\mathsf{T}$ 和 $\\mathsf{L}\\mathsf{T}^{-2}\\mathsf{T}^2$。",
  ),
  cons(
    "x = v t^2",
    "inconsistent",
    "$vt^2$ is $\\mathsf{L}\\mathsf{T}$, not $\\mathsf{L}$.",
    "$vt^2$ 的量纲是 $\\mathsf{L}\\mathsf{T}$，不是 $\\mathsf{L}$。",
  ),
  cons(
    "v^2 = v_0^2 + 2 a x",
    "consistent",
    "Each term is $\\mathsf{L}^2\\mathsf{T}^{-2}$.",
    "每一项都是 $\\mathsf{L}^2\\mathsf{T}^{-2}$。",
  ),
  cons(
    "v = \\sqrt{2 g h}",
    "consistent",
    "$\\sqrt{\\mathsf{L}\\mathsf{T}^{-2}\\,\\mathsf{L}} = \\mathsf{L}\\mathsf{T}^{-1}$.",
    "$\\sqrt{\\mathsf{L}\\mathsf{T}^{-2}\\,\\mathsf{L}} = \\mathsf{L}\\mathsf{T}^{-1}$。",
  ),
  cons(
    "v = 2 g h",
    "inconsistent",
    "$gh$ is $\\mathsf{L}^2\\mathsf{T}^{-2}$, a speed squared.",
    "$gh$ 的量纲是 $\\mathsf{L}^2\\mathsf{T}^{-2}$，是速度的平方。",
  ),
  cons(
    "t = 2\\pi\\sqrt{L/g}",
    "consistent",
    "$\\sqrt{\\mathsf{L}/(\\mathsf{L}\\mathsf{T}^{-2})} = \\mathsf{T}$; $2\\pi$ has no dimensions.",
    "$\\sqrt{\\mathsf{L}/(\\mathsf{L}\\mathsf{T}^{-2})} = \\mathsf{T}$；$2\\pi$ 无量纲。",
  ),
  cons(
    "t = 2\\pi\\sqrt{g/L}",
    "inconsistent",
    "$\\sqrt{g/L}$ is $\\mathsf{T}^{-1}$, a frequency.",
    "$\\sqrt{g/L}$ 的量纲是 $\\mathsf{T}^{-1}$，是频率。",
  ),
  cons(
    "\\tfrac12 m v^2 = m g h",
    "consistent",
    "Both sides are energies, $\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}$.",
    "两边都是能量，$\\mathsf{M}\\mathsf{L}^2\\mathsf{T}^{-2}$。",
  ),
  cons(
    "m v = m g t^2",
    "inconsistent",
    "$mgt^2$ is $\\mathsf{M}\\mathsf{L}$, not a momentum.",
    "$mgt^2$ 的量纲是 $\\mathsf{M}\\mathsf{L}$，不是动量。",
  ),
  cons(
    "m v = m g t",
    "consistent",
    "Both are $\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-1}$: impulse equals momentum.",
    "两边都是 $\\mathsf{M}\\mathsf{L}\\mathsf{T}^{-1}$：冲量等于动量。",
  ),
  cons(
    "x = \\dfrac{v^2}{2a}",
    "consistent",
    "$\\mathsf{L}^2\\mathsf{T}^{-2}/(\\mathsf{L}\\mathsf{T}^{-2}) = \\mathsf{L}$.",
    "$\\mathsf{L}^2\\mathsf{T}^{-2}/(\\mathsf{L}\\mathsf{T}^{-2}) = \\mathsf{L}$。",
  ),
  cons(
    "x = \\dfrac{v}{2a^2}",
    "inconsistent",
    "$\\mathsf{L}\\mathsf{T}^{-1}/(\\mathsf{L}^2\\mathsf{T}^{-4}) = \\mathsf{L}^{-1}\\mathsf{T}^{3}$.",
    "$\\mathsf{L}\\mathsf{T}^{-1}/(\\mathsf{L}^2\\mathsf{T}^{-4}) = \\mathsf{L}^{-1}\\mathsf{T}^{3}$。",
  ),
];

const consistencyKP = sortKP(
  "checking-an-equation-by-its-dimensions",
  t("Checking an equation by its dimensions", "用量纲检验方程"),
  t(
    `Only quantities with the **same dimensions** can be added, subtracted or set equal. So in a correct equation every term has the same dimensions.

Check $v^2 = v_0^2 + 2ax$: $[\\mathsf{L}^2\\mathsf{T}^{-2}]$, $[\\mathsf{L}^2\\mathsf{T}^{-2}]$, $[\\mathsf{L}\\mathsf{T}^{-2}][\\mathsf{L}] = [\\mathsf{L}^2\\mathsf{T}^{-2}]$: consistent.

> **Watch out.** Consistent dimensions do not prove an equation right: a missing $\\tfrac12$ or $2\\pi$ passes the check. A failed check, though, proves it wrong.`,
    `只有**量纲相同**的量才能相加、相减或相等，所以正确的方程中各项量纲都相同。

检验 $v^2 = v_0^2 + 2ax$：$[\\mathsf{L}^2\\mathsf{T}^{-2}]$、$[\\mathsf{L}^2\\mathsf{T}^{-2}]$、$[\\mathsf{L}\\mathsf{T}^{-2}][\\mathsf{L}] = [\\mathsf{L}^2\\mathsf{T}^{-2}]$：一致。

> **注意。** 量纲一致不能证明方程正确：少了 $\\tfrac12$ 或 $2\\pi$ 也能通过检验。但量纲不一致，方程一定错。`,
  ),
  consistencyCategories,
  consistencyCases,
  t("Work out the dimensions of each side, term by term.", "逐项算出两边的量纲。"),
);

const scalingCases: readonly {
  readonly what: readonly [string, string];
  readonly deps: readonly [string, string];
  readonly change: readonly [string, string];
  readonly k: number;
  readonly p: number;
}[] = [
  {
    what: ["the period $T$ of a simple pendulum", "单摆的周期 $T$"],
    deps: ["its length $L$ and $g$", "摆长 $L$ 和 $g$"],
    change: ["$L$ is made 4 times as long", "摆长变为原来的 4 倍"],
    k: 4,
    p: 0.5,
  },
  {
    what: ["the period $T$ of a simple pendulum", "单摆的周期 $T$"],
    deps: ["its length $L$ and $g$", "摆长 $L$ 和 $g$"],
    change: ["it is taken where $g$ is 4 times as large", "移到 $g$ 为原来 4 倍的地方"],
    k: 4,
    p: -0.5,
  },
  {
    what: ["the time $t$ for a stone to fall from rest", "石块由静止下落的时间 $t$"],
    deps: ["the height $h$ and $g$", "高度 $h$ 和 $g$"],
    change: ["$h$ is made 25 times as great", "高度变为原来的 25 倍"],
    k: 25,
    p: 0.5,
  },
  {
    what: ["the speed $v$ of a stone after falling from rest", "石块由静止下落后的速度 $v$"],
    deps: ["the height $h$ and $g$", "高度 $h$ 和 $g$"],
    change: ["$h$ is made 9 times as great", "高度变为原来的 9 倍"],
    k: 9,
    p: 0.5,
  },
  {
    what: ["the speed $v$ of waves on a string", "弦上波速 $v$"],
    deps: ["the tension $F$ and the mass per length $\\mu$", "张力 $F$ 和线密度 $\\mu$"],
    change: ["$F$ is made 9 times as great", "张力变为原来的 9 倍"],
    k: 9,
    p: 0.5,
  },
  {
    what: ["the speed $v$ of waves on a string", "弦上波速 $v$"],
    deps: ["the tension $F$ and the mass per length $\\mu$", "张力 $F$ 和线密度 $\\mu$"],
    change: ["a string with 4 times the $\\mu$ is used", "换用线密度为原来 4 倍的弦"],
    k: 4,
    p: -0.5,
  },
  {
    what: ["the speed $v$ of deep-water waves", "深水波的速度 $v$"],
    deps: ["the wavelength $\\lambda$ and $g$", "波长 $\\lambda$ 和 $g$"],
    change: ["$\\lambda$ is made 16 times as long", "波长变为原来的 16 倍"],
    k: 16,
    p: 0.5,
  },
  {
    what: ["the period $T$ of a mass on a spring", "弹簧振子的周期 $T$"],
    deps: ["the mass $m$ and the spring constant $k$", "质量 $m$ 和劲度系数 $k$"],
    change: ["$m$ is made 4 times as great", "质量变为原来的 4 倍"],
    k: 4,
    p: 0.5,
  },
  {
    what: ["the period $T$ of a mass on a spring", "弹簧振子的周期 $T$"],
    deps: ["the mass $m$ and the spring constant $k$", "质量 $m$ 和劲度系数 $k$"],
    change: ["a spring 16 times as stiff is used", "换用劲度系数为原来 16 倍的弹簧"],
    k: 16,
    p: -0.5,
  },
  {
    what: ["the range $R$ of a ball thrown at a fixed angle", "以固定角度抛出的小球的射程 $R$"],
    deps: ["its launch speed $v$ and $g$", "抛出速度 $v$ 和 $g$"],
    change: ["$v$ is tripled", "速度变为原来的 3 倍"],
    k: 3,
    p: 2,
  },
  {
    what: ["the distance $d$ a car needs to stop with a fixed braking deceleration", "汽车以固定减速度刹车的距离 $d$"],
    deps: ["its speed $v$ and the deceleration $a$", "速度 $v$ 和减速度 $a$"],
    change: ["$v$ is doubled", "速度变为原来的 2 倍"],
    k: 2,
    p: 2,
  },
  {
    what: ["the period $T$ of a circular orbit", "圆轨道的周期 $T$"],
    deps: [
      "its radius $r$ and the product $GM$ (dimensions $[\\mathsf{L}^3\\mathsf{T}^{-2}]$)",
      "半径 $r$ 和乘积 $GM$（量纲为 $[\\mathsf{L}^3\\mathsf{T}^{-2}]$）",
    ],
    change: ["$r$ is made 4 times as large", "半径变为原来的 4 倍"],
    k: 4,
    p: 1.5,
  },
];

/** powQ raises k to a whole or half-whole power p exactly. */
const powQ = (k: number, p: number): Q => {
  const r = Math.round(Math.sqrt(k));
  const [base, e] = r * r === k ? [Q.of(r), Math.round(2 * p)] : [Q.of(k), Math.round(p)];
  return e >= 0 ? base.pow(e) : Q.of(1).div(base.pow(-e));
};
const powLatex: Record<string, string> = { "0.5": "\\tfrac12", "-0.5": "-\\tfrac12", "1.5": "\\tfrac32", "2": "2" };
const invLatex: Record<string, string> = { "0.5": "2", "-0.5": "-2", "1.5": "\\tfrac23", "2": "\\tfrac12" };

const scalingKP: KnowledgePointDef = {
  id: "scaling-from-dimensional-analysis",
  title: t("Scaling from dimensional analysis", "用量纲分析求比例关系"),
  explanation: t(
    `If a quantity depends on a few others only, its dimensions often fix the formula up to a number. For a pendulum, $T = C L^{a} g^{b}$:
$$[\\mathsf{T}] = [\\mathsf{L}]^{a}[\\mathsf{L}\\mathsf{T}^{-2}]^{b} \\Rightarrow a + b = 0,\\ -2b = 1,$$
so $b = -\\tfrac12$, $a = \\tfrac12$ and $T = C\\sqrt{L/g}$. The number $C$ stays unknown, but **ratios** do not need it: making $L$ four times as long doubles $T$.

> **Watch out.** The power can be negative or a fraction: making $g$ four times as large **halves** the period.`,
    `如果一个量只与另外几个量有关，量纲往往能定出公式，只差一个常数。对单摆，设 $T = C L^{a} g^{b}$：
$$[\\mathsf{T}] = [\\mathsf{L}]^{a}[\\mathsf{L}\\mathsf{T}^{-2}]^{b} \\Rightarrow a + b = 0,\\ -2b = 1$$
得 $b = -\\tfrac12$、$a = \\tfrac12$，$T = C\\sqrt{L/g}$。常数 $C$ 求不出，但求**比值**不需要它：摆长变为 4 倍，周期变为 2 倍。

> **注意。** 指数可以是负数或分数：$g$ 变为 4 倍，周期变为原来的**一半**。`,
  ),
  generate(rng) {
    const c = rng.cycle(scalingCases);
    const ans = powQ(c.k, c.p);
    const pl = powLatex[String(c.p)] ?? String(c.p);
    const il = invLatex[String(c.p)] ?? String(c.p);
    return quantityProblem({
      prompt: t(
        `Suppose ${c.what[0]} depends only on ${c.deps[0]}. Using dimensional analysis, if ${c.change[0]}, by what factor does it change?`,
        `设${c.what[1]}只与${c.deps[1]}有关。用量纲分析判断：若${c.change[1]}，它变为原来的多少倍？`,
      ),
      answer: ans,
      unit: "",
      mistakes: [
        {
          value: n(c.k),
          why: t("The quantity is not simply proportional: find the power from the dimensions.", "不是简单的正比：要由量纲求出指数。"),
        },
        { value: powQ(c.k, -c.p), why: t("The power has the wrong sign.", "指数的符号弄反了。") },
        { value: powQ(c.k, 2 * c.p), why: t("Check the power again: it is half of that.", "再检查指数：应是它的一半。") },
      ],
      solution: withCheck(
        t(
          `Matching the dimensions gives the quantity proportional to the changed one to the power $${pl}$, so it changes by $${c.k}^{${pl}} = ${show(ans)}$.`,
          `比较量纲可知，它与所改变的量的 $${pl}$ 次方成正比，所以变为原来的 $${c.k}^{${pl}} = ${show(ans)}$ 倍。`,
        ),
        t(`$(${show(ans)})^{${il}} = ${c.k}$, the factor applied. ✓`, `$(${show(ans)})^{${il}} = ${c.k}$，正是所改变的倍数。✓`),
      ),
    });
  },
};

/** dimensionalAnalysis is the topic of dimensions, checking equations by them and finding scalings from them. */
export const dimensionalAnalysis: TopicDef = {
  id: "dimensional-analysis",
  title: t("Dimensional Analysis", "量纲分析"),
  summary: t(
    "Find the dimensions of mechanical quantities, check equations by their dimensions, and find how a quantity scales from the dimensions of what it depends on.",
    "求力学量的量纲，用量纲检验方程，由所依赖的量的量纲求出比例关系。",
  ),
  strand: "methods",
  prerequisites: ["newtons-second-law"],
  encompasses: [],
  intro: t(
    `Every physical quantity is made of mass, length and time, in fixed powers. Keeping track of those powers is a quick, powerful check: an equation that adds a length to a speed is wrong before any number is put in.

Turned around, dimensions can even suggest formulas. If a pendulum's period depends only on its length and on $g$, there is only one way to combine them into a time.`,
    `每个物理量都由质量、长度和时间按一定的幂次组成。追踪这些幂次是一种快速而有力的检验：一个把长度和速度相加的方程，不用代入数字就知道是错的。

反过来，量纲甚至能提示公式。如果单摆的周期只与摆长和 $g$ 有关，那么把它们组合成时间的方法只有一种。`,
  ),
  knowledgePoints: [dimensionsKP, consistencyKP, scalingKP],
};

// Collisions in two dimensions

const stickCases: readonly {
  readonly m1: number;
  readonly v1: number;
  readonly m2: number;
  readonly v2: number;
  readonly ask: "speed" | "angle";
}[] = [
  { m1: 3, v1: 4, m2: 2, v2: 4.5, ask: "speed" },
  { m1: 1500, v1: 20, m2: 2500, v2: 16, ask: "angle" },
  { m1: 2, v1: 6, m2: 4, v2: 2, ask: "speed" },
  { m1: 1200, v1: 15, m2: 1800, v2: 10, ask: "angle" },
  { m1: 5, v1: 3, m2: 4, v2: 5, ask: "speed" },
  { m1: 80, v1: 6, m2: 100, v2: 3.6, ask: "angle" },
  { m1: 1000, v1: 24, m2: 1500, v2: 12, ask: "speed" },
  { m1: 0.5, v1: 12, m2: 1, v2: 2.5, ask: "angle" },
  { m1: 60, v1: 5, m2: 90, v2: 8, ask: "speed" },
  { m1: 2000, v1: 10, m2: 1000, v2: 30, ask: "angle" },
  { m1: 4, v1: 9, m2: 6, v2: 8, ask: "speed" },
  { m1: 70, v1: 8, m2: 50, v2: 6, ask: "angle" },
];

/** crossingFigure draws two bodies moving east and north toward the point where they meet. */
const crossingFigure = (a: string, b: string): Figure =>
  fig(
    svg(
      320,
      240,
      [
        `<circle cx="60" cy="170" r="16"/>`,
        label(60, 174, "1"),
        arrowTo(80, 170, 150, 170),
        label(115, 160, a),
        `<circle cx="220" cy="215" r="18" transform="translate(0,-5)"/>`,
        label(220, 214, "2"),
        arrowTo(220, 190, 220, 120),
        label(232, 158, b, "start"),
        `<circle cx="220" cy="170" r="3" fill="currentColor" stroke="none"/>`,
        seg(150, 170, 216, 170, ' stroke-dasharray="4 3" stroke-width="1"'),
        label(290, 40, "N"),
        arrowTo(290, 75, 290, 48, "muted"),
      ].join(""),
    ),
    `Body 1 moves east at ${a} and body 2 moves north at ${b}; their paths cross at a point where they collide.`,
    `物体 1 以 ${a} 向东运动，物体 2 以 ${b} 向北运动，二者在路径交点相碰。`,
  );

const stickKP: KnowledgePointDef = {
  id: "bodies-that-stick-after-a-glancing-collision",
  title: t("Bodies that stick after a collision at right angles", "垂直相碰后粘在一起的物体"),
  explanation: t(
    `Momentum is a vector, conserved in **each direction** separately. If body 1 moves east and body 2 north and they stick together,
$$p_x = m_1 v_1,\\quad p_y = m_2 v_2,\\quad v = \\frac{\\sqrt{p_x^2 + p_y^2}}{m_1 + m_2},\\quad \\tan\\theta = \\frac{p_y}{p_x},$$
with $\\theta$ measured from east toward north.

> **Watch out.** Add the momenta as vectors; adding $m_1v_1 + m_2v_2$ as numbers would treat the two motions as if they were along one line.`,
    `动量是矢量，在**每个方向上**分别守恒。物体 1 向东、物体 2 向北，相碰后粘在一起，则
$$p_x = m_1 v_1,\\quad p_y = m_2 v_2,\\quad v = \\frac{\\sqrt{p_x^2 + p_y^2}}{m_1 + m_2},\\quad \\tan\\theta = \\frac{p_y}{p_x}$$
$\\theta$ 从正东向北量起。

> **注意。** 动量要按矢量相加；把 $m_1v_1 + m_2v_2$ 直接相加，等于把两个运动当成在同一直线上。`,
  ),
  generate(rng) {
    const c = rng.cycle(stickCases);
    const px = n(c.m1).mul(n(c.v1));
    const py = n(c.m2).mul(n(c.v2));
    const M = n(c.m1).add(n(c.m2));
    const p = Math.hypot(px.toNumber(), py.toNumber());
    const prompt = t(
      `A body of mass $${c.m1}\\ \\mathrm{kg}$ moving east at $${c.v1}\\ \\mathrm{m/s}$ collides with a body of mass $${c.m2}\\ \\mathrm{kg}$ moving north at $${c.v2}\\ \\mathrm{m/s}$, and they stick together. ${c.ask === "speed" ? "How fast do they move just after the collision?" : "At what angle north of east do they move just after the collision?"}`,
      `质量 $${c.m1}\\ \\mathrm{kg}$、以 $${c.v1}\\ \\mathrm{m/s}$ 向东运动的物体，与质量 $${c.m2}\\ \\mathrm{kg}$、以 $${c.v2}\\ \\mathrm{m/s}$ 向北运动的物体相碰后粘在一起。${c.ask === "speed" ? "碰后瞬间它们的速度多大？" : "碰后瞬间它们沿东偏北多少度运动？"}`,
    );
    const figure = crossingFigure(`${c.v1} m/s`, `${c.v2} m/s`);
    if (c.ask === "speed") {
      const v = decimal(p / M.toNumber());
      return {
        ...quantityProblem({
          prompt,
          answer: v,
          unit: "m/s",
          mistakes: [
            {
              value: px.add(py).div(M),
              why: t("The momenta are at right angles: add them as vectors.", "两个动量互相垂直，要按矢量相加。"),
            },
            { value: decimal(Math.hypot(c.v1, c.v2)), why: t("Velocities are not conserved; momenta are.", "守恒的是动量，不是速度。") },
            { value: decimal(p), why: t("That is the total momentum; divide by the total mass.", "那是总动量，还要除以总质量。") },
          ],
          solution: withCheck(
            t(
              `$p_x = ${c.m1} \\times ${c.v1} = ${show(px)}$, $p_y = ${c.m2} \\times ${c.v2} = ${show(py)}$ (kg·m/s), so $p = \\sqrt{${show(px)}^2 + ${show(py)}^2} = ${show(decimal(p))}$ and $v = p/${show(M)} = ${qty(v, "m/s")}$.`,
              `$p_x = ${c.m1} \\times ${c.v1} = ${show(px)}$，$p_y = ${c.m2} \\times ${c.v2} = ${show(py)}$（kg·m/s），所以 $p = \\sqrt{${show(px)}^2 + ${show(py)}^2} = ${show(decimal(p))}$，$v = p/${show(M)} = ${qty(v, "m/s")}$。`,
            ),
            t(
              `The speed is less than the faster body's: kinetic energy is lost when bodies stick. ✓`,
              `碰后速度小于较快物体的速度：粘在一起时动能有损失。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    const deg = (Math.atan2(py.toNumber(), px.toNumber()) * 180) / Math.PI;
    const ans = decimal(deg);
    return {
      ...quantityProblem({
        prompt,
        answer: ans,
        unit: "°",
        mistakes: [
          { value: decimal(90 - deg), why: t("That angle is measured from north, not east.", "那是从正北量起的角。") },
          {
            value: decimal((Math.atan2(c.v2, c.v1) * 180) / Math.PI),
            why: t("Use momenta, not velocities: the masses differ.", "要用动量而不是速度：两物体质量不同。"),
          },
        ],
        solution: withCheck(
          t(
            `$\\tan\\theta = \\dfrac{p_y}{p_x} = \\dfrac{${c.m2} \\times ${c.v2}}{${c.m1} \\times ${c.v1}} = \\dfrac{${show(py)}}{${show(px)}}$, so $\\theta = ${qty(ans, "°")}$ north of east.`,
            `$\\tan\\theta = \\dfrac{p_y}{p_x} = \\dfrac{${c.m2} \\times ${c.v2}}{${c.m1} \\times ${c.v1}} = \\dfrac{${show(py)}}{${show(px)}}$，所以 $\\theta = ${qty(ans, "°")}$（东偏北）。`,
          ),
          t(
            `$p_y ${py.cmp(px) > 0 ? ">" : py.cmp(px) < 0 ? "<" : "="} p_x$, and the angle is ${py.cmp(px) > 0 ? "more" : py.cmp(px) < 0 ? "less" : "neither more nor less"} than $45^{\\circ}$. ✓`,
            `$p_y ${py.cmp(px) > 0 ? ">" : py.cmp(px) < 0 ? "<" : "="} p_x$，角度${py.cmp(px) > 0 ? "大于" : py.cmp(px) < 0 ? "小于" : "等于"} $45^{\\circ}$。✓`,
          ),
        ),
      }),
      figure,
    };
  },
};

const componentCases: readonly {
  readonly m1: number;
  readonly m2: number;
  readonly v0: number;
  readonly v1: number;
  readonly th: 30 | 60 | 90;
}[] = [
  { m1: 2, m2: 3, v0: 6, v1: 4, th: 90 },
  { m1: 1, m2: 2, v0: 10, v1: 4, th: 60 },
  { m1: 3, m2: 1, v0: 4, v1: 2, th: 60 },
  { m1: 0.2, m2: 0.4, v0: 5, v1: 3, th: 90 },
  { m1: 4, m2: 2, v0: 3, v1: 2, th: 60 },
  { m1: 1, m2: 1.5, v0: 8, v1: 6, th: 90 },
  { m1: 2, m2: 4, v0: 9, v1: 6, th: 60 },
  { m1: 0.5, m2: 0.25, v0: 4, v1: 2, th: 60 },
  { m1: 5, m2: 2, v0: 2, v1: 1.2, th: 90 },
  { m1: 3, m2: 3, v0: 10, v1: 5, th: 60 },
  { m1: 1, m2: 4, v0: 12, v1: 5, th: 90 },
  { m1: 6, m2: 3, v0: 5, v1: 3, th: 60 },
];

/** glancingFigure draws the moving ball before and the two balls after a glancing collision. */
const glancingFigure = (th: number): Figure => {
  const r = (th * Math.PI) / 180;
  const ox = 170;
  const oy = 130;
  return fig(
    svg(
      340,
      220,
      [
        `<circle cx="40" cy="${oy}" r="12"/>`,
        label(40, oy + 4, "1"),
        arrowTo(56, oy, 120, oy),
        label(88, oy - 10, "v₀"),
        `<circle cx="${ox}" cy="${oy}" r="12" stroke-dasharray="3 2"/>`,
        seg(ox, oy, 320, oy, ' stroke-dasharray="4 3" stroke-width="1"'),
        arrowTo(ox, oy, ox + 90 * Math.cos(r), oy - 90 * Math.sin(r)),
        label(ox + 100 * Math.cos(r), oy - 100 * Math.sin(r) - 4, "1"),
        `<path d="M${ox + 30} ${oy} A30 30 0 0 0 ${r2(ox + 30 * Math.cos(r))} ${r2(oy - 30 * Math.sin(r))}"/>`,
        label(ox + 42 * Math.cos(r / 2), oy - 42 * Math.sin(r / 2) + 4, `${th}°`, "start"),
        arrowTo(ox, oy, ox + 80, oy + 55),
        label(ox + 92, oy + 66, "2"),
      ].join(""),
    ),
    `Ball 1 moves at v₀ toward ball 2 at rest. After the collision ball 1 moves off at ${th}° to its first direction, on one side, and ball 2 moves off on the other side.`,
    `球 1 以 v₀ 向静止的球 2 运动。碰后球 1 沿与原方向成 ${th}° 的方向向一侧运动，球 2 向另一侧运动。`,
  );
};

const componentKP: KnowledgePointDef = {
  id: "momentum-components-in-a-glancing-collision",
  title: t("Momentum components in a glancing collision", "斜碰中的动量分量"),
  explanation: t(
    `Ball 1 moving along $x$ strikes ball 2 at rest and glances off at angle $\\theta$. Along each axis,
$$m_1 v_0 = m_1 v_1\\cos\\theta + m_2 v_{2x},\\qquad 0 = m_1 v_1\\sin\\theta - m_2 v_{2y}.$$
Solve for $v_{2x}$ and $v_{2y}$, then $v_2 = \\sqrt{v_{2x}^2 + v_{2y}^2}$. This needs no assumption about whether the collision is elastic.

> **Watch out.** Before the collision there is **no** momentum along $y$, so after it the $y$-components of the two balls must cancel.`,
    `球 1 沿 $x$ 方向运动，与静止的球 2 斜碰后沿与原方向成 $\\theta$ 的方向运动。在每个方向上，
$$m_1 v_0 = m_1 v_1\\cos\\theta + m_2 v_{2x},\\qquad 0 = m_1 v_1\\sin\\theta - m_2 v_{2y}$$
解出 $v_{2x}$、$v_{2y}$，再求 $v_2 = \\sqrt{v_{2x}^2 + v_{2y}^2}$。这里不需要假设碰撞是否弹性。

> **注意。** 碰前沿 $y$ 方向的动量为**零**，所以碰后两球沿 $y$ 方向的分动量必须相互抵消。`,
  ),
  generate(rng) {
    const c = rng.cycle(componentCases);
    const r = (c.th * Math.PI) / 180;
    const vx = (c.m1 * c.v0 - c.m1 * c.v1 * Math.cos(r)) / c.m2;
    const vy = (c.m1 * c.v1 * Math.sin(r)) / c.m2;
    const ans = decimal(Math.hypot(vx, vy));
    return {
      ...quantityProblem({
        prompt: t(
          `A ball of mass $${c.m1}\\ \\mathrm{kg}$ moving at $${c.v0}\\ \\mathrm{m/s}$ strikes a ball of mass $${c.m2}\\ \\mathrm{kg}$ at rest on a smooth table. Afterwards the first ball moves at $${c.v1}\\ \\mathrm{m/s}$ at $${c.th}^{\\circ}$ to its original direction. How fast does the second ball move?`,
          `质量 $${c.m1}\\ \\mathrm{kg}$、速度 $${c.v0}\\ \\mathrm{m/s}$ 的小球，在光滑桌面上与质量 $${c.m2}\\ \\mathrm{kg}$ 的静止小球相碰。碰后第一个小球以 $${c.v1}\\ \\mathrm{m/s}$ 沿与原方向成 $${c.th}^{\\circ}$ 的方向运动。第二个小球的速度多大？`,
        ),
        answer: ans,
        unit: "m/s",
        mistakes: [
          {
            value: decimal((c.m1 * (c.v0 - c.v1)) / c.m2),
            why: t("The first ball's velocity changed direction: subtract it as a vector.", "第一个小球的速度方向变了，要按矢量相减。"),
          },
          {
            value: decimal(Math.abs(vx)),
            why: t("That is only the x-component; add the y-component too.", "那只是 x 分量，还要加上 y 分量。"),
          },
          {
            value: decimal((c.m1 / c.m2) * Math.sqrt(Math.abs(c.v0 * c.v0 - c.v1 * c.v1))),
            why: t(
              "Only an elastic collision of equal masses gives a right angle; use components.",
              "只有等质量的弹性碰撞才成直角；应使用分量。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Along $x$: $v_{2x} = \\dfrac{${c.m1}(${c.v0} - ${c.v1}\\cos ${c.th}^{\\circ})}{${c.m2}} = ${show(decimal(vx))}\\ \\mathrm{m/s}$. Along $y$: $v_{2y} = \\dfrac{${c.m1} \\times ${c.v1}\\sin ${c.th}^{\\circ}}{${c.m2}} = ${show(decimal(vy))}\\ \\mathrm{m/s}$. So $v_2 = ${qty(ans, "m/s")}$.`,
            `沿 $x$：$v_{2x} = \\dfrac{${c.m1}(${c.v0} - ${c.v1}\\cos ${c.th}^{\\circ})}{${c.m2}} = ${show(decimal(vx))}\\ \\mathrm{m/s}$。沿 $y$：$v_{2y} = \\dfrac{${c.m1} \\times ${c.v1}\\sin ${c.th}^{\\circ}}{${c.m2}} = ${show(decimal(vy))}\\ \\mathrm{m/s}$。所以 $v_2 = ${qty(ans, "m/s")}$。`,
          ),
          t(
            `The $y$-momenta: $${c.m1} \\times ${c.v1}\\sin ${c.th}^{\\circ}$ and $${c.m2} \\times ${show(decimal(vy))}$ are equal and opposite. ✓`,
            `沿 $y$ 的动量：$${c.m1} \\times ${c.v1}\\sin ${c.th}^{\\circ}$ 与 $${c.m2} \\times ${show(decimal(vy))}$ 大小相等、方向相反。✓`,
          ),
        ),
      }),
      figure: glancingFigure(c.th),
    };
  },
};

const equalCases: readonly { readonly v0: number; readonly v1: number }[] = [
  { v0: 5, v1: 3 },
  { v0: 13, v1: 5 },
  { v0: 10, v1: 6 },
  { v0: 17, v1: 8 },
  { v0: 2.5, v1: 1.5 },
  { v0: 25, v1: 7 },
  { v0: 15, v1: 12 },
  { v0: 0.5, v1: 0.3 },
  { v0: 26, v1: 10 },
  { v0: 6.5, v1: 2.5 },
  { v0: 20, v1: 16 },
  { v0: 34, v1: 30 },
];

const equalKP: KnowledgePointDef = {
  id: "elastic-glancing-collision-of-equal-masses",
  title: t("Elastic glancing collision of equal masses", "等质量小球的弹性斜碰"),
  explanation: t(
    `When a ball strikes an **equal** ball at rest and the collision is **elastic**, momentum and kinetic energy give
$$\\vec v_0 = \\vec v_1 + \\vec v_2,\\qquad v_0^2 = v_1^2 + v_2^2,$$
so the three velocities form a right triangle: the two balls move off **at right angles**, and $v_2 = \\sqrt{v_0^2 - v_1^2}$. This is seen in billiards.

> **Watch out.** The right angle needs both equal masses and an elastic collision; otherwise use components.`,
    `一个小球与**等质量**的静止小球发生**弹性**碰撞时，由动量守恒和动能守恒，
$$\\vec v_0 = \\vec v_1 + \\vec v_2,\\qquad v_0^2 = v_1^2 + v_2^2$$
三个速度组成直角三角形：两球碰后沿**互相垂直**的方向运动，$v_2 = \\sqrt{v_0^2 - v_1^2}$。台球中常能看到这一现象。

> **注意。** 成直角需要质量相等且碰撞是弹性的；否则要用分量计算。`,
  ),
  generate(rng) {
    const c = rng.cycle(equalCases);
    const v0 = n(c.v0);
    const v1 = n(c.v1);
    const ans = decimal(Math.sqrt(c.v0 * c.v0 - c.v1 * c.v1));
    return quantityProblem({
      prompt: t(
        `A billiard ball moving at $${c.v0}\\ \\mathrm{m/s}$ strikes an identical ball at rest, elastically and off-centre. Afterwards the first ball moves at $${c.v1}\\ \\mathrm{m/s}$. How fast does the second ball move?`,
        `以 $${c.v0}\\ \\mathrm{m/s}$ 运动的台球与一个相同的静止台球发生弹性斜碰。碰后第一个球的速度为 $${c.v1}\\ \\mathrm{m/s}$。第二个球的速度多大？`,
      ),
      answer: ans,
      unit: "m/s",
      mistakes: [
        {
          value: v0.sub(v1),
          why: t(
            "The balls move at right angles: subtract the squares, not the speeds.",
            "两球沿互相垂直的方向运动：应是平方相减，不是速度相减。",
          ),
        },
        {
          value: decimal(Math.sqrt(c.v0 * c.v0 + c.v1 * c.v1)),
          why: t("$v_0$ is the hypotenuse: subtract $v_1^2$.", "$v_0$ 是斜边：应减去 $v_1^2$。"),
        },
      ],
      solution: withCheck(
        t(
          `$v_2 = \\sqrt{v_0^2 - v_1^2} = \\sqrt{${c.v0}^2 - ${c.v1}^2} = ${qty(ans, "m/s")}$.`,
          `$v_2 = \\sqrt{v_0^2 - v_1^2} = \\sqrt{${c.v0}^2 - ${c.v1}^2} = ${qty(ans, "m/s")}$。`,
        ),
        t(
          `$${show(v1)}^2 + ${show(ans)}^2 = ${show(v0.mul(v0))}$, which is $v_0^2$: kinetic energy is kept. ✓`,
          `$${show(v1)}^2 + ${show(ans)}^2 = ${show(v0.mul(v0))}$，等于 $v_0^2$：动能守恒。✓`,
        ),
      ),
    });
  },
};

/** collisionsInTwoDimensions is the topic of collisions where the bodies do not move along one line. */
export const collisionsInTwoDimensions: TopicDef = {
  id: "collisions-in-two-dimensions",
  title: t("Collisions in Two Dimensions", "二维碰撞"),
  summary: t(
    "Conserve momentum along two axes in collisions at an angle: bodies that stick, glancing collisions, and the right angle of an elastic collision of equal masses.",
    "在两个方向上分别应用动量守恒：碰后粘在一起的物体、斜碰，以及等质量弹性碰撞中的直角。",
  ),
  strand: "mechanics",
  prerequisites: ["elastic-and-inelastic-collisions"],
  encompasses: [],
  intro: t(
    `Two cars at a crossing, two billiard balls, two particles in a detector: most collisions are not along one line. Momentum is still conserved, but now as a vector, so it is conserved along each axis separately.

That gives two equations instead of one, and with them the speed and the direction of whatever comes out of the collision.`,
    `路口相撞的两辆车、相碰的两个台球、探测器中的两个粒子：大多数碰撞并不在一条直线上。动量依然守恒，但要按矢量守恒，即在每个方向上分别守恒。

于是一个方程变成了两个，由它们可以求出碰后物体的速度大小和方向。`,
  ),
  knowledgePoints: [stickKP, componentKP, equalKP],
};

// Viscosity and Poiseuille's law

const plateCases: readonly {
  readonly eta: string;
  readonly A: string;
  readonly v: string;
  readonly d: string;
  readonly ask: "F" | "eta";
  readonly fluid: readonly [string, string];
}[] = [
  { eta: "0.8", A: "0.5", v: "0.2", d: "2", ask: "F", fluid: ["glycerine", "甘油"] },
  { eta: "0.25", A: "0.2", v: "0.5", d: "1", ask: "eta", fluid: ["an oil", "某种油"] },
  { eta: "0.001", A: "2", v: "0.3", d: "0.5", ask: "F", fluid: ["water", "水"] },
  { eta: "1.5", A: "0.04", v: "0.1", d: "3", ask: "eta", fluid: ["a syrup", "糖浆"] },
  { eta: "0.1", A: "0.6", v: "1.2", d: "4", ask: "F", fluid: ["motor oil", "机油"] },
  { eta: "0.5", A: "0.25", v: "0.4", d: "2.5", ask: "eta", fluid: ["an oil", "某种油"] },
  { eta: "0.08", A: "1.5", v: "0.5", d: "0.6", ask: "F", fluid: ["a lubricating oil", "润滑油"] },
  { eta: "2", A: "0.1", v: "0.05", d: "5", ask: "eta", fluid: ["honey", "蜂蜜"] },
  { eta: "0.3", A: "0.8", v: "0.25", d: "1.5", ask: "F", fluid: ["an oil", "某种油"] },
  { eta: "0.002", A: "5", v: "0.6", d: "0.4", ask: "eta", fluid: ["a thin liquid", "某种稀液体"] },
  { eta: "1.2", A: "0.3", v: "0.15", d: "4.5", ask: "F", fluid: ["glycerine", "甘油"] },
  { eta: "0.6", A: "0.5", v: "0.8", d: "2", ask: "eta", fluid: ["an oil", "某种油"] },
];

const plateKP: KnowledgePointDef = {
  id: "viscous-force-between-plates",
  title: t("The viscous force between plates", "平板间的黏滞力"),
  explanation: t(
    `A plate of area $A$ slides at speed $v$ over a layer of fluid of thickness $d$ resting on a fixed plate. The fluid's layers slide over each other, and the force needed is
$$F = \\eta\\,\\frac{A v}{d},$$
where $\\eta$ is the fluid's **viscosity**, in $\\mathrm{Pa \\cdot s}$. Water has $\\eta \\approx 1.0 \\times 10^{-3}\\ \\mathrm{Pa \\cdot s}$; honey is thousands of times larger. Viscosity falls quickly as a liquid warms.

> **Watch out.** The thickness $d$ is usually given in millimetres: turn it into metres before dividing.`,
    `面积为 $A$ 的平板以速度 $v$ 在厚 $d$ 的液层上滑动，液层下是固定的平板。液体各层彼此滑动，所需的力为
$$F = \\eta\\,\\frac{A v}{d}$$
$\\eta$ 是液体的**黏度**，单位 $\\mathrm{Pa \\cdot s}$。水的 $\\eta \\approx 1.0 \\times 10^{-3}\\ \\mathrm{Pa \\cdot s}$，蜂蜜要大几千倍。液体温度升高时黏度迅速减小。

> **注意。** 厚度 $d$ 常以毫米给出，相除前要化成米。`,
  ),
  generate(rng) {
    const c = rng.cycle(plateCases);
    const [eta, A, v, dmm] = [n(c.eta), n(c.A), n(c.v), n(c.d)];
    const d = dmm.div(n(1000));
    const F = eta.mul(A).mul(v).div(d);
    const intro = t(
      `A plate of area $${c.A}\\ \\mathrm{m^2}$ slides at a steady $${c.v}\\ \\mathrm{m/s}$ over a layer of ${c.fluid[0]} $${c.d}\\ \\mathrm{mm}$ thick on a fixed plate.`,
      `面积 $${c.A}\\ \\mathrm{m^2}$ 的平板在固定平板上厚 $${c.d}\\ \\mathrm{mm}$ 的${c.fluid[1]}层上以 $${c.v}\\ \\mathrm{m/s}$ 匀速滑动。`,
    );
    if (c.ask === "F") {
      return quantityProblem({
        prompt: t(
          `${intro.en} The viscosity is $${c.eta}\\ \\mathrm{Pa \\cdot s}$. What force keeps the plate moving?`,
          `${intro["zh-CN"]}液体的黏度为 $${c.eta}\\ \\mathrm{Pa \\cdot s}$。维持平板运动需要多大的力？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          { value: eta.mul(A).mul(v).div(dmm), why: t("Turn millimetres into metres.", "要把毫米化成米。") },
          {
            value: eta.mul(A).mul(v).mul(d),
            why: t("Divide by the thickness: a thinner layer needs more force.", "要除以厚度：液层越薄，所需的力越大。"),
          },
        ],
        solution: withCheck(
          t(
            `$F = \\eta A v/d = ${c.eta} \\times ${c.A} \\times ${c.v} / ${show(d)} = ${qty(F, "N")}$.`,
            `$F = \\eta A v/d = ${c.eta} \\times ${c.A} \\times ${c.v} / ${show(d)} = ${qty(F, "N")}$。`,
          ),
          t(
            `$${show(F)} \\times ${show(d)} / (${c.A} \\times ${c.v}) = ${c.eta}$, the viscosity. ✓`,
            `$${show(F)} \\times ${show(d)} / (${c.A} \\times ${c.v}) = ${c.eta}$，正是黏度。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `${intro.en} It takes a force of $${show(F)}\\ \\mathrm{N}$. What is the viscosity of the ${c.fluid[0].replace(/^(an?|the) /, "")}?`,
        `${intro["zh-CN"]}需要的力为 $${show(F)}\\ \\mathrm{N}$。这种液体的黏度是多少？`,
      ),
      answer: eta,
      unit: "Pa·s",
      mistakes: [
        { value: F.mul(dmm).div(A.mul(v)), why: t("Turn millimetres into metres.", "要把毫米化成米。") },
        { value: F.div(A.mul(v).mul(d)), why: t("Multiply by the thickness, do not divide.", "要乘以厚度，不是除以。") },
      ],
      solution: withCheck(
        t(
          `$\\eta = \\dfrac{F d}{A v} = \\dfrac{${show(F)} \\times ${show(d)}}{${c.A} \\times ${c.v}} = ${qty(eta, "Pa·s")}$.`,
          `$\\eta = \\dfrac{F d}{A v} = \\dfrac{${show(F)} \\times ${show(d)}}{${c.A} \\times ${c.v}} = ${qty(eta, "Pa·s")}$。`,
        ),
        t(
          `$${c.eta} \\times ${c.A} \\times ${c.v} / ${show(d)} = ${show(F)}$. ✓`,
          `$${c.eta} \\times ${c.A} \\times ${c.v} / ${show(d)} = ${show(F)}$。✓`,
        ),
      ),
    });
  },
};

const flowCases: readonly {
  readonly en: string;
  readonly zh: string;
  readonly r: string;
  readonly L: string;
  readonly eta: string;
  readonly dp: string;
  readonly ask: "Q" | "dp";
}[] = [
  { en: "the pipe's radius is doubled", zh: "管的半径加倍", r: "2", L: "1", eta: "1", dp: "1", ask: "Q" },
  { en: "the pipe's radius is halved", zh: "管的半径减半", r: "0.5", L: "1", eta: "1", dp: "1", ask: "Q" },
  { en: "the pipe is made twice as long", zh: "管长加倍", r: "1", L: "2", eta: "1", dp: "1", ask: "Q" },
  { en: "a liquid 4 times as viscous is used", zh: "换用黏度为原来 4 倍的液体", r: "1", L: "1", eta: "4", dp: "1", ask: "Q" },
  { en: "the pressure difference is tripled", zh: "压强差变为原来的 3 倍", r: "1", L: "1", eta: "1", dp: "3", ask: "Q" },
  { en: "the radius is made 10% larger", zh: "半径增大 10%", r: "1.1", L: "1", eta: "1", dp: "1", ask: "Q" },
  { en: "deposits narrow an artery's radius by 10%", zh: "沉积物使动脉半径减小 10%", r: "0.9", L: "1", eta: "1", dp: "1", ask: "Q" },
  { en: "both the radius and the length are doubled", zh: "半径和长度都加倍", r: "2", L: "2", eta: "1", dp: "1", ask: "Q" },
  {
    en: "the pressure difference is doubled and the radius halved",
    zh: "压强差加倍，半径减半",
    r: "0.5",
    L: "1",
    eta: "1",
    dp: "2",
    ask: "Q",
  },
  { en: "the radius is tripled", zh: "半径变为原来的 3 倍", r: "3", L: "1", eta: "1", dp: "1", ask: "Q" },
  {
    en: "the radius is halved, and the same flow rate is wanted",
    zh: "半径减半，要保持流量不变",
    r: "0.5",
    L: "1",
    eta: "1",
    dp: "1",
    ask: "dp",
  },
  {
    en: "the liquid is warmed so its viscosity halves, and the same flow rate is wanted",
    zh: "液体被加热，黏度减半，要保持流量不变",
    r: "1",
    L: "1",
    eta: "0.5",
    dp: "1",
    ask: "dp",
  },
];

const flowKP: KnowledgePointDef = {
  id: "poiseuilles-law-scaling",
  title: t("How Poiseuille's law scales", "泊肃叶定律中的比例关系"),
  explanation: t(
    `Steady, smooth flow of a viscous fluid through a pipe of radius $r$ and length $L$ under a pressure difference $\\Delta p$ has the volume flow rate
$$Q = \\frac{\\pi r^{4}\\,\\Delta p}{8 \\eta L}.$$
The **fourth power** of the radius dominates: halving the radius cuts the flow to $\\tfrac{1}{16}$, so a slightly narrowed artery needs a much larger blood pressure to carry the same flow.

> **Watch out.** Unlike in the continuity equation, $Q$ here is set by the pipe and the pressure; it goes as $r^4$, not as the area $r^2$.`,
    `黏性流体在压强差 $\\Delta p$ 作用下平稳地流过半径 $r$、长 $L$ 的管子，体积流量为
$$Q = \\frac{\\pi r^{4}\\,\\Delta p}{8 \\eta L}$$
半径的**四次方**起主导作用：半径减半，流量变为 $\\tfrac{1}{16}$。所以动脉稍微变窄，就需要高得多的血压才能保持同样的血流量。

> **注意。** 与连续性方程不同，这里的 $Q$ 由管子和压强差决定，与 $r^4$ 成正比，而不是与面积 $r^2$ 成正比。`,
  ),
  generate(rng) {
    const c = rng.cycle(flowCases);
    const [r, L, eta, dp] = [n(c.r), n(c.L), n(c.eta), n(c.dp)];
    const r4 = r.pow(4);
    const q = r4.mul(dp).div(eta.mul(L));
    const ans = c.ask === "Q" ? q : eta.mul(L).div(r4);
    return quantityProblem({
      prompt:
        c.ask === "Q"
          ? t(
              `A viscous liquid flows smoothly through a pipe. If ${c.en}, everything else unchanged, by what factor does the flow rate change?`,
              `黏性液体平稳地流过一根管子。若${c.zh}，其他条件不变，流量变为原来的多少倍？`,
            )
          : t(
              `A viscous liquid flows smoothly through a pipe. If ${c.en}, by what factor must the pressure difference change?`,
              `黏性液体平稳地流过一根管子。若${c.zh}，压强差应变为原来的多少倍？`,
            ),
      answer: ans,
      unit: "",
      mistakes: [
        {
          value: c.ask === "Q" ? r.mul(r).mul(dp).div(eta.mul(L)) : eta.mul(L).div(r.mul(r)),
          why: t("The flow goes as $r^4$, not as the area.", "流量与 $r^4$ 成正比，不是与面积成正比。"),
        },
        {
          value: c.ask === "Q" ? r.mul(dp).div(eta.mul(L)) : eta.mul(L).div(r),
          why: t("The radius enters to the fourth power.", "半径以四次方出现。"),
        },
        { value: Q.of(1).div(ans), why: t("That is the factor upside down.", "倍数倒过来了。") },
      ],
      solution: withCheck(
        c.ask === "Q"
          ? t(
              `$Q \\propto \\dfrac{r^4 \\Delta p}{\\eta L}$, so the factor is $\\dfrac{${c.r}^4 \\times ${c.dp}}{${c.eta} \\times ${c.L}} = ${show(ans)}$.`,
              `$Q \\propto \\dfrac{r^4 \\Delta p}{\\eta L}$，倍数为 $\\dfrac{${c.r}^4 \\times ${c.dp}}{${c.eta} \\times ${c.L}} = ${show(ans)}$。`,
            )
          : t(
              `For the same $Q$, $\\Delta p \\propto \\dfrac{\\eta L}{r^4}$, so the factor is $\\dfrac{${c.eta} \\times ${c.L}}{${c.r}^4} = ${show(ans)}$.`,
              `流量不变时 $\\Delta p \\propto \\dfrac{\\eta L}{r^4}$，倍数为 $\\dfrac{${c.eta} \\times ${c.L}}{${c.r}^4} = ${show(ans)}$。`,
            ),
        c.ask === "Q"
          ? t(
              `$r^4 = ${show(r4)}$, times $\\Delta p$ and divided by $\\eta L$, gives $${show(ans)}$. ✓`,
              `$r^4 = ${show(r4)}$，乘以 $\\Delta p$ 再除以 $\\eta L$，得 $${show(ans)}$。✓`,
            )
          : t(
              `With this $\\Delta p$, $Q \\propto ${show(r4)} \\times ${show(ans)} / ${show(eta.mul(L))} = 1$: unchanged. ✓`,
              `取这个压强差，$Q \\propto ${show(r4)} \\times ${show(ans)} / ${show(eta.mul(L))} = 1$：不变。✓`,
            ),
      ),
    });
  },
};

const reCases: readonly {
  readonly rho: number;
  readonly eta: string;
  readonly D: string;
  readonly v: string;
  readonly ask: "Re" | "v";
  readonly fluid: readonly [string, string];
}[] = [
  { rho: 1000, eta: "0.001", D: "0.02", v: "0.05", ask: "Re", fluid: ["water", "水"] },
  { rho: 1000, eta: "0.001", D: "0.01", v: "0", ask: "v", fluid: ["water", "水"] },
  { rho: 1060, eta: "0.004", D: "0.02", v: "0.3", ask: "Re", fluid: ["blood", "血液"] },
  { rho: 800, eta: "0.1", D: "0.05", v: "0", ask: "v", fluid: ["an oil", "某种油"] },
  { rho: 1000, eta: "0.001", D: "0.05", v: "2", ask: "Re", fluid: ["water", "水"] },
  { rho: 1260, eta: "1.5", D: "0.1", v: "0.5", ask: "Re", fluid: ["glycerine", "甘油"] },
  { rho: 1000, eta: "0.001", D: "0.025", v: "0", ask: "v", fluid: ["water", "水"] },
  { rho: 800, eta: "0.002", D: "0.04", v: "1.5", ask: "Re", fluid: ["a light oil", "轻质油"] },
  { rho: 1.2, eta: "0.000018", D: "0.03", v: "0", ask: "v", fluid: ["air", "空气"] },
  { rho: 1000, eta: "0.0005", D: "0.1", v: "0.8", ask: "Re", fluid: ["warm water", "温水"] },
  { rho: 1050, eta: "0.0042", D: "0.02", v: "0", ask: "v", fluid: ["blood", "血液"] },
  { rho: 1.25, eta: "0.00002", D: "0.2", v: "4", ask: "Re", fluid: ["air", "空气"] },
];

const reynoldsKP: KnowledgePointDef = {
  id: "reynolds-number-and-turbulence",
  title: t("The Reynolds number and turbulence", "雷诺数与湍流"),
  explanation: t(
    `Smooth (**laminar**) flow breaks into eddies (**turbulence**) when the fluid is fast, dense and only slightly viscous. The **Reynolds number** of flow in a pipe of diameter $D$ measures this:
$$Re = \\frac{\\rho v D}{\\eta}.$$
It has no unit. In pipes, flow is laminar below about $2000$ and turbulent above about $3000$; Poiseuille's law holds only for laminar flow.

> **Watch out.** Use the pipe's **diameter**, not its radius, and SI units throughout so that the units cancel.`,
    `流体速度大、密度大、黏度小时，平稳的**层流**会变成有涡旋的**湍流**。直径为 $D$ 的管中流动的**雷诺数**
$$Re = \\frac{\\rho v D}{\\eta}$$
衡量这一点，它没有单位。在管中，$Re$ 小于约 $2000$ 时为层流，大于约 $3000$ 时为湍流；泊肃叶定律只适用于层流。

> **注意。** 用管的**直径**而不是半径，各量都用国际单位，单位才能约掉。`,
  ),
  generate(rng) {
    const c = rng.cycle(reCases);
    const [rho, eta, D] = [n(c.rho), n(c.eta), n(c.D)];
    const fluid = t(c.fluid[0], c.fluid[1]);
    const head = t(
      `${fluid.en.charAt(0).toUpperCase()}${fluid.en.slice(1)} (density $${c.rho}\\ \\mathrm{kg/m^3}$, viscosity $${show(eta)}\\ \\mathrm{Pa \\cdot s}$) flows through a pipe of diameter $${show(D.mul(n(100)))}\\ \\mathrm{cm}$`,
      `${fluid["zh-CN"]}（密度 $${c.rho}\\ \\mathrm{kg/m^3}$，黏度 $${show(eta)}\\ \\mathrm{Pa \\cdot s}$）在直径 $${show(D.mul(n(100)))}\\ \\mathrm{cm}$ 的管中流动`,
    );
    if (c.ask === "Re") {
      const v = n(c.v);
      const Re = rho.mul(v).mul(D).div(eta);
      return quantityProblem({
        prompt: t(
          `${head.en} at $${c.v}\\ \\mathrm{m/s}$. What is the Reynolds number?`,
          `${head["zh-CN"]}，流速 $${c.v}\\ \\mathrm{m/s}$。雷诺数是多少？`,
        ),
        answer: Re,
        unit: "",
        mistakes: [
          { value: Re.div(n(2)), why: t("Use the diameter, not the radius.", "要用直径，不是半径。") },
          { value: Re.mul(n(100)), why: t("Turn centimetres into metres.", "要把厘米化成米。") },
        ],
        solution: withCheck(
          t(
            `$Re = \\rho v D/\\eta = ${c.rho} \\times ${c.v} \\times ${show(D)} / ${show(eta)} = ${show(Re)}$: ${Re.cmp(n(2000)) < 0 ? "laminar" : Re.cmp(n(3000)) > 0 ? "turbulent" : "in the range where the flow changes over"}.`,
            `$Re = \\rho v D/\\eta = ${c.rho} \\times ${c.v} \\times ${show(D)} / ${show(eta)} = ${show(Re)}$：${Re.cmp(n(2000)) < 0 ? "层流" : Re.cmp(n(3000)) > 0 ? "湍流" : "处于转变范围"}。`,
          ),
          t(
            `The units $\\mathrm{kg/m^3 \\cdot m/s \\cdot m / (Pa \\cdot s)}$ cancel, as a pure number must. ✓`,
            `单位 $\\mathrm{kg/m^3 \\cdot m/s \\cdot m / (Pa \\cdot s)}$ 全部约掉，得到纯数。✓`,
          ),
        ),
      });
    }
    const v = n(2000).mul(eta).div(rho.mul(D));
    return quantityProblem({
      prompt: t(
        `${head.en}. Taking laminar flow to need $Re < 2000$, what is the fastest the flow can be and stay laminar?`,
        `${head["zh-CN"]}。取层流的条件为 $Re < 2000$，流速最大为多少时仍是层流？`,
      ),
      answer: decimal(v.toNumber()),
      unit: "m/s",
      mistakes: [
        { value: decimal(v.toNumber() * 2), why: t("Use the diameter, not the radius.", "要用直径，不是半径。") },
        {
          value: decimal(rho.mul(D).mul(n(2000)).div(eta).toNumber()),
          why: t("The ratio is upside down: $v = Re\\,\\eta/(\\rho D)$.", "比例倒了：$v = Re\\,\\eta/(\\rho D)$。"),
        },
      ],
      solution: withCheck(
        t(
          `$v = \\dfrac{Re\\,\\eta}{\\rho D} = \\dfrac{2000 \\times ${show(eta)}}{${c.rho} \\times ${show(D)}} = ${qty(decimal(v.toNumber()), "m/s")}$.`,
          `$v = \\dfrac{Re\\,\\eta}{\\rho D} = \\dfrac{2000 \\times ${show(eta)}}{${c.rho} \\times ${show(D)}} = ${qty(decimal(v.toNumber()), "m/s")}$。`,
        ),
        t(`With this speed, $\\rho v D/\\eta = 2000$. ✓`, `取这个速度，$\\rho v D/\\eta = 2000$。✓`),
      ),
    });
  },
};

/** viscosityAndPoiseuillesLaw is the topic of viscosity, flow through pipes and turbulence. */
export const viscosityAndPoiseuillesLaw: TopicDef = {
  id: "viscosity-and-poiseuilles-law",
  title: t("Viscosity and Poiseuille's Law", "黏滞性与泊肃叶定律"),
  summary: t(
    "Find viscous forces between plates, see how flow through a pipe scales with its radius, length and the pressure, and use the Reynolds number to tell laminar from turbulent flow.",
    "求平板间的黏滞力，分析管中流量与半径、长度和压强差的比例关系，用雷诺数区分层流和湍流。",
  ),
  strand: "mechanics",
  prerequisites: ["continuity-equation", "pressure"],
  encompasses: [],
  intro: t(
    `Honey pours slowly and water quickly: real fluids resist being sheared, and that resistance is viscosity. It is why a pressure difference is needed to keep water flowing through a long pipe, and why blood pressure rises when arteries narrow.

At high speeds even a thin fluid stops flowing in smooth layers and churns into turbulence; one number, the Reynolds number, tells which will happen.`,
    `蜂蜜倒得慢，水倒得快：真实流体抵抗各层之间的相对滑动，这就是黏滞性。正因为如此，水要在长管中持续流动需要压强差，动脉变窄时血压会升高。

速度很大时，即使是稀薄的流体也不再分层平稳流动，而会翻腾成湍流；用一个数——雷诺数——就能判断会出现哪种情况。`,
  ),
  knowledgePoints: [plateKP, flowKP, reynoldsKP],
};

// Latent heat and calorimetry

const Lf = n("3.36e5");
const Lv = n("2.26e6");
const cWater = n(4200);
const cIce = n(2100);

const latentCases: readonly { readonly kind: "melt" | "freeze" | "boil" | "condense"; readonly m: string; readonly ask: "Q" | "m" }[] = [
  { kind: "melt", m: "0.5", ask: "Q" },
  { kind: "boil", m: "0.2", ask: "Q" },
  { kind: "freeze", m: "2", ask: "Q" },
  { kind: "condense", m: "0.05", ask: "Q" },
  { kind: "melt", m: "0.25", ask: "m" },
  { kind: "boil", m: "1.5", ask: "m" },
  { kind: "melt", m: "3", ask: "Q" },
  { kind: "boil", m: "0.04", ask: "Q" },
  { kind: "freeze", m: "0.75", ask: "m" },
  { kind: "condense", m: "0.3", ask: "m" },
  { kind: "melt", m: "0.08", ask: "m" },
  { kind: "boil", m: "2.5", ask: "Q" },
];

const latentKP: KnowledgePointDef = {
  id: "heat-for-a-change-of-state",
  title: t("Heat for a change of state", "物态变化吸收或放出的热量"),
  explanation: t(
    `While a substance melts or boils, its temperature stays fixed, yet it keeps taking in heat. The heat for mass $m$ is
$$Q = m L,$$
with the **latent heat** $L$ in $\\mathrm{J/kg}$. For water, $L_{\\text{fusion}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$ and $L_{\\text{vaporization}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$. Freezing and condensing **give out** the same heat.

> **Watch out.** Boiling water takes almost seven times the heat that melting the same ice does: use the right $L$.`,
    `物质熔化或沸腾时温度不变，却持续吸热。质量为 $m$ 的物质所需的热量为
$$Q = m L$$
**潜热** $L$ 的单位是 $\\mathrm{J/kg}$。水的熔化热 $L_{\\text{熔}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$，汽化热 $L_{\\text{汽}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$。凝固和液化时**放出**同样多的热量。

> **注意。** 使水汽化所需的热量差不多是使同样多的冰熔化的七倍，要用对 $L$。`,
  ),
  generate(rng) {
    const c = rng.cycle(latentCases);
    const m = n(c.m);
    const fusion = c.kind === "melt" || c.kind === "freeze";
    const L = fusion ? Lf : Lv;
    const Qh = m.mul(L);
    const what = {
      melt: t("ice at 0 °C melting into water at 0 °C", "0 °C 的冰熔化成 0 °C 的水"),
      freeze: t("water at 0 °C freezing into ice at 0 °C", "0 °C 的水凝固成 0 °C 的冰"),
      boil: t("water at 100 °C boiling into steam at 100 °C", "100 °C 的水汽化成 100 °C 的水蒸气"),
      condense: t("steam at 100 °C condensing into water at 100 °C", "100 °C 的水蒸气液化成 100 °C 的水"),
    }[c.kind];
    const gives = c.kind === "freeze" || c.kind === "condense";
    const lName = fusion ? t("the latent heat of fusion", "熔化热") : t("the latent heat of vaporization", "汽化热");
    if (c.ask === "Q") {
      return quantityProblem({
        prompt: t(
          `How much heat is ${gives ? "given out" : "taken in"} by $${c.m}\\ \\mathrm{kg}$ of ${what.en}? Take $L_{\\text{fusion}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$ and $L_{\\text{vaporization}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$.`,
          `$${c.m}\\ \\mathrm{kg}$ 的${what["zh-CN"]}，${gives ? "放出" : "吸收"}多少热量？取 $L_{\\text{熔}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$，$L_{\\text{汽}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$。`,
        ),
        answer: Qh,
        unit: "J",
        mistakes: [
          {
            value: m.mul(fusion ? Lv : Lf),
            why: t(
              `Use ${fusion ? "the latent heat of fusion" : "the latent heat of vaporization"} here.`,
              `这里要用${fusion ? "熔化热" : "汽化热"}。`,
            ),
          },
          {
            value: m.mul(cWater).mul(n(100)),
            why: t("The temperature does not change; the heat goes into the change of state.", "温度不变，热量用于物态变化。"),
          },
        ],
        solution: withCheck(
          t(
            `$Q = mL = ${c.m} \\times ${show(L)} = ${qty(Qh, "J")}$, using ${lName.en}.`,
            `用${lName["zh-CN"]}：$Q = mL = ${c.m} \\times ${show(L)} = ${qty(Qh, "J")}$。`,
          ),
          t(`$${show(Qh)} / ${show(L)} = ${c.m}\\ \\mathrm{kg}$. ✓`, `$${show(Qh)} / ${show(L)} = ${c.m}\\ \\mathrm{kg}$。✓`),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `In ${what.en}, $${show(Qh)}\\ \\mathrm{J}$ of heat is ${gives ? "given out" : "taken in"}. What mass changed state? Take $L_{\\text{fusion}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$ and $L_{\\text{vaporization}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$.`,
        `${what["zh-CN"]}的过程中${gives ? "放出" : "吸收"}了 $${show(Qh)}\\ \\mathrm{J}$ 的热量。发生物态变化的质量是多少？取 $L_{\\text{熔}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$，$L_{\\text{汽}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$。`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        {
          value: Qh.div(fusion ? Lv : Lf),
          why: t(
            `Use ${fusion ? "the latent heat of fusion" : "the latent heat of vaporization"} here.`,
            `这里要用${fusion ? "熔化热" : "汽化热"}。`,
          ),
        },
      ],
      solution: withCheck(
        t(`$m = Q/L = ${show(Qh)} / ${show(L)} = ${qty(m, "kg")}$.`, `$m = Q/L = ${show(Qh)} / ${show(L)} = ${qty(m, "kg")}$。`),
        t(`$${c.m} \\times ${show(L)} = ${show(Qh)}$. ✓`, `$${c.m} \\times ${show(L)} = ${show(Qh)}$。✓`),
      ),
    });
  },
};

const curveCases: readonly { readonly from: "ice" | "water"; readonly m: string; readonly t1: number; readonly t2: number }[] = [
  { from: "ice", m: "0.5", t1: -10, t2: 20 },
  { from: "water", m: "0.2", t1: 20, t2: 100 },
  { from: "ice", m: "1", t1: -20, t2: 50 },
  { from: "water", m: "0.1", t1: 50, t2: 100 },
  { from: "ice", m: "0.2", t1: -5, t2: 0 },
  { from: "ice", m: "2", t1: -15, t2: 10 },
  { from: "water", m: "0.5", t1: 0, t2: 100 },
  { from: "ice", m: "0.3", t1: -30, t2: 40 },
  { from: "water", m: "1.5", t1: 10, t2: 100 },
  { from: "ice", m: "0.4", t1: 0, t2: 25 },
  { from: "water", m: "0.25", t1: 40, t2: 100 },
  { from: "ice", m: "0.8", t1: -25, t2: 15 },
];

const curveKP: KnowledgePointDef = {
  id: "heat-along-a-heating-curve",
  title: t("Heat along a heating curve", "加热曲线上的总热量"),
  explanation: t(
    `Taking ice below $0\\ ^{\\circ}\\mathrm{C}$ to warm water, or water to steam, means adding the heat of each stage:
- warming: $Q = mc\\,\\Delta t$, with $c_{\\text{ice}} = 2.1 \\times 10^{3}$ and $c_{\\text{water}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$;
- changing state at a fixed temperature: $Q = mL$.

For $0.5\\ \\mathrm{kg}$ of ice at $-10\\ ^{\\circ}\\mathrm{C}$ to water at $20\\ ^{\\circ}\\mathrm{C}$: $0.5(2100 \\times 10 + 3.36 \\times 10^{5} + 4200 \\times 20) = 2.205 \\times 10^{5}\\ \\mathrm{J}$.

> **Watch out.** Ice and water have different specific heats, and the flat part of the curve (the change of state) usually needs the most heat.`,
    `把 $0\\ ^{\\circ}\\mathrm{C}$ 以下的冰变成温水，或把水变成水蒸气，要把各阶段的热量相加：
- 升温：$Q = mc\\,\\Delta t$，$c_{\\text{冰}} = 2.1 \\times 10^{3}$，$c_{\\text{水}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$；
- 温度不变的物态变化：$Q = mL$。

$0.5\\ \\mathrm{kg}$、$-10\\ ^{\\circ}\\mathrm{C}$ 的冰变成 $20\\ ^{\\circ}\\mathrm{C}$ 的水：$0.5(2100 \\times 10 + 3.36 \\times 10^{5} + 4200 \\times 20) = 2.205 \\times 10^{5}\\ \\mathrm{J}$。

> **注意。** 冰和水的比热容不同；曲线的水平段（物态变化）通常需要的热量最多。`,
  ),
  generate(rng) {
    const c = rng.cycle(curveCases);
    const m = n(c.m);
    const parts =
      c.from === "ice"
        ? [m.mul(cIce).mul(n(-c.t1)), m.mul(Lf), m.mul(cWater).mul(n(c.t2))]
        : [m.mul(cWater).mul(n(c.t2 - c.t1)), m.mul(Lv)];
    const total = parts.reduce((a, b) => a.add(b));
    const [startEn, startZh, endEn, endZh] =
      c.from === "ice"
        ? [
            `ice at $${c.t1}\\ ^{\\circ}\\mathrm{C}$`,
            `$${c.t1}\\ ^{\\circ}\\mathrm{C}$ 的冰`,
            `water at $${c.t2}\\ ^{\\circ}\\mathrm{C}$`,
            `$${c.t2}\\ ^{\\circ}\\mathrm{C}$ 的水`,
          ]
        : [
            `water at $${c.t1}\\ ^{\\circ}\\mathrm{C}$`,
            `$${c.t1}\\ ^{\\circ}\\mathrm{C}$ 的水`,
            "steam at $100\\ ^{\\circ}\\mathrm{C}$",
            "$100\\ ^{\\circ}\\mathrm{C}$ 的水蒸气",
          ];
    const terms = parts.map((p) => show(p)).join(" + ");
    return quantityProblem({
      prompt: t(
        `How much heat turns $${c.m}\\ \\mathrm{kg}$ of ${startEn} into ${endEn}? Take $c_{\\text{ice}} = 2.1 \\times 10^{3}$, $c_{\\text{water}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$, $L_{\\text{fusion}} = 3.36 \\times 10^{5}$ and $L_{\\text{vaporization}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$.`,
        `把 $${c.m}\\ \\mathrm{kg}$ ${startZh}变成${endZh}，需要多少热量？取 $c_{\\text{冰}} = 2.1 \\times 10^{3}$，$c_{\\text{水}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$，$L_{\\text{熔}} = 3.36 \\times 10^{5}$，$L_{\\text{汽}} = 2.26 \\times 10^{6}\\ \\mathrm{J/kg}$。`,
      ),
      answer: total,
      unit: "J",
      mistakes: [
        {
          value: total.sub(parts[1] ?? n(0)),
          why: t("The change of state needs heat too, at a fixed temperature.", "物态变化也需要吸热，虽然温度不变。"),
        },
        ...(c.from === "ice"
          ? [
              {
                value: m
                  .mul(cWater)
                  .mul(n(c.t2 - c.t1))
                  .add(m.mul(Lf)),
                why: t("Below 0 °C it is ice, whose specific heat is half that of water.", "0 °C 以下是冰，比热容只有水的一半。"),
              },
            ]
          : [{ value: m.mul(Lv), why: t("The water must first be warmed to 100 °C.", "水要先升温到 100 °C。") }]),
      ],
      solution: withCheck(
        t(`Adding the stages: $${terms} = ${qty(total, "J")}$.`, `各阶段相加：$${terms} = ${qty(total, "J")}$。`),
        t(
          `The change of state, $${show(parts[1] ?? n(0))}\\ \\mathrm{J}$, is ${(parts[1] ?? n(0)).mul(n(2)).cmp(total) > 0 ? "more than half" : "a large part"} of the total. ✓`,
          `物态变化的 $${show(parts[1] ?? n(0))}\\ \\mathrm{J}$ ${(parts[1] ?? n(0)).mul(n(2)).cmp(total) > 0 ? "超过总量的一半" : "占总量的很大一部分"}。✓`,
        ),
      ),
    });
  },
};

const mixCases: readonly { readonly mw: string; readonly tw: number; readonly mi: string; readonly ask: "t" | "mi" }[] = [
  { mw: "0.4", tw: 50, mi: "0.1", ask: "t" },
  { mw: "0.3", tw: 60, mi: "0.05", ask: "t" },
  { mw: "0.5", tw: 40, mi: "0.1", ask: "t" },
  { mw: "0.2", tw: 90, mi: "0.05", ask: "t" },
  { mw: "0.4", tw: 20, mi: "0.1", ask: "mi" },
  { mw: "0.45", tw: 60, mi: "0.15", ask: "t" },
  { mw: "0.7", tw: 40, mi: "0.1", ask: "t" },
  { mw: "0.9", tw: 50, mi: "0.1", ask: "t" },
  { mw: "0.6", tw: 40, mi: "0.3", ask: "mi" },
  { mw: "0.15", tw: 90, mi: "0.05", ask: "t" },
  { mw: "0.4", tw: 30, mi: "0.1", ask: "t" },
  { mw: "1.2", tw: 30, mi: "0.45", ask: "mi" },
];

const mixKP: KnowledgePointDef = {
  id: "melting-ice-in-warm-water",
  title: t("Melting ice in warm water", "冰块放入温水中"),
  explanation: t(
    `Ice at $0\\ ^{\\circ}\\mathrm{C}$ dropped into warm water first **melts**, then the meltwater **warms**. If all the ice melts and no heat is lost,
$$m_w c\\,(t_w - t) = m_i L + m_i c\\,t.$$
With $L = 3.36 \\times 10^{5}\\ \\mathrm{J/kg} = 80\\,c$ for water, this becomes $m_w(t_w - t) = m_i(80 + t)$, so
$$t = \\frac{m_w t_w - 80\\, m_i}{m_w + m_i}.$$
The ice that just cools the water to $0\\ ^{\\circ}\\mathrm{C}$ has $m_i = m_w t_w / 80$.

> **Watch out.** The melted ice must also be warmed from $0\\ ^{\\circ}\\mathrm{C}$ to $t$; forgetting it gives too high a temperature.`,
    `把 $0\\ ^{\\circ}\\mathrm{C}$ 的冰放入温水中，冰先**熔化**，熔化成的水再**升温**。若冰全部熔化且无热损失，
$$m_w c\\,(t_w - t) = m_i L + m_i c\\,t$$
水的 $L = 3.36 \\times 10^{5}\\ \\mathrm{J/kg} = 80\\,c$，于是 $m_w(t_w - t) = m_i(80 + t)$，
$$t = \\frac{m_w t_w - 80\\, m_i}{m_w + m_i}$$
恰好把水冷却到 $0\\ ^{\\circ}\\mathrm{C}$ 的冰的质量为 $m_i = m_w t_w / 80$。

> **注意。** 熔化成的水也要从 $0\\ ^{\\circ}\\mathrm{C}$ 升温到 $t$；忘了这一步，求出的温度会偏高。`,
  ),
  generate(rng) {
    const c = rng.cycle(mixCases);
    const [mw, mi, tw] = [n(c.mw), n(c.mi), n(c.tw)];
    const given = t(
      `Ice at $0\\ ^{\\circ}\\mathrm{C}$ is dropped into $${c.mw}\\ \\mathrm{kg}$ of water at $${c.tw}\\ ^{\\circ}\\mathrm{C}$ in an insulated cup.`,
      `把 $0\\ ^{\\circ}\\mathrm{C}$ 的冰放入保温杯中 $${c.mw}\\ \\mathrm{kg}$、$${c.tw}\\ ^{\\circ}\\mathrm{C}$ 的水里。`,
    );
    const consts = t(
      "Take $c_{\\text{water}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$ and $L_{\\text{fusion}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$; the cup takes no heat.",
      "取 $c_{\\text{水}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$，$L_{\\text{熔}} = 3.36 \\times 10^{5}\\ \\mathrm{J/kg}$，杯子不吸热。",
    );
    if (c.ask === "mi") {
      const need = mw.mul(tw).div(n(80));
      return quantityProblem({
        prompt: t(
          `${given.en} What mass of ice just melts completely while cooling the water to exactly $0\\ ^{\\circ}\\mathrm{C}$? ${consts.en}`,
          `${given["zh-CN"]}放入多少冰，恰好全部熔化而水温降到 $0\\ ^{\\circ}\\mathrm{C}$？${consts["zh-CN"]}`,
        ),
        answer: need,
        unit: "kg",
        mistakes: [
          { value: mw.mul(tw).div(n(40)), why: t("$L/c$ for water is 80 °C, not 40 °C.", "水的 $L/c$ 为 80 °C，不是 40 °C。") },
          { value: mw.mul(tw).mul(n(80)), why: t("Divide by 80, do not multiply.", "要除以 80，不是乘以。") },
        ],
        solution: withCheck(
          t(
            `The water gives out $m_w c\\,t_w$ cooling to $0\\ ^{\\circ}\\mathrm{C}$; the ice takes in $m_i L$. So $m_i = \\dfrac{m_w c\\,t_w}{L} = \\dfrac{${c.mw} \\times ${c.tw}}{80} = ${qty(need, "kg")}$.`,
            `水降到 $0\\ ^{\\circ}\\mathrm{C}$ 放热 $m_w c\\,t_w$，冰熔化吸热 $m_i L$。所以 $m_i = \\dfrac{m_w c\\,t_w}{L} = \\dfrac{${c.mw} \\times ${c.tw}}{80} = ${qty(need, "kg")}$。`,
          ),
          t(
            `$${show(need)} \\times 3.36 \\times 10^{5} = ${show(need.mul(Lf))}\\ \\mathrm{J}$ and $${c.mw} \\times 4200 \\times ${c.tw} = ${show(mw.mul(cWater).mul(tw))}\\ \\mathrm{J}$: equal. ✓`,
            `$${show(need)} \\times 3.36 \\times 10^{5} = ${show(need.mul(Lf))}\\ \\mathrm{J}$，$${c.mw} \\times 4200 \\times ${c.tw} = ${show(mw.mul(cWater).mul(tw))}\\ \\mathrm{J}$，二者相等。✓`,
          ),
        ),
      });
    }
    const tf = mw.mul(tw).sub(n(80).mul(mi)).div(mw.add(mi));
    return quantityProblem({
      prompt: t(
        `${given.en} $${c.mi}\\ \\mathrm{kg}$ of ice is added and all of it melts. What is the final temperature? ${consts.en}`,
        `${given["zh-CN"]}放入 $${c.mi}\\ \\mathrm{kg}$ 的冰，冰全部熔化。最终温度是多少？${consts["zh-CN"]}`,
      ),
      answer: tf,
      unit: "°C",
      mistakes: [
        {
          value: mw.mul(tw).sub(n(80).mul(mi)).div(mw),
          why: t("The meltwater must be warmed too: divide by the total mass.", "熔化成的水也要升温：应除以总质量。"),
        },
        {
          value: mw.mul(tw).div(mw.add(mi)),
          why: t("Melting the ice takes heat: subtract $80\\,m_i$.", "冰熔化要吸热：应减去 $80\\,m_i$。"),
        },
      ],
      solution: withCheck(
        t(
          `$t = \\dfrac{m_w t_w - 80\\,m_i}{m_w + m_i} = \\dfrac{${c.mw} \\times ${c.tw} - 80 \\times ${c.mi}}{${c.mw} + ${c.mi}} = ${qty(tf, "°C")}$.`,
          `$t = \\dfrac{m_w t_w - 80\\,m_i}{m_w + m_i} = \\dfrac{${c.mw} \\times ${c.tw} - 80 \\times ${c.mi}}{${c.mw} + ${c.mi}} = ${qty(tf, "°C")}$。`,
        ),
        t(
          `Heat out of the water: $${c.mw} \\times (${c.tw} - ${show(tf)}) = ${show(mw.mul(tw.sub(tf)))}$; into the ice: $${c.mi} \\times (80 + ${show(tf)}) = ${show(mi.mul(n(80).add(tf)))}$ (in units of $c$). Equal. ✓`,
          `水放热 $${c.mw} \\times (${c.tw} - ${show(tf)}) = ${show(mw.mul(tw.sub(tf)))}$，冰吸热 $${c.mi} \\times (80 + ${show(tf)}) = ${show(mi.mul(n(80).add(tf)))}$（以 $c$ 为单位），二者相等。✓`,
        ),
      ),
    });
  },
};

/** latentHeatAndCalorimetry is the topic of latent heat, heating curves and melting ice in water. */
export const latentHeatAndCalorimetry: TopicDef = {
  id: "latent-heat-and-calorimetry",
  title: t("Latent Heat and Calorimetry", "潜热与量热"),
  summary: t(
    "Find the heat for a change of state, add the stages of a heating curve, and find the final temperature when ice melts in warm water.",
    "求物态变化吸收或放出的热量，把加热曲线各阶段的热量相加，求冰在温水中熔化后的最终温度。",
  ),
  strand: "thermal",
  prerequisites: ["heat-exchange-middle", "melting-and-solidifying"],
  encompasses: [],
  intro: t(
    `Heat a pan of ice and the thermometer climbs, stops at $0\\ ^{\\circ}\\mathrm{C}$ while the ice melts, climbs again, and stops once more at $100\\ ^{\\circ}\\mathrm{C}$. On the flat parts, heat is still flowing in, but it goes into changing the state rather than the temperature.

Counting that latent heat is what makes ice such a good coolant, and what a calorimeter must allow for when ice and water are mixed.`,
    `加热一锅冰，温度计示数上升，在 $0\\ ^{\\circ}\\mathrm{C}$ 时冰熔化而示数不变，然后再上升，到 $100\\ ^{\\circ}\\mathrm{C}$ 又停住。在水平段，热量仍在流入，但它用于改变物态而不是温度。

正是这份潜热使冰成为很好的冷却剂，冰水混合的量热计算也必须考虑它。`,
  ),
  knowledgePoints: [latentKP, curveKP, mixKP],
};

// Convection and radiation

type Transfer = "conduction" | "convection" | "radiation";
const transferCategories: Record<Transfer, Category> = {
  conduction: {
    name: t("Conduction", "热传导"),
    not: t("No heat passes from particle to particle through a material at rest here.", "这里热量不是在静止的物体中逐个粒子传递的。"),
  },
  convection: {
    name: t("Convection", "对流"),
    not: t("No warm fluid is carrying the heat by moving here.", "这里不是由流动的热流体携带热量。"),
  },
  radiation: { name: t("Radiation", "热辐射"), not: t("The heat here needs matter to carry it.", "这里的热量传递需要物质。") },
};
const tc = (en: string, zh: string, k: Transfer, ren: string, rzh: string): Case<Transfer> => ({ q: t(en, zh), k, reason: t(ren, rzh) });
const transferCases: readonly Case<Transfer>[] = [
  tc(
    "Sunlight warms the Earth across empty space.",
    "阳光穿过太空使地球变暖。",
    "radiation",
    "Only radiation crosses a vacuum.",
    "只有热辐射能穿过真空。",
  ),
  tc(
    "The handle of a metal spoon in hot soup gets hot.",
    "放在热汤里的金属勺，勺柄变烫。",
    "conduction",
    "Heat passes along the metal from particle to particle.",
    "热量沿金属逐个粒子传递。",
  ),
  tc(
    "Water at the bottom of a pan heats and rises, and cooler water sinks.",
    "锅底的水受热上升，较冷的水下沉。",
    "convection",
    "The moving water carries the heat round the pan.",
    "流动的水把热量带到全锅。",
  ),
  tc(
    "A radiator warms a whole room by setting the air circulating.",
    "暖气片使室内空气循环流动，整个房间都暖起来。",
    "convection",
    "Warm air rises from the radiator and cool air flows in.",
    "热空气从暖气片上升，冷空气流过来补充。",
  ),
  tc(
    "Your face feels warm in front of a campfire though the air between is cool.",
    "站在篝火前，脸感到暖和，中间的空气却是凉的。",
    "radiation",
    "The fire's infrared reaches you without warming the air much.",
    "篝火发出的红外线直接到达人脸，几乎不加热空气。",
  ),
  tc(
    "A tile floor feels colder to bare feet than a rug at the same temperature.",
    "同样温度下，光脚踩瓷砖比踩地毯感觉更凉。",
    "conduction",
    "Tile conducts heat away from the foot faster.",
    "瓷砖从脚上导走热量更快。",
  ),
  tc(
    "A sea breeze blows onto the land on a sunny afternoon.",
    "晴天午后，海风吹向陆地。",
    "convection",
    "Air over the warmer land rises and cooler sea air flows in.",
    "陆地上方的空气受热上升，海面上较冷的空气流过来。",
  ),
  tc(
    "A thermal camera sees a person in the dark.",
    "热像仪在黑暗中能看到人。",
    "radiation",
    "The body gives off infrared radiation.",
    "人体向外发出红外辐射。",
  ),
  tc(
    "An iron pan's base heats the food lying on it.",
    "铁锅底把热量传给放在上面的食物。",
    "conduction",
    "Heat passes through the solid where they touch.",
    "热量通过相互接触的固体传递。",
  ),
  tc(
    "Smoke rises up a chimney.",
    "烟沿烟囱上升。",
    "convection",
    "Hot gases are less dense and rise, carrying heat.",
    "热气体密度小而上升，带走热量。",
  ),
  tc(
    "A grill heats the top of the toast without touching it.",
    "电烤炉的发热管不接触面包，却把面包表面烤热。",
    "radiation",
    "The glowing element sends out infrared.",
    "炽热的发热管发出红外线。",
  ),
  tc(
    "Snow under a metal bar on a sunny roof melts along the bar.",
    "晴天屋顶上，压在金属杆下的雪沿着金属杆融化。",
    "conduction",
    "The metal carries heat into the snow along its length.",
    "金属把热量沿杆传进雪里。",
  ),
];

const transferKP = sortKP(
  "conduction-convection-or-radiation",
  t("Conduction, convection or radiation", "热传导、对流还是热辐射"),
  t(
    `Heat moves in three ways:
- **conduction**: through a material, particle to particle, with nothing flowing; best in metals;
- **convection**: a liquid or gas **moves**, carrying heat with it; warm fluid rises, cool fluid sinks;
- **radiation**: infrared and other electromagnetic waves, needing **no matter** at all, so it crosses empty space.

> **Watch out.** Convection happens only in fluids; a solid can only conduct heat, or give out and absorb radiation.`,
    `热传递有三种方式：
- **热传导**：在物体中逐个粒子传递，物质不流动；金属最好；
- **对流**：液体或气体**流动**，把热量带走；热流体上升，冷流体下沉；
- **热辐射**：以红外线等电磁波传递，**不需要介质**，能穿过真空。

> **注意。** 对流只发生在流体中；固体只能传导热量，或发射、吸收辐射。`,
  ),
  transferCategories,
  transferCases,
  t("Ask whether matter moves, matter stays still, or no matter is needed.", "看是物质在流动、物质不动，还是根本不需要物质。"),
);

const transferBank: readonly Situation[] = [
  {
    q: t("Why is an air conditioner mounted high on a wall and a heater low down?", "为什么空调装在墙的高处，而暖气装在低处？"),
    a: t("Cold air sinks and warm air rises, so both set up convection through the room", "冷空气下沉，热空气上升，都能使全屋形成对流"),
    wrong: [
      { text: t("To keep them away from children", "为了不让孩子碰到"), why: t("The reason is the flow of air.", "原因在于空气的流动。") },
      {
        text: t("Radiation works better from high up", "热辐射从高处效果更好"),
        why: t("They work mainly by convection.", "它们主要靠对流。"),
      },
    ],
    reason: t(
      "Placed this way, each starts a **convection** current that reaches the whole room.",
      "这样放置，各自形成遍及全屋的**对流**。",
    ),
  },
  {
    q: t("Why does a vacuum flask keep drinks hot?", "保温瓶为什么能保温？"),
    a: t("The vacuum stops conduction and convection; silvered walls cut radiation", "真空层阻断了传导和对流，镀银的瓶壁减少了辐射"),
    wrong: [
      {
        text: t("The vacuum stops radiation", "真空阻断了辐射"),
        why: t("Radiation crosses a vacuum; the silvering reduces it.", "辐射能穿过真空，是镀银层减少了辐射。"),
      },
      {
        text: t("Glass is a good conductor", "玻璃是热的良导体"),
        why: t("Glass conducts poorly, which helps.", "玻璃导热差，这正有利于保温。"),
      },
    ],
    reason: t(
      "No matter, no conduction or convection; shiny surfaces **reflect** infrared back.",
      "没有物质就没有传导和对流；光亮表面把红外线**反射**回去。",
    ),
  },
  {
    q: t(
      "Two identical cans of water, one painted matt black and one shiny silver, stand in the sun. Which warms faster?",
      "两个相同的罐子装着水放在阳光下，一个涂成哑光黑色，一个是光亮的银色。哪个升温快？",
    ),
    a: t("The black can", "黑色罐子"),
    wrong: [
      { text: t("The silver can", "银色罐子"), why: t("Shiny surfaces reflect most of the radiation.", "光亮表面反射大部分辐射。") },
      { text: t("Both the same", "一样快"), why: t("Their surfaces absorb differently.", "表面的吸收本领不同。") },
    ],
    reason: t("Dark, matt surfaces are good **absorbers** of radiation.", "黑色、粗糙的表面**吸收**辐射的本领强。"),
  },
  {
    q: t(
      "Two identical cans of hot water, one matt black and one shiny silver, cool in a dark room. Which cools faster?",
      "两个相同的罐子装着热水放在暗室中冷却，一个哑光黑色，一个光亮银色。哪个冷却得快？",
    ),
    a: t("The black can", "黑色罐子"),
    wrong: [
      { text: t("The silver can", "银色罐子"), why: t("Shiny surfaces are poor emitters.", "光亮表面发射辐射的本领弱。") },
      { text: t("Both the same", "一样快"), why: t("Good absorbers are also good emitters.", "善于吸收的表面也善于发射。") },
    ],
    reason: t("A good absorber is also a good **emitter**.", "善于吸收辐射的表面也善于**发射**辐射。"),
  },
  {
    q: t("Why is the heating element at the bottom of an electric kettle?", "为什么电热水壶的发热体装在底部？"),
    a: t("Heated water rises and cool water sinks to it, so all the water is heated", "受热的水上升，冷水下沉到发热体处，全部水都被加热"),
    wrong: [
      { text: t("So that it is always under water", "只为了让它总浸在水里"), why: t("The main reason is convection.", "主要原因是对流。") },
      {
        text: t("Heat conducts downward better", "热量向下传导更好"),
        why: t("Water conducts poorly; convection does the work.", "水导热差，主要靠对流。"),
      },
    ],
    reason: t("Heating from **below** drives convection through the whole kettle.", "从**下方**加热，能在整壶水中形成对流。"),
  },
  {
    q: t("Why are many layers of thin clothes warmer than one thick layer?", "为什么穿几件薄衣服比穿一件厚衣服暖和？"),
    a: t("Air trapped between layers conducts poorly and cannot convect", "层间夹着的空气导热差，又不能形成对流"),
    wrong: [
      {
        text: t("Thin clothes radiate heat into the body", "薄衣服向身体辐射热量"),
        why: t("Clothes do not make heat.", "衣服本身不产生热量。"),
      },
      { text: t("More cloth conducts better", "布越多导热越好"), why: t("Good conduction would make it colder.", "导热好反而更冷。") },
    ],
    reason: t("**Still air** is an excellent insulator.", "**不流动的空气**是很好的隔热材料。"),
  },
  {
    q: t("Why is a greenhouse warmer inside than the air outside?", "为什么温室里比外面暖和？"),
    a: t("Sunlight gets in, and the glass stops the warm air from leaving by convection", "阳光照进来，玻璃阻止了热空气通过对流散失"),
    wrong: [
      { text: t("Glass makes heat", "玻璃产生热量"), why: t("Glass makes no heat.", "玻璃不产生热量。") },
      { text: t("Glass is a good conductor", "玻璃导热好"), why: t("It conducts poorly.", "玻璃导热差。") },
    ],
    reason: t(
      "Warmed air is **trapped**, and the glass also holds back much of the infrared given off inside.",
      "受热的空气被**困住**，玻璃还挡住了室内发出的一部分红外线。",
    ),
  },
  {
    q: t("Why do houses in hot countries often have white walls?", "为什么炎热地区的房屋常把外墙刷成白色？"),
    a: t("White reflects sunlight, so less radiation is absorbed", "白色反射阳光，吸收的辐射少"),
    wrong: [
      {
        text: t("White conducts heat away", "白色能导走热量"),
        why: t("Colour affects radiation, not conduction.", "颜色影响的是辐射，不是传导。"),
      },
      { text: t("White causes convection", "白色引起对流"), why: t("Colour does not move air.", "颜色不会使空气流动。") },
    ],
    reason: t("Light, shiny surfaces are poor **absorbers** of radiation.", "浅色、光亮的表面**吸收**辐射的本领弱。"),
  },
  {
    q: t("Why does a hot-air balloon rise?", "热气球为什么能上升？"),
    a: t("Heated air expands, becomes less dense and rises", "空气受热膨胀，密度变小而上升"),
    wrong: [
      {
        text: t("Hot air weighs nothing", "热空气没有重量"),
        why: t("It is lighter per volume, not weightless.", "热空气只是单位体积更轻，并非没有重量。"),
      },
      { text: t("Radiation pushes it up", "辐射把它推上去"), why: t("It rises by buoyancy.", "它靠浮力上升。") },
    ],
    reason: t(
      "Less dense air rises through denser air: the same cause as **convection**.",
      "密度小的空气在密度大的空气中上升，与**对流**的原因相同。",
    ),
  },
  {
    q: t("How does the Sun's energy reach us?", "太阳的能量是怎样到达地球的？"),
    a: t("By radiation, across empty space", "以辐射的方式穿过太空"),
    wrong: [
      {
        text: t("By convection through space", "通过太空中的对流"),
        why: t("Space has almost no matter to flow.", "太空中几乎没有可以流动的物质。"),
      },
      { text: t("By conduction through space", "通过太空中的传导"), why: t("Conduction needs matter.", "传导需要物质。") },
    ],
    reason: t("Only **radiation** needs no medium.", "只有**辐射**不需要介质。"),
  },
  {
    q: t("Why does a duvet keep you warm?", "为什么羽绒被能保暖？"),
    a: t("Its filling traps still air, which conducts heat poorly", "填充物中困着不流动的空气，空气导热差"),
    wrong: [
      { text: t("Feathers produce heat", "羽毛产生热量"), why: t("The body makes the heat.", "热量来自人体。") },
      { text: t("It reflects all radiation", "它反射全部辐射"), why: t("It works mainly by trapping air.", "它主要靠困住空气。") },
    ],
    reason: t(
      "Trapped air stops both **conduction** and **convection** from carrying the body's heat away.",
      "被困住的空气阻碍了**传导**和**对流**带走人体的热量。",
    ),
  },
  {
    q: t("Why is a fridge's freezer compartment at the top?", "为什么冰箱的冷冻室在上部？"),
    a: t("Air cooled there sinks and cools the space below", "被冷却的空气下沉，使下面的空间也变冷"),
    wrong: [
      { text: t("Cold rises", "冷气会上升"), why: t("Cold air is denser and sinks.", "冷空气密度大而下沉。") },
      { text: t("It is easier to reach", "取东西方便"), why: t("The reason is convection.", "原因在于对流。") },
    ],
    reason: t("Cooling from **above** drives convection downward.", "从**上方**冷却，空气向下对流。"),
  },
];

const transferUses = bankKP(
  "convection-and-radiation-in-everyday-life",
  t("Convection and radiation in everyday life", "生活中的对流和热辐射"),
  t(
    `- **Convection**: heat fluids from **below** and cool them from **above**; a heater low, an air conditioner high, the freezer at the top of a fridge.
- **Radiation**: dark, matt surfaces **absorb and emit** well; light, shiny surfaces reflect and emit poorly.
- **Insulation** traps still air (clothes, duvets, double glazing) to stop conduction and convection; a vacuum flask adds a vacuum and silvered walls.

> **Watch out.** A vacuum stops conduction and convection but **not** radiation: that is why a flask's walls are silvered.`,
    `- **对流**：流体要从**下方**加热、从**上方**冷却；暖气装在低处，空调装在高处，冰箱冷冻室在上部。
- **热辐射**：黑色、粗糙的表面**吸收和发射**辐射的本领都强；浅色、光亮的表面反射多，发射弱。
- **隔热**：衣服、被子、双层玻璃困住不流动的空气，阻止传导和对流；保温瓶还用了真空层和镀银瓶壁。

> **注意。** 真空能阻止传导和对流，却**不能**阻止辐射：所以保温瓶的瓶壁要镀银。`,
  ),
  transferBank,
  t("Ask which of the three ways is being helped or blocked.", "想一想三种方式中哪一种被促进了或被阻止了。"),
);

const sbCases: readonly {
  readonly t1: number;
  readonly t2: number;
  readonly unit: "K" | "C";
  readonly a: string;
  readonly p1: string;
  readonly ask: "ratio" | "P";
}[] = [
  { t1: 300, t2: 600, unit: "K", a: "1", p1: "0", ask: "ratio" },
  { t1: 27, t2: 327, unit: "C", a: "1", p1: "0", ask: "ratio" },
  { t1: 400, t2: 600, unit: "K", a: "1", p1: "160", ask: "P" },
  { t1: 1000, t2: 3000, unit: "K", a: "1", p1: "0", ask: "ratio" },
  { t1: 127, t2: 527, unit: "C", a: "1", p1: "50", ask: "P" },
  { t1: 600, t2: 300, unit: "K", a: "1", p1: "0", ask: "ratio" },
  { t1: 2000, t2: 3000, unit: "K", a: "1", p1: "32", ask: "P" },
  { t1: 500, t2: 500, unit: "K", a: "3", p1: "0", ask: "ratio" },
  { t1: 300, t2: 450, unit: "K", a: "1", p1: "64", ask: "P" },
  { t1: 400, t2: 800, unit: "K", a: "0.5", p1: "0", ask: "ratio" },
  { t1: 727, t2: 1727, unit: "C", a: "1", p1: "20", ask: "P" },
  { t1: 5800, t2: 2900, unit: "K", a: "4", p1: "0", ask: "ratio" },
];

const radiationKP: KnowledgePointDef = {
  id: "radiated-power-and-temperature",
  title: t("Radiated power and temperature", "辐射功率与温度"),
  explanation: t(
    `Every body gives off radiation. By the **Stefan–Boltzmann law**, the power radiated is
$$P = e\\sigma A T^{4},$$
with $T$ the **absolute** temperature in kelvin, $A$ the area, $e$ the emissivity ($1$ for a perfect black body) and $\\sigma = 5.67 \\times 10^{-8}\\ \\mathrm{W/(m^2 \\cdot K^4)}$. Comparing two cases, $\\dfrac{P_2}{P_1} = \\dfrac{A_2}{A_1}\\left(\\dfrac{T_2}{T_1}\\right)^{4}$: doubling $T$ multiplies $P$ by $16$.

> **Watch out.** Turn degrees Celsius into kelvin first: from $27\\ ^{\\circ}\\mathrm{C}$ to $327\\ ^{\\circ}\\mathrm{C}$ is from $300\\ \\mathrm{K}$ to $600\\ \\mathrm{K}$, a factor of $16$, not $(327/27)^4$.`,
    `一切物体都向外辐射。由**斯特藩–玻尔兹曼定律**，辐射功率
$$P = e\\sigma A T^{4}$$
$T$ 是以开尔文为单位的**热力学温度**，$A$ 是表面积，$e$ 是发射率（理想黑体为 $1$），$\\sigma = 5.67 \\times 10^{-8}\\ \\mathrm{W/(m^2 \\cdot K^4)}$。比较两种情况，$\\dfrac{P_2}{P_1} = \\dfrac{A_2}{A_1}\\left(\\dfrac{T_2}{T_1}\\right)^{4}$：温度加倍，功率变为 $16$ 倍。

> **注意。** 先把摄氏温度化成开尔文：$27\\ ^{\\circ}\\mathrm{C}$ 到 $327\\ ^{\\circ}\\mathrm{C}$ 是 $300\\ \\mathrm{K}$ 到 $600\\ \\mathrm{K}$，功率变为 $16$ 倍，而不是 $(327/27)^4$ 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(sbCases);
    const off = c.unit === "C" ? 273 : 0;
    const [T1, T2] = [n(c.t1 + off), n(c.t2 + off)];
    const A = n(c.a);
    const ratio = A.mul(T2.div(T1).pow(4));
    const temp = (x: number) => (c.unit === "C" ? `${x}\\ ^{\\circ}\\mathrm{C}` : `${x}\\ \\mathrm{K}`);
    const areaEn = c.a === "1" ? "" : ` and its surface area is made ${c.a === "0.5" ? "half as large" : `${c.a} times as large`}`;
    const areaZh = c.a === "1" ? "" : `，表面积变为原来的 ${c.a} 倍`;
    const change =
      c.t1 === c.t2
        ? t(`stays at $${temp(c.t1)}$${areaEn}`, `温度保持 $${temp(c.t1)}$${areaZh}`)
        : t(`goes from $${temp(c.t1)}$ to $${temp(c.t2)}$${areaEn}`, `温度从 $${temp(c.t1)}$ 变为 $${temp(c.t2)}$${areaZh}`);
    const naive = A.mul(n(c.t2).div(n(c.t1)).pow(4));
    if (c.ask === "ratio") {
      return quantityProblem({
        prompt: t(
          `A black body's temperature ${change.en}. By what factor does the power it radiates change?`,
          `一个黑体的${change["zh-CN"]}。它的辐射功率变为原来的多少倍？`,
        ),
        answer: ratio,
        unit: "",
        mistakes: [
          ...(c.unit === "C" ? [{ value: naive, why: t("Use kelvin, not degrees Celsius.", "要用开尔文，不能用摄氏度。") }] : []),
          { value: A.mul(T2.div(T1)), why: t("The power goes as $T^4$, not $T$.", "功率与 $T^4$ 成正比，不是与 $T$ 成正比。") },
          { value: A.mul(T2.div(T1).pow(2)), why: t("The power goes as the fourth power of $T$.", "功率与 $T$ 的四次方成正比。") },
        ],
        solution: withCheck(
          t(
            `$\\dfrac{P_2}{P_1} = ${c.a === "1" ? "" : `${c.a} \\times `}\\left(\\dfrac{${show(T2)}}{${show(T1)}}\\right)^4 = ${show(ratio)}$.`,
            `$\\dfrac{P_2}{P_1} = ${c.a === "1" ? "" : `${c.a} \\times `}\\left(\\dfrac{${show(T2)}}{${show(T1)}}\\right)^4 = ${show(ratio)}$。`,
          ),
          t(
            `${T2.cmp(T1) > 0 ? "Hotter, so more power" : T2.cmp(T1) < 0 ? "Cooler, so less power unless the area makes up for it" : "Same temperature, so only the area matters"}. ✓`,
            `${T2.cmp(T1) > 0 ? "温度升高，功率增大" : T2.cmp(T1) < 0 ? "温度降低，除非面积补偿，功率减小" : "温度不变，只有面积起作用"}。✓`,
          ),
        ),
      });
    }
    const P1 = n(c.p1);
    const P2 = P1.mul(ratio);
    return quantityProblem({
      prompt: t(
        `A black body radiates $${c.p1}\\ \\mathrm{W}$. Its temperature ${change.en}. What power does it radiate now?`,
        `一个黑体的辐射功率为 $${c.p1}\\ \\mathrm{W}$。它的${change["zh-CN"]}。现在它的辐射功率是多少？`,
      ),
      answer: P2,
      unit: "W",
      mistakes: [
        ...(c.unit === "C" ? [{ value: P1.mul(naive), why: t("Use kelvin, not degrees Celsius.", "要用开尔文，不能用摄氏度。") }] : []),
        { value: P1.mul(T2.div(T1)), why: t("The power goes as $T^4$, not $T$.", "功率与 $T^4$ 成正比，不是与 $T$ 成正比。") },
      ],
      solution: withCheck(
        t(
          `$P_2 = P_1\\left(\\dfrac{T_2}{T_1}\\right)^4 = ${c.p1} \\times \\left(\\dfrac{${show(T2)}}{${show(T1)}}\\right)^4 = ${qty(P2, "W")}$.`,
          `$P_2 = P_1\\left(\\dfrac{T_2}{T_1}\\right)^4 = ${c.p1} \\times \\left(\\dfrac{${show(T2)}}{${show(T1)}}\\right)^4 = ${qty(P2, "W")}$。`,
        ),
        t(
          `$${show(P2)} / ${c.p1} = ${show(ratio)} = (${show(T2.div(T1))})^4$. ✓`,
          `$${show(P2)} / ${c.p1} = ${show(ratio)} = (${show(T2.div(T1))})^4$。✓`,
        ),
      ),
    });
  },
};

/** convectionAndRadiation is the topic of heat transfer by convection and by radiation. */
export const convectionAndRadiation: TopicDef = {
  id: "convection-and-radiation",
  title: t("Convection and Radiation", "对流与热辐射"),
  summary: t(
    "Tell conduction, convection and radiation apart, explain everyday heating, cooling and insulation by them, and use the Stefan–Boltzmann law to compare radiated powers.",
    "区分热传导、对流和热辐射，用它们解释生活中的加热、冷却和隔热，用斯特藩–玻尔兹曼定律比较辐射功率。",
  ),
  strand: "thermal",
  prerequisites: ["heat-conduction"],
  encompasses: [],
  intro: t(
    `Conduction is only one of the three ways heat travels. In liquids and gases, warm fluid rises and carries heat with it; across empty space, heat arrives as radiation, as sunlight does every day.

Each way can be helped or blocked: heaters go low, freezers go high, flasks are silvered and clothes trap air. And radiation grows very fast with temperature, as the fourth power of the absolute temperature.`,
    `热传导只是热传递的三种方式之一。在液体和气体中，热流体上升并带走热量；在真空中，热量以辐射的形式传来，阳光每天都是这样到达地球的。

每种方式都可以被促进或阻止：暖气装在低处，冷冻室在上部，保温瓶镀银，衣服困住空气。而辐射随温度增长得很快，与热力学温度的四次方成正比。`,
  ),
  knowledgePoints: [transferKP, transferUses, radiationKP],
};

// Generators and back emf

const machineBank: readonly Situation[] = [
  {
    q: t("What energy change takes place in a generator?", "发电机中发生了怎样的能量转化？"),
    a: t("Mechanical energy into electrical energy", "机械能转化为电能"),
    wrong: [
      { text: t("Electrical energy into mechanical energy", "电能转化为机械能"), why: t("That is a motor.", "那是电动机。") },
      { text: t("Chemical energy into electrical energy", "化学能转化为电能"), why: t("That is a battery.", "那是电池。") },
    ],
    reason: t(
      "Turning the coil in a magnetic field **induces** an emf: work in, electrical energy out.",
      "线圈在磁场中转动产生**感应**电动势：输入机械功，输出电能。",
    ),
  },
  {
    q: t("What is the back emf of a motor?", "电动机的反电动势是什么？"),
    a: t("The emf induced in its own turning coil, opposing the supply", "转动的线圈自身产生的感应电动势，与电源电压方向相反"),
    wrong: [
      { text: t("A fault in the wiring", "接线故障"), why: t("Every turning motor has one.", "每台转动的电动机都有反电动势。") },
      {
        text: t("The supply voltage reversed by a commutator", "换向器使电源电压反向"),
        why: t("It comes from the coil cutting the field.", "它来自线圈切割磁感线。"),
      },
    ],
    reason: t(
      "A turning motor is **also a generator**; by Lenz's law its emf opposes the current that drives it.",
      "转动的电动机**同时也是发电机**；由楞次定律，它的电动势阻碍驱动它的电流。",
    ),
  },
  {
    q: t("Why does a motor draw a very large current just as it starts?", "为什么电动机刚启动时电流很大？"),
    a: t(
      "At rest it has no back emf, so only the coil's small resistance limits the current",
      "静止时没有反电动势，电流只受线圈的小电阻限制",
    ),
    wrong: [
      {
        text: t("It needs extra energy to start turning", "启动需要额外的能量"),
        why: t("The cause is the missing back emf.", "原因在于缺少反电动势。"),
      },
      { text: t("The supply voltage is higher at first", "开始时电源电压更高"), why: t("The supply is the same.", "电源电压不变。") },
    ],
    reason: t(
      "$I = (V - \\varepsilon)/R$ with $\\varepsilon = 0$ at rest: $I = V/R$, which is large.",
      "$I = (V - \\varepsilon)/R$，静止时 $\\varepsilon = 0$，$I = V/R$，很大。",
    ),
  },
  {
    q: t(
      "A motor is jammed so that it cannot turn while switched on. Why might it burn out?",
      "通电的电动机被卡住不能转动。为什么可能烧坏？",
    ),
    a: t("With no back emf the current stays large and heats the coil", "没有反电动势，电流一直很大，线圈过热"),
    wrong: [
      { text: t("The magnet overheats", "磁体过热"), why: t("The coil carries the current.", "电流通过的是线圈。") },
      { text: t("The voltage across it rises", "它两端的电压升高"), why: t("The supply voltage is unchanged.", "电源电压不变。") },
    ],
    reason: t(
      "All the electrical energy becomes **heat** in the coil, $I^2Rt$ with a large $I$.",
      "电能全部变成线圈中的**热**，$I^2Rt$ 中 $I$ 很大。",
    ),
  },
  {
    q: t("As a motor speeds up, what happens to the current it draws?", "电动机转速增大时，通过它的电流怎样变化？"),
    a: t("It falls, because the back emf grows", "减小，因为反电动势增大"),
    wrong: [
      { text: t("It rises", "增大"), why: t("A faster coil induces more back emf.", "转得越快，反电动势越大。") },
      { text: t("It stays the same", "不变"), why: t("The back emf changes with speed.", "反电动势随转速变化。") },
    ],
    reason: t(
      "$\\varepsilon$ grows with speed, so $V - \\varepsilon$ and the current **fall**.",
      "$\\varepsilon$ 随转速增大，$V - \\varepsilon$ 和电流**减小**。",
    ),
  },
  {
    q: t(
      "A heavier load is put on a running motor, and it slows down. What happens to its current?",
      "运转中的电动机负载加重，转速变慢。它的电流怎样变化？",
    ),
    a: t("It rises, giving a larger driving torque", "增大，产生更大的转矩"),
    wrong: [
      { text: t("It falls", "减小"), why: t("Slower means less back emf.", "转速变慢，反电动势减小。") },
      { text: t("It stays the same", "不变"), why: t("The back emf changed.", "反电动势变了。") },
    ],
    reason: t(
      "Less back emf lets **more current** flow, which is what a heavier load needs.",
      "反电动势减小，**电流增大**，正好满足较重负载的需要。",
    ),
  },
  {
    q: t("Why is a starting resistor put in series with a large motor?", "为什么大型电动机启动时要串联启动电阻？"),
    a: t("To limit the large current before the back emf builds up", "在反电动势建立之前限制过大的电流"),
    wrong: [
      { text: t("To make it turn faster", "使它转得更快"), why: t("It reduces the current, not the final speed.", "它限制的是电流。") },
      { text: t("To store energy", "储存能量"), why: t("A resistor does not store energy.", "电阻不储存能量。") },
    ],
    reason: t(
      "The resistor is removed once the motor is up to speed and its **back emf** limits the current.",
      "电动机达到转速后，**反电动势**限制了电流，就可以去掉启动电阻。",
    ),
  },
  {
    q: t("How does an AC generator's coil connect to the outside circuit?", "交流发电机的线圈怎样与外电路相连？"),
    a: t("Through slip rings, which keep each end on its own brush", "通过滑环，线圈两端各接一个电刷"),
    wrong: [
      { text: t("Through a split-ring commutator", "通过换向器"), why: t("A commutator makes a DC generator.", "换向器用于直流发电机。") },
      {
        text: t("Directly with fixed wires", "直接用固定导线"),
        why: t("Fixed wires would twist as the coil turns.", "线圈转动时固定导线会缠绕。"),
      },
    ],
    reason: t(
      "With **slip rings**, the output reverses whenever the coil's emf does: alternating current.",
      "用**滑环**时，输出随线圈电动势反向而反向：交变电流。",
    ),
  },
  {
    q: t("What does a commutator do on a DC generator?", "直流发电机中换向器的作用是什么？"),
    a: t(
      "Reverses the coil's connections each half turn so the output keeps one direction",
      "每转半圈改变线圈与外电路的连接，使输出方向不变",
    ),
    wrong: [
      { text: t("Makes the emf constant", "使电动势大小不变"), why: t("The output still rises and falls.", "输出大小仍有起伏。") },
      { text: t("Increases the emf", "增大电动势"), why: t("It only changes the direction of connection.", "它只改变连接方向。") },
    ],
    reason: t("The output is **one-way** but still pulsing in size.", "输出是**单向**的，但大小仍在起伏。"),
  },
  {
    q: t("A generator's coil is spun faster. What happens to its emf?", "发电机线圈转得更快。电动势怎样变化？"),
    a: t("Its peak grows and its frequency rises", "峰值增大，频率升高"),
    wrong: [
      { text: t("Only the frequency rises", "只有频率升高"), why: t("The peak $NBS\\omega$ grows too.", "峰值 $NBS\\omega$ 也增大。") },
      { text: t("Only the peak grows", "只有峰值增大"), why: t("It completes more turns per second.", "每秒转的圈数也增加了。") },
    ],
    reason: t(
      "$\\varepsilon_{\\max} = NBS\\omega$ and $f = \\omega/2\\pi$: **both** grow.",
      "$\\varepsilon_{\\max} = NBS\\omega$，$f = \\omega/2\\pi$：**都**增大。",
    ),
  },
  {
    q: t("When current is drawn from a generator, why is it harder to turn?", "发电机向外输出电流时，为什么转动它更费力？"),
    a: t("The current in its coil feels a force opposing the motion", "线圈中的电流受到阻碍转动的磁场力"),
    wrong: [
      { text: t("Friction increases", "摩擦增大"), why: t("The extra resistance is magnetic.", "额外的阻力是磁场力。") },
      { text: t("The magnet gets weaker", "磁体变弱了"), why: t("The magnet is unchanged.", "磁体没有变。") },
    ],
    reason: t(
      "By **Lenz's law** the induced current opposes its cause; the work against it becomes electrical energy.",
      "由**楞次定律**，感应电流阻碍引起它的运动；克服它做的功变成电能。",
    ),
  },
  {
    q: t("Can the same machine be used as both a motor and a generator?", "同一台电机能既当电动机又当发电机吗？"),
    a: t("Yes: an electric car's motor recharges the battery when braking", "能，电动汽车制动时电动机给电池充电"),
    wrong: [
      {
        text: t("No, they are built differently", "不能，二者构造不同"),
        why: t("They have the same parts: coil, magnet, contacts.", "二者构造相同：线圈、磁体、电刷。"),
      },
      { text: t("Only if it is an AC machine", "只有交流电机可以"), why: t("DC machines can too.", "直流电机也可以。") },
    ],
    reason: t(
      "Driven by current it is a **motor**; driven by a force it is a **generator** (regenerative braking).",
      "通电时是**电动机**，被外力带动时是**发电机**（再生制动）。",
    ),
  },
];

const machineKP = bankKP(
  "generators-motors-and-back-emf",
  t("Generators, motors and back emf", "发电机、电动机与反电动势"),
  t(
    `A **generator** and a **motor** are the same machine run two ways.
- Turned by a force, the coil cuts the field and an emf is **induced**: a generator. Slip rings give AC; a commutator gives DC.
- Driven by a current, the coil turns: a motor. But a turning coil also induces an emf, the **back emf** $\\varepsilon$, which opposes the supply: $I = \\dfrac{V - \\varepsilon}{R}$.
- At rest $\\varepsilon = 0$, so the **starting current** $V/R$ is large; as the motor speeds up the current falls; a heavier load slows it and the current rises.

> **Watch out.** A jammed motor has no back emf and draws its full starting current continuously, which can burn out the coil.`,
    `**发电机**和**电动机**是同一种电机的两种用法。
- 外力带动线圈转动，切割磁感线**产生**电动势：发电机。用滑环输出交流电，用换向器输出直流电。
- 通电使线圈转动：电动机。但转动的线圈也会产生电动势，即**反电动势** $\\varepsilon$，它阻碍电源：$I = \\dfrac{V - \\varepsilon}{R}$。
- 静止时 $\\varepsilon = 0$，**启动电流** $V/R$ 很大；转速增大，电流减小；负载加重，转速变慢，电流增大。

> **注意。** 被卡住的电动机没有反电动势，一直通过很大的启动电流，可能烧坏线圈。`,
  ),
  machineBank,
  t("Ask whether a coil is turning and what its induced emf opposes.", "想一想线圈是否在转动，它的感应电动势阻碍什么。"),
);

const backEmfCases: readonly { readonly V: number; readonly R: string; readonly e: number; readonly ask: "I" | "e" | "start" }[] = [
  { V: 120, R: "2", e: 110, ask: "I" },
  { V: 220, R: "4", e: 200, ask: "I" },
  { V: 12, R: "0.5", e: 10, ask: "e" },
  { V: 240, R: "6", e: 210, ask: "start" },
  { V: 24, R: "1.5", e: 21, ask: "I" },
  { V: 220, R: "2.5", e: 195, ask: "e" },
  { V: 36, R: "0.8", e: 32, ask: "start" },
  { V: 110, R: "1", e: 96, ask: "I" },
  { V: 380, R: "5", e: 350, ask: "e" },
  { V: 48, R: "1.2", e: 42, ask: "start" },
  { V: 9, R: "0.6", e: 7.2, ask: "I" },
  { V: 220, R: "8", e: 180, ask: "e" },
];

const backEmfKP: KnowledgePointDef = {
  id: "current-in-a-motor-with-back-emf",
  title: t("Current in a motor with back emf", "有反电动势时电动机的电流"),
  explanation: t(
    `A motor of coil resistance $R$ on a supply $V$, turning with back emf $\\varepsilon$, draws
$$I = \\frac{V - \\varepsilon}{R}.$$
At the moment of starting, $\\varepsilon = 0$ and $I_{\\text{start}} = V/R$. A $120\\ \\mathrm{V}$ motor of $2\\ \\Omega$ with $\\varepsilon = 110\\ \\mathrm{V}$ draws $5\\ \\mathrm{A}$ running but $60\\ \\mathrm{A}$ at start.

> **Watch out.** Ohm's law $I = V/R$ for the whole supply voltage applies only while the motor is **not** turning.`,
    `线圈电阻为 $R$ 的电动机接在电压 $V$ 上，转动时反电动势为 $\\varepsilon$，电流为
$$I = \\frac{V - \\varepsilon}{R}$$
启动瞬间 $\\varepsilon = 0$，$I_{\\text{启}} = V/R$。$120\\ \\mathrm{V}$、$2\\ \\Omega$ 的电动机，$\\varepsilon = 110\\ \\mathrm{V}$ 时正常运转电流 $5\\ \\mathrm{A}$，启动电流却有 $60\\ \\mathrm{A}$。

> **注意。** 只有电动机**不转**时，才能对整个电源电压用欧姆定律 $I = V/R$。`,
  ),
  generate(rng) {
    const c = rng.cycle(backEmfCases);
    const [V, R, e] = [n(c.V), n(c.R), n(c.e)];
    const I = V.sub(e).div(R);
    const base = t(
      `A motor whose coil has resistance $${c.R}\\ \\Omega$ runs on a $${c.V}\\ \\mathrm{V}$ supply.`,
      `线圈电阻为 $${c.R}\\ \\Omega$ 的电动机接在 $${c.V}\\ \\mathrm{V}$ 的电源上。`,
    );
    if (c.ask === "I") {
      return quantityProblem({
        prompt: t(
          `${base.en} Running at full speed, its back emf is $${show(e)}\\ \\mathrm{V}$. What current does it draw?`,
          `${base["zh-CN"]}正常运转时反电动势为 $${show(e)}\\ \\mathrm{V}$。通过它的电流多大？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          {
            value: V.div(R),
            why: t("That is the starting current; the back emf opposes the supply.", "那是启动电流；反电动势与电源电压方向相反。"),
          },
          { value: V.add(e).div(R), why: t("The back emf opposes the supply: subtract it.", "反电动势与电源电压相反，要相减。") },
        ],
        solution: withCheck(
          t(
            `$I = \\dfrac{V - \\varepsilon}{R} = \\dfrac{${c.V} - ${show(e)}}{${c.R}} = ${qty(I, "A")}$.`,
            `$I = \\dfrac{V - \\varepsilon}{R} = \\dfrac{${c.V} - ${show(e)}}{${c.R}} = ${qty(I, "A")}$。`,
          ),
          t(
            `$\\varepsilon + IR = ${show(e)} + ${show(I.mul(R))} = ${c.V}\\ \\mathrm{V}$, the supply. ✓`,
            `$\\varepsilon + IR = ${show(e)} + ${show(I.mul(R))} = ${c.V}\\ \\mathrm{V}$，等于电源电压。✓`,
          ),
        ),
      });
    }
    if (c.ask === "e") {
      return quantityProblem({
        prompt: t(
          `${base.en} Running at full speed it draws $${show(I)}\\ \\mathrm{A}$. What is its back emf?`,
          `${base["zh-CN"]}正常运转时电流为 $${show(I)}\\ \\mathrm{A}$。它的反电动势多大？`,
        ),
        answer: e,
        unit: "V",
        mistakes: [
          { value: I.mul(R), why: t("That is the voltage across the coil's resistance.", "那是线圈电阻上的电压。") },
          { value: V.add(I.mul(R)), why: t("Subtract the drop across the resistance from the supply.", "要用电源电压减去电阻上的电压。") },
        ],
        solution: withCheck(
          t(
            `$\\varepsilon = V - IR = ${c.V} - ${show(I)} \\times ${c.R} = ${qty(e, "V")}$.`,
            `$\\varepsilon = V - IR = ${c.V} - ${show(I)} \\times ${c.R} = ${qty(e, "V")}$。`,
          ),
          t(`$(${c.V} - ${show(e)})/${c.R} = ${show(I)}\\ \\mathrm{A}$. ✓`, `$(${c.V} - ${show(e)})/${c.R} = ${show(I)}\\ \\mathrm{A}$。✓`),
        ),
      });
    }
    const start = V.div(R);
    return quantityProblem({
      prompt: t(
        `${base.en} Running at full speed its back emf is $${show(e)}\\ \\mathrm{V}$. What current does it draw at the instant it is switched on?`,
        `${base["zh-CN"]}正常运转时反电动势为 $${show(e)}\\ \\mathrm{V}$。刚接通电源的瞬间电流多大？`,
      ),
      answer: start,
      unit: "A",
      mistakes: [
        { value: I, why: t("That is the running current; at the start the motor is still.", "那是正常运转的电流；启动时电动机还没转。") },
        {
          value: e.div(R),
          why: t("At rest there is no back emf; the whole supply drives the current.", "静止时没有反电动势，整个电源电压驱动电流。"),
        },
      ],
      solution: withCheck(
        t(
          `At rest $\\varepsilon = 0$, so $I = V/R = ${c.V}/${c.R} = ${qty(start, "A")}$.`,
          `静止时 $\\varepsilon = 0$，$I = V/R = ${c.V}/${c.R} = ${qty(start, "A")}$。`,
        ),
        t(
          `It is $${show(start.div(I))}$ times the running current $${show(I)}\\ \\mathrm{A}$, as expected for a motor at rest. ✓`,
          `它是正常运转电流 $${show(I)}\\ \\mathrm{A}$ 的 $${show(start.div(I))}$ 倍，符合静止电动机的情况。✓`,
        ),
      ),
    });
  },
};

const powerCases: readonly { readonly V: number; readonly R: string; readonly I: string; readonly ask: "mech" | "eff" | "heat" }[] = [
  { V: 120, R: "2", I: "5", ask: "mech" },
  { V: 220, R: "4", I: "5.5", ask: "eff" },
  { V: 12, R: "0.5", I: "4", ask: "heat" },
  { V: 240, R: "6", I: "4", ask: "mech" },
  { V: 24, R: "2", I: "2.4", ask: "eff" },
  { V: 220, R: "2", I: "10", ask: "heat" },
  { V: 36, R: "0.8", I: "5", ask: "mech" },
  { V: 110, R: "1", I: "5.5", ask: "eff" },
  { V: 380, R: "5", I: "6", ask: "heat" },
  { V: 48, R: "1.2", I: "5", ask: "mech" },
  { V: 240, R: "4", I: "6", ask: "eff" },
  { V: 6, R: "0.5", I: "1.2", ask: "heat" },
];

const powerKP: KnowledgePointDef = {
  id: "power-and-efficiency-of-a-motor",
  title: t("Power and efficiency of a motor", "电动机的功率与效率"),
  explanation: t(
    `Multiplying $V = \\varepsilon + IR$ by $I$ splits the power the motor takes:
$$VI = \\varepsilon I + I^{2}R.$$
$VI$ is the electrical power in, $I^2R$ heats the coil, and $\\varepsilon I = VI - I^2R$ becomes **mechanical** power. The efficiency is
$$\\eta = \\frac{\\varepsilon I}{VI} = \\frac{\\varepsilon}{V}.$$

> **Watch out.** For a motor $VI \\ne I^2R$: the heat is only part of the power, so $P = V^2/R$ does not apply to a turning motor.`,
    `把 $V = \\varepsilon + IR$ 两边乘以 $I$，电动机消耗的功率分为两部分：
$$VI = \\varepsilon I + I^{2}R$$
$VI$ 是输入的电功率，$I^2R$ 使线圈发热，$\\varepsilon I = VI - I^2R$ 转化为**机械**功率。效率为
$$\\eta = \\frac{\\varepsilon I}{VI} = \\frac{\\varepsilon}{V}$$

> **注意。** 对电动机 $VI \\ne I^2R$：发热只是功率的一部分，所以 $P = V^2/R$ 不适用于转动的电动机。`,
  ),
  generate(rng) {
    const c = rng.cycle(powerCases);
    const [V, R, I] = [n(c.V), n(c.R), n(c.I)];
    const Pin = V.mul(I);
    const heat = I.mul(I).mul(R);
    const mech = Pin.sub(heat);
    const eff = mech.div(Pin).mul(n(100));
    const base = t(
      `A motor with coil resistance $${c.R}\\ \\Omega$ runs on $${c.V}\\ \\mathrm{V}$ and draws $${c.I}\\ \\mathrm{A}$.`,
      `线圈电阻为 $${c.R}\\ \\Omega$ 的电动机接在 $${c.V}\\ \\mathrm{V}$ 的电源上，电流为 $${c.I}\\ \\mathrm{A}$。`,
    );
    const ask = {
      mech: t("What mechanical power does it deliver?", "它输出的机械功率是多少？"),
      eff: t("What is its efficiency?", "它的效率是多少？"),
      heat: t("At what rate is heat produced in its coil?", "线圈的发热功率是多少？"),
    }[c.ask];
    const answer = c.ask === "mech" ? mech : c.ask === "eff" ? eff : heat;
    const unit = c.ask === "eff" ? "%" : "W";
    const mistakes =
      c.ask === "mech"
        ? [
            { value: Pin, why: t("That is the input; subtract the heat in the coil.", "那是输入功率，要减去线圈发热的功率。") },
            { value: heat, why: t("That is the heat; the mechanical power is the rest.", "那是发热功率，机械功率是剩下的部分。") },
          ]
        : c.ask === "eff"
          ? [
              { value: heat.div(Pin).mul(n(100)), why: t("That is the fraction lost as heat.", "那是发热损失的比例。") },
              { value: n(100), why: t("Some power is always lost in the coil's resistance.", "线圈电阻总会损失一部分功率。") },
            ]
          : [
              {
                value: V.mul(V).div(R),
                why: t("$V^2/R$ does not apply to a turning motor; use $I^2R$.", "$V^2/R$ 不适用于转动的电动机，应用 $I^2R$。"),
              },
              { value: Pin, why: t("Only part of the input becomes heat.", "输入功率只有一部分变成热。") },
            ];
    return quantityProblem({
      prompt: t(`${base.en} ${ask.en}`, `${base["zh-CN"]}${ask["zh-CN"]}`),
      answer,
      unit,
      mistakes,
      solution: withCheck(
        t(
          `$P_{\\text{in}} = VI = ${show(Pin)}\\ \\mathrm{W}$, $P_{\\text{heat}} = I^2R = ${show(heat)}\\ \\mathrm{W}$, $P_{\\text{mech}} = ${show(mech)}\\ \\mathrm{W}$${c.ask === "eff" ? `, so $\\eta = ${show(mech)}/${show(Pin)} = ${qty(eff, "%")}$` : ""}.`,
          `$P_{\\text{入}} = VI = ${show(Pin)}\\ \\mathrm{W}$，$P_{\\text{热}} = I^2R = ${show(heat)}\\ \\mathrm{W}$，$P_{\\text{机}} = ${show(mech)}\\ \\mathrm{W}$${c.ask === "eff" ? `，所以 $\\eta = ${show(mech)}/${show(Pin)} = ${qty(eff, "%")}$` : ""}。`,
        ),
        t(
          `The back emf is $V - IR = ${show(V.sub(I.mul(R)))}\\ \\mathrm{V}$, and $\\varepsilon I = ${show(V.sub(I.mul(R)).mul(I))}\\ \\mathrm{W}$ = $P_{\\text{mech}}$. ✓`,
          `反电动势 $V - IR = ${show(V.sub(I.mul(R)))}\\ \\mathrm{V}$，$\\varepsilon I = ${show(V.sub(I.mul(R)).mul(I))}\\ \\mathrm{W}$，等于 $P_{\\text{机}}$。✓`,
        ),
      ),
    });
  },
};

/** generatorsAndBackEmf is the topic of generators, the back emf of motors and the power of a motor. */
export const generatorsAndBackEmf: TopicDef = {
  id: "generators-and-back-emf",
  title: t("Generators and Back EMF", "发电机与反电动势"),
  summary: t(
    "Explain generators and motors as one machine, find a motor's current from its back emf, its starting current, and its mechanical power and efficiency.",
    "把发电机和电动机看作同一种电机，由反电动势求电动机的电流和启动电流，求它的机械功率和效率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["generating-alternating-current", "the-motor-effect"],
  encompasses: [],
  intro: t(
    `Turn a motor's shaft by hand and it lights a lamp; feed a generator a current and it spins. The two are the same machine, and every running motor is quietly generating too, an emf that pushes back against its own supply.

That back emf explains why motors draw a surge of current at start, why a jammed motor overheats, and how much of the power drawn turns into useful work.`,
    `用手转动电动机的轴，它能点亮小灯；给发电机通电，它会转起来。二者是同一种电机，而每台运转的电动机也都在悄悄发电，产生一个与电源相抗的电动势。

反电动势解释了为什么电动机启动时电流猛增，为什么被卡住的电动机会过热，以及输入的功率有多少变成了有用的功。`,
  ),
  knowledgePoints: [machineKP, backEmfKP, powerKP],
};

// Conducting spheres joined by a wire

const sphereCases: readonly { readonly r1: number; readonly r2: number; readonly q1: number; readonly q2: number }[] = [
  { r1: 10, r2: 30, q1: 40, q2: 0 },
  { r1: 5, r2: 15, q1: 60, q2: 20 },
  { r1: 20, r2: 5, q1: 0, q2: 50 },
  { r1: 6, r2: 12, q1: 30, q2: 6 },
  { r1: 8, r2: 2, q1: 10, q2: 40 },
  { r1: 15, r2: 45, q1: 0, q2: 80 },
  { r1: 3, r2: 9, q1: 24, q2: 0 },
  { r1: 25, r2: 25, q1: 70, q2: 10 },
  { r1: 12, r2: 4, q1: 8, q2: 24 },
  { r1: 10, r2: 40, q1: 100, q2: 0 },
  { r1: 18, r2: 6, q1: 0, q2: 48 },
  { r1: 20, r2: 30, q1: 25, q2: 25 },
];

const kCoulomb = n("9e9");

/** spheresFigure draws two conducting spheres far apart joined by a thin wire. */
const spheresFigure = (ra: number, rb: number): Figure => {
  const s = (r: number) => 12 + r * 1.1;
  const [a, b] = [s(ra), s(rb)];
  const [x1, x2, y] = [40 + a, 340 - b, 110];
  return fig(
    svg(
      380,
      200,
      [
        `<circle cx="${r2(x1)}" cy="${y}" r="${r2(a)}" fill="currentColor" fill-opacity="0.08"/>`,
        `<circle cx="${r2(x2)}" cy="${y}" r="${r2(b)}" fill="currentColor" fill-opacity="0.08"/>`,
        seg(x1, y - a, x1, 25),
        seg(x1, 25, x2, 25),
        seg(x2, 25, x2, y - b),
        seg(x1, y, x1 + a, y, ' stroke-width="1"'),
        label(x1 + a / 2, y - 5, "r₁"),
        seg(x2, y, x2 - b, y, ' stroke-width="1"'),
        label(x2 - b / 2, y - 5, "r₂"),
        label(x1, y + a + 18, "1"),
        label(x2, y + b + 18, "2"),
      ].join(""),
    ),
    `Two conducting spheres, 1 of radius r₁ = ${ra} cm and 2 of radius r₂ = ${rb} cm, far apart and joined by a thin wire.`,
    `两个相距很远的导体球，球 1 半径 r₁ = ${ra} cm，球 2 半径 r₂ = ${rb} cm，用细导线相连。`,
  );
};

/** sphereSetup describes two charged spheres before they are joined. */
const sphereSetup = (c: (typeof sphereCases)[number]): Text => {
  const charge = (q: number, en: boolean) =>
    q === 0 ? (en ? "uncharged" : "不带电") : en ? `carries $${q}\\ \\mathrm{nC}$` : `带电 $${q}\\ \\mathrm{nC}$`;
  return t(
    `Two conducting spheres far apart have radii $${c.r1}\\ \\mathrm{cm}$ (sphere 1) and $${c.r2}\\ \\mathrm{cm}$ (sphere 2). Sphere 1 ${charge(c.q1, true)} and sphere 2 ${charge(c.q2, true)}. They are joined by a long thin wire.`,
    `两个相距很远的导体球，球 1 半径 $${c.r1}\\ \\mathrm{cm}$，球 2 半径 $${c.r2}\\ \\mathrm{cm}$。球 1 ${charge(c.q1, false)}，球 2 ${charge(c.q2, false)}。用一根长细导线把它们连接起来。`,
  );
};

const shareCases = sphereCases.map((c, i) => ({ ...c, which: i % 2 === 0 ? 1 : 2 }));

const shareKP: KnowledgePointDef = {
  id: "charge-shared-by-joined-spheres",
  title: t("Charge shared by joined spheres", "相连导体球所分得的电荷"),
  explanation: t(
    `Joined by a wire, two conductors become one and reach the **same potential**. For spheres far apart, $V = kq/r$ for each, so
$$\\frac{q_1}{r_1} = \\frac{q_2}{r_2},\\qquad q_1 + q_2 = Q\\ \\Rightarrow\\ q_1 = Q\\,\\frac{r_1}{r_1 + r_2}.$$
The total charge $Q$ is conserved; the **larger** sphere takes the larger share, in proportion to its radius.

> **Watch out.** Charge is not shared equally unless the spheres are the same size: equal **potentials**, not equal charges.`,
    `用导线连接后，两个导体成为一个整体，达到**相同的电势**。对相距很远的两球，各自 $V = kq/r$，所以
$$\\frac{q_1}{r_1} = \\frac{q_2}{r_2},\\qquad q_1 + q_2 = Q\\ \\Rightarrow\\ q_1 = Q\\,\\frac{r_1}{r_1 + r_2}$$
总电荷 $Q$ 守恒；**大**球分得的电荷多，与半径成正比。

> **注意。** 只有两球一样大时电荷才平分：相等的是**电势**，不是电荷。`,
  ),
  generate(rng) {
    const c = rng.cycle(shareCases);
    const which = c.which;
    const Qt = n(c.q1 + c.q2);
    const rs = n(c.r1 + c.r2);
    const r = n(which === 1 ? c.r1 : c.r2);
    const other = n(which === 1 ? c.r2 : c.r1);
    const ans = Qt.mul(r).div(rs);
    return {
      ...quantityProblem({
        prompt: t(
          `${sphereSetup(c).en} What charge is on sphere ${which} afterwards?`,
          `${sphereSetup(c)["zh-CN"]}连接后球 ${which} 带电多少？`,
        ),
        answer: ans,
        unit: "nC",
        mistakes: [
          {
            value: Qt.div(n(2)),
            why: t("Equal potentials, not equal charges: share in proportion to the radii.", "相等的是电势而不是电荷，应按半径之比分配。"),
          },
          { value: Qt.mul(other).div(rs), why: t("The larger sphere takes the larger share.", "大球分得的电荷多。") },
          {
            value: Qt.mul(r.mul(r)).div(n(c.r1 * c.r1 + c.r2 * c.r2)),
            why: t("Share by the radii, not by the surface areas.", "按半径分配，不是按表面积。"),
          },
        ],
        solution: withCheck(
          t(
            `The total is $Q = ${c.q1} + ${c.q2} = ${show(Qt)}\\ \\mathrm{nC}$. Equal potentials give $q_${which} = Q\\,\\dfrac{r_${which}}{r_1 + r_2} = ${show(Qt)} \\times \\dfrac{${show(r)}}{${show(rs)}} = ${qty(ans, "nC")}$.`,
            `总电荷 $Q = ${c.q1} + ${c.q2} = ${show(Qt)}\\ \\mathrm{nC}$。电势相等，$q_${which} = Q\\,\\dfrac{r_${which}}{r_1 + r_2} = ${show(Qt)} \\times \\dfrac{${show(r)}}{${show(rs)}} = ${qty(ans, "nC")}$。`,
          ),
          t(
            `The other sphere has $${show(Qt.sub(ans))}\\ \\mathrm{nC}$, and $${show(ans)}/${show(r)} = ${show(Qt.sub(ans))}/${show(other)}$: equal potentials. ✓`,
            `另一个球带 $${show(Qt.sub(ans))}\\ \\mathrm{nC}$，$${show(ans)}/${show(r)} = ${show(Qt.sub(ans))}/${show(other)}$：电势相等。✓`,
          ),
        ),
      }),
      figure: spheresFigure(c.r1, c.r2),
    };
  },
};

const potentialKP: KnowledgePointDef = {
  id: "common-potential-of-joined-spheres",
  title: t("The common potential of joined spheres", "相连导体球的共同电势"),
  explanation: t(
    `Once joined, both spheres are at one potential $V$, and $q_1 = 4\\pi\\varepsilon_0 r_1 V$, $q_2 = 4\\pi\\varepsilon_0 r_2 V$. Adding,
$$V = \\frac{kQ}{r_1 + r_2},\\qquad k = \\frac{1}{4\\pi\\varepsilon_0} = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}.$$
Their capacitances, proportional to the radii, simply add, as for capacitors in parallel.

> **Watch out.** Radii in centimetres and charges in nanocoulombs must be turned into metres and coulombs.`,
    `连接后两球电势都为 $V$，$q_1 = 4\\pi\\varepsilon_0 r_1 V$，$q_2 = 4\\pi\\varepsilon_0 r_2 V$。相加得
$$V = \\frac{kQ}{r_1 + r_2},\\qquad k = \\frac{1}{4\\pi\\varepsilon_0} = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$$
两球的电容与半径成正比，直接相加，就像并联的电容器。

> **注意。** 半径以厘米、电荷以纳库给出时，要化成米和库仑。`,
  ),
  generate(rng) {
    const c = rng.cycle(sphereCases);
    const Qc = n(c.q1 + c.q2).mul(n("1e-9"));
    const rs = n(c.r1 + c.r2).div(n(100));
    const V = kCoulomb.mul(Qc).div(rs);
    const V1before = kCoulomb.mul(n(c.q1).mul(n("1e-9"))).div(n(c.r1).div(n(100)));
    return quantityProblem({
      prompt: t(
        `${sphereSetup(c).en} Taking $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$, what is their common potential afterwards?`,
        `${sphereSetup(c)["zh-CN"]}取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$，连接后它们的共同电势是多少？`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        {
          value: kCoulomb.mul(Qc).div(rs.div(n(2))),
          why: t("Divide by the sum of the radii, not their average.", "要除以两半径之和，不是平均值。"),
        },
        ...(c.q1 === 0
          ? []
          : [{ value: V1before, why: t("That is sphere 1's potential before they are joined.", "那是连接前球 1 的电势。") }]),
        { value: V.div(n(100)), why: t("Turn centimetres into metres.", "要把厘米化成米。") },
      ],
      solution: withCheck(
        t(
          `$V = \\dfrac{kQ}{r_1 + r_2} = \\dfrac{9.0 \\times 10^{9} \\times ${show(Qc)}}{${show(rs)}} = ${qty(V, "V")}$.`,
          `$V = \\dfrac{kQ}{r_1 + r_2} = \\dfrac{9.0 \\times 10^{9} \\times ${show(Qc)}}{${show(rs)}} = ${qty(V, "V")}$。`,
        ),
        t(
          `Sphere 1 then holds $r_1 V/k = ${show(n(c.r1).div(n(100)).mul(V).div(kCoulomb).mul(n("1e9")))}\\ \\mathrm{nC}$, its share $Q r_1/(r_1 + r_2)$. ✓`,
          `此时球 1 带电 $r_1 V/k = ${show(n(c.r1).div(n(100)).mul(V).div(kCoulomb).mul(n("1e9")))}\\ \\mathrm{nC}$，正是它应分得的 $Q r_1/(r_1 + r_2)$。✓`,
        ),
      ),
    });
  },
};

const fieldAsks: readonly ("E" | "ratio")[] = ["ratio", "E", "ratio", "E", "ratio", "E", "E", "E", "E", "ratio", "E", "E"];
const fieldCases = sphereCases.map((c, i) => ({ ...c, ask: fieldAsks[i] ?? "E" }));

const fieldKP: KnowledgePointDef = {
  id: "field-at-the-surface-of-joined-spheres",
  title: t("The field at the surfaces of joined spheres", "相连导体球表面的电场"),
  explanation: t(
    `At the surface of a sphere, $E = \\dfrac{kq}{r^2} = \\dfrac{V}{r}$ and the surface charge density is $\\sigma = \\dfrac{q}{4\\pi r^2} = \\varepsilon_0 E$. With one common $V$,
$$\\frac{E_1}{E_2} = \\frac{\\sigma_1}{\\sigma_2} = \\frac{r_2}{r_1}.$$
The **smaller** sphere has the **stronger** field. This is why charge crowds onto sharp points of a conductor, and why lightning rods and the points of a Van de Graaff collector are sharp.

> **Watch out.** The smaller sphere carries **less** charge but has the **larger** field and charge density.`,
    `球面上 $E = \\dfrac{kq}{r^2} = \\dfrac{V}{r}$，面电荷密度 $\\sigma = \\dfrac{q}{4\\pi r^2} = \\varepsilon_0 E$。两球电势 $V$ 相同，所以
$$\\frac{E_1}{E_2} = \\frac{\\sigma_1}{\\sigma_2} = \\frac{r_2}{r_1}$$
**小**球表面的电场**更强**。这说明了电荷为什么聚集在导体的尖端，以及避雷针等为什么做成尖的。

> **注意。** 小球所带电荷**少**，表面的电场和面电荷密度却**大**。`,
  ),
  generate(rng) {
    const c = rng.cycle(fieldCases);
    const ask = c.ask;
    const Qc = n(c.q1 + c.q2).mul(n("1e-9"));
    const [r1m, r2m] = [n(c.r1).div(n(100)), n(c.r2).div(n(100))];
    const V = kCoulomb.mul(Qc).div(r1m.add(r2m));
    if (ask === "ratio") {
      const ratio = n(c.r2).div(n(c.r1));
      return quantityProblem({
        prompt: t(
          `${sphereSetup(c).en} Afterwards, what is the ratio $E_1/E_2$ of the electric fields just outside the two surfaces?`,
          `${sphereSetup(c)["zh-CN"]}连接后，两球表面外侧电场强度之比 $E_1/E_2$ 是多少？`,
        ),
        answer: ratio,
        unit: "",
        mistakes: [
          {
            value: n(c.r1).div(n(c.r2)),
            why: t("The smaller sphere has the stronger field: $E \\propto 1/r$.", "小球表面电场更强：$E \\propto 1/r$。"),
          },
          {
            value: n(c.r2 * c.r2).div(n(c.r1 * c.r1)),
            why: t(
              "With equal potentials $E = V/r$, so the ratio is of the radii, not their squares.",
              "电势相等时 $E = V/r$，比值是半径之比，不是平方之比。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$E = V/r$ with one $V$, so $\\dfrac{E_1}{E_2} = \\dfrac{r_2}{r_1} = \\dfrac{${c.r2}}{${c.r1}} = ${show(ratio)}$.`,
            `电势相同，$E = V/r$，所以 $\\dfrac{E_1}{E_2} = \\dfrac{r_2}{r_1} = \\dfrac{${c.r2}}{${c.r1}} = ${show(ratio)}$。`,
          ),
          t(
            `Sphere ${c.r1 < c.r2 ? 1 : 2} is smaller and its field is larger, as the ratio says. ✓`,
            `球 ${c.r1 < c.r2 ? 1 : 2} 较小，电场较强，与比值一致。✓`,
          ),
        ),
      });
    }
    const small = c.r1 <= c.r2 ? 1 : 2;
    const rm = small === 1 ? r1m : r2m;
    const E = V.div(rm);
    return quantityProblem({
      prompt: t(
        `${sphereSetup(c).en} Taking $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$, what is the electric field just outside the surface of sphere ${small} afterwards?`,
        `${sphereSetup(c)["zh-CN"]}取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$，连接后球 ${small} 表面外侧的电场强度多大？`,
      ),
      answer: E,
      unit: "V/m",
      mistakes: [
        { value: V.div(small === 1 ? r2m : r1m), why: t("Use this sphere's own radius.", "要用这个球自己的半径。") },
        {
          value: kCoulomb.mul(Qc).div(rm.mul(rm)),
          why: t("Only this sphere's share of the charge sits on it.", "这个球上只有它分得的那部分电荷。"),
        },
      ],
      solution: withCheck(
        t(
          `The common potential is $V = kQ/(r_1 + r_2) = ${show(V)}\\ \\mathrm{V}$, so $E = V/r_${small} = ${show(V)}/${show(rm)} = ${qty(E, "V/m")}$.`,
          `共同电势 $V = kQ/(r_1 + r_2) = ${show(V)}\\ \\mathrm{V}$，所以 $E = V/r_${small} = ${show(V)}/${show(rm)} = ${qty(E, "V/m")}$。`,
        ),
        t(
          `Its charge is $Q r_${small}/(r_1 + r_2)$ and $kq/r^2$ gives the same $${show(E)}\\ \\mathrm{V/m}$. ✓`,
          `它的电荷为 $Q r_${small}/(r_1 + r_2)$，用 $kq/r^2$ 算得同样的 $${show(E)}\\ \\mathrm{V/m}$。✓`,
        ),
      ),
    });
  },
};

/** connectedConductingSpheres is the topic of charge sharing between conducting spheres joined by a wire. */
export const connectedConductingSpheres: TopicDef = {
  id: "connected-conducting-spheres",
  title: t("Conducting Spheres Joined by a Wire", "用导线相连的导体球"),
  summary: t(
    "Share charge between joined conducting spheres at a common potential, find that potential, and compare the fields at their surfaces.",
    "按电势相等在相连导体球之间分配电荷，求共同电势，比较两球表面的电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["conductors-in-electrostatic-equilibrium", "potential-by-integration"],
  encompasses: [],
  intro: t(
    `Touch a charged conductor to an uncharged one and charge flows until it stops. What stops it is not equal charge but equal potential: the two become one conductor.

For two spheres far apart this simple rule sets everything: the charge on each, in proportion to its radius; their common potential; and, surprisingly, a stronger field on the smaller sphere, which is why charge gathers on sharp points.`,
    `让带电导体接触不带电的导体，电荷会流动，直到停止。使它停止的不是电荷相等，而是电势相等：两个导体成为一个整体。

对相距很远的两球，这一简单规则决定了一切：各球的电荷与半径成正比；它们的共同电势；以及出人意料的一点——小球表面的电场更强，这正是电荷聚集在尖端的原因。`,
  ),
  knowledgePoints: [shareKP, potentialKP, fieldKP],
};
